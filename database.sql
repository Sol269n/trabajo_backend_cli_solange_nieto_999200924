CREATE DATABASE trabajo_backend_cli_solange_nieto;

USE trabajo_backend_cli_solange_nieto;

CREATE TABLE users (
    id VARCHAR(255) PRIMARY KEY,
    username VARCHAR(255),
    email VARCHAR(255),
    password VARCHAR(255)
);