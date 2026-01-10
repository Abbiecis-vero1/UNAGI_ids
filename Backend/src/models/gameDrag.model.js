import { pool } from "../db.js";


export async function getDragItemsByCaseId(id) {
    try {
        const result = await pool.query('SELECT * FROM game_drag WHERE id = $1', [id]);
        return result.rows[0];
    } catch (error) {
        console.error("Error en DB:", error);
        throw error; 
    }
}

export async function createDragItem(
    case_id,
    description,
    correct_category) {
    try {
        const result = await pool.query('INSERT INTO game_drag (case_id, description, correct_category)  VALUES ($1, $2, $3) RETURNING *', 
        [case_id, description, correct_category]
        );
        return result.rows[0];
    } catch (error) {
        console.error("Error en DB:", error);
        throw error; 
    }
}