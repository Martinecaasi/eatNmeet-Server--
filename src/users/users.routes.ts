import { Router } from "express";
import { EditUser, UserDelete, UserLogin, UserRegister } from "./users.controller";

const UserRouter=Router();

UserRouter.post('/Login',UserLogin);
UserRouter.post('/Register',UserRegister);
UserRouter.put('/EditUser',EditUser);
UserRouter.delete('/Delete',UserDelete);

export default UserRouter;