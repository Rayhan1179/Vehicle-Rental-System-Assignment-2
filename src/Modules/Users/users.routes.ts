import { Router } from "express";
import { userController } from "./users.controllers";
import auth from "../../Middleware/auth";


const router = Router();

router.post("/v1/auth/signup",userController.signUp);
router.get("/",auth("admin"),userController.allUser);
router.put("/:userId",auth("admin"),userController.updateUser);
router.delete("/:userId",auth("admin"),userController.deleteUser);





export const routeUsers = router;