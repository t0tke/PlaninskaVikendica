import express from 'express'
import { UserController } from '../controllers/user.controller';
import upload from '../config/upload';

const userRouter = express.Router()

userRouter.route('/login').post(
    (req, res)=>new UserController().login(req, res)
)

userRouter.post(
  '/register',
  upload.single('profileImage'),
  (req, res) => new UserController().register(req, res)
);

userRouter.route('/profile/getUser').post(
    (req,res)=>new UserController().getUser(req,res)
)

userRouter.post(
  '/profile/updateUser',
  upload.single('profileImage'),
  (req, res) => new UserController().updateUser(req, res)
);

userRouter.route('/profile/changePass').post(
    (req,res)=>new UserController().changePass(req,res)
)

userRouter.route('/profile/changePassAdmin').post(
    (req,res)=>new UserController().changePassAdmin(req,res)
)


userRouter.route('/search').post(
    (req,res)=>new UserController().search(req,res)
)


userRouter.route('/guest/getNumRegTurists').get(
    (req,res)=>new UserController().getNumRegTurists(req,res)
)

userRouter.route('/guest/getNumRegOwners').get(
    (req,res)=>new UserController().getNumRegTurists(req,res)
)

userRouter.route('/getAllActiveUsers').get(
    (req,res)=>new UserController().getAllActiveUsers(req,res)
)

userRouter.route('/deleteUser').post(
    (req,res)=>new UserController().deleteUser(req,res)
)

userRouter.route('/turnOnDeactivated').post(
    (req,res)=>new UserController().turnOnDeactivated(req,res)
)

userRouter.route('/turnOffDeactivated').post(
    (req,res)=>new UserController().turnOffDeactivated(req,res)
)

userRouter.route('/getAllUsersWaitingRegistration').get(
    (req,res)=>new UserController().getAllUsersWaitingRegistration(req,res)
)

userRouter.route('/activateUser').post(
    (req,res)=>new UserController().activateUser(req,res)
)

userRouter.route('/deactivateUser').post(
    (req,res)=>new UserController().deactivateUser(req,res)
)



export default userRouter;