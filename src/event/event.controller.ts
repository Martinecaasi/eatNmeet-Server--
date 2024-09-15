import { Request,Response } from "express";
import { deleteEvent, findEventById, getAllEvents, updateEvent ,SearchEventByFilter} from "./event.model";
import { insertEvent } from "./event.db";
import { Eventim } from "./event.types";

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

export async function SearchEvent(req:Request,res:Response) {
      try{
            let events=await SearchEventByFilter(req.body);
            if(events?.length==0)
                  res.status(200).json({msg:"No Events Found That Match Your Search",events});
               else  
                 res.status(200).json(events);
      }catch(error){
            res.status(500).json(error);
      }      
}
// האירועים שמתקיימים בשבועיים הקרובים
// export async function getEventsForNextWeek(req: Request, res: Response) {
//       const today = new Date(); // תאריך נוכחי
//       const nextWeek = new Date();
//       nextWeek.setDate(today.getDate() + 14); 
    
//       try {
//         const events = await findAllEvents({
//           event_date: {
//             $gte: today,  
//             $lte: nextWeek, 
//           },
//         });
//         res.status(200).json(events); 
//       } catch (error) {
//         res.status(500).json({ msg: 'Error fetching events for next week', error });
//       }
//     }

export async function getEventById(req:Request,res:Response) {

          let{id}=req.params;
          
          if(!id|| id.length<24)
                    return res.status(400).json({msg:"Wrong Id"});
          try{
                    let event= await findEventById(id);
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
          let event:Eventim={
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
    let{event_hostLName,event_hostFName,event_date,event_time,event_kosher,event_foodType,event_location,event_price,event_warning}=req.body;
    if(!_id|| _id.length<24)
        return res.status(400).json({msg:"Wrong Id"});
    if(!event_hostLName || !event_hostFName || !event_date || !event_time || !event_kosher || !event_foodType || !event_location || !event_price || !event_warning)
        return res.status(400).json({msg:"Missing Data"});
    try{
          let result= await updateEvent(_id,event_hostLName,event_hostFName,event_date,event_time,event_kosher,event_foodType,event_location,event_price,event_warning);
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




