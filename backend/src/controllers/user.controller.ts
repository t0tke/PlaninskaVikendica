import express from 'express'
import UserM from '../models/user'
import bcrypt from 'bcrypt'
import VikendicaM from '../models/vikendica'


const saltRounds = 10;

export class UserController{
    login = (req: express.Request, res: express.Response)=>{
        let u = req.body.username;
        let p = req.body.password;

        UserM.findOne({username: u, deactivated: false}).then((user)=>{
            if (!user) return res.json(null);

            bcrypt.compare(p, user.password || '')
            .then(isMatch => {
                if (isMatch) res.json(user);
                else res.json(null);
            }).catch(err => {
                console.error(err);
                res.json(null);
            });
        }).catch((err)=>{
            console.log(err)
            res.json(null)
        })
    }

    register = (req: express.Request, res: express.Response)=>{
        console.log(req.body); 
        console.log(req.file); 

        let profileImage=""
        if (req.file) {
            profileImage = req.file.filename;
        } else {
            profileImage = req.body.gender === 'M' ? 'male.jpg' : 'female.jpg';
        }

        let hashedPassword;

        bcrypt.hash(req.body.password, saltRounds).then(hashedPassword => {
            hashedPassword=hashedPassword

            let user={
                username:req.body.username,
                password:hashedPassword,
                firstname:req.body.firstname,
                lastname:req.body.lastname,
                email:req.body.email,
                gender:req.body.gender,
                address:req.body.address,
                phone:req.body.phone,
                creditCard:req.body.creditCard,
                type:req.body.type,
                active:req.body.active,
                profileImage:profileImage
            }

            new UserM(user).save().then(ok=>{
                res.json({message:"Sačekajte da budete aktivirani"})
            }).catch(err=>{
                console.log(err)
                if (err.code === 11000) {
                    const duplicateField = Object.keys(err.keyValue)[0]; 
                    let message=""
                    if (duplicateField === "username") {
                        message = "Korisničko ime je već zauzeto.";
                    } else if (duplicateField === "email") {
                        message = "Email adresa je već registrovana.";
                    }

                    res.json({ message });
                    } else {
                    res.json({ message: "Neuspešno registrovanje." });
                    }
            })
        })

        
    }

    getUser = (req:express.Request, res:express.Response)=>{
        let username=req.body.username;

        UserM.findOne({username}).then(user=>{
            res.json(user)
        }).catch(err=>{
            console.log(err)
        })
    }

    updateUser = (req: express.Request, res: express.Response)=>{
        console.log('>>> updateUser pozvan!');
        console.log(req.body); 
        console.log(req.file); 

        UserM.updateOne(
        { username: req.body.username },
        {
            $set: {
            firstname: req.body.firstname,
            lastname: req.body.lastname,
            address: req.body.address,
            phone: req.body.phone,
            email: req.body.email,
            creditCard: req.body.creditCard,
            profileImage: req.file ? req.file.filename : req.body.profileImage
            }
        }
        )
        .then(ok => {
            res.json({ message: "Uspešno" });
        })
        .catch(err => {
            console.log(err);
            res.json({ message: "Greška prilikom ažuriranja" });
        });
    }

    


    changePass = (req: express.Request, res: express.Response) => {
        const username = req.body.username;
        const oldPassword = req.body.oldPassword;
        const newPassword = req.body.newPassword;
        
        UserM.findOne({ username }).then((user) => {
            if (!user) {
                console.log("Korisnik nije pronadjen")
                return res.json({ message: "Korisnik nije pronađen" });
            }

            bcrypt.compare(oldPassword, user.password as string).then((isMatch) => {
                if (!isMatch) {
                    console.log("Nije tacna stara")
                    return res.json({ message: "Stara lozinka nije tačna" });
                }

                bcrypt.hash(newPassword, 10).then((hashed) => {
                    UserM.updateOne({ username }, { $set: { password: hashed } }).then(() => {
                        console.log("Uspesnoo")
                        return res.json({ message: "Lozinka uspešno promenjena" });
                        }).catch((err) => {
                            console.error("Greška prilikom ažuriranja lozinke:", err);
                            return res.json({ message: "Greška pri ažuriranju lozinke" });
                        });
                    }).catch((err) => {
                        console.error("Greška prilikom heširanja:", err);
                        return res.status(500).json({ message: "Greška pri heširanju lozinke" });
                    });
                }).catch((err) => {
                    console.error("Greška prilikom poređenja lozinke:", err);
                    return res.status(500).json({ message: "Greška pri proveri lozinke" });
                });
            }).catch((err) => {
                console.error("Greška pri pronalaženju korisnika:", err);
                return res.status(500).json({ message: "Greška na serveru" });
            });
    }

    changePassAdmin = (req: express.Request, res: express.Response) => {
        const username = req.body.username;
        const newPassword = req.body.newPassword;

        bcrypt.hash(newPassword, 10).then((hashed) => {
            UserM.updateOne({ username }, { $set: { password: hashed } }).then(() => {
                console.log("Uspesnoo")
                return res.json({ message: "Lozinka uspešno promenjena" });
            }).catch((err) => {
                console.error("Greška prilikom ažuriranja lozinke:", err);
                return res.json({ message: "Greška pri ažuriranju lozinke" });
            });
        }).catch((err) => {
            console.error("Greška prilikom heširanja:", err);
            return res.status(500).json({ message: "Greška pri heširanju lozinke" });
        });
    }

    search = (req:express.Request,res:express.Response) =>{
        
        let filter: any = {};
        if (req.body.filterMesto && req.body.filterMesto.trim() !== '') {
            filter.mesto = { $regex: req.body.filterMesto, $options: 'i' }; // 🔍 contains + ignore case
        }

        if (req.body.filterNaziv && req.body.filterNaziv.trim() !== '') {
            filter.naziv = { $regex: req.body.filterNaziv, $options: 'i' }; // 🔍 contains + ignore case
        }
        
        VikendicaM.find(filter).then(
            vikendice => res.json(vikendice)
        ).catch(err => {
            console.log(err);
            res.json([]);
        });
        
    }

    getNumRegTurists=(req:express.Request,res:express.Response)=>{
        UserM.find({type: 'turista', active: true}).then(array=>{
            res.json(array.length)
        }).catch(err=>{
            console.log(err)
            res.json(-1)
        })
    }

    getNumRegOwners=(req:express.Request,res:express.Response)=>{
        UserM.find({type: 'vlasnik', active: true}).then(array=>{
            res.json(array.length)
        }).catch(err=>{
            console.log(err)
            res.json(-1)
        })
    }

    getAllActiveUsers=(req:express.Request,res:express.Response)=>{
        UserM.find({type: { $ne: 'admin' }, active: true}).then(users=>{
            res.json(users)
        }).catch(err=>{
            console.log(err)
            res.json([])
        })
    }

    deleteUser=(req:express.Request,res:express.Response)=>{
        UserM.deleteOne({username:req.body.username}).then(ok=>{
            res.json(1)
        }).catch(err=>{
            console.log(err)
            res.json(-1)
        })
    }

    turnOnDeactivated=(req:express.Request,res:express.Response)=>{
        UserM.updateOne({username:req.body.username},{deactivated:true}).then(ok=>{
            res.json(1)
        }).catch(err=>{
            console.log(err)
            res.json(-1)
        })
    }
    

    turnOffDeactivated=(req:express.Request,res:express.Response)=>{
        UserM.updateOne({username:req.body.username},{deactivated:false}).then(ok=>{
            res.json(1)
        }).catch(err=>{
            console.log(err)
            res.json(-1)
        })
    }

    getAllUsersWaitingRegistration=(req:express.Request,res:express.Response)=>{
        UserM.find({type: { $ne: 'admin' }, pendingApproval: true}).then(users=>{
            res.json(users)
        }).catch(err=>{
            console.log(err)
            res.json([])
        })
    }

    activateUser=(req:express.Request,res:express.Response)=>{
        UserM.updateOne({username:req.body.username},{active:true, pendingApproval:false}).then(ok=>{
            res.json(1)
        }).catch(err=>{
            console.log(err)
            res.json(-1)
        })
    }

    deactivateUser=(req:express.Request,res:express.Response)=>{
        UserM.updateOne({username:req.body.username},{active:false, pendingApproval:false}).then(ok=>{
            res.json(1)
        }).catch(err=>{
            console.log(err)
            res.json(-1)
        })
    }


}