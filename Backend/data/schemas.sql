CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL,
    birth_date DATE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (name, country, email, birth_date, password) 
VALUES 
    ('Max', 'Argentina', '1995-05-25', 'max@test.com',  'secreto123'),
    ('Admin', 'Brasil', '1990-12-01','admin@unagi.com', 'adminpass');