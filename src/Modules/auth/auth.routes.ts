import { Router } from "express";
import { authController } from "./auth.controllers";
import auth from "../../Middleware/auth";



const router = Router();

router.post('/',authController.signIn);

export const routeAuth = router;