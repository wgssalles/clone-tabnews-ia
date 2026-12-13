import database from "infra/database.js";

// A rota consulta o banco a cada requisição: nunca deve ser pré-renderizada.
export const dynamic = "force-dynamic";

export async function GET() {
  const atualizadoEm = new Date().toISOString();

  const resultadoVersao = await database.query("SHOW server_version;");
  const resultadoMaxConexoes = await database.query("SHOW max_connections;");
  const resultadoConexoesAbertas = await database.query({
    text: "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });

  return Response.json({
    updated_at: atualizadoEm,
    dependencies: {
      database: {
        version: `PostgreSQL ${resultadoVersao.rows[0].server_version}`,
        max_connections: Number(resultadoMaxConexoes.rows[0].max_connections),
        opened_connections: resultadoConexoesAbertas.rows[0].total,
      },
    },
  });
}
