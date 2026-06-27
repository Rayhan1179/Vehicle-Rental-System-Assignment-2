import { Router } from "express";
import { vehicleController } from "./vehicle.controllers";
import auth from "../../Middleware/auth";



const router = Router();

router.post('/',auth("admin"),vehicleController.createVehicle);
router.get("/:vehicleId",vehicleController.singleVehicle);
router.put("/:vehicleId",auth("admin"),vehicleController.updatVehicle);
router.delete("/:vehicleId",auth("admin"),vehicleController.deleteVehicle);


export const routeVehicle = router;