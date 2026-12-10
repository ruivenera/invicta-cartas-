  /* ================= Invicta 9.0: clima, missões, equipas, estilo e Modo Lei ================= */
  /* --- clima e calendário reais --- */
  function wxType(k) {
    return k === 0 || k === 1
      ? "sol"
      : k === 2 || k === 3
        ? "nuvem"
        : k === 45 || k === 48
          ? "nevoeiro"
          : k >= 51 && k <= 57
            ? "chuvisco"
            : (k >= 61 && k <= 67) || (k >= 80 && k <= 82)
              ? "chuva"
              : k >= 95
                ? "trovoada"
                : k >= 71 && k <= 86
                  ? "neve"
                  : "nuvem";
  }
  function wxSim() {
    const d = new Date(),
      seed = d.getFullYear() * 500 + d.getMonth() * 40 + d.getDate() + Math.floor(d.getHours() / 6) * 0.13,
      r = (Math.sin(seed * 91.7) + 1) / 2,
      wet = [0, 1, 2, 3, 9, 10, 11].includes(d.getMonth());
    return {
      ty:
        r < (wet ? 0.33 : 0.1)
          ? "chuva"
          : r < (wet ? 0.48 : 0.18)
            ? "chuvisco"
            : r < (wet ? 0.6 : 0.26)
              ? "nevoeiro"
              : r < 0.8
                ? "nuvem"
                : "sol",
      tp: wet ? 9 + Math.round(r * 7) : 18 + Math.round(r * 9),
      w: Math.round(r * 34),
      src: "sim",
      t: Date.now(),
    };
  }
  function wxNow() {
    return WX && WX.src === "live" && Date.now() - WX.t < 3 * 3.6e6 ? WX : wxSim();
  }
  async function wxFetch() {
    if (WX && WX.src === "live" && Date.now() - WX.t < 30 * 6e4) return;
    try {
      const r = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=41.15&longitude=-8.61&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=3&timezone=Europe%2FLisbon",
      );
      if (!r.ok) throw 0;
      const j = await r.json(),
        c = j.current,
        dl = j.daily;
      if (!c) throw 0;
      WX = { ty: wxType(c.weather_code), tp: Math.round(c.temperature_2m), w: Math.round(c.wind_speed_10m), src: "live", t: Date.now() };
      if (dl && Array.isArray(dl.weather_code))
        WX.fc = dl.weather_code.slice(0, 3).map((k, q) => ({ ty: wxType(k), mx: Math.round(dl.temperature_2m_max[q]), mn: Math.round(dl.temperature_2m_min[q]) }));
      try {
        localStorage.setItem("invictaWx", JSON.stringify(WX));
      } catch (e) {}
      golpes();
      todayUI();
    } catch (e) {}
  }
  function wxMods(g) {
    const w = wxNow(),
      out = [],
      d = new Date(),
      h = d.getHours(),
      wd = d.getDay(),
      zin = (z) => !g || z.includes(g.pl);
    if (w.ty === "nevoeiro") out.push({ e: "🌫️", t: "Nevoeiro: ninguém vê nada", v: 6 });
    else if (w.ty === "chuva") out.push({ e: "🌧️", t: "Chuva: estradas molhadas na fuga", v: -3 });
    else if (w.ty === "chuvisco") out.push({ e: "🌦️", t: "Chuvisco: pouca gente na rua", v: 2 });
    else if (w.ty === "trovoada") out.push({ e: "⛈️", t: "Trovoada: os alarmes disparam sozinhos", v: 5 });
    else if (w.ty === "neve") out.push({ e: "🌨️", t: "Neve: a cidade parou", v: -5 });
    else if (w.ty === "sol" && zin(WXZT)) out.push({ e: "☀️", t: "Sol: turistas por todo o lado", v: 3, z: g ? null : WXZT });
    if (w.w >= 40 && zin(WXZC)) out.push({ e: "💨", t: "Vento forte no mar", v: -4, z: g ? null : WXZC });
    if (h < 6) out.push({ e: "🌙", t: "Madrugada: a cidade dorme", v: 3 });
    else if (wd > 0 && wd < 6 && ((h >= 8 && h < 10) || (h >= 18 && h < 20)))
      out.push({ e: "🚗", t: "Hora de ponta: trânsito na fuga", v: -2 });
    CALP.forEach((p) => {
      if (p.on(d) && (!p.z || zin(p.z))) out.push({ e: p.e, t: `${p.n}: ${p.x}`, v: p.v, z: g ? null : p.z || null });
    });
    return out;
  }
  function wxB(g) {
    return wxMods(g).reduce((a, m) => a + m.v, 0);
  }
  function wxTag(g) {
    const l = wxMods(g),
      v = l.reduce((a, m) => a + m.v, 0);
    return v
      ? `<span class="wxc ${v > 0 ? "pos" : "neg"}" title="${esc(l.map((m) => m.t).join(" · "))}">${l.map((m) => m.e).join("")} ${v > 0 ? "+" : ""}${v}%</span>`
      : "";
  }
  function wxStrip() {
    const w = wxNow(),
      l = wxMods(null);
    return `<div class="wxs"><strong>${WXT[w.ty][0]} ${w.tp}°C no Porto · ${WXT[w.ty][1]}</strong><small>${w.src === "live" ? "Tempo real" : "Previsão da Invicta"}</small></div>${l.length ? `<div class="wxl">${l.map((m) => `<span class="${m.v > 0 ? "pos" : "neg"}">${m.e} ${esc(m.t)} <b>${m.v > 0 ? "+" : ""}${m.v}%</b>${m.z ? ` <small>em ${esc(m.z.slice(0, 3).join(", "))}${m.z.length > 3 ? "…" : ""}</small>` : ""}</span>`).join("")}</div>` : ""}`;
  }
  /* --- missões semanais --- */
  function wkKey() {
    const d = new Date(),
      t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())),
      dn = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - dn);
    const y = t.getUTCFullYear();
    return y + "-W" + String(Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7)).padStart(2, "0");
  }
  function mrng(s) {
    let a = 0;
    for (const ch of s) a = (a * 31 + ch.charCodeAt(0)) | 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function misGen() {
    const w = wkKey();
    if (MS.w === w && MS.l && MS.l.length) return;
    const r = mrng("invicta" + w),
      hasB = BIZ.some((c) => biz[c.i]),
      av = GO.filter((g, k) => unlocked(k));
    const ks = Object.keys(MISP).filter(
        (k) => ((k !== "defesa" && k !== "recolher") || hasB) && (k !== "operacao" || leiOn()) && (k !== "zona" || av.length),
      ),
      pick = [];
    while (pick.length < 5 && ks.length) pick.push(ks.splice(Math.floor(r() * ks.length), 1)[0]);
    MS = {
      w,
      l: pick.map((k) => {
        const m = MISP[k],
          o = { k, n: m.n[Math.floor(r() * m.n.length)], p: 0, c: 0, rw: m.rw };
        if (k === "zona") o.z = av[Math.floor(r() * av.length)].pl;
        return o;
      }),
      ch: 0,
    };
    save();
  }
  function mEv(k, v, z) {
    if (v === 0 || v < 0) return;
    famEv(k, v == null ? 1 : v);
    fsEv(k, v == null ? 1 : v);
    if (k === "lavar") VG.c.lav = (VG.c.lav || 0) + (v || 0);
    if (k === "roleta") VG.c.rol = (VG.c.rol || 0) + (v || 1);
    if (k === "plano") VG.c.plan = (VG.c.plan || 0) + (v || 1);
    misGen();
    let ch = false;
    MS.l.forEach((m) => {
      if (m.k !== k || m.p >= m.n || (k === "zona" && z !== m.z)) return;
      m.p = Math.min(m.n, m.p + (v == null ? 1 : v));
      ch = true;
      if (m.p >= m.n) toast(`🗓️ Missão cumprida: ${MISP[k].t(m.n, m.z)}. Recolhe o prémio no 📅 Hoje.`, "ok");
    });
    if (ch) {
      save();
      if (document.body.dataset.v === "inicio") misUI();
    }
  }
  function misUI() {
    const el = $("misBox");
    if (!el) return;
    misGen();
    const left = 7 - ((new Date().getDay() + 6) % 7),
      all = MS.l.every((m) => m.c),
      f = (v) => v.toLocaleString("pt-PT");
    el.innerHTML = `<div class="tdh"><h2>🗓️ Missões da semana</h2><span>Renovam ${left === 1 ? "amanhã" : `daqui a ${left} dias`}</span></div><div class="msl">${MS.l
      .map((m, j) => {
        const d = MISP[m.k],
          ok = m.p >= m.n;
        return `<div class="msi ${m.c ? "done" : ok ? "ok" : ""}"><em>${d.e}</em><div><strong>${esc(d.t(m.n, m.z))}</strong><i><b style="width:${Math.round((m.p / m.n) * 100)}%"></b></i><small>${f(m.p)} / ${f(m.n)} · prémio ${eur(m.rw)}</small></div>${m.c ? `<span class="msk">✅</span>` : `<button class="bb" data-msc="${j}" ${ok ? "" : "disabled"}>Recolher</button>`}</div>`;
      })
      .join("")}
  <div class="msi chest ${all && !MS.ch ? "ok" : ""} ${MS.ch ? "done" : ""}"><em>🎁</em><div><strong>Baú da semana</strong><small>${MS.ch ? "Já abriste o baú desta semana." : "Recolhe as cinco missões: +5 000 € e um ponto para a moldura Azul Invicta."}</small></div>${MS.ch ? `<span class="msk">✅</span>` : `<button class="bb rvgo" data-msch ${all ? "" : "disabled"}>Abrir</button>`}</div></div>`;
  }
  /* --- equipas guardadas --- */
  function tmCur(ctx) {
    if (ctx === "def") return rvSel().slice();
    if (ctx === "op") return (LE.sel || []).filter((i) => cnt[i]);
    const g = GO.find((x) => x.id === PSEL);
    if (!g) return [];
    const p = planGet(g);
    return g.slots.map((sl, j) => (sl === "p" || sl === "myth" ? p.c[j] : null)).filter((i) => i != null && cnt[i]);
  }
  function tmSave(j, ctx) {
    const l = tmCur(ctx);
    if (!l.length) {
      toast("Esta equipa está vazia.");
      return;
    }
    TM[j] = { c: l.slice(0, 8) };
    save();
    sfx("click");
    toast(`⭐ Equipa ${"ABC"[j]} guardada.`, "ok");
    tmRefresh(ctx);
  }
  function tmUse(j, ctx) {
    const T = TM[j];
    if (!T) return;
    const l = T.c.filter((i) => D[i] && cnt[i]);
    if (ctx === "def") RV.sel = l.filter((i) => elig(D[i], "p") && D[i].f !== "R").slice(0, 3);
    else if (ctx === "op") {
      LE.sel = l.filter((i) => leiAg(D[i])).slice(0, 3);
      if (!LE.sel.length) toast("Esta equipa não tem agentes da polícia.");
    } else {
      const g = GO.find((x) => x.id === PSEL);
      if (!g) return;
      const p = planGet(g),
        used = new Set(),
        done9 = new Set(),
        rest = l.slice(),
        isP = (sl) => sl === "p" || sl === "myth";
      g.slots.forEach((sl, k) => {
        if (!isP(sl)) return;
        const ix = rest.findIndex((i) => elig(D[i], sl) && !used.has(i));
        if (ix > -1) {
          const i = rest.splice(ix, 1)[0];
          p.c[k] = i;
          p.r[k] = spOf(D[i]);
          used.add(i);
          done9.add(k);
        }
      });
      g.slots.forEach((sl, k) => {
        if (!isP(sl) || done9.has(k)) return;
        const cur = p.c[k];
        if (cur != null && D[cur] && !used.has(cur) && elig(D[cur], sl)) {
          used.add(cur);
          return;
        }
        const o = D.filter((c) => elig(c, sl) && !used.has(c.i)).sort((a, b) => score(b) - score(a))[0];
        if (o) {
          p.c[k] = o.i;
          p.r[k] = spOf(o);
          used.add(o.i);
        }
      });
    }
    save();
    sfx("click");
    toast(`⭐ Equipa ${"ABC"[j]} aplicada.`);
    tmRefresh(ctx);
  }
  function tmRefresh(ctx) {
    if (ctx === "def") rivUI();
    else if (ctx === "op") opUI();
    else planUI();
  }
  function tmRow(ctx) {
    return `<div class="tmrow"><span class="tml">⭐ Equipas guardadas</span><div class="tmg">${[0, 1, 2]
      .map((j) => {
        const T = TM[j],
          l = T ? T.c.filter((i) => D[i] && cnt[i]) : [];
        return `<div class="tmb">${
          T
            ? `<button class="tmu" data-tmu="${j}" data-ctx="${ctx}" aria-label="Usar a equipa ${"ABC"[j]}"><b>${"ABC"[j]}</b><span class="tma">${l
                .slice(0, 4)
                .map((i) => `<span class="im">${pic(D[i])}</span>`)
                .join("")}${l.length > 4 ? `<small>+${l.length - 4}</small>` : ""}</span></button>`
            : `<span class="tme"><b>${"ABC"[j]}</b> vazia</span>`
        }<button class="tms" data-tms="${j}" data-ctx="${ctx}" aria-label="Guardar a equipa atual em ${"ABC"[j]}">💾</button></div>`;
      })
      .join("")}</div></div>`;
  }
  /* --- estilo: temas, costas e molduras --- */
  function cosOk(cat, id) {
    if (!id) return true;
    const fx = (k) => {
      const t = D.filter((c) => c.f === k);
      return t.length > 0 && t.every((c) => cnt[c.i]);
    };
    const R = {
      th: {
        noite: () => ACHN >= 10,
        azulejo: () => Object.keys(F).filter(fx).length >= 3,
        vinho: () => Object.keys(done).length >= 10,
        neon: () => fx("N"),
      },
      bk: {
        azulejo: () => (ST.mis || 0) >= 5,
        dourada: () => Object.keys(SH).filter((i) => cnt[i]).length >= 5,
        corvo: () => RV.cd >= 1,
        gni: () => leiRank() >= 1,
        t1: () => sxLv() >= 25,
      },
      fr: { granito: () => RV.w >= 3, ouro: () => ACHN >= 20, azul: () => (ST.chest || 0) >= 3, neon: () => leiRank() >= 3, t1: () => sxLv() >= 45 },
    };
    return !!(R[cat] && R[cat][id] && R[cat][id]());
  }
  function csApply() {
    const r = document.documentElement;
    [...r.classList].filter((c) => c.startsWith("th-")).forEach((c) => r.classList.remove(c));
    if (CS.th) r.classList.add("th-" + CS.th);
    const b = document.body;
    if (!b) return;
    [...b.classList].filter((c) => c.startsWith("fr-")).forEach((c) => b.classList.remove(c));
    if (CS.fr) b.classList.add("fr-" + CS.fr);
  }
  function cosProg(cat, id) {
    const fx = (k) => {
      const t = D.filter((c) => c.f === k);
      return t.length > 0 && t.every((c) => cnt[c.i]);
    };
    const nN = D.filter((c) => c.f === "N");
    const lx = (k) => [Math.min(LE.xp || 0, LRANK[k][0]), LRANK[k][0]];
    const P = {
      th: {
        noite: () => [ACHN, 10],
        azulejo: () => [Object.keys(F).filter(fx).length, 3],
        vinho: () => [Object.keys(done).length, 10],
        neon: () => [nN.filter((c) => cnt[c.i]).length, nN.length],
      },
      bk: {
        azulejo: () => [ST.mis || 0, 5],
        dourada: () => [Object.keys(SH).filter((i) => cnt[i]).length, 5],
        corvo: () => [RV.cd || 0, 1],
        gni: () => lx(1),
        t1: () => [sxLv(), 25],
      },
      fr: { granito: () => [RV.w || 0, 3], ouro: () => [ACHN, 20], azul: () => [ST.chest || 0, 3], neon: () => lx(3), t1: () => [sxLv(), 45] },
    };
    try {
      const r = P[cat] && P[cat][id] && P[cat][id]();
      return r ? [Math.min(r[0], r[1]), r[1]] : null;
    } catch (e) {
      return null;
    }
  }
  function estUI() {
    const el = $("estBox");
    if (!el) return;
    const G = [
      ["bk", "🎴 Costas das cartas", "Aparecem quando abres pacotes."],
      ["fr", "🖼️ Moldura das cartas", "Contorno à volta de todas as cartas."],
      ["th", "🎨 Tema da app", "Cores e fundo da app inteira."],
    ];
    const nm = (cat) => (COS[cat].find((x) => x[0] === (CS[cat] || "")) || COS[cat][0])[1];
    const pv = `<div class="esprev"><div class="esbk" aria-hidden="true"><div class="cback${CS.bk ? " bk-" + CS.bk : ""}"><div class="cbi">${LOGO}<b>INVICTA</b></div></div></div><div class="esin"><small>Em uso agora</small><b>🎴 Costas ${esc(nm("bk"))}</b><span>🖼️ Moldura: ${esc(nm("fr"))}</span><span>🎨 Tema: ${esc(nm("th"))}</span></div></div>`;
    el.innerHTML = pv + G.map(([cat, t, d]) => {
      const L = COS[cat],
        nOk = L.filter(([id]) => cosOk(cat, id)).length;
      return `<div class="esg"><div class="esh"><b>${t}</b><small>${nOk} de ${L.length} · ${d}</small></div><div class="csg">${L.map(([id, n, e, req]) => {
        const ok = cosOk(cat, id),
          on = (CS[cat] || "") === id,
          pr = ok ? null : cosProg(cat, id);
        const bar = pr ? `<span class="csbar" aria-hidden="true"><i style="width:${Math.round((pr[0] / pr[1]) * 100)}%"></i></span><small class="csq">${pr[0].toLocaleString("pt-PT")} de ${pr[1].toLocaleString("pt-PT")}</small>` : "";
        return `<button class="cst ${on ? "on" : ""} ${ok ? "" : "lk"} cs-${cat}-${id || "base"}" data-cs="${cat}:${id}" ${ok ? "" : 'aria-disabled="true"'} aria-pressed="${on}"><span class="csp" aria-hidden="true"></span><em>${ok ? e : "🔒"}</em><b>${esc(n)}</b><small>${ok ? (on ? "✅ Em uso" : "Toca para usar") : esc(req)}</small>${bar}</button>`;
      }).join("")}</div></div>`;
    }).join("");
  }
  /* --- Modo Lei --- */
  function leiAg(c) {
    const f = c && !c.kind ? forceOf(c) : null;
    return f === "psi" || f === "gni" || f === "pji";
  }
  function leiCards() {
    return D.filter((c) => cnt[c.i] && leiAg(c));
  }
  function leiOn() {
    return leiCards().length >= 3;
  }
  function leiRank() {
    let k = 0;
    LRANK.forEach((r, j) => {
      if ((LE.xp || 0) >= r[0]) k = j;
    });
    return k;
  }
  function leiDay() {
    if (LE.d !== today()) {
      LE.d = today();
      LE.n = 0;
    }
  }
  function opAb(sel) {
    const ab = { p: 1, b: 1, a: 0 };
    sel.forEach((i) => {
      const c = D[i],
        f = forceOf(c),
        x = c.r === "Épica" || c.r === "Lendária" ? 2 : 1;
      if (f === "pji") ab.p += x;
      else if (f === "psi") ab.b += x;
      else if (f === "gni") ab.a += 1;
      const s = spOf(c);
      if (f !== "pji" && (s === "cerebro" || s === "vigia")) ab.p++;
    });
    return ab;
  }
  function agTxt(c) {
    const f = forceOf(c),
      x = c.r === "Épica" || c.r === "Lendária" ? 2 : 1,
      s = spOf(c);
    return (
      (f === "pji"
        ? `🔍 +${x} ${x > 1 ? "pistas" : "pista"}`
        : f === "psi"
          ? `🚧 +${x} ${x > 1 ? "barreiras" : "barreira"}`
          : "⚡ +1 atalho") + (f !== "pji" && (s === "cerebro" || s === "vigia") ? " · 🔍 +1 pista" : "")
    );
  }
  function leiNew() {
    leiDay();
    if (LE.n >= 3 || LE.c) return;
    const pool = D.filter((c) => !c.kind && !["L", "V", "S", "VG"].includes(c.f) && !c.ed && relOk(c) && c.r !== "Mítica" && c.r !== "Secreta"),
      R = pool.filter((c) => c.f === "R"),
      src = Math.random() < 0.4 && R.length ? R : pool,
      cul = src[Math.floor(Math.random() * src.length)];
    const sh = (a) =>
        a
          .map((x) => [Math.random(), x])
          .sort((a, b) => a[0] - b[0])
          .map((x) => x[1]),
      others = sh(pool.filter((c) => c.i !== cul.i)),
      sim = others.filter((c) => c.f === cul.f || spOf(c) === spOf(cul) || c.pl === cul.pl || c.r === cul.r);
    let sus = [...new Set([...sim, ...others])].slice(0, 3);
    const AT = [
      ["f", (c) => c.f, (c) => `🗂️ Pertence a ${F[c.f].e} ${F[c.f].n}`],
      ["s", (c) => spOf(c), (c) => `${SPC[spOf(c)][0]} É especialista: ${SPC[spOf(c)][1]}`],
      ["p", (c) => c.pl, (c) => `📍 Foi visto em ${c.pl}`],
      ["r", (c) => c.r, (c) => `💎 É uma carta ${c.r}`],
      ["n", (c) => c.nk[0].toUpperCase(), (c) => `🎭 A alcunha começa por “${c.nk[0].toUpperCase()}”`],
    ];
    const at = sh(AT);
    let rem = sus.slice();
    const cl = [];
    for (const [k, fn, tx] of at) {
      if (!rem.length) break;
      const v = fn(cul);
      if (rem.some((c) => fn(c) !== v)) {
        cl.push(tx(cul));
        rem = rem.filter((c) => fn(c) === v);
      }
    }
    if (rem.length) {
      sus = sus.filter((c) => !rem.includes(c));
      const fl = others.filter((c) => c.f !== cul.f && !sus.includes(c));
      while (sus.length < 3 && fl.length) sus.push(fl.shift());
      if (!cl.some((x) => x.startsWith("🗂️"))) cl.push(AT[0][2](cul));
    }
    const g = GO[Math.floor(Math.random() * GO.length)],
      diff = 1 + Math.floor(Math.random() * 3);
    LE.c = {
      st: "brief",
      cr: LCRIME[Math.floor(Math.random() * LCRIME.length)],
      pl: g.pl,
      cul: cul.i,
      sus: sh([cul, ...sus]).map((c) => c.i),
      cl,
      diff,
    };
    save();
    opUI();
  }
  const opK = (r, c) => r + "," + c,
    opMan = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
  function opNB(r, c) {
    return [
      [r - 1, c],
      [r + 1, c],
      [r, c - 1],
      [r, c + 1],
    ].filter(([a, b]) => a >= 0 && a < 6 && b >= 0 && b < 5);
  }
  function opBfs(from, blk) {
    const d = {},
      q = [from];
    d[opK(...from)] = 0;
    while (q.length) {
      const [r, c] = q.shift(),
        k = d[opK(r, c)];
      for (const [a, b] of opNB(r, c)) {
        const kk = opK(a, b);
        if (kk in d || blk(a, b)) continue;
        d[kk] = k + 1;
        q.push([a, b]);
      }
    }
    return d;
  }
  function opStart() {
    const c = LE.c,
      s = (LE.sel || []).filter((i) => cnt[i] && leiAg(D[i]));
    if (!s.length) return;
    leiDay();
    if (LE.n >= 3) return;
    LE.n++;
    c.ab = opAb(s);
    c.ag = s.slice();
    c.st = "inv";
    save();
    sfx("click");
    opUI();
  }
  function opAccuse(i) {
    const c = LE.c;
    if (!c || c.st !== "inv") return;
    c.pick = i;
    c.ok = i === c.cul;
    const t = Math.random() < 0.5 ? 0 : 1;
    c.m = {
      p: [5, 2],
      v: [0, Math.floor(Math.random() * 5)],
      h: [
        [5, 0],
        [5, 4],
      ],
      t,
      t0: t,
      bar: [],
      b: c.ab.b,
      a: c.ab.a,
      mode: null,
      turn: 0,
      max: 14,
      msg: c.ok
        ? "🎯 Suspeito certo! Já sabes para que esconderijo vai."
        : "🤔 Não era este. O verdadeiro suspeito fugiu e não sabes para onde vai.",
    };
    c.st = "cerco";
    save();
    sfx(c.ok ? "Rara" : "lose");
    opUI();
  }
  function opMoves() {
    const m = LE.c.m;
    if (m.mode === "bar")
      return [...Array(30)]
        .map((_, k) => [Math.floor(k / 5), k % 5])
        .filter(
          ([r, c]) =>
            !(r === m.p[0] && c === m.p[1]) &&
            !(r === m.v[0] && c === m.v[1]) &&
            !m.h.some((h) => h[0] === r && h[1] === c) &&
            !m.bar.some((b) => b[0] === r && b[1] === c),
        );
    const lim = m.mode === "atalho" ? 2 : 1,
      d = opBfs(m.p, () => false);
    return Object.entries(d)
      .filter(([k, v]) => v >= 1 && v <= lim)
      .map(([k]) => k.split(",").map(Number));
  }
  function opVan() {
    const m = LE.c.m,
      P = m.p,
      H = m.h[m.t],
      isB = (r, c) => m.bar.some((b) => b[0] === r && b[1] === c),
      blk = (r, c) => isB(r, c) || (r === P[0] && c === P[1]);
    const opts = opNB(m.v[0], m.v[1]).filter(([a, b]) => !blk(a, b));
    if (!opts.length) return "trap";
    if (opts.some((o) => o[0] === H[0] && o[1] === H[1])) {
      m.v = H.slice();
      return "esc";
    }
    const d = opBfs(H, blk),
      dp = opBfs(P, () => false),
      sc = (o) => {
        const dd = d[opK(...o)],
          pd = dp[opK(...o)];
        return (dd == null ? 30 : dd) + (pd <= 1 ? 3 : 0) + Math.random() * 3;
      };
    opts.sort((A, B) => sc(A) - sc(B));
    m.v = opts[0];
    return "";
  }
  function opEnd(win, why) {
    const c = LE.c,
      m = c.m;
    c.st = "fim";
    c.win = win;
    c.why = why;
    let x = "";
    if (win) {
      const r = 500 + 300 * c.diff,
        xp = 30 + 10 * c.diff + (c.ok ? 15 : 0),
        cu = D[c.cul];
      euros += r;
      LE.xp = (LE.xp || 0) + xp;
      LE.ok = (LE.ok || 0) + 1;
      mEv("operacao", 1);
      if (cu.f === "R" && RV.lv > 1) {
        RV.lv--;
        x = " Os Corvos perderam força: −1 estrela.";
      }
      c.res = `+${eur(r)} limpos e +${xp} pontos de serviço.${x}`;
      sfx("win");
    } else {
      LE.xp = (LE.xp || 0) + 5;
      LE.fail = (LE.fail || 0) + 1;
      c.res = "+5 pontos de serviço pela tentativa.";
      sfx("lose");
    }
    save();
    hud();
    ach();
    opUI();
  }
  function opStep(r, c) {
    const L = LE.c;
    if (!L || L.st !== "cerco") return;
    const m = L.m;
    if (!opMoves().some((x) => x[0] === r && x[1] === c)) return;
    if (m.mode === "bar") {
      m.bar.push([r, c]);
      m.b--;
      m.mode = null;
      m.msg = "🚧 Barreira montada. O suspeito não passa por aí.";
      save();
      opUI();
      return;
    }
    if (m.mode === "atalho") {
      m.a--;
      m.mode = null;
    }
    m.p = [r, c];
    opTurn();
  }
  function opWait() {
    const L = LE.c;
    if (!L || L.st !== "cerco") return;
    L.m.mode = null;
    opTurn();
  }
  function opTurn() {
    const m = LE.c.m;
    if (opMan(m.p, m.v) <= 1) {
      opEnd(true, "Apanhado! Encostaste a patrulha ao suspeito.");
      return;
    }
    const r = opVan();
    m.turn++;
    if (r === "esc") {
      opEnd(false, "O suspeito chegou ao esconderijo.");
      return;
    }
    if (r === "trap") {
      opEnd(true, "Encurralado entre as barreiras e a patrulha!");
      return;
    }
    if (opMan(m.p, m.v) <= 1) {
      opEnd(true, "O suspeito meteu-se mesmo ao lado da patrulha!");
      return;
    }
    if (m.turn >= m.max) {
      opEnd(false, "O suspeito perdeu-se no trânsito. Acabou o tempo.");
      return;
    }
    m.msg = `🚐 O suspeito avançou. Faltam ${m.max - m.turn} jogadas.`;
    save();
    opUI();
  }
  function opChaseUI() {
    const L = LE.c,
      m = L.m,
      X = (k) => 36 + k * 72,
      Y = (r) => 30 + r * 62,
      mv = L.st === "cerco" ? opMoves() : [],
      kn = L.ok;
    let s = `<svg class="opgrid" viewBox="0 0 360 372" role="img" aria-label="Mapa do cerco"><rect width="360" height="372" rx="16" fill="#1a2140"/><g stroke="#33406a" stroke-width="12" stroke-linecap="round">${[0, 1, 2, 3, 4, 5].map((r) => `<path d="M${X(0)} ${Y(r)}H${X(4)}"/>`).join("")}${[0, 1, 2, 3, 4].map((k) => `<path d="M${X(k)} ${Y(0)}V${Y(5)}"/>`).join("")}</g>`;
    for (let r = 0; r < 6; r++)
      for (let k = 0; k < 5; k++) {
        const on = mv.some((x) => x[0] === r && x[1] === k);
        s += `<circle cx="${X(k)}" cy="${Y(r)}" r="${on ? 16 : 7}" class="nd ${on ? "mv" : ""} ${m.mode === "bar" && on ? "bar" : ""}" data-opn="${r},${k}"/>`;
      }
    m.h.forEach((h, j) => {
      const lab = kn ? (j === m.t0 ? "🏠" : "✖️") : "❓";
      s += `<g transform="translate(${X(h[1])} ${Y(h[0])})" pointer-events="none"><circle r="21" fill="none" stroke="${kn && j === m.t0 ? "#e63946" : "#8fa0d8"}" stroke-width="3" stroke-dasharray="${kn && j === m.t0 ? "0" : "5 4"}"/><text y="7" text-anchor="middle" font-size="20">${lab}</text></g>`;
    });
    m.bar.forEach(
      (b) => (s += `<text x="${X(b[1])}" y="${Y(b[0]) + 8}" text-anchor="middle" font-size="22" pointer-events="none">🚧</text>`),
    );
    s += `<text x="${X(m.v[1])}" y="${Y(m.v[0]) + 9}" text-anchor="middle" font-size="26" pointer-events="none">🚐</text><text x="${X(m.p[1])}" y="${Y(m.p[0]) + 9}" text-anchor="middle" font-size="26" pointer-events="none">🚓</text></svg>`;
    let h = `<div class="opch"><p class="opmsg2">${esc(m.msg || "")}</p>${s}`;
    if (L.st === "cerco")
      h += `<p class="oprule">Toca num cruzamento iluminado para andar. Apanhas o suspeito se ficares ao lado dele. Ele tem de andar sempre; tu podes esperar. Jogada ${m.turn + 1} de ${m.max}.</p><div class="opbt"><button class="bb" data-opw>⏸️ Esperar</button><button class="bb ${m.mode === "atalho" ? "on" : ""}" data-opa ${m.a > 0 ? "" : "disabled"}>⚡ Atalho (${m.a})</button><button class="bb ${m.mode === "bar" ? "on" : ""}" data-opb ${m.b > 0 ? "" : "disabled"}>🚧 Barreira (${m.b})</button></div>`;
    else
      h += `<div class="rvres ${L.win ? "w" : "l"}"><strong>${L.win ? "✅ Caso fechado" : "❌ O suspeito escapou"}</strong><p>${esc(L.why)} O culpado era ${esc(D[L.cul].nm)}, “${esc(D[L.cul].nk)}”.</p><small>${esc(L.res)}</small></div><button class="bb rvgo" data-opclose>📂 Arquivar o caso</button>`;
    return h + "</div>";
  }
  function opUI() {
    const el = $("opBox");
    if (!el) return;
    leiDay();
    const lc = leiCards(),
      rk = leiRank(),
      nx = LRANK[rk + 1];
    if (!leiOn()) {
      el.innerHTML = `<div class="oplock"><em>🔒</em><div><strong>Modo Lei bloqueado</strong><p>Junta 3 cartas de agentes da PSI, da GNI ou da PJI para desbloquear. Tens ${lc.length} de 3.</p><div class="rvbar"><i style="width:${Math.min(100, (lc.length / 3) * 100)}%"></i></div><small>Saem nos pacotes e no mercado negro. Vê quem te falta em 👮 Efetivos.</small></div></div>`;
      return;
    }
    let h = `<button class="w2gob" data-w2go="esq"><em>🚓</em><span><b>Entrar na esquadra</b><small>Os teus agentes, a central de ocorrências e as celas</small></span><i aria-hidden="true">›</i></button><div class="oprk"><span class="opbadge">🎖️</span><div><small>O teu posto</small><strong>${LRANK[rk][1]}</strong><div class="rvbar"><i style="width:${nx ? Math.round((((LE.xp || 0) - LRANK[rk][0]) / (nx[0] - LRANK[rk][0])) * 100) : 100}%"></i></div><small>${LE.xp || 0} pontos de serviço${nx ? ` · faltam ${nx[0] - (LE.xp || 0)} para ${nx[1]}` : " · posto máximo"} · ✅ ${LE.ok || 0} casos fechados</small></div></div>`;
    const c = LE.c;
    if (!c) {
      h +=
        LE.n >= 3
          ? `<p class="rvcalm">😴 Os agentes estão de folga. Amanhã há mais três casos.</p>`
          : `<div class="rvc"><strong>📂 Central de ocorrências</strong><p>Tens ${3 - LE.n} ${3 - LE.n === 1 ? "caso" : "casos"} por abrir hoje. Cada caso: escolhes os agentes, descobres o suspeito pelas pistas e montas o cerco.</p><button class="bb rvgo" data-opnew>📂 Abrir um caso novo</button></div>`;
      el.innerHTML = h;
      return;
    }
    h += `<div class="opcase"><strong>🚨 ${esc(c.cr)} em ${esc(c.pl)}</strong><small>Dificuldade ${"★".repeat(c.diff)}${"☆".repeat(3 - c.diff)} · prémio ${eur(500 + 300 * c.diff)}</small></div>`;
    if (c.st === "brief") {
      const s = (LE.sel || []).filter((i) => cnt[i] && leiAg(D[i])),
        ab = opAb(s),
        RO = { Lendária: 0, Épica: 1, Rara: 2, Comum: 3 };
      h += `<p class="rvsel">${s.length ? `👮 Na operação: <b>${s.map((i) => esc(D[i].nm)).join(", ")}</b>` : "👮 Escolhe até 3 agentes na lista."}</p><p class="opab">🔍 Pistas <b>${ab.p}</b> · 🚧 Barreiras <b>${ab.b}</b> · ⚡ Atalhos <b>${ab.a}</b></p><button class="bb rvgo opgo" data-opinv ${s.length ? "" : "disabled"}>🔍 Começar a investigação</button>${tmRow("op")}<h3 class="hq">👮 Agentes <small>(a PJI dá pistas, a PSI dá barreiras e a GNI dá atalhos)</small></h3><div class="rvp">${lc
        .sort((a, b) => (RO[a.r] ?? 4) - (RO[b.r] ?? 4))
        .map(
          (a) =>
            `<button class="eqo ${s.includes(a.i) ? "on" : ""}" data-opag="${a.i}"><span class="im">${pic(a)}</span><span><b>${esc(a.nm)}</b><small>${POLF[forceOf(a)].e} ${POLF[forceOf(a)].n} · ${agTxt(a)}</small></span></button>`,
        )
        .join("")}</div>`;
    } else if (c.st === "inv") {
      const ns = Math.min(c.cl.length, c.ab.p);
      h += `<h3 class="hq">🔍 Pistas</h3><ul class="opcl">${c.cl.map((x, j) => `<li class="${j < ns ? "" : "lk"}">${j < ns ? esc(x) : "🔒 Pista por descobrir: precisas de mais agentes da PJI ou de especialistas."}</li>`).join("")}</ul><h3 class="hq">🕵️ Quem foi? Toca no suspeito</h3><div class="rvp opsus">${c.sus
        .map((i) => {
          const s = D[i],
            sp = spOf(s);
          return `<button class="eqo" data-opsus="${i}"><span class="im">${pic(s)}</span><span><b>${esc(s.nm)}</b><small>“${esc(s.nk)}” · ${F[s.f].e} ${esc(F[s.f].n)} · ${sp ? SPC[sp][0] + " " + SPC[sp][1] : ""} · 📍 ${esc(s.pl)} · ${s.r}</small></span></button>`;
        })
        .join("")}</div>`;
    } else h += opChaseUI();
    el.innerHTML = h;
  }
  function psSet(s) {
    if (!s) s = leiOn() ? "ops" : "piquete";
    PSUB = s;
    document.querySelectorAll("[data-ps]").forEach((el) => el.classList.toggle("subhide", el.dataset.ps !== s));
    document.querySelectorAll("[data-pss]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.pss === s ? "true" : "false"));
    if (s === "ops") opUI();
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const mc = t.closest("[data-msc]");
    if (mc) {
      const m = MS.l[+mc.dataset.msc];
      if (m && m.p >= m.n && !m.c) {
        m.c = 1;
        euros += m.rw;
        ST.mis = (ST.mis || 0) + 1;
        save();
        hud();
        ach();
        misUI();
        sfx("coin");
        toast(`🗓️ +${eur(m.rw)} limpos.`, "ok");
      }
      return;
    }
    if (t.closest("[data-msch]")) {
      if (MS.l.every((m) => m.c) && !MS.ch) {
        MS.ch = 1;
        euros += 5000;
        ST.chest = (ST.chest || 0) + 1;
        save();
        hud();
        ach();
        misUI();
        sfx("Lendária");
        confetti(false);
        toast("🎁 Baú da semana: +5 000 € limpos!", "ok");
      }
      return;
    }
    const tu = t.closest("[data-tmu]");
    if (tu) {
      tmUse(+tu.dataset.tmu, tu.dataset.ctx);
      return;
    }
    const ts = t.closest("[data-tms]");
    if (ts) {
      tmSave(+ts.dataset.tms, ts.dataset.ctx);
      return;
    }
    const cs = t.closest("[data-cs]");
    if (cs) {
      const [cat, id] = cs.dataset.cs.split(":");
      if (!cosOk(cat, id)) {
        const pr = cosProg(cat, id);
        toast("🔒 " + COS[cat].find((x) => x[0] === id)[3] + " para desbloquear" + (pr ? ` (vais em ${pr[0]} de ${pr[1]}).` : "."));
        return;
      }
      CS[cat] = id;
      save();
      csApply();
      estUI();
      cfgUI();
      sfx("click");
      return;
    }
    const pss = t.closest("[data-pss]");
    if (pss) {
      psSet(pss.dataset.pss);
      sfx("click");
      return;
    }
    if (t.closest("[data-opnew]")) {
      leiNew();
      return;
    }
    const oa = t.closest("[data-opag]");
    if (oa) {
      const i = +oa.dataset.opag;
      let s = (LE.sel || []).filter((x) => cnt[x] && leiAg(D[x]));
      s = s.includes(i) ? s.filter((x) => x !== i) : s.length >= 3 ? [...s.slice(1), i] : [...s, i];
      LE.sel = s;
      save();
      opUI();
      return;
    }
    if (t.closest("[data-opinv]")) {
      opStart();
      return;
    }
    const os = t.closest("[data-opsus]");
    if (os) {
      opAccuse(+os.dataset.opsus);
      return;
    }
    const on = t.closest("[data-opn]");
    if (on) {
      const [r, c] = on.dataset.opn.split(",").map(Number);
      opStep(r, c);
      return;
    }
    if (t.closest("[data-opw]")) {
      opWait();
      return;
    }
    if (t.closest("[data-opa]") && LE.c && LE.c.m) {
      const m = LE.c.m;
      m.mode = m.mode === "atalho" ? null : "atalho";
      opUI();
      return;
    }
    if (t.closest("[data-opb]") && LE.c && LE.c.m) {
      const m = LE.c.m;
      m.mode = m.mode === "bar" ? null : "bar";
      opUI();
      return;
    }
    if (t.closest("[data-opclose]")) {
      LE.c = null;
      save();
      opUI();
      return;
    }
  });
  wxFetch();
  setInterval(wxFetch, 30 * 6e4);
  misGen();
