-- 1. LIMPIEZA
DROP TABLE IF EXISTS interrogations CASCADE;
DROP TABLE IF EXISTS game_drag CASCADE;
DROP TABLE IF EXISTS suspects CASCADE;
DROP TABLE IF EXISTS cases CASCADE;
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
    CONSTRAINT fk_level FOREIGN KEY (level_id) REFERENCES levels(id) ON DELETE CASCADE,
    CONSTRAINT uq_user_level UNIQUE(user_id, level_id)
);

CREATE TABLE cases (
   id SERIAL PRIMARY KEY,
   level_id INT REFERENCES levels(id) ON DELETE CASCADE,
   puzzle_code VARCHAR (10) NOT NULL,
   victim VARCHAR(100) NOT NULL,
   scene VARCHAR(100) NOT NULL,
   cause_of_death VARCHAR(100) NOT NULL,
   peculiar_element VARCHAR(100) NOT NULL,
   time_of_death_from TIME NOT NULL,
   time_of_death_to TIME NOT NULL
);

CREATE TABLE suspects(
    id SERIAL PRIMARY KEY,
    case_id INT REFERENCES cases(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    relation VARCHAR(150),      
    motive TEXT,
    evidence_text TEXT,
    is_culprit BOOLEAN DEFAULT FALSE
);

CREATE TABLE game_drag(
    id SERIAL PRIMARY key,
    case_id INT REFERENCES cases(id) ON DELETE CASCADE,
    description VARCHAR(250) NOT NULL,
    correct_category VARCHAR(50) NOT NULL
);

CREATE TABLE interrogations (
    id SERIAL PRIMARY KEY,
    suspect_id INT REFERENCES suspects(id) ON DELETE CASCADE,
    statement_text TEXT NOT NULL,
    correct_contradiction TEXT NOT NULL,
    wrong_option_1 TEXT NOT NULL,
    wrong_option_2 TEXT NOT NULL 
);

-- 3. INSERCIÓN DE DATOS
INSERT INTO users (name, email, password) VALUES 
('Admin', 'admin@unagi.com', 'admin1234'),
('Jugador', 'player@test.com', 'user1234');

INSERT INTO levels (numbers, title, sinopsis, image_url, level_status) VALUES
(0, 'Introducción Academia', 'Bienvenido', '/img/pared_caso.png', 'available'),
(1, 'Sombras en la Mansión', 'Un magnate ha sido encontrado sin vida.', '/img/nivel1.png', 'available'),
(2, 'Bosque Sombrío', 'Alguien desapareció entre los árboles.', '/img/nivel2.png', 'available'),
(3, 'Aguas Profundas', 'Sumergete en el misterio.', '/img/nivel3.png', 'available');

INSERT INTO cases (level_id, puzzle_code, victim, scene, cause_of_death, peculiar_element, time_of_death_from, time_of_death_to) VALUES 
(2, '9542', 'Sr. Arturo Blackwood', 'Estudio Privado', 'Envenenamiento', 'Copa rota', '22:00:00', '23:30:00');

INSERT INTO suspects (case_id, name, relation, motive, evidence_text, is_culprit) VALUES 
(1, 'Victoria Blackwood', 'Esposa', 'Heredar fortuna', 'Veneno en bolso', TRUE),
(1, 'Alfredo', 'Mayordomo', 'Venganza', 'Huellas', FALSE);

INSERT INTO game_drag (case_id, description, correct_category) VALUES 
(1, 'Mancha en alfombra', 'Evidencia'),
(1, 'Ticket lavandería', 'Irrelevante');

INSERT INTO interrogations (suspect_id, statement_text, correct_contradiction, wrong_option_1, wrong_option_2) VALUES 
(1, 'Nunca bajé al estudio.', 'Las cámaras te grabaron.', 'Alfredo te vio.', 'Tu libro estaba ahí.');
