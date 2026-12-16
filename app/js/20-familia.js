  /* ================= Invicta 14.1: a família ================= */
  /* Cada pessoa joga no seu telemóvel. A família vive num Durable Object do Worker:
     membros, trocas de cartas repetidas (com a carta guardada até haver resposta),
     meta da semana em conjunto e ranking da temporada. Só funções e var aqui (o ecrã de Hoje é desenhado antes). */
  var FAMV = null,
    TRD = null,
    FAMBUSY = false;
  function famOn() {
    return /workers\.dev$|^localhost$|^127\.0\.0\.1$/.test(location.hostname) && typeof fetch === "function";
  }
  function famRnd(n, abc) {
    const b = crypto.getRandomValues(new Uint8Array(n));
    return [...b].map((x) => abc[x % abc.length]).join("");
  }
  function famLoad() {
    if (FAMV) return FAMV;
    let v = null;
    try {
      v = JSON.parse(localStorage.getItem("invictaFam") || "null");
    } catch (e) {}
    if (!v || typeof v !== "object") v = {};
    // um backup reposto noutro telemóvel traz a identidade da família
    if (!v.pid && ST.famId && ST.famId.pid) Object.assign(v, ST.famId);
    v.done = v.done || {};
    v.esc = v.esc || {};
    v.nt = v.nt || {};
    v.seen = v.seen || [];
    FAMV = v;
    return v;
  }
  function famSave() {
    const v = famLoad();
    try {
      localStorage.setItem("invictaFam", JSON.stringify(v));
    } catch (e) {}
    const id = v.pid && v.code ? { pid: v.pid, key: v.key, code: v.code, nm: v.nm, av: v.av } : null;
    if (JSON.stringify(ST.famId || null) !== JSON.stringify(id)) {
      ST.famId = id;
      save();
    }
  }
  function famMe() {
    const v = famLoad();
    if (!v.pid) {
      v.pid = famRnd(10, "abcdefghijkmnopqrstuvwxyz23456789");
      v.key = famRnd(24, "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789");
    }
    return v;
  }
  function famAuth() {
    const v = famMe();
    return { pid: v.pid, key: v.key };
  }
  function famFmt(c) {
    return c ? c.slice(0, 3) + "-" + c.slice(3) : "";
  }
  async function famPost(path, body) {
    try {
      const r = await fetch("/api/fam/" + path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      let j = null;
      try {
        j = await r.json();
      } catch (e) {}
      return { status: r.status, j: j || { ok: false, err: "Resposta inválida do servidor." } };
    } catch (e) {
      return { status: 0, j: { ok: false, err: "Sem ligação à internet." } };
    }
  }
  /* ---------- cartas que se podem trocar ---------- */
  function famTradable(c) {
    return !!c && !c.hx && c.kind !== "trof" && c.kind !== "sec";
  }
  function famDup() {
    return D.filter((c) => (cnt[c.i] || 0) >= 2 && famTradable(c)).map((c) => c.i);
  }
  function famBits() {
    const b = new Uint8Array(Math.ceil(D.length / 8));
    D.forEach((c) => {
      if (cnt[c.i]) b[c.i >> 3] |= 1 << (c.i & 7);
    });
    let s = "";
    b.forEach((x) => (s += String.fromCharCode(x)));
    return btoa(s);
  }
  function famHas(bits, i) {
    if (!bits) return true;
    try {
      const s = atob(bits),
        k = i >> 3;
      return k < s.length ? !!(s.charCodeAt(k) & (1 << (i & 7))) : false;
    } catch (e) {
      return true;
    }
  }
  function famCard(ref) {
    if (!ref) return null;
    const c = D[ref.i];
    if (c && (!ref.nm || c.nm === ref.nm)) return c;
    return D.find((x) => x.nm === ref.nm) || null;
  }
  /* ---------- meta da semana: contadores desta pessoa ---------- */
  function famWk() {
    const v = famLoad(),
      k = wkKey();
    if (!v.wk || v.wk.k !== k) v.wk = { k, pk: 0, rot: 0, go: 0, xp: 0 };
    return v.wk;
  }
  function famEv(k, n) {
    const m = { pacote: "pk", rotina: "rot", golpe: "go", xp: "xp" }[k];
    if (!m || !(n > 0)) return;
    const w = famWk();
    w[m] = (w[m] || 0) + n;
    try {
      localStorage.setItem("invictaFam", JSON.stringify(famLoad()));
    } catch (e) {}
  }
  function famPub() {
    return {
      n: D.filter((c) => cnt[c.i]).length,
      N: D.length,
      lv: sxLv(),
      xp: (ST.sx && ST.sx.xp) || 0,
      gw: ST.win || 0,
      pk: packs || 0,
      own: famBits(),
      dup: famDup().slice(0, 400),
      wl: wlList().slice(0, 20),
      wk: famWk(),
      v: APPV,
      top: Object.entries(US)
        .filter(([i]) => D[i] && cnt[i])
        .sort((a, b) => b[1].g + (b[1].d || 0) - (a[1].g + (a[1].d || 0)))
        .slice(0, 5)
        .map(([i, u]) => [+i, u.g + (u.d || 0)]),
      rk: rank(),
      rep: ST.rep || 0,
      gs: gsTot(),
      ga: ST.att || 0,
      nb: BIZ.filter((c) => biz[c.i]).length,
    };
  }
  /* ---------- sincronizar e aplicar as trocas ---------- */
  async function famSync(quiet) {
    if (admAllOn()) return false; /* coleção de teste do admin: a família continua a ver a verdadeira */
    const v = famLoad();
    if (!famOn() || !v.code || FAMBUSY) return false;
    FAMBUSY = true;
    const seen = v.seen.slice(0, 80),
      mq = (v.mq || []).slice(0, 10),
      dt = dlSnap(),
      dth = JSON.stringify(dt);
    const av = avLoad(),
      r = await famPost(v.code + "/sync", { ...famAuth(), nm: v.nm, av: v.av, pub: famPub(), seen, did: av.on && av.did ? av.did : null, mu: mq.length ? mq : undefined, dt: dt && dth !== v.dth ? dt : undefined });
    FAMBUSY = false;
    if (r.j && r.j.ok) {
      v.seen = v.seen.filter((t) => !seen.includes(t));
      v.mq = (v.mq || []).slice(mq.length);
      if (dt) v.dth = dth;
      famView(r.j);
      return true;
    }
    if (r.j && r.j.fora) {
      v.code = null;
      v.st = null;
      famSave();
      if (!quiet) toast("👨‍👩‍👧 Já não fazes parte desta família.");
      famUI();
      return false;
    }
    if (!quiet) toast("👨‍👩‍👧 " + (r.j.err || "Não deu para falar com a família."));
    return false;
  }
  function famView(j) {
    const v = famLoad();
    v.st = j;
    v.stT = Date.now();
    v.code = j.code || v.code;
    v.fnm = j.nm || v.fnm;
    famApplyAll(j);
    famNotify(j);
    try {
      dlAfter(j);
    } catch (e) {}
    famSave();
    famBadge();
    if (ISUB === "fam") famUI();
    if ($("dFam") && $("dFam").open && TRD) famTradeUI();
    fpAfter(j);
    if ($("dTemp") && $("dTemp").open) t1Dlg();
  }
  function famName(pid) {
    const v = famLoad(),
      m = v.st && v.st.ms.find((x) => x.pid === pid);
    return m ? m.nm : "Alguém";
  }
  function famApplyAll(j) {
    const v = famLoad(),
      me = v.pid,
      msgs = [];
    let ch = false;
    const ids = new Set(j.tr.map((t) => t.tid));
    for (const t of j.tr) {
      if (t.st === "aberta" || v.done[t.tid]) continue;
      const g = famCard(t.give),
        w = t.want ? famCard(t.want) : null,
        o = famName(t.de === me ? t.para : t.de);
      if (t.de === me) {
        if (t.st === "aceite") {
          if (w) cnt[w.i] = (cnt[w.i] || 0) + 1;
          msgs.push(w ? `✅ ${o} aceitou a troca: recebeste ${w.nm}.` : `🎁 ${o} aceitou a tua prenda.`);
          sxAdd(50, "troca");
        } else if (v.esc[t.tid] && g) {
          cnt[g.i] = (cnt[g.i] || 0) + 1;
          msgs.push(`↩️ ${g.nm} voltou para ti: ${o} ${t.st === "recusada" ? "recusou" : t.st === "expirada" ? "não respondeu em 7 dias" : "já não a recebe"}.`);
        }
        delete v.esc[t.tid];
      } else if (t.para === me && t.st === "aceite") {
        if (g) cnt[g.i] = (cnt[g.i] || 0) + 1;
        if (w) {
          cnt[w.i] = Math.max(0, (cnt[w.i] || 0) - 1);
          if (!cnt[w.i]) delete cnt[w.i];
        }
        msgs.push(g ? `✅ Troca feita: ${g.nm} entrou na tua coleção.` : "✅ Troca feita.");
        sxAdd(50, "troca");
      }
      v.done[t.tid] = Date.now();
      if (!v.seen.includes(t.tid)) v.seen.push(t.tid);
      ch = true;
    }
    // propostas que nunca chegaram ao servidor: a carta volta
    for (const tid of Object.keys(v.esc)) {
      const e = v.esc[tid];
      if (!ids.has(tid) && Date.now() - e.t > 120000) {
        const c = D[e.i];
        if (c) cnt[c.i] = (cnt[c.i] || 0) + 1;
        delete v.esc[tid];
        ch = true;
      }
    }
    const old = Date.now() - 40 * 864e5;
    for (const k of Object.keys(v.done)) if (v.done[k] < old) delete v.done[k];
    if (ch) {
      save();
      try {
        chips();
        album();
        ach();
        hud();
      } catch (e) {}
    }
    if (msgs.length) {
      sfx("Rara");
      toast("🔄 " + msgs.join(" "), "ok");
    }
  }
  function famIn(j) {
    const me = famLoad().pid;
    return (j || famLoad().st || { tr: [] }).tr.filter((t) => t.para === me && t.st === "aberta");
  }
  function famNotify(j) {
    const v = famLoad(),
      nw = famIn(j).filter((t) => !v.nt[t.tid]);
    nw.forEach((t) => (v.nt[t.tid] = Date.now()));
    for (const k of Object.keys(v.nt)) if (Date.now() - v.nt[k] > 30 * 864e5) delete v.nt[k];
    if (nw.length) {
      const t = nw[0],
        g = famCard(t.give);
      toast(nw.length > 1 ? `🔄 Tens ${nw.length} propostas de troca novas em Início → Família.` : `🔄 ${famName(t.de)} ${t.want ? "quer trocar contigo" : "tem uma prenda para ti"}: ${g ? g.nm : "uma carta"}. Vê em Início → Família.`, "ok");
    }
  }
  function famBadge() {
    const v = famLoad(),
      n = famIn().length + muNew(),
      b = document.querySelector('[data-is="fam"]');
    if (b) b.classList.toggle("dotb", n > 0);
  }
  /* ---------- mural da família ---------- */
  var MUALL = false;
  function famMu(k, tx) {
    if (admAllOn()) return; /* coleção de teste do admin: nada para o mural */
    const v = famLoad();
    if (!v.code || !famOn()) return;
    v.mq = (v.mq || []).concat([{ k, tx: String(tx).slice(0, 140) }]).slice(-10);
    famSave();
    clearTimeout(famMu.t);
    famMu.t = setTimeout(() => famSync(true), 4000);
  }
  function famMuCards(got, isNew, shy) {
    if (admOn()) return; /* testes em modo admin não vão para o mural */
    got.forEach((c, k) => {
      if (shy && shy[k]) famMu("brilho", `tirou ${c.nm} ✨ brilhante.`);
      else if (isNew[k] && (["Lendária", "Mítica", "Secreta"].includes(c.r) || c.holo)) famMu("carta", `abriu a carta ${c.r} ${c.nm}.`);
    });
  }
  function muNew() {
    const v = famLoad(),
      j = v.st;
    if (!j || !j.mu) return 0;
    return j.mu.filter((e) => e.p !== v.pid && e.id > (v.mus || 0)).length;
  }
  function muIcon(k) {
    return { bairro: "🗺️", txt: "💬", carta: "🎴", nivel: "🏆", golpe: "🎯", troca: "🔄", duelo: "⚔️", entrou: "👋", tesouro: "👑", vg: "🌈", brilho: "✨" }[k] || "📰";
  }
  function muHTML() {
    const v = famLoad(),
      j = v.st,
      L = ((j && j.mu) || []).slice(0, 15),
      RE = ["👏", "😂", "😮", "🔥", "❤️"];
    return `<div class="mur"><div class="t1h"><b>📰 Mural da família</b><span>${L.length ? famAgo(L[0].t) : ""}</span></div><div class="murw"><input id="muTx" maxlength="140" placeholder="Escreve à família…" autocomplete="off"><button class="hgo" data-musend aria-label="Publicar no mural">➤</button></div>${
      L.length
        ? `<ol class="murl">${L.map((e, q) => {
            const m = j.ms.find((x) => x.pid === e.p),
              re = e.re || {};
            return `<li class="${e.p === v.pid ? "me" : ""} ${e.id > (v.mus || 0) && e.p !== v.pid ? "nv" : ""}"><span class="famav">${esc((m && m.av) || "🙂")}</span><div><p>${e.k === "txt" ? "" : muIcon(e.k) + " "}<b>${esc(m ? m.nm : "Alguém")}</b> ${e.k === "txt" ? `<q>${esc(e.tx)}</q>` : esc(e.tx)}</p><small>${famAgo(e.t)}</small><div class="mure">${RE.map((r) => {
              const l = re[r] || [];
              return `<button class="${l.includes(v.pid) ? "on" : ""}" data-mure="${e.id}" data-r="${r}" aria-label="Reagir com ${r}">${r}${l.length ? ` <b>${l.length}</b>` : ""}</button>`;
            }).join("")}</div></div></li>`.replace("<li ", q >= 4 && !MUALL ? '<li hidden ' : "<li ");
          }).join("")}</ol>${L.length > 4 && !MUALL ? `<button class="famlink mumore" data-muall>Ver mais ${L.length - 4}</button>` : ""}`
        : `<p class="famnote">Ainda não há nada no mural. As cartas raras, os níveis da temporada, as trocas e os duelos aparecem aqui sozinhos.</p>`
    }</div>`;
  }
  async function muSend() {
    const v = famLoad(),
      i = $("muTx"),
      tx = ((i && i.value) || "").trim();
    if (!tx) return;
    const r = await famPost(v.code + "/mural", { ...famAuth(), tx });
    if (r.j && r.j.ok) {
      famView(r.j);
      sfx("click");
    } else toast("📰 " + r.j.err);
  }
  async function muReact(id, re) {
    const v = famLoad(),
      r = await famPost(v.code + "/reagir", { ...famAuth(), id, r: re });
    if (r.j && r.j.ok) famView(r.j);
  }
  /* ---------- meta da semana e ranking ---------- */
  function famGoal() {
    const v = famLoad(),
      j = v.st;
    if (!j) return null;
    const wk = wkKey(),
      n = Math.max(2, j.ms.length),
      K = [
        ["pk", "🎴", "pacotes abertos", 14],
        ["rot", "⚡", "atividades na Rotina", 10],
        ["go", "🎯", "golpes ganhos", 3],
        ["xp", "🏆", "XP da temporada", 3000],
      ];
    let h = 7;
    for (const ch of wk + (v.code || "")) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const pool = t1On() ? K : K.slice(0, 3),
      g = pool[h % pool.length],
      mine = famWk()[g[0]] || 0,
      p = j.ms.reduce((a, m) => a + (m.pid === v.pid ? mine : m.pub && m.pub.wk && m.pub.wk.k === wk ? +m.pub.wk[g[0]] || 0 : 0), 0),
      need = g[3] * n;
    return { k: g[0], e: g[1], t: g[2], n: need, p, mine, ok: p >= need, got: v.co === wk };
  }
  function famClaim() {
    const G = famGoal(),
      v = famLoad();
    if (!G || !G.ok || G.got) return;
    v.co = wkKey();
    PB.g++;
    PB.n += 2;
    famSave();
    save();
    sxAdd(200, "fam");
    pbUI();
    hud();
    sfx("Lendária");
    toast("👨‍👩‍👧 Meta da família cumprida: +1 Pacote Dourado e +2 pacotes!", "ok");
    famUI();
  }
  function famRank() {
    const v = famLoad(),
      j = v.st;
    if (!j) return [];
    return j.ms
      .map((m) => {
        const me = m.pid === v.pid,
          p = me ? famPub() : m.pub || {};
        return { pid: m.pid, nm: m.nm, av: m.av, me, lv: +p.lv || 0, xp: +p.xp || 0, n: +p.n || 0, gw: +p.gw || 0, t: m.t };
      })
      .sort((a, b) => b.lv - a.lv || b.xp - a.xp || b.n - a.n);
  }
  function famRankHTML() {
    const L = famRank();
    if (!L.length) return `<p class="famnote">Junta a família em Início → 👨‍👩‍👧 Família para verem quem vai à frente na temporada.</p>`;
    return `<ol class="famrk">${L.map(
      (m, k) =>
        `<li class="${m.me ? "me" : ""}"><em>${["🥇", "🥈", "🥉"][k] || k + 1 + "."}</em><span class="famav">${esc(m.av || "🙂")}</span><b>${esc(m.nm)}${m.me ? " (tu)" : ""}</b><small>Nv ${m.lv} · ${m.xp.toLocaleString("pt-PT")} XP · ${m.n} cartas</small></li>`,
    ).join("")}</ol>`;
  }
  /* ---------- ecrã da família ---------- */
  function famAgo(t) {
    if (!t) return "nunca";
    const m = Math.round((Date.now() - t) / 60000);
    return m < 2 ? "agora" : m < 60 ? `há ${m} min` : m < 1440 ? `há ${Math.round(m / 60)} h` : `há ${Math.round(m / 1440)} dias`;
  }
  function famAvs() {
    return ["🦊", "🐺", "🦁", "🐯", "🐼", "🦉", "🐙", "🦄", "🐸", "🐝", "🦈", "🐧"];
  }
  function famHow() {
    const url = location.hostname.endsWith("workers.dev") ? location.origin : "https://invicta-cartas.ruivenera18.workers.dev";
    return `<details class="famhow"><summary>📲 Como pôr a Invicta no telemóvel de cada um</summary><ol><li>No iPhone, abre <b>${esc(url.replace("https://", ""))}</b> no Safari.</li><li>Toca em <b>Partilhar</b> e depois em <b>Adicionar ao ecrã principal</b>.</li><li>Abre a Invicta a partir do ícone novo. Cada pessoa tem a sua coleção, guardada no próprio telemóvel.</li><li>Em <b>Início → 👨‍👩‍👧 Família</b>, escreve o teu nome e entra com o código da família.</li></ol><small>No Android é igual, no Chrome: menu ⋮ → Instalar app.</small></details>`;
  }
  function famUI() {
    const el = $("famBox");
    if (!el) return;
    const v = famLoad(),
      mi = $("muTx"),
      keepTx = mi ? [mi.value, document.activeElement === mi] : null;
    setTimeout(() => {
      const n = $("muTx");
      if (n && keepTx && keepTx[0]) {
        n.value = keepTx[0];
        if (keepTx[1]) n.focus();
      }
    }, 0);
    if (!famOn()) {
      el.innerHTML = `<div class="fam"><h2>👨‍👩‍👧 A família na Invicta</h2><p>Trocas de cartas, meta da semana e ranking da temporada só funcionam na app instalada, que fala com o servidor da Invicta.</p>${famHow()}</div>`;
      return;
    }
    if (!v.code) {
      const av = v.av || "🦊";
      el.innerHTML = `<div class="fam"><h2>👨‍👩‍👧 A família na Invicta</h2><p>Cada um joga no seu telemóvel. Juntos, trocam cartas repetidas, cumprem a meta da semana e veem quem vai à frente na temporada.</p><div class="famprof"><label>O teu nome<input id="famNm" maxlength="20" value="${esc(v.nm || "")}" placeholder="Ex.: Rui" autocomplete="nickname"></label><div class="famavs" role="group" aria-label="Escolhe um boneco">${famAvs()
        .map((a) => `<button class="${a === av ? "on" : ""}" data-fav="${a}" aria-label="Boneco ${a}">${a}</button>`)
        .join("")}</div></div><div class="famopt"><b>Ainda não há família?</b><label>Nome da família<input id="famFn" maxlength="30" value="${esc(v.fnmIn || "Família Venera")}"></label><button class="hgo" data-fcria>✨ Criar a família</button></div><div class="famopt"><b>Já tens um código?</b><label>Código da família<input id="famCod" maxlength="7" placeholder="Ex.: K7Q-X2M" autocapitalize="characters" autocomplete="off" spellcheck="false"></label><button class="hgo" data-fent>🚪 Entrar na família</button></div>${famHow()}</div>`;
      return;
    }
    const j = v.st,
      me = v.pid;
    if (!j) {
      el.innerHTML = `<div class="fam"><h2>👨‍👩‍👧 ${esc(v.fnm || "A família")}</h2><p>A falar com a família…</p><button class="hgo" data-fsync>🔄 Atualizar</button></div>`;
      famSync(true);
      return;
    }
    const G = famGoal(),
      inc = famIn(j),
      out = j.tr.filter((t) => t.de === me && t.st === "aberta"),
      hist = j.tr.filter((t) => t.st !== "aberta").slice(0, 8),
      trow = (t, act) => {
        const g = famCard(t.give),
          w = t.want ? famCard(t.want) : null,
          inb = t.para === me;
        return `<div class="ftr"><div class="ftrc"><span class="im">${g ? pic(g) : "?"}</span><small>${inb ? "Recebes" : "Dás"}</small><b>${esc(g ? g.nm : "?")}</b></div><em>${w ? "⇄" : "🎁"}</em><div class="ftrc"><span class="im">${w ? pic(w) : "🎁"}</span><small>${inb ? "Dás" : "Recebes"}</small><b>${w ? esc(w.nm) : "Nada, é prenda"}</b></div><p>${inb ? `De ${esc(famName(t.de))}` : `Para ${esc(famName(t.para))}`} · ${famAgo(t.t)}${t.st !== "aberta" ? ` · ${{ aceite: "✅ aceite", recusada: "❌ recusada", cancelada: "↩️ cancelada", expirada: "⏰ expirou" }[t.st] || t.st}` : ""}</p>${act || ""}</div>`;
      };
    const muTop = (j.mu || []).reduce((a, e) => Math.max(a, e.id), 0);
    el.innerHTML = `<div class="fam"><div class="famh"><h2>👨‍👩‍👧 ${esc(j.nm || "A família")}</h2><button class="famcode" data-finv aria-label="Convidar com o código ${famFmt(j.code)}">Código <b>${famFmt(j.code)}</b> · 📨 Convidar</button></div>${muHTML()}${dlHTML()}${
      G
        ? `<div class="famgoal ${G.ok ? "ok" : ""}"><div class="t1h"><b>🤝 Meta da semana</b><span>${Math.min(G.p, G.n)} / ${G.n}</span></div><p>${G.e} Juntos: ${G.n} ${esc(G.t)}. Tu já contribuíste com ${G.mine}.</p><div class="t1lv"><i><s style="width:${Math.min(100, Math.round((G.p / G.n) * 100))}%"></s></i></div>${
            G.got ? `<p class="famnote">✅ Prémio desta semana recebido. Para a semana há outra meta.</p>` : G.ok ? `<button class="hgo" data-fgoal>🎁 Receber: 1 Pacote Dourado + 2 pacotes</button>` : `<small>Prémio: 1 Pacote Dourado e 2 pacotes para cada um.</small>`
          }</div>`
        : ""
    }${avState() === "on" ? "" : `<div data-avbox></div>`}<h3 class="hq">🔄 Trocas</h3><p class="famnote">Só se trocam cartas repetidas: fica sempre uma contigo. A carta que ofereces fica guardada até a outra pessoa responder. A Velha Guarda, as cartas do passe, os troféus e os segredos não se trocam.</p><button class="hgo" data-ftrade ${j.ms.length < 2 ? "disabled" : ""}>🔄 Propor uma troca ou dar uma prenda</button>${j.ms.length < 2 ? `<p class="famnote">Convida alguém com o código para poderem trocar.</p>` : ""}${
      inc.length ? `<h4 class="famh4">📥 Propostas para ti</h4>${inc.map((t) => trow(t, `<div class="ftra"><button class="hgo" data-fok="${t.tid}">✅ Aceitar</button><button class="sec" data-fno="${t.tid}">Recusar</button></div>`)).join("")}` : ""
    }${out.length ? `<h4 class="famh4">📤 À espera de resposta</h4>${out.map((t) => trow(t, `<div class="ftra"><button class="sec" data-fcan="${t.tid}">Cancelar</button></div>`)).join("")}` : ""}${
      hist.length ? `<details class="famhist"><summary>📜 Últimas trocas</summary>${hist.map((t) => trow(t)).join("")}</details>` : ""
    }<h3 class="hq">🏆 Ranking da Temporada 1</h3>${famRankHTML()}<h3 class="hq">👥 Quem está na família</h3><div class="famms">${j.ms
      .map((m) => {
        const p = m.pid === me ? famPub() : m.pub || {};
        return `<button class="famm fmb ${m.pid === me ? "me" : ""}" data-fprf="${m.pid}" aria-label="Ver o perfil de ${esc(m.nm)}"><span class="famav">${esc(m.av || "🙂")}</span><div><b>${esc(m.nm)}${m.pid === me ? " (tu)" : ""}${m.pid === j.dono ? " 👑" : ""}</b><small>${+p.n || 0}/${+p.N || D.length} cartas · ${(p.dup || []).length} repetidas · ${m.pid === me ? "agora" : famAgo(m.t)}</small></div><em class="fmgo">›</em></button>`;
      })
      .join("")}</div><p class="famnote">Atualizado ${famAgo(v.stT)}. <button class="famlink" data-fsync>🔄 Atualizar agora</button></p>${famHow()}<details class="famhist"><summary>⚙️ O teu perfil na família</summary><div class="famprof"><label>O teu nome<input id="famNm" maxlength="20" value="${esc(v.nm || "")}"></label><div class="famavs">${famAvs()
      .map((a) => `<button class="${a === v.av ? "on" : ""}" data-fav="${a}" aria-label="Boneco ${a}">${a}</button>`)
      .join("")}</div><button class="hgo" data-fprof>💾 Guardar</button><button class="sec famout" data-fsair>Sair da família</button></div></details></div>`;
    avUI();
    if (muTop > (v.mus || 0)) {
      v.mus = muTop;
      famSave();
      famBadge();
    }
  }
  /* ---------- criar, entrar, sair ---------- */
  function famNmIn() {
    const v = famMe(),
      n = (($("famNm") || {}).value || "").trim().slice(0, 20);
    if (n) v.nm = n;
    return v.nm;
  }
  async function famCreate() {
    if (!famNmIn()) return toast("👨‍👩‍👧 Escreve primeiro o teu nome.");
    const v = famMe();
    v.av = v.av || "🦊";
    const fnm = (($("famFn") || {}).value || "").trim().slice(0, 30) || "A família";
    const r = await famPost("criar", { ...famAuth(), nm: v.nm, av: v.av, fnm });
    if (!r.j.ok) return toast("👨‍👩‍👧 " + r.j.err);
    v.code = r.j.code;
    famView(r.j);
    sfx("Rara");
    toast(`👨‍👩‍👧 Família criada! O código é ${famFmt(v.code)}. Toca em Convidar para o enviares.`, "ok");
    famUI();
  }
  async function famJoin() {
    if (!famNmIn()) return toast("👨‍👩‍👧 Escreve primeiro o teu nome.");
    const v = famMe(),
      code = (($("famCod") || {}).value || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
    if (code.length !== 6) return toast("👨‍👩‍👧 O código tem 6 letras e números, como K7Q-X2M.");
    v.av = v.av || "🦊";
    const r = await famPost(code + "/entrar", { ...famAuth(), nm: v.nm, av: v.av });
    if (!r.j.ok) return toast("👨‍👩‍👧 " + r.j.err);
    v.code = r.j.code;
    famView(r.j);
    await famSync(true);
    sfx("Rara");
    toast(`👨‍👩‍👧 Entraste na ${r.j.nm || "família"}!`, "ok");
    famUI();
  }
  var FAMOUT = 0;
  async function famLeave() {
    if (Date.now() - FAMOUT > 4000) {
      FAMOUT = Date.now();
      return toast("👨‍👩‍👧 Toca outra vez em Sair para confirmar. As propostas abertas são canceladas.");
    }
    const v = famLoad(),
      r = await famPost(v.code + "/sair", famAuth());
    if (!r.j.ok && !r.j.fora) return toast("👨‍👩‍👧 " + r.j.err);
    // as cartas guardadas em propostas abertas voltam
    for (const tid of Object.keys(v.esc)) {
      const c = D[v.esc[tid].i];
      if (c) cnt[c.i] = (cnt[c.i] || 0) + 1;
    }
    v.esc = {};
    v.code = null;
    v.st = null;
    famSave();
    save();
    toast("👨‍👩‍👧 Saíste da família.");
    famUI();
  }
  async function famInvite() {
    const v = famLoad(),
      url = location.hostname.endsWith("workers.dev") ? location.origin : "https://invicta-cartas.ruivenera18.workers.dev",
      txt = `Vem jogar à Invicta comigo! 1) Abre ${url} no Safari. 2) Partilhar → Adicionar ao ecrã principal. 3) Na app: Início → Família → Entrar com o código ${famFmt(v.code)}.`;
    try {
      if (navigator.share) return await navigator.share({ title: "Invicta Cartas", text: txt });
    } catch (e) {
      return;
    }
    try {
      await navigator.clipboard.writeText(txt);
      toast("📋 Convite copiado. Cola-o numa mensagem.", "ok");
    } catch (e) {
      toast(`👨‍👩‍👧 O código da família é ${famFmt(v.code)}.`);
    }
  }
  /* ---------- propor uma troca ---------- */
  function famTradeOpen() {
    const v = famLoad(),
      others = ((v.st && v.st.ms) || []).filter((m) => m.pid !== v.pid);
    if (!others.length) return toast("👨‍👩‍👧 Ainda não há mais ninguém na família.");
    TRD = { to: others.length === 1 ? others[0].pid : null, give: null, want: undefined, q: "" };
    famTradeUI();
    if (!$("dFam").open) $("dFam").showModal();
  }
  function famItem(c, attr, badge, note) {
    return `<button class="fci" ${attr}><span class="im">${pic(c)}</span><b>${esc(c.nm)}</b><small>${esc(c.r)}${note ? " · " + note : ""}</small>${badge ? `<i>${badge}</i>` : ""}</button>`;
  }
  function famTradeUI() {
    const box = $("famDlg"),
      v = famLoad(),
      j = v.st;
    if (!box || !TRD || !j) return;
    const to = TRD.to && j.ms.find((m) => m.pid === TRD.to),
      q = (TRD.q || "").toLowerCase(),
      hit = (c) => !q || nq9(c.nm + " " + c.nk + " " + c.role).includes(nq9(q)),
      RO = { Comum: 0, Rara: 1, Épica: 2, Lendária: 3, Mítica: 4, Secreta: 5 };
    let h = `<div class="famd"><h2 class="hti">🔄 Troca na família</h2>`;
    if (!to) {
      h += `<p class="hp">Com quem queres trocar?</p><div class="famms">${j.ms
        .filter((m) => m.pid !== v.pid)
        .map((m) => `<button class="famm famp" data-fto="${m.pid}"><span class="famav">${esc(m.av || "🙂")}</span><div><b>${esc(m.nm)}</b><small>${((m.pub && m.pub.dup) || []).length} repetidas para trocar</small></div></button>`)
        .join("")}</div>`;
    } else if (TRD.give == null) {
      const own = (to.pub && to.pub.own) || "",
        L = famDup()
          .map((i) => D[i])
          .filter(hit)
          .sort((a, b) => famHas(own, a.i) - famHas(own, b.i) || RO[b.r] - RO[a.r]);
      h += `<p class="hp">1 de 3 · Que carta dás a <b>${esc(to.nm)}</b>? Só aparecem as tuas repetidas. As marcadas com 🆕 faltam-lhe na coleção.</p><input class="famq" id="famQ" placeholder="Procurar carta" value="${esc(TRD.q || "")}" autocomplete="off"><div class="fcis">${
        L.slice(0, 48)
          .map((c) => famItem(c, `data-fgv="${c.i}"`, famHas(own, c.i) ? "" : "🆕 falta-lhe", `tens ${cnt[c.i]}`))
          .join("") || `<p class="famnote">Não tens cartas repetidas para trocar${q ? " com esse nome" : ""}. Abre mais pacotes!</p>`
      }</div>${L.length > 48 ? `<p class="famnote">Mostro 48 de ${L.length}. Procura pelo nome para veres outras.</p>` : ""}`;
    } else if (TRD.want === undefined) {
      const g = D[TRD.give],
        L = ((to.pub && to.pub.dup) || [])
          .map((i) => D[i])
          .filter((c) => c && famTradable(c) && hit(c))
          .sort((a, b) => !!cnt[a.i] - !!cnt[b.i] || RO[b.r] - RO[a.r]);
      h += `<p class="hp">2 de 3 · Dás <b>${esc(g.nm)}</b>. O que pedes em troca a <b>${esc(to.nm)}</b>? Aparecem as repetidas de ${esc(to.nm)}. As marcadas com 🆕 faltam-te.</p><button class="hgo fgift" data-fwn="-1">🎁 Nada, é uma prenda</button><input class="famq" id="famQ" placeholder="Procurar carta" value="${esc(TRD.q || "")}" autocomplete="off"><div class="fcis">${
        L.slice(0, 48)
          .map((c) => famItem(c, `data-fwn="${c.i}"`, cnt[c.i] ? "" : "🆕 falta-te", cnt[c.i] ? `tens ${cnt[c.i]}` : "não tens"))
          .join("") || `<p class="famnote">${esc(to.nm)} não tem repetidas${q ? " com esse nome" : ""} para trocar. Podes dar como prenda.</p>`
      }</div>`;
    } else {
      const g = D[TRD.give],
        w = TRD.want >= 0 ? D[TRD.want] : null;
      h += `<p class="hp">3 de 3 · Confirma a proposta para <b>${esc(to.nm)}</b>.</p><div class="ftr big"><div class="ftrc"><span class="im">${pic(g)}</span><small>Dás</small><b>${esc(g.nm)}</b></div><em>${w ? "⇄" : "🎁"}</em><div class="ftrc"><span class="im">${w ? pic(w) : "🎁"}</span><small>Recebes</small><b>${w ? esc(w.nm) : "Nada, é prenda"}</b></div></div><p class="famnote">A tua carta fica guardada até ${esc(to.nm)} responder. Se recusar, ou se passarem 7 dias, volta para ti.</p><button class="hgo" data-fsend>📨 Enviar a proposta</button>`;
    }
    h += `<div class="ftra">${to && (TRD.give != null || j.ms.length > 2) ? `<button class="sec" data-fback>⬅️ Voltar</button>` : ""}<button class="sec" data-close>Fechar</button></div></div>`;
    box.innerHTML = h;
  }
  async function famSend() {
    const v = famLoad(),
      c = D[TRD.give],
      w = TRD.want >= 0 ? D[TRD.want] : null;
    if (!c || (cnt[c.i] || 0) < 2 || !famTradable(c)) return toast("🔄 Já não tens esta carta repetida.");
    const tid = famRnd(12, "abcdefghijkmnopqrstuvwxyz23456789");
    v.esc[tid] = { i: c.i, t: Date.now() };
    cnt[c.i]--;
    famSave();
    save();
    const btn = document.querySelector("[data-fsend]");
    if (btn) btn.disabled = true;
    const r = await famPost(v.code + "/troca", { ...famAuth(), tid, para: TRD.to, give: { i: c.i, nm: c.nm }, want: w ? { i: w.i, nm: w.nm } : null });
    if (r.j && r.j.ok) {
      const to = famName(TRD.to);
      TRD = null;
      $("dFam").close();
      famView(r.j);
      sfx("coin");
      toast(`📨 Proposta enviada a ${to}. A carta fica guardada até responder.`, "ok");
    } else if (r.status >= 400 && r.status < 500) {
      cnt[c.i] = (cnt[c.i] || 0) + 1;
      delete v.esc[tid];
      famSave();
      save();
      if (btn) btn.disabled = false;
      toast("🔄 " + r.j.err);
    } else {
      TRD = null;
      $("dFam").close();
      toast("📶 Sem ligação. A carta fica guardada e confirmo a proposta quando houver rede.");
    }
    album();
    famUI();
  }
  async function famAnswer(tid, ok) {
    const v = famLoad(),
      t = famIn().find((x) => x.tid === tid);
    if (!t) return famSync();
    if (ok && t.want) {
      const w = famCard(t.want);
      if (!w || (cnt[w.i] || 0) < 2) return toast(`🔄 Para aceitar precisas de ter ${w ? w.nm : "essa carta"} repetida. Fica sempre uma contigo.`);
    }
    const r = await famPost(v.code + "/responder", { ...famAuth(), tid, ok: !!ok });
    if (r.j && r.j.tr) famView(r.j);
    if (!r.j.ok) toast("🔄 " + r.j.err);
    else if (!ok) toast(`❌ Recusaste. A carta volta para ${famName(t.de)}.`);
  }
  async function famCancel(tid) {
    const v = famLoad(),
      r = await famPost(v.code + "/cancelar", { ...famAuth(), tid });
    if (r.j && r.j.tr) famView(r.j);
    if (!r.j.ok) toast("🔄 " + r.j.err);
  }
  document.addEventListener("click", (e) => {
    const t = e.target,
      v = () => famLoad();
    const av = t.closest("[data-fav]");
    if (av) {
      famMe().av = av.dataset.fav;
      famNmIn();
      famSave();
      document.querySelectorAll("[data-fav]").forEach((b) => b.classList.toggle("on", b === av));
      return;
    }
    if (t.closest("[data-fcria]")) {
      famMe().fnmIn = (($("famFn") || {}).value || "").trim();
      return famCreate();
    }
    if (t.closest("[data-fent]")) return famJoin();
    if (t.closest("[data-fsync]")) {
      famSync().then((ok) => ok && toast("🔄 Família atualizada.", "ok"));
      return;
    }
    if (t.closest("[data-finv]")) return famInvite();
    if (t.closest("[data-fgoal]")) return famClaim();
    if (t.closest("[data-ftrade]")) return famTradeOpen();
    if (t.closest("[data-fprof]")) {
      famNmIn();
      famSave();
      famSync(true).then(() => toast("💾 Perfil guardado.", "ok"));
      return;
    }
    if (t.closest("[data-fsair]")) return famLeave();
    if (t.closest("[data-musend]")) return muSend();
    if (t.closest("[data-muall]")) {
      MUALL = true;
      return famUI();
    }
    const mr = t.closest("[data-mure]");
    if (mr) return muReact(+mr.dataset.mure, mr.dataset.r);
    const ok = t.closest("[data-fok]");
    if (ok) return famAnswer(ok.dataset.fok, true);
    const no = t.closest("[data-fno]");
    if (no) return famAnswer(no.dataset.fno, false);
    const cn = t.closest("[data-fcan]");
    if (cn) return famCancel(cn.dataset.fcan);
    if (!TRD) return;
    const to = t.closest("[data-fto]");
    if (to) {
      TRD.to = to.dataset.fto;
      TRD.q = "";
      return famTradeUI();
    }
    const gv = t.closest("[data-fgv]");
    if (gv) {
      TRD.give = +gv.dataset.fgv;
      TRD.q = "";
      return famTradeUI();
    }
    const wn = t.closest("[data-fwn]");
    if (wn) {
      TRD.want = +wn.dataset.fwn;
      return famTradeUI();
    }
    if (t.closest("[data-fsend]")) return famSend();
    if (t.closest("[data-fback]")) {
      if (TRD.want !== undefined) TRD.want = undefined;
      else if (TRD.give != null) TRD.give = null;
      else TRD.to = null;
      TRD.q = "";
      return famTradeUI();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.id === "muTx" && e.key === "Enter") {
      e.preventDefault();
      muSend();
    }
  });
  document.addEventListener("input", (e) => {
    if (e.target.id !== "famQ" || !TRD) return;
    TRD.q = e.target.value;
    const p = e.target.selectionStart;
    famTradeUI();
    const n = $("famQ");
    if (n) {
      n.focus();
      try {
        n.setSelectionRange(p, p);
      } catch (x) {}
    }
  });
  /* sincroniza ao abrir, ao voltar à app e de dois em dois minutos */
  if (famOn()) {
    setTimeout(() => famLoad().code && famSync(true), 2500);
    document.addEventListener("visibilitychange", () => {
      const v = famLoad();
      if (!document.hidden && v.code && Date.now() - (v.stT || 0) > 60000) famSync(true);
    });
    setInterval(() => {
      const v = famLoad();
      if (!document.hidden && v.code && Date.now() - (v.stT || 0) > 110000) famSync(true);
    }, 30000);
  }
  famBadge();
