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
    ('Max', 'Argentina','max@test.com', 'secreto123'),
    ('Admin', 'brasil', 'admin@unagi.com', 'adminpass');