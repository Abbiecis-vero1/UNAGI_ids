import { pool } from "../db.js"; // Usamos pool como ella

export const levelModel = {
    // Obtener todos (GET ALL)
    findAll: async () => {
        const result = await pool.query('SELECT * FROM levels ORDER BY numbers ASC');
        return result.rows;
    },

    // Obtener uno (GET ONE)
    findById: async (id) => {
        const result = await pool.query('SELECT * FROM levels WHERE id = $1', [id]);
        return result.rows[0];
    },

    // Insertar (POST)
    create: async (data) => {
        const query = `
            INSERT INTO levels (numbers, title, sinopsis, image_url, level_status)
            VALUES ($1, $2, $3, $4, $5) RETURNING *`;
        const values = [data.numbers, data.title, data.sinopsis, data.image_url, data.level_status];
        const result = await pool.query(query, values);
        return result.rows[0];
    }
};

