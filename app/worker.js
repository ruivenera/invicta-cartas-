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
  if (url.pathname.startsWith("/api/fam/")) return famApi(request, env, url);
  return jres({ ok: false, err: "Não encontrado." }, 404);
}
/* ---------- família: um Durable Object por família, com membros, trocas e meta da semana ---------- */
const FAMC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const okFam = (c) => /^[A-HJ-NP-Z2-9]{6}$/.test(c);
function famCode() {
  const b = crypto.getRandomValues(new Uint8Array(6));
  return [...b].map((x) => FAMC[x % FAMC.length]).join("");
}
async function famApi(request, env, url) {
  if (!env.FAM) return jres({ ok: false, err: "A família ainda não está ligada neste servidor." }, 503);
  if (request.method !== "POST") return jres({ ok: false, err: "Método não permitido." }, 405);
  const len = +(request.headers.get("content-length") || 0);
  if (len > 64000) return jres({ ok: false, err: "Pedido demasiado grande." }, 413);
  let b;
  try { b = await request.json(); } catch (e) { return jres({ ok: false, err: "Pedido inválido." }, 400); }
  const stub = (code) => env.FAM.get(env.FAM.idFromName("fam:" + code));
  const send = async (code, op) => {
    const r = await stub(code).fetch("https://familia/" + op, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...b, code }) });
    return new Response(r.body, { status: r.status, headers: { ...SEC, ...CORS, "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
  };
  if (url.pathname === "/api/fam/criar") {
    for (let k = 0; k < 6; k++) {
      const r = await send(famCode(), "criar");
      if (r.status !== 409) return r;
    }
    return jres({ ok: false, err: "Não deu para criar a família. Tenta outra vez." }, 503);
  }
  const m = url.pathname.match(/^\/api\/fam\/([A-Za-z0-9-]+)\/(entrar|sync|troca|responder|cancelar|sair)$/);
  if (!m) return jres({ ok: false, err: "Não encontrado." }, 404);
  const code = m[1].replace(/-/g, "").toUpperCase();
  if (!okFam(code)) return jres({ ok: false, err: "Código de família inválido." }, 400);
  return send(code, m[2]);
}
const FAM_MAX = 8,
  TR_OPEN = 7 * 864e5;
const s20 = (v, n = 20) => String(v == null ? "" : v).replace(/[<>]/g, "").trim().slice(0, n);
const okId = (v) => /^[a-z0-9]{10}$/.test(String(v || ""));
const okKey = (v) => /^[A-Za-z0-9]{24}$/.test(String(v || ""));
const okTid = (v) => /^[a-z0-9]{12}$/.test(String(v || ""));
async function famHash(key) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("invicta-fam:" + key));
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
function cardRef(o) {
  if (!o || typeof o !== "object") return null;
  const i = Math.floor(+o.i);
  if (!(i >= 0 && i < 100000)) return null;
  return { i, nm: s20(o.nm, 60) };
}
function cleanPub(p) {
  if (!p || typeof p !== "object") return {};
  const s = JSON.stringify(p);
  if (s.length > 12000) return {};
  return p;
}
export class Familia {
  constructor(state, env) {
    this.state = state;
    this.f = null;
  }
  async load() {
    if (!this.lp)
      this.lp = this.state.storage.get("f").then((v) => {
        if (!this.f) this.f = v || null;
      });
    await this.lp;
    return this.f;
  }
  async keep() {
    await this.state.storage.put("f", this.f);
  }
  view(pid) {
    const f = this.f;
    return {
      ok: true,
      code: f.code,
      nm: f.nm,
      dono: f.dono,
      me: pid,
      now: Date.now(),
      ms: Object.entries(f.ms).map(([id, m]) => ({ pid: id, nm: m.nm, av: m.av, pub: m.pub || {}, t: m.t || 0 })),
      tr: f.tr.filter((t) => t.de === pid || t.para === pid).slice(-40).reverse(),
    };
  }
  tidy() {
    const now = Date.now();
    for (const t of this.f.tr) if (t.st === "aberta" && now - t.t > TR_OPEN) Object.assign(t, { st: "expirada", tf: now });
    this.f.tr = this.f.tr.filter((t) => !(t.st !== "aberta" && ((t.sa && t.sb && now - (t.tf || t.t) > 3 * 864e5) || now - t.t > 30 * 864e5)));
    if (this.f.tr.length > 300) this.f.tr = this.f.tr.slice(-300);
  }
  async fetch(request) {
    const op = new URL(request.url).pathname.slice(1);
    let b;
    try { b = await request.json(); } catch (e) { return famRes({ ok: false, err: "Pedido inválido." }, 400); }
    const pid = String(b.pid || ""),
      key = String(b.key || "");
    if (!okId(pid) || !okKey(key)) return famRes({ ok: false, err: "Perfil inválido." }, 400);
    const kh = await famHash(key),
      f = await this.load(),
      now = Date.now();
    if (op === "criar") {
      if (f) return famRes({ ok: false, err: "Código já usado." }, 409);
      this.f = { code: b.code, nm: s20(b.fnm, 30) || "A família", dono: pid, t: now, ms: { [pid]: { nm: s20(b.nm) || "Jogador", av: s20(b.av, 8) || "🙂", kh, t: now, j: now } }, tr: [] };
      await this.keep();
      return famRes(this.view(pid));
    }
    if (!f) return famRes({ ok: false, err: "Não há nenhuma família com este código." }, 404);
    const me = f.ms[pid];
    if (op === "entrar") {
      if (me) {
        if (me.kh !== kh) return famRes({ ok: false, err: "Este perfil já existe nesta família." }, 403);
      } else {
        if (Object.keys(f.ms).length >= FAM_MAX) return famRes({ ok: false, err: `A família já tem ${FAM_MAX} pessoas.` }, 409);
        f.ms[pid] = { nm: s20(b.nm) || "Jogador", av: s20(b.av, 8) || "🙂", kh, t: now, j: now };
      }
      if (b.nm) f.ms[pid].nm = s20(b.nm) || f.ms[pid].nm;
      if (b.av) f.ms[pid].av = s20(b.av, 8) || f.ms[pid].av;
      this.tidy();
      await this.keep();
      return famRes(this.view(pid));
    }
    if (!me || me.kh !== kh) return famRes({ ok: false, err: "Não fazes parte desta família.", fora: 1 }, 403);
    me.t = now;
    if (op === "sync") {
      if (b.pub) me.pub = cleanPub(b.pub);
      if (b.nm) me.nm = s20(b.nm) || me.nm;
      if (b.av) me.av = s20(b.av, 8) || me.av;
      if (Array.isArray(b.seen))
        for (const tid of b.seen.slice(0, 80)) {
          const t = f.tr.find((x) => x.tid === tid);
          if (t && t.st !== "aberta") {
            if (t.de === pid) t.sa = 1;
            if (t.para === pid) t.sb = 1;
          }
        }
      this.tidy();
      await this.keep();
      return famRes(this.view(pid));
    }
    if (op === "troca") {
      const tid = String(b.tid || ""),
        give = cardRef(b.give),
        want = b.want ? cardRef(b.want) : null;
      if (!okTid(tid) || !give || (b.want && !want)) return famRes({ ok: false, err: "Troca inválida." }, 400);
      if (!f.ms[b.para] || b.para === pid) return famRes({ ok: false, err: "Essa pessoa não está na família." }, 400);
      if (f.tr.some((t) => t.tid === tid)) return famRes(this.view(pid));
      if (f.tr.filter((t) => t.de === pid && t.st === "aberta").length >= 20) return famRes({ ok: false, err: "Já tens 20 propostas abertas. Espera pelas respostas." }, 409);
      f.tr.push({ tid, de: pid, para: b.para, give, want, msg: s20(b.msg, 80), st: "aberta", t: now });
      await this.keep();
      return famRes(this.view(pid));
    }
    if (op === "responder" || op === "cancelar") {
      const t = f.tr.find((x) => x.tid === b.tid);
      if (!t) return famRes({ ok: false, err: "Esta proposta já não existe." }, 404);
      if (op === "responder" && t.para !== pid) return famRes({ ok: false, err: "Esta proposta não é para ti." }, 403);
      if (op === "cancelar" && t.de !== pid) return famRes({ ok: false, err: "Só quem fez a proposta a pode cancelar." }, 403);
      if (t.st !== "aberta") return famRes({ ...this.view(pid), ok: false, err: "Esta proposta já foi respondida." }, 409);
      if (now - t.t > TR_OPEN) {
        Object.assign(t, { st: "expirada", tf: now });
        await this.keep();
        return famRes({ ...this.view(pid), ok: false, err: "Esta proposta já expirou." }, 409);
      }
      Object.assign(t, { st: op === "cancelar" ? "cancelada" : b.ok ? "aceite" : "recusada", tf: now });
      await this.keep();
      return famRes(this.view(pid));
    }
    if (op === "sair") {
      for (const t of f.tr)
        if (t.st === "aberta" && (t.de === pid || t.para === pid)) Object.assign(t, { st: t.de === pid ? "cancelada" : "recusada", tf: now });
      delete f.ms[pid];
      if (f.dono === pid) f.dono = Object.keys(f.ms)[0] || null;
      await this.keep();
      return famRes({ ok: true, saiu: 1 });
    }
    return famRes({ ok: false, err: "Não encontrado." }, 404);
  }
}
const famRes = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8" } });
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
