  /* ---------- navegação ---------- */
  const VIEWS = ["inicio", "colecao", "golpes", "policia", "negocios", "mapa", "loja"];
  function route() {
    let v = location.hash.slice(1);
    if (!VIEWS.includes(v)) v = "inicio";
    if (!ulView(v)) {
      const u = ulDef()[v === "policia" ? "pol" : "neg"];
      toast(`🔒 ${u.e} ${u.n}: ${u.how}`);
      v = "inicio";
      history.replaceState(null, "", "#inicio");
    }
    document.querySelectorAll("[data-view]").forEach((el) => {
      el.hidden = !el.dataset.view.split(" ").includes(v);
    });
    document.querySelectorAll("#tabs a").forEach((a) => a.toggleAttribute("aria-current", a.dataset.t === v));
    document.body.dataset.v = v;
    if (v === "policia")
      setTimeout(() => {
        policeUI();
        psSet(PSUB);
      }, 0);
    if (v === "golpes") setTimeout(() => gsSet(GSUB), 0);
    if (!route.keep) window.scrollTo(0, 0);
    route.keep = false;
    if (v === "mapa") msSet(MSUB);
    if (v === "loja") {
      shop();
      lsSet(LSUB);
    }
    if (v === "negocios") negSet(NSUB);
    if (v === "colecao") cmSet(CMSUB);
    if (v === "inicio") {
      dash();
      siSet(ISUB);
    }
    ulUI();
  }
  addEventListener("hashchange", route);
  function go(v) {
    if (location.hash === "#" + v) route();
    else location.hash = v;
  }
  /* ---------- painel inicial ---------- */
  function dash() {
    try {
      hxUI();
    } catch (e) {
      errLog("hxUI: " + e.message, e.stack);
    }
    todayUI();
    misUI();
    const k = GO.findIndex((g, i) => unlocked(i) && !done[g.id]),
      g = GO[k],
      t = g && team(g),
      ch = g ? chance(g, t) : 0,
      off = offers().filter((c, j) => !MN.b.includes(j)).length,
      own = D.filter((c) => cnt[c.i]).length,
      nb = BIZ.filter((c) => biz[c.i]).length;
    const vgo = VGM.filter((m) => vgHas(m.nm)).length,
      vgr = VGM.find((m) => vgReady(m.nm)),
      xmL = D.filter((c) => c.ed === "natal"),
      xmO = xmL.filter((c) => cnt[c.i]).length;
    $("dash").innerHTML = [
      ...(xmOn()
        ? [["loja", "🎄", "Pacote de Natal", `${xmO} de ${xmL.length} cartas de Natal`, XM.free > 0 ? `🎁 Tens ${XM.free} grátis à espera` : `Só até 6 de janeiro · faltam ${xmLeft()} dias`, 'data-lsx="pk"']]
        : []),
      ...(t1On() || t1Over() ? [t1Tile()] : []),
      ["golpes", "👑", "Velha Guarda", `${vgo} de 6 mestres`, vgr ? `🎁 A carta de ${vgr.nm} está pronta` : vgo >= 6 ? "Todos os mestres na coleção" : "Cartas holográficas com prova", 'data-gsx="equipa"'],
      [
        "golpes",
        "🎯",
        g ? "Próximo golpe" : "Golpes",
        g ? `${g.e} ${g.n}` : "Todos concluídos 🏆",
        g ? (ch ? `${ch}% de sucesso` : "Equipa incompleta") : "Podes repeti-los por dinheiro",
      ],
      ["colecao", "🎴", "Coleção", `${own} de ${N} cartas`, `${D.filter((c) => lvl(c) > 1).length} cartas melhoradas`],
      ["negocios", "🏪", "Negócios", `${nb} de ${BIZ.length} comprados`, `${eur(incAll())}/h · ${eur(Math.floor(pendAll()))} por recolher`],
      ["loja", "🕶️", "Mercado negro", `${off} oferta${off === 1 ? "" : "s"} hoje`, "Cartas raras a pronto"],
      [
        "golpes",
        "🚓",
        "Polícia",
        stars(wanted),
        `🕵️ PJI ${Math.round(POL.pj)}% · ${wanted >= 6 ? "🪖 exército na rua" : `PSI ${Math.round(POL.psi)}% · GNI ${Math.round(POL.gni)}%`}`,
      ],
      ["mapa", "💵", "Dinheiro", `💶 ${eur(euros)} · 💵 ${eur(Math.floor(sujo))}`, `🧺 ${eur(lavAll())} para lavar agora`],
    ]
      .map(
        (x) =>
          (() => {
            const uk = { Negócios: "neg", "Mercado negro": "mn", Dinheiro: "neg", "Velha Guarda": "plan", Polícia: "pol" }[x[2]];
            if (uk && !ulOk(uk)) {
              const u = ulDef()[uk];
              return `<div class="dc lkd" data-ulk="${uk}"><em>🔒</em><span>${esc(x[2])}</span><strong>Por desbloquear</strong><small>${esc(u.how)}</small></div>`;
            }
            return "";
          })() ||
          `<a class="dc" href="#${x[0]}"${x[5] ? " " + x[5] : ""}><em>${x[1]}</em><span>${x[2]}</span><strong>${esc(x[3])}</strong><small>${esc(x[4])}</small></a>`,
      )
      .join("");
    fillLast($("dash"));
  }
  /* ---------- loja e mercado negro ---------- */
  function seedRand(s) {
    let h = 2166136261;
    for (const ch of s) {
      h ^= ch.charCodeAt(0);
      h = Math.imul(h, 16777619);
    }
    return () => {
      h = Math.imul(h ^ (h >>> 15), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      h ^= h >>> 16;
      return (h >>> 0) / 4294967296;
    };
  }
  const MNP = { Comum: 600, Rara: 1800, Épica: 4800, Lendária: 14000 },
    LEG = 15000,
    WL = { Comum: 0, Rara: 0, Épica: 0, Lendária: 10, Mítica: 1.2, Secreta: 0 };
  function offers() {
    const r = seedRand(today() + "mercado"),
      used = new Set(),
      sl = ["Comum", "Rara", "Épica", "Lendária"];
    return sl.map((rr) => {
      /* só cartas normais: nada da Família Venera, nada holográfico, de edição limitada ou da temporada */
      const pool = D.filter((c) => c.r === rr && !c.hx && !c.ed && !c.holo && !c.t1 && !c.pass && !c.gg && c.f !== "V" && !["sec", "trof"].includes(c.kind) && relOk(c) && !used.has(c.i));
      const c = pool[Math.floor(r() * pool.length)];
      used.add(c.i);
      return c;
    });
  }
  function untilMid() {
    const n = new Date(),
      m = new Date(n);
    m.setHours(24, 0, 0, 0);
    const s = Math.floor((m - n) / 1000);
    return `${Math.floor(s / 3600)} h ${String(Math.floor((s % 3600) / 60)).padStart(2, "0")} min`;
  }
  function shop() {
    if (MN.d !== today()) MN = { d: today(), b: [] };
    const o = offers();
    $("mnTimer").textContent = "Novas ofertas daqui a " + untilMid();
    $("mnOffers").innerHTML = o
      .map((c, j) => {
        const sold = MN.b.includes(j),
          p = MNP[c.r];
        return `<div class="mo ${sold ? "sold" : ""}"><div class="mcard">${front(c, "", true)}</div><div class="mi2"><strong>${esc(c.nm)}</strong><small>${esc(c.role)}${foodTxt(c) ? " · 🍽️ " + foodTxt(c) : ""}</small><small>${esc(c.r)} · ${cnt[c.i] ? "já tens " + cnt[c.i] : "🆕 não tens"}</small><button class="bb buy" data-mn="${j}" ${sold || !canPay(p) ? "disabled" : ""}>${sold ? "✅ Comprada" : "💵 " + eur(p)}</button></div></div>`;
      })
      .join("");
    document.querySelectorAll("[data-pk]").forEach((b) => {
      const k = b.dataset.pk;
      limDay();
      b.disabled = k === "gold" ? !PB.g && (euros < GOLD || LIM.gn >= 1) : k === "legend" ? euros < LEG || LIM.ln >= 1 : k === "xmas" ? !xmCan() : !PB.n;
      if (k === "legend") b.textContent = LIM.ln >= 1 ? "✅ Comprado esta semana" : "Abrir · 15 000 €";
    });
    xmUI();
    pbUI();
    const br = 3000 * wanted;
    $("bribeBtn").disabled = !wanted || wanted >= 6 || !canPay(br);
    $("bribeBtn").textContent =
      wanted >= 6 ? "🪖 Ninguém aceita com o exército na rua" : wanted ? `💼 Subornar · ${eur(br)}` : "💼 Ninguém vos procura";
    $("primoBtn").disabled = sujo < 1;
    $("primoBtn").textContent = sujo >= 1 ? `🧺 Lavar ${eur(Math.floor(sujo))} · fica com 35%` : "🧺 Não tens dinheiro sujo";
    $("lawBtn").disabled = POL.pj < 1 || euros < (cnt[BEA] ? 1500 : 2500);
    $("lawBtn").textContent = `⚖️ Advogada · ${eur(cnt[BEA] ? 1500 : 2500)} limpos`;
    $("lawInfo").textContent =
      `Investigação da PJI: ${Math.round(POL.pj)}%. A Dra. Beatriz arquiva 30% das provas.${cnt[BEA] ? " Tens a carta dela: desconto de amiga." : ""}`;
    $("leaveBtn").disabled = wanted < 5 || !canPay(8000);
    let dv = 0,
      dn = 0;
    D.forEach((c) => {
      const k = cnt[c.i] || 0;
      if (k > 1) {
        dv += (k - 1) * SELL[c.r];
        dn += k - 1;
      }
    });
    let dp = 0;
    D.forEach((c) => {
      const k = cnt[c.i] || 0;
      if (k > 1) dp += (k - 1) * (PODUST[c.r] || 0);
    });
    $("sellInfo").textContent = dn
      ? `${dn} repetidas valem ${eur(dv)} ou ✨ ${dp} de pó (tens ${PO}). O pó serve para melhorar qualquer carta. Guarda as repetidas de que precisas.`
      : `Não tens cartas repetidas. Tens ✨ ${PO} de pó.`;
    $("sellBtn").disabled = !dn;
    $("dustBtn").disabled = !dp;
  }
  function buyOffer(j) {
    const c = offers()[j],
      p = MNP[c.r];
    if (MN.b.includes(j) || !canPay(p)) return;
    pay(p);
    cnt[c.i] = (cnt[c.i] || 0) + 1;
    MN.b.push(j);
    save();
    hud();
    album();
    zone();
    golpes();
    ach();
    shop();
    sfx(c.r === "Comum" ? "coin" : c.r);
    toast(`🕶️ Compraste ${c.nm} no mercado negro.`, "ok");
    view(c.i);
  }
  function bribe() {
    const br = 3000 * wanted;
    if (wanted >= 6) {
      toast("🪖 Com o exército na rua, ninguém aceita envelopes. Esconde-te ou foge para Vigo.");
      return;
    }
    if (!wanted || !canPay(br)) return;
    pay(br);
    wanted = 0;
    WT = 0;
    save();
    hud();
    golpes();
    shop();
    ficha();
    sfx("coin");
    toast("💼 A Judiciária esqueceu-se de vocês. Por agora.", "ok");
  }
  /* ---------- escolher a equipa ---------- */
  function teamEdit() {
    const pw = Math.round(H.t.reduce((a, x) => a + score(x.c), 0) / H.t.length);
    return `<div class="slots hs">${H.t.map((x, j) => `<button class="slot2 sw" data-sw="${j}" aria-label="Trocar ${esc(x.c.nm)}"><span class="im">${pic(x.c)}</span><i>${SLN[x.sl]}</i><b>${esc(x.c.nm)}</b></button>`).join("")}</div><p class="hbase">Força da equipa: <b>${pw}</b> · toca numa carta para trocar</p>`;
  }
  function picker(j) {
    const sl = H.t[j].sl,
      used = new Set(H.t.filter((x, k) => k !== j).map((x) => x.c.i)),
      list = D.filter((c) => elig(c, sl) && !used.has(c.i)).sort((a, b) => score(b) - score(a));
    $("hbox").innerHTML =
      `<h2 class="hti">Escolher: ${SLN[sl]}</h2><div class="plist">${list.map((c) => `<button class="pitem ${c.i === H.t[j].c.i ? "on" : ""}" data-pick="${c.i}" data-j="${j}"><span class="im">${pic(c)}</span><span><strong>${esc(c.nm)}</strong><small>${esc(c.r)} · Nível ${lvl(c)}</small></span><b>${Math.round(score(c))}</b></button>`).join("")}</div><button class="hx" data-hback>Voltar</button>`;
  }
  /* ---------- boas-vindas ---------- */
  let wStep = 0;
  function welcome() {
    const S = $("wSlides").children;
    [...S].forEach((s, k) => (s.hidden = k !== wStep));
    $("wDots").innerHTML = [...S].map((s, k) => `<i class="${k === wStep ? "on" : ""}"></i>`).join("");
    $("wNext").textContent = wStep < S.length - 1 ? "Seguinte" : "Começar 🎁";
  }
  /* ---------- eventos de clique ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    const up = t.closest("[data-up]");
    if (up) {
      upgrade(+up.dataset.up);
      return;
    }
    const upp = t.closest("[data-upp]");
    if (upp) {
      upgrade(+upp.dataset.upp, true);
      return;
    }
    const mn = t.closest("[data-mn]");
    if (mn) {
      buyOffer(+mn.dataset.mn);
      return;
    }
    const pk = t.closest("[data-pk]");
    if (pk) {
      const k = pk.dataset.pk;
      if (k === "gold") useGold();
      else if (k === "legend") {
        limDay();
        if (LIM.ln >= 1) {
          toast("🌟 Só dá para comprar 1 Pacote Lendário por semana.");
          return;
        }
        if (euros < LEG) return;
        euros -= LEG;
        LIM.ln++;
        openPack("legend");
      } else if (k === "xmas") xmBuy();
      else useNormal();
      shop();
      return;
    }
    const sw = t.closest("[data-sw]");
    if (sw && H) {
      sfx("click");
      picker(+sw.dataset.sw);
      return;
    }
    const pi = t.closest("[data-pick]");
    if (pi && H) {
      H.t[+pi.dataset.j].c = D[+pi.dataset.pick];
      H.base = chance(H.g, H.t);
      sfx("click");
      hPlan();
      return;
    }
    const hb = t.closest("[data-hback]");
    if (hb && H) {
      hPlan();
      return;
    }
    const gv = t.closest("[data-go]");
    if (gv) {
      go(gv.dataset.go);
      return;
    }
  });
  $("bribeBtn").addEventListener("click", bribe);
  $("wNext").addEventListener("click", () => {
    const n = $("wSlides").children.length;
    if (wStep < n - 1) {
      wStep++;
      welcome();
      sfx("click");
      return;
    }
    try {
      localStorage.setItem("invictaIntro3", "1");
    } catch (e) {}
    $("dWelcome").close();
    if (ST.sp > 0) {
      useNormal();
    } else if (!packs) {
      openPack(true);
    } else {
      euros += 2000;
      save();
      hud();
      toast("🎁 Bónus de boas-vindas: +2000 €", "ok");
    }
  });
  $("wSkip").addEventListener("click", () => {
    try {
      localStorage.setItem("invictaIntro3", "1");
    } catch (e) {}
    $("dWelcome").close();
  });
  $("aq").addEventListener("input", (e) => {
    AQ = e.target.value;
    album();
  });
  $("as").addEventListener("change", (e) => {
    AS = e.target.value;
    album();
  });

  chips();
  stats();
  album();
  golpes();
  zone();
  ach();
  ficha();
  dailyBtn();
  icoFill();
  admBind();
  gpBind();
  admApply();
  sndBtn();
  route();
  try {
    if (!localStorage.getItem("invictaIntro3")) {
      welcome();
      WELQ = true;
    }
  } catch (e) {}
  $("hCol").addEventListener("click", () => collect());
  $("dayBtn").addEventListener("click", daily);
  $("sndBtn").addEventListener("click", () => {
    sndOn = !sndOn;
    try {
      localStorage.setItem("invictaSom", sndOn ? "1" : "0");
    } catch (e) {}
    sndBtn();
    if (sndOn) sfx("coin");
  });
  $("revAll").addEventListener("click", () => {
    [0, 1, 2].forEach((k, j) => setTimeout(() => reveal(k), RM ? 0 : j * 350));
  });
