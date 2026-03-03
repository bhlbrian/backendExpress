import { Router } from "express";
import { getAllUsers, createUsuario, userLogin } from "../app/users/user.Controller.js";
import verificarToken from "../app/middleware/verifyToken.js";

const router = Router();

router.get('/api/profile', verificarToken, getAllUsers)

router.post('/api/register', createUsuario)

router.post('/api/login', userLogin)

export default router;