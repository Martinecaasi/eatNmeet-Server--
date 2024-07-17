import express,{Request,Response}from 'express';
import 'dotenv/config';
import UserRouter from './users/users.routes';


//config
//process.env.PORT --> the live server port
const PORT = process.env.PORT || 9876; 

//create the server
const server = express();

//config JSON support
server.use(express.json());

//using routes
server.use('/api/Users', UserRouter);

//run the server
server.listen(PORT, () => console.log(`[Server] http://localhost:${PORT}`));


//username- eatnmeet password-eatnmeet12!
// connection string - mongodb+srv://eatnmeet:eatnmeet12!@eatnmeet.70vcgiq.mongodb.net/?retryWrites=true&w=majority&appName=eatnmeet