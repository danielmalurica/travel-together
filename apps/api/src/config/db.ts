import { Pool } from "pg";
import { env } from "./env";

const pool = new Pool({
    connectionString: env.DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
    ssl: { rejectUnauthorized: false },
});

export const verifyConnection = async () => {
    try {
        const client = await pool.connect();
        console.log(`Connected to database`);
        client.release();
    } catch (error) {
        console.log("Databases connection failed: " + error);
    }
};


export default pool;
