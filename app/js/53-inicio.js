  /* ================= Invicta 16.6: o Início novo (azul-noite e dourado) ================= */
  /* Topo com o Rui, o nível e o dinheiro; o logótipo; o Porto ao anoitecer com a Ponte Luís I; e os cartões da
     temporada, do mapa, das missões, da coleção, do império e da festa. Tudo com dados do jogo, nada inventado.
     Só funções aqui: o hud() e o dash() chamam isto antes de este módulo correr. */
  function hxRng(s) {
    let a = s | 0 || 1;
    return () => {
      a ^= a << 13;
      a ^= a >>> 17;
      a ^= a << 5;
      return (a >>> 0) / 4294967296;
    };
  }
  /* ---------- o Porto ao anoitecer: a Ribeira, os Clérigos, a Sé e a Ponte Luís I ---------- */
  function hxSky() {
    if (hxSky.v) return hxSky.v;
    const r = hxRng(1907),
      f = (n) => Math.round(n * 10) / 10,
      out = [];
    const gy = (x) => 56 + Math.pow(Math.min(1, Math.max(0, x) / 232), 1.2) * 48; /* o morro desce até ao rio */
    const mix = (h, k) => {
      const n = parseInt(h.slice(1), 16),
        q = [n >> 16, (n >> 8) & 255, n & 255],
        t = [29, 26, 58];
      return "#" + q.map((v, j) => Math.round(v * (1 - k) + t[j] * k).toString(16).padStart(2, "0")).join("");
    };
    /* estrelas */
    for (let k = 0; k < 34; k++) out.push(`<circle cx="${f(r() * 400)}" cy="${f(r() * 40)}" r="${f(0.35 + r() * 0.7)}" fill="#fff" opacity="${f(0.25 + r() * 0.6)}"/>`);
    /* brilho quente do pôr do sol atrás da cidade */
    out.push(`<ellipse cx="200" cy="104" rx="240" ry="40" fill="url(#hxSol)"/>`);
    /* serras ao longe */
    out.push(`<path d="M0 92C60 80 120 88 180 82S300 78 400 86V116H0Z" fill="#3a2d5e" opacity=".85"/><path d="M230 98C280 90 330 94 400 88V116H230Z" fill="#2d2550"/>`);
    /* casario da Ribeira: três filas, a de trás mais escura e a da frente mais viva */
    const col = ["#e0b13a", "#c9533a", "#efe0bd", "#8aa0cc", "#d97c45", "#f1e6cf", "#b5473c", "#e6c26a", "#6f9488", "#eac2a6", "#c6d3e6"];
    [
      [-15, 0.5, 0.4],
      [-6, 0.28, 0.5],
      [3, 0.08, 0.62],
    ].forEach(([dy, dk, lp]) => {
      let x = -6 + r() * 6;
      while (x < 236) {
        const w = 12 + r() * 8,
          top = gy(x + w / 2) + dy - r() * 6,
          h = 117 - top,
          c = mix(col[Math.floor(r() * col.length)], dk);
        out.push(`<rect x="${f(x)}" y="${f(top)}" width="${f(w)}" height="${f(h)}" fill="${c}"/>`);
        out.push(`<path d="M${f(x - 0.8)} ${f(top + 0.4)}L${f(x + w / 2)} ${f(top - 3.6)}L${f(x + w + 0.8)} ${f(top + 0.4)}Z" fill="${mix("#a8452e", dk + 0.15)}"/>`);
        out.push(`<rect x="${f(x)}" y="${f(top)}" width="${f(w)}" height="1" fill="#000" opacity=".25"/>`);
        for (let wy = top + 3.4; wy < Math.min(114, top + 30); wy += 6)
          for (let wx = x + 2; wx < x + w - 3; wx += 4.8) {
            const lit = r() < lp;
            out.push(`<rect x="${f(wx)}" y="${f(wy)}" width="2.4" height="3.4" fill="${lit ? "#ffd77a" : mix("#2a2540", dk)}"${lit && r() < 0.25 ? ' class="hxw"' : ""}/>`);
          }
        x += w + 0.3;
      }
    });
    /* a noite por cima do casario */
    out.push(`<rect x="0" y="40" width="240" height="77" fill="url(#hxDim)"/>`);
    /* Torre dos Clérigos */
    out.push(
      `<g fill="#3a3352"><rect x="56" y="30" width="9" height="46"/><rect x="54.5" y="44" width="12" height="2"/><rect x="55" y="58" width="11" height="2"/><path d="M56 30L60.5 18L65 30Z"/><rect x="60" y="12" width="1" height="7"/></g><g fill="#ffd77a"><rect x="59" y="34" width="3" height="4" class="hxw"/><rect x="59" y="49" width="3" height="5"/><rect x="59" y="63" width="3" height="5"/></g>`,
    );
    /* Sé: duas torres e a nave */
    out.push(
      `<g fill="#3a3352"><rect x="134" y="62" width="34" height="22"/><rect x="132" y="52" width="10" height="32"/><rect x="160" y="52" width="10" height="32"/><path d="M132 52h10v-3h-10ZM160 52h10v-3h-10Z"/></g><g fill="#ffd77a"><rect x="136" y="57" width="2" height="4"/><rect x="164" y="57" width="2" height="4"/><circle cx="151" cy="70" r="2.2" class="hxw"/></g>`,
    );
    /* cais da Ribeira com candeeiros */
    out.push(`<rect x="0" y="113" width="238" height="4" fill="#2a2030"/>`);
    for (let x = 8; x < 236; x += 18) out.push(`<circle cx="${x}" cy="111" r="1.1" fill="#ffe2a0" filter="url(#hxG)"/>`);
    /* margem de Gaia, do outro lado */
    out.push(`<path d="M372 86C384 80 394 82 400 80V116H366Z" fill="#2d2648"/><path d="M380 78a7 6 0 0 1 14 0Z" fill="#3a3352"/><rect x="386" y="70" width="2" height="5" fill="#3a3352"/>`);
    /* Ponte Luís I: tabuleiro de cima, o arco em treliça, o tabuleiro de baixo e as luzes */
    const ax0 = 240,
      ax1 = 392,
      amx = (ax0 + ax1) / 2,
      ay = (x, top) => 116 - (116 - top) * (1 - Math.pow((x - amx) / ((ax1 - ax0) / 2), 2)),
      arc = (top) => {
        let d = "";
        for (let x = ax0; x <= ax1; x += 4) d += (x === ax0 ? "M" : "L") + f(x) + " " + f(ay(x, top));
        return d;
      };
    const B = [];
    B.push(`<path d="${arc(62)}" fill="none" stroke="#4a4f7c" stroke-width="2.8"/><path d="${arc(73)}" fill="none" stroke="#4a4f7c" stroke-width="2.3"/>`);
    let z = "";
    for (let x = ax0 + 4, s = 0; x < ax1 - 2; x += 5, s++) z += `M${f(x)} ${f(ay(x, s % 2 ? 62 : 73))}L${f(x + 5)} ${f(ay(x + 5, s % 2 ? 73 : 62))}`;
    B.push(`<path d="${z}" fill="none" stroke="#5a5f8c" stroke-width="1"/>`);
    for (let x = 222; x < 400; x += 11) {
      const ya = x > ax0 && x < ax1 ? ay(x, 62) : 116;
      if (ya > 66) B.push(`<rect x="${f(x - 0.7)}" y="64" width="1.4" height="${f(ya - 64)}" fill="#3e4370"/>`);
    }
    B.push(`<rect x="214" y="59" width="186" height="5" fill="#3a3f6a"/><rect x="226" y="56" width="6" height="60" fill="#34395f"/><rect x="392" y="56" width="6" height="60" fill="#34395f"/><rect x="236" y="104" width="160" height="3" fill="#3a3f6a"/>`);
    for (let x = 216; x < 400; x += 6) B.push(`<circle cx="${x}" cy="58.6" r="0.95" fill="#ffd77a" filter="url(#hxG)"/>`);
    for (let x = ax0 + 2; x < ax1; x += 7) B.push(`<circle cx="${f(x)}" cy="${f(ay(x, 62) - 1)}" r="0.8" fill="#ffc96a" filter="url(#hxG)"/>`);
    for (let x = 240; x < 394; x += 9) B.push(`<circle cx="${x}" cy="103.4" r="0.8" fill="#ffe2a0" filter="url(#hxG)"/>`);
    out.push(`<g class="hxbr">${B.join("")}</g>`);
    /* rio com reflexos dourados e dois rabelos */
    const RF = [];
    for (let k = 0; k < 46; k++) {
      const x = r() < 0.55 ? r() * 236 : 216 + r() * 184,
        y = 119 + r() * 36,
        w = 3 + r() * 9;
      RF.push(`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(0.7 + r() * 0.8)}" rx=".5" fill="#ffc76a" opacity="${f(0.15 + r() * 0.5)}"/>`);
    }
    out.push(`<rect x="0" y="116" width="400" height="44" fill="url(#hxRio)"/><path d="${arc(62).replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, a, b) => a + " " + f(232 - b))}" fill="none" stroke="#ffc96a" stroke-width="1" opacity=".18"/>${RF.join("")}`);
    out.push(
      [
        [96, 134, 1],
        [300, 144, 0.8],
      ]
        .map(
          ([x, y, k]) =>
            `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-14 0Q0 5 14 0L12 3.6Q0 6.4 -12 3.6Z" fill="#1a1222"/><path d="M-1 0V-13h1.2V0Z" fill="#1a1222"/><path d="M-7 -12.5h14l-1 9.5h-12Z" fill="#e8d9b4" opacity=".8"/><path d="M-7 -9.5h14M-6.6 -6.5h13.2" stroke="#b9a57a" stroke-width=".6"/><path d="M-12 3.8Q0 6.6 12 3.8" stroke="#ffc76a" stroke-width=".6" opacity=".5" fill="none"/></g>`,
        )
        .join(""),
    );
    hxSky.v = `<svg class="hxsky" viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="hxCeu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1438"/><stop offset=".2" stop-color="#2c2a66"/><stop offset=".36" stop-color="#6a3c7c"/><stop offset=".47" stop-color="#c55a6a"/><stop offset=".56" stop-color="#f39a5e"/><stop offset=".64" stop-color="#ffc27a"/></linearGradient><linearGradient id="hxRio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3570"/><stop offset=".4" stop-color="#1e2452"/><stop offset="1" stop-color="#0c1230"/></linearGradient><linearGradient id="hxDim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1840" stop-opacity="0"/><stop offset="1" stop-color="#1a1840" stop-opacity=".3"/></linearGradient><radialGradient id="hxSol"><stop offset="0" stop-color="#ffb36a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb36a" stop-opacity="0"/></radialGradient><filter id="hxG" x="-2" y="-2" width="5" height="5"><feGaussianBlur stdDeviation="1.1" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="400" height="160" fill="url(#hxCeu)"/>${out.join("")}</svg>`;
    return hxSky.v;
  }
  /* ---------- pequenas ilustrações ---------- */
  function hxLaurel(flip) {
    const L = [];
    for (let k = 0; k < 6; k++) {
      const t = k / 5,
        x = 14 - Math.sin(t * 2.4) * 9,
        y = 40 - t * 34;
      L.push(`<ellipse cx="${(x - 4).toFixed(1)}" cy="${y.toFixed(1)}" rx="4.4" ry="1.8" transform="rotate(${(-40 + t * 30).toFixed(0)} ${(x - 4).toFixed(1)} ${y.toFixed(1)})"/><ellipse cx="${(x + 3.5).toFixed(1)}" cy="${(y - 1.5).toFixed(1)}" rx="4" ry="1.6" transform="rotate(${(40 - t * 10).toFixed(0)} ${(x + 3.5).toFixed(1)} ${(y - 1.5).toFixed(1)})"/>`);
    }
    return `<svg class="hxlau" viewBox="0 0 26 46" aria-hidden="true"${flip ? ' style="transform:scaleX(-1)"' : ""}><path d="M16 44C8 34 5 20 12 4" fill="none" stroke="url(#hxOuro)" stroke-width="1.6"/><g fill="url(#hxOuro)">${L.join("")}</g></svg>`;
  }
  function hxDefs() {
    return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="hxOuro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".45" stop-color="#f2c14e"/><stop offset="1" stop-color="#b9801f"/></linearGradient><linearGradient id="hxPack" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22346f"/><stop offset=".55" stop-color="#121c45"/><stop offset="1" stop-color="#2c3f86"/></linearGradient><linearGradient id="hxPap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e7c1"/><stop offset="1" stop-color="#d9bf8a"/></linearGradient></defs></svg>`;
  }
  function hxEmblem() {
    return `<svg class="hxemb" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="#101736" stroke="url(#hxOuro)" stroke-width="3"/><path d="M13 42C17 23 47 23 51 42" fill="none" stroke="url(#hxOuro)" stroke-width="3"/><path d="M11 42h42M19 42v-7M25 42v-10M32 42v-12M39 42v-10M45 42v-7" stroke="url(#hxOuro)" stroke-width="2"/><path d="M14 47q18 5 36 0" fill="none" stroke="#5aa3d6" stroke-width="2"/></svg>`;
  }
  function hxTrophy() {
    return `<svg viewBox="0 0 70 76" aria-hidden="true"><path d="M35 3L64 13V36C64 54 50 66 35 73C20 66 6 54 6 36V13Z" fill="#1b2450" stroke="url(#hxOuro)" stroke-width="3.5"/><path d="M35 10L57 18V36C57 50 47 59 35 65C23 59 13 50 13 36V18Z" fill="none" stroke="#f2c14e" stroke-opacity=".35" stroke-width="1.2"/><path d="M24 22h22v8c0 8-5 13-11 13s-11-5-11-13Z" fill="url(#hxOuro)"/><path d="M24 25h-5c0 7 4 10 7 10M46 25h5c0 7-4 10-7 10" fill="none" stroke="url(#hxOuro)" stroke-width="2.4"/><path d="M32 43h6v6h-6ZM27 50h16v5H27Z" fill="url(#hxOuro)"/><path d="M5 60c6 6 14 9 22 9M65 60c-6 6-14 9-22 9" fill="none" stroke="#7fb24a" stroke-width="2.2"/></svg>`;
  }
  function hxPackSVG() {
    return `<svg viewBox="0 0 74 92" aria-hidden="true"><g transform="rotate(12 37 46)"><rect x="9" y="8" width="54" height="78" rx="5" fill="#8a6a1c"/><rect x="11" y="6" width="54" height="78" rx="5" fill="url(#hxPack)" stroke="url(#hxOuro)" stroke-width="2.6"/><path d="M11 14h54M11 76h54" stroke="#f2c14e" stroke-width="1.2" stroke-dasharray="2 2"/><circle cx="38" cy="38" r="12" fill="#0e1636" stroke="url(#hxOuro)" stroke-width="2"/><path d="M29 42c2-8 16-8 18 0M28 42h20" fill="none" stroke="#f2c14e" stroke-width="1.6"/><text x="38" y="62" text-anchor="middle" font-size="9" font-weight="800" fill="#f2c14e" letter-spacing=".5">INVICTA</text><path d="M17 10l14 70" stroke="#fff" stroke-opacity=".16" stroke-width="6"/></g></svg>`;
  }
  function hxMapSVG() {
    return `<svg viewBox="0 0 132 96" aria-hidden="true"><path d="M6 18L42 8L86 18L126 8V80L86 90L42 80L6 90Z" fill="url(#hxPap)" stroke="#8a6a3c" stroke-width="1.5"/><path d="M42 8V80M86 18V90" stroke="#a88a5a" stroke-width="1.2"/><path d="M42 8V80L6 90V18Z" fill="#000" opacity=".06"/><path d="M86 18V90L126 80V8Z" fill="#000" opacity=".05"/><path d="M8 66C30 58 50 70 74 62S112 56 124 60" fill="none" stroke="#3f7fb8" stroke-width="4" opacity=".75"/><path d="M48 62C52 46 72 46 76 62" fill="none" stroke="#2c3f6e" stroke-width="2"/><path d="M46 62h32M52 62v-6M58 62v-9M64 62v-10M70 62v-9" stroke="#2c3f6e" stroke-width="1.3"/><g stroke="#7a5a32" stroke-width="1" fill="none" opacity=".75"><path d="M14 30h10v10H14ZM28 26h8v14h-8ZM98 30h10v8H98ZM110 26h6v12h-6Z"/><path d="M20 48c8-4 14 0 20-4M96 46c6 2 12-2 18 0"/></g><circle cx="31" cy="21" r="2" fill="#7a5a32"/><path d="M66 46C58 34 58 24 66 20C74 24 74 34 66 46Z" fill="#000" opacity=".2" transform="translate(3 4)"/><path d="M66 44C57 32 57 22 66 16C75 22 75 32 66 44Z" fill="#e23b3b" stroke="#a51f1f" stroke-width="1.2"/><circle cx="66" cy="27" r="4" fill="#fff"/></svg>`;
  }
  function hxFestSVG(f) {
    const r = hxRng(((f && f.k) || "x").length * 977 + 3),
      B = [];
    const cs = ["#ffd35a", "#ff6b8a", "#7ad3ff", "#b48cff", "#8af0a0"];
    for (let k = 0; k < 4; k++) {
      const cx = 22 + r() * 116,
        cy = 14 + r() * 22,
        c = cs[k % cs.length];
      let d = "";
      for (let j = 0; j < 12; j++) {
        const a = (j / 12) * Math.PI * 2,
          L = 7 + r() * 5;
        d += `M${(cx + Math.cos(a) * 2).toFixed(1)} ${(cy + Math.sin(a) * 2).toFixed(1)}L${(cx + Math.cos(a) * L).toFixed(1)} ${(cy + Math.sin(a) * L).toFixed(1)}`;
      }
      B.push(`<path d="${d}" stroke="${c}" stroke-width="1.1" stroke-linecap="round" filter="url(#hxG2)"/>`);
    }
    let sk = "M0 62";
    for (let x = 0; x <= 160; x += 8) sk += `L${x} ${(50 + (r() * 10 - (x > 60 && x < 76 ? 14 : 0))).toFixed(0)}L${x + 8} ${(50 + r() * 10).toFixed(0)}`;
    return `<svg viewBox="0 0 160 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="hxFc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151a46"/><stop offset="1" stop-color="#5a2f6a"/></linearGradient><filter id="hxG2"><feGaussianBlur stdDeviation=".8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="160" height="70" fill="url(#hxFc)"/><g fill="none">${B.join("")}</g><path d="${sk}L160 62V70H0Z" fill="#1a1530"/><g fill="#ffd77a">${Array.from({ length: 16 }, () => `<rect x="${(r() * 156).toFixed(0)}" y="${(54 + r() * 7).toFixed(0)}" width="1.6" height="1.8"/>`).join("")}</g><rect y="62" width="160" height="8" fill="#0f1430"/></svg>`;
  }
  /* ---------- dados ---------- */
  function hxRui() {
    return D.find((c) => c.nm === "Rui Venera") || D[20];
  }
  function hxTempo(ms) {
    const m = Math.max(0, Math.floor(ms / 60000)),
      d = Math.floor(m / 1440),
      h = Math.floor((m % 1440) / 60);
    return d ? `${d}d ${h}h` : h ? `${h}h ${m % 60}m` : `${m % 60}m`;
  }
  function hxSeason() {
    if (!t1On() && !t1Over()) return "";
    if (t1Over()) return `<button class="hxc hxs" data-t1o><span class="hxtr">${hxTrophy()}</span><span class="hxsm"><b>Temporada 1</b><em>Terminou no nível ${sxLv()}</em><small>Vê o resumo</small></span></button>`;
    const I = sxInfo(),
      k = capNow(),
      ci = capInfo(k),
      p = I.max ? 100 : Math.round((I.cur / I.need) * 100),
      n = (v) => v.toLocaleString("pt-PT");
    return `<button class="hxc hxs" data-t1o aria-label="Temporada 1, nível ${I.lv} de 60"><span class="hxtr">${hxTrophy()}</span><span class="hxsm"><b>Temporada 1 · Nv ${I.lv}</b><em>${ci ? `Cap. ${k} · ${esc(ci[0])}` : "O Tesouro da Invicta"}</em><i class="hxbar"><s style="width:${p}%"></s><small>${I.max ? "Passe completo 👑" : `${n(I.cur)} / ${n(I.need)} XP`}</small></i><small class="hxdl">⏳ faltam ${t1Days()} dias</small></span><span class="hxpk">${hxPackSVG()}</span></button>`;
  }
  function hxMissions() {
    try {
      misGen();
    } catch (e) {
      return "";
    }
    const L = MS.l.slice().sort((a, b) => (a.c ? 1 : 0) - (b.c ? 1 : 0)),
      left = 7 - ((new Date().getDay() + 6) % 7),
      done = MS.l.filter((m) => m.c || m.p >= m.n).length;
    return `<button class="hxc hxmi" data-hx="mis"><span class="hxch"><em>${ico("missoes")}</em><b>Missões da semana</b><i>›</i></span><span class="hxml">${L.slice(0, 3)
      .map((m) => {
        const ok = m.c || m.p >= m.n;
        return `<span class="hxmr ${ok ? "ok" : ""}"><i>${ok ? "✓" : ""}</i><span>${esc(MISP[m.k].t(m.n, m.z))}</span><b>+${eur(m.rw)}</b></span>`;
      })
      .join("")}</span><small class="hxft">✅ ${done} de ${MS.l.length} · 🕑 renovam ${left === 1 ? "amanhã" : `em ${left} dias`}</small></button>`;
  }
  function hxEvent() {
    const now = Date.now(),
      f = fsNow(),
      nx = f ? null : fsNext(),
      e = f || nx;
    if (!e) return "";
    return `<button class="hxc hxev" data-hx="fs"><span class="hxch"><em>${ico("festa")}</em><b>${f ? "Festa a decorrer" : "Próxima festa"}</b></span><span class="hxei">${hxFestSVG(e)}<span class="hxen"><b>${e.e} ${esc(e.n)}</b><span class="hxct">🕑 ${f ? "acaba em " + hxTempo(f.b - now) : "começa em " + hxTempo(e.a - now)}</span></span></span></button>`;
  }
  /* ---------- desenhar ---------- */
  function hxInit() {
    const h = $("hxTop");
    if (!h || hxInit.k) return;
    hxInit.k = 1;
    $("hxDefs").innerHTML = hxDefs();
    $("hxSkyB").innerHTML = hxSky();
    $("hxEmb").innerHTML = hxEmblem();
    $("hxL1").innerHTML = hxLaurel();
    $("hxL2").innerHTML = hxLaurel(1);
    $("hxMap").innerHTML = hxMapSVG();
    const a = $("hxAv"),
      c = hxRui();
    if (a && c) a.innerHTML = pic(c);
    document.addEventListener("click", hxClick);
  }
  function hxClick(e) {
    if (e.target.closest("#fan .card")) return;
    const t = e.target.closest("[data-hx]");
    if (!t) return;
    const v = t.dataset.hx;
    if (v === "mapa" || v === "colecao" || v === "negocios") return go(v);
    if (v === "golpes") return go("golpes");
    if (v === "fs") return fsOpen();
    /* dinheiro sujo: vai para onde se lava (os negócios, ou a lavandaria do primo na Loja) */
    if (v === "sujo") {
      if (ulOk("neg")) return go("negocios");
      if (ulOk("serv")) {
        LSUB = "sv";
        return go("loja");
      }
      return toast("💵 O dinheiro sujo vem dos golpes. Depois lava-se nos negócios ou na lavandaria do primo, na Loja.");
    }
    if (v === "mis") {
      siSet("hoje");
      const m = $("misBox");
      if (m) m.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  function hxUI() {
    if (!$("hxTop")) return;
    hxInit();
    const k = rank();
    $("hxLv").textContent = `Nv. ${k + 1}`;
    $("hxAdm").hidden = !admOn();
    $("hxRk").textContent = RANKS[k][1];
    $("hxSea").innerHTML = hxSeason();
    $("hxMis").innerHTML = hxMissions();
    $("hxEv").innerHTML = hxEvent();
    const own = D.filter((c) => cnt[c.i]).length,
      p = N ? Math.floor((own / N) * 100) : 0;
    $("hxCp").style.width = Math.max(p, own ? 2 : 0) + "%";
    $("hxCpt").textContent = p + "%";
    $("hxNb").textContent = `${BIZ.filter((c) => biz[c.i]).length} / ${BIZ.length}`;
  }
  /* ---------- ícones de traço (dourados no Início, na barra de baixo e nos botões do topo) ---------- */
  function icoD() {
    return {
      casa: '<path d="M3 10.6L12 3.2l9 7.4"/><path d="M5.2 9v11h4.9v-5.8h3.8V20h4.9V9"/>',
      cartas: '<rect x="3.6" y="5.2" width="10.6" height="14.6" rx="2" transform="rotate(-11 8.9 12.5)"/><rect x="9.6" y="4.2" width="10.6" height="14.6" rx="2" transform="rotate(8 14.9 11.5)"/><path d="M14.9 9.2l1.7 2.3-1.7 2.3-1.7-2.3z"/>',
      golpes: '<circle cx="10.5" cy="13.5" r="7.5"/><circle cx="10.5" cy="13.5" r="4"/><circle cx="10.5" cy="13.5" r="1" fill="currentColor"/><path d="M10.5 13.5L19 5"/><path d="M16.6 3.6L19 5l1.4 2.4"/>',
      policia: '<path d="M12 2.8l7.4 3v5.4c0 4.9-3.1 8.6-7.4 10.2-4.3-1.6-7.4-5.3-7.4-10.2V5.8z"/><path d="M12 8.2l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z"/>',
      loja2: '<path d="M3.2 9.2L4.8 4h14.4l1.6 5.2"/><path d="M3.2 9.2a2.2 2.2 0 0 0 4.4 0a2.2 2.2 0 0 0 4.4 0a2.2 2.2 0 0 0 4.4 0a2.2 2.2 0 0 0 4.4 0"/><path d="M4.8 11.6V20h14.4v-8.4"/><path d="M10 20v-4.8h4V20"/>',
      mapa: '<path d="M12 20.6s-6.2-5.6-6.2-10.6a6.2 6.2 0 0 1 12.4 0c0 5-6.2 10.6-6.2 10.6z"/><circle cx="12" cy="10" r="2.3"/><path d="M6.5 21h11"/>',
      carrinho: '<path d="M2.8 4h2.6l2.3 10.6h10.4l2.1-7.6H6.3"/><circle cx="9.3" cy="19" r="1.5"/><circle cx="16.8" cy="19" r="1.5"/>',
      calendario: '<rect x="3.6" y="5.2" width="16.8" height="15" rx="2.6"/><path d="M3.6 10h16.8M8.2 3v4.2M15.8 3v4.2"/><path d="M8 14h2.4M13.6 14H16M8 17.2h2.4"/>',
      raio: '<path d="M13.4 2.6L5.4 13.4h6l-1.2 8 8.4-11.2h-6z"/>',
      familia: '<circle cx="8.6" cy="8" r="3"/><circle cx="16.6" cy="9.2" r="2.4"/><path d="M3.2 20c.6-4 2.8-6 5.4-6s4.8 2 5.4 6"/><path d="M14.6 14.4c2.6-.6 5.4 1 6 5"/>',
      trofeu: '<path d="M7.2 4h9.6v5a4.8 4.8 0 0 1-9.6 0z"/><path d="M7.2 6H4.2c0 3 1.6 4.6 3.6 4.6M16.8 6h3c0 3-1.6 4.6-3.6 4.6"/><path d="M12 13.8v3.2M8.6 20.6h6.8M9.6 17h4.8v3.6H9.6z"/>',
      livro: '<path d="M12 6.6C10 5 7 4.6 3.4 5v13.2c3.6-.5 6.6 0 8.6 1.6 2-1.6 5-2.1 8.6-1.6V5C17 4.6 14 5 12 6.6z"/><path d="M12 6.6v13.2"/>',
      engrenagem: '<path d="M18.7 10L21 10.3v3.4l-2.3.3-.5 1.3 1.4 1.9-2.4 2.4-1.9-1.4-1.3.5-.3 2.3h-3.4l-.3-2.3-1.3-.5-1.9 1.4-2.4-2.4 1.4-1.9-.5-1.3L3 13.7v-3.4l2.3-.3.5-1.3-1.4-1.9 2.4-2.4 1.9 1.4 1.3-.5.3-2.3h3.4l.3 2.3 1.3.5 1.9-1.4 2.4 2.4-1.4 1.9z"/><circle cx="12" cy="12" r="3.1"/>',
      telemovel: '<rect x="6.8" y="2.6" width="10.4" height="18.8" rx="2.6"/><path d="M10.4 18.4h3.2M10.6 5.2h2.8"/>',
      som: '<path d="M4 9.4h3.6L12.2 5.6v12.8l-4.6-3.8H4z"/><path d="M15.6 9a4.2 4.2 0 0 1 0 6M18.2 6.4a7.8 7.8 0 0 1 0 11.2"/>',
      semsom: '<path d="M4 9.4h3.6L12.2 5.6v12.8l-4.6-3.8H4z"/><path d="M16 9.6l4.8 4.8M20.8 9.6L16 14.4"/>',
      missoes: '<path d="M9 3.6h6v3H9z"/><path d="M7.2 5H5.4v15.6h13.2V5h-1.8"/><path d="M8 11.2l1.4 1.4 2.4-2.6M8 16.2l1.4 1.4 2.4-2.6M14.2 11.6h2.6M14.2 16.6h2.6"/>',
      festa: '<rect x="3.6" y="5.2" width="16.8" height="15" rx="2.6"/><path d="M3.6 10h16.8M8.2 3v4.2M15.8 3v4.2"/><path d="M12 11.8l1.1 2.2 2.4.3-1.8 1.7.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.7 2.4-.3z"/>',
      moedas: '<ellipse cx="9.4" cy="7" rx="5.4" ry="2.4"/><path d="M4 7v3.6c0 1.3 2.4 2.4 5.4 2.4s5.4-1.1 5.4-2.4V7"/><path d="M9.2 14.8v2.8c0 1.3 2.4 2.4 5.4 2.4s5.4-1.1 5.4-2.4v-4.8c0-1.3-2.4-2.4-5.4-2.4-.8 0-1.6.1-2.2.2"/><path d="M9.2 15.2c0 1.3 2.4 2.4 5.4 2.4s5.4-1.1 5.4-2.4"/>',
      pasta: '<rect x="3" y="7.4" width="18" height="12.6" rx="2.2"/><path d="M9 7.4V5.4h6v2M3 12.6h18M10.6 12.6v1.8h2.8v-1.8"/>',
    };
  }
  function ico(n, cls) {
    const p = icoD()[n];
    return p ? `<svg class="ico${cls ? " " + cls : ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>` : "";
  }
  /* troca os emojis marcados com data-ico pelos ícones de traço */
  function icoFill() {
    document.querySelectorAll("[data-ico]").forEach((el) => {
      if (el.dataset.icoOk) return;
      el.dataset.icoOk = 1;
      el.innerHTML = ico(el.dataset.ico);
    });
  }
