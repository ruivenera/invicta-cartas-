  /* ================= Invicta 16.7: golpes com o conceito à vista ================= */
  /* No topo dos Golpes: o próximo golpe (o que ganhas, o que arriscas, quem vai e o que falta) e o jogo em quatro
     passos com os teus números. No fim de cada golpe: o que fazer a seguir. Só funções aqui. */
  function gpPick() {
    const L = GO.map((g, k) => ({ g, k })).filter((o) => unlocked(o.k));
    if (!L.length) return 0;
    const info = (o) => {
      const t = planTeam(o.g) || team(o.g);
      return Object.assign(o, { t, ok: t.every((x) => x.c), dn: !!done[o.g.id], ch: chance(o.g, t) });
    };
    L.forEach(info);
    const nw = L.filter((o) => !o.dn);
    const pick =
      nw.find((o) => o.ok && hxLeft(false) <= 0) ||
      nw.find((o) => o.ok) ||
      nw[0] ||
      L.filter((o) => o.ok && hxLeft(true) <= 0).sort((a, b) => b.ch - a.ch || b.g.rw - a.g.rw)[0] ||
      L[L.length - 1];
    return pick.k;
  }
  function gpChTxt(ch) {
    return ch >= 75 ? ["Fácil", "ok"] : ch >= 50 ? ["Equilibrado", "md"] : ch >= 30 ? ["Arriscado", "hi"] : ["Muito arriscado", "xx"];
  }
  function gpMiss(sl) {
    return sl === "car" || sl === "gun" || sl === "gear" ? "sai nos pacotes 🎴" : sl === "myth" ? "uma carta Mítica" : "mais uma pessoa";
  }
  function gpArt(g) {
    const r = hxRng(g.id.length * 131 + g.diff),
      col = (POLF[g.ag] || POLF.psi).col;
    let b = "";
    for (let x = 0; x < 360; x += 18 + Math.floor(r() * 12)) {
      const h = 30 + r() * 46,
        w = 14 + r() * 12;
      b += `<rect x="${x}" y="${(120 - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="#141a3a"/>`;
      for (let y = 126 - h; y < 112; y += 9) if (r() < 0.5) b += `<rect x="${(x + 4).toFixed(0)}" y="${y.toFixed(0)}" width="3" height="4" fill="#ffd77a" opacity=".8"/>`;
    }
    return `<svg class="gpart" viewBox="0 0 360 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="gpS${g.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1030"/><stop offset="1" stop-color="${col}"/></linearGradient></defs><rect width="360" height="130" fill="url(#gpS${g.id})"/><circle cx="300" cy="28" r="12" fill="#f6efd0" opacity=".85"/>${b}<rect y="118" width="360" height="12" fill="#0b0f26"/><circle cx="180" cy="62" r="34" fill="#0b1030" stroke="#f2c14e" stroke-width="3"/><text x="180" y="76" text-anchor="middle" font-size="38">${g.e}</text></svg>`;
  }
  function gpSpot() {
    const k = gpPick(),
      g = GO[k];
    if (!g) return "";
    const t = planTeam(g) || team(g),
      ok = t.every((x) => x.c),
      dn = !!done[g.id],
      ch = chance(g, t),
      [cl, cc] = gpChTxt(ch),
      wait = hxLeft(dn),
      gain = Math.round(dn ? g.rw * 0.4 : g.rw),
      miss = t.filter((x) => !x.c),
      canPk = admInf() || PB.n > 0;
    return `<article class="gpsp" aria-label="Próximo golpe"><div class="gpsh"><small>${dn ? "🔁 Repetir um golpe" : "🎯 O teu próximo golpe"}</small></div>${gpArt(g)}<div class="gpsb"><h3>${g.e} ${esc(g.n)}</h3><p class="gpsm"><span>📍 ${esc(g.pl)}</span><span class="pfc2" style="--pc:${POLF[g.ag].col}">${POLF[g.ag].e} ${POLF[g.ag].n}</span></p><p class="gpsi">${esc(g.intro)}</p>
<div class="gpst"><span><em>💵</em><b>~${eur(gain)}</b><small>sujos</small></span><span><em>⭐</em><b>+${g.diff * 10}</b><small>reputação</small></span><span><em>🚨</em><b>0 a 2</b><small>estrelas</small></span></div>
<div class="gpch ${cc}"><i><s style="width:${ok ? ch : 0}%"></s></i><b>${ok ? `${ch}% · ${cl}` : "Equipa incompleta"}</b></div>
<div class="gpteam">${t.map((x) => (x.c ? `<span class="gpm">${lzPic(x.c)}<small>${esc(x.c.nk || x.c.nm.split(" ")[0])}</small></span>` : `<span class="gpm gpx"><i>${SLN[x.sl]}</i><small>${gpMiss(x.sl)}</small></span>`)).join("")}</div>
${miss.length ? `<p class="gphint">Falta ${miss.map((x) => SLN[x.sl].toLowerCase()).join(" e ")}. ${miss.some((x) => ["car", "gun", "gear"].includes(x.sl)) ? "Veículos, armas e equipamento saem nos pacotes." : "As pessoas saem nos pacotes."}</p><div class="gpbt"><button class="go" data-gpa="${canPk ? "pacote" : "rotina"}">${canPk ? "🎴 Abrir um pacote" : "⚡ Ganhar pacotes na Rotina"}</button><button class="bb plb" data-plan="${g.id}">📋 Planear</button></div>` : `<div class="gpbt"><button class="go ${wait > 0 ? "hxw" : ""}" data-g="${k}">${wait > 0 ? `🚨 Daqui a ${hxShort(dn)}` : "🎯 Fazer o golpe"}</button><button class="bb plb" data-plan="${g.id}">📋 Planear</button></div>`}</div></article>`;
  }
  function gpLoop() {
    const own = (kd) => D.filter((c) => cnt[c.i] && (kd ? c.kind === kd : !c.kind)).length,
      k = rank(),
      nx = RANKS[k + 1],
      falta = nx ? Math.max(0, nx[0] - ST.rep) : 0,
      gm = GO[gpPick()],
      pg = gm ? gm.diff * 10 : 300;
    return `<details class="gploop" ${(ST.att || 0) < 3 ? "open" : ""}><summary>🧭 Como funciona o jogo</summary><ol>
<li><em>🎴</em><div><b>Junta a equipa</b><small>As cartas são a tua equipa: ${own()} pessoas, ${own("car")} veículos, ${own("gun")} armas e ${own("gear")} equipamentos. Saem nos pacotes.</small></div></li>
<li><em>🎯</em><div><b>Faz golpes</b><small>Entrar, abrir o cofre e fugir: três minijogos. Planear antes dá mais hipóteses.</small></div></li>
<li><em>💵</em><div><b>Lava o dinheiro sujo</b><small>Tens ${eur(Math.floor(sujo))} sujos. Lava-os nos negócios para os poderes gastar.</small></div></li>
<li><em>🚨</em><div><b>Foge da polícia</b><small>Tens ${wanted} de 6 estrelas. Cada golpe dá estrelas; esconde-te para as baixar. Com 6, sai o exército.</small></div></li></ol>
<p class="gpgoal">🏆 <b>Objetivo:</b> subir de ${RANKS[0][1]} a ${RANKS[RANKS.length - 1][1]}. ${nx ? `Estás em <b>${RANKS[k][1]}</b>; faltam <b>${falta}</b> de reputação para <b>${nx[1]}</b> (cerca de ${Math.max(1, Math.ceil(falta / pg))} ${Math.ceil(falta / pg) === 1 ? "golpe" : "golpes"}).` : "Chegaste ao topo."}</p></details>`;
  }
  function gpTopUI() {
    try {
      return gpSpot() + gpLoop();
    } catch (e) {
      errLog("gpTopUI: " + e.message, e.stack);
      return "";
    }
  }
  /* o fim do golpe: o que fazer a seguir */
  function gpNextHTML(win, gain) {
    const lav = ulOk("neg") || ulOk("serv");
    return `<div class="gpnx"><p class="gpnt">E agora?</p>${
      win
        ? `<p>💵 Os ${eur(gain)} são dinheiro <b>sujo</b>. ${lav ? "Lava-o para o poderes gastar." : "Assim que tiveres um negócio, lava-o lá."}</p>`
        : `<p>🚓 Correu mal. Melhora a equipa ou planeia o golpe antes de tentares outra vez.</p>`
    }${wanted >= 3 ? `<p>🚨 Tens ${wanted} estrelas: a polícia está atenta. Esconder-te baixa uma estrela.</p>` : ""}<div class="gpbt">${win && lav ? `<button class="bb" data-gpa="lavar">🧺 Lavar dinheiro</button>` : ""}<button class="bb" data-gpa="prox">🎯 Próximo golpe</button></div></div>`;
  }
  function gpAct(a) {
    if (a === "pacote") return useNormal();
    if (a === "rotina") {
      ISUB = "rotina";
      return go("inicio");
    }
    if (a === "lavar" || a === "prox") {
      if ($("dHeist").open) $("dHeist").close();
      if (a === "lavar") {
        if (ulOk("neg")) return go("negocios");
        LSUB = "sv";
        return go("loja");
      }
      go("golpes");
      gsSet("golpes");
      setTimeout(() => {
        const s = document.querySelector(".gpsp");
        if (s) s.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 200);
    }
  }
  function gpBind() {
    if (gpBind.k) return;
    gpBind.k = 1;
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-gpa]");
      if (t) gpAct(t.dataset.gpa);
    });
  }
