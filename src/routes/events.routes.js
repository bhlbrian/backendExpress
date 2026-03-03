import { Router } from "express";
import { getEventAll, createEvent, updateEvent, deleteEvent } from "../app/events/events.controller.js";
import verificarToken from "../app/middleware/verifyToken.js";

const router = Router();

router.get('/api/events', /* verificarToken, */ getEventAll)

router.post('/api/events', verificarToken, createEvent)

router.put('/api/events/:id', verificarToken, updateEvent)

router.delete('/api/events/:id/:userId', deleteEvent)

export default router;