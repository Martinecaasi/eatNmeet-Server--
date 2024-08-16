import { ObjectId } from "mongodb";
import { UsersDB } from "../users/users.db";
import { EventDB } from "../event/event.db";

export class Admin{
    
     /*  private _id:ObjectId;
       private costumerNum:number;
       private user_id:number;
       private user_lstName:string;
       private user_firstName:string;
       private user_address:Address;
       private user_email:string;
       private user_password:string;
       private user_birthdate:Date;
       private user_image:string;
       private user_phoneNumber:string;
       private user_allergies:string;
       private user_kosher:boolean;
       private user_reviews:String;
       private user_eventCounter:number;
       private user_cancellationCounter:number;
       private user_hostingCounter:number;
       
       constructor(){}*/

    static async getAllUsers(): Promise<any>{
    return new UsersDB().findAll();
}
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