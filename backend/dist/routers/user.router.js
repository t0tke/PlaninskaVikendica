"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_controller_1 = require("../controllers/user.controller");
const upload_1 = __importDefault(require("../config/upload"));
const userRouter = express_1.default.Router();
userRouter.route('/login').post((req, res) => new user_controller_1.UserController().login(req, res));
userRouter.post('/register', upload_1.default.single('profileImage'), (req, res) => new user_controller_1.UserController().register(req, res));
userRouter.route('/profile/getUser').post((req, res) => new user_controller_1.UserController().getUser(req, res));
userRouter.post('/profile/updateUser', upload_1.default.single('profileImage'), (req, res) => new user_controller_1.UserController().updateUser(req, res));
userRouter.route('/profile/changePass').post((req, res) => new user_controller_1.UserController().changePass(req, res));
userRouter.route('/search').post((req, res) => new user_controller_1.UserController().search(req, res));
userRouter.route('/guest/getNumRegTurists').get((req, res) => new user_controller_1.UserController().getNumRegTurists(req, res));
userRouter.route('/guest/getNumRegOwners').get((req, res) => new user_controller_1.UserController().getNumRegTurists(req, res));
exports.default = userRouter;
