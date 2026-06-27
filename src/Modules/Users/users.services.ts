import { pool } from "../../config/Db";
import bcrypt from "bcryptjs";

const signUp = async (payrole:Record<string,unknown>) =>{
    const {name,email,password,phone,role} = payrole;
    const hashPassword =await bcrypt.hash(password as string,10);
    const result = await pool.query(`INSERT INTO users(name,email,password,phone,role) VALUES($1,$2,$3,$4,$5) RETURNING *`, [name,email,hashPassword,phone,role]);
    return result;
}

const signIn = async (payrole:Record<string,unknown>) =>{
    const {email} = payrole;
    const result = await pool.query(`SELECT * FROM users WHERE email = $1`,[email]);
    return result;
}
const allUser = async () =>{
    
    const result = await pool.query(`SELECT * FROM users`);
    return result;
}

const updateUser = async(id:string,obj:Record<string,unknown>) => {
    const {name,email,password,phone,role} = obj;
    const result = await pool.query(
        `UPDATE users
        SET name = $1,
        email = $2,
        password = $3,
        phone = $4,
        role = $5
        WHERE id = $6
        RETURNING *`,
        [
            name,
            email,
            password,
            phone,
            role,
            id
        ]
    );
    return result;
}


const deleteUser = async (id: string) => {
    
    const result = await pool.query("DELETE FROM users WHERE id = $1", [id]);

    return result;

}

export const userServer = {
    signUp,
    signIn,
    allUser,
    updateUser,
    deleteUser
}