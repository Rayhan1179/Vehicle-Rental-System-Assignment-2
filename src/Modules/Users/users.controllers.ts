import { Request, Response } from "express";
import { userServer } from "./users.services";
import { pool } from "../../config/Db";

const signUp = async (req: Request, res: Response) => {

  try {
    const result = await userServer.signUp(req.body);

    res.status(200).json({
      success: true,
      message: "User registered successfully",
      data: result.rows[0]
    });
  }
  catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

const signIn = async (req: Request, res: Response) => {
  try {
    const result = await userServer.signIn(req.body);
    res.status(201).json({
      success: true,
      message: "Token + Userd s",
      data: result
    });
  } catch (err: any) {
    res.status(401).json({
      message: err.message
    });
  }
}

const allUser = async (req: Request, res: Response) => {
  try {
    const result = await userServer.allUser();
    res.status(201).json({
      success: true,
      message: "All users",
      data: {
        name: result.rows
      }
    });
  } catch (err: any) {
    res.status(401).json({
      message: err.message
    });
  }
}

const updateUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.userId as string;
    const obj = req.body;
    const result = await userServer.updateUser(id, obj);
    res.status(201).json({
      success: true,
      message: "All users",
      data: result.rows
    });
  } catch (err: any) {
    res.status(401).json({
      message: err.message
    });
  }
}
const deleteUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.userId;
    const result = await userServer.deleteUser(id as string);
    if (result.rowCount === 0) {
      res.status(500).json({
        message: "Not Deleted Successfully"
      })
    }else {
      res.status(500).json({
        "success": true,
        "message": "User deleted successfully"
      })
    }
  }
  catch (err: any) {
    res.status(500).json({
      message: err.message,
    });
  }

}


export const userController = {
  signUp,
  signIn,
  allUser,
  updateUser,
  deleteUser

}