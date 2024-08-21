import { MongoClient } from "mongodb";
import { UsersDB } from "../users/users.db";
import { EventDB } from "../event/event.db";
export class AdminDB{
          connection_string: string;
          db_name:string;
          client:MongoClient;
          collection="admin";
          collectionUsers="users";
          collectionEvents="events";

          constructor(){
                    this.connection_string=process.env.CONNCTION_STRING as string;
                    this.db_name=process.env.DB_NAME as string;
                    this.client=new MongoClient(this.connection_string);
          }
          async findAllUsers(query={},projection={}){
            try{
                await this.client.connect();
                return await this.client.db(this.db_name).collection(this.collectionUsers).find(query,{projection}).toArray();      
            }catch(error){
                 throw error;     
            }
            finally{
                  this.client.close();
            }
  }
  async findAllEvents(query={},projection={}){
    try{
        await this.client.connect();
        return await this.client.db(this.db_name).collection(this.collectionEvents).find(query,{projection}).toArray();      
    }catch(error){
         throw error;     
    }
    finally{
          this.client.close();
    }
}
}