# ARA 165 — Decisões Melhores

![Demonstração do ARA 165](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="Logo: balança ameixa com neon rosa">

**Vieses, prós e contras e registro de decisões — decida com a cabeça fria e confira depois se você estava certo.**

O ARA 165 transforma uma decisão difícil em matriz ponderada: critérios com
peso, opções com nota, prós e contras lado a lado, checagem de vieses e um
registro em diário com data de revisão. É uma ferramenta local e
determinística em TypeScript (Node 22+, zero dependências).

## O que ele faz

- **Matriz de decisão ponderada** — nota 0–100 por opção (média ponderada
  dos critérios), ranking e margem do vencedor sobre o segundo colocado.
- **Teste de robustez** — se dobrar o peso do critério principal muda o
  vencedor, a decisão é sensível aos pesos e o agente avisa.
- **Prós e contras estruturados** — cada opção carrega suas listas, com
  saldo simples para enxergar o outro lado.
- **Checagem de vieses** — confirmação, ancoragem, custo afundado,
  disponibilidade, excesso de confiança e status quo, cada um com a
  pergunta que desarma o viés.
- **Diário de decisões** — registro automático com escolha, motivos que
  mais pesaram e revisão marcada para 30 dias depois.
- **Interface web escura premium** — balança ameixa/vidro como herói que
  pende para o vencedor, matriz editável (pesos e notas), pílulas de vieses
  e o diário embaixo, tudo em neon rosa.

## Demonstração (valores conferidos)

A demo embutida decide *"Aceitar a proposta de trabalho híbrido?"* com
quatro critérios (Salário peso 3, Qualidade de vida peso 3, Crescimento
peso 2, Estabilidade peso 2), referência 2026-12-16, simulação local:

```console
$ ./bin/ara165 demo
```

Resultado: **"Aceitar a proposta" vence com 79/100**, margem de **5 pontos**
sobre "Negociar antes de decidir" (74); "Ficar onde estou" fica com 65.
A decisão é **robusta** (dobrar o peso de Salário não muda o vencedor), o
viés de **status quo** vem sinalizado para revisão e o diário registra a
escolha com revisão em **2027-01-15**.

![Interface: balança ameixa com neon rosa e matriz ponderada](assets/print.png)

![Gráfico da demo](assets/grafico.svg)

## Como rodar

Pré-requisito: Node 22+. Sem dependências externas.

```bash
./bin/ara165 demo                         # demonstração offline
./bin/ara165 decidir exemplo/decisao.json # sua decisão a partir do JSON
./bin/ara165 grafico assets/grafico.svg   # regenera o gráfico
./bin/ara165 serve                        # http://127.0.0.1:1650
./bin/ara165 --version
```

Entrada: `{"decisao": "...", "data": "2026-12-16", "criterios":
[{"nome": "Salário", "peso": 3}], "opcoes": [{"nome": "...", "notas":
{"Salário": 9}, "pros": [...], "contras": [...]}], "vieses": ["status_quo"]}`.

## Interface web

`./bin/ara165 serve` sobe o painel em **http://127.0.0.1:1650** (somente
local): edite pesos e notas na matriz e a **balança pende** para o novo
vencedor, com margem, prós/contras, vieses marcáveis nas pílulas e o
registro do diário atualizado na hora.

## API JSON (local)

| Rota | Descrição |
|---|---|
| `GET /api/health` | `{"ok": true, "agente": "ara165", "porta": 1650}` |
| `GET /api/demo` | decisão da demonstração determinística |
| `POST /api/decidir` | corpo `{decisao, criterios, opcoes, vieses}` → ranking, alertas, diário |

## Testes

```bash
make check   # testes + gráfico byte a byte + demo + exemplo
```

12 testes cobrem ranking/margem/robustez da demo, diário, vieses, margem
apertada, validações, determinismo e o servidor (health, página, demo,
POST válido e inválido).

## Privacidade e limites

- Tudo roda em `127.0.0.1`, sem rede externa, sem CDN, sem telemetria.
- A matriz organiza o seu julgamento — ela não decide por você. Notas e
  pesos são seus; o agente só mostra as consequências e os vieses.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
