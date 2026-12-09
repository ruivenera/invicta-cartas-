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
  /* afasta os negócios: ficam a pelo menos 46 unidades uns dos outros e 40 das zonas, golpes e negociantes */
  function mpLayout() {
    const key = BIZ.length + ":" + Z.length;
    if (mpLayout.k === key) return;
    mpLayout.k = key;
    const M = BIZ.map((c) => {
        if (c.bz.ox == null) {
          c.bz.ox = c.bz.x;
          c.bz.oy = c.bz.y;
        }
        return { c, x: c.bz.ox, y: c.bz.oy, ox: c.bz.ox, oy: c.bz.oy };
      }),
      F = Z.map((z) => [z[1], z[2]])
        .concat(Object.values(GPOS))
        .concat(ngL().map((n) => [n.x, n.y])),
      DM = 54,
      DF = 42;
    for (let it = 0; it < 180; it++) {
      for (let a = 0; a < M.length; a++) {
        const A = M[a];
        for (let b = a + 1; b < M.length; b++) {
          const B = M[b];
          let dx = B.x - A.x,
            dy = B.y - A.y,
            d = Math.hypot(dx, dy);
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
        for (const [fx, fy] of F) {
          let dx = A.x - fx,
            dy = A.y - fy,
            d = Math.hypot(dx, dy);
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
        A.x += (A.ox - A.x) * 0.012;
        A.y += (A.oy - A.y) * 0.012;
        const cx = mpCoast(A.y) + 18;
        if (A.x < cx) A.x = cx;
        if (A.x > 1130) A.x = 1130;
      }
    }
    M.forEach((m) => {
      m.c.bz.x = Math.round(m.x);
      m.c.bz.y = Math.round(m.y);
    });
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
  /* ruas: cada cidade tem avenidas que saem do centro (as que vão para as outras zonas continuam nas estradas)
     e circulares que as cruzam, como uma teia. Nada de quadrados: as ruas ligam-se umas às outras e às estradas. */
  function mpCity(n) {
    const big = ["Baixa", "Bolhão", "Ribeira", "Boavista", "Paranhos", "Campanhã", "Gaia"],
      town = ["Matosinhos", "Foz", "Espinho", "Póvoa de Varzim", "Vila do Conde", "Maia", "Gondomar", "Valongo", "Ermesinde", "Rio Tinto", "Senhora da Hora", "Santa Maria da Feira", "Esmoriz", "Leça da Palmeira", "São Mamede de Infesta", "Avintes", "Afurada", "Leça do Balio", "Baltar", "Praia da Madalena", "NorteChopping", "Estádio do Dragoeiro", "Leixões"];
    return big.includes(n) ? 74 : town.includes(n) ? 50 : 0;
  }
  function mpStreetsSVG() {
    const { P, E } = mpEdges(),
      nb = P.map(() => []);
    E.forEach(([i, j]) => {
      nb[i].push(j);
      nb[j].push(i);
    });
    let d = "";
    const pt = (x, y) => `${x.toFixed(0)} ${y.toFixed(0)}`;
    P.forEach((p, i) => {
      const R = mpCity(p.n);
      if (!R) return;
      const h = mpHash(p.n),
        step = (Math.PI * 2) / (R > 60 ? 9 : 6);
      let A = nb[i].map((j) => Math.atan2(P[j].y - p.y, P[j].x - p.x));
      for (let q = 0; q < (R > 60 ? 9 : 6); q++) {
        const a = q * step + ((h % 30) / 30) * step;
        if (A.every((b) => Math.abs(((a - b + Math.PI * 3) % (Math.PI * 2)) - Math.PI) > 0.3)) A.push(a);
      }
      A = A.map((a) => ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)).sort((x, y) => x - y);
      const rings = R > 60 ? [0.32, 0.62, 0.95] : [0.45, 0.92];
      /* avenidas */
      A.forEach((a, q) => {
        const L = R * (0.92 + ((h >> q) % 3) * 0.04),
          w = (((h >> (q + 2)) % 7) - 3) * 0.02;
        d += `M${pt(p.x, p.y)}Q${pt(p.x + Math.cos(a + w) * L * 0.5, p.y + Math.sin(a + w) * L * 0.5)} ${pt(p.x + Math.cos(a) * L, p.y + Math.sin(a) * L)}`;
      });
      /* circulares que cruzam as avenidas */
      rings.forEach((f, rq) => {
        const pts = A.map((a, q) => {
          const r = R * f * (1 + ((((h >> (q + rq)) % 5) - 2) * 0.03));
          return [p.x + Math.cos(a) * r, p.y + Math.sin(a) * r];
        });
        d += `M${pt(pts[0][0], pts[0][1])}` + pts.slice(1).map((x) => `L${pt(x[0], x[1])}`).join("") + "Z";
      });
      /* ruelas entre a primeira e a segunda circular */
      A.forEach((a, q) => {
        const b = q + 1 < A.length ? A[q + 1] : A[0] + Math.PI * 2,
          m = (a + b) / 2,
          r1 = R * rings[0],
          r2 = R * rings[1];
        if (b - a > 0.5) d += `M${pt(p.x + Math.cos(m) * r1, p.y + Math.sin(m) * r1)}L${pt(p.x + Math.cos(m) * r2, p.y + Math.sin(m) * r2)}`;
      });
    });
    const AV = [
      ["Av. da Boavista", "M404 444C330 450 230 446 140 440"],
      ["Rua de Cedofeita", "M540 492C520 470 494 452 462 440"],
      ["Av. dos Aliados", "M562 456L568 522"],
      ["Rua de Santa Catarina", "M598 450C602 480 604 510 600 540"],
      ["Rua das Flores", "M558 530C566 550 572 566 576 584"],
      ["Av. Fernão de Magalhães", "M612 468C650 440 700 420 742 408"],
      ["Rua de Costa Cabral", "M622 452C640 410 650 370 660 330"],
      ["Av. da República", "M590 652C592 700 596 760 600 822"],
      ["Av. Brasil", "M120 430C114 480 108 530 102 576"],
      ["Marginal do Douro", "M600 612C650 616 720 612 800 622"],
      ["Av. da Liberdade", "M152 1420C162 1456 182 1474 214 1462"],
      ["Rua 19", "M168 1196C178 1220 190 1240 200 1270"],
    ];
    return `<path d="${d}" stroke="#d9ccad" stroke-width="4"/><path d="${d}" stroke="#fffdf6" stroke-width="2.4"/><g class="mpav">${AV.map(([n, dd], k) => `<path id="mpav${k}" d="${dd}" stroke="#d6c9ab" stroke-width="5.4"/><path d="${dd}" stroke="#fff" stroke-width="3.6"/>`).join("")}</g><g class="stl">${AV.map(([n], k) => `<text dy="-4"><textPath href="#mpav${k}" startOffset="50%" text-anchor="middle">${esc(n)}</textPath></text>`).join("")}</g>`;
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
    if (!st || !rd || mpInit.k === key + ":2") return;
    mpInit.k = key + ":2";
    st.innerHTML = mpStreetsSVG();
    rd.innerHTML = mpRoadsSVG();
  }
  /* mapa em ecrã inteiro */
  function mpFull(on) {
    document.body.classList.toggle("mapfs", on);
    const b = $("zfs");
    if (b) {
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.textContent = on ? "✕" : "⛶";
      b.setAttribute("aria-label", on ? "Sair do ecrã inteiro" : "Mapa em ecrã inteiro");
    }
    requestAnimationFrame(() => setZoom(zoom));
  }
  if ($("zfs")) $("zfs").addEventListener("click", () => mpFull(!document.body.classList.contains("mapfs")));
  window.addEventListener("hashchange", () => {
    if (document.body.classList.contains("mapfs") && location.hash.slice(1) !== "mapa") mpFull(false);
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("#mk .pat[data-pat]");
    if (t) select("pt", +t.dataset.pat);
  });
