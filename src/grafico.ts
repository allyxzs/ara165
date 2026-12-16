// grafico.ts — SVG determinístico gerado pelo próprio código (demo).

import { demo } from "./decisoes.ts";

const CORES = ["#f472b6", "#e879f9", "#a78bfa", "#64748b"];

export function graficoSvg(): string {
  const d = demo();
  const barras = d.ranking
    .map((o, i) => {
      const y = 96 + i * 64;
      const largura = Math.round(500 * (o.nota / 100));
      return (
        `<text x="36" y="${y + 16}" fill="#fbe7f3" font-size="16">${o.nome}</text>` +
        `<rect x="36" y="${y + 24}" width="500" height="18" rx="9" fill="#2e1530"/>` +
        `<rect x="36" y="${y + 24}" width="${largura}" height="18" rx="9" fill="${CORES[i % CORES.length]}"/>` +
        `<text x="${48 + largura}" y="${y + 39}" fill="#fdf2f8" font-size="16" font-weight="bold">${o.nota}</text>`
      );
    })
    .join("");
  const altura = 96 + d.ranking.length * 64 + 16;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="740" height="${altura}" viewBox="0 0 740 ${altura}" font-family="DejaVu Sans, sans-serif">` +
    `<rect width="740" height="${altura}" rx="24" fill="#1c0f22"/>` +
    `<text x="36" y="48" fill="#fdf2f8" font-size="24" font-weight="bold">ARA 165 — Decisões Melhores (demo)</text>` +
    `<text x="36" y="74" fill="#c4a3bd" font-size="14">${d.decisao} · margem de ${d.margem} pontos · 2026-12-16</text>` +
    barras +
    `</svg>\n`
  );
}
