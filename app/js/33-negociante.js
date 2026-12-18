  /* ================= Invicta 15.5: a loja de cada negociante ================= */
  /* Tocar num negociante abre a loja dele: a pessoa atrás do balcão, o que paga por cada coisa hoje,
     o teu stock, o mercado da cidade e as melhorias para ganhar confiança. Só funções e var aqui. */
  var NGP = { k: null, tab: "v", cf: null };
  /* retratos: dois feitos à mão, os outros desenhados como as cartas */
  function ngImg(N) {
    return { "Joaquim do Rabelo": "img/ng-joaquim.webp", "Dona Ermelinda da Lota": "img/ng-ermelinda.webp" }[N.n] || "";
  }
  /* 16.13: arte feita à mão para cada negociante: h = a cena larga da loja (3:2), s = a loja vista de cima (o espaço 2D,
     com a mesma disposição do desenho de sempre, para as zonas de tocar caírem no sítio) */
  function ngArt(N) {
    return { "Joaquim do Rabelo": { h: "img/ngh-joaquim.webp", s: "img/ngs-joaquim.webp" } }[N && N.n] || {};
  }
  /* coroa de louros (um ramo; o outro é o mesmo, virado) */
  function ngLaurel() {
    if (ngLaurel.s) return ngLaurel.s;
    const P = (t) => [(1 - t) * (1 - t) * 15 + 2 * (1 - t) * t * 2 + t * t * 11, (1 - t) * (1 - t) * 46 + 2 * (1 - t) * t * 26 + t * t * 4];
    let lv = "";
    [0.1, 0.26, 0.42, 0.58, 0.74, 0.9].forEach((t) => {
      const [x, y] = P(t);
      lv += `<ellipse cx="${(x - 3.6).toFixed(1)}" cy="${y.toFixed(1)}" rx="2.1" ry="4.4" transform="rotate(-38 ${(x - 3.6).toFixed(1)} ${y.toFixed(1)})"/><ellipse cx="${(x + 3).toFixed(1)}" cy="${(y - 1.5).toFixed(1)}" rx="1.8" ry="3.8" transform="rotate(40 ${(x + 3).toFixed(1)} ${(y - 1.5).toFixed(1)})"/>`;
    });
    return (ngLaurel.s = `<svg viewBox="0 0 22 50" aria-hidden="true"><path d="M15 46Q2 26 11 4" fill="none" stroke="#b07c22" stroke-width="1.4"/><g fill="#e0ad45" stroke="#7a4f10" stroke-width=".5">${lv}</g></svg>`);
  }
  function ngCard(N) {
    ngCard.c = ngCard.c || {};
    if (ngCard.c[N.k]) return ngCard.c[N.k];
    let h = 0;
    for (const ch of N.n) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const fem = /^(Dona|Tia|Ti |Madame|Avó)/.test(N.n),
      pick = (a, s) => a[(h >>> s) % a.length],
      lk = {
        s: h % 4,
        h: fem ? pick(["bun", "long", "pony", "curly", "liso"], 3) : pick(["short", "slick", "buzz", "bald", "curly", "crop"], 3),
        hc: pick(["#2a1a10", "#141414", "#5a3b22", "#bdbdbd", "#8a5a2b", "#d9d9d9"], 6),
        o: pick(["#3d2b1f", "#1c2541", "#5c1a2b", "#2c4a2a", "#3a3a48", "#6b4226", "#0f4c5c"], 9),
        m: pick(["smile", "smirk", "flat", "grin"], 12),
        a: [],
      };
    if (!fem && (h >> 4) % 2) lk.b = pick(["full", "must", "trim", "stub"], 14);
    if ((h >> 7) % 3 === 0) {
      lk.t = pick(["flat", "cap", "beanie", "band"], 17);
      lk.tc = pick(["#222", "#3a2a20", "#1c2541", "#5c1a2b"], 19);
    }
    if (fem) lk.a.push(pick(["hoops", "pearl", "pstud"], 21));
    else if ((h >> 9) % 3 === 0) lk.a.push("chain");
    if ((h >> 11) % 5 === 0) lk.a.push("glasses");
    const c = { i: 5000 + N.k, nm: N.n, nk: "", f: "BR", r: "Rara", role: "Negociante", bio: N.d, st: [5, 5, 5, 5], pl: N.z, lk };
    if (fem) FEM.add(N.n);
    const img = ngImg(N);
    if (img) c.lk.img = img;
    return (ngCard.c[N.k] = c);
  }
  /* melhorias compradas a cada negociante */
  function ngUp(N) {
    const S = ngS();
    S.u = S.u || {};
    return (S.u[N.k] = S.u[N.k] || {});
  }
  /* o preço de cada coisa muda um pouco todos os dias (−12% a +12%) */
  function ngTr(N, cat) {
    const r = seedRand(today() + "ng" + N.k + cat)();
    return Math.round((r * 0.24 - 0.12) * 100) / 100;
  }
  function ngQuotes() {
    return [
      "Traz o que eu preciso, que eu trato do resto. Tudo limpinho.",
      "Aqui, tudo tem valor. Desde que seja bom negócio, filho.",
      "Não pergunto de onde vem. Só pergunto quanto pesa.",
      "Se a polícia perguntar, isto é tudo para a festa da aldeia.",
      "Paga-se a pronto e esquece-se depressa.",
    ];
  }
  function ngQuote(N) {
    return N.k % 3 === 0 ? N.d : ngQuotes()[N.k % ngQuotes().length];
  }
  /* quanto tens de cada coisa nas caves */
  function ngStock() {
    const o = {};
    stkCaves().forEach((c) => {
      const cat = gdCat(BX[c.i].op);
      o[cat] = (o[cat] || 0) + stkOf(c);
    });
    return o;
  }
  function ngBestCave(cat) {
    return stkCaves()
      .filter((c) => gdCat(BX[c.i].op) === cat && stkOf(c) >= 1)
      .sort((a, b) => stkOf(b) - stkOf(a))[0];
  }
  function ngOpen(k) {
    const N = ngL()[k];
    if (!N) return;
    if (!ngKnown(N)) return toast(`❔ Ainda não conheces o negociante de ${N.z}. Compra um negócio lá ou junta 3 cartas desta zona.`);
    NGP = { k, tab: "v", cf: null };
    let d = $("dNeg");
    if (!d) {
      d = document.createElement("dialog");
      d.id = "dNeg";
      d.className = "ngdlg";
      d.innerHTML = `<div id="ngBox"></div>`;
      document.body.appendChild(d);
      d.addEventListener("close", () => (NGP.k = null));
    }
    ngUI();
    if (!d.open) d.showModal();
    sfx("click");
  }
  function ngScene(N) {
    const c = ngCard(N),
      gc = gdCats(),
      goods = [N.lo, N.li].map((q) => gc[q][0]).join("");
    const A = ngArt(N),
      plate = `<div class="ngplate"><div class="ngpn"><b>${N.e} ${esc(N.n)}</b><small>Negociante · ${esc(N.z)}</small></div><span class="ngdv"></span><q>${esc(ngQuote(N))}</q></div>`;
    if (A.h) return `<div class="nghero"><div class="ngsc ngwide"><img class="nghi" src="${A.h}" alt="${esc(N.n)} na loja dele"></div>${plate}</div>`;
    return `<div class="nghero"><div class="ngsc"><div class="ngpt">${c.lk.img ? `<img src="${c.lk.img}" alt="">` : art(c)}</div><svg class="ngct" viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="ngw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a33"/><stop offset=".18" stop-color="#5e3a1e"/><stop offset="1" stop-color="#2e1b0c"/></linearGradient></defs><path d="M0 18h400v72H0Z" fill="url(#ngw)"/><path d="M0 18h400v6H0Z" fill="#a8743f"/><path d="M0 40h400M0 62h400" stroke="#24140a" stroke-width="1.2" opacity=".45"/><path d="M40 24v66M140 24v66M260 24v66M360 24v66" stroke="#24140a" stroke-width="1" opacity=".35"/></svg><div class="nggd">${goods}<span>📦</span></div></div>${plate}</div>`;
  }
  function ngUI_() {
    const box = $("ngBox"),
      N = NGP.k != null ? ngL()[NGP.k] : null;
    if (!box || !N) return;
    const t = ngTrust(N),
      gc = gdCats(),
      U = ngUp(N),
      tabs = [
        ["v", "💰", "Vender", "Troca a mercadoria"],
        ["s", "📦", "Stock", "As tuas caves"],
        ["m", "📈", "Mercado", "Preços de hoje"],
        ["u", "🤝", "Melhorias", "Confiança e lucros"],
      ];
    let body = "";
    if (NGP.tab === "v") {
      const S = ngStock(),
        cats = Object.keys(gc).sort((a, b) => ngMult(N, b) - ngMult(N, a));
      body = `<div class="ngh5"><h3><em>💰</em> Vender mercadoria</h3><p>Hoje ainda compra até <b>${eur(ngCap(N))}</b>. Paga em dinheiro sujo.</p></div><div class="ngrl">${cats
        .map((cat) => {
          const m = ngMult(N, cat),
            pct = Math.round((m - 1) * 100),
            have = Math.floor(S[cat] || 0),
            tr = ngTr(N, cat),
            star = cat === N.lo ? "★" : cat === N.li ? "☆" : cat === N.ha ? "🚫" : "";
          return `<div class="ngr ${have ? "" : "off"} ${cat === N.ha ? "ha" : ""} ${cat === N.lo ? "lo" : ""}"><span class="ngwm" aria-hidden="true">${ngWm(cat)}</span><span class="ngri">${gc[cat][0]}</span><span class="ngrn"><b>${esc(gc[cat][1])}</b><small>${have ? `Tens ${eur(have)}` : "Não tens nas caves"}</small></span><span class="ngrp"><b>${eur(Math.round(100 * m))}</b><small>por cada 100 €</small><i class="${pct >= 0 ? "up" : "dn"}">${pct >= 0 ? "▲ +" : "▼ "}${pct}%</i></span><span class="ngst ${cat === N.lo ? "on" : ""}" title="${ngWhy(N, cat)}">${star}</span>${have ? `<button class="ngsell" data-ngcf="${cat}">🚐</button>` : ""}</div>${NGP.cf === cat ? ngConfirm(N, cat) : ""}`;
        })
        .join("")}</div><p class="ngnote">★ adora (+45%) · ☆ gosta (+20%) · 🚫 não quer (−30%). Os preços mudam um pouco todos os dias${tr0(N)}.</p>`;
    } else if (NGP.tab === "s") {
      const cv = stkCaves();
      body = `<div class="ngh5"><h3><em>📦</em> O teu stock</h3><p>O que as caves já produziram e quem paga mais por isso.</p></div>${
        cv.length
          ? `<div class="ngrl">${cv
              .map((c) => {
                const cat = gdCat(BX[c.i].op),
                  best = ngL()
                    .filter(ngKnown)
                    .sort((a, b) => ngMult(b, cat) - ngMult(a, cat))[0];
                return `<div class="ngr ${stkOf(c) ? "" : "off"}"><span class="ngri">${gc[cat][0]}</span><span class="ngrn"><b>${esc(c.nm)}</b><small>${esc(gdName(BX[c.i].op))} · ${opOn(c) ? "a produzir" : "parada"}</small></span><span class="ngrp"><b>${eur(stkOf(c))}</b><small>${best ? `melhor: ${esc(best.n)}` : ""}</small></span></div>`;
              })
              .join("")}</div>`
          : `<p class="ngnote">Ainda não tens caves a produzir. Em 💼 Negócios › 🕳️ Caves montas uma operação num negócio teu.</p>`
      }`;
    } else if (NGP.tab === "m") {
      const kn = ngL().filter(ngKnown);
      body = `<div class="ngh5"><h3><em>📈</em> Mercado de hoje</h3><p>Quem paga mais por cada coisa, entre os ${kn.length} negociantes que conheces.</p></div><div class="ngrl">${Object.keys(gc)
        .map((cat) => {
          const L = kn.map((M) => [M, ngMult(M, cat)]).sort((a, b) => b[1] - a[1]),
            b = L[0],
            here = ngMult(N, cat);
          return `<div class="ngr"><span class="ngri">${gc[cat][0]}</span><span class="ngrn"><b>${esc(gc[cat][1])}</b><small>${b ? `${b[0].e} ${esc(b[0].n)} · ${esc(b[0].z)}` : "—"}</small></span><span class="ngrp"><b>${b ? eur(Math.round(100 * b[1])) : "—"}</b><small>aqui: ${eur(Math.round(100 * here))}</small><i class="${ngTr(N, cat) >= 0 ? "up" : "dn"}">${ngTr(N, cat) >= 0 ? "▲" : "▼"} hoje ${ngTr(N, cat) >= 0 ? "+" : ""}${Math.round(ngTr(N, cat) * 100)}%</i></span></div>`;
        })
        .join("")}</div>`;
    } else {
      const ups = [
        ["jd", "🍷", "Jantar no Majestic", "+1 de confiança. Um por dia.", 1500, 0, U.jd === today()],
        ["wh", "🏚️", "Armazém dele", "Compra-te mais 2 000 € por dia.", 12000, 4, !!U.wh],
        ["pt", "🚪", "Porta das traseiras", "As carrinhas para aqui têm menos 5% de risco.", 6000, 3, !!U.pt],
        ["ex", "📜", "Exclusividade", "Paga-te mais 10% em tudo.", 20000, 6, !!U.ex],
      ];
      body = `<div class="ngh5"><h3><em>🤝</em> Melhorias</h3><p>Cada entrega dá +1 de confiança. Com mais confiança, paga mais (+2% por nível) e compra mais por dia.</p></div><div class="ngrl">${ups
        .map(([k, e, n, d, p, need, done]) => `<div class="ngr ${done ? "dn2" : ""}"><span class="ngri">${e}</span><span class="ngrn"><b>${n}</b><small>${d}${need && t < need ? ` · precisa de confiança ${need}` : ""}</small></span><span class="ngrp"><b>${done ? "✅" : eur(p)}</b><small>${done ? (k === "jd" ? "volta amanhã" : "já tens") : "limpo"}</small></span>${done ? "" : `<button class="ngsell" data-ngup="${k}" ${t < need || euros < p ? "disabled" : ""}>Comprar</button>`}</div>`)
        .join("")}</div>`;
    }
    box.innerHTML = `<div class="ngtop"><button class="ngbk" data-ngclose aria-label="Voltar">←</button>${W2 && W2.on ? "" : `<button class="ngbk ng2d" data-w2neg="${N.k}" aria-label="Entrar na loja em 2D">🚪</button>`}<div class="ngtt"><b>${N.e} ${esc(N.n)}</b><small>📍 ${esc(N.z)} · ${S0(N)}</small></div></div><div class="ngr2"><div class="ngtr"><span class="ngla">${ngLaurel()}</span><div><small>🤝 Confiança</small><b>Nível ${t}</b><i><s style="width:${t * 10}%"></s></i></div><span class="ngla r">${ngLaurel()}</span></div><div class="ngmn"><span>💶 ${eur(euros)}</span><span>💵 ${eur(sujo)}</span><span>🚐 ${vanMax() - vanRoad()}/${vanMax()} livres</span></div></div><div class="ngbd">${ngScene(N)}${body}</div><nav class="ngtabs">${tabs
      .map(([k, e, n, d]) => `<button class="${NGP.tab === k ? "on" : ""}" data-ngtab="${k}"><em>${e}</em><b>${n}</b><small>${d}</small></button>`)
      .join("")}</nav>`;
  }
  /* desenho por trás de cada linha, como nas pipas e caixotes da loja */
  function ngWm(cat) {
    return { comes: "🍇🛢️", carga: "🏗️📦", moda: "🧵👗", tech: "💻📡", jogo: "🎰🃏", noite: "🎶🍸" }[cat] || "📦";
  }
  function S0(N) {
    const n = ngS().n[N.k] || 0;
    return n ? `${n} ${n === 1 ? "entrega" : "entregas"}` : "ainda sem entregas";
  }
  function tr0() {
    return "";
  }
  /* confirmar o envio de uma carrinha a partir da loja */
  function ngConfirm(N, cat) {
    const cv = ngBestCave(cat);
    if (!cv) return "";
    const P = vnPlan(cv.i, N.k, -1),
      free = vanMax() - vanRoad();
    return `<div class="ngcf"><p>🚐 A carrinha leva ${eur(P.P.raw)} do <b>${esc(cv.nm)}</b>${P.parts.length > 1 ? " e das caves ligadas por túnel" : ""}. ${esc(N.n)} paga <b>${eur(P.P.pay)}</b>${P.P.over ? ` (passa ${eur(P.P.over)} do que compra hoje, paga metade disso)` : ""}. Demora ${Math.round(P.dur / 6e4)} min, risco ${Math.round(P.risk * 100)}%.</p>${P.bad ? `<p class="ngnote">${esc(P.bad)}</p>` : `<button class="hgo" data-ngsend="${cv.i}" ${free < 1 ? "disabled" : ""}>${free < 1 ? "Sem carrinhas livres" : "🚐 Mandar carrinha"}</button>`}</div>`;
  }
  function ngSend(a) {
    const N = ngL()[NGP.k];
    if (!N) return;
    VDW = { a, n: N.k, v: -1 };
    vnSend();
    NGP.cf = null;
    ngUI();
  }
  function ngBuy(k) {
    const N = ngL()[NGP.k],
      U = ngUp(N),
      S = ngS(),
      t = ngTrust(N),
      P = { jd: [1500, 0], wh: [12000, 4], pt: [6000, 3], ex: [20000, 6] }[k];
    if (!P || t < P[1]) return;
    if (euros < P[0]) return toast(`💶 Precisas de ${eur(P[0])} limpos.`);
    if (k === "jd") {
      if (U.jd === today()) return;
      U.jd = today();
      S.t[N.k] = Math.min(10, (S.t[N.k] || 0) + 1);
    } else if (U[k]) return;
    else U[k] = 1;
    euros -= P[0];
    save();
    hud();
    sfx("coin");
    toast(k === "jd" ? `🍷 Jantaram no Majestic. ${N.n} confia mais em ti: nível ${ngTrust(N)}.` : `🤝 ${N.n}: melhoria comprada.`, "ok");
    ngUI();
  }
  /* quando uma carrinha chega, o negociante aparece atrás do balcão a pagar */
  function ngArrFx(N, v) {
    if (document.hidden) return;
    const c = ngCard(N),
      el = document.createElement("div");
    el.className = "ngfx";
    el.innerHTML = `<span class="ngfxp">${c.lk.img ? `<img src="${c.lk.img}" alt="">` : art(c)}</span><span><b>${N.e} ${esc(N.n)}</b><small>Recebeu a mercadoria e pagou</small><em>+${eur(v)}</em></span>`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4200);
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const o = t.closest("[data-ngopen]");
    if (o) return ngOpen(+o.dataset.ngopen);
    if (!$("dNeg") || !$("dNeg").open) return;
    if (t.closest("[data-ngclose]")) return $("dNeg").close();
    const tb = t.closest("[data-ngtab]");
    if (tb) {
      NGP.tab = tb.dataset.ngtab;
      NGP.cf = null;
      sfx("click");
      return ngUI();
    }
    const cf = t.closest("[data-ngcf]");
    if (cf) {
      NGP.cf = NGP.cf === cf.dataset.ngcf ? null : cf.dataset.ngcf;
      return ngUI();
    }
    const sd = t.closest("[data-ngsend]");
    if (sd) return ngSend(+sd.dataset.ngsend);
    const up = t.closest("[data-ngup]");
    if (up) return ngBuy(up.dataset.ngup);
  });
