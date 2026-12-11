  /* ---------- Invicta 4.0: segredos, telemóvel, gaivota e jornal ---------- */
  const SECC = D.filter((c) => c.kind === "sec");
  const secOf = (k) => SECC.find((c) => c.sec.k === k);
  const secN = () => SECC.filter((c) => cnt[c.i]).length;
  function mystery(c) {
    return `<button class="card r-Secreta myst" data-i="${c.i}" style="--fc:#5b3fa8" aria-label="Segredo por descobrir"><span class="cin"><span class="ctop"><span>🔍 Segredo</span><b>${c.no}</b></span><span class="cart mq"><span>?</span></span><span class="cnp"><strong>???</strong><small>Por descobrir</small></span></span><span class="rb">Secreta</span></button>`;
  }
  function fireworks() {
    if (RM) return;
    const host = document.querySelector("dialog[open]") || document.body,
      cols = ["#ff5d8f", "#ffd166", "#3ae0c4", "#7b2ff7", "#fff"];
    for (let b = 0; b < 4; b++) {
      const cx = 15 + Math.random() * 70,
        cy = 12 + Math.random() * 35;
      setTimeout(() => {
        for (let k = 0; k < 26; k++) {
          const d = document.createElement("i"),
            a = (k / 26) * Math.PI * 2,
            r = 60 + Math.random() * 60;
          d.className = "fw";
          d.style.cssText = `left:${cx}vw;top:${cy}vh;background:${cols[k % 5]};--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r).toFixed(0)}px`;
          host.appendChild(d);
          setTimeout(() => d.remove(), 1500);
        }
        sfx("coin");
      }, b * 350);
    }
  }
  function radioJingle() {
    const M2 = [
      [392, 0.16],
      [523, 0.16],
      [659, 0.16],
      [784, 0.32],
      [659, 0.16],
      [784, 0.16],
      [880, 0.32],
      [784, 0.16],
      [659, 0.16],
      [523, 0.32],
      [587, 0.16],
      [659, 0.16],
      [523, 0.5],
    ];
    let t = 0;
    M2.forEach(([f, d]) => {
      tone(f, d * 1.1, "square", 0.035, t);
      tone(f / 2, d * 1.1, "triangle", 0.03, t);
      t += d;
    });
  }
  function secFind(k, quiet) {
    const c = secOf(k);
    if (!c) return false;
    if (cnt[c.i]) {
      if (!quiet) toast("🔍 Já descobriste este segredo: " + c.nm);
      return false;
    }
    cnt[c.i] = 1;
    let extra = "";
    if (k === "nevoeiro") {
      wanted = 0;
      extra = " As estrelas desapareceram no nevoeiro.";
    }
    if (k === "invicta") euros += 3000;
    if (k === "saojoao") {
      euros += 1500;
      fireworks();
    }
    if (k === "carago") {
      euros += 1000;
      EG.cg = today();
    }
    if (k === "gaivota") euros += 2000;
    if (["queijo", "eiffel", "anemona", "clerigos"].includes(k)) euros += 1500;
    if (k === "madrugada") euros += 1000;
    if (k === "radio") radioJingle();
    save();
    hud();
    chips();
    album();
    zone();
    golpes();
    ach();
    ficha();
    dash();
    tickerFill();
    if (k !== "radio") sfx("Mítica");
    toast(`🔍 Segredo descoberto: ${c.nm}! ${c.sec.rw}.${extra}`, "ok");
    if (k === "tripeiro") {
      euros += 2500;
      save();
      hud();
    }
    setTimeout(() => {
      if (!document.querySelector("dialog[open]")) view(c.i);
    }, 450);
    return true;
  }

  /* telemóvel */
  const T9 = {
    a: 2,
    b: 2,
    c: 2,
    d: 3,
    e: 3,
    f: 3,
    g: 4,
    h: 4,
    i: 4,
    j: 5,
    k: 5,
    l: 5,
    m: 6,
    n: 6,
    o: 6,
    p: 7,
    q: 7,
    r: 7,
    s: 7,
    t: 8,
    u: 8,
    v: 8,
    w: 9,
    x: 9,
    y: 9,
    z: 9,
  };
  const t9 = (s) =>
    s
      .toLowerCase()
      .split("")
      .map((ch) => T9[ch] || "")
      .join("");
  const CODES = {
    NEVOEIRO: "nevoeiro",
    TRIPEIRO: "tripeiro",
    TRIPEIROS: "tripeiro",
    INVICTA: "invicta",
    SAOJOAO: "saojoao",
    CARAGO: "carago",
  };
  const FUN = {
    FRANCESINHA: "🥪 Pediste uma francesinha para entrega. Chega daqui a quarenta minutos, já fria.",
    MAE: "👩 “Já jantaste? Leva casaco, que está nevoeiro.”",
    FINO: "🍺 Um fino a caminho. A conta vai para a Caixa Geral de Desconfiança.",
    VENERA: "💰 “A Família Venera não atende chamadas. Deixe mensagem depois do alarme.”",
    DRAGOEIRO: "🐉 “Bilhetes esgotados. Fale com a Sandra da bilheteira.”",
    BIFANA: "🥩 “Bifanas só depois das duas da manhã. Antes disso é para amadores.”",
  };
  function dialCode(raw) {
    const norm = raw
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "");
    if (!norm) return { m: "Marca um número ou escreve um código." };
    let key = norm;
    if (/^\d+$/.test(norm))
      key =
        Object.keys(CODES)
          .concat(Object.keys(FUN))
          .find((x) => t9(x) === norm) || null;
    if (key && CODES[key]) {
      const s = CODES[key],
        c = secOf(s);
      if (!cnt[c.i]) return { sec: s };
      if (s === "nevoeiro") {
        if (!wanted) return { m: "🌫️ Ninguém anda atrás de ti. Guarda o nevoeiro para quando precisares." };
        if (EG.nv === today()) return { m: "🌫️ O nevoeiro já te escondeu hoje. Volta amanhã." };
        EG.nv = today();
        wanted = Math.max(0, wanted - 1);
        save();
        hud();
        golpes();
        return { m: "🌫️ O nevoeiro sobe do rio. Menos uma estrela de procurado." };
      }
      if (s === "carago") {
        if (EG.cg === today()) return { m: "🗯️ Já disseste carago hoje. Até um tripeiro tem limites." };
        EG.cg = today();
        euros += 250;
        save();
        hud();
        sfx("coin");
        return { m: "🗯️ CARAGO! +250 €. Volta amanhã." };
      }
      return { m: "🔍 Esse segredo já é teu: " + c.nm + "." };
    }
    if (key && FUN[key]) return { m: FUN[key] };
    return { m: "📵 O número que marcou não está atribuído." };
  }
  const CT = [
    {
      n: "Zé Tripeiro",
      e: "🥩",
      s: "Bifanas e apostas",
      p: ["carago", "tripeiro", "gaivota", "madrugada"],
      hi: ["Ó rapaz! Aposto vinte euros em como não sabes isto:", "Ouve lá, que isto não é para todos:"],
    },
    {
      n: "Dona Glória",
      e: "🥬",
      s: "Mercado do Bolhão",
      p: ["saojoao", "tripeiro", "madrugada", "invicta"],
      hi: ["Ai filho, no Bolhão sabe-se tudo:", "Não digas a ninguém que fui eu que te disse:"],
    },
    {
      n: "Catarina Teleférico",
      e: "💻",
      s: "Hacker",
      p: ["radio", "clerigos", "eiffel", "anemona"],
      hi: ["Intercetei uma coisa interessante:", "Não fiques muito tempo nesta linha. Rápido:"],
    },
    {
      n: "Madame Lola",
      e: "🔮",
      s: "Cartomante",
      p: ["nevoeiro", "invicta", "anemona", "clerigos"],
      hi: ["As cartas não mentem, querido:", "Vejo… vejo uma coisa escondida:"],
    },
    {
      n: "Ti Manel",
      e: "🎣",
      s: "Pescador da Afurada",
      p: ["queijo", "anemona", "gaivota", "eiffel"],
      hi: ["Lá do barco vê-se tudo, rapaz:", "Os pescadores falam muito ao fim da tarde:"],
    },
    {
      n: "Mãe",
      e: "👩",
      s: "Liga-lhe mais vezes",
      p: ["nevoeiro", "madrugada", "saojoao", "carago"],
      hi: ["Filho, já jantaste? E ouve:", "Não te deites tarde. E já agora:"],
    },
    { n: "Inspetora Helena", e: "🚓", s: "Polícia Judiciária", p: [], hi: [] },
  ];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  function callMsg(ct) {
    if (!ct.p.length)
      return wanted >= 3
        ? `“${stars(wanted)}. Sabemos onde estás, Venera. É uma questão de horas.”`
        : wanted
          ? "“Uma estrela ou duas não me tiram o sono. Mas eu ando atenta.”"
          : "“Ninguém anda atrás de ti… por agora. Desliga.”";
    const miss = ct.p.map(secOf).filter((c) => c && !cnt[c.i]);
    if (miss.length) return `${pick(ct.hi)} ${pick(miss).sec.hint}`;
    if (SECC.some((c) => !cnt[c.i])) return "Do que eu sei, já descobriste tudo. Experimenta ligar a outra pessoa.";
    return "Já descobriste tudo o que havia para descobrir. És a lenda da Invicta.";
  }
  let PT = "c";
  function phone(tab) {
    PT = tab || PT;
    const now = new Date();
    $("phClock").textContent = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    document.querySelectorAll("[data-pt]").forEach((b) => {
      if (b.closest(".ph-tabs")) b.setAttribute("aria-pressed", b.dataset.pt === PT);
    });
    let h = "";
    if (PT === "c")
      h = `<ul class="pcl">${CT.map((c, k) => `<li><button data-call="${k}"><span class="pav">${c.e}</span><span><strong>${esc(c.n)}</strong><small>${esc(c.s)}</small></span><em>📞</em></button></li>`).join("")}</ul>`;
    if (PT === "k")
      h = `<input id="phIn" class="pin2" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go" placeholder="Número ou código" aria-label="Número ou código"><div class="pkp">${[
        ["1", ""],
        ["2", "ABC"],
        ["3", "DEF"],
        ["4", "GHI"],
        ["5", "JKL"],
        ["6", "MNO"],
        ["7", "PQRS"],
        ["8", "TUV"],
        ["9", "WXYZ"],
        ["*", ""],
        ["0", "+"],
        ["#", ""],
      ]
        .map(([d, l]) => `<button data-key="${d}"><b>${d}</b><small>${l}</small></button>`)
        .join(
          "",
        )}</div><div class="pact"><button class="pdel" data-key="del" aria-label="Apagar">⌫</button><button class="pcall" id="phCall">📞 Ligar</button></div><p class="pres" id="phRes" role="status">Marca os números como num telemóvel antigo, ou escreve a palavra.</p>`;
    if (PT === "s") {
      const n = secN();
      h = `<div class="psec"><p><strong>${n} de ${SECC.length}</strong> segredos descobertos · +${n}% em todos os golpes</p><ul>${SECC.map((c) => (cnt[c.i] ? `<li class="on">✅ ${esc(c.nm)}</li>` : `<li>❔ ???</li>`)).join("")}</ul><p class="pnote">Liga aos contactos: cada um conhece uns quantos rumores.</p></div>`;
    }
    $("phBody").innerHTML = h;
  }
  function doCall() {
    const i = $("phIn");
    if (!i) return;
    const r = dialCode(i.value);
    sfx("click");
    if (r.sec) {
      $("dPhone").close();
      setTimeout(() => secFind(r.sec), 150);
      return;
    }
    $("phRes").textContent = r.m;
    i.value = "";
  }
  $("phoneBtn").addEventListener("click", () => {
    sfx("click");
    phone("c");
    $("dPhone").showModal();
  });
  $("dPhone").addEventListener("click", (e) => {
    if (e.target.classList.contains("hv")) $("dPhone").close();
  });
  document.addEventListener("click", (e) => {
    const tb = e.target.closest("#dPhone [data-pt]");
    if (tb) {
      phone(tb.dataset.pt);
      return;
    }
    const cl = e.target.closest("[data-call]");
    if (cl) {
      const ct = CT[+cl.dataset.call];
      sfx("click");
      $("phBody").innerHTML =
        `<div class="pchat"><div class="phd"><span class="pav">${ct.e}</span><strong>${esc(ct.n)}</strong></div><p class="pbub">A ligar…</p><button class="pback" data-pt="c">← Contactos</button></div>`;
      setTimeout(() => {
        const b = document.querySelector(".pbub");
        if (b) b.textContent = callMsg(ct);
      }, 700);
      return;
    }
    const ky = e.target.closest("#dPhone [data-key]");
    if (ky) {
      const i = $("phIn");
      if (!i) return;
      const k = ky.dataset.key;
      i.value = k === "del" ? i.value.slice(0, -1) : i.value + k;
      sfx("click");
      return;
    }
    if (e.target.closest("#phCall")) doCall();
  });
  document.addEventListener("keydown", (e) => {
    if (e.target && e.target.id === "phIn" && e.key === "Enter") {
      e.preventDefault();
      doCall();
    }
  });

  /* gaivota */
  function spawnGull(host) {
    const c = secOf("gaivota");
    if (cnt[c.i] || document.querySelector(".gull")) return;
    const b = document.createElement("button");
    b.className = "gull";
    b.type = "button";
    b.setAttribute("aria-label", "Uma gaivota! Toca-lhe antes que fuja");
    b.innerHTML = `<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M4 30Q30 0 58 26Q86 0 116 30Q86 18 58 40Q30 18 4 30Z" fill="#eef1f5" stroke="#4a5568" stroke-width="2"/><ellipse cx="60" cy="40" rx="16" ry="10" fill="#fff" stroke="#c9ced8"/><circle cx="72" cy="34" r="7" fill="#fff"/><circle cx="74" cy="33" r="1.5" fill="#111"/><path d="M78 35l12 2-12 3Z" fill="#f1c40f"/><rect x="88" y="33" width="22" height="9" rx="4" fill="#e0a75e"/><path d="M88 37h22" stroke="#8e3b1f" stroke-width="2"/></svg>`;
    b.style.top = 10 + Math.random() * 40 + "%";
    b.addEventListener(
      "click",
      (ev) => {
        ev.stopPropagation();
        b.remove();
        secFind("gaivota");
      },
      { once: true },
    );
    (host || document.body).appendChild(b);
    setTimeout(() => b.remove(), RM ? 9200 : 5200);
  }
  function gullMaybe() {
    if (Math.random() < 0.18)
      setTimeout(() => {
        if ($("dPack").open) spawnGull($("dPack"));
      }, 1600);
  }

  /* segredos no mapa */
  const EGGS = [
    ["queijo", 122, 482, "🧀"],
    ["anemona", 140, 340, "🕸️"],
    ["eiffel", 578, 605, ""],
    ["clerigos", 535.5, 510, ""],
  ];
  function eggMk(k) {
    if (zoom < 2) return "";
    return EGGS.map(([key, x, y, em]) => {
      const f = cnt[secOf(key).i];
      return `<g class="egg${f ? " found" : ""}" data-egg="${key}" transform="translate(${x} ${y}) scale(${k})"><circle r="11" fill="#fff" fill-opacity="0.001"/>${em && (f || zoom >= 3) ? `<text y="5" text-anchor="middle" font-size="13" opacity="${f ? 0.95 : 0.55}">${em}</text>` : ""}${f ? `<circle r="13" fill="none" stroke="#7a5cff" stroke-width="2" stroke-dasharray="3 3"/>` : ""}</g>`;
    }).join("");
  }
  let clTap = [];
  document.addEventListener("click", (e) => {
    const g = e.target.closest("#mk .egg");
    if (!g) return;
    const k = g.dataset.egg;
    if (k === "clerigos" && !cnt[secOf(k).i]) {
      const now = Date.now();
      clTap = clTap.filter((t) => now - t < 4000);
      clTap.push(now);
      if (clTap.length < 3) {
        toast(clTap.length === 1 ? "⛪ A torre parece mais alta do que devia…" : "⛪ Mais uma vez…");
        sfx("click");
        return;
      }
      clTap = [];
    }
    secFind(k);
  });

  /* rádio pirata */
  let sTap = [];
  $("sndBtn").addEventListener("click", () => {
    const now = Date.now();
    sTap = sTap.filter((t) => now - t < 2500);
    sTap.push(now);
    if (sTap.length < 5) return;
    sTap = [];
    sndOn = true;
    try {
      localStorage.setItem("invictaSom", "1");
    } catch (e) {}
    sndBtn();
    if (!secFind("radio", true)) {
      radioJingle();
      toast("📻 Rádio Tripeira FM, a tocar só para ti.");
    }
  });

  /* jornal */
  const TKB = [
    "Gaivota rouba francesinha inteira a turista na Ribeira. Testemunhas falam em “profissionalismo”.",
    "Nevoeiro cobre a Foz pela terceira manhã seguida. Há quem jure ter visto um cavaleiro.",
    "Fila na Casa Guedelhas chega à Batalha. Ninguém sabe porquê, mas toda a gente espera.",
    "Turista sobe os degraus todos dos Clérigos e pede a senha do wi-fi lá em cima.",
    "Elétrico 22 apanhado em excesso de velocidade. Condutor diz que “foi o vento”.",
    "Inspetora Helena Barros promete apanhar a Família Venera “antes do São João”.",
    "Rádio pirata volta a emitir de uma garagem de Rio Tinto. Só passa música para assaltar bancos.",
    "Castelo do Queijo continua sem queijo. Turistas desiludidos.",
    "Trotinete encontrada no fundo do Douro, com a bateria a 12%.",
    "Madame Lola prevê “grande golpe nos Aliados”. A Caixa Geral de Desconfiança não comenta.",
    "Portuense e gaiense discutem qual é o melhor lado do rio. Discussão entra no terceiro século.",
    "Ti Manel da Afurada jura que viu uma anémona gigante pendurada sobre Matosinhos.",
    "Mãe de assaltante liga a perguntar se ele já jantou. Fontes confirmam que não.",
  ];
  function tkList() {
    const L = [...TKB];
    if (wanted >= 6) L.push("Exército nas pontes da Invicta: blindados no tabuleiro de baixo e um helicóptero sobre os Aliados.");
    if (POL.pj >= 70) L.push("PJI prepara uma grande operação contra a lavagem de dinheiro no Grande Porto.");
    if (POL.gni >= 40) L.push("GNI reforça as operações stop na A1 e na serra de Valongo.");
    if (POL.psi >= 40) L.push("PSI aumenta as patrulhas na Baixa e na Ribeira.");
    L.push("Estrela de Hollywood vista a comer uma francesinha na Baixa. A produção não confirma nem desmente.");
    L.push("Capitão Granito volta a parar um carro de fuga na VCI. O condutor pediu desculpa ao herói.");
    if (wanted >= 3) L.push(`Judiciária em alerta máximo: a Família Venera está com ${stars(wanted)}.`);
    if (ST.loot) L.push(`O total roubado na cidade já vai em ${eur(ST.loot)}. A polícia pede calma.`);
    const nb = BIZ.filter((c) => biz[c.i]).length;
    if (nb) L.push(`Investidor misterioso já é dono de ${nb} negócio${nb > 1 ? "s" : ""} na cidade.`);
    if (done.g6) L.push("Cofre da Caixa Geral de Desconfiança encontrado vazio. O diretor está de férias desde segunda-feira.");
    if (packs > 20) L.push(`Colecionador anónimo já abriu ${packs} pacotes de cartas. As papelarias agradecem.`);
    const n = secN();
    if (n) L.push(`Caçador de segredos já descobriu ${n} dos ${SECC.length} mistérios da Invicta.`);
    return L;
  }
  let tkL = [],
    tkLast = "";
  function tickerFill() {
    tkL = tkList();
  }
  function tickerNext() {
    const el = $("tkT");
    if (!el) return;
    if (!tkL.length) tickerFill();
    let t = pick(tkL);
    if (t === tkLast && tkL.length > 1) t = pick(tkL);
    tkLast = t;
    el.classList.remove("in");
    void el.offsetWidth;
    el.textContent = t;
    el.classList.add("in");
  }
  tickerFill();
  tickerNext();
  setInterval(() => {
    if (!document.hidden) {
      tickerFill();
      tickerNext();
    }
  }, 7000);

  /* arranque */
  setTimeout(() => {
    const d = new Date(),
      h = d.getHours();
    if (h >= 2 && h < 5) secFind("madrugada", true);
    if (d.getMonth() === 5 && (d.getDate() === 23 || d.getDate() === 24)) secFind("saojoao", true);
  }, 2500);
  setTimeout(() => {
    if (!document.querySelector("dialog[open]") && !document.hidden && Math.random() < 0.1) spawnGull();
  }, 15000);
  try {
    localStorage.setItem("invictaV4", "1");
    localStorage.setItem("invictaV5", "1");
    localStorage.setItem("invictaV6", "1");
    localStorage.setItem("invictaV7", "1");
    localStorage.setItem("invictaV8", "1");
    localStorage.setItem("invictaV81", "1");
    localStorage.setItem("invictaV9", "1");
    if (!localStorage.getItem("invictaV10")) {
      localStorage.setItem("invictaV10", "1");
      setTimeout(function w6() {
        const o = $("opening");
        if (o && !o.hidden) return setTimeout(w6, 900);
        toast(
          "🆕 Invicta 10.0: separador Negócios com caves, base de planeamento no Mapa, vista de satélite, cartas de luxo, de base e de caves, e equipar a equipa no plano.",
          "ok",
        );
      }, 2200);
    }
  } catch (e) {}

  /* ---------- Rotina Venera: pacotes ganhos com produtividade ---------- */
  var ACT = [
    {
      k: "ler",
      e: "📚",
      n: "Ler",
      s: "leitura",
      d: "20 minutos de leitura",
      min: 20,
      ph: "O que leste? Livro, páginas ou uma ideia que ficou.",
    },
    {
      k: "criar",
      e: "🎨",
      n: "Criar",
      s: "criação",
      d: "30 minutos a escrever, desenhar, compor ou construir",
      min: 30,
      ph: "O que criaste?",
    },
    { k: "estudar", e: "🧠", n: "Estudar", s: "estudo", d: "30 minutos de estudo a sério", min: 30, ph: "O que estudaste?" },
    { k: "foco", e: "🎯", n: "Foco", s: "foco", d: "25 minutos de trabalho sem distrações", min: 25, ph: "Em que trabalhaste?" },
    { k: "treino", e: "💪", n: "Treinar", s: "treino", d: "Um treino ou 30 minutos a mexer o corpo", min: 30, ph: "Que treino fizeste?" },
    {
      k: "tarefa",
      e: "✅",
      n: "Tarefa adiada",
      s: "tarefa",
      d: "Aquela coisa que andas a empurrar com a barriga",
      min: 0,
      ph: "Que tarefa despachaste?",
    },
  ];
  var ACT_MAX = 1,
    DAY_MAX = 6;
  function actAll() {
    return ACT.concat(PB.cu || []);
  }
  function pbDay() {
    if (!PB.day || PB.day.d !== today()) PB.day = { d: today(), c: {}, n: 0, b: false };
  }
  const mmss = (ms) => {
    const s = Math.max(0, Math.ceil(ms / 1000));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };
  function pbUI() {
    if (!$("openBtn")) return;
    pbDay();
    try {
      ptyShop();
    } catch (e) {}
    const inf = admInf(),
      n = inf ? Infinity : PB.n,
      g = PB.g;
    $("openBtn").innerHTML = inf ? `🎴 Abrir pacote <b class="pkn">∞</b>` : n ? `🎴 Abrir pacote <b class="pkn">${n}</b>` : "🎴 Ganhar pacotes";
    limDay();
    $("goldBtn").textContent = inf ? "🏆 Dourado · ∞" : g ? `🏆 Dourado (${g})` : LIM.gn >= 1 ? "🏆 Dourado · amanhã" : "🏆 Dourado · 2 500 €";
    $("goldBtn").disabled = !inf && !g && (euros < GOLD || LIM.gn >= 1);
    if ($("pbN")) {
      $("pbN").textContent = inf ? "∞" : n;
      $("pbG").textContent = g;
    }
    const np = document.querySelector('[data-pk="normal"]');
    if (np) {
      np.textContent = inf ? "Abrir · ∞" : n ? `Abrir · tens ${n}` : "Sem pacotes";
      np.disabled = !n;
    }
    const gp = document.querySelector('[data-pk="gold"]');
    if (gp) {
      gp.textContent = inf ? "Abrir · ∞" : g ? `Abrir · tens ${g}` : LIM.gn >= 1 ? "✅ Comprado hoje" : "Abrir · 2 500 €";
      gp.disabled = !inf && !g && (euros < GOLD || LIM.gn >= 1);
    }
    rotGrid();
  }
  function useNormal() {
    pbDay();
    /* modo admin: pacotes infinitos */
    if (admInf()) {
      openPack(false);
      pbUI();
      return;
    }
    if (PB.n < 1) {
      if ($("dPack").open) $("dPack").close();
      toast("🎴 Não tens pacotes. Ganha mais na ⚡ Rotina: lê, cria, estuda, treina ou faz uma sessão de foco.");
      ISUB = "rotina";
      go("inicio");
      setTimeout(() => {
        const r = $("rotina");
        if (r) r.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 250);
      return;
    }
    PB.n--;
    save();
    openPack(false);
    pbUI();
  }
  function useGold() {
    if (admInf()) {
      openPack(true);
      pbUI();
      return;
    }
    if (PB.g > 0) {
      PB.g--;
      save();
      openPack(true);
      pbUI();
      return;
    }
    limDay();
    if (LIM.gn >= 1) {
      toast("🏆 Só dá para comprar 1 Pacote Dourado por dia. Ganha mais na ⚡ Rotina.");
      return;
    }
    if (euros < GOLD) return;
    euros -= GOLD;
    LIM.gn++;
    openPack(true);
    pbUI();
  }
  function rotGrid() {
    if (!ACT || !$("rgrid")) return;
    pbDay();
    const tm = PB.tm;
    $("rgrid").innerHTML = actAll().map((a) => {
      const c = PB.day.c[a.k] || 0,
        full = c >= ACT_MAX || PB.day.n >= DAY_MAX,
        run = tm && tm.k === a.k;
      return `<button class="ract ${full ? "full" : ""} ${run ? "run" : ""}" data-act="${a.k}"><em>${a.e}</em><strong>${a.n}</strong><small>${esc(a.d)}</small><span>${run ? "⏳ A decorrer" : full ? "✅ Feito hoje" : `+1 🎴 · ${c}/${ACT_MAX} hoje`}</span></button>`;
    }).join("");
    const st = PB.st && PB.st.s > 1 && (PB.st.d === today() || PB.st.d === yest()) ? ` · 🔥 ${PB.st.s} dias seguidos` : "";
    $("rday").textContent =
      `Hoje: ${PB.day.n} de ${DAY_MAX} pacotes ganhos${st}${PB.day.b ? " · 🏆 bónus do dia ganho" : " · 3 atividades diferentes dão um Pacote Dourado"}`;
    if ($("rtx")) $("rtx").innerHTML = rtExtra() + rtCustom();
    rotTimer();
  }
  function rotTimer() {
    const el = $("rtimer");
    if (!el) return;
    const tm = PB.tm;
    if (!tm) {
      el.innerHTML = "";
      return;
    }
    const a = actAll().find((x) => x.k === tm.k),
      left = tm.t0 + tm.dur - Date.now(),
      ok = left <= 0;
    el.innerHTML = `<div class="rtm ${ok ? "ok" : ""}"><span>${a.e}</span><div><strong>${ok ? `Sessão de ${a.s} concluída!` : `${a.n} · faltam ${mmss(left)}`}</strong><i><b style="width:${Math.min(100, (1 - Math.max(0, left) / tm.dur) * 100).toFixed(1)}%"></b></i></div><button class="bb buy" data-act="${a.k}">${ok ? "🎴 Reclamar" : "Abrir"}</button></div>`;
  }
  function ringSVG(p) {
    const C = 2 * Math.PI * 52;
    return `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="10"/><circle cx="60" cy="60" r="52" fill="none" stroke="#7dffb5" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - Math.max(0, Math.min(1, p)))).toFixed(1)}" transform="rotate(-90 60 60)"/></svg>`;
  }
  function noteForm(a, timed) {
    return `<label class="rlab">${esc(a.ph)}${timed ? " (opcional)" : ""}<textarea id="rnote" rows="3" maxlength="200" placeholder="Uma frase chega."></textarea></label>${timed ? "" : `<label class="rlab">Minutos<input id="rmin" type="number" inputmode="numeric" min="0" max="300" value="${a.min || 15}"></label>`}<button class="hgo" data-rclaim="${a.k}">🎴 Ganhar o pacote</button><p class="vres" id="rres" aria-live="polite"></p>`;
  }
  function actOpen(k) {
    pbDay();
    const a = actAll().find((x) => x.k === k),
      c = PB.day.c[k] || 0,
      full = c >= ACT_MAX || PB.day.n >= DAY_MAX,
      tm = PB.tm,
      mine = tm && tm.k === k;
    let h = `<h2 class="hti">${a.e} ${a.n}</h2><p class="hp">${esc(a.d)}. Vale um pacote, até ${ACT_MAX} vezes por dia.</p>`;
    if (mine) {
      const left = tm.t0 + tm.dur - Date.now();
      if (left <= 0) h += `<p class="rdone">✅ Sessão concluída! Ganhaste o pacote.</p>${noteForm(a, true)}`;
      else
        h += `<div class="ring" id="rring">${ringSVG(1 - left / tm.dur)}<b id="rleft">${mmss(left)}</b></div><p class="hbase">Podes fechar a app. O tempo continua a contar.</p><button class="hx" data-rcancel>⏹️ Desistir da sessão</button>`;
    } else if (full)
      h += `<p class="rdone">${PB.day.n >= DAY_MAX ? "Já ganhaste os 6 pacotes de hoje. Amanhã há mais." : "Já fizeste isto hoje. Experimenta outra atividade."}</p>`;
    else
      h += `<div class="hrow">${a.min ? `<button class="hgo" data-rstart="${k}" ${tm ? "disabled" : ""}>▶️ Começar ${a.min} min</button>` : ""}<button class="hx2" data-rlog="${k}">✍️ Já fiz, quero registar</button></div>${tm ? `<p class="hbase">Já tens uma sessão de ${actAll().find((x) => x.k === tm.k).s} a decorrer.</p>` : ""}`;
    h += `<button class="hx" data-rclose>Fechar</button>`;
    $("rbox").innerHTML = h;
    if (!$("dRot").open) $("dRot").showModal();
  }
  function claim(k) {
    const a = actAll().find((x) => x.k === k),
      note = (($("rnote") || {}).value || "").trim(),
      timed = !!(PB.tm && PB.tm.k === k && Date.now() >= PB.tm.t0 + PB.tm.dur),
      res = $("rres");
    pbDay();
    if (!timed && note.length < 6) {
      res.textContent = "Escreve uma frase curta sobre o que fizeste.";
      res.className = "vres neg";
      return;
    }
    if ((PB.day.c[k] || 0) >= ACT_MAX || PB.day.n >= DAY_MAX) {
      res.textContent = "Já chegaste ao limite de hoje.";
      res.className = "vres neg";
      return;
    }
    const min = timed ? Math.round(PB.tm.dur / 60000) : Math.max(0, Math.min(300, Math.round(+($("rmin") || {}).value || 0)));
    if (timed) PB.tm = null;
    PB.n++;
    mEv("rotina", 1);
    PB.day.c[k] = (PB.day.c[k] || 0) + 1;
    PB.day.n++;
    PB.tot = (PB.tot || 0) + 1;
    sxAdd(100, "rot");
    PB.cnt = PB.cnt || {};
    PB.cnt[k] = (PB.cnt[k] || 0) + 1;
    PB.log.unshift({ t: Date.now(), k, m: min, x: note.slice(0, 200), f: timed ? 1 : 0 });
    PB.log = PB.log.slice(0, 80);
    let msg = `+1 pacote! Agora tens ${PB.n}.`;
    if (PB.st.d !== today()) {
      const d2 = new Date();
      d2.setDate(d2.getDate() - 2);
      const miss1 = PB.st.d === dkey(d2) && !(PB.fz && PB.fz.w === wkKey());
      if (miss1) {
        PB.fz = { w: wkKey() };
        msg += " 🧊 Falhaste ontem, mas o dia de descanso da semana guardou a sequência.";
      }
      PB.st.s = PB.st.d === yest() || miss1 ? PB.st.s + 1 : 1;
      PB.st.d = today();
      const ms = STRK.find((x) => x[0] === PB.st.s) || (PB.st.s > 60 && PB.st.s % 30 === 0 ? STRK[3] : null);
      if (ms) {
        ms[3](PB);
        msg += ` 🔥 ${PB.st.s} dias produtivos seguidos: ganhaste ${ms[2]}!`;
      }
    }
    if (!PB.day.b && Object.keys(PB.day.c).length >= 3) {
      PB.day.b = true;
      PB.g++;
      msg += " 🏆 Três atividades diferentes hoje: Pacote Dourado!";
    }
    const ex = rtAfter(timed);
    if (ex.length) msg += " " + ex.join(" · ") + ".";
    save();
    hud();
    pbUI();
    ach();
    sfx("coin");
    $("rbox").innerHTML =
      `<h2 class="hti">${a.e} Boa!</h2><div class="rwin"><span class="rpk">🎴</span><p>${esc(msg)}</p></div>${rtCheer(a)}<div class="hrow"><button class="hgo" data-ropen>🎴 Abrir agora</button><button class="hx2" data-rclose>Guardar para depois</button></div>`;
  }
  function rotLog() {
    const el = $("rlog"),
      wk = Date.now() - 7 * 864e5,
      w = {};
    PB.log
      .filter((l) => l.t > wk)
      .forEach((l) => {
        w[l.k] = w[l.k] || { n: 0, m: 0 };
        w[l.k].n++;
        w[l.k].m += l.m || 0;
      });
    el.innerHTML = `<div class="rwk">${actAll().map((a) => `<div><em>${a.e}</em><b>${w[a.k] ? (a.min ? w[a.k].m : w[a.k].n) : 0}</b><small>${a.min ? "min" : "vezes"} · 7 dias</small></div>`).join("")}</div>${
      PB.log.length
        ? `<ul class="rli">${PB.log
            .slice(0, 30)
            .map((l) => {
              const a = actAll().find((x) => x.k === l.k) || { e: "•", n: l.k },
                d = new Date(l.t);
              return `<li><em>${a.e}</em><div><strong>${esc(a.n)}${l.m ? ` · ${l.m} min` : ""}${l.f ? " · ⏱️" : ""}</strong><small>${d.toLocaleDateString("pt-PT", { day: "numeric", month: "short" })}, ${d.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })}</small>${l.x ? `<p>${esc(l.x)}</p>` : ""}</div></li>`;
            })
            .join("")}</ul>`
        : `<p class="rempty">Ainda não registaste nada. O primeiro pacote está a vinte minutos de leitura.</p>`
    }`;
  }
  function rotTick() {
    const tm = PB.tm;
    if (!tm) return;
    const a = actAll().find((x) => x.k === tm.k),
      left = tm.t0 + tm.dur - Date.now();
    rotTimer();
    if ($("dRot").open && $("rring") && left > 0) $("rring").innerHTML = ringSVG(1 - left / tm.dur) + `<b id="rleft">${mmss(left)}</b>`;
    if (left <= 0 && !tm.n) {
      tm.n = 1;
      save();
      sfx("win");
      toast(`⏰ Sessão de ${a.s} concluída! Vai buscar o teu pacote.`, "ok");
      if ($("dRot").open) actOpen(a.k);
      rotGrid();
    }
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const ac = t.closest("[data-act]");
    if (ac) {
      sfx("click");
      actOpen(ac.dataset.act);
      return;
    }
    const rs = t.closest("[data-rstart]");
    if (rs) {
      if (PB.tm) return;
      const a = actAll().find((x) => x.k === rs.dataset.rstart);
      PB.tm = { k: a.k, t0: Date.now(), dur: a.min * 60000 };
      save();
      pbUI();
      sfx("Rara");
      actOpen(a.k);
      return;
    }
    const rl = t.closest("[data-rlog]");
    if (rl) {
      const a = actAll().find((x) => x.k === rl.dataset.rlog);
      $("rbox").innerHTML = `<h2 class="hti">${a.e} ${a.n}</h2>${noteForm(a, false)}<button class="hx" data-rclose>Cancelar</button>`;
      setTimeout(() => {
        const n = $("rnote");
        if (n) n.focus();
      }, 60);
      return;
    }
    const rc = t.closest("[data-rclaim]");
    if (rc) {
      claim(rc.dataset.rclaim);
      return;
    }
    if (t.closest("[data-rcancel]")) {
      PB.tm = null;
      save();
      pbUI();
      $("dRot").close();
      toast("Sessão cancelada.");
      return;
    }
    if (t.closest("[data-ropen]")) {
      $("dRot").close();
      useNormal();
      return;
    }
    if (t.closest("[data-rclose]")) {
      $("dRot").close();
      return;
    }
  });
  $("rlogB").addEventListener("click", () => {
    const el = $("rlog");
    el.hidden = !el.hidden;
    if (!el.hidden) rotLog();
    $("rlogB").textContent = el.hidden ? "📓 Diário" : "📓 Fechar diário";
  });
  $("dRot").addEventListener("click", (e) => {
    if (e.target.classList.contains("hv")) $("dRot").close();
  });
  setInterval(() => {
    if (!document.hidden && PB.tm) rotTick();
  }, 1000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      pbUI();
      if (PB.tm) rotTick();
    }
  });

  /* ---------- equipamento das personagens ---------- */
  const EQSL = [
    ["gun", "🎯", "Arma", 1],
    ["car", "🚗", "Veículo", 2],
    ["gear", "🧰", "Equipamento", 0],
    ["food", "🥤", "Lanche", -1],
  ];
  const EQR = { Comum: 1, Rara: 2, Épica: 2, Lendária: 3, Mítica: 3, Secreta: 2 };
  function owner(i) {
    for (const k in EQ) {
      const e = EQ[k];
      if (e && (e.gun === i || e.car === i || e.gear === i || e.food === i || e.lux === i)) return D[+k];
    }
    return null;
  }
  function eqSet(ci, s, ii) {
    for (const k in EQ) {
      if (EQ[k] && EQ[k][s] === ii && ii >= 0) delete EQ[k][s];
    }
    EQ[ci] = EQ[ci] || {};
    if (ii < 0) delete EQ[ci][s];
    else EQ[ci][s] = ii;
    if (!Object.keys(EQ[ci]).length) delete EQ[ci];
    save();
    album();
    golpes();
    ach();
    const c = D[ci];
    if (ii >= 0) {
      toast(`🎒 ${c.nm} equipou ${D[ii].nm}.`, "ok");
      sfx("lock");
    } else {
      toast(`🎒 ${c.nm} ficou sem ${EQSL.find((x) => x[0] === s)[2].toLowerCase()}.`);
      sfx("click");
    }
    if ($("dView").open && cur > -1) {
      const fl = $("fi").classList.contains("b");
      view(cur);
      if (fl) $("fi").classList.add("b");
    }
  }
  function eqUI(c) {
    if (!cnt[c.i] || c.kind === "sec") return "";
    if (!c.kind) {
      const e = EQ[c.i] || {},
        b = eqBonus(c) || [0, 0, 0, 0];
      return `<div class="eqp"><strong>🎒 Equipamento</strong><div class="eqs">${EQSL.map(([s, em, lb]) => {
        const it = e[s] != null && cnt[e[s]] ? D[e[s]] : null;
        return `<button class="eqsl ${it ? "on" : ""}" data-eqs="${s}" data-eqc="${c.i}"><span class="eqi">${it ? `<span class="im">${pic(it)}</span>` : em}</span><span><small>${lb}</small><b>${it ? esc(it.nm) : "Escolher"}</b></span></button>`;
      }).join("")}</div><p class="eqb">${
        b.some((x) => x)
          ? "Bónus: " +
            b
              .map((v, k) => (v ? `+${v} ${STN[k]}` : ""))
              .filter(Boolean)
              .join(" · ")
          : "Equipa arma, veículo, equipamento e um lanche para ganhar bónus nas estatísticas e nos golpes."
      }</p></div>`;
    }
    if (["gun", "car", "gear", "food", "lux"].includes(c.kind)) {
      if (c.kind === "car" && c.lk.law)
        return `<div class="eqp"><strong>🚓 Carro da polícia</strong><p class="eqb">Este não dá para equipar. Ainda.</p></div>`;
      const o = owner(c.i),
        stat = STN[c.kind === "food" || c.kind === "lux" ? c.lk.sb : EQSL.find((x) => x[0] === c.kind)[3]];
      return `<div class="eqp"><strong>🎒 ${o ? `Equipado por ${esc(o.nm)}` : "Ninguém usa esta carta"}</strong><p class="eqb">${c.kind === "food" ? `Dá +${eqPts(c)} de ${stat} a quem a comer ou beber.` : `Dá +${eqPts(c)} de ${stat} a quem a usar.`}</p><div class="hrow2">${o ? `<button class="bb" data-eqset="-1" data-eqc="${o.i}" data-eqsl="${c.kind}">Tirar</button>` : ""}<button class="bb buy" data-eqto="${c.i}">${o ? "Passar a outra personagem" : "Equipar numa personagem"}</button></div></div>`;
    }
    return "";
  }
  function eqPick(ci, s) {
    const c = D[ci],
      sl = EQSL.find((x) => x[0] === s),
      cur2 = (EQ[ci] || {})[s],
      list = D.filter((x) => x.kind === s && cnt[x.i] && !(s === "car" && x.lk.law)).sort((a, b) => score(b) - score(a));
    $("eqp").innerHTML = `<div class="eqp"><strong>${sl[1]} ${sl[2]} para ${esc(c.nm)}</strong><div class="eql">${
      list.length
        ? list
            .map((x) => {
              const o = owner(x.i);
              return `<button class="eqo ${cur2 === x.i ? "on" : ""}" data-eqset="${x.i}" data-eqc="${ci}" data-eqsl="${s}"><span class="im">${pic(x)}</span><span><b>${esc(x.nm)}</b><small>${esc(x.r)} · +${eqPts(x)} ${STN[s === "food" || s === "lux" ? x.lk.sb : sl[3]]}${o && o.i !== ci ? ` · com ${esc(o.nk)}` : ""}</small></span>${cur2 === x.i ? "<em>✓</em>" : ""}</button>`;
            })
            .join("")
        : `<p class="eqb">Ainda não tens cartas deste tipo. Abre pacotes para as conseguir.</p>`
    }</div><div class="hrow2">${cur2 != null ? `<button class="bb" data-eqset="-1" data-eqc="${ci}" data-eqsl="${s}">Tirar</button>` : ""}<button class="bb" data-eqback>Voltar</button></div></div>`;
  }
  function eqTo(ii) {
    const it = D[ii],
      list = D.filter((c) => !c.kind && cnt[c.i]).sort((a, b) => score(b) - score(a));
    $("eqp").innerHTML = `<div class="eqp"><strong>Quem fica com ${esc(it.nm)}?</strong><div class="eql">${list
      .map((c) => {
        const has = (EQ[c.i] || {})[it.kind];
        return `<button class="eqo ${has === ii ? "on" : ""}" data-eqset="${ii}" data-eqc="${c.i}" data-eqsl="${it.kind}"><span class="im">${pic(c)}</span><span><b>${esc(c.nm)}</b><small>${esc(c.role)}${has != null && has !== ii && cnt[has] ? ` · troca ${esc(D[has].nm)}` : ""}</small></span>${has === ii ? "<em>✓</em>" : ""}</button>`;
      })
      .join("")}</div><div class="hrow2"><button class="bb" data-eqback>Voltar</button></div></div>`;
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const es = t.closest("[data-eqs]");
    if (es) {
      sfx("click");
      eqPick(+es.dataset.eqc, es.dataset.eqs);
      return;
    }
    const st = t.closest("[data-eqset]");
    if (st) {
      eqSet(+st.dataset.eqc, st.dataset.eqsl, +st.dataset.eqset);
      return;
    }
    const et = t.closest("[data-eqto]");
    if (et) {
      sfx("click");
      eqTo(+et.dataset.eqto);
      return;
    }
    if (t.closest("[data-eqback]")) {
      if (cur > -1) $("eqp").innerHTML = eqUI(D[cur]);
      return;
    }
  });
  pbUI();

