import { pool } from "../../config/Db"
import bcrypt from 'bcryptjs';

import jwt from "jsonwebtoken";
import config from "../../config";

const signIn = async (payrole: Record<string, unknown>) => {
    const { email, password } = payrole;

    const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [email]);

    if (result.rows.length === 0) {
        return null;
    }

    const user = result.rows[0];

    const showUserinfo = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone
    }


    const match = await bcrypt.compare(password as string, user.password);
    if (!match) {
        return false;
    }

    const jwt_token = jwt.sign({ name: user.name, email: user.email, phone: user.phone, role: user.role }, config.jwtSecret as string, {
        expiresIn: "7d"
    });

    return { jwt_token, showUserinfo };


}
export const authServer = {
    signIn,
}