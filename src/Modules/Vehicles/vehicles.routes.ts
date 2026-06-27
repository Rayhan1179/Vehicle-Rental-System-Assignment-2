import { Router } from "express";
import { vehicleController } from "../Vehicle/vehicle.controllers";
import { vehiclesController } from "./vehicles.controller";





const router = Router();

router.get('/',vehiclesController.viewallVehicle);

export const routeVehicles = router;