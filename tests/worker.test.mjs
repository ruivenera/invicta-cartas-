// Testes da API do Worker com um KV falso. Correr: node --test tests/worker.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import worker, { Familia, Avisos } from "../src/index.js";
import { fakeKV, fakeDO } from "./fakes.mjs";
const call = async (env, path, body) => {
  const r = await worker.fetch(new Request("https://x.test" + path, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : {}), env);
  return { status: r.status, json: await r.json().catch(() => null) };
};

test("a página e o service worker respondem", async () => {
  const env = { BK: fakeKV() };
  const r = await worker.fetch(new Request("https://x.test/"), env);
  assert.equal(r.status, 200);
  assert.match(await r.text(), /Invicta/);
  const sw = await worker.fetch(new Request("https://x.test/sw.js"), env);
  assert.equal(sw.status, 200);
  // os retratos das cartas vêm do Worker
  const im = await worker.fetch(new Request("https://x.test/img/r-vitor.webp"), env);
  assert.equal(im.status, 200);
  assert.equal(im.headers.get("content-type"), "image/webp");
  const b = new Uint8Array(await im.arrayBuffer());
  assert.equal(String.fromCharCode(...b.slice(8, 12)), "WEBP");
});

test("cópia de segurança: guardar e repor", async () => {
  const env = { BK: fakeKV() };
  const code = "ABCDEFGHJKLM";
  const s = await call(env, "/api/backup", { code, data: { c: { 1: 2 } } });
  assert.equal(s.json.ok, true);
  const g = await call(env, "/api/backup/" + code);
  assert.deepEqual(g.json.data, { c: { 1: 2 } });
  const bad = await call(env, "/api/backup/XYZ");
  assert.equal(bad.status, 400);
});

const P = (pid, key, extra = {}) => ({ pid, key, ...extra });
const RUI = P("rui0000001", "A".repeat(24), { nm: "Rui", av: "🦊" }),
  BRU = P("bruno00002", "B".repeat(24), { nm: "Bruno", av: "🐺" }),
  INT = P("intruso003", "C".repeat(24), { nm: "Intruso" });

test("família: criar, entrar e sincronizar", async () => {
  const env = { BK: fakeKV(), FAM: fakeDO(Familia) };
  const c = await call(env, "/api/fam/criar", { ...RUI, fnm: "Os Venera" });
  assert.equal(c.json.ok, true);
  const code = c.json.code;
  assert.match(code, /^[A-HJ-NP-Z2-9]{6}$/);
  const e = await call(env, `/api/fam/${code}/entrar`, BRU);
  assert.equal(e.json.ms.length, 2);
  const s = await call(env, `/api/fam/${code}/sync`, { ...RUI, pub: { n: 10, lv: 3 } });
  assert.equal(s.json.ms.find((m) => m.pid === RUI.pid).pub.lv, 3);
  // chave errada não entra
  const bad = await call(env, `/api/fam/${code}/sync`, { ...RUI, key: "Z".repeat(24) });
  assert.equal(bad.status, 403);
  const no = await call(env, `/api/fam/${code}/sync`, INT);
  assert.equal(no.status, 403);
  const nf = await call(env, "/api/fam/ZZZZZZ/entrar", INT);
  assert.equal(nf.status, 404);
});

test("família: troca aceite, recusada e cancelada", async () => {
  const env = { BK: fakeKV(), FAM: fakeDO(Familia) };
  const code = (await call(env, "/api/fam/criar", RUI)).json.code;
  await call(env, `/api/fam/${code}/entrar`, BRU);
  const t1 = await call(env, `/api/fam/${code}/troca`, { ...RUI, tid: "aaaaaaaaaaa1", para: BRU.pid, give: { i: 5, nm: "X" }, want: { i: 9, nm: "Y" } });
  assert.equal(t1.json.tr[0].st, "aberta");
  // só o destinatário responde
  assert.equal((await call(env, `/api/fam/${code}/responder`, { ...RUI, tid: "aaaaaaaaaaa1", ok: true })).status, 403);
  const ac = await call(env, `/api/fam/${code}/responder`, { ...BRU, tid: "aaaaaaaaaaa1", ok: true });
  assert.equal(ac.json.tr[0].st, "aceite");
  // não se responde duas vezes
  assert.equal((await call(env, `/api/fam/${code}/responder`, { ...BRU, tid: "aaaaaaaaaaa1", ok: false })).status, 409);
  await call(env, `/api/fam/${code}/troca`, { ...RUI, tid: "aaaaaaaaaaa2", para: BRU.pid, give: { i: 6, nm: "Z" } });
  const rc = await call(env, `/api/fam/${code}/responder`, { ...BRU, tid: "aaaaaaaaaaa2", ok: false });
  assert.equal(rc.json.tr.find((t) => t.tid === "aaaaaaaaaaa2").st, "recusada");
  await call(env, `/api/fam/${code}/troca`, { ...RUI, tid: "aaaaaaaaaaa3", para: BRU.pid, give: { i: 7, nm: "W" } });
  assert.equal((await call(env, `/api/fam/${code}/cancelar`, { ...BRU, tid: "aaaaaaaaaaa3" })).status, 403);
  const cc = await call(env, `/api/fam/${code}/cancelar`, { ...RUI, tid: "aaaaaaaaaaa3" });
  assert.equal(cc.json.tr.find((t) => t.tid === "aaaaaaaaaaa3").st, "cancelada");
  // a mesma proposta enviada duas vezes só conta uma
  await call(env, `/api/fam/${code}/troca`, { ...RUI, tid: "aaaaaaaaaaa4", para: BRU.pid, give: { i: 8, nm: "V" } });
  const dup = await call(env, `/api/fam/${code}/troca`, { ...RUI, tid: "aaaaaaaaaaa4", para: BRU.pid, give: { i: 8, nm: "V" } });
  assert.equal(dup.json.tr.filter((t) => t.tid === "aaaaaaaaaaa4").length, 1);
  // ninguém troca consigo próprio
  assert.equal((await call(env, `/api/fam/${code}/troca`, { ...RUI, tid: "aaaaaaaaaaa5", para: RUI.pid, give: { i: 8, nm: "V" } })).status, 400);
});

function envAv() {
  const envRef = {},
    env = { BK: fakeKV(), FAM: fakeDO(Familia, envRef), AV: fakeDO(Avisos, envRef) },
    sent = [];
  envRef.env = env;
  env.AV.get("avisos");
  const av = env.AV._objs.get("avisos");
  av.send = async (sub, msg) => (sent.push({ endpoint: sub.endpoint, ...msg }), 201);
  return { env, sent, av };
}
const SUB = (n) => ({ endpoint: "https://web.push.apple.com/" + "x".repeat(20) + n, keys: { p256dh: "B" + "A".repeat(86), auth: "C".repeat(22) } });
const DEV = (did) => ({ did, dkey: "D".repeat(24) });

test("avisos: chave VAPID estável e agenda enviada à hora", async () => {
  const { env, sent, av } = envAv();
  const k1 = (await call(env, "/api/push/chave")).json.k,
    k2 = (await call(env, "/api/push/chave")).json.k;
  assert.equal(k1, k2);
  assert.equal(Buffer.from(k1, "base64url").length, 65);
  const now = Date.now();
  const r = await call(env, "/api/push/registar", { ...DEV("tele000001"), sub: SUB(1), ev: [{ k: "neg", t: now + 5000, ti: "💶 Negócios cheios", bo: "Recolhe." }, { k: "golpe", t: now + 864e5, ti: "🎯 Golpe", bo: "Novo." }, { k: "mau", t: now + 1000 }], off: ["rot"] });
  assert.equal(r.json.n, 2);
  assert.ok(av.state.storage.alarm >= now && av.state.storage.alarm <= now + 6000);
  // ainda não é hora
  await av.alarm();
  assert.equal(sent.length, 1);
  assert.equal(sent[0].t, "💶 Negócios cheios");
  const d = await av.state.storage.get("d:tele000001");
  assert.equal(d.ev.length, 1);
  // outra chave não mexe neste telemóvel
  const bad = await call(env, "/api/push/registar", { did: "tele000001", dkey: "E".repeat(24), sub: SUB(1), ev: [] });
  assert.equal(bad.status, 403);
  const t = await call(env, "/api/push/teste", DEV("tele000001"));
  assert.equal(t.json.ok, true);
  assert.equal((await call(env, "/api/push/apagar", DEV("tele000001"))).json.ok, true);
  assert.equal(await av.state.storage.get("d:tele000001"), undefined);
});

test("avisos: subscrição morta é apagada", async () => {
  const { env, av } = envAv();
  av.send = async () => 410;
  await call(env, "/api/push/registar", { ...DEV("tele000002"), sub: SUB(2), ev: [{ k: "neg", t: Date.now() + 2000, ti: "a", bo: "b" }] });
  await new Promise((r) => setTimeout(r, 2100));
  await av.alarm();
  assert.equal(await av.state.storage.get("d:tele000002"), undefined);
});

test("avisos: a família avisa quem recebe uma proposta e quem a fez", async () => {
  const { env, sent } = envAv();
  const code = (await call(env, "/api/fam/criar", RUI)).json.code;
  await call(env, `/api/fam/${code}/entrar`, BRU);
  await call(env, "/api/push/registar", { ...DEV("telebruno1"), sub: SUB("b"), ev: [] });
  await call(env, "/api/push/registar", { ...DEV("telerui001"), sub: SUB("r"), ev: [] });
  await call(env, `/api/fam/${code}/sync`, { ...BRU, did: "telebruno1" });
  await call(env, `/api/fam/${code}/sync`, { ...RUI, did: "telerui001" });
  await call(env, `/api/fam/${code}/troca`, { ...RUI, tid: "bbbbbbbbbbb1", para: BRU.pid, give: { i: 5, nm: "Dona Glória" }, want: null });
  assert.equal(sent.length, 1);
  assert.match(sent[0].t, /Rui tem uma prenda para ti/);
  assert.ok(sent[0].endpoint.endsWith("b"));
  await call(env, `/api/fam/${code}/responder`, { ...BRU, tid: "bbbbbbbbbbb1", ok: true });
  assert.equal(sent.length, 2);
  assert.match(sent[1].t, /Bruno aceitou/);
  assert.ok(sent[1].endpoint.endsWith("r"));
  // quem desliga as trocas não recebe
  await call(env, "/api/push/registar", { ...DEV("telebruno1"), sub: SUB("b"), ev: [], off: ["troca"] });
  await call(env, `/api/fam/${code}/troca`, { ...RUI, tid: "bbbbbbbbbbb2", para: BRU.pid, give: { i: 6, nm: "X" } });
  assert.equal(sent.length, 2);
});

test("avisos: cifra aes128gcm com o cabeçalho certo e JWT ES256", async () => {
  const ua = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const pub = Buffer.from(await crypto.subtle.exportKey("raw", ua.publicKey)).toString("base64url");
  const body = await Avisos.encrypt({ keys: { p256dh: pub, auth: "AAAAAAAAAAAAAAAAAAAAAA" } }, "olá");
  assert.equal(new DataView(body.buffer).getUint32(16), 4096);
  assert.equal(body[20], 65);
  assert.equal(body.length, 86 + 4 + 1 + 16);
  const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const v = { jwk: await crypto.subtle.exportKey("jwk", kp.privateKey), pub: "x" };
  const h = await Avisos.vapidHeader(v, "https://web.push.apple.com/abc");
  const [, a, b, sig] = h.match(/^vapid t=([^.]+)\.([^.]+)\.([^,]+), k=x$/);
  assert.equal(JSON.parse(Buffer.from(b, "base64url")).aud, "https://web.push.apple.com");
  assert.ok(await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, kp.publicKey, Buffer.from(sig, "base64url"), new TextEncoder().encode(a + "." + b)));
});

test("família: mural com reações e duelos uma vez por semana", async () => {
  const { env, sent } = envAv();
  const code = (await call(env, "/api/fam/criar", RUI)).json.code;
  await call(env, `/api/fam/${code}/entrar`, BRU);
  const m = await call(env, `/api/fam/${code}/mural`, { ...RUI, tx: "Quem quer trocar a Dona Glória?" });
  assert.equal(m.json.mu[0].tx, "Quem quer trocar a Dona Glória?");
  const id = m.json.mu[0].id;
  const r1 = await call(env, `/api/fam/${code}/reagir`, { ...BRU, id, r: "😂" });
  assert.deepEqual(r1.json.mu[0].re["😂"], [BRU.pid]);
  const r2 = await call(env, `/api/fam/${code}/reagir`, { ...BRU, id, r: "😂" });
  assert.equal(r2.json.mu[0].re["😂"], undefined);
  assert.equal((await call(env, `/api/fam/${code}/reagir`, { ...BRU, id, r: "💩" })).status, 400);
  // acontecimentos automáticos chegam pelo sync
  const s = await call(env, `/api/fam/${code}/sync`, { ...BRU, mu: [{ k: "carta", tx: "abriu a carta Lendária Albano Lopes." }] });
  assert.equal(s.json.mu[0].tx, "abriu a carta Lendária Albano Lopes.");
  // equipa de duelo
  const dt = { c: [1, 2, 3, 4, 5].map((i) => ({ i, nm: "C" + i, r: "Comum", st: [5, 6, 7, 99] })), tac: "rap" };
  const s2 = await call(env, `/api/fam/${code}/sync`, { ...BRU, dt });
  assert.equal(s2.json.ms.find((x) => x.pid === BRU.pid).dt.c[0].st[3], 20);
  await call(env, "/api/push/registar", { ...DEV("telebruno1"), sub: SUB("b"), ev: [] });
  await call(env, `/api/fam/${code}/sync`, { ...BRU, did: "telebruno1" });
  const d1 = await call(env, `/api/fam/${code}/duelo`, { ...RUI, wk: "2026-W51", d: BRU.pid, sc: [3, 2], log: ["R1"] });
  assert.equal(d1.json.dl.length, 1);
  assert.match(d1.json.mu[0].tx, /venceu Bruno no duelo: 3-2/);
  assert.match(sent.at(-1).t, /Rui desafiou-te/);
  assert.equal((await call(env, `/api/fam/${code}/duelo`, { ...RUI, wk: "2026-W51", d: BRU.pid, sc: [1, 4] })).status, 409);
  assert.equal((await call(env, `/api/fam/${code}/duelo`, { ...BRU, wk: "2026-W51", d: RUI.pid, sc: [4, 4] })).status, 400);
  assert.equal((await call(env, `/api/fam/${code}/duelo`, { ...BRU, wk: "2026-W51", d: RUI.pid, sc: [2, 3] })).json.dl.length, 2);
});

test("família: mensagens privadas entre duas pessoas", async () => {
  const { env, sent } = envAv();
  const code = (await call(env, "/api/fam/criar", RUI)).json.code;
  await call(env, `/api/fam/${code}/entrar`, BRU);
  await call(env, `/api/fam/${code}/entrar`, { ...INT, nm: "Carina" });
  await call(env, "/api/push/registar", { ...DEV("telebruno1"), sub: SUB("b"), ev: [] });
  await call(env, `/api/fam/${code}/sync`, { ...BRU, did: "telebruno1" });
  const m = await call(env, `/api/fam/${code}/msg`, { ...RUI, to: BRU.pid, tx: "Trocas a Dona Glória? <b>já</b>" });
  assert.equal(m.json.ok, true);
  assert.equal(m.json.dm.length, 1);
  assert.equal(m.json.dm[0].tx, "Trocas a Dona Glória? bjá/b");
  assert.match(sent.at(-1).t, /💬 Rui/);
  // a terceira pessoa não vê a conversa
  const c = await call(env, `/api/fam/${code}/sync`, INT);
  assert.equal(c.json.dm.length, 0);
  const b = await call(env, `/api/fam/${code}/sync`, BRU);
  assert.equal(b.json.dm[0].de, RUI.pid);
  assert.equal((await call(env, `/api/fam/${code}/msg`, { ...RUI, to: RUI.pid, tx: "eu" })).status, 400);
  assert.equal((await call(env, `/api/fam/${code}/msg`, { ...RUI, to: BRU.pid, tx: "  " })).status, 400);
});

test("duelos: a equipa guardada leva o equipamento de cada carta", async () => {
  const { env } = envAv();
  const code = (await call(env, "/api/fam/criar", RUI)).json.code;
  const c = [1, 2, 3, 4, 5].map((i) => ({ i, nm: "C" + i, r: "Comum", st: [5, 5, 5, 5], eq: i === 1 ? { gun: 77, car: "x", bad: 3 } : undefined }));
  const s = await call(env, `/api/fam/${code}/sync`, { ...RUI, dt: { c, tac: "eq" } });
  const me = s.json.ms.find((m) => m.pid === RUI.pid);
  assert.deepEqual(me.dt.c[0].eq, { gun: 77 });
  assert.equal(me.dt.c[1].eq, undefined);
});
