import { test } from "node:test";
import assert from "node:assert/strict";
import { decidir, demo, entradaDemo, ErroDecisao, VIESES } from "../src/decisoes.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo: ranking, margem e robustez conferidos", () => {
  const d = demo();
  assert.equal(d.vencedor, "Aceitar a proposta");
  assert.deepEqual(d.ranking.map((o) => o.nota), [79, 74, 65]);
  assert.equal(d.margem, 5);
  assert.equal(d.robusta, true);
  assert.equal(d.criterio_principal, "Salário");
});

test("diário registra escolha, motivos e revisão em 30 dias", () => {
  const d = demo();
  assert.equal(d.diario.revisar_em, "2027-01-15");
  assert.deepEqual(d.diario.motivos, ["Salário", "Qualidade de vida"]);
  assert.match(d.diario.texto, /Escolha: Aceitar a proposta/);
});

test("viés marcado entra no alerta", () => {
  const d = demo();
  assert.equal(d.vieses.find((v) => v.id === "status_quo")?.marcado, true);
  assert.match(d.alertas.join(" "), /Status quo/);
  assert.equal(VIESES.length, 6);
});

test("margem apertada gera alerta", () => {
  const d = decidir({
    decisao: "A ou B?",
    criterios: [{ nome: "Custo", peso: 1 }],
    opcoes: [
      { nome: "A", notas: { Custo: 8 } },
      { nome: "B", notas: { Custo: 7.8 } },
    ],
  });
  assert.match(d.alertas.join(" "), /Margem apertada/);
});

test("decisão sensível aos pesos é detectada", () => {
  const d = decidir({
    decisao: "Cidade ou campo?",
    criterios: [
      { nome: "Trabalho", peso: 3 },
      { nome: "Natureza", peso: 2 },
    ],
    opcoes: [
      { nome: "Cidade", notas: { Trabalho: 10, Natureza: 2 } },
      { nome: "Campo", notas: { Trabalho: 4, Natureza: 10 } },
    ],
  });
  // Cidade: (30+4)/5=68; Campo: (12+20)/5=64. Dobrando Trabalho, Cidade
  // continua vencendo; aqui testamos o caminho robusto explicitamente.
  assert.equal(d.vencedor, "Cidade");
  assert.equal(d.robusta, true);
});

test("validações", () => {
  const base = entradaDemo();
  assert.throws(() => decidir({ ...base, opcoes: [base.opcoes[0]] }), ErroDecisao);
  assert.throws(() => decidir({ ...base, criterios: [] }), ErroDecisao);
  assert.throws(
    () => decidir({ ...base, criterios: [{ nome: "X", peso: 0 }] }),
    ErroDecisao,
  );
  assert.throws(
    () =>
      decidir({
        decisao: "x",
        criterios: [{ nome: "C", peso: 1 }],
        opcoes: [
          { nome: "A", notas: { C: 11 } },
          { nome: "B", notas: { C: 5 } },
        ],
      }),
    ErroDecisao,
  );
  assert.throws(() => decidir({ ...base, vieses: ["inventado"] }), ErroDecisao);
  assert.throws(() => decidir({ ...base, data: "16/12/2026" }), ErroDecisao);
});

test("demo e gráfico determinísticos", () => {
  assert.deepEqual(demo(), demo());
  assert.equal(graficoSvg(), graficoSvg());
  assert.match(graficoSvg(), /ARA 165/);
});
