  /* ================= Invicta 16.3: calendário de festas do Porto ================= */
  /* Carnaval, Queima das Fitas, Serralves em Festa, São João, Dia do Vinho do Porto, Natal e Passagem de Ano,
     com as datas de cada ano. Cada festa anuncia-se com uma semana de antecedência; enquanto dura, alguns negócios
     rendem mais, as cartas da festa saem 3 vezes mais nos pacotes, as salas 2D ficam decoradas e há um objetivo
     com prémio e troféu. Só funções e var sem valor inicial neste módulo. FSX força uma festa (para testes). */
  var FSC, FSX;
  function fsDt(y, m, d) {
    return new Date(y, m, d);
  }
  function fsAdd(d, n) {
    const x = new Date(d);
    x.setDate(x.getDate() + n);
    return x;
  }
  /* domingo de Páscoa (algoritmo de Meeus/Jones/Butcher) */
  function fsPascoa(y) {
    const a = y % 19,
      b = Math.floor(y / 100),
      c = y % 100,
      d = Math.floor(b / 4),
      e = b % 4,
      f = Math.floor((b + 8) / 25),
      g = Math.floor((b - f + 1) / 3),
      h = (19 * a + b - d - g + 15) % 30,
      i = Math.floor(c / 4),
      k = c % 4,
      l = (32 + 2 * e + 2 * i - h - k) % 7,
      m = Math.floor((a + 11 * h + 22 * l) / 451),
      mo = Math.floor((h + l - 7 * m + 114) / 31),
      da = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, mo - 1, da);
  }
  function fsFirstWd(y, m, wd) {
    const d = new Date(y, m, 1);
    while (d.getDay() !== wd) d.setDate(d.getDate() + 1);
    return d;
  }
  function fsLastWd(y, m, wd) {
    const d = new Date(y, m + 1, 0);
    while (d.getDay() !== wd) d.setDate(d.getDate() - 1);
    return d;
  }
  function fsDefs() {
    return [
      {
        k: "carnaval",
        e: "🎭",
        n: "Carnaval",
        d: (y) => {
          const p = fsPascoa(y);
          return [fsAdd(p, -50), fsAdd(p, -47)];
        },
        fx: "Bares e restaurantes +15% · disfarces saem 3× mais",
        inc: { bar: 1.15, rest: 1.15 },
        cf: (c) => /Carnaval|Máscara|Mascarad|Folia/.test(c.nm) || c.role === "Disfarce",
        g: [
          ["golpe", 2, "golpes"],
          ["pacote", 3, "pacotes abertos"],
        ],
      },
      {
        k: "queima",
        e: "🎓",
        n: "Queima das Fitas",
        d: (y) => {
          const a = fsFirstWd(y, 4, 6);
          return [a, fsAdd(a, 7)];
        },
        fx: "Bares e discotecas +25% · cartas académicas saem 3× mais",
        inc: { bar: 1.25, cafe: 1.1 },
        cf: (c) => c.f === "U" || /Queima|Finalista|Cartola|Bengala|Tuna|Capa Acad/.test(c.nm),
        g: [
          ["recolher", 3, "recolhas das caixas"],
          ["nova", 3, "cartas novas"],
        ],
      },
      {
        k: "serralves",
        e: "🌳",
        n: "Serralves em Festa",
        d: (y) => {
          const a = fsLastWd(y, 4, 5);
          return [a, fsAdd(a, 2)];
        },
        fx: "Espaços ao ar livre e escritórios +15% · cartas de Serralves saem 3× mais",
        inc: { fora: 1.15, escr: 1.15 },
        cf: (c) => /Serralves|Serra-Alves|Jardin|Camélia/.test(c.nm),
        g: [
          ["pacote", 3, "pacotes abertos"],
          ["golpe", 1, "golpe"],
        ],
      },
      {
        k: "sjoao",
        e: "🎆",
        n: "São João",
        d: (y) => [fsDt(y, 5, 20), fsDt(y, 5, 24)],
        fx: "Cafés, tascas e bares +20% · cartas de São João saem 3× mais",
        inc: { cafe: 1.2, rest: 1.2, bar: 1.2 },
        cf: (c) => /São João|Manjeric|Martelinho|Sardinha/.test(c.nm),
        g: [
          ["recolher", 4, "recolhas das caixas"],
          ["golpe", 1, "golpe"],
        ],
      },
      {
        k: "vinho",
        e: "🍷",
        n: "Dia do Vinho do Porto",
        d: (y) => [fsDt(y, 8, 9), fsDt(y, 8, 11)],
        fx: "Caves de vinho +30% · rabelos e pipas saem 3× mais",
        inc: { vinho: 1.3 },
        cf: (c) => c.f === "CP" || /Rabelo|Pipa|Vinho|Sandem/.test(c.nm),
        g: [
          ["lavar", 5000, "€ lavados"],
          ["pacote", 2, "pacotes abertos"],
        ],
      },
      {
        k: "natal",
        e: "🎄",
        n: "Natal na Invicta",
        d: (y) => [fsDt(y, 11, 1), fsDt(y, 11, 30)],
        fx: "Lojas +20% e cafés +10% · cartas de Natal saem 3× mais",
        inc: { loja: 1.2, cafe: 1.1 },
        cf: (c) => /Natal|Bolo-Rei/.test(c.nm),
        g: [
          ["pacote", 6, "pacotes abertos"],
          ["recolher", 5, "recolhas das caixas"],
        ],
      },
      {
        k: "ano",
        e: "🎇",
        n: "Passagem de Ano",
        d: (y) => [fsDt(y, 11, 31), fsDt(y + 1, 0, 1)],
        fx: "Bares e discotecas +30% · cartas da noite saem 3× mais",
        inc: { bar: 1.3 },
        cf: (c) => c.f === "N" || /Fogo|Champanhe|Espumante/.test(c.nm),
        g: [
          ["golpe", 1, "golpe"],
          ["pacote", 2, "pacotes abertos"],
        ],
      },
    ];
  }
  /* as festas de um ano, com o início às 0h do primeiro dia e o fim às 24h do último */
  function fsYear(y) {
    return fsDefs().map((f) => {
      const [a, b] = f.d(y);
      return Object.assign({}, f, { id: `${f.k}-${y}`, y, a: new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime(), b: new Date(b.getFullYear(), b.getMonth(), b.getDate() + 1).getTime() - 1 });
    });
  }
  function fsAll(t) {
    const y = new Date(t || Date.now()).getFullYear();
    return fsYear(y - 1)
      .concat(fsYear(y), fsYear(y + 1))
      .sort((p, q) => p.a - q.a);
  }
  function fsIs(k, d) {
    const t = d ? d.getTime() : Date.now();
    return fsAll(t).some((f) => f.k === k && t >= f.a && t <= f.b);
  }
  function fsNow() {
    const now = Date.now();
    if (FSX === "-") return null;
    if (FSX) {
      const f = fsYear(new Date().getFullYear()).find((q) => q.k === FSX);
      if (f) return Object.assign({}, f, { a: now - 864e5, b: now + 2 * 864e5 });
    }
    if (FSC && now - FSC.t < 60000) return FSC.v;
    const v = fsAll(now).find((f) => now >= f.a && now <= f.b) || null;
    FSC = { t: now, v };
    return v;
  }
  function fsNext() {
    const now = Date.now(),
      f = fsAll(now).find((q) => q.a > now);
    if (!f) return null;
    return Object.assign({}, f, { dd: Math.max(1, Math.ceil((f.a - now) / 864e5)) });
  }
  function fsMes(m) {
    return ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"][m];
  }
  function fsDia(t) {
    const d = new Date(t);
    return `${d.getDate()} ${fsMes(d.getMonth())}`;
  }
  function fsRange(f) {
    const a = new Date(f.a),
      b = new Date(f.b);
    if (a.toDateString() === b.toDateString()) return fsDia(f.a);
    return a.getMonth() === b.getMonth() ? `${a.getDate()}–${b.getDate()} ${fsMes(b.getMonth())}` : `${fsDia(f.a)} – ${fsDia(f.b)}`;
  }
  /* efeitos */
  function fsInc(c) {
    const f = fsNow();
    if (!f || !f.inc || !c || !c.lk) return 1;
    try {
      return f.inc[w2Kind(c)] || 1;
    } catch (e) {
      return 1;
    }
  }
  function fsW(c) {
    const f = fsNow();
    return f && f.cf && f.cf(c) ? 3 : 1;
  }
  /* objetivo da festa */
  function fsS(f) {
    if (!ST.fs || typeof ST.fs !== "object") ST.fs = { tr: [] };
    if (!Array.isArray(ST.fs.tr)) ST.fs.tr = [];
    if (f && ST.fs.id !== f.id) {
      ST.fs.id = f.id;
      ST.fs.p = {};
      ST.fs.ok = 0;
    }
    if (!ST.fs.p) ST.fs.p = {};
    return ST.fs;
  }
  function fsEv(k, v) {
    try {
      const f = fsNow();
      if (!f || !ST) return;
      const S = fsS(f);
      if (S.ok || !f.g.some((g) => g[0] === k)) return;
      S.p[k] = (S.p[k] || 0) + (v == null ? 1 : v);
      if (f.g.every((g) => (S.p[g[0]] || 0) >= g[1])) {
        S.ok = 1;
        fsPrize(f);
      } else if (document.body.dataset.v === "inicio") fsUI();
    } catch (e) {
      errLog("fsEv: " + e.message, e.stack);
    }
  }
  function fsPrize(f) {
    const S = fsS(f);
    if (!S.tr.includes(f.id)) S.tr.push(f.id);
    PB.g = (PB.g || 0) + 1;
    euros += 3000;
    save();
    hud();
    sfx("Lendária");
    try {
      confetti(false);
    } catch (e) {}
    toast(`${f.e} Objetivo do ${f.n} cumprido! Ganhaste 1 Pacote Dourado, 3 000 € e o troféu ${f.e} ${f.n} ${f.y}.`, "ok");
    fsUI();
  }
  function fsGoalHTML(f) {
    const S = fsS(f);
    return `<ul class="fsg">${f.g
      .map(([k, n, t]) => {
        const p = Math.min(n, S.p[k] || 0);
        return `<li class="${p >= n ? "ok" : ""}"><span>${p >= n ? "✅" : "▫️"} ${k === "lavar" ? `${eur(p)} de ${eur(n)} lavados` : `${p}/${n} ${esc(t)}`}</span><i><s style="width:${Math.round((p / n) * 100)}%"></s></i></li>`;
      })
      .join("")}</ul>`;
  }
  /* cartão no Início */
  function fsUI() {
    const el = $("fsBox");
    if (!el) return;
    const f = fsNow(),
      nx = fsNext();
    if (f) {
      const S = fsS(f),
        left = Math.max(0, f.b - Date.now()),
        lt = left > 864e5 ? `${Math.ceil(left / 864e5)} dias` : `${Math.max(1, Math.ceil(left / 36e5))} h`;
      el.innerHTML = `<div class="fsc on fs-${f.k}"><div class="fsh"><em>${f.e}</em><div><small>Festa a decorrer · termina daqui a ${lt}</small><b>${esc(f.n)}</b></div><button class="fsb" data-fs="cal" aria-label="Calendário das festas">📅</button></div><p class="fsx">${esc(f.fx)}</p>${S.ok ? `<p class="fsok">🏅 Objetivo cumprido. Troféu ${f.e} ${esc(f.n)} ${f.y} guardado.</p>` : `<p class="fst">🎯 Objetivo da festa: 1 Pacote Dourado, 3 000 € e o troféu</p>${fsGoalHTML(f)}`}</div>`;
    } else if (nx && nx.dd <= 14)
      el.innerHTML = `<button class="fsc soon fs-${nx.k}" data-fs="cal"><span class="fsh"><em>${nx.e}</em><span><small>Daqui a ${nx.dd} ${nx.dd === 1 ? "dia" : "dias"} · ${fsRange(nx)}</small><b>${esc(nx.n)}</b></span><i aria-hidden="true">›</i></span><span class="fsx">${esc(nx.fx)}</span></button>`;
    else el.innerHTML = nx ? `<button class="fsl" data-fs="cal">📅 Próxima festa: ${nx.e} ${esc(nx.n)} · ${fsRange(nx)} <i aria-hidden="true">›</i></button>` : "";
  }
  /* calendário */
  function fsOpen() {
    let d = $("dFs");
    if (!d) {
      d = document.createElement("dialog");
      d.id = "dFs";
      d.innerHTML = `<div class="dv"><div class="dbox fsd" id="fsCal"></div></div>`;
      document.body.appendChild(d);
      d.addEventListener("click", (e) => {
        if (e.target.classList.contains("dv")) d.close();
      });
    }
    const now = Date.now(),
      L = fsAll(now).filter((f) => f.b >= now && f.a <= now + 366 * 864e5),
      tr = fsS().tr || [],
      cur = fsNow();
    $("fsCal").innerHTML = `<h2 class="hti">📅 Festas do Porto</h2><p class="hp">Cada festa anuncia-se uma semana antes. Enquanto dura: negócios a render mais, cartas da festa 3× mais nos pacotes, salas decoradas e um objetivo com prémio.</p><ul class="fsll">${L.map((f) => {
      const on = (cur && cur.id === f.id) || (now >= f.a && now <= f.b),
        dd = Math.ceil((f.a - now) / 864e5);
      return `<li class="${on ? "on" : ""}"><em>${f.e}</em><div><b>${esc(f.n)}</b><small>${fsRange(f)} · ${on ? "a decorrer" : `daqui a ${dd} ${dd === 1 ? "dia" : "dias"}`}</small><p>${esc(f.fx)}</p>${on ? fsGoalHTML(f) : `<p class="fsgt">🎯 ${f.g.map(([k, n, t]) => (k === "lavar" ? `${eur(n)} lavados` : `${n} ${t}`)).join(" e ")}</p>`}</div>${tr.includes(f.id) ? `<i class="fstr" title="Troféu ganho">🏅</i>` : ""}</li>`;
    }).join("")}</ul>${tr.length ? `<h3 class="hq">🏅 Troféus das festas</h3><p class="fstrl">${tr.map((id) => {
      const [k, y] = id.split("-"),
        f = fsDefs().find((q) => q.k === k);
      return f ? `<span>${f.e} ${esc(f.n)} ${y}</span>` : "";
    }).join("")}</p>` : ""}<p class="cfgn">Datas: Queima das Fitas a partir do primeiro sábado de maio; Serralves em Festa no último fim de semana de maio; Carnaval pela data da Páscoa. Confirma sempre as datas oficiais de cada ano.</p><div class="dact"><button class="sec" data-close>Fechar</button></div>`;
    if (!d.open) d.showModal();
  }
  /* decoração das salas 2D */
  function fsDeco(x, S) {
    const f = fsNow();
    if (!f || !S) return;
    const fw = S.W * W2T,
      flags = (cols, y0) => {
        x.strokeStyle = "rgba(40,30,20,.55)";
        x.lineWidth = 1;
        x.beginPath();
        for (let q = 0; q <= 40; q++) {
          const px = W2B + (q / 40) * fw,
            py = y0 + Math.sin((q / 40) * Math.PI * S.W * 0.5) * 3 + 2;
          if (q) x.lineTo(px, py);
          else x.moveTo(px, py);
        }
        x.stroke();
        const n = S.W * 2;
        for (let q = 0; q < n; q++) {
          const px = W2B + ((q + 0.5) / n) * fw,
            py = y0 + Math.sin(((q + 0.5) / n) * Math.PI * S.W * 0.5) * 3 + 2;
          x.fillStyle = cols[q % cols.length];
          x.beginPath();
          x.moveTo(px - 5, py);
          x.lineTo(px + 5, py);
          x.lineTo(px, py + 9);
          x.closePath();
          x.fill();
        }
      },
      bulbs = (cols, y0) => {
        x.strokeStyle = "#2c3a2c";
        x.lineWidth = 1;
        x.beginPath();
        x.moveTo(W2B, y0);
        for (let q = 1; q <= S.W * 2; q++) x.quadraticCurveTo(W2B + (q - 0.5) * (fw / (S.W * 2)), y0 + 5, W2B + q * (fw / (S.W * 2)), y0);
        x.stroke();
        for (let q = 0; q < S.W * 2; q++) {
          const px = W2B + (q + 0.5) * (fw / (S.W * 2));
          x.fillStyle = cols[q % cols.length];
          x.beginPath();
          x.arc(px, y0 + 4.5, 2.4, 0, Math.PI * 2);
          x.fill();
          x.fillStyle = "rgba(255,255,255,.6)";
          x.fillRect(px - 0.8, y0 + 3, 1, 1);
        }
      },
      floorDots = (cols, n) => {
        for (let q = 0; q < n; q++) {
          const h = ((q * 2654435761) >>> 0) % 100000,
            px = W2B + (h % 997) / 997 * fw,
            py = W2WT + ((h >> 3) % 991) / 991 * (S.H * W2T);
          x.fillStyle = cols[q % cols.length];
          x.globalAlpha = 0.75;
          x.fillRect(px, py, 2.4, 1.6);
        }
        x.globalAlpha = 1;
      },
      ems = (L, y) => L.forEach((e, q) => w2Em(x, e, W2B + ((q + 0.5) / L.length) * fw, y, 9));
    switch (f.k) {
      case "sjoao":
        flags(["#e63946", "#f4c20d", "#2a9d8f", "#3d8bd9", "#ff7ab6"], 2);
        [0.2, 0.5, 0.8].forEach((p, q) => {
          const cx = W2B + p * fw;
          x.strokeStyle = "rgba(40,30,20,.6)";
          x.beginPath();
          x.moveTo(cx, 6);
          x.lineTo(cx, 14);
          x.stroke();
          x.fillStyle = ["#ff8c42", "#e63946", "#f4c20d"][q];
          w2RR(x, cx - 5, 14, 10, 13, 4);
          x.fill();
          x.fillStyle = "rgba(255,255,220,.6)";
          x.fillRect(cx - 1, 17, 2, 7);
        });
        floorDots(["#3c8d3c", "#5fb35f"], 14);
        break;
      case "natal":
        bulbs(["#ff3b3b", "#ffd166", "#39d353", "#4da3ff"], 3);
        w2Em(x, "🎄", W2B + 12, W2WT - 12, 16);
        w2Em(x, "⭐", W2B + fw - 12, 14, 10);
        floorDots(["#ffffff", "#dfe9ff"], 12);
        break;
      case "carnaval":
        flags(["#7b2cbf", "#f4c20d", "#2bb673"], 2);
        ems(["🎭", "🎉", "🎭"], 30);
        floorDots(["#ff3fa4", "#f4c20d", "#3d8bd9", "#2bb673", "#ff7b00"], 40);
        break;
      case "queima":
        ["#1d3557", "#e63946", "#f4c20d", "#2a9d8f", "#6a4c93", "#ff8c42"].forEach((c, q) => {
          const px = W2B + ((q + 0.5) / 6) * fw;
          x.fillStyle = c;
          x.beginPath();
          x.moveTo(px - 3, 2);
          x.lineTo(px + 3, 2);
          x.lineTo(px + 2 + Math.sin(q) * 2, 26);
          x.lineTo(px - 2 + Math.sin(q) * 2, 26);
          x.closePath();
          x.fill();
        });
        w2Em(x, "🎓", W2B + fw - 14, 14, 11);
        break;
      case "serralves":
        bulbs(["#ff9ec7", "#ffffff", "#ffd1e3"], 3);
        x.strokeStyle = "#3c8d3c";
        x.lineWidth = 2;
        x.beginPath();
        x.moveTo(W2B, 5);
        x.lineTo(W2B + fw, 5);
        x.stroke();
        ems(["🌸", "🌿", "🌸", "🌿", "🌸"], 15);
        break;
      case "vinho":
        x.strokeStyle = "#4b6b2a";
        x.lineWidth = 2;
        x.beginPath();
        x.moveTo(W2B, 6);
        for (let q = 1; q <= S.W; q++) x.quadraticCurveTo(W2B + (q - 0.5) * W2T, 13, W2B + q * W2T, 6);
        x.stroke();
        for (let q = 0; q < S.W; q++) {
          const px = W2B + (q + 0.5) * W2T;
          x.fillStyle = "#5b1f4a";
          [
            [0, 0],
            [-2.5, -1],
            [2.5, -1],
            [-1.2, 2],
            [1.2, 2],
            [0, 4],
          ].forEach(([a, b]) => {
            x.beginPath();
            x.arc(px + a, 13 + b, 1.8, 0, Math.PI * 2);
            x.fill();
          });
        }
        break;
      case "ano":
        flags(["#d4af37", "#c0c0c0", "#111111"], 2);
        x.fillStyle = "rgba(0,0,0,.55)";
        w2RR(x, W2B + fw / 2 - 26, 15, 52, 14, 4);
        x.fill();
        w2Tx(x, String(f.y + 1), W2B + fw / 2, 22.5, 9, "#ffd166", 900);
        floorDots(["#d4af37", "#c0c0c0", "#ff3fa4"], 34);
        break;
    }
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-fs]");
    if (!t) return;
    sfx("click");
    fsOpen();
  });
