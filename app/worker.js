// Invicta Cartas: código do Worker do Cloudflare (PWA e API).
// As constantes VERSION, HTML, SW, MANIFEST e ICONS são postas antes deste código por app/build.py.
const BIN = {};
function png(p) {
  if (!BIN[p]) { const s = atob(ICONS[p]); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); BIN[p] = u; }
  return BIN[p];
}
const SEC = { "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin", "x-invicta-version": VERSION };
const CORS = { "access-control-allow-origin": "*", "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "content-type" };
const res = (body, type, cache, status = 200) => new Response(body, { status, headers: { ...SEC, "content-type": type, "cache-control": cache } });
const jres = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...SEC, ...CORS, "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const okCode = (c) => /^[A-HJ-NP-Z2-9]{12}$/.test(c);
async function hkey(code) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("invicta:" + code));
  return "bk:" + [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function api(request, env, url) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (!env.BK) return jres({ ok: false, err: "O armazenamento da cópia não está ligado." }, 503);
  if (url.pathname === "/api/backup" && request.method === "POST") {
    const len = +(request.headers.get("content-length") || 0);
    if (len > 12000000) return jres({ ok: false, err: "A cópia é demasiado grande." }, 413);
    let b;
    try { b = await request.json(); } catch (e) { return jres({ ok: false, err: "Pedido inválido." }, 400); }
    const code = String(b.code || "").replace(/-/g, "").toUpperCase();
    if (!okCode(code)) return jres({ ok: false, err: "Código inválido." }, 400);
    if (!b.data || typeof b.data !== "object") return jres({ ok: false, err: "A cópia está vazia." }, 400);
    const t = Date.now(), body = JSON.stringify({ v: 1, t, sum: b.sum || null, data: b.data });
    if (body.length > 2000000) return jres({ ok: false, err: "A cópia é demasiado grande." }, 413);
    const k = await hkey(code), cur = await env.BK.get(k);
    if (cur) { try { if (t - JSON.parse(cur).t > 3600000) await env.BK.put(k + ":prev", cur); } catch (e) {} }
    await env.BK.put(k, body);
    if (b.fotos && typeof b.fotos === "object") {
      const fb = JSON.stringify({ t, f: b.fotos });
      if (fb.length > 10000000) return jres({ ok: true, t, fotos: false, err: "Os retratos são demasiado grandes." });
      await env.BK.put(k + ":f", fb);
    }
    return jres({ ok: true, t, fotos: !!b.fotos });
  }
  const m = url.pathname.match(/^\/api\/backup\/([A-Za-z0-9-]+)(\/fotos)?$/);
  if (m && request.method === "GET") {
    const code = m[1].replace(/-/g, "").toUpperCase();
    if (!okCode(code)) return jres({ ok: false, err: "Código inválido." }, 400);
    const k = await hkey(code), v = await env.BK.get(m[2] ? k + ":f" : url.searchParams.get("prev") === "1" ? k + ":prev" : k);
    if (!v) return jres({ ok: false, err: "Não há nenhuma cópia com este código." }, 404);
    return new Response(v, { headers: { ...SEC, ...CORS, "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
  }
  return jres({ ok: false, err: "Não encontrado." }, 404);
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;
    if (p.startsWith("/api/")) return api(request, env, url);
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Método não permitido", { status: 405 });
    if (p === "/" || p === "/index.html") return res(HTML, "text/html; charset=utf-8", "no-cache");
    if (p === "/sw.js") return res(SW, "text/javascript; charset=utf-8", "no-cache");
    if (p === "/manifest.webmanifest") return res(MANIFEST, "application/manifest+json; charset=utf-8", "no-cache");
    if (ICONS[p]) return res(png(p), "image/png", "public, max-age=86400");
    if (p === "/favicon.ico") return res(png("/icon-192.png"), "image/png", "public, max-age=86400");
    return Response.redirect(url.origin + "/", 302);
  },
};
