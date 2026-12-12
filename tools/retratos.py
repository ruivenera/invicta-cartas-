#!/usr/bin/env python3
"""Invicta Cartas: põe retratos novos no jogo.

Cada imagem (PNG, JPG ou WebP, de qualquer tamanho) é cortada para 5:6 sem cortar a cabeça,
reduzida para 600x720 e gravada em app/static/img/c<N>.webp, em que N é o número da carta (o índice em D).
Depois basta correr python3 app/build.py: o retrato entra sozinho na carta.

Uso: python3 tools/retratos.py N=caminho/para/imagem.png [N=outra.jpg ...]
"""
import os, sys
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "app", "static", "img")
W, H = 600, 720


def retrato(src, n, out=OUT):
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    w, h = im.size
    if h / w > H / W:  # mais alta: corta em baixo e um pouco em cima (a cabeça fica no sítio)
        nh = round(w * H / W)
        top = round((h - nh) * 0.3)
        im = im.crop((0, top, w, top + nh))
    else:  # mais larga: corta dos lados, ao centro
        nw = round(h * W / H)
        left = (w - nw) // 2
        im = im.crop((left, 0, left + nw, h))
    im = im.resize((W, H), Image.LANCZOS)
    os.makedirs(out, exist_ok=True)
    dst = os.path.join(out, f"c{int(n)}.webp")
    im.save(dst, "WEBP", quality=82, method=6)
    return dst


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    for a in sys.argv[1:]:
        n, _, p = a.partition("=")
        d = retrato(p, n)
        print(f"carta {n}: {os.path.relpath(d, ROOT)} ({os.path.getsize(d) // 1024} KB)")
