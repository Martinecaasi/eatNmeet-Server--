import { Router } from "express";
import { getAllEvents, getEventById } from "./event.model";
import { AddNewEvent, EditEvent, LogiclyDeleteEvent } from "./event.controller";

const EventRouter=Router();

EventRouter.post('/GetAllEvents',getAllEvents);
EventRouter.get('/:_id',getEventById);
EventRouter.post('/AddEvent',AddNewEvent);
EventRouter.put('/EditEvent/:_id',EditEvent);
EventRouter.delete('/Logic/delete/:_id',LogiclyDeleteEvent);
EventRouter.delete('/Physic/delete/:_id',LogiclyDeleteEvent);


export default EventRouter;