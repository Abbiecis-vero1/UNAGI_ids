import { pool } from "../db.js";

export async function getAllUsers() {
    try {
        const result = await pool.query("SELECT * FROM users");
        return result.rows;
    } catch (error) {
        console.error("Error en DB:", error);
        throw error; 
    }
}

export async function getOneUsers(id) {
    try {
        const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
        return result.rows[0];
    } catch (error) {
        console.error("Error en DB:", error);
        throw error; 
    }
}
