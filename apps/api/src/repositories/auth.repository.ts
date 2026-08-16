import { RegisterDTO } from "@travel-together/shared";
import pool from "../config/db";

export type RegisterRepoInput = Omit<RegisterDTO, 'password'> & {
    passwordHash: string;
};


export const authRepository = {
    findByEmail: async (email: string) => {
        const SQL_QUERY = `SELECT * FROM users WHERE email = $1`;
        const values = [email];
        const res = await pool.query(SQL_QUERY, values);
        return res.rows[0];
    },

    registerUser: async (userData: RegisterRepoInput) => {
        const { fullName, email, passwordHash, phoneNumber, profileImage } = userData;
        const SQL_QUERY = `INSERT INTO users (full_name, email, password_hash, phone_number, profile_image, role, status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`
        const values = [
            fullName,
            email,
            passwordHash,
            phoneNumber,
            profileImage,
            'client',
            'active'
        ]
        const res = await pool.query(SQL_QUERY, values);
        return res.rows[0];
    },
};
