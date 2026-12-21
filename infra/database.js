import { Client } from "pg";

// Quando existe, a DATABASE_URL tem prioridade sobre as credenciais
// separadas (desenvolvimento e testes). Com ela, a conexão usa SSL e valida o
// certificado, a menos que o `sslmode` da própria URL diga o contrário.
function criarCliente() {
  if (process.env.DATABASE_URL) {
    return new Client({
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    });
  }

  return new Client({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });
}

// Abre uma conexão por consulta e sempre a encerra, mesmo em caso de erro.
async function query(consulta) {
  const cliente = criarCliente();

  try {
    await cliente.connect();
    return await cliente.query(consulta);
  } finally {
    await cliente.end();
  }
}

const database = { query };

export default database;
