// Invicta Cartas: código do Worker do Cloudflare (PWA e API).
// As constantes VERSION, HTML, SW, MANIFEST e ICONS são postas antes deste código por app/build.py.
const BIN = {};
function png(p) {
  if (!BIN[p]) { const s = atob(ICONS[p] || IMGS[p]); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); BIN[p] = u; }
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
  if (url.pathname.startsWith("/api/push/")) return pushApi(request, env, url);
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
  const m = url.pathname.match(/^\/api\/fam\/([A-Za-z0-9-]+)\/(entrar|sync|troca|responder|cancelar|sair|mural|reagir|duelo|msg)$/);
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
const MU_RE = ["👏", "😂", "😮", "🔥", "❤️"];
/* equipamento de cada carta da equipa de duelo (arma, carro, ferramenta, comida, luxo) */
function cleanEq(e) {
  if (!e || typeof e !== "object") return {};
  const o = {};
  ["gun", "car", "gear", "food", "lux"].forEach((k) => {
    const v = Math.floor(+e[k]);
    if (v >= 0 && v < 100000) o[k] = v;
  });
  return Object.keys(o).length ? { eq: o } : {};
}
function cleanTeam(t) {
  if (!t || typeof t !== "object" || !Array.isArray(t.c) || t.c.length < 1 || t.c.length > 5) return null;
  const c = t.c.map((x) => ({ i: Math.floor(+x.i) || 0, nm: s20(x.nm, 60), r: s20(x.r, 12), st: (Array.isArray(x.st) ? x.st : []).slice(0, 4).map((v) => Math.max(0, Math.min(20, Math.floor(+v) || 0))), lc: x.lc ? 1 : 0, ...cleanEq(x.eq) }));
  if (c.some((x) => x.st.length !== 4)) return null;
  return { c, tac: ["rap", "eq", "res"].includes(t.tac) ? t.tac : "eq", t: Date.now() };
}
export class Familia {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.f = null;
  }
  async avisar(pid, msg) {
    const m = this.f.ms[pid];
    if (!m || !m.did || !this.env || !this.env.AV) return;
    try {
      await this.env.AV.get(this.env.AV.idFromName("avisos")).fetch("https://avisos/enviar", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ did: m.did, k: msg.k || "troca", ...msg }) });
    } catch (e) {}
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
      ms: Object.entries(f.ms).map(([id, m]) => ({ pid: id, nm: m.nm, av: m.av, pub: m.pub || {}, t: m.t || 0, dt: m.dt || null })),
      tr: f.tr.filter((t) => t.de === pid || t.para === pid).slice(-40).reverse(),
      mu: (f.mu || []).slice(-40).reverse(),
      dl: (f.dl || []).slice(-80),
      dm: (f.dm || []).filter((x) => x.de === pid || x.para === pid).slice(-60),
    };
  }
  mural(p, k, tx) {
    const f = this.f;
    f.mu = f.mu || [];
    f.seq = (f.seq || 0) + 1;
    f.mu.push({ id: f.seq, t: Date.now(), p, k: s20(k, 10) || "txt", tx: s20(tx, 140), re: {} });
    if (f.mu.length > 120) f.mu = f.mu.slice(-120);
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
      this.f = { code: b.code, nm: s20(b.fnm, 30) || "A família", dono: pid, t: now, ms: { [pid]: { nm: s20(b.nm) || "Jogador", av: s20(b.av, 8) || "🙂", kh, t: now, j: now } }, tr: [], mu: [], dl: [] };
      this.mural(pid, "entrou", "criou a família " + this.f.nm + ".");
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
        this.mural(pid, "entrou", "entrou na família. Bem-vindo!");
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
      if (b.did === null || okId(b.did)) me.did = b.did || null;
      if (b.dt) {
        const dt = cleanTeam(b.dt);
        if (dt) me.dt = dt;
      }
      if (Array.isArray(b.mu)) {
        const day = new Date().toISOString().slice(0, 10);
        if (me.mud !== day) {
          me.mud = day;
          me.mun = 0;
        }
        for (const e of b.mu.slice(0, 10)) if (e && e.tx && (me.mun = (me.mun || 0) + 1) <= 40) this.mural(pid, e.k, e.tx);
      }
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
      await this.avisar(b.para, { t: `🔄 ${me.nm} ${want ? "quer trocar contigo" : "tem uma prenda para ti"}`, b: want ? `Dá-te ${give.nm} e pede ${want.nm}. Responde em Início → Família.` : `${give.nm} é para ti. Aceita em Início → Família.` });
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
      if (op === "responder" && b.ok) this.mural(pid, "troca", t.want ? `trocou ${t.want.nm} por ${t.give.nm} com ${f.ms[t.de] ? f.ms[t.de].nm : "alguém"}.` : `recebeu ${t.give.nm} de prenda de ${f.ms[t.de] ? f.ms[t.de].nm : "alguém"}.`);
      if (op === "responder" && b.ok) await this.keep();
      if (op === "responder")
        await this.avisar(t.de, b.ok ? { t: `✅ ${me.nm} aceitou a troca`, b: t.want ? `Recebes ${t.want.nm}. Abre a Invicta para a ver na coleção.` : `${t.give.nm} já é de ${me.nm}.` } : { t: `↩️ ${me.nm} recusou a troca`, b: `${t.give.nm} volta para ti.` });
      return famRes(this.view(pid));
    }
    if (op === "mural") {
      const tx = s20(b.tx, 140);
      if (!tx) return famRes({ ok: false, err: "Escreve alguma coisa." }, 400);
      const day = new Date().toISOString().slice(0, 10);
      if (me.mud !== day) {
        me.mud = day;
        me.mun = 0;
      }
      if ((me.mun = (me.mun || 0) + 1) > 40) return famRes({ ok: false, err: "Já escreveste muito hoje. Amanhã há mais." }, 429);
      this.mural(pid, "txt", tx);
      await this.keep();
      return famRes(this.view(pid));
    }
    if (op === "msg") {
      const tx = s20(b.tx, 200),
        to = String(b.to || "");
      if (!tx) return famRes({ ok: false, err: "Escreve alguma coisa." }, 400);
      if (!f.ms[to] || to === pid) return famRes({ ok: false, err: "Essa pessoa não está na família." }, 400);
      const day = new Date().toISOString().slice(0, 10);
      if (me.mud !== day) {
        me.mud = day;
        me.mun = 0;
      }
      if ((me.mun = (me.mun || 0) + 1) > 80) return famRes({ ok: false, err: "Já escreveste muito hoje. Amanhã há mais." }, 429);
      f.seq = (f.seq || 0) + 1;
      f.dm = f.dm || [];
      f.dm.push({ id: f.seq, t: now, de: pid, para: to, tx });
      if (f.dm.length > 200) f.dm = f.dm.slice(-200);
      await this.keep();
      await this.avisar(to, { k: "fam", t: `💬 ${me.nm}`, b: tx.slice(0, 100) });
      return famRes(this.view(pid));
    }
    if (op === "reagir") {
      const e = (f.mu || []).find((x) => x.id === +b.id),
        r = String(b.r || "");
      if (!e || !MU_RE.includes(r)) return famRes({ ok: false, err: "Reação inválida." }, 400);
      e.re = e.re || {};
      const l = (e.re[r] = e.re[r] || []),
        k = l.indexOf(pid);
      if (k >= 0) l.splice(k, 1);
      else l.push(pid);
      if (!l.length) delete e.re[r];
      await this.keep();
      return famRes(this.view(pid));
    }
    if (op === "duelo") {
      const wk = String(b.wk || ""),
        d = String(b.d || ""),
        sc = Array.isArray(b.sc) ? b.sc.map((x) => Math.max(0, Math.min(5, Math.floor(+x) || 0))) : null;
      if (!/^\d{4}-W\d{2}$/.test(wk) || !sc || sc.length !== 2 || sc[0] + sc[1] > 5) return famRes({ ok: false, err: "Duelo inválido." }, 400);
      if (!f.ms[d] || d === pid) return famRes({ ok: false, err: "Essa pessoa não está na família." }, 400);
      f.dl = f.dl || [];
      if (f.dl.some((x) => x.wk === wk && x.a === pid && x.d === d)) return famRes({ ...this.view(pid), ok: false, err: "Já desafiaste esta pessoa esta semana." }, 409);
      f.seq = (f.seq || 0) + 1;
      const log = Array.isArray(b.log) ? b.log.slice(0, 5).map((x) => s20(x, 80)) : [];
      f.dl.push({ id: f.seq, wk, a: pid, d, sc, t: now, log });
      if (f.dl.length > 400) f.dl = f.dl.slice(-400);
      const dn = f.ms[d].nm,
        res = sc[0] > sc[1] ? "venceu" : sc[0] < sc[1] ? "perdeu com" : "empatou com";
      this.mural(pid, "duelo", `${res} ${dn} no duelo: ${sc[0]}-${sc[1]}.`);
      await this.keep();
      await this.avisar(d, { k: "duelo", t: `⚔️ ${me.nm} desafiou-te para um duelo`, b: sc[0] > sc[1] ? `A tua equipa perdeu ${sc[1]}-${sc[0]}. Vinga-te em Início → Família.` : sc[0] < sc[1] ? `A tua equipa defendeu-se e ganhou ${sc[1]}-${sc[0]}!` : `Empataram ${sc[0]}-${sc[1]}.` });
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
/* ---------- avisos no telemóvel (Web Push): um Durable Object guarda as chaves VAPID, as subscrições e a agenda ---------- */
async function pushApi(request, env, url) {
  if (!env.AV) return jres({ ok: false, err: "Os avisos ainda não estão ligados neste servidor." }, 503);
  const op = url.pathname.slice("/api/push/".length);
  if (!["chave", "registar", "teste", "apagar"].includes(op)) return jres({ ok: false, err: "Não encontrado." }, 404);
  if (op !== "chave" && request.method !== "POST") return jres({ ok: false, err: "Método não permitido." }, 405);
  const len = +(request.headers.get("content-length") || 0);
  if (len > 32000) return jres({ ok: false, err: "Pedido demasiado grande." }, 413);
  const body = op === "chave" ? "{}" : await request.text();
  const r = await env.AV.get(env.AV.idFromName("avisos")).fetch("https://avisos/" + op, { method: "POST", headers: { "content-type": "application/json" }, body });
  return new Response(r.body, { status: r.status, headers: { ...SEC, ...CORS, "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
}
const te = new TextEncoder();
function b64u(buf) {
  let s = "";
  new Uint8Array(buf).forEach((x) => (s += String.fromCharCode(x)));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function ub64(str) {
  const s = atob(String(str).replace(/-/g, "+").replace(/_/g, "/") + "===".slice((String(str).length + 3) % 4));
  const u = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  return u;
}
function cat(...a) {
  const n = a.reduce((x, y) => x + y.length, 0),
    o = new Uint8Array(n);
  let k = 0;
  for (const y of a) {
    o.set(y, k);
    k += y.length;
  }
  return o;
}
async function hmac(key, data) {
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, data));
}
/* RFC 8291 (aes128gcm). asKeys e salt só se passam nos testes. */
async function pushEncrypt(sub, text, asKeys, salt) {
  const ua = ub64(sub.keys.p256dh),
    auth = ub64(sub.keys.auth);
  const as = asKeys || (await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]));
  const asPub = new Uint8Array(await crypto.subtle.exportKey("raw", as.publicKey));
  const uaKey = await crypto.subtle.importKey("raw", ua, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const ecdh = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, as.privateKey, 256));
  const prkKey = await hmac(auth, ecdh);
  const ikm = await hmac(prkKey, cat(te.encode("WebPush: info\0"), ua, asPub, new Uint8Array([1])));
  salt = salt || crypto.getRandomValues(new Uint8Array(16));
  const prk = await hmac(salt, ikm);
  const cek = (await hmac(prk, cat(te.encode("Content-Encoding: aes128gcm\0"), new Uint8Array([1])))).slice(0, 16);
  const nonce = (await hmac(prk, cat(te.encode("Content-Encoding: nonce\0"), new Uint8Array([1])))).slice(0, 12);
  const key = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, cat(te.encode(text), new Uint8Array([2]))));
  const head = new Uint8Array(86);
  head.set(salt, 0);
  new DataView(head.buffer).setUint32(16, 4096);
  head[20] = 65;
  head.set(asPub, 21);
  return cat(head, ct);
}
async function vapidHeader(v, endpoint, sub) {
  const enc = (o) => b64u(te.encode(JSON.stringify(o)));
  const h = enc({ typ: "JWT", alg: "ES256" }) + "." + enc({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: sub || "https://invicta-cartas.ruivenera18.workers.dev" });
  const key = await crypto.subtle.importKey("jwk", v.jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, te.encode(h));
  return `vapid t=${h}.${b64u(sig)}, k=${v.pub}`;
}
const okSub = (s) => s && typeof s === "object" && /^https:\/\/[^\s]{10,600}$/.test(String(s.endpoint || "")) && s.keys && /^[A-Za-z0-9_-]{80,100}$/.test(String(s.keys.p256dh || "")) && /^[A-Za-z0-9_-]{16,30}$/.test(String(s.keys.auth || ""));
const AV_CATS = ["duelo", "troca", "neg", "golpe", "gym", "leilao", "mb", "rot", "temp", "pr", "fam"];
export class Avisos {
  constructor(state, env) {
    this.state = state;
    this.send = null;
  }
  async vapid() {
    let v = await this.state.storage.get("vapid");
    if (!v) {
      const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
      v = { jwk: await crypto.subtle.exportKey("jwk", kp.privateKey), pub: b64u(await crypto.subtle.exportKey("raw", kp.publicKey)) };
      await this.state.storage.put("vapid", v);
    }
    return v;
  }
  /* devolve o estado HTTP do serviço de push (201 = entregue; 404/410 = subscrição morta) */
  async push(sub, msg) {
    if (this.send) return this.send(sub, msg);
    const v = await this.vapid(),
      body = await pushEncrypt(sub, JSON.stringify(msg));
    try {
      const r = await fetch(sub.endpoint, { method: "POST", headers: { authorization: await vapidHeader(v, sub.endpoint), "content-encoding": "aes128gcm", "content-type": "application/octet-stream", ttl: "86400", urgency: "normal" }, body });
      return r.status;
    } catch (e) {
      return 0;
    }
  }
  async rearm() {
    const all = await this.state.storage.list({ prefix: "d:" });
    let next = Infinity;
    for (const d of all.values()) for (const e of d.ev || []) next = Math.min(next, e.t);
    if (next < Infinity) await this.state.storage.setAlarm(Math.max(Date.now() + 1000, next));
    else await this.state.storage.deleteAlarm();
  }
  async alarm() {
    const now = Date.now(),
      all = await this.state.storage.list({ prefix: "d:" });
    for (const [k, d] of all) {
      const due = (d.ev || []).filter((e) => e.t <= now + 30000),
        late = due.filter((e) => now - e.t < 6 * 36e5);
      if (!due.length) continue;
      d.ev = d.ev.filter((e) => e.t > now + 30000);
      let dead = false;
      for (const e of late.slice(-3)) {
        if ((d.off || []).includes(e.k)) continue;
        const st = await this.push(d.sub, { t: e.ti, b: e.bo, g: e.k, u: "/" });
        if (st === 404 || st === 410) {
          dead = true;
          break;
        }
      }
      if (dead) await this.state.storage.delete(k);
      else await this.state.storage.put(k, d);
    }
    await this.rearm();
  }
  async fetch(request) {
    const op = new URL(request.url).pathname.slice(1);
    let b = {};
    try { b = await request.json(); } catch (e) {}
    if (op === "chave") return famRes({ ok: true, k: (await this.vapid()).pub });
    if (op === "enviar") {
      const d = okId(b.did) ? await this.state.storage.get("d:" + b.did) : null;
      if (!d || (d.off || []).includes(b.k)) return famRes({ ok: true, sent: 0 });
      const st = await this.push(d.sub, { t: s20(b.t, 80), b: s20(b.b, 200), g: s20(b.k, 12), u: "/" });
      if (st === 404 || st === 410) await this.state.storage.delete("d:" + b.did);
      return famRes({ ok: true, sent: st >= 200 && st < 300 ? 1 : 0, st });
    }
    if (!okId(b.did) || !okKey(b.dkey)) return famRes({ ok: false, err: "Telemóvel inválido." }, 400);
    const kh = await famHash(b.dkey),
      k = "d:" + b.did,
      cur = await this.state.storage.get(k);
    if (cur && cur.kh !== kh) return famRes({ ok: false, err: "Telemóvel inválido." }, 403);
    if (op === "registar") {
      if (!okSub(b.sub)) return famRes({ ok: false, err: "Subscrição inválida." }, 400);
      const now = Date.now(),
        ev = (Array.isArray(b.ev) ? b.ev : [])
          .filter((e) => e && +e.t > now && +e.t < now + 40 * 864e5 && AV_CATS.includes(e.k))
          .slice(0, 40)
          .map((e) => ({ k: e.k, t: Math.round(+e.t), ti: s20(e.ti, 80), bo: s20(e.bo, 200) }));
      await this.state.storage.put(k, { kh, sub: b.sub, ev, off: (Array.isArray(b.off) ? b.off : []).filter((x) => AV_CATS.includes(x)), t: now });
      await this.rearm();
      return famRes({ ok: true, n: ev.length });
    }
    if (!cur) return famRes({ ok: false, err: "Este telemóvel não tem avisos ligados." }, 404);
    if (op === "teste") {
      const st = await this.push(cur.sub, { t: "🔔 Invicta", b: "Os avisos estão ligados. Assim é que vais saber das trocas e dos negócios.", g: "teste", u: "/" });
      if (st === 404 || st === 410) await this.state.storage.delete(k);
      return famRes({ ok: st >= 200 && st < 300, st, err: st >= 200 && st < 300 ? "" : "O serviço de avisos do telemóvel não aceitou." });
    }
    if (op === "apagar") {
      await this.state.storage.delete(k);
      await this.rearm();
      return famRes({ ok: true });
    }
    return famRes({ ok: false, err: "Não encontrado." }, 404);
  }
}
Avisos.encrypt = pushEncrypt;
Avisos.vapidHeader = vapidHeader;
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
    if (IMGS[p]) return res(png(p), "image/webp", "public, max-age=604800");
    if (p === "/favicon.ico") return res(png("/icon-192.png"), "image/png", "public, max-age=86400");
    return Response.redirect(url.origin + "/", 302);
  },
};
