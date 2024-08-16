import { Request,Response } from "express";
export function AdminLogin(req:Request,res:Response)
{
          try{
                    res.status(200).json({msg:"Admin Found!"});
          }catch(error){
                    res.status(500).json(error);
          }
}

export function AddEvent(req:Request,res:Response)
{
          try{
                    res.status(200).json({msg:"Event Added!"})
          }catch(error){
                    res.status(500).json(error);
          }
}
export function AddUser(req:Request,res:Response)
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
export function EditEvent(req:Request,res:Response)
{
          try{
                    res.status(200).json({msg:"Event Edited!"});
          }catch(error){
                    res.status(500).json(error);
          }
}
export function DeleteUser(req:Request,res:Response)
{
          try{
                    res.status(200).json({msg:"User Deleted!"});
          }catch(error){
                    res.status(500).json(error);
          }
}
export function DeleteEvent(req:Request,res:Response)
{
          try{
                    res.status(200).json({msg:"Event Deleted!"});
          }catch(error){
                    res.status(500).json(error);
          }
}

