import { pool } from "../../config/Db"

const viewallVehicle = async () =>{
    const result = await pool.query(`SELECT * FROM vehicles`);
    return result;
}
export const vehiclesService = {
    viewallVehicle,
}