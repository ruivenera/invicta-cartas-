  /* ================= Invicta 15.5: o QG de cada gangue ================= */
  /* Cada gangue tem um quartel-general com quatro defesas. Depois de 3 vitórias contra a gangue descobres onde fica.
     Podes sabotar defesas antes de entrar (com dinheiro sujo ou com um informador) e assaltar o QG em 5 rounds,
     com o chefe lá dentro. Só funções e var aqui. */
  var QGM = null;
  function qgL() {
    return {
      R: {
        n: "Armazém de Campanhã",
        z: "Campanhã",
        d: "Um armazém de fruta abandonado ao lado da linha do comboio. Lá dentro há carros desmontados, cofres e o escritório do Vítor Corvo.",
        df: [
          ["vig", "🦅", "Vigias no telhado", "Ninguém chega sem ser visto: sem 🕵️ Espiar.", { no: "spy" }],
          ["dog", "🐕", "Rottweilers do Nando", "Os guardas têm mais Força.", { s: 1 }],
          ["cam", "📹", "Câmaras da Rita Fusível", "Os guardas têm mais Truque.", { s: 0 }],
          ["por", "🚪", "Portão de contentor", "+1 em tudo para os guardas.", { all: 1 }],
        ],
      },
      CP: {
        n: "Caves da Confraria",
        z: "Gaia",
        d: "Galerias de pipas debaixo das caves de Gaia, com um cais escondido no rio e uma sala de provas onde se decide tudo.",
        df: [
          ["pip", "🍷", "Pipas armadilhadas", "Os guardas têm mais Força.", { s: 1 }],
          ["rab", "🛶", "Rabelo de fuga", "Os guardas esquivam-se melhor: mais Condução.", { s: 2 }],
          ["sin", "🔔", "Sino da adega", "Toca ao mínimo barulho: sem 🕵️ Espiar.", { no: "spy" }],
          ["som", "🎩", "O Sommelier à porta", "Os guardas têm mais Conversa.", { s: 3 }],
        ],
      },
      LL: {
        n: "Frigorífico de Leixões",
        z: "Leixões",
        d: "Um frigorífico de peixe no porto de Leixões, com uma grua à porta e uma lancha sempre pronta no cais.",
        df: [
          ["fri", "🧊", "Câmara frigorífica", "O frio corta a adrenalina: sem 💪 Adrenalina.", { no: "adr" }],
          ["gru", "🏗️", "Grua do Valentim", "Os guardas têm mais Força.", { s: 1 }],
          ["lan", "🚤", "Lancha sem luzes", "Os guardas esquivam-se melhor: mais Condução.", { s: 2 }],
          ["mat", "🐺", "Matilha do cais", "+1 em tudo para os guardas.", { all: 1 }],
        ],
      },
    };
  }
  function qgS(k) {
    if (!ST.qg || typeof ST.qg !== "object") ST.qg = {};
    return (ST.qg[k] = ST.qg[k] || { sab: {}, w: 0, t: 0 });
  }
  function qgLv(k) {
    return Math.min(3, 1 + Math.floor((gqLv(k) - 1) / 2));
  }
  function qgKnown(k) {
    return (gqS().w[k] || 0) >= 3 || (k === "R" && (RV.cw || 0) >= 2) || qgS(k).w > 0;
  }
  function qgCd(k) {
    const t = qgS(k).t || 0;
    return t + 3 * 864e5 > Date.now() ? t + 3 * 864e5 : 0;
  }
  function qgOn(k, key) {
    return !qgS(k).sab[key];
  }
  function qgSabCost(k) {
    return 2500 * qgLv(k);
  }
  function qgInf(k) {
    return gqIntel(k) >= 3 && !qgS(k).inf;
  }
  function qgOpen(k) {
    const G = gqOf(k);
    if (!G) return;
    QGM = k;
    let d = $("dQG");
    if (!d) {
      d = document.createElement("dialog");
      d.id = "dQG";
      d.className = "qgdlg";
      d.innerHTML = `<div id="qgBox"></div>`;
      document.body.appendChild(d);
    }
    qgUI();
    if (!d.open) d.showModal();
  }
  function qgArt(k) {
    const G = gqOf(k),
      Q = qgL()[k],
      c = G.col,
      on = Q.df.map(([key]) => qgOn(k, key));
    const ic = Q.df.map(([, e], n) => `<g transform="translate(${70 + n * 80} 46)" opacity="${on[n] ? 1 : 0.35}"><circle r="17" fill="rgba(0,0,0,.55)" stroke="${on[n] ? "#ffcc4d" : "#888"}" stroke-width="2"/><text y="6" text-anchor="middle" font-size="18">${e}</text>${on[n] ? "" : `<path d="M-12-12L12 12" stroke="#ff5a4f" stroke-width="3"/>`}</g>`).join("");
    const bld =
      k === "R"
        ? `<path d="M30 170V92l70-30 70 30v78Z" fill="${shade(c, 0.9)}"/><path d="M190 170V100h150v70Z" fill="${shade(c, 0.75)}"/><path d="M200 112h130M200 126h130M200 140h130M200 154h130" stroke="#000" stroke-opacity=".25"/><path d="M0 172h400" stroke="#5a5a66" stroke-width="5"/><path d="M0 178h400" stroke="#2a2a30" stroke-width="3" stroke-dasharray="10 6"/>`
        : k === "CP"
          ? `<path d="M20 170V110q90-40 180 0v60Z" fill="${shade(c, 0.85)}"/><path d="M210 170V96l60-22 60 22v74Z" fill="${shade(c, 0.7)}"/>${[50, 90, 130, 170].map((x) => `<ellipse cx="${x}" cy="150" rx="16" ry="14" fill="#6b3a1e" stroke="#2a160a" stroke-width="2"/><path d="M${x - 16} 150h32" stroke="#2a160a" stroke-width="2"/>`).join("")}<path d="M0 172h400v28H0Z" fill="#1f3a52"/><path d="M300 176q20 10 60 0l-6 10h-48Z" fill="#6b3a1e"/>`
          : `<path d="M20 170V96h200v74Z" fill="${shade(c, 0.85)}"/><path d="M40 110h160M40 124h160M40 138h160" stroke="#fff" stroke-opacity=".15"/><path d="M270 170V60h8v110ZM274 64l90 20M274 64l-30 18" stroke="#f2c230" stroke-width="5" fill="none"/><path d="M0 172h400v28H0Z" fill="#0f2c3a"/><path d="M300 178h70l-8 10h-56Z" fill="#cfd6dc"/>`;
    return `<svg class="qgart" viewBox="0 0 400 200" aria-hidden="true"><defs><linearGradient id="qgsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1026"/><stop offset="1" stop-color="${shade(c, 0.6)}"/></linearGradient></defs><rect width="400" height="200" fill="url(#qgsk)"/>${[40, 120, 210, 330, 370].map((x, n) => `<circle cx="${x}" cy="${18 + (n % 3) * 9}" r="1.3" fill="#fff" opacity=".7"/>`).join("")}<circle cx="350" cy="34" r="16" fill="#f4ecd0" opacity=".85"/>${bld}<g transform="translate(100 120)"><rect x="-18" y="-26" width="36" height="24" fill="${c}" stroke="#000" stroke-opacity=".4"/><text y="-8" text-anchor="middle" font-size="16">${G.e}</text></g>${ic}</svg>`;
  }
  function qgUI_() {
    const box = $("qgBox"),
      k = QGM,
      G = k && gqOf(k),
      Q = k && qgL()[k];
    if (!box || !G) return;
    const S = qgS(k),
      lv = qgLv(k),
      kn = qgKnown(k),
      cd = qgCd(k),
      boss = rvBoss(k),
      on = Q.df.filter(([key]) => qgOn(k, key)).length,
      w = gqS().w[k] || 0;
    box.innerHTML = `<div class="qgd" style="--gc:${G.col}"><div class="qgtop"><button class="ngbk" data-qgclose aria-label="Voltar">←</button><div><b>🏴 QG ${rvDe(G.n)}</b><small>${esc(Q.n)} · ${esc(Q.z)}</small></div><span class="qglv">Defesas nível ${lv}</span></div>${qgArt(k)}<p class="qgdesc">${esc(Q.d)}</p>${kn ? `<button class="w2gob" data-w2go="qg:${k}"><em>🕵️</em><span><b>Entrar às escondidas</b><small>Sabota as defesas sem pagar. Se te virem, só voltas daqui a 6 h.</small></span><i aria-hidden="true">›</i></button>` : ""}${
      kn
        ? ""
        : `<div class="qglock">🔒 Ainda não sabes onde fica. Ganha 3 ataques contra ${rvLow(G.n)} (carrinhas, caixas ou caves) para o descobrires. Já tens ${Math.min(3, w)} de 3.</div>`
    }<h3 class="hq">🛡️ Defesas <small>(${on} de 4 ativas)</small></h3><div class="qgl">${Q.df
      .map(([key, e, n, d, fx]) => {
        const a = qgOn(k, key);
        return `<div class="qgi ${a ? "" : "off"}"><em>${e}</em><span><b>${n}</b><small>${d}${fx.s != null ? ` (+${lv})` : ""}</small></span>${
          a
            ? kn
              ? `<button class="ngsell" data-qgsab="${key}" ${sujo < qgSabCost(k) && !qgInf(k) ? "disabled" : ""}>${qgInf(k) ? "🕵️ Informador" : `💣 ${eur(qgSabCost(k))}`}</button>`
              : ""
            : `<i class="qgok">Sabotada</i>`
        }</div>`;
      })
      .join("")}</div><p class="hbase">Sabotar custa dinheiro sujo. Com 3 cartas ${rvDe(G.n)}, um informador sabota uma defesa de graça, uma vez. As defesas sabotadas voltam depois do assalto.</p><div class="qgboss"><span class="im">${boss && cnt[boss.i] ? pic(boss) : `<span class="unk">${G.e}</span>`}</span><div><small>Lá dentro está</small><b>${boss && cnt[boss.i] ? esc(boss.nm) : "o chefe"}</b><small>${S.w ? `Já tomaste este QG ${S.w} ${S.w === 1 ? "vez" : "vezes"}.` : "Ninguém tomou este QG até hoje."}</small></div></div>${
      kn
        ? cd
          ? `<button class="hgo" disabled>⏳ Volta daqui a ${obLeft(cd)}</button>`
          : `<button class="hgo" data-qggo>⚔️ Assaltar o QG · 5 rounds</button>`
        : ""
    }</div>`;
  }
  function qgSab(key) {
    const k = QGM,
      S = qgS(k);
    if (!qgKnown(k) || !qgOn(k, key)) return;
    if (qgInf(k)) S.inf = 1;
    else {
      const p = qgSabCost(k);
      if (sujo < p) return toast(`💵 Precisas de ${eur(p)} sujos.`);
      sujo -= p;
    }
    S.sab[key] = 1;
    save();
    hud();
    sfx("lock");
    toast("💣 Defesa sabotada. Fica assim até ao assalto.", "ok");
    qgUI();
  }
  function qgStart() {
    const k = QGM,
      G = gqOf(k),
      Q = qgL()[k];
    if (!G || !qgKnown(k) || qgCd(k)) return;
    const mine = dfMine(5, "qg", k);
    if (mine.length < 5) return toast(`⚔️ Precisas de 5 cartas de pessoas fora ${rvDe(G.n)}.`);
    const lv = qgLv(k),
      act = Q.df.filter(([key]) => qgOn(k, key)),
      op = dfFoes(5, 1, k, true),
      tr = { spy: 1, adr: 1, gm: 1 },
      ex = {};
    act.forEach(([, , , , fx]) => {
      op.forEach((c) => {
        if (fx.s != null) c.st[fx.s] = Math.min(15, c.st[fx.s] + lv);
        if (fx.all) c.st = c.st.map((v) => Math.min(15, v + 1));
      });
      if (fx.no) tr[fx.no] = 0;
    });
    if (gqIntel(k) >= 5) ex.inf = ["🕵️ Planta do QG (+2)", 2];
    const dg = dogBase();
    if (dg) ex.dog = [`🐕 ${dg.nm} (+2)`, 2];
    Object.keys(ex).forEach((x) => (tr[x] = 1));
    if ($("dQG").open) $("dQG").close();
    DLM = {
      mode: "qg",
      qg: k,
      def: false,
      n: 5,
      wk: "",
      o: { nm: Q.n, av: G.e },
      op,
      otac: "none",
      my: mine,
      hand: [0, 1, 2, 3, 4],
      r: 0,
      sc: [0, 0],
      tr,
      ex,
      cur: null,
      log: [],
      ph: "intro",
      ok: true,
      ti: `🏴 Assalto ao QG ${rvDe(G.n)}`,
      sub: `${esc(Q.n)}, em ${esc(Q.z)}. O chefe está lá dentro. ${act.length ? `Defesas ativas: ${act.map((x) => x[1]).join(" ")}.` : "Todas as defesas foram sabotadas."}`,
      rules: [
        "5 rounds: cada carta tua joga uma vez contra um guarda do QG.",
        dlRuleTxt(5, "o QG"),
        `Trunfos: ${tr.spy ? "🕵️ Espiar, " : ""}${tr.adr ? "💪 Adrenalina (+2), " : ""}🎯 Golpe de mestre (até +3)${Object.values(ex).length ? ", " + Object.values(ex).map((x) => x[0]).join(", ") : ""}.`,
        "Para tomar o QG tens de ganhar mais rounds do que eles.",
        `Força média: a tua equipa ${dfAvg(mine)} · guardas ${dfAvg(op)}.`,
        "Se fechares a meio, os rounds que faltam contam como perdidos.",
      ],
      onEnd: qgEnd,
    };
    dlRender();
    if (!$("dDuel").open) $("dDuel").showModal();
  }
  function qgEnd(M, forfeit) {
    const k = M.qg,
      G = gqOf(k),
      Q = qgL()[k],
      S = qgS(k),
      won = M.sc[0] > M.sc[1] && !forfeit,
      lines = [];
    S.t = Date.now();
    S.sab = {};
    if (won) {
      const r = 6000 + 3000 * gqLv(k);
      sujo += r;
      S.w = (S.w || 0) + 1;
      gqS().w[k] = 0;
      gqS().h[k] = 0;
      lines.push(`O QG é vosso (${Q.n}): +${eur(r)} sujos do cofre ${rvDe(G.n)}. A gangue volta ao nível mais baixo.`);
      const nb = gqBiz(G).filter((c) => !cnt[c.i]);
      if (nb.length) {
        const c = nb[Math.floor(Math.random() * nb.length)];
        cnt[c.i] = 1;
        lines.push(`🎴 No escritório estava a escritura do ${c.nm}: a carta é tua e já o podes comprar.`);
      }
      const mb = gqMembers(k).filter((c) => !cnt[c.i]);
      if (mb.length && Math.random() < 0.5) {
        const c = mb[Math.floor(Math.random() * mb.length)];
        cnt[c.i] = 1;
        lines.push(`🎴 ${c.nm} mudou de lado e juntou-se à Família.`);
      }
      if (k === "R") {
        RV.lv = 1;
        RV.cw = 0;
      }
      M.endH = "QG tomado!";
      nwAdd("🏴", `O ${Q.n} foi encontrado vazio esta manhã. ${G.n} andam desaparecidos.`);
      sxAdd(150, "defesa");
      fireworks();
    } else {
      const lost = Math.floor(sujo * 0.1);
      sujo -= lost;
      wanted = wUp(wanted + 2);
      maxW = Math.max(maxW, wanted);
      gqS().h[k] = Math.min(3, (gqS().h[k] || 0) + 2);
      lines.push(`Estavam à espera. A equipa fugiu, perdeu ${eur(lost)} sujos e a polícia ouviu os tiros: +2 estrelas.`);
      M.endH = "O QG aguentou";
      nwAdd(G.e, `Tiroteio perto de ${Q.z}: ${rvLow(G.n)} ${rvVb(G.n, "dizem", "diz")} que foi fogo de artifício.`);
      sxAdd(30, "defesa");
    }
    M.endTxt = lines.map(esc).join(" ");
    save();
    hud();
    stats();
    album();
    ach();
    gqRefresh();
  }
  /* no mapa: o QG de cada gangue, quando já sabes onde fica */
  function qgSVG_(k) {
    return Object.entries(qgL())
      .map(([g, Q]) => {
        if (!qgKnown(g)) return "";
        const z = Z.find((x) => x[0] === Q.z),
          G = gqOf(g);
        if (!z) return "";
        const P = (mpLayout.qg && mpLayout.qg[g]) || [z[1] - 40, z[2] - 34];
        return `<g class="qgm" data-qg="${g}" transform="translate(${P[0]} ${P[1]}) scale(${k})" role="button" tabindex="0" aria-label="QG ${esc(rvDe(G.n))}"><path d="M-14 10V-6l14-10 14 10v16Z" fill="${G.col}" stroke="#ffcc4d" stroke-width="2"/><text y="6" text-anchor="middle" font-size="12">🏴</text></g>`;
      })
      .join("");
  }
  function qgCard_(G) {
    const k = G.k,
      Q = qgL()[k],
      kn = qgKnown(k),
      cd = qgCd(k);
    return `<button class="qgc" data-qgopen="${k}" style="--gc:${G.col}"><em>🏴</em><span><b>QG: ${esc(Q.n)}</b><small>${kn ? (cd ? `⏳ Em alerta · volta daqui a ${obLeft(cd)}` : `📍 ${esc(Q.z)} · ${Q.df.filter(([x]) => qgOn(k, x)).length} defesas ativas`) : `🔒 Descobre-o com 3 vitórias (${Math.min(3, gqS().w[k] || 0)}/3)`}</small></span><i>›</i></button>`;
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t.closest) return;
    const o = t.closest("[data-qgopen],#mk .qgm");
    if (o) return qgOpen(o.dataset.qgopen || o.dataset.qg);
    if (!$("dQG") || !$("dQG").open) return;
    if (t.closest("[data-qgclose]")) return $("dQG").close();
    const s = t.closest("[data-qgsab]");
    if (s) return qgSab(s.dataset.qgsab);
    if (t.closest("[data-qggo]")) return qgStart();
  });
