import { Router } from "express";
import { examenGet } from "../app/examen/examen.controller.js";

const router = Router();

router.get('/examen', examenGet)

export default router;