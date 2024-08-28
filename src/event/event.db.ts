import{MongoClient,ObjectId}from 'mongodb';

const EventDB={
         connection_string: process.env.CONNECTION_STRING as string,
          db_name:process.env.DB_NAME,
          client:MongoClient,
          collection: "events",

          constructor(){
                    this.connection_string=process.env.CONNECTION_STRING as string;
                    this.db_name=process.env.DB_NAME as string;
                    //this.client=new MongoClient(this.connection_string);
          }
}

export async function findAllEvents(query={},projection={}){
    let mongo= new MongoClient(EventDB.connection_string);
    try{
        await mongo.connect();
        let events= await mongo.db(EventDB.db_name).collection(EventDB.collection).find(query,{projection}).toArray();
        return events;
    }catch(error){
        throw error;
    }finally{
        mongo.close();
    }
}

export async function checkIfDocumnetExistsEvents(query={}){
    let mongo= new MongoClient(EventDB.connection_string);
    try{
        await mongo.connect();
       return await mongo.db(EventDB.db_name).collection(EventDB.collection).countDocuments(query);
    }catch(error){
        throw error;
    }finally{
        mongo.close();
    }
}

export async function insertEvent(event:Event){
    let mongo= new MongoClient(EventDB.connection_string);
    try{
        await mongo.connect();
        await mongo.db(EventDB.db_name).collection(EventDB.collection).insertOne(event);
    }catch(error){
        throw error;
    }finally{
        mongo.close();
    }
}

export async function updateDocEvent(event:Event){
    let mongo= new MongoClient(EventDB.connection_string);
    try{
        await mongo.connect();
        return await mongo.db(EventDB.db_name).collection(EventDB.collection).updateOne(
            {_id:event._id},
            {$set:event}
        );
    }catch(error){
        throw error;
    }finally{
        mongo.close();
    }
}

export async function deActivateEvent(id:string){
    let mongo= new MongoClient(EventDB.connection_string);
    try{
        await mongo.connect();
        return await mongo.db(EventDB.db_name).collection(EventDB.collection).updateOne(
            {_id:new ObjectId(id)},
            {$set:{event_active:false}}
        );
    }catch(error){
        throw error;
    }finally{
        mongo.close();
    }
}

export async function deleteEvent(id:string){
    let mongo= new MongoClient(EventDB.connection_string);
    try{
        await mongo.connect();
        return await mongo.db(EventDB.db_name).collection(EventDB.collection).deleteOne(
            {_id:new ObjectId(id)}
        );
    }catch(error){
        throw error;
    }finally{
        mongo.close();
    }
}