require("dotenv").config();
const fastify = require("fastify")({ logger: true });

// Registrar plugin Postgres
fastify.register(require("@fastify/postgres"), {
  connectionString: process.env.DATABASE_URL,
});

// Registrar rotas CORRIGIDO
fastify.register(require("./routes/items"), { prefix: "/api/items" });

const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: "0.0.0.0" });
    console.log("🚀 Servidor rodando em http://localhost:3000");
    console.log(
      " Rotas: /api/items (GET/POST), /api/items/:id (GET/PUT/DELETE)"
    );
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
start();
