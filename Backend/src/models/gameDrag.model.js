import { pool } from "../db.js";


export async function getDragItemsByCaseId(id) {
    try {
        const result = await pool.query('SELECT * FROM game_drag WHERE case_id = $1', [id]);
        return result.rows;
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

export async function deleteDragItem(id) {
    try {
        const result = await pool.query('DELETE FROM game_drag WHERE id = $1', [id]);
        if(result.rowCount === 0){
            return undefined;
        }
        return id;
    } catch (error) {
        console.error("Error en DB:", error);
        throw error; 
    }
}
