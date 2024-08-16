import{MongoClient,ObjectId}from 'mongodb';

export class EventDB{
         connection_string: string;
          db_name:string;
          client:MongoClient;
          collection= "eatnmeet-events";

          constructor(){
                    this.connection_string=process.env.CONNECTION_STRING as string;
                    this.db_name=process.env.DB_NAME as string;
                    this.client=new MongoClient(this.connection_string);
          }

          async findAll(query={},projection={}){
                    try{
                        await this.client.connect();
                        return await this.client.db(this.db_name).collection(this.collection).find(query,{projection}).toArray();      
                    }catch(error){
                         throw error;     
                    }
                    finally{
                          this.client.close();
                    }
          }
}