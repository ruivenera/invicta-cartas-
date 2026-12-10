  /* ================= Invicta 16.4: o mapa novo ================= */
  /* No telemóvel o mapa abre em ecrã inteiro, com a barra de baixo à vista, uma folha de detalhes que se arrasta
     (três alturas: espreitar, meio e cheia), pesquisa, grupos de marcadores com número quando estão uns em cima
     dos outros, negócios com o ícone verdadeiro, a camada do império, os alertas a piscar, a base, a esquadra e a
     festa do momento no mapa, voar até cada sítio, lembrar onde se estava, dia e noite e o tempo. Só funções e var
     sem valor inicial neste módulo: o mapa é desenhado antes de ele correr. */
  var MQ;

  /* ---------- marcadores: negócios e golpes, agrupados quando se tocam ---------- */
  function mqBizPin(c, k, st, G, mine, on) {
    const ic = mine || !G ? c.lk.em : G.e,
      col = G && !mine ? G.col : c.lk.col,
      cash = mine && pend(c) >= 1,
      shop = !mine && !G && st === "buy",
      atk = (RV.a && RV.a.b === c.i) || (gqS().ra && gqS().ra.on && gqS().ra.b === c.i);
    return `<g class="bm s-${st} ${G && !mine ? "gq" : ""} ${mine ? "" : "nmine"} ${on ? "on" : ""}" data-b="${c.i}" transform="translate(${c.bz.x} ${c.bz.y}) scale(${k})" tabindex="0" role="button" aria-label="${esc(mine || cnt[c.i] ? c.nm : G ? "Negócio de " + G.n : "Negócio")}">${atk ? `<circle class="mqatk" r="20"/>` : ""}<rect class="mqsh" x="-12" y="-10" width="26" height="26" rx="8"/><rect x="-13" y="-13" width="26" height="26" rx="8" style="--bc:${col}"/><text y="5.5" text-anchor="middle" font-size="14">${ic}</text>${cash ? `<circle cx="11" cy="-11" r="5.5" fill="#2bb673" stroke="#fff" stroke-width="2"/>` : ""}${shop ? `<g transform="translate(12 -12)"><circle r="7" fill="#1d5fa8" stroke="#fff" stroke-width="1.6"/><text y="3" text-anchor="middle" font-size="8">🛒</text></g>` : ""}${mine && opOn(c) ? `<text x="-12" y="-8" font-size="9">☠️</text>` : ""}</g>`;
  }
  function mqGoPin(g, gk, k, on) {
    const lk = !unlocked(gk),
      dn = !!done[g.id],
      p = GPOS[g.id];
    return `<g class="gm ${lk ? "lock" : dn ? "done" : "open"} ${on ? "on" : ""}" data-gk="${gk}" transform="translate(${p[0]} ${p[1]}) scale(${k})" tabindex="0" role="button" aria-label="${lk ? "Golpe por desbloquear" : esc(g.n)}"><circle class="mqsh" cx="1" cy="3" r="14"/><circle r="14"/><text y="5" text-anchor="middle" font-size="14">${lk ? "❓" : dn ? "✓" : "🎯"}</text></g>`;
  }
  function mqPins(k) {
    const it = [];
    if (layers.b)
      BIZ.forEach((c) => {
        const st = bstate(c),
          G = gqOwner(c),
          mine = st === "own";
        if (!mine && !G && !cnt[c.i]) return;
        const on = sel.t === "b" && sel.v === c.i;
        it.push({ x: c.bz.x, y: c.bz.y, on, p: mine ? (pend(c) >= 1 ? 9 : 8) : G ? 5 : st === "buy" ? 6 : 4, e: mine || !G ? c.lk.em : G.e, cash: mine && pend(c) >= 1, h: () => mqBizPin(c, k, st, G, mine, on) });
      });
    const nxl = GO.map((g, gk) => gk)
      .filter((gk) => !unlocked(gk))
      .slice(0, 2);
    if (layers.g)
      GO.forEach((g, gk) => {
        const p = GPOS[g.id];
        if (!p) return;
        const on = sel.t === "g" && sel.v === gk,
          lk = !unlocked(gk),
          dn = !!done[g.id];
        /* dos golpes por desbloquear só se veem os dois próximos; os outros aparecem bem perto */
        if (lk && !on && zoom < 5 && !nxl.includes(gk)) return;
        it.push({ x: p[0], y: p[1], on, p: lk ? 2 : dn ? 3 : 7, e: lk ? "❓" : dn ? "✓" : "🎯", h: () => mqGoPin(g, gk, k, on) });
      });
    return mqCluster(it, k);
  }
  function mqCluster(it, k) {
    const R = 32 * k,
      out = [],
      C = [];
    if (zoom >= 6.5) return it.map((q) => q.h()).join("");
    it.sort((a, b) => b.p - a.p);
    for (const q of it) {
      if (q.on) {
        out.push(q.h());
        continue;
      }
      let best = null,
        bd = R;
      for (const c of C) {
        const d = Math.hypot(c.x - q.x, c.y - q.y);
        if (d < bd) {
          bd = d;
          best = c;
        }
      }
      if (best) {
        best.L.push(q);
        best.cx += q.x;
        best.cy += q.y;
      } else C.push({ x: q.x, y: q.y, cx: q.x, cy: q.y, L: [q] });
    }
    for (const c of C) {
      if (c.L.length === 1) {
        out.push(c.L[0].h());
        continue;
      }
      const n = c.L.length,
        x = c.cx / n,
        y = c.cy / n,
        em = [...new Set(c.L.map((q) => q.e))].slice(0, 2),
        cash = c.L.some((q) => q.cash);
      out.push(
        `<g class="mcl ${cash ? "cash" : ""}" data-cl="${x.toFixed(1)},${y.toFixed(1)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k})" tabindex="0" role="button" aria-label="${n} sítios aqui. Toca para aproximar."><circle class="mqsh" cx="1" cy="3" r="18"/><circle r="18"/><text y="${em.length > 1 ? 1 : 5}" x="${em.length > 1 ? -5 : 0}" text-anchor="middle" font-size="13">${em[0]}</text>${em[1] ? `<text y="9" x="6" text-anchor="middle" font-size="11">${em[1]}</text>` : ""}<g transform="translate(14 -14)"><circle r="9.5"/><text y="3.8" text-anchor="middle">${n}</text></g></g>`,
      );
    }
    return out.join("");
  }

  /* ---------- camada do império: cada bairro pela medalha e pelos negócios que tens lá ---------- */
  function mqImpZ(z) {
    const bs = BIZ.filter((c) => c.pl === z),
      ow = bs.filter((c) => biz[c.i]).length;
    let t = 0;
    try {
      t = znTier(z);
    } catch (e) {}
    return { bs: bs.length, ow, t };
  }
  function mqImp(k) {
    if (!layers.imp) return "";
    return Z.map(([n, x, y]) => {
      const s = mqImpZ(n),
        col = ["#9aa0ad", "#cd7f32", "#c7ced8", "#f2c94c"][s.t],
        op = 0.1 + (s.bs ? (s.ow / s.bs) * 0.4 : 0) + s.t * 0.05;
      return `<g class="mqimp"><circle cx="${x}" cy="${y}" r="${(62 * Math.max(0.8, Math.min(1.4, k))).toFixed(1)}" fill="${col}" fill-opacity="${op.toFixed(2)}" stroke="${col}" stroke-opacity=".8" stroke-width="${(2.5 * k).toFixed(1)}"/>${s.ow || s.t ? `<g transform="translate(${x} ${y + 34 * k}) scale(${k})"><rect x="-24" y="-9" width="48" height="18" rx="9" fill="#18203a" fill-opacity=".82"/><text y="4" text-anchor="middle" class="mqimpt">${["", "🥉", "🥈", "👑"][s.t]}${s.bs ? ` ${s.ow}/${s.bs}` : ""}</text></g>` : ""}</g>`;
    }).join("");
  }

  /* ---------- no mapa: a base, a esquadra, a festa e os alertas ---------- */
  function mqSpots() {
    const L = [],
      zp = (n, dx, dy) => {
        const z = Z.find((q) => q[0] === n);
        return z ? [z[1] + (dx || 0), z[2] + (dy || 0)] : null;
      };
    try {
      if (ulOk("base")) L.push({ v: "bs", e: "🐺", n: "Base da Família Venera", p: zp("Campanhã", 26, 30), al: dfBaseOn() });
    } catch (e) {}
    try {
      if (leiOn()) L.push({ v: "es", e: "🚓", n: "Esquadra Central", p: zp("Baixa", -24, 28) });
    } catch (e) {}
    try {
      const f = fsNow();
      if (f) {
        const at = { sjoao: ["Ribeira", 0, -30], queima: ["Parque da Cidade", 0, -30], serralves: ["Boavista", -110, 20], natal: ["Baixa", 14, -34], carnaval: ["Baixa", -40, -30], vinho: ["Gaia", 0, -30], ano: ["Ribeira", 30, 20] }[f.k] || ["Baixa", 0, -30];
        L.push({ v: "fs", e: f.e, n: f.n, p: zp(at[0], at[1], at[2]), fs: 1 });
      }
    } catch (e) {}
    return L.filter((q) => q.p);
  }
  function mqLive(k) {
    return mqSpots()
      .map((q) => {
        const on = sel.t === "x" && sel.v === q.v;
        return `<g class="mqx ${q.fs ? "fest" : ""} ${on ? "on" : ""}" data-mqx="${q.v}" transform="translate(${q.p[0]} ${q.p[1]}) scale(${k})" tabindex="0" role="button" aria-label="${esc(q.n)}">${q.al ? `<circle class="mqatk" r="24"/>` : ""}${q.fs ? `<circle class="mqglow" r="22"/>` : ""}<rect class="mqsh" x="-14" y="-11" width="30" height="30" rx="10"/><rect x="-15" y="-15" width="30" height="30" rx="10"/><text y="6" text-anchor="middle" font-size="17">${q.e}</text></g>`;
      })
      .join("");
  }
  function mqXPanel(v) {
    const q = mqSpots().find((s) => s.v === v);
    if (!q) return mqOverview();
    if (v === "bs") {
      const Lv = BS.lv || {},
        tot = Object.values(Lv).reduce((a, x) => a + (x || 0), 0);
      return `<div class="pk">Esconderijo · Campanhã</div><h3>🐺 Base da Família Venera</h3><p class="zd">${dfBaseOn() ? `🚨 Os Corvos estão a atacar! Faltam ${dfLeft()}.` : `⭐ ${tot} de ${Object.keys(BROOM).length * 3} estrelas nas salas · 🛡️ Defesa +${dfBaseLv()}`}</p><div class="bact">${dfBaseOn() ? `<button class="bb col" data-mqa="def">🛡️ Defender agora</button>` : ""}<button class="bb ${dfBaseOn() ? "" : "col"}" data-w2go="base">🚪 Entrar na base</button><button class="bb" data-mqa="base">📋 Ecrã da base</button></div>`;
    }
    if (v === "es") {
      const rk = leiRank();
      return `<div class="pk">Modo Lei · Baixa</div><h3>🚓 Esquadra Central</h3><p class="zd">${esc(LRANK[rk][1])} · ✅ ${LE.ok || 0} casos fechados · 📂 ${Math.max(0, 3 - (LE.n || 0))} casos por abrir hoje</p><div class="bact"><button class="bb col" data-w2go="esq">🚪 Entrar na esquadra</button><button class="bb" data-mqa="lei">📂 Casos</button></div>`;
    }
    if (v === "fs") {
      const f = fsNow();
      if (!f) return mqOverview();
      const S = fsS(f);
      return `<div class="pk">Festa a decorrer</div><h3>${f.e} ${esc(f.n)}</h3><p class="zd">${esc(fsRange(f))} · ${esc(f.fx)}</p>${S.ok ? `<p class="zd">🏅 Objetivo cumprido.</p>` : fsGoalHTML(f)}<div class="bact"><button class="bb" data-fs="cal">📅 Calendário das festas</button></div>`;
    }
    return mqOverview();
  }

  /* ---------- o resumo (quando não há nada escolhido) ---------- */
  function mqAlerts() {
    const L = [];
    try {
      if (dfBaseOn()) L.push(["🚨", `Os Corvos estão a atacar a base · faltam ${dfLeft()}`, 'data-mqx="bs"']);
      if (RV.a) L.push([rvG().e, `${rvG().n} no ${D[RV.a.b].nm} · faltam ${rvLeft()}`, `data-mqb="${RV.a.b}"`]);
      const gr = gqS().ra;
      if (gr && gr.on) L.push([gqOf(gr.g).e, `Vingança no ${D[gr.b].nm} · faltam ${obLeft(gr.end)}`, `data-mqb="${gr.b}"`]);
      const jm = BIZ.filter((c) => biz[c.i] && cvJam(c));
      if (jm.length) L.push(["🔧", `${jm.length} ${jm.length === 1 ? "máquina encravada" : "máquinas encravadas"} · ${jm[0].nm}`, `data-mqb="${jm[0].i}"`]);
      const f = fsNow();
      if (f) L.push([f.e, `${f.n} a decorrer`, 'data-mqx="fs"']);
      if (OB.rt && OB.rt.length) L.push(["🚐", `${OB.rt.length} ${OB.rt.length === 1 ? "carrinha na estrada" : "carrinhas na estrada"}`, 'data-mqa="vd"']);
    } catch (e) {}
    return L;
  }
  function mqOverview() {
    const own = BIZ.filter((c) => biz[c.i]),
      kn = BIZ.filter((c) => !biz[c.i] && cnt[c.i]),
      pc = Math.floor(pendAll()),
      tiers = [0, 0, 0, 0],
      al = mqAlerts();
    Z.forEach((z) => {
      try {
        tiers[znTier(z[0])]++;
      } catch (e) {}
    });
    return `<div class="pk">Mapa da Invicta</div><h3>🗺️ O teu império</h3>
<div class="mqst"><span><b>${own.length}</b><small>negócios teus</small></span><span><b>${eur(incAll())}</b><small>por hora</small></span><span><b>👑${tiers[3]} 🥈${tiers[2]} 🥉${tiers[1]}</b><small>medalhas de bairro</small></span></div>
${pc >= 1 ? `<button class="bb col mqcol" data-mqa="col">💶 Recolher tudo · ${eur(pc)}</button>` : ""}
${al.length ? `<div class="mqal">${al.map(([e, t, at]) => `<button class="mqali" ${at}><em>${e}</em><span>${esc(t)}</span><i aria-hidden="true">›</i></button>`).join("")}</div>` : ""}
<div class="mqqk"><button class="bb" data-mqa="fit">🎯 Os meus</button>${kn.length ? `<button class="bb" data-mqa="buy">🛒 À venda (${kn.length})</button>` : ""}<button class="bb" data-mqa="imp" aria-pressed="${!!layers.imp}">👑 Império</button>${mqSpots().some((s) => s.v === "bs") ? `<button class="bb" data-mqx="bs">🐺 Base</button>` : ""}</div>
<details class="mqleg"><summary>Legenda</summary><ul>
<li><i class="lgi own">🏪</i>Negócio teu <small>(ponto verde: dinheiro na caixa · ☠️ cave a produzir)</small></li>
<li><i class="lgi buy">🛍️</i>Tens a carta, podes comprar <small>(🛒 se chega o dinheiro)</small></li>
<li><i class="lgi cl">3</i>Vários sítios juntos: toca para aproximar</li>
<li><i class="lgi go">🎯</i>Golpe disponível <small>· ✓ feito · ❓ por desbloquear</small></li>
<li><i class="lgi ng">🤝</i>Negociante · <i class="lgi atk">!</i> sob ataque</li>
<li><i class="lgi imp">👑</i>Império: cor do bairro pela medalha e pelos negócios que tens lá</li>
</ul></details>
<p class="zd mqtip">Toca num sítio para veres o que há lá. Escreve em 🔍 para encontrar qualquer coisa.</p>`;
  }

  /* ---------- pesquisa ---------- */
  function mqNorm(s) {
    return String(s || "")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase();
  }
  function mqIndex() {
    const L = [];
    Z.forEach((z) => L.push({ t: "z", v: z[0], e: z[4], n: z[0], s: "Zona", x: z[1], y: z[2] }));
    BIZ.forEach((c) => {
      if (biz[c.i] || cnt[c.i]) L.push({ t: "b", v: c.i, e: c.lk.em, n: c.nm, s: `${biz[c.i] ? "✅ Teu" : "Negócio por comprar"} · ${c.pl}`, x: c.bz.x, y: c.bz.y });
    });
    try {
      ngL().forEach((N) => {
        if (ngKnown(N)) L.push({ t: "n", v: N.k, e: N.e, n: N.n, s: `Negociante · ${N.z}`, x: N.x, y: N.y });
      });
    } catch (e) {}
    GO.forEach((g, gk) => {
      const p = GPOS[g.id];
      if (p && unlocked(gk)) L.push({ t: "g", v: gk, e: g.e, n: g.n, s: `Golpe · ${g.pl}${done[g.id] ? " · ✓" : ""}`, x: p[0], y: p[1] });
    });
    try {
      POI.forEach(([e, n, x, y]) => L.push({ t: "poi", v: n, e, n, s: "Local", x, y }));
    } catch (e) {}
    mqSpots().forEach((q) => L.push({ t: "x", v: q.v, e: q.e, n: q.n, s: q.fs ? "Festa" : "Sítio", x: q.p[0], y: q.p[1] }));
    return L;
  }
  function mqFind(q) {
    const n = mqNorm(q).trim();
    if (!n) return [];
    return mqIndex()
      .map((it) => {
        const a = mqNorm(it.n),
          i = a.indexOf(n),
          s = i === 0 ? 0 : i > 0 ? (a[i - 1] === " " ? 1 : 2) : mqNorm(it.s).includes(n) ? 3 : -1;
        return [s, it];
      })
      .filter(([s]) => s >= 0)
      .sort((a, b) => a[0] - b[0] || a[1].n.length - b[1].n.length)
      .slice(0, 8)
      .map((x) => x[1]);
  }
  function mqResUI() {
    const el = $("mqRes"),
      inp = $("mqQ");
    if (!el || !inp) return;
    const q = inp.value,
      L = mqFind(q);
    $("mqQx").hidden = !q;
    MQ.res = L;
    if (!q.trim()) {
      el.hidden = true;
      el.innerHTML = "";
      return;
    }
    el.hidden = false;
    el.innerHTML = L.length
      ? L.map((it, k) => `<button class="mqr" role="option" data-mqr="${k}"><em>${it.e}</em><span><b>${esc(it.n)}</b><small>${esc(it.s)}</small></span></button>`).join("")
      : `<p class="mqr0">Nada com esse nome. Os negócios e os negociantes só aparecem depois de os conheceres.</p>`;
  }
  function mqGo(it) {
    if (!it) return;
    $("mqRes").hidden = true;
    $("mqQ").value = "";
    $("mqQx").hidden = true;
    $("mqQ").blur();
    if (it.t === "z" || it.t === "b" || it.t === "g" || it.t === "n" || it.t === "x") select(it.t, it.v);
    mqFly(Math.max(zoom, 4.2), it.x, it.y);
    if (it.t === "poi") toast(`${it.e} ${it.n}`);
  }

  /* ---------- câmara ---------- */
  function mqCenter() {
    const box = $("mbox"),
      r = $("msvg").getBoundingClientRect();
    return [((box.scrollLeft + box.clientWidth / 2) / r.width) * 1300 - 150, ((box.scrollTop + box.clientHeight / 2) / r.height) * 2700 - 1050];
  }
  /* o centro visível fica por cima da folha de detalhes */
  function mqOff(z) {
    if (!document.body.classList.contains("mapfs")) return 0;
    const box = $("mbox"),
      st = MQ && MQ.sh ? MQ.sh.dataset.st : "",
      sh = st ? mqDet()[st] : 0,
      top = 110;
    return ((sh - top) / 2) * (1300 / (box.clientWidth * z));
  }
  function mqFly(z1, x1, y1, ms) {
    z1 = Math.max(1, Math.min(8, z1));
    const y2 = y1 + mqOff(z1),
      [x0, y0] = mqCenter(),
      z0 = zoom,
      d = RM ? 0 : ms || 420,
      t0 = performance.now();
    if (MQ) MQ.fly = (MQ.fly || 0) + 1;
    const id = MQ ? MQ.fly : 0;
    if (!d) return setZoom(z1, x1, y2);
    const step = (t) => {
      if (MQ && MQ.fly !== id) return;
      const p = Math.min(1, (t - t0) / d),
        e = 1 - Math.pow(1 - p, 3);
      if (p >= 1) return setZoom(z1, x1, y2);
      setZoom(z0 * Math.pow(z1 / z0, e), x0 + (x1 - x0) * e, y0 + (y2 - y0) * e, true);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function mqFit() {
    const L = BIZ.filter((c) => biz[c.i]).map((c) => [c.bz.x, c.bz.y]);
    if (!L.length) return mqFly(3.2, 560, 500);
    const xs = L.map((p) => p[0]),
      ys = L.map((p) => p[1]),
      x0 = Math.min(...xs),
      x1 = Math.max(...xs),
      y0 = Math.min(...ys),
      y1 = Math.max(...ys),
      box = $("mbox"),
      vw = box.clientWidth,
      vh = box.clientHeight - (document.body.classList.contains("mapfs") && MQ.sh ? MQ.sh.getBoundingClientRect().height + 110 : 0),
      zw = (vw * 1300) / (vw * Math.max(80, x1 - x0 + 120)),
      zh = ((Math.max(200, vh) / vw) * 1300) / Math.max(80, y1 - y0 + 120);
    mqFly(Math.max(1.2, Math.min(5.5, zw, zh)), (x0 + x1) / 2, (y0 + y1) / 2);
  }
  function mqCamSave() {
    try {
      if (!$("mbox") || document.body.dataset.v !== "mapa") return;
      const [x, y] = mqCenter();
      sessionStorage.setItem("invictaCam", JSON.stringify({ z: +zoom.toFixed(2), x: Math.round(x), y: Math.round(y) }));
    } catch (e) {}
  }
  function mqCamGet() {
    try {
      const c = JSON.parse(sessionStorage.getItem("invictaCam") || "null");
      return c && c.z ? c : null;
    } catch (e) {
      return null;
    }
  }

  /* ---------- ecrã inteiro e a folha de detalhes ---------- */
  function mqAuto() {
    mqInit();
    if (innerWidth >= 860 || CFG.mpc === 1 || MSUB !== "mapa") return;
    if (!document.body.classList.contains("mapfs")) mpFull(true);
  }
  function mqFsSet(on) {
    mqInit();
    try {
      document.documentElement.style.setProperty("--tabh", ($("tabs") ? $("tabs").offsetHeight : 62) + "px");
    } catch (e) {}
    if (on) {
      if (!MQ.opened) {
        MQ.opened = 1;
        sel = { t: "ov", v: null };
        panel();
      }
      mqSheet(sel.t === "ov" ? "min" : "mid");
    } else {
      MQ.sh.style.height = "";
      MQ.sh.dataset.st = "";
    }
    mqFx();
  }
  function mqDet() {
    const H = $("mapaSec") ? innerHeight - ($("tabs") ? $("tabs").offsetHeight : 62) : innerHeight;
    return { min: 132, mid: Math.round(H * 0.46), max: Math.round(H - 118) };
  }
  function mqSheet(st) {
    if (!MQ || !MQ.sh) return;
    const D2 = mqDet();
    MQ.sh.dataset.st = st;
    MQ.sh.style.height = D2[st] + "px";
  }
  function mqSel(t, v) {
    if (!MQ || !MQ.sh) return;
    if (MQ.sh.dataset.st === "min" || !MQ.sh.dataset.st) mqSheet("mid");
    const p = mqPos(t, v);
    if (p) mqFly(Math.max(zoom, 2.6), p[0], p[1], 360);
    MQ.sh.querySelector("#mpanel").scrollTop = 0;
  }
  function mqPos(t, v) {
    try {
      if (t === "b") return [D[v].bz.x, D[v].bz.y];
      if (t === "g") return GPOS[GO[v].id];
      if (t === "z") {
        const z = Z.find((q) => q[0] === v);
        return z ? [z[1], z[2]] : null;
      }
      if (t === "n") {
        const N = ngL()[v];
        return N ? [N.x, N.y] : null;
      }
      if (t === "x") {
        const q = mqSpots().find((s) => s.v === v);
        return q ? q.p : null;
      }
    } catch (e) {}
    return null;
  }
  function mqDrag(e) {
    const sh = MQ.sh,
      y0 = e.clientY,
      h0 = sh.getBoundingClientRect().height,
      t0 = performance.now();
    let moved = false;
    sh.classList.add("drag");
    const mv = (ev) => {
        const dy = y0 - ev.clientY;
        if (Math.abs(dy) > 4) moved = true;
        const D2 = mqDet();
        sh.style.height = Math.max(D2.min - 30, Math.min(D2.max + 20, h0 + dy)) + "px";
      },
      up = (ev) => {
        window.removeEventListener("pointermove", mv);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
        sh.classList.remove("drag");
        const D2 = mqDet(),
          h = sh.getBoundingClientRect().height,
          v = (y0 - ev.clientY) / Math.max(1, performance.now() - t0);
        if (!moved) {
          const o = { min: "mid", mid: "max", max: "min" }[sh.dataset.st || "min"];
          return mqSheet(o);
        }
        let st = Object.keys(D2).reduce((a, k) => (Math.abs(D2[k] - h) < Math.abs(D2[a] - h) ? k : a), "min");
        if (v > 0.6) st = h < D2.mid ? "mid" : "max";
        else if (v < -0.6) st = h > D2.mid ? "mid" : "min";
        mqSheet(st);
      };
    window.addEventListener("pointermove", mv);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }

  /* ---------- dia, noite e tempo ---------- */
  function mqFx() {
    if (!MQ) return;
    const h = new Date().getHours(),
      nt = h >= 20 || h < 7,
      dusk = h === 19 || h === 7,
      svg = $("msvg");
    if (svg) {
      svg.classList.toggle("mqnight", nt && !SAT);
      svg.classList.toggle("mqdusk", dusk && !SAT);
    }
    let ty = "";
    try {
      ty = wxNow().ty || "";
    } catch (e) {}
    const fx = MQ.fx;
    if (fx) fx.className = `mqfx ${["chuva", "chuvisco", "trovoada"].includes(ty) ? "rain" : ""} ${ty === "chuvisco" ? "light" : ""} ${ty === "nevoeiro" ? "fog" : ""} ${ty === "trovoada" ? "storm" : ""} ${ty === "neve" ? "snow" : ""}`;
  }

  /* ---------- montar uma vez ---------- */
  function mqInit() {
    if (MQ) return MQ;
    MQ = { res: [], fly: 0 };
    const mp = $("mpanel"),
      mg = mp && mp.parentElement;
    if (mp && mg) {
      const sh = document.createElement("div");
      sh.className = "mqsh2";
      sh.id = "mqSh";
      sh.innerHTML = `<button class="mqgrab" type="button" aria-label="Mostrar mais ou menos detalhes"><i></i></button>`;
      mg.insertBefore(sh, mp);
      sh.appendChild(mp);
      MQ.sh = sh;
      sh.querySelector(".mqgrab").addEventListener("pointerdown", (e) => {
        e.preventDefault();
        mqDrag(e);
      });
    }
    const mk = $("mk");
    if (mk && !$("mqNight")) mk.insertAdjacentHTML("beforebegin", `<rect id="mqNight" x="-150" y="-1050" width="1300" height="2700" pointer-events="none"/>`);
    const box = $("mbox");
    if (box && box.parentElement) {
      const fx = document.createElement("div");
      fx.className = "mqfx";
      fx.setAttribute("aria-hidden", "true");
      box.parentElement.insertBefore(fx, box.nextSibling);
      MQ.fx = fx;
      let st = 0;
      box.addEventListener(
        "scroll",
        () => {
          clearTimeout(st);
          st = setTimeout(mqCamSave, 300);
        },
        { passive: true },
      );
    }
    const q = $("mqQ");
    if (q) {
      q.addEventListener("input", mqResUI);
      q.addEventListener("focus", mqResUI);
      q.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && MQ.res && MQ.res[0]) {
          e.preventDefault();
          mqGo(MQ.res[0]);
        } else if (e.key === "Escape") {
          q.value = "";
          mqResUI();
          q.blur();
        }
      });
    }
    if ($("mqQx"))
      $("mqQx").addEventListener("click", () => {
        q.value = "";
        mqResUI();
        q.focus();
      });
    if ($("zfit")) $("zfit").addEventListener("click", mqFit);
    setInterval(mqFx, 5 * 6e4);
    mqFx();
    return MQ;
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t || !t.closest) return;
    const r = t.closest("[data-mqr]");
    if (r) return mqGo(MQ.res[+r.dataset.mqr]);
    if (MQ && $("mqRes") && !$("mqRes").hidden && !t.closest(".mqs,.mqres")) $("mqRes").hidden = true;
    const cl = t.closest("#mk .mcl[data-cl]");
    if (cl) {
      const [x, y] = cl.dataset.cl.split(",").map(Number);
      sfx("click");
      return mqFly(Math.min(8, Math.max(zoom * 2, 3)), x, y);
    }
    const x = t.closest("[data-mqx]");
    if (x) {
      sfx("click");
      return select("x", x.dataset.mqx);
    }
    const mb = t.closest("[data-mqb]");
    if (mb) {
      sfx("click");
      return select("b", +mb.dataset.mqb);
    }
    const a = t.closest("[data-mqa]");
    if (!a) return;
    const k = a.dataset.mqa;
    sfx("click");
    if (k === "fit") mqFit();
    else if (k === "col") {
      collect();
      panel();
    }
    else if (k === "imp") {
      layers.imp = !layers.imp;
      const b = document.querySelector('[data-ly="imp"]');
      if (b) b.setAttribute("aria-pressed", !!layers.imp);
      markers();
      panel();
    } else if (k === "buy") {
      NSUB = "venda";
      go("negocios");
    } else if (k === "def") dfStart("base");
    else if (k === "base") msSet("base");
    else if (k === "lei") {
      go("policia");
      setTimeout(() => psSet("ops"), 60);
    } else if (k === "vd") {
      NSUB = "vendas";
      go("negocios");
    }
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest("#mk .mcl, #mk .mqx")) {
      e.preventDefault();
      e.target.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    }
  });
