import { Router } from "express";
import { getAllEventsAdmin,getAllUsersAdmin,AdminLogin, AddNewEventAdmin, EditEventAdmin, LogiclyDeleteEventAdmin,PhysicallyDeleteEventAdmin, UserRegisterAdmin, EditUserAdmin, LogiclyDeleteUserAdmin,PhysicallyDeleteUserAdmin, getUserByIdAdmin, getEventByIdAdmin } from "./admin.controller";
const AdminRouter=Router();

AdminRouter.post('/LoginAdmin',AdminLogin);
AdminRouter.get('/getAllUsersAdmin',getAllUsersAdmin);
AdminRouter.get('/getAllEventsAdmin',getAllEventsAdmin);
AdminRouter.get('/getUserAdmin',getUserByIdAdmin);
AdminRouter.get('/getEventAdmin',getEventByIdAdmin);
AdminRouter.put('/AddEventAdmin',AddNewEventAdmin);
AdminRouter.put('/AddUserAdmin',UserRegisterAdmin);
AdminRouter.put('EditEventAdmin',EditEventAdmin);
AdminRouter.put('/EditUserAdmin',EditUserAdmin);
AdminRouter.delete('/PhysicallyDeleteEventAdmin', PhysicallyDeleteEventAdmin);
AdminRouter.delete('/PhysicallyDeleteUserAdmin',PhysicallyDeleteUserAdmin);
AdminRouter.delete('/LogicDeleteEventAdmin',LogiclyDeleteEventAdmin);
AdminRouter.delete('/LogicDeleteUserAdmin',LogiclyDeleteUserAdmin);

export default AdminRouter