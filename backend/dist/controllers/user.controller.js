"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const user_1 = __importDefault(require("../models/user"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const saltRounds = 10;
class UserController {
    constructor() {
        this.login = (req, res) => {
            let u = req.body.username;
            let p = req.body.password;
            user_1.default.findOne({ username: u }).then((user) => {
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
                    type: "admin",
                    active: "true",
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
    }
}
exports.UserController = UserController;
