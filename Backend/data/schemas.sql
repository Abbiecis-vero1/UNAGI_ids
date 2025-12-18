CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (name, country, email, password) 
VALUES 
    ('Max', 'max@test.com', 'secreto123'),
    ('Admin', 'admin@unagi.com', 'adminpass');


CREATE TABLE cases (
   id SERIAL PRIMARY KEY,
   victim VARCHAR(100) NOT NULL,
   scene VARCHAR(100) NOT NULL,
   cause_of_death VARCHAR(100) NOT NULL,
   peculiar_element VARCHAR(100) NOT NULL,
   time_of_death_from TIME NOT NULL,
   time_of_death_to TIME NOT NULL,
   level_id integer references level(id)
);

INSERT INTO cases (victim, scene, cause_of_death, peculiar_element, time_of_death_from, time_of_death_to, level_id)
VALUES
    ('Dr. Álvaro Reyes, 52 años, curador del Museo de Antropología', 'Oficina privada del museo', 'Envenenamiento por recina', 'Falta un artefacto precolombino valioso', '21:30', '22:30', 1),
    ('María Eugenia Torres, 38 años, chef reconocida', 'Cocina de un restaurante de alta gama', 'Intoxicación por monóxido de carbono', 'El sistema de ventilación fue manipulado recientemente', '19:00', '20:00', 2),
    ('Roberto Salinas, 61 años, ingeniero civil jubilado', 'Casa quinta en las afueras de la ciudad', 'Traumatismo craneal', 'Reloj detenido exactamente a la hora del golpe', '23:30', '00:30', 3);

