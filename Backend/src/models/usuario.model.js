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

export async function createUsers(
    name,
    email,
    password) {
    try {
        const result = await pool.query('INSERT INTO users ( name, email, password) VALUES ($1, $2, $3) RETURNING *', 
        [name, email, password]
        );
        return result.rows[0];
    } catch (error) {
        console.error("Error en DB:", error);
        throw error; 
    }
}