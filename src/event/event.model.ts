import { ObjectId } from "mongodb";
import { checkIfDocumnetExistsEvents, deActivateEvent, findAllEvents, insertEvent, updateDocEvent } from "./event.db";
import { Event} from './event.types';

export async function getAllEvents(_id:string) {
    let query={
        $or:[
            {isActive:{$exists:false}},
            {isActive:true}
        ]
    }
    return await findAllEvents(query);  
}

export async function getEventById(_id:string) {
    try{
        let query={_id:new ObjectId(_id)};
        let events= await findAllEvents(query);
        return events[0];
    }catch(error){
        throw error;
    }
}

export async function addEvent(event:Event) {
    try{
        let query={_id:new ObjectId(event._id)};
        let eventEx=await checkIfDocumnetExistsEvents(query);
        if(eventEx>0){
          console.log('eventEx',eventEx);
          throw new Error("Event Already Exists!");
        }
        return await insertEvent(event);
    }catch(error){
        throw error;
    }
}

export async function updateEvent(_id:string,event_hostLName: string,event_hostFName: string,event_date: Date,event_time: string,event_kosher: boolean,event_foodType: string,event_location: Address,event_price: number | string,event_warning?: string) {
    try{
        let event:Event={
            _id:new ObjectId(_id), event_hostLName, event_hostFName, event_date, event_time, event_kosher, event_foodType, event_location, event_price, event_warning
        }
        return await updateDocEvent(event);
    }catch(error){
        throw error;
    }
}

export async function deActiveEvent(_id:string) {
    try{
        return await deActivateEvent(_id);
    }catch(error){
        throw error;
    }
}
    


export async function deleteEvent(_id:string) {
    try{
        return await deleteEvent(_id);
    }catch(error){
        throw error;
    }
}




export { Event };

