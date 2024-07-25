import { Request,Response } from "express";
import { Event } from "./event.model";

export function findEvent(req:Request,res:Response)
{
          try{
                    res.status(200).json({msg:"Event Found!"});
          }catch(error){
                    res.status(500).json(error);
          }
}
export function AddNewEvent(req:Request,res:Response)
{
          try{
                    res.status(200).json({msg:"Event Added!"})
          }catch(error){
                    res.status(500).json(error);
          }
}
export function EditEvent(req:Request,res:Response)
{
          try{
                    res.status(200).json({msg:"Event Edited successfully!"});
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
export async function getAllEvents(req:Request,res:Response) {
    try{
              let events:any= await Event.getAllEvents();
              res.status(200).json(events);
    
    }catch(error){
              res.status(500).json(error);
    }
}