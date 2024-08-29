import { Router } from "express";
import { AddNewEvent, EditEvent, LogiclyDeleteEvent, getAll, getEventById } from "./event.controller";

const EventRouter=Router();

EventRouter.post('/GetAllEvents',getAll);
EventRouter.get('/find/:id',getEventById);
EventRouter.post('/AddEvent',AddNewEvent);
EventRouter.put('/EditEvent/:_id',EditEvent);
EventRouter.delete('/Logic/delete/:_id',LogiclyDeleteEvent);
EventRouter.delete('/Physic/delete/:_id',LogiclyDeleteEvent);


export default EventRouter;