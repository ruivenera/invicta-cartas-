// Testes da API do Worker com um KV falso. Correr: node --test tests/worker.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

function fakeKV() {
  const m = new Map();
  return {
    get: async (k) => (m.has(k) ? m.get(k) : null),
    put: async (k, v) => void m.set(k, String(v)),
    delete: async (k) => void m.delete(k),
    list: async ({ prefix = "" } = {}) => ({ keys: [...m.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }),
    _m: m,
  };
}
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
