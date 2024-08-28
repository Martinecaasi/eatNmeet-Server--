import { ObjectId } from "mongodb";
import { User } from "../users/users.type";
import { Event } from "../event/event.types";
import { getAllUsers, removeUser, updateUser,deActiveUser,registerUser,findUserById } from "../users/users.model";
import { getAllEvents, getEventById, addEvent, updateEvent, deActiveEvent } from "../event/event.model";
import { findUsersAdmin } from "./admin.db";
export async function AdminLogin(email:string,password:string){
    try{
        let query={Admin_email:email,Admin_password:password};
        let admin= await findUsersAdmin(query);
        return admin;
    }catch(error){
        throw error;
    }
}
export async function getAllUsersAdmin(_id:string){
    return await getAllUsers(_id);
}
export async function getAllEventsAdmin(_id:string){
    return await getAllEvents(_id);
}
export async function registerUserAdmin(user:User){
    return await registerUser(user);
}
export async function addEventAdmin(event:Event){
    return await addEvent(event);
}
export async function removeUserByIdAdmin(_id:string){
    return await removeUser(_id);
}
export async function deleteEventAdmin(_id:string){
    return await deActiveEvent(_id);
}
export async function updateUserByIdAdmin(_id:string,user:User){
    return await updateUser(_id,user);
}
export async function updateEventAdmin(_id:string,event:Event){
    return await updateEvent(_id,event);
}
export async function deActiveUserByIdAdmin(_id:string){
    return await deActiveUser(_id);
}
export async function deActivateEventAdmin(_id:string){
    return await deActiveEvent(_id);
}
export async function findUserByIdAdmin(_id:string){  
    return await findUserById(_id);
}
export async function getEventByIdAdmin(_id:string){
    return await getEventById(_id);
}