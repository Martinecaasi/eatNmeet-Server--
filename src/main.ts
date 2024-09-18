import express,{Request,Response}from 'express';
import 'dotenv/config';
import UserRouter from './users/users.routes';
import AdminRouter from './admin/admin.routes';
import EventRouter from './event/event.routes';
import cors from 'cors';




//config
//process.env.PORT --> the live server port
const PORT = process.env.PORT || 9876; 

//create the server
const server = express();

//config JSON support
server.use(express.json());
server.use(cors());

//using routes
server.use('/api/Users', UserRouter);
server.use('/api/AdminRouter',AdminRouter);
server.use('/api/Events',EventRouter)

//run the server
server.listen(PORT, () => console.log(`[Server] http://localhost:${PORT}`));




//username- eatnmeet password-eatnmeet12!
// connection string - mongodb+srv://eatnmeet:eatnmeet12!@eatnmeet.70vcgiq.mongodb.net/?retryWrites=true&w=majority&appName=eatnmeet