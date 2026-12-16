// main.ts — CLI do ARA 165 Decisões Melhores.
//
//   bin/ara165 demo
//   bin/ara165 decidir exemplo/decisao.json
//   bin/ara165 grafico [arquivo]     (sem arquivo: imprime o SVG)
//   bin/ara165 serve [--porta 1650]
//   bin/ara165 --version / --help

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { demo, decidir, ErroDecisao, PORTA, VERSAO } from "./decisoes.ts";
import { graficoSvg } from "./grafico.ts";
import { servir } from "./servidor.ts";

const AJUDA = `ARA 165 Decisões Melhores — vieses, prós e contras e registro de decisões.

Uso: ara165 <comando> [opções]

Comandos:
  demo                          demonstração offline (dados fictícios fixos)
  decidir ARQUIVO.json          matriz ponderada + ranking + diário (JSON)
  grafico [ARQUIVO]             gera assets/grafico.svg (ou imprime o SVG)
  serve [--porta N]             interface web em 127.0.0.1:1650
  --version / --help

Nada sai da máquina: decisão 100% local, sem rede.
`;

function main(argv: string[]): number {
  const comando = argv[0] ?? "--help";
  try {
    switch (comando) {
      case "--help":
      case "-h":
      case "help":
        console.log(AJUDA);
        return 0;
      case "--version":
      case "version":
        console.log(`ara165 ${VERSAO}`);
        return 0;
      case "demo":
        console.log(JSON.stringify(demo(), null, 2));
        return 0;
      case "decidir": {
        if (!argv[1]) throw new ErroDecisao("informe o arquivo JSON da decisão");
        const entrada = JSON.parse(readFileSync(argv[1], "utf-8"));
        console.log(JSON.stringify(decidir(entrada), null, 2));
        return 0;
      }
      case "grafico": {
        const svg = graficoSvg();
        if (argv[1]) {
          mkdirSync(dirname(argv[1]) || ".", { recursive: true });
          writeFileSync(argv[1], svg);
          console.log(`gráfico em ${argv[1]}`);
        } else {
          process.stdout.write(svg);
        }
        return 0;
      }
      case "serve": {
        const idx = argv.indexOf("--porta");
        const porta = idx >= 0 ? Number(argv[idx + 1]) || PORTA : PORTA;
        servir(porta);
        return 0;
      }
      default:
        console.error(`comando desconhecido: ${comando}\n\n${AJUDA}`);
        return 2;
    }
  } catch (e) {
    console.error(`erro: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

process.exitCode = main(process.argv.slice(2));
