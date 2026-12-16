#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif com PIL.

Cena: balança ameixa/vidro como herói pendendo para o vencedor, matriz
ponderada ao lado, neon rosa — espelho da UI. Dados reais da demo
(Aceitar a proposta 79 × Negociar 74 × Ficar 65).
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(__file__), "..")
L, A = 1100, 640
FUNDO = (24, 11, 32)
VIDRO = (48, 24, 56)
BORDA = (190, 90, 160)
NEON = (244, 114, 182)
TEXTO = (253, 242, 248)
SUAVE = (196, 163, 189)


def fonte(tamanho, negrito=False):
    nome = "DejaVuSans-Bold.ttf" if negrito else "DejaVuSans.ttf"
    caminho = "/usr/share/fonts/truetype/dejavu/" + nome
    if os.path.exists(caminho):
        return ImageFont.truetype(caminho, tamanho)
    return ImageFont.load_default()


def cena(progresso):
    img = Image.new("RGB", (L, A), FUNDO)
    dr = ImageDraw.Draw(img, "RGBA")
    for i in range(40):
        r = 440 - i * 10
        dr.ellipse([L - r, -r // 2, L + r, r], fill=(91, 23, 69, 6))
    dr.rounded_rectangle([36, 30, 82, 76], 14, fill=(219, 39, 119))
    dr.text((44, 42), "165", font=fonte(20, True), fill=(43, 10, 30))
    dr.text((98, 32), "Decisões Melhores", font=fonte(26, True), fill=TEXTO)
    dr.text((98, 64), "vieses, prós e contras e registro de decisões — 100% local",
            font=fonte(15), fill=SUAVE)
    margem = round(5 * (progresso + 1) / 12)
    dr.text((968, 24), str(margem), font=fonte(48, True), fill=NEON)
    dr.text((920, 80), "pontos de margem", font=fonte(13), fill=SUAVE)
    # cartão da balança (herói)
    dr.rounded_rectangle([36, 112, 560, 540], 22, fill=VIDRO, outline=BORDA)
    dr.text((60, 132), "Aceitar a proposta de trabalho híbrido?",
            font=fonte(17, True), fill=TEXTO)
    cx, cy = 298, 216
    angulo = math.radians(-7 * (progresso + 1) / 12)  # pende p/ esquerda (vencedor)
    meio = 148
    ex, ey = meio * math.cos(angulo), meio * math.sin(angulo)
    dr.rectangle([cx - 4, cy, cx + 4, 452], fill=(162, 28, 175))
    dr.line([(cx - ex, cy - ey), (cx + ex, cy + ey)], fill=NEON, width=7)
    dr.ellipse([cx - 14, cy - 14, cx + 14, cy + 14], fill=(219, 39, 119),
               outline=(251, 207, 232), width=2)
    for lado, (nota, rotulo) in enumerate((("79", "Aceitar a proposta"),
                                           ("74", "Negociar antes"))):
        sinal = -1 if lado == 0 else 1
        px, py = cx + sinal * ex, cy + sinal * ey
        dr.line([(px, py), (px, py + 62)], fill=(244, 114, 182, 160), width=2)
        dr.pieslice([px - 74, py + 28, px + 74, py + 132], 0, 180,
                    fill=(90, 30, 80), outline=BORDA, width=2)
        dr.text((px - 24, py + 76), nota, font=fonte(36, True), fill=TEXTO)
        dr.text((px - 62, py + 118), rotulo, font=fonte(14), fill=SUAVE)
    dr.rounded_rectangle([228, 452, 368, 466], 7, fill=(162, 28, 175))
    dr.text((60, 492), "Vieses sinalizados: Status quo", font=fonte(15), fill=(251, 207, 232))
    # matriz ponderada
    dr.rounded_rectangle([584, 112, 1064, 540], 22, fill=VIDRO, outline=BORDA)
    dr.text((608, 132), "Matriz de decisão ponderada", font=fonte(17, True), fill=TEXTO)
    linhas = [("Salário (peso 3)", "6 · 9 · 8"),
              ("Qualidade de vida (peso 3)", "7 · 8 · 8"),
              ("Crescimento (peso 2)", "4 · 9 · 7"),
              ("Estabilidade (peso 2)", "9 · 5 · 6")]
    for i, (criterio, notas) in enumerate(linhas):
        y = 178 + i * 54
        dr.rounded_rectangle([608, y, 1040, y + 42], 12, fill=(28, 12, 36),
                             outline=(120, 60, 110))
        dr.text((626, y + 11), criterio, font=fonte(15), fill=TEXTO)
        dr.text((928, y + 11), notas, font=fonte(15, True), fill=NEON)
    dr.rounded_rectangle([608, 404, 1040, 516], 14, fill=(28, 12, 36), outline=BORDA)
    dr.text((626, 418), "Diário: escolha “Aceitar a proposta” (79/100).",
            font=fonte(14), fill=TEXTO)
    dr.text((626, 444), "Pesou mais: Salário e Qualidade de vida.",
            font=fonte(14), fill=SUAVE)
    dr.text((626, 470), "Revisar em 2027-01-15.", font=fonte(14), fill=SUAVE)
    dr.text((36, 592), "ARA 165 · 127.0.0.1:1650 · nota = média ponderada (0–100) · nada sai da máquina",
            font=fonte(14), fill=SUAVE)
    return img


def main():
    os.makedirs(os.path.join(RAIZ, "assets"), exist_ok=True)
    cena(11).save(os.path.join(RAIZ, "assets", "print.png"))
    quadros = [cena(i) for i in range(12)]
    quadros[0].save(os.path.join(RAIZ, "assets", "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=140, loop=0)
    print("print.png e demo.gif gerados (1100x640, 12 quadros)")


if __name__ == "__main__":
    main()
