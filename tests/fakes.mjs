// KV e Durable Objects falsos, em memória, para testar o Worker fora do Cloudflare.
export function fakeKV() {
  const m = new Map();
  return {
    get: async (k) => (m.has(k) ? m.get(k) : null),
    put: async (k, v) => void m.set(k, String(v)),
    delete: async (k) => void m.delete(k),
    list: async ({ prefix = "" } = {}) => ({ keys: [...m.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }),
    _m: m,
  };
}
export function fakeDO(Cls) {
  const objs = new Map();
  return {
    idFromName: (n) => n,
    get(id) {
      if (!objs.has(id)) {
        const m = new Map();
        const storage = { get: async (k) => (m.has(k) ? structuredClone(m.get(k)) : undefined), put: async (k, v) => void m.set(k, structuredClone(v)) };
        objs.set(id, new Cls({ storage }, {}));
      }
      const o = objs.get(id);
      return { fetch: (u, init) => o.fetch(new Request(u, init)) };
    },
    _objs: objs,
  };
}
