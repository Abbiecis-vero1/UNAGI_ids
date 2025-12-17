-- 1. LIMPIEZA (Primero borramos todo lo viejo)
DROP TABLE IF EXISTS user_levels CASCADE; 
DROP TABLE IF EXISTS levels CASCADE; 
DROP TABLE IF EXISTS users CASCADE;

-- 2. CREACIÓN DE TABLAS
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE levels(
    id SERIAL PRIMARY KEY,
    numbers INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    sinopsis TEXT,
    image_url VARCHAR(250),
    level_status VARCHAR(40) DEFAULT 'available'
);

CREATE TABLE user_levels (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    level_id INT NOT NULL,
    current_status VARCHAR(20) DEFAULT 'available',
    CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_level FOREIGN KEY (level_id) REFERENCES levels(id) ON DELETE CASCADE
);

-- 3. INSERCIÓN DE DATOS (Al final, cuando ya todo existe)
INSERT INTO users (name, email, password) 
VALUES 
    ('Max', 'max@test.com', 'secreto123'),
    ('Admin', 'admin@unagi.com', 'adminpass');

INSERT INTO levels (numbers, title, sinopsis, image_url, level_status)
VALUES
(0, 'Introducción Academia de detecitves', 'Bienvenido', '../img/pared_caso.png', 'available'),
(1, 'Nivel 1', 'asesinato peculiar', '../img/nivel1.png', 'available'),
(2, 'Nivel 2', 'en un bosque desaparece', '../img/nivel2.png', 'available'),
(3, 'Nivel 3', 'sumergete profundamente', '../img/nivel3.png', 'available');

