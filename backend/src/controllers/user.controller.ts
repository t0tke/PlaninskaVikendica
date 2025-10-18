import express from 'express'
import UserM from '../models/user'
import bcrypt from 'bcrypt'

const saltRounds = 10;

export class UserController{
    login = (req: express.Request, res: express.Response)=>{
        let u = req.body.username;
        let p = req.body.password;

        UserM.findOne({username: u}).then((user)=>{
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
}