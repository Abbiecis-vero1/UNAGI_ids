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
        const values = [data.numbers,
        data.title,
        data.sinopsis || null,        // Si no viene, usa null
        data.image_url || null,       // Si no viene, usa null  
        data.level_status || 'locked' // Si no viene, usa 'locked'
    ];
        const result = await pool.query(query, values);
        return result.rows[0];
    },

    update: async (id, data) => {
        const query = `
            UPDATE levels
            SET numbers = $1, title = $2, sinopsis = $3, image_url = $4, level_status = $5
            WHERE id = $6 RETURNING *`;
        const values = [data.numbers, data.title, data.sinopsis, data.image_url, data.level_status, id];
        const result = await pool.query(query, values);
        return result.rows[0];

    },

    delete: async (id) => {
        const result = await pool.query('DELETE FROM levels WHERE id = $1 RETURNING *', [id]);
        return result.rows[0];
    }
};

