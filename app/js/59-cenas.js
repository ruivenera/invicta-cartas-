  /* ================= Invicta 16.10: cenários desenhados (imagem com zonas tocáveis) ================= */
  /* Um cenário é uma imagem (static/img/sc-*.webp) com zonas em percentagem: tudo se ajusta ao tamanho do ecrã.
     Por cima vão as cartas que já descobriste, no sítio de cada uma. Para juntar um sítio novo, basta acrescentar
     uma entrada em scDefs(). Só funções aqui. */
  function scDefs() {
    const NAV = [
      ["pji", "🏢 Secção"],
      ["pji-gar", "🚗 Garagem"],
    ];
    return {
      pji: {
        img: "img/sc-pji.webp",
        w: 1199,
        h: 1312,
        ti: "Secção da PJI",
        su: "Polícia Judiciária da Invicta · Bolhão",
        fq: "pji",
        nav: NAV,
        hot: [
          { id: "quadro", x: 34, y: 4, w: 34, h: 12, e: "📌", l: "Quadro", al: "r", n: "Quadro da investigação", t: "Fotografias, mapas e fios vermelhos. Cada golpe da Família acaba aqui, preso com um pionés." },
          { id: "gab", x: 3, y: 13, w: 28, h: 21, e: "⚖️", l: "Gabinete", al: "b", n: "Gabinete da inspetora-chefe", t: "A secretária de onde se decide quando há rusga." },
          { id: "int", x: 71, y: 14, w: 26, h: 21, e: "💡", l: "Interrogatório", n: "Sala de interrogatório", t: "Uma mesa, duas cadeiras, um espelho que não é espelho e uma câmara sempre a gravar." },
          { id: "lab", x: 3, y: 61, w: 28, h: 24, e: "🔬", al: "b", n: "Laboratório", t: "Impressões digitais, ADN e análises. Uma bifana esquecida num cofre já deu uma pista." },
          { id: "arq", x: 69, y: 61, w: 28, h: 24, e: "🗄️", n: "Arquivo", t: "Caixas de processos desde os anos noventa. Há uma prateleira só para a Família Venera." },
          { id: "prova", x: 45, y: 59, w: 10, h: 14, e: "🔒", l: "Provas", n: "Vitrine das provas", t: "A pistola do último caso, à espera do tribunal. Ninguém lhe toca." },
          { id: "gar", x: 93, y: 34, w: 6.5, h: 11, e: "🚗", l: "Garagem", al: "r", n: "Porta da garagem", go: "pji-gar" },
          { id: "rua", x: 38, y: 83, w: 24, h: 13, e: "🚪", l: "Sair", n: "Porta da rua", go: "sair" },
        ],
        /* pessoas desenhadas: [x, y (por cima da cabeça), carta que lá fica] */
        ppl: [
          [16, 21, "Lúcia Paiva"],
          [48.5, 13.5, "Brás Cardoso"],
          [31.5, 36.5, "Vítor Teles"],
          [68.5, 36.5, "Hugo Byte"],
          [31.5, 50, "Helena Barros"],
          [17.5, 72, "Raul Seabra"],
          [68.5, 50, null],
          [43.5, 66.5, null],
        ],
      },
      "pji-gar": {
        img: "img/sc-pji-gar.webp",
        w: 1199,
        h: 1312,
        ti: "Garagem da PJI",
        su: "Os carros descaracterizados e o canil do Max",
        fq: "pji",
        nav: NAV,
        hot: [
          { id: "ent", x: 40, y: 4, w: 20, h: 13, e: "🏢", l: "Secção", n: "Entrada da secção", go: "pji" },
          { id: "vig", x: 3, y: 66, w: 25, h: 18, e: "🖥️", l: "Vigilância", n: "Sala de vigilância", t: "Câmaras da cidade e o mapa das matrículas suspeitas. Os carros da Família estão lá todos." },
          { id: "ofi", x: 68, y: 66, w: 29, h: 18, e: "🔧", n: "Oficina", t: "Aqui se escondem as luzes azuis atrás das grelhas e se trocam as matrículas." },
          { id: "mala", x: 44, y: 67, w: 12, h: 10, e: "🧰", l: "Equipamento", n: "Mala do equipamento", t: "Coletes, rádios e o aríete das rusgas das seis da manhã." },
          { id: "agente", x: 46, y: 50, w: 8, h: 13, e: "👮", l: "Agente", n: "Agente de serviço", t: "Anda de um lado para o outro a ver se ninguém mexeu nos carros." },
          { id: "rua", x: 37, y: 84, w: 26, h: 12, e: "🚪", l: "Sair", n: "Porta da rua", go: "sair" },
        ],
        /* lugares com carro desenhado: [x, y, largura, altura, carta] */
        cars: [
          [8, 20, 15, 14, "Vôlvo XC Noventa da PJI"],
          [26, 20, 14, 14, "Seat Leão Descaracterizado"],
          [60, 20, 14, 14, "BMV Série 5 Descaracterizado"],
          [76, 20, 16, 14, "Range Rôver Sombra"],
          [8, 37, 15, 18, "Vôlvo Carrinha de Vigilância"],
        ],
        free: [
          [27, 37, 13, 13],
          [60, 37, 12, 13],
          [27, 53, 13, 11],
          [60, 53, 12, 11],
        ],
        dog: [74, 37, 22, 18, 85, 41, "Max"],
      },
    };
  }
  function scCard(nm, kind) {
    return D.find((c) => c.nm === nm && (kind ? c.kind === kind : !c.kind)) || null;
  }
  /* abre por cima de tudo, como as salas */
  function scDlg() {
    let d = $("dSc");
    if (d) return d;
    d = document.createElement("dialog");
    d.id = "dSc";
    d.className = "w2d scd";
    d.setAttribute("aria-labelledby", "scTi");
    d.innerHTML = `<div class="w2 sc"><header class="w2h"><button class="w2x" data-sca="sair" aria-label="Sair">‹</button><div class="w2t"><b id="scTi"></b><small id="scSu"></small></div><button class="w2x scz" data-sca="zoom" aria-label="Aproximar ou afastar" aria-pressed="false">🔍</button></header><nav class="scn" id="scNav"></nav><div class="scw" id="scW"><div class="scst" id="scSt"><img id="scImg" alt="" draggable="false"><div class="scov" id="scOv"></div></div></div><section class="scp min" id="scP"><button class="scgrab" data-sca="sheet" aria-expanded="false" aria-controls="scPc"><i aria-hidden="true"></i><span id="scGt"></span></button><div class="scpc" id="scPc" aria-live="polite"></div></section></div>`;
    document.body.appendChild(d);
    d.addEventListener("cancel", (e) => {
      e.preventDefault();
      scClose();
    });
    d.addEventListener("click", scClick);
    /* puxar a pega para cima abre, para baixo fecha */
    const g = d.querySelector(".scgrab");
    g.addEventListener("pointerdown", (e) => (scSheet.y0 = e.clientY));
    g.addEventListener("pointerup", (e) => {
      const dy = e.clientY - (scSheet.y0 ?? e.clientY);
      scSheet.y0 = null;
      if (Math.abs(dy) > 24) {
        scSheet.skip = Date.now() + 400;
        scSheet(dy < 0);
      }
    });
    return d;
  }
  function scOpen(k) {
    const S = scDefs()[k];
    if (!S) return;
    try {
      if (typeof W2 !== "undefined" && W2 && W2.on) w2Close();
    } catch (e) {}
    const d = scDlg();
    if (!d.open) {
      try {
        d.showModal();
      } catch (e) {
        d.setAttribute("open", "");
      }
    }
    const tw = $("toasts");
    if (tw && tw.parentNode !== d) d.appendChild(tw);
    scGo(k);
    try {
      sfx("lock");
    } catch (e) {}
  }
  function scGo(k) {
    const S = scDefs()[k];
    if (!S) return;
    scGo.k = k;
    $("scTi").textContent = S.ti;
    $("scSu").textContent = S.su;
    const im = $("scImg");
    if (im.getAttribute("src") !== S.img) im.src = S.img;
    im.alt = S.ti;
    $("scSt").style.setProperty("--ar", `${S.w} / ${S.h}`);
    $("scSt").style.setProperty("--rw", String(S.w / S.h));
    $("scNav").innerHTML = (S.nav || []).map(([v, n]) => `<button class="${v === k ? "on" : ""}" data-sca="go:${v}" ${v === k ? 'aria-current="page"' : ""}>${esc(n)}</button>`).join("");
    $("scOv").innerHTML = scOverlay(S);
    $("scPc").innerHTML = scHome(S);
    scSheet(false);
    $("scW").scrollTop = 0;
  }
  function scClose() {
    const d = $("dSc"),
      tw = $("toasts");
    if (tw && d && tw.parentNode === d) document.body.appendChild(tw);
    if (d && d.open) d.close();
    try {
      hud();
    } catch (e) {}
  }
  /* zona em percentagem */
  function scBox(x, y, w, h) {
    return `left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
  }
  function scBub(x, y, c, act, lab) {
    const on = c && cnt[c.i];
    return `<button class="scb${on ? "" : " scq"}" style="left:${x}%;top:${y}%" data-sca="${act}" aria-label="${esc(lab)}">${on ? `<span class="scbp">${pic(c)}</span>` : "<i>❔</i>"}</button>`;
  }
  function scOverlay(S) {
    let h = "";
    (S.hot || []).forEach((z) => {
      h += `<button class="scz0${z.go ? " scgo" : ""}${z.al ? " al" + z.al : ""}" style="${scBox(z.x, z.y, z.w, z.h)}" data-sca="${z.go ? "go:" + z.go : "hot:" + z.id}" aria-label="${esc(z.n)}"><span>${z.e} ${esc(z.l || z.n)}${z.go ? " ›" : ""}</span></button>`;
    });
    (S.cars || []).forEach(([x, y, w, hh, nm], q) => {
      const c = scCard(nm, "car"),
        on = c && cnt[c.i];
      h += `<button class="sccar${on ? " on" : ""}" style="${scBox(x, y, w, hh)}" data-sca="car:${q}" aria-label="${on ? esc(c.nm) : "Carro por descobrir"}">${on ? "" : "<i>❔</i>"}</button>`;
      if (on) h += scBub(x + w / 2, y + 1.5, c, "car:" + q, c.nm);
    });
    (S.free || []).forEach(([x, y, w, hh]) => {
      h += `<button class="scfree" style="${scBox(x, y, w, hh)}" data-sca="free" aria-label="Lugar livre"></button>`;
    });
    if (S.dog) {
      const [x, y, w, hh, bx, by, nm] = S.dog,
        c = scCard(nm, "dog");
      h += `<button class="scz0" style="${scBox(x, y, w, hh)}" data-sca="dog" aria-label="Canil"><span>🐕 Canil</span></button>` + scBub(bx, by, c, "dog", c && cnt[c.i] ? c.nm : "Cão por descobrir");
    }
    scPpl(S).forEach(([x, y, c]) => (h += scBub(x, y, c, "c:" + c.i, cnt[c.i] ? c.nm : "Carta por descobrir")));
    return h;
  }
  /* cada carta da força no seu sítio; as que não têm sítio marcado ocupam os que sobram */
  function scPpl(S) {
    if (!S.ppl || !S.fq) return [];
    const L = fqCards(S.fq),
      out = [],
      used = new Set(),
      free = [];
    S.ppl.forEach(([x, y, nm]) => {
      const c = nm && L.find((k) => k.nm === nm);
      if (c) {
        out.push([x, y, c]);
        used.add(c.i);
      } else free.push([x, y]);
    });
    L.filter((c) => !used.has(c.i)).forEach((c, q) => {
      if (free[q]) out.push([free[q][0], free[q][1], c]);
    });
    return out;
  }
  function scCards(S) {
    const out = [];
    if (S.fq && S.ppl) fqCards(S.fq).forEach((c) => out.push(c));
    (S.cars || []).forEach((x) => {
      const c = scCard(x[4], "car");
      if (c) out.push(c);
    });
    if (S.dog) {
      const c = scCard(S.dog[6], "dog");
      if (c) out.push(c);
    }
    return out;
  }
  function scList(L) {
    return `<div class="w2pl fqpl">${L.map((c) =>
      cnt[c.i] ? `<button class="w2pi" data-sca="v:${c.i}" aria-label="${esc(c.nm)}">${pic(c)}<small>${esc(c.nk || c.nm)}</small></button>` : `<span class="w2pi w2nx"><i>❔</i><small>Por descobrir</small></span>`,
    ).join("")}</div>`;
  }
  function scHome(S) {
    const L = scCards(S),
      h = L.filter((c) => cnt[c.i]).length,
      f = S.fq ? POLF[S.fq] : null;
    return `<div class="w2ph"><span class="w2pe" style="--bc:${f ? f.col : "#2b2d42"}">${f ? f.e : "📍"}</span><div><b>${esc(S.ti)}</b><small>🃏 ${h} de ${L.length} cartas descobertas daqui</small></div></div><p class="w2hint">Toca nas salas, nas pessoas e nos carros. As cartas que já tens aparecem no seu lugar; as outras ficam com ❔ até te saírem num pacote.</p>${scList(L)}`;
  }
  function scPanel(h) {
    $("scPc").innerHTML = h + `<button class="w2pk" data-sca="casa" aria-label="Fechar">✕</button>`;
    scSheet(true);
  }
  /* o menu de baixo sobe e desce: fechado só mostra a pega, aberto mostra as cartas ou o que tocaste */
  function scSheet(open) {
    const p = $("scP"),
      b = p && p.querySelector(".scgrab"),
      S = scDefs()[scGo.k];
    if (!p || !S) return;
    p.classList.toggle("min", !open);
    b.setAttribute("aria-expanded", open ? "true" : "false");
    const L = scCards(S),
      h = L.filter((c) => cnt[c.i]).length;
    $("scGt").textContent = open ? "Fechar ▾" : `🃏 ${h} de ${L.length} cartas daqui · abrir ▴`;
    if (open) $("scPc").scrollTop = 0;
  }
  function scCardPanel(c, txt) {
    if (!c) return scPanel(`<p class="w2pt">${esc(txt || "")}</p>`);
    if (!cnt[c.i]) return scPanel(`<div class="w2ph"><span class="w2pe">❔</span><div><b>Por descobrir</b><small>${esc(txt || "Esta carta ainda não te saiu. Abre pacotes para a encontrares.")}</small></div></div>`);
    scPanel(`<div class="w2ph"><span class="w2pc">${pic(c)}</span><div><b>${esc(c.nm)}</b><small>${esc(c.role || "")} · ${esc(c.r)}</small></div></div><div class="w2pb"><button class="bb" data-sca="v:${c.i}">🃏 Ver a carta</button></div>`);
  }
  function scHot(S, id) {
    const z = (S.hot || []).find((o) => o.id === id);
    if (!z) return;
    let x = "";
    if (id === "gab" && S.fq) {
      const c = fqCards(S.fq).find((k) => /chefe/i.test(k.role));
      if (c && cnt[c.i]) x = `<div class="w2pb"><button class="bb" data-sca="v:${c.i}">🃏 ${esc(c.nm)}</button></div>`;
    }
    if (id === "quadro") {
      const fam = D.filter((c) => c.f === "V" && !c.kind && cnt[c.i]);
      x = fam.length ? `<small class="scsm">Na parede estão ${fam.length} ${fam.length === 1 ? "cara" : "caras"} da Família.</small>${scList(fam)}` : "";
    }
    if (id === "arq") {
      const L = scCards(S);
      x = `<small class="scsm">Processos abertos: ${L.length - L.filter((c) => cnt[c.i]).length} por descobrir.</small>`;
    }
    scPanel(`<div class="w2ph"><span class="w2pe">${z.e}</span><div><b>${esc(z.n)}</b><small>${esc(z.t || "")}</small></div></div>${x}`);
  }
  function scClick(e) {
    const b = e.target.closest && e.target.closest("[data-sca]");
    if (!b) return;
    const a = b.dataset.sca,
      S = scDefs()[scGo.k];
    try {
      sfx("click");
    } catch (er) {}
    if (a === "sair") return scClose();
    if (a === "casa") {
      $("scPc").innerHTML = scHome(S);
      return scSheet(false);
    }
    if (a === "sheet") {
      if (Date.now() < (scSheet.skip || 0)) return;
      const open = $("scP").classList.contains("min");
      if (open && !$("scPc").querySelector(".w2pl")) $("scPc").innerHTML = scHome(S);
      return scSheet(open);
    }
    if (a === "zoom") {
      const on = $("scW").classList.toggle("zm");
      b.setAttribute("aria-pressed", on ? "true" : "false");
      return;
    }
    if (a.startsWith("go:")) {
      const v = a.slice(3);
      if (v === "sair") return scClose();
      return scGo(v);
    }
    if (a.startsWith("v:")) {
      const i = +a.slice(2);
      if (D[i] && cnt[i]) view(i);
      return;
    }
    if (a.startsWith("c:")) return scCardPanel(D[+a.slice(2)], "Alguém da PJI que ainda não conheces. Abre pacotes para descobrires quem é.");
    if (a.startsWith("car:")) {
      const x = (S.cars || [])[+a.slice(4)];
      return scCardPanel(x && scCard(x[4], "car"), "Um carro da PJI que ainda não te saiu. Abre pacotes para o descobrires.");
    }
    if (a === "dog") return scCardPanel(S.dog && scCard(S.dog[6], "dog"), "No canil está um pastor alemão a olhar para ti. Ainda não o conheces.");
    if (a === "free") return scPanel(`<div class="w2ph"><span class="w2pe">🅿️</span><div><b>Lugar livre</b><small>Um carro da PJI anda na rua. Se calhar atrás de ti.</small></div></div>`);
    if (a.startsWith("hot:")) return scHot(S, a.slice(4));
  }
