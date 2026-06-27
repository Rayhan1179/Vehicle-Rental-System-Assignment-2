import { pool } from "../../config/Db";
import bcrypt from "bcryptjs";

const signUp = async (payrole:Record<string,unknown>) =>{
    const {customer_id,vehicle_id,rent_start_date,rent_end_date,total_price,status} = payrole; 
    const result = await pool.query(`INSERT INTO Bookings(customer_id,vehicle_id,rent_start_date,rent_end_date,total_price,status) VALUES($1,$2,$3,$4,$5,$6) RETURNING *`, [customer_id,vehicle_id,rent_start_date,rent_end_date,total_price,status]);
    return result;
}


const allUser = async () =>{
    
    const result = await pool.query(`SELECT * FROM bookings`);
    return result;
}

const updateBooking = async(id:string,obj:Record<string,unknown>) => {
    const {customer_id,vehicle_id,rent_start_date,rent_end_date,total_price,status} = obj;
    const result = await pool.query(
        `UPDATE bookings
        SET customer_id = $1,
        vehicle_id = $2,
        rent_start_date = $3,
        rent_end_date = $4,
        total_price = $5,
        status = $6
        WHERE id = $7
        RETURNING *`,
        [customer_id,vehicle_id,rent_start_date,rent_end_date,total_price,status,id]
    );
    return result;
}




export const bookingServer = {
    signUp,

    allUser,
    updateBooking,
   
}