  /* ================= Invicta 15.5: pessoas nos negócios, pontos de controlo e golpes que crescem contigo ================= */
  /* Cada pessoa da cidade trabalha num negócio da sua zona. Onde não há negócio que faça sentido há um ponto de controlo
     (a torre do aeroporto, a estação, a esquadra…). Ter as cartas do pessoal faz render o negócio; juntar metade das
     pessoas de um ponto de controlo dá-te o controlo dele e um bónus nos golpes. Só funções e var aqui. */
  function pcL() {
    return [
      { k: "torre", e: "🗼", n: "Torre de controlo do aeroporto", z: "Aeroporto", d: "Quem manda na torre sabe que aviões chegam, a que horas e com que carga.", b: 5 },
      { k: "term", e: "🏗️", n: "Terminal de contentores", z: "Leixões", d: "Os contentores mudam de número entre o navio e o camião. Quem controla o terminal escolhe quais.", b: 5 },
      { k: "riot", e: "🚉", n: "Estação de Rio Tinto", z: "Rio Tinto", d: "Os comboios para Campanhã passam aqui. Um aviso do chefe da estação vale ouro.", b: 4 },
      { k: "mad", e: "🛟", n: "Posto de praia da Madalena", z: "Praia da Madalena", d: "Do posto do nadador-salvador vê-se toda a praia e o mar até Espinho.", b: 4 },
      { k: "shora", e: "🚇", n: "Estação de metro da Senhora da Hora", z: "Senhora da Hora", d: "Todas as linhas do metro cruzam-se aqui. As câmaras também.", b: 4 },
      { k: "erm", e: "🚉", n: "Nó ferroviário de Ermesinde", z: "Ermesinde", d: "Os comboios regionais trocam aqui de linha. As encomendas também.", b: 4 },
      { k: "avt", e: "🏞️", n: "Parque Biológico de Avintes", z: "Avintes", d: "Trilhos no meio do mato, longe de tudo. Bom para esconder o que não se quer encontrado.", b: 4 },
      { k: "leca", e: "⛪", n: "Mosteiro de Leça do Balio", z: "Leça do Balio", d: "Os monges guardam segredos há oito séculos. A cripta guarda o resto.", b: 4 },
      { k: "cris", e: "🦚", n: "Jardins do Palácio de Cristal", z: "Palácio de Cristal", d: "Entre pavões e turistas, um banco de jardim é o melhor sítio para combinar um golpe.", b: 3 },
      { k: "psi", e: "🚓", n: "Esquadra dos Aliados", z: "Baixa", d: "A PSI do Porto sai daqui. Com gente lá dentro, sabes antes deles por onde vão.", ag: "psi", b: 4 },
      { k: "gni", e: "🪖", n: "Posto da GNI de Valongo", z: "Valongo", d: "A GNI das estradas e da serra. Com amigos no posto, as operações stop chegam tarde.", ag: "gni", b: 4 },
      { k: "pji", e: "🕵️", n: "Sede da Judiciária", z: "Baixa", d: "Os quadros com as fotografias da Família estão aqui. Com um informador, sabes o que eles sabem.", ag: "pji", b: 4 },
      { k: "cus", e: "⛓️", n: "Prisão de Custoias", z: "Matosinhos", d: "Os guardas certos fazem a diferença quando alguém da Família lá vai parar.", ag: "cus", b: 3 },
      { k: "army", e: "🎖️", n: "Quartel do Exército", z: "Gaia", d: "Só saem quando a Invicta chega às seis estrelas. Mas saber quando é meio caminho.", ag: "army", b: 3 },
    ];
  }
  /* quem trabalha onde: as pessoas de cada zona repartem-se pelos negócios e pontos de controlo dessa zona */
  function staffMap_() {
    if (staffMap.c && staffMap.c.n === D.length) return staffMap.c;
    const bz = {},
      pc = {},
      PC = pcL().filter((p) => Z.some((z) => z[0] === p.z));
    const law = (c) => c.f === "L" || c.f === "cus";
    D.forEach((c) => {
      if (c.kind || ["V", "VG", "T1"].includes(c.f) || /^Velha Guarda/.test(c.role || "")) return;
      if (law(c)) {
        const pol = c.lk.pol || (/Custoias/.test(c.role) ? "cus" : /Judiciária|PJI/.test(c.role) ? "pji" : /GNI/.test(c.role) ? "gni" : /Exército/.test(c.role) ? "army" : "psi");
        const p = PC.find((x) => x.ag === pol);
        if (p) (pc[p.k] = pc[p.k] || []).push(c.i);
        return;
      }
      const B = BIZ.filter((b) => b.pl === c.pl),
        P = PC.filter((p) => !p.ag && p.z === c.pl),
        spots = B.map((b) => ["b", b.i]).concat(P.map((p) => ["p", p.k]));
      if (!spots.length) return;
      const n = D.filter((x) => !x.kind && !law(x) && x.pl === c.pl && x.i < c.i && !["V", "VG", "T1"].includes(x.f)).length,
        s = spots[n % spots.length];
      if (s[0] === "b") (bz[s[1]] = bz[s[1]] || []).push(c.i);
      else (pc[s[1]] = pc[s[1]] || []).push(c.i);
    });
    staffMap.c = { n: D.length, bz, pc };
    return staffMap.c;
  }
  function bzStaff(c) {
    return (staffMap().bz[c.i] || []).map((i) => D[i]);
  }
  /* cada carta do pessoal que tens dá +5% ao rendimento do negócio (até +20%) */
  function bzStaffMult_(c) {
    const n = bzStaff(c).filter((x) => cnt[x.i]).length;
    return 1 + Math.min(0.2, 0.05 * n);
  }
  function bzStaffHTML_(c) {
    const L = bzStaff(c);
    if (!L.length) return "";
    const n = L.filter((x) => cnt[x.i]).length;
    return `<div class="bzs bzst"><strong>👥 Pessoal do negócio</strong><p>Cada carta do pessoal que tens dá +5% ao rendimento (até +20%). Agora: <b>+${Math.round((bzStaffMult(c) - 1) * 100)}%</b> (${n} de ${L.length}).</p><div class="stfl">${L.map((x) => (cnt[x.i] ? `<button class="stp" data-i="${x.i}"><span class="im">${pic(x)}</span><small>${esc(x.nm.split(" ")[0])}</small></button>` : `<span class="stp lk"><span class="im">❔</span><small>${esc((x.role || "").split(" ")[0])}</small></span>`)).join("")}</div></div>`;
  }
  function bzStaffMini_(c) {
    const L = bzStaff(c);
    if (!L.length || !(cnt[c.i] || biz[c.i])) return "";
    return `<p class="zd">👥 Pessoal: ${L.map((x) => (cnt[x.i] ? esc(x.nm) : "❔")).join(", ")} · +5% por cada carta que tens</p>`;
  }
  /* pontos de controlo */
  function pcStaff(p) {
    return (staffMap().pc[p.k] || []).map((i) => D[i]);
  }
  function pcNeed(p) {
    return Math.max(1, Math.ceil(pcStaff(p).length / 2));
  }
  function pcHave(p) {
    return pcStaff(p).filter((x) => cnt[x.i]).length;
  }
  function pcOwn(p) {
    return pcStaff(p).length > 0 && pcHave(p) >= pcNeed(p);
  }
  function pcBonusTxt(p) {
    return p.ag
      ? { psi: `+${p.b}% nos golpes em que responde a PSI`, gni: `+${p.b}% nos golpes em que responde a GNI`, pji: `+${p.b}% nos golpes em que responde a PJI`, cus: "Em Custoias, a fuga fica mais fácil", army: "Sabes quando o Exército vai sair" }[p.ag]
      : `+${p.b}% nos golpes em ${p.z}`;
  }
  /* bónus dos pontos de controlo nos golpes */
  function pcB_(g) {
    let b = 0;
    pcL().forEach((p) => {
      if (!pcOwn(p)) return;
      if (!p.ag && p.z === g.pl) b += p.b;
      if (p.ag && p.ag === g.ag) b += p.b;
    });
    return b;
  }
  function pcSVG_(k) {
    return pcL()
      .map((p) => {
        const z = Z.find((x) => x[0] === p.z);
        if (!z || !pcStaff(p).length) return "";
        const P = (mpLayout.pc && mpLayout.pc[p.k]) || [z[1] + 36, z[2] - 30],
          own = pcOwn(p),
          on = sel.t === "pc" && sel.v === p.k;
        return `<g class="pcm ${own ? "own" : ""} ${on ? "on" : ""}" data-pc="${p.k}" transform="translate(${P[0]} ${P[1]}) scale(${k})" role="button" tabindex="0" aria-label="${esc(p.n)}"><path d="M-12-12h24v18l-12 9-12-9Z" fill="${own ? "#2b9348" : "#1d2540"}" stroke="${own ? "#b8f5c4" : "#9aa6c8"}" stroke-width="1.6"/><text y="3.5" text-anchor="middle" font-size="12">${p.e}</text></g>`;
      })
      .join("");
  }
  function pcPanel(k) {
    const p = pcL().find((x) => x.k === k);
    if (!p) return "";
    const L = pcStaff(p),
      h = pcHave(p),
      need = pcNeed(p);
    return `<div class="pk">Ponto de controlo · ${esc(p.z)}</div><h3>${p.e} ${esc(p.n)}</h3><p class="zd">${esc(p.d)}</p><ul class="bfacts"><li><span>🎯 Bónus</span><b>${esc(pcBonusTxt(p))}</b></li><li><span>👥 Pessoas</span><b>${h} de ${L.length} · precisas de ${need}</b></li><li><span>🏴 Estado</span><b>${pcOwn(p) ? "✅ Controlado pela Família" : "Por controlar"}</b></li></ul><div class="stfl">${L.map((x) => (cnt[x.i] ? `<button class="stp" data-i="${x.i}"><span class="im">${pic(x)}</span><small>${esc(x.nm.split(" ")[0])}</small></button>` : `<span class="stp lk"><span class="im">❔</span><small>${esc((x.role || "").split(" ")[0])}</small></span>`)).join("")}</div><p class="hbase">Junta as cartas de metade das pessoas que trabalham aqui para ficares com o controlo.</p>`;
  }
  /* golpes que crescem contigo: a cada 6 golpes concluídos, pagam mais, ficam mais difíceis e pedem mais gente */
  function goTier() {
    return Math.min(8, Math.floor((ST.win || 0) / 6));
  }
  function goScale_() {
    const t = goTier();
    if (goScale.t === t) return;
    goScale.t = t;
    GO.forEach((g) => {
      if (g.rw0 == null) {
        g.rw0 = g.rw;
        g.diff0 = g.diff;
        g.slots0 = g.slots.slice();
      }
      g.rw = Math.round((g.rw0 * (1 + 0.1 * t)) / 100) * 100;
      g.diff = g.diff0 + t;
      const add = [];
      if (g.slots0.length >= 3) {
        if (t >= 2) add.push("p");
        if (t >= 4) add.push("gear");
        if (t >= 6) add.push("p");
        if (t >= 8) add.push("gun");
      }
      g.slots = g.slots0.concat(add).slice(0, Math.max(10, g.slots0.length));
    });
  }
  function goBanner_() {
    const t = goTier(),
      nx = (t + 1) * 6 - (ST.win || 0);
    return `<div class="gotier"><b>📈 Nível dos golpes: ${t}</b><small>${t ? `+${t * 10}% de recompensa, mais difíceis${t >= 2 ? " e com mais gente na equipa" : ""}. ` : "Os golpes crescem contigo. "}${t < 8 ? `Sobe de nível daqui a ${nx} ${nx === 1 ? "golpe concluído" : "golpes concluídos"}.` : "Nível máximo."}</small></div>`;
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t.closest) return;
    const m = t.closest("#mk .pcm");
    if (m) return select("pc", m.dataset.pc);
  });
