import express from 'express'
import { UserController } from '../controllers/user.controller';
import upload from '../config/upload';

const userRouter = express.Router()

userRouter.route('/login').post(
    (req, res)=>new UserController().login(req, res)
)

userRouter.route('/register').post(upload.single('profileImage'),(req, res) => new UserController().register(req, res));

export default userRouter;