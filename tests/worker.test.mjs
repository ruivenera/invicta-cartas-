// Testes da API do Worker com um KV falso. Correr: node --test tests/worker.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import worker, { Familia } from "../src/index.js";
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
