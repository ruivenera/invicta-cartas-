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
  /* ruas: uma malha torta à volta de cada zona, recortada num círculo; as grandes avenidas do Porto têm nome */
  function mpCity(n) {
    const big = ["Baixa", "Bolhão", "Ribeira", "Boavista", "Paranhos", "Campanhã", "Gaia"],
      town = ["Matosinhos", "Foz", "Espinho", "Póvoa de Varzim", "Vila do Conde", "Maia", "Gondomar", "Valongo", "Ermesinde", "Rio Tinto", "Senhora da Hora", "Santa Maria da Feira", "Esmoriz", "Leça da Palmeira", "São Mamede de Infesta", "Avintes", "Afurada", "Leça do Balio", "Baltar", "Praia da Madalena", "NorteChopping", "Estádio do Dragoeiro", "Leixões"];
    return big.includes(n) ? 78 : town.includes(n) ? 54 : 0;
  }
  function mpStreetsSVG() {
    let s = "";
    Z.forEach((z, q) => {
      const R = mpCity(z[0]);
      if (!R) return;
      const [n, x, y] = z,
        h = mpHash(n),
        ang = (((h % 50) - 25) * Math.PI) / 180,
        sp = 13 + (h % 4),
        ca = Math.cos(ang),
        sa = Math.sin(ang),
        id = "mpc" + q;
      let d = "";
      for (let t = -R; t <= R; t += sp) {
        const w = ((h >> (t & 7)) % 5) - 2;
        d += `M${(x + ca * -R - sa * t).toFixed(0)} ${(y + sa * -R + ca * t + w).toFixed(0)}L${(x + ca * R - sa * t).toFixed(0)} ${(y + sa * R + ca * t - w).toFixed(0)}`;
        d += `M${(x - sa * -R + ca * t + w).toFixed(0)} ${(y + ca * -R + sa * t).toFixed(0)}L${(x - sa * R + ca * t - w).toFixed(0)} ${(y + ca * R + sa * t).toFixed(0)}`;
      }
      s += `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${R}"/></clipPath><g clip-path="url(#${id})"><path d="${d}" stroke="#d6c9ab" stroke-width="3.4"/><path d="${d}" stroke="#fffdf6" stroke-width="2"/></g>`;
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
      ["Av. da Liberdade", "M150 1420C160 1460 176 1490 200 1520"],
      ["Rua 19", "M180 1210C200 1240 220 1270 240 1300"],
    ];
    s += `<g class="mpav">${AV.map(([n, d], k) => `<path id="mpav${k}" d="${d}" stroke="#d6c9ab" stroke-width="5.4"/><path d="${d}" stroke="#fff" stroke-width="3.6"/>`).join("")}</g><g class="stl">${AV.map(([n], k) => `<text dy="-4"><textPath href="#mpav${k}" startOffset="50%" text-anchor="middle">${esc(n)}</textPath></text>`).join("")}</g>`;
    return s;
  }
  function mpInit() {
    const st = $("mpSt"),
      rd = $("mpRd"),
      key = Z.length;
    if (!st || !rd || mpInit.k === key) return;
    mpInit.k = key;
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
