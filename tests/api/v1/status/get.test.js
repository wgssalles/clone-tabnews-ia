import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("retorna 200 com o estado do banco de dados", async () => {
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    const corpo = await resposta.json();

    expect(resposta.status).toBe(200);

    const atualizadoEm = new Date(corpo.updated_at).toISOString();
    expect(corpo.updated_at).toBe(atualizadoEm);

    const { database } = corpo.dependencies;
    expect(database.version).toBe("19.0");
    expect(database.max_connections).toBe(100);
    // A própria consulta da rota mantém uma conexão aberta.
    expect(database.opened_connections).toBe(1);
  });

  test("responde sem erro", async () => {
    await fetch(`${urlBase}/api/v1/status`);
  });
});
