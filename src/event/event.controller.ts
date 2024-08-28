import { Request,Response } from "express";
import { deleteEvent, getAllEvents, updateEvent } from "./event.model";
import { insertEvent } from "./event.db";
import { Event } from "./event.types";

export async function getAll(req:Request,res:Response) {
    
    try{
              let events = await getAllEvents();
              if(events?.length==0)
                 res.status(200).json({msg:"No Events Found!",events});
              else  
                res.status(200).json(events);
    
    }catch(error){
              res.status(500).json(error);
    }
}

export async function getEventById(req:Request,res:Response) {

          let{_id}=req.params;
          
          if(!_id|| _id.length<24)
                    return res.status(400).json({msg:"Wrong Id"});
          try{
                    let event= await getAllEvents(_id);
                    if(!event)
                    res.status(400).json({msg:"Event Not Found!"});
                    else
                    res.status(200).json({event});
          }catch(error){
                    res.status(500).json(error);
          }
          
}
export async function AddNewEvent(req:Request,res:Response){
    let{event_hostLName, event_hostFName, event_date, event_time, event_kosher, event_foodType, event_location, event_price, event_warning}=req.body;
    if(!event_hostLName || !event_hostFName || !event_date || !event_time || !event_kosher || !event_foodType || !event_location || !event_price || !event_warning)
          return res.status(400).json({msg:"Missing Data"});
    try{
          let event:Event={
            event_hostLName, event_hostFName, event_date, event_time, event_kosher, event_foodType, event_location, event_price, event_warning
          }
          let result= await insertEvent(event);
          if(!result)
            res.status(400).json({msg:"Event Not Added!"});
          else{
            event._id=result.insertedId;
            res.status(200).json({event});
          }   
          
    }catch(error){
          res.status(500).json(error);
    }

}
export async function EditEvent(req:Request,res:Response){
    let{_id}=req.params;    
    let{event_name,event_description,event_startDate,event_endDate,event_image}=req.body;
    if(!_id|| _id.length<24)
        return res.status(400).json({msg:"Wrong Id"});
    if(!event_name || !event_description || !event_startDate || !event_endDate || !event_image)
        return res.status(400).json({msg:"Missing Data"});
    try{
          let result= await updateEvent(_id,event_name,event_description,event_startDate,event_endDate,event_image);
          res.status(200).json({result});
    }catch(error){
          res.status(500).json(error);
    }

}

export async function PhysicallyDeleteEvent(req:Request,res:Response){
    let{_id}=req.params;
    if(!_id|| _id.length<24)
          return res.status(400).json({msg:"Wrong Id"});
    try{
          let result= await deleteEvent(_id);
          res.status(201).json({result});
    }catch(error){
          res.status(500).json(error);
    }
}

export async function LogiclyDeleteEvent(req:Request,res:Response){
    let{_id}=req.params;
    if(!_id|| _id.length<24)
          return res.status(400).json({msg:"Wrong Id"});
    try{
          let result= await deleteEvent(_id);
          res.status(201).json({result});
    }catch(error){
          res.status(500).json(error);
    }
}




