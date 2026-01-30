import { pool } from "../db.js";

export async function verifyCode(caseId, inputCode) {
    try {
        
        console.log("Servidor verificando Case ID:", caseId, "con Código:", inputCode);

        const query = 'SELECT puzzle_code FROM cases WHERE id = $1';
        const result = await pool.query(query, [caseId]);
        
        if (result.rows.length === 0) {
            console.log("No se encontró ningún caso con ese ID");
            return false;
        }

        const correctCode = result.rows[0].puzzle_code;
        console.log("Código correcto en BD es:", correctCode);

        return correctCode.toString().trim() === inputCode.toString().trim();
        
    } catch (error) {
        console.error("Error en DB:", error);
        throw error;
    }
}