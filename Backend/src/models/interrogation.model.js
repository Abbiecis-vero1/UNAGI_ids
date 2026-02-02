import { pool } from "../db.js";

const Interrogation = {
    getByCaseId: async (caseId) => {
        try {
            const query = `
                SELECT 
                    i.*,
                    i.suspect_id,
                    i.statement_text,
                    i.correct_contradiction,
                    i.wrong_option_1,
                    i.wrong_option_2,
                    s.name_suspect AS suspect_name
                FROM interrogations i
                JOIN suspects s ON i.suspect_id = s.id
                WHERE s.case_id = $1`;
            
             const { rows } = await pool.query(query, [caseId]);
            return rows;
        } catch (error) {
            console.error("Error en DB:", error);
            throw error; 
        }
    },

    create: async (data) => {
        const query = `
            INSERT INTO interrogations 
            (suspect_id, statement_text, correct_contradiction, wrong_option_1, wrong_option_2)
            VALUES ($1, $2, $3, $4, $5) RETURNING *`;
        const values = [
            data.suspect_id, 
            data.statement_text, 
            data.correct_contradiction, 
            data.wrong_option_1, 
            data.wrong_option_2
        ];
        const { rows } = await pool.query(query, values);
        return rows[0];
    },

    update: async (id, data) => {
        const { statement_text, correct_contradiction, wrong_option_1, wrong_option_2 } = data;
        const query = `
            UPDATE interrogations 
            SET statement_text = $1, correct_contradiction = $2, wrong_option_1 = $3, wrong_option_2 = $4
            WHERE id = $5 RETURNING *`;
        const { rows } = await pool.query(query, [statement_text, correct_contradiction, wrong_option_1, wrong_option_2, id]);
        return rows[0];
    },

    
    delete: async (id) => {
        const result = await pool.query('DELETE FROM interrogations WHERE id = $1', [id]);
        return result.rowCount > 0;
    }
};

export default Interrogation;

