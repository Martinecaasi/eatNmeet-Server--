import { Router } from "express";
import { getAllUsers } from "../users/users.controller";

const AdminRouter=Router();

AdminRouter.get('/getAllUsers',getAllUsers);
AdminRouter.get('/getAllEvents',getAllEvents);
AdminRouter.post('/LoginAdmin',LoginAdmin);
AdminRouter.put('/AddEvent',AddEventAdmin);
AdminRouter.put('EditEventAdmin',editEventAdmin);
AdminRouter.delete('/DeleteEventAdmin',deleteEventAdmin);
AdminRouter.put('/AddUser',addUserAdmin);
AdminRouter.put('/EditUserAdmin',EditUserAdmin);
AdminRouter.delete('/DeleteUserAdmin',DeleteUserAdmin);

export default AdminRouter;