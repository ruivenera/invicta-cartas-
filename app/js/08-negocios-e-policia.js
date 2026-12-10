  /* ================= Invicta 6.0: dinheiro, negócios, polícia ================= */
  const WDEC = 6 * 3.6e6;
  function canPay(v) {
    return sujo >= v || euros >= v;
  }
  function pay(v) {
    if (sujo >= v) {
      sujo -= v;
      return "sujo";
    }
    if (euros >= v) {
      euros -= v;
      return "limpo";
    }
    return false;
  }
  function wUp(v) {
    const p = wanted,
      n = Math.max(0, Math.min(6, v));
    WT = Date.now();
    if (n >= 6 && p < 6) setTimeout(armyOn, 900);
    return n;
  }
  /* gerentes */
  function mgrC(c) {
    const b = BX[c.i];
    return b && b.m != null && cnt[b.m] ? D[b.m] : null;
  }
  function mgrS(c, k) {
    const m = mgrC(c);
    return m ? est(m)[k] : 0;
  }
  function mgrMult(c) {
    const m = mgrC(c);
    if (!m) return 1;
    const e = est(m);
    return 1 + ((e[0] + e[3]) / 2) * 0.03;
  }
  function mgrOf(ci) {
    for (const k in BX) {
      if (BX[k] && BX[k].m === ci && biz[k]) return D[+k];
    }
    return null;
  }
  /* lavagem */
  function lavCap(c) {
    return Math.round(c.bz.inc * (c.lk.lav ? 3 : 1.5) * (1 + 0.1 * (lvl(c) - 1)) * cvM(c, "l"));
  }
  function lavT(c) {
    const b = (BX[c.i] = BX[c.i] || {});
    if (!b.lv) b.lv = biz[c.i] || Date.now();
    return Math.max(b.lv, Date.now() - HMAX * 3.6e6);
  }
  function lavAvail(c) {
    if (!biz[c.i]) return 0;
    return Math.floor(Math.min(HMAX, (Date.now() - lavT(c)) / 3.6e6) * lavCap(c));
  }
  function lavFee(c) {
    return Math.max(
      3,
      25 - 2 * ((BS.lv || {}).lab || 0) - Math.round(c.st[3] / 2) - (lvl(c) - 1) - Math.round(mgrS(c, 3) / 2) - (c.lk.lav ? 8 : 0),
    );
  }
  function lavAll() {
    return BIZ.reduce((a, c) => a + lavAvail(c), 0);
  }
  function launder(i) {
    let list = (i == null ? BIZ.filter((c) => biz[c.i]) : [D[i]]).sort((a, b) => lavFee(a) - lavFee(b)),
      tot = 0,
      net = 0;
    if (sujo < 1) {
      toast("Não tens dinheiro sujo para lavar.");
      return;
    }
    for (const c of list) {
      if (sujo < 1) break;
      const a = Math.min(Math.floor(sujo), lavAvail(c));
      if (a < 1) continue;
      const n = Math.round(a * (1 - lavFee(c) / 100));
      const t0 = lavT(c);
      sujo -= a;
      euros += n;
      tot += a;
      net += n;
      const b = (BX[c.i] = BX[c.i] || {});
      b.lv = t0 + (a / lavCap(c)) * 3.6e6;
    }
    if (!tot) {
      toast(
        BIZ.some((c) => biz[c.i])
          ? "Os teus negócios ainda não têm capacidade de lavagem. Volta daqui a umas horas."
          : "Precisas de um negócio para lavar dinheiro. Ou usa a lavandaria do primo, na loja.",
      );
      return;
    }
    ST.lav = (ST.lav || 0) + tot;
    mEv("lavar", tot);
    save();
    hud();
    zone();
    ach();
    polUI();
    sfx("coin");
    toast(`🧺 Lavaste ${eur(tot)} sujos. Ficaram ${eur(net)} limpos.`, "ok");
    if ($("dBiz").open && bzCur > -1 && !bzMode) bizDlg(bzCur);
  }
  function primo() {
    const v = Math.floor(sujo);
    if (v < 1) {
      toast("Não tens dinheiro sujo para lavar.");
      return;
    }
    const n = Math.round(v * 0.65);
    sujo -= v;
    euros += n;
    POL.pj = Math.min(100, POL.pj + 5);
    ST.lav = (ST.lav || 0) + v;
    mEv("lavar", v);
    save();
    hud();
    shop();
    ach();
    polUI();
    sfx("coin");
    toast(`🧺 O primo lavou ${eur(v)} e ficou com 35%. Recebeste ${eur(n)} limpos. A Judiciária reparou (+5%).`, "ok");
    if (POL.pj >= 100) raid();
  }
  /* operações ilegais */
  function opOn(c) {
    const b = BX[c.i];
    return !!(b && b.op && biz[c.i] && !(b.off > Date.now()) && !(b.pz > Date.now()) && !PR.on);
  }
  function opInc(c) {
    const b = BX[c.i];
    if (!b || !b.op || !OPT[b.op]) return 0;
    return opCalc(c, b.op, b.ch, b.rt).inc;
  }
  function opHeat(c) {
    const b = BX[c.i];
    return b && b.op && OPT[b.op] ? opCalc(c, b.op, b.ch, b.rt).heat : 0;
  }
  function opPend(c) {
    if (!opOn(c)) return 0;
    const b = BX[c.i],
      now = Date.now(),
      t0 = b.ot || now,
      h = Math.min(stkH(), (now - t0) / 3.6e6),
      inc = opInc(c);
    /* Invicta 16.2: uma máquina encravada produz a metade até a arranjares */
    if (!cvJam(c)) return h * inc;
    const hj = Math.max(0, Math.min(h, (b.jt - t0) / 3.6e6));
    return hj * inc + (h - hj) * inc * 0.5;
  }
  function opAll() {
    return BIZ.reduce((a, c) => a + opPend(c), 0);
  }
  function opSet(ci, k) {
    const c = D[ci];
    if (!biz[ci]) return;
    const b = (BX[ci] = BX[ci] || {});
    if (!k) {
      delete b.op;
      delete b.ot;
      delete b.off;
      delete b.ch;
      delete b.rt;
      OPW = null;
      save();
      hud();
      zone();
      polUI();
      toast(`${c.lk.em} A cave do ${c.nm} voltou a ser só uma cave.`);
      bizDlg(ci);
      return;
    }
    const o = OPT[k];
    if (rank() < o.rk) {
      toast(`🔒 Precisas de ser ${RANKS[o.rk][1]} para montar isto.`);
      return;
    }
    if (euros < o.cost) {
      toast(`Precisas de ${eur(o.cost)} limpos para montar a operação.`);
      return;
    }
    euros -= o.cost;
    b.op = k;
    b.ot = Date.now();
    delete b.off;
    save();
    hud();
    zone();
    ach();
    polUI();
    sfx("lock");
    toast(`${o.n} montado na cave do ${c.nm}. Rende ${eur(opInc(c))} sujos por hora.`, "ok");
    bizDlg(ci);
  }
  /* polícia */
  function polTick() {
    const now = Date.now();
    if (!POL.t) POL.t = now;
    const dt = Math.max(0, (now - POL.t) / 3.6e6);
    POL.t = now;
    const opsH = BIZ.filter((c) => opOn(c)).reduce((a, c) => a + opHeat(c), 0),
      law = cnt[BEA] ? 0.85 : 1,
      sjH = sujo > 40000 ? Math.min(2.5, (sujo - 40000) / 60000) : 0;
    POL.pj = Math.max(0, Math.min(100, POL.pj + opsH * law * (mhToday().pj || 1) * Math.min(dt, HMAX) + sjH * Math.min(dt, 24) - 1.5 * dt));
    POL.psi = Math.max(0, POL.psi - 5 * dt);
    POL.gni = Math.max(0, POL.gni - 5 * dt);
    if (wanted > 0) {
      if (!WT) WT = now;
      let d = 0;
      while (wanted > 0 && now - WT >= WDEC) {
        wanted--;
        WT += WDEC;
        d++;
      }
      if (d) {
        toast(`⏳ O tempo passou e a polícia acalmou: −${d} estrela${d > 1 ? "s" : ""}.`);
      }
    } else WT = 0;
    if (POL.pj >= 99.5 && !OP && !document.querySelector("dialog[open]")) raid();
    else save();
  }
  function raid() {
    const lost = Math.round(sujo * 0.5 * (1 - 0.25 * ((BS.lv || {}).cof || 0)) * (dogBase() ? Math.max(0.6, 1 - 0.03 * est(dogBase())[1]) : 1)),
      until = Date.now() + 12 * 3.6e6;
    let n = 0;
    sujo -= lost;
    BIZ.forEach((c) => {
      const b = BX[c.i];
      if (b && b.op && biz[c.i]) {
        const u2 = Date.now() + 12 * 3.6e6 * cvM(c, "rs");
        b.off = u2;
        b.ot = u2;
        n++;
      }
    });
    POL.pj = 40;
    wanted = wUp(wanted + 1);
    maxW = Math.max(maxW, wanted);
    save();
    hud();
    zone();
    golpes();
    polUI();
    ficha();
    polDlg(
      "raid",
      `A Judiciária entrou de madrugada no esconderijo${n ? ` e em ${n} cave${n > 1 ? "s" : ""} dos teus negócios` : ""}. Levaram ${eur(lost)} em dinheiro sujo${n ? " e as operações ilegais ficam fechadas durante 12 horas" : ""}. Mais uma estrela de procurado.`,
    );
  }
  function armyOn() {
    maxW = Math.max(maxW, 6);
    save();
    hud();
    golpes();
    polUI();
    ach();
    polDlg(
      "army",
      "Seis estrelas. O Coronel Brito pôs blindados nas pontes e um helicóptero por cima da Baixa. Até as estrelas baixarem, os golpes ficam muito mais difíceis e ninguém aceita subornos.",
    );
  }
  function polDlg(kind, msg) {
    const d = $("dPol");
    if (!d) return;
    const army = kind === "army";
    $("polBox").innerHTML =
      `<div class="cine pcine ${kind}"><div class="lbx t"></div>${polScene(kind)}<div class="lbx b"></div><div class="stamp">${army ? "EXÉRCITO NA RUA" : "RUSGA DA PJI"}</div></div><p class="hp">${esc(msg)}</p><button class="hgo" data-pclose>${army ? "🪖 Entendido" : "😤 Paciência"}</button>`;
    if (d.open) return;
    try {
      d.showModal();
    } catch (e) {}
    sfx("alarm");
  }
  function polScene(kind) {
    const u = "pz" + uid++,
      army = kind === "army";
    let s = `<svg class="scn" viewBox="0 0 360 170" aria-hidden="true"><defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a1f"/><stop offset="1" stop-color="${army ? "#3d4a1e" : "#2b2d42"}"/></linearGradient></defs><rect width="360" height="170" fill="url(#${u})"/><g fill="#0d1230"><path d="M0 150V96h22V80h14v70ZM40 150V110h20V70l10-10 10 10v80ZM250 150V88h18V64h8v86ZM282 150V100h30v-12h12v62ZM330 150V84h30v66Z"/></g><rect y="150" width="360" height="20" fill="#151a2c"/>`;
    if (army)
      s += `<path d="M40 150Q180 40 320 150" stroke="#1c2346" stroke-width="10" fill="none"/><g transform="translate(110 150)">${tankSVG()}</g><g transform="translate(220 150)">${tankSVG()}</g><g class="heli" transform="translate(150 42)">${heliSVG()}</g><path class="spot" d="M178 50L140 150H216Z" fill="#fff6c2" opacity=".12"/>`;
    else
      s += `<rect x="140" y="82" width="80" height="68" fill="#1c2346" stroke="#2e3a6b"/><rect x="170" y="118" width="20" height="32" fill="#0b0d18"/><g transform="translate(50 152)">${copSVG("pji")}</g><g transform="translate(250 152)">${copSVG("pji")}</g><g fill="#f4f6f9">${[150, 166, 196, 212].map((x) => `<g transform="translate(${x} 150)"><circle cy="-22" r="5" fill="#2b2d42"/><path d="M-6-17h12l2 17h-16Z" fill="#141414"/><text y="-8" text-anchor="middle" font-size="5" fill="#ffd166">PJI</text></g>`).join("")}</g>`;
    return s + `<rect class="siren" width="360" height="170"/></svg>`;
  }
  function tankSVG() {
    return `<rect x="-34" y="-22" width="68" height="16" rx="4" fill="#4b5320"/><rect x="-16" y="-34" width="30" height="13" rx="4" fill="#5a6428"/><path d="M14-29h36" stroke="#3f4a1e" stroke-width="5" stroke-linecap="round"/><rect x="-38" y="-9" width="76" height="9" rx="4.5" fill="#20230e"/>${[-28, -14, 0, 14, 28].map((x) => `<circle cx="${x}" cy="-4.5" r="3.5" fill="#55592f"/>`).join("")}`;
  }
  function heliSVG() {
    return `<g class="rot"><path d="M-46-14H46" stroke="#20230e" stroke-width="3"/></g><path d="M-6-14v6" stroke="#20230e" stroke-width="3"/><ellipse cx="0" cy="0" rx="22" ry="10" fill="#4b5320"/><path d="M16-4l8 0 4 6-10 2Z" fill="#9ad4df"/><path d="M-20 0h-28l-4-6" stroke="#4b5320" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-10 10l-4 6h28l-4-6" stroke="#20230e" stroke-width="2" fill="none"/>`;
  }
  function polPen(g) {
    return Math.round(POL[g.ag || "psi"] / 8) + (g.pj ? Math.round(POL.pj / 20) : 0);
  }
  function bossB(t) {
    return t.filter((x) => x.c && x.sl === "p" && DUO[x.c.i]).length * 5;
  }
  function polAfter(g, win) {
    const ag = g.ag || "psi",
      a = Math.round(12 + (H ? H.alert : 30) / 4),
      out = [];
    POL[ag] = Math.min(100, POL[ag] + a);
    out.push(`${POLF[ag].e} ${POLF[ag].n} +${a}%`);
    if (g.pj) {
      const p = Math.round(win ? 10 + g.diff / 6 : 6);
      POL.pj = Math.min(100, POL.pj + p);
      out.push(`🕵️ PJI +${p}%`);
    }
    return out;
  }
  function lawyer() {
    const c = cnt[BEA] ? 1500 : 2500;
    if (POL.pj < 1) {
      toast("A Judiciária não tem nada contra vocês. Por agora.");
      return;
    }
    if (euros < c) {
      toast(`A advogada só aceita dinheiro limpo: ${eur(c)}.`);
      return;
    }
    euros -= c;
    POL.pj = Math.max(0, POL.pj - 30);
    save();
    hud();
    shop();
    polUI();
    sfx("coin");
    toast("⚖️ A Dra. Beatriz arquivou metade das provas. Investigação −30%.", "ok");
  }
  function leaveTown() {
    if (wanted < 5) {
      toast("Ainda não está assim tão mal.");
      return;
    }
    if (!canPay(8000)) {
      toast("Sair da cidade custa 8 000 €.");
      return;
    }
    const w = pay(8000);
    wanted = Math.max(0, wanted - 3);
    WT = Date.now();
    save();
    hud();
    golpes();
    shop();
    polUI();
    ficha();
    sfx("coin");
    toast(`🚐 Uma semana escondidos em Vigo, paga com dinheiro ${w}. −3 estrelas.`, "ok");
  }
  /* Família Venera e mensagens */
  function duoUI() {
    const el = $("duo");
    if (!el) return;
    el.innerHTML = [20, 5]
      .map((i) => {
        const c = D[i],
          d = DUO[i],
          ok = !!cnt[i];
        return `<div class="duc ${ok ? "on" : ""}"><span class="dim">${pic(c)}</span><div><strong>${ok ? "✅" : "📵"} ${esc(c.nm)}</strong><p>${esc(ok ? d.back : d.away)}</p><small>${ok ? "Chefe no terreno: +5% nos golpes em que entra." : "🔍 Procura a carta nos pacotes ou no mercado negro."}</small></div></div>`;
      })
      .join("");
  }
  function bossMsg(g) {
    const b = BOSS[g.id];
    if (!b) return "";
    const i = b[0] === "R" ? 20 : 5,
      ok = !!cnt[i],
      nm = DUO[i].who;
    return `<div class="sms"><span class="sav">${pic(D[i])}</span><div><small>${ok ? `💬 ${nm}` : `🔒 ${nm} · ${i === 20 ? "número privado" : "mensagem cifrada"}`}</small><p>${esc(b[1])}</p></div></div>`;
  }
  function polLine(g) {
    const f = POLF[g.ag || "psi"];
    return `<p class="pline"><span style="--pc:${f.col}">${f.e} ${f.n}</span>${g.pj ? `<span style="--pc:${POLF.pji.col}">🕵️ PJI investiga</span>` : ""}${wanted >= 6 ? `<span style="--pc:${POLF.army.col}">🪖 Exército</span>` : ""}<em>${esc(f.tip)}</em></p>`;
  }
  /* imprevistos com polícia e heróis */
  function pickEv() {
    const g = H.g,
      ag = g.ag || "psi",
      pool = HEV.slice(),
      r = Math.random();
    if (wanted >= 6 && r < 0.45)
      return {
        e: "🪖",
        t: "Um blindado do exército fecha a rua de saída e um helicóptero varre o quarteirão com o holofote.",
        o: [
          ["🕳️ Fugir pelo esgoto", 2],
          ["🎭 Fingir que são figurantes de um filme", 3],
          ["💪 Abrir caminho à força", 1],
        ],
      };
    const heroes = D.filter((c) => c.f === "S" && c.lk.hero);
    if (wanted >= 2 && r < 0.28) {
      const h = heroes[Math.floor(Math.random() * heroes.length)],
        o = [
          ["🏃 Fugir pelas traseiras", 2],
          ["💬 Dizer que é uma rodagem de Hollywood", 3],
          ["💪 Enfrentá-lo", 1],
        ];
      if (cnt[h.i]) o.unshift([`🃏 Usar o que sabes sobre ${h.nk}`, -1]);
      return { e: "🦸", t: `${h.nm} aterra no telhado e espreita pela clarabóia. ${h.bio.split(". ")[0]}.`, o, hero: h };
    }
    if (r < 0.5) {
      const P = {
        psi: {
          e: "🚓",
          t: "Uma patrulha da PSI para no semáforo mesmo em frente à porta.",
          o: [
            ["😐 Ficar quieto e esperar o verde", 0],
            ["🚗 Sair pela garagem das traseiras", 2],
            ["💬 Pedir indicações aos agentes", 3],
          ],
        },
        gni: {
          e: "🚙",
          t: "A GNI montou uma operação stop na única estrada de saída.",
          o: [
            ["🗺️ Atalho por um caminho de terra", 2],
            ["📄 Mostrar papéis em ordem", 3],
            ["⏳ Esperar que levantem a operação", 0],
          ],
        },
      };
      pool.push(P[ag]);
      if (g.pj)
        pool.push({
          e: "🕵️",
          t: "A PJI tem o telemóvel do motorista sob escuta e acabou de ouvir a palavra cofre.",
          o: [
            ["📵 Deitar os telemóveis ao rio", 0],
            ["🗣️ Falar em código sobre bacalhau", 3],
            ["🔀 Mudar de plano à pressa", 2],
          ],
        });
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }
  const FORKG = [
    {
      q: "Saíram com o saque. A GNI conhece estas estradas melhor do que ninguém.",
      o: [
        { n: "🛣️ Pela autoestrada", d: "Rápido, mas cheio de radares e patrulhas.", s: 0 },
        { n: "🌲 Pelos caminhos de terra", d: "Lento e escondido, só para quem aguenta a viagem.", s: 1 },
      ],
    },
    {
      q: "Há uma operação stop mais à frente. Como passam?",
      o: [
        { n: "🚜 Pelos campos", d: "Sem estrada nenhuma. Conta a resistência.", s: 1 },
        { n: "🤫 Devagar, de luzes apagadas", d: "Só passa quem for discreto.", s: 2 },
      ],
    },
  ];
  function forks() {
    return H && H.g && H.g.ag === "gni" ? FORKG : FORKS;
  }
  function chaseCars(nc) {
    const g = H.g,
      ag = g.ag || "psi",
      l = [...Array(nc)].map(() => ag);
    if (g.pj) l.push("pji");
    if (wanted >= 6 || g.army) l.push("army");
    return l.slice(0, 4);
  }
  /* comida */
  function foodArt(c, u) {
    const L = c.lk,
      col = L.col,
      c2 = L.c2;
    let s = `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${u}bg" cx=".5" cy=".42" r=".8"><stop offset="0" stop-color="#ffe2b8"/><stop offset=".55" stop-color="#ff8c42"/><stop offset="1" stop-color="#7a2604"/></radialGradient><linearGradient id="${u}m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${shade(col, 0.55)}"/><stop offset=".32" stop-color="${shade(col, 1.3)}"/><stop offset=".55" stop-color="${col}"/><stop offset="1" stop-color="${shade(col, 0.5)}"/></linearGradient><linearGradient id="${u}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d96a1"/><stop offset=".45" stop-color="#f4f6f9"/><stop offset="1" stop-color="#6b737d"/></linearGradient></defs><rect width="200" height="240" fill="url(#${u}bg)"/><g opacity=".16" fill="#fff">${Array.from(
      { length: 12 },
      (_, k) => {
        const a = (k / 12) * Math.PI * 2,
          b = ((k + 0.45) / 12) * Math.PI * 2;
        return `<path d="M100 120L${(100 + 170 * Math.cos(a)).toFixed(0)} ${(120 + 170 * Math.sin(a)).toFixed(0)}L${(100 + 170 * Math.cos(b)).toFixed(0)} ${(120 + 170 * Math.sin(b)).toFixed(0)}Z"/>`;
      },
    ).join("")}</g><ellipse cx="100" cy="214" rx="72" ry="10" fill="#000" opacity=".25"/>`;
    const T = (t, y, sz, fill) =>
        t
          ? `<text x="100" y="${y}" text-anchor="middle" font-family="Righteous,Inter,sans-serif" font-size="${sz}" fill="${fill || "#fff"}" letter-spacing=".5">${esc(t)}</text>`
          : "",
      shine = (x, y, h) => `<rect x="${x}" y="${y}" width="7" height="${h}" rx="3.5" fill="#fff" opacity=".22"/>`;
    const S = {
      can: () =>
        `<rect x="62" y="56" width="76" height="154" rx="10" fill="url(#${u}m)"/><ellipse cx="100" cy="58" rx="38" ry="8" fill="url(#${u}s)"/><ellipse cx="100" cy="57" rx="30" ry="5" fill="#c9ced6"/><path d="M92 55h16" stroke="#6b737d" stroke-width="3" stroke-linecap="round"/><rect x="62" y="198" width="76" height="10" fill="url(#${u}s)" opacity=".85"/><path d="M62 124Q100 104 138 124V150Q100 130 62 150Z" fill="${c2}"/>${T(L.lb, 108, 17)}${T(L.lb2, 178, 17, c2)}${shine(70, 64, 132)}`,
      slim: () =>
        `<rect x="72" y="40" width="56" height="170" rx="8" fill="url(#${u}m)"/><ellipse cx="100" cy="42" rx="28" ry="6" fill="url(#${u}s)"/><path d="M72 96l56 28v40l-56-28Z" fill="${c2}"/><path d="M98 112l-12 24h10l-6 20 18-28H98l6-16Z" fill="#ffd166"/>${T(L.lb, 84, 14)}${T(L.lb2, 196, 14)}${shine(78, 48, 154)}`,
      tube: () =>
        `<rect x="66" y="44" width="68" height="166" rx="12" fill="url(#${u}m)"/><ellipse cx="100" cy="47" rx="34" ry="9" fill="${shade(c2, 0.8)}"/><ellipse cx="100" cy="44" rx="34" ry="8" fill="${c2}"/><g transform="translate(100 120)"><path d="M-28 2Q0-24 28 2Q0 18-28 2Z" fill="#ffd166" stroke="#c98f1c" stroke-width="2"/><circle cx="-8" cy="-3" r="1.7" fill="#c98f1c"/><circle cx="7" cy="1" r="1.7" fill="#c98f1c"/><circle cx="0" cy="-8" r="1.4" fill="#c98f1c"/></g>${T(L.lb, 170, 15)}${shine(74, 54, 146)}`,
      cup: () =>
        `<ellipse cx="100" cy="190" rx="66" ry="14" fill="#f4f1ea"/><ellipse cx="100" cy="186" rx="50" ry="9" fill="#e3ddd4"/><path d="M58 106h84l-10 76q-32 10-64 0Z" fill="${c2}"/><path d="M142 118q28 0 24 22t-28 18" stroke="${c2}" stroke-width="9" fill="none"/><ellipse cx="100" cy="106" rx="42" ry="9" fill="#3b1f0b"/><ellipse cx="94" cy="105" rx="24" ry="4" fill="#b07a3b" opacity=".7"/><rect x="60" y="130" width="80" height="22" fill="${col}"/>${T(L.lb, 146, 13)}${[86, 100, 114].map((x) => `<path class="stm" d="M${x} 94q-8-12 0-24t0-24" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/>`).join("")}`,
      bottle: () =>
        `<path d="M88 28h24v34q0 10 10 22q8 10 8 26v86q0 12-12 12H82q-12 0-12-12v-86q0-16 8-26q10-12 10-22Z" fill="url(#${u}m)"/><rect x="86" y="20" width="28" height="13" rx="3" fill="${c2}"/><rect x="70" y="124" width="60" height="64" fill="#f4f1ea"/><rect x="70" y="124" width="60" height="10" fill="${c2}"/>${T(L.lb, 156, 13, col)}${T(L.lb2, 176, 13, c2)}${shine(76, 92, 110)}`,
      water: () =>
        `<path d="M86 22h28v30q0 8 12 20q8 10 8 26v98q0 12-12 12H78q-12 0-12-12V98q0-16 8-26q12-12 12-20Z" fill="url(#${u}m)" opacity=".92"/><rect x="84" y="14" width="32" height="12" rx="3" fill="#c9ced6"/><rect x="66" y="128" width="68" height="44" fill="${c2}"/>${T(L.lb, 155, 10, col)}<g fill="#fff" opacity=".55">${[
          [84, 110, 3],
          [110, 100, 2.5],
          [96, 186, 3.5],
          [118, 192, 2],
          [90, 80, 2],
        ]
          .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`)
          .join("")}</g>${shine(72, 80, 124)}`,
      liq: () =>
        `<path d="M80 40h40v30q22 10 22 40v84q0 14-14 14H72q-14 0-14-14v-84q0-30 22-40Z" fill="url(#${u}m)"/><rect x="82" y="26" width="36" height="18" rx="4" fill="${c2}"/><path d="M62 128h76v50H62Z" fill="${c2}"/><path d="M70 136h60v34H70Z" fill="#1c0f05"/>${T(L.lb, 158, 12, c2)}${shine(68, 92, 104)}`,
      wine: () =>
        `<path d="M90 16h20v56q0 8 10 16q12 10 12 30v86q0 14-14 14H82q-14 0-14-14v-86q0-20 12-30q10-8 10-16Z" fill="url(#${u}m)"/><rect x="88" y="10" width="24" height="28" rx="3" fill="${c2}"/><rect x="72" y="134" width="56" height="58" fill="#f4ecd8" stroke="${c2}" stroke-width="2"/>${T("SANDEMÓNIO", 150, 7, "#3a0d1c")}${T(L.lb, 178, 20, "#8e1b3a")}${shine(78, 100, 104)}`,
      bun: () =>
        `<path d="M24 98h152l-10 104H34Z" fill="#f4f6f9"/><path d="M24 98l10-12h132l10 12Z" fill="${c2}"/>${T(L.lb, 122, 15, c2)}<path d="M40 176Q40 134 100 130Q160 134 160 176Q160 196 100 198Q40 196 40 176Z" fill="${col}"/><path d="M50 172Q100 152 150 172" stroke="${c2}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M54 150Q100 136 146 150" stroke="#fff" stroke-width="3" opacity=".3" fill="none"/>`,
      plate: () =>
        `<ellipse cx="100" cy="176" rx="88" ry="30" fill="#f4f1ea"/><ellipse cx="100" cy="172" rx="72" ry="22" fill="#b5321e"/><g fill="#f2c14e">${[
          [34, 170],
          [164, 166],
          [42, 182],
          [158, 182],
          [100, 194],
        ]
          .map(
            ([x, y], k) => `<rect x="${x - 14}" y="${y - 3}" width="28" height="7" rx="3" transform="rotate(${k * 23 - 30} ${x} ${y})"/>`,
          )
          .join(
            "",
          )}</g><rect x="56" y="116" width="88" height="48" rx="8" fill="#e9c46a"/><path d="M56 132h88" stroke="#8e3b1e" stroke-width="7"/><path d="M56 146h88" stroke="#d98a8a" stroke-width="5"/><path d="M52 118q48-14 96 0v12q-10 8-14 0-8 10-16 0-8 10-16 0-8 10-16 0-8 10-16 0-8 10-16 0Z" fill="#ffd166"/><ellipse cx="100" cy="112" rx="28" ry="12" fill="#fff"/><circle cx="102" cy="110" r="8" fill="#ffb703"/><path d="M60 118q40 20 80 0" stroke="#c0392b" stroke-width="5" fill="none" opacity=".75"/>`,
      nata: () =>
        `<g transform="translate(100 150)"><ellipse rx="68" ry="44" fill="#a9701c"/><ellipse rx="60" ry="38" fill="#d89a3a"/><ellipse ry="30" rx="50" cy="-2" fill="#f6d36b"/><g fill="#5c3410" opacity=".8">${[
          [-22, -10, 9],
          [8, -14, 7],
          [24, 6, 8],
          [-6, 10, 6],
          [-30, 8, 5],
          [14, -2, 4],
        ]
          .map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.7}"/>`)
          .join(
            "",
          )}</g><g fill="#7a4a12" opacity=".6">${Array.from({ length: 22 }, (_, k) => `<circle cx="${(rnd(k * 3 + 1) * 80 - 40).toFixed(0)}" cy="${(rnd(k * 7 + 2) * 44 - 24).toFixed(0)}" r=".9"/>`).join("")}</g></g>`,
      bowl: () =>
        `<g fill="${col}" stroke="#c98f1c" stroke-width="1.2">${Array.from({ length: 16 }, (_, k) => `<ellipse cx="${(62 + rnd(k * 5) * 76).toFixed(0)}" cy="${(126 + rnd(k * 9 + 1) * 20).toFixed(0)}" rx="8" ry="6"/>`).join("")}</g><path d="M34 140h132q-6 54-66 54t-66-54Z" fill="${c2}"/><path d="M34 140h132" stroke="${shade(c2, 1.3)}" stroke-width="4"/><path d="M52 156q48 22 96 0" stroke="#fff" stroke-width="2" opacity=".25" fill="none"/>`,
      cone: () =>
        `<path d="M74 120h52l-26 92Z" fill="#d89a3a"/><path d="M78 132l40 18M76 150l36 18M84 168l24 12M122 132l-40 18M124 150l-36 18" stroke="#a9701c" stroke-width="2"/><circle cx="100" cy="104" r="32" fill="${col}"/><path d="M68 108q8-40 64-4q-6 18-14 10q-6 10-12 0q-8 10-14 0q-8 10-14 0q-6 8-10-6Z" fill="${c2}"/>${T(L.lb, 62, 14, "#fff")}`,
      sand: () =>
        `<path d="M30 150Q30 108 100 104Q170 108 170 150Z" fill="#e9c46a"/><path d="M28 152h144v10q-70 10-144 0Z" fill="${col}"/><path d="M30 158q20-8 40 0t40 0 40 0 22 0" stroke="#5a2a0a" stroke-width="5" fill="none"/><path d="M30 166h140q-4 26-70 26t-70-26Z" fill="#d9a441"/><g fill="#fff" opacity=".5">${[
          [70, 124],
          [100, 118],
          [130, 126],
        ]
          .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="2"/>`)
          .join("")}</g><path d="M150 112q14-12 10-30" stroke="#e63946" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    };
    return s + (S[L.ty] || S.can)() + `</svg>`;
  }
  function capeSVG(L) {
    return `<path d="M58 178Q22 198 8 240H192Q178 198 142 178Z" fill="${L.cp}"/><path d="M58 178Q22 198 8 240M142 178Q178 198 192 240" stroke="${shade(L.cp, 1.35)}" stroke-width="2" fill="none" opacity=".6"/><path d="M58 172Q100 150 142 172L152 160Q100 136 48 160Z" fill="${shade(L.cp, 0.72)}"/>`;
  }
  function emblemSVG(L) {
    const S = {
      G: `<text y="5.5" text-anchor="middle" font-family="Righteous,Inter,sans-serif" font-size="15" fill="#2b2d42">G</text>`,
      gull: `<path d="M-11-1q5-6 11 0q6-6 11 0" stroke="#141414" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
      flame: `<path d="M0-11q9 8 5 14q4-2 4-6q4 6 0 12q-4 4-9 4q-6 0-8-6q-2-6 4-10q0 4 2 4q-2-6 2-12Z" fill="#c0392b"/>`,
      bolt: `<path d="M3-11l-10 12h7l-4 10 11-13h-7l3-9Z" fill="#1f3d7a"/>`,
      wave: `<path d="M-11-2q3-5 6 0t6 0 6 0 6 0M-11 4q3-5 6 0t6 0 6 0 6 0" stroke="#fff" stroke-width="2.2" fill="none"/>`,
      tile: `<rect x="-8" y="-9" width="16" height="16" fill="#1f4e9c"/><path d="M0-9l8 8-8 8-8-8Z" fill="#f4f6f9"/><circle cy="-1" r="2.6" fill="#1f4e9c"/>`,
    };
    return `<g transform="translate(100 200) scale(.85)"><path d="M-17-13h34l-4 15-13 12-13-12Z" fill="${L.ec}" stroke="${shade(L.ec, 0.6)}" stroke-width="1.6"/>${S[L.sy] || ""}</g>`;
  }
  function maskSVG(L) {
    return `<path fill-rule="evenodd" d="M65 104Q71 93 86 96Q96 98 100 103Q104 98 114 96Q129 93 135 104Q135 117 120 119Q108 120 100 113Q92 120 80 119Q65 117 65 104ZM75.5 108a8.5 5.2 0 1 0 17 0a8.5 5.2 0 1 0-17 0ZM107.5 108a8.5 5.2 0 1 0 17 0a8.5 5.2 0 1 0-17 0Z" fill="${L.mk || "#111"}"/>`;
  }
  /* ---------- interface: negócios ---------- */
  let bzCur = -1,
    bzMode = "";
  function bizDlg(i, mode) {
    const c = D[i];
    if (!biz[i]) return;
    bzCur = i;
    bzMode = mode || "";
    const b = BX[i] || {},
      m = mgrC(c),
      op = b.op ? OPT[b.op] : null,
      off = b.off > Date.now();
    let h = `<div class="bzh"><span class="bico" style="--bc:${c.lk.col}">${c.lk.em}</span><div><small>📍 ${esc(c.pl)} · ${esc(c.r)} · Nível ${lvl(c)}</small><h2 class="hti">${esc(c.nm)}</h2></div></div>`;
    if (mode === "mgr") {
      const used = new Set(
          Object.keys(BX)
            .filter((k) => biz[k] && +k !== i && BX[k].m != null)
            .map((k) => BX[k].m),
        ),
        list = D.filter((x) => !x.kind && cnt[x.i] && (x.f !== "S" || x.lk.anti) && !used.has(x.i)).sort((a, b2) => {
          const ea = est(a),
            eb = est(b2);
          return eb[0] + eb[3] - (ea[0] + ea[3]);
        });
      h += `<h3 class="hq">👔 Escolher gerente</h3><p class="hbase">Astúcia e Lábia sobem o rendimento e baixam a taxa de lavagem. Astúcia também esconde a operação da cave.</p><div class="eql">${
        list
          .map((x) => {
            const e = est(x),
              p = Math.round(((e[0] + e[3]) / 2) * 3);
            return `<button class="eqo ${b.m === x.i ? "on" : ""}" data-bzm="${x.i}"><span class="im">${pic(x)}</span><span><b>${esc(x.nm)}</b><small>Astúcia ${e[0]} · Lábia ${e[3]} · +${p}% rendimento</small></span>${b.m === x.i ? "<em>✓</em>" : ""}</button>`;
          })
          .join("") || `<p class="eqb">Precisas de cartas de pessoas para pôr a gerir.</p>`
      }</div><div class="hrow2">${m ? `<button class="bb" data-bzm="-1">Tirar gerente</button>` : ""}<button class="bb" data-bzback>Voltar</button></div>`;
      $("bzBox").innerHTML = h;
      return;
    }
    if (mode === "op") {
      opBuilder(i);
      return;
    }
    if (mode === "tun") {
      tnPick(i);
      return;
    }
    if (mode === "opold") {
      h += `<h3 class="hq">☠️ Montar operação na cave</h3><p class="hbase">Rende dinheiro sujo e faz subir a investigação da PJI. Com 100%, há rusga.</p><div class="apps">${Object.entries(
        OPT,
      )
        .filter(([k, o]) => !o.z || o.z.includes(c.pl))
        .map(([k, o]) => {
          const v = Math.round(c.bz.inc * o.k * (1 + 0.2 * (lvl(c) - 1)) * mgrMult(c)),
            lock = rank() < o.rk;
          return `<button class="app" data-bzop="${k}" ${lock || euros < o.cost ? "disabled" : ""}><strong>${o.n}</strong><span>${esc(o.d)} ${lock ? `🔒 Só para ${RANKS[o.rk][1]}.` : `+${eur(v)} sujos/h · investigação +${o.h.toLocaleString("pt-PT")}/h`}</span><b>${eur(o.cost)}</b></button>`;
        })
        .join("")}</div><button class="bb" data-bzback>Voltar</button>`;
      $("bzBox").innerHTML = h;
      return;
    }
    const p = Math.floor(pend(c)),
      la = lavAvail(c),
      op1 = Math.floor(opPend(c));
    h += `<div class="bzg">
   <div class="bzs"><strong>💶 Rendimento limpo</strong><p><b>${eur(bInc(c))}/h</b> · acumula até ${HMAX} h</p><button class="bb col" data-col="${i}" ${p < 1 ? "disabled" : ""}>Recolher ${eur(p)}</button></div>
   <div class="bzs"><strong>🧺 Lavagem</strong><p>Lava <b>${eur(lavCap(c))}/h</b> com taxa de <b>${lavFee(c)}%</b>. Disponível agora: <b>${eur(la)}</b>.</p><button class="bb lavb" data-lav="${i}" ${la < 1 || sujo < 1 ? "disabled" : ""}>Lavar ${eur(Math.min(la, Math.floor(sujo)))} sujos</button></div>
   <div class="bzs"><strong>👔 Gerente</strong>${m ? `<div class="bzm"><span class="im">${pic(m)}</span><p><b>${esc(m.nm)}</b><br>+${Math.round((mgrMult(c) - 1) * 100)}% rendimento · −${Math.round(mgrS(c, 3) / 2)}% taxa</p></div>` : `<p>Ninguém a gerir. Um bom gerente sobe o rendimento e baixa a taxa de lavagem.</p>`}<button class="bb" data-bzmode="mgr">${m ? "Trocar gerente" : "Escolher gerente"}</button></div>
   <div class="bzs ${op ? "ilg" : ""}"><strong>☠️ Operação na cave</strong>${op ? `<p>${op.n}: <b>${eur(opInc(c))} sujos/h</b> · investigação +${opHeat(c).toLocaleString("pt-PT")}/h${off ? `<br>🚨 Fechada pela PJI até às ${new Date(b.off).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })}` : ""}</p><button class="bb" data-bzop="">Desmontar</button>` : hasCave(c) ? `<p>A cave está vazia. Podes montar contrafação, contrabando, jogo ilegal, tráfico ou um negócio obscuro desta zona.</p><button class="bb buy" data-bzmode="op">Montar operação</button>` : `<p>Este negócio não tem cave. Rende só dinheiro limpo.</p>`}</div>
  ${bzMore(i)}${bzStaffHTML(c)}</div><p class="hbase">🕵️ Investigação da PJI: <b>${Math.round(POL.pj)}%</b> · 💵 Sujo: <b>${eur(Math.floor(sujo))}</b> · 💶 Limpo: <b>${eur(euros)}</b></p><div class="hrow2"><button class="bb w2in" data-w2biz="${i}">🚪 Entrar no negócio</button><button class="hx" data-bzclose>Fechar</button></div>`;
    $("bzBox").innerHTML = h;
    if (!$("dBiz").open) {
      try {
        $("dBiz").showModal();
      } catch (e) {}
    }
  }
  function bizMgr(i, ci) {
    const b = (BX[i] = BX[i] || {});
    if (ci < 0) {
      delete b.m;
      toast("👔 O negócio ficou sem gerente.");
    } else {
      for (const k in BX) if (BX[k] && BX[k].m === ci) delete BX[k].m;
      b.m = ci;
      toast(`👔 ${D[ci].nm} é agora gerente do ${D[i].nm}.`, "ok");
      sfx("lock");
    }
    save();
    hud();
    zone();
    ach();
    bizDlg(i);
  }
  /* ---------- interface: polícia ---------- */
  function badge(k) {
    const f = POLF[k];
    return `<svg viewBox="0 0 60 64" aria-hidden="true"><path d="M30 2L56 10V30Q56 50 30 62Q4 50 4 30V10Z" fill="${f.col}" stroke="${f.c2}" stroke-width="3"/><path d="M30 9L49 15V30Q49 45 30 55Q11 45 11 30V15Z" fill="none" stroke="${f.c2}" stroke-width="1.2" opacity=".6"/><text x="30" y="${k === "army" ? 40 : 38}" text-anchor="middle" font-family="Righteous,Inter,sans-serif" font-size="${k === "army" ? 22 : 15}" fill="${f.c2}">${k === "army" ? "★" : f.n}</text></svg>`;
  }
  function polUI() {
    const el = $("pol");
    if (!el) return;
    const nx = wanted > 0 && WT ? Math.max(0, WDEC - (Date.now() - WT)) : 0,
      hh = Math.floor(nx / 3.6e6),
      mm = Math.floor((nx % 3.6e6) / 6e4);
    el.innerHTML = `<div class="pwant ${wanted >= 6 ? "army" : ""}"><div><small>Nível de procurado</small><b>${stars(wanted)}</b></div><p>${wanted >= 6 ? "🪖 O exército está na rua. Ninguém aceita subornos." : wanted ? `⏳ Menos uma estrela daqui a ${hh} h ${String(mm).padStart(2, "0")} min sem novos golpes.` : "Ninguém anda atrás de vocês. Por agora."}</p></div>
  <div class="pgrid">${["psi", "gni", "pji", "army"]
    .map((k) => {
      const f = POLF[k],
        v = k === "army" ? (wanted >= 6 ? 100 : 0) : Math.round(POL[k === "pji" ? "pj" : k]),
        on = k === "army" ? wanted >= 6 : v > 0;
      return `<div class="pfc ${on ? "on" : ""} ${k}" style="--pc:${f.col}"><div class="pfh">${badge(k)}<div><strong>${f.n}</strong><small>${esc(f.full)}</small></div></div><p>${esc(f.area)}</p><p class="ptip">${esc(f.tip)}</p>${k === "army" ? `<div class="pmeter"><i style="width:${v}%"></i><span>${wanted >= 6 ? "Na rua" : "No quartel"}</span></div>` : `<div class="pmeter"><i style="width:${v}%"></i><span>${k === "pji" ? "Investigação" : "Atenção"} ${v}%</span></div>`}</div>`;
    })
    .join("")}</div>
  <div class="polact"><button class="bb buy" data-pact="hide" ${!wanted || !canPay(HIDE) ? "disabled" : ""}>🕶️ Esconder −1★ · ${eur(HIDE)}</button><button class="bb buy" data-pact="bribe" ${!wanted || wanted >= 6 || !canPay(3000 * wanted) ? "disabled" : ""}>💼 Subornar · ${eur(3000 * Math.max(1, wanted))}</button><button class="bb buy" data-pact="law" ${POL.pj < 1 || euros < (cnt[BEA] ? 1500 : 2500) ? "disabled" : ""}>⚖️ Advogada −30% PJI · ${eur(cnt[BEA] ? 1500 : 2500)}</button><button class="bb buy" data-pact="leave" ${wanted < 5 || !canPay(8000) ? "disabled" : ""}>🚐 Fugir para Vigo −3★ · 8 000 €</button></div>
  <p class="hbase">Subornos, esconderijos e fugas pagam-se primeiro com dinheiro sujo. A advogada só aceita dinheiro limpo.</p>`;
  }
  /* ---------- intro ---------- */
  function opSky() {
    let st =
      Array.from(
        { length: 60 },
        (_, k) =>
          `<circle class="tw" cx="${(rnd(k * 7 + 3) * 400).toFixed(0)}" cy="${(rnd(k * 11 + 5) * 300).toFixed(0)}" r="${(rnd(k * 13) * 1.1 + 0.3).toFixed(1)}" fill="#fff" style="animation-delay:${(rnd(k) * 3).toFixed(2)}s"/>`,
      ).join("") +
      `<defs><radialGradient id="omn"><stop offset="0" stop-color="#fff6d8" stop-opacity=".5"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient></defs><circle cx="330" cy="70" r="40" fill="url(#omn)"/><circle cx="330" cy="70" r="16" fill="#f4f1de"/><circle cx="337" cy="64" r="14" fill="#140f3a"/>`;
    let s = `<defs><linearGradient id="orv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2b5e"/><stop offset="1" stop-color="#04061a"/></linearGradient></defs>`;
    s += `<path d="M0 214Q50 190 110 204T240 196T400 206V300H0Z" fill="#1a1240"/>`;
    s += `<g fill="#0a0822"><path d="M96 224V146h5v-10h3v-14h2v-8h2v-8l2-6 2 6v8h2v8h2v14h3v10h5v78Z"/><path d="M150 224V176h10v-20h14v20h8v-20h14v20h10v48Z"/><path d="M0 224V186h18v-10h16v12h14v-16h18v18h14v34ZM120 224V190h16v-8h14v42Z"/></g><path d="M110 92v-6M107 89h6" stroke="#0a0822" stroke-width="1.6"/>`;
    const win = [];
    for (let k = 0; k < 26; k++) {
      const x = 4 + (k % 13) * 16 + (k > 12 ? 6 : 0),
        y = 192 + Math.floor(k / 13) * 12;
      if (x > 90 && x < 124) continue;
      win.push(
        `<rect class="wl" x="${x}" y="${y}" width="5" height="6" fill="#ffd38a" style="animation-delay:${(rnd(k * 5) * 5).toFixed(1)}s"/>`,
      );
    }
    s +=
      win.join("") +
      `<g fill="#ffd38a"><rect x="107" y="160" width="6" height="8" rx="3" class="wl"/><rect x="107" y="180" width="6" height="8" rx="3"/></g>`;
    s += `<rect x="0" y="224" width="400" height="76" fill="url(#orv)"/>`;
    const ay = (x) => {
      const t = (x - 222) / 156;
      return 246 - 312 * t * (1 - t);
    };
    s += `<g fill="none" stroke="#0a0822" stroke-linecap="round"><path d="M222 246Q300 90 378 246" stroke-width="9"/><path d="M230 242Q300 100 370 242" stroke-width="2.5" stroke="#241b55"/><path d="M200 168H400" stroke-width="6"/><path d="M214 224H392" stroke-width="5"/>${[236, 252, 268, 284, 316, 332, 348, 364].map((x) => `<path d="M${x} 168V${ay(x).toFixed(0)}" stroke-width="2"/>${ay(x) < 224 ? `<path d="M${x} ${ay(x).toFixed(0)}V224" stroke-width="1.2"/>` : ""}`).join("")}<path d="M214 168v58M386 168v58" stroke-width="7"/></g>`;
    s += `<g fill="#ffd38a" opacity=".85">${[210, 250, 290, 330, 370].map((x) => `<circle cx="${x}" cy="164" r="1.8"/>`).join("")}</g>`;
    s += `<g class="rf" fill="#ffd38a" opacity=".55">${[10, 34, 60, 128, 160, 190, 236, 280, 330, 372].map((x, k) => `<rect x="${x}" y="${232 + (k % 3) * 8}" width="${10 + (k % 4) * 5}" height="2" rx="1"/>`).join("")}</g>`;
    s += `<g class="boat"><path d="M0 252q20 8 40 0l-4 6H4Z" fill="#0a0822"/><path d="M18 252V226" stroke="#0a0822" stroke-width="1.6"/><rect x="10" y="228" width="18" height="16" fill="#241b55"/></g>`;
    return [st, s];
  }
  const SYM = ["💰", "🌉", "🍷", "🐉", "🎯", "💎"];
  let OP = null;
  function introRun(force) {
    const el = $("opening");
    if (!el) return;
    if (!force && navigator.webdriver && !/intro/.test(location.search)) return el.remove();
    {
      const o = opSky();
      $("opStars").innerHTML = o[0];
      $("opSky").innerHTML = o[1];
    }
    el.hidden = false;
    document.documentElement.classList.add("noscroll");
    const tr9 = IN.d !== today();
    OP = {
      k: 0,
      st: [0, 0, 0],
      pos: [0, 1.7, 3.4],
      sp: tr9 ? [2.3, 2.8, 3.3] : [6, 7.5, 9],
      stop: [false, false, false],
      raf: 0,
      t: performance.now(),
      done: false,
      first: tr9,
    };
    $("opBtn").onclick = null;
    $("opBtn").textContent = "🎰 Parar o rolo 1";
    $("opMsg").textContent = tr9
      ? "🎯 Tentativa do dia: para os três rolos no mesmo símbolo e ganhas um pacote."
      : "A tentativa de hoje já foi usada. Joga por diversão: amanhã há outra.";
    el.classList.toggle("splash", !tr9 && !force);
    if (!tr9 && !force) setTimeout(introEnd, RM ? 500 : 1400);
    $("opReels").innerHTML = [0, 1, 2]
      .map(
        (k) =>
          `<div class="reel"><div class="strip" id="strip${k}">${[...SYM, ...SYM, SYM[0]].map((s) => `<span>${s}</span>`).join("")}</div></div>`,
      )
      .join("");
    $("opStat").textContent = `🎴 ${PB.n} pacote${PB.n === 1 ? "" : "s"} por abrir · ${stars(wanted)} · 💵 ${eur(Math.floor(sujo))} sujos`;
    const loop = (now) => {
      if (!OP) return;
      const dt = Math.min(0.05, (now - OP.t) / 1000);
      OP.t = now;
      [0, 1, 2].forEach((k) => {
        if (OP.stop[k]) return;
        OP.pos[k] = (OP.pos[k] + OP.sp[k] * dt) % SYM.length;
        const s = $("strip" + k);
        if (s) s.style.transform = `translateY(${(-OP.pos[k] * 64).toFixed(1)}px)`;
      });
      OP.raf = requestAnimationFrame(loop);
    };
    OP.raf = requestAnimationFrame(loop);
  }
  function introTap() {
    if (!OP || OP.done) return;
    const k = OP.k;
    if (k > 2) return;
    OP.stop[k] = true;
    if (k === 0 && OP.first && IN.d !== today()) {
      IN.d = today();
      save();
    }
    const v = Math.round(OP.pos[k]) % SYM.length;
    OP.st[k] = v;
    const s = $("strip" + k);
    if (s) {
      s.style.transition = "transform .35s cubic-bezier(.2,1.6,.4,1)";
      s.style.transform = `translateY(${-v * 64}px)`;
    }
    tone(392 + k * 120, 0.12, "square", 0.05);
    OP.k++;
    $("opBtn").textContent = OP.k < 3 ? `🎰 Parar o rolo ${OP.k + 1}` : "🔓 A abrir…";
    if (OP.k === 3) {
      OP.done = true;
      setTimeout(introResult, 450);
    }
  }
  function introResult() {
    const [a, b, c] = OP.st,
      three = a === b && b === c,
      two = !three && (a === b || b === c || a === c),
      day = today(),
      first = OP.first;
    let msg;
    if (first) {
      IN.d = day;
      if (three) {
        PB.n++;
        IN.w = day;
        ST.rlt = (ST.rlt || 0) + 1;
        mEv("roleta", 1);
        msg = "🎯 Acertaste! Três iguais: pacote extra para hoje 🎴";
      } else if (two) {
        euros += 150;
        msg = "Dois iguais: +150 € limpos para começar o dia";
      } else {
        euros += 50;
        msg = "O cofre abriu: +50 € limpos de bom dia";
      }
      save();
      hud();
    } else
      msg = three
        ? "Três iguais! Mas a tentativa de hoje já foi usada. Amanhã conta."
        : "Bem-vindo de volta à Invicta. A tentativa do pacote volta amanhã.";
    $("opMsg").textContent = msg;
    $("opening").classList.add("opdone");
    todayUI();
    sfx(three ? "Mítica" : two ? "Rara" : "coin");
    if (three) confettiOp();
    $("opBtn").textContent = "Entrar na Invicta ➜";
    $("opBtn").onclick = introEnd;
    setTimeout(introEnd, RM ? 1800 : 3200);
  }
  function confettiOp() {
    if (RM) return;
    const box = $("opening");
    for (let k = 0; k < 40; k++) {
      const d = document.createElement("i");
      d.className = "opc";
      d.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;background:${["#ff3cac", "#ffd200", "#00e0a0", "#2b86c5"][k % 4]};animation-delay:${(Math.random() * 0.6).toFixed(2)}s`;
      box.appendChild(d);
    }
  }
  function introEnd() {
    const el = $("opening");
    if (!el || el.classList.contains("bye")) return;
    if (OP) cancelAnimationFrame(OP.raf);
    OP = null;
    el.classList.add("bye");
    document.documentElement.classList.remove("noscroll");
    setTimeout(() => {
      el.hidden = true;
      el.classList.remove("bye", "opdone", "splash");
      polTick();
      if (WELQ) {
        WELQ = false;
        try {
          $("dWelcome").showModal();
        } catch (e) {}
      }
    }, 700);
  }
  /* ---------- eventos ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (t.closest("#opBtn") && OP && !OP.done) {
      introTap();
      return;
    }
    if (t.closest("#opSkip")) {
      introEnd();
      return;
    }
    if (t.closest("[data-pclose]")) {
      $("dPol").close();
      return;
    }
    const gz = t.closest("[data-gerir]");
    if (gz) {
      bizDlg(+gz.dataset.gerir);
      return;
    }
    const lv = t.closest("[data-lav]");
    if (lv) {
      launder(lv.dataset.lav === "" ? null : +lv.dataset.lav);
      return;
    }
    if (t.closest("[data-lavall]")) {
      launder(null);
      return;
    }
    if (t.closest("[data-primo]")) {
      primo();
      return;
    }
    const bm = t.closest("[data-bzm]");
    if (bm && bzCur > -1) {
      bizMgr(bzCur, +bm.dataset.bzm);
      return;
    }
    const bo = t.closest("[data-bzop]");
    if (bo && bzCur > -1) {
      opSet(bzCur, bo.dataset.bzop);
      return;
    }
    const bmo = t.closest("[data-bzmode]");
    if (bmo && bzCur > -1) {
      bizDlg(bzCur, bmo.dataset.bzmode);
      return;
    }
    if (t.closest("[data-bzback]") && bzCur > -1) {
      bizDlg(bzCur);
      return;
    }
    if (t.closest("[data-bzclose]")) {
      $("dBiz").close();
      return;
    }
    const pa = t.closest("[data-pact]");
    if (pa) {
      const k = pa.dataset.pact;
      if (k === "hide") hide();
      else if (k === "bribe") bribe();
      else if (k === "law") lawyer();
      else if (k === "leave") leaveTown();
      polUI();
      return;
    }
  });
  $("dBiz").addEventListener("close", () => {
    bzCur = -1;
    zone();
  });
  $("dPol").addEventListener("close", () => polTick());
  $("dHeist").addEventListener("close", () => setTimeout(polTick, 400));
  $("opening").addEventListener("keydown", (e) => {
    if (e.key === "Escape") introEnd();
  });
  polTick();
  duoUI();
  polUI();
  hud();
  setInterval(() => {
    polTick();
    if (document.body.dataset.v === "golpes") polUI();
  }, 60000);
  introRun();
  if (WELQ && !OP) {
    WELQ = false;
    try {
      $("dWelcome").showModal();
    } catch (e) {}
  }
