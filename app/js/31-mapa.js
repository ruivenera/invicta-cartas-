  /* ================= Invicta 15.3: mapa maior, ruas e estradas ================= */
  /* Os negócios afastam-se uns dos outros (e das zonas e dos golpes) para não ficarem por cima,
     todas as zonas ficam ligadas por estradas e cada cidade ganha ruas, que aparecem quando se aproxima o mapa.
     Só funções aqui: o mapa é desenhado antes de este módulo correr. */
  function mpCoast(y) {
    const P = [
      [168, -1050],
      [184, -800],
      [194, -560],
      [196, -350],
      [160, -60],
      [150, 0],
      [122, 170],
      [140, 236],
      [132, 300],
      [118, 420],
      [100, 560],
      [92, 640],
      [108, 820],
      [120, 1000],
      [136, 1350],
      [150, 1650],
    ];
    if (y <= P[0][1]) return P[0][0];
    for (let k = 1; k < P.length; k++)
      if (y <= P[k][1]) {
        const [x0, y0] = P[k - 1],
          [x1, y1] = P[k];
        return x0 + ((x1 - x0) * (y - y0)) / (y1 - y0);
      }
    return P[P.length - 1][0];
  }
  function mpHash(s) {
    let h = 7;
    for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return h;
  }
  /* rios: pontos ao longo do Douro, do Leça e do Ave, com meia largura e margem */
  function mpRivers() {
    if (mpRivers.c) return mpRivers.c;
    const bez = (P, hw) => {
      const out = [];
      for (let k = 0; k + 3 < P.length; k += 3) {
        const [a, b, c, d] = [P[k], P[k + 1], P[k + 2], P[k + 3]];
        for (let t = 0; t <= 1; t += 0.1) {
          const u = 1 - t;
          out.push([u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1], hw]);
        }
      }
      return out;
    };
    const douro = bez(
      [
        [1150, 600], [1090, 590], [1040, 548], [980, 548], [940, 548], [920, 556], [900, 560], [840, 575], [800, 548], [760, 560], [720, 572], [690, 600], [640, 610], [600, 618], [570, 620], [540, 626], [500, 634], [470, 648], [430, 650], [380, 652], [340, 640], [300, 645], [250, 650], [210, 660], [170, 656], [140, 652], [115, 650], [80, 650],
      ],
      30,
    );
    const leca = bez([[330, 200], [280, 214], [220, 232], [150, 246]], 12),
      ave = bez([[194, -652], [240, -642], [300, -664], [360, -654], [420, -644], [480, -664], [560, -656], [640, -650], [700, -672], [780, -662]], 13);
    return (mpRivers.c = douro.concat(leca, ave));
  }
  /* empurra um ponto para fora da água (rio e mar), para o lado de onde veio */
  function mpDry(A, R) {
    for (const [px, py, hw] of mpRivers()) {
      const need = hw + R;
      let dx = A.x - px,
        dy = A.y - py;
      if (dx >= need || dx <= -need || dy >= need || dy <= -need) continue;
      let d = Math.hypot(dx, dy);
      if (d >= need) continue;
      if (d < 0.5) {
        dx = 0;
        dy = A.oy >= py ? 1 : -1;
        d = 1;
      }
      A.x = px + (dx / d) * need;
      A.y = py + (dy / d) * need;
    }
    const cx = mpCoast(A.y) + 18;
    if (A.x < cx) A.x = cx;
    if (A.x > 1130) A.x = 1130;
  }
  /* arruma tudo o que se põe no mapa: negócios, negociantes, pontos de controlo e QG.
     Ninguém fica em cima de ninguém, nem dos centros das zonas, dos golpes e dos sítios, nem dentro de água. */
  function mpLayout_() {
    const key = BIZ.length + ":" + Z.length + ":3";
    if (mpLayout.k === key) return;
    /* a arrumação é sempre igual para a mesma versão: guarda-se no telemóvel para não se refazer ao abrir */
    const ck = "invictaMpL",
      ver = (typeof APPV !== "undefined" ? APPV : "") + ":" + key + ":" + ngL().length + ":" + pcL().length;
    try {
      const S = JSON.parse(localStorage.getItem(ck) || "null");
      if (S && S.v === ver) {
        BIZ.forEach((c) => {
          if (c.bz.ox == null) {
            c.bz.ox = c.bz.x;
            c.bz.oy = c.bz.y;
          }
          const p = S.b[c.i];
          if (p) {
            c.bz.x = p[0];
            c.bz.y = p[1];
          }
        });
        ngL().forEach((N) => {
          if (N.ox == null) {
            N.ox = N.x;
            N.oy = N.y;
          }
          const p = S.n[N.k];
          if (p) {
            N.x = p[0];
            N.y = p[1];
          }
        });
        mpLayout.pc = S.pc || {};
        mpLayout.qg = S.qg || {};
        mpLayout.k = key;
        return;
      }
    } catch (e) {}
    /* sem nada guardado: só se arruma quando se abre o mapa, para não atrasar a abertura da app */
    if (document.body.dataset.v !== "mapa" && (location.hash || "").replace("#", "") !== "mapa") return;
    mpLayout.k = key;
    mpInit.k = null;
    const M = [],
      add = (o) => M.push(Object.assign(o, { x: o.ox, y: o.oy }));
    BIZ.forEach((c) => {
      if (c.bz.ox == null) {
        c.bz.ox = c.bz.x;
        c.bz.oy = c.bz.y;
      }
      add({ t: "b", c, ox: c.bz.ox, oy: c.bz.oy, r: 30 });
    });
    ngL().forEach((N) => {
      if (N.ox == null) {
        N.ox = N.x;
        N.oy = N.y;
      }
      add({ t: "n", N, ox: N.ox, oy: N.oy, r: 24 });
    });
    pcL().forEach((p, n) => {
      const z = Z.find((x) => x[0] === p.z);
      if (z) add({ t: "p", k: p.k, ox: z[1] + 30 + (n % 3) * 8, oy: z[2] - 34 - (n % 2) * 10, r: 26 });
    });
    Object.entries(qgL()).forEach(([g, Q]) => {
      const z = Z.find((x) => x[0] === Q.z);
      if (z) add({ t: "q", k: g, ox: z[1] - 40, oy: z[2] - 34, r: 26 });
    });
    const F = Z.map((z) => [z[1], z[2], 34])
      .concat(Object.values(GPOS).map((p) => [p[0], p[1], 30]))
      .concat(POI.map((p) => [p[2], p[3], 24]))
      .concat(fqPosL().map((p) => [p[0], p[1], 30]));
    for (let it = 0; it < 150; it++) {
      const dry = it % 5 === 4 || it === 149;
      for (let a = 0; a < M.length; a++) {
        const A = M[a];
        for (let b = a + 1; b < M.length; b++) {
          const B = M[b],
            DM = A.r + B.r;
          let dx = B.x - A.x,
            dy = B.y - A.y;
          if (Math.abs(dx) >= DM || Math.abs(dy) >= DM) continue;
          let d = Math.hypot(dx, dy);
          if (d >= DM) continue;
          if (d < 0.01) {
            dx = Math.cos(a * 7 + b);
            dy = Math.sin(a * 7 + b);
            d = 1;
          }
          const p = (DM - d) / 2 / d;
          A.x -= dx * p;
          A.y -= dy * p;
          B.x += dx * p;
          B.y += dy * p;
        }
        for (const [fx, fy, fr] of F) {
          const DF = fr + A.r * 0.6;
          let dx = A.x - fx,
            dy = A.y - fy;
          if (Math.abs(dx) >= DF || Math.abs(dy) >= DF) continue;
          let d = Math.hypot(dx, dy);
          if (d >= DF) continue;
          if (d < 0.01) {
            dx = 1;
            dy = 0;
            d = 1;
          }
          const p = (DF - d) / d;
          A.x += dx * p * 0.6;
          A.y += dy * p * 0.6;
        }
        A.x += (A.ox - A.x) * 0.015;
        A.y += (A.oy - A.y) * 0.015;
        if (dry) mpDry(A, A.r * 0.55);
      }
    }
    mpLayout.pc = {};
    mpLayout.qg = {};
    M.forEach((m) => {
      const x = Math.round(m.x),
        y = Math.round(m.y);
      if (m.t === "b") {
        m.c.bz.x = x;
        m.c.bz.y = y;
      } else if (m.t === "n") {
        m.N.x = x;
        m.N.y = y;
      } else if (m.t === "p") mpLayout.pc[m.k] = [x, y];
      else mpLayout.qg[m.k] = [x, y];
    });
    try {
      const S = { v: ver, b: {}, n: {}, pc: mpLayout.pc, qg: mpLayout.qg };
      BIZ.forEach((c) => (S.b[c.i] = [c.bz.x, c.bz.y]));
      ngL().forEach((N) => (S.n[N.k] = [N.x, N.y]));
      localStorage.setItem(ck, JSON.stringify(S));
    } catch (e) {}
  }
  /* etiquetas das zonas que cabem sem se tapar umas às outras, para o tamanho atual dos ícones */
  function mpLabels_(k) {
    const imp = (n) => D.filter((c) => c.pl === n).length + BIZ.filter((c) => c.pl === n).length * 3 + (["Baixa", "Gaia", "Matosinhos", "Espinho", "Maia", "Póvoa de Varzim"].includes(n) ? 100 : 0),
      L = Z.map(([n, x, y, sd]) => {
        const w = (n.length * 7.6 + 18) * k,
          h = 16 * k;
        let x0 = x + 10 * k,
          y0 = y - h / 2;
        if (sd === "l") x0 = x - 10 * k - w;
        else if (sd === "t" || sd === "b") {
          x0 = x - w / 2;
          y0 = sd === "t" ? y - 22 * k : y + 12 * k;
        }
        return { n, x0, y0, w, h, p: imp(n) };
      }).sort((a, b) => b.p - a.p),
      put = [],
      show = new Set();
    L.forEach((l) => {
      if (put.some((o) => l.x0 < o.x0 + o.w && o.x0 < l.x0 + l.w && l.y0 < o.y0 + o.h && o.y0 < l.y0 + l.h)) return;
      put.push(l);
      show.add(l.n);
    });
    return show;
  }
  /* estradas entre todas as zonas: cada uma liga às mais próximas e nenhuma fica isolada */
  function mpEdges() {
    const P = Z.map((z) => ({ n: z[0], x: z[1], y: z[2] })),
      E = new Map(),
      par = P.map((_, i) => i),
      root = (i) => (par[i] === i ? i : (par[i] = root(par[i]))),
      add = (i, j) => {
        const k = i < j ? i + "-" + j : j + "-" + i;
        if (!E.has(k)) E.set(k, [Math.min(i, j), Math.max(i, j)]);
        par[root(i)] = root(j);
      },
      dist = (i, j) => Math.hypot(P[i].x - P[j].x, P[i].y - P[j].y);
    P.forEach((a, i) => {
      P.map((b, j) => ({ j, d: dist(i, j) }))
        .filter((o) => o.j !== i)
        .sort((x, y) => x.d - y.d)
        .slice(0, 3)
        .forEach((o, q) => {
          if (q < 2 || o.d < 260) add(i, o.j);
        });
    });
    for (let guard = 0; guard < 40; guard++) {
      const roots = new Set(P.map((_, i) => root(i)));
      if (roots.size <= 1) break;
      let best = null;
      P.forEach((_, i) =>
        P.forEach((__, j) => {
          if (root(i) !== root(j) && (!best || dist(i, j) < best[2])) best = [i, j, dist(i, j)];
        }),
      );
      add(best[0], best[1]);
    }
    return { P, E: [...E.values()] };
  }
  function mpRoadName(a, b) {
    const k = [a, b].sort().join("|"),
      N = {
        "Póvoa de Varzim|Vila do Conde": "N13",
        "Esmoriz|Espinho": "N109",
        "Espinho|Praia da Madalena": "N109",
        "A1 · Carvalhos|Santa Maria da Feira": "N1",
        "A1 · Carvalhos|Gaia": "N1",
        "Ermesinde|Valongo": "N15",
        "Baltar|Valongo": "N15",
        "Campanhã|Rio Tinto": "N15",
        "Avintes|Gaia": "N222",
        "Leça do Balio|Maia": "N14",
        "Aeroporto|Leça da Palmeira": "N107",
      };
    return N[k] || "";
  }
  function mpRoadsSVG() {
    const { P, E } = mpEdges();
    let cas = "",
      top = "",
      lab = "";
    E.forEach(([i, j]) => {
      const a = P[i],
        b = P[j],
        mx = (a.x + b.x) / 2,
        my = (a.y + b.y) / 2,
        len = Math.hypot(b.x - a.x, b.y - a.y),
        h = mpHash(a.n + b.n),
        off = (((h % 21) - 10) / 100) * len,
        nx = -(b.y - a.y) / (len || 1),
        ny = (b.x - a.x) / (len || 1);
      let cx = mx + nx * off,
        cy = my + ny * off;
      const cc = mpCoast(cy) + 12;
      if (cx < cc) cx = cc;
      const d = `M${a.x} ${a.y}Q${cx.toFixed(0)} ${cy.toFixed(0)} ${b.x} ${b.y}`;
      cas += d;
      top += d;
      const nm = mpRoadName(a.n, b.n);
      if (nm) {
        const lx = 0.25 * a.x + 0.5 * cx + 0.25 * b.x,
          ly = 0.25 * a.y + 0.5 * cy + 0.25 * b.y;
        lab += `<g transform="translate(${lx.toFixed(0)} ${ly.toFixed(0)})"><rect x="${-6 - nm.length * 4}" y="-9" width="${12 + nm.length * 8}" height="18" rx="4" fill="#fff" stroke="#8a7f6a" stroke-width="1.2"/><text class="rd" text-anchor="middle" y="4.5" style="fill:#141414">${nm}</text></g>`;
      }
    });
    return `<path d="${cas}" stroke="#a99a78" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="${top}" stroke="#fffaf0" stroke-width="4.4" fill="none" stroke-linecap="round"/>${lab}`;
  }
  /* ruas: só as que levam a cada negócio. Em cada zona, o centro e os negócios ficam ligados pela rede mais curta
     (os negócios por descobrir também, para se ver por onde se chega lá). */
  function mpStreetsSVG() {
    let d = "";
    const pt = (x, y) => `${Math.round(x)} ${Math.round(y)}`;
    Z.forEach(([n, x, y]) => {
      const N = [{ x, y }].concat(BIZ.filter((c) => c.pl === n).map((c) => ({ x: c.bz.x, y: c.bz.y })));
      if (N.length < 2) return;
      /* árvore mais curta (Prim) */
      const inT = [true].concat(N.slice(1).map(() => false));
      for (let s2 = 1; s2 < N.length; s2++) {
        let best = null;
        N.forEach((a, i) => {
          if (!inT[i]) return;
          N.forEach((b, j) => {
            if (inT[j]) return;
            const dd = Math.hypot(a.x - b.x, a.y - b.y);
            if (!best || dd < best[2]) best = [i, j, dd];
          });
        });
        if (!best) break;
        inT[best[1]] = true;
        const a = N[best[0]],
          b = N[best[1]],
          /* uma curva leve, sem atravessar o rio */
          mx = (a.x + b.x) / 2 + (b.y - a.y) * 0.08,
          my = (a.y + b.y) / 2 - (b.x - a.x) * 0.08;
        d += `M${pt(a.x, a.y)}Q${pt(mx, my)} ${pt(b.x, b.y)}`;
      }
    });
    return `<path d="${d}" stroke="#cdbf9c" stroke-width="5.6"/><path d="${d}" stroke="#fffdf6" stroke-width="3.2"/>`;
  }
  /* patrulhas: cada carro diz quem vai lá dentro; o piquete de serviço é sempre o primeiro a chegar aos golpes */
  function mpPatCrew(q) {
    const P = PATR[q];
    if (!P) return null;
    const pq = pqNow(),
      L = DUOS.filter((d) => d.f === P[0] && !(d.a === pq.a && d.b === pq.b));
    if (!L.length) return null;
    const d = L[(q + pqIdx(Date.now())) % L.length];
    return { f: P[0], e: P[1], a: D.find((c) => c.nm === d.a), b: D.find((c) => c.nm === d.b), v: D.find((c) => c.nm === d.v), vn: d.v, z: d.z };
  }
  function mpPatPanel(q) {
    const C = mpPatCrew(q),
      pq = pqNow();
    if (!C) return "";
    const F2 = POLF[C.f] || POLF.psi,
      pc = (c) => (c ? front(c) : "");
    return `<div class="pk">Patrulha · ${esc(F2.n)}</div><h3>${C.e} ${C.e === "🚤" ? "Lancha" : "Carro"} de patrulha</h3><p class="zd">De serviço agora: <b>${esc(C.a ? cNm(C.a) : "?")}</b> e <b>${esc(C.b ? cNm(C.b) : "?")}</b>${C.vn ? `, no ${esc(C.v ? cNm(C.v) : C.vn)}` : ""}. Fazem a ronda e mudam de turno com o piquete, de 3 em 3 horas.</p><div class="zc">${pc(C.a)}${pc(C.b)}${pc(C.v)}</div><p class="zpol" style="--pc:${F2.col}">🚨 O piquete de serviço (${esc(pq.a)} e ${esc(pq.b)}, em ${esc(pq.z)}) é sempre o mais rápido a chegar aos golpes. As patrulhas de rotina chegam depois.</p>`;
  }
  function mpInit() {
    const st = $("mpSt"),
      rd = $("mpRd"),
      key = Z.length;
    if (!st || !rd || mpInit.k === key + ":5") return;
    mpInit.k = key + ":5";
    /* Invicta 16.5: estradas a sério em vez das linhas entre zonas */
    rdInit();
  }
  /* mapa em ecrã inteiro */
  function mpFull(on) {
    document.body.classList.toggle("mapfs", on);
    mqFsSet(on);
    const b = $("zfs");
    if (b) {
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.textContent = on ? "✕" : "⛶";
      b.setAttribute("aria-label", on ? "Sair do ecrã inteiro" : "Mapa em ecrã inteiro");
    }
    requestAnimationFrame(() => setZoom(zoom));
  }
  if ($("zfs"))
    $("zfs").addEventListener("click", () => {
      const on = !document.body.classList.contains("mapfs");
      CFG.mpc = on ? 0 : 1;
      cfgSave();
      mpFull(on);
    });
  window.addEventListener("hashchange", () => {
    if (document.body.classList.contains("mapfs") && location.hash.slice(1) !== "mapa") mpFull(false);
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("#mk .pat[data-pat]");
    if (t) select("pt", +t.dataset.pat);
  });
