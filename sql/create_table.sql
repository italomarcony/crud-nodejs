-- Criar banco (execute no pgAdmin/DBeaver)
CREATE DATABASE crud_fastify;

-- Conectar no banco e criar tabela
\c crud_fastify

DROP TABLE IF EXISTS items;
CREATE TABLE items (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
