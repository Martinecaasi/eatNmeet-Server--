import { Request,Response } from "express";
import { User } from "./users.model";

export function UserLogin(req:Request,res:Response)
{
          try{
                    res.status(200).json({msg:"User Found!"});
          }catch(error){
                    res.status(500).json(error);
          }
}

export function UserRegister(req:Request,res:Response)
{
          try{
                    res.status(200).json({msg:"User Added!"});
          }catch(error){
                    res.status(500).json(error);
          }
}

export function AddEventUser(req:Request,res:Response)
{
          try{
                    res.status(200).json({msg:"Event Added!"})
          }catch(error){
                    res.status(500).json(error);
          }
}
export function EditUser(req:Request,res:Response)
{
          try{
                    res.status(200).json({msg:"User Edited!"});
          }catch(error){
                    res.status(500).json(error);
          }
}
export function UserDelete(req:Request,res:Response)
{
          try{
                    res.status(200).json({msg:"User Deleted!"});
          }catch(error){
                    res.status(500).json(error);
          }
}

export async function getAllUsers(req:Request,res:Response) {
          try{
                    let users:any= await User.getAllUsers();
                    res.status(200).json(users);
          
          }catch(error){
                    res.status(500).json(error);
          }
}