  /* ================= Invicta 15.1: mercadoria, carrinhas, negociantes e túneis ================= */
  /* As caves produzem mercadoria. Uma carrinha leva-a a um negociante (há um em cada zona do Porto, com sítio no mapa)
     ou vende-se à porta, mais barato. Os túneis ligam negócios: juntam a mercadoria, escondem as carrinhas e aparecem no mapa.
     Só funções e var aqui: o mapa e os negócios são desenhados antes de este módulo correr. */
  function gdCats() {
    return { moda: ["👜", "Moda e luxo"], tech: ["📱", "Eletrónica e papéis"], carga: ["📦", "Carga e peças"], comes: ["🍷", "Comes e bebes"], jogo: ["🎲", "Jogo e esquemas"], noite: ["🌙", "Noite"] };
  }
  function gdCat(op) {
    const M = {
      moda: ["falso", "zsapatilhas", "zarte", "zouro"],
      tech: ["pirata", "telem", "cartoes", "notas", "bilhetes", "maquinas", "faturas"],
      carga: ["contra", "zporto", "zmalas", "motas", "zdesmanche"],
      comes: ["francesinha", "zvinho", "zbagaco", "zpeixe", "zsjoao"],
      jogo: ["jogo", "zcasino", "zapostas", "zcorridas", "zagiota", "zexames", "zhostel", "cofres"],
      noite: ["droga", "znoite", "zhaxixe", "zestufa"],
    };
    for (const k in M) if (M[k].includes(op)) return k;
    return "carga";
  }
  function gdName(op) {
    return (
      {
        falso: "malas e relógios",
        contra: "caixotes sem fatura",
        jogo: "fichas e baralhos",
        droga: "encomendas da noite",
        zvinho: "garrafas de Porto falso",
        zcasino: "fichas do casino",
        zagiota: "dívidas para cobrar",
        zdesmanche: "peças de carros",
        zporto: "caixas de contentor",
        zarte: "quadros falsos",
        zhaxixe: "fardos da lancha",
        zestufa: "plantas da estufa",
        zouro: "barras de ouro",
        zmalas: "malas trocadas",
        znoite: "saquinhos da pista",
        francesinha: "francesinhas",
        pirata: "filmes piratas",
        bilhetes: "bilhetes falsos",
        telem: "telemóveis",
        motas: "peças de motas",
        maquinas: "máquinas viciadas",
        faturas: "faturas falsas",
        cofres: "caixas de cofres",
        cartoes: "cartões clonados",
        notas: "notas falsas",
        zbagaco: "garrafões de bagaço",
        zpeixe: "caixas de peixe",
        zsjoao: "foguetes",
        zhostel: "reservas de quartos",
        zexames: "enunciados de exames",
        zsapatilhas: "sapatilhas",
        zapostas: "boletins de apostas",
        zcorridas: "apostas das corridas",
      }[op] || "mercadoria"
    );
  }
  /* um negociante por zona: [zona, nome, emoji, adora, gosta, não quer, frase] */
  function ngL() {
    if (ngL.c && ngL.c.n === Z.length) return ngL.c.l;
    const R = [
      ["Leça da Palmeira", "Zé Refinaria", "🛢️", "carga", "comes", "moda", "Compra tudo o que caiba num bidão."],
      ["Leixões", "Capitão Gaspar", "⚓", "carga", "noite", "comes", "Despacha contentores para Roterdão sem perguntas."],
      ["Matosinhos", "Dona Ermelinda da Lota", "🐟", "comes", "moda", "tech", "Paga em notas molhadas, mas paga bem."],
      ["NorteChopping", "Kevin das Sapatilhas", "👟", "moda", "tech", "carga", "Revende tudo no parque de estacionamento, piso -2."],
      ["Foz", "Dr. Vasconcelos", "🎩", "moda", "jogo", "comes", "Só compra o que tiver ar de caro."],
      ["Boavista", "Madame Odete", "💎", "moda", "noite", "carga", "Tem uma galeria de arte que nunca abre ao público."],
      ["Baixa", "Sr. Albano dos Penhores", "🏦", "tech", "moda", "noite", "Casa de penhores na Rua do Almada desde 1971."],
      ["Bolhão", "Tia Custódia", "🥬", "comes", "jogo", "tech", "Debaixo das couves há sempre espaço."],
      ["Ribeira", "Joaquim do Rabelo", "🛶", "comes", "carga", "tech", "Leva a mercadoria rio acima, de noite."],
      ["Gaia", "Mestre Adegueiro", "🍷", "comes", "moda", "noite", "Mistura tudo nas pipas e ninguém dá por nada."],
      ["Campanhã", "Russo da Estação", "🚆", "carga", "tech", "comes", "Carrega tudo no comboio das 5h12."],
      ["Estádio do Dragoeiro", "Chico da Claque", "🐉", "jogo", "noite", "moda", "Vende à claque nos dias de jogo."],
      ["Aeroporto", "Malas Monteiro", "✈️", "carga", "moda", "comes", "Tem um amigo na alfândega e outro no tapete das malas."],
      ["Maia", "Engenheiro Barros", "🏭", "tech", "carga", "comes", "Armazém sem nome na zona industrial."],
      ["Paranhos", "Professor Pardal", "🎓", "jogo", "tech", "carga", "Compra a estudantes e vende a estudantes."],
      ["Rio Tinto", "Nelo do Café Central", "☕", "jogo", "comes", "moda", "O café abre às 6 e a cave às 2."],
      ["Valongo", "Avó Biscoiteira", "🍪", "comes", "jogo", "noite", "Esconde tudo em latas de biscoitos."],
      ["Gondomar", "Ourives Matias", "💍", "moda", "tech", "comes", "Derrete, molda e vende. Não faz perguntas."],
      ["Parque da Cidade", "Corredor Anónimo", "🏃", "noite", "tech", "carga", "Aparece sempre junto ao lago, ao pôr do sol."],
      ["Palácio de Cristal", "Senhor dos Pavões", "🦚", "moda", "jogo", "carga", "Negoceia com os turistas entre os pavões."],
      ["Afurada", "Ti Lurdes da Roupa", "🧺", "comes", "carga", "tech", "Pendura tudo nos estendais, à vista de todos."],
      ["Praia da Madalena", "Tozé do Bar de Praia", "🏄", "noite", "comes", "tech", "O bar fecha às 2. A cave abre às 3."],
      ["Espinho", "Croupier Valdemar", "🎰", "jogo", "moda", "carga", "Troca tudo por fichas e as fichas por notas."],
      ["Serra de Valongo", "Pastor Amadeu", "🐐", "noite", "comes", "tech", "Ninguém sobe à serra para o procurar."],
      ["A1 · Carvalhos", "Bento Camionista", "🚛", "carga", "comes", "jogo", "Faz Porto–Madrid sem parar."],
      ["Santa Maria da Feira", "Aníbal Feirante", "🏰", "moda", "comes", "noite", "Vende na feira tudo o que for barato."],
      ["Póvoa de Varzim", "Mestre Lancheiro", "🚤", "noite", "carga", "moda", "Tem uma lancha mais rápida do que a Marinha."],
      ["Vila do Conde", "Dona Celeste das Rendas", "🧵", "moda", "comes", "noite", "Embrulha tudo em renda de bilros."],
      ["Baltar", "Rúben do Kartódromo", "🏁", "carga", "jogo", "comes", "Corridas ao sábado, negócios ao domingo."],
      ["Senhora da Hora", "Sr. Faria do Metro", "🚇", "tech", "jogo", "carga", "Vende nas estações, entre dois metros."],
      ["Ermesinde", "Revisor Jacinto", "🚉", "tech", "carga", "moda", "Conhece todos os comboios regionais."],
      ["Avintes", "Padeiro da Broa", "🍞", "comes", "noite", "tech", "Esconde as encomendas dentro das broas."],
      ["Leça do Balio", "Irmão Porteiro", "⛪", "jogo", "comes", "noite", "Guarda tudo na cripta do mosteiro."],
      ["São Mamede de Infesta", "Patrão Ramiro", "🏭", "tech", "carga", "jogo", "Fábrica antiga, máquinas novas."],
      ["Esmoriz", "Fausto das Caravanas", "🏕️", "comes", "noite", "tech", "Vende tudo a partir de uma caravana sem rodas no fundo do parque de campismo."],
    ];
    const l = [];
    R.forEach(([z, n, e, lo, li, ha, d]) => {
      const zz = Z.find((x) => x[0] === z);
      if (!zz) return;
      const k = l.length,
        up = zz[3] === "b";
      l.push({ k, z, n, e, lo, li, ha, d, x: zz[1] + (up ? 30 : 0), y: zz[2] + (up ? -26 : 34), b: 0.95 + ((k * 37) % 11) / 100 });
    });
    ngL.c = { n: Z.length, l };
    return l;
  }
  function ngS() {
    if (!ST.ng || typeof ST.ng !== "object") ST.ng = {};
    const S = ST.ng;
    S.t = S.t || {};
    S.n = S.n || {};
    if (S.d !== today()) {
      S.d = today();
      S.s = {};
    }
    S.s = S.s || {};
    return S;
  }
  function ngTrust(N) {
    return Math.min(10, ngS().t[N.k] || 0);
  }
  function ngKnown(N) {
    if (!N) return false;
    if (ngTrust(N) > 0) return true;
    if (BIZ.some((c) => biz[c.i] && c.pl === N.z)) return true;
    const s = znStats()[N.z];
    return !!(s && s.own >= 3);
  }
  function ngMult(N, cat) {
    const f = cat === N.lo ? 1.45 : cat === N.li ? 1.2 : cat === N.ha ? 0.7 : 1;
    return N.b * f * (1 + 0.02 * ngTrust(N)) * (1 + ngTr(N, cat)) * (ngUp(N).ex ? 1.1 : 1);
  }
  function ngCap(N) {
    return Math.max(0, 3000 + 1500 * ngTrust(N) + (ngUp(N).wh ? 2000 : 0) - (ngS().s[N.k] || 0));
  }
  function ngPay(N, parts) {
    let raw = 0,
      full = 0;
    parts.forEach((p) => {
      raw += p.v;
      full += p.v * ngMult(N, p.cat);
    });
    full *= 1 + ngDeal(N);
    const cap = ngCap(N),
      over = Math.max(0, raw - cap),
      pay = raw ? Math.round(full * (1 - (over / raw) * 0.5)) : 0;
    return { raw: Math.round(raw), pay, over: Math.round(over) };
  }
  function ngWhy(N, cat) {
    return cat === N.lo ? "adora" : cat === N.li ? "gosta" : cat === N.ha ? "não quer" : "aceita";
  }
  /* --- mercadoria nas caves --- */
  function stkH() {
    return 24;
  }
  function stkOf(c) {
    return Math.floor(opPend(c));
  }
  function stkParts(a) {
    const ids = [a, ...tnOf(a).filter((t) => tnBuilt(t.k) && biz[t.o]).map((t) => t.o)];
    return ids
      .filter((i, k) => ids.indexOf(i) === k)
      .map((i) => {
        const c = D[i],
          b = BX[i] || {};
        return { b: i, op: b.op, cat: gdCat(b.op), v: c && opOn(c) ? stkOf(c) : 0 };
      })
      .filter((p) => p.op && OPT[p.op] && p.v >= 1);
  }
  function stkAll() {
    return BIZ.reduce((a, c) => a + (biz[c.i] ? stkOf(c) : 0), 0);
  }
  function stkCaves() {
    return BIZ.filter((c) => biz[c.i] && BX[c.i] && BX[c.i].op && OPT[BX[c.i].op]);
  }
  /* --- túneis --- */
  function tnOf(a) {
    const out = [];
    for (const k in OB.lk) {
      const [x, y] = k.split("-").map(Number);
      if (x === a || y === a) out.push({ o: x === a ? y : x, k });
    }
    return out;
  }
  function tnBuilt(k) {
    return !!OB.lk[k] && OB.lk[k] <= Date.now();
  }
  function tnHas(a) {
    return tnOf(a).some((t) => tnBuilt(t.k) && biz[t.o]);
  }
  function tnAny() {
    return Object.keys(OB.lk).some(tnBuilt);
  }
  function tnCost(a, b) {
    return 2500 + Math.round((rtDist(a, b) * 700) / 100) * 100;
  }
  function tnTime(a, b) {
    return Math.round((1 + rtDist(a, b) * 0.45) * 36e5);
  }
  function tnBuild(a, b) {
    if (!biz[a] || !biz[b] || a === b) return;
    const k = lkKey(a, b);
    if (OB.lk[k]) return toast("Esses dois negócios já estão ligados.");
    if (tnOf(a).length >= 3 || tnOf(b).length >= 3) return toast("Cada negócio só aguenta três túneis.");
    const v = tnCost(a, b);
    if (euros < v) return toast(`Escavar este túnel custa ${eur(v)} limpos.`);
    euros -= v;
    OB.lk[k] = Date.now() + tnTime(a, b);
    obLog("⛏️", `Começou a escavação do túnel entre ${D[a].nm} e ${D[b].nm}.`);
    nwAdd("⛏️", `Obras misteriosas entre ${D[a].pl} e ${D[b].pl}: os vizinhos queixam-se de barulho de noite.`);
    save();
    hud();
    sfx("lock");
    toast(`⛏️ A equipa começou a escavar. O túnel fica pronto daqui a ${obLeft(OB.lk[k])}.`, "ok");
    bizDlg(a);
    tnRefresh();
  }
  function tnLeft(k) {
    return OB.lk[k] > Date.now() ? obLeft(OB.lk[k]) : "";
  }
  function tnPct(k, a, b) {
    const T = tnTime(a, b),
      left = OB.lk[k] - Date.now();
    return Math.max(0, Math.min(100, Math.round((1 - left / T) * 100)));
  }
  function tnRefresh() {
    if (location.hash.slice(1) === "mapa" && MSUB === "mapa") markers();
    if (location.hash.slice(1) === "negocios") negRefresh();
  }
  function tnTick() {
    let ch = false;
    const S = ngS();
    S.tnd = S.tnd || {};
    for (const k in OB.lk) {
      if (!tnBuilt(k) || S.tnd[k]) continue;
      S.tnd[k] = 1;
      ch = true;
      const [a, b] = k.split("-").map(Number);
      if (D[a] && D[b] && Date.now() - OB.lk[k] < 864e5) {
        toast(`⛏️ O túnel entre ${D[a].nm} e ${D[b].nm} está pronto!`, "ok");
        obLog("⛏️", `Túnel pronto: ${D[a].nm} ↔ ${D[b].nm}.`);
      }
    }
    if (ch) {
      save();
      tnRefresh();
    }
  }
  /* no negócio: secção de mercadoria e de túneis */
  function bzMore(i) {
    const c = D[i],
      b = BX[i] || {},
      op = b.op && OPT[b.op] ? b.op : null,
      st = op ? stkOf(c) : 0,
      parts = op ? stkParts(i) : [],
      pool = parts.reduce((a, p) => a + p.v, 0),
      tn = tnOf(i),
      gc = gdCats();
    let h = `<div class="bzs bzst"><strong>📦 Mercadoria da cave</strong>${
      op
        ? `<p>${gc[gdCat(op)][0]} <b>${eur(st)}</b> em ${esc(gdName(op))}${pool > st ? ` · com os túneis: <b>${eur(pool)}</b>` : ""}<br><small>Acumula até ${stkH()} h. Vende-se com uma carrinha a um negociante ou à porta, mais barato.</small></p><div class="hrow2"><button class="bb buy" data-vdgo="${i}" ${pool < 1 ? "disabled" : ""}>🚐 Mandar carrinha</button><button class="bb" data-vdport="${i}" ${st < 1 ? "disabled" : ""}>🏪 À porta · ${eur(Math.floor(st * 0.6))}</button></div>`
        : `<p>${hasCave(c) ? "A cave não produz nada. Monta uma operação para teres mercadoria para vender." : "Este negócio não tem cave."}</p>`
    }</div>`;
    const sg = bzSec(i),
      fi = b.fi > Date.now();
    h += `<div class="bzs bzst"><strong>📋 Gerência</strong><p>${sg ? `🛡️ Seguranças à porta durante mais ${obLeft(b.sg)}.` : "Sem seguranças: os Corvos entram com mais facilidade."} 🕵️ Investigação da PJI: <b>${Math.round(POL.pj)}%</b>.</p><div class="hrow2"><button class="bb" data-bzsec="${i}" ${euros < bzSecCost(i) ? "disabled" : ""}>🛡️ ${sg ? "Mais 3 dias" : "Seguranças · 3 dias"} · ${eur(bzSecCost(i))}</button><button class="bb" data-bzfis="${i}" ${fi || POL.pj < 1 || euros < 2000 ? "disabled" : ""}>🤝 ${fi ? `Fiscal: volta daqui a ${obLeft(b.fi)}` : "Subornar o fiscal · 2 000 €"}</button></div></div>`;
    h += `<div class="bzs bztn"><strong>⛏️ Túneis</strong>${
      tn.length
        ? `<ul class="tnl">${tn
            .map((t) => {
              const o = D[t.o],
                ok = tnBuilt(t.k);
              return `<li><span>${ok ? "🟫" : "⛏️"} ${esc(o.nm)}</span><small>${ok ? "Pronto · 📍 " + esc(o.pl) : `A escavar · ${tnPct(t.k, i, t.o)}% · falta ${tnLeft(t.k)}`}</small></li>`;
            })
            .join("")}</ul>`
        : `<p>Um túnel liga este negócio a outro: as carrinhas levam a mercadoria das duas caves de uma vez, com menos risco, e há reforços na defesa contra os Corvos.</p>`
    }<button class="bb" data-bzmode="tun" ${tn.length >= 3 ? "disabled" : ""}>⛏️ ${tn.length >= 3 ? "Já tem 3 túneis" : "Construir túnel"}</button></div>`;
    return h;
  }
  /* gerência: segurança contra os Corvos e o fiscal da Judiciária */
  function bzSec(i) {
    const b = BX[i];
    return !!(b && b.sg > Date.now());
  }
  function bzSecCost(i) {
    return 1500 + Math.round((D[i].bz.price * 0.05) / 100) * 100;
  }
  function bzSecBuy(i) {
    if (!biz[i]) return;
    const v = bzSecCost(i);
    if (euros < v) return toast(`A segurança custa ${eur(v)} limpos.`);
    euros -= v;
    const b = (BX[i] = BX[i] || {});
    b.sg = Math.max(Date.now(), b.sg || 0) + 3 * 864e5;
    save();
    hud();
    sfx("lock");
    toast(`🛡️ Há seguranças à porta do ${D[i].nm} durante 3 dias: +2 na defesa contra os Corvos e perdas a metade.`, "ok");
    bizDlg(i);
  }
  function bzFis(i) {
    if (!biz[i]) return;
    const b = (BX[i] = BX[i] || {});
    if (b.fi > Date.now()) return toast(`O fiscal só volta a aceitar daqui a ${obLeft(b.fi)}.`);
    if (POL.pj < 1) return toast("A Judiciária não anda a investigar nada.");
    if (euros < 2000) return toast("O fiscal quer 2 000 € limpos.");
    euros -= 2000;
    POL.pj = Math.max(0, POL.pj - 10);
    b.fi = Date.now() + 864e5;
    save();
    hud();
    polUI();
    sfx("coin");
    toast(`🤝 O fiscal perdeu uns papéis sobre o ${D[i].nm}. Investigação da PJI −10%.`, "ok");
    bizDlg(i);
  }
  function tnPick(i) {
    const c = D[i],
      own = BIZ.filter((x) => biz[x.i] && x.i !== i).sort((x, z) => rtDist(i, x.i) - rtDist(i, z.i));
    let h = `<div class="bzh"><span class="bico" style="--bc:${c.lk.col}">${c.lk.em}</span><div><small>📍 ${esc(c.pl)} · ⛏️ Túneis</small><h2 class="hti">Escavar a partir do ${esc(c.nm)}</h2></div></div><p class="hbase">Escolhe o negócio do outro lado. Quanto mais longe, mais caro e mais demorado. O túnel aparece no mapa.</p><div class="eql">${
      own
        .map((o) => {
          const k = lkKey(i, o.i),
            has = !!OB.lk[k],
            full = tnOf(o.i).length >= 3,
            v = tnCost(i, o.i);
          return `<button class="eqo ${has ? "on" : ""}" data-tnb="${i}-${o.i}" ${has || full || euros < v ? "disabled" : ""}><span class="bico sm" style="--bc:${o.lk.col}">${o.lk.em}</span><span><b>${esc(o.nm)}</b><small>📍 ${esc(o.pl)} · ${rtDist(i, o.i).toFixed(1).replace(".", ",")} km · ${has ? (tnBuilt(k) ? "já ligado" : "a escavar") : full ? "já tem 3 túneis" : `${eur(v)} · ${Math.round(tnTime(i, o.i) / 36e5)} h a escavar`}</small></span></button>`;
        })
        .join("") || `<p class="eqb">Precisas de outro negócio para ligar.</p>`
    }</div><button class="bb" data-bzback>Voltar</button>`;
    $("bzBox").innerHTML = h;
  }
  /* --- carrinhas --- */
  function vanMax() {
    return 2 + Math.min(3, (BS.lv || {}).gar || 0);
  }
  function vanRoad() {
    return OB.rt.length;
  }
  var VDW = { a: null, n: null, v: -1 };
  function vnPlan(a, n, vi) {
    const N = ngL()[n],
      A = D[a].bz,
      km = Math.hypot(A.x - N.x, A.y - N.y) / 50,
      V = rtVeh(vi),
      RIO = ["Ribeira", "Gaia", "Afurada", "Foz", "Avintes", "Leixões", "Matosinhos", "Praia da Madalena", "Palácio de Cristal", "Póvoa de Varzim", "Vila do Conde", "Leça da Palmeira", "Espinho"],
      body = V.c ? V.c.lk.body : "",
      boat = ["boat", "speed", "jet"].includes(body),
      river = RIO.includes(D[a].pl) && RIO.includes(N.z),
      moto = ["moto", "vespa", "scoot", "bike"].includes(body) && km < 6,
      parts = stkParts(a),
      P = ngPay(N, parts),
      tun = parts.length > 1 || tnHas(a),
      pq = pqNow().z === N.z ? 0.08 : 0,
      dur = Math.max(5, Math.round((8 + km * 2.2) * V.sp * (moto ? 0.6 : 1))) * 6e4,
      risk = Math.max(0.03, Math.min(0.6, (0.04 + km * 0.005 + wanted * 0.04 + (POL.gni || 0) / 400 + pq - V.ds - (tun ? 0.03 : 0) - (moto ? 0.03 : 0) - (ngUp(N).pt ? 0.05 : 0) + (mhToday().rt || 0)) * (boat && river ? 0.5 : 1)));
    return { N, km, dur, risk, V, P, parts, tun, pq, boat, river, moto, bad: boat && !river ? "🌊 Os barcos só levam mercadoria entre zonas à beira-água." : "" };
  }
  function vnSend() {
    const { a, n, v } = VDW;
    if (a == null || n == null) return;
    if (vanRoad() >= vanMax()) return toast(`🚐 As ${vanMax()} carrinhas estão todas na estrada.`);
    if (v >= 0 && (OB.vc[v] || 0) > Date.now()) return toast("Esse veículo está apreendido.");
    if (v >= 0 && OB.rt.some((r) => r.v === v)) return toast("Esse veículo já está na estrada.");
    const N = ngL()[n];
    if (!ngKnown(N)) return toast("Ainda não conheces esse negociante.");
    const P = vnPlan(a, n, v);
    if (P.bad) return toast(P.bad);
    if (P.P.raw < 100) return toast("Há pouca mercadoria. Espera que a cave produza mais.");
    const ok = Math.random() >= P.risk;
    OB.rt.push({ a, n, v: v >= 0 ? v : null, t: Date.now(), d: P.dur, cg: P.P.pay, raw: P.P.raw, rk: +P.risk.toFixed(3), ok, z: N.z, cat: P.parts[0].cat, pb: P.parts.map((p) => p.b) });
    ngDealUse(N);
    P.parts.forEach((p) => {
      const b = BX[p.b];
      if (b) b.ot = Date.now();
    });
    VDW = { a: null, n: VDW.n, v: -1 };
    save();
    hud();
    sfx("go");
    toast(`🚐 A carrinha saiu do ${D[a].nm} com ${eur(P.P.raw)} em mercadoria para ${N.e} ${N.n} (${N.z}). Chega daqui a ${Math.round(P.dur / 6e4)} min.`, "ok");
    vdRefresh();
  }
  function vdPort(a) {
    const c = D[a],
      v = stkOf(c);
    if (v < 1) return;
    const g = Math.floor(v * 0.6);
    BX[a].ot = Date.now();
    sujo += g;
    mEv("recolher", g);
    save();
    hud();
    sfx("coin");
    toast(`🏪 Venderam a mercadoria do ${c.nm} à porta, a quem passou: +${eur(g)} sujos. Um negociante pagava mais.`, "ok");
    if ($("dBiz").open && bzCur === a) bizDlg(a);
    vdRefresh();
  }
  /* chegada de uma carrinha a um negociante (chamada pelas rotas) */
  function vnArrive(r) {
    const N = ngL()[r.n],
      a = D[r.a],
      S = ngS();
    if (!N || !a) return;
    let msg;
    if (r.ok) {
      sujo += r.cg;
      S.t[N.k] = Math.min(10, (S.t[N.k] || 0) + 1);
      S.s[N.k] = (S.s[N.k] || 0) + r.raw;
      S.n[N.k] = (S.n[N.k] || 0) + 1;
      S.tot = (S.tot || 0) + r.cg;
      OB.s.rt = (OB.s.rt || 0) + 1;
      mEv("recolher", r.cg);
      msg = `A carrinha do ${a.nm} entregou a mercadoria a ${N.n} (${N.z}): +${eur(r.cg)} sujos.${S.t[N.k] < 10 ? ` Confiança ${S.t[N.k]}/10.` : ""}`;
      obLog("🚐", msg);
      nwAdd("🚐", `Movimento estranho de carrinhas em ${N.z}. Os vizinhos dizem que é tudo legal.`);
      toast("🚐 " + msg, "ok");
      ngArrFx(N, r.cg);
      sxAdd(15, "venda");
    } else {
      POL.gni = Math.min(100, (POL.gni || 0) + 15);
      wanted = wUp(wanted + 1);
      maxW = Math.max(maxW, wanted);
      if (r.v != null) OB.vc[r.v] = Date.now() + 24 * 36e5;
      insAdd(8);
      OB.s.rtc = (OB.s.rtc || 0) + 1;
      msg = `O piquete mandou parar a carrinha a caminho de ${N.z}. Perdeste ${eur(r.raw)} em mercadoria${r.v != null ? ` e ${D[r.v].nm} fica apreendido 24 h` : ""}. ⭐ +1 estrela.`;
      obLog("🚓", msg);
      nwAdd("🚓", `Carrinha apreendida perto de ${N.z}: a polícia encontrou ${eur(r.raw)} em mercadoria sem fatura.`);
      toast("🚓 " + msg);
      sfx("alarm");
    }
    vdRefresh();
  }
  function vdRefresh() {
    if (location.hash.slice(1) === "negocios") negRefresh();
    if (location.hash.slice(1) === "mapa" && MSUB === "mapa") {
      rtUI();
      markers();
    }
    if ($("dBiz") && $("dBiz").open && bzCur > -1 && !bzMode) bizDlg(bzCur);
  }
  function vdFlow() {
    return `<div class="vflow" aria-label="Como funciona"><span>🕳️<small>Cave produz</small></span><i>›</i><span>📦<small>Mercadoria</small></span><i>›</i><span>🚐<small>Carrinha</small></span><i>›</i><span>🤝<small>Negociante</small></span><i>›</i><span>💵<small>Sujo</small></span><i>›</i><span>🧺<small>Lavar</small></span><i>›</i><span>💶<small>Limpo</small></span></div>`;
  }
  function vnRows() {
    return OB.rt
      .map((r) => {
        const p = Math.min(1, (Date.now() - r.t) / r.d),
          N = r.n != null ? ngL()[r.n] : null,
          to = N ? `${N.e} ${N.n} · ${N.z}` : D[r.b] ? D[r.b].nm : "?";
        return `<div class="rtr"><b>🚐 ${esc(D[r.a].nm)} → ${esc(to)}</b><small>${r.v != null ? esc(D[r.v].nm) + " · " : ""}${N ? `${eur(r.raw || r.cg)} em mercadoria · paga ${eur(r.cg)}` : `carga ${eur(r.cg)}`} · risco ${Math.round(r.rk * 100)}% · chega daqui a ${obLeft(r.t + r.d)}</small><div class="fpbar"><i style="width:${Math.round(p * 100)}%"></i></div></div>`;
      })
      .join("");
  }
  /* separador Negócios › Vendas */
  function vdUI() {
    const el = $("vdBox");
    if (!el) return;
    const caves = stkCaves(),
      L = ngL(),
      kn = L.filter(ngKnown),
      gc = gdCats(),
      free = vanMax() - vanRoad();
    let h = vdFlow() + `<div class="ngs"><div><small>📦 Mercadoria nas caves</small><b>${eur(stkAll())}</b></div><div><small>🚐 Carrinhas livres</small><b>${free} de ${vanMax()}</b></div><div><small>🤝 Negociantes</small><b>${kn.length} de ${L.length}</b></div><div><small>💵 Vendido no total</small><b>${eur(ngS().tot || 0)}</b></div></div>`;
    if (OB.rt.length) h += `<h3 class="hq">🛣️ Na estrada</h3><div class="rtl">${vnRows()}</div>`;
    if (!caves.length) {
      h += `<p class="rvcalm">Ainda não tens caves a produzir. Em 🕳️ Caves, monta uma operação num negócio com cave: a mercadoria começa a acumular e vendes aqui.</p>`;
    } else {
      const W = VDW;
      if (W.a == null || !caves.some((c) => c.i === W.a)) W.a = (caves.slice().sort((x, z) => stkOf(z) - stkOf(x))[0] || caves[0]).i;
      const parts = stkParts(W.a),
        cat = parts[0] ? parts[0].cat : gdCat(BX[W.a].op),
        rank2 = kn.map((N) => ({ N, P: vnPlan(W.a, N.k, W.v) })).sort((x, z) => z.P.P.pay * (1 - z.P.risk) - x.P.P.pay * (1 - x.P.risk));
      if (W.n == null || !kn.some((N) => N.k === W.n)) W.n = rank2.length ? rank2[0].N.k : null;
      const cars = D.filter((x) => x.f === "car" && cnt[x.i]).sort((x, z) => est(z)[0] + est(z)[2] - est(x)[0] - est(x)[2]).slice(0, 8);
      h += `<h3 class="hq">🚐 Mandar uma carrinha</h3><div class="rtp"><label>Cave<select id="vdA">${caves
        .map((c) => `<option value="${c.i}" ${c.i === W.a ? "selected" : ""}>${gc[gdCat(BX[c.i].op)][0]} ${esc(c.nm)} · ${eur(stkParts(c.i).reduce((s, p) => s + p.v, 0))}${!opOn(c) ? " · parada" : ""}</option>`)
        .join("")}</select></label><label>Negociante<select id="vdN">${rank2
        .map(({ N, P }) => `<option value="${N.k}" ${N.k === W.n ? "selected" : ""}>${N.e} ${esc(N.n)} · ${esc(N.z)} · paga ${eur(P.P.pay)} · risco ${Math.round(P.risk * 100)}%</option>`)
        .join("")}</select></label><label>Veículo<select id="vdV"><option value="-1">🚐 Carrinha da cave</option>${cars
        .map((x) => `<option value="${x.i}" ${x.i === W.v ? "selected" : ""}>${esc(x.nm)} · ${STL.car[0]} ${est(x)[0]} · ${STL.car[2]} ${est(x)[2]}${(OB.vc[x.i] || 0) > Date.now() ? " · apreendido" : OB.rt.some((r) => r.v === x.i) ? " · na estrada" : ""}</option>`)
        .join("")}</select></label></div>`;
      if (W.n != null) {
        const P = vnPlan(W.a, W.n, W.v),
          N = P.N,
          imp = W.v >= 0 && ((OB.vc[W.v] || 0) > Date.now() || OB.rt.some((r) => r.v === W.v));
        h += `<div class="ngc"><span class="nge">${N.e}</span><div><b>${esc(N.n)}</b><small>📍 ${esc(N.z)} · “${esc(N.d)}”</small><small>${["lo", "li", "ha"].map((q) => `${q === "lo" ? "❤️" : q === "li" ? "👍" : "🚫"} ${gc[N[q]][0]} ${esc(gc[N[q]][1])}`).join(" · ")}</small></div></div><div class="opg rtg"><div><small>📦 Mercadoria</small><b>${eur(P.P.raw)}</b></div><div><small>💵 Paga</small><b>${eur(P.P.pay)}</b></div><div><small>⏱️ Viagem</small><b>${Math.round(P.dur / 6e4)} min</b></div><div><small>🚓 Risco</small><b>${Math.round(P.risk * 100)}%</b></div></div>${P.bad ? `<p class="pwarn">${P.bad}</p>` : ""}${P.P.over ? `<p class="pwarn">⚠️ ${esc(N.n)} só compra mais ${eur(ngCap(N))} hoje a preço cheio. O resto paga a metade.</p>` : ""}${parts.length > 1 ? `<p class="hbase">⛏️ Leva também a mercadoria das caves ligadas por túnel: ${parts.map((p) => esc(D[p.b].nm)).join(", ")}.</p>` : ""}${P.pq ? `<p class="hbase">🚨 O piquete está hoje em ${esc(N.z)}: +8% de risco.</p>` : ""}${P.boat && P.river ? `<p class="hbase">🌊 Pela água: metade do risco.</p>` : P.moto ? `<p class="hbase">🛵 Fura o trânsito: mais rápido e menos risco.</p>` : ""}<p class="hbase">${gc[cat][0]} ${esc(N.n)} ${ngWhy(N, cat)} ${esc(gc[cat][1].toLowerCase())}. Confiança ${ngTrust(N)}/10: cada entrega sobe o preço e o que compra por dia.</p><div class="hrow2"><button class="hgo" data-vdsend ${free < 1 || imp || P.bad || P.P.raw < 100 ? "disabled" : ""}>${free < 1 ? "🚐 Não há carrinhas livres" : imp ? "🚫 Esse veículo não está disponível" : P.P.raw < 100 ? "📦 Pouca mercadoria" : `🚐 Mandar · recebe ${eur(P.P.pay)}`}</button><button class="bb" data-vdport="${W.a}" ${stkOf(D[W.a]) < 1 ? "disabled" : ""}>🏪 À porta · ${eur(Math.floor(stkOf(D[W.a]) * 0.6))}</button></div>`;
      } else h += `<p class="rvcalm">Ainda não conheces nenhum negociante. Junta 3 cartas de uma zona ou compra lá um negócio.</p>`;
    }
    h += `<h3 class="hq">🤝 Negociantes do Porto <small>(${kn.length} de ${L.length})</small></h3><p class="hbase">Há um em cada zona, com sítio no 🗺️ Mapa. Conheces um quando tens um negócio na zona dele ou 3 cartas dessa zona.</p><div class="ngl2">${L.map((N) => {
      const k = ngKnown(N),
        t = ngTrust(N);
      return k
        ? `<button class="ngi2" data-ngopen="${N.k}"><span class="nge">${N.e}</span><span><b>${esc(N.n)}</b><small>📍 ${esc(N.z)} · ❤️ ${gc[N.lo][0]} 👍 ${gc[N.li][0]} 🚫 ${gc[N.ha][0]}</small><small class="ngt">${"★".repeat(Math.round(t / 2))}${"☆".repeat(5 - Math.round(t / 2))} · compra ${eur(ngCap(N))} hoje</small></span></button>`
        : `<div class="ngi2 lk"><span class="nge">❔</span><span><b>Negociante de ${esc(N.z)}</b><small>Por conhecer</small></span></div>`;
    }).join("")}</div>`;
    const lg = OB.log.filter((x) => x.e === "🚐" || x.e === "🚓" || x.e === "⛏️").slice(0, 5);
    if (lg.length) h += `<h3 class="hq">📜 Últimas viagens</h3><ul class="obl">${lg.map((x) => `<li>${x.e} ${esc(x.m)}</li>`).join("")}</ul>`;
    el.innerHTML = h;
  }
  /* mapa: negociantes, carrinhas e túneis */
  function ngSVG(k) {
    if (layers.n === false) return "";
    return ngL()
      .map((N) => {
        const kn = ngKnown(N),
          on = sel.t === "n" && sel.v === N.k;
        /* Invicta 16.4: os que ainda não conheces só aparecem bem perto */
        if (!kn && !on && zoom < 4.5) return "";
        return `<g class="ngm ${kn ? "" : "lk"} ${on ? "on" : ""}" data-n="${N.k}" transform="translate(${N.x} ${N.y}) scale(${(kn ? k * 0.85 : k * 0.6).toFixed(3)})" tabindex="0" role="button" aria-label="Negociante ${esc(kn ? N.n : N.z)}"><path d="M-13 -11h26v18h-9l-4 6-4-6h-9z"/><text y="3" text-anchor="middle" font-size="12">${kn ? N.e : "❔"}</text></g>`;
      })
      .join("");
  }
  function ngPanel(n) {
    const N = ngL()[n],
      gc = gdCats();
    if (!N) return "";
    if (!ngKnown(N)) return `<div class="pk">Negociante · ${esc(N.z)}</div><h3>❔ Por conhecer</h3><p class="zd">Compra um negócio em ${esc(N.z)} ou junta 3 cartas desta zona para o conheceres.</p>`;
    const cav = stkCaves().filter((c) => stkOf(c) > 0);
    return `<div class="pk">Negociante · ${esc(N.z)}</div><h3>${N.e} ${esc(N.n)}</h3><p class="zd">“${esc(N.d)}”</p><ul class="bfacts"><li><span>❤️ Adora</span><b>${gc[N.lo][0]} ${esc(gc[N.lo][1])} · +45%</b></li><li><span>👍 Gosta</span><b>${gc[N.li][0]} ${esc(gc[N.li][1])} · +20%</b></li><li><span>🚫 Não quer</span><b>${gc[N.ha][0]} ${esc(gc[N.ha][1])} · −30%</b></li><li><span>🤝 Confiança</span><b>${ngTrust(N)}/10</b></li><li><span>💵 Compra hoje</span><b>até ${eur(ngCap(N))}</b></li></ul><button class="bb buy" data-w2neg="${N.k}">🚪 Entrar na loja</button><button class="bb" data-ngopen="${N.k}">📋 Preços e vendas</button><button class="bb" data-ngsel="${N.k}" ${cav.length ? "" : "disabled"}>🚐 ${cav.length ? "Mandar uma carrinha para aqui" : "Sem mercadoria nas caves"}</button>`;
  }
  function vdOpen(a, n) {
    if (a != null) VDW.a = a;
    if (n != null) VDW.n = n;
    if ($("dBiz").open) $("dBiz").close();
    go("negocios");
    setTimeout(() => {
      negSet("vendas");
      const el = $("vdBox");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const nm = t.closest && t.closest("#mk .ngm");
    if (nm) {
      select("n", +nm.dataset.n);
      return;
    }
    const vg = t.closest("[data-vdgo]");
    if (vg) return vdOpen(+vg.dataset.vdgo, null);
    const vp = t.closest("[data-vdport]");
    if (vp) return vdPort(+vp.dataset.vdport);
    if (t.closest("[data-vdsend]")) return vnSend();
    const ns = t.closest("[data-ngsel]");
    if (ns) return vdOpen(null, +ns.dataset.ngsel);
    const sc = t.closest("[data-bzsec]");
    if (sc) return bzSecBuy(+sc.dataset.bzsec);
    const fs = t.closest("[data-bzfis]");
    if (fs) return bzFis(+fs.dataset.bzfis);
    const tb = t.closest("[data-tnb]");
    if (tb) {
      const [a, b] = tb.dataset.tnb.split("-").map(Number);
      return tnBuild(a, b);
    }
    if (t.closest("[data-vdmap]")) return vdOpen(null, null);
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.id === "vdA") {
      VDW.a = +t.value;
      vdUI();
    } else if (t.id === "vdN") {
      VDW.n = +t.value;
      vdUI();
    } else if (t.id === "vdV") {
      VDW.v = +t.value;
      vdUI();
    }
  });
  setInterval(tnTick, 30000);
  setTimeout(tnTick, 3000);
