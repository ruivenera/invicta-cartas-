# Fábrica de retratos

Página (artefacto do claude.ai "Fábrica de retratos") com o prompt de cada carta que ainda não tem retrato em imagem.

1. Gerar a lista das cartas a partir do jogo (precisa de `python3 -m http.server 8765` em `/home/claude/invicta` com o `test.html`):
   `python3 tools/fabrica/dump.py <ficheiro .js que devolve JSON.stringify(D.map(...))> /tmp/cards.json` (ver gen.py para os campos)
2. `cd tools/fabrica && python3 gen.py` → `cartas.json` (lotes de 10, por esta ordem: pessoas, veículos, animais, comidas, objetos e pessoas reais, cada secção da mais rara para a mais comum; `j:1` = já no jogo, `nv:1` = carta nova, a partir de `NOVAS` em gen.py). Os animais e as comidas têm descrições escritas à mão em `ANIM` e `FOOD`: uma carta nova destes tipos precisa de uma linha lá.
3. Publicar `index.html`, `cartas.json` e `img/` (três retratos de referência) no artefacto.

Imagens recebidas: `python3 tools/retratos.py N=imagem.png ...` → `app/static/img/c<N>.webp` (600x720) e `python3 app/build.py`.
