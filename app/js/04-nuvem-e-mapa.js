  /* ---------- cópia de segurança na nuvem ---------- */
  const BKAPI = /workers\.dev$/.test(location.hostname) ? "" : "https://invicta-cartas.ruivenera18.workers.dev";
  const BKAB = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let BK = null,
    bkDirty = false,
    bkBusy = false,
    bkErr = "",
    bkFound = null;
  try {
    BK = JSON.parse(localStorage.getItem("invictaBk") || "null");
  } catch (e) {}
  const bkFmt = (c) => (c || "").replace(/(.{4})(?=.)/g, "$1-");
  const bkClean = (c) => (c || "").toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/O/g, "0").replace(/I/g, "1");
  function bkNew() {
    const a = new Uint8Array(12);
    crypto.getRandomValues(a);
    return [...a].map((x) => BKAB[x % 32]).join("");
  }
  function bkStore() {
    try {
      localStorage.setItem("invictaBk", JSON.stringify(BK));
    } catch (e) {}
  }
  function bkEnsure() {
    if (!BK || !BK.code) {
      BK = { code: bkNew(), t: 0, auto: true, seen: false, fs: "" };
      bkStore();
    }
    return BK;
  }
  function bkData() {
    const o = {};
    try {
      for (let j = 0; j < localStorage.length; j++) {
        const k = localStorage.key(j);
        if (k && k.startsWith("invicta") && k !== "invictaBk" && k !== "invictaWx") o[k] = localStorage.getItem(k);
      }
    } catch (e) {}
    return o;
  }
  function bkSum() {
    return { n: D.filter((c) => cnt[c.i]).length, tot: D.length, e: Math.round(euros), g: Object.keys(done).length, b: Object.keys(biz).length };
  }
  function bkMark() {
    bkDirty = true;
    if (BK && BK.auto && BK.code && !bkBusy && Date.now() - (BK.t || 0) > 600000) setTimeout(() => bkPush(false), 1500);
  }
  async function bkFotos() {
    if (typeof db === "undefined" || !db) return { sig: "", f: {} };
    const f = {};
    let sig = "";
    try {
      const rows = await new Promise((ok, no) => {
        const out = [],
          q = db.transaction("f").objectStore("f").openCursor();
        q.onsuccess = () => {
          const r = q.result;
          if (r) {
            out.push([r.key, r.value]);
            r.continue();
          } else ok(out);
        };
        q.onerror = () => no(q.error);
      });
      for (const [k, b] of rows) {
        sig += k + ":" + (b && b.size) + ";";
        f[k] = await new Promise((ok) => {
          const fr = new FileReader();
          fr.onload = () => ok(fr.result);
          fr.onerror = () => ok("");
          fr.readAsDataURL(b);
        });
      }
    } catch (e) {}
    return { sig, f };
  }
  async function bkPush(manual, keep) {
    bkEnsure();
    if (bkBusy) return false;
    bkBusy = true;
    bkErr = "";
    try {
      const body = { code: BK.code, data: bkData(), sum: bkSum() };
      const ph = await bkFotos();
      if (ph.sig !== (BK.fs || "") || (manual && ph.sig)) body.fotos = ph.f;
      const txt = JSON.stringify(body);
      const r = await fetch(BKAPI + "/api/backup", { method: "POST", headers: { "content-type": "application/json" }, body: txt, keepalive: !!keep && txt.length < 60000 });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.err || "O servidor recusou a cópia (" + r.status + ").");
      BK.t = j.t || Date.now();
      if (body.fotos && j.fotos !== false) BK.fs = ph.sig;
      bkStore();
      bkDirty = false;
      if (!BK.seen && !manual) toast("☁️ Cópia na nuvem feita. Vê o teu código em ⚙️ Definições e guarda-o.", "ok");
      return true;
    } catch (e) {
      bkErr = e && e.message && !/fetch|network|load/i.test(e.message) ? e.message : "Sem ligação ao servidor da cópia.";
      return false;
    } finally {
      bkBusy = false;
      if (typeof cfgUI === "function" && ISUB === "cfg") cfgBkUI();
    }
  }
  setInterval(() => {
    if (bkDirty && BK && BK.auto && !document.hidden && Date.now() - (BK.t || 0) > 600000) bkPush(false);
  }, 60000);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && bkDirty && BK && BK.auto && Date.now() - (BK.t || 0) > 120000) bkPush(false, true);
  });
  if (/workers\.dev$/.test(location.hostname)) bkEnsure();
  const save = () => {
    ecoTrack();
    znInv();
    try {
      localStorage.setItem(
        "invictaCartas",
        JSON.stringify({
          c: cnt,
          p: packs,
          e: euros,
          w: wanted,
          d: done,
          mw: maxW,
          b: biz,
          st: ST,
          dy: DY,
          lv: LV,
          mn: MN,
          eg: EG,
          eq: EQ,
          pb: PB,
          sj: Math.round(sujo),
          bx: BX,
          pol: POL,
          wt: WT,
          in: IN,
          pln: PLN,
          tr: TR,
          gy: GY,
          sh: SH,
          rv: RV,
          us: US,
          ms: MS,
          tm: TM,
          cs: CS,
          le: LE,
          bs: BS,
          po: PO,
          mb: MB,
          fp: FP,
          lim: LIM,
          ob: OB,
          dg: DG,
          dt: DT,
          jg: JG,
          pr: PR,
          au: AU,
          cts: CTS,
          ins: INS,
          lx: LX,
          jt: JT,
          xm: XM,
          vg: VG,
          sv: SAVE_V,
        }),
      );
      snapDay();
    } catch (e) {}
    bkMark();
  };
  /* cópia local por dia: guarda a de hoje e a de ontem, para voltar atrás se algo correr mal */
  function snapDay() {
    try {
      const d = new Date().toLocaleDateString("sv"),
        cur = JSON.parse(localStorage.getItem("invictaCartas.d1") || "null");
      if (cur && cur.dia === d) return;
      if (cur) localStorage.setItem("invictaCartas.d2", JSON.stringify(cur));
      localStorage.setItem("invictaCartas.d1", JSON.stringify({ dia: d, t: Date.now(), d: localStorage.getItem("invictaCartas") }));
    } catch (e) {}
  }
  function stats() {
    hud();
  }

  let cur = -1;
  /* rev: a carta vê-se toda mesmo sem a teres (mercado negro e leilão) */
  function view(i, rev) {
    const c = D[i];
    if (cnt[i] && !FP.ok.view) {
      FP.ok.view = 1;
      save();
    }
    if (c.kind === "sec" && !cnt[i]) {
      toast("🔍 Segredo por descobrir. Liga aos contactos no 📱 Telemóvel para ouvires rumores.");
      return;
    }
    if (c.cap && !capOn(c.cap) && !cnt[i]) {
      toast(`🏆 Esta carta é do capítulo ${c.cap} da Temporada 1. Sai a ${capTxt(c.cap)}.`);
      return;
    }
    cur = i;
    favBtn(i);
    wlBtn(i);
    $("favB").hidden = $("phB").hidden = !cnt[i];
    $("phX").hidden = !PH.has(i);
    $("upg").innerHTML = cnt[i] ? upgUI(c) : "";
    $("eqp").innerHTML = znCardLine(c) + (cnt[i] ? eqUI(c) + cardX(c) : "");
    $("fi").className = "fi";
    $("fi").innerHTML = `<div>${front(c, "", rev)}</div><div>${back(c, rev)}</div>`;
    if (!$("dView").open) $("dView").showModal();
  }
  const W = { Comum: 55, Rara: 26, Épica: 12, Lendária: 5.5, Mítica: 1.5, Secreta: 0 },
    WG = { Comum: 0, Rara: 30, Épica: 16, Lendária: 8, Mítica: 6, Secreta: 0 };
  function draw(gold) {
    const w = gold && gold !== true ? gold : gold ? WG : W,
      wf = (c) => (c.hx || c.ed || !relOk(c) || (DRAWZ && znOf(c) !== DRAWZ) ? 0 : w[c.r] * fsW(c)),
      tot = D.reduce((a, c) => a + wf(c), 0);
    let x = Math.random() * tot;
    for (const c of D) {
      x -= wf(c);
      if (x < 0) return c;
    }
    return D[0];
  }
  function openPack(gold) {
    const legend = gold === "legend";
    gold = gold === true || legend;
    const got = !gold && ST.sp > 0 ? spDraw() : [draw(gold), draw(gold), legend ? draw(WL) : draw(gold)];
    let pHit = "";
    try {
      pHit = ptyApply(got, gold);
    } catch (e) {
      errLog("ptyApply: " + e.message, e.stack);
    }
    packs++;
    const isNew = got.map((c) => {
        const n = !cnt[c.i];
        cnt[c.i] = (cnt[c.i] || 0) + 1;
        return n;
      }),
      shy = got.map((c) => {
        const y = !SH[c.i] && !c.hx && c.kind !== "sec" && Math.random() < (gold ? 0.08 : 0.05);
        if (y) {
          SH[c.i] = 1;
          ST.shiny = (ST.shiny || 0) + 1;
        }
        return y;
      });
    save();
    stats();
    album();
    zone();
    golpes();
    ach();
    ficha();
    packStage(got, gold);
    PK.isNew = isNew;
    PK.shy = shy;
    mEv("pacote", 1);
    mEv("nova", isNew.filter(Boolean).length);
    sxAdd(10 + 5 * isNew.filter(Boolean).length, "pacote");
    famMuCards(got, isNew, shy);
    gullMaybe();
    if (legend) $("pT").textContent = "🌟 Pacote Lendário";
    ptyLine(pHit);
    if (!$("dPack").open) $("dPack").showModal();
  }
  document.addEventListener("click", (e) => {
    const cl = e.target.closest("[data-close]");
    if (cl) {
      cl.closest("dialog").close();
      return;
    }
    const ch = e.target.closest(".chipb");
    if (ch) {
      ff = ch.dataset.f;
      chips();
      album();
      return;
    }
    const cd = e.target.closest(".card[data-i]");
    if (cd && !cd.closest("#fi")) {
      view(+cd.dataset.i, !!cd.closest("#mnOffers, .aucard"));
    }
  });
  document.querySelectorAll("dialog").forEach((d) =>
    d.addEventListener("click", (e) => {
      if (e.target.classList.contains("dv")) d.close();
    }),
  );
  $("flipB").addEventListener("click", () => $("fi").classList.toggle("b"));
  $("fi").addEventListener("click", () => $("fi").classList.toggle("b"));
  $("openBtn").addEventListener("click", useNormal);
  $("again").addEventListener("click", () => (PK && PK.xm ? xmBuy() : useNormal()));
  let armed = false;
  $("reset").addEventListener("click", () => {
    if (!armed) {
      armed = true;
      $("reset").textContent = "Toca outra vez para apagar tudo";
      setTimeout(() => {
        armed = false;
        $("reset").textContent = "Recomeçar coleção";
      }, 3000);
      return;
    }
    cnt = {};
    packs = 0;
    euros = 1000;
    wanted = 0;
    done = {};
    maxW = 0;
    biz = {};
    ST = { att: 0, win: 0, loot: 0, best: 0, rep: 0, perfect: 0 };
    DY = { d: "", s: 0 };
    LV = {};
    MN = { d: "", b: [] };
    EG = {};
    EQ = {};
    PB = { n: 3, g: 0, day: { d: "", c: {}, n: 0, b: false }, st: { d: "", s: 0 }, tm: null, log: [], tot: 0, cnt: {} };
    sujo = 0;
    BX = {};
    POL = { psi: 0, gni: 0, pj: 0, t: 0 };
    WT = 0;
    PLN = {};
    TR = {};
    GY = { s: [null, null, null, null] };
    SH = {};
    RV = { lv: 1, w: 0, l: 0, p: 0, cw: 0, cd: 0, a: null, next: 0, log: [], sel: [], last: null };
    US = {};
    MS = { w: "", l: [], ch: 0 };
    TM = [null, null, null];
    CS = { th: "", bk: "", fr: "" };
    LE = { xp: 0, ok: 0, fail: 0, d: "", n: 0, c: null, sel: [] };
    BS = { lv: {} };
    PO = 0;
    MB = { first: false, last: "", om: "", of: [] };
    FP = { ok: {}, done: false };
    LIM = { g: "", gn: 0, l: "", ln: 0 };
    OB = { ev: [], et: 0, mo: null, mt: 0, cr: null, ct: 0, rt: [], rc: {}, vc: {}, lk: {}, log: [], s: {} };
    DG = { base: null, g: null, cv: {} };
    DT = { tr: {}, cur: null };
    JG = null;
    PR = { on: 0 };
    AU = { wk: "" };
    CTS = { on: null };
    INS = { lv: 0, t: 0, fk: 0 };
    LX = { wk: "" };
    JT = { f: null };
    XM = { free: 0, g25: 0, d: "", n: 0, op: 0 };
    VG = { c: { wires: 0, combo: 0, rol: 0, lav: 0 } };
    csApply();
    pbUI();
    ficha();
    duoUI();
    polUI();
    dailyBtn();
    save();
    stats();
    album();
    zone();
    golpes();
    ach();
    armed = false;
    $("reset").textContent = "Coleção apagada";
  });
  const BKP = "INVICTA1:";
  let bkMode = "out";
  function bkOpen(m) {
    bkMode = m;
    const out = m === "out";
    $("bkT").textContent = out ? "Copiar progresso" : "Restaurar progresso";
    $("bkP").textContent = out
      ? "Este código tem as tuas cartas, euros, golpes, negócios e nível. Copia-o e cola-o em “Restaurar progresso” na app ou noutro telemóvel."
      : "Cola aqui o código que copiaste. O progresso que tens agora neste aparelho é substituído.";
    $("bkM").textContent = "";
    $("bkGo").textContent = out ? "Copiar" : "Restaurar";
    if (out) {
      let s = "";
      try {
        s = localStorage.getItem("invictaCartas") || "{}";
      } catch (e) {
        s = "{}";
      }
      $("bkTx").value = BKP + btoa(unescape(encodeURIComponent(s)));
      $("bkTx").readOnly = true;
    } else {
      $("bkTx").value = "";
      $("bkTx").readOnly = false;
    }
    $("dBk").showModal();
    if (!out) setTimeout(() => $("bkTx").focus(), 50);
  }
  $("bkOut").addEventListener("click", () => bkOpen("out"));
  $("bkIn").addEventListener("click", () => bkOpen("in"));
  $("bkX").addEventListener("click", () => $("dBk").close());
  $("bkGo").addEventListener("click", async () => {
    const tx = $("bkTx"),
      m = $("bkM");
    if (bkMode === "out") {
      let ok = false;
      try {
        await navigator.clipboard.writeText(tx.value);
        ok = true;
      } catch (e) {}
      if (!ok) {
        tx.focus();
        tx.select();
        tx.setSelectionRange(0, tx.value.length);
        try {
          ok = document.execCommand("copy");
        } catch (e) {}
      }
      m.textContent = ok
        ? "✅ Copiado. Agora abre o outro lado e escolhe “Restaurar progresso”."
        : "Seleciona o texto todo e copia-o à mão.";
      return;
    }
    let v = tx.value.trim().replace(/\s+/g, "");
    if (v.startsWith(BKP)) v = v.slice(BKP.length);
    let o = null;
    try {
      o = JSON.parse(decodeURIComponent(escape(atob(v))));
    } catch (e) {}
    if (!o || typeof o !== "object" || typeof o.c !== "object") {
      m.textContent = "❌ Esse código não é válido. Confirma que copiaste tudo.";
      return;
    }
    try {
      localStorage.setItem("invictaCartas", JSON.stringify(o));
      localStorage.setItem("invictaIntro3", "1");
    } catch (e) {
      m.textContent = "❌ Não foi possível guardar.";
      return;
    }
    m.textContent = "✅ Progresso restaurado. A abrir…";
    setTimeout(() => location.reload(), 700);
  });
  function idb() {
    return new Promise((ok, no) => {
      try {
        const r = indexedDB.open("invictaFotos", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("f");
        r.onsuccess = () => ok(r.result);
        r.onerror = () => no(r.error);
      } catch (e) {
        no(e);
      }
    });
  }
  function tx(m, fn) {
    return new Promise((ok, no) => {
      const x = db.transaction("f", m);
      fn(x.objectStore("f"));
      x.oncomplete = ok;
      x.onerror = () => no(x.error);
    });
  }
  async function loadPH() {
    try {
      db = await idb();
      await new Promise((ok, no) => {
        const q = db.transaction("f").objectStore("f").openCursor();
        q.onsuccess = () => {
          const r = q.result;
          if (r) {
            PH.set(+r.key, URL.createObjectURL(r.value));
            r.continue();
          } else ok();
        };
        q.onerror = () => no(q.error);
      });
    } catch (e) {
      db = null;
    }
  }
  function shrink(file) {
    return new Promise((ok, no) => {
      const u = URL.createObjectURL(file),
        im = new Image();
      im.onload = () => {
        const k = Math.min(1, 1000 / Math.max(im.width, im.height)),
          cv = document.createElement("canvas");
        cv.width = Math.round(im.width * k);
        cv.height = Math.round(im.height * k);
        cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(u);
        cv.toBlob((b) => (b ? ok(b) : no(0)), "image/jpeg", 0.86);
      };
      im.onerror = () => {
        URL.revokeObjectURL(u);
        no(0);
      };
      im.src = u;
    });
  }
  const fin = document.createElement("input");
  fin.type = "file";
  fin.accept = "image/*";
  fin.hidden = true;
  document.body.appendChild(fin);
  $("phB").addEventListener("click", () => {
    if (cur > -1) fin.click();
  });
  fin.addEventListener("change", async () => {
    const f = fin.files && fin.files[0];
    fin.value = "";
    if (!f || cur < 0) return;
    try {
      const b = await shrink(f);
      if (db) await tx("readwrite", (s) => s.put(b, cur));
      if (PH.has(cur)) URL.revokeObjectURL(PH.get(cur));
      PH.set(cur, URL.createObjectURL(b));
      refresh();
    } catch (e) {
      $("phB").textContent = "Imagem inválida";
    }
  });
  $("phX").addEventListener("click", async () => {
    if (cur < 0) return;
    try {
      if (db) await tx("readwrite", (s) => s.delete(cur));
    } catch (e) {}
    if (PH.has(cur)) {
      URL.revokeObjectURL(PH.get(cur));
      PH.delete(cur);
    }
    refresh();
  });
  function refresh() {
    const fl = $("fi").classList.contains("b");
    view(cur);
    if (fl) $("fi").classList.add("b");
    album();
    zone();
    golpes();
  }
  const Z = [
    ["Leça da Palmeira", 214, 192, "l", "🏭", "Praia, refinaria e a fábrica da Súper Bóca, onde os barris nem sempre levam cerveja."],
    ["Leixões", 150, 256, "l", "⚓", "Porto de contentores, gruas e cargas que nem sempre constam do manifesto."],
    ["Matosinhos", 186, 334, "r", "🐟", "A lota, a praia de surf e a rua onde se grelha o melhor peixe do país."],
    ["NorteChopping", 336, 262, "r", "🛍️", "O maior centro comercial do norte, com câmaras em cada esquina."],
    ["Foz", 116, 598, "r", "🌊", "Marginal, farol, esplanadas caras e as casas do dinheiro mais antigo do Porto."],
    ["Boavista", 404, 492, "b", "🎵", "Avenidas largas, a Casa da Música e torres de escritórios com vista."],
    ["Baixa", 552, 500, "l", "🏛️", "Aliados, tribunais, esquadras, hotéis e os cafés onde se fecham negócios."],
    ["Bolhão", 604, 470, "r", "🥬", "O mercado onde se sabe tudo antes de toda a gente."],
    ["Ribeira", 566, 596, "l", "🌉", "Casas coloridas, o cais, a ponte de ferro e turistas distraídos."],
    ["Gaia", 580, 700, "r", "🍷", "Caves de vinho do Porto, barcos rabelos e o teleférico sobre o rio."],
    ["Campanhã", 722, 520, "r", "🚆", "A estação onde toda a gente chega e algumas pessoas desaparecem."],
    ["Estádio do Dragoeiro", 780, 412, "t", "🐉", "A casa do FC Dragoeiro, cheia aos domingos e vazia o resto da semana."],
    ["Aeroporto", 400, -150, "b", "✈️", "O aeroporto da cidade. Malas que trocam de dono e cargas que nunca passam pela alfândega."],
    ["Maia", 640, -150, "r", "🏭", "Zona industrial, armazéns sem nome e camiões que só circulam de noite."],
    ["Paranhos", 600, 330, "r", "🏥", "Hospital, universidades e estudantes que fazem tudo por umas propinas pagas."],
    ["Rio Tinto", 905, 325, "r", "🏘️", "Bairros dormitório, cafés de esquina e muita gente que vê sem ver."],
    ["Valongo", 1060, 230, "b", "🍪", "Biscoitos, regueifas e a serra onde ninguém procura nada."],
    ["Gondomar", 1030, 470, "b", "💍", "Terra de ourives. A filigrana mais fina do país e o ouro de origem mais duvidosa."],
    ["Parque da Cidade", 188, 470, "r", "🌳", "O maior parque urbano do país. Bom para encontros discretos ao pôr do sol."],
    ["Palácio de Cristal", 470, 575, "l", "🦚", "Jardins com pavões e a melhor vista sobre o Douro. Ideal para vigiar a Ribeira."],
    ["Afurada", 196, 710, "b", "🛶", "Aldeia de pescadores do lado de Gaia, com roupa a secar e segredos ao sol."],
    ["Praia da Madalena", 150, 900, "r", "🏖️", "Praias de Gaia, bares de verão e uma estrada costeira perfeita para fugas."],
    ["Espinho", 150, 1240, "r", "🎰", "Cidade de praia com casino, onde o dinheiro muda de mãos depressa."],
  ];
  const GPOS = {
    g1: [606, 438],
    g2: [566, 632],
    g3: [92, 306],
    g4: [574, 668],
    g5: [296, 236],
    g6: [478, 546],
    g7: [1098, 482],
    g8: [206, 1300],
    g9: [440, -190],
    g10: [300, 534],
    g11: [688, 552],
  };
  const BIZ = D.filter((c) => c.kind === "brand");
  let zSel = "Baixa",
    sel = { t: "z", v: "Baixa" },
    layers = { z: true, b: true, g: true, p: false, n: true },
    zoom = 1;
  const HMAX = 12;
  function pend(c) {
    const t = biz[c.i];
    if (!t) return 0;
    return Math.min(HMAX, (Date.now() - t) / 3.6e6) * bInc(c) * (PR.on ? 0.5 : 1);
  }
  const pendAll = () => BIZ.reduce((a, c) => a + pend(c), 0);
  const incAll = () => BIZ.filter((c) => biz[c.i]).reduce((a, c) => a + bInc(c), 0);
  function bstate(c) {
    if (biz[c.i]) return "own";
    if (!cnt[c.i]) return "nocard";
    if (c.bz.req && !done[c.bz.req]) return "req";
    return euros >= bPrice(c) ? "buy" : "poor";
  }
  function bAction(c) {
    const s = bstate(c),
      p = Math.floor(pend(c));
    if (s === "own") {
      const o = Math.floor(opPend(c));
      return `<div class="bact"><button class="bb col" data-col="${c.i}" ${p < 1 ? "disabled" : ""}>💶 ${eur(p)}</button>${o >= 1 ? `<button class="bb" data-vdgo="${c.i}">🚐 ${eur(o)}</button>` : ""}<button class="bb" data-gerir="${c.i}">⚙️ Gerir</button><button class="bb w2in" data-w2biz="${c.i}">🚪 Entrar</button></div>`;
    }
    if (s === "nocard") return `<button class="bb" disabled>🎴 Precisas da carta</button>`;
    if (s === "req") return `<button class="bb" disabled>🔒 Só depois do Golpe Final</button>`;
    return `<button class="bb buy" data-buy="${c.i}" ${s === "poor" ? "disabled" : ""}>🏪 Comprar · ${eur(bPrice(c))}</button>`;
  }
  function bRow(c) {
    if (!cnt[c.i] && !biz[c.i]) return `<div class="brow s-nocard"><span class="bico" style="--bc:#9aa0ad">❓</span><div><strong>Negócio por descobrir</strong><small>Encontra a carta nos pacotes${gqOwner(c) ? ` · ${gqOwner(c).e} é d${gqOwner(c).k === "CP" ? "a" : "os"} ${esc(gqOwner(c).n.replace(/^(Os|A) /, ""))}` : ""}</small></div></div>`;
    return `<div class="brow s-${bstate(c)}"><span class="bico" style="--bc:${c.lk.col}">${c.lk.em}</span><div><strong>${esc(c.nm)}</strong><small>${eur(bInc(c))}/h · ${esc(c.r)}${biz[c.i] ? " · ✅ É teu" + (mgrC(c) ? " · 👔" : "") + (opOn(c) ? " · ☠️" : "") : ""}</small></div>${bAction(c)}</div>`;
  }
  function markers() {
    mpLayout();
    mpInit();
    const svg = $("msvg"),
      w = svg.getBoundingClientRect().width || 1300,
      k = (1300 / w).toFixed(3);
    let s = "";
    if (layers.p) s += Z.map(([n, x, y]) => `<circle class="ph ${ZPOL[n] || "psi"}" cx="${x}" cy="${y}" r="74"/>`).join("");
    if (layers.b)
      s += BIZ.map((c) => {
        /* só se vêem os teus, os que já encontraste (com ?) e os das gangues (com o emblema delas) */
        const st = bstate(c),
          on = sel.t === "b" && sel.v === c.i,
          G = gqOwner(c),
          mine = st === "own";
        if (!mine && !G && !cnt[c.i]) return "";
        const ic = mine ? c.lk.em : G ? G.e : "❓",
          col = G && !mine ? G.col : c.lk.col;
        return `<g class="bm s-${st} ${G && !mine ? "gq" : ""} ${on ? "on" : ""}" data-b="${c.i}" transform="translate(${c.bz.x} ${c.bz.y}) scale(${k})" tabindex="0" role="button" aria-label="${esc(mine || cnt[c.i] ? c.nm : G ? "Negócio de " + G.n : "Negócio")}"><rect x="-13" y="-13" width="26" height="26" rx="8" style="--bc:${col}"/><text y="5.5" text-anchor="middle" font-size="14">${ic}</text>${mine && pend(c) >= 1 ? `<circle cx="11" cy="-11" r="5.5" fill="#2bb673" stroke="#fff" stroke-width="2"/>` : ""}</g>`;
      }).join("");
    const LB = mpLabels(+k);
    if (layers.z)
      s += Z.map(([n, x, y, sd]) => {
        const on = sel.t === "z" && sel.v === n;
        let tx = 13,
          ty = 4,
          an = "start";
        if (sd === "l") {
          tx = -13;
          an = "end";
        } else if (sd === "t") {
          tx = 0;
          ty = -14;
          an = "middle";
        } else if (sd === "b") {
          tx = 0;
          ty = 24;
          an = "middle";
        }
        return `<g class="pin ${on ? "on" : ""} ${LB.has(n) || on ? "" : "nl"}" data-z="${esc(n)}" transform="translate(${x} ${y}) scale(${k})" tabindex="0" role="button" aria-label="${esc(n)}">${znPinHTML(n)}<circle class="o" r="${on ? 10 : 8}"/><circle class="c" r="3"/><text class="zl" x="${tx}" y="${ty}" text-anchor="${an}">${esc(n)}</text></g>`;
      }).join("");
    if (layers.g)
      s += GO.map((g, gk) => {
        const p = GPOS[g.id],
          lk = !unlocked(gk),
          dn = !!done[g.id],
          on = sel.t === "g" && sel.v === gk;
        return `<g class="gm ${lk ? "lock" : dn ? "done" : "open"} ${on ? "on" : ""}" data-gk="${gk}" transform="translate(${p[0]} ${p[1]}) scale(${k})" tabindex="0" role="button" aria-label="${lk ? "Golpe por desbloquear" : esc(g.n)}"><circle r="14"/><text y="5" text-anchor="middle" font-size="14">${lk ? "❓" : dn ? "✓" : "🎯"}</text></g>`;
      }).join("");
    $("mk").innerHTML = eggMk(k) + gqTerrSVG(k) + (layers.l !== false ? poiSVG(k) : "") + obMapSVG(k) + s + ngSVG(k) + gqSVG(k) + qgSVG(k) + pcSVG(k) + patrolSVG(k);
  }
  function panel() {
    let h = "";
    if (sel.t === "n") {
      $("mpanel").innerHTML = ngPanel(sel.v);
      return;
    }
    if (sel.t === "v") {
      $("mpanel").innerHTML = gqVanPanel(sel.v);
      return;
    }
    if (sel.t === "pt") {
      $("mpanel").innerHTML = mpPatPanel(sel.v);
      return;
    }
    if (sel.t === "pc") {
      $("mpanel").innerHTML = pcPanel(sel.v);
      return;
    }
    if (sel.t === "z") {
      const z = Z.find((x) => x[0] === sel.v),
        ch = D.filter((c) => !c.kind && c.pl === z[0]),
        bs = BIZ.filter((c) => c.pl === z[0]),
        gs = GO.map((g, k) => [g, k]).filter(([g]) => g.pl === z[0]);
      const zp = POLF[ZPOL[z[0]] || "psi"];
      h = `<div class="pk">Zona</div><h3>${z[4]} ${esc(z[0])}</h3><p class="zd">${esc(z[5])}</p><p class="zpol" style="--pc:${zp.col}">${zp.e} Policiamento: ${zp.full}</p>${((G) => (G ? `<p class="zpol" style="--pc:${G.col}">${G.e} Território de ${esc(G.n)}</p>` : ""))(gqL().find((G) => G.z.includes(z[0])))}${znPanelHTML(z[0])}`;
      if (bs.length) h += `<h4>🏪 Negócios</h4>${bs.map(bRow).join("")}`;
      if (gs.length)
        h += `<h4>🎯 Golpes</h4>${gs.map(([g, k]) => `<button class="glink" data-gsel="${k}">${g.e} ${esc(g.n)} <span>${done[g.id] ? "✅" : unlocked(k) ? "Disponível" : "🔒"}</span></button>`).join("")}`;
      h += `<h4>👤 Quem anda por cá</h4>${ch.length ? `<div class="zc">${ch.map((c) => front(c)).join("")}</div>` : `<p class="zd">Ninguém desta série vive aqui.</p>`}`;
    } else if (sel.t === "b") {
      const c = D[sel.v];
      const kn = cnt[c.i] || biz[c.i];
      h = `<div class="pk">Negócio · ${esc(c.pl)}</div><div class="bp"><div class="bcard">${front(c)}</div><div><h3>${kn ? esc(c.nm) : "❓ Negócio por descobrir"}</h3><p class="zd">${kn ? `“${esc(c.nk)}”` : "Ainda não encontraste a carta deste negócio."}</p><p>${kn ? esc(c.bio) : ""}</p><ul class="bfacts"><li><span>Preço</span><b>${eur(biz[c.i] ? c.bz.price : bPrice(c))}</b></li><li><span>Rendimento</span><b>${eur(bInc(c))}/h</b></li><li><span>Acumula até</span><b>${HMAX} h</b></li><li><span>Lavagem</span><b>${eur(lavCap(c))}/h · ${lavFee(c)}%</b></li></ul>${bAction(c)}${gqBizPanel(c)}</div></div>`;
      h += bzStaffMini(c);
    } else {
      h = `<div class="pk">Golpe · ${esc(GO[sel.v].pl)}</div>` + gCard(sel.v);
    }
    $("mpanel").innerHTML = h;
  }
  function select(t, v) {
    sel = { t, v };
    if (t === "z") zSel = v;
    markers();
    panel();
    if (innerWidth < 860) $("mpanel").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function zone() {
    markers();
    panel();
    bizList();
  }
  function setZoom(z, cx, cy) {
    const box = $("mbox"),
      svg = $("msvg");
    const r0 = svg.getBoundingClientRect();
    const fx = cx != null ? (cx + 150) / 1300 : (box.scrollLeft + box.clientWidth / 2) / r0.width,
      fy = cy != null ? (cy + 1050) / 2700 : (box.scrollTop + box.clientHeight / 2) / r0.height;
    zoom = Math.max(1, Math.min(8, z));
    svg.style.width = zoom * 100 + "%";
    svg.classList.toggle("z2", zoom >= 1.9);
    svg.classList.toggle("z3", zoom >= 3.2);
    const r = svg.getBoundingClientRect();
    box.scrollLeft = fx * r.width - box.clientWidth / 2;
    box.scrollTop = fy * r.height - box.clientHeight / 2;
    $("zv").textContent = Math.round(zoom * 100) + "%";
    markers();
  }
  function bizList() {
    $("bizInc").textContent =
      eur(incAll()) + "/h" + (BIZ.some(opOn) ? " + " + eur(BIZ.reduce((a, c) => a + (opOn(c) ? opInc(c) : 0), 0)) + " sujos/h" : "");
    $("bizN").textContent = BIZ.filter((c) => biz[c.i]).length + "/" + BIZ.length;
    /* primeiro os teus, depois os que podes comprar e, separados, os bloqueados (com ?) */
    const L = BIZ.slice().sort((a, b) => a.bz.price - b.bz.price),
      tile = (c) =>
        `<div class="btile s-${bstate(c)}"><div class="bt"><span class="bico" style="--bc:${c.lk.col}">${c.lk.em}</span><div><strong>${esc(c.nm)}</strong><small>📍 ${esc(c.pl)} · ${esc(c.r)}</small></div></div><p>${esc(c.nk)}</p><div class="bf"><span>${eur(biz[c.i] ? c.bz.price : bPrice(c))}</span><span>${eur(bInc(c))}/h</span></div>${bAction(c)}<button class="bmap" data-bsel="${c.i}">🗺️ Ver no mapa</button></div>`,
      own = L.filter((c) => biz[c.i]),
      can = L.filter((c) => !biz[c.i] && cnt[c.i]),
      lk = L.filter((c) => !biz[c.i] && !cnt[c.i]);
    $("bizl").innerHTML =
      (own.length ? `<h4 class="bzsep">✅ Os teus (${own.length})</h4>${own.map(tile).join("")}` : `<p class="rvcalm bzsep">Ainda não tens negócios. O primeiro que te sair nas cartas é teu de graça.</p>`) +
      (can.length ? `<h4 class="bzsep">🛒 Tens a carta, podes comprar (${can.length})</h4>${can.map(tile).join("")}` : "") +
      (lk.length
        ? `<h4 class="bzsep lk">🔒 Bloqueados (${lk.length})</h4>${lk
            .map((c) => {
              const G = gqOwner(c);
              return `<div class="btile s-nocard lkd"><div class="bt"><span class="bico" style="--bc:${G ? G.col : "#9aa0ad"}">❓</span><div><strong>???</strong><small>📍 ${esc(c.pl)} · ${esc(c.r)}</small></div></div><p>${G ? `${G.e} Na mão d${G.k === "CP" ? "a" : "os"} ${esc(G.n.replace(/^(Os|A) /, ""))}.` : "Encontra a carta para o descobrir."}</p></div>`;
            })
            .join("")}`
        : "");
  }
  function buy(i) {
    const c = D[i];
    if (bstate(c) !== "buy") return;
    euros -= bPrice(c);
    biz[i] = Date.now();
    save();
    hud();
    zone();
    ach();
    note(`${c.lk.em} ${c.nm} é agora teu. Rende ${eur(bInc(c))} por hora.`);
  }
  function collect(i) {
    const list = i == null ? BIZ.filter((c) => biz[c.i]) : [D[i]];
    let v = 0,
      w = 0;
    list.forEach((c) => {
      v += Math.floor(pend(c));
      biz[c.i] = Date.now();
    });
    if (v < 1 && w < 1) {
      note("Ainda não há rendimento para recolher.");
      return;
    }
    euros += v;
    sujo += w;
    ST.cd = today();
    mEv("recolher", v + w);
    save();
    hud();
    zone();
    ach();
    sfx("coin");
    note(`Recolheste ${eur(v)} limpos${w ? ` e ${eur(w)} sujos` : ""} dos teus negócios.`);
    if ($("dBiz").open && bzCur > -1 && !bzMode) bizDlg(bzCur);
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const z = t.closest("#mk .pin");
    if (z) {
      select("z", z.dataset.z);
      return;
    }
    const b = t.closest("#mk .bm");
    if (b) {
      select("b", +b.dataset.b);
      return;
    }
    const g = t.closest("#mk .gm");
    if (g) {
      select("g", +g.dataset.gk);
      return;
    }
    const gs = t.closest("[data-gsel]");
    if (gs) {
      select("g", +gs.dataset.gsel);
      return;
    }
    const bs = t.closest("[data-bsel]");
    if (bs) {
      const c = D[+bs.dataset.bsel];
      route.map = 1;
      MSUB = "mapa";
      go("mapa");
      setTimeout(() => {
        select("b", c.i);
        setZoom(Math.max(zoom, 2.4), c.bz.x, c.bz.y);
      }, 80);
      return;
    }
    const by = t.closest("[data-buy]");
    if (by) {
      buy(+by.dataset.buy);
      return;
    }
    const co = t.closest("[data-col]");
    if (co) {
      collect(+co.dataset.col);
      return;
    }
    const ly = t.closest("[data-ly]");
    if (ly) {
      const k = ly.dataset.ly;
      layers[k] = !layers[k];
      ly.setAttribute("aria-pressed", layers[k]);
      markers();
      return;
    }
  });
  $("mk").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const el = e.target.closest("g");
      if (el) {
        e.preventDefault();
        el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      }
    }
  });
  $("zin").addEventListener("click", () => setZoom(zoom * 1.4));
  $("zout").addEventListener("click", () => setZoom(zoom / 1.4));
  $("colAll").addEventListener("click", () => collect());
  const mro = new ResizeObserver(() => markers());
  mro.observe($("msvg"));
  setInterval(() => {
    if (document.hidden) return;
    if (incAll()) {
      hud();
      if (document.body.dataset.v === "mapa") markers();
    }
  }, 30000);

  const GO = [
    {
      id: "g1",
      n: "O Ensaio no Bolhão",
      e: "🥬",
      pl: "Bolhão",
      diff: 28,
      slots: ["p", "gear"],
      rw: 800,
      intro:
        "Antes dos bancos, a dupla precisa de rodagem. O cofre da Dona Glória guarda as poupanças de meio Bolhão e tem uma fechadura dos anos 70.",
      win: "Saíram com o cofre num carrinho de compras do Contingente. Ninguém reparou, exceto a Dona Glória, que agora quer comissão.",
      lose: "A Dona Glória apanhou-os com um molho de grelos. Fugiram, mas a Baixa inteira já sabe quem são.",
    },
    {
      id: "g2",
      n: "Carteiras na Ponte",
      e: "🌉",
      pl: "Ribeira",
      diff: 40,
      slots: ["p", "p", "car"],
      rw: 1600,
      intro: "Um cruzeiro de turistas ricos atraca na Ribeira ao fim da tarde. A Inês conhece o tabuleiro da ponte melhor do que ninguém.",
      win: "Quarenta carteiras, três relógios e uma dentadura de ouro. A fuga pela marginal correu na perfeição.",
      lose: "Um dos turistas era polícia de folga. A equipa teve de fugir a nado até Gaia.",
    },
    {
      id: "g3",
      n: "O Contentor 47",
      e: "⚓",
      pl: "Leixões",
      diff: 52,
      slots: ["p", "p", "car", "gear"],
      rw: 3200,
      intro: "Há um contentor em Leixões que não aparece em nenhum manifesto. A Sónia sabe que chave o abre.",
      win: "O contentor 47 estava cheio de relógios de luxo falsos... e de um verdadeiro, que pagou a noite toda.",
      lose: "As gruas acenderam-se todas ao mesmo tempo. Alguém avisou a Judiciária.",
    },
    {
      id: "g4",
      n: "As Caves Sandemónio",
      e: "🍷",
      pl: "Gaia",
      diff: 64,
      slots: ["p", "p", "car", "gun", "gear"],
      rw: 5500,
      intro: "A Baronesa guarda nas caves garrafas de 1863 que valem mais do que um apartamento na Foz.",
      win: "Doze garrafas centenárias subiram o rio escondidas num rabelo cheio de turistas. A Baronesa ainda não deu pela falta.",
      lose: "O Guia Hugo acordou da sesta no pior momento. Foram precisas três garrafas para o calar.",
    },
    {
      id: "g5",
      n: "NorteChopping à Meia-Noite",
      e: "🛍️",
      pl: "NorteChopping",
      diff: 76,
      slots: ["p", "p", "p", "car", "gun", "gear"],
      rw: 9000,
      intro: "A joalharia do NorteChopping recebe a coleção de Natal. O Bruno das câmaras aceita olhar para o lado, por um preço.",
      win: "As câmaras mostraram um centro comercial vazio a noite inteira. De manhã, só restavam as montras.",
      lose: "O Bruno vendeu a gravação à Judiciária e ao Zé Tripeiro ao mesmo tempo.",
    },
    {
      id: "g7",
      n: "A Filigrana de Gondomar",
      e: "💍",
      pl: "Gondomar",
      diff: 58,
      req: "g3",
      slots: ["p", "p", "car", "gear"],
      rw: 4200,
      intro: "Uma ourivesaria de Gondomar recebeu ouro para a coleção de Natal. O dono fecha às sete e o alarme é dos anos 90.",
      win: "Saíram com dois quilos de filigrana escondidos em caixas de biscoitos de Valongo. Ninguém desconfiou.",
      lose: "O ourives dormia na loja. Acordou, gritou e meio Gondomar veio à janela.",
    },
    {
      id: "g10",
      n: "O Quadro de Serra-Alves",
      e: "🖼️",
      pl: "Parque da Cidade",
      diff: 60,
      req: "g2",
      slots: ["p", "p", "car", "gear", "gear"],
      rw: 6000,
      intro:
        "O museu do parque recebe um quadro emprestado que vale mais do que a Foz inteira. A Marta do azulejo conhece uma porta de serviço que não vem nas plantas.",
      win: "Trocaram o quadro por uma cópia pintada numa noite pelo sobrinho do Tó. Três meses depois, ainda ninguém reparou.",
      lose: "O alarme do museu é moderno. Mais moderno do que o quadro. A equipa saiu a correr pelos jardins.",
    },
    {
      id: "g9",
      n: "Carga Aérea",
      e: "✈️",
      pl: "Aeroporto",
      diff: 70,
      req: "g4",
      slots: ["p", "p", "car", "gun", "gear"],
      rw: 7500,
      intro: "Um contentor de relógios suíços passa uma noite no armazém de carga do aeroporto antes de seguir para Madrid.",
      win: "O contentor seguiu para Madrid, mas vazio. Os relógios ficaram na Maia, numa carrinha do pão.",
      lose: "A segurança do aeroporto fez uma ronda extra. A equipa fugiu pela pista, a pé.",
    },
    {
      id: "g11",
      n: "O Comboio de Campanhã",
      e: "🚆",
      pl: "Campanhã",
      diff: 78,
      req: "g9",
      slots: ["p", "p", "p", "car", "gun", "gear"],
      rw: 12000,
      intro:
        "Todas as sextas, um comboio de mercadorias sai de Campanhã com as receitas dos casinos do norte. O Fernando maquinista sabe em que carruagem.",
      win: "Desengataram a carruagem certa dentro de um túnel e deixaram o resto do comboio seguir para sul. Chegou bem mais leve.",
      lose: "Pela primeira vez na história, o comboio vinha adiantado. A equipa ficou a vê-lo passar.",
    },
    {
      id: "g8",
      n: "O Cofre do Casino",
      e: "🎰",
      pl: "Espinho",
      diff: 82,
      req: "g5",
      slots: ["p", "p", "p", "car", "gun", "gear"],
      rw: 15000,
      intro: "Noite de torneio de póquer no Casino Espinhal. O cofre das fichas fica aberto durante a troca de turno.",
      win: "Trocaram as fichas verdadeiras por fichas de chocolate. Quando deram por isso, a Família já estava a jantar na Madalena.",
      lose: "Um crupiê reconheceu o Tó do Fado. O plano acabou ali mesmo, entre duas roletas.",
    },
    {
      id: "g6",
      n: "O Golpe Final: Caixa Geral de Desconfiança",
      e: "🏦",
      pl: "Baixa",
      diff: 88,
      slots: ["myth", "myth", "car", "gun", "gear", "gear"],
      rw: 50000,
      intro: "O cofre central da Caixa Geral de Desconfiança, nos Aliados. Só a Família Venera junta tem cabeça para isto.",
      win: "Entraram pela porta da frente e saíram pela porta da frente. O cofre ficou vazio e a Inspetora Helena ganhou mais uma fotografia para a parede. A Família Venera é oficialmente a lenda da Invicta.",
      lose: "O alarme tocou um segundo antes do previsto. A dupla escapou pelos telhados da Baixa, mas o cofre fica para outra noite.",
    },
  ];
  /* ---------- Invicta 6.0: novos sítios e golpes ---------- */
  Z.push(
    [
      "Serra de Valongo",
      1074,
      116,
      "l",
      "🌲",
      "Serra, trilhos, minas romanas e estradas de terra onde, de noite, só anda a GNI e quem foge dela.",
    ],
    ["A1 · Carvalhos", 700, 948, "r", "🛣️", "A autoestrada para sul, com camiões, obras e patrulhas da GNI a toda a hora."],
    [
      "Santa Maria da Feira",
      760,
      1244,
      "t",
      "🏰",
      "Castelo medieval, feira de verão e estradas secundárias para quem precisa de desaparecer.",
    ],
  );
  Object.assign(GPOS, {
    g12: [586, 512],
    g13: [1046, 168],
    g14: [110, 214],
    g15: [626, 646],
    g16: [548, 560],
    g17: [430, 514],
    g18: [666, 926],
    g19: [530, 486],
    g20: [754, 382],
    g21: [726, 1206],
    g22: [574, 472],
  });
  GO.splice(
    GO.findIndex((g) => g.id === "g6"),
    0,
    {
      id: "g12",
      n: "O Ouro de São Bento",
      e: "🚉",
      pl: "Baixa",
      diff: 46,
      req: "g2",
      slots: ["p", "p", "car"],
      rw: 2400,
      intro:
        "Um ourives de Gondomar apanha o comboio das sete em São Bento com uma mala de ouro presa ao pulso. Entre os azulejos do átrio e a multidão de turistas, há um minuto em que ninguém olha.",
      win: "Trocaram a mala por uma igual, cheia de regueifas de Valongo. O ourives só deu pela troca em Aveiro.",
      lose: "A mala tinha um localizador. A PSI estava à espera à saída da estação.",
    },
    {
      id: "g13",
      n: "Contrabando na Serra",
      e: "🌲",
      pl: "Serra de Valongo",
      diff: 50,
      req: "g3",
      slots: ["p", "p", "car", "gun"],
      rw: 3000,
      intro:
        "Um camião de tabaco de contrabando atravessa a serra de Valongo à meia-noite, por uma estrada de terra que não vem no GPS. A Rita dos trilhos sabe onde a estrada aperta.",
      win: "Atravessaram um tronco na estrada e o camião mudou de dono. A GNI só encontrou o tronco.",
      lose: "O Sargento Rebelo conhecia o atalho melhor do que eles. A equipa fugiu a pé pelas minas romanas.",
    },
    {
      id: "g14",
      n: "A Lancha de Leixões",
      e: "🚤",
      pl: "Leixões",
      diff: 56,
      req: "g3",
      slots: ["p", "p", "car", "gear"],
      rw: 3800,
      intro:
        "Uma lancha rápida espera ao largo de Leixões para levar uma carga de relógios para Vigo. A Sónia sabe a hora a que a patrulha da costa muda de turno.",
      win: "Chegaram primeiro à lancha, de mota de água. A carga foi para Gaia e a lancha seguiu vazia para Vigo.",
      lose: "A patrulha costeira da GNI estava escondida atrás de um cargueiro. Foi um banho de água fria.",
    },
    {
      id: "g15",
      n: "O Teleférico de Gaia",
      e: "🚡",
      pl: "Gaia",
      diff: 54,
      req: "g4",
      slots: ["p", "p", "gear"],
      rw: 3400,
      intro:
        "Ao fim do dia, as receitas das caves sobem no teleférico até ao banco lá de cima. A Catarina consegue parar a cabine a meio do rio durante quatro minutos.",
      win: "A cabine parou sobre o Douro, a mala desceu por uma corda até um rabelo e o teleférico voltou a andar como se nada fosse.",
      lose: "A corda era curta. A mala ficou pendurada sobre o rio, com meio cais a filmar.",
    },
    {
      id: "g16",
      n: "Os Diamantes da Bolsa",
      e: "💎",
      pl: "Ribeira",
      diff: 66,
      req: "g4",
      pj: 1,
      slots: ["p", "p", "p", "car", "gear"],
      rw: 7000,
      intro:
        "Jantar de gala no Salão Árabe do Palácio da Bolsa. Os convidados trazem mais diamantes do que a joalharia do NorteChopping, e a Matilde da Foz tem convite.",
      win: "Entre o peixe e a sobremesa, trocaram os colares por cópias do Bolhão. Ninguém notou até ao baile.",
      lose: "Um dos convidados era o Comissário Pinho. Reconheceu o Tó do Fado pela gravata.",
    },
    {
      id: "g17",
      n: "O Violino da Casa da Música",
      e: "🎻",
      pl: "Boavista",
      diff: 68,
      req: "g10",
      pj: 1,
      slots: ["p", "p", "car", "gear", "gear"],
      rw: 8000,
      intro:
        "Um violino com trezentos anos toca uma única noite na Casa da Música. Entre o ensaio e o concerto, fica guardado numa sala sem janelas.",
      win: "No concerto tocou uma cópia. O público aplaudiu de pé e o verdadeiro já ia a caminho de Gaia.",
      lose: "O violinista não larga o violino nem para ir à casa de banho. Literalmente.",
    },
    {
      id: "g18",
      n: "O Blindado da A1",
      e: "🚚",
      pl: "A1 · Carvalhos",
      diff: 72,
      req: "g5",
      pj: 1,
      slots: ["p", "p", "p", "car", "gun", "gear"],
      rw: 10000,
      intro:
        "Um carro blindado com o dinheiro dos centros comerciais desce a A1 todas as segundas. O Toino Camionista sabe onde a autoestrada estreita por causa das obras.",
      win: "Um camião de regueifas atravessado, um desvio pelas obras e o blindado seguiu viagem mais leve. A GNI fechou a A1 tarde demais.",
      lose: "A GNI tinha uma operação stop dois quilómetros à frente. O azar não avisa.",
    },
    {
      id: "g19",
      n: "A Coroa dos Clérigos",
      e: "👑",
      pl: "Baixa",
      diff: 76,
      req: "g16",
      pj: 1,
      slots: ["p", "p", "p", "car", "gun", "gear"],
      rw: 12000,
      intro:
        "Uma coroa barroca cravejada de pedras fica uma semana em exposição no alto da Torre dos Clérigos. São mais de duzentos degraus e uma única porta.",
      win: "Desceram a coroa pela fachada da torre com uma corda de alpinismo. Quando os guardas chegaram lá acima, a equipa já comia uma bifana.",
      lose: "Mais de duzentos degraus para cima, mais de duzentos para baixo, e a PSI à espera à porta.",
    },
    {
      id: "g20",
      n: "A Bilheteira do Dragoeiro",
      e: "⚽",
      pl: "Estádio do Dragoeiro",
      diff: 62,
      req: "g11",
      slots: ["p", "p", "car", "gun"],
      rw: 6000,
      intro:
        "Noite de clássico, estádio esgotado e a bilheteira cheia de dinheiro vivo. A Sandra dos bilhetes sabe a que horas o cofre sai para a carrinha.",
      win: "Saíram vestidos de mascote no meio de cinquenta mil adeptos. Ninguém pergunta nada a uma mascote.",
      lose: "O jogo foi a prolongamento e a carrinha saiu mais tarde. O corpo de intervenção da PSI já estava à porta.",
    },
    {
      id: "g21",
      n: "O Tesouro da Feira",
      e: "🏰",
      pl: "Santa Maria da Feira",
      diff: 60,
      req: "g7",
      slots: ["p", "p", "car", "gear"],
      rw: 5000,
      intro:
        "Na feira medieval, os comerciantes guardam a receita de duas semanas no castelo. O Dom Ferrabrás tem a chave da porta da torre.",
      win: "Saíram do castelo num carro de bois, vestidos de monges. A GNI ainda está a revistar os cavaleiros.",
      lose: "O hidromel era mais forte do que parecia. A equipa adormeceu na torre.",
    },
  );
  GO.push({
    id: "g22",
    n: "O Ouro do Banco Central",
    e: "🪙",
    pl: "Baixa",
    diff: 96,
    req: "g6",
    pj: 1,
    army: 1,
    slots: ["myth", "myth", "p", "p", "car", "gun", "gear"],
    rw: 120000,
    intro:
      "Depois da Caixa Geral de Desconfiança, só falta o cofre do Banco Central da Invicta, nos Aliados, com as barras de ouro da reserva. Corra bem ou mal, o exército vem a seguir.",
    win: "Levaram as barras pelo túnel do metro e deixaram no cofre um postal da Ribeira. A Invicta chegou às seis estrelas e o exército saiu à rua. Valeu a pena.",
    lose: "O cofre central fecha sozinho quando sente movimento. A equipa escapou por um triz, e o exército saiu à rua na mesma.",
  });
  GO.forEach((g) => {
    g.ag = ZPOL[g.pl] || "psi";
    if (["g6", "g8", "g9", "g10", "g11"].includes(g.id)) g.pj = 1;
  });
  (() => {
    const f = (g) => {
      const x = GO.find((y) => y.id === g);
      return x;
    };
    f("g1").intro =
      "Antes dos bancos, a equipa da Família Venera precisa de rodagem. O cofre da Dona Glória guarda as poupanças de meio Bolhão e tem uma fechadura dos anos 70.";
    f("g8").win = "Trocaram as fichas verdadeiras por fichas de chocolate. Quando deram por isso, a equipa já estava a jantar na Madalena.";
    f("g6").intro =
      "O cofre central da Caixa Geral de Desconfiança, nos Aliados. Só a Família Venera junta tem cabeça para isto: o Rui e a Wadilla têm de estar os dois na equipa.";
  })();
  /* ---------- Invicta 7.0: mapa e golpes novos ---------- */
  Z.push(
    [
      "Póvoa de Varzim",
      214,
      -932,
      "r",
      "⚓",
      "Praia, casino, lota e pescadores com siglas nos barcos. A PSI guarda a cidade e a GNI guarda o mar.",
    ],
    ["Vila do Conde", 228, -684, "r", "⛵", "Rendas de bilros, estaleiros e uma nau à moda antiga na foz do rio Ave."],
    ["Baltar", 1104, 326, "l", "🏁", "Kartódromo, armazéns e estradas nacionais. Terreno da GNI."],
  );
  ZPOL["Baltar"] = "gni";
  Object.assign(GPOS, { g23: [286, -918], g24: [206, -652], g25: [352, 302], g26: [238, 318], g27: [398, 252], g28: [1082, 362] });
  GO.splice(
    GO.findIndex((g) => g.id === "g6"),
    0,
    {
      id: "g26",
      n: "Os Trampolins de Matosinhos",
      e: "🤸",
      pl: "Matosinhos",
      diff: 34,
      req: "g1",
      slots: ["p", "p", "car"],
      rw: 1200,
      intro:
        "Sábado de festas de anos no Saltyard: trinta crianças, quarenta pais e uma caixa registadora a abarrotar. O Tiago Salta deixa a porta das traseiras aberta.",
      win: "Saíram pela piscina de espuma com o cofre às costas. Os pais acharam que era uma atividade nova.",
      lose: "Um miúdo de sete anos viu tudo e contou à Chefe Rosário. Com pormenores.",
    },
    {
      id: "g27",
      n: "Strike no Bowling",
      e: "🎳",
      pl: "NorteChopping",
      diff: 42,
      req: "g26",
      slots: ["p", "p", "gun"],
      rw: 1800,
      intro: "Sexta à noite, apostas na pista 7 do Strike! Bowling. O dinheiro das apostas fica numa lata de bolas debaixo do balcão.",
      win: "A Patrícia fez um strike perfeito, toda a gente aplaudiu e ninguém viu a lata a sair.",
      lose: "O segurança Armando reconheceu a Patrícia. Ela nunca falha um strike, mas falhou a saída.",
    },
    {
      id: "g25",
      n: "A Estreia no Cinema",
      e: "🎬",
      pl: "NorteChopping",
      diff: 52,
      req: "g5",
      slots: ["p", "p", "car", "gear"],
      rw: 3800,
      intro:
        "O Brock Valiant estreia o filme novo nos Cinemas VÓS. Passadeira vermelha, joias emprestadas e uma bobine única do filme na cabine do projecionista.",
      win: "O Alfredo trocou a bobine por um filme de férias da família dele. O público aplaudiu na mesma.",
      lose: "Os fotógrafos apanharam a equipa em todas as fotografias da estreia.",
    },
    {
      id: "g24",
      n: "A Nau de Vila do Conde",
      e: "⛵",
      pl: "Vila do Conde",
      diff: 58,
      req: "g14",
      slots: ["p", "p", "car", "gear"],
      rw: 4800,
      intro:
        "A réplica da nau quinhentista em Vila do Conde recebe uma exposição de instrumentos de navegação antigos. O Capitão Fernão sabe onde está o astrolábio.",
      win: "Saíram pelo rio Ave à vela, como há quinhentos anos. A lancha da GNI procurou um barco a motor.",
      lose: "A maré estava vazia e o barco ficou encalhado no lodo à frente de toda a gente.",
    },
    {
      id: "g28",
      n: "O Kartódromo de Baltar",
      e: "🏁",
      pl: "Baltar",
      diff: 64,
      req: "g13",
      slots: ["p", "p", "car", "gear"],
      rw: 6200,
      intro:
        "Vinte e quatro horas de corrida de resistência em Baltar, com as apostas guardadas na torre de controlo. A Diana conhece a pista de olhos fechados.",
      win: "Ganharam a corrida e as apostas ao mesmo tempo. A GNI ainda está a contar as voltas.",
      lose: "O Tenente Leite montou uma operação stop à saída do parque. Esperou que acabasse a corrida.",
    },
    {
      id: "g23",
      n: "A Noite do Casino Poveiro",
      e: "🎰",
      pl: "Póvoa de Varzim",
      diff: 80,
      req: "g8",
      pj: 1,
      slots: ["p", "p", "p", "car", "gun", "gear"],
      rw: 15000,
      intro:
        "A sala privada do Casino Poveiro joga uma noite inteira com fichas de mil euros. A Vanessa conhece a Madame Roleta e a Madame Roleta conhece o cofre.",
      win: "Saíram pelo areal com as fichas num balde de praia e um barco à espera. A Madame Roleta piscou o olho.",
      lose: "A Madame Roleta não piscou o olho. Carregou no botão.",
    },
  );
  GO.forEach((g) => {
    if (!g.ag) g.ag = ZPOL[g.pl] || "psi";
  });
  GO.find((g) => g.id === "g24").ag = "gni";
  /* ---------- Invicta 8.0: golpes novos ---------- */
  ZPOL["Paranhos"] = ZPOL["Paranhos"] || "psi";
  Object.assign(GPOS, { g29: [528, 430], g30: [612, 304] });
  GO.splice(
    GO.findIndex((g) => g.id === "g6"),
    0,
    {
      id: "g30",
      n: "As Propinas da Reitoria",
      e: "🎓",
      pl: "Paranhos",
      diff: 38,
      req: "g2",
      slots: ["p", "p", "gear"],
      rw: 1500,
      ag: "psi",
      intro:
        "Último dia do prazo das propinas: a tesouraria da universidade em Paranhos fecha o mês com o cofre cheio. A Mariana Caloira sabe qual é a porta de serviço que nunca fecha.",
      win: "Saíram de capa e batina no meio de uma serenata da tuna. Ninguém reparou em mais quatro estudantes a cantar.",
      lose: "O Sr. Abílio fez a ronda mais cedo nessa noite. Trinta anos de Paranhos e nunca se enganou numa cara.",
    },
    {
      id: "g29",
      n: "A Noite da Plano C",
      e: "🪩",
      pl: "Baixa",
      diff: 50,
      req: "g27",
      slots: ["p", "p", "p", "gear"],
      rw: 3200,
      ag: "psi",
      intro:
        "Sábado, quatro da manhã, a Plano C está a rebentar pelas costuras. O Sr. Neon guarda a receita da semana num cofre por trás da cabine do DJ.",
      win: "O DJ Vinil pôs o volume no máximo e ninguém ouviu o cofre a abrir. Saíram pela roulotte das bifanas da Dona Fátima.",
      lose: "O Marco Porteiro fechou a porta e chamou a PSI. Ninguém sai antes das seis.",
    },
  );
  /* ---------- Invicta 10.0: zonas novas ---------- */
  Z.push(
    ["Senhora da Hora", 292, 318, "l", "🏘️", "Bairros, metro e o caminho para o NorteChopping."],
    ["Ermesinde", 870, 145, "r", "🚉", "A estação de comboios e a porta para a serra."],
    ["Avintes", 830, 770, "r", "🍞", "Broa de Avintes, quintas e o Parque Biológico ali ao lado."],
    ["Leça do Balio", 520, 170, "r", "⛪", "O mosteiro antigo e as quintas a caminho da Maia."],
  );
  /* ---------- Invicta 14.6: São Mamede de Infesta ---------- */
  Z.push(["São Mamede de Infesta", 452, 246, "b", "🏭", "Fábricas antigas, cafés de bairro e vizinhos que sabem tudo, entre Leça do Balio e o Porto."]);
  Z.push(["Esmoriz", 214, 1462, "r", "⛺", "Praia, dunas, a Barrinha e o parque de campismo. No verão há mais caravanas do que casas."]);
  ZPOL["Esmoriz"] = "gni";
  Object.assign(ZPOL, { Ermesinde: "psi", "Senhora da Hora": "psi", Avintes: "gni", "Leça do Balio": "gni" });
  /* Invicta 11: golpes mais difíceis, com equipas maiores */
  const GOADD = {};
  GO.forEach((g) => {
    if (g.id === "g1") return;
    const ppl = g.slots.filter((x) => x === "p" || x === "myth").length,
      want = g.diff >= 85 ? 6 : g.diff >= 75 ? 5 : g.diff >= 62 ? 4 : g.diff >= 48 ? 3 : 2,
      add = Math.max(0, want - ppl);
    g.diff += g.diff >= 60 ? 6 : 4;
    if (!add) return;
    let at = 0;
    g.slots.forEach((x, k) => {
      if (x === "p" || x === "myth") at = k + 1;
    });
    g.slots.splice(at, 0, ...Array(add).fill("p"));
    GOADD[g.id] = [at, add];
  });
  if (!ST.v11) {
    Object.entries(GOADD).forEach(([id, [at, add]]) => {
      const pl = PLN[id];
      if (!pl) return;
      if (pl.c) pl.c.splice(at, 0, ...Array(add).fill(null));
      if (pl.r) pl.r.splice(at, 0, ...Array(add).fill(null));
    });
    ST.v11 = 1;
  }
  const SLN = { p: "Membro", myth: "Mítica", car: "Veículo", gun: "Arma", gear: "Equipamento" };
  const SELL = { Comum: 60, Rara: 180, Épica: 450, Lendária: 1200, Mítica: 10000, Secreta: 0 };
  const GOLD = 2500,
    HIDE = 400;
  const score = (c) => {
    const m = score.m;
    if (!m) return (est(c).reduce((a, b) => a + b, 0) / 4) * 10;
    let v = m.get(c.i);
    if (v === undefined) {
      v = (est(c).reduce((a, b) => a + b, 0) / 4) * 10;
      m.set(c.i, v);
    }
    return v;
  };
  function elig(c, sl) {
    if (!cnt[c.i]) return false;
    if (sl === "p") return !c.kind && c.f !== "L" && (c.f !== "S" || !!c.lk.anti);
    if (sl === "myth") return c.r === "Mítica" && !c.kind;
    if (sl === "car") return c.kind === "car" && !c.lk.law;
    return c.kind === sl;
  }
  function team(g) {
    const used = new Set(),
      out = g.slots.map((sl) => ({ sl, c: null })),
      isP = (x) => x.sl === "p" || x.sl === "myth",
      best = (l) => {
        let o, s = -Infinity;
        for (const c of l) {
          const v = score(c);
          if (v > s) {
            s = v;
            o = c;
          }
        }
        return o;
      },
      base = (sl) => {
        const B = score.m ? (score.b = score.b || {}) : null;
        if (B && B[sl]) return B[sl];
        const l = D.filter((c) => elig(c, sl));
        if (B) B[sl] = l;
        return l;
      };
    out.forEach((x) => {
      if (!isP(x)) return;
      const o = best(base(x.sl).filter((c) => !used.has(c.i)));
      if (o) {
        used.add(o.i);
        x.c = o;
      }
    });
    out.forEach((x) => {
      if (isP(x)) return;
      const eq = out
        .filter((y) => y.c && isP(y))
        .map((y) => (EQ[y.c.i] || {})[x.sl])
        .filter((i) => i != null && D[i] && elig(D[i], x.sl) && !used.has(i))
        .map((i) => D[i]);
      const o = best(eq) || best(base(x.sl).filter((c) => !used.has(c.i)));
      if (o) {
        used.add(o.i);
        x.c = o;
      }
    });
    return out;
  }
  function chance(g, t) {
    goScale();
    if (t.some((x) => !x.c)) return 0;
    const sc = t.reduce((a, x) => a + score(x.c), 0) / t.length;
    return Math.round(
      Math.max(
        5,
        Math.min(
          95,
          55 +
            (sc - g.diff) * 2.2 -
            wanted * 6 -
            polPen(g) +
            bossB(t) +
            bondB(t) +
            localB(g, t) -
            pqPen(g) +
            wxB(g) +
            baseB(g, t) +
            luxB(t) +
            dogB() +
            pcB(g) +
            x12B(g, t) -
            repPen(g) -
            dfSab(),
        ),
      ),
    );
  }
  const MAINQ = ["g1", "g2", "g3", "g4", "g5", "g6"];
  const unlocked = (k) => {
    const g = GO[k];
    if (g.req) return !!done[g.req];
    const q = MAINQ.indexOf(g.id);
    return q <= 0 || !!done[MAINQ[q - 1]];
  };
  const eur = (v) => v.toLocaleString("pt-PT") + " €";
  const stars = (n) => {
    const k = Math.min(5, n);
    return "★".repeat(k) + "☆".repeat(5 - k) + (n >= 6 ? " 🪖" : "");
  };
  /* a lista dos golpes só se desenha quando está à vista; as caras das equipas chegam quando aparecem no ecrã */
  function golpes() {
    const gl = $("gl"),
      sec = gl && gl.closest("section");
    if (!gl) return;
    if (document.body.dataset.v !== "golpes" || (sec && sec.classList.contains("subhide"))) {
      golpes.dirty = true;
      return;
    }
    golpes.dirty = false;
    gsBarUI();
    score.m = new Map();
    score.b = null;
    try {
      goScale();
      gl.innerHTML = goBanner() + prBanner() + hxBanner() + insLine() + GO.map((g, k) => gCard(k)).join("");
    } finally {
      score.m = null;
      score.b = null;
    }
    lzScan(gl);
  }
  function lzPic(c) {
    return `<span class="im lz" data-pi="${c.i}"></span>`;
  }
  function lzIO() {
    if (lzIO.o !== undefined) return lzIO.o;
    lzIO.o =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (es) =>
              es.forEach((e) => {
                if (!e.isIntersecting) return;
                lzIO.o.unobserve(e.target);
                const c = D[+e.target.dataset.pi];
                if (c) e.target.innerHTML = pic(c);
                e.target.classList.remove("lz");
              }),
            { rootMargin: "700px 0px" },
          )
        : null;
    return lzIO.o;
  }
  function lzScan(root) {
    const o = lzIO();
    root.querySelectorAll(".im.lz").forEach((el) => {
      if (o) o.observe(el);
      else {
        el.innerHTML = pic(D[+el.dataset.pi]);
        el.classList.remove("lz");
      }
    });
  }
  function gCard(k) {
    {
      const g = GO[k];
      const lk = !unlocked(k),
        t = planTeam(g) || team(g),
        ch = chance(g, t),
        ok = !lk && t.every((x) => x.c),
        dn = !!done[g.id];
      return `<article class="gp ${lk ? "lock" : ""} ${dn ? "done" : ""}"><div class="gh"><span class="ge">${g.e}</span><div><h3>${esc(g.n)}</h3><div class="gmeta">${gsTag(g)}${wxTag(g)}<span>📍 ${esc(g.pl)}</span><span class="pfc2" style="--pc:${POLF[g.ag].col}">${POLF[g.ag].e} ${POLF[g.ag].n}</span>${g.pj ? `<span class="pfc2" style="--pc:${POLF.pji.col}">🕵️ PJI</span>` : ""}${g.army ? `<span class="pfc2" style="--pc:${POLF.army.col}">🪖 Exército</span>` : ""}<span>Dificuldade ${g.diff}</span><span>💵 ${eur(dn ? Math.round(g.rw * 0.4) : g.rw)}</span>${evBonus(g) ? `<span class="ok">✨ +${evBonus(g)}% bónus</span>` : ""}${dn ? `<span class="ok">✅ Concluído</span>` : ""}${planTeam(g) ? `<span class="ok">📋 Plano pronto</span>` : ""}</div></div></div>
    <p>${lk ? "🔒 Completa o golpe anterior para desbloquear." : esc(g.intro)}</p>
    <div class="slots">${t.map((x) => (x.c ? `<div class="slot2" title="${esc(x.c.nm)}">${lzPic(x.c)}<b>${esc(x.c.nm)}</b></div>` : `<div class="slot2 miss">Falta: ${SLN[x.sl]}</div>`)).join("")}</div>
    <div class="prob"><i><b style="width:${lk ? 0 : ch}%"></b></i><span>${lk ? "🔒 Bloqueado" : ok ? ch + "% de sucesso" : "Equipa incompleta"}</span></div>
    <div class="gbtn">${lk ? "" : `<button class="bb plb" data-plan="${g.id}">📋 Planear</button>`}<button class="go ${ok && hxLeft(dn) > 0 ? "hxw" : ""}" data-g="${k}" ${ok ? "" : "disabled"}>${ok && hxLeft(dn) > 0 ? `🚨 Daqui a ${hxShort(dn)}` : dn ? `🔁 Repetir · restam ${Math.max(0, HXR - hxRep().length)}` : "🎯 Executar golpe"}</button></div></article>`;
    }
  }
  function run(k) {
    const g = GO[k],
      t = team(g),
      ch = chance(g, t);
    if (!ch) return;
    const win = Math.random() * 100 < ch,
      first = !done[g.id];
    let txt, head, delta;
    useAdd(t, win);
    if (win) {
      mEv("golpe", 1);
      mEv("zona", 1, g.pl);
    }
    if (win) {
      const r = first ? g.rw : Math.round(g.rw * 0.4);
      sujo += r;
      done[g.id] = true;
      wanted = wUp(wanted + 1);
      head = "✅ Golpe bem-sucedido!";
      txt = g.win;
      delta = `+${eur(r)}`;
    } else {
      const fine = Math.round(euros * 0.1);
      euros -= fine;
      wanted = wUp(wanted + 2);
      head = "🚨 Correu mal!";
      txt = g.lose;
      delta = fine ? `Fiança: −${eur(fine)}` : "Escaparam sem perder nada";
    }
    maxW = Math.max(maxW, wanted);
    save();
    hud();
    golpes();
    ach();
    zone();
    $("rT").textContent = head;
    $("rG").textContent = g.e + " " + g.n;
    $("rX").textContent = txt;
    $("rD").textContent = delta + " · Procurado: " + stars(wanted);
    $("rTeam").innerHTML = t.map((x) => `<div class="slot2"><span class="im">${pic(x.c)}</span><b>${esc(x.c.nm)}</b></div>`).join("");
    $("dGolpe").showModal();
  }
  function sell() {
    let v = 0,
      n = 0;
    D.forEach((c) => {
      const k = cnt[c.i] || 0;
      if (k > 1) {
        v += (k - 1) * SELL[c.r];
        n += k - 1;
        cnt[c.i] = 1;
      }
    });
    euros += v;
    save();
    hud();
    album();
    zone();
    golpes();
    ach();
    note(n ? `Vendeste ${n} repetida${n > 1 ? "s" : ""} por ${eur(v)}.` : "Não tens cartas repetidas para vender.");
  }
  function hide() {
    if (!wanted) {
      note("Ninguém anda atrás de vocês. Por agora.");
      return;
    }
    if (!canPay(HIDE)) {
      note(`Precisas de ${eur(HIDE)} para ficares na sombra.`);
      return;
    }
    pay(HIDE);
    wanted--;
    WT = Date.now();
    save();
    hud();
    golpes();
    note("Uns dias escondidos na Foz baixaram uma estrela.");
  }
  function note(m) {
    toast(m);
  }
  function hud() {
    const own = D.filter((c) => cnt[c.i]).length;
    $("hN").textContent = own;
    $("hT").textContent = N;
    $("hE").textContent = eur(euros);
    $("hW").textContent = stars(wanted);
    $("hS").textContent = eur(Math.floor(sujo));
    $("tS").textContent = "💵 " + eur(Math.floor(sujo));
    document.body.classList.toggle("army", wanted >= 6);
    pbUI();
    $("hideBtn").disabled = !wanted;
    $("hInc").textContent = eur(incAll()) + "/h";
    const pp = Math.floor(pendAll()),
      po = Math.floor(opAll());
    $("hPend").textContent = eur(pp) + (po >= 1 ? ` · 📦 ${eur(po)}` : "");
    $("hCol").disabled = pp < 1;
    $("tE").textContent = eur(euros);
    $("tW").textContent = stars(wanted);
    if (document.body.dataset.v === "inicio") dash();
    if (document.body.dataset.v === "loja") shop();
    if (document.body.dataset.v === "negocios") negRefresh();
    if ($("dView").open && cur > -1) $("upg").innerHTML = upgUI(D[cur]);
  }
  function ach() {
    fbCheck();
    try {
      setPrizeChk();
    } catch (e) {
      errLog("setPrizeChk: " + e.message, e.stack);
    }
    try {
      znCheck();
    } catch (e) {}
    const has = (k) => D.filter((c) => c.kind === k).every((c) => cnt[c.i]);
    const A = [
      ["🎴", "Primeiro pacote", "Abre o teu primeiro pacote.", packs > 0],
      ["💸", "Primeiro golpe", "Conclui um golpe com sucesso.", Object.keys(done).length > 0],
      ["🚗", "Garagem cheia", "Junta todos os veículos.", has("car")],
      ["🎯", "Arsenal completo", "Junta todas as armas.", has("gun")],
      ["🧰", "Caixa de ferramentas", "Junta todo o equipamento.", has("gear")],
      ["✨", "Mítico", "Tira uma carta Mítica.", D.some((c) => c.r === "Mítica" && cnt[c.i])],
      ["💰", "A Família Venera", "Junta o Rui e a Wadilla.", D.filter((c) => c.r === "Mítica").every((c) => cnt[c.i])],
      ["⭐", "Mais procurado", "Chega às cinco estrelas.", maxW >= 5],
      ["🤑", "Milionário", "Junta 100 000 € de uma vez.", euros >= 100000],
      ["🏦", "Lendas da Invicta", "Conclui o Golpe Final.", !!done.g6],
      ["🏪", "Primeiro negócio", "Compra o teu primeiro negócio.", Object.keys(biz).length > 0],
      ["🏙️", "Magnata", "Tem 10 negócios ao mesmo tempo.", Object.keys(biz).length >= 10],
      ["👑", "Dono da Invicta", "Compra todos os negócios.", BIZ.every((c) => biz[c.i])],
      ["🗺️", "Grande Porto", "Conclui todos os golpes.", GO.every((g) => done[g.id])],
      ["🎆", "Festa na cidade", "Junta todos os eventos.", has("event")],
      ["🔓", "Mão de seda", "Abre um cofre na perfeição.", (ST.perfect || 0) > 0],
      ["👑", "Lenda da Invicta", "Chega a Lenda da Invicta na reputação.", rank() >= 5],
      ["🏛️", "Imortal da Invicta", "Chega ao nível máximo de reputação.", rank() >= RANKS.length - 1],
      ["🔍", "Caçador de segredos", "Descobre o teu primeiro segredo.", D.some((c) => c.kind === "sec" && cnt[c.i])],
      ["🕵️", "Detetive da Invicta", "Descobre os doze segredos.", D.filter((c) => c.kind === "sec").every((c) => cnt[c.i])],
      ["⚡", "Produtivo", "Ganha 10 pacotes na Rotina.", (PB.tot || 0) >= 10],
      ["📖", "Rato de biblioteca", "Regista 10 sessões de leitura.", ((PB.cnt || {}).ler || 0) >= 10],
      ["🔥", "Semana produtiva", "Sê produtivo sete dias seguidos.", ((PB.st && PB.st.s) || 0) >= 7],
      [
        "🎒",
        "Bem armado",
        "Dá arma, veículo e equipamento à mesma personagem.",
        Object.values(EQ).some((e) => e && e.gun != null && e.car != null && e.gear != null),
      ],
      ["🧺", "Lavandaria", "Lava 50 000 € de dinheiro sujo.", (ST.lav || 0) >= 50000],
      [
        "👔",
        "Patrão",
        "Tem três negócios com gerente.",
        Object.keys(BX).filter((k) => biz[k] && BX[k].m != null && cnt[BX[k].m]).length >= 3,
      ],
      ["☠️", "Império da cave", "Tem duas operações ilegais a funcionar.", BIZ.filter((c) => opOn(c)).length >= 2],
      ["🪖", "Estado de sítio", "Chega às seis estrelas.", maxW >= 6],
      ["🎬", "Invictawood", "Junta todas as estrelas de cinema.", D.filter((c) => c.f === "H").every((c) => cnt[c.i])],
      ["🦸", "Liga da Invicta", "Junta todos os heróis.", D.filter((c) => c.f === "S").every((c) => cnt[c.i])],
      ["🥤", "Lancheira cheia", "Junta todos os comes e bebes.", has("food")],
      ["🏆", "Colecionador de troféus", "Ganha cinco troféus em golpes.", D.filter((c) => c.kind === "trof" && cnt[c.i]).length >= 5],
      ["📋", "Mestre do plano", "Executa cinco golpes com plano.", (ST.plans || 0) >= 5],
      ["🏋️", "Rato de ginásio", "Completa dez treinos.", (ST.gym || 0) >= 10],
      ["🤝", "Laços fortes", "Faz um golpe com três laços ativos.", !!ST.bond3],
      [
        "👮",
        "Conhece o inimigo",
        "Junta todas as cartas da polícia.",
        D.filter((c) => !c.kind && (c.lk.pol || POLX[c.nm])).every((c) => cnt[c.i]),
      ],
      [
        "👨‍👩‍👧",
        "Família Venera",
        "Junta o Rui, o Bruno e a Carina.",
        ["Rui Venera", "Bruno Venera", "Carina Venera"].every((n) => {
          const c = D.find((x) => x.nm === n);
          return c && cnt[c.i];
        }),
      ],
      ["✨", "Brilho da Invicta", "Junta cinco cartas brilhantes.", Object.keys(SH).filter((i) => cnt[i]).length >= 5],
      ["🎯", "Mão firme", "Acerta três vezes na roleta da entrada.", (ST.rlt || 0) >= 3],
      ["🪩", "Rei da noite", "Junta todas as cartas da Noite da Invicta.", D.filter((c) => c.f === "N").every((c) => cnt[c.i])],
      ["🎓", "Doutor em golpes", "Junta todos os Académicos.", D.filter((c) => c.f === "U").every((c) => cnt[c.i])],
      [
        "👭",
        "Irmãs Amorim",
        "Junta a Wadilla e a Wallida.",
        ["Wadilla Amorim", "Wallida Amorim"].every((n) => {
          const c = D.find((x) => x.nm === n);
          return c && cnt[c.i];
        }),
      ],
      ["🛡️", "Ninguém toca no que é nosso", "Defende cinco ataques das gangues.", RV.w >= 5],
      ["🏴", "Bandeira negra", "Faz um contra-ataque bem-sucedido aos Corvos.", RV.cd >= 1],
      ["🐦‍⬛", "Rede de informadores", "Junta todas as cartas dos Corvos.", D.filter((c) => c.f === "R").every((c) => cnt[c.i])],
      ["🚔", "Do lado da lei", "Fecha o primeiro caso no Modo Lei.", (LE.ok || 0) >= 1],
      ["🎖️", "Sargento", "Chega a Sargento no Modo Lei.", leiRank() >= 3],
      ["🗓️", "Semana cumprida", "Abre o baú da semana.", (ST.chest || 0) >= 1],
      ["🎨", "Com estilo", "Desbloqueia um tema novo para a app.", COS.th.slice(1).some((x) => cosOk("th", x[0]))],
      [
        "💎",
        "Vida de luxo",
        "Equipa um relógio de luxo numa personagem.",
        Object.values(EQ).some((e) => e && e.lux != null && cnt[e.lux] && D[e.lux].lk.fx === "tempo"),
      ],
      ["🏠", "Base de operações", "Põe todas as salas da base no nível 1.", Object.keys(BROOM).every((k) => ((BS.lv || {})[k] || 0) >= 1)],
      ["🏗️", "Quartel-general", "Põe uma sala da base no nível 3.", Object.values(BS.lv || {}).some((v) => v >= 3)],
      ["🕳️", "Cave à prova de rusga", "Põe duas melhorias na mesma cave.", BIZ.some((c) => cvList(c).length >= 2)],
      ...obAch(),
      ["📚", "Álbum completo", "Junta todas as cartas (as de Natal e as da Temporada 1 não contam).", D.every((c) => cnt[c.i] || c.ed || c.t1)],
      ["🗺️", "Senhor dos bairros", "Chega ao ouro em 5 bairros.", Object.values(znStats()).filter((s) => znTierOf(s) >= 3).length >= 5],
      ["🏆", "Temporada 1 completa", "Junta as 24 cartas dos capítulos da Temporada 1.", D.filter((c) => c.t1 && c.cap).every((c) => cnt[c.i])],
      ["🌈", "Holográfica", "Ganha a primeira carta da Velha Guarda.", D.some((c) => c.f === "VG" && cnt[c.i])],
      ["👑", "A Velha Guarda", "Junta os seis mestres da Velha Guarda.", D.filter((c) => c.f === "VG").every((c) => cnt[c.i])],
      ["🎄", "Feliz Natal", "Abre o primeiro Pacote de Natal.", (XM.op || 0) >= 1],
      ["🎅", "Natal completo", "Junta todas as cartas de Natal.", D.filter((c) => c.ed === "natal").every((c) => cnt[c.i])],
    ];
    $("ach").innerHTML = A.map(
      (a) =>
        `<div class="ac ${a[3] ? "on" : ""}"><em>${a[3] ? a[0] : "🔒"}</em><strong>${esc(a[1])}</strong><span>${esc(a[2])}</span></div>`,
    ).join("");
    ACHN = A.filter((a) => a[3]).length;
    $("achN").textContent = ACHN + "/" + A.length;
    estUI();
    if (leiOn() && !ST.lei) {
      ST.lei = 1;
      save();
      setTimeout(() => toast("🚔 Modo Lei desbloqueado! Vai ao separador 🚓 Polícia.", "ok"), 1500);
    }
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".go");
    if (b && !b.disabled) startHeist(+b.dataset.g);
  });
  $("sellBtn").addEventListener("click", sell);
  $("hideBtn").addEventListener("click", hide);
  $("goldBtn").addEventListener("click", useGold);

