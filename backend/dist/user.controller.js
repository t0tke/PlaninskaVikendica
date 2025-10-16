"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const data_1 = require("./data");
class UserController {
    constructor() {
        this.login = (req, res) => {
            let u = req.body.username;
            let p = req.body.password;
            let found = false;
            for (let i = 0; i < data_1.users.length; i++) {
                if (data_1.users[i].username == u && data_1.users[i].password == p) {
                    found = true;
                    res.json(data_1.users[i]);
                }
            }
            if (!found)
                res.json(null);
        };
        this.register = (req, res) => {
            let user = req.body;
            data_1.users.push(user);
            res.json("User added");
        };
    }
}
exports.UserController = UserController;
