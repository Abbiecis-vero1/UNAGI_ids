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
(1, 'Última Función en el Grand Opera', 'La soprano estrella colapsó. El telón cayó, pero el asesino dejó un rastro digital en los accesos.', 'https://us.123rf.com/450wm/duha127/duha1272304/duha127230400352/211458408-interior-del-teatro-bolshoi-de-mosc%C3%BA.jpg?ver=6'),
(2, 'El Algoritmo Mortal', 'Un genio muerto en un búnker. El sistema de refrigeración fue manipulado físicamente.', 'https://definicion.de/wp-content/uploads/2012/10/subterraneo.jpg'),
(3, 'Cenizas en el Viñedo', 'Muerte por polen en una cava. El año de la reserva de vino oculta la verdad.', 'https://www.cava.wine/media/images/Cava-Do-Conservacion.2e16d0ba.fill-800x800.png'),
(4, 'Crisis en Boedo', 'El presidente de San Lorenzo hallado sin vida. El asesino dejó una marca de identidad cuerva en la escena.', 'https://www.clarin.com/img/2023/12/27/GILpR27gu_2000x1500__1.jpg');

INSERT INTO user_levels (user_id, level_id, current_status) VALUES 
(1, 1, 'in_progress');
-- --- CASOS ---
INSERT INTO cases (level_id, puzzle_code, victim, scene, cause_of_death, peculiar_element, time_of_death_from, time_of_death_to, pista_puzzle) VALUES 
(1, '2015', 'Elena Vance', 'Camerino principal', 'Gas tóxico', 'Rosa negra fresca', '20:00', '20:30', 'Contrato ensangrentado. Julián sabía que Elena planeaba echarlo.'),
(2, '0512', 'Ian Kross', 'Servidor central', 'Hipotermia', 'Teclas X, O gastadas', '02:00', '04:00', 'Log: El sistema se enfrió desde la PC de Fox el 05/12 a las 03AM.'),
(3, '1972', 'Don Valerio Moretti', 'Cava subterránea', 'Shock anafiláctico', 'Polen extinto en copa', '21:00', '21:15', 'Hallazgo: Corchos perforados y polen en el despacho de Dante.'),
(4, '2014', 'Marcelo Moretti', 'Oficina presidencial', 'Asfixia con bufanda', 'Carnet de socio antiguo', '18:30', '19:45', 'Revelación: El carnet pertenece al abuelo de Camejo.');

-- --- SOSPECHOSOS ---
INSERT INTO suspects (case_id, name_suspect, relation, motive, evidence_text, is_culprit) VALUES 
(1, 'Julián Castro', 'Coprotagonista', 'Iba a ser reemplazado.', 'Tarjeta de acceso con entrada a las 20:15.', TRUE),
(1, 'Sofía Méndez', 'Asistente', 'Despido reciente.', 'Nota de despido arrugada.', FALSE),
(2, 'Dra. Aristhé Fox', 'Socia', 'Control del código.', 'Calendario con el 05/12 marcado como "Día del Cierre".', TRUE),
(2, 'Leo Varga', 'Becario', 'Robo de ideas.', 'Disco duro con software de bloqueo.', FALSE),
(3, 'Dante Moretti', 'Hijo mayor', 'Herencia y ambición.', 'Botella de cosecha 1972 abierta con rastros de polen.', TRUE),
(3, 'Hugo Blanco', 'Sommelier', 'Impostor descubierto.', 'Diploma falsificado y jeringas.', FALSE),
(4, 'Manuel Camejo', 'Vocal Opositor', 'Control del club.', 'Clave personal usada para el cierre de oficina a las 20:14.', TRUE),
(4, 'Chiqui Tapia', 'Presidente AFA', 'Poder político.', 'Amenazas por arbitrajes polémicos.', FALSE);

-- --- DRAG & DROP (Pistas para los códigos) ---
INSERT INTO game_drag (case_id, description, correct_category) VALUES 
(1, 'Tarjeta magnética: Registro de acceso a las 20:15.', 'Oportunidad'),
(1, 'Frasco de veneno en maletín de maquillaje.', 'Metodo'),
(1, 'Contrato de reemplazo de Elena.', 'Motivo'),
(2, 'Calendario: El 05/12 figura como fecha límite.', 'Oportunidad'),
(2, 'Script remoto para apagar ventiladores.', 'Metodo'),
(2, 'Chat: Fox planeaba vender el código.', 'Motivo'),
(3, 'Etiqueta: "Reserva Especial" cosecha 1972.', 'Oportunidad'),
(3, 'Jeringa para inyectar polen en el corcho.', 'Metodo'),
(3, 'Testamento: Donación de tierras hoy mismo.', 'Motivo'),
(4, 'Reloj de oficina: Agujas detenidas a las 20:14.', 'Oportunidad'),
(4, 'Bufanda de lana con restos de ADN.', 'Metodo'),
(4, 'Balance contable con deudas millonarias.', 'Motivo');

-- --- INTERROGATORIOS ---
-- --- INTERROGATORIOS ---
INSERT INTO interrogations (suspect_id, statement_text, correct_contradiction, wrong_option_1, wrong_option_2) VALUES 
(1, 'Estuve en el escenario hasta las 20:30.', 'El registro indica que tu tarjeta entró a las 20:15.', 'Vieron flores.', 'Camerino lejos.'),
(2, 'Yo respetaba a Elena, nunca entraría a su camerino sin permiso.', 'Varios testigos te vieron salir de allí llorando a las 19:45.', 'Encontramos veneno.', 'Elena te prometió un aumento.'),
(3, 'El 05/12 estuve en una conferencia fuera del búnker.', 'El log registra tu huella digital en el servidor ese día.', 'Código simple.', 'Ian no sabía C.'),
(4, 'Soy un becario, no tengo acceso físico al servidor central.', 'Tu disco duro tiene un software usado para saltar la seguridad física.', 'Fox dice que vos lo instalaste.', 'Ian te denunció por plagio.'),
(5, 'Esa botella de 1972 estaba bajo llave.', 'Encontramos una copia de la llave en tu escritorio.', 'Vino picado.', 'Padre prefería 1980.'),
(6, 'Serví el vino sellado; es imposible poner algo dentro.', 'El diploma de sommelier en tu oficina es falso y resta ética a tu palabra.', 'Isabella te vio inyectando.', 'El vino era de otra cosecha.'),
(7, 'A las 20:00 ya estaba en casa viendo el partido.', 'El sistema registró tu clave cerrando la oficina a las 20:14.', 'Moretti te mandó un chat.', 'Te vieron corriendo.'),
(8, 'Esa noche estuve en una cena en Ezeiza, hay fotos.', 'Tu chofer declaró que te dejó en la puerta de la sede a las 18:45.', 'Los árbitros dicen que no llegaste.', 'Se halló una bufanda con tus iniciales.');
