import { Router } from "express";
import { AddEventUser, EditUser, getAllUsers, UserDelete, UserLogin, UserRegister } from "./users.controller";

const UserRouter=Router();

UserRouter.get('/getAll ',getAllUsers);
UserRouter.post('/Login',UserLogin);
UserRouter.post('/Register',UserRegister);
UserRouter.put('/AddEvent',AddEventUser);
UserRouter.put('/EditUser',EditUser);
UserRouter.delete('/Delete',UserDelete);



export default UserRouter;