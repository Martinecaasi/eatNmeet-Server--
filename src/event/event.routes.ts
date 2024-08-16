import { Router } from "express";
import { EditEvent, getAllEvents, DeleteEvent, AddNewEvent, findEvent } from "./event.controller";

const EventRouter=Router();

EventRouter.put('/FindEvent',findEvent);
EventRouter.put('/AddEvent',AddNewEvent);
EventRouter.put('/EditEvent',EditEvent);
EventRouter.delete('/Delete',DeleteEvent);
EventRouter.get('/getAll',getAllEvents);

export default EventRouter;