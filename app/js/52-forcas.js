  /* ================= Invicta 16.5: os quatro sítios das forças ================= */
  /* Posto da GNI, Esquadra da PSI, Secção da PJI e Quartel do Exército: cada um tem o seu sítio no mapa e um interior
     onde andam as cartas dessa força que já descobriste. Só funções aqui (o save() pode chamar antes de tudo carregar). */
  function fqDefs() {
    return {
      psi: { n: "Esquadra da PSI", z: "Baixa", sub: "Aliados", p: [562, 424], d: "A PSI do Porto sai daqui: patrulhas, o atendimento ao público e as celas." },
      gni: { n: "Posto da GNI", z: "Valongo", sub: "Valongo", p: [1022, 222], d: "A GNI das estradas e da serra: trânsito, o jipe, o canil e as operações stop." },
      pji: { n: "Secção da PJI", z: "Bolhão", sub: "Bolhão", p: [642, 418], d: "A Judiciária investiga: o quadro com as fotografias da Família, o laboratório e a sala de interrogatórios." },
      army: { n: "Quartel do Exército", z: "Gaia", sub: "Serra do Pilar", p: [652, 686], d: "O quartel da Serra do Pilar. Só saem quando a Invicta chega às seis estrelas." },
    };
  }
  function fqKeys() {
    return ["psi", "gni", "pji", "army"];
  }
  function fqIs(k) {
    return fqKeys().includes(k);
  }
  function fqEmo(k) {
    return k === "army" ? "🎖️" : POLF[k].e;
  }
  /* sítios do mapa (o arrumar dos negócios afasta-se deles) */
  function fqPosL() {
    const F = fqDefs();
    return fqKeys().map((k) => F[k].p);
  }
  /* as cartas da força, das mais raras para as mais comuns */
  function fqCards(k) {
    const R = { Mítica: 0, Lendária: 1, Épica: 2, Rara: 3, Comum: 4 };
    return D.filter((c) => !c.kind && forceOf(c) === k).sort((a, b) => (R[a.r] ?? 5) - (R[b.r] ?? 5) || a.i - b.i);
  }
  function fqHave(k) {
    return fqCards(k).filter((c) => cnt[c.i]);
  }
  function fqPc(k) {
    return pcL().find((p) => p.ag === k) || null;
  }
  /* a lista de cartas (as descobertas abrem-se; as outras ficam por descobrir) */
  function fqListHTML(k, w2) {
    return `<div class="w2pl fqpl">${fqCards(k)
      .map((c) =>
        cnt[c.i]
          ? `<button class="w2pi" ${w2 ? `data-w2a="carta:${c.i}"` : `data-cv="${c.i}"`} aria-label="${esc(c.nm)}">${pic(c)}<small>${esc(c.nk || c.nm)}</small></button>`
          : `<span class="w2pi w2nx"><i>❔</i><small>Por descobrir</small></span>`,
      )
      .join("")}</div>`;
  }
  function fqInfTxt(k) {
    const p = fqPc(k);
    if (!p || !pcStaff(p).length) return "";
    const f = Math.max(0, pcNeed(p) - pcHave(p));
    return `${pcOwn(p) ? "✅ Tens informador" : `Faltam ${f} ${f === 1 ? "carta" : "cartas"}`} · ${pcBonusTxt(p)}`;
  }
  /* painel do sítio no mapa */
  function fqPanel(k) {
    const F = fqDefs()[k],
      f = POLF[k],
      L = fqCards(k),
      h = fqHave(k).length;
    return `<div class="pk">${esc(f.full)} · ${esc(F.sub)}</div><h3>${fqEmo(k)} ${esc(F.n)}</h3><p class="zd">${esc(F.d)}</p><ul class="bfacts"><li><span>🃏 Cartas</span><b>${h} de ${L.length} descobertas</b></li></ul>${fqInfTxt(k) ? `<p class="zd">🕵️ Informador: ${esc(fqInfTxt(k))}</p>` : ""}${fqListHTML(k)}<div class="bact"><button class="bb col" data-w2go="fq:${k}">🚪 Entrar ${k === "psi" ? "na esquadra" : k === "gni" ? "no posto" : k === "pji" ? "na secção" : "no quartel"}</button>${k === "psi" && leiOn() ? `<button class="bb" data-mqa="lei">📂 Casos</button>` : ""}</div>`;
  }
  function fqSpots() {
    const F = fqDefs();
    return fqKeys().map((k) => ({ v: "fq:" + k, e: fqEmo(k), n: F[k].n, p: F[k].p, fq: k }));
  }

  /* ---------- interiores ---------- */
  /* põe as cartas descobertas nos seus postos (as mais raras nos melhores) e, se faltar gente, alguém de serviço */
  function fqPeople(S, k, spots, extra) {
    const L = fqHave(k);
    spots.forEach(([x, y, d, z], q) => {
      const c = L[q];
      if (c) S.ch.push(w2Ch({ k: "fq", x, y, d, hx: x, hy: y, hd: d, lk: w2LookC(c), nm: c.nm, ro: c.role, c, sp: 1.2, ai: w2AiStaff, zone: z || [x, y, x, y] }));
    });
    if (L.length < 2 && extra) S.ch.push(w2Ch(Object.assign({ k: "rc", ai: w2AiStaff, ro: "De serviço" }, extra)));
  }
  function w2Fq(k, de) {
    const F = fqDefs()[k],
      f = POLF[k],
      S = w2New("fq", { i: k, nm: F.n, lk: { em: fqEmo(k), col: f.col } }, 12),
      A = (o) => w2Add(S, Object.assign({ ac: "deco" }, o)),
      uni = (s) => Object.assign(w2LookR(s), { o: f.col });
    S.kd = "fq";
    S.fq = k;
    S.ti = `${fqEmo(k)} ${F.n}`;
    S.su = `📍 ${F.sub} · ${fqHave(k).length} de ${fqCards(k).length} cartas`;
    S.door = [4, 5];
    S.fach = true;
    let lamps = [],
      spots = [];
    if (k === "gni") {
      S.th = { fl: "mosaico", f1: "#dcd8ca", f2: "#d0cbbb", wl: "#ece6d6", wb: "#2e6b3f", dark: 0.08 };
      w2Mat(S);
      /* gabinete do comandante do posto */
      w2WH(S, 3, 0, 2, { gap: [2], lb: "COMANDANTE" });
      w2WV(S, 3, 0, 2);
      w2FZ(S, 0, 0, 2, 2, "alcatifa", "#23402c", "#203a28");
      w2WZ(S, 0, 2, "#5b4a32", "madeira");
      A({ x: 0, y: 1, w: 2, h: 1, hz: 14, dr: w2dSecr, c1: "#5b3a22", ic: "🎖️", nm: "Secretária do comandante", fala: "Aqui decide-se onde fica a operação stop." });
      S.wall.push({ t: "quadro", x: 0, w: 2, ic: "🇵🇹", c: "#23402c" });
      /* rádio e trânsito */
      S.wall.push({ t: "painel", x: 3, w: 4, L: ["OPERAÇÃO STOP: A41", "PATRULHA: SERRA DE VALONGO", "TRÂNSITO: A4 LENTA"] });
      A({ x: 4, y: 0, w: 2, h: 1, hz: 14, dr: w2dCx, c1: "#3a4150", c2: "#262a33", ic: ["📻", "🗺️"], nm: "Rádio e central", fala: "Posto de Valongo, escuto." });
      /* armaria */
      w2WH(S, 3, 7, 9, { gap: [7], lb: "ARMARIA" });
      w2WV(S, 7, 0, 2);
      w2FZ(S, 7, 0, 9, 2, "borracha", "#3b404b", "#353a44");
      A({ x: 8, y: 0, w: 2, h: 1, hz: 30, dr: w2dCacifo, nm: "Armaria", fala: "Tudo contado e assinado." });
      A({ x: 9, y: 2, hz: 16, dr: w2dCx, c1: "#c8c2a8", c2: "#8a8468", ic: ["🦺"], nm: "Coletes refletores", fala: "Para as operações à noite." });
      /* secretárias dos guardas */
      [
        [1, 4],
        [6, 4],
        [1, 6],
        [6, 6],
      ].forEach(([x, y]) => A({ x, y, w: 2, h: 1, hz: 14, dr: w2dSecr, c1: "#8a6a4a", ic: "📝", scr: true, nm: "Secretária", fala: "Autos de contraordenação. Muitos." }));
      /* garagem com o jipe */
      w2WV(S, 3, 8, 11, { gap: [9] });
      w2WH(S, 8, 0, 2, { lb: "GARAGEM" });
      w2FZ(S, 0, 8, 2, 11, "cimento", "#8f9298", "#83868c");
      A({ x: 0, y: 9, w: 2, h: 2, dr: w2dPortao, lb: "FROTA", ac: "gar", nm: "Portão da garagem", fala: "A frota da GNI está lá dentro.", at: [[2, 9], [2, 10]] });
      A({ x: 0, y: 8, hz: 18, dr: w2dCx, c1: "#c0392b", c2: "#7a2418", ic: ["🚧"], nm: "Cones e barreiras", fala: "Uma operação stop monta-se em três minutos." });
      /* canil */
      w2WV(S, 7, 8, 11, { gap: [9] });
      w2WH(S, 8, 7, 9, { lb: "CANIL" });
      w2FZ(S, 7, 8, 9, 11, "cimento", "#7d786e", "#746f66");
      A({ x: 9, y: 11, hz: 12, dr: w2dCx, c1: "#8a5a32", c2: "#5b3a22", ic: ["🦴"], nm: "Casota", fala: "O cão da GNI fareja tudo, até o almoço." });
      S.ch.push(w2Cao({ x: 8, y: 10, d: 0, hx: 8, hy: 10, nm: "Cão da GNI", ro: "Brigada cinotécnica", zone: [7, 9, 9, 10] }));
      /* atendimento */
      A({ x: 5, y: 8, w: 2, h: 1, hz: 17, dr: w2dCx, c1: "#2e6b3f", c2: "#1d4a2a", fd: "painel", ic: ["", "🛎️"], nm: "Balcão de atendimento", fala: "Perdidos e achados, queixas e autos." });
      A({ x: 6, y: 11, dr: w2dPlanta, c1: "#2f7d32", nm: "Planta", fala: "Regada pelo guarda de serviço." });
      spots = [
        [1, 2, 3, [0, 2, 2, 2]],
        [4, 1, 3, [3, 1, 6, 1]],
        [2, 5, 3],
        [6, 5, 3],
        [2, 7, 3],
        [6, 7, 3],
        [8, 1, 3, [7, 1, 9, 1]],
        [6, 9, 3, [5, 9, 6, 10]],
      ];
      lamps = [
        [1, 1],
        [5, 1],
        [8, 1],
        [2, 5],
        [7, 5],
        [1, 9],
        [8, 9],
        [5, 10],
      ];
      fqPeople(S, k, spots, { x: 6, y: 9, d: 3, lk: uni(31), nm: "Guarda de serviço" });
    } else if (k === "pji") {
      S.th = { fl: "alcatifa", f1: "#3a3d4a", f2: "#353844", wl: "#d9d6cf", wb: "#2b2d42", dark: 0.18 };
      w2Mat(S);
      /* gabinete da inspetora-chefe */
      w2WH(S, 3, 0, 2, { gap: [2], lb: "CHEFIA" });
      w2WV(S, 3, 0, 2);
      w2FZ(S, 0, 0, 2, 2, "madeira", "#6b4a32", "#5f422c");
      A({ x: 0, y: 1, w: 2, h: 1, hz: 14, dr: w2dSecr, c1: "#3b2414", ic: "📁", nm: "Secretária da chefia", fala: "Mais um processo com o nome Venera." });
      S.wall.push({ t: "quadro", x: 0, w: 2, ic: "⚖️", c: "#2b2d42" });
      /* o quadro das investigações */
      S.wall.push({ t: "painel", x: 3, w: 4, L: ["ALVO: FAMÍLIA VENERA", `PROVAS: ${Math.min(99, (ST.win || 0) * 2)}`, `PROCURADO: ${"*".repeat(Math.max(1, Math.min(6, wanted || 0)))}`] });
      A({ x: 3, y: 0, w: 4, h: 1, hz: 18, dr: w2dCx, c1: "#b08a5e", c2: "#7a5a3c", ic: ["📷", "📌", "🧵", "📷"], nm: "Quadro das investigações", fala: "Fotografias, fios vermelhos e muitos pontos de interrogação." });
      /* sala de interrogatórios */
      w2WH(S, 3, 7, 9, { gap: [7], lb: "INTERROGATÓRIOS" });
      w2WV(S, 7, 0, 2);
      w2FZ(S, 7, 0, 9, 2, "cimento", "#6f6a62", "#67625b");
      A({ x: 8, y: 1, w: 2, h: 1, hz: 12, dr: w2dCx, c1: "#8a8f99", c2: "#5d626b", ic: ["💡"], nm: "Mesa de interrogatório", fala: "Quem se senta aqui acaba sempre por falar." });
      S.wall.push({ t: "icone", x: 9, w: 1, ic: "🪞" });
      /* secretárias dos inspetores */
      [
        [1, 4],
        [6, 4],
        [1, 6],
        [6, 6],
      ].forEach(([x, y], q) => A({ x, y, w: 2, h: 1, hz: 14, dr: w2dSecr, c1: "#4a4f58", ic: q === 1 ? "💻" : "🖥️", scr: true, nm: "Secretária", fala: q === 1 ? "Cibercrime: o telemóvel diz sempre a verdade." : "Escutas para ouvir. Relatórios para fazer." }));
      /* laboratório */
      w2WV(S, 3, 8, 11, { gap: [9] });
      w2WH(S, 8, 0, 2, { lb: "LABORATÓRIO" });
      w2FZ(S, 0, 8, 2, 11, "mosaico", "#e9edf1", "#dde2e8");
      A({ x: 0, y: 9, w: 2, h: 1, hz: 16, dr: w2dCx, c1: "#f3f5f7", c2: "#9aa6b2", fd: "painel", ic: ["🔬", "🧪"], nm: "Bancada do laboratório", fala: "Uma impressão digital chega para uma rusga." });
      A({ x: 0, y: 11, hz: 18, dr: w2dCx, c1: "#e9edf1", c2: "#7d8a96", ic: ["🧬"], nm: "Análises", fala: "Os resultados demoram. A paciência também." });
      /* arquivo */
      w2WV(S, 7, 8, 11, { gap: [9] });
      w2WH(S, 8, 7, 9, { lb: "ARQUIVO" });
      w2FZ(S, 7, 8, 9, 11, "madeira", "#8a6a4a", "#7d5f42");
      A({ x: 8, y: 9, w: 2, h: 1, hz: 24, dr: w2dCx, c1: "#6b4a2b", c2: "#4a321c", fd: "gav", ic: ["🗂️", "📁"], nm: "Arquivo", fala: "Processos desde 1945. E o vosso tem três pastas." });
      A({ x: 9, y: 11, hz: 20, dr: w2dCx, c1: "#c8a165", c2: "#9a7444", ic: ["📦"], nm: "Provas apreendidas", fala: "Cada caixa tem uma etiqueta e um segredo." });
      A({ x: 5, y: 9, hz: 22, dr: w2dCx, c1: "#2b2f36", c2: "#111", ic: ["☕"], nm: "Máquina do café", fala: "Combustível da Judiciária." });
      spots = [
        [1, 2, 3, [0, 2, 2, 2]],
        [4, 1, 3, [3, 1, 6, 1]],
        [2, 5, 3],
        [6, 5, 3],
        [2, 7, 3],
        [6, 7, 3],
      ];
      lamps = [
        [1, 1],
        [5, 1],
        [8, 1],
        [2, 5],
        [7, 5],
        [1, 9],
        [8, 9],
      ];
      fqPeople(S, k, spots, { x: 5, y: 7, d: 3, lk: Object.assign(w2LookR(53), { o: "#2b2d42" }), nm: "Inspetor de serviço" });
    } else {
      /* quartel do exército */
      S.th = { fl: "cimento", f1: "#a39f8f", f2: "#989484", wl: "#d8d2bd", wb: "#4b5320", dark: 0.1 };
      w2Mat(S);
      /* gabinete do coronel */
      w2WH(S, 3, 0, 2, { gap: [2], lb: "COMANDO" });
      w2WV(S, 3, 0, 2);
      w2FZ(S, 0, 0, 2, 2, "alcatifa", "#3d4420", "#373d1d");
      A({ x: 0, y: 1, w: 2, h: 1, hz: 14, dr: w2dSecr, c1: "#5b3a22", ic: "🎖️", nm: "Secretária do coronel", fala: "Seis estrelas e saímos. Nem uma a menos." });
      S.wall.push({ t: "quadro", x: 0, w: 2, ic: "🇵🇹", c: "#4b5320" });
      /* sala de operações */
      S.wall.push({ t: "painel", x: 3, w: 4, L: ["PRONTIDÃO: " + ((wanted || 0) >= 6 ? "MÁXIMA" : "NORMAL"), "HELI: PRONTO", "VIATURAS: 3"] });
      A({ x: 3, y: 0, w: 4, h: 1, hz: 15, dr: w2dCx, c1: "#5d6535", c2: "#3d4420", ic: ["🗺️", "📡", "📻", "🧭"], nm: "Sala de operações", fala: "Mapas da Invicta com alfinetes por todo o lado." });
      /* paiol */
      w2WH(S, 3, 7, 9, { gap: [7], lb: "PAIOL" });
      w2WV(S, 7, 0, 2);
      w2FZ(S, 7, 0, 9, 2, "borracha", "#3b404b", "#353a44");
      A({ x: 8, y: 0, w: 2, h: 1, hz: 30, dr: w2dCacifo, nm: "Paiol", fala: "Fechado a sete chaves. Literalmente." });
      A({ x: 9, y: 2, hz: 16, dr: w2dCx, c1: "#5d6535", c2: "#3d4420", ic: ["🧰"], nm: "Caixas de material", fala: "Rações de combate para um mês." });
      /* a parada, com a bandeira */
      w2FZ(S, 3, 4, 6, 7, "cimento", "#b7b3a3", "#aeaa9a");
      A({ x: 4, y: 5, hz: 34, dr: w2dCx, c1: "#8a8f99", c2: "#5d626b", ic: ["🇵🇹"], isz: 16, nm: "Mastro da bandeira", fala: "Hasteada todas as manhãs às oito." });
      /* camarata */
      w2WV(S, 3, 8, 11, { gap: [9] });
      w2WH(S, 8, 0, 2, { lb: "CAMARATA" });
      w2FZ(S, 0, 8, 2, 11, "madeira", "#8a6a4a", "#7d5f42");
      [9, 11].forEach((y) => A({ x: 0, y, w: 2, h: 1, hz: 12, dr: w2dCx, c1: "#5d6535", c2: "#3d4420", ic: ["🛏️", "🛏️"], nm: "Beliches", fala: "Camas feitas ao milímetro." }));
      /* garagem: viatura e o helicóptero lá fora */
      w2WV(S, 7, 8, 11, { gap: [9] });
      w2WH(S, 8, 7, 9, { lb: "VIATURAS" });
      w2FZ(S, 7, 8, 9, 11, "cimento", "#8f9298", "#83868c");
      A({ x: 8, y: 9, w: 2, h: 2, dr: w2dPortao, lb: "FROTA", ac: "gar", nm: "Portão da garagem e heliporto", fala: "O blindado e o helicóptero estão lá fora.", at: [[7, 9], [7, 10]] });
      S.wall.push({ t: "icone", x: 8, w: 2, ic: "🚁" });
      A({ x: 0, y: 4, w: 2, h: 1, hz: 15, dr: w2dCx, c1: "#6b4a2b", c2: "#4a321c", ic: ["🍽️", "☕"], nm: "Refeitório", fala: "Feijoada à quinta-feira." });
      A({ x: 8, y: 5, w: 2, h: 1, hz: 12, dr: w2dCx, c1: "#4a4f58", c2: "#2b2f36", ic: ["🏋️"], nm: "Ginásio", fala: "Cem flexões antes do pequeno-almoço." });
      spots = [
        [1, 2, 3, [0, 2, 2, 2]],
        [5, 1, 3, [3, 1, 6, 1]],
        [3, 5, 2, [3, 4, 3, 7]],
        [6, 6, 1, [6, 4, 6, 7]],
        [8, 8, 0, [7, 8, 9, 8]],
        [1, 5, 0, [0, 5, 2, 6]],
        [8, 6, 0, [7, 6, 9, 7]],
        [9, 1, 2, [8, 1, 9, 1]],
        [1, 10, 1, [0, 10, 2, 10]],
        [5, 3, 0, [4, 2, 6, 3]],
      ];
      lamps = [
        [1, 1],
        [5, 1],
        [8, 1],
        [1, 5],
        [8, 6],
        [1, 9],
        [8, 9],
      ];
      fqPeople(S, k, spots);
      /* soldados a marchar na parada (não são cartas: são os recrutas), enquanto houver poucas cartas */
      (fqHave(k).length < 6 ? [4, 5] : []).forEach((x, q) => S.ch.push(w2Ch({ k: "rc", x, y: 6, d: 0, hx: x, hy: 6, hd: 0, lk: uni(90 + q * 7), nm: "Recruta", ro: "Instrução na parada", ai: w2AiStaff, zone: [3, 4, 6, 7] })));
    }
    lamps.forEach(([x, y]) => w2Lamp(S, x, y, 110, k === "pji" ? "255,236,200" : "245,245,235"));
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
    S.home = () => w2HomeFq(S);
    S.info = (o) => w2InfoFq(S, o);
    S.act = (o) => w2ActFq(S, o);
    S.btn = (a) => w2BtnFq(S, a);
    return S;
  }
  function w2HomeFq(S) {
    const k = S.fq,
      f = POLF[k],
      L = fqCards(k),
      h = fqHave(k).length;
    return `<div class="w2ph"><span class="w2pe" style="--bc:${f.col}">${fqEmo(k)}</span><div><b>${esc(fqDefs()[k].n)}</b><small>${esc(f.full)} · 🃏 ${h} de ${L.length} cartas descobertas</small></div></div>
${h ? "" : `<p class="w2hint">Ainda não descobriste ninguém daqui. Abre pacotes: as cartas da ${esc(f.n)} que te saírem passam a andar por aqui.</p>`}
${fqInfTxt(k) ? `<p class="w2hint">🕵️ Informador: ${esc(fqInfTxt(k))}</p>` : ""}${fqListHTML(k, 1)}${vkHomeBtn(k)}`;
  }
  function fqInfoCard(o) {
    const c = o.c,
      f = POLF[forceOf(c)];
    return `<div class="w2ph"><span class="w2pc">${pic(c)}</span><div><b>${esc(o.nm)}</b><small>${f ? esc(f.e + " " + f.n) + " · " : ""}${esc(c.role || "")} · ${esc(c.r)}${leiAg(c) ? " · " + esc(agTxt(c)) : ""}</small></div></div><div class="w2pb"><button class="bb" data-w2a="carta:${c.i}">🃏 Ver a carta</button></div>`;
  }
  function w2InfoFq(S, o) {
    if (o.k === "fq" && o.c) return fqInfoCard(o);
    if (o.k === "cao") return `<div class="w2ph"><span class="w2pe">🐕</span><div><b>${esc(o.nm)}</b><small>${esc(o.ro || "")}</small></div></div>`;
    if (o.k) return w2InfoCh(o);
    return `<p class="w2pt">${esc(o.nm || "")}</p>`;
  }
  function w2ActFq(S, o) {
    const k = S.fq;
    if (o.k === "fq") {
      w2Say(
        o,
        w2Rnd(
          k === "gni"
            ? ["Documentos da viatura, se faz favor.", "Hoje há operação stop na A41.", "A serra está calma. Demasiado calma."]
            : k === "pji"
              ? ["Isto não é um interrogatório. Ainda.", "Os Venera deixam sempre uma pista.", "Já viu o quadro? Está lá a sua cara."]
              : ["Sentido!", "Seis estrelas e saímos.", "O helicóptero está pronto."],
        ),
        2.6,
      );
      return w2Info(o);
    }
    if (o.ac === "gar") return vkGo(k);
    if (o.k === "cao") {
      w2Say(o, "Au! Au!", 1.6);
      return w2Info(o);
    }
    if (o.k === "rc") {
      w2Say(o, w2Rnd(k === "army" ? ["Um, dois! Um, dois!", "Sim, meu sargento!"] : ["Bom dia. Em que posso ajudar?", "Aguarde, por favor."]), 2.2);
      return w2Info(o);
    }
    if (o.k) return w2Info(o);
    if (o.fala) w2Say(S.me, o.fala, 2.4);
    return w2Info(o);
  }
  function w2BtnFq(S, a) {
    if (a.startsWith("carta:")) return fqView(+a.slice(6));
    if (a === "gar") return vkGo(S.fq);
  }
  function fqView(i) {
    if (!D[i] || !cnt[i]) return;
    view(i);
  }
  /* 16.8: na Polícia, as quatro entradas em vez de uma só "esquadra" */
  function fqGridHTML() {
    const F = fqDefs();
    return `<div class="fqgrid" aria-label="Entrar nos sítios das forças">${fqKeys()
      .map(
        (k) =>
          `<button class="fqtile" data-w2go="fq:${k}" style="--fc:${POLF[k].col}"><em>${fqEmo(k)}</em><b>${esc(F[k].n)}</b><small>📍 ${esc(F[k].sub)}</small><small>🃏 ${fqHave(k).length} de ${fqCards(k).length} cartas${k === "psi" && leiOn() ? " · casos" : ""}</small></button>`,
      )
      .join("")}</div>`;
  }
