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
export function fakeStorage() {
  const m = new Map();
  const s = {
    alarm: null,
    get: async (k) => (m.has(k) ? structuredClone(m.get(k)) : undefined),
    put: async (k, v) => void m.set(k, structuredClone(v)),
    delete: async (k) => m.delete(k),
    list: async ({ prefix = "" } = {}) => new Map([...m].filter(([k]) => k.startsWith(prefix)).map(([k, v]) => [k, structuredClone(v)])),
    setAlarm: async (t) => void (s.alarm = t),
    deleteAlarm: async () => void (s.alarm = null),
    getAlarm: async () => s.alarm,
    _m: m,
  };
  return s;
}
export function fakeDO(Cls, envRef = {}) {
  const objs = new Map();
  return {
    idFromName: (n) => n,
    get(id) {
      if (!objs.has(id)) objs.set(id, new Cls({ storage: fakeStorage() }, envRef.env || {}));
      const o = objs.get(id);
      return { fetch: (u, init) => o.fetch(new Request(u, init)) };
    },
    _objs: objs,
  };
}
