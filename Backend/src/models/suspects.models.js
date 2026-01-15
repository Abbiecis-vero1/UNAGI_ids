import { pool } from "../db.js";

export async function getAllSuspects() {
    try {
        const result = await pool.query("SELECT * FROM suspects");
        return result.rows;
    } catch (error) {
        console.error("Error en DB:", error);
        throw error; 
    }
}


export async function getOneSuspect(id) {
    try {
        const result = await pool.query('SELECT * FROM suspects WHERE id = $1 LIMIT 1', [id]);
        return result.rows[0];
    } catch (error) {
        console.error("Error en DB:", error);
        throw error; 
    }
}

export async function createSuspect(
    name_suspect,
    relacion,
    motivo,
    evidencia) {
    try {
        const result = await pool.query('INSERT INTO suspects ( name_suspect, relacion, motivo, evidencia) VALUES ($1, $2, $3, $4) RETURNING *', 
        [name_suspect, relacion, motivo, evidencia]
        );
        return result.rows[0];
    } catch (error) {
        console.error("Error en DB:", error);
        throw error; 
    }
}

export async function updateSuspect(id, name_suspect, relacion, motivo, evidencia) {
    try {
        const result = await pool.query(
            "UPDATE suspects SET name_suspect = $1, relacion = $2, motivo = $3, evidencia = $4 WHERE id = $5 RETURNING *",
            [name_suspect, relacion, motivo, evidencia, id]
        );
        return result.rows[0];
    } catch (error) {
        console.error("Error en DB:", error);
        throw error;
    }
}

export async function deleteSuspect(id) {
    try {
        const result = await pool.query('DELETE FROM suspects WHERE id = $1', [id]);
        if(result.rowCount === 0){
            return undefined;
        }
        return id;
    } catch (error) {
        console.error("Error en DB:", error);
        throw error; 
    }
}