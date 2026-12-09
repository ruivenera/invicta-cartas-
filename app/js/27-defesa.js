  /* ================= Invicta 15.1: defesa ao estilo duelo ================= */
  /* Os ataques dos Corvos aos negócios e à base, e o contra-ataque, jogam-se carta a carta, como o duelo da família:
     escolhes a carta e a estatística, usas trunfos e ganha quem vencer mais rounds. Em empate, ganha quem defende.
     Só funções e var aqui. */
  /* cartas da gangue gk (Corvos por defeito): quanto mais forte a gangue, mais fortes as cartas que aparecem */
  function dfFoes(n, extra, gk, boss) {
    gk = gk || "R";
    const R = D.filter((c) => c.f === gk && !c.kind).sort((a, b) => a.st.reduce((x, y) => x + y, 0) - b.st.reduce((x, y) => x + y, 0)),
      lv = gqLv(gk);
    let pick;
    if (n >= R.length) pick = R.slice();
    else {
      const off = Math.round(((R.length - n) * Math.max(0, lv - 1)) / 4);
      pick = R.slice(off, off + n);
      if (boss && !pick.includes(R[R.length - 1])) pick = pick.slice(1).concat(R[R.length - 1]);
    }
    const b = Math.floor(Math.max(0, lv - 1) * 0.75) + (extra || 0);
    return pick
      .map((c) => ({ c, k: Math.random() }))
      .sort((x, y) => x.k - y.k)
      .map(({ c }) => ({ i: c.i, nm: c.nm, r: c.r, st: c.st.map((v) => Math.min(14, v + b)), lc: 0 }));
  }
  function dfBaseAdd() {
    const L = BS.lv || {};
    return [L.cmd || 0, L.ars || 0, L.gar || 0, L.rad || 0].map((v) => Math.min(2, v));
  }
  function dfMine(n, kind, gk) {
    gk = gk || "R";
    let ids = rvSel().filter((i) => D[i].f !== gk);
    const pool = rvCands()
      .filter((c) => !ids.includes(c.i) && c.f !== gk)
      .sort((a, b) => defPow(b) - defPow(a));
    while (ids.length < n && pool.length) ids.push(pool.shift().i);
    ids = ids.slice(0, n);
    const bd = dlBonds(ids),
      add = kind === "base" ? dfBaseAdd() : [0, 0, 0, 0];
    return ids.map((i) => ({ i, nm: D[i].nm, r: D[i].r, st: est(D[i]).map((v, k) => v + add[k] + (bd.has(i) ? 1 : 0)), lc: bd.has(i) ? 1 : 0 }));
  }
  function dfAvg(l) {
    return l.length ? Math.round((l.reduce((a, x) => a + x.st.reduce((p, q) => p + q, 0), 0) / l.length) * 10) / 10 : 0;
  }
  function dfStart(kind, arg) {
    if (["gv", "gb", "gc", "gr"].includes(kind)) return gqStart(kind, arg);
    if (kind === "biz" && !RV.a) return;
    if (kind === "ctr" && (RV.a || RV.cw < 2)) return;
    if (kind === "base" && !dfBaseOn()) return;
    const n = kind === "biz" ? 3 : 5,
      mine = dfMine(n, kind, kind === "biz" && RV.a && RV.a.g ? RV.a.g : "R");
    if (mine.length < n) return toast(`🛡️ Precisas de ${n} cartas de pessoas para ${kind === "ctr" ? "atacar" : "defender"}.`);
    RV.sel = mine.slice(0, 3).map((x) => x.i);
    const c = kind === "biz" ? D[RV.a.b] : null,
      tun = kind === "biz" ? tnHas(c.i) : tnAny(),
      dg = dogBase(),
      ex = {};
    if (tun) ex.tun = ["⛏️ Reforço do túnel (+2)", 2];
    if (kind === "biz" && bzSec(c.i)) ex.seg = ["🛡️ Seguranças (+2)", 2];
    if (dg && kind !== "ctr") ex.dog = [`🐕 ${dg.nm} (+${Math.min(3, 1 + Math.floor(est(dg)[1] / 5))})`, Math.min(3, 1 + Math.floor(est(dg)[1] / 5))];
    const GK = kind === "biz" && RV.a && RV.a.g ? RV.a.g : "R",
      GN = (gqL().find((g) => g.k === GK) || { n: "Os Corvos" }).n,
      op = dfFoes(n, kind === "biz" ? 0 : 1, GK, kind === "ctr"),
      spy = 1 + (rvIntel() >= 3 ? 1 : 0),
      tr = { spy, adr: 1, gm: 1 };
    Object.keys(ex).forEach((k) => (tr[k] = 1));
    const T = {
      biz: [`🛡️ Defesa do ${c ? c.nm : ""}`, `${GN} (nível ${gqLv(GK)}) ${rvVb(GN, "entraram", "entrou")} no ${c ? esc(c.nm) : ""}. Três rounds, carta a carta.`],
      base: ["🏠 Defesa da base", `Os Corvos (nível ${RV.lv}) estão à porta do esconderijo em Campanhã. Cinco rounds. As salas da base dão pontos extra aos defensores.`],
      ctr: ["🏴 Assalto ao esconderijo dos Corvos", "Entram no armazém dos Corvos em Campanhã. Cinco rounds, e o Vítor Corvo está lá dentro."],
    }[kind];
    DLM = {
      mode: kind,
      def: kind !== "ctr",
      n,
      wk: "",
      o: { nm: kind === "ctr" ? "Esconderijo dos Corvos" : GN, av: (gqL().find((g) => g.k === GK) || { e: "🐦‍⬛" }).e },
      op,
      otac: "none",
      my: mine,
      hand: Array.from({ length: n }, (_, k) => k),
      r: 0,
      sc: [0, 0],
      tr,
      ex,
      cur: null,
      log: [],
      ph: "intro",
      ok: true,
      ti: T[0],
      sub: T[1],
      rules: [
        `${n} rounds: cada carta tua joga uma vez contra uma carta ${rvDe(GN)}.`,
        `Nos rounds 1, 3${n > 3 ? " e 5" : ""} escolhes tu a estatística. ${n > 3 ? "Nos rounds 2 e 4" : "No round 2"} atacam eles e tu respondes com a carta certa.`,
        `Trunfos: 🕵️ Espiar${spy > 1 ? " (2 vezes, graças aos informadores)" : ""}, 💪 Adrenalina (+2), 🎯 Golpe de mestre (até +3)${Object.values(ex).length ? ", " + Object.values(ex).map((x) => x[0]).join(", ") : ""}.`,
        kind === "ctr" ? "Para tomar o esconderijo tens de ganhar mais rounds do que eles." : "Em caso de empate, ganha quem defende.",
        `Força média: a tua equipa ${dfAvg(mine)} · ${rvLow(GN)} ${dfAvg(op)}.`,
        "Se fechares a meio, os rounds que faltam contam como perdidos.",
      ],
      onEnd: dfEnd,
    };
    dlRender();
    if (!$("dDuel").open) $("dDuel").showModal();
  }
  function dfEnd(M, forfeit) {
    const won = M.sc[0] > M.sc[1] || (M.def && M.sc[0] === M.sc[1] && !forfeit);
    if (M.gq) {
      gqEnd(M, won);
      sxAdd(won ? 60 : 20, "defesa");
      if (won) fireworks();
      return;
    }
    if (M.mode === "biz") {
      rvDefend(won);
      const GN = M.o.nm;
      M.endH = won ? "Negócio defendido!" : `${GN} ${rvVb(GN, "levaram", "levou")} a melhor`;
      M.endTxt = RV.last ? `${esc(RV.last.x)} ${esc(RV.last.d)}` : "";
      nwAdd(won ? "🛡️" : M.o.av, won ? `${GN} ${rvVb(GN, "foram corridos", "foi corrida")} de um negócio da cidade. Testemunhas falam de uma equipa bem organizada.` : `Assalto a um negócio da cidade: ${rvLow(GN)} ${rvVb(GN, "levaram", "levou")} a receita.`);
    } else if (M.mode === "ctr") {
      rvCounter(won);
      M.endH = won ? "Esconderijo tomado!" : "Emboscada dos Corvos";
      M.endTxt = RV.last ? `${esc(RV.last.x)} ${esc(RV.last.d)}` : "";
      nwAdd("🏴", won ? "O armazém dos Corvos em Campanhã foi encontrado vazio esta manhã." : "Confusão em Campanhã: os Corvos fizeram uma emboscada.");
    } else {
      dfBaseEnd(won, false);
      M.endH = won ? "Base defendida!" : "Os Corvos entraram na base";
      M.endTxt = ST.bal ? esc(ST.bal.d) : "";
    }
    sxAdd(won ? 60 : 20, "defesa");
    if (won) fireworks();
  }
  /* --- ataques à base --- */
  function dfBaseOn() {
    return !!(ST.ba && ST.ba.end > Date.now());
  }
  function dfBaseLv() {
    return Object.values(BS.lv || {}).reduce((a, v) => a + (v || 0), 0);
  }
  function dfBaseTick() {
    const now = Date.now();
    if (ST.ba) {
      if (now > ST.ba.end) dfBaseEnd(false, true);
      return;
    }
    if (!ulOk("base") || dfBaseLv() < 1 || !BIZ.some((c) => biz[c.i])) return;
    if (!ST.bat) {
      ST.bat = now + 2 * 864e5;
      save();
      return;
    }
    if (now < ST.bat || document.querySelector("dialog[open]") || RV.a) return;
    const op = $("opening");
    if (op && !op.hidden) return;
    ST.ba = { t: now, end: now + 6 * 36e5 };
    ST.bat = now + (8 + Math.random() * 4) * 864e5;
    save();
    sfx("alarm");
    toast("🏠 Os Corvos estão a atacar a base! Tens 6 horas para a defender em 🎯 Golpes › ⚔️ Rivais ou no Início.");
    nowUI();
    dfUI();
    if (GSUB === "rivais") rivUI();
  }
  function dfBaseEnd(won, auto) {
    if (!ST.ba && !won && !auto) return;
    const cof = (BS.lv || {}).cof || 0;
    if (won) {
      const r = 1500 + 600 * (RV.lv || 1),
        cv = D.filter((c) => c.f === "R" && !cnt[c.i]),
        g = cv.length && Math.random() < 0.3 ? cv[Math.floor(Math.random() * cv.length)] : null;
      sujo += r;
      if (g) cnt[g.i] = 1;
      RV.w++;
      mEv("defesa", 1);
      ST.bal = { win: true, t: Date.now(), d: `+${eur(r)} sujos que os Corvos deixaram para trás.${g ? ` E apanharam a carta de ${g.nm}!` : ""}` };
      nwAdd("🏠", "Tiroteio de fisgas em Campanhã: um gangue tentou entrar num armazém e saiu a correr.");
      if (g) {
        stats();
        album();
      }
    } else {
      const lost = Math.floor(sujo * 0.25 * (1 - 0.25 * cof));
      sujo -= lost;
      RV.l++;
      ST.bsab = Date.now() + 24 * 36e5;
      ST.bal = { win: false, t: Date.now(), d: `${auto ? "Ninguém defendeu a base. " : ""}Levaram ${eur(lost)} sujos${cof ? " (o cofre protegeu parte)" : ""} e sabotaram a sala de comando: −5% nos golpes durante 24 h.` };
      nwAdd("🐦‍⬛", "Assalto a um armazém em Campanhã. A polícia diz que foi um ajuste de contas.");
      if (auto) toast("🏠 " + ST.bal.d);
    }
    ST.ba = null;
    save();
    hud();
    ach();
    nowUI();
    dfUI();
    if (GSUB === "rivais") rivUI();
  }
  function dfSab() {
    return ST.bsab && ST.bsab > Date.now() ? 5 : 0;
  }
  function dfLeft() {
    if (!ST.ba) return "";
    return obLeft(ST.ba.end);
  }
  /* cartão da base (Início, Rivais e Base) */
  function dfCard() {
    if (dfBaseOn())
      return `<div class="rva dfa"><div class="rvat"><span class="im unk">🏠</span><div><strong>🚨 Os Corvos estão a atacar a base</strong><p>⏳ Faltam ${dfLeft()}. Se ninguém defender, levam 25% do dinheiro sujo e sabotam a sala de comando.</p></div></div><div class="rvact"><button class="bb rvgo" data-dfbase>⚔️ Defender a base · 5 rounds</button></div></div>`;
    if (ST.bal && Date.now() - ST.bal.t < 2 * 864e5)
      return `<div class="rvres ${ST.bal.win ? "w" : "l"}"><strong>${ST.bal.win ? "✅ Base defendida" : "❌ A base foi assaltada"}</strong><small>${esc(ST.bal.d)}</small></div>`;
    return "";
  }
  function dfUI() {
    const el = $("dfBox");
    if (el) el.innerHTML = dfBaseOn() ? dfCard() : "";
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest && e.target.closest("[data-dfbase]")) dfStart("base");
  });
  setInterval(dfBaseTick, 30000);
  setTimeout(dfBaseTick, 4000);
