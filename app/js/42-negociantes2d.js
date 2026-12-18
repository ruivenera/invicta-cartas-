  /* ================= Invicta 16.1: as lojas dos negociantes em 2D ================= */
  /* Cada negociante tem a sua loja, desenhada pelo que mais gosta de comprar: armazém do porto, mercearia e adega,
     boutique de contrafação, loja de eletrónica, sala de jogo ou clube. Ele está ao balcão, há um guarda-costas,
     clientes esquisitos, o quadro dos preços de hoje, a porta das traseiras e o cais da carrinha.
     Falar com ele, usar a balança, o quadro ou a porta abre a loja dele (vender, stock, mercado e melhorias). */
  function w2NegTema(cat) {
    return (
      {
        carga: { fl: "cimento", f1: "#8f9298", f2: "#83868c", wl: "#5f6b78", wb: "#e0b028", dark: 0.18, nm: "Armazém" },
        comes: { fl: "madeira", f1: "#a0714a", f2: "#8c5f3d", wl: "#f2ead8", wb: "azul", dark: 0.14, nm: "Mercearia" },
        moda: { fl: "mosaico", f1: "#efe9df", f2: "#e2dacd", wl: "#e9e3d6", wb: "madeira", dark: 0.06, nm: "Boutique" },
        tech: { fl: "borracha", f1: "#30353f", f2: "#2b3039", wl: "#2b3a52", wb: "#1d2738", dark: 0.22, nm: "Eletrónica" },
        jogo: { fl: "alcatifa", f1: "#1f4a33", f2: "#1b412d", wl: "#2a3a2a", wb: "madeira", dark: 0.38, nm: "Sala de jogo" },
        noite: { fl: "escuro", f1: "#2a2340", f2: "#211b34", wl: "#2e2346", wb: "#160f24", dark: 0.46, nm: "Clube" },
      }[cat] || { fl: "cimento", f1: "#8f9298", f2: "#83868c", wl: "#5f6b78", wb: "", dark: 0.15, nm: "Loja" }
    );
  }
  function w2NegRota(k) {
    return OB.rt.filter((r) => r.n === k).sort((a, b) => a.t + a.d - (b.t + b.d))[0] || null;
  }
  function w2Neg(k, de) {
    const N = ngL()[k],
      c = ngCard(N),
      S = w2New("neg", c, 12),
      gc = gdCats(),
      cat = N.lo,
      th = (S.th = Object.assign({}, w2NegTema(cat))),
      A = (o) => w2Add(S, Object.assign({ ac: "deco" }, o)),
      spot = (x, y, d) => w2Spot(S, x, y, d, false),
      I = { carga: ["📦", "⚙️", "🛢️"], comes: ["🍷", "🧀", "🍖"], moda: ["👜", "⌚", "👟"], tech: ["📱", "💻", "🎧"], jogo: ["🃏", "🎲", "🪙"], noite: ["🍾", "🍸", "💿"] }[cat] || ["📦"];
    S.ng = k;
    S.N = N;
    S.kd = "neg";
    S.ti = `${N.e} ${N.n}`;
    S.su = `📍 ${N.z} · ${th.nm}`;
    S.door = [4, 5];
    S.fach = true;
    S.opOn = true;
    if (S.nt && cat !== "noite" && cat !== "jogo") th.dark = Math.min(0.42, th.dark + 0.16);
    w2Mat(S);
    /* armazém das traseiras (com a porta das traseiras) */
    w2FZ(S, 0, 0, 3, 2, "cimento", "#8a857c", "#807b73");
    w2WZ(S, 0, 3, "#6b6258", "");
    w2WV(S, 4, 0, 2);
    w2WH(S, 3, 0, 3, { gap: [3], lb: "PRIVADO" });
    A({ x: 0, y: 0, w: 2, h: 1, hz: 34, dr: w2dPrat, c1: "#6b5a48", ic: [gc[N.lo][0], gc[N.li][0], "📦"], it: [gc[N.lo][0], gc[N.li][0]], nm: "Estante da mercadoria", fala: "Tudo com etiqueta. Nada com fatura." });
    A({ x: 2, y: 0, hz: 20, dr: w2dCx, c1: "#c8a165", c2: "#9a7444", ic: [gc[N.lo][0]], nm: "Caixotes", fala: "Chegou hoje. Ninguém viu nada." });
    A({ id: "tras", x: 0, y: 2, hz: 30, dr: w2dCx, c1: "#4b5563", c2: "#374151", ic: ["🚪"], fd: "painel", ac: "ngu", nm: "Porta das traseiras", at: [[1, 2], [0, 1]], bd: () => "🤝" });
    A({ x: 2, y: 2, hz: 22, dr: w2dCofre, nm: "Cofre do negociante", fala: "Este cofre não é meu. Melhor não mexer." });
    /* escritório com o quadro dos preços */
    w2FZ(S, 7, 0, 9, 2, "alcatifa", "#5b2a35", "#532630");
    w2WZ(S, 7, 9, "#7a5a3c", "madeira");
    w2WV(S, 7, 0, 2, { g: 1 });
    w2WH(S, 3, 7, 9, { gap: [7], g: 1, lb: "ESCRITÓRIO" });
    A({ x: 8, y: 1, w: 2, h: 1, hz: 14, dr: w2dSecr, ic: "📒", nm: "Livro de contas", fala: "Contas à moda antiga. A lápis." });
    A({ x: 9, y: 0, hz: 22, dr: w2dCofre, nm: "Cofre", fala: "Quem tem cofre tem segredos." });
    S.wall.push({ t: "janela", x: 8, w: 1, n: S.nt });
    /* o quadro dos preços de hoje, na parede do meio */
    const L = Object.keys(gc)
      .sort((a, b) => ngMult(N, b) - ngMult(N, a))
      .slice(0, 4)
      .map((q) => `${gc[q][0]} ${gc[q][1].split(" ")[0].slice(0, 8).toUpperCase().padEnd(9)}${ngMult(N, q) >= 1 ? "+" : ""}${Math.round((ngMult(N, q) - 1) * 100)}%`);
    S.wall.push({ t: "painel", x: 4, w: 3, L });
    A({ id: "precos", x: 4, y: 0, w: 3, h: 1, st: true, hz: 50, tp: 0, dr: () => {}, ac: "ngm", nm: "Quadro dos preços", at: [[5, 0], [4, 0], [6, 0], [5, 1]] });
    /* balcão com a balança e o negociante atrás */
    A({ id: "bal", x: 2, y: 4, w: 5, h: 1, hz: 17, dr: w2dCx, c1: cat === "moda" ? "#f4f1ea" : cat === "tech" ? "#c9d2dc" : "#7a5230", c2: cat === "moda" ? "#8a6a44" : cat === "tech" ? "#3a4150" : "#4b2e19", fd: "painel", ic: ["", "", I[1], "", I[2]], nm: "Balcão", fala: "Aqui negoceia-se olhos nos olhos." });
    A({ id: "balanca", x: 3, y: 4, hz: 10, oz: 17, tp: 26, so: false, zk: 0.4, dr: w2dBalanca, ac: "ngv", nm: "Balança", at: [[3, 5], [2, 5], [4, 5]], bd: () => (Object.values(ngStock()).some((v) => v >= 1) ? "💰" : "") });
    /* cais da carrinha */
    w2FZ(S, 7, 7, 9, 11, "cimento", "#8f9298", "#83868c");
    A({ x: 7, y: 7, w: 3, h: 5, st: true, dr: (x, o) => w2dBaia(x, o), ac: "" });
    const rt = w2NegRota(k);
    if (rt) A({ id: "van", x: 7, y: 9, w: 3, h: 2, hz: 18, tp: 8, dr: w2dVan, ac: "ngvan", nm: "Carrinha a descarregar", bd: () => "🚐 " + w2NegEta(k) });
    else A({ id: "van", x: 7, y: 9, w: 3, h: 2, st: true, dr: (x, o) => w2dLinha(x, Object.assign({}, o, { y: 10.6, h: 0.2 })), ac: "ngvan", nm: "Cais da carrinha", at: [[6, 9], [6, 10], [8, 8]], bd: () => "🚐" });
    A({ x: 9, y: 7, hz: 24, dr: w2dPipa, c1: "#2a5a8a", nm: "Bidão", fala: "Gasóleo para a carrinha." });
    /* a loja de cada um */
    if (cat === "carga") {
      [0, 1].forEach((x) => A({ x, y: 6 + x * 2, w: 2, h: 1, hz: 26, dr: w2dCx, c1: "#c8a165", c2: "#9a7444", ic: ["📦", "📦"], nm: "Paletes", fala: "Contentor de Roterdão. Ou de Leixões. Tanto faz." }));
      A({ x: 3, y: 8, w: 2, h: 2, dr: w2dCarro, c1: "#f4c20d", lb: "EMPILHADOR", nm: "Empilhador", fala: "Só conduz quem tem carta. Ou quem tem lata." });
      A({ x: 0, y: 10, w: 2, h: 1, hz: 34, dr: w2dPrat, c1: "#5f6b78", ic: ["⚙️", "🔩", "🛞"], nm: "Estante de peças", fala: "Peças de carros que ainda andam por aí." });
    } else if (cat === "comes") {
      [6, 7, 8].forEach((y) => A({ x: 0, y, hz: 26, dr: w2dPipa, lb: y === 7 ? "TINTO" : "", nm: "Pipa", fala: "Vinho que nunca viu um selo." }));
      A({ x: 2, y: 7, w: 2, h: 1, hz: 16, dr: w2dCx, c1: "rgba(210,235,255,.5)", c2: "#7a5230", fd: "vid", ic2: ["🧀", "🍖", "🐟"], ic: ["🧀", "🍖"], nm: "Vitrine dos queijos", fala: "Queijo da Serra a sério. Ou parecido." });
      A({ x: 2, y: 10, w: 3, h: 1, hz: 13, tp: 34, dr: w2dBanca, c1: "#2a9d8f", ic: ["🍊", "🥖", "🍷"], nm: "Banca", fala: "Fruta da época. A época é sempre." });
      S.wall.push({ t: "prateleira", x: 1, w: 2, gar: 1 });
    } else if (cat === "moda") {
      [0, 2].forEach((x) => A({ x, y: 6, w: 1, h: 3, hz: 30, dr: w2dPrat, c1: "#e9edf1", c2: "#a7b3c0", ic: ["👕", "👗", "🧥"], it: ["👜", "👟"], nm: "Arara", fala: "Marcas italianas feitas em Felgueiras." }));
      A({ x: 4, y: 7, hz: 30, dr: w2dCx, c1: "#e9e3d6", c2: "#c8a165", ic: ["🧥"], isz: 16, icy: -8, ins: 8, nm: "Manequim", fala: "Este casaco tem 7 bolsos secretos." });
      A({ x: 0, y: 10, w: 3, h: 1, hz: 18, dr: w2dCx, c1: "rgba(210,235,255,.55)", c2: "#3a2a5e", fd: "vid", ic2: ["⌚", "👜", "🕶️"], ic: ["⌚", "🕶️"], nm: "Vitrine dos relógios", fala: "Rolex a 50 euros. Trabalha que é uma maravilha." });
      S.wall.push({ t: "espelho", x: 1, w: 2 });
    } else if (cat === "tech") {
      [
        [0, 6],
        [3, 7],
        [0, 9],
      ].forEach(([x, y]) => A({ x, y, w: 2, h: 1, hz: 14, dr: w2dCx, c1: "#e9edf1", c2: "#5d7a96", ic: ["📱", "💻"], nm: "Mesa de telemóveis", fala: "Desbloqueado. Não perguntes de quem era." }));
      A({ x: 4, y: 10, hz: 16, dr: w2dCx, c1: "#3a4150", c2: "#262a33", ic: ["🔧", "📟"], nm: "Bancada de reparações", fala: "Troco o ecrã em dez minutos. E o IMEI em cinco." });
      S.wall.push({ t: "painel", x: 0, w: 3, L: ["  IPHONE 17  250€", "  PLAYSTATION 99€", "  CARTÕES   ???"] });
    } else if (cat === "jogo") {
      A({ x: 0, y: 6, w: 2, h: 1, hz: 14, an: true, dr: w2dMaq, cat: "jogo", nm: "Roleta", fala: "Tudo no vermelho! Outra vez!" });
      A({ x: 2, y: 9, w: 3, h: 1, hz: 14, dr: w2dCx, c1: "#1f6b45", c2: "#5b3a1e", ic: ["🃏", "🪙", "♠️"], nm: "Mesa de póquer", fala: "Ninguém se levanta antes de amanhecer." });
      [6, 7].forEach((y) => A({ x: 0, y: y + 2, hz: 30, tp: 6, an: true, dr: w2dSlot, nm: "Slot machine", fala: "Esta paga. Às vezes." }));
      [2, 3, 4].forEach((x) => spot(x, 10, 3));
    } else {
      w2Add(S, { x: 0, y: 6, w: 1, h: 3, hz: 9, dr: w2dSofa, c1: "#6a1b9a", ac: "deco", nm: "Sofá", fala: "Aqui senta-se quem paga." });
      A({ x: 2, y: 8, w: 2, h: 2, fl: true, an: true, so: false, dr: w2dPista, nm: "Pista", fala: "A música nunca para." });
      A({ x: 0, y: 10, w: 3, h: 1, hz: 17, dr: w2dCx, c1: "#1a1426", c2: "#3a1d52", fd: "painel", ic: ["🍸", "🍾", "🥃"], nm: "Bar", fala: "Duas garrafas para a mesa do canto." });
      S.wall.push({ t: "neon", x: 0, w: 3, s: N.n.split(" ")[0].toUpperCase(), c: "#ff3fa4" });
      S.disco = { x: 3, y: 9 };
    }
    [
      [1, 5, 3],
      [5, 6, 3],
      [6, 8, 2],
      [3, 6, 0],
      [5, 9, 1],
    ].forEach(([x, y, d]) => spot(x, y, d));
    w2Spot(S, 3, 5, 3, false);
    S.sp[S.sp.length - 1].reg = true;
    [
      [1, 1],
      [5, 1],
      [8, 1],
      [2, 6],
      [5, 7],
      [8, 9],
      [2, 9],
    ].forEach(([x, y]) => w2Lamp(S, x, y, th.dark > 0.3 ? 95 : 120, cat === "noite" ? "255,90,200" : cat === "jogo" ? "255,200,90" : "255,214,140"));
    /* pessoas: o negociante ao balcão, o guarda-costas e os clientes */
    const ng = w2Ch({ k: "ng", x: 4, y: 3, d: 0, hx: 4, hy: 3, hd: 0, lk: w2LookC(c), nm: N.n, ro: "Negociante · " + N.z, c, sp: 1.2, ai: w2AiStaff, zone: [2, 3, 6, 3], at: [[4, 5], [3, 5], [5, 5]] });
    S.ch.push(ng);
    S.regCh = ng;
    S.ngCh = ng;
    S.ch.push(w2Ch({ k: "seg", x: 7, y: 4, d: 1, hx: 7, hy: 4, hd: 1, lk: { sk: SK[(k * 3) % SK.length], hc: "#111", o: "#1b1b22", h: "buzz", b: "trim", fem: false, p: "#111", a: ["shades"] }, nm: "Guarda-costas", ro: "Não sorri. Nunca.", ai: w2AiStaff }));
    if (ngTrust(N) >= 4) S.ch.push(w2Ch({ k: "staff", x: 1, y: 1, d: 3, hx: 1, hy: 1, hd: 3, lk: w2LookR(k * 17 + 5), nm: "Ajudante", ro: "Arruma a mercadoria", ai: w2AiStaff, zone: [0, 1, 3, 2] }));
    S.cliN = Math.min(4, 1 + Math.floor(ngTrust(N) / 3));
    for (let q = 0; q < S.cliN - 1; q++) w2NovoCli(S, true);
    S.cliT = 2;
    let me;
    if (de === "fica") me = w2Me(4, 7);
    else {
      me = w2Me(4.5, S.H + 0.6);
      me.p = [
        [5, S.H - 1],
        [4, 7],
      ];
      me.d = 3;
    }
    S.me = me;
    S.ch.push(me);
    S.tick = () => {
      const vis = S.ch.filter((h) => h.k === "cli" && !h.out).length;
      if (vis < S.cliN && W2.t > S.cliT) {
        S.cliT = W2.t + 5 + Math.random() * 7;
        w2NovoCli(S, false);
      }
    };
    S.glow = (x, t) => w2GlowStd(S, x, t);
    S.home = () => w2HomeNeg(S);
    S.info = (o) => w2InfoNeg(S, o);
    S.act = (o) => w2ActNeg(S, o);
    S.btn = (a) => w2BtnNeg(S, a);
    S.live = (q) => (q === "eta" ? w2NegEta(k) : q === "cap" ? eur(ngCap(N)) : null);
    /* 16.13: loja desenhada à mão (a imagem tem a mesma disposição desta grelha) */
    const art = ngArt(N);
    if (art.s) w2NegSkin(S, art.s);
    return S;
  }
  /* com a imagem, quem está pintado nela não anda desenhado por cima (clientes, guarda, ajudante). O negociante
     continua lá, invisível, no sítio onde está pintado: tocas-lhe e ele fala. O quadro mostra os preços de hoje
     por cima dos pintados. As zonas de tocar, os sinais, o caminho e tu ficam iguais. */
  function w2NegSkin(S, src) {
    const im = new Image();
    im.decoding = "async";
    im.onload = () => {
      if (W2 && W2.S === S) S.bg = null;
    };
    im.src = src;
    S.skin = im;
    const ng = S.ngCh;
    S.ch = S.ch.filter((h) => h === S.me || h === ng);
    S.cliN = 0;
    S.glow = null;
    if (ng) {
      ng.x = ng.hx = 4.4;
      ng.y = ng.hy = 3;
      ng.d = ng.hd = 0;
      ng.ai = null;
      ng.drw = () => {};
    }
    const N = S.N,
      gc = gdCats();
    S.skinFx = (x) => {
      /* quadro dos preços: por cima do que vem pintado, com os de hoje */
      const L = Object.keys(gc)
          .sort((a, b) => ngMult(N, b) - ngMult(N, a))
          .slice(0, 4),
        X = 136,
        Y = 7,
        w = 97,
        h = 44;
      x.fillStyle = "#141914";
      w2RR(x, X, Y, w, h, 3);
      x.fill();
      L.forEach((q, i) => {
        const v = Math.round((ngMult(N, q) - 1) * 100),
          yy = Y + 7 + i * 10;
        w2Em(x, gc[q][0], X + 9, yy, 7);
        x.textAlign = "left";
        x.fillStyle = "#f4ead2";
        x.font = "700 6.4px Inter,system-ui,sans-serif";
        x.textBaseline = "middle";
        x.fillText(gc[q][1].split(" ")[0].toUpperCase().slice(0, 10), X + 17, yy + 0.5);
        x.textAlign = "right";
        x.fillStyle = v >= 0 ? "#7CFC9A" : "#ff8a7a";
        x.fillText(`${v >= 0 ? "+" : ""}${v}%`, X + w - 6, yy + 0.5);
      });
      x.textAlign = "left";
    };
  }
  function w2NegEta(k) {
    const r = w2NegRota(k);
    if (!r) return "";
    const m = Math.max(0, Math.ceil((r.t + r.d - Date.now()) / 6e4));
    return m ? `${m} min` : "a chegar";
  }
  function w2dBalanca(x, o) {
    const X = w2X(o.x) + 5,
      Y = w2Y(o.y) - (o.oz || 0) + 6;
    w2Box(x, X, Y, 22, 13, 6, "#c9ced6", "#8d96a3", 2);
    x.fillStyle = "#e9edf1";
    x.beginPath();
    x.ellipse(X + 11, Y - 8, 10, 4, 0, 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = "#8d96a3";
    x.lineWidth = 1;
    x.stroke();
    x.fillStyle = "#0d1f14";
    x.fillRect(X + 6, Y - 3, 10, 4);
    w2Tx(x, "0,00", X + 11, Y - 1, 3.5, "#7CFC9A", 700);
    w2Em(x, "💰", X + 11, Y - 10, 8);
  }
  function w2NegTab(S, t) {
    ngOpen(S.ng);
    if (!$("dNeg") || !$("dNeg").open) return;
    NGP.tab = t;
    ngUI();
    $("dNeg").addEventListener("close", () => setTimeout(w2Again, 30), { once: true });
  }
  function w2HomeNeg(S) {
    const N = S.N,
      gc = gdCats(),
      t = ngTrust(N);
    return `<div class="w2ph"><span class="w2pc">${pic(ngCard(N))}</span><div><b>${N.e} ${esc(N.n)}</b><small>📍 ${esc(N.z)} · ${esc(w2NegTema(N.lo).nm)} · 🤝 ${t}/10</small></div></div>
<div class="w2st"><span>❤️ ${gc[N.lo][0]} 👍 ${gc[N.li][0]} 🚫 ${gc[N.ha][0]}</span><span>💵 Compra hoje <b data-w2v="cap">${eur(ngCap(N))}</b></span>${ngDeal(N) ? `<span>🤝 Acordo <b>+${Math.round(ngDeal(N) * 100)}%</b></span>` : ""}${w2NegRota(S.ng) ? `<span>🚐 <b data-w2v="eta">${w2NegEta(S.ng)}</b></span>` : ""}</div>
${(ST.w2n || 0) < 4 ? `<p class="w2hint">Fala com ele ao balcão. A <b>balança</b> é para vender, o <b>quadro</b> mostra os preços e a <b>porta das traseiras</b> as melhorias.</p>` : ""}
<div class="w2pb"><button class="bb col" data-w2a="ir:balanca">💰 Vender</button><button class="bb" data-w2a="ir:precos">📈 Preços</button><button class="bb" data-w2a="ir:tras">🤝 Melhorias</button><button class="bb" data-w2a="ir:van">🚐</button></div>`;
  }
  function w2InfoNeg(S, o) {
    const N = S.N;
    if (o.k === "ng")
      return `<div class="w2ph"><span class="w2pc">${pic(ngCard(N))}</span><div><b>${esc(N.n)}</b><small>“${esc(ngQuote(N))}”</small></div></div><div class="w2pb"><button class="bb col" data-w2a="ng:v">💰 Vender</button><button class="bb" data-w2a="ng:s">📦 Stock</button><button class="bb" data-w2a="ng:m">📈 Mercado</button><button class="bb" data-w2a="ng:u">🤝 Melhorias</button></div><div class="w2pb w2pb2"><button class="bb ${ngHagOk(N) ? "col" : ""}" data-w2a="hag">💬 Regatear a próxima entrega${ngDeal(N) ? ` (acordo +${Math.round(ngDeal(N) * 100)}%)` : ""}</button></div>`;
    if (o.k) return w2InfoCh(o);
    if (o.ac === "ngvan") {
      const r = w2NegRota(S.ng);
      return `<p class="w2pt">🚐 Cais da carrinha</p><p class="w2hint">${r ? `Uma carrinha tua vem a caminho com ${eur(r.raw)} em mercadoria. Chega daqui a <b data-w2v="eta">${w2NegEta(S.ng)}</b>.` : "Manda uma carrinha de uma das tuas caves com a mercadoria que ele quer."}</p><div class="w2pb"><button class="bb col" data-w2a="ngsend">🚐 Mandar uma carrinha</button><button class="bb" data-w2a="ng:s">📦 O meu stock</button></div>`;
    }
    const tx = { ngv: ["💰 Balança", "Pesa a mercadoria e paga em dinheiro sujo."], ngm: ["📈 Quadro dos preços", "Quanto paga hoje por cada coisa, e quem paga mais na cidade."], ngu: ["🤝 Porta das traseiras", "Jantares, armazém, porta das traseiras e exclusividade: tudo para ganhar a confiança dele."] }[o.ac];
    if (tx) return `<p class="w2pt">${tx[0]}</p><p class="w2hint">${tx[1]}</p>`;
    return `<p class="w2pt">${esc(o.nm || "")}</p>`;
  }
  function w2ActNeg(S, o) {
    const N = S.N,
      me = S.me;
    if (o.k === "ng") {
      w2Say(o, ngQuote(N), 3);
      hapt("leve");
      return w2Info(o);
    }
    if (o.k) {
      const L = o.k === "seg" ? ["Mãos onde eu as veja.", "O patrão está ocupado. Para ti não."] : w2Lines("neg");
      w2Say(o, w2Rnd(L), 2.6);
      return w2Info(o);
    }
    if (o.ac === "ngv") return w2NegTab(S, "v");
    if (o.ac === "ngm") return w2NegTab(S, "m");
    if (o.ac === "ngu") return w2NegTab(S, "u");
    if (o.ac === "ngvan") return w2Info(o);
    if (o.fala) w2Say(me, o.fala, 2.6);
    return w2Info(o);
  }
  function w2BtnNeg(S, a) {
    if (a.startsWith("ir:")) {
      const o = S.objs.find((q) => q.id === a.slice(3));
      if (o) w2Pick(o);
      return;
    }
    if (a === "eu") return w2EuPan();
    if (a.startsWith("eu:")) return w2EuSet(+a.slice(3));
    if (a.startsWith("ng:")) return w2NegTab(S, a.slice(3));
    if (a === "hag") return w2HagPan(S);
    if (a.startsWith("hag:")) return w2Hag(S, +a.slice(4));
    if (a === "ngsend") {
      const k = S.ng;
      w2Close();
      return vdOpen(null, k);
    }
  }
  /* entradas: painel do negociante no mapa e a janela da loja */
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-w2neg]");
    if (!t) return;
    e.preventDefault();
    try {
      w2Open("neg", +t.dataset.w2neg, "porta");
    } catch (er) {
      errLog("w2Neg: " + er.message, er.stack);
      toast("Não deu para entrar agora. Tenta outra vez.");
      try {
        w2Close();
      } catch (e2) {}
    }
  });
