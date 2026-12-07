import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: ["./tests/setup-servidor.js"],
    // O build e a subida do servidor acontecem no globalSetup;
    // os testes em si só fazem requisições HTTP.
    testTimeout: 15_000,
  },
});
