// higher order function return korba function ka

import { NextFunction, Request, Response } from "express"
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config";

const auth = (...roles:string[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token = req.headers.authorization;
            if (!token) {
                res.status(500).json({
                    message: "You are not allowed!!"
                });
            }
            const decode = jwt.verify(token as string, config.jwtSecret as string)  as JwtPayload;
            console.log(decode);

            req.user = decode;
            
            if(roles.length && !roles.includes(decode.role)){
                return res.status(500).json({
                    message:"Unauthorized!!!"
                });
            }

            next();
        }
        catch(err:any){
            res.status(500).json({
                message:err.message
            });
        }
    }
}

export default auth;