// servidor.ts — HTTP local (127.0.0.1) do ARA 165, só stdlib do Node.

import { createServer } from "node:http";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { demo, decidir, ErroDecisao, PORTA } from "./decisoes.ts";
import { PAGINA } from "./pagina.ts";

function enviar(res: ServerResponse, status: number, corpo: string, tipo = "application/json; charset=utf-8") {
  res.writeHead(status, { "Content-Type": tipo, "Content-Length": Buffer.byteLength(corpo) });
  res.end(corpo);
}

async function lerCorpo(req: IncomingMessage): Promise<string> {
  const partes: Buffer[] = [];
  let total = 0;
  for await (const parte of req) {
    total += (parte as Buffer).length;
    if (total > 1_000_000) throw new ErroDecisao("corpo grande demais");
    partes.push(parte as Buffer);
  }
  return Buffer.concat(partes).toString("utf-8");
}

export function criarServidor(): Server {
  return createServer(async (req, res) => {
    const caminho = (req.url ?? "/").split("?")[0];
    try {
      if (req.method === "GET" && caminho === "/") {
        enviar(res, 200, PAGINA, "text/html; charset=utf-8");
      } else if (req.method === "GET" && caminho === "/api/health") {
        enviar(res, 200, JSON.stringify({ ok: true, agente: "ara165", porta: PORTA }));
      } else if (req.method === "GET" && caminho === "/api/demo") {
        enviar(res, 200, JSON.stringify(demo()));
      } else if (req.method === "POST" && caminho === "/api/decidir") {
        const entrada = JSON.parse(await lerCorpo(req));
        enviar(res, 200, JSON.stringify(decidir(entrada)));
      } else {
        enviar(res, 404, JSON.stringify({ erro: "rota não encontrada" }));
      }
    } catch (e) {
      const mensagem = e instanceof Error ? e.message : String(e);
      enviar(res, 400, JSON.stringify({ erro: mensagem }));
    }
  });
}

export function servir(porta = PORTA): Server {
  const servidor = criarServidor();
  servidor.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 165 Decisões Melhores em http://127.0.0.1:${porta} (Ctrl+C para parar)`);
  });
  return servidor;
}
