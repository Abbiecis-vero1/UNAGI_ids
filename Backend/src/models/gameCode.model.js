import { pool } from "../db.js";

export async function verifyCode(caseId, inputCode) {
    try {
        console.log("Servidor verificando Case ID:", caseId, "con Código:", inputCode);
        
        const query = 'SELECT puzzle_code, pista_puzzle FROM cases WHERE id = $1';
        const result = await pool.query(query, [caseId]);
        
        if (result.rows.length === 0) {
            console.log("No se encontró ningún caso con ese ID");
            return { success: false }; 
        }

        const dbRecord = result.rows[0];
        console.log("Datos encontrados en BD:", dbRecord);

        const dbCode = dbRecord.puzzle_code ? dbRecord.puzzle_code.toString().trim() : null;
        const userCode = inputCode ? inputCode.toString().trim() : "";

        const isMatch = (dbCode !== null && dbCode === userCode);
        
        if (isMatch) {
            return { 
                success: true, 
                clue: dbRecord.pista_puzzle 
            };
        }
        return { success: false };
        
    } catch (error) {
        console.error("Error en DB:", error);
        throw error;
    }
}