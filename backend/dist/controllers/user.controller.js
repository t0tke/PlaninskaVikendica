"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const user_1 = __importDefault(require("../models/user"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const vikendica_1 = __importDefault(require("../models/vikendica"));
const saltRounds = 10;
class UserController {
    constructor() {
        this.login = (req, res) => {
            let u = req.body.username;
            let p = req.body.password;
            user_1.default.findOne({ username: u, deactivated: false }).then((user) => {
                if (!user)
                    return res.json(null);
                bcrypt_1.default.compare(p, user.password || '')
                    .then(isMatch => {
                    if (isMatch)
                        res.json(user);
                    else
                        res.json(null);
                }).catch(err => {
                    console.error(err);
                    res.json(null);
                });
            }).catch((err) => {
                console.log(err);
                res.json(null);
            });
        };
        this.register = (req, res) => {
            console.log(req.body);
            console.log(req.file);
            let profileImage = "";
            if (req.file) {
                profileImage = req.file.filename;
            }
            else {
                profileImage = req.body.gender === 'M' ? 'male.jpg' : 'female.jpg';
            }
            let hashedPassword;
            bcrypt_1.default.hash(req.body.password, saltRounds).then(hashedPassword => {
                hashedPassword = hashedPassword;
                let user = {
                    username: req.body.username,
                    password: hashedPassword,
                    firstname: req.body.firstname,
                    lastname: req.body.lastname,
                    email: req.body.email,
                    gender: req.body.gender,
                    address: req.body.address,
                    phone: req.body.phone,
                    creditCard: req.body.creditCard,
                    type: req.body.type,
                    active: req.body.active,
                    profileImage: profileImage
                };
                new user_1.default(user).save().then(ok => {
                    res.json({ message: "Sačekajte da budete aktivirani" });
                }).catch(err => {
                    console.log(err);
                    if (err.code === 11000) {
                        const duplicateField = Object.keys(err.keyValue)[0];
                        let message = "";
                        if (duplicateField === "username") {
                            message = "Korisničko ime je već zauzeto.";
                        }
                        else if (duplicateField === "email") {
                            message = "Email adresa je već registrovana.";
                        }
                        res.json({ message });
                    }
                    else {
                        res.json({ message: "Neuspešno registrovanje." });
                    }
                });
            });
        };
        this.getUser = (req, res) => {
            let username = req.body.username;
            user_1.default.findOne({ username }).then(user => {
                res.json(user);
            }).catch(err => {
                console.log(err);
            });
        };
        this.updateUser = (req, res) => {
            console.log('>>> updateUser pozvan!');
            console.log(req.body);
            console.log(req.file);
            user_1.default.updateOne({ username: req.body.username }, {
                $set: {
                    firstname: req.body.firstname,
                    lastname: req.body.lastname,
                    address: req.body.address,
                    phone: req.body.phone,
                    email: req.body.email,
                    creditCard: req.body.creditCard,
                    profileImage: req.file ? req.file.filename : req.body.profileImage
                }
            })
                .then(ok => {
                res.json({ message: "Uspešno" });
            })
                .catch(err => {
                console.log(err);
                res.json({ message: "Greška prilikom ažuriranja" });
            });
        };
        this.changePass = (req, res) => {
            const username = req.body.username;
            const oldPassword = req.body.oldPassword;
            const newPassword = req.body.newPassword;
            user_1.default.findOne({ username }).then((user) => {
                if (!user) {
                    console.log("Korisnik nije pronadjen");
                    return res.json({ message: "Korisnik nije pronađen" });
                }
                bcrypt_1.default.compare(oldPassword, user.password).then((isMatch) => {
                    if (!isMatch) {
                        console.log("Nije tacna stara");
                        return res.json({ message: "Stara lozinka nije tačna" });
                    }
                    bcrypt_1.default.hash(newPassword, 10).then((hashed) => {
                        user_1.default.updateOne({ username }, { $set: { password: hashed } }).then(() => {
                            console.log("Uspesnoo");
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
        };
        this.changePassAdmin = (req, res) => {
            const username = req.body.username;
            const newPassword = req.body.newPassword;
            bcrypt_1.default.hash(newPassword, 10).then((hashed) => {
                user_1.default.updateOne({ username }, { $set: { password: hashed } }).then(() => {
                    console.log("Uspesnoo");
                    return res.json({ message: "Lozinka uspešno promenjena" });
                }).catch((err) => {
                    console.error("Greška prilikom ažuriranja lozinke:", err);
                    return res.json({ message: "Greška pri ažuriranju lozinke" });
                });
            }).catch((err) => {
                console.error("Greška prilikom heširanja:", err);
                return res.status(500).json({ message: "Greška pri heširanju lozinke" });
            });
        };
        this.search = (req, res) => {
            let filter = {};
            if (req.body.filterMesto && req.body.filterMesto.trim() !== '') {
                filter.mesto = { $regex: req.body.filterMesto, $options: 'i' }; // 🔍 contains + ignore case
            }
            if (req.body.filterNaziv && req.body.filterNaziv.trim() !== '') {
                filter.naziv = { $regex: req.body.filterNaziv, $options: 'i' }; // 🔍 contains + ignore case
            }
            vikendica_1.default.find(filter).then(vikendice => res.json(vikendice)).catch(err => {
                console.log(err);
                res.json([]);
            });
        };
        this.getNumRegTurists = (req, res) => {
            user_1.default.find({ type: 'turista', active: true }).then(array => {
                res.json(array.length);
            }).catch(err => {
                console.log(err);
                res.json(-1);
            });
        };
        this.getNumRegOwners = (req, res) => {
            user_1.default.find({ type: 'vlasnik', active: true }).then(array => {
                res.json(array.length);
            }).catch(err => {
                console.log(err);
                res.json(-1);
            });
        };
        this.getAllActiveUsers = (req, res) => {
            user_1.default.find({ type: { $ne: 'admin' }, active: true }).then(users => {
                res.json(users);
            }).catch(err => {
                console.log(err);
                res.json([]);
            });
        };
        this.deleteUser = (req, res) => {
            user_1.default.deleteOne({ username: req.body.username }).then(ok => {
                res.json(1);
            }).catch(err => {
                console.log(err);
                res.json(-1);
            });
        };
        this.turnOnDeactivated = (req, res) => {
            user_1.default.updateOne({ username: req.body.username }, { deactivated: true }).then(ok => {
                res.json(1);
            }).catch(err => {
                console.log(err);
                res.json(-1);
            });
        };
        this.turnOffDeactivated = (req, res) => {
            user_1.default.updateOne({ username: req.body.username }, { deactivated: false }).then(ok => {
                res.json(1);
            }).catch(err => {
                console.log(err);
                res.json(-1);
            });
        };
        this.getAllUsersWaitingRegistration = (req, res) => {
            user_1.default.find({ type: { $ne: 'admin' }, pendingApproval: true }).then(users => {
                res.json(users);
            }).catch(err => {
                console.log(err);
                res.json([]);
            });
        };
        this.activateUser = (req, res) => {
            user_1.default.updateOne({ username: req.body.username }, { active: true, pendingApproval: false }).then(ok => {
                res.json(1);
            }).catch(err => {
                console.log(err);
                res.json(-1);
            });
        };
        this.deactivateUser = (req, res) => {
            user_1.default.updateOne({ username: req.body.username }, { active: false, pendingApproval: false }).then(ok => {
                res.json(1);
            }).catch(err => {
                console.log(err);
                res.json(-1);
            });
        };
    }
}
exports.UserController = UserController;
