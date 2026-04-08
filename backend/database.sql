CREATE DATABASE auth_notes_db;

\c auth_notes_db;

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE notes (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    userId INTEGER REFERENCES users(id) ON DELETE CASCADE,
    createdAt BIGINT NOT NULL
);
