  /* ================= Invicta 10.0: negócios, caves, base, luxo, mapa e plano ================= */
  layers.l = true;
  EQSL.push(["lux", "⌚", "Luxo", -1]);
  /* --- arte --- */
  function rolexSVG(u, sk, skD, o) {
    return `<g transform="translate(6 -22) scale(1.05)"><path d="M-6 240L4 213Q38 205 70 203L75 227Q40 234 8 240Z" fill="${shade(o, 0.88)}" stroke="${shade(o, 0.7)}" stroke-width="1"/><path d="M68 202Q96 198 121 196Q132 196 133 203Q133 212 122 214Q98 218 72 227Z" fill="${sk}" stroke="${skD}" stroke-width="1"/><path d="M122 199q6 0 9 3M122 213q6-1 9-4M124 206h8" stroke="${skD}" stroke-width="1" fill="none"/><g transform="rotate(-8 82 214)"><rect x="75" y="202" width="13" height="24" rx="3" fill="url(#${u}au)"/><circle cx="81.5" cy="214" r="6.6" fill="#0f5132" stroke="#ffe38a" stroke-width="1.9"/><path d="M81.5 214v-3.8M81.5 214h3" stroke="#fff" stroke-width=".9" stroke-linecap="round"/><circle cx="81.5" cy="208.4" r=".8" fill="#ffe38a"/></g></g>`;
  }
  function art12(c, u) {
    const L = c.lk,
      k = c.kind,
      bg =
        k === "lux"
          ? ["#4a3608", "#0d0902", "#ffe9a8"]
          : k === "base"
            ? ["#14425f", "#04121c", "#bfe3ff"]
            : k === "opc"
              ? ["#1d4a2b", "#030a05", "#c8ffd8"]
              : k === "plc"
                ? ["#3a6fd8", "#061224", "#d8ecff"]
              : ["#3a281c", "#070504", "#e0cfc0"];
    let s = `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${u}r" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></radialGradient></defs><rect width="200" height="240" fill="url(#${u}r)"/>`;
    if (k === "base")
      s += `<g stroke="${bg[2]}" stroke-opacity=".13">${[...Array(10)].map((_, j) => `<path d="M${j * 22} 0V240M0 ${j * 26}H200"/>`).join("")}</g><rect x="14" y="14" width="172" height="212" fill="none" stroke="${bg[2]}" stroke-opacity=".3" stroke-dasharray="4 4"/>`;
    else if (k === "opc")
      s += `<g opacity=".22"><path d="M-20 196L220 112v22L-20 218Z" fill="#ffd166"/><path d="M-20 60L220 -24v18L-20 78Z" fill="#ffd166"/></g><g font-family="Inter,sans-serif" font-size="11" font-weight="800" fill="#1a1200" opacity=".55"><text x="40" y="188" transform="rotate(-19 100 170)">CONFIDENCIAL · CONFIDENCIAL</text></g><circle cx="100" cy="118" r="64" fill="#7dffb5" opacity=".07"/>`;
    else if (k === "cave")
      s += `<g fill="none" stroke="#000" stroke-opacity=".35">${[...Array(10)].map((_, r) => `<path d="M0 ${r * 24}H200"/>${[...Array(5)].map((_, q) => `<path d="M${q * 48 + (r % 2) * 24} ${r * 24}v24"/>`).join("")}`).join("")}</g><circle cx="100" cy="40" r="60" fill="#ffd38a" opacity=".08"/>`;
    else
      s += `<g opacity=".14" fill="#fff6c2">${[...Array(10)]
        .map((_, j) => {
          const a = (j / 10) * Math.PI * 2,
            b = ((j + 0.4) / 10) * Math.PI * 2;
          return `<path d="M100 120L${(100 + 170 * Math.cos(a)).toFixed(0)} ${(120 + 170 * Math.sin(a)).toFixed(0)}L${(100 + 170 * Math.cos(b)).toFixed(0)} ${(120 + 170 * Math.sin(b)).toFixed(0)}Z"/>`;
        })
        .join("")}</g>`;
    s += `<ellipse cx="100" cy="206" rx="62" ry="8" fill="#000" opacity=".35"/>`;
    s += k === "lux" && LUXI[L.ic] ? LUXI[L.ic](L, u) : `<text x="100" y="152" text-anchor="middle" font-size="90">${L.ic}</text>`;
    return s + "</svg>";
  }
  /* --- bónus --- */
  function luxB(t) {
    let v = 0;
    (t || []).forEach((x) => {
      if (!x.c || x.c.kind) return;
      const e = EQ[x.c.i],
        it = e && e.lux != null && cnt[e.lux] ? D[e.lux] : null;
      if (it && it.lk.fx === "tempo") v += { Comum: 1, Rara: 2, Épica: 3, Lendária: 4 }[it.r] || 1;
    });
    return Math.min(6, v);
  }
  function baseB(g, t) {
    const L = BS.lv || {};
    return (
      (L.cmd || 0) +
      (t.some((x) => x.sl === "gun" && x.c) ? 2 * (L.ars || 0) : 0) +
      (t.some((x) => x.sl === "car" && x.c) ? 2 * (L.gar || 0) : 0)
    );
  }
  function cvList(c) {
    const b = BX[c.i];
    return ((b && b.cv) || []).filter((i) => i != null && D[i] && cnt[i] && D[i].kind === "cave");
  }
  function cvM(c, key) {
    return cvList(c).reduce((a, i) => a * (D[i].lk.cx[key] || 1), 1);
  }
  function cvOwner(i) {
    for (const k in BX) {
      const b = BX[k];
      if (b && b.cv && b.cv.includes(i) && biz[k]) return D[+k];
    }
    return null;
  }
  function hasCave(c) {
    return c.bz.price >= 5000 || !!(BX[c.i] && BX[c.i].op);
  }
  /* --- separador Negócios --- */
  function negSet(s) {
    NSUB = ulSub("ns", s) ? s || "meus" : "meus";
    document.querySelectorAll("[data-ns]").forEach((el) => el.classList.toggle("subhide", el.dataset.ns !== NSUB));
    document.querySelectorAll("[data-nss]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.nss === NSUB ? "true" : "false"));
    negRefresh();
  }
  function negRefresh() {
    if (NSUB === "meus") negUI();
    else if (NSUB === "caves") caveUI();
    else if (NSUB === "vendas") vdUI();
    else bizList();
  }
  function negUI() {
    const el = $("negBox");
    if (!el) return;
    const own = BIZ.filter((c) => biz[c.i]).sort((a, b) => bInc(b) - bInc(a)),
      mx = Math.max(1, ...own.map(bInc)),
      dirtyH = own.reduce((a, c) => a + (opOn(c) ? opInc(c) : 0), 0),
      pc = Math.floor(pendAll()),
      pd = Math.floor(opAll()),
      la = lavAll();
    let h = `<div class="ngs"><div><small>💶 Limpo por hora</small><b>${eur(incAll())}</b></div><div><small>💵 Sujo por hora</small><b>${eur(dirtyH)}</b></div><div><small>📥 Por recolher</small><b>${eur(pc)}</b></div><div><small>📦 Mercadoria nas caves</small><b>${eur(pd)}</b></div><div><small>🧺 Lavagem disponível</small><b>${eur(la)}</b></div></div>
  <div class="ngact"><button class="bb col" data-ncol ${pc < 1 ? "disabled" : ""}>💶 Recolher tudo</button>${pd >= 1 ? `<button class="bb" data-vdmap>🚐 Vender mercadoria</button>` : ""}<button class="bb buy" data-nlav ${la < 1 || sujo < 1 ? "disabled" : ""}>🧺 Lavar tudo</button></div><p class="hbase ngpj">🕵️ Investigação da PJI: <b>${Math.round(POL.pj)}%</b> · 💵 Sujo na mão: <b>${eur(Math.floor(sujo))}</b></p>`;
    h = mbBox() + h;
    if (!own.length) {
      morph(el, h + `<p class="rvcalm">Ainda não tens negócios. O primeiro negócio que te sair num pacote fica teu sem pagar. Depois, em 🛒 À venda, compras os outros com a carta do negócio.</p>`);
      return;
    }
    h += `<div class="ngl">${own
      .map((c) => {
        const p = Math.floor(pend(c)),
          o = Math.floor(opPend(c)),
          m = mgrC(c),
          b = BX[c.i] || {},
          op = b.op ? OPT[b.op] : null,
          cv = hasCave(c),
          off = b.off > Date.now();
        return `<div class="ng"><div class="ngh"><span class="bico" style="--bc:${c.lk.col}">${c.lk.em}</span><div><strong>${esc(c.nm)}</strong><small>📍 ${esc(c.pl)} · ${esc(c.r)} · Nível ${lvl(c)}</small></div><b class="ngi">${eur(bInc(c))}/h</b></div>
    <p class="ngr">💼 ${esc(REVT[c.lk.em] || "Vendas ao balcão")}${c.lk.lav ? " · 🧺 lava o dobro" : ""}</p><div class="ngbar"><i style="width:${Math.round((bInc(c) / mx) * 100)}%"></i></div>
    <div class="ngm"><span>${m ? `👔 ${esc(m.nk)}` : "👔 Sem gerente"}</span><span>${cv ? (op ? `${off ? "🚨 Cave fechada" : op.n.split(" ")[0] + " " + eur(opInc(c)) + " sujos/h"}` : "🕳️ Cave vazia") : "🚫 Sem cave"}</span>${
      cvList(c).length
        ? `<span>🧱 ${cvList(c)
            .map((i) => D[i].lk.ic)
            .join("")}</span>`
        : ""
    }</div>
    <div class="ngb"><button class="bb col" data-col="${c.i}" ${p < 1 ? "disabled" : ""}>💶 ${eur(p)}</button>${o >= 1 ? `<button class="bb" data-vdgo="${c.i}">🚐 ${eur(o)}</button>` : ""}<button class="bb" data-gerir="${c.i}">⚙️ Gerir</button>${cv ? `<button class="bb" data-ncave="${c.i}">🕳️ Cave</button>` : ""}${tnOf(c.i).length ? `<span class="ngtn">⛏️ ${tnOf(c.i).length}</span>` : ""}</div></div>`;
      })
      .join("")}</div>`;
    morph(el, h);
  }
  function caveUI() {
    const el = $("caveBox");
    if (!el) return;
    const own = BIZ.filter((c) => biz[c.i] && hasCave(c)),
      cards = D.filter((c) => c.kind === "cave");
    let h = `<p class="hbase ngpj">🕵️ Investigação da PJI: <b>${Math.round(POL.pj)}%</b>${POL.pj >= 70 ? " · ⚠️ Perto de uma rusga" : ""} · 🧱 Melhorias: ${cards.filter((c) => cnt[c.i]).length} de ${cards.length} cartas</p>`;
    if (!own.length) {
      el.innerHTML = h + `<p class="rvcalm">Nenhum dos teus negócios tem cave. Os negócios a partir de 5 000 € têm cave.</p>`;
      return;
    }
    h += obTop();
    h += `<h3 class="hq">🕳️ As tuas caves</h3><div class="ngl">${own
      .map((c) => {
        const b = BX[c.i] || {},
          op = b.op ? OPT[b.op] : null,
          off = b.off > Date.now(),
          pz = b.pz > Date.now(),
          zo = Object.entries(OPT)
            .filter(([k, o]) => o.z && o.z.includes(c.pl))
            .map(([k, o]) => o.n),
          sl = [0, 1].map((s) => {
            const i = (b.cv || [])[s];
            return i != null && D[i] && cnt[i] ? D[i] : null;
          });
        return `<div class="ng cvg" id="cv${c.i}"><div class="ngh"><span class="bico" style="--bc:${c.lk.col}">${c.lk.em}</span><div><strong>${esc(c.nm)}</strong><small>📍 ${esc(c.pl)}</small></div>${op ? `<b class="ngi dirty">${eur(opInc(c))}/h</b>` : ""}</div>
    <p class="ngr">${op ? `${op.n} · 🕵️ +${opHeat(c).toLocaleString("pt-PT")}/h de investigação${off ? " · 🚨 fechada pela PJI" : ""}${pz ? ` · ⏸️ parada até às ${new Date(b.pz).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })}` : ""}<br><small>${lkCount(c) ? `🔗 ${lkCount(c)} túne${lkCount(c) > 1 ? "is" : "l"} · ` : ""}${dogCv(c) ? `🐕 ${esc(dogCv(c).nm)} · ` : ""}${(RIT[b.rt] || RIT.nor)[0]} ${(RIT[b.rt] || RIT.nor)[1]}${chefeF(b.ch).c ? ` · 👤 ${esc(chefeF(b.ch).c.nm)}` : " · 👤 Sem chefe"}</small>` : `🕳️ Cave vazia. ${((n) => (n === 1 ? "1 operação disponível" : n + " operações disponíveis"))(Object.keys(OPT).filter((k) => opHave(k) && (!OPT[k].z || OPT[k].z.includes(c.pl))).length)} com as tuas cartas.`}${zo.length ? `<br><small>📍 Só aqui: ${zo.map(esc).join(", ")}</small>` : ""}</p>
    <div class="cvs">${sl.map((x, s) => `<button class="cvsl ${x ? "on" : ""} ${CVP && CVP.b === c.i && CVP.s === s ? "sel" : ""}" data-cvp="${c.i}:${s}">${x ? `<em>${x.lk.ic}</em><span><b>${esc(x.nm)}</b><small>${esc(x.role)}</small></span>` : `<em>➕</em><span><b>Melhoria ${s + 1}</b><small>Escolher carta</small></span>`}</button>`).join("")}</div>
    ${CVP && CVP.b === c.i ? cvPick(c, CVP.s) : ""}
    <div class="ngb"><button class="bb ${op ? "" : "buy"}" data-gop="${c.i}">${op ? "🛠️ Gerir operação" : "☠️ Montar operação"}</button></div></div>`;
      })
      .join("")}</div>`;
    morph(el, h);
  }
  function cvPick(c, s) {
    const cur2 = ((BX[c.i] || {}).cv || [])[s],
      l = D.filter((x) => x.kind === "cave" && cnt[x.i]);
    return `<div class="eql cvpk">${
      l
        .map((x) => {
          const o = cvOwner(x.i);
          return `<button class="eqo ${cur2 === x.i ? "on" : ""}" data-cvs="${c.i}:${s}:${x.i}"><span class="im cvem">${x.lk.ic}</span><span><b>${esc(x.nm)}</b><small>${esc(x.role)}${o && o.i !== c.i ? ` · está no ${esc(o.nm)}` : ""}</small></span></button>`;
        })
        .join("") || `<p class="eqb">Ainda não tens cartas de caves. Saem nos pacotes.</p>`
    }${cur2 != null ? `<button class="bb" data-cvs="${c.i}:${s}:-1">Tirar</button>` : ""}</div>`;
  }
  function cvSet(bi, s, ii) {
    const b = (BX[bi] = BX[bi] || {});
    b.cv = b.cv || [null, null];
    if (ii >= 0) {
      for (const k in BX) {
        const x = BX[k];
        if (x && x.cv) x.cv = x.cv.map((v) => (v === ii ? null : v));
      }
    }
    b.cv[s] = ii >= 0 ? ii : null;
    CVP = null;
    save();
    hud();
    ach();
    caveUI();
    sfx(ii >= 0 ? "lock" : "click");
    if (ii >= 0) toast(`🧱 ${D[ii].nm} instalada no ${D[bi].nm}.`, "ok");
  }
  /* --- base de planeamento --- */
  function baseSVG() {
    const L = BS.lv || {},
      ks = Object.keys(BROOM),
      col = (v) => ["#2a3550", "#2f6f95", "#2bb673", "#d4a017"][v || 0];
    return `<svg class="bsvg" viewBox="0 0 360 200" role="img" aria-label="Planta da base"><rect width="360" height="200" rx="14" fill="#0d1526"/><path d="M0 34h360" stroke="#3a4466" stroke-width="2"/><text x="14" y="24" font-size="12" font-family="Inter" fill="#8fa0d8">🏚️ Armazém abandonado em Campanhã · por cima: só pó</text>${ks
      .map((k, j) => {
        const x = 10 + (j % 4) * 86,
          y = 44 + Math.floor(j / 4) * 76,
          v = L[k] || 0;
        return `<g><rect x="${x}" y="${y}" width="80" height="68" rx="10" fill="${col(v)}" opacity=".9"/><text x="${x + 40}" y="${y + 30}" text-anchor="middle" font-size="22">${BROOM[k][0]}</text><text x="${x + 40}" y="${y + 48}" text-anchor="middle" font-size="9" font-family="Inter" fill="#fff">${BROOM[k][1]}</text><text x="${x + 40}" y="${y + 61}" text-anchor="middle" font-size="9" fill="#ffd166">${"★".repeat(v)}${"☆".repeat(3 - v)}</text></g>`;
      })
      .join(
        "",
      )}<g transform="translate(278 120)"><rect width="72" height="68" rx="10" fill="#1d2540" stroke="#3a4466" stroke-dasharray="4 3"/><text x="36" y="30" text-anchor="middle" font-size="22">🚪</text><text x="36" y="50" text-anchor="middle" font-size="9" font-family="Inter" fill="#8fa0d8">Saída pelo túnel</text></g></svg>`;
  }
  function baseUI() {
    const el = $("baseBox");
    if (!el) return;
    const L = BS.lv || {},
      tot = Object.values(L).reduce((a, v) => a + v, 0);
    el.innerHTML = `${dfCard()}${baseSVG()}<p class="hbase">🛡️ Os Corvos atacam a base de vez em quando: cada sala dá até +2 aos defensores (comando na Astúcia, arsenal no Músculo, garagem na Condução, rádio na Lábia) e o cofre protege o dinheiro.</p><p class="hbase">⭐ ${tot} de ${Object.keys(BROOM).length * 3} melhorias · O nível 1 só custa dinheiro. Os níveis 2 e 3 precisam da carta da sala.</p><div class="bsrl">${Object.entries(
      BROOM,
    )
      .map(([k, r]) => {
        const v = L[k] || 0,
          nx = v < 3 ? v + 1 : 0,
          need = nx >= 2 ? D.find((c) => c.kind === "base" && c.lk.room === k && c.lk.lv === nx) : null,
          has = !need || cnt[need.i],
          cost = nx ? BCOST[v] : 0,
          ok = nx && has && euros >= cost;
        return `<div class="bsr lv${v}"><div class="bsrh"><em>${r[0]}</em><div><strong>${r[1]}</strong><small>${"★".repeat(v)}${"☆".repeat(3 - v)} · ${esc(r[2])}</small></div></div>${nx ? `<p class="bsrn">Nível ${nx}: ${eur(cost)} limpos${need ? ` + carta ${has ? "✅" : "🔒"} <b>${esc(need.nm)}</b>` : ""}</p><button class="bb ${ok ? "buy" : ""}" data-bup="${k}" ${ok ? "" : "disabled"}>⬆️ Melhorar para nível ${nx}</button>` : `<p class="bsrn">✅ Nível máximo.</p>`}</div>`;
      })
      .join("")}</div>` + `<div class="dogbox">${dogPanel()}</div><div class="dogbox">${catPanel()}</div>`;
  }
  function baseUp(k) {
    const v = (BS.lv || {})[k] || 0;
    if (v >= 3) return;
    const nx = v + 1,
      need = nx >= 2 ? D.find((c) => c.kind === "base" && c.lk.room === k && c.lk.lv === nx) : null;
    if (need && !cnt[need.i]) {
      toast(`🔒 Precisas da carta ${need.nm}.`);
      return;
    }
    const cost = BCOST[v];
    if (euros < cost) {
      toast(`Precisas de ${eur(cost)} limpos.`);
      return;
    }
    euros -= cost;
    BS.lv = BS.lv || {};
    BS.lv[k] = nx;
    save();
    hud();
    ach();
    baseUI();
    sfx("Rara");
    toast(`${BROOM[k][0]} ${BROOM[k][1]} no nível ${nx}!`, "ok");
  }
  function msSet(s) {
    MSUB = ulSub("ms", s) ? s || "mapa" : "mapa";
    document.querySelectorAll("[data-mp]").forEach((el) => el.classList.toggle("subhide", el.dataset.mp !== MSUB));
    document.querySelectorAll("[data-mss]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mss === MSUB ? "true" : "false"));
    if (MSUB === "base") baseUI();
    else {
      rtUI();
      markers();
    }
    if (MSUB !== "base")
      requestAnimationFrame(() => {
        if (!route.map) {
          route.map = 1;
          setZoom(innerWidth < 860 ? 3.2 : 2, 560, 500);
        } else markers();
      });
  }
  /* --- mapa: locais, satélite e zoom com os dedos --- */
  function poiSVG(k) {
    return POI.map(
      ([e, n, x, y]) =>
        `<g class="poi" transform="translate(${x} ${y}) scale(${k})"><circle r="9" fill="#fff" stroke="#8a7f6a" stroke-width="1.4"/><text y="4" text-anchor="middle" font-size="10">${e}</text><text class="pl" x="12" y="4">${esc(n)}</text></g>`,
    ).join("");
  }
  function satSet(on) {
    SAT = !!on;
    const m = $("msvg");
    if (m) m.classList.toggle("sat", SAT);
    const b = document.querySelector("[data-sat]");
    if (b) b.setAttribute("aria-pressed", SAT);
    try {
      localStorage.setItem("invictaSat", SAT ? "1" : "0");
    } catch (e) {}
  }
  {
    const box = $("mbox");
    if (box) {
      let t0 = 0,
        p0 = null,
        pin = null,
        raf = 0;
      const pt = (cx, cy) => {
        const r = $("msvg").getBoundingClientRect();
        return [((cx - r.left) / r.width) * 1300 - 150, ((cy - r.top) / r.height) * 2700 - 1050];
      };
      box.addEventListener(
        "touchstart",
        (e) => {
          if (e.touches.length === 2) {
            const [a, b] = e.touches;
            pin = {
              d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
              z: zoom,
              c: pt((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2),
            };
          }
        },
        { passive: true },
      );
      box.addEventListener(
        "touchmove",
        (e) => {
          if (pin && e.touches.length === 2) {
            e.preventDefault();
            const [a, b] = e.touches,
              d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
            if (!raf)
              raf = requestAnimationFrame(() => {
                raf = 0;
                if (pin) setZoom((pin.z * d) / pin.d, pin.c[0], pin.c[1]);
              });
          }
        },
        { passive: false },
      );
      box.addEventListener("touchend", (e) => {
        if (e.touches.length < 2) pin = null;
        if (e.touches.length === 0 && e.changedTouches.length === 1) {
          const t = e.changedTouches[0],
            n = Date.now();
          if (n - t0 < 320 && p0 && Math.hypot(t.clientX - p0[0], t.clientY - p0[1]) < 30) {
            const c = pt(t.clientX, t.clientY);
            setZoom(zoom >= 4.8 ? 1.35 : zoom * 1.7, c[0], c[1]);
            t0 = 0;
            e.preventDefault();
          } else {
            t0 = n;
            p0 = [t.clientX, t.clientY];
          }
        }
      });
      box.addEventListener("dblclick", (e) => {
        const c = pt(e.clientX, e.clientY);
        setZoom(zoom >= 4.8 ? 1.35 : zoom * 1.7, c[0], c[1]);
      });
    }
  }
  document.addEventListener("gesturestart", (e) => e.preventDefault());
  document.addEventListener("gesturechange", (e) => e.preventDefault());
  try {
    satSet(localStorage.getItem("invictaSat") === "1");
  } catch (e) {}
  /* --- plano: equipar e preparar --- */
  function peqRow(c, j) {
    const e = EQ[c.i] || {};
    return `<div class="peq">${EQSL.map(([s, em, lb]) => {
      const it = e[s] != null && cnt[e[s]] ? D[e[s]] : null;
      return `<button class="peqb ${it ? "on" : ""} ${PEQ && PEQ.j === j && PEQ.s === s ? "sel" : ""}" data-peq="${j}:${s}" aria-label="${lb}: ${it ? esc(it.nm) : "vazio"}">${it ? `<span class="im">${pic(it)}</span>` : `<em>${em}</em>`}<small>${lb}</small></button>`;
    }).join("")}</div>`;
  }
  function peqPick(c, s) {
    const cur2 = (EQ[c.i] || {})[s],
      sl = EQSL.find((x) => x[0] === s),
      l = D.filter((x) => x.kind === s && cnt[x.i] && !(s === "car" && x.lk.law)).sort((a, b) => score(b) - score(a));
    return `<div class="eqp peqp"><strong>${sl[1]} ${sl[2]} para ${esc(c.nm)}</strong><div class="eql">${
      l
        .map((x) => {
          const o = owner(x.i);
          return `<button class="eqo ${cur2 === x.i ? "on" : ""}" data-peqset="${c.i}:${s}:${x.i}"><span class="im">${pic(x)}</span><span><b>${esc(x.nm)}</b><small>${esc(x.r)} · +${eqPts(x)} ${STN[s === "food" || s === "lux" ? x.lk.sb : sl[3]]}${x.lk.fx === "tempo" ? " · ⌚ sai a tempo" : ""}${o && o.i !== c.i ? ` · com ${esc(o.nk)}` : ""}</small></span></button>`;
        })
        .join("") || `<p class="eqb">Ainda não tens cartas deste tipo.</p>`
    }</div><div class="hrow2">${cur2 != null ? `<button class="bb" data-peqset="${c.i}:${s}:-1">Tirar</button>` : ""}<button class="bb" data-peqx>Fechar</button></div></div>`;
  }
  function prepRow(g, p) {
    p.x = p.x || {};
    return `<h3 class="hq">🧰 Preparação</h3><div class="prep">${Object.entries(PREP)
      .map(
        ([k, v]) =>
          `<button class="bb ${p.x[k] ? "on" : "buy"}" data-prep="${k}" ${p.x[k] || euros < v[2] ? "disabled" : ""}>${v[0]} ${p.x[k] ? `${v[1]}: ${v[3]}` : `${v[1]} · ${eur(v[2])}`}</button>`,
      )
      .join("")}</div>`;
  }
  /* --- equipas guardadas: editor de 8 pessoas (um especialista de cada área) --- */
  function tmEdUI() {
    const el = $("tmEd");
    if (!el) return;
    el.innerHTML = [0, 1, 2]
      .map((j) => {
        const T = TM[j] || { c: [] },
          c4 = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => (T.c[k] != null && D[T.c[k]] && cnt[T.c[k]] ? D[T.c[k]] : null));
        return `<div class="tme2"><strong>⭐ Equipa ${"ABC"[j]}</strong><div class="tm4">${c4.map((c, k) => `<button class="tm4b ${c ? "on" : ""} ${TMP && TMP.j === j && TMP.k === k ? "sel" : ""}" data-tmp="${j}:${k}">${c ? `<span class="im">${pic(c)}</span><small>${esc(c.nk)}</small>` : `<em>➕</em><small>Pessoa ${k + 1}</small>`}</button>`).join("")}</div>${TMP && TMP.j === j ? tmPick(j, TMP.k) : ""}</div>`;
      })
      .join("");
  }
  function tmPick(j, k) {
    const T = TM[j] || { c: [] },
      cur2 = T.c[k],
      used = new Set(T.c.filter((x, q) => q !== k && x != null)),
      l = D.filter((c) => elig(c, "p") && !used.has(c.i)).sort((a, b) => score(b) - score(a));
    return `<div class="eql tmpk">${l
      .map((c) => {
        const s = spOf(c);
        return `<button class="eqo ${cur2 === c.i ? "on" : ""}" data-tmset="${j}:${k}:${c.i}"><span class="im">${pic(c)}</span><span><b>${esc(c.nm)}</b><small>${s ? SPC[s][0] + " " + SPC[s][1] + " · " : ""}${est(c).join(" · ")}</small></span></button>`;
      })
      .join("")}${cur2 != null ? `<button class="bb" data-tmset="${j}:${k}:-1">Tirar</button>` : ""}</div>`;
  }
  /* --- Corvos: uma vez por semana --- */
  function rvWeek() {
    const wk = wkKey();
    if (RV.wk === wk) return;
    const now = new Date(),
      dow = (now.getDay() + 6) % 7;
    let o = [0, 1, 2, 3, 4, 5, 6].filter((d) => d >= dow && d !== RV.wd);
    if (!o.length) o = [dow];
    const d = o[Math.floor(Math.random() * o.length)],
      at = new Date(now);
    at.setDate(now.getDate() + (d - dow));
    at.setHours(10 + Math.floor(Math.random() * 12), Math.floor(Math.random() * 60), 0, 0);
    let t = at.getTime();
    if (t < Date.now()) t = Date.now() + (20 + Math.random() * 60) * 6e4;
    RV.wk = wk;
    RV.wd = d;
    RV.at = t;
    RV.wdone = false;
    save();
  }
  /* --- eventos --- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (t.closest("#opening.splash")) {
      introEnd();
      return;
    }
    const ns = t.closest("[data-nss]");
    if (ns) {
      negSet(ns.dataset.nss);
      sfx("click");
      return;
    }
    if (t.closest("[data-ncol]")) {
      collect(null);
      negRefresh();
      return;
    }
    if (t.closest("[data-nlav]")) {
      launder(null);
      negRefresh();
      return;
    }
    const nc = t.closest("[data-ncave]");
    if (nc) {
      negSet("caves");
      setTimeout(() => {
        const x = $("cv" + nc.dataset.ncave);
        if (x) x.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "center" });
      }, 60);
      return;
    }
    const gm = t.closest("[data-gop]");
    if (gm) {
      bizDlg(+gm.dataset.gop, "op");
      return;
    }
    const cp = t.closest("[data-cvp]");
    if (cp) {
      const [b, s] = cp.dataset.cvp.split(":").map(Number);
      CVP = CVP && CVP.b === b && CVP.s === s ? null : { b, s };
      caveUI();
      return;
    }
    const cs = t.closest("[data-cvs]");
    if (cs) {
      const [b, s, i] = cs.dataset.cvs.split(":").map(Number);
      cvSet(b, s, i);
      return;
    }
    const bu = t.closest("[data-bup]");
    if (bu) {
      baseUp(bu.dataset.bup);
      return;
    }
    const ms = t.closest("[data-mss]");
    if (ms) {
      msSet(ms.dataset.mss);
      sfx("click");
      return;
    }
    if (t.closest("[data-sat]")) {
      satSet(!SAT);
      return;
    }
    const pq = t.closest("[data-peq]");
    if (pq) {
      const [j, s] = pq.dataset.peq.split(":");
      PEQ = PEQ && PEQ.j === +j && PEQ.s === s ? null : { j: +j, s };
      PPICK = -1;
      planUI();
      return;
    }
    const pqs = t.closest("[data-peqset]");
    if (pqs) {
      const [ci, s, ii] = pqs.dataset.peqset.split(":");
      eqSet(+ci, s, +ii);
      PEQ = null;
      planUI();
      return;
    }
    if (t.closest("[data-peqx]")) {
      PEQ = null;
      planUI();
      return;
    }
    const pr = t.closest("[data-prep]");
    if (pr) {
      const k = pr.dataset.prep,
        g = GO.find((x) => x.id === PSEL);
      if (!g) return;
      const p = planGet(g);
      p.x = p.x || {};
      if (p.x[k] || euros < PREP[k][2]) return;
      euros -= PREP[k][2];
      p.x[k] = 1;
      save();
      hud();
      planUI();
      sfx("coin");
      return;
    }
    const tp = t.closest("[data-tmp]");
    if (tp) {
      const [j, k] = tp.dataset.tmp.split(":").map(Number);
      TMP = TMP && TMP.j === j && TMP.k === k ? null : { j, k };
      tmEdUI();
      return;
    }
    const ts = t.closest("[data-tmset]");
    if (ts) {
      const [j, k, i] = ts.dataset.tmset.split(":").map(Number);
      TM[j] = TM[j] || { c: [] };
      const c = TM[j].c.slice(0, 8);
      while (c.length < 8) c.push(null);
      c[k] = i >= 0 ? i : null;
      TM[j] = { c };
      if (!c.some((x) => x != null)) TM[j] = null;
      TMP = null;
      save();
      tmEdUI();
      sfx("click");
      return;
    }
  });
