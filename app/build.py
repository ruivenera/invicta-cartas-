#!/usr/bin/env python3
"""Invicta Cartas: monta a app a partir das fontes.

  shell.html  estrutura da página (com os marcadores dos estilos e do script)
  styles.css  todos os estilos
  app.js      todo o código do jogo
  icons/      ícones da app

Gera:
  dist/index.html   a página completa (para o artefacto ou para abrir no browser)
  ../src/index.js   o Worker do Cloudflare (PWA + API da cópia de segurança)

Uso: python3 app/build.py
"""
import json,base64,hashlib,os
D=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(D)
shell=open(D+"/shell.html").read();css=open(D+"/styles.css").read();js=open(D+"/app.js").read()
assert "/*@@STYLES@@*/" in shell and "/*@@SCRIPT@@*/" in shell
html=shell.replace("/*@@STYLES@@*/",css).replace("/*@@SCRIPT@@*/",js)
os.makedirs(D+"/dist",exist_ok=True);open(D+"/dist/index.html","w").write(html)
h=html
def rep(a,b):
    global h
    assert h.count(a)==1,a; h=h.replace(a,b)
rep('<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">','<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover">\n<meta name="theme-color" content="#10142c">\n<link rel="manifest" href="/manifest.webmanifest">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<meta name="apple-mobile-web-app-title" content="Invicta">')
i=h.rfind('</body>');assert i>0
h=h[:i]+'<script>if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));</script>\n'+h[i:]
icons={p:base64.b64encode(open(D+"/icons/"+n,"rb").read()).decode() for p,n in [("/icon-192.png","icon-192.png"),("/icon-512.png","icon-512.png"),("/apple-touch-icon.png","apple-touch-icon.png")]}
ver=hashlib.sha1((h+"".join(icons.values())).encode()).hexdigest()[:10]
manifest=json.dumps({"name":"Invicta Cartas","short_name":"Invicta","description":"Coleção de cartas da Invicta: A Dupla Venera, golpes, mapa do Porto e negócios.","id":"/","start_url":"/","scope":"/","display":"standalone","orientation":"portrait","background_color":"#121521","theme_color":"#10142c","lang":"pt-PT","icons":[{"src":"/icon-192.png","sizes":"192x192","type":"image/png","purpose":"any"},{"src":"/icon-512.png","sizes":"512x512","type":"image/png","purpose":"any"},{"src":"/icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},ensure_ascii=False)
sw='''const V="invicta-%s",FONTS="invicta-fonts";
const CORE=["/","/manifest.webmanifest","/icon-192.png","/icon-512.png","/apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("invicta-")&&k!==V&&k!==FONTS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
if(u.origin===location.origin){
if(u.pathname.startsWith("/api/"))return;
if(r.mode==="navigate"||u.pathname==="/"||u.pathname==="/index.html"){e.respondWith(fetch(r,{cache:"no-store"}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put("/",cp))}return res}).catch(()=>caches.match("/")));return}
e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));return}
if(u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com"){e.respondWith(caches.open(FONTS).then(c=>c.match(r).then(m=>{const f=fetch(r).then(res=>{c.put(r,res.clone());return res}).catch(()=>m);return m||f})))}});
'''%ver
worker=f'''// Invicta Cartas: app (PWA) e API da cópia de segurança, num Worker do Cloudflare.
// Versão {ver}. Gerado por app/build.py: não editar à mão.
const VERSION = {json.dumps(ver)};
const HTML = {json.dumps(h,ensure_ascii=False)};
const SW = {json.dumps(sw)};
const MANIFEST = {json.dumps(manifest,ensure_ascii=False)};
const ICONS = {json.dumps(icons)};
const BIN = {{}};
function png(p) {{
  if (!BIN[p]) {{ const s = atob(ICONS[p]); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); BIN[p] = u; }}
  return BIN[p];
}}
const SEC = {{ "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin", "x-invicta-version": VERSION }};
const CORS = {{ "access-control-allow-origin": "*", "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "content-type" }};
const res = (body, type, cache, status = 200) => new Response(body, {{ status, headers: {{ ...SEC, "content-type": type, "cache-control": cache }} }});
const jres = (o, status = 200) => new Response(JSON.stringify(o), {{ status, headers: {{ ...SEC, ...CORS, "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }} }});
const okCode = (c) => /^[A-HJ-NP-Z2-9]{{12}}$/.test(c);
async function hkey(code) {{
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("invicta:" + code));
  return "bk:" + [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}}
async function api(request, env, url) {{
  if (request.method === "OPTIONS") return new Response(null, {{ status: 204, headers: CORS }});
  if (!env.BK) return jres({{ ok: false, err: "O armazenamento da cópia não está ligado." }}, 503);
  if (url.pathname === "/api/backup" && request.method === "POST") {{
    const len = +(request.headers.get("content-length") || 0);
    if (len > 12000000) return jres({{ ok: false, err: "A cópia é demasiado grande." }}, 413);
    let b;
    try {{ b = await request.json(); }} catch (e) {{ return jres({{ ok: false, err: "Pedido inválido." }}, 400); }}
    const code = String(b.code || "").replace(/-/g, "").toUpperCase();
    if (!okCode(code)) return jres({{ ok: false, err: "Código inválido." }}, 400);
    if (!b.data || typeof b.data !== "object") return jres({{ ok: false, err: "A cópia está vazia." }}, 400);
    const t = Date.now(), body = JSON.stringify({{ v: 1, t, sum: b.sum || null, data: b.data }});
    if (body.length > 2000000) return jres({{ ok: false, err: "A cópia é demasiado grande." }}, 413);
    const k = await hkey(code), cur = await env.BK.get(k);
    if (cur) {{ try {{ if (t - JSON.parse(cur).t > 3600000) await env.BK.put(k + ":prev", cur); }} catch (e) {{}} }}
    await env.BK.put(k, body);
    if (b.fotos && typeof b.fotos === "object") {{
      const fb = JSON.stringify({{ t, f: b.fotos }});
      if (fb.length > 10000000) return jres({{ ok: true, t, fotos: false, err: "Os retratos são demasiado grandes." }});
      await env.BK.put(k + ":f", fb);
    }}
    return jres({{ ok: true, t, fotos: !!b.fotos }});
  }}
  const m = url.pathname.match(/^\\/api\\/backup\\/([A-Za-z0-9-]+)(\\/fotos)?$/);
  if (m && request.method === "GET") {{
    const code = m[1].replace(/-/g, "").toUpperCase();
    if (!okCode(code)) return jres({{ ok: false, err: "Código inválido." }}, 400);
    const k = await hkey(code), v = await env.BK.get(m[2] ? k + ":f" : url.searchParams.get("prev") === "1" ? k + ":prev" : k);
    if (!v) return jres({{ ok: false, err: "Não há nenhuma cópia com este código." }}, 404);
    return new Response(v, {{ headers: {{ ...SEC, ...CORS, "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }} }});
  }}
  return jres({{ ok: false, err: "Não encontrado." }}, 404);
}}
export default {{
  async fetch(request, env) {{
    const url = new URL(request.url);
    const p = url.pathname;
    if (p.startsWith("/api/")) return api(request, env, url);
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Método não permitido", {{ status: 405 }});
    if (p === "/" || p === "/index.html") return res(HTML, "text/html; charset=utf-8", "no-cache");
    if (p === "/sw.js") return res(SW, "text/javascript; charset=utf-8", "no-cache");
    if (p === "/manifest.webmanifest") return res(MANIFEST, "application/manifest+json; charset=utf-8", "no-cache");
    if (ICONS[p]) return res(png(p), "image/png", "public, max-age=86400");
    if (p === "/favicon.ico") return res(png("/icon-192.png"), "image/png", "public, max-age=86400");
    return Response.redirect(url.origin + "/", 302);
  }},
}};
'''
os.makedirs(ROOT+"/src",exist_ok=True);open(ROOT+"/src/index.js","w").write(worker)
print("versão",ver,"· index.html",len(html),"· worker",len(worker))
