import { Request,Response } from "express";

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