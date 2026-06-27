import { Request, Response } from "express";
import { authServer } from "./auth.services";

const signIn = async (req:Request,res:Response) =>{
const result = await authServer.signIn(req.body)
    try{
        res.status(200).json({
            success:true,
            message:"Login successful",
            data:result
        });
    }
    catch(err:any){
        res.status(500).json({
            message:err.message
        });
    }
}

export const authController = {signIn};