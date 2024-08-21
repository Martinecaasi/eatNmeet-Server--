import { Router } from "express";
import { EditEvent, getAllEvents, DeleteEvent, AddNewEvent, findEvent } from "./event.controller";

const EventRouter=Router();

EventRouter.post('/FindEvent',findEvent);
EventRouter.post('/AddEvent',AddNewEvent);
EventRouter.put('/EditEvent',EditEvent);
EventRouter.delete('/Delete',DeleteEvent);
EventRouter.get('/getAll',getAllEvents);

export default EventRouter;