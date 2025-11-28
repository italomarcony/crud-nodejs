async function routes(fastify, options) {
  // POST /api/items - Criar
  fastify.post("/", async (request, reply) => {
    const { name, description } = request.body;
    const client = await fastify.pg.connect();
    try {
      const { rows } = await client.query(
        "INSERT INTO items (name, description) VALUES ($1, $2) RETURNING *",
        [name, description]
      );
      return rows[0];
    } finally {
      client.release();
    }
  });

  // GET /api/items - Listar
  fastify.get("/", async (request, reply) => {
    const client = await fastify.pg.connect();
    try {
      const { rows } = await client.query(
        "SELECT * FROM items ORDER BY created_at DESC"
      );
      return rows;
    } finally {
      client.release();
    }
  });

  // GET /api/items/:id
  fastify.get("/:id", async (request, reply) => {
    const { id } = request.params;
    const client = await fastify.pg.connect();
    try {
      const { rows } = await client.query("SELECT * FROM items WHERE id = $1", [
        id,
      ]);
      if (rows.length === 0) {
        return reply.status(404).send({ error: "Item não encontrado" });
      }
      return rows[0];
    } finally {
      client.release();
    }
  });

  // PUT /api/items/:id
  fastify.put("/:id", async (request, reply) => {
    const { id } = request.params;
    const { name, description } = request.body;
    const client = await fastify.pg.connect();
    try {
      const { rowCount } = await client.query(
        "UPDATE items SET name = $1, description = $2 WHERE id = $3",
        [name, description, id]
      );
      if (rowCount === 0) {
        return reply.status(404).send({ error: "Item não encontrado" });
      }
      return { message: "Item atualizado" };
    } finally {
      client.release();
    }
  });

  // DELETE /api/items/:id
  fastify.delete("/:id", async (request, reply) => {
    const { id } = request.params;
    const client = await fastify.pg.connect();
    try {
      const { rowCount } = await client.query(
        "DELETE FROM items WHERE id = $1",
        [id]
      );
      if (rowCount === 0) {
        return reply.status(404).send({ error: "Item não encontrado" });
      }
      return { message: "Item deletado" };
    } finally {
      client.release();
    }
  });
}

module.exports = routes;
