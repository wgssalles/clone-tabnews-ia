import { Client } from "pg";

function criarCliente() {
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
