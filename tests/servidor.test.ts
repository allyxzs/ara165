import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";
import { entradaDemo } from "../src/decisoes.ts";

let servidor: Server;
let base: string;

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  const porta = typeof endereco === "object" && endereco ? endereco.port : 0;
  base = `http://127.0.0.1:${porta}`;
});

after(() => servidor.close());

test("health", async () => {
  const r = await fetch(`${base}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara165", porta: 1650 });
});

test("página tem balança e matriz", async () => {
  const r = await fetch(`${base}/`);
  const html = await r.text();
  assert.equal(r.status, 200);
  assert.match(html, /Decisões Melhores/);
  assert.match(html, /balanca/);
  assert.match(html, /Matriz de decisão ponderada/);
});

test("demo via API", async () => {
  const r = await fetch(`${base}/api/demo`);
  const d = await r.json();
  assert.equal(d.agente, "ara165");
  assert.equal(d.vencedor, "Aceitar a proposta");
});

test("POST /api/decidir", async () => {
  const r = await fetch(`${base}/api/decidir`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entradaDemo()),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.margem, 5);
});

test("POST inválido devolve 400 e rota desconhecida 404", async () => {
  const r = await fetch(`${base}/api/decidir`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ decisao: "x", criterios: [], opcoes: [] }),
  });
  assert.equal(r.status, 400);
  const r2 = await fetch(`${base}/nada`);
  assert.equal(r2.status, 404);
});
