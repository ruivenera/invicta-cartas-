  /* ================= Invicta 14.5: bairros — cada carta tem a sua zona ================= */
  /* Pessoas e negócios já tinham zona; os lugares têm a deles; o resto é ligado pelo nome e pela história
     (Ribeira, caves, lota, estação…) e, se nada disser onde, fica num bairro que combine com o tipo de carta.
     Juntar as cartas de um bairro dá bronze, prata e ouro, com prémios e bónus nos golpes e nos negócios.
     Só funções e var aqui: a coleção e o mapa são desenhados antes de este módulo correr. */
  var DRAWZ = null;
  function znNames() {
    return ["São Mamede de Infesta", "Santa Maria da Feira", "Esmoriz", "Praia da Madalena", "Palácio de Cristal", "Parque da Cidade", "Estádio do Dragoeiro", "Serra de Valongo", "Leça da Palmeira", "Leça do Balio", "Senhora da Hora", "Póvoa de Varzim", "Vila do Conde", "A1 · Carvalhos", "NorteChopping", "Rio Tinto", "Matosinhos", "Campanhã", "Boavista", "Paranhos", "Gondomar", "Ermesinde", "Afurada", "Aeroporto", "Espinho", "Leixões", "Ribeira", "Valongo", "Avintes", "Bolhão", "Baltar", "Baixa", "Gaia", "Maia", "Foz"];
  }
  function znKeys() {
    return [
      [["serra-alves", "serra alves"], "Parque da Cidade"],
      [["castelo do queijo"], "Foz"],
      [["fogaca"], "Santa Maria da Feira"],
      [["francesinha", "bifana", "cachorrinho", "bolo-rei", "eletrico 22"], "Baixa"],
      [["tripas", "tasca", "tremoco"], "Ribeira"],
      [["rua das flores", "aliados", "clerigos", "santa catarina", "avenida", "tribunal", "sao bento", "cedofeita", "galerias de arte", "baixa"], "Baixa"],
      [["dragao", "dragoeiro", "estadio"], "Estádio do Dragoeiro"],
      [["custoias", "prisao", "cadeia"], "Senhora da Hora"],
      [["teleferico", "caves", "vinho do porto", "pipas"], "Gaia"],
      [["douro", "cais", "rabelo", "ponte", "rio "], "Ribeira"],
      [["contentor", "navio", "cruzeiro", "gruas", "doca"], "Leixões"],
      [["lota", "marisc", "surf", "praia", "sardinha", "peixe", "lagosta"], "Matosinhos"],
      [["camiao", "camioes", "fabrica", "armazem", "industrial", "zoo"], "Maia"],
      [["estacao", "comboio", "linha do", "carruagem"], "Campanhã"],
      [["mercado", "bancas", "peixeira", "frutaria"], "Bolhão"],
      [["universidade", "estudante", "hospital", "faculdade", "propinas", "tuna", "queima"], "Paranhos"],
      [["centro comercial", "shopping", "cinema", "loja de"], "NorteChopping"],
      [["casa da musica", "rotunda"], "Boavista"],
      [["ourives", "filigrana", "joia", "lingote"], "Gondomar"],
      [["casino", "roleta", "aposta"], "Espinho"],
      [["aviao", "avioes", "voo", "alfandega", "pista de"], "Aeroporto"],
      [["pescador", "redes de pesca"], "Afurada"],
      [["biscoito", "regueifa"], "Valongo"],
      [["serra", "trilho", "montanha"], "Serra de Valongo"],
      [["farol", "marginal", "esplanada"], "Foz"],
      [["refinaria"], "Leça da Palmeira"],
      [["mosteiro", "convento"], "Leça do Balio"],
      [["kart", "corrida"], "Baltar"],
      [["esmoriz", "barrinha", "campismo", "caravana", "acampamento"], "Esmoriz"],
      [["autoestrada", "portagem", "camionista", "estrada nacional"], "A1 · Carvalhos"],
    ];
  }
  function znFall(c) {
    const L = {
      car: ["Campanhã", "Matosinhos", "Boavista", "Maia", "Gaia", "Leixões", "A1 · Carvalhos", "Senhora da Hora", "Ermesinde"],
      gun: ["Campanhã", "Rio Tinto", "Gondomar", "Leixões", "Valongo", "Ermesinde", "Avintes"],
      gear: ["Baixa", "Paranhos", "Boavista", "NorteChopping", "Bolhão", "Senhora da Hora", "Rio Tinto"],
      food: ["Bolhão", "Ribeira", "Baixa", "Matosinhos", "Afurada", "Valongo", "Avintes", "Leça do Balio"],
      event: ["Baixa", "Ribeira", "Boavista", "Estádio do Dragoeiro", "Parque da Cidade", "Palácio de Cristal"],
      sec: ["Baixa", "Ribeira", "Palácio de Cristal", "Serra de Valongo", "Foz", "Avintes", "Leça do Balio"],
      trof: ["Baixa", "Foz", "Boavista", "Palácio de Cristal"],
      lux: ["Foz", "Boavista", "Leça da Palmeira", "Praia da Madalena"],
      base: ["Campanhã", "Gaia", "Maia", "Rio Tinto", "Leixões", "Gondomar", "Ermesinde", "Avintes"],
      cave: ["Gaia", "Campanhã", "Rio Tinto", "Maia", "Gondomar", "Avintes", "Ermesinde"],
      opc: ["Campanhã", "Maia", "Leixões", "Rio Tinto", "Gondomar", "Ermesinde", "Senhora da Hora", "Avintes", "Leça do Balio"],
      dog: ["Ribeira", "Foz", "Campanhã", "Paranhos", "Afurada", "Parque da Cidade"],
      cat: ["Ribeira", "Bolhão", "Afurada", "Paranhos", "Baixa", "Foz"],
    }[c.kind] || ["Baixa", "Ribeira", "Boavista", "Campanhã", "Matosinhos", "Gaia"];
    let h = 7;
    for (const ch of c.nm) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return L[h % L.length];
  }
  function znCalc(c) {
    if (c.pl) return c.pl;
    if (c.lk && Array.isArray(c.lk.z) && c.lk.z.length) return c.lk.z[0];
    const tx = nq9([c.nm, c.nk, c.role, c.bio].join(" ")),
      ns = znNames();
    for (const n of ns) if (tx.includes(nq9(n))) return n;
    for (const [ks, n] of znKeys()) if (ks.some((k) => tx.includes(k))) return n;
    return znFall(c);
  }
  function znOf(c) {
    if (!c) return "";
    if (c.zn === undefined) c.zn = znCalc(c);
    return c.zn;
  }
  /* entram nas contas do bairro todas as cartas que se podem ganhar, menos a edição de Natal e as do passe */
  function znIn(c) {
    return !c.pass && !c.gg && !c.ed && relOk(c);
  }
  function znStats() {
    const key = capNow() + ":" + D.length;
    if (znStats.v && znStats.k === key) return znStats.v;
    const S = {};
    D.forEach((c) => {
      if (!znIn(c)) return;
      const z = znOf(c),
        s = (S[z] = S[z] || { tot: 0, own: 0 });
      s.tot++;
      if (cnt[c.i]) s.own++;
    });
    znStats.v = S;
    znStats.k = key;
    return S;
  }
  function znInv() {
    znStats.v = null;
  }
  function znTierOf(s) {
    if (!s || !s.tot) return 0;
    const p = s.own / s.tot;
    return p >= 1 ? 3 : p >= 0.5 ? 2 : p >= 0.25 ? 1 : 0;
  }
  function znTier(z) {
    return znTierOf(znStats()[z]);
  }
  function znTierName(t) {
    return ["Sem medalha", "🥉 Bronze", "🥈 Prata", "👑 Ouro"][t] || "";
  }
  function znZone(z) {
    return (typeof Z !== "undefined" && Z.find((x) => x[0] === z)) || [z, 0, 0, "r", "📍", ""];
  }
  /* ---------- bónus ---------- */
  function znB(g) {
    return g ? [0, 1, 2, 4][znTier(g.pl)] : 0;
  }
  function locB(g, t) {
    if (!g) return 0;
    return Math.min(6, 2 * (t || []).filter((x) => x && x.c && !x.c.kind && znOf(x.c) === g.pl).length);
  }
  function znInc(c) {
    const t = c && c.pl ? znTier(c.pl) : 0;
    return t >= 3 ? 1.1 : t >= 2 ? 1.05 : 1;
  }
  /* ---------- medalhas e prémios (uma vez por bairro e por medalha) ---------- */
  function znCheck() {
    if (!ST) return;
    ST.zn = ST.zn && typeof ST.zn === "object" ? ST.zn : {};
    const S = znStats(),
      got = [];
    // a primeira vez guarda as medalhas que já tinhas e dá só um presente (sem chuva de pacotes)
    if (!ST.znI) {
      ST.znI = 1;
      let n = 0;
      for (const z of Object.keys(S)) {
        ST.zn[z] = znTierOf(S[z]);
        if (ST.zn[z]) n++;
      }
      PB.n += 2;
      PB.g += 1;
      save();
      setTimeout(() => {
        try {
          pbUI();
          toast(`🗺️ Chegaram os bairros! Cada carta é agora de um bairro do Porto.${n ? ` Já tens medalhas em ${n} bairros.` : ""} Presente: +2 pacotes e +1 Pacote Dourado. Vê em Coleção → Bairros.`, "ok");
        } catch (e) {}
      }, 2500);
      return;
    }
    let pk = 0,
      gd = 0,
      xp = 0;
    for (const z of Object.keys(S)) {
      const t = znTierOf(S[z]),
        was = ST.zn[z] || 0;
      if (t <= was) continue;
      for (let k = was + 1; k <= t; k++) {
        if (k === 1) pk++;
        if (k === 2) gd++;
        if (k === 3) {
          gd += 2;
          xp += 300;
          famMu("bairro", `conquistou o bairro ${z}! 👑`);
        }
      }
      ST.zn[z] = t;
      got.push([z, t]);
    }
    if (!got.length) return;
    PB.n += pk;
    PB.g += gd;
    save();
    if (xp) sxAdd(xp, "bairro");
    setTimeout(() => {
      try {
        pbUI();
        hud();
        sfx(got.some((x) => x[1] === 3) ? "Mítica" : "Rara");
        toast(
          got.length === 1
            ? `🗺️ ${znTierName(got[0][1])} no bairro ${got[0][0]}! ${[pk ? `+${pk} pacote${pk > 1 ? "s" : ""}` : "", gd ? `+${gd} Pacote${gd > 1 ? "s" : ""} Dourado${gd > 1 ? "s" : ""}` : "", xp ? `+${xp} XP` : ""].filter(Boolean).join(" · ")}`
            : `🗺️ Medalhas em ${got.length} bairros! ${[pk ? `+${pk} pacotes` : "", gd ? `+${gd} Pacotes Dourados` : "", xp ? `+${xp} XP` : ""].filter(Boolean).join(" · ")}. Vê em Coleção → Bairros.`,
          "ok",
        );
      } catch (e) {}
    }, 1600);
  }
  /* ---------- ronda do dia e pacote do bairro ---------- */
  function znPool(z) {
    return D.filter((c) => znOf(c) === z && !c.hx && !c.ed && relOk(c) && c.r !== "Secreta" && c.kind !== "sec");
  }
  function znRondaOk() {
    return (ST.zr || "") !== today();
  }
  function znPkLeft() {
    const p = ST.zp || {};
    return p.d === today() ? Math.max(0, 3 - (p.n || 0)) : 3;
  }
  function znPkPrice() {
    return 3500;
  }
  function znRonda(z) {
    if (!znRondaOk()) return toast("🚶 Já fizeste a ronda de hoje. Amanhã há outra.");
    if (!znPool(z).length) return toast("🚶 Neste bairro não há cartas para encontrar.");
    DRAWZ = z;
    let c;
    try {
      c = draw(false);
    } finally {
      DRAWZ = null;
    }
    if (znOf(c) !== z) return toast("🚶 Não encontraste ninguém. Tenta outro bairro.");
    ST.zr = today();
    const nw = !cnt[c.i];
    cnt[c.i] = (cnt[c.i] || 0) + 1;
    save();
    sxAdd(20, "bairro");
    famMuCards([c], [nw], [false]);
    chips();
    album();
    ach();
    znCheck();
    sfx(nw ? "Rara" : "click");
    toast(`🚶 Na ronda pela zona de ${z} encontraste ${c.nm}${nw ? " (nova!)" : ""}.`, "ok");
    znDlg(z);
    view(c.i);
  }
  function znPack(z) {
    if (!znPkLeft()) return toast("🎴 Já abriste 3 pacotes de bairro hoje.");
    if (euros < znPkPrice()) return toast(`🎴 O pacote do bairro custa ${eur(znPkPrice())} limpos.`);
    if (!znPool(z).length) return toast("🎴 Neste bairro não há cartas para sair.");
    euros -= znPkPrice();
    const p = ST.zp && ST.zp.d === today() ? ST.zp : { d: today(), n: 0 };
    p.n++;
    ST.zp = p;
    DRAWZ = z;
    try {
      openPack(false);
    } finally {
      DRAWZ = null;
    }
    $("pT").textContent = `🗺️ Pacote do bairro · ${z}`;
    hud();
    znCheck();
    if ($("dZn").open) znDlg(z);
  }
  /* ---------- ecrãs ---------- */
  function znCardLine(c) {
    const z = znOf(c),
      s = znStats()[z] || { own: 0, tot: 0 },
      t = znTierOf(s);
    return `<div class="znl"><span>📍 <b>${esc(z)}</b> · ${s.own} de ${s.tot} cartas do bairro${t ? " · " + znTierName(t) : ""}</span><button class="bb" data-zno="${esc(z)}">🗺️ Ver o bairro</button></div>`;
  }
  function znTile(z, s) {
    const t = znTierOf(s),
      zz = znZone(z),
      p = s.tot ? Math.round((s.own / s.tot) * 100) : 0;
    return `<button class="znt t${t}" data-zno="${esc(z)}"><em>${zz[4]}</em><b>${esc(z)}</b><small>${s.own} / ${s.tot}${t ? " · " + znTierName(t) : ""}</small><i><s style="width:${p}%"></s></i></button>`;
  }
  function znUI() {
    const el = $("znBox");
    if (!el) return;
    znCheck();
    const S = znStats(),
      L = Object.entries(S).sort((a, b) => b[1].tot - a[1].tot || a[0].localeCompare(b[0], "pt")),
      n = [1, 2, 3].map((t) => L.filter(([, s]) => znTierOf(s) >= t).length);
    el.innerHTML = `<div class="znh"><h2>🗺️ Os bairros da Invicta</h2><p>Cada carta é de um bairro do Porto. Junta as cartas de cada bairro para ganhares medalhas: <b>bronze</b> com 1/4, <b>prata</b> com metade e <b>ouro</b> com todas.</p><ul class="znrw"><li>🥉 Bronze: 1 pacote e +1% nos golpes do bairro</li><li>🥈 Prata: 1 Pacote Dourado, +2% nos golpes e +5% nos negócios do bairro</li><li>👑 Ouro: 2 Pacotes Dourados, 300 XP, +4% nos golpes e +10% nos negócios</li><li>🏘️ Cada pessoa do bairro na equipa dá +2% nos golpes de lá (até +6%)</li></ul><div class="znsum"><span>🥉 ${n[0]}</span><span>🥈 ${n[1]}</span><span>👑 ${n[2]}</span><span>de ${L.length} bairros</span></div><p class="znday">${znRondaOk() ? "🚶 <b>Ronda do dia por fazer:</b> abre um bairro e encontra uma carta de lá, grátis." : "🚶 Ronda de hoje feita. Amanhã há outra."}</p></div><div class="zng">${L.map(([z, s]) => znTile(z, s)).join("")}</div>`;
  }
  function znDlg(z) {
    const box = $("znDlg");
    if (!box) return;
    const S = znStats()[z] || { own: 0, tot: 0 },
      t = znTierOf(S),
      zz = znZone(z),
      L = D.filter((c) => znOf(c) === z && (znIn(c) || cnt[c.i])).sort((a, b) => !!cnt[b.i] - !!cnt[a.i] || ordOf(a) - ordOf(b)),
      need = t >= 3 ? 0 : Math.ceil(S.tot * [0.25, 0.5, 1][t]) - S.own,
      left = znPkLeft();
    box.innerHTML = `<div class="znd"><h2 class="hti">${zz[4]} ${esc(z)}</h2>${zz[5] ? `<p class="hp">${esc(zz[5])}</p>` : ""}<div class="t1lv big"><em>${t ? ["", "🥉", "🥈", "👑"][t] : "📍"}</em><i><s style="width:${S.tot ? Math.round((S.own / S.tot) * 100) : 0}%"></s></i><small>${S.own} de ${S.tot} cartas · ${t >= 3 ? "bairro conquistado!" : `faltam ${need} para ${znTierName(t + 1)}`}</small></div><p class="znb">Bónus agora: ${t ? `+${[0, 1, 2, 4][t]}% nos golpes de ${esc(z)}${t >= 2 ? ` e +${t >= 3 ? 10 : 5}% nos negócios daqui` : ""}` : "nenhum ainda"}. Cada pessoa daqui na equipa dá +2% nos golpes do bairro.</p><div class="ftra"><button class="hgo" data-znr="${esc(z)}" ${znRondaOk() ? "" : "disabled"}>🚶 Ronda${znRondaOk() ? " grátis" : " feita hoje"}</button><button class="hgo" data-znp="${esc(z)}" ${left ? "" : "disabled"}>🎴 Pacote do bairro · ${eur(znPkPrice())}</button></div><small class="znn">O pacote do bairro traz 3 cartas só de ${esc(z)}. Podes abrir ${left} hoje.${ulOk("neg") ? "" : " O mapa abre mais à frente."}</small>${
      ulOk("neg") ? `<button class="sec znmap" data-znm="${esc(z)}">🗺️ Ver no mapa</button>` : ""
    }<div class="zc znc">${L.map((c) => front(c)).join("")}</div><div class="ftra"><button class="sec" data-close>Fechar</button></div></div>`;
    if (!$("dZn").open) $("dZn").showModal();
  }
  /* ---------- no mapa ---------- */
  function znPanelHTML(z) {
    const S = znStats()[z];
    if (!S || !S.tot) return "";
    const t = znTierOf(S);
    return `<h4>🗺️ Coleção do bairro</h4><button class="znpan" data-zno="${esc(z)}"><span>${S.own} de ${S.tot} cartas${t ? " · " + znTierName(t) : ""}</span><i><s style="width:${Math.round((S.own / S.tot) * 100)}%"></s></i><small>${znRondaOk() ? "🚶 Ronda do dia por fazer · " : ""}Abrir o álbum do bairro ›</small></button>`;
  }
  function znPinHTML(z) {
    const t = znTier(z);
    return t ? `<circle class="zt t${t}" r="12"/>${t === 3 ? `<text class="zcr" y="-14" text-anchor="middle" font-size="13">👑</text>` : ""}` : "";
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const o = t.closest("[data-zno]");
    if (o) {
      if ($("dView").open) $("dView").close();
      return znDlg(o.dataset.zno);
    }
    const r = t.closest("[data-znr]");
    if (r) return znRonda(r.dataset.znr);
    const p = t.closest("[data-znp]");
    if (p) return znPack(p.dataset.znp);
    const m = t.closest("[data-znm]");
    if (m) {
      const z = m.dataset.znm,
        zz = znZone(z);
      $("dZn").close();
      go("mapa");
      setTimeout(() => {
        try {
          select("z", z);
          setZoom(2.2, zz[1], zz[2]);
        } catch (x) {}
      }, 250);
    }
  });
