import { spawn, execSync } from "node:child_process";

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

export default async function setup({ provide }) {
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
