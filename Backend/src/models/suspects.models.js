import { pool } from "../db.js";

export async function getAllSuspects() {
    try {
        const result = await pool.query(
            "SELECT * FROM suspects ORDER BY id DESC"
        );
        return result.rows;
    } catch (error) {
        console.error("Error en DB:", error);
        throw error; 
    }
}

export async function getSuspectsByCase(case_id) {
    try {
        const result = await pool.query(
            "SELECT * FROM suspects WHERE case_id = $1 ORDER BY id DESC", 
            [case_id]
        );
        return result.rows;
    } catch (error) {
        console.error("Error en DB:", error);
        throw error; 
    }
}

export async function getOneSuspect(id) {
    try {
        const result = await pool.query(
            'SELECT * FROM suspects WHERE id = $1 LIMIT 1', 
            [id]
        );
        return result.rows[0];
    } catch (error) {
        console.error("Error en DB:", error);
        throw error; 
    }
}

export async function createSuspect(case_id, name_suspect, relation, motive, evidence_text, is_culprit) {
    try {
        const result = await pool.query(
            `INSERT INTO suspects 
             (case_id, name_suspect, relation, motive, evidence_text, is_culprit) 
             VALUES ($1, $2, $3, $4, $5, $6) 
             RETURNING *`,
            [case_id, name_suspect, relation, motive, evidence_text, is_culprit]
        );
        return result.rows[0];
    } catch (error) {
        console.error("Error en createSuspect:", error.message);
        throw error;
    }
}

export async function updateSuspect(id, name_suspect, relation, motive, evidence_text, is_culprit) {
    try {
        const result = await pool.query(
            `UPDATE suspects 
             SET name_suspect = $1,
                 relation = $2, 
                 motive = $3, 
                 evidence_text = $4, 
                 is_culprit = $5
             WHERE id = $6 
             RETURNING *`,
            [name_suspect, relation, motive, evidence_text, is_culprit, id]
        );
        
        return result.rows[0];
    } catch (error) {
        console.error("Error en updateSuspect:", error.message);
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