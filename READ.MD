# 🚀 CRUD Fastify + PostgreSQL

API REST completa com operações **CRUD** usando **Node.js**, **Fastify** e **PostgreSQL**.  
Projeto simples e funcional para entrevistas técnicas e portfólio.

[![Node.js](https://img.shields.io/badge/Node.js-v20-green)](https://nodejs.org)
[![Fastify](https://img.shields.io/badge/Fastify-v5.6.2-blue)](https://fastify.io)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-purple)](https://postgresql.org)

---

## ✨ Funcionalidades

- ✅ **CREATE** - Criar itens (POST /api/items)
- ✅ **READ** - Listar/buscar itens (GET /api/items, GET /api/items/:id)
- ✅ **UPDATE** - Atualizar itens (PUT /api/items/:id)
- ✅ **DELETE** - Deletar itens (DELETE /api/items/:id)
- ✅ Hot reload com nodemon
- ✅ Pool de conexões PostgreSQL otimizado

---

## 📋 Pré-requisitos

### Instalar antes de começar:

☑️ Node.js (v18+)
☑️ PostgreSQL (local ou Docker)
☑️ pgAdmin / DBeaver (para gerenciar banco)
☑️ Git


---

## 🛠️ Instalação Rápida

### 1. Clonar e instalar dependências

git clone <SEU-REPOSITORIO>
cd crud-fastify-postgres
npm install

text

### 2. Configurar PostgreSQL

-- No pgAdmin/DBeaver/psql
CREATE DATABASE crud_fastify;

-- Conectar no banco e criar tabela
\c crud_fastify

CREATE TABLE items (
id SERIAL PRIMARY KEY,
name TEXT NOT NULL,
description TEXT,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


### 3. Configurar conexão (.env)

Crie o arquivo `.env` na raiz:
DATABASE_URL=postgresql://postgres:SUA_SENHA@localhost:5432/crud_fastify



### 4. Rodar projeto

npm run dev



**Servidor roda em: http://localhost:3000**

---

## 🧪 Testando a API

### Navegador (GET)

📋 Listar todos: http://localhost:3000/api/items
👁️ Ver item: http://localhost:3000/api/items/1



### PowerShell (Windows)

Criar
iwr -Method POST -Uri http://localhost:3000/api/items -ContentType "application/json" -Body '{"name":"Notebook","description":"MacBook Pro"}'

Listar
iwr -Method GET -Uri http://localhost:3000/api/items

Deletar (use ID real)
iwr -Method DELETE -Uri "http://localhost:3000/api/items/1"



### curl (Linux/Mac/WSL)

curl -X POST http://localhost:3000/api/items
-H "Content-Type: application/json"
-d '{"name":"Teclado","description":"Keychron K8"}'



---

## 📊 Endpoints

| Método   | Endpoint         | Descrição             | Exemplo Body                                |
| -------- | ---------------- | --------------------- | ------------------------------------------- |
| `GET`    | `/api/items`     | Listar todos os itens | -                                           |
| `POST`   | `/api/items`     | Criar novo item       | `{"name":"Item","description":"Desc"}`      |
| `GET`    | `/api/items/:id` | Buscar item por ID    | -                                           |
| `PUT`    | `/api/items/:id` | Atualizar item        | `{"name":"Novo","description":"Nova desc"}` |
| `DELETE` | `/api/items/:id` | Deletar item por ID   | -                                           |

---

## 🗄️ Estrutura do Projeto

crud-fastify-postgres/
├── package.json
├── .env # ← Suas credenciais aqui
├── sql/
│ └── create_table.sql
└── src/
├── server.js # Servidor principal + conexão DB
└── routes/
└── items.js # Rotas CRUD


---

## 🔧 Scripts disponíveis

npm run dev # 🚀 Development com hot reload
npm install # 📦 Instalar dependências
npm start # ▶️ Production



---

## 🐛 Troubleshooting

### Porta 3000 em uso?

netstat -ano | findstr :3000
taskkill /PID <NUMERO> /F


### Tabela "items" não existe?

Execute o SQL da seção **Configurar PostgreSQL**.

### Erro de conexão DB?

Verifique `.env` e credenciais PostgreSQL.

---

## 📈 Estrutura do Banco

-- Ver itens
SELECT \* FROM items ORDER BY created_at DESC;

-- Limpar tudo
TRUNCATE TABLE items;

-- Inserir dados de teste
INSERT INTO items (name, description) VALUES
('Notebook', 'MacBook Pro M3'),
('Mouse', 'Logitech MX Master');

---

## 📝 Autor

**Italo** - Desenvolvedor Fullstack  
[LinkedIn](https://www.linkedin.com/in/italomarcony6532/) | [GitHub](https://github.com/italomarcony)

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

**⭐ Se gostou, deixa uma ⭐ no GitHub!**
