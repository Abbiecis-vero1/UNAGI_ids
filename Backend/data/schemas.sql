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
(1, 'Última Función en el Grand Opera', 'La soprano estrella colapsó en pleno clímax. El telón cayó, pero el asesino sigue tras bambalinas.', '/assets/levels/mansion_level.jpg'),
(2, 'El Algoritmo Mortal', 'Un genio de la ciberseguridad aparece muerto en un búnker digital sin conexión física al exterior.', '/assets/levels/mansion_level.jpg'),
(3, 'Cenizas en el Viñedo', 'Durante una cata a ciegas, el patriarca fallece tras probar su reserva más cara. Un brindis que resultó ser el último.', '/assets/levels/mansion_level.jpg');

INSERT INTO user_levels (user_id, level_id, current_status) VALUES 
(1, 1, 'in_progress');

INSERT INTO cases (level_id, puzzle_code, victim, scene, cause_of_death, peculiar_element, time_of_death_from, time_of_death_to, pista_puzzle) VALUES 
(1, 'OPERA_123', 'Elena Vance, 28 años, Soprano', 'Camerino principal', 'Inhalación de gas tóxico', 'Una rosa negra fresca sobre el tocador', '20:00', '20:30', 'El asesino usó una tarjeta de acceso'),
(2, 'TECH_456', 'Ian Kross, 34 años, Programador', 'Servidor central refrigerado', 'Hipotermia inducida', 'Teclado con desgaste solo en teclas X, O y Enter', '02:00', '04:00', 'La clave está en el acceso físico a la consola'),
(3, 'WINE_789', 'Don Valerio Moretti, 72 años', 'Cava subterránea', 'Shock anafiláctico', 'Residuo de polen de flor extinta en la copa', '21:00', '21:15', 'El veneno fue introducido mucho antes de abrir la botella');

INSERT INTO suspects (case_id, name_suspect, relation, motive, evidence_text, is_culprit) VALUES 
(1, 'Julián Castro', 'Coprotagonista', 'Elena lo iba a reemplazar por un tenor más joven.', 'Frasco de ácido sulfúrico vacío en su maletín.', TRUE),
(1, 'Sofía Méndez', 'Asistente', 'Elena la había despedido esa misma mañana.', 'Nota de despido arrugada en su bolsillo.', FALSE),
(1, 'Marco Rossi', 'Director', 'Pasión obsesiva no correspondida.', 'Cartas de amor anónimas en papel oficial.', FALSE),
(2, 'Dra. Aristhé Fox', 'Socia', 'Evitar que Kross liberara el código fuente gratis.', 'Comando de ejecución programado desde su terminal.', TRUE),
(2, 'Leo Varga', 'Becario', 'Venganza por robo de propiedad intelectual.', 'Disco duro oculto con software de bloqueo.', FALSE),
(2, 'Sargento Miller', 'Seguridad', 'Soborno de una empresa rival.', 'Depósito de 500k en paraíso fiscal.', FALSE),
(3, 'Dante Moretti', 'Hijo mayor', 'El padre iba a desheredarlo por sus métodos industriales.', 'Invernadero secreto con flores de polen mortal.', TRUE),
(3, 'Isabella Moretti', 'Hija menor', 'Vender las tierras para un complejo hotelero.', 'Contrato de venta pre-firmado con constructora.', FALSE),
(3, 'Hugo Blanco', 'Sommelier', 'Valerio descubrió que era un impostor.', 'Diploma falsificado y kit de jeringas.', FALSE);

INSERT INTO game_drag (case_id, description, correct_category) VALUES 
(1, 'Mancha extraña en la alfombra', 'Evidencia'),
(1, 'Carta de amor antigua', 'Irrelevante'),
(1, 'Botella de vino abierta', 'Evidencia'),
(1, 'Ticket de lavandería', 'Irrelevante');

INSERT INTO interrogations (suspect_id, statement_text, correct_contradiction, wrong_option_1, wrong_option_2) VALUES 
(1, 'Después de mi escena a las 20:00, me quedé en el bar del teatro celebrando con los técnicos.', 'El registro de acceso muestra que tu tarjeta magnética abrió el pasillo de camerinos a las 20:15.', 'La rosa negra tiene tus huellas dactilares.', 'Vieron a tu asistente comprando el veneno ayer.'),
(2, 'Nunca entraría al camerino sin permiso, respetaba demasiado su ritual previo al show.', 'El personal de limpieza dice que te vio salir de allí llorando a las 19:45.', 'Tu nota de despido tiene sangre.', 'Elena no tenía rituales previos.'),
(3, 'Estuve afinando los instrumentos en el foso hasta un minuto antes de que subiera el telón.', 'El primer violín dice que estuviste ausente durante toda la prueba de sonido.', 'Tus cartas son evidencia de acoso.', 'El humidificador era tuyo.'),
(4, 'Cuando se cortó la energía, yo estaba en el piso 10 intentando restablecer el sistema desde la consola de emergencia.', 'La consola de emergencia requiere una llave física que estuvo en la caja fuerte todo el día.', 'El sistema dice que tu contraseña fue la última en usarse.', 'Te vieron salir del servidor con una campera de invierno.'),
(5, 'Yo no sé nada de servidores, solo me encargo de organizar los cables y el inventario.', 'Tu firma aparece en los logs de actualización del núcleo del servidor de la semana pasada.', 'El disco duro tiene tu nombre.', 'Kross no te robó ninguna tesis.'),
(6, 'Las cámaras fallaron por el frío, no es mi culpa que el equipo sea sensible.', 'Las cámaras de ese sector tienen su propio sistema de calefacción independiente.', 'Tu cuenta bancaria dice lo contrario.', 'El frío no afecta a los sensores digitales.'),
(7, 'Serví el vino directamente de la botella sellada frente a todos; es imposible que yo haya puesto algo dentro sin que lo vieran.', 'El corcho tiene una perforación de aguja milimétrica hecha antes de colocar la cápsula de plomo.', 'Tu hermana te vio poner polen en su copa.', 'El vino tenía un sabor amargo inconfundible.'),
(8, 'Yo ni siquiera bebo vino tinto debido a mi migraña, me serví agua toda la noche.', 'El análisis de tu copa vacía muestra restos de taninos del mismo vino que mató a tu padre.', 'Tu contrato de venta te incrimina.', 'El agua estaba envenenada también.'),