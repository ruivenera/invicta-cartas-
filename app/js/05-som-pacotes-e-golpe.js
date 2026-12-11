  /* ---------- som ---------- */
  let AC = null,
    acOld = false,
    sndOn = true;
  try {
    sndOn = localStorage.getItem("invictaSom") !== "0";
  } catch (e) {}
  function ac() {
    if (AC && (acOld || AC.state === "closed")) {
      try {
        if (AC.state !== "closed") AC.close();
      } catch (e) {}
      AC = null;
    }
    acOld = false;
    if (!AC) {
      try {
        AC = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        AC = null;
      }
    }
    if (AC && AC.state !== "running") AC.resume().catch(() => {});
    return AC;
  }
  /* no iPhone, o som fica preso quando a app vai para segundo plano: no toque seguinte, o som volta a ligar */
  function acUnlock() {
    if (!sndOn) return;
    const a = ac();
    if (!a) return;
    try {
      const b = a.createBuffer(1, 1, 22050),
        src = a.createBufferSource();
      src.buffer = b;
      src.connect(a.destination);
      src.start(0);
    } catch (e) {}
  }
  ["touchend", "click", "keydown"].forEach((k) =>
    document.addEventListener(
      k,
      () => {
        if (sndOn && (!AC || acOld || AC.state !== "running")) acUnlock();
      },
      { capture: true, passive: true },
    ),
  );
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && AC) acOld = true;
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted && AC) acOld = true;
  });
  function tone(f, d, type, v, w) {
    const a = sndOn && ac();
    if (!a) return;
    const t0 = a.currentTime + (w || 0),
      o = a.createOscillator(),
      g = a.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(f, t0);
    g.gain.setValueAtTime(v || 0.07, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(g).connect(fxOut(a));
    o.start(t0);
    o.stop(t0 + d + 0.03);
  }
  function noise(d, v) {
    const a = sndOn && ac();
    if (!a) return;
    const b = a.createBuffer(1, a.sampleRate * d, a.sampleRate),
      x = b.getChannelData(0);
    for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length);
    const s = a.createBufferSource(),
      g = a.createGain(),
      fl = a.createBiquadFilter();
    fl.type = "highpass";
    fl.frequency.value = 1800;
    s.buffer = b;
    g.gain.value = v || 0.12;
    s.connect(fl).connect(g).connect(fxOut(a));
    s.start();
  }
  const SFX = {
    flip: () => tone(740, 0.07, "triangle", 0.05),
    tear: () => noise(0.28, 0.14),
    Rara: () => [587, 880].forEach((f, k) => tone(f, 0.2, "triangle", 0.06, k * 0.07)),
    Épica: () => [523, 659, 784, 1046].forEach((f, k) => tone(f, 0.25, "triangle", 0.07, k * 0.07)),
    Lendária: () => [392, 523, 659, 784, 1046, 1318].forEach((f, k) => tone(f, 0.35, "triangle", 0.07, k * 0.07)),
    Mítica: () => {
      [523, 659, 784, 1046, 1318, 1568, 2093].forEach((f, k) => tone(f, 0.5, "triangle", 0.07, k * 0.08));
      tone(130, 1.2, "sine", 0.12);
    },
    coin: () => {
      tone(988, 0.08, "square", 0.035);
      tone(1318, 0.22, "square", 0.035, 0.08);
    },
    click: () => tone(1200, 0.04, "square", 0.03),
    lock: () => {
      tone(220, 0.06, "square", 0.06);
      tone(440, 0.12, "triangle", 0.06, 0.05);
    },
    bad: () => {
      tone(180, 0.25, "sawtooth", 0.06);
    },
    alarm: () => {
      for (let k = 0; k < 4; k++) {
        tone(880, 0.18, "square", 0.04, k * 0.36);
        tone(660, 0.18, "square", 0.04, k * 0.36 + 0.18);
      }
    },
    win: () => [523, 659, 784, 1046, 784, 1046].forEach((f, k) => tone(f, 0.28, "triangle", 0.07, k * 0.12)),
    lose: () => [392, 330, 262, 196].forEach((f, k) => tone(f, 0.35, "sawtooth", 0.05, k * 0.18)),
  };
  function sfx(k) {
    try {
      SFX[k] && SFX[k]();
    } catch (e) {}
  }
  function sndBtn() {
    const b = $("sndBtn");
    if (b) {
      b.innerHTML = ico(sndOn ? "som" : "semsom");
      b.setAttribute("aria-label", sndOn ? "Som ligado" : "Som desligado");
      b.setAttribute("aria-pressed", sndOn);
    }
  }
  /* ---------- inclinação 3D e brilho ---------- */
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function tiltSet(el, px, py, on) {
    el.style.setProperty("--ry", ((px - 0.5) * 26).toFixed(1) + "deg");
    el.style.setProperty("--rx", ((0.5 - py) * 22).toFixed(1) + "deg");
    el.style.setProperty("--mx", (px * 100).toFixed(0) + "%");
    el.style.setProperty("--my", (py * 100).toFixed(0) + "%");
    el.style.setProperty("--go", on ? "1" : "0");
  }
  function tiltReset(el) {
    ["--rx", "--ry"].forEach((p) => el.style.setProperty(p, "0deg"));
    el.style.setProperty("--go", "0");
  }
  if (!RM) {
    document.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const c = e.target.closest("#album .card,#fan .card,.zc .card,.bcard .card");
      document.querySelectorAll(".card.tilt").forEach((x) => {
        if (x !== c) {
          x.classList.remove("tilt");
          tiltReset(x);
        }
      });
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.classList.add("tilt");
      tiltSet(c, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, true);
    });
    const fl = document.querySelector("#dView .flip");
    fl.addEventListener("pointermove", (e) => {
      const r = fl.getBoundingClientRect();
      tiltSet(
        $("fi"),
        Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)),
        Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)),
        true,
      );
    });
    fl.addEventListener("pointerleave", () => tiltReset($("fi")));
    fl.addEventListener("pointerup", (e) => {
      if (e.pointerType !== "mouse") setTimeout(() => tiltReset($("fi")), 600);
    });
  }
  /* ---------- abertura de pacotes ---------- */
  const LOGO = `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#141a3a" stroke="#ffd38a" stroke-width="3"/><path d="M12 44C16 24 48 24 52 44" fill="none" stroke="#ffd38a" stroke-width="3.2"/><path d="M10 44h44M18 44v-8M24 44v-12M32 44v-14M40 44v-12M46 44v-8" stroke="#ffd38a" stroke-width="2"/><path d="M32 10l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8Z" fill="#ff5d7a"/><path d="M12 50q20 6 40 0" stroke="#2f8fb0" stroke-width="3" fill="none"/></svg>`;
  const cardBack = () =>
    `<div class="cback${CS.bk ? " bk-" + CS.bk : ""}"><div class="cbi">${LOGO}<b>INVICTA</b><small>Cartas Colecionáveis</small></div></div>`;
  let PK = null;
  function packStage(got, gold) {
    PK = { got, gold, rev: [false, false, false] };
    $("pT").textContent = gold ? "🏆 Pacote Dourado" : "🎴 Pacote Invicta";
    $("pack").innerHTML =
      `<button class="foil ${gold ? "gold" : ""}" id="foil" aria-label="Abrir pacote"><span class="ftop"></span><span class="ftear"><i></i><s>👆</s></span><span class="fbody">${LOGO}<b>INVICTA</b><small>3 cartas · Série 1</small><em>Desliza o dedo no topo para rasgar</em></span></button>`;
    $("again").hidden = true;
    $("revAll").hidden = true;
    $("packClose").hidden = true;
    $("foil").addEventListener("click", tear, { once: true });
  }
  function tear() {
    if (!$("foil") || PK.torn) return;
    PK.torn = 1;
    sfx("tear");
    hapt("medio");
    pkOrd();
    $("foil").classList.add("torn");
    setTimeout(
      () => {
        $("pack").innerHTML = PK.got
          .map(
            (c, k) =>
              `<div class="slot ${pkPrev(c)}"><div class="f3" data-k="${k}" role="button" tabindex="0" aria-label="Revelar carta ${k + 1}"><div class="f3i"><div class="f3b">${cardBack()}</div><div class="f3f">${front(c)}</div></div></div><span class="new" id="nw${k}"></span></div>`,
          )
          .join("");
        $("revAll").hidden = false;
      },
      RM ? 0 : 420,
    );
  }
  function reveal(k) {
    if (!PK || PK.rev[k]) return;
    PK.rev[k] = true;
    const c = PK.got[k],
      b = document.querySelector(`.f3[data-k="${k}"]`);
    b.classList.add("on", "fx-" + c.r);
    b.closest(".slot").classList.add("fx-" + c.r);
    const wl = wlHas(c.i);
    $("nw" + k).textContent = (PK.shy && PK.shy[k] ? "✨ Brilhante! " : "") + (wl ? "⭐ Da tua lista! " : "") + (PK.isNew[k] ? "🆕 Nova!" : "Repetida");
    if (wl) {
      ST.wl = (ST.wl || []).filter((x) => x !== c.i);
      confetti(false);
    }
    b.closest(".slot").classList.remove("pv-e", "pv-l", "pv-m");
    hapt(c.r === "Mítica" || c.r === "Lendária" ? "forte" : c.r === "Épica" ? "medio" : "leve");
    if (PK.shy && PK.shy[k]) {
      b.closest(".slot").classList.add("shy");
      confetti(false);
    }
    sfx(c.r === "Comum" ? "flip" : c.r);
    if (c.r === "Lendária" || c.r === "Mítica") confetti(c.r === "Mítica");
    if (c.r === "Mítica") {
      $("pT").textContent = "✨ Saiu uma Mítica! ✨";
      flash();
    }
    if (PK.rev.every(Boolean)) {
      $("revAll").hidden = true;
      $("again").hidden = PK.xm ? !xmCan() : PB.n < 1;
      $("again").textContent = PK.xm ? (XM.free > 0 ? `🎁 Abrir outro de Natal (${XM.free})` : `🎄 Abrir outro · ${eur(XMP)}`) : "🎴 Abrir outro (" + PB.n + ")";
      $("packClose").hidden = false;
    }
  }
  function confetti(big) {
    if (RM) return;
    const box = $("dPack"),
      cols = big ? ["#ff3cac", "#784ba0", "#2b86c5", "#00e0a0", "#ffd200"] : ["#ffd200", "#ffe38a", "#b98a1c", "#fff"];
    for (let k = 0; k < (big ? 90 : 50); k++) {
      const d = document.createElement("i");
      d.className = "cf";
      d.style.cssText = `left:${50 + (Math.random() - 0.5) * 20}%;top:45%;background:${cols[k % cols.length]};--dx:${((Math.random() - 0.5) * 120).toFixed(0)}vw;--dy:${(-30 - Math.random() * 60).toFixed(0)}vh;--r:${(Math.random() * 720).toFixed(0)}deg;animation-delay:${(Math.random() * 0.15).toFixed(2)}s`;
      box.appendChild(d);
      setTimeout(() => d.remove(), 2200);
    }
  }
  function flash() {
    if (RM) return;
    const d = document.createElement("div");
    d.className = "flash";
    $("dPack").appendChild(d);
    setTimeout(() => d.remove(), 900);
  }
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest(".f3:not(.on)");
      if (b) {
        e.stopPropagation();
        reveal(+b.dataset.k);
      }
    },
    true,
  );
  document.addEventListener("keydown", (e) => {
    const b = e.target.closest && e.target.closest(".f3:not(.on)");
    if (b && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      reveal(+b.dataset.k);
    }
  });
  /* ---------- ficha criminal e níveis ---------- */
  const RANKS = [
    [0, "Carteirista"],
    [500, "Batedor"],
    [1500, "Assaltante"],
    [3500, "Profissional"],
    [7000, "Mestre do Cofre"],
    [12000, "Lenda da Invicta"],
    [18000, "Padrinho da Ribeira"],
    [26000, "Barão do Douro"],
    [36000, "Dono da Invicta"],
    [50000, "Mito do Norte"],
    [70000, "Imortal da Invicta"],
  ];
  function rank() {
    let k = 0;
    RANKS.forEach((r, i) => {
      if (ST.rep >= r[0]) k = i;
    });
    return k;
  }
  function ficha() {
    const k = rank(),
      nx = RANKS[k + 1],
      pr = nx ? Math.round(((ST.rep - RANKS[k][0]) / (nx[0] - RANKS[k][0])) * 100) : 100,
      rate = ST.att ? Math.round((ST.win / ST.att) * 100) : 0,
      rw = 25000 + ST.rep * 8 + ST.loot * 0.1;
    $("fRank").textContent = RANKS[k][1];
    fichaPoster();
    const rks = document.querySelector(".ficha .ranks");
    if (rks && rks.children.length !== RANKS.length) rks.innerHTML = RANKS.map((r, q) => `<span data-rk="${q}">${esc(r[1])}</span>`).join("");
    document.querySelectorAll("[data-rk]").forEach((s) => s.classList.toggle("on", +s.dataset.rk <= k));
    $("fNext").textContent = nx
      ? `${ST.rep.toLocaleString("pt-PT")} / ${nx[0].toLocaleString("pt-PT")} de reputação para ${nx[1]}`
      : "Nível máximo atingido";
    $("fBar").style.width = pr + "%";
    $("fReward").textContent = eur(Math.round(rw / 100) * 100);
    $("fStars").textContent = stars(wanted);
    $("fStats").innerHTML = [
      ["🎯", "Golpes tentados", ST.att],
      ["✅", "Golpes bem-sucedidos", ST.win],
      ["📈", "Taxa de sucesso", rate + "%"],
      ["💰", "Total roubado", eur(ST.loot)],
      ["🏆", "Maior golpe", eur(ST.best)],
      ["🔓", "Cofres perfeitos", ST.perfect || 0],
      ["🎴", "Pacotes abertos", packs],
      ["🗓️", "Dias seguidos", DY.s || 0],
    ]
      .map((x) => `<div><em>${x[0]}</em><b>${typeof x[2] === "number" ? x[2].toLocaleString("pt-PT") : x[2]}</b><span>${x[1]}</span></div>`)
      .join("");
  }
  /* ---------- prémio diário ---------- */
  const today = () => {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };
  const yest = () => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };
  function dailyBtn() {
    const b = $("dayBtn"),
      f1 = dyFirst(),
      ok = DY.d !== today() && !f1;
    b.disabled = !ok;
    b.textContent = ok ? "🎁 Prémio diário" : f1 ? "🎁 Amanhã: Dourado" : "🎁 Volta amanhã";
  }
  function daily() {
    if (DY.d === today()) return;
    if (dyFirst()) {
      note("O primeiro prémio diário chega amanhã: 1 Pacote Dourado. A partir daí há dinheiro todos os dias e um pacote grátis de 3 em 3 dias.");
      return;
    }
    let salvo = false;
    if (DY.d === yest()) DY.s = (DY.s || 0) + 1;
    else if (DY.d === dyAnte() && dyGrace()) {
      DY.s = (DY.s || 0) + 1;
      DY.gr = today();
      salvo = true;
    } else DY.s = 1;
    DY.d = today();
    const v = 250 * Math.min(DY.s, 7);
    euros += v;
    if (ST.ini && !ST.g1 && dkey(new Date(ST.ini)) !== today()) {
      ST.g1 = 1;
      DY.p = today();
      PB.g = (PB.g || 0) + 1;
      save();
      hud();
      dailyBtn();
      todayUI();
      note(`Voltaste! Ganhaste 1 Pacote Dourado e +${eur(v)}. O pacote grátis passa a chegar de 3 em 3 dias.`);
      sfx("Lendária");
      return;
    }
    const pk = dyPackOk();
    if (pk) {
      DY.p = today();
      PB.n++;
    }
    save();
    hud();
    dailyBtn();
    todayUI();
    sfx("coin");
    if (pk) useNormal();
    dyShow(v, pk, salvo);
  }
  /* ---------- golpe jogável: seis fases, minijogos e animação ---------- */
  const APP = {
    stealth: {
      n: "🤫 Silencioso",
      d: "Câmaras mais lentas. Se correr bem, não ganhas estrelas.",
      idx: { p: 0, myth: 0, car: 2, gun: 2, gear: 1 },
      st: 0,
      loot: 1,
    },
    fast: {
      n: "⚡ Rápido",
      d: "Entrada mais curta e melhor fuga. Ganhas uma estrela se correr bem.",
      idx: { p: 2, myth: 2, car: 0, gun: 1, gear: 2 },
      st: 1,
      loot: 1,
    },
    force: {
      n: "💪 À bruta",
      d: "Mais 25% de lucro, mas câmaras mais rápidas e duas estrelas.",
      idx: { p: 1, myth: 1, car: 1, gun: 0, gear: 0 },
      st: 2,
      loot: 1.25,
    },
  };
  let H = null,
    dial = null,
    cam = null,
    hk = null;
  const later = (fn, ms) => {
    const id = H && H.id;
    setTimeout(() => {
      if (H && H.id === id && !H.done && $("dHeist").open) fn();
    }, ms);
  };
  function appMod(a) {
    const id = APP[a].idx,
      v = H.t.map((x) => est(x.c)[id[x.sl]]),
      avg = v.reduce((s, y) => s + y, 0) / v.length;
    return Math.max(-12, Math.min(12, Math.round((avg - 6) * 3)));
  }
  const STEPS = [
    ["📋", "Plano"],
    ["🕶️", "Entrada"],
    ["💻", "Alarme"],
    ["🔓", "Cofre"],
    ["⚠️", "Imprevisto"],
    ["🚗", "Fuga"],
  ];
  const crewOf = () => H.t.filter((x) => x.c && (x.sl === "p" || x.sl === "myth"));
  function bestOf(idx) {
    let b = null;
    crewOf().forEach((x) => {
      const v = est(x.c)[idx];
      if (!b || v > b.v) b = { v, c: x.c };
    });
    return b || { v: 5, c: H.t[0].c };
  }
  const carOf = () => (H.t.find((x) => x.sl === "car") || {}).c;
  function finalChance() {
    const al = Math.min(20, Math.round(H.alert / 5));
    return Math.round(Math.max(5, Math.min(95, H.base + H.mod + H.ib + H.hb + H.lb + H.eb + H.rb + H.ev + (H.sb || 0) + (H.tb || 0) - al)));
  }
  function startHeist(k) {
    if (PR.on) {
      toast("⛓️ A Família está presa em Custoias. Foge ou cumpre a pena primeiro.");
      prOpen();
      return;
    }
    const rep = !!done[GO[k].id];
    if (hxLeft(rep) > 0) {
      hxBlock(rep);
      return;
    }
    const g = GO[k],
      pt = planTeam(g),
      t = pt || team(g),
      base = chance(g, t);
    if (!base) return;
    sfx("click");
    H = {
      id: Date.now() + Math.random(),
      k,
      g,
      t,
      base,
      app: null,
      mod: 0,
      lk: 0,
      locks: g.id === "g6" ? 3 : k >= 3 ? 2 : 1,
      lb: 0,
      ib: 0,
      hb: 0,
      eb: 0,
      rb: 0,
      alert: 0,
      ev: evBonus(g),
      perfect: 0,
      clean: true,
      quick: false,
      log: [],
      fk: 0,
    };
    H.pl = pt ? PLN[g.id] : null;
    H.rep = rep;
    H.sb = specB(t);
    H.tac = pt ? tacB(g, PLN[g.id], t) : null;
    H.tb = H.tac ? H.tac.b : 0;
    if (H.tac) H.alert += H.tac.al;
    if (pqNow().z === g.pl) H.alert += 10;
    H.alert = Math.max(0, H.alert - 5 * ((BS.lv || {}).rad || 0));
    H.lm = (H.tac && H.tac.lm) || 1;
    H.am = Math.random() < 0.5 ? "fios" : "codigo";
    H.vm = Array.from({ length: H.locks }, () => (Math.random() < 0.5 ? "combo" : "dial"));
    if (vgIn("António Júlio Soares")) H.alert = Math.max(0, H.alert - 10);
    if (pt && vgIn("Sónia Soares")) H.tb += 3;
    if (pt) ST.plans = (ST.plans || 0) + 1;
    if (bondsIn(t).filter((b) => b.v > 0).length >= 3) ST.bond3 = 1;
    hIntro();
    $("dHeist").showModal();
  }
  const teamStrip = () =>
    `<div class="slots hs">${H.t.map((x) => `<div class="slot2"><span class="im">${pic(x.c)}</span><b>${esc(x.c.nm)}</b></div>`).join("")}</div>`;
  const hHead = (ph) =>
    `<div class="hsteps">${STEPS.map(([e, s], i) => `<span class="${i < ph ? "done" : i === ph ? "on" : ""}"><em>${e}</em><small>${s}</small></span>`).join("")}</div><div class="hmeta"><h2 class="hti">${H.g.e} ${esc(H.g.n)}</h2>${ph > 0 && ph < 5 ? `<button class="hab" data-habandon aria-label="Abandonar o golpe">🏳️</button>` : ""}${ph > 0 ? `<div class="hlive"><span>Hipótese</span><b>${finalChance()}%</b></div>` : ""}</div>${ph > 0 ? `<div class="halert ${H.alert >= 60 ? "hot" : ""}"><span>🚨 Alerta</span><i><b style="width:${Math.min(100, H.alert)}%"></b></i></div>` : ""}`;
  function vanSVG() {
    return `<rect x="0" y="-25" width="60" height="19" rx="5" fill="#f3d9b1"/><rect x="2" y="-15" width="56" height="5" fill="#c0392b"/><path d="M40-25h12q6 0 8 8v2H40Z" fill="#bfe3ff"/><circle cx="14" cy="-5" r="5.5" fill="#111"/><circle cx="48" cy="-5" r="5.5" fill="#111"/><circle cx="14" cy="-5" r="2" fill="#888"/><circle cx="48" cy="-5" r="2" fill="#888"/>`;
  }
  function copSVG(ag) {
    ag = ag || "psi";
    if (ag === "army") return `<g transform="translate(27 0) scale(.62)">${tankSVG()}</g>`;
    const C = { psi: ["#f4f6f9", "#1f4e9c"], gni: ["#f4f6f9", "#2e6b3f"], pji: ["#2b2d42", "#3a3f4b"] }[ag] || ["#f4f6f9", "#1f4e9c"];
    return `<rect x="0" y="-21" width="54" height="16" rx="5" fill="${C[0]}"/><rect x="0" y="-12" width="54" height="4" fill="${C[1]}"/><path d="M14-21l4-8h18l5 8Z" fill="#bfe3ff"/>${ag === "pji" ? `<rect class="lb2" x="30" y="-26" width="6" height="3" rx="1"/>` : `<rect class="lr" x="20" y="-33" width="7" height="4" rx="1"/><rect class="lb2" x="28" y="-33" width="7" height="4" rx="1"/><text x="27" y="-14.2" text-anchor="middle" font-size="5.2" font-weight="700" font-family="Inter,sans-serif" fill="${C[1]}">${POLF[ag].n}</text>`}<circle cx="12" cy="-4" r="5" fill="#111"/><circle cx="42" cy="-4" r="5" fill="#111"/>`;
  }
  function sceneSVG(mode) {
    const u = "hs" + uid++,
      g = H.g;
    const win = [...Array(18)]
      .map(
        (_, k) =>
          `<rect class="wd" x="${140 + (k % 6) * 14}" y="${94 + Math.floor(k / 6) * 13}" width="8" height="8" fill="#ffd38a" style="animation-delay:${((k * 0.37) % 3).toFixed(2)}s"/>`,
      )
      .join("");
    let s = `<svg class="scn ${mode}" viewBox="0 0 360 170" aria-hidden="true"><defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a1f"/><stop offset="1" stop-color="#3a2a63"/></linearGradient></defs><rect width="360" height="170" fill="url(#${u})"/><circle cx="306" cy="32" r="15" fill="#f4f1de"/><circle cx="312" cy="27" r="13" fill="#0d1130" opacity=".9"/>${[...Array(22)].map((_, k) => `<circle cx="${(rnd(k * 3 + 7) * 360).toFixed(0)}" cy="${(rnd(k * 5 + 1) * 80).toFixed(0)}" r="${(rnd(k) + 0.4).toFixed(1)}" fill="#fff" opacity=".6"/>`).join("")}<path class="spot" d="M40 170L0 0H60Z" fill="#fff6c2" opacity=".07"/><g fill="#0d1230"><path d="M0 150V96h22V80h14v70ZM40 150V110h20V70l10-10 10 10v80ZM250 150V88h18V64h8v86ZM282 150V100h30v-12h12v62ZM330 150V84h30v66Z"/></g><path d="M126 86L180 56L234 86Z" fill="#26305a"/><rect x="132" y="86" width="96" height="64" fill="#1c2346" stroke="#2e3a6b"/>${win}<rect x="156" y="66" width="48" height="16" rx="4" fill="#ffd38a"/><text x="180" y="79" text-anchor="middle" font-size="12">${g.e}</text><rect x="171" y="128" width="18" height="22" fill="#0b0d18"/><rect y="150" width="360" height="20" fill="#151a2c"/><path d="M0 160H360" stroke="#f2c94c" stroke-dasharray="12 12" stroke-width="2" opacity=".6"/>`;
    if (mode === "intro")
      s += `<g class="crewsil">${crewOf()
        .map(
          (x, k) =>
            `<g transform="translate(${84 + k * 16} 150)"><circle cy="-23" r="5" fill="#05060d"/><path d="M-6-18h12l2 18h-16Z" fill="#05060d"/></g>`,
        )
        .join("")}</g>`;
    if (mode === "win")
      s += `<g class="van">${vanSVG()}</g>${[...Array(9)].map((_, k) => `<text class="note" x="${150 + k * 11}" y="140" font-size="12" style="animation-delay:${(k * 0.14).toFixed(2)}s">💶</text>`).join("")}`;
    if (mode === "lose")
      s += `<g transform="translate(70 152)">${copSVG(g.ag)}</g><g transform="translate(236 152)">${copSVG(g.pj ? "pji" : g.ag)}</g><rect class="siren" width="360" height="170"/>`;
    return s + `</svg>`;
  }
  function chaseSVG(nc) {
    const bld = [...Array(8)]
      .map((_, k) => {
        const h = (30 + rnd(k * 7 + 3) * 40).toFixed(0);
        return `<rect x="${k * 60}" y="${76 - h}" width="44" height="${h}" fill="#151b38"/>${[0, 1, 2].map((j) => `<rect x="${k * 60 + 8 + j * 12}" y="${84 - h}" width="6" height="6" fill="#ffd38a" opacity=".5"/>`).join("")}`;
      })
      .join("");
    return `<svg class="chase" id="chase" viewBox="0 0 360 120" aria-hidden="true"><rect width="360" height="120" fill="#0b0f26"/><g class="bg">${bld}</g><rect y="76" width="360" height="44" fill="#22273a"/><g class="ln">${[...Array(12)].map((_, k) => `<rect x="${k * 40}" y="97" width="22" height="3" fill="#f2c94c" opacity=".7"/>`).join("")}</g>${chaseCars(
      nc,
    )
      .map((ag, k) => `<g transform="translate(${14 + k * 42} ${k % 2 ? 114 : 106})"><g class="cp">${copSVG(ag)}</g></g>`)
      .join(
        "",
      )}${wanted >= 6 || H.g.army ? `<g class="heli" transform="translate(110 26)">${heliSVG()}</g>` : ""}<g transform="translate(196 110)"><g class="you">${vanSVG()}</g></g><rect class="siren" width="360" height="120"/></svg>`;
  }
  function hIntro() {
    const g = H.g,
      lab = (x) => {
        if (x.sl === "p" || x.sl === "myth") return SLN[x.sl];
        const o = typeof owner === "function" ? owner(x.c.i) : null;
        return o && crewOf().some((y) => y.c.i === o.i) ? `🎒 ${o.nk}` : SLN[x.sl];
      };
    $("hbox").innerHTML =
      `<div class="cine"><div class="lbx t"></div>${sceneSVG("intro")}<div class="lbx b"></div><div class="ctit"><small>🎬 ${esc(g.pl)} · Dificuldade ${g.diff}</small><strong>${g.e} ${esc(g.n)}</strong></div></div><div class="crew">${H.t.map((x, j) => `<div class="cm" style="animation-delay:${(0.3 + j * 0.15).toFixed(2)}s"><span class="im">${pic(x.c)}</span><b>${esc(x.c.nm)}</b><i>${esc(lab(x))}</i></div>`).join("")}</div>${bossMsg(g)}${bondTalk(H.t)}<p class="hp">${esc(g.intro)}</p>${polLine(g)}<div class="hrow"><button class="hgo" data-hs="plan">📋 Preparar o plano</button>${done[g.id] ? `<button class="hx2" data-hquick>⏩ Execução rápida<small>sem minijogos · 70% do lucro</small></button>` : ""}</div><button class="hx" data-hclose>Cancelar</button>`;
    sfx("Rara");
  }
  function hPlan() {
    if (H.pl && H.tac) {
      hPlanP();
      return;
    }
    $("hbox").innerHTML =
      hHead(0) +
      `<p class="hp">Escolhe a equipa e a forma de entrar. A abordagem muda os minijogos que vêm a seguir.</p>${teamEdit()}<h3 class="hq">Como querem entrar?</h3><div class="apps">${Object.entries(
        APP,
      )
        .map(([k, a]) => {
          const m = appMod(k);
          return `<button class="app" data-app="${k}"><strong>${a.n}</strong><span>${a.d}</span><b class="${m >= 0 ? "pos" : "neg"}">${m >= 0 ? "+" : ""}${m}%</b></button>`;
        })
        .join(
          "",
        )}</div><p class="hbase">Probabilidade base: <b>${H.base}%</b>${H.ev ? ` · Bónus: <b class="pos">+${H.ev}%</b>` : ""}</p><button class="hx" data-hclose>Cancelar</button>`;
  }
  /* fase 1: câmaras */
  function hInfil() {
    hxCommit();
    const g = H.g,
      n = H.app === "fast" ? 2 : 3,
      T =
        Math.max(1.25, 2.9 - g.diff * 0.013) *
        (H.app === "stealth" ? 1.3 : H.app === "force" ? 0.85 : 1) *
        (1 + 0.08 * spLv("vigia") + 0.05 * spLv("disfarce")),
      xs = n === 3 ? [36, 112, 190, 268] : [36, 150, 268];
    cam = { i: 0, n, xs, T, t0: performance.now(), run: true, busy: false, th: 0, ok: 0 };
    $("hbox").innerHTML =
      hHead(1) +
      `<p class="hp">Atravessa o corredor sem que a câmara te veja. Carrega em “Avançar” quando o feixe estiver longe da próxima marca.</p><svg class="cor" id="cor" viewBox="0 0 320 170" role="img" aria-label="Corredor com uma câmara de vigilância"><rect width="320" height="170" fill="#121729"/><rect width="320" height="18" fill="#0b0f1e"/><g stroke="#1c2340" stroke-width="2">${[60, 120, 180, 240, 300].map((x) => `<path d="M${x} 18V140"/>`).join("")}</g><path d="M0 140H320V170H0Z" fill="#1d2440"/><path id="cone" d="M160 22L160 140Z" fill="#ffe066" opacity=".26"/>${xs
        .slice(1)
        .map(
          (x, k) =>
            `<g class="mk" id="mk${k + 1}"><ellipse cx="${x}" cy="148" rx="13" ry="4" fill="none" stroke="#7dffb5" stroke-dasharray="3 3"/></g>`,
        )
        .join(
          "",
        )}<rect x="298" y="70" width="20" height="70" fill="#6b4f2a"/><circle cx="302" cy="106" r="2" fill="#f2c14e"/><rect x="151" y="6" width="18" height="12" rx="3" fill="#8a93a8"/><circle class="rec" cx="160" cy="22" r="4" fill="#ff5d7a"/><g id="thief" style="transform:translate(${xs[0]}px,140px)"><circle cy="-36" r="7" fill="#05060d"/><path d="M-8-29h16l3 22h-7l-2 7h-4l-2-7h-7Z" fill="#05060d"/><path d="M-5-38h10" stroke="#ff5d7a" stroke-width="2"/></g></svg><div class="vres" id="cres" aria-live="polite">Marca 1 de ${n}</div><button class="hgo" id="cGo">🕶️ Avançar</button>`;
    const cone = $("cone"),
      r = (a) => (160 + 118 * Math.tan((a * Math.PI) / 180)).toFixed(1),
      tick = (now) => {
        if (!cam || !cam.run) return;
        const th = 52 * Math.sin(((now - cam.t0) / 1000 / cam.T) * 2 * Math.PI);
        cam.th = th;
        cone.setAttribute("d", `M160 22L${r(th - 13)} 140L${r(th + 13)} 140Z`);
        requestAnimationFrame(tick);
      };
    requestAnimationFrame(tick);
    $("cGo").addEventListener("click", camStep);
  }
  function camStep() {
    if (!cam || cam.busy || cam.i >= cam.n) return;
    cam.busy = true;
    const x = cam.xs[cam.i + 1],
      ang = (Math.atan((x - 160) / 118) * 180) / Math.PI,
      seen = Math.abs(ang - cam.th) < 15;
    $("thief").style.transform = `translate(${x}px,140px)`;
    cam.i++;
    const res = $("cres");
    if (seen) {
      H.ib -= 6;
      H.alert += 25;
      H.clean = false;
      res.textContent = "🚨 A câmara apanhou-te! −6% e o alerta subiu.";
      res.className = "vres neg";
      sfx("alarm");
      $("cor").classList.add("caught");
      setTimeout(() => {
        const c = $("cor");
        if (c) c.classList.remove("caught");
      }, 700);
    } else {
      H.ib += 4;
      cam.ok++;
      res.textContent = "✅ Passaste sem ser visto. +4%";
      res.className = "vres pos";
      sfx("click");
    }
    const m = $("mk" + cam.i);
    if (m) m.classList.add(seen ? "bad" : "ok");
    if (cam.i >= cam.n) {
      cam.run = false;
      $("cGo").disabled = true;
      H.log.push(`🕶️ Entrada: ${cam.ok} de ${cam.n} marcas sem ser visto`);
      later(hHack, 1150);
    } else
      setTimeout(() => {
        if (cam) cam.busy = false;
      }, 650);
  }
  /* fase 2: alarme */
  const PADC = ["#e63946", "#2e86de", "#2bb673", "#f1c40f"],
    PADF = [330, 392, 494, 587],
    PADS = ["▲", "●", "■", "◆"];
  function hHack() {
    if (H.am === "fios") return hWires();
    const tech = Math.max(0, ...H.t.filter((x) => x.sl === "gear" && x.c).map((x) => est(x.c)[2]));
    let len = Math.max(2, 3 + Math.floor(H.g.diff / 40) - Math.floor(spLv("hacker") / 2));
    if (tech >= 9) len = Math.max(3, len - 1);
    const seq = Array.from({ length: len }, () => Math.floor(Math.random() * 4));
    hk = { seq, i: 0, on: false };
    $("hbox").innerHTML =
      hHead(2) +
      `<p class="hp">O alarme pede um código. Memoriza a sequência de luzes e repete-a.${tech >= 9 ? " O equipamento de hacker encurtou o código." : ""}</p><div class="pads">${PADC.map((c, k) => `<button class="pad" data-pad="${k}" style="--pc:${c}" disabled aria-label="Botão ${k + 1}">${PADS[k]}</button>`).join("")}</div><div class="kdots">${seq.map(() => "<i></i>").join("")}</div><div class="vres" id="kres" aria-live="polite">A mostrar o código…</div>`;
    const gap = RM ? 900 : 720,
      me = hk;
    seq.forEach((k, j) =>
      setTimeout(
        () => {
          if (hk === me) padLit(k);
        },
        700 + j * gap,
      ),
    );
    setTimeout(
      () => {
        if (hk !== me) return;
        hk.on = true;
        document.querySelectorAll(".pad").forEach((b) => (b.disabled = false));
        $("kres").textContent = `A tua vez: 0 de ${len}`;
      },
      700 + len * gap,
    );
  }
  function padLit(k) {
    const b = document.querySelector(`.pad[data-pad="${k}"]`);
    if (!b) return;
    b.classList.add("lit");
    tone(PADF[k], 0.3, "square", 0.04);
    setTimeout(() => b.classList.remove("lit"), 380);
  }
  function padPress(k) {
    if (!hk || !hk.on) return;
    padLit(k);
    const pads = () => document.querySelectorAll(".pad").forEach((b) => (b.disabled = true));
    if (hk.seq[hk.i] === k) {
      hk.i++;
      const d = document.querySelectorAll(".kdots i")[hk.i - 1];
      if (d) d.className = "ok";
      $("kres").textContent = `A tua vez: ${hk.i} de ${hk.seq.length}`;
      if (hk.i === hk.seq.length) {
        hk.on = false;
        pads();
        H.hb += 8;
        $("kres").textContent = "💻 Alarme desligado! +8%";
        $("kres").className = "vres pos";
        sfx("lock");
        H.log.push("💻 Alarme: desligado à primeira");
        later(hVault, 1100);
      }
    } else {
      hk.on = false;
      pads();
      H.hb -= 5;
      H.alert += 20;
      H.clean = false;
      $("kres").textContent = "❌ Código errado! O alarme ficou em modo silencioso. −5%";
      $("kres").className = "vres neg";
      sfx("bad");
      H.log.push("💻 Alarme: código errado, ficou em modo silencioso");
      later(hVault, 1400);
    }
  }
  /* fase 3: cofre */
  function hVault() {
    hk = null;
    if (H.vm && H.vm[H.lk] === "combo") return hCombo();
    const g = H.g,
      tech = Math.max(0, ...H.t.filter((x) => x.sl === "gear" && x.c).map((x) => est(x.c)[2]));
    const arc = Math.max(22, Math.min(84, 72 - g.diff * 0.5 + tech * 1.5 + spLv("cofre") * 5)) + (vgIn("Alessandra Fidalgo") ? 12 : 0),
      start = 40 + Math.random() * 260,
      speed = (150 + g.diff * 2.2) * (H.lk * 0.15 + 1) * (1 - 0.05 * spLv("cofre"));
    dial = { arc, start, speed, ang: 0, t0: performance.now(), run: true };
    const R = 80,
      cx = 100,
      cy = 100,
      pt = (a) => [cx + R * Math.cos(((a - 90) * Math.PI) / 180), cy + R * Math.sin(((a - 90) * Math.PI) / 180)],
      arcP = (a0, a1) => {
        const [p, q] = pt(a0),
          [r, s] = pt(a1);
        return `M${p.toFixed(1)} ${q.toFixed(1)}A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${r.toFixed(1)} ${s.toFixed(1)}`;
      };
    $("hbox").innerHTML =
      hHead(3) +
      `<p class="hp">Fechadura ${H.lk + 1} de ${H.locks}. Carrega em “Parar” quando o ponteiro estiver na zona verde.</p><div class="vault"><svg viewBox="0 0 200 200" id="vdial"><circle cx="100" cy="100" r="96" fill="#20263a" stroke="#8a93a8" stroke-width="4"/><circle cx="100" cy="100" r="80" fill="none" stroke="#343c55" stroke-width="16"/><path d="${arcP(start - 12, start + arc + 12)}" stroke="#f2c94c" stroke-width="16" fill="none"/><path d="${arcP(start, start + arc)}" stroke="#2bb673" stroke-width="16" fill="none"/><path d="${arcP(start + arc / 3, start + (arc * 2) / 3)}" stroke="#7dffb5" stroke-width="16" fill="none"/>${Array.from({ length: 36 }, (_, k) => `<path d="M100 8v${k % 3 ? 6 : 12}" stroke="#8a93a8" stroke-width="2" transform="rotate(${k * 10} 100 100)"/>`).join("")}<g id="needle"><path d="M100 100L100 22" stroke="#ff5d7a" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="12" fill="#e6e9f2"/><circle cx="100" cy="100" r="5" fill="#20263a"/></g></svg><div class="vres" id="vres" aria-live="polite"></div></div><button class="hgo" id="vStop">🔓 Parar</button>`;
    const tick = (now) => {
      if (!dial || !dial.run) return;
      dial.ang = (((now - dial.t0) / 1000) * dial.speed) % 360;
      const n = $("needle");
      if (n) n.setAttribute("transform", `rotate(${dial.ang.toFixed(1)} 100 100)`);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    $("vStop").addEventListener("click", stopDial);
    $("vdial").addEventListener("click", stopDial);
  }
  function stopDial() {
    if (!dial || !dial.run) return;
    dial.run = false;
    const d = (((dial.ang - dial.start) % 360) + 360) % 360;
    let v, m;
    if (d >= dial.arc / 3 && d <= (dial.arc * 2) / 3) {
      v = 12;
      m = "🔓 Perfeito! +12%";
      H.perfect++;
      sfx("lock");
    } else if (d <= dial.arc) {
      v = 8;
      m = "🔓 Aberta! +8%";
      sfx("lock");
    } else if (d >= 360 - 12 || d <= dial.arc + 12) {
      v = 3;
      m = "😬 Por pouco... +3%";
      sfx("click");
    } else {
      v = -6;
      m = "🚨 Disparou um alarme! −6%";
      H.alert += 15;
      H.clean = false;
      sfx("alarm");
    }
    H.lb += v;
    $("vres").textContent = m;
    $("vres").className = "vres " + (v > 0 ? "pos" : "neg");
    $("vStop").disabled = true;
    H.lk++;
    later(() => {
      if (H.lk < H.locks) hVault();
      else {
        H.log.push(
          `🔓 Cofre: ${H.locks} fechadura${H.locks > 1 ? "s" : ""}, ${H.perfect} perfeita${H.perfect === 1 ? "" : "s"} (${H.lb >= 0 ? "+" : ""}${H.lb}%)`,
        );
        hEvent();
      }
    }, 1100);
  }
  /* fase 4: imprevisto */
  const HEV = [
    {
      e: "🛡️",
      t: "Um segurança aparece ao fundo do corredor, de lanterna na mão.",
      o: [
        ["💬 Distrair com conversa", 3],
        ["💪 Neutralizar em silêncio", 1],
        ["🫥 Esconder atrás das colunas", 0],
      ],
    },
    {
      e: "🧳",
      t: "Um turista perdido entra pelas traseiras a perguntar onde fica a Ribeira.",
      o: [
        ["🗺️ Indicar o caminho com sotaque francês", 3],
        ["🎟️ Fingir que é uma visita guiada", 0],
      ],
    },
    {
      e: "🚓",
      t: "A Inspetora Helena estaciona mesmo em frente à porta.",
      o: [
        ["⏳ Esperar que se vá embora", 0],
        ["🚗 Trocar de carro pela garagem", 2],
        ["🎭 Criar uma distração na rua", 3],
      ],
    },
    {
      e: "🐦",
      t: "Uma gaivota entra pela janela e foge com as plantas do edifício.",
      o: [
        ["🏃 Correr atrás dela", 1],
        ["🧠 Seguir de memória", 0],
      ],
    },
    {
      e: "📱",
      t: "O telemóvel de alguém da equipa começa a tocar a meio do golpe.",
      o: [
        ["🔇 Desligar e rezar", 0],
        ["☎️ Atender e inventar uma desculpa", 3],
      ],
    },
    {
      e: "⚡",
      t: "Falha de luz em todo o quarteirão. Os geradores arrancam daqui a dois minutos.",
      o: [
        ["🌑 Aproveitar a escuridão", 0],
        ["🔨 Forçar as portas manuais", 1],
      ],
    },
    {
      e: "🐕",
      t: "O cão do segurança acordou e está a farejar o corredor.",
      o: [
        ["🥩 Atirar-lhe uma bifana", 3],
        ["🏃 Despistá-lo pelo outro lado", 2],
        ["🤫 Ficar imóvel", 0],
      ],
    },
    {
      e: "🧹",
      t: "A senhora da limpeza chega duas horas mais cedo do que o costume.",
      o: [
        ["💬 Dizer que são da manutenção", 3],
        ["🫥 Esconder no armário das vassouras", 0],
      ],
    },
  ];
  function hEvent() {
    dial = null;
    let ev = pickEv();
    if (vgIn("Carlos Fidalgo")) ev = Object.assign({}, ev, { o: ev.o.concat([["😂 O Carlos conta uma anedota", -2]]) });
    H.evt = ev;
    $("hbox").innerHTML =
      hHead(4) +
      `<div class="evc"><em>${ev.e}</em><p>${esc(ev.t)}</p></div><h3 class="hq">O que fazem?</h3><div class="apps">${ev.o
        .map(([n, idx], j) => {
          if (idx < 0)
            return `<button class="app" data-hev="${j}"><strong>${n}</strong><span>${idx === -2 ? "O Carlos Fidalgo está na equipa: resulta sempre." : "Tens a carta dele: resulta sempre."}</span><b>🟢</b></button>`;
          const b = bestOf(idx);
          return `<button class="app" data-hev="${j}"><strong>${n}</strong><span>${STN[idx]} ${b.v} · ${esc(b.c.nm)}</span><b>${b.v >= 9 ? "🟢" : b.v >= 7 ? "🟡" : "🔴"}</b></button>`;
        })
        .join("")}</div>`;
    sfx("alarm");
  }
  function evPick(j) {
    const ev = H.evt;
    if (!ev) return;
    H.evt = null;
    if (ev.o[j][1] === -2) {
      H.eb += 8;
      H.log.push("😂 Imprevisto: o Carlos contou uma anedota (+8%)");
      $("hbox").innerHTML =
        hHead(4) +
        `<div class="evc ok"><em>😂</em><p>${esc("O Carlos contou a anedota do bacalhau e ninguém se lembrou de mais nada. +8%")}</p></div><button class="hgo" data-hs="route">🚗 Correr para o carro</button>`;
      sfx("lock");
      return;
    }
    if (ev.o[j][1] < 0) {
      H.eb += 8;
      H.log.push(`${ev.e} Imprevisto: ${ev.hero ? ev.hero.nm : "herói"} despistado (+8%)`);
      $("hbox").innerHTML =
        hHead(4) +
        `<div class="evc ok"><em>${ev.e}</em><p>${esc(`✅ Sabiam o ponto fraco de ${ev.hero ? ev.hero.nm : "herói"}. Foi-se embora sem perceber nada. +8%`)}</p></div><button class="hgo" data-hs="route">🚗 Correr para o carro</button>`;
      sfx("lock");
      return;
    }
    const [n, idx] = ev.o[j],
      b = bestOf(idx),
      roll = b.v + Math.floor(Math.random() * 5);
    let v, m;
    if (roll >= 11) {
      v = 6;
      m = `✅ ${b.c.nm} resolveu tudo sem um arranhão. +6%`;
      sfx("lock");
    } else if (roll >= 9) {
      v = 2;
      m = `😅 ${b.c.nm} safou-se, mas por pouco. +2%`;
      sfx("click");
    } else {
      v = -6;
      H.alert += 20;
      H.clean = false;
      m = `🚨 Correu mal: ${b.c.nm} foi visto. −6% e o alerta subiu.`;
      sfx("bad");
    }
    H.eb += v;
    H.log.push(`${ev.e} Imprevisto: ${n.replace(/^\S+\s/, "")} (${v >= 0 ? "+" : ""}${v}%)`);
    $("hbox").innerHTML =
      hHead(4) +
      `<div class="evc ${v > 0 ? "ok" : v < 0 ? "bad" : ""}"><em>${ev.e}</em><p>${esc(m)}</p></div><button class="hgo" data-hs="route">🚗 Correr para o carro</button>`;
  }
  /* fase 5: fuga */
  const FORKS = [
    {
      q: "Saíram com o saque. Como atravessam a cidade?",
      o: [
        { n: "🌉 Pela ponte", d: "Rápido, mas à vista de todos.", s: 0 },
        { n: "🚇 Pelo túnel", d: "Mais lento, mas escondido.", s: 2 },
      ],
    },
    {
      q: "As sirenes já se ouvem. Qual é o caminho até ao esconderijo?",
      o: [
        { n: "🛣️ Pela VCI", d: "Muito trânsito e muita velocidade.", s: 0 },
        { n: "🏘️ Pelas ruelas", d: "Estreitas, só para quem conduz bem.", s: 1 },
      ],
    },
  ];
  function hRoute() {
    const f = forks()[H.fk],
      car = carOf();
    $("hbox").innerHTML =
      hHead(5) +
      `<p class="hp">${esc(f.q)}${car ? ` Vão no ${esc(car.nm)}.` : ""}</p><div class="apps">${f.o.map((o, j) => `<button class="app" data-fork="${j}"><strong>${o.n}</strong><span>${esc(o.d)} Conta a ${STL.car[o.s].toLowerCase()}: ${car ? est(car)[o.s] : "?"}.</span><b>${H.fk + 1}/2</b></button>`).join("")}</div><div class="vres" id="fres" aria-live="polite"></div>`;
  }
  function forkPick(j) {
    if (H.fkBusy) return;
    H.fkBusy = true;
    const o = forks()[H.fk].o[j],
      car = carOf(),
      v = car ? est(car)[o.s] : 5;
    let d = Math.round((v - 6) * 1.5 + Math.random() * 6 - 3) + (H.app === "fast" ? 2 : 0);
    if (vgIn("Nuno Venera")) d += 2;
    d = Math.max(-6, Math.min(8, d));
    H.rb += d;
    if (d < 0) H.alert += 10;
    H.log.push(`${o.n.split(" ")[0]} Fuga: ${o.n.replace(/^\S+\s/, "").toLowerCase()} (${d >= 0 ? "+" : ""}${d}%)`);
    document.querySelectorAll("[data-fork]").forEach((b) => (b.disabled = true));
    const r = $("fres");
    r.textContent = d >= 3 ? `✅ Caminho livre! +${d}%` : d >= 0 ? `😬 Passaram à justa. +${d}%` : `🚧 Trânsito e polícia. ${d}%`;
    r.className = "vres " + (d >= 0 ? "pos" : "neg");
    sfx(d >= 0 ? "click" : "bad");
    H.fk++;
    later(() => {
      H.fkBusy = false;
      if (H.fk < forks().length) hRoute();
      else pqChaseMaybe();
    }, 1200);
  }
  function hChase() {
    const fc = finalChance(),
      nc = Math.max(1, Math.min(3, 1 + Math.floor(H.alert / 40)) - (spLv("tiro") >= 3 ? 1 : 0) - (H.pl && H.pl.t.f === "tro" ? 1 : 0) - (vgIn("António Júlio Soares") ? 1 : 0));
    const rows = H.quick
      ? ""
      : `<div class="sum">${[
          ["Base", H.base],
          [APP[H.app].n, H.mod],
          ["Entrada", H.ib],
          ["Alarme", H.hb],
          ["Cofre", H.lb],
          ["Imprevisto", H.eb],
          ["Fuga", H.rb],
          ["Bónus", H.ev],
          ["Especialistas", H.sb || 0],
          ["Plano", H.tb || 0],
          ["Alerta", -Math.min(20, Math.round(H.alert / 5))],
        ]
          .map(
            ([k, v], i) =>
              `<div><span>${esc(k)}</span><b class="${i === 0 ? "" : v >= 0 ? "pos" : "neg"}">${i === 0 ? v + "%" : (v >= 0 ? "+" : "") + v + "%"}</b></div>`,
          )
          .join("")}</div>`;
    $("hbox").innerHTML =
      hHead(5) +
      rows +
      `<div class="big">${fc}%</div><p class="hbase">probabilidade de escapar · ${chaseCars(nc)
        .map((a) => POLF[a].e + " " + POLF[a].n)
        .join(", ")} atrás de vocês</p>${chaseSVG(nc)}<button class="hgo" id="chGo">🏁 Acelerar!</button>`;
    $("chGo").addEventListener(
      "click",
      () => {
        $("chGo").disabled = true;
        const win = Math.random() * 100 < fc;
        sfx("alarm");
        $("chase").classList.add("go", win ? "win" : "lose");
        later(() => finish(win), RM ? 400 : 3000);
      },
      { once: true },
    );
  }
  function hQuick() {
    H.quick = true;
    let best = "fast",
      bv = -99;
    Object.keys(APP).forEach((k) => {
      const m = appMod(k);
      if (m > bv) {
        bv = m;
        best = k;
      }
    });
    H.app = best;
    H.mod = bv;
    H.log.push("⏩ Execução rápida, sem minijogos");
    hChase();
  }
  /* resultado */
  function countUp(el, to, suf) {
    if (!el) return;
    if (RM) {
      el.textContent = `+${eur(to)}${suf}`;
      return;
    }
    const t0 = performance.now(),
      d = 1300,
      st = (now) => {
        const p = Math.min(1, (now - t0) / d),
          v = Math.round(to * (1 - Math.pow(1 - p, 3)));
        el.textContent = `+${eur(v)}${suf}`;
        if (p < 1) requestAnimationFrame(st);
      };
    requestAnimationFrame(st);
  }
  function moneyRain() {
    if (RM) return;
    const host = $("dHeist");
    for (let k = 0; k < 34; k++) {
      const d = document.createElement("i");
      d.className = "mr";
      d.textContent = k % 4 ? "💶" : "💰";
      d.style.cssText = `left:${(Math.random() * 96).toFixed(1)}vw;animation-delay:${(Math.random() * 1.2).toFixed(2)}s;--r:${(Math.random() * 540 - 270).toFixed(0)}deg`;
      host.appendChild(d);
      setTimeout(() => d.remove(), 4000);
    }
  }
  function finish(win) {
    hxCommit();
    const g = H.g,
      a = APP[H.app] || APP.fast,
      first = !done[g.id];
    let head,
      txt,
      delta,
      gain = 0,
      rp = 0;
    const extra = [];
    if (dogG()) extra.push(`🐕 ${esc(dogG().nm)} ${win ? "despistou a polícia na fuga" : "ainda tentou despistar a polícia"} (+${dogB()}%)`);
    insAdd(win ? 20 : 30);
    if (!win && !PR.on && !JG && Math.random() < Math.min(0.85, 0.2 + 0.08 * wanted + (INS.lv >= 100 ? 0.3 : 0))) {
      JG = { g: g.id, t: Date.now(), law: "of", wit: [], br: "no" };
      extra.push("⚖️ A Judiciária apanhou a Família. Vão a julgamento!");
    }
    ST.att++;
    ST.hd = today();
    useAdd(H.t, win);
    ST.lt = H.t.filter((x) => x.c && !x.c.kind).map((x) => x.c.i).slice(0, 4);
    sxAdd(win ? (first ? 150 : 60) : 30, "golpe");
    if (win && first) famMu("golpe", `fez o golpe novo ${g.n}.`);
    if (win) {
      mEv("golpe", 1);
      mEv("zona", 1, g.pl);
      if (H.pl) mEv("plano", 1);
    }
    ST.perfect = (ST.perfect || 0) + H.perfect;
    if (win) {
      gain = Math.round((first ? g.rw : g.rw * 0.4) * a.loot * (H.quick ? 0.7 : 1) * (H.lm || 1));
      const clean = H.clean && !H.quick;
      if (clean) {
        gain = Math.round(gain * 1.15);
        extra.push("✨ Golpe limpo, sem erros: +15% de lucro");
      }
      if (vgIn("Palmira Félix")) {
        gain = Math.round(gain * 1.1);
        extra.push("👑 A Palmira sabia onde estava o resto do dinheiro: +10% de lucro");
      }
      sujo += gain;
      done[g.id] = true;
      gsWin(g, clean).forEach((x) => extra.push(x));
      nwAdd(g.e, `${g.pl}: ${first ? "golpe espetacular" : "outra vez"} no ${g.n}. A polícia não tem suspeitos.`);
      let add = evCalm() ? 0 : a.st;
      if (H.alert >= 50 && !evCalm()) {
        add++;
        extra.push("🚨 O alerta alto deu mais uma estrela");
      }
      wanted = wUp(wanted + add);
      ST.win++;
      ST.loot += gain;
      ST.best = Math.max(ST.best, gain);
      rp = Math.round(g.diff * 10 * (H.app === "force" ? 1.2 : 1) * (clean ? 1.2 : 1));
      ST.rep += rp;
      head = "GOLPE CONCLUÍDO";
      txt = g.win;
      sfx("win");
    } else {
      const fine = Math.round(euros * 0.1);
      euros -= fine;
      wanted = wUp(wanted + 2);
      ST.rep += g.diff * 2;
      head = "APANHADOS";
      txt = g.lose;
      delta = fine ? `Fiança: −${eur(fine)}` : "Escaparam sem perder nada";
      sfx("lose");
    }
    const pa = polAfter(g, win);
    if (g.army) wanted = wUp(6);
    const tg = win ? trofGive(g, first) : [];
    const r0 = rank();
    maxW = Math.max(maxW, wanted);
    save();
    hud();
    golpes();
    ach();
    zone();
    ficha();
    polUI();
    const up = rank() > r0;
    H.done = true;
    $("hbox").innerHTML =
      `<div class="cine res ${win ? "w" : "l"}"><div class="lbx t"></div>${sceneSVG(win ? "win" : "lose")}<div class="lbx b"></div><div class="stamp">${head}</div></div><strong class="hsub">${g.e} ${esc(g.n)}</strong>${teamStrip()}<p class="hp">${esc(txt)}</p><p class="hdelta" id="hDelta">${win ? "+0 €" : delta}</p>${win ? `<p class="hbase">+${rp} reputação</p>` : ""}${extra.map((x) => `<p class="hbase">${x}</p>`).join("")}${H.log.length ? `<details class="hlog"><summary>📋 Relatório do golpe</summary><ul>${H.log.map((l) => `<li>${esc(l)}</li>`).join("")}</ul></details>` : ""}${tg.length ? `<div class="trw"><div>${tg.map((c) => `<span class="im">${pic(c)}</span>`).join("")}</div><p>🏆 Ganhaste ${tg.map((c) => esc(c.nm)).join(" e ")}!</p></div>` : ""}<p class="hbase">${pa.join(" · ")}</p><p class="hbase">Procurado: <b style="color:#ffd38a">${stars(wanted)}</b></p>${up ? `<p class="rankup">⭐ Subiste de nível: ${RANKS[rank()][1]}!</p>` : ""}${gpNextHTML(win, gain)}<button class="hgo" data-hclose>Continuar</button>`;
    if (win) {
      countUp($("hDelta"), gain, " sujos");
      moneyRain();
    } else if (!RM) {
      const s = document.createElement("div");
      s.className = "siren2";
      $("dHeist").appendChild(s);
      setTimeout(() => s.remove(), 2700);
    }
  }
  function hStop() {
    MG = null;
    dial = null;
    if (cam) cam.run = false;
    cam = null;
    hk = null;
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const ap = t.closest("[data-app]");
    if (ap && H) {
      H.app = ap.dataset.app;
      H.mod = appMod(H.app);
      sfx("click");
      hInfil();
      return;
    }
    const hs = t.closest("[data-hs]");
    if (hs && H) {
      if (hs.dataset.hs === "plan") hPlan();
      else {
        H.fk = 0;
        hRoute();
      }
      return;
    }
    if (t.closest("[data-hquick]") && H) {
      hQuick();
      return;
    }
    const pd = t.closest("[data-pad]");
    if (pd && !pd.disabled) {
      padPress(+pd.dataset.pad);
      return;
    }
    const he = t.closest("[data-hev]");
    if (he && H) {
      evPick(+he.dataset.hev);
      return;
    }
    const fk = t.closest("[data-fork]");
    if (fk && H && !fk.disabled) {
      forkPick(+fk.dataset.fork);
      return;
    }
    if (t.closest("[data-habandon]") && H && !H.done) {
      H.done = true;
      hStop();
      ST.att++;
      wanted = wUp(wanted + 1);
      maxW = Math.max(maxW, wanted);
      save();
      hud();
      golpes();
      ach();
      $("dHeist").close();
      toast("🏳️ Abandonaram o golpe a meio. Ficaram pistas para trás: +1 estrela de procurado.");
      sfx("bad");
      return;
    }
    const hc = t.closest("[data-hclose]");
    if (hc) {
      hStop();
      $("dHeist").close();
      if (JG) setTimeout(jgOpen, 300);
    }
  });
  $("dHeist").addEventListener("close", hStop);

  /* ---------- níveis ---------- */
  const lvl = (c) => LV[c.i] || 1;
  const est = (c) => {
    const b = c.kind ? null : eqBonus(c),
      tr = c.kind ? null : TR[c.i],
      dt = c.kind === "dog" ? dtArr(c.i) : null;
    return c.st.map((v, k) =>
      Math.min((b ? 14 : 12) + (tr ? 1 : 0) + (SH[c.i] ? 1 : 0) + (dt ? 3 : 0), v + lvl(c) - 1 + (b ? b[k] : 0) + (tr ? tr[k] : 0) + (SH[c.i] ? 1 : 0) + (dt ? dt[k] : 0)),
    );
  };
  /* pontos que um item dá a quem o usa: comida e bebida dão 1, 2 ou 3 conforme a raridade */
  function eqPts(it) {
    return it.kind === "food" ? { Comum: 1, Rara: 2 }[it.r] || 3 : { Comum: 1, Rara: 2, Épica: 2, Lendária: 3, Mítica: 3, Secreta: 2 }[it.r] || 1;
  }
  /* "🍽️ +2 Músculo": o que a comida ou a bebida dá a quem a comer */
  function foodTxt(c, curto) {
    if (c.kind !== "food" || c.lk.sb == null) return "";
    return `+${eqPts(c)} ${curto ? STN[c.lk.sb].slice(0, 3) : STN[c.lk.sb]}`;
  }
  function eqBonus(c) {
    const e = EQ[c.i];
    if (!e) return null;
    const b = [0, 0, 0, 0];
    [
      ["gun", 1],
      ["car", 2],
      ["gear", 0],
      ["food", -1],
      ["lux", -1],
    ].forEach(([s, x]) => {
      const it = e[s] != null ? D[e[s]] : null;
      if (it && cnt[it.i]) b[x < 0 ? it.lk.sb : x] += eqPts(it);
    });
    return b;
  }
  function eqBadge(c) {
    const e = EQ[c.i];
    if (!e) return "";
    const s = [
      ["gun", "🎯"],
      ["car", "🚗"],
      ["gear", "🧰"],
      ["food", "🥤"],
      ["lux", "⌚"],
    ]
      .filter(([k]) => e[k] != null && cnt[e[k]])
      .map((x) => x[1])
      .join("");
    return s ? `<span class="eqbd" title="Equipado">${s}</span>` : "";
  }
  const UPC = { Comum: 200, Rara: 500, Épica: 1200, Lendária: 3000, Mítica: 8000, Secreta: 2500 };
  const upCost = (c) => {
    const l = lvl(c);
    return l >= 5 ? null : { dup: l, eur: UPC[c.r] * l };
  };
  const canUp = (c, po) => {
    const k = upCost(c);
    if (!k || !cnt[c.i] || euros < k.eur) return false;
    return po ? POUP[c.r] > 0 && PO >= poCost(c) : (cnt[c.i] || 0) - 1 >= k.dup;
  };
  const bInc = (c) => Math.round(c.bz.inc * ECO_INC * (1 + 0.2 * (lvl(c) - 1)) * mgrMult(c) * znInc(c) * bzStaffMult(c) * w2ObMult(c) * fsInc(c));
  function upgUI(c) {
    const l = lvl(c),
      k = upCost(c);
    if (!cnt[c.i]) return `<p class="upn">🔒 Ainda não tens esta carta.</p>`;
    if (c.kind === "sec") return `<p class="upn">🔍 Segredo descoberto. Dá +1% em todos os golpes e não precisa de subir de nível.</p>`;
    if (!k) return `<p class="upn">⭐⭐⭐⭐⭐ Nível máximo</p>`;
    const have = (cnt[c.i] || 0) - 1;
    return `<div class="upl"><strong>Nível ${l} → ${l + 1}</strong><small>+1 em todas as estatísticas${c.kind === "brand" ? " e +20% de rendimento" : c.kind === "event" ? " e +1% de bónus" : c.kind === "opc" ? " e +15% de lucro nesta operação" : ""}</small></div><button class="bb buy" data-up="${c.i}" ${canUp(c) ? "" : "disabled"}>⬆️ ${k.dup} repetida${k.dup > 1 ? "s" : ""} (tens ${have}) + ${eur(k.eur)}</button>${POUP[c.r] ? `<button class="bb" data-upp="${c.i}" ${canUp(c, true) ? "" : "disabled"}>⬆️ ✨ ${poCost(c)} de pó + ${eur(k.eur)}</button><small class="upn">Tens ✨ ${PO} de pó. Ganha-se a desfazer repetidas nos 🧰 Serviços e nas sessões da Rotina com cronómetro.</small>` : ""}`;
  }
  function upgrade(i, po) {
    const c = D[i],
      k = upCost(c);
    if (!k || !canUp(c, po)) return;
    if (po) PO -= poCost(c);
    else cnt[i] -= k.dup;
    euros -= k.eur;
    LV[i] = lvl(c) + 1;
    save();
    hud();
    album();
    zone();
    golpes();
    ach();
    toast(`⬆️ ${c.nm} subiu ao nível ${LV[i]}!`, "ok");
    sfx("Épica");
    const fl = $("fi").classList.contains("b");
    view(i);
    if (fl) $("fi").classList.add("b");
    const up = document.querySelector("#dView .flip");
    up.classList.remove("lvup");
    void up.offsetWidth;
    up.classList.add("lvup");
  }
  /* ---------- avisos ---------- */
  function toast(m, type) {
    const w = $("toasts"),
      d = document.createElement("div");
    d.className = "toast " + (type || "");
    d.textContent = m;
    w.appendChild(d);
    requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add("in")));
    setTimeout(() => {
      d.classList.remove("in");
      setTimeout(() => d.remove(), 400);
    }, 3400);
    while (w.children.length > 3) w.firstChild.remove();
  }
