import { Request, Response } from "express"
import { vehicleService } from "./vehicle.services"

const createVehicle = async (req: Request, res: Response) => {
    try {
        const result = await vehicleService.createVehicle(req.body);
        console.log(req.user);
        res.status(201).json({
            success: true,
            message: "Vehicle created successfully",
            data: result.rows[0]
        });
    }
    catch (err: any) {
        res.status(500).json({
            message: err.message,
        });
    }
}
const singleVehicle = async (req: Request, res: Response) => {
    console.log(req.params);
    try {
        const result = await vehicleService.singleVehicle(req.params.vehicleId as string);

        if (result.rows.length === 0) {
            res.status(200).json({
                "success": false,
                "message": "Vehicle not found",
                data: result.rows[0]
            });
        }

        res.status(200).json({
            "success": true,
            "message": "Vehicle retrieved successfully",
            data: result.rows[0]
        });
    }
    catch (err: any) {
        res.status(500).json({
            message: err.message,
        });
    }
}

const updatVehicle = async (req: Request, res: Response) => {
    try {
        const id = req.params.vehicleId;
        const updateInfo = req.body;


        const result = await vehicleService.updatVehicle(id as string, updateInfo);

        res.status(200).json({
            "success": true,
            "message": "Vehicle updated successfully",
            data: result.rows[0]
        });
    }
    catch (err: any) {
        res.status(500).json({
            message: err.message,
        });
    }

}

const deleteVehicle = async (req: Request, res: Response) => {

    try {
        const id = req.params.vehicleId;
        const result = await vehicleService.deleteVehicle(id as string);

        res.status(200).json({
            "success": true,
            "message": "Vehicle deleted successfully"
        });
    }
    catch (err: any) {
        res.status(500).json({
            message: err.message,
        });
    }

}

export const vehicleController = {
    createVehicle,
    singleVehicle,
    updatVehicle,
    deleteVehicle,
}