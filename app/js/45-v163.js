  /* ================= Invicta 16.3: quem volta, sorte nos pacotes, acessibilidade, contas e coleções ================= */
  /* Ecrã "Enquanto estiveste fora", garantias nos pacotes (sem Lendárias repetidas enquanto faltarem),
     tamanho do texto, vibração e símbolos nas raridades, contas de entradas e saídas por dia
     e prémio ao completar cada coleção. Só funções e var sem valor inicial neste módulo:
     o save() chama ecoTrack antes de este módulo correr. */
  var VB, ECO0, ECOV, ECOK, AXF;

  /* ---------- garantias nos pacotes ---------- */
  function ptyMax() {
    return { e: 8, l: 30, m: 150 };
  }
  function ptyRk(r) {
    return { Comum: 0, Rara: 1, Épica: 2, Lendária: 3, Mítica: 4 }[r] ?? -1;
  }
  function ptyS() {
    if (!ST.pty || typeof ST.pty !== "object") ST.pty = { e: 0, l: 0, m: 0 };
    return ST.pty;
  }
  function ptyOk(c) {
    return !c.hx && !c.ed && c.kind !== "sec" && (W[c.r] || 0) + (WG[c.r] || 0) > 0 && relOk(c);
  }
  function ptyPick(min, avoid) {
    const L = D.filter((c) => ptyOk(c) && ptyRk(c.r) >= min && !avoid.includes(c.i)),
      nw = min >= 3 ? L.filter((c) => !cnt[c.i]) : [],
      P = nw.length ? nw : L;
    if (!P.length) return null;
    const wt = (c) => W[c.r] || WG[c.r] || 1,
      tot = P.reduce((a, c) => a + wt(c), 0);
    let x = Math.random() * tot;
    for (const c of P) {
      x -= wt(c);
      if (x < 0) return c;
    }
    return P[P.length - 1];
  }
  /* devolve a raridade garantida neste pacote ("" se a sorte chegou sozinha) */
  function ptyApply(got, gold) {
    if (!Array.isArray(got) || !got.length) return "";
    const S = ptyS(),
      M = ptyMax(),
      ids = () => got.map((c) => c.i);
    got.forEach((c, k) => {
      if (ptyRk(c.r) < 3) return;
      const dup = cnt[c.i] || got.slice(0, k).some((o) => o.i === c.i);
      if (!dup) return;
      const L = D.filter((o) => o.r === c.r && ptyOk(o) && !cnt[o.i] && !ids().includes(o.i));
      if (L.length) got[k] = L[Math.floor(Math.random() * L.length)];
    });
    S.e = (S.e || 0) + 1;
    S.l = (S.l || 0) + 1;
    S.m = (S.m || 0) + 1;
    let best = Math.max(...got.map((c) => ptyRk(c.r))),
      hit = "";
    const need = S.m >= M.m ? 4 : S.l >= M.l ? 3 : S.e >= M.e ? 2 : -1;
    if (need > best) {
      const n = ptyPick(need, ids());
      if (n) {
        let lo = 0;
        got.forEach((c, k) => {
          if (ptyRk(c.r) < ptyRk(got[lo].r)) lo = k;
        });
        got[lo] = n;
        hit = n.r;
        best = Math.max(...got.map((c) => ptyRk(c.r)));
      }
    }
    if (best >= 2) S.e = 0;
    if (best >= 3) S.l = 0;
    if (best >= 4) S.m = 0;
    return hit;
  }
  function ptyLeft() {
    const S = ptyS(),
      M = ptyMax();
    return { e: Math.max(1, M.e - (S.e || 0)), l: Math.max(1, M.l - (S.l || 0)), m: Math.max(1, M.m - (S.m || 0)) };
  }
  function ptyTxt() {
    const L = ptyLeft(),
      p = (n) => `${n} ${n === 1 ? "pacote" : "pacotes"}`;
    return `🎯 Garantido: Épica ou melhor nos próximos ${p(L.e)} · Lendária nos próximos ${p(L.l)} · Mítica nos próximos ${p(L.m)}`;
  }
  function ptyLine(hit) {
    let el = $("pkPity");
    if (!el && $("pack")) {
      el = document.createElement("p");
      el.id = "pkPity";
      el.className = "pkpity";
      $("pack").insertAdjacentElement("afterend", el);
    }
    if (el) {
      el.textContent = hit ? `🎯 Garantia cumprida: este pacote traz uma ${hit}!` : ptyTxt();
      el.classList.toggle("hit", !!hit);
    }
    ptyShop();
  }
  function ptyShop() {
    const el = $("pkPityS");
    if (el) el.textContent = ptyTxt();
  }

  /* ---------- enquanto estiveste fora ---------- */
  function vbGet() {
    try {
      return +localStorage.getItem("invictaVisto") || 0;
    } catch (e) {
      return 0;
    }
  }
  function vbMark() {
    try {
      localStorage.setItem("invictaVisto", String(Date.now()));
    } catch (e) {}
  }
  function vbInit() {
    if (VB) return;
    VB = { last: vbGet(), done: false, tries: 0 };
    setInterval(() => {
      if (VB.done && !document.hidden) vbMark();
    }, 30000);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (VB.done) vbMark();
        return;
      }
      VB.last = vbGet();
      VB.done = false;
      VB.tries = 0;
      setTimeout(vbCheck, 1200);
    });
    setTimeout(vbCheck, 2600);
  }
  function vbBusy() {
    const op = $("opening");
    return (op && !op.hidden) || !!document.querySelector("dialog[open]") || document.body.dataset.v === "intro";
  }
  function vbAway(ms) {
    const h = Math.floor(ms / 36e5),
      m = Math.floor((ms % 36e5) / 6e4);
    if (h >= 48) return `${Math.floor(h / 24)} dias`;
    return h ? `${h} h${m ? ` ${m} min` : ""}` : `${m} min`;
  }
  function vbItems(last) {
    const L = [],
      add = (e, t, s, at) => L.push({ e, t, s, at });
    const own = BIZ.filter((c) => biz[c.i]),
      pc = Math.floor(pendAll());
    if (pc >= 1) add("💶", `${eur(pc)} nas caixas`, own.length === 1 ? "Do teu negócio, à tua espera" : `Dos teus ${own.length} negócios, à tua espera`, "");
    try {
      const sk = stkAll();
      if (sk >= 1) add("📦", `${eur(sk)} em mercadoria nas caves`, "Manda uma carrinha a um negociante para a vender", 'data-vb="vd"');
      const jm = own.filter((c) => typeof cvJam === "function" && cvJam(c)).length;
      if (jm) add("🔧", `${jm} ${jm === 1 ? "máquina encravada" : "máquinas encravadas"}`, "Produzem metade até as arranjares na cave", 'data-vb="cv"');
    } catch (e) {}
    try {
      if (dfBaseOn()) add("🏠", "Os Corvos estão a atacar a base", `Faltam ${dfLeft()} para a defenderes`, 'data-vb="base"');
      if (RV.a) add(rvG().e, `${rvG().n} no ${D[RV.a.b].nm}`, `Faltam ${rvLeft()} para o defenderes`, 'data-vb="rival"');
      const gr = gqS().ra;
      if (gr && gr.on) add(gqOf(gr.g).e, `Vingança no ${D[gr.b].nm}`, `Faltam ${obLeft(gr.end)}`, "data-gqr");
    } catch (e) {}
    const lg = (OB.log || []).filter((x) => x.t > last).slice(0, 4);
    lg.forEach((x) => add(x.e, x.m.length > 90 ? x.m.slice(0, 88) + "…" : x.m, new Date(x.t).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" }), ""));
    if (DY.d !== today() && !dyFirst()) add("🎁", "Prémio diário à espera", dyPackOk() ? "Hoje traz um pacote grátis" : "Dinheiro todos os dias", 'data-td="daily"');
    if (PB.n > 0) add("🎴", `${PB.n} ${PB.n === 1 ? "pacote por abrir" : "pacotes por abrir"}`, ptyTxt().replace("🎯 ", ""), 'data-now="pack"');
    try {
      const f = fsNow(),
        nx = fsNext();
      if (f) add(f.e, `${f.n} a decorrer`, `Até ${fsDia(f.b)} · ${f.fx}`, 'data-vb="fs"');
      else if (nx && nx.dd <= 7) add(nx.e, `${nx.n} daqui a ${nx.dd} ${nx.dd === 1 ? "dia" : "dias"}`, nx.fx, 'data-vb="fs"');
    } catch (e) {}
    return L;
  }
  function vbCheck() {
    if (!VB || VB.done) return;
    if (!ST || !Array.isArray(BIZ)) return;
    if (vbBusy()) {
      if (++VB.tries < 40) setTimeout(vbCheck, 2500);
      return;
    }
    const last = VB.last;
    VB.done = true;
    vbMark();
    if (!last || Date.now() - last < 3 * 36e5) return;
    const L = vbItems(last);
    if (L.length < 2) return;
    vbShow(last, L);
  }
  function vbShow(last, L) {
    let d = $("dVolta");
    if (!d) {
      d = document.createElement("dialog");
      d.id = "dVolta";
      d.className = "vkd";
      d.setAttribute("aria-label", "Enquanto estiveste fora");
      document.body.appendChild(d);
      d.addEventListener("click", vbClick);
    }
    const pc = Math.floor(pendAll());
    d.innerHTML = `<div class="dv"><div class="vk"><div class="vkh"><em>🌉</em><div><h2>Enquanto estiveste fora</h2><small>Estiveste fora ${vbAway(Date.now() - last)}. A Invicta não parou.</small></div></div>
<ul class="vkl">${L.map((x) => `<li>${x.at ? `<button class="vki" ${x.at}>` : `<div class="vki">`}<em>${x.e}</em><span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span>${x.at ? `<i aria-hidden="true">›</i></button>` : "</div>"}</li>`).join("")}</ul>
<div class="vkb">${pc >= 1 ? `<button class="bb col" data-vb="all">💶 Recolher tudo · ${eur(pc)}</button>` : ""}<button class="bb" data-vb="ok">${pc >= 1 ? "Mais tarde" : "Continuar"}</button></div></div></div>`;
    try {
      d.showModal();
    } catch (e) {
      d.setAttribute("open", "");
    }
    hapt("leve");
  }
  function vbClick(e) {
    const d = $("dVolta");
    if (e.target === d || (e.target.classList && e.target.classList.contains("dv"))) return d.close();
    const b = e.target.closest && e.target.closest("[data-vb],[data-td],[data-now],[data-gqr]");
    if (!b) return;
    const k = b.dataset.vb;
    if (k === "all") {
      d.close();
      vbAll();
      return;
    }
    d.close();
    if (k === "vd") {
      NSUB = "vendas";
      go("negocios");
    } else if (k === "cv") {
      NSUB = "caves";
      go("negocios");
    } else if (k === "base") {
      if (dfBaseOn()) dfStart("base");
    } else if (k === "rival") {
      GSUB = "rivais";
      go("golpes");
    } else if (k === "fs") fsOpen();
  }
  function vbAll() {
    if (pendAll() < 1) return;
    collect(null);
    sfx("coin");
    hapt("medio");
  }

  /* ---------- acessibilidade ---------- */
  function axApply() {
    const f = +CFG.tx || 1;
    document.documentElement.classList.toggle("rsym", !!CFG.sy);
    document.documentElement.dataset.tx = f > 1 ? String(f) : "";
    if (f === 1 && !AXF) return;
    if (!AXF) {
      AXF = [];
      const walk = (rs) => {
        for (const r of rs) {
          if (r.style && r.style.fontSize && /px/.test(r.style.fontSize)) AXF.push([r, r.style.fontSize]);
          if (r.cssRules) walk(r.cssRules);
        }
      };
      for (const sh of document.styleSheets) {
        let rs = null;
        try {
          rs = sh.cssRules;
        } catch (e) {}
        if (rs) walk(rs);
      }
    }
    for (const [r, v] of AXF) {
      try {
        r.style.fontSize = f === 1 ? v : v.replace(/([\d.]+)px/g, (m, n) => (+n * f).toFixed(2) + "px");
      } catch (e) {}
    }
  }
  function axUI() {
    const el = $("axBox");
    if (!el) return;
    const tx = +CFG.tx || 1,
      b = (on, at, e, n, d) => `<button class="cfgb ${on ? "on" : ""}" ${at} aria-pressed="${on}"><em>${e}</em><b>${n}</b>${d ? `<small>${d}</small>` : ""}</button>`;
    el.innerHTML = `<h3>🔠 Tamanho do texto</h3><div class="cfgo">${[
      [1, "Aa", "Normal"],
      [1.12, "Aa", "Grande"],
      [1.25, "Aa", "Muito grande"],
    ]
      .map(([v, e, n], k) => b(tx === v, `data-ax="tx:${v}"`, `<span style="font-size:${13 + k * 3}px">${e}</span>`, n))
      .join("")}</div><h3>📳 Vibração</h3><div class="cfgo">${b(CFG.hp !== false, 'data-ax="hp:1"', "📳", "Ligada")}${b(CFG.hp === false, 'data-ax="hp:0"', "📴", "Desligada")}</div><h3>🔷 Raridades</h3><div class="cfgo">${b(!CFG.sy, 'data-ax="sy:0"', "🎨", "Cor e nome")}${b(!!CFG.sy, 'data-ax="sy:1"', "◆", "Com símbolos", "● ◆ ▲ ★ ✦")}</div>`;
  }
  function axSet(k, v) {
    if (k === "tx") CFG.tx = +v;
    else if (k === "hp") CFG.hp = v === "1";
    else if (k === "sy") CFG.sy = v === "1";
    cfgSave();
    axApply();
    axUI();
    if (k === "hp" && v === "1") hapt("medio");
  }

  /* ---------- contas: entradas e saídas por dia ---------- */
  function ecoCats() {
    return {
      cx: ["💶", "Caixas dos negócios"],
      gp: ["🎯", "Golpes e rivais"],
      vd: ["🚐", "Carrinhas e negociantes"],
      pr: ["🎁", "Prémios e missões"],
      ct: ["🎴", "Cartas e pacotes"],
      lv: ["🧺", "Lavagem (taxas)"],
      ng: ["🏪", "Negócios e obras"],
      bs: ["🏠", "Base, cães e treino"],
      pl: ["🚓", "Polícia, multas e perdas"],
      ot: ["❔", "Outros"],
    };
  }
  function ecoNames() {
    return {
      cx: ["collect", "vbAll", "w2Col"],
      gp: ["run", "finish", "introResult", "rtResolve", "crResolve", "crChoose", "moAccuse", "evDo", "rvDefend", "rvCounter", "rvLose", "gqEnd", "gqTick", "qgEnd", "qgSab", "dfBaseEnd", "ggEnd", "rtAfter", "w2QgSab"],
      vd: ["vnArrive", "vdPort", "cvPause", "ngBuy", "vnSend", "w2Hag"],
      pr: ["daily", "secFind", "dialCode", "opEnd", "sxGive", "gsMil", "schPrize", "welcome", "lxTick", "setPrizeChk", "fsPrize"],
      ct: ["useGold", "xmBuy", "znPack", "upgrade", "sell", "auBid", "mnBuy"],
      lv: ["launder", "primo"],
      ng: ["buy", "w2ObBuy", "bzSecBuy", "bzFis", "tnBuild", "opSet", "opGo", "obTick"],
      bs: ["baseUp", "gymStart", "dtStart", "t1Invest", "gsSet", "w2BsUp"],
      pl: ["raid", "lawyer", "jgGo", "w2EvBtn", "w2RzTick", "w2RzTap", "w2RzGo", "rvWeek"],
    };
  }
  function ecoCat(stk) {
    if (/\b(bkRestore|bkApply|restore|bkIn|bkUse|impApply)\b/.test(stk)) return "x";
    const N = ecoNames(),
      re = /(?:^|\n)\s*(?:at\s+)?(?:async\s+)?(?:[\w$]+\.)*([\w$]+)\s*(?:@|\()/g;
    let m;
    while ((m = re.exec(stk))) {
      const f = m[1];
      if (f === "save" || f === "ecoTrack" || f === "pay") continue;
      for (const k in N) if (N[k].includes(f)) return k;
    }
    if (ECOK && Date.now() - ECOK.t < 4000) {
      const a = ECOK.k;
      if (a === "reset") return "x";
      if (/^(msc|msch|td|cfgo)$/.test(a)) return "pr";
      if (/^(bup|bsgo|dtr)$/.test(a)) return "bs";
      if (/^(pk|buy|mn|au)/.test(a)) return "ct";
    }
    return "ot";
  }
  function ecoS() {
    if (!ST.eco || typeof ST.eco !== "object") ST.eco = {};
    return ST.eco;
  }
  function ecoTrack() {
    try {
      if (typeof euros !== "number" || typeof sujo !== "number" || !ST) return;
      const e = euros,
        s = sujo;
      if (!ECO0) {
        ECO0 = { e, s };
        return;
      }
      const v = Math.round(e - ECO0.e + (s - ECO0.s));
      ECO0 = { e, s };
      if (!v) return;
      const k = ecoCat(String(new Error().stack || ""));
      if (k === "x") return;
      const E = ecoS(),
        d = today(),
        day = (E[d] = E[d] || {}),
        r = (day[k] = day[k] || [0, 0]);
      if (v > 0) r[0] += v;
      else r[1] -= v;
      const ks = Object.keys(E).sort();
      while (ks.length > 14) delete E[ks.shift()];
    } catch (er) {}
  }
  function ecoSum(days) {
    const E = ecoS(),
      out = {},
      lim = new Date();
    lim.setDate(lim.getDate() - (days - 1));
    const lk = dkey(lim);
    for (const d in E)
      if (d >= lk)
        for (const k in E[d]) {
          const o = (out[k] = out[k] || [0, 0]);
          o[0] += E[d][k][0] || 0;
          o[1] += E[d][k][1] || 0;
        }
    return out;
  }
  function ecoUI() {
    const el = $("ecoBox");
    if (!el) return;
    const v = ECOV === "w" ? "w" : "d",
      S = ecoSum(v === "w" ? 7 : 1),
      C = ecoCats(),
      ins = Object.keys(S).filter((k) => S[k][0] > 0).sort((a, b) => S[b][0] - S[a][0]),
      outs = Object.keys(S).filter((k) => S[k][1] > 0).sort((a, b) => S[b][1] - S[a][1]),
      ti = ins.reduce((a, k) => a + S[k][0], 0),
      to = outs.reduce((a, k) => a + S[k][1], 0),
      mx = Math.max(1, ...ins.map((k) => S[k][0]), ...outs.map((k) => S[k][1])),
      row = (k, val, cls) => `<li><span>${C[k] ? C[k][0] + " " + esc(C[k][1]) : esc(k)}</span><i><s class="${cls}" style="width:${Math.max(3, Math.round((val / mx) * 100))}%"></s></i><b>${eur(val)}</b></li>`;
    el.innerHTML = `<h3>📊 Contas</h3><div class="cfgo ecot"><button class="cfgb ${v === "d" ? "on" : ""}" data-ecov="d" aria-pressed="${v === "d"}"><b>Hoje</b></button><button class="cfgb ${v === "w" ? "on" : ""}" data-ecov="w" aria-pressed="${v === "w"}"><b>7 dias</b></button></div>${
      ti || to
        ? `<div class="ecos"><span class="pos">⬆️ Entrou <b>${eur(ti)}</b></span><span class="neg">⬇️ Saiu <b>${eur(to)}</b></span><span class="${ti - to >= 0 ? "pos" : "neg"}">= <b>${ti - to >= 0 ? "+" : "−"}${eur(Math.abs(ti - to))}</b></span></div>${ins.length ? `<h4 class="ech">De onde veio</h4><ul class="ecol">${ins.map((k) => row(k, S[k][0], "pos")).join("")}</ul>` : ""}${outs.length ? `<h4 class="ech">Para onde foi</h4><ul class="ecol">${outs.map((k) => row(k, S[k][1], "neg")).join("")}</ul>` : ""}`
        : `<p class="cfgn">Ainda não há movimentos ${v === "d" ? "hoje" : "nestes 7 dias"}.</p>`
    }<p class="cfgn">Junta o dinheiro limpo e o sujo. Conta só o que entra na carteira (o que está nas caixas conta quando o recolhes) e fica guardado 14 dias neste telemóvel.</p>`;
  }

  /* ---------- prémio de colecionador ---------- */
  function setPrizeChk() {
    if (!Array.isArray(SETS) || !ST) return;
    const P = (ST.setp = ST.setp && typeof ST.setp === "object" ? ST.setp : {}),
      nw = SETS.filter((s) => !P[s[0]] && setOn(s[0]));
    if (!nw.length) return;
    nw.forEach((s) => (P[s[0]] = Date.now()));
    PB.g = (PB.g || 0) + nw.length;
    euros += 2000 * nw.length;
    save();
    hud();
    try {
      pbUI();
    } catch (e) {}
    sfx("Lendária");
    toast(`🧩 Coleção completa: ${nw.map((s) => s[1] + " " + s[2]).join(", ")}! Prémio: ${nw.length === 1 ? "1 Pacote Dourado" : nw.length + " Pacotes Dourados"} e ${eur(2000 * nw.length)}.`, "ok");
  }
  function setDlg(k) {
    const s = SETS.find((x) => x[0] === k);
    if (!s) return;
    const l = D.filter(s[3]),
      h = l.filter((c) => cnt[c.i]).length;
    let d = $("dSet");
    if (!d) {
      d = document.createElement("dialog");
      d.id = "dSet";
      d.innerHTML = `<div class="dv"><div class="dbox setd" id="setBox"></div></div>`;
      document.body.appendChild(d);
      d.addEventListener("click", (e) => {
        if (e.target.classList.contains("dv")) d.close();
      });
    }
    const got = (ST.setp || {})[k];
    $("setBox").innerHTML = `<h2 class="hti">${s[1]} ${esc(s[2])}</h2><p class="hp">${h} de ${l.length} cartas · ${esc(s[4])}${got ? " · 🏅 prémio recebido" : " · ao completar: 1 Pacote Dourado e 2 000 €"}</p><i class="setbar"><s style="width:${l.length ? Math.round((h / l.length) * 100) : 0}%"></s></i><div class="setg">${l
      .sort((a, b) => (cnt[a.i] ? 1 : 0) - (cnt[b.i] ? 1 : 0))
      .map((c) => front(c, "sm"))
      .join("")}</div><div class="dact"><button class="sec" data-close>Fechar</button></div>`;
    if (!d.open) d.showModal();
  }

  /* ---------- definições novas ---------- */
  function cfg163() {
    axUI();
    ecoUI();
    try {
      muUI();
    } catch (e) {}
  }

  /* ---------- toques ---------- */
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target;
      if (!t || !t.closest) return;
      let el = t,
        k = "";
      for (let q = 0; el && q < 6 && !k; q++, el = el.parentElement) {
        if (el.id === "reset") k = "reset";
        else if (el.dataset) for (const a in el.dataset) {
          k = a;
          break;
        }
      }
      if (k) ECOK = { k, t: Date.now() };
    },
    true,
  );
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t || !t.closest) return;
    const a = t.closest("[data-ax]");
    if (a) {
      const [k, v] = a.dataset.ax.split(":");
      sfx("click");
      return axSet(k, v);
    }
    const ev = t.closest("[data-ecov]");
    if (ev) {
      ECOV = ev.dataset.ecov;
      sfx("click");
      return ecoUI();
    }
    const sk = t.closest("[data-setk]");
    if (sk) {
      sfx("click");
      return setDlg(sk.dataset.setk);
    }
  });
  axApply();
  vbInit();
