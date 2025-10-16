"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const user_1 = __importDefault(require("../models/user"));
class UserController {
    constructor() {
        this.login = (req, res) => {
            let u = req.body.username;
            let p = req.body.password;
            user_1.default.findOne({ username: u, password: p }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
                res.json(null);
            });
        };
        this.register = (req, res) => {
            let username = req.body.username;
            let password = req.body.password;
            let firstname = req.body.firstname;
            let lastname = req.body.lastname;
            let user = {
                username: username,
                password: password,
                firstname: firstname,
                lastname: lastname
            };
            new user_1.default(user).save().then(ok => {
                res.json({ message: "ok" });
            }).catch(err => {
                console.log(err);
                res.json({ message: "fail register" });
            });
        };
    }
}
exports.UserController = UserController;
