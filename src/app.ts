import express, { Request, Response } from "express";
import initDB from "./config/Db";
import config from "./config";
import { routeUsers } from "./Modules/Users/users.routes";
import { routeAuth } from "./Modules/auth/auth.routes";
import { routeVehicle } from "./Modules/Vehicle/vehicle.routes";
import { routeVehicles } from "./Modules/Vehicles/vehicles.routes";
import { routeBooking } from "./Modules/Booking/booking.routes";


const app = express();

app.use(express.json());

const port = config.port;


initDB();

app.use("/api",routeUsers);

app.use("/api/v1/auth/signin",routeAuth);
app.use("/api/v1/vehicles",routeVehicle);
app.use("/api/v1/vehicles",routeVehicles);
app.use("/api/v1/users",routeUsers)
app.use("/",routeBooking)


export default app;