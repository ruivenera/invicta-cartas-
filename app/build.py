#!/usr/bin/env python3
"""Invicta Cartas: monta a app a partir das fontes.

  shell.html   estrutura da página (com os marcadores dos estilos e do script)
  styles.css   todos os estilos
  js/*.js      o código do jogo, em módulos juntados por ordem do nome
               (é tudo um único bloco: o 00 abre-o e o último fecha-o)
  sw.js        service worker da PWA (__VERSAO__ é trocado pela versão)
  worker.js    código do Worker do Cloudflare (app e API)
  icons/       ícones da app
  static/img/  retratos das cartas (webp 400x480 os 13 primeiros, 600x720 os novos). O Cloudflare serve esta pasta como ficheiros estáticos
               (wrangler.toml, [assets]); c<N>.webp é o retrato da carta número N e entra sozinho no jogo;
               sc-*.webp são os cenários desenhados (módulo 59)

Gera:
  dist/index.html   a página completa (para o artefacto ou para abrir no browser)
  ../src/index.js   o Worker do Cloudflare (PWA + API)

Uso: python3 app/build.py
"""
import json, base64, hashlib, os, glob

D = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(D)
rd = lambda p: open(os.path.join(D, p), encoding="utf-8").read()

# retratos c<N>.webp: gera a lista para o jogo (módulo 58) antes de juntar os módulos
RIMG = os.path.join(D, "static", "img")
rnum = sorted(int(os.path.basename(f)[1:-5]) for f in glob.glob(os.path.join(RIMG, "c*.webp")) if os.path.basename(f)[1:-5].isdigit())
open(os.path.join(D, "js", "58-retratos.js"), "w", encoding="utf-8").write(
    "  /* ================= Invicta 16.9.1: retratos em imagem (gerado por app/build.py, não editar) ================= */\n"
    "  /* números das cartas com retrato em static/img/c<N>.webp */\n"
    "  function rtList() {\n    return " + json.dumps(rnum) + ";\n  }\n"
)

shell, css = rd("shell.html"), rd("styles.css")
mods = sorted(glob.glob(os.path.join(D, "js", "*.js")))
assert mods, "faltam os módulos em app/js"
js = "".join(open(m, encoding="utf-8").read() for m in mods)
assert "/*@@STYLES@@*/" in shell and "/*@@SCRIPT@@*/" in shell
html = shell.replace("/*@@STYLES@@*/", css).replace("/*@@SCRIPT@@*/", js)
os.makedirs(D + "/dist", exist_ok=True)
open(D + "/dist/index.html", "w", encoding="utf-8").write(html)
# retratos das cartas (static/img/*.webp): copiados para dist/img (testes e artefacto). Os 13 primeiros também vão
# dentro do Worker, como reserva; os c<N>.webp só são servidos como ficheiros estáticos, para o Worker não crescer
imgs = {}
os.makedirs(D + "/dist/img", exist_ok=True)
for f in sorted(glob.glob(os.path.join(RIMG, "*.webp"))):
    b = open(f, "rb").read()
    open(os.path.join(D, "dist", "img", os.path.basename(f)), "wb").write(b)
    # 16.13: as cenas e lojas desenhadas (sc-, ngh-, ngs-) também ficam só como ficheiros estáticos
    if not os.path.basename(f)[1:-5].isdigit() and not os.path.basename(f).startswith(("sc-", "ngh-", "ngs-")):
        imgs["/img/" + os.path.basename(f)] = base64.b64encode(b).decode()

h = html
def rep(a, b):
    global h
    assert h.count(a) == 1, a
    h = h.replace(a, b)

rep(
    '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">',
    '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover">\n<meta name="theme-color" content="#10142c">\n<link rel="manifest" href="/manifest.webmanifest">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<meta name="apple-mobile-web-app-title" content="Invicta">',
)
i = h.rfind("</body>")
assert i > 0
h = h[:i] + '<script>if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));</script>\n' + h[i:]

icons = {p: base64.b64encode(open(D + "/icons/" + n, "rb").read()).decode() for p, n in [("/icon-192.png", "icon-192.png"), ("/icon-512.png", "icon-512.png"), ("/apple-touch-icon.png", "apple-touch-icon.png")]}
# as imagens servidas à parte (static/img) também entram na versão: trocar um retrato muda a cache do telemóvel
stat = "".join(os.path.basename(f) + hashlib.sha1(open(f, "rb").read()).hexdigest() for f in sorted(glob.glob(D + "/static/img/*.webp")))
ver = hashlib.sha1((h + "".join(icons.values()) + "".join(imgs.values()) + stat).encode()).hexdigest()[:10]
manifest = json.dumps({"name": "Invicta Cartas", "short_name": "Invicta", "description": "Coleção de cartas da Invicta: A Dupla Venera, golpes, mapa do Porto e negócios.", "id": "/", "start_url": "/", "scope": "/", "display": "standalone", "orientation": "portrait", "background_color": "#121521", "theme_color": "#10142c", "lang": "pt-PT", "icons": [{"src": "/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"}, {"src": "/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"}, {"src": "/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}, ensure_ascii=False)
sw = rd("sw.js").replace("__VERSAO__", ver)

worker = f"""// Invicta Cartas: app (PWA) e API, num Worker do Cloudflare.
// Versão {ver}. Gerado por app/build.py a partir de app/worker.js: não editar à mão.
const VERSION = {json.dumps(ver)};
const HTML = {json.dumps(h, ensure_ascii=False)};
const SW = {json.dumps(sw)};
const MANIFEST = {json.dumps(manifest, ensure_ascii=False)};
const ICONS = {json.dumps(icons)};
const IMGS = {json.dumps(imgs)};
""" + rd("worker.js").split("\n", 2)[2]
os.makedirs(ROOT + "/src", exist_ok=True)
open(ROOT + "/src/index.js", "w", encoding="utf-8").write(worker)
print("retratos", len(imgs), "+", len(rnum), "estáticos", "·", "versão", ver, "· index.html", len(html), "· worker", len(worker), "·", len(mods), "módulos")
