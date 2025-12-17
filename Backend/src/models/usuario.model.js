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

export async function updateUser(id, name, email, password) {
    try {
        const result = await pool.query(
            "UPDATE users SET name = $1, email = $2, password = $3 WHERE id = $4 RETURNING *",
            [name, email, password, id]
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
