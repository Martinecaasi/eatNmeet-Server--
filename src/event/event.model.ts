import { ObjectId } from "mongodb";
import { EventDB } from "./event.db";

export class Event {

    // event_hostLName: string,
    // event_hostFName: string,
    // event_date: Date,
    // event_time: string,
    // event_kosher: boolean,
    // event_foodType: string,
    // event_location: Address,
    // event_price: number | string,
    // event_warning?: string,
       
       constructor(){}

       static async getAllEvents(): Promise<any>{
          return new EventDB().findAll();
}

}
export type Address={
    city:string,
    street_Name:string,
    street_Num:number,
    appartment_Num:number,
    appartment_Floor:number,  
}
