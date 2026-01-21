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
    country,
    birth_date,
    email,
    password) {
    try {
        const result = await pool.query('INSERT INTO users (name, country, birth_date, email, password)  VALUES ($1, $2, $3, $4, $5) RETURNING *', 
        [name, country, birth_date, email, password]
        );
        return result.rows[0];
    } catch (error) {
        console.error("Error en DB:", error);
        throw error; 
    }
}

export async function updateUser(id, name, country, birth_date, email, password, role) {
    try {
        const roleSure = role !== undefined ? role : null;
        const result = await pool.query(
            "UPDATE users SET name = $1, country=$2, birth_date=$3, email = $4, password = $5, role = COALESCE($6, role) WHERE id = $7 RETURNING *",
            [name, country, birth_date, email, password, roleSure, id]
        );
        return result.rows[0];
    } catch (error) {
        console.error("Error en DB:", error);
        throw error;
    }
}

export async function deleteUsers(id) {
    try {
        const result = await pool.query('DELETE FROM users WHERE id = $1', [id]);
        if(result.rowCount === 0){
            return undefined;
        }
        return id;
    } catch (error) {
        console.error("Error en DB:", error);
        throw error; 
    }
}

export async function getUserByEmail(email) {
    try{
        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        return result.rows[0];
    } catch(error){
        console.error("Error en DB:", error);
        throw error; 
    }
}