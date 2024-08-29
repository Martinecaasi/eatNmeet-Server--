import { Request,Response } from "express";
import {Eventim} from "../event/event.types";
import {User} from "../users/users.type";
import {getEventById,getAll as getAllEvents,AddNewEvent,EditEvent, PhysicallyDeleteEvent, LogiclyDeleteEvent} from "../event/event.controller";
import { EditUser, LogiclyDeleteUser, PhysicallyDeleteUser, UserRegister,getUserById,getAll as getAllUsers } from "../users/users.controller";
import {AdminLogin as adminLogin} from "./admin.model";
export async function AdminLogin(req:Request,res:Response)
{
    let{Admin_email,Admin_password}=req.body;
    if(!Admin_email || !Admin_password)
              return res.status(400).json({msg:"Invalid email or password"});
    try{
              let admin=await adminLogin(Admin_email,Admin_password);
              if(admin===null)
                        res.status(200).json({msg:"User Not Found!"});
              else
                        res.status(200).json({msg:"User Found!",admin});
    }catch(error){
              res.status(500).json(error);
    }
}
export async function getUserByIdAdmin(req:Request,res:Response){
    getUserById(req,res);
}
export async function getEventByIdAdmin(req:Request,res:Response){
    getEventById(req,res);
}
export async function getAllUsersAdmin(req:Request,res:Response){
    getAllUsers(req,res);
}
export async function getAllEventsAdmin(req:Request,res:Response){
    getAllEvents(req,res);
}
export function AddNewEventAdmin(req:Request,res:Response)
{
         return AddNewEvent(req,res);
}
export function UserRegisterAdmin(req:Request,res:Response)
{
          return UserRegister(req,res);
}
export function EditEventAdmin(req:Request,res:Response)
{
       EditEvent(req,res);
}
export function EditUserAdmin(req:Request,res:Response)
{
         EditUser(req,res);
}

export function PhysicallyDeleteUserAdmin(req:Request,res:Response)
{
         PhysicallyDeleteUser(req,res);
}
export function PhysicallyDeleteEventAdmin(req:Request,res:Response)
{
        PhysicallyDeleteEvent(req,res);
}
export function LogiclyDeleteUserAdmin(req:Request,res:Response){
    LogiclyDeleteUser(req,res);
}

export function LogiclyDeleteEventAdmin(req:Request,res:Response)
{
        LogiclyDeleteEvent(req,res);
}

