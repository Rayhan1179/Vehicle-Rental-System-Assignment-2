import { Request, Response } from "express";
import { bookingServer } from "./booking.services";

const signUp = async (req: Request, res: Response) => {

  try {
    const result = await bookingServer.signUp(req.body);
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



const allUser = async (req: Request, res: Response) => {
  try {
    const result = await bookingServer.allUser();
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

const updateBooking = async (req: Request, res: Response) => {
  try {
    const id = req.params.userId as string;
    const obj = req.body;
    const result = await bookingServer.updateBooking(id, obj);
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



export const bookingController = {
  signUp,
  // signIn,
  allUser,
  updateBooking,
  // deleteUser

}