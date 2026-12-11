  /* ================= Invicta 16.3: cenários novos — a base, o QG das gangues e a esquadra ================= */
  /* A base da Família Venera em 2D, com as sete salas desenhadas pelo nível (e a melhorar ali mesmo), o cão,
     a Velha Guarda e o alarme quando os Corvos atacam. O QG de cada gangue, onde se entra às escondidas para
     sabotar as defesas sem pagar: guardas com lanterna, câmaras, cães e o chefe no escritório; se a suspeita
     encher, és apanhado e só voltas a tentar daqui a 6 horas. E a esquadra do Modo Lei, com os teus agentes,
     o quadro dos casos e as celas. Só funções e var sem valor inicial neste módulo. */

  /* ---------- um cão desenhado ---------- */
  function w2dCao(x, ch, t) {
    const px = w2X(ch.x) + 16,
      py = w2Y(ch.y) + 22,
      c = ch.col || "#8a5a2b",
      c2 = shade(c, 0.68),
      side = ch.d === 1 || ch.d === 2,
      fl = ch.d === 1 ? -1 : 1,
      st = ch.mv ? Math.sin(ch.ph * 1.7) * 2 : 0;
    w2Sh(x, px, py + 3, 11, 3.5, 0.26);
    x.save();
    x.translate(px, py);
    if (ch.zz) {
      x.fillStyle = c;
      w2RR(x, -10, -7, 20, 8, 4);
      x.fill();
      x.fillStyle = c2;
      w2RR(x, 6, -9, 7, 6, 3);
      x.fill();
      x.restore();
      w2Em(x, "💤", px + 8, py - 16 + Math.sin(t * 2) * 2, 8);
      return;
    }
    if (side) {
      x.scale(fl, 1);
      x.fillStyle = c2;
      [-8, -4, 3, 7].forEach((lx, q) => x.fillRect(lx, -3, 2.6, 6 + (q % 2 ? st : -st) * 0.5));
      x.fillStyle = c;
      w2RR(x, -10, -11, 19, 9, 4);
      x.fill();
      w2RR(x, 5, -17, 9, 9, 3);
      x.fill();
      x.fillStyle = c2;
      x.fillRect(12, -12, 4, 3.5);
      x.fillRect(6, -19, 3.5, 6);
      x.fillStyle = "#111";
      x.fillRect(10, -14.5, 1.6, 1.6);
      x.fillRect(15, -12, 1.5, 1.5);
      x.strokeStyle = c;
      x.lineWidth = 2.2;
      x.beginPath();
      x.moveTo(-9, -9);
      x.lineTo(-14, -14 + Math.sin(t * 12) * 2.2);
      x.stroke();
    } else {
      const bk = ch.d === 3;
      x.fillStyle = c2;
      [-6, -2.5, 1.5, 5].forEach((lx, q) => x.fillRect(lx, -3, 2.4, 6 + (q % 2 ? st : -st) * 0.5));
      x.fillStyle = c;
      x.beginPath();
      x.ellipse(0, -7, 8, 6, 0, 0, Math.PI * 2);
      x.fill();
      x.beginPath();
      x.arc(0, bk ? -12 : -14, 5.5, 0, Math.PI * 2);
      x.fill();
      x.fillStyle = c2;
      x.fillRect(-6.5, -19, 3, 6);
      x.fillRect(3.5, -19, 3, 6);
      if (!bk) {
        x.fillStyle = "#111";
        x.fillRect(-2.6, -15.5, 1.6, 1.6);
        x.fillRect(1, -15.5, 1.6, 1.6);
        x.fillRect(-1, -12.5, 2, 1.6);
      } else {
        x.strokeStyle = c;
        x.lineWidth = 2;
        x.beginPath();
        x.moveTo(0, -4);
        x.lineTo(Math.sin(t * 12) * 3, 1);
        x.stroke();
      }
    }
    x.restore();
  }
  function w2Cao(o) {
    return w2Ch(Object.assign({ k: "cao", sp: 2.2, drw: w2dCao, ai: w2AiStaff, nm: "Cão", ro: "" }, o));
  }
  function w2Go(a) {
    const [k, v] = String(a).split(":");
    try {
      if (k === "qg") {
        const until = ((ST.qgsp || {})[v] || 0) - Date.now();
        if (until > 0) return toast(`🚨 Os guardas estão de sobreaviso. Podes voltar a entrar às escondidas daqui a ${obLeft(Date.now() + until)}.`);
      }
      w2Open(k, v || null, "porta");
    } catch (er) {
      errLog("w2Go: " + er.message, er.stack);
      toast("Não deu para entrar agora. Tenta outra vez.");
      try {
        w2Close();
      } catch (e2) {}
    }
  }

  /* ================= A BASE ================= */
  function w2BsRooms() {
    return { cmd: [0, 0, 3, 2], rad: [4, 0, 5, 2], cof: [6, 0, 9, 2], ars: [0, 4, 2, 7], lab: [7, 4, 9, 7], gar: [0, 8, 2, 11], gym: [7, 8, 9, 11] };
  }
  function w2BsLv(k) {
    return (BS.lv || {})[k] || 0;
  }
  function w2BsNeed(k) {
    const v = w2BsLv(k),
      nx = v < 3 ? v + 1 : 0,
      need = nx >= 2 ? D.find((c) => c.kind === "base" && c.lk.room === k && c.lk.lv === nx) : null;
    return { v, nx, need, has: !need || cnt[need.i], cost: nx ? BCOST[v] : 0 };
  }
  function w2BsCan(k) {
    const n = w2BsNeed(k);
    return !!(n.nx && n.has && euros >= n.cost);
  }
  function w2BsStars(k) {
    const v = w2BsLv(k);
    return (w2BsCan(k) ? "⬆️ " : "") + "★".repeat(v) + "☆".repeat(3 - v);
  }
  function w2Base(de) {
    const S = w2New("base", { i: -2, nm: "Base", lk: { em: "🐺", col: "#c9a15a" } }, 12),
      L = (k) => w2BsLv(k),
      A = (o) => w2Add(S, Object.assign({ ac: "deco" }, o)),
      st = (k, o) => w2Add(S, Object.assign({ id: "bs-" + k, ac: "bs:" + k, nm: BROOM[k][1], bd: () => w2BsStars(k) }, o)),
      dim = (k, x, y, w) => {
        if (L(k)) return;
        A({ x, y, w: w || 1, h: 1, hz: 18, dr: w2dCx, c1: "#b08a5a", c2: "#7d6040", ic: ["📦"], nm: "Caixotes", fala: "Esta sala ainda está por montar." });
      };
    S.kd = "base";
    S.th = { fl: "cimento", f1: "#6f6a62", f2: "#67625b", wl: "#4a2c1a", wb: "tijolo", dark: 0.34 };
    S.ti = "🐺 Base da Família Venera";
    S.su = "📍 Campanhã · esconderijo";
    S.door = [4, 5];
    S.bay = [0, 2];
    S.nt = true;
    S.alarm = dfBaseOn();
    w2Mat(S);
    /* paredes: as três salas de cima, o arsenal e a gráfica, a garagem e o ginásio */
    w2WH(S, 3, 0, 9, { gap: [2, 4, 7], lb: "" });
    w2WV(S, 4, 0, 2);
    w2WV(S, 6, 0, 2);
    w2WH(S, 4, 0, 2, {});
    w2WV(S, 3, 4, 7, { gap: [5] });
    w2WH(S, 8, 0, 2, {});
    w2WV(S, 3, 8, 11, { gap: [9] });
    w2WH(S, 4, 7, 9, {});
    w2WV(S, 7, 4, 7, { gap: [5] });
    w2WH(S, 8, 7, 9, { lb: "GINÁSIO" });
    w2WV(S, 7, 8, 11, { gap: [9] });
    w2FZ(S, 0, 0, 3, 2, "alcatifa", "#25324a", "#212d43");
    w2FZ(S, 4, 0, 5, 2, "borracha", "#2e333c", "#2a2f37");
    w2FZ(S, 6, 0, 9, 2, "mosaico", "#9aa0a8", "#8f959d");
    w2FZ(S, 0, 4, 2, 7, "borracha", "#3b3f46", "#353940");
    w2FZ(S, 7, 4, 9, 7, "mosaico", "#cfd3d8", "#c3c8ce");
    w2FZ(S, 0, 8, 2, 11, "cimento", "#8f9298", "#83868c");
    w2FZ(S, 7, 8, 9, 11, "borracha", "#3b404b", "#353a44");
    w2WZ(S, 0, 3, "#1d2540", "");
    w2WZ(S, 4, 5, "#2b2f3a", "");
    w2WZ(S, 6, 9, "#5f6b78", "");
    /* sala de comando */
    if (L("cmd")) {
      st("cmd", { x: 0, y: 1, w: 2, h: 1, hz: 15, dr: w2dCx, c1: "#c8a27a", c2: "#6b4a2a", ic: ["🗺️", "📌"], at: [[0, 2], [1, 2], [2, 1]] });
      S.wall.push({ t: "painel", x: 0, w: 3, L: ["ALVO: " + (GO.find((g, k) => unlocked(k) && !done[g.id]) || GO[0]).n.toUpperCase().slice(0, 12), "EQUIPA  5/5", "FUGA    OK"] });
      if (L("cmd") >= 2) S.wall.push({ t: "quadro", x: 3, w: 1, ic: "📍", c: "#c8a27a" });
      if (L("cmd") >= 3) A({ x: 3, y: 0, hz: 22, dr: w2dCx, c1: "#1b1f2a", c2: "#111", ic: ["🖥️"], nm: "Ecrãs de vigilância", fala: "Vejo a cidade inteira daqui." });
    } else {
      dim("cmd", 1, 0, 2);
      st("cmd", { x: 0, y: 1, w: 2, h: 1, hz: 10, dr: w2dCx, c1: "#5a4a3a", c2: "#3a2e24", ic: ["🔒"], at: [[0, 2], [1, 2], [2, 1]] });
    }
    /* rádio */
    st("rad", { x: 4, y: 0, w: 2, h: 1, hz: 16, dr: w2dCx, c1: L("rad") ? "#3a4150" : "#5a4a3a", c2: "#262a33", ic: L("rad") ? ["📻", "🎧"] : ["🔒"], at: [[4, 1], [5, 1]] });
    if (L("rad") >= 2) S.wall.push({ t: "icone", x: 4, w: 2, ic: "📡" });
    /* cofre */
    st("cof", { x: 9, y: 0, hz: 22, dr: w2dCofre, at: [[9, 1], [8, 0], [8, 1]] });
    for (let q = 0; q < Math.min(3, L("cof")); q++) A({ x: q < 2 ? 6 + q : 6, y: q < 2 ? 0 : 2, hz: 8, dr: w2dOuro, nm: "Barras de ouro", fala: "Isto não sai daqui nem com a Judiciária." });
    if (sujo >= 1) A({ x: 9, y: 2, dr: w2dSaco, nm: "Sacos de dinheiro sujo", fala: `${eur(Math.floor(sujo))} sujos. Convém lavar.` });
    S.wall.push({ t: "cofreg", x: 8, w: 1 });
    /* arsenal */
    if (L("ars")) st("ars", { x: 0, y: 4, w: 2, h: 1, hz: 30, dr: w2dCacifo, at: [[0, 5], [1, 5]] });
    else st("ars", { x: 0, y: 4, w: 2, h: 1, hz: 12, dr: w2dCx, c1: "#5a4a3a", c2: "#3a2e24", ic: ["🔒"], at: [[0, 5], [1, 5]] });
    if (L("ars") >= 2) A({ x: 0, y: 7, w: 2, h: 1, hz: 13, dr: w2dCx, c1: "#4a4f58", c2: "#2b2f36", ic: ["🔫", "🎯"], nm: "Bancada do armeiro", fala: "Nunca disparámos um tiro. Mas estão limpas." });
    /* gráfica */
    st("lab", { x: 8, y: 4, w: 2, h: 1, hz: 18, dr: w2dCx, c1: L("lab") ? "#e9edf1" : "#5a4a3a", c2: L("lab") ? "#7d8a96" : "#3a2e24", fd: L("lab") ? "painel" : "", ic: L("lab") ? ["🖨️", "💵"] : ["🔒"], at: [[8, 5], [9, 5], [7, 5]] });
    if (L("lab") >= 2) A({ x: 9, y: 7, hz: 14, dr: w2dCx, c1: "#2f6f4f", c2: "#1f4a35", ic: ["💵"], nm: "Notas a secar", fala: "Ainda cheiram a tinta." });
    /* garagem */
    if (L("gar")) {
      st("gar", { x: 0, y: 9, w: 2, h: 2, dr: w2dCarro, c1: L("gar") >= 3 ? "#e63946" : L("gar") >= 2 ? "#2f6fde" : "#f4f4f2", at: [[2, 9], [2, 10], [1, 8]] });
      A({ x: 0, y: 8, hz: 18, dr: w2dCx, c1: "#c0392b", c2: "#7a2418", ic: ["🔧"], nm: "Caixa de ferramentas", fala: "Tudo afinado para a fuga." });
    } else st("gar", { x: 0, y: 9, w: 2, h: 1, hz: 12, dr: w2dCx, c1: "#5a4a3a", c2: "#3a2e24", ic: ["🔒"], at: [[2, 9], [0, 10], [1, 10]] });
    /* ginásio */
    st("gym", { x: 8, y: 9, w: 2, h: 1, hz: 12, dr: w2dCx, c1: L("gym") ? "#2b2f36" : "#5a4a3a", c2: L("gym") ? "#111" : "#3a2e24", ic: L("gym") ? ["🏋️", "🥊"] : ["🔒"], at: [[8, 10], [9, 10], [8, 8]] });
    /* sala comum */
    A({ x: 3, y: 6, w: 1, h: 2, hz: 9, dr: w2dSofa, c1: "#6b2a2a", nm: "Sofá", fala: "Aqui planeia-se o próximo golpe. E dorme-se a sesta." });
    A({ x: 6, y: 10, dr: w2dPlanta, c1: "#2f7d32", nm: "Planta", fala: "A única coisa legal nesta base." });
    [
      [1, 1],
      [4, 1],
      [8, 1],
      [1, 5],
      [8, 5],
      [1, 9],
      [8, 9],
      [4, 5],
      [5, 9],
    ].forEach(([x, y]) => w2Lamp(S, x, y, 105, S.alarm ? "255,90,80" : "255,214,140"));
    /* pessoas: a Velha Guarda que tens e o cão de guarda */
    const vg = D.filter((c) => c.f === "VG" && cnt[c.i]).slice(0, 3),
      vs = [
        [4, 4, 0],
        [5, 7, 1],
        [4, 9, 2],
      ];
    vg.forEach((c, q) => S.ch.push(w2Ch({ k: "vg", x: vs[q][0], y: vs[q][1], d: vs[q][2], hx: vs[q][0], hy: vs[q][1], hd: vs[q][2], lk: w2LookC(c), nm: c.nm, ro: c.role, c, sp: 1.3, ai: w2AiStaff, zone: [3, 3, 6, 9] })));
    const dg = dogBase();
    if (dg) S.ch.push(w2Cao({ x: 5, y: 5, d: 0, col: dg.lk && dg.lk.col ? dg.lk.col : "#8a5a2b", nm: dg.nm, ro: "Cão de guarda · nível " + lvl(dg), c: dg, zone: [3, 3, 6, 10] }));
    /* ataque dos Corvos: entraram pela porta */
    if (S.alarm) {
      const R = gqOf("R") || { col: "#222" };
      [
        [4, 10],
        [5, 10],
        [6, 9],
      ].forEach(([x, y], q) => S.ch.push(w2Ch({ k: "ev", x, y, d: 3, lk: Object.assign(w2LookR(q * 31 + 7), { o: "#151515", a: ["shades"] }), nm: "Corvo", ro: "Os Corvos estão a atacar a base", dir: true, ai: () => {} })));
    }
    let me;
    if (de === "fica") me = w2Me(4, 10);
    else {
      me = w2Me(4.5, S.H + 0.6);
      me.p = [
        [5, S.H - 1],
        [5, 10],
      ];
      me.d = 3;
    }
    S.me = me;
    S.ch.push(me);
    S.glow = (x, t) => {
      w2GlowStd(S, x, t);
      if (S.alarm) {
        x.fillStyle = `rgba(255,30,30,${0.08 + Math.max(0, Math.sin(t * 5)) * 0.12})`;
        x.fillRect(0, 0, S.LW, S.LH);
      }
    };
    S.home = () => w2HomeBase(S);
    S.info = (o) => w2InfoBase(S, o);
    S.act = (o) => w2ActBase(S, o);
    S.btn = (a) => w2BtnBase(S, a);
    S.live = (q) => (q === "def" ? dfLeft() : null);
    return S;
  }
  function w2HomeBase(S) {
    const Lv = BS.lv || {},
      tot = Object.values(Lv).reduce((a, v) => a + (v || 0), 0),
      ks = Object.keys(BROOM);
    return `<div class="w2ph"><span class="w2pe" style="--bc:#c9a15a">🐺</span><div><b>Base da Família Venera</b><small>⭐ ${tot}/${ks.length * 3} · 🛡️ Defesa +${dfBaseLv()} · 💵 ${eur(Math.floor(sujo))} sujos</small></div></div>
${S.alarm ? `<p class="w2alr">🚨 Os Corvos estão cá dentro! Faltam <b data-w2v="def">${dfLeft()}</b> para defenderes a base.</p><div class="w2pb"><button class="bb col" data-w2a="defesa">🛡️ Defender agora</button></div>` : ""}
${(ST.w2n || 0) < 6 && !S.alarm ? `<p class="w2hint">Cada sala mostra o nível (★). Toca numa sala para veres o que dá e para a <b>melhorares</b> aqui mesmo.</p>` : ""}
<div class="w2pb w2bsr">${ks.map((k) => `<button class="bb ${w2BsCan(k) ? "col" : ""}" data-w2a="ir:bs-${k}" aria-label="${esc(BROOM[k][1])}">${BROOM[k][0]}<small>${"★".repeat(w2BsLv(k))}${"☆".repeat(3 - w2BsLv(k))}</small></button>`).join("")}</div>
<div class="w2pb"><button class="bb" data-w2a="plano">🗺️ Planeamento</button><button class="bb" data-w2a="ecra">📋 Ecrã da base</button></div>${vkHomeBtn("fam")}`;
  }
  function w2InfoBase(S, o) {
    if (o.k === "ev") return `<div class="w2ph"><span class="w2pe">🐦‍⬛</span><div><b>Corvos</b><small>Entraram na base. Defende-a carta a carta.</small></div></div><div class="w2pb"><button class="bb col" data-w2a="defesa">🛡️ Defender agora</button></div>`;
    if (o.k === "cao") return `<div class="w2ph"><span class="w2pc">${o.c ? pic(o.c) : "🐕"}</span><div><b>${esc(o.nm)}</b><small>🐕 ${esc(o.ro)}</small></div></div>`;
    if (o.k) return w2InfoCh(o);
    if (o.ac && o.ac.startsWith("bs:")) {
      const k = o.ac.slice(3),
        R = BROOM[k],
        n = w2BsNeed(k),
        fx = (F) => `<ul class="w2fx">${F.map(([e, t]) => `<li>${e} ${esc(t)}</li>`).join("")}</ul>`;
      return `<p class="w2pt">${R[0]} ${esc(R[1])} · ${"★".repeat(n.v)}${"☆".repeat(3 - n.v)}</p>${fx(bsFx(k, n.v))}${
        n.nx
          ? `<p class="w2hint">Nível ${n.nx}: ${esc(bsFx(k, n.nx).map((q) => q[1]).join(" · "))}</p><p class="w2hint">${euros >= n.cost ? "✅" : "❌"} ${eur(n.cost)} limpos${n.need ? ` · ${n.has ? "✅" : "🔒"} carta ${esc(n.need.nm)}${n.has ? "" : " (sai nos pacotes)"}` : ""}</p><div class="w2pb"><button class="bb col" data-w2a="up:${k}" ${w2BsCan(k) ? "" : "disabled"}>⬆️ Melhorar para nível ${n.nx}</button></div>`
          : `<p class="w2hint">✅ Esta sala está no nível máximo.</p>`
      }`;
    }
    return `<p class="w2pt">${esc(o.nm || "")}</p>`;
  }
  function w2ActBase(S, o) {
    if (o.k === "ev") return w2Info(o);
    if (o.k === "cao") {
      w2Say(o, w2Rnd(["Au! Au!", "Grrr… ah, és tu.", "🐾"]), 2);
      return w2Info(o);
    }
    if (o.k === "vg") {
      w2Say(o, w2Rnd(["No meu tempo, os cofres eram de ferro a sério.", "A Velha Guarda está pronta.", "Planeia bem e ninguém se magoa.", "Os Corvos? Já os vi piores."]), 3);
      return w2Info(o);
    }
    if (o.k) return w2Info(o);
    if (o.fala) w2Say(S.me, o.fala, 2.6);
    return w2Info(o);
  }
  function w2BsUp(k) {
    const v = w2BsLv(k);
    baseUp(k);
    if (w2BsLv(k) > v && W2 && W2.on) {
      const o = W2.S.objs.find((q) => q.id === "bs-" + k);
      if (o) w2Coins(w2X(o.x) + 16, w2Y(o.y) - 10, 6);
      hapt("forte");
      setTimeout(() => {
        w2Again();
        const n = W2 && W2.S && W2.S.objs.find((q) => q.id === "bs-" + k);
        if (n) w2Info(n);
      }, 350);
    }
  }
  function w2BtnBase(S, a) {
    if (a.startsWith("ir:")) {
      const o = S.objs.find((q) => q.id === a.slice(3));
      if (o) w2Pick(o);
      return;
    }
    if (a.startsWith("up:")) return w2BsUp(a.slice(3));
    if (a === "gar") return vkGo("fam");
    if (a === "defesa") {
      w2Close();
      return dfStart("base");
    }
    if (a === "plano") {
      w2Close();
      go("golpes");
      return setTimeout(() => gsSet("plan"), 60);
    }
    if (a === "ecra") {
      w2Close();
      go("mapa");
      return setTimeout(() => msSet("base"), 60);
    }
    if (a === "eu") return w2EuPan();
    if (a.startsWith("eu:")) return w2EuSet(+a.slice(3));
  }

  /* ================= O QG DE UMA GANGUE (às escondidas) ================= */
  function w2QgTipo(key) {
    return { cam: "cam", sin: "cam", vig: "vig", dog: "cao", mat: "cao", som: "gd" }[key] || "";
  }
  function w2QgTema(k) {
    return (
      {
        R: { fl: "cimento", f1: "#5b5e66", f2: "#53565d", wl: "#3a2f2a", wb: "tijolo", dark: 0.55, gd: "#151515", cx: ["🍎", "📦", "🛞"] },
        CP: { fl: "pedra", f1: "#4d4038", f2: "#45392f", wl: "#5a3d30", wb: "tijolo", dark: 0.58, gd: "#5b1428", cx: ["🍷", "🛢️", "📦"] },
        LL: { fl: "mosaico", f1: "#9fb3c0", f2: "#93a7b4", wl: "#3e5f86", wb: "#263c58", dark: 0.5, gd: "#0f2c3a", cx: ["🐟", "🧊", "📦"] },
      }[k] || { fl: "cimento", f1: "#5b5e66", f2: "#53565d", wl: "#3a2f2a", wb: "tijolo", dark: 0.55, gd: "#151515", cx: ["📦"] }
    );
  }
  function w2Qg(k, de) {
    const G = gqOf(k),
      Q = qgL()[k],
      th = w2QgTema(k),
      S = w2New("qg", { i: -3, nm: Q.n, lk: { em: G.e, col: G.col } }, 12),
      A = (o) => w2Add(S, Object.assign({ ac: "deco" }, o)),
      pos = [
        [1, 4],
        [8, 5],
        [2, 9],
        [8, 9],
      ];
    S.gk = k;
    S.G = G;
    S.Q = Q;
    S.kd = "qg";
    S.th = Object.assign({}, th);
    S.ti = `${G.e} QG ${rvDe(G.n)}`;
    S.su = `📍 ${Q.z} · às escondidas`;
    S.door = [4, 5];
    S.nt = true;
    S.sus = 0;
    w2Mat(S);
    /* escritório do chefe e armazém */
    w2WH(S, 3, 6, 9, { gap: [7], lb: "CHEFE" });
    w2WV(S, 6, 0, 2);
    w2FZ(S, 6, 0, 9, 2, "alcatifa", "#3a1d24", "#331a20");
    w2WZ(S, 6, 9, "#3a2a24", "madeira");
    A({ x: 8, y: 0, w: 2, h: 1, hz: 14, dr: w2dSecr, c1: "#6b4a2a", ic: "💼", nm: "Secretária do chefe", fala: "Papéis com nomes de polícias. Melhor não tocar." });
    A({ x: 6, y: 0, hz: 22, dr: w2dCofre, nm: "Cofre do chefe", fala: "Fica para o assalto, com a equipa." });
    A({ x: 0, y: 0, w: 2, h: 1, hz: 30, dr: w2dPrat, c1: "#5a4a3a", ic: th.cx, it: th.cx, nm: "Estante", fala: "Mercadoria da gangue." });
    A({ x: 3, y: 0, w: 2, h: 1, hz: 24, dr: w2dCx, c1: "#8a6b45", c2: "#5a4430", ic: th.cx.slice(0, 2), nm: "Caixotes", fala: "Não faças barulho." });
    /* pilhas de caixotes para te esconderes */
    [
      [3, 5, 2],
      [6, 7, 1],
      [4, 8, 1],
      [0, 7, 1],
      [6, 10, 1],
    ].forEach(([x, y, w]) => A({ x, y, w, h: 1, hz: 26, dr: w2dCx, c1: "#8a6b45", c2: "#5a4430", ic: [th.cx[(x + y) % th.cx.length]], nm: "Caixotes", fala: "Bom sítio para me esconder." }));
    /* as quatro defesas */
    S.df = Q.df.map(([key, e, n, d], q) => {
      const on = qgOn(k, key),
        o = w2Add(S, {
          id: "df-" + key,
          x: pos[q][0],
          y: pos[q][1],
          hz: 16,
          dr: w2dCx,
          c1: on ? "#2b2f36" : "#555",
          c2: on ? "#111" : "#333",
          ic: [on ? e : "✖️"],
          ac: "df:" + key,
          nm: n,
          bd: () => (qgOn(k, key) ? "💣" : "✅"),
        });
      return { key, e, n, d, o, tp: w2QgTipo(key) };
    });
    /* quem vigia: dois guardas de lanterna, o chefe e, conforme as defesas, câmara, cão ou vigia */
    S.wt = [];
    const gd = (o) => {
      const ch = w2Ch(Object.assign({ k: "gd", sp: 1.25, lk: Object.assign(w2LookR(o.sd || 3), { o: th.gd, a: ["shades"] }), nm: "Guarda", ro: "Ronda com lanterna", dir: true, ai: w2AiRonda }, o));
      S.ch.push(ch);
      S.wt.push({ ch, r: o.r || 2.8, a: o.a || 50, tp: "luz" });
      return ch;
    };
    gd({ x: 1, y: 3, d: 2, rt: [[1, 3], [5, 3], [5, 6], [1, 6]], sd: 11 });
    gd({ x: 9, y: 8, d: 1, rt: [[9, 8], [5, 10], [3, 10], [7, 8]], sd: 23 });
    const boss = rvBoss(k);
    S.ch.push(
      (S.boss = w2Ch({ k: "boss", x: 8, y: 1, d: 0, lk: boss ? w2LookC(boss) : w2LookR(5), nm: boss && cnt[boss.i] ? boss.nm : "O chefe", ro: "Chefe da gangue", c: boss && cnt[boss.i] ? boss : null, dir: true, ai: () => {} })),
    );
    S.wt.push({ ch: S.boss, r: 2.3, a: 60, tp: "luz" });
    S.df.forEach((f, q) => {
      if (!qgOn(k, f.key) || !f.tp) return;
      if (f.tp === "cam") S.wt.push({ cam: { x: 9.3, y: 3.2 + q * 0.1, a0: 180, sw: 55, sp: 0.55 + q * 0.07 }, r: 4.4, a: 22, tp: "cam", df: f.key });
      else if (f.tp === "vig") gd({ x: 2, y: 1, d: 0, rt: [[2, 1], [2, 2]], sd: 37, r: 4.2, a: 40, ro: "Vigia", df: f.key });
      else if (f.tp === "gd") gd({ x: 3, y: 7, d: 1, rt: [[3, 7], [3, 6]], sd: 41, r: 3, ro: f.n, df: f.key });
      else if (f.tp === "cao") {
        const c = w2Cao({ x: 7, y: 6, d: 1, col: "#2a2320", nm: f.n, ro: "Cheira-te à distância", dir: true, ai: w2AiRonda, rt: [[7, 6], [9, 6], [9, 10], [7, 10]], sp: 1.6 });
        S.ch.push(c);
        S.wt.push({ ch: c, r: 1.9, a: 180, tp: "faro", df: f.key });
      }
    });
    S.wt.forEach((w) => {
      if (w.ch && !w.df) w.df = w.ch.df;
    });
    [
      [1, 1],
      [4, 1],
      [8, 1],
      [2, 5],
      [7, 5],
      [2, 9],
      [7, 9],
    ].forEach(([x, y]) => w2Lamp(S, x, y, 80, "200,220,255"));
    let me;
    if (de === "fica") me = w2Me(4, 11);
    else {
      me = w2Me(4.5, S.H + 0.6);
      me.p = [[4, S.H - 1]];
      me.d = 3;
    }
    me.sp = 3.2;
    S.me = me;
    S.ch.push(me);
    S.pick = (t) => {
      if (S.caught) return true;
      if (S.me.sab) w2QgSabStop(S);
      return false;
    };
    S.tick = (dt) => w2QgTick(S, dt);
    S.glow = (x, t) => w2QgGlow(S, x, t);
    S.home = () => w2HomeQg(S);
    S.info = (o) => w2InfoQg(S, o);
    S.act = (o) => w2ActQg(S, o);
    S.btn = (a) => w2BtnQg(S, a);
    S.live = (q) => (q === "sab" ? (S.me.sab ? `💣 A sabotar… ${Math.min(99, Math.round(((W2.t - S.me.sab.t0) / S.me.sab.d) * 100))}%` : "") : null);
    return S;
  }
  /* ronda: anda de ponto em ponto e para um bocadinho em cada um */
  function w2AiRonda(ch, dt) {
    ch.wt -= dt;
    if (ch.wt > 0 || !ch.rt || !ch.rt.length) return;
    ch.ri = ((ch.ri || 0) + 1) % ch.rt.length;
    const [tx, ty] = ch.rt[ch.ri];
    if (!w2Walk(ch, tx, ty)) {
      ch.wt = 1;
      return;
    }
    ch.arr = (c) => {
      c.wt = 1.2 + Math.random() * 1.6;
    };
  }
  function w2QgWAng(w, t) {
    if (w.cam) return w.cam.a0 + Math.sin(t * w.cam.sp) * w.cam.sw;
    return [90, 180, 0, -90][w.ch.d] ?? 90;
  }
  function w2QgWPos(w) {
    return w.cam ? [w.cam.x, w.cam.y] : [w.ch.x, w.ch.y];
  }
  function w2QgOn(S, w) {
    if (w.df && !qgOn(S.gk, w.df)) return false;
    if (w.ch && w.ch.zz) return false;
    return true;
  }
  /* linha de vista: amostras ao longo do segmento; um objeto sólido ou uma parede tapa */
  function w2QgVe(S, ax, ay, bx, by) {
    const n = Math.ceil(Math.hypot(bx - ax, by - ay) / 0.25);
    let px = Math.round(ax),
      py = Math.round(ay);
    for (let q = 1; q < n; q++) {
      const x = Math.round(ax + ((bx - ax) * q) / n),
        y = Math.round(ay + ((by - ay) * q) / n);
      if (x === px && y === py) continue;
      if (x === Math.round(bx) && y === Math.round(by)) return true;
      if (x < 0 || y < 0 || x >= S.W || y >= S.H || S.blk[y * S.W + x]) return false;
      if (Math.abs(x - px) + Math.abs(y - py) === 1 && !w2Edge(S, px, py, x, y)) return false;
      if (Math.abs(x - px) === 1 && Math.abs(y - py) === 1 && !(w2Edge(S, px, py, x, py) && w2Edge(S, x, py, x, y)) && !(w2Edge(S, px, py, px, y) && w2Edge(S, px, y, x, y))) return false;
      px = x;
      py = y;
    }
    return true;
  }
  function w2QgSees(S, w, t) {
    if (!w2QgOn(S, w)) return false;
    const me = S.me,
      [wx, wy] = w2QgWPos(w),
      dx = me.x - wx,
      dy = me.y - wy,
      ds = Math.hypot(dx, dy);
    if (ds > w.r || ds < 0.05) return ds < 0.05;
    if (w.a < 180) {
      let df = (Math.atan2(dy, dx) * 180) / Math.PI - w2QgWAng(w, t);
      df = ((((df + 180) % 360) + 360) % 360) - 180;
      if (Math.abs(df) > w.a) return false;
    }
    return w2QgVe(S, wx, wy, me.x, me.y);
  }
  function w2QgTick(S, dt) {
    if (S.caught) return;
    const t = W2.t,
      me = S.me;
    let seen = 0;
    for (const w of S.wt) {
      w.see = w2QgSees(S, w, t);
      if (w.see) seen = Math.max(seen, 1 - Math.hypot(me.x - w2QgWPos(w)[0], me.y - w2QgWPos(w)[1]) / (w.r + 0.5));
    }
    if (me.y > S.H - 1.2 && !me.sab) seen = 0;
    S.sus = Math.max(0, Math.min(1, S.sus + (seen ? (0.45 + seen * 1.1) * dt : -0.35 * dt)));
    if (seen && !S.seenSay) {
      S.seenSay = 1;
      const w = S.wt.find((q) => q.see && q.ch);
      if (w) w2Say(w.ch, w.tp === "faro" ? "Grrr…" : "Quem está aí?", 1.6);
      hapt("leve");
    }
    if (!seen) S.seenSay = 0;
    if (me.sab) {
      if (me.p.length) w2QgSabStop(S);
      else if (t - me.sab.t0 >= me.sab.d) w2QgSabOk(S);
    }
    w2QgSusBar(S);
    if (S.sus >= 1) w2QgCaught(S);
  }
  function w2QgSusBar(S) {
    const b = document.querySelector("#w2P .w2susb");
    if (!b) return;
    const s = b.firstElementChild,
      w = Math.round(S.sus * 100) + "%";
    if (s && s.style.width !== w) s.style.width = w;
    b.classList.toggle("hot", S.sus > 0.6);
  }
  function w2QgSab(S, f) {
    const me = S.me;
    me.sab = { f, t0: W2.t, d: 2.4 };
    me.wk = true;
    w2Say(me, "Shhh…", 1.4);
    w2Info(f.o);
  }
  function w2QgSabStop(S) {
    const me = S.me;
    if (!me.sab) return;
    me.sab = null;
    me.wk = false;
    w2Home();
  }
  function w2QgSabOk(S) {
    const me = S.me,
      f = me.sab.f,
      k = S.gk;
    me.sab = null;
    me.wk = false;
    const Z = qgS(k);
    Z.sab[f.key] = 1;
    ST.qgsb = (ST.qgsb || 0) + 1;
    save();
    sfx("lock");
    hapt("medio");
    w2Pop(w2X(f.o.x) + 16, w2Y(f.o.y) - 20, "💣 " + f.n, "#ffd166");
    const left = S.Q.df.filter(([key]) => qgOn(k, key)).length;
    toast(left ? `💣 ${f.n}: sabotada sem pagar. Faltam ${left}.` : "💣 Todas as defesas em baixo! Sai e volta com a equipa para o assalto.", "ok");
    f.o.c1 = "#555";
    f.o.c2 = "#333";
    f.o.ic = ["✖️"];
    f.o.spr = null;
    S.wt.forEach((w) => {
      if (w.df === f.key && w.ch) {
        w.ch.zz = true;
        w.ch.ai = () => {};
        w.ch.p = [];
      }
    });
    w2Home();
  }
  function w2QgCaught(S) {
    if (S.caught) return;
    S.caught = 1;
    W2.busy = 1;
    const me = S.me,
      k = S.gk;
    me.p = [];
    me.sab = null;
    me.arr = null;
    w2Say(me, "Ups…", 1.4);
    const w = S.wt.find((q) => q.see && q.ch);
    if (w) w2Say(w.ch, "Apanhei-te! Rua!", 1.6);
    sfx("alarm");
    hapt("forte");
    ST.qgsp = ST.qgsp && typeof ST.qgsp === "object" ? ST.qgsp : {};
    ST.qgsp[k] = Date.now() + 6 * 36e5;
    save();
    w2Pan(`<p class="w2alr">🚨 Foste visto! Os guardas põem-te na rua.</p>`);
    setTimeout(() => {
      W2.busy = 0;
      w2Close();
      toast(`🚨 Apanhado no QG ${rvDe(S.G.n)}. Só voltas a entrar às escondidas daqui a 6 h. As sabotagens que fizeste ficam.`);
      try {
        qgOpen(k);
      } catch (e) {}
    }, 1600);
  }
  function w2QgGlow(S, x, t) {
    for (const w of S.wt) {
      if (!w2QgOn(S, w)) continue;
      const [wx, wy] = w2QgWPos(w),
        cx = w2X(wx) + 16,
        cy = w2Y(wy) + (w.cam ? 0 : 14),
        r = w.r * W2T,
        a = (w2QgWAng(w, t) * Math.PI) / 180,
        h = (Math.min(179, w.a) * Math.PI) / 180,
        col = w.tp === "cam" ? "255,70,70" : w.tp === "faro" ? "255,170,60" : "255,236,150",
        al = w.see ? 0.26 + Math.sin(t * 14) * 0.06 : 0.11;
      const g = x.createRadialGradient(cx, cy, 2, cx, cy, r);
      g.addColorStop(0, `rgba(${col},${al + 0.06})`);
      g.addColorStop(1, `rgba(${col},0)`);
      x.fillStyle = g;
      x.beginPath();
      if (w.a >= 180) x.arc(cx, cy, r, 0, Math.PI * 2);
      else {
        x.moveTo(cx, cy);
        x.arc(cx, cy, r, a - h, a + h);
        x.closePath();
      }
      x.fill();
      if (w.cam) {
        x.fillStyle = "#222";
        w2RR(x, cx - 6, cy - 4, 12, 8, 2);
        x.fill();
        x.fillStyle = Math.sin(t * 6) > 0 ? "#ff3b3b" : "#7a1010";
        x.beginPath();
        x.arc(cx + 3, cy, 1.8, 0, Math.PI * 2);
        x.fill();
      }
    }
    const me = S.me;
    if (me.sab) {
      const p = Math.min(1, (W2.t - me.sab.t0) / me.sab.d),
        px = w2X(me.x) + 16,
        py = w2Y(me.y) - 30;
      x.fillStyle = "rgba(0,0,0,.6)";
      w2RR(x, px - 16, py - 3, 32, 6, 3);
      x.fill();
      x.fillStyle = "#ffd166";
      w2RR(x, px - 15, py - 2, 30 * p, 4, 2);
      x.fill();
    }
    if (S.sus > 0.02) {
      const px = w2X(me.x) + 16,
        py = w2Y(me.y) - (me.sab ? 40 : 30);
      x.globalAlpha = Math.min(1, 0.4 + S.sus);
      w2Em(x, S.sus > 0.6 ? "❗" : "❔", px, py + Math.sin(W2.t * 8) * 1.5, 10);
      x.globalAlpha = 1;
    }
  }
  function w2HomeQg(S) {
    const k = S.gk,
      on = S.Q.df.filter(([key]) => qgOn(k, key)).length;
    return `<div class="w2ph"><span class="w2pe" style="--bc:${S.G.col}">${S.G.e}</span><div><b>${esc(S.Q.n)}</b><small>🛡️ ${on}/4 defesas ativas · ⚔️ assalto em 5 rounds</small></div></div>
<p class="w2qgs"><span>👁️</span><span class="w2susb"><s style="width:${Math.round(S.sus * 100)}%"></s></span><b data-w2v="sab"></b></p>
${(ST.qgsb || 0) < 2 ? `<p class="w2hint">Anda pelas sombras, longe das lanternas e das câmaras, até às defesas marcadas com 💣. Ao chegar sabotas sem pagar. Se o olho encher, és apanhado.</p>` : ""}
<div class="w2pb w2bsr">${S.df.map((f) => `<button class="bb ${qgOn(k, f.key) ? "" : "col"}" data-w2a="ir:df-${f.key}" aria-label="${esc(f.n)}">${f.e}<small>${qgOn(k, f.key) ? "ativa" : "✅"}</small></button>`).join("")}</div>
<div class="w2pb"><button class="bb ${on ? "" : "col"}" data-w2a="assalto">⚔️ Ir buscar a equipa</button></div>`;
  }
  function w2InfoQg(S, o) {
    const k = S.gk;
    if (o.k === "boss") return `<div class="w2ph"><span class="w2pc">${o.c ? pic(o.c) : `<span class="w2pe">${S.G.e}</span>`}</span><div><b>${esc(o.nm)}</b><small>Está no escritório. Se te vir, acabou-se.</small></div></div>`;
    if (o.k === "gd" || o.k === "cao") return `<div class="w2ph"><span class="w2pe">${o.k === "cao" ? "🐕" : "🔦"}</span><div><b>${esc(o.ro === "Ronda com lanterna" ? "Guarda" : o.nm)}</b><small>${o.zz ? "💤 Fora de combate: sabotaste-o." : o.k === "cao" ? "Cheira-te se passares perto." : "Vê o que está à frente da lanterna."}</small></div></div>`;
    if (o.k) return w2InfoCh(o);
    if (o.ac && o.ac.startsWith("df:")) {
      const f = S.df.find((q) => q.key === o.ac.slice(3));
      if (!f) return "";
      return `<p class="w2pt">${f.e} ${esc(f.n)}</p><p class="w2hint">${esc(f.d)}</p><p class="w2hint">${qgOn(k, f.key) ? (S.me.sab && S.me.sab.f === f ? `<b data-w2v="sab">💣 A sabotar…</b> Não te mexas.` : "💣 Vai até lá: ao chegar sabotas sem pagar (demora 2 segundos).") : "✅ Já está sabotada. Fica assim até ao assalto."}</p>`;
    }
    return `<p class="w2pt">${esc(o.nm || "")}</p>`;
  }
  function w2ActQg(S, o) {
    if (S.caught) return;
    if (o.ac && o.ac.startsWith("df:")) {
      const f = S.df.find((q) => q.key === o.ac.slice(3));
      if (f && qgOn(S.gk, f.key) && !S.me.sab) return w2QgSab(S, f);
      return w2Info(o);
    }
    if (o.k === "boss") return w2Info(o);
    if (o.fala) w2Say(S.me, o.fala, 2.4);
    return w2Info(o);
  }
  function w2BtnQg(S, a) {
    if (a.startsWith("ir:")) {
      const o = S.objs.find((q) => q.id === a.slice(3));
      if (o) w2Pick(o);
      return;
    }
    if (a === "assalto") {
      const k = S.gk;
      w2Close();
      QGM = k;
      return qgOpen(k);
    }
    if (a === "eu") return w2EuPan();
    if (a.startsWith("eu:")) return w2EuSet(+a.slice(3));
  }

  /* ================= A ESQUADRA (Modo Lei) ================= */
  function w2Esq(de) {
    const S = w2New("esq", { i: -4, nm: "Esquadra", lk: { em: "🚓", col: "#3d4fb5" } }, 12),
      A = (o) => w2Add(S, Object.assign({ ac: "deco" }, o)),
      ag = fqHave("psi"),
      rk = leiRank();
    S.kd = "esq";
    S.th = { fl: "mosaico", f1: "#d9dde3", f2: "#ccd1d8", wl: "#dfe6ee", wb: "#3d4fb5", dark: 0.06 };
    S.fq = "psi";
    S.ti = "🚓 Esquadra da PSI";
    S.su = leiOn() ? `📍 Aliados · ${LRANK[rk][1]}` : `📍 Aliados · ${ag.length} de ${fqCards("psi").length} cartas`;
    S.door = [4, 5];
    S.fach = true;
    w2Mat(S);
    /* gabinete do comandante */
    w2WH(S, 3, 0, 2, { gap: [2], lb: "COMANDO" });
    w2WV(S, 3, 0, 2);
    w2FZ(S, 0, 0, 2, 2, "alcatifa", "#1c2a4a", "#192642");
    w2WZ(S, 0, 2, "#7a5a3c", "madeira");
    A({ x: 0, y: 1, w: 2, h: 1, hz: 14, dr: w2dSecr, c1: "#5b3a22", ic: "🎖️", ac: "rank", nm: "Secretária do comandante", at: [[0, 2], [1, 2]] });
    S.wall.push({ t: "quadro", x: 0, w: 2, ic: "🇵🇹", c: "#1c2a4a" });
    /* central de ocorrências */
    const C = LE.c,
      left = Math.max(0, 3 - (LE.n || 0));
    S.wall.push({ t: "painel", x: 3, w: 4, L: C ? [`EM CURSO: ${String(C.cr).toUpperCase().slice(0, 14)}`, `LOCAL: ${String(C.pl).toUpperCase().slice(0, 16)}`, `DIFICULDADE ${"*".repeat(C.diff)}`] : [`CASOS HOJE: ${left}/3`, `FECHADOS: ${LE.ok || 0}`, left ? "AGUARDA AGENTES" : "TURNO TERMINADO"] });
    w2Add(S, { id: "central", x: 3, y: 0, w: 4, h: 1, st: true, hz: 50, tp: 0, dr: () => {}, ac: "cases", nm: "Central de ocorrências", at: [[4, 1], [5, 1], [3, 1], [6, 1]], bd: () => (LE.c ? "🚨" : Math.max(0, 3 - (LE.n || 0)) ? "📂 " + Math.max(0, 3 - (LE.n || 0)) : "") });
    A({ x: 4, y: 0, w: 2, h: 1, hz: 12, dr: w2dCx, c1: "#e9edf1", c2: "#5d7a96", ic: ["📞", "🖥️"], nm: "Atendimento do 112", fala: "Central, escuto." });
    /* sala de provas */
    w2WH(S, 3, 7, 9, { gap: [7], lb: "PROVAS" });
    w2WV(S, 7, 0, 2);
    w2FZ(S, 7, 0, 9, 2, "borracha", "#3b404b", "#353a44");
    A({ id: "provas", x: 8, y: 0, w: 2, h: 1, hz: 30, dr: w2dCacifo, ac: "provas", nm: "Cacifos das provas", at: [[8, 1], [9, 1]] });
    A({ x: 9, y: 2, hz: 16, dr: w2dCx, c1: "#c8a165", c2: "#9a7444", ic: ["🧾"], nm: "Caixas de provas", fala: "Cada caixa é um caso fechado." });
    /* secretárias dos agentes */
    const ds = [
      [1, 4],
      [6, 4],
      [1, 7],
      [6, 7],
    ];
    ds.forEach(([x, y]) => A({ x, y, w: 2, h: 1, hz: 14, dr: w2dSecr, c1: "#8a6a4a", ic: "📁", scr: true, nm: "Secretária", fala: "Relatórios em atraso. Como sempre." }));
    ag.slice(0, 4).forEach((c, q) => {
      const [x, y] = ds[q];
      S.ch.push(w2Ch({ k: "ag", x: x + (q % 2 ? 0 : 1), y: y + 1, d: 3, hx: x + (q % 2 ? 0 : 1), hy: y + 1, hd: 3, lk: w2LookC(c), nm: c.nm, ro: c.role, c, sp: 1.3, ai: w2AiStaff, zone: [x, y + 1, x + 1, y + 1] }));
    });
    /* os restantes agentes da PSI: no gabinete, na central e à porta das celas */
    [
      [1, 2, 3, [0, 2, 2, 2]],
      [5, 1, 3, [3, 1, 6, 1]],
      [6, 9, 0, [5, 9, 6, 10]],
    ].forEach(([x, y, d, z], q) => {
      const c = ag[4 + q];
      if (c) S.ch.push(w2Ch({ k: "ag", x, y, d, hx: x, hy: y, hd: d, lk: w2LookC(c), nm: c.nm, ro: c.role, c, sp: 1.2, ai: w2AiStaff, zone: z }));
    });
    /* celas */
    w2WV(S, 7, 8, 11);
    w2WH(S, 8, 7, 9, { lb: "CELAS" });
    w2FZ(S, 7, 8, 9, 11, "cimento", "#6f6a62", "#67625b");
    A({ x: 7, y: 8, w: 3, h: 4, st: true, dr: w2dGrade, ac: "" });
    const np = Math.min(3, Math.floor((LE.ok || 0) / 2));
    for (let q = 0; q < np; q++) S.ch.push(w2Ch({ k: "pr", x: 8 + (q % 2), y: 9 + q, d: q % 4, lk: Object.assign(w2LookR(q * 13 + (LE.ok || 0)), { o: "#e67e22" }), nm: "Detido", ro: "Apanhado num dos teus casos", dir: true, ai: w2AiStaff, zone: [7, 9, 9, 11] }));
    /* atendimento ao público e café */
    A({ x: 0, y: 9, w: 2, h: 1, hz: 17, dr: w2dCx, c1: "#3d4fb5", c2: "#1c2565", fd: "painel", ic: ["", "🛎️"], nm: "Balcão de atendimento", fala: "Queixas, perdidos e achados." });
    A({ x: 0, y: 11, hz: 22, dr: w2dCx, c1: "#2b2f36", c2: "#111", ic: ["☕"], nm: "Máquina do café", fala: "O café da esquadra. Só para os fortes." });
    A({ x: 5, y: 9, dr: w2dPlanta, c1: "#2f7d32", nm: "Planta", fala: "Até a planta tem cadastro." });
    S.ch.push(w2Ch({ k: "rc", x: 1, y: 8, d: 0, hx: 1, hy: 8, hd: 0, lk: Object.assign(w2LookR(77), { o: "#3d4fb5" }), nm: "Agente de serviço", ro: "Atendimento ao público", ai: w2AiStaff }));
    [
      [1, 1],
      [5, 1],
      [8, 1],
      [2, 5],
      [7, 5],
      [3, 9],
      [8, 10],
    ].forEach(([x, y]) => w2Lamp(S, x, y, 110, "235,245,255"));
    let me;
    if (de === "fica") me = w2Me(4, 10);
    else {
      me = w2Me(4.5, S.H + 0.6);
      me.p = [
        [4, S.H - 1],
        [4, 10],
      ];
      me.d = 3;
    }
    S.me = me;
    S.ch.push(me);
    S.glow = (x, t) => w2GlowStd(S, x, t);
    S.home = () => w2HomeEsq(S);
    S.info = (o) => w2InfoEsq(S, o);
    S.act = (o) => w2ActEsq(S, o);
    S.btn = (a) => w2BtnEsq(S, a);
    return S;
  }
  function w2HomeEsq(S) {
    /* 16.5: sem Modo Lei, a esquadra mostra só quem lá trabalha (as cartas da PSI) */
    if (!leiOn()) return w2HomeFq(S) + `<p class="w2hint">Com 3 cartas da polícia (PSI, GNI ou PJI) abres o Modo Lei e os casos da central.</p>`;
    return w2HomeEsq0(S) + `<p class="w2pt">🚓 Cartas da PSI · ${fqHave("psi").length} de ${fqCards("psi").length}</p>${fqListHTML("psi", 1)}${vkHomeBtn("psi")}`;
  }
  function w2HomeEsq0(S) {
    const rk = leiRank(),
      nx = LRANK[rk + 1],
      left = Math.max(0, 3 - (LE.n || 0));
    return `<div class="w2ph"><span class="w2pe" style="--bc:#3d4fb5">🎖️</span><div><b>${esc(LRANK[rk][1])}</b><small>${LE.xp || 0} pontos${nx ? ` · faltam ${nx[0] - (LE.xp || 0)} para ${esc(nx[1])}` : " · posto máximo"} · ✅ ${LE.ok || 0} casos fechados</small></div></div>
<div class="w2st"><span>📂 Casos hoje <b>${left}/3</b></span><span>👮 Agentes <b>${leiCards().length}</b></span>${LE.c ? `<span>🚨 <b>Caso em curso</b></span>` : ""}</div>
${(ST.w2n || 0) < 6 ? `<p class="w2hint">Na <b>central de ocorrências</b> abres um caso novo. Os teus agentes estão nas secretárias.</p>` : ""}
<div class="w2pb"><button class="bb col" data-w2a="casos">${LE.c ? "🚨 Continuar o caso" : "📂 Abrir um caso"}</button></div><div class="w2pb w2pb2"><button class="bb" data-w2a="efet">👮 Efetivos</button><button class="bb" data-w2a="piq">🚨 Piquete</button></div>`;
  }
  function w2InfoEsq(S, o) {
    if (o.k === "ag") return fqInfoCard(o);
    if (o.k === "pr") return `<div class="w2ph"><span class="w2pe">⛓️</span><div><b>Detido</b><small>${esc(o.ro)}. Tens ${LE.ok || 0} casos fechados.</small></div></div>`;
    if (o.k) return w2InfoCh(o);
    if (o.ac === "cases" && !leiOn()) return `<p class="w2pt">📂 Central de ocorrências</p><p class="w2hint">Os casos abrem-se no Modo Lei: junta 3 cartas da polícia.</p>`;
    if (o.ac === "cases") return `<p class="w2pt">📂 Central de ocorrências</p><p class="w2hint">${LE.c ? `Caso em curso: ${esc(LE.c.cr)} em ${esc(LE.c.pl)}.` : `Hoje ainda há ${Math.max(0, 3 - (LE.n || 0))} de 3 casos para abrir.`}</p><div class="w2pb"><button class="bb col" data-w2a="casos">${LE.c ? "🚨 Continuar" : "📂 Abrir um caso"}</button></div>`;
    if (o.ac === "provas") return `<p class="w2pt">🧾 Sala de provas</p><p class="w2hint">✅ ${LE.ok || 0} casos fechados · ❌ ${LE.fail || 0} que escaparam.</p>`;
    if (o.ac === "rank") return `<p class="w2pt">🎖️ ${esc(LRANK[leiRank()][1])}</p><p class="w2hint">Fecha casos para subires de posto. Os postos novos dão estilos de carta (Patrulha, Néon).</p>`;
    return `<p class="w2pt">${esc(o.nm || "")}</p>`;
  }
  function w2ActEsq(S, o) {
    if (o.k === "ag") {
      w2Say(o, w2Rnd(["Às ordens!", "Mais um relatório e vou à rua.", "A Família Venera não nos escapa.", "Café? Já vou no terceiro."]), 2.6);
      return w2Info(o);
    }
    if (o.k === "pr") {
      w2Say(o, w2Rnd(["Eu sou inocente!", "Quero o meu advogado.", "Isto foi tudo um mal-entendido."]), 2.4);
      return w2Info(o);
    }
    if (o.k === "rc") {
      w2Say(o, w2Rnd(["Bom dia. Vem apresentar queixa?", "Senha número 47!", "Aguarde, por favor."]), 2.4);
      return w2Info(o);
    }
    if (o.k) return w2Info(o);
    if (o.fala) w2Say(S.me, o.fala, 2.4);
    return w2Info(o);
  }
  function w2BtnEsq(S, a) {
    if (a.startsWith("ir:")) {
      const o = S.objs.find((q) => q.id === a.slice(3));
      if (o) w2Pick(o);
      return;
    }
    const ps = (s, cb) => {
      w2Close();
      go("policia");
      setTimeout(() => {
        psSet(s);
        if (cb) cb();
      }, 80);
    };
    if (a === "casos")
      return ps("ops", () => {
        const b = document.querySelector("[data-opnew]");
        if (b && !LE.c) b.click();
      });
    if (a.startsWith("carta:")) return fqView(+a.slice(6));
    if (a === "gar") return vkGo("psi");
    if (a === "efet") return ps("efetivos");
    if (a === "piq") return ps("piquete");
    if (a === "eu") return w2EuPan();
    if (a.startsWith("eu:")) return w2EuSet(+a.slice(3));
  }

  /* ---------- entradas ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-w2go]");
    if (!t) return;
    e.preventDefault();
    sfx("click");
    w2Go(t.dataset.w2go);
  });
