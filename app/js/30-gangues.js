  /* ================= Invicta 15.2: gangues do Porto ================= */
  /* Três gangues mandam em zonas da cidade: os Corvos, a Confraria das Pipas e os Lobos da Lota.
     Os negócios dessas zonas que ainda não são teus são deles, com uma operação escondida na cave.
     Podes emboscar as carrinhas deles na rua, assaltar os negócios e as caves. Eles vingam-se.
     Tudo se joga carta a carta, como o duelo. Só funções aqui. */
  function gqL() {
    return [
      {
        k: "R",
        n: "Os Corvos",
        e: "🐦‍⬛",
        col: "#3a3a48",
        z: ["Campanhã", "Gondomar", "Rio Tinto", "Valongo", "Estádio do Dragoeiro"],
        ops: ["zdesmanche", "zagiota", "zapostas", "contra", "zouro"],
        base: 1,
        d: "O gangue de Campanhã: desmanches, agiotas da Vandoma e apostas no Dragoeiro.",
      },
      {
        k: "CP",
        n: "A Confraria das Pipas",
        e: "🍷",
        col: "#7b1e3b",
        z: ["Gaia", "Ribeira", "Afurada", "Avintes"],
        ops: ["zvinho", "zcasino", "zsjoao", "contra", "zhostel"],
        base: 3,
        d: "As velhas famílias do vinho: caves em Gaia, rabelos no rio e casinos escondidos debaixo das pipas.",
      },
      {
        k: "LL",
        n: "Os Lobos da Lota",
        e: "🐺",
        col: "#0f4c5c",
        z: ["Matosinhos", "Leixões", "Leça da Palmeira", "Póvoa de Varzim", "Vila do Conde"],
        ops: ["zpeixe", "zporto", "zhaxixe", "contra", "zcasino"],
        base: 2,
        d: "Pescadores, estivadores e lanchas sem luzes: a lota, o porto de Leixões e a costa até Vila do Conde.",
      },
    ];
  }
  function gqOf(k) {
    return gqL().find((g) => g.k === k) || null;
  }
  function gqS() {
    if (!ST.gq || typeof ST.gq !== "object") ST.gq = {};
    const S = ST.gq;
    ["w", "l", "h", "cd", "amb"].forEach((k) => (S[k] = S[k] && typeof S[k] === "object" ? S[k] : {}));
    return S;
  }
  function gqLv(k) {
    if (!k || k === "R") return RV.lv || 1;
    const G = gqOf(k);
    return Math.min(5, (G ? G.base : 2) + Math.floor((gqS().w[k] || 0) / 3));
  }
  function gqMembers(k) {
    return D.filter((c) => c.f === k && !c.kind);
  }
  function gqIntel(k) {
    return gqMembers(k).filter((c) => cnt[c.i]).length;
  }
  function gqBiz(G) {
    return BIZ.filter((c) => G.z.includes(c.pl) && !biz[c.i] && relOk(c));
  }
  function gqOwner(c) {
    if (!c || c.kind !== "brand" || biz[c.i]) return null;
    return gqL().find((G) => G.z.includes(c.pl)) || null;
  }
  function gqOp(G, c) {
    if (!hasCave(c)) return null;
    const l = G.ops.filter((k) => OPT[k] && (!OPT[k].z || OPT[k].z.includes(c.pl)));
    return l.length ? l[c.i % l.length] : null;
  }
  function gqTill(G, c) {
    return Math.round(c.bz.inc * 3 * (1 + 0.1 * (gqLv(G.k) - 1)));
  }
  function gqStock(G, c) {
    const op = gqOp(G, c);
    return op ? Math.round(c.bz.inc * OPT[op].k * 12 * (1 + 0.15 * (gqLv(G.k) - 1))) : 0;
  }
  function gqHash(s) {
    let h = 7;
    for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return h;
  }
  /* carrinhas das gangues: horário fixo, de 50 em 50 minutos, cada uma 22 a 40 minutos na estrada */
  function gqVans(now) {
    now = now || Date.now();
    const out = [];
    if (typeof ulOk === "function" && !ulOk("riv")) return out;
    const SL = 3e6,
      S = gqS(),
      L = ngL();
    gqL().forEach((G) => {
      const src = gqBiz(G).filter((c) => gqOp(G, c));
      if (!src.length) return;
      const s0 = Math.floor(now / SL);
      [s0 - 1, s0].forEach((sl) => {
        const id = G.k + ":" + sl,
          h = gqHash(id),
          dep = sl * SL + (h % 15) * 6e4,
          dur = (22 + ((h >>> 4) % 19)) * 6e4;
        if (now < dep || now >= dep + dur || S.amb[id]) return;
        const a = src[(h >>> 8) % src.length],
          N = L[(h >>> 12) % L.length],
          v = Math.round((1200 + 500 * gqLv(G.k)) * (0.8 + ((h >>> 16) % 9) / 10));
        out.push({ id, G, a, N, dep, dur, v, op: gqOp(G, a) });
      });
    });
    return out;
  }
  function gqVan(id) {
    return gqVans().find((x) => x.id === id) || null;
  }
  function gqVanPos(v, now) {
    const p = Math.min(1, Math.max(0, ((now || Date.now()) - v.dep) / v.dur)),
      A = v.a.bz;
    return { x: A.x + (v.N.x - A.x) * p, y: A.y + (v.N.y - A.y) * p, p };
  }
  /* no máximo 4 ataques às gangues por dia: depois a polícia anda em cima */
  function gqDay() {
    const S = gqS();
    if (!S.day || S.day.d !== today()) S.day = { d: today(), n: 0 };
    return S.day;
  }
  function gqLeft() {
    return Math.max(0, 4 - gqDay().n);
  }
  function gqCd(key) {
    const t = gqS().cd[key] || 0;
    return t > Date.now() ? t : 0;
  }
  /* --- combates --- */
  function gqStart(kind, arg) {
    const S = gqS();
    if (kind !== "gr" && !gqLeft()) return toast("🚓 Já atacaram 4 vezes hoje e a polícia anda em cima das gangues. Amanhã há mais.");
    let G,
      n = 3,
      ti,
      sub,
      extra = 0,
      boss = false,
      tgt = {};
    if (kind === "gv") {
      const v = gqVan(arg);
      if (!v) return toast("🚐 Essa carrinha já chegou ao destino.");
      G = v.G;
      tgt = { id: v.id, v: v.v, op: v.op, a: v.a.i, z: v.N.z, nn: v.N.n };
      ti = `🚐 Emboscada à carrinha`;
      sub = `${G.e} ${esc(G.n)} levam ${eur(v.v)} em ${esc(gdName(v.op))} do ${esc(v.a.nm)} para ${esc(v.N.n)} (${esc(v.N.z)}). Três rounds.`;
    } else if (kind === "gb" || kind === "gc") {
      const c = D[arg];
      G = gqOwner(c);
      if (!G) return toast("Esse negócio já não é de nenhuma gangue.");
      const key = (kind === "gb" ? "b" : "c") + c.i;
      if (gqCd(key)) return toast(`${kind === "gb" ? "🏪 O negócio" : "🕳️ A cave"} ainda está em alerta. Volta daqui a ${obLeft(gqCd(key))}.`);
      if (kind === "gc" && !gqOp(G, c)) return toast("Esse negócio não tem nada na cave.");
      tgt = { b: c.i, key };
      if (kind === "gb") {
        ti = `🏪 Assalto ao ${c.nm}`;
        sub = `Negócio de ${esc(G.n)} em ${esc(c.pl)}. A caixa tem cerca de ${eur(gqTill(G, c))}. Três rounds.`;
      } else {
        n = 5;
        extra = 1;
        boss = gqLv(G.k) >= 4;
        ti = `🕳️ Assalto à cave do ${c.nm}`;
        sub = `${esc(OPT[gqOp(G, c)].n)} de ${esc(G.n)}: cerca de ${eur(gqStock(G, c))} em mercadoria. A cave está bem guardada: cinco rounds.`;
      }
    } else if (kind === "gr") {
      const R = S.ra;
      if (!R || !R.on) return;
      G = gqOf(R.g);
      const c = D[R.b];
      tgt = { b: R.b };
      ti = `🛡️ ${G.n} no ${c.nm}`;
      sub = `Vieram vingar-se. Três rounds, carta a carta. Em empate ganha quem defende.`;
    }
    if (!G) return;
    const mine = dfMine(n, kind, G.k);
    if (mine.length < n) return toast(`⚔️ Precisas de ${n} cartas de pessoas fora d${G.k === "CP" ? "a" : "os"} ${G.n.replace(/^(Os|A) /, "")}.`);
    RV.sel = mine.slice(0, 3).map((x) => x.i);
    const op = dfFoes(n, extra, G.k, boss),
      dg = dogBase(),
      ex = {},
      intel = gqIntel(G.k),
      spy = 1 + (intel >= 3 ? 1 : 0),
      tr = { spy, adr: 1, gm: 1 };
    if (kind === "gr" && tnHas(tgt.b)) ex.tun = ["⛏️ Reforço do túnel (+2)", 2];
    if (kind === "gr" && bzSec(tgt.b)) ex.seg = ["🛡️ Seguranças (+2)", 2];
    if (kind === "gr" && w2ObLv(D[tgt.b], "se")) ex.cam = [`📹 Câmaras das obras (+${w2ObLv(D[tgt.b], "se")})`, w2ObLv(D[tgt.b], "se")];
    if (kind === "gr" && dg) ex.dog = [`🐕 ${dg.nm} (+2)`, 2];
    if (kind === "gv" && intel >= 5) ex.inf = ["🕵️ Dica de um informador (+2)", 2];
    Object.keys(ex).forEach((k) => (tr[k] = 1));
    DLM = {
      mode: kind,
      gq: G.k,
      tgt,
      def: kind === "gr",
      n,
      wk: "",
      o: { nm: G.n, av: G.e },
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
      ti,
      sub,
      rules: [
        `${n} rounds: cada carta tua joga uma vez contra uma carta d${G.k === "CP" ? "a" : "os"} ${esc(G.n.replace(/^(Os|A) /, ""))}.`,
        dlRuleTxt(n, "a gangue"),
        `Trunfos: 🕵️ Espiar${spy > 1 ? " (2 vezes, graças aos informadores)" : ""}, 💪 Adrenalina (+2), 🎯 Golpe de mestre (até +3)${Object.values(ex).length ? ", " + Object.values(ex).map((x) => x[0]).join(", ") : ""}.`,
        kind === "gr" ? "Em caso de empate, ganha quem defende." : "Para ganhar tens de vencer mais rounds do que eles.",
        `Força média: a tua equipa ${dfAvg(mine)} · ${esc(G.n)} ${dfAvg(op)} (nível ${gqLv(G.k)}).`,
        "Se fechares a meio, os rounds que faltam contam como perdidos.",
      ],
      onEnd: dfEnd,
    };
    dlRender();
    if (!$("dDuel").open) $("dDuel").showModal();
  }
  function gqEnd(M, won) {
    const S = gqS(),
      G = gqOf(M.gq),
      T = M.tgt,
      k = M.mode,
      lines = [];
    let head;
    if (k === "gr") {
      const c = D[T.b];
      if (won) {
        const r = 800 + 400 * gqLv(G.k);
        sujo += r;
        head = "Negócio defendido!";
        lines.push(`${G.n} fugiram do ${c.nm}. +${eur(r)} sujos que deixaram para trás.`);
        nwAdd("🛡️", `${G.n} tentaram entrar no ${c.nm} e saíram a correr.`);
      } else {
        const lost = Math.floor(sujo * 0.1 * (1 - 0.25 * ((BS.lv || {}).cof || 0)) * (bzSec(c.i) ? 0.5 : 1));
        sujo -= lost;
        if (biz[c.i]) biz[c.i] = Date.now();
        head = `${G.n} vingaram-se`;
        lines.push(`Partiram as montras do ${c.nm}, levaram a receita e ${eur(lost)} sujos.`);
        nwAdd(G.e, `Vingança no ${c.nm}: montras partidas e a caixa vazia.`);
      }
      S.ra = null;
      mEv("defesa", won ? 1 : 0);
    } else {
      gqDay().n++;
      if (won) {
        S.w[G.k] = (S.w[G.k] || 0) + 1;
        S.h[G.k] = (S.h[G.k] || 0) + (k === "gc" ? 2 : 1);
      } else {
        S.l[G.k] = (S.l[G.k] || 0) + 1;
        wanted = wUp(wanted + 1);
        maxW = Math.max(maxW, wanted);
      }
      if (k === "gv") {
        S.amb[T.id] = Date.now();
        if (won) {
          const g = Math.round(T.v * 0.7);
          sujo += g;
          head = "Carrinha apanhada!";
          lines.push(`Ficaram com a carga: ${eur(T.v)} em ${gdName(T.op)}, vendida ao desbarato por ${eur(g)} sujos.`);
          nwAdd("🚐", `Carrinha d${G.k === "CP" ? "a" : "os"} ${G.n.replace(/^(Os|A) /, "")} assaltada a caminho de ${T.z}. Ninguém viu nada.`);
        } else {
          head = "A carrinha fugiu";
          lines.push("O motorista acelerou e a polícia apareceu. +1 estrela de procurado.");
        }
      } else if (k === "gb") {
        const c = D[T.b];
        S.cd[T.key] = Date.now() + 24 * 36e5;
        if (won) {
          const g = gqTill(G, c);
          sujo += g;
          head = "Caixa limpa!";
          lines.push(`Levaram ${eur(g)} da caixa do ${c.nm}.`);
          if (!cnt[c.i] && Math.random() < 0.35) {
            cnt[c.i] = 1;
            lines.push(`🎴 No cofre estava a escritura: ganhaste a carta ${c.nm}! Já o podes comprar.`);
            stats();
            album();
          }
          nwAdd("🏪", `Assalto ao ${c.nm}, em ${c.pl}. ${G.n} juram vingança.`);
        } else {
          const f = Math.min(2000, Math.floor(euros * 0.05));
          euros -= f;
          head = "Correu mal";
          lines.push(`Os seguranças d${G.k === "CP" ? "a" : "os"} ${G.n.replace(/^(Os|A) /, "")} estavam à espera. Fiança de ${eur(f)} e +1 estrela.`);
        }
      } else if (k === "gc") {
        const c = D[T.b],
          op = gqOp(G, c);
        S.cd[T.key] = Date.now() + 48 * 36e5;
        if (won) {
          const g = Math.round(gqStock(G, c) * 0.7);
          sujo += g;
          POL.pj = Math.min(100, POL.pj + 5);
          head = "Cave esvaziada!";
          lines.push(`Levaram a mercadoria da cave do ${c.nm} (${OPT[op].n}) e venderam-na por ${eur(g)} sujos. A Judiciária reparou (+5%).`);
          const oc = opCard(op);
          if (oc && !cnt[oc.i] && Math.random() < 0.3) {
            cnt[oc.i] = 1;
            lines.push(`🎴 E trouxeram o caderno da operação: ganhaste a carta ${oc.nm}!`);
            stats();
            album();
          }
          if (POL.pj >= 100) raid();
          nwAdd("🕳️", `Rusga misteriosa numa cave de ${c.pl}: a mercadoria desapareceu antes da polícia chegar.`);
        } else {
          POL.pj = Math.min(100, POL.pj + 8);
          head = "Apanhados na cave";
          lines.push("A cave estava cheia de gente. Fugiram pelo esgoto com a polícia atrás. +1 estrela e +8% de investigação.");
        }
      }
      /* com três golpes seguidos, a gangue vinga-se num dos teus negócios */
      const own = BIZ.filter((c) => biz[c.i]);
      if ((S.h[G.k] || 0) >= 3 && !S.ra && own.length) {
        const at = Date.now() + (1 + Math.random() * 4) * 36e5;
        S.ra = { g: G.k, b: own[Math.floor(Math.random() * own.length)].i, at, end: at + 4 * 36e5, on: false };
        S.h[G.k] = 0;
        lines.push(`⚠️ ${G.n} estão furiosos. Vão vingar-se num dos teus negócios nas próximas horas.`);
      }
    }
    M.endH = head;
    M.endTxt = lines.map(esc).join(" ");
    save();
    hud();
    ach();
    gqRefresh();
  }
  function gqTick() {
    const S = gqS(),
      now = Date.now();
    for (const id in S.amb) if (now - S.amb[id] > 864e5) delete S.amb[id];
    const R = S.ra;
    if (R) {
      if (!R.on && now >= R.at) {
        if (!biz[R.b]) {
          S.ra = null;
          return;
        }
        R.on = true;
        save();
        sfx("alarm");
        toast(`${gqOf(R.g).e} ${gqOf(R.g).n} estão a atacar o ${D[R.b].nm}! Tens 4 horas para defender em 🎯 Golpes › ⚔️ Rivais.`);
        nowUI();
      } else if (R.on && now > R.end) {
        const G = gqOf(R.g),
          c = D[R.b],
          lost = Math.floor(sujo * 0.1 * (1 - 0.25 * ((BS.lv || {}).cof || 0)) * (bzSec(c.i) ? 0.5 : 1));
        sujo -= lost;
        if (biz[c.i]) biz[c.i] = Date.now();
        S.ra = null;
        toast(`${G.e} Ninguém defendeu o ${c.nm}: ${G.n} levaram a receita e ${eur(lost)} sujos.`);
        nwAdd(G.e, `Vingança no ${c.nm}: montras partidas e a caixa vazia.`);
        save();
        hud();
      }
    }
    if (location.hash.slice(1) === "mapa" && MSUB === "mapa") markers();
    gqRefresh();
  }
  function gqRefresh() {
    if (location.hash.slice(1) === "golpes" && GSUB === "rivais") gqUI();
    if (document.body.dataset.v === "inicio") nowUI();
  }
  /* --- mapa --- */
  function gqSVG(k) {
    let s = "";
    const now = Date.now();
    gqVans(now).forEach((v) => {
      const P = gqVanPos(v, now),
        left = Math.max(1, (v.dep + v.dur - now) / 1000),
        on = sel.t === "v" && sel.v === v.id;
      s += `<line x1="${P.x.toFixed(1)}" y1="${P.y.toFixed(1)}" x2="${v.N.x}" y2="${v.N.y}" stroke="${v.G.col}" stroke-opacity=".45" stroke-width="${(4 * k).toFixed(1)}" stroke-dasharray="${(8 * k).toFixed(1)} ${(6 * k).toFixed(1)}"/><g class="gqv ${on ? "on" : ""}" data-gv="${v.id}" tabindex="0" role="button" aria-label="Carrinha de ${esc(v.G.n)}"><g transform="scale(${k})"><circle r="17" fill="${v.G.col}" stroke="#ffd166" stroke-width="3"/><text y="6" text-anchor="middle" font-size="16">🚐</text><circle cx="13" cy="-12" r="8" fill="#fff"/><text x="13" y="-8.5" text-anchor="middle" font-size="9.5">${v.G.e}</text></g><animateMotion dur="${left.toFixed(0)}s" fill="freeze" path="M${P.x.toFixed(1)} ${P.y.toFixed(1)} L${v.N.x} ${v.N.y}"/></g>`;
    });
    return s;
  }
  /* 16.5: o emblema da gangue fica na orla do território, mas sempre em terra (nunca no rio nem no mar) */
  function gqBadge(z) {
    const R = 79,
      pins = BIZ.map((c) => [c.bz.x, c.bz.y])
        .concat(Object.values(GPOS), POI.map((p) => [p[2], p[3]]), Z.map((q) => [q[1], q[2]])),
      dry = (x, y) => x >= mpCoast(y) + 14 && x < 1130 && mpRivers().every(([px, py, hw]) => Math.hypot(px - x, py - y) >= Math.min(hw, 24) + 6);
    let fb = null;
    for (const a of [-45, -135, 45, 135, -90, 0, 180, 90, -20, -70, -110, -160, 20, 70, 110, 160]) {
      const x = Math.round(z[1] + R * Math.cos((a * Math.PI) / 180)),
        y = Math.round(z[2] + R * Math.sin((a * Math.PI) / 180));
      if (!dry(x, y)) continue;
      if (pins.every(([px, py]) => Math.hypot(px - x, py - y) >= 22)) return [x, y];
      fb = fb || [x, y];
    }
    return fb || [z[1] + 56, z[2] - 56];
  }
  /* território de cada gangue: um círculo fixo da cor dela em cada zona */
  function gqTerrSVG(k) {
    let s = "";
    gqL().forEach((G) =>
      G.z.forEach((zn) => {
        const z = Z.find((x) => x[0] === zn);
        if (!z) return;
        s += `<circle class="gqz" cx="${z[1]}" cy="${z[2]}" r="78" fill="${G.col}" fill-opacity=".07" stroke="${G.col}" stroke-opacity=".55" stroke-width="${(3 * k).toFixed(1)}"/><g class="gqbd" transform="translate(${gqBadge(z).join(" ")}) scale(${k})"><circle r="11" fill="${G.col}" stroke="#fff" stroke-width="2"/><text y="4.5" text-anchor="middle" font-size="12">${G.e}</text></g>`;
      }),
    );
    return s;
  }
  function gqVanPanel(id) {
    const v = gqVan(id);
    if (!v) return `<div class="pk">Carrinha</div><h3>🚐 Já chegou</h3><p class="zd">A carrinha entregou a carga. Há outra daqui a pouco.</p>`;
    const G = v.G;
    return `<div class="pk">Carrinha · ${G.e} ${esc(G.n)}</div><h3>🚐 ${eur(v.v)} em ${esc(gdName(v.op))}</h3><p class="zd">Do ${esc(v.a.nm)} (${esc(v.a.pl)}) para ${v.N.e} ${esc(v.N.n)} (${esc(v.N.z)}). Chega daqui a ${obLeft(v.dep + v.dur)}.</p><button class="bb buy" data-gqv="${v.id}">⚔️ Emboscar · 3 rounds</button>`;
  }
  function gqBizPanel(c) {
    const G = gqOwner(c);
    if (!G) return "";
    const op = gqOp(G, c),
      cb = gqCd("b" + c.i),
      cc = gqCd("c" + c.i);
    return `<div class="gqp" style="--gc:${G.col}"><b>${G.e} Negócio d${G.k === "CP" ? "a" : "os"} ${esc(G.n.replace(/^(Os|A) /, ""))}</b><small>À frente: ${esc(REVT[c.lk.em] || c.nk)}${op ? ` · na cave: ${esc(OPT[op].n)}` : ""}</small><div class="hrow2"><button class="bb" data-gqb="${c.i}" ${cb ? "disabled" : ""}>🏪 ${cb ? `Em alerta · ${obLeft(cb)}` : `Assaltar · ${eur(gqTill(G, c))}`}</button>${op ? `<button class="bb" data-gqc="${c.i}" ${cc ? "disabled" : ""}>🕳️ ${cc ? `Em alerta · ${obLeft(cc)}` : `Cave · ${eur(Math.round(gqStock(G, c) * 0.7))}`}</button>` : ""}</div></div>`;
  }
  /* --- separador Golpes › Rivais --- */
  function gqCard() {
    const R = gqS().ra;
    if (!R || !R.on) return "";
    const G = gqOf(R.g),
      c = D[R.b];
    return `<div class="rva dfa"><div class="rvat"><span class="im unk">${G.e}</span><div><strong>🚨 ${esc(G.n)} estão no ${esc(c.nm)}</strong><p>⏳ Faltam ${obLeft(R.end)}. Se ninguém defender, levam a receita e 10% do dinheiro sujo.</p></div></div><div class="rvact"><button class="bb rvgo" data-gqr>⚔️ Defender · 3 rounds</button></div></div>`;
  }
  function gqUI() {
    const el = $("gqBox");
    if (!el) return;
    const S = gqS(),
      L = gqL();
    if (!S.sel || !gqOf(S.sel)) S.sel = "CP";
    const G = gqOf(S.sel),
      lv = gqLv(G.k),
      mem = gqMembers(G.k),
      bz = gqBiz(G),
      vans = gqVans().filter((v) => v.G.k === G.k),
      gc = gdCats();
    let h = gqCard() + `<div class="gqt">${L.map((g) => `<button class="gqtb ${g.k === G.k ? "on" : ""}" data-gqsel="${g.k}" style="--gc:${g.col}"><em>${g.e}</em><b>${esc(g.n.replace(/^(Os|A) /, ""))}</b><small>${"★".repeat(gqLv(g.k))}${"☆".repeat(5 - gqLv(g.k))}</small></button>`).join("")}</div>`;
    h += `<div class="gqh" style="--gc:${G.col}"><em>${G.e}</em><div><b>${esc(G.n)}</b><p>${esc(G.d)}</p><small>📍 ${G.z.map(esc).join(", ")}</small><small>⚔️ Ataques hoje: ${4 - gqLeft()} de 4 · 💪 Nível ${lv} · 🔥 Fúria ${S.h[G.k] || 0}/3 · 🕵️ ${gqIntel(G.k)} de ${mem.length} informadores · ⚔️ ${S.w[G.k] || 0} vitórias, ${S.l[G.k] || 0} derrotas</small></div></div>`;
    h += qgCard(G);
    h += `<h3 class="hq">🚐 Na rua agora</h3>${
      vans.length
        ? `<div class="rtl">${vans
            .map((v) => {
              const p = gqVanPos(v).p;
              return `<div class="rtr"><b>🚐 ${esc(v.a.nm)} → ${v.N.e} ${esc(v.N.n)} (${esc(v.N.z)})</b><small>${gc[gdCat(v.op)][0]} ${eur(v.v)} em ${esc(gdName(v.op))} · chega daqui a ${obLeft(v.dep + v.dur)}</small><div class="fpbar"><i style="width:${Math.round(p * 100)}%"></i></div><button class="bb buy" data-gqv="${v.id}">⚔️ Emboscar · 3 rounds</button></div>`;
            })
            .join("")}</div>`
        : `<p class="rvcalm">Nenhuma carrinha d${G.k === "CP" ? "a" : "os"} ${esc(G.n.replace(/^(Os|A) /, ""))} na estrada agora. Saem de 50 em 50 minutos: aparecem no 🗺️ Mapa a andar.</p>`
    }`;
    h += `<h3 class="hq">🏪 Negócios d${G.k === "CP" ? "a" : "os"} ${esc(G.n.replace(/^(Os|A) /, ""))} <small>(${bz.length})</small></h3>${
      bz.length
        ? `<div class="gql">${bz
            .map((c) => {
              const op = gqOp(G, c),
                cb = gqCd("b" + c.i),
                cc = gqCd("c" + c.i);
              return `<div class="gqn"><div class="ngh"><span class="bico" style="--bc:${cnt[c.i] ? c.lk.col : G.col}">${cnt[c.i] ? c.lk.em : "❓"}</span><div><strong>${cnt[c.i] ? esc(c.nm) : "Negócio por descobrir"}</strong><small>📍 ${esc(c.pl)} · ${cnt[c.i] ? "🎴 tens a carta" : "🎴 carta por encontrar"}</small></div></div><p class="ngr">🏪 À frente: ${cnt[c.i] ? esc(REVT[c.lk.em] || c.nk) : "ninguém sabe bem o quê"}${op ? `<br>🕳️ Na cave: ${esc(OPT[op].n)}` : "<br>🚫 Sem cave"}</p><div class="hrow2"><button class="bb" data-gqb="${c.i}" ${cb ? "disabled" : ""}>🏪 ${cb ? `Em alerta · ${obLeft(cb)}` : `Assaltar a caixa · ${eur(gqTill(G, c))}`}</button>${op ? `<button class="bb" data-gqc="${c.i}" ${cc ? "disabled" : ""}>🕳️ ${cc ? `Em alerta · ${obLeft(cc)}` : `Assaltar a cave · ${eur(Math.round(gqStock(G, c) * 0.7))}`}</button>` : ""}</div></div>`;
            })
            .join("")}</div>`
        : `<p class="rvcalm">Já não têm negócios: são todos teus!</p>`
    }<p class="hbase">Assaltar a caixa: 3 rounds, às vezes encontras a carta do negócio. Assaltar a cave: 5 rounds, mais dinheiro e às vezes a carta da operação. Cada vitória deixa-os mais furiosos e mais fortes. Comprar um negócio da zona tira-o à gangue.</p>`;
    h += `<h3 class="hq">👥 Membros <small>(${mem.filter((c) => cnt[c.i]).length} de ${mem.length})</small></h3><div class="gqm">${mem
      .map((c) => (cnt[c.i] ? `<button class="gqmi" data-i="${c.i}"><span class="im">${pic(c)}</span><small>${esc(c.nk)}</small></button>` : `<span class="gqmi lk"><span class="im">❔</span><small>${esc(c.role.split(" ")[0])}</small></span>`))
      .join("")}</div>`;
    el.innerHTML = h;
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t.closest) return;
    const gv = t.closest("#mk .gqv");
    if (gv) return select("v", gv.dataset.gv);
    const a = t.closest("[data-gqv]");
    if (a) return dfStart("gv", a.dataset.gqv);
    const b = t.closest("[data-gqb]");
    if (b) return dfStart("gb", +b.dataset.gqb);
    const c = t.closest("[data-gqc]");
    if (c) return dfStart("gc", +c.dataset.gqc);
    if (t.closest("[data-gqr]")) return dfStart("gr");
    const s = t.closest("[data-gqsel]");
    if (s) {
      gqS().sel = s.dataset.gqsel;
      save();
      return gqUI();
    }
    const m = t.closest(".gqmi[data-i]");
    if (m) return view(+m.dataset.i);
  });
  setInterval(gqTick, 30000);
  setTimeout(gqTick, 3500);
