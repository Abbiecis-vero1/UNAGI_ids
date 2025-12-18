-- Tabla para sospechosos del juego
CREATE TABLE IF NOT EXISTS suspects (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    relacion VARCHAR(100) NOT NULL,
    motivo TEXT NOT NULL,
    evidencia TEXT NOT NULL,
    alibi TEXT,
    imagen_url VARCHAR(255),
    nivel_asociado INTEGER DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


