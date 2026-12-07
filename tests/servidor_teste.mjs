// Servidor local para os testes da família: o Worker verdadeiro com KV e Durable Objects falsos.
// Uso: node tests/servidor_teste.mjs <pasta-dist>   (escreve a porta na primeira linha)
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import worker, { Familia, Avisos } from "../src/index.js";
import { fakeKV, fakeDO } from "./fakes.mjs";

const dist = process.argv[2];
const envRef = {},
  env = { BK: fakeKV(), FAM: fakeDO(Familia, envRef), AV: fakeDO(Avisos, envRef) },
  sent = [];
envRef.env = env;
env.AV.get("avisos");
env.AV._objs.get("avisos").send = async (sub, msg) => (sent.push({ endpoint: sub.endpoint, ...msg }), 201);
const srv = http.createServer(async (req, res) => {
  try {
    if (req.url.startsWith("/__avisos")) {
      res.writeHead(200, { "content-type": "application/json" });
      return res.end(JSON.stringify(sent));
    }
    if (req.url.startsWith("/test.html")) {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      return res.end(fs.readFileSync(path.join(dist, "test.html")));
    }
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const body = chunks.length ? Buffer.concat(chunks) : undefined;
    const r = await worker.fetch(new Request("http://" + req.headers.host + req.url, { method: req.method, headers: req.headers, body: req.method === "GET" || req.method === "HEAD" ? undefined : body }), env);
    res.writeHead(r.status, Object.fromEntries(r.headers));
    res.end(Buffer.from(await r.arrayBuffer()));
  } catch (e) {
    res.writeHead(500);
    res.end(String(e && e.stack));
  }
});
srv.listen(0, "127.0.0.1", () => console.log(srv.address().port));
