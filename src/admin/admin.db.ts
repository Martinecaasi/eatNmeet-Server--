import { MongoClient } from "mongodb";

export class AdminDB{
          connection_string: string;
          db_name:string;
          client:MongoClient;
          collection="eatnmeet-Admin";

          constructor(){
                    this.connection_string=process.env.CONNCTION_STRING as string;
                    this.db_name=process.env.DB_NAME as string;
                    this.client=new MongoClient(this.connection_string);
          }
}