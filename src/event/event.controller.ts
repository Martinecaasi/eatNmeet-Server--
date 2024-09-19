import { Request,Response } from "express";
import { deleteEvent, findEventById, getAllEvents, updateEvent ,SearchEventByFilter, AddParticipant, addEvent} from "./event.model";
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
export async function getEventsNextWeek(req: Request, res: Response) {
      const today = new Date(); // Current date
      const nextWeek = new Date();
      nextWeek.setDate(today.getDate() + 7); // One week from today
    
      // Remove the time part from today's date to compare only dates
      today.setHours(0, 0, 0, 0);
      nextWeek.setHours(23, 59, 59, 999); // Set to the end of next week
    
      try {
        // Query for events with event_date between today and next week
        const events = await SearchEventByFilter({
          event_date: {
            $gte: today,  // Greater than or equal to today
            $lte: nextWeek, // Less than or equal to one week from today
          }
        });
    
        // Return the found events
        res.status(200).json(events);
      } catch (error) {
        // Handle any errors that occur during the query
        res.status(500).json({ msg: 'Error fetching events for next week', error: error });
      }
}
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
    let{event_hostLName, event_hostFName, event_date, event_time, event_kosher, event_foodType, event_location, event_price, event_warning,event_Participants,maxParticipants}=req.body;
    
    if(!event_hostLName || !event_hostFName || !event_date || !event_time || !event_foodType || !event_location || !event_price || !event_warning || !maxParticipants)
          return res.status(400).json({msg:"Missing Data"});
    try{
          let event:Eventim={
            event_hostLName, event_hostFName, event_date, event_time, event_kosher, event_foodType, event_location, event_price,event_Participants,maxParticipants, event_warning
          }
          let result= await addEvent(event);
          console.log('result',result);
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
export async function AddNewParticipant(req:Request,res:Response){
   let{_id}=req.params;
   let{event_Participant}=req.body;
   try{
         let result= await AddParticipant(_id,event_Participant);
         res.status(200).json({result});
   }   
   catch(error){
         res.status(500).json(error);
   }
}
//לעדכן maxParticipants
export async function EditEvent(req:Request,res:Response){
    let{_id}=req.params;    
    let{event_hostLName,event_hostFName,event_date,event_time,event_kosher,event_foodType,event_location,event_price,event_warning,event_Participants,maxParticipants}=req.body;
    if(!_id|| _id.length<24)
        return res.status(400).json({msg:"Wrong Id"});
    if(!event_hostLName || !event_hostFName || !event_date || !event_time || !event_kosher || !event_foodType || !event_location || !event_price || !event_warning || !maxParticipants)
        return res.status(400).json({msg:"Missing Data"});
    try{
          let result= await updateEvent(_id,event_hostLName,event_hostFName,event_date,event_time,event_kosher,event_foodType,event_location,event_price,event_Participants,maxParticipants,event_warning);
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




