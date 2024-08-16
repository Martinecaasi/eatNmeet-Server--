import { Router } from "express";
import { getAllUsers } from "../users/users.controller";
import { getAllEvents } from "../event/event.controller";
import { AdminLogin, AddEvent, EditEvent, DeleteEvent, AddUser, EditUser, DeleteUser } from "./admin.controller";
const AdminRouter=Router();

AdminRouter.get('/getAllUsers',getAllUsers);
AdminRouter.get('/getAllEvents',getAllEvents);
AdminRouter.post('/LoginAdmin',AdminLogin);
AdminRouter.put('/AddEvent',AddEvent);
AdminRouter.post('/AddUser',AddUser);
AdminRouter.put('EditEventAdmin',EditEvent);
AdminRouter.post('/EditUserAdmin',EditUser);
AdminRouter.delete('/DeleteEventAdmin',DeleteEvent);
AdminRouter.delete('/DeleteUserAdmin',DeleteUser);

export default AdminRouter