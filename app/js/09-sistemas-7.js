  /* ================= Invicta 7.0: sistemas ================= */
  /* especialistas e laços */
  function spOf(c) {
    if (!c || c.kind) return null;
    return c.lk.sp || SPX[c.nm] || ["cerebro", "musculo", "fuga", "disfarce"][c.st.indexOf(Math.max(...c.st))];
  }
  function spLvC(c) {
    return (SPL[c.r] || 1) + Math.floor((lvl(c) - 1) / 2);
  }
  function spLv(sp, t) {
    t = t || (H && H.t) || [];
    let m = 0;
    t.forEach((x) => {
      if (!x.c || x.c.kind || (x.sl !== "p" && x.sl !== "myth")) return;
      const role = x.role || spOf(x.c);
      if (role !== sp) return;
      const v = spOf(x.c) === sp ? spLvC(x.c) : Math.max(1, Math.floor(spLvC(x.c) / 2));
      if (v > m) m = v;
    });
    return m;
  }
  function specB(t) {
    return Math.min(20, Math.round(spLv("cerebro", t) * 2 + spLv("musculo", t) * 1.5 + spLv("fuga", t) * 2 + spLv("tiro", t) * 1.5));
  }
  function bondsIn(t) {
    const s = new Set(t.filter((x) => x.c).map((x) => x.c.i));
    return LIDX.filter((b) => b.ids.every((i) => s.has(i)));
  }
  function bondB(t) {
    const l = bondsIn(t);
    return Math.max(
      -9,
      Math.min(
        15,
        l.reduce((a, b) => a + b.v, 0),
      ),
    );
  }
  function localB(g, t) {
    return t.some((x) => x.c && !x.c.kind && x.c.pl === g.pl) ? 3 : 0;
  }
  function evOnly(g) {
    return evBonus(g) - D.filter((c) => (c.kind === "sec" || c.kind === "trof") && cnt[c.i]).length;
  }
  function spBadge(c) {
    const s = spOf(c);
    if (!s || c.f === "L" || (c.f === "S" && !c.lk.anti)) return "";
    return `<span class="spb" title="${SPC[s][1]} ${spLvC(c)}">${SPC[s][0]}${spLvC(c)}</span>`;
  }
  function bondTalk(t) {
    const l = bondsIn(t);
    if (!l.length) return "";
    return `<div class="btalk">${l
      .slice(0, 3)
      .map((b) => `<p><b>${b.v > 0 ? "🤝" : "⚡"} ${esc(b.t)} ${b.v > 0 ? "+" : ""}${b.v}%</b><br>${esc(b.l)}</p>`)
      .join("")}</div>`;
  }
  /* piquete */
  function pqIdx(t) {
    const b = Math.floor((t || Date.now()) / PQH);
    return Math.abs((b * 2654435761) % 4294967296) % DUOS.length;
  }
  function pqNow(t) {
    t = t || Date.now();
    const d = DUOS[pqIdx(t)];
    return Object.assign({}, d, {
      ai: D.findIndex((c) => c.nm === d.a),
      bi: D.findIndex((c) => c.nm === d.b),
      vi: D.findIndex((c) => c.nm === d.v),
      end: (Math.floor(t / PQH) + 1) * PQH,
    });
  }
  function pqPen(g) {
    const p = pqNow();
    if (p.z !== g.pl) return 0;
    return cnt[p.ai] && cnt[p.bi] ? 4 : 8;
  }
  /* táticas e planos */
  function tacB(g, p, t) {
    const o = { b: 0, al: 0, app: "stealth", n: [] };
    if (!p || !p.t) return o;
    const T = p.t,
      add = (v, s) => {
        o.b += v;
        o.n.push(`${s} ${v >= 0 ? "+" : ""}${v}%`);
      };
    if (T.h === "mad") {
      add(4, "🌙");
      o.al += 10;
    } else if (T.h === "pon") {
      add(3 + Math.round(pqPen(g) / 2), "🚦");
    } else if (T.h === "evt") {
      const e = evOnly(g);
      add(e ? e : -4, "🎉");
    }
    o.app = { fur: "stealth", dis: "fast", for: "force" }[T.e] || "stealth";
    if (T.e === "dis") {
      const v = 2 * spLv("disfarce", t);
      if (v) add(v, "🎭");
    }
    if (T.v === "arr") add(3 * spLv("cofre", t), "🔓");
    else if (T.v === "exp") {
      if (t.some((x) => x.sl === "gear" && x.c)) {
        add(8, "🧨");
        o.al += 20;
      } else add(-4, "🧨");
    } else if (T.v === "int") add(localB(g, t) ? 10 : -5, "🤝");
    const car = t.find((x) => x.sl === "car" && x.c);
    if (T.f === "rap") add(car ? Math.round(est(car.c)[0] / 2) : 0, "🏎️");
    else if (T.f === "tro") add(4, "🔁");
    else if (T.f === "esp") add(car && ["boat", "speed", "jet", "heli"].includes(car.c.lk.body) ? 10 : -6, "🚁");
    if (p.i) add(5, "📸");
    o.lm = 1;
    const np = t.filter((x) => x.c && !x.c.kind && (x.sl === "p" || x.sl === "myth")).length;
    if (T.c === "rad") add(2 + 3 * spLv("hacker", t), "📻");
    else if (T.c === "blq") {
      const bq = D.find((c) => c.nm === "Bloqueador de Sinal");
      if (bq && cnt[bq.i]) {
        add(5, "📵");
        o.al -= 10;
      } else add(-2, "📵");
    } else if (T.c === "sil") add(np <= 2 ? 3 : -3, "🤐");
    if (T.d === "alm") {
      add(4, "🚨");
      o.al += 10;
    } else if (T.d === "fes") {
      const wd = new Date().getDay();
      add(wd === 0 || wd === 6 ? 5 : 1, "🎉");
    }
    if (T.s === "tud") {
      add(-4, "💰");
      o.lm = 1.2;
    } else if (T.s === "ess") {
      add(5, "⏱️");
      o.lm = 0.8;
    }
    if (p.x) {
      if (p.x.inf) add(6, "🕵️");
      if (p.x.rot) add(3, "🧭");
      if (p.x.ens) {
        add(4, "🧪");
        o.al -= 10;
      }
    }
    o.b = Math.max(-15, Math.min(40, o.b));
    return o;
  }
  function planTeam(g) {
    const p = PLN[g.id];
    if (!p || !p.c) return null;
    const used = new Set(),
      out = g.slots.map((sl, k) => {
        const ci = p.c[k],
          c = ci != null && D[ci] && elig(D[ci], sl) && !used.has(ci) ? D[ci] : null;
        if (c) used.add(ci);
        return { sl, c, role: (p.r && p.r[k]) || null };
      });
    return out.some((x) => !x.c) ? null : out;
  }
  function planGet(g) {
    let p = PLN[g.id];
    if (!p) {
      const t0 = team(g);
      p = PLN[g.id] = {
        c: t0.map((x) => (x.c ? x.c.i : null)),
        r: t0.map((x) => (x.c && !x.c.kind ? spOf(x.c) : null)),
        t: { h: "mad", e: "fur", v: "arr", f: "rap" },
        i: 0,
      };
    }
    return p;
  }
  let PPICK = -1;
  function planUI() {
    const el = $("planBox");
    if (!el) return;
    const av = GO.map((g, k) => ({ g, k })).filter((x) => unlocked(x.k));
    if (!av.length) {
      el.innerHTML = `<p class="lede">Ainda não há golpes desbloqueados.</p>`;
      return;
    }
    if (!PSEL || !av.some((x) => x.g.id === PSEL)) PSEL = (av.find((x) => !done[x.g.id]) || av[0]).g.id;
    const k = GO.findIndex((g) => g.id === PSEL),
      g = GO[k],
      p = planGet(g),
      t = g.slots.map((sl, j) => {
        const ci = p.c[j];
        return { sl, c: ci != null && D[ci] && elig(D[ci], sl) ? D[ci] : null, role: p.r[j] };
      }),
      ok = t.every((x) => x.c);
    const base = ok ? chance(g, t) : 0,
      sb = specB(t),
      tb = tacB(g, p, t),
      tot = ok ? Math.max(5, Math.min(95, base + sb + tb.b)) : 0,
      bl = bondsIn(t),
      pq = pqNow(),
      isP = (x) => x.sl === "p" || x.sl === "myth";
    const seen = {};
    const pins = t
      .map((x, j) => {
        if (!x.c) return "";
        const key = isP(x) ? x.role || spOf(x.c) : x.sl,
          pos = RPOS[key] || [50, 50],
          n = (seen[key] = (seen[key] || 0) + 1);
        return `<button class="pin ${isP(x) ? "" : "it"}" data-pslot="${j}" style="left:${pos[0] + (n - 1) * 7}%;top:${pos[1] + (n - 1) * 6}%"><span class="im">${pic(x.c)}</span>${isP(x) ? `<em>${SPC[key] ? SPC[key][0] : "⭐"}</em>` : ""}</button>`;
      })
      .join("");
    el.innerHTML = `<div class="pchips">${av.map((x) => `<button class="pch ${x.g.id === PSEL ? "on" : ""} ${done[x.g.id] ? "dn" : ""}" data-psel="${x.g.id}">${x.g.e} ${esc(x.g.n)}${PLN[x.g.id] ? " 📋" : ""}</button>`).join("")}</div>
  <div class="pgrid2"><div><div class="board"><svg viewBox="0 0 360 220" aria-hidden="true"><rect width="360" height="220" rx="12" fill="#5a3b22"/><rect x="8" y="8" width="344" height="204" rx="8" fill="#1e3a2b"/><g fill="none" stroke="#f4f1de" stroke-opacity=".75" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 0"><rect x="54" y="30" width="236" height="150" rx="3"/><path d="M54 92h52v88M106 92h80v-62M186 92h104M230 30v62M186 140h104"/><path d="M54 116v18" stroke="#1e3a2b" stroke-width="6"/><path d="M290 150v18" stroke="#1e3a2b" stroke-width="6"/></g><g fill="#f4f1de" fill-opacity=".7" font-family="Inter,sans-serif" font-size="9" font-style="italic"><text x="62" y="46">Entrada</text><text x="112" y="46">Controlo</text><text x="238" y="46">Cofre</text><text x="112" y="122">Corredor</text><text x="194" y="160">Saída</text><text x="300" y="200">Fuga</text><text x="14" y="200">Carrinha</text></g><path class="chalk" d="M30 125H72Q92 125 110 110T170 70Q210 52 262 62M262 62Q290 110 270 150T318 186" fill="none" stroke="#ffd166" stroke-width="2.4" stroke-dasharray="6 6"/><circle cx="262" cy="62" r="14" fill="none" stroke="#ff8fa3" stroke-width="2.4"/><path d="M252 52l20 20M272 52l-20 20" stroke="#ff8fa3" stroke-width="2.4"/>${pq.z === g.pl ? `<g transform="translate(300 36)"><circle r="16" fill="#e63946" opacity=".25"/><text y="5" text-anchor="middle" font-size="16">🚨</text></g>` : ""}</svg>${pins}</div>
   <p class="hbase">${g.e} <b>${esc(g.n)}</b> · 📍 ${esc(g.pl)} · ${POLF[g.ag].e} ${POLF[g.ag].n}${g.pj ? " · 🕵️ PJI" : ""} · Dificuldade ${g.diff}</p></div>
   <div class="psum"><div class="pbig"><small>Probabilidade com este plano</small><b>${ok ? tot + "%" : "—"}</b></div><ul class="prow"><li><span>Equipa, laços e polícia</span><b>${ok ? base - dogB() - x12B(g, t) + "%" : "—"}</b></li>${dogG() ? `<li><span>🐕 ${esc(dogG().nm)} na fuga</span><b class="pos">+${dogB()}%</b></li>` : ""}${[
     ["🐈 Espionagem do gato", catB()],
     ["🏛️ Cenário", plcB(g)],
     [`🗺️ Medalha do bairro (${esc(g.pl)})`, znB(g)],
     ["🏘️ Gente do bairro", locB(g, t)],
     [`🎭 Disfarces (${disfN(t)})`, disfB(t)],
     ["🍽️ Jantar de equipa", jtB()],
     ["🧩 Coleções", setB()],
     [`📰 ${mhToday().t}`, mhB(g)],
     ["🕵️ Inspetor Brás", insB()],
     ["⚖️ Limite dos extras (+12%)", Math.min(0, 12 - [mhB(g), plcB(g), disfB(t), jtB(), setB(), catB(), znB(g), locB(g, t)].filter((x) => x > 0).reduce((a, x) => a + x, 0))],
   ]
     .filter((x) => x[1])
     .map((x) => `<li><span>${esc(x[0])}</span><b class="${x[1] > 0 ? "pos" : "neg"}">${x[1] > 0 ? "+" : ""}${x[1]}%</b></li>`)
     .join("")}<li><span>Especialistas</span><b class="pos">+${sb}%</b></li><li><span>Táticas</span><b class="${tb.b >= 0 ? "pos" : "neg"}">${tb.b >= 0 ? "+" : ""}${tb.b}%</b></li></ul>
   ${pq.z === g.pl ? `<p class="pwarn">🚨 O piquete de serviço está nesta zona: ${esc(pq.a)} e ${esc(pq.b)}. ${cnt[pq.ai] && cnt[pq.bi] ? "Conheces os horários deles: só −4%." : "−8% e mais alerta."}</p>` : ""}
   ${bl.length ? `<div class="btalk">${bl.map((b) => `<p><b>${b.v > 0 ? "🤝" : "⚡"} ${esc(b.t)} ${b.v > 0 ? "+" : ""}${b.v}%</b><br>${esc(b.l)}</p>`).join("")}</div>` : `<p class="hbase">🤝 Sem laços nesta equipa. Junta pessoas que se conhecem para ganhar bónus.</p>`}
   ${localB(g, t) ? `<p class="hbase">📍 Alguém da equipa é desta zona: +3%.</p>` : ""}</div></div>
  <h3 class="hq">👥 Equipa e papéis</h3>${tmRow("plan")}<div class="pcrew">${t
    .map((x, j) => {
      const s = x.c && !x.c.kind ? spOf(x.c) : null;
      return `<div class="pcr ${PPICK === j ? "on" : ""}"><button class="pcard" data-pslot="${j}"><span class="im">${x.c ? pic(x.c) : "?"}</span><span><b>${x.c ? esc(x.c.nm) : "Escolher"}</b><small>${SLN[x.sl]}${s ? ` · ${SPC[s][0]} ${SPC[s][1]} ${spLvC(x.c)}` : ""}</small></span></button>${
        isP(x) && x.c
          ? `<div class="roles">${Object.entries(SPC)
              .map(
                ([k2, v]) =>
                  `<button class="rl ${(x.role || s) === k2 ? "on" : ""}" data-prole="${j}:${k2}" title="${v[1]}" aria-label="${v[1]}">${v[0]}</button>`,
              )
              .join("")}</div>${peqRow(x.c, j)}`
          : ""
      }</div>${PPICK === j ? pickList(g, t, j) : ""}${PEQ && PEQ.j === j && x.c ? peqPick(x.c, PEQ.s) : ""}`;
    })
    .join("")}</div>
  <p class="hbase">Toca num ícone para dar um papel. Quem faz o papel da sua especialidade vale o nível inteiro. Fora dela, vale metade.</p>
  <h3 class="hq">🎯 Placar de táticas</h3><div class="tacs">${Object.entries(TAC)
    .map(
      ([ck, cat]) =>
        `<div class="tac"><strong>${cat.t}</strong><div class="tacb">${Object.entries(cat.o)
          .map(([ok2, o]) => `<button class="tbb ${p.t[ck] === ok2 ? "on" : ""}" data-tac="${ck}:${ok2}"><b>${o[0]}</b></button>`)
          .join("")}</div><p class="tacd">${p.t[ck] && cat.o[p.t[ck]] ? esc(cat.o[p.t[ck]][1]) : "Escolhe uma opção."}</p></div>`,
    )
    .join("")}</div>
  ${prepRow(g, p)}<div class="dogpl"><h3 class="hq">🐕 Cão do golpe</h3>${dogOwned().length ? `<label class="dogpll">${dogG() ? `<span class="im">${pic(dogG())}</span>` : ""}<select id="dogPlan" aria-label="Cão do golpe"><option value="-1">Sem cão</option>${dogOwned().map((d) => `<option value="${d.i}" ${DG.g === d.i ? "selected" : ""}>${esc(d.nm)} · +${Math.round((est(d)[2] + est(d)[0]) * 0.3) + dtLv(d.i, "d")}%${dogPost(d.i) && dogPost(d.i) !== "golpes" ? " · está noutro posto" : ""}</option>`).join("")}</select></label><p class="hbase">A Velocidade e o Faro do cão ajudam a despistar a polícia na fuga. Vale para todos os golpes.</p>` : `<p class="hbase">Ainda não tens cães. Saem nos pacotes.</p>`}</div><div class="dogpl"><h3 class="hq">🍽️ Jantar de equipa</h3>${D.some((c) => c.kind === "food" && cnt[c.i]) ? `<label class="dogpll">${jtFood() ? `<span class="im">${pic(jtFood())}</span>` : ""}<select id="jtSel" aria-label="Jantar de equipa"><option value="-1">Sem jantar</option>${D.filter((c) => c.kind === "food" && cnt[c.i])
    .sort((a, z) => (PORTO.includes(z.nm) ? 1 : 0) - (PORTO.includes(a.nm) ? 1 : 0))
    .map((c) => `<option value="${c.i}" ${JT.f === c.i ? "selected" : ""}>${PORTO.includes(c.nm) ? "🥪 " : ""}${esc(c.nm)} · ${c.r}</option>`)
    .join("")}</select></label><p class="hbase">Uma refeição antes do golpe dá energia à equipa: +2% a +5% conforme a raridade e +2% se for comida do Porto (francesinha, tripas, bifana…).</p>` : `<p class="hbase">Ainda não tens cartas de comida.</p>`}</div><div class="pfoot"><button class="bb buy" data-intel ${p.i || euros < 300 ? "disabled" : ""}>${p.i ? "📸 Reconhecimento feito: +5%" : "📸 Fazer reconhecimento · 300 €"}</button><button class="go" data-g="${k}" ${ok ? "" : "disabled"}>🎯 Executar o plano</button></div>`;
  }
  function pickList(g, t, j) {
    const sl = g.slots[j],
      used = new Set(t.filter((x, k) => x.c && k !== j).map((x) => x.c.i)),
      l = D.filter((c) => elig(c, sl) && !used.has(c.i))
        .sort((a, b) => score(b) - score(a))
        .slice(0, 24);
    return `<div class="plist">${
      l
        .map((c) => {
          const s = spOf(c);
          return `<button class="eqo" data-ppick="${j}:${c.i}"><span class="im">${pic(c)}</span><span><b>${esc(c.nm)}</b><small>${s && !c.kind ? `${SPC[s][0]} ${SPC[s][1]} ${spLvC(c)} · ` : ""}${est(c).join(" · ")}</small></span></button>`;
        })
        .join("") || `<p class="eqb">Não tens cartas para este lugar.</p>`
    }</div>`;
  }
  function hPlanP() {
    const T = H.pl.t,
      tb = H.tac,
      m = appMod(tb.app);
    $("hbox").innerHTML =
      hHead(0) +
      `<p class="hp">📋 A equipa segue o plano da sala de planeamento.</p>${teamStrip()}<div class="ptags">${Object.entries(TAC)
        .map(([ck, cat]) => (cat.o[T[ck]] ? `<span>${cat.o[T[ck]][0]}</span>` : ""))
        .join(
          "",
        )}${H.pl.i ? "<span>📸 Reconhecimento</span>" : ""}</div><p class="hbase">Especialistas <b class="pos">+${H.sb}%</b> · Táticas <b class="${H.tb >= 0 ? "pos" : "neg"}">${H.tb >= 0 ? "+" : ""}${H.tb}%</b>${tb.al ? ` · Alerta inicial +${tb.al}%` : ""}</p><div class="apps"><button class="app" data-app="${tb.app}"><strong>📋 Seguir o plano</strong><span>${APP[tb.app].n}: ${esc(APP[tb.app].d)}</span><b class="${m >= 0 ? "pos" : "neg"}">${m >= 0 ? "+" : ""}${m}%</b></button></div><button class="hx" data-hclose>Cancelar</button>`;
  }
  /* ginásio */
  function gymMax() {
    return 2 + (GYMB > -1 && biz[GYMB] ? 1 : 0) + (COACH > -1 && cnt[COACH] ? 1 : 0);
  }
  function trSum(i) {
    return (TR[i] || [0, 0, 0, 0]).reduce((a, b) => a + b, 0);
  }
  function gymCap(c, k) {
    const a = c.lk.apr ? 1 : 0;
    return (TR[c.i] || [0, 0, 0, 0])[k] < (a ? 4 : 2) && trSum(c.i) < (a ? 10 : 5);
  }
  function gymDur(c, k) {
    return Math.round(
      4 *
        3.6e6 *
        (1 + 0.5 * (TR[c.i] || [0, 0, 0, 0])[k]) *
        (c.lk.apr ? 0.5 : 1) *
        (COACH > -1 && cnt[COACH] ? 0.75 : 1) *
        (GYMB > -1 && biz[GYMB] ? 0.85 : 1) *
        (1 - 0.15 * ((BS.lv || {}).gym || 0)),
    );
  }
  function gymBusy(i) {
    return GY.s.some((x) => x && x.i === i);
  }
  let GPICK = -1;
  function gymUI() {
    const el = $("gymBox");
    if (!el) return;
    const act = GY.s.filter(Boolean).length,
      mx = gymMax(),
      now = Date.now(),
      hm = (ms) => {
        const m = Math.max(0, Math.ceil(ms / 6e4));
        return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min` : `${m} min`;
      };
    el.innerHTML = `<p class="hbase">Sessões ao mesmo tempo: <b>${act}/${mx}</b>. O primeiro treino de cada estatística custa 150 € limpos e cada um a seguir custa mais 150 €. Cada treino dá +1 para sempre. ${GYMB > -1 && biz[GYMB] ? "O teu Ginásio Fit Tripeiro dá mais um lugar de treino e treinos mais curtos." : "Comprar o Ginásio Fit Tripeiro dá mais um lugar de treino."} ${COACH > -1 && cnt[COACH] ? "O Coach Sandro dá mais um lugar de treino e treina 25% mais depressa." : "Com a carta do Coach Sandro, treina-se mais depressa."}</p>
  <div class="gyg">${GST.map(([e, n, k, sn], s) => {
    const x = GY.s[s],
      c = x ? D[x.i] : null,
      p = x ? Math.min(1, (now - x.t0) / x.d) : 0,
      dn = x && p >= 1;
    return `<div class="gys ${x ? "on" : ""} ${dn ? "dn" : ""}"><div class="gyh"><span class="gye ${x && !dn ? "anim" : ""}">${e}</span><div><strong>${n}</strong><small>+1 ${sn}</small></div></div>
   ${
     x
       ? `<div class="gyc"><span class="im">${pic(c)}</span><div><b>${esc(c.nm)}</b><div class="gyp"><i style="width:${Math.round(p * 100)}%"></i></div><small>${dn ? "✅ Treino concluído" : `⏳ Faltam ${hm(x.t0 + x.d - now)}`}</small></div></div>${dn ? `<button class="bb col" data-gdone="${s}">💪 Recolher +1 ${sn}</button>` : `<button class="bb" data-gstop="${s}">Parar treino</button>`}`
       : `<p class="gyx">${esc(GST[s][4] || "Livre.")}</p><button class="bb buy" data-gopen="${s}" ${act >= mx || euros < 150 ? "disabled" : ""}>➕ Treinar aqui</button>`
   }
   ${GPICK === s ? gymPick(s, k) : ""}</div>`;
  }).join("")}</div>`;
  }
  function gymPick(s, k) {
    const l = D.filter((c) => !c.kind && cnt[c.i] && c.f !== "L" && !gymBusy(c.i) && gymCap(c, k))
      .sort((a, b) => (b.lk.apr ? 1 : 0) - (a.lk.apr ? 1 : 0) || score(b) - score(a))
      .slice(0, 30);
    return `<div class="plist">${
      l
        .map((c) => {
          const tr = TR[c.i] || [0, 0, 0, 0];
          return `<button class="eqo" data-gpick="${s}:${c.i}"><span class="im">${pic(c)}</span><span><b>${esc(c.nm)}${c.lk.apr ? " · 📚 aprende a dobrar" : ""}</b><small>${STN[k]} ${est(c)[k]} · já treinou +${tr[k]} · ${Math.round((gymDur(c, k) / 36e5) * 10) / 10} h · ${eur(gymCost(c, k))}</small></span></button>`;
        })
        .join("") || `<p class="eqb">Ninguém pode treinar isto agora.</p>`
    }</div>`;
  }
  function gymStart(s, ci) {
    const c = D[ci],
      k = GST[s][2],
      gc = gymCost(c, k);
    if (euros < gc) {
      toast(`Este treino custa ${eur(gc)} limpos.`);
      return;
    }
    if (GY.s.filter(Boolean).length >= gymMax()) return;
    euros -= gc;
    GY.s[s] = { i: ci, t0: Date.now(), d: gymDur(c, k) };
    GPICK = -1;
    save();
    hud();
    gymUI();
    sfx("click");
    toast(`${GST[s][0]} ${c.nm} começou a treinar ${STN[k]}.`, "ok");
  }
  function gymDone(s) {
    const x = GY.s[s];
    if (!x || Date.now() - x.t0 < x.d) return;
    const c = D[x.i],
      k = GST[s][2];
    TR[c.i] = TR[c.i] || [0, 0, 0, 0];
    TR[c.i][k]++;
    GY.s[s] = null;
    ST.gym = (ST.gym || 0) + 1;
    mEv("treino", 1);
    save();
    hud();
    gymUI();
    album();
    ach();
    sfx("Rara");
    toast(`💪 ${c.nm} ficou com +1 ${STN[k]}!`, "ok");
  }
  /* equipa */
  function crewUI() {
    const el = $("crewBox");
    if (!el) return;
    const ps = D.filter((c) => !c.kind && cnt[c.i] && c.f !== "L" && (c.f !== "S" || c.lk.anti));
    el.innerHTML = `<div class="spg">${Object.entries(SPC)
      .map(([k, s]) => {
        const l = ps.filter((c) => spOf(c) === k).sort((a, b) => spLvC(b) - spLvC(a));
        return `<div class="spc"><strong>${s[0]} ${s[1]}</strong><small>${esc(s[2])}</small><div class="spl">${l.map((c) => `<button class="spi" data-cv="${c.i}" title="${esc(c.nm)}"><span class="im">${pic(c)}</span><em>${spLvC(c)}</em></button>`).join("") || `<span class="eqb">Ninguém ainda.</span>`}</div></div>`;
      })
      .join("")}</div>
  <h3 class="hq">🤝 Laços entre cartas</h3><div class="lgrid">${LIDX.map((b) => {
    const has = b.ids.every((i) => cnt[i]);
    return `<div class="lc ${has ? "on" : ""} ${b.v < 0 ? "neg" : ""}"><div class="lim">${b.ids.map((i) => `<span class="im">${cnt[i] ? pic(D[i]) : "?"}</span>`).join("")}</div><div><b>${esc(b.t)} ${b.v > 0 ? "+" : ""}${b.v}%</b><small>${b.ids.map((i) => esc(D[i].nm)).join(" + ")}</small>${has ? `<p>${esc(b.l)}</p>` : ""}</div></div>`;
  }).join("")}</div>`;
    chatUI();
  }
  /* conversa da equipa */
  function chatTick(force) {
    const own = LIDX.filter((b) => b.v > 0 && b.ids.every((i) => cnt[i])),
      ps = D.filter((c) => !c.kind && cnt[c.i] && c.f !== "L" && c.f !== "S");
    if (!ps.length) return;
    let m;
    const du = Math.random() < 0.3 ? chatDuoTick() : null;
    if (du) {
      du[0].h = new Date().toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
      CHAT.push(du[0]);
      m = du[1];
    } else if (own.length && Math.random() < 0.5) {
      const b = own[Math.floor(Math.random() * own.length)];
      m = { i: b.ids[0], t: b.l };
    } else {
      const c = ps[Math.floor(Math.random() * ps.length)],
        l = GENL[spOf(c)] || GENL.cerebro;
      m = { i: c.i, t: l[Math.floor(Math.random() * l.length)] };
    }
    m.h = new Date().toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
    CHAT.push(m);
    if (CHAT.length > 8) CHAT.shift();
    chatUI();
    if (!force && !document.querySelector("dialog[open]") && !OP) {
      const b = $("bub");
      if (b) {
        b.innerHTML = `<span class="im">${pic(D[m.i])}</span><div><b>${esc(D[m.i].nm)}</b><p>${esc(m.t)}</p></div>`;
        b.classList.add("on");
        clearTimeout(chatTick.t);
        chatTick.t = setTimeout(() => b.classList.remove("on"), 6000);
      }
    }
  }
  function chatUI() {
    const h =
      CHAT.slice()
        .reverse()
        .map(
          (m) =>
            `<div class="cm"><span class="im">${pic(D[m.i])}</span><div><b>${esc(D[m.i].nm)} <small>${m.h}</small></b><p>${esc(m.t)}</p></div></div>`,
        )
        .join("") || `<p class="hbase">A equipa ainda está calada.</p>`;
    ["chat", "chat2"].forEach((id) => {
      const e = $(id);
      if (e) e.innerHTML = h;
    });
  }
  /* polícia: separador */
  function pqUI() {
    const el = $("pqBox");
    if (!el) return;
    const p = pqNow(),
      f = POLF[p.f],
      left = p.end - Date.now(),
      mm = Math.floor(left / 6e4),
      nx = pqNow(p.end + 1000),
      pc = (i) => (i > -1 && cnt[i] ? pic(D[i]) : `<span class="unk">?</span>`);
    el.innerHTML = `<div class="pqc" style="--pc:${f.col}"><div class="pqh">${badge(p.f)}<div><small>Piquete de serviço · ${f.full}</small><strong>${esc(p.a)} e ${esc(p.b)}</strong></div></div>
  <div class="pqd"><div class="pqa"><span class="im">${pc(p.ai)}</span><span class="im">${pc(p.bi)}</span><span class="im car">${pc(p.vi)}</span></div><div><p>📍 A patrulhar: <b>${esc(p.z)}</b></p><p>🚘 ${esc(p.v)}</p><p>⏳ Muda de turno daqui a ${Math.floor(mm / 60)} h ${String(mm % 60).padStart(2, "0")} min</p></div></div>
  <p class="pqe">Golpes em ${esc(p.z)}: ${cnt[p.ai] && cnt[p.bi] ? "−4% (tens as cartas dos dois e conheces os horários)" : "−8% e mais alerta à partida. Com as cartas dos dois, sabes os horários e só perdes 4%."} A tática 🚦 Hora de ponta corta este efeito para metade. Se a dupla estiver na zona do golpe, persegue-vos pelas ruas na fuga.</p>
  ${SCAN > -1 && cnt[SCAN] ? `<p class="pqn">📻 O teu Scanner de Rádio ouviu o próximo turno: ${esc(nx.a)} e ${esc(nx.b)}, em ${esc(nx.z)}.</p>` : `<p class="pqn">📻 Com a carta Scanner de Rádio, ouves quem entra no próximo turno.</p>`}</div>`;
  }
  function forceOf(c) {
    return c.lk.pol || POLX[c.nm] || null;
  }
  function rosterUI() {
    const el = $("rosterBox");
    if (!el) return;
    el.innerHTML = ["psi", "gni", "pji", "army"]
      .map((k) => {
        const f = POLF[k],
          l = D.filter((c) => !c.kind && forceOf(c) === k),
          v = D.filter((c) => c.kind === "car" && c.lk.law && (c.lk.liv || (c.lk.body === "apc" ? "army" : "pji")) === k),
          o = l.filter((c) => cnt[c.i]).length;
        return `<div class="rf" style="--pc:${f.col}"><div class="pfh">${badge(k)}<div><strong>${f.n} · ${o}/${l.length}</strong><small>${esc(f.full)}</small></div></div><button class="w2gob fqgo" data-w2go="fq:${k}"><em>${fqEmo(k)}</em><span><b>Entrar ${k === "psi" ? "na Esquadra da PSI" : k === "gni" ? "no Posto da GNI" : k === "pji" ? "na Secção da PJI" : "no Quartel do Exército"}</b><small>Lá dentro andam as cartas que já descobriste</small></span><i aria-hidden="true">›</i></button><div class="rl2">${l.map((c) => `<button class="ri ${cnt[c.i] ? "" : "no"}" data-cv="${c.i}"><span class="im">${cnt[c.i] ? pic(c) : "?"}</span><small>${cnt[c.i] ? esc(c.nk) : "Por descobrir"}</small></button>`).join("")}</div><small class="rft">🚘 Frota</small><div class="rl2">${v.map((c) => `<button class="ri ${cnt[c.i] ? "" : "no"}" data-cv="${c.i}"><span class="im">${cnt[c.i] ? pic(c) : "?"}</span><small>${cnt[c.i] ? esc(c.nk) : "Por descobrir"}</small></button>`).join("")}</div></div>`;
      })
      .join("");
  }
  function radioTick() {
    const p = pqNow(),
      z = Z[Math.floor(Math.random() * Z.length)][0],
      L = [
        `Patrulha ${p.f === "gni" ? "Alfa" : "Sierra"} 12 a passar em ${p.z}. Sem novidades.`,
        `Central, aqui ${p.a.split(" ")[0]}. Viatura suspeita em ${z}. A verificar.`,
        `Atenção a todas as unidades: procura-se ${["uma carrinha do pão", "um Opal Corça branco", "um tuk-tuk em excesso de velocidade", "uma mota de água sem matrícula"][Math.floor(Math.random() * 4)]} na zona de ${z}.`,
        `${p.b.split(" ")[0]} para central: pausa para café em ${p.z}. Cinco minutos.`,
        `Central: operação stop montada à saída de ${z}.`,
      ];
    if (wanted >= 4) L.push("Central: reforço pedido. A equipa Venera pode estar na zona.");
    if (wanted >= 6) L.push("Exército: helicóptero no ar sobre a Baixa.");
    RADIO.unshift({
      h: new Date().toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" }),
      t: L[Math.floor(Math.random() * L.length)],
    });
    if (RADIO.length > 7) RADIO.pop();
    const el = $("radioBox");
    if (el) el.innerHTML = RADIO.map((r) => `<p><b>${r.h}</b> ${esc(r.t)}</p>`).join("");
  }
  function policeUI() {
    pqUI();
    polUI();
    rosterUI();
    if (!RADIO.length) radioTick();
    const el = $("radioBox");
    if (el && !el.innerHTML) radioTick();
  }
  /* mapa: patrulhas a circular */
  function patrolSVG(k) {
    let s = PATR.map(
      ([f, e, d, dur], q) =>
        `<g class="pat" data-pat="${q}" role="button" aria-label="Patrulha da ${POLF[f].n}"><g transform="scale(${k})"><circle r="14" fill="${POLF[f].col}" stroke="#fff" stroke-width="2.5"/><text y="5.5" text-anchor="middle" font-size="15">${e}</text></g><animateMotion dur="${dur}s" repeatCount="indefinite" path="${d}"/></g>`,
    ).join("");
    if (wanted >= 6)
      s += `<g class="pat"><g transform="scale(${k})"><circle r="16" fill="${POLF.army.col}" stroke="#fff" stroke-width="2.5"/><text y="6" text-anchor="middle" font-size="17">🚁</text></g><animateMotion dur="26s" repeatCount="indefinite" path="M470 500a90 90 0 1 0 180 0a90 90 0 1 0-180 0"/></g>`;
    const p = pqNow(),
      z = Z.find((x) => x[0] === p.z);
    if (z)
      s += `<g transform="translate(${z[1]} ${z[2]})"><circle class="pqr" r="${(46 * k).toFixed(1)}" fill="none" stroke="${POLF[p.f].col}" stroke-width="${(4 * k).toFixed(1)}"/><g transform="translate(0 ${(-40 * k).toFixed(1)}) scale(${k})"><rect x="-40" y="-11" width="80" height="20" rx="10" fill="${POLF[p.f].col}"/><text y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="Inter,sans-serif">🚨 Piquete</text></g></g>`;
    return s;
  }
  /* troféus */
  function trofGive(g, first) {
    const out = [];
    const t = D.find((c) => c.kind === "trof" && c.lk.g === g.id);
    if (t && (first || !cnt[t.i] || Math.random() < 0.12)) {
      cnt[t.i] = (cnt[t.i] || 0) + 1;
      out.push(t);
    }
    const hp = HXP[g.id];
    if (hp && (first || Math.random() < 0.2)) {
      const c = D.find((x) => x.nm === hp);
      if (c && !cnt[c.i]) {
        cnt[c.i] = 1;
        out.push(c);
      }
    }
    if (out.length) {
      save();
      album();
      ach();
    }
    return out;
  }
  function trofArt(c, u) {
    const L = c.lk;
    return `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${u}tv" cx=".5" cy=".3" r=".9"><stop offset="0" stop-color="${shade(L.col, 1.2)}"/><stop offset=".6" stop-color="#2a0b14"/><stop offset="1" stop-color="#0b0508"/></radialGradient><linearGradient id="${u}sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c2" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c2" stop-opacity="0"/></linearGradient><linearGradient id="${u}gd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9c7514"/><stop offset=".5" stop-color="#ffe38a"/><stop offset="1" stop-color="#b98a1c"/></linearGradient></defs><rect width="200" height="240" fill="url(#${u}tv)"/><path data-nk="1" d="M70 0H130L170 210H30Z" fill="url(#${u}sp)"/><rect x="46" y="170" width="108" height="50" rx="4" fill="#2b1a10"/><rect x="40" y="164" width="120" height="10" rx="3" fill="#4a2c17"/><rect x="58" y="62" width="84" height="102" rx="6" fill="#bfe3ff" fill-opacity=".12" stroke="#e8f6ff" stroke-opacity=".5" stroke-width="2"/><path d="M64 70l16 0M64 78l8 0" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><text x="100" y="138" text-anchor="middle" font-size="58">${L.em}</text><rect x="68" y="186" width="64" height="18" rx="3" fill="url(#${u}gd)"/><text x="100" y="199" text-anchor="middle" font-size="9" font-family="Righteous,Inter,sans-serif" fill="#3a2a05">${esc(c.nk.toUpperCase().slice(0, 12))}</text></svg>`;
  }
  /* arte extra */
  function glassesSVG(L) {
    if (L && L.gc)
      return `<g fill="${L.gc}" fill-opacity=".1" stroke="${L.gc}" stroke-width="3" stroke-opacity=".92"><rect x="67.5" y="96.5" width="30.5" height="21.5" rx="7"/><rect x="102" y="96.5" width="30.5" height="21.5" rx="7"/></g><path d="M70 99.5h25M105 99.5h25" stroke="#fff" stroke-width="1.1" opacity=".45" stroke-linecap="round"/><path d="M98 104.5q2-2.6 4 0" stroke="${L.gc}" stroke-width="3" fill="none"/><path d="M67.5 103.5l-6-2M132.5 103.5l6-2" stroke="${L.gc}" stroke-width="3" stroke-linecap="round"/>`;
    return `<g fill="#bfe3ff" fill-opacity=".16" stroke="#1b1b1b" stroke-width="2.6"><rect x="71" y="99" width="26" height="18" rx="7"/><rect x="103" y="99" width="26" height="18" rx="7"/></g><path d="M97 106q3-3 6 0" stroke="#1b1b1b" stroke-width="2.4" fill="none"/><path d="M71 105l-7-2M129 105l7-2" stroke="#1b1b1b" stroke-width="2.4" stroke-linecap="round"/>`;
  }
  function stethSVG() {
    return `<path d="M84 176q-8 26 6 32q14 4 16-12M116 176q8 22-2 30" stroke="#2b2d42" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="113" cy="207" r="6.5" fill="#c9ced6" stroke="#2b2d42" stroke-width="2.2"/>`;
  }
  function cb7(b, u, col, dk, gl, wheel, L) {
    L = L || {};
    const B = {
      bike: () =>
        `${wheel(50, 196, 18)}${wheel(152, 196, 18)}<path d="M50 196L84 160H124L152 196" stroke="#2d3436" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M70 160Q80 132 110 130L150 140Q164 146 160 162L132 170H84Z" fill="url(#${u}p)"/><path d="M128 132L150 112" stroke="#2d3436" stroke-width="5" stroke-linecap="round"/><path d="M146 110h16" stroke="#2d3436" stroke-width="5" stroke-linecap="round"/><path d="M134 128Q150 120 160 134Z" fill="${gl}" opacity=".85"/><rect x="74" y="148" width="40" height="8" rx="4" fill="#1c1c1c"/><circle cx="160" cy="146" r="5" fill="#fff7c2"/>`,
      vanp: () =>
        `${L.surf ? `<rect x="28" y="92" width="134" height="8" rx="4" fill="#ff6b6b"/><rect x="40" y="84" width="120" height="8" rx="4" fill="#4ecdc4"/>` : ""}<path d="M14 198V114Q14 104 24 104H148Q158 104 164 114L184 150Q190 154 190 166V198Z" fill="url(#${u}p)"/><path d="M152 112L176 150H152Z" fill="${gl}" opacity=".85"/>${[24, 64, 104].map((x) => `<rect x="${x}" y="114" width="34" height="26" rx="3" fill="${gl}" opacity=".75"/>`).join("")}<path d="M14 170H190" stroke="${dk}" stroke-width="3"/>${wheel(52, 198, 16)}${wheel(150, 198, 16)}<circle cx="184" cy="170" r="4" fill="#fff7c2"/>`,
      heli: () =>
        `<g class="hrot"><path d="M8 84H192" stroke="#1c1c1c" stroke-width="5" stroke-linecap="round"/></g><path d="M100 84v16" stroke="#2d3436" stroke-width="6"/><path d="M44 146Q44 102 100 100H122Q162 102 168 136Q170 160 142 164H62Q44 162 44 146Z" fill="url(#${u}p)"/><path d="M126 108Q158 112 162 138H126Z" fill="${gl}" opacity=".85"/><path d="M46 132H8l-6-16" stroke="${col}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M2 106v20" stroke="#1c1c1c" stroke-width="4"/><path d="M58 184H154M74 164v20M138 164v20" stroke="#2d3436" stroke-width="5" stroke-linecap="round"/>`,
      apc: () =>
        `<path d="M10 184V160L30 136H150L190 160V184Z" fill="url(#${u}p)"/><path d="M30 136L44 124H120L130 136Z" fill="${dk}"/><rect x="66" y="106" width="44" height="20" rx="5" fill="${dk}"/><path d="M110 114H176" stroke="${dk}" stroke-width="6" stroke-linecap="round"/>${[30, 62, 124, 156].map((x) => wheel(x, 192, 14)).join("")}<path d="M14 168H186" stroke="${shade(col, 0.6)}" stroke-width="3"/>`,
      jet: () =>
        `<path d="M30 188Q60 196 150 192Q178 190 186 178L170 170H70Q40 172 30 188Z" fill="url(#${u}p)"/><path d="M78 170L96 150H120L126 170Z" fill="${dk}"/><path d="M118 150L130 132" stroke="#2d3436" stroke-width="5" stroke-linecap="round"/><path d="M122 130h18" stroke="#2d3436" stroke-width="5" stroke-linecap="round"/><path d="M24 192q-10-6-20-2" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`,
      caravan: () =>
        `<path d="M6 184h26" stroke="#2d3436" stroke-width="5" stroke-linecap="round"/><path d="M28 188V116Q28 94 52 92H158Q184 94 186 118V188Z" fill="#f6f1e4" stroke="#d8ccb0" stroke-width="2"/><path d="M28 148H186V166H28Z" fill="url(#${u}p)"/><path d="M28 170H186" stroke="${dk}" stroke-width="3"/><rect x="42" y="106" width="48" height="30" rx="8" fill="${gl}" opacity=".85"/><path d="M42 106h48v8H42Z" fill="#e76f51" opacity=".8"/><rect x="100" y="106" width="34" height="30" rx="6" fill="${gl}" opacity=".85"/><path d="M100 106h34v8h-34Z" fill="#e76f51" opacity=".8"/><rect x="146" y="104" width="28" height="70" rx="5" fill="#ece3cf" stroke="#c9bb9c" stroke-width="2"/><rect x="152" y="112" width="16" height="18" rx="3" fill="${gl}" opacity=".7"/><circle cx="168" cy="142" r="2.6" fill="#8a7f6a"/><path d="M32 98H182" stroke="#fff" stroke-width="3" opacity=".7"/><path d="M186 116l12-4v46l-12-2Z" fill="${col}"/><path d="M186 124l12-3M186 134l12-2M186 144l12-1" stroke="#fff" stroke-width="3"/>${wheel(118, 190, 15)}`,
      quad: () =>
        `${wheel(50, 192, 20)}${wheel(152, 192, 20)}<path d="M38 166H164L152 146H58Z" fill="url(#${u}p)"/><rect x="82" y="134" width="40" height="14" rx="6" fill="#2d3436"/><path d="M140 146L150 120M138 120h24" stroke="#2d3436" stroke-width="5" stroke-linecap="round"/><path d="M34 168H70M132 168H168" stroke="${dk}" stroke-width="8" stroke-linecap="round"/>`,
    };
    return B[b] ? B[b]() : null;
  }
  function livery(L) {
    if (!L.liv) return "";
    const col = { psi: "#1f4e9c", gni: "#2e6b3f", army: "#4b5320" }[L.liv];
    if (L.body === "moto" || L.body === "bike")
      return col ? `<path d="M94 148h30v9H94Z" fill="${col}"/><rect class="lb2" x="146" y="104" width="9" height="5" rx="2"/>` : "";
    if (L.body === "speed")
      return col
        ? `<path d="M30 183L180 175" stroke="${col}" stroke-width="6"/><rect class="lb2" x="136" y="146" width="10" height="5" rx="2"/><text x="80" y="181" font-size="8" font-weight="800" font-family="Inter,sans-serif" fill="${col}">${POLF[L.liv].n}</text>`
        : "";
    if (L.body === "heli")
      return col
        ? `<text x="100" y="142" text-anchor="middle" font-size="10" font-weight="800" font-family="Inter,sans-serif" fill="#d8d2a8">EXÉRCITO</text>`
        : "";
    const R = {
      hatch: [124, 166, 30, 176],
      sedan: [130, 170, 18, 186],
      police: [130, 170, 18, 186],
      sport: [148, 180, 16, 188],
      suv: [114, 162, 28, 180],
      van: [104, 150, 16, 188],
      vanp: [104, 150, 16, 188],
    }[L.body];
    if (!R) return "";
    const [ry, sy, x0, x1] = R,
      cx = (x0 + x1) / 2;
    if (L.liv === "pji") return `<rect class="lb2" x="${cx + 16}" y="${ry + 12}" width="10" height="4" rx="1.5"/>`;
    return `<rect x="${x0}" y="${sy}" width="${x1 - x0}" height="10" fill="${col}"/><g fill="#ffd166">${Array.from({ length: Math.floor((x1 - x0) / 20) }, (_, k) => `<rect x="${x0 + k * 20}" y="${sy}" width="10" height="10"/>`).join("")}</g><text x="${cx}" y="${sy - 5}" text-anchor="middle" font-size="10" font-weight="800" font-family="Inter,sans-serif" fill="${col}">${POLF[L.liv].n}</text><rect x="${cx - 17}" y="${ry - 8}" width="34" height="8" rx="2" fill="#222"/><rect class="lr" x="${cx - 15}" y="${ry - 7}" width="14" height="6" rx="1"/><rect class="lb2" x="${cx + 1}" y="${ry - 7}" width="14" height="6" rx="1"/>`;
  }
  /* ficha da carta */
  function cardX(c) {
    let h = "";
    if (!c.kind && c.f !== "L" && (c.f !== "S" || c.lk.anti)) {
      const s = spOf(c),
        tr = TR[c.i] || [0, 0, 0, 0],
        tg = GY.s.findIndex((x) => x && x.i === c.i);
      h += `<div class="cx"><h3>${SPC[s][0]} Especialista em ${SPC[s][1]} · nível ${spLvC(c)}</h3><p>${esc(SPC[s][2])}${c.lk.apr ? " 📚 Aprende a dobrar no ginásio." : ""}</p>${
        trSum(c.i)
          ? `<p>🏋️ Treino: ${tr
              .map((v, k) => (v ? `+${v} ${STN[k]}` : ""))
              .filter(Boolean)
              .join(" · ")}</p>`
          : ""
      }${tg > -1 ? `<p>⏳ Está a treinar na ${GST[tg][1].toLowerCase()}.</p>` : ""}</div>`;
    }
    const f = !c.kind && forceOf(c);
    if (f) {
      const d = DUOS.filter((x) => x.a === c.nm || x.b === c.nm);
      h += `<div class="cx"><h3>${POLF[f].e} ${POLF[f].full}</h3>${d.map((x) => `<p>🚨 Piquete com ${esc(x.a === c.nm ? x.b : x.a)} em ${esc(x.z)}, de ${esc(x.v)}.</p>`).join("")}<p>Tens esta carta: se estiver de piquete com o parceiro e tiveres os dois, conheces os horários.</p></div>`;
    }
    if (c.f === "R")
      h += `<div class="cx"><h3>🐦‍⬛ Informador</h3><p>Ter esta carta dá +3% para defender os teus negócios dos Corvos e para o contra-ataque.</p></div>`;
    if (c.kind === "trof")
      h += `<div class="cx"><h3>🏆 Troféu</h3><p>Só se ganha ${c.lk.g === "rival" ? "no contra-ataque aos Corvos" : "a completar " + esc((GO.find((g) => g.id === c.lk.g) || {}).n || "um golpe")}. Dá +1% em todos os golpes.</p></div>`;
    const bl = LIDX.filter((b) => b.ids.includes(c.i));
    if (bl.length)
      h += `<div class="cx"><h3>🤝 Laços</h3>${bl
        .map(
          (b) =>
            `<p>${b.ids.every((i) => cnt[i]) ? "✅" : "⬜"} <b>${esc(b.t)} ${b.v > 0 ? "+" : ""}${b.v}%</b> · com ${b.ids
              .filter((i) => i !== c.i)
              .map((i) => esc(D[i].nm))
              .join(" e ")}</p>`,
        )
        .join("")}</div>`;
    return h;
  }
  /* sub-separadores dos golpes */
  function gsSet(s) {
    if (!ulSub("gs", s)) s = "golpes";
    GSUB = s;
    document.querySelectorAll("[data-sub]").forEach((el) => el.classList.toggle("subhide", el.dataset.sub !== s));
    document.querySelectorAll("[data-gs]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.gs === s ? "true" : "false"));
    if (s === "golpes" && golpes.dirty) golpes();
    if (s === "plan") planUI();
    if (s === "gym") gymUI();
    if (s === "equipa") {
      vgUI();
      crewUI();
      duoUI();
      tmEdUI();
    }
    if (s === "rivais") rivUI();
  }
  /* eventos */
  document.addEventListener("click", (e) => {
    const t = e.target;
    const gs = t.closest("[data-gs]");
    if (gs) {
      gsSet(gs.dataset.gs);
      window.scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" });
      return;
    }
    const pl = t.closest("[data-plan]");
    if (pl) {
      PSEL = pl.dataset.plan;
      PPICK = -1;
      if (location.hash !== "#golpes") location.hash = "golpes";
      setTimeout(() => {
        gsSet("plan");
        window.scrollTo(0, 0);
      }, 30);
      return;
    }
    const ps = t.closest("[data-psel]");
    if (ps) {
      PSEL = ps.dataset.psel;
      PPICK = -1;
      planUI();
      return;
    }
    const sl = t.closest("[data-pslot]");
    if (sl) {
      const j = +sl.dataset.pslot;
      PPICK = PPICK === j ? -1 : j;
      planUI();
      const el = document.querySelector(".pcr.on");
      if (el) el.scrollIntoView({ block: "center", behavior: RM ? "auto" : "smooth" });
      return;
    }
    const pp = t.closest("[data-ppick]");
    if (pp) {
      const [j, ci] = pp.dataset.ppick.split(":").map(Number),
        g = GO.find((x) => x.id === PSEL),
        p = planGet(g);
      p.c[j] = ci;
      p.r[j] = D[ci].kind ? null : spOf(D[ci]);
      PPICK = -1;
      save();
      planUI();
      golpes();
      sfx("click");
      return;
    }
    const pr = t.closest("[data-prole]");
    if (pr) {
      const [j, r] = pr.dataset.prole.split(":"),
        g = GO.find((x) => x.id === PSEL),
        p = planGet(g);
      p.r[+j] = r;
      save();
      planUI();
      sfx("click");
      return;
    }
    const tc = t.closest("[data-tac]");
    if (tc) {
      const [c, o] = tc.dataset.tac.split(":"),
        g = GO.find((x) => x.id === PSEL),
        p = planGet(g);
      p.t[c] = o;
      save();
      planUI();
      sfx("click");
      return;
    }
    if (t.closest("[data-intel]")) {
      const g = GO.find((x) => x.id === PSEL),
        p = planGet(g);
      if (p.i || euros < 300) return;
      euros -= 300;
      p.i = 1;
      save();
      hud();
      planUI();
      sfx("coin");
      toast("📸 A Mila passou a tarde no telhado em frente. Já sabem por onde entrar: +5%.", "ok");
      return;
    }
    const go = t.closest("[data-gopen]");
    if (go) {
      const s = +go.dataset.gopen;
      GPICK = GPICK === s ? -1 : s;
      gymUI();
      return;
    }
    const gp = t.closest("[data-gpick]");
    if (gp) {
      const [s, ci] = gp.dataset.gpick.split(":").map(Number);
      gymStart(s, ci);
      return;
    }
    const gd = t.closest("[data-gdone]");
    if (gd) {
      gymDone(+gd.dataset.gdone);
      return;
    }
    const gt = t.closest("[data-gstop]");
    if (gt) {
      GY.s[+gt.dataset.gstop] = null;
      save();
      gymUI();
      toast("O treino foi interrompido. O dinheiro do treino não volta.");
      return;
    }
    if (t.closest("#bub")) {
      $("bub").classList.remove("on");
      return;
    }
    const cv = t.closest("[data-cv]");
    if (cv) {
      const i = +cv.dataset.cv;
      if (cnt[i]) view(i);
      else toast("🔒 Carta por descobrir.");
      return;
    }
  });
  setInterval(() => {
    const v = document.body.dataset.v;
    if (v === "policia") {
      pqUI();
      radioTick();
    }
    if (v === "golpes" && GSUB === "gym") gymUI();
  }, 30000);
  setInterval(() => {
    if (document.visibilityState === "visible") chatTick();
  }, 150000);
  setTimeout(() => chatTick(true), 1500);
  gsSet("golpes");
  policeUI();
  /* ================= Invicta 7.1: o piquete persegue-te no mapa ================= */
  const MCC = 5,
    MCR = 6,
    MCX = (c) => 40 + c * 70,
    MCY = (r) => 34 + r * 63;
  const STREETS = {
    Baixa: ["Rua das Flores", "Av. dos Aliados", "Rua de Santa Catarina", "Rua dos Clérigos", "Rua do Almada"],
    Ribeira: ["Cais da Ribeira", "Rua de São João", "Rua da Alfândega", "Rua dos Mercadores"],
    Bolhão: ["Rua Fernandes Tomás", "Rua Formosa", "Rua de Sá da Bandeira", "Rua Alexandre Braga"],
    Boavista: ["Av. da Boavista", "Rua de Júlio Dinis", "Rua do Campo Alegre"],
    Foz: ["Av. do Brasil", "Rua do Passeio Alegre", "Av. de Montevideu"],
    Matosinhos: ["Rua Heróis de França", "Rua Roberto Ivens", "Av. da República"],
    Gaia: ["Av. de Diogo Leite", "Rua Cândido dos Reis", "Av. da República"],
    "Estádio do Dragoeiro": ["Alameda das Antas", "VCI"],
  };
  let MC = null;
  function mcAdj(i) {
    const r = Math.floor(i / MCC),
      c = i % MCC,
      o = [];
    if (r > 0) o.push(i - MCC);
    if (r < MCR - 1) o.push(i + MCC);
    if (c > 0) o.push(i - 1);
    if (c < MCC - 1) o.push(i + 1);
    return o;
  }
  function mcPath(a, b, blk) {
    const prev = new Map([[a, -1]]),
      q = [a];
    while (q.length) {
      const x = q.shift();
      if (x === b) break;
      for (const y of mcAdj(x)) {
        if (prev.has(y) || (blk && blk.has(y) && y !== b)) continue;
        prev.set(y, x);
        q.push(y);
      }
    }
    if (!prev.has(b)) return null;
    const p = [];
    for (let x = b; x !== -1; x = prev.get(x)) p.unshift(x);
    return p;
  }
  const mcD = (a, b, blk) => {
    const p = mcPath(a, b, blk);
    return p ? p.length - 1 : 99;
  };
  const mcXY = (i) => [MCX(i % MCC), MCY(Math.floor(i / MCC))];
  function duoObj(d) {
    return Object.assign({}, d, {
      ai: D.findIndex((c) => c.nm === d.a),
      bi: D.findIndex((c) => c.nm === d.b),
      vi: D.findIndex((c) => c.nm === d.v),
    });
  }
  function pqChaseMaybe() {
    const g = H.g,
      p = pqNow();
    let duo = null,
      why = "";
    if (p.z === g.pl) {
      duo = p;
      why = `O piquete estava de serviço mesmo em ${g.pl}.`;
    } else if ((p.f === g.ag || (p.f === "pji" && g.pj)) && Math.random() < 0.4) {
      duo = p;
      why = `A central chamou o piquete que estava em ${p.z}.`;
    } else if (wanted >= 4) {
      const l = DUOS.filter((d) => d.f === g.ag);
      duo = duoObj(l[Math.floor(Date.now() / PQH) % l.length]);
      why = "Com tantas estrelas, há sempre uma patrulha por perto.";
    }
    if (!duo) {
      hChase();
      return;
    }
    mcStart(duo, why);
  }
  function mcStart(duo, why, tr) {
    const g = tr ? { pl: tr.pl } : H.g,
      rural = duo.f === "gni" || ZPOL[g.pl] === "gni",
      R = Math.random;
    let p,
      goal,
      blk,
      tries = 0;
    do {
      p = (MCR - 1) * MCC + Math.floor(R() * MCC);
      goal = Math.floor(R() * MCC);
      blk = new Set();
      const nb = rural ? 2 : 1;
      for (let k = 0; k < nb; k++) {
        let b;
        do {
          b = MCC + Math.floor(R() * (MCC * (MCR - 2)));
        } while (b === p || b === goal || blk.has(b));
        blk.add(b);
      }
      tries++;
    } while (!mcPath(p, goal, blk) && tries < 30);
    const known = duo.ai > -1 && duo.bi > -1 && cnt[duo.ai] && cnt[duo.bi],
      d0 = 3 + (known ? 1 : 0),
      cand = [...Array(MCC * MCR).keys()].filter(
        (i) => !blk.has(i) && i !== p && i !== goal && Math.floor(i / MCC) <= 2 && mcD(i, p) >= d0 && mcD(i, p) <= d0 + 1,
      );
    const c = cand.length ? cand[Math.floor(R() * cand.length)] : (goal + 2) % MCC,
      car = tr ? null : carOf(),
      sts = STREETS[g.pl] || ["Rua Direita", "Rua da Igreja", "Estrada Nacional", "Caminho Velho", "Rua do Comércio"];
    MC = {
      duo,
      why,
      rural,
      p,
      c,
      goal,
      blk,
      turn: 0,
      stun: 0,
      turbo: false,
      over: false,
      skip: rural ? 3 : 4,
      known,
      moves: 0,
      ab: tr
        ? { turbo: 1, pneu: 1, sem: 0, troca: 0 }
        : {
            turbo: 1 + Math.floor(spLv("fuga") / 2) + (car && est(car)[0] >= 9 ? 1 : 0),
            pneu: spLv("tiro") >= 2 ? 1 : 0,
            sem: spLv("hacker") >= 2 ? 1 : 0,
            troca: spLv("disfarce") >= 3 ? 1 : 0,
          },
      tr: tr || null,
      st: [sts[Math.floor(R() * sts.length)], sts[Math.floor(R() * sts.length)]],
      hr: 1 + Math.floor(R() * (MCR - 2)),
      vc: 1 + Math.floor(R() * (MCC - 2)),
      msg: "Escolhe a próxima rua. O piquete anda uma rua por cada uma tua.",
    };
    if (MC.st[0] === MC.st[1] && sts.length > 1) MC.st[1] = sts[(sts.indexOf(MC.st[0]) + 1) % sts.length];
    const f = POLF[duo.f],
      pc = (i) => (i > -1 && cnt[i] ? pic(D[i]) : `<span class="unk">?</span>`);
    (tr ? tr.el : $("hbox")).innerHTML =
      (tr ? "" : hHead(5)) +
      `<div class="mch" style="--pc:${f.col}"><div class="mcd"><span class="im">${pc(duo.ai)}</span><span class="im">${pc(duo.bi)}</span></div><div><small>🚨 Piquete da ${f.n} atrás de vocês</small><strong>${esc(duo.a)} e ${esc(duo.b)}</strong><p>${esc(why)}${known ? " Conheces os dois: ganhaste uma rua de avanço." : ""}</p></div></div><div class="mcw">${mcBoard()}</div><p class="vres" id="mcMsg" aria-live="polite"></p><div class="mcab" id="mcAb"></div>`;
    mcDraw();
    sfx("alarm");
  }
  function mcBoard() {
    const M = MC,
      rural = M.rural;
    let s = `<svg class="mcm" viewBox="0 0 360 384" role="img" aria-label="Mapa da perseguição: leva a carrinha até ao esconderijo sem ser apanhado"><rect width="360" height="384" fill="${rural ? "#4b7337" : "#262a38"}"/>`;
    for (let r = 0; r < MCR - 1; r++)
      for (let c = 0; c < MCC - 1; c++) {
        const x = MCX(c) + 10,
          y = MCY(r) + 10,
          w = 50,
          h = 43;
        if (rural) {
          s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${(r + c) % 3 ? "#6f9a4c" : "#8ab05a"}"/><path d="M${x + 6} ${y + 10}h${w - 12}M${x + 6} ${y + 22}h${w - 12}M${x + 6} ${y + 34}h${w - 12}" stroke="#5c8240" stroke-width="2"/>`;
          if ((r * 7 + c) % 4 === 0) s += `<circle cx="${x + 40}" cy="${y + 12}" r="7" fill="#2f5a2a"/>`;
        } else {
          s +=
            `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#3b4157"/>` +
            [0, 1, 2]
              .map((k) =>
                [0, 1]
                  .map(
                    (j) =>
                      `<rect x="${x + 7 + k * 14}" y="${y + 8 + j * 16}" width="7" height="8" fill="#ffd38a" opacity="${(r * 13 + c * 7 + k * 3 + j) % 3 ? 0.85 : 0.15}"/>`,
                  )
                  .join(""),
              )
              .join("");
        }
      }
    const rd = rural ? "#b3955f" : "#15171f";
    for (let r = 0; r < MCR; r++)
      s += `<path d="M${MCX(0) - 24} ${MCY(r)}H${MCX(MCC - 1) + 24}" stroke="${rd}" stroke-width="15" stroke-linecap="round"/>`;
    for (let c = 0; c < MCC; c++)
      s += `<path d="M${MCX(c)} ${MCY(0) - 20}V${MCY(MCR - 1) + 20}" stroke="${rd}" stroke-width="15" stroke-linecap="round"/>`;
    if (!rural) {
      for (let r = 0; r < MCR; r++)
        s += `<path d="M${MCX(0) - 20} ${MCY(r)}H${MCX(MCC - 1) + 20}" stroke="#f2c94c" stroke-width="1.4" stroke-dasharray="6 9" opacity=".6"/>`;
      for (let c = 0; c < MCC; c++)
        s += `<path d="M${MCX(c)} ${MCY(0) - 16}V${MCY(MCR - 1) + 16}" stroke="#f2c94c" stroke-width="1.4" stroke-dasharray="6 9" opacity=".6"/>`;
    }
    s += `<text class="mcs" x="${(MCX(0) + MCX(1)) / 2}" y="${MCY(M.hr) - 11}">${esc(M.st[0])}</text><text class="mcs" transform="translate(${MCX(M.vc) + 12} ${(MCY(2) + MCY(3)) / 2}) rotate(90)">${esc(M.st[1])}</text>`;
    const [gx, gy] = mcXY(M.goal);
    s += `<g transform="translate(${gx} ${gy})"><circle class="mcgo" r="22" fill="#2bb673" opacity=".3"/><circle r="15" fill="#2bb673" stroke="#fff" stroke-width="2.5"/><text y="5.5" text-anchor="middle" font-size="15">🏠</text><text y="-22" text-anchor="middle" class="mcl">Esconderijo</text></g>`;
    M.blk.forEach((b) => {
      const [x, y] = mcXY(b);
      s += `<text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20">🚧</text>`;
    });
    const [px, py] = mcXY(M.p),
      [cx, cy] = mcXY(M.c),
      f = POLF[M.duo.f];
    s += `<g id="mcT"></g><g id="mcC" style="transform:translate(${cx}px,${cy}px)"><circle class="mcsr" r="22" fill="none" stroke="${f.col}" stroke-width="3"/><circle r="16" fill="${f.col}" stroke="#fff" stroke-width="2.5"/><text y="6" text-anchor="middle" font-size="16">${M.duo.f === "gni" ? "🚙" : M.duo.f === "pji" ? "🕵️" : "🚓"}</text></g>`;
    s += `<g id="mcP" style="transform:translate(${px}px,${py}px)"><circle r="16" fill="#ffd166" stroke="#141a3a" stroke-width="3"/><text y="6" text-anchor="middle" font-size="16">🚐</text></g>`;
    return s + `</svg>`;
  }
  function mcDraw() {
    const M = MC;
    if (!M) return;
    const [px, py] = mcXY(M.p),
      [cx, cy] = mcXY(M.c),
      P = $("mcP"),
      C = $("mcC");
    if (P) P.style.transform = `translate(${px}px,${py}px)`;
    if (C) C.style.transform = `translate(${cx}px,${cy}px)`;
    const T = $("mcT");
    if (T)
      T.innerHTML = M.over
        ? ""
        : mcAdj(M.p)
            .filter((x) => !M.blk.has(x) && x !== M.c)
            .map((x) => {
              const [x2, y2] = mcXY(x),
                ar = x === M.p - MCC ? "▲" : x === M.p + MCC ? "▼" : x === M.p - 1 ? "◀" : "▶";
              return `<g class="mcv" data-mv="${x}" transform="translate(${x2} ${y2})" tabindex="0" role="button" aria-label="Ir por aqui"><circle r="17"/><text y="6" text-anchor="middle">${ar}</text></g>`;
            })
            .join("");
    const dg = mcD(M.p, M.goal, M.blk),
      dc = mcD(M.c, M.p);
    $("mcMsg").innerHTML =
      `${esc(M.msg)}<br><small>🏠 ${dg} rua${dg === 1 ? "" : "s"} até ao esconderijo · ${POLF[M.duo.f].e} piquete a ${dc} rua${dc === 1 ? "" : "s"}${M.turbo ? " · ⚡ Turbo ligado" : ""}${M.stun ? " · 🛑 piquete parado" : ""}</small>`;
    $("mcMsg").className = "vres " + (dc <= 1 ? "neg" : "");
    const A = M.ab,
      bt = (k, e, n, d) =>
        A[k]
          ? `<button class="bb" data-mab="${k}" ${M.over || (k === "turbo" && M.turbo) ? "disabled" : ""}><b>${e} ${n} ×${A[k]}</b><small>${d}</small></button>`
          : "";
    $("mcAb").innerHTML = M.over
      ? M.tr
        ? ""
        : `<button class="hgo" data-mcgo>🏁 Para a reta final</button>`
      : bt("turbo", "⚡", "Turbo", "Andas duas ruas seguidas.") +
          bt("pneu", "🎯", "Furar pneu", "O piquete fica parado dois turnos.") +
          bt("sem", "💻", "Semáforos", "Todos os sinais a vermelho para eles.") +
          bt("troca", "🎭", "Trocar de carro", "Perdem-vos o rasto por umas ruas.") ||
        `<p class="hbase">Sem truques nesta equipa. Especialistas em fuga, pontaria, hacker ou disfarce dão truques.</p>`;
  }
  function mcMove(x) {
    const M = MC;
    if (!M || M.over || !mcAdj(M.p).includes(x) || M.blk.has(x) || x === M.c) return;
    M.p = x;
    M.moves++;
    sfx("click");
    if (M.p === M.goal) {
      mcDraw();
      return setTimeout(() => mcEnd(true), 380);
    }
    if (M.turbo) {
      M.turbo = false;
      M.msg = "⚡ Turbo! O piquete ficou para trás desta vez.";
      mcDraw();
      return;
    }
    mcCop();
    mcDraw();
    if (M.c === M.p || !mcAdj(M.p).some((y) => !M.blk.has(y) && y !== M.c)) setTimeout(() => mcEnd(false), 380);
  }
  function mcCop() {
    const M = MC;
    if (M.stun > 0) {
      M.stun--;
      M.msg = M.stun ? "🛑 O piquete continua parado." : "🛑 O piquete está quase a arrancar outra vez.";
      return;
    }
    M.turn++;
    if (M.turn % M.skip === 0) {
      M.msg = `📻 ${M.duo.a.split(" ")[0]} parou a falar com a central.`;
      return;
    }
    const path = mcPath(M.c, M.p);
    if (path && path.length > 1) M.c = path[1];
    const d = mcD(M.c, M.p);
    M.msg = d <= 1 ? "🚨 Estão mesmo atrás de vocês!" : d === 2 ? "🚓 Ouve-se a sirene ao fundo da rua." : "A carrinha avança. Continua.";
  }
  function mcAbil(k) {
    const M = MC;
    if (!M || M.over || !M.ab[k]) return;
    M.ab[k]--;
    if (k === "turbo") {
      M.turbo = true;
      M.msg = "⚡ Turbo ligado: a próxima rua não conta para o piquete.";
    } else if (k === "pneu") {
      M.stun = 2;
      M.msg = "🎯 Pneu furado! O piquete fica parado dois turnos.";
    } else if (k === "sem") {
      M.stun = 1;
      M.msg = "💻 Semáforos todos a vermelho para o piquete.";
    } else if (k === "troca") {
      const far = [...Array(MCC * MCR).keys()]
        .filter((i) => !M.blk.has(i) && i !== M.goal && mcD(i, M.p) >= 4)
        .sort(() => Math.random() - 0.5);
      if (far.length) M.c = far[0];
      M.msg = "🎭 Trocaram de carro numa garagem. O piquete perdeu-vos o rasto.";
    }
    sfx("lock");
    mcDraw();
  }
  function mcEnd(win) {
    const M = MC;
    if (!M || M.over) return;
    M.over = true;
    if (M.tr) {
      M.msg = win ? `🏠 Chegaste ao esconderijo! ${M.duo.a} e ${M.duo.b} ficaram a ver navios.` : `🚨 ${M.duo.a} e ${M.duo.b} encostaram a carrinha à berma.`;
      sfx(win ? "Rara" : "bad");
      mcDraw();
      $("mcMsg").className = "vres " + (win ? "pos" : "neg");
      const cb = M.tr.done;
      setTimeout(() => cb({ ok: win }), 300);
      return;
    }
    if (win) {
      H.rb += 10;
      H.log.push(`🚨 Piquete despistado em ${M.moves} ruas (+10%)`);
      M.msg = `🏠 Chegaram ao esconderijo! ${M.duo.a} e ${M.duo.b} ficaram a ver navios. +10%`;
      sfx("Rara");
    } else {
      H.rb -= 12;
      H.alert += 20;
      H.clean = false;
      H.log.push("🚨 O piquete apanhou a carrinha (−12%)");
      M.msg = `🚨 ${M.duo.a} e ${M.duo.b} encostaram a carrinha à berma! A equipa fugiu a pé. −12%`;
      sfx("bad");
    }
    mcDraw();
    $("mcMsg").className = "vres " + (win ? "pos" : "neg");
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const mv = t.closest("[data-mv]");
    if (mv && MC) {
      mcMove(+mv.dataset.mv);
      return;
    }
    const ab = t.closest("[data-mab]");
    if (ab && MC) {
      mcAbil(ab.dataset.mab);
      return;
    }
    if (t.closest("[data-mcgo]") && H) {
      MC = null;
      hChase();
      return;
    }
  });
  document.addEventListener("keydown", (e) => {
    if (!MC || MC.over || !$("dHeist").open) return;
    const m = { ArrowUp: -MCC, ArrowDown: MCC, ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (m != null) {
      const x = MC.p + m;
      if (mcAdj(MC.p).includes(x)) {
        e.preventDefault();
        mcMove(x);
      }
    }
  });
  $("dHeist").addEventListener("close", () => {
    MC = null;
  });
