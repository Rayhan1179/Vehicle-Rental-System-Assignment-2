import { Request, Response } from "express";
import { vehiclesService } from "./vehicles.services";

const viewallVehicle = async (req:Request,res:Response) => {
    try{
        const result = await vehiclesService.viewallVehicle();
        if(result.rows.length === 0){
            res.status(200).json({
                success:true,
                message:"No vehicles found",
                data:result.rows
            });
        }
        res.status(200).json({
                success:true,
                message:"Vehicles retrieved successfully",
                data:result.rows
            });
    }
    catch(err:any){
        res.status(500).json({
                success:true,
                message:err.message
            });
    }

}

export const vehiclesController = {
    viewallVehicle,
}