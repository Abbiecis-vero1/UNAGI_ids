CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL,
    birth_date DATE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user',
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
   puzzle_code VARCHAR(10) NOT NULL,
   victim VARCHAR(100) NOT NULL,
   scene VARCHAR(100) NOT NULL,
   cause_of_death VARCHAR(100) NOT NULL,
   peculiar_element VARCHAR(100) NOT NULL,
   time_of_death_from TIME NOT NULL,
   time_of_death_to TIME NOT NULL,
   pista_puzzle VARCHAR(100) NOT NULL,
   CONSTRAINT uq_level_case UNIQUE(level_id)
);

CREATE TABLE suspects(
    id SERIAL PRIMARY KEY,
    case_id INT REFERENCES cases(id) ON DELETE CASCADE,
    name_suspect VARCHAR(100) NOT NULL,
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


INSERT INTO users (name, country, birth_date, email, password, role) VALUES 
('Admin', 'Argentina', '1995-12-09', 'admin@unagi.com', 'admin1234', 'admin'),
('Jugador', 'España', '2001-10-10', 'player@test.com', 'user1234', 'user');

INSERT INTO levels (numbers, title, sinopsis, image_url) VALUES 
(1, 'Sombras en la Mansión', 'Un magnate ha sido encontrado sin vida en su estudio privado. Nadie entró, nadie salió.', '/assets/levels/mansion_level.jpg'),
(2, 'algo', 'algo','/assets/levels/mansion_level.jpg'),
(3, 'algo', 'algo', '/assets/levels/mansion_level.jpg');

INSERT INTO user_levels (user_id, level_id, current_status) VALUES 
(1, 1, 'in_progress');

INSERT INTO cases (level_id, puzzle_code, victim, scene, cause_of_death, peculiar_element, time_of_death_from, time_of_death_to, pista_puzzle) VALUES 
(1, '9542', 'Dr. Álvaro Reyes, 52 años, curador del Museo de Antropología', 'Oficina privada del museo', 'Envenenamiento por recina', 'Falta un artefacto precolombino valioso', '21:30', '22:30', 'a'),
(2, '3719', 'María Eugenia Torres, 38 años, chef reconocida', 'Cocina de un restaurante de alta gama', 'Intoxicación por monóxido de carbono', 'El sistema de ventilación fue manipulado recientemente', '19:00', '20:00', 'e'),
(3, '2056', 'Roberto Salinas, 61 años, ingeniero civil jubilado', 'Casa quinta en las afueras de la ciudad', 'Traumatismo craneal', 'Reloj detenido exactamente a la hora del golpe', '23:30', '00:30', 'i');

INSERT INTO suspects (case_id, name_suspect, relation, motive, evidence_text, is_culprit) VALUES 
(1, 'Victoria Blackwood', 'Esposa', 'Heredar la fortuna familiar y deudas de juego', 'Recibo de compra de veneno en su bolso', TRUE),
(1, 'Alfredo Pennyworth', 'Mayordomo', 'Despedido recientemente tras 20 años de servicio', 'Huellas de zapatos en el jardín', FALSE),
(2, 'Alfredo RIVER', 'Mayordomo', 'Despedido recientemente tras 20 años de servicio', 'Huellas de zapatos en el jardín', FALSE),
(2, 'Alfredo BOCA', 'Mayordomo', 'Despedido recientemente tras 20 años de servicio', 'Huellas de zapatos en el jardín', TRUE),
(3, 'ROJO Pennyworth', 'Mayordomo', 'Despedido recientemente tras 20 años de servicio', 'Huellas de zapatos en el jardín', FALSE),
(3, 'Alfredo racing', 'Mayordomo', 'Despedido recientemente tras 20 años de servicio', 'Huellas de zapatos en el jardín', FALSE);

INSERT INTO game_drag (case_id, description, correct_category) VALUES 
(1, 'Mancha extraña en la alfombra', 'Evidencia'),
(1, 'Carta de amor antigua', 'Irrelevante'),
(1, 'Botella de vino abierta', 'Evidencia'),
(1, 'Ticket de lavandería', 'Irrelevante');

INSERT INTO interrogations (suspect_id, statement_text, correct_contradiction, wrong_option_1, wrong_option_2) VALUES 
(1, 'Yo estuve en mi habitación leyendo toda la noche, nunca bajé al estudio.', 'Las cámaras de seguridad te muestran en el pasillo a las 22:15.', 'El mayordomo dice que te vio.', 'Tu libro estaba en la sala de estar.'),
(2, 'Señor, yo solo entré para limpiar la alfombra, el Sr. Blackwood ya estaba dormido.', 'El informe forense dice que murió antes de que usted entrara.', 'Nadie limpia alfombras a medianoche.', 'La alfombra no estaba sucia.'),
(3, 'Yo estuve en la biblioteca toda la tarde.', 'Las cámaras de seguridad te muestran en el pasillo a las 22:15.', 'El mayordomo dice que te vio.', 'Tu libro estaba en la sala de estar.');
