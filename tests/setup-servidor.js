import { spawn, execSync } from "node:child_process";
import { Client } from "pg";

// O `next start` roda em modo produção e não lê o .env.development:
// carregamos as credenciais aqui, e o servidor as herda pelo ambiente.
process.loadEnvFile(".env.development");

const PORTA = process.env.PORTA_TESTES ?? "3100";
const URL_BASE = `http://localhost:${PORTA}`;
const TEMPO_MAXIMO_MS = 60_000;

async function aguardarServidor() {
  const inicio = Date.now();

  while (Date.now() - inicio < TEMPO_MAXIMO_MS) {
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${URL_BASE} a tempo.`);
}

async function aguardarBancoDeDados() {
  const inicio = Date.now();

  while (Date.now() - inicio < TEMPO_MAXIMO_MS) {
    const cliente = new Client({
      host: process.env.POSTGRES_HOST,
      port: Number(process.env.POSTGRES_PORT),
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
    });

    try {
      await cliente.connect();
      await cliente.end();
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }

  throw new Error(
    "O banco de dados não respondeu a tempo. Ele está rodando? (npm run services:up)",
  );
}

export default async function setup({ provide }) {
  await aguardarBancoDeDados();

  execSync("npx next build", { stdio: "inherit" });

  // `detached` cria um grupo de processos próprio, para que o
  // encerramento derrube o Next.js e todos os processos filhos dele.
  const servidor = spawn("npx", ["next", "start", "--port", PORTA], {
    detached: true,
    stdio: "ignore",
  });

  const desligarServidor = () => {
    try {
      process.kill(-servidor.pid, "SIGTERM");
    } catch {
      // O servidor já foi encerrado.
    }
  };

  try {
    await aguardarServidor();
  } catch (erro) {
    desligarServidor();
    throw erro;
  }

  provide("urlBase", URL_BASE);

  return desligarServidor;
}
