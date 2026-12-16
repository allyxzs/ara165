// decisoes.ts — núcleo do ARA 165 Decisões Melhores.
//
// Matriz de decisão ponderada (critérios com peso, opções com nota 0–10),
// prós e contras lado a lado, checagem de vieses comuns, teste de robustez
// (o vencedor muda se o critério principal pesar o dobro?) e registro em
// diário de decisões com data de revisão. Tudo local e determinístico.

export const VERSAO = "1.0.0";
export const PORTA = 1650;

export interface Criterio {
  nome: string;
  peso: number;
}

export interface Opcao {
  nome: string;
  notas: Record<string, number>;
  pros?: string[];
  contras?: string[];
}

export interface Entrada {
  decisao: string;
  data?: string;
  criterios: Criterio[];
  opcoes: Opcao[];
  vieses?: string[];
}

export interface Vies {
  id: string;
  nome: string;
  pergunta: string;
}

export const VIESES: Vies[] = [
  { id: "confirmacao", nome: "Viés de confirmação", pergunta: "Procurei ativamente evidências contra a minha opção favorita?" },
  { id: "ancoragem", nome: "Ancoragem", pergunta: "Estou preso ao primeiro número ou à primeira impressão que vi?" },
  { id: "custo_afundado", nome: "Custo afundado", pergunta: "Continuaria nisso se começasse do zero hoje, sem o já investido?" },
  { id: "disponibilidade", nome: "Disponibilidade", pergunta: "Estou pesando demais um caso recente e fácil de lembrar?" },
  { id: "excesso_confianca", nome: "Excesso de confiança", pergunta: "O que precisaria acontecer para eu estar errado — e quão provável é?" },
  { id: "status_quo", nome: "Status quo", pergunta: "Escolheria ficar como estou se essa fosse a opção nova e a outra, a atual?" },
];

export class ErroDecisao extends Error {}

function pontuar(criterios: Criterio[], opcao: Opcao): number {
  const pesoTotal = criterios.reduce((s, c) => s + c.peso, 0);
  const soma = criterios.reduce((s, c) => s + c.peso * opcao.notas[c.nome], 0);
  return Math.round((soma / pesoTotal) * 10 * 10) / 10; // 0–100, 1 casa
}

function somarDias(dataISO: string, dias: number): string {
  const [ano, mes, dia] = dataISO.split("-").map(Number);
  const d = new Date(Date.UTC(ano, mes - 1, dia + dias));
  return d.toISOString().slice(0, 10);
}

export function decidir(entrada: Entrada) {
  if (!entrada || typeof entrada !== "object") {
    throw new ErroDecisao("a entrada precisa ser um objeto JSON");
  }
  const decisao = String(entrada.decisao ?? "").trim();
  if (!decisao) throw new ErroDecisao("informe o título da decisão");
  const criterios = entrada.criterios ?? [];
  const opcoes = entrada.opcoes ?? [];
  if (criterios.length === 0) throw new ErroDecisao("informe ao menos um critério");
  if (opcoes.length < 2) throw new ErroDecisao("decisão precisa de ao menos duas opções");
  const nomesCriterios = new Set<string>();
  for (const c of criterios) {
    if (!c.nome?.trim()) throw new ErroDecisao("critério sem nome");
    if (nomesCriterios.has(c.nome)) throw new ErroDecisao(`critério repetido: ${c.nome}`);
    nomesCriterios.add(c.nome);
    if (!(c.peso > 0)) throw new ErroDecisao(`critério "${c.nome}": peso precisa ser positivo`);
  }
  for (const o of opcoes) {
    if (!o.nome?.trim()) throw new ErroDecisao("opção sem nome");
    for (const c of criterios) {
      const nota = o.notas?.[c.nome];
      if (typeof nota !== "number" || nota < 0 || nota > 10) {
        throw new ErroDecisao(`opção "${o.nome}": nota de "${c.nome}" precisa estar entre 0 e 10`);
      }
    }
  }
  const data = entrada.data ?? "2026-12-16";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) throw new ErroDecisao("data precisa ser AAAA-MM-DD");

  const ranking = opcoes
    .map((o) => ({
      nome: o.nome,
      nota: pontuar(criterios, o),
      pros: o.pros ?? [],
      contras: o.contras ?? [],
      saldo_pros_contras: (o.pros ?? []).length - (o.contras ?? []).length,
    }))
    .sort((a, b) => b.nota - a.nota || a.nome.localeCompare(b.nome));

  const vencedor = ranking[0];
  const margem = Math.round((vencedor.nota - ranking[1].nota) * 10) / 10;

  // Robustez: dobrar o peso do critério mais pesado muda o vencedor?
  const principal = [...criterios].sort((a, b) => b.peso - a.peso)[0];
  const criteriosDobrado = criterios.map((c) =>
    c.nome === principal.nome ? { ...c, peso: c.peso * 2 } : c,
  );
  const vencedorDobrado = [...opcoes].sort(
    (a, b) => pontuar(criteriosDobrado, b) - pontuar(criteriosDobrado, a),
  )[0].nome;
  const robusta = vencedorDobrado === vencedor.nome;

  const viesesMarcados = entrada.vieses ?? [];
  const vieses = VIESES.map((v) => ({ ...v, marcado: viesesMarcados.includes(v.id) }));
  const desconhecidos = viesesMarcados.filter((id) => !VIESES.some((v) => v.id === id));
  if (desconhecidos.length > 0) {
    throw new ErroDecisao(`viés desconhecido: ${desconhecidos.join(", ")}`);
  }

  const alertas: string[] = [];
  if (margem < 5) {
    alertas.push(`Margem apertada (${margem} pontos): as opções estão próximas — busque um critério que desempate de verdade antes de decidir.`);
  }
  if (!robusta) {
    alertas.push(`Decisão sensível aos pesos: se "${principal.nome}" pesar o dobro, vence "${vencedorDobrado}". Confirme se os pesos refletem o que importa.`);
  }
  const marcados = vieses.filter((v) => v.marcado);
  if (marcados.length > 0) {
    alertas.push(`Vieses sinalizados para revisar: ${marcados.map((v) => v.nome).join(", ")}.`);
  }
  if (alertas.length === 0) {
    alertas.push("Decisão robusta: margem confortável e vencedor estável mesmo dobrando o critério principal.");
  }

  const opcaoVencedora = opcoes.find((o) => o.nome === vencedor.nome)!;
  const melhoresCriterios = [...criterios]
    .sort((a, b) => b.peso * opcaoVencedora.notas[b.nome] - a.peso * opcaoVencedora.notas[a.nome])
    .slice(0, 2)
    .map((c) => c.nome);
  const diario = {
    data,
    decisao,
    escolha: vencedor.nome,
    nota: vencedor.nota,
    motivos: melhoresCriterios,
    revisar_em: somarDias(data, 30),
    texto:
      `[${data}] Decisão: ${decisao}. Escolha: ${vencedor.nome} (nota ${vencedor.nota}/100, ` +
      `margem de ${margem} sobre "${ranking[1].nome}"). Pesou mais: ${melhoresCriterios.join(" e ")}. ` +
      `Revisar em ${somarDias(data, 30)}: o que eu esperava aconteceu?`,
  };

  return {
    agente: "ara165",
    decisao,
    data,
    ranking,
    vencedor: vencedor.nome,
    margem,
    robusta,
    criterio_principal: principal.nome,
    vieses,
    alertas,
    diario,
  };
}

export function entradaDemo(): Entrada {
  return {
    decisao: "Aceitar a proposta de trabalho híbrido?",
    data: "2026-12-16",
    criterios: [
      { nome: "Salário", peso: 3 },
      { nome: "Qualidade de vida", peso: 3 },
      { nome: "Crescimento", peso: 2 },
      { nome: "Estabilidade", peso: 2 },
    ],
    opcoes: [
      {
        nome: "Ficar onde estou",
        notas: { "Salário": 6, "Qualidade de vida": 7, "Crescimento": 4, "Estabilidade": 9 },
        pros: ["Equipe conhecida", "Rotina previsível"],
        contras: ["Teto de crescimento próximo", "Reajuste abaixo da inflação"],
      },
      {
        nome: "Aceitar a proposta",
        notas: { "Salário": 9, "Qualidade de vida": 8, "Crescimento": 9, "Estabilidade": 5 },
        pros: ["Salário 35% maior", "Híbrido 3x por semana", "Escopo maior"],
        contras: ["Período de experiência", "Nova cultura a aprender"],
      },
      {
        nome: "Negociar antes de decidir",
        notas: { "Salário": 8, "Qualidade de vida": 8, "Crescimento": 7, "Estabilidade": 6 },
        pros: ["Pode melhorar a oferta", "Ganha tempo para pensar"],
        contras: ["Risco de a vaga fechar", "Mais uma semana de incerteza"],
      },
    ],
    vieses: ["status_quo"],
  };
}

export function demo() {
  return decidir(entradaDemo());
}
