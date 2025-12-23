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
    number INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    sinopsis TEXT,
    image_url VARCHAR(250),
);

CREATE TABLE user_levels (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    level_id INT NOT NULL,
    current_status VARCHAR(20) DEFAULT 'available',
    CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_level FOREIGN KEY (level_id) REFERENCES levels(id) ON DELETE CASCADE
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
   time_of_death_to TIME NOT NULL,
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
)

CREATE TABLE interrogations (
    id SERIAL PRIMARY KEY,
    suspect_id INT REFERENCES suspects(id) ON DELETE CASCADE,
    statement_text TEXT NOT NULL,
    correct_contradiction TEXT NOT NULL,
    wrong_option_1 TEXT NOT NULL,
    wrong_option_2 TEXT NOT NULL 
);

INSERT INTO users (name, country, email, birth_date, password) 
VALUES 
    ('Max', 'Argentina', '1995-05-25', 'max@test.com',  'secreto123'),
    ('Admin', 'Brasil', '1990-12-01','admin@unagi.com', 'adminpass');