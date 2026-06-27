import { pool } from "../../config/Db"

const createVehicle = async (payrole: Record<string, unknown>) => {
    const { vehicle_name, type, registration_number, daily_rent_price, availability_status } = payrole;
    const result = await pool.query(`INSERT INTO Vehicles(vehicle_name,type,registration_number,daily_rent_price,availability_status) VALUES($1,$2,$3,$4,$5) RETURNING *`, [vehicle_name, type, registration_number, daily_rent_price, availability_status]);
    return result;
}
const singleVehicle = async (id: string) => {
    const result = await pool.query("SELECT * FROM vehicles WHERE id = $1", [id]);
    return result;
}
const updatVehicle = async (id: string, payrole: Record<string, unknown>) => {
    const { vehicle_name, type, registration_number, daily_rent_price, availability_status } = payrole;
    const result = await pool.query(
        `UPDATE vehicles
        SET vehicle_name = $1,
        type = $2,
        registration_number = $3,
        daily_rent_price = $4,
        availability_status = $5
        WHERE id = $6
        RETURNING *`,
        [
            vehicle_name,
            type,
            registration_number,
            daily_rent_price,
            availability_status,
            id
        ]
    );

    return result;

}

const deleteVehicle = async (id: string) => {
    
    const result = await pool.query("DELETE FROM vehicles WHERE id = $1", [id]);

    return result;

}
export const vehicleService = {
    createVehicle,
    singleVehicle,
    updatVehicle,
    deleteVehicle

}