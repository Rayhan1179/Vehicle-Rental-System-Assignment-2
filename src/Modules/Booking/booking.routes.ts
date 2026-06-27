import { Router } from "express";
import { bookingController } from "./booking.controllers";
import auth from "../../Middleware/auth";


const router = Router();

router.post("/api/v1/bookings",auth("admin","Customers"),bookingController.signUp);
router.get("/api/v1/bookings",auth("admin","Customers"),bookingController.allUser);
router.put("/api/v1/bookings/:bookingId",auth("admin","Customers"),bookingController.allUser);







export const routeBooking = router;