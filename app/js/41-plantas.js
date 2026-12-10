  /* ================= Invicta 16.0: plantas das salas — cada tipo de negócio com a sua estrutura ================= */
  /* Salas de 10 x 12 quadrados, porta da rua em baixo (x 4 e 5). Paredes interiores entre quadrados (com portas),
     chão e parede do fundo diferentes em cada divisão: cozinha, gerência, arrumos, balneário, cofre-forte, palco, cais.
     Cada planta devolve onde fica o pessoal, o gerente, o segurança e as luzes. Só funções neste módulo. */
  function w2FZ(S, x0, y0, x1, y1, fl, f1, f2) {
    S.fz.push({ x0, y0, x1, y1, fl, f1, f2 });
  }
  function w2WZ(S, x0, x1, wl, wb) {
    S.wz.push({ x0, x1, wl, wb });
  }
  /* parede na fronteira y (entre a fila y-1 e a fila y), de x0 a x1, com portas (gap) */
  function w2WH(S, y, x0, x1, o) {
    o = o || {};
    const gap = o.gap || [];
    let a = null;
    const segs = [];
    for (let x = x0; x <= x1 + 1; x++) {
      const open = x > x1 || gap.includes(x);
      if (!open && a == null) a = x;
      if (open && a != null) {
        segs.push([a, x - 1]);
        a = null;
      }
      if (x <= x1 && !gap.includes(x)) S.eh[y * S.W + x] = 1;
    }
    let best = segs[0];
    segs.forEach((g) => {
      if (g[1] - g[0] > best[1] - best[0]) best = g;
    });
    segs.forEach((g) => w2Add(S, { t: "wh", x: g[0], y: y - 1, w: g[1] - g[0] + 1, h: 1, hz: o.hz || 22, tp: 10, so: false, zk: 0.06, dr: w2dWH, c: o.c || S.th.pc || shade(S.th.wl, 0.95), g: o.g, lb: g === best ? o.lb : "", dc: o.dc, ic: o.ic }));
  }
  /* parede na fronteira x (entre a coluna x-1 e a coluna x), das filas y0 a y1, com portas (gap) */
  function w2WV(S, x, y0, y1, o) {
    o = o || {};
    const gap = o.gap || [];
    for (let y = y0; y <= y1; y++) {
      if (gap.includes(y)) continue;
      S.ev[y * (S.W + 1) + x] = 1;
      w2Add(S, { t: "wv", x, y, w: 0, h: 1, hz: o.hz || 22, tp: 10, so: false, zk: 0.06, dr: w2dWV, c: o.c || S.th.pc || shade(S.th.wl, 0.95), g: o.g, fim: y === y1 || gap.includes(y + 1), ini: y === y0 || gap.includes(y - 1) });
    }
  }
  function w2dWH(x, o) {
    const X = w2X(o.x),
      Yb = w2Y(o.y + 1) + 2,
      w = o.w * W2T,
      hz = o.hz,
      c = o.c,
      th = 6;
    if (o.g) {
      x.fillStyle = "rgba(190,225,250,.22)";
      x.fillRect(X, Yb - hz, w, hz);
      x.fillStyle = "rgba(255,255,255,.35)";
      for (let q = 6; q < w; q += 26) {
        x.beginPath();
        x.moveTo(X + q, Yb - 2);
        x.lineTo(X + q + 8, Yb - hz + 1);
        x.lineTo(X + q + 11, Yb - hz + 1);
        x.lineTo(X + q + 3, Yb - 2);
        x.fill();
      }
      x.fillStyle = "#8d96a3";
      for (let q = 0; q <= o.w; q++) x.fillRect(X + q * W2T - 1, Yb - hz, 2, hz);
      x.fillRect(X, Yb - 3, w, 3);
      x.fillStyle = "#b8c0cb";
      x.fillRect(X, Yb - hz - 3, w, 3);
    } else {
      const g = x.createLinearGradient(0, Yb - hz, 0, Yb);
      g.addColorStop(0, shade(c, 1.04));
      g.addColorStop(1, shade(c, 0.84));
      x.fillStyle = g;
      x.fillRect(X, Yb - hz, w, hz);
      if (o.dc === "azulejo") {
        x.fillStyle = "#f4f6f8";
        x.fillRect(X, Yb - hz + 6, w, hz - 9);
        x.strokeStyle = "rgba(40,80,140,.35)";
        x.lineWidth = 0.6;
        for (let q = 0; q < w; q += 6) {
          x.beginPath();
          x.moveTo(X + q, Yb - hz + 6);
          x.lineTo(X + q, Yb - 3);
          x.stroke();
        }
      } else if (o.dc === "garrafas") {
        x.fillStyle = "#4b2e19";
        x.fillRect(X + 2, Yb - hz + 11, w - 4, 2);
        for (let q = 0; q < (w - 8) / 6; q++) {
          x.fillStyle = ["#1e7a3a", "#7a1e2e", "#c9a227", "#2a4a8a", "#8a5a1e"][q % 5];
          x.fillRect(X + 5 + q * 6, Yb - hz + 3, 3.5, 8);
          x.fillRect(X + 5.8 + q * 6, Yb - hz + 1, 1.8, 2);
        }
      } else if (o.dc === "quadros") {
        for (let q = 0; q < o.w; q++) {
          x.fillStyle = "#b08a3e";
          x.fillRect(X + q * W2T + 7, Yb - hz + 3, 18, 13);
          x.fillStyle = ["#2a5a8a", "#8a3a2a", "#3a7a4a", "#7a5aa0"][(q + o.x) % 4];
          x.fillRect(X + q * W2T + 9, Yb - hz + 5, 14, 9);
          x.fillStyle = "rgba(255,255,255,.35)";
          x.beginPath();
          x.arc(X + q * W2T + 13, Yb - hz + 8, 2, 0, Math.PI * 2);
          x.fill();
        }
      } else if (o.dc === "tv") {
        x.fillStyle = "#111";
        x.fillRect(X + w / 2 - 14, Yb - hz + 2, 28, 15);
        x.fillStyle = "#2e8b57";
        x.fillRect(X + w / 2 - 12, Yb - hz + 4, 24, 11);
        x.fillStyle = "#fff";
        x.fillRect(X + w / 2 - 0.5, Yb - hz + 4, 1, 11);
      }
      x.fillStyle = shade(c, 0.5);
      x.fillRect(X, Yb - 3, w, 3);
      x.fillStyle = shade(c, 0.58);
      x.fillRect(X, Yb - hz - th, w, th);
      x.fillStyle = "rgba(255,255,255,.22)";
      x.fillRect(X, Yb - hz - th, w, 1.2);
      x.fillStyle = "rgba(0,0,0,.25)";
      x.fillRect(X, Yb - hz, w, 1.2);
    }
    if (o.ic) o.ic.forEach((s, q) => w2Em(x, s, X + 10 + (q * (w - 20)) / Math.max(1, o.ic.length - 1), Yb - hz - 3, 10));
    if (o.lb) {
      x.font = "800 7px Inter,system-ui,sans-serif";
      const tw = Math.min(w - 6, x.measureText(o.lb).width + 10);
      x.fillStyle = o.g ? "rgba(20,26,40,.8)" : "rgba(0,0,0,.45)";
      w2RR(x, X + w / 2 - tw / 2, Yb - hz / 2 - 6, tw, 12, 3);
      x.fill();
      w2Tx(x, o.lb, X + w / 2, Yb - hz / 2, 7, "#ffe7a6", 800);
    }
  }
  function w2dWV(x, o) {
    const X = w2X(o.x),
      Y = w2Y(o.y),
      hz = o.hz,
      c = o.c;
    const top = o.ini ? Y - hz - 6 : Y - hz,
      bot = Y + W2T - hz;
    x.fillStyle = o.g ? "#b8c0cb" : shade(c, 0.58);
    x.fillRect(X - 3, top, 6, bot - top);
    x.fillStyle = "rgba(255,255,255,.2)";
    x.fillRect(X - 3, top, 1.2, bot - top);
    if (o.g) {
      x.fillStyle = "rgba(190,225,250,.25)";
      x.fillRect(X - 2, top, 4, bot - top);
    }
    if (o.fim) {
      x.fillStyle = o.g ? "rgba(190,225,250,.4)" : shade(c, 0.88);
      x.fillRect(X - 3, bot, 6, hz + 2);
      x.fillStyle = o.g ? "#8d96a3" : shade(c, 0.5);
      x.fillRect(X - 3, bot + hz - 1, 6, 3);
    }
  }
  /* ---------- peças comuns ---------- */
  function w2Desk(S, x, y, at, ic) {
    w2Add(S, { id: "ger", t: "secr", x, y, w: 2, h: 1, hz: 14, dr: w2dSecr, ac: "ger", nm: "Secretária do gerente", at, ic: ic || "📒" });
  }
  function w2Safe(S, x, y, at) {
    const c = S.c;
    w2Add(S, { id: "cofre", t: "cofre", x, y, hz: 22, dr: w2dCofre, ac: "cof", nm: "Cofre", at, bd: () => (sujo >= 1 && lavAvail(c) >= 1 ? "🧺" : "") });
  }
  function w2Board(S, x, y) {
    w2Add(S, { id: "quadro", t: "qs", x, y, hz: 24, tp: 14, dr: w2dQuadroS, ac: "pes", nm: "Quadro do pessoal" });
  }
  function w2Trap(S, x, y) {
    const c = S.c,
      b = BX[c.i] || {};
    S.alc = [x, y];
    if (hasCave(c)) w2Add(S, { id: "alc", t: "alc", x, y, st: true, dr: w2dAlc, ac: "alc", nm: "Alçapão da cave", at: [[x, y]], bd: () => (b.op && OPT[b.op] ? (b.off > Date.now() ? "🚨" : "⬇️") : "⬇️") });
    else w2Add(S, { id: "arr", t: "cx", x, y, hz: 20, dr: w2dCx, c1: "#c8a165", c2: "#9a7444", ic: ["📦"], ac: "semcave", nm: "Arrecadação" });
  }
  function w2RegOn(S, x, y, at, oz) {
    const c = S.c;
    w2Add(S, { id: "caixa", t: "reg", x, y, w: 1, h: 1, hz: 10, oz: oz || 17, tp: 26, so: false, zk: 0.4, an: true, dr: w2dReg, ac: "col", bdx: 30, bdy: 8, nm: "Caixa registadora", at, bd: () => (pend(c) >= 1 ? "💶 " + eur(Math.floor(pend(c))) : "") });
    w2Spot(S, at[0][0], at[0][1], at[0][1] > y ? 3 : at[0][1] < y ? 0 : at[0][0] < x ? 2 : 1, false);
    if (S.sp.length) S.sp[S.sp.length - 1].reg = true;
  }
  function w2Mat(S) {
    w2Add(S, { id: "tap", t: "tap", x: 4, y: S.H - 1, w: 2, h: 1, st: true, dr: w2dTap, ac: "sair", nm: "Porta da rua", at: [[4, S.H - 1], [5, S.H - 1]] });
  }
  function w2Of(S, lado, o) {
    o = o || {};
    if (lado === "R") {
      w2FZ(S, 7, 0, 9, 2, o.fl || "alcatifa", o.f1 || "#5b2a35", o.f2 || "#532630");
      w2WZ(S, 7, 9, o.wl || "#7a5a3c", o.wb == null ? "madeira" : o.wb);
      w2WV(S, 7, 0, 2, { g: o.g });
      w2WH(S, 3, 7, 9, { gap: [7], g: o.g, lb: o.lb == null ? "GERÊNCIA" : o.lb, dc: o.dc });
      w2Desk(S, 7, 1, [
        [7, 2],
        [8, 2],
      ]);
      w2Safe(S, 9, 0, [[9, 1]]);
      S.wall.push({ t: "janela", x: 8, w: 1, n: S.nt });
      return [8, 0, 0];
    }
    w2FZ(S, 0, 0, 2, 2, o.fl || "alcatifa", o.f1 || "#5b2a35", o.f2 || "#532630");
    w2WZ(S, 0, 2, o.wl || "#7a5a3c", o.wb == null ? "madeira" : o.wb);
    w2WV(S, 3, 0, 2, { g: o.g });
    w2WH(S, 3, 0, 2, { gap: [2], g: o.g, lb: o.lb == null ? "GERÊNCIA" : o.lb, dc: o.dc });
    w2Desk(S, 1, 1, [
      [1, 2],
      [2, 2],
    ]);
    w2Safe(S, 0, 0, [[0, 1]]);
    S.wall.push({ t: "janela", x: 1, w: 1, n: S.nt });
    return [1, 0, 0];
  }
  /* ---------- novos objetos ---------- */
  function w2dQuadroS(x, o) {
    const cx = w2X(o.x) + 16,
      Y = w2Y(o.y);
    w2Sh(x, cx, Y + 27, 11, 3.5, 0.22);
    x.fillStyle = "#5b3a22";
    x.fillRect(cx - 10, Y + 10, 2, 17);
    x.fillRect(cx + 8, Y + 10, 2, 17);
    x.fillStyle = "#6b4a2b";
    x.fillRect(cx - 13, Y - 12, 26, 22);
    x.fillStyle = "#c7a77a";
    x.fillRect(cx - 11, Y - 10, 22, 18);
    const L = bzStaff(W2.S.c);
    for (let q = 0; q < Math.min(6, L.length); q++) {
      x.fillStyle = cnt[L[q].i] ? "#fff" : "rgba(255,255,255,.4)";
      x.fillRect(cx - 9 + (q % 3) * 7, Y - 8 + Math.floor(q / 3) * 8, 5.5, 6);
    }
    x.fillStyle = "#c0392b";
    x.beginPath();
    x.arc(cx, Y - 11, 1.5, 0, Math.PI * 2);
    x.fill();
  }
  function w2dForno(x, o) {
    const X = w2X(o.x) + 2,
      Y = w2Y(o.y) + 4,
      w = o.w * W2T - 4,
      h = W2T - 8;
    w2Box(x, X, Y, w, h, o.hz, "#8a8f99", "#5a606b", 3);
    const fy = Y + h - o.hz;
    x.fillStyle = "#1b1e26";
    w2RR(x, X + 6, fy + 4, w - 12, o.hz - 9, 3);
    x.fill();
    const g = x.createLinearGradient(0, fy + 4, 0, fy + o.hz - 5);
    g.addColorStop(0, "rgba(255,140,40,.8)");
    g.addColorStop(1, "rgba(255,80,20,.3)");
    x.fillStyle = g;
    w2RR(x, X + 9, fy + 7, w - 18, o.hz - 15, 2);
    x.fill();
    x.fillStyle = "#c9ced6";
    x.fillRect(X + 8, fy + 2, w - 16, 1.5);
    w2Em(x, o.ic || "🥐", X + w / 2, Y - o.hz + h / 2, 11);
  }
  function w2dFogao(x, o, t) {
    const X = w2X(o.x) + 2,
      Y = w2Y(o.y) + 4,
      w = o.w * W2T - 4,
      h = W2T - 8;
    w2Box(x, X, Y, w, h, o.hz, "#3a3f4b", "#c9ced6", 2);
    const ty = Y - o.hz;
    for (let q = 0; q < o.w * 2; q++) {
      const bx = X + 8 + q * ((w - 16) / Math.max(1, o.w * 2 - 1)),
        by = ty + h / 2;
      x.strokeStyle = "#1b1e26";
      x.lineWidth = 2;
      x.beginPath();
      x.arc(bx, by, 5, 0, Math.PI * 2);
      x.stroke();
      const f = 0.6 + Math.sin(t * 9 + q * 2) * 0.25;
      x.strokeStyle = `rgba(80,160,255,${f})`;
      x.lineWidth = 1.2;
      x.beginPath();
      x.arc(bx, by, 3.4, 0, Math.PI * 2);
      x.stroke();
      if (q % 2 === 0) {
        x.fillStyle = "#6f7680";
        x.beginPath();
        x.ellipse(bx, by - 2, 6, 4, 0, 0, Math.PI * 2);
        x.fill();
        x.fillStyle = q % 4 ? "#c8742a" : "#e9d9a8";
        x.beginPath();
        x.ellipse(bx, by - 3, 4.6, 2.6, 0, 0, Math.PI * 2);
        x.fill();
        const s = (t * 0.7 + q * 0.3) % 1;
        x.fillStyle = `rgba(255,255,255,${0.3 * (1 - s)})`;
        x.beginPath();
        x.arc(bx + Math.sin(t * 2 + q) * 2, by - 6 - s * 14, 2.5 + s * 3, 0, Math.PI * 2);
        x.fill();
      }
    }
    x.fillStyle = "#1b1e26";
    for (let q = 0; q < 4; q++) {
      x.beginPath();
      x.arc(X + 7 + q * ((w - 14) / 3), Y + h - o.hz / 2, 1.6, 0, Math.PI * 2);
      x.fill();
    }
  }
  function w2dFrigo(x, o) {
    const X = w2X(o.x) + 3,
      Y = w2Y(o.y) + 5,
      w = o.w * W2T - 6,
      h = W2T - 10;
    w2Box(x, X, Y, w, h, o.hz, "#e8ecf0", "#c9d2dc", 3);
    const fy = Y + h - o.hz;
    x.fillStyle = "rgba(150,210,255,.35)";
    x.fillRect(X + 3, fy + 3, w - 6, o.hz - 6);
    const I = o.ic || ["🥛", "🧃", "🥤"];
    for (let r = 0; r < 2; r++) {
      x.fillStyle = "rgba(255,255,255,.6)";
      x.fillRect(X + 3, fy + 4 + r * ((o.hz - 8) / 2) + (o.hz - 8) / 2 - 1, w - 6, 1);
      for (let q = 0; q < Math.max(1, Math.floor((w - 6) / 9)); q++) w2Em(x, I[(q + r) % I.length], X + 8 + q * 9, fy + 4 + r * ((o.hz - 8) / 2) + (o.hz - 8) / 4, 7);
    }
    x.fillStyle = "#9aa3ad";
    x.fillRect(X + w - 5, fy + 5, 1.5, o.hz - 10);
  }
  function w2dLava(x, o) {
    const X = w2X(o.x) + 2,
      Y = w2Y(o.y) + 4,
      w = o.w * W2T - 4,
      h = W2T - 8;
    w2Box(x, X, Y, w, h, o.hz, "#c9ced6", "#9aa3ad", 2);
    x.fillStyle = "#7c8591";
    w2RR(x, X + 5, Y - o.hz + 3, w - 10, h - 6, 3);
    x.fill();
    x.fillStyle = "#a9d6f5";
    w2RR(x, X + 7, Y - o.hz + 5, w - 14, h - 10, 2);
    x.fill();
    x.fillStyle = "#5a606b";
    x.fillRect(X + w / 2 - 1, Y - o.hz - 3, 2, 6);
  }
  function w2dSaco(x, o) {
    const X = w2X(o.x),
      Y = w2Y(o.y);
    w2Sh(x, X + 16, Y + 26, 13, 4, 0.22);
    [
      [8, 12],
      [20, 13],
      [14, 4],
    ].forEach(([dx, dy]) => {
      x.fillStyle = "#e9dcc0";
      w2RR(x, X + dx - 7, Y + dy - 4, 14, 14, 5);
      x.fill();
      x.strokeStyle = "rgba(120,90,50,.45)";
      x.lineWidth = 0.8;
      x.stroke();
      x.fillStyle = "#c0392b";
      x.fillRect(X + dx - 4, Y + dy + 1, 8, 2);
    });
  }
  function w2dPrat(x, o) {
    const ins = 3,
      X = w2X(o.x) + ins,
      Y = w2Y(o.y) + ins,
      w = o.w * W2T - ins * 2,
      h = o.h * W2T - ins * 2 - 4,
      hz = o.hz,
      c = o.c1 || "#6b4a2b";
    w2Box(x, X, Y, w, h, hz, shade(c, 1.1), shade(c, 0.75), 2);
    const fy = Y + h - hz,
      I = o.ic || ["📦"],
      rows = Math.max(2, Math.round(hz / 11));
    for (let r = 0; r < rows; r++) {
      const ry = fy + 2 + (r * (hz - 4)) / rows;
      x.fillStyle = shade(c, 0.55);
      x.fillRect(X + 2, ry + (hz - 4) / rows - 2, w - 4, 1.5);
      const n = Math.max(1, Math.floor((w - 4) / 8));
      for (let q = 0; q < n; q++) {
        if (o.gar) {
          x.fillStyle = ["#1e7a3a", "#7a1e2e", "#c9a227", "#2a4a8a", "#8a5a1e", "#e8e2d4"][(q * 3 + r) % 6];
          x.fillRect(X + 4 + q * 8, ry + 1, 4, (hz - 4) / rows - 3);
        } else w2Em(x, I[(q + r * 2) % I.length], X + 6 + q * 8, ry + (hz - 4) / rows / 2, Math.min(8, (hz - 4) / rows));
      }
    }
    const tI = o.it || I;
    if (o.h > 1 || o.w > 1) for (let q = 0; q < Math.min(4, o.w * o.h); q++) w2Em(x, tI[q % tI.length], X + w / 2 + (o.w > 1 ? (q - 0.5) * 14 : 0), Y - hz + 8 + (o.h > 1 ? q * 22 : 0), 9);
  }
  function w2dCacifo(x, o) {
    const X = w2X(o.x) + 2,
      Y = w2Y(o.y) + 6,
      w = o.w * W2T - 4,
      h = W2T - 12;
    w2Box(x, X, Y, w, h, o.hz, "#5d7a96", "#3e5a76", 2);
    const fy = Y + h - o.hz,
      n = o.w * 3;
    for (let q = 0; q < n; q++) {
      x.strokeStyle = "rgba(0,0,0,.35)";
      x.lineWidth = 0.8;
      x.strokeRect(X + 1 + (q * (w - 2)) / n, fy + 1, (w - 2) / n, o.hz - 2);
      x.fillStyle = "rgba(255,255,255,.35)";
      for (let r = 0; r < 3; r++) x.fillRect(X + 3 + (q * (w - 2)) / n, fy + 4 + r * 2.5, (w - 2) / n - 5, 0.8);
      x.fillStyle = "#d9dde2";
      x.fillRect(X + (q + 1) * ((w - 2) / n) - 3, fy + o.hz / 2, 1.5, 4);
    }
  }
  function w2dPipaD(x, o) {
    const X = w2X(o.x) + 2,
      Y = w2Y(o.y) + 4,
      w = o.w * W2T - 4,
      h = W2T - 6;
    w2Sh(x, X + w / 2, Y + h, w / 2, 4, 0.3);
    x.fillStyle = "#3b2414";
    x.fillRect(X + 4, Y + h - 4, 4, 5);
    x.fillRect(X + w - 8, Y + h - 4, 4, 5);
    const g = x.createLinearGradient(0, Y - 6, 0, Y + h - 2);
    g.addColorStop(0, "#9a6a3e");
    g.addColorStop(0.5, "#7a4a24");
    g.addColorStop(1, "#4b2e19");
    x.fillStyle = g;
    w2RR(x, X, Y - 6, w, h + 2, 9);
    x.fill();
    x.fillStyle = "#3b3b40";
    x.fillRect(X + 7, Y - 6, 2.5, h + 2);
    x.fillRect(X + w - 9.5, Y - 6, 2.5, h + 2);
    x.fillStyle = "#c9a26b";
    x.beginPath();
    x.ellipse(X + w - 1, Y + h / 2 - 3, 3, (h + 2) / 2 - 1, 0, 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = "rgba(0,0,0,.3)";
    x.lineWidth = 0.8;
    w2RR(x, X, Y - 6, w, h + 2, 9);
    x.stroke();
    if (o.lb) w2Tx(x, o.lb, X + w / 2, Y + h / 2 - 3, 6, "#f3d9a6", 800);
  }
  function w2dCorda(x, o) {
    const X = w2X(o.x),
      Y = w2Y(o.y),
      w = o.w * W2T;
    x.strokeStyle = "#8e1b3a";
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(X + 6, Y + 6);
    for (let q = 0; q < o.w; q++) x.quadraticCurveTo(X + q * W2T + 22, Y + 13, X + (q + 1) * W2T + (q === o.w - 1 ? -6 : 6), Y + 6);
    x.stroke();
    for (let q = 0; q <= o.w; q++) {
      const px = X + Math.min(w - 6, Math.max(6, q * W2T));
      w2Sh(x, px, Y + 24, 5, 2, 0.25);
      x.fillStyle = "#c9a227";
      x.fillRect(px - 1.5, Y + 4, 3, 20);
      x.beginPath();
      x.arc(px, Y + 4, 2.6, 0, Math.PI * 2);
      x.fill();
    }
  }
  function w2dTorn(x, o) {
    const X = w2X(o.x) + 6,
      Y = w2Y(o.y) + 8;
    w2Box(x, X, Y, 20, 16, 16, "#c9ced6", "#8d96a3", 3);
    x.fillStyle = "#2ecc71";
    x.fillRect(X + 3, Y - 13, 4, 3);
    x.fillStyle = "#e74c3c";
    x.fillRect(X + 9, Y - 13, 4, 3);
    x.fillStyle = "rgba(200,230,255,.5)";
    x.fillRect(X + 20, Y - 6, 8, 3);
  }
  function w2dVeiculo(x, o, t) {
    /* comboio, barco, cabina ou avião a passar na faixa da direita (x 8-9), de cima para baixo */
    const S = W2.S,
      X = w2X(o.x),
      w = 2 * W2T,
      top = w2Y(0),
      bot = w2Y(S.H - 1),
      cyc = 22,
      k = (t + o.sd) % cyc,
      len = o.v === "metro" ? 4.4 * W2T : o.v === "aviao" ? 4 * W2T : o.v === "barco" ? 2.6 * W2T : 1.6 * W2T;
    let y;
    if (o.v === "aviao") y = top + 2 * W2T;
    else if (k < 5) y = top - len + ((bot - top + len) * (k / 5)) * 0.55;
    else if (k < 12) y = top - len + (bot - top + len) * 0.55;
    else if (k < 17) y = top - len + (bot - top + len) * (0.55 + 0.45 * ((k - 12) / 5));
    else return;
    x.save();
    x.beginPath();
    x.rect(X, top, w, bot - top + W2T);
    x.clip();
    if (o.v === "metro") {
      for (let q = 0; q < 2; q++) {
        const cy = y + q * 2.25 * W2T;
        x.fillStyle = "rgba(0,0,0,.3)";
        w2RR(x, X + 6, cy + 4, w - 8, 2.1 * W2T, 6);
        x.fill();
        x.fillStyle = "#f2f2f2";
        w2RR(x, X + 4, cy, w - 8, 2.1 * W2T, 7);
        x.fill();
        x.fillStyle = "#1f4e9c";
        x.fillRect(X + 4, cy + 10, w - 8, 4);
        x.fillStyle = "#f4c20d";
        x.fillRect(X + 4, cy + 16, w - 8, 2);
        x.fillStyle = "#2b3a52";
        for (let r = 0; r < 4; r++) x.fillRect(X + 8, cy + 24 + r * 9, 6, 6);
        x.fillStyle = "#9aa3ad";
        x.fillRect(X + 24, cy + 26, w - 32, 30);
        x.strokeStyle = "rgba(0,0,0,.25)";
        x.strokeRect(X + 24.5, cy + 26.5, w - 33, 29);
      }
      w2Tx(x, "METRO", X + w / 2, y + 6, 6.5, "#1f4e9c", 900);
    } else if (o.v === "barco") {
      const b = Math.sin(t * 1.6) * 1.5;
      x.fillStyle = "#5b3a1e";
      x.beginPath();
      x.moveTo(X + w / 2, y + b);
      x.quadraticCurveTo(X + w - 4, y + 18 + b, X + w - 8, y + len + b);
      x.lineTo(X + 8, y + len + b);
      x.quadraticCurveTo(X + 4, y + 18 + b, X + w / 2, y + b);
      x.fill();
      x.fillStyle = "#8a5a32";
      x.fillRect(X + 14, y + 22 + b, w - 28, len - 30);
      x.fillStyle = "#f4efe2";
      x.fillRect(X + w / 2 - 1, y + 10 + b, 2, len - 18);
      x.fillStyle = "rgba(255,255,255,.85)";
      x.beginPath();
      x.moveTo(X + w / 2 + 1, y + 14 + b);
      x.lineTo(X + w - 10, y + 26 + b);
      x.lineTo(X + w / 2 + 1, y + 44 + b);
      x.fill();
      for (let q = 0; q < 6; q++) w2Em(x, "🍷", X + 18 + (q % 2) * 14, y + 34 + Math.floor(q / 2) * 10 + b, 7);
    } else if (o.v === "cabina") {
      x.strokeStyle = "#333";
      x.lineWidth = 1.5;
      x.beginPath();
      x.moveTo(X + w / 2, top);
      x.lineTo(X + w / 2, bot + W2T);
      x.stroke();
      x.fillStyle = "#e63946";
      w2RR(x, X + 10, y + 6, w - 20, len - 8, 6);
      x.fill();
      x.fillStyle = "#a9d6f5";
      w2RR(x, X + 14, y + 12, w - 28, len - 22, 4);
      x.fill();
      x.fillStyle = "#333";
      x.fillRect(X + w / 2 - 2, y, 4, 8);
    } else {
      x.fillStyle = "#e9edf1";
      w2RR(x, X + 6, y, w - 12, len, 14);
      x.fill();
      x.fillStyle = "#c9d2dc";
      x.fillRect(X - 30, y + len * 0.55, w + 60, 14);
      x.fillStyle = "#1b2a3a";
      w2RR(x, X + 14, y + 8, w - 28, 10, 4);
      x.fill();
      x.fillStyle = "#e63946";
      x.fillRect(X + 6, y + 30, w - 12, 4);
      w2Tx(x, "CARGA", X + w / 2, y + 44, 6.5, "#1d3557", 900);
    }
    x.restore();
  }
  function w2dAgua(x, o, t) {
    const X = w2X(o.x),
      Y = w2Y(o.y),
      w = o.w * W2T,
      h = o.h * W2T;
    const g = x.createLinearGradient(X, 0, X + w, 0);
    g.addColorStop(0, "#2f7fa8");
    g.addColorStop(1, "#1d5a82");
    x.fillStyle = g;
    x.fillRect(X, Y, w, h);
    x.strokeStyle = "rgba(255,255,255,.28)";
    x.lineWidth = 1;
    for (let q = 0; q < (w * h) / 260; q++) {
      const px = X + ((q * 37 + t * 9) % w),
        py = Y + ((q * 53 + Math.sin(t + q) * 4) % h);
      x.beginPath();
      x.moveTo(px - 4, py);
      x.quadraticCurveTo(px, py - 2, px + 4, py);
      x.stroke();
    }
  }
  function w2dPlat(x, o) {
    const X = w2X(o.x),
      Y = w2Y(o.y),
      w = o.w * W2T,
      h = o.h * W2T;
    x.fillStyle = o.c1 || "#3a2a1e";
    x.fillRect(X, Y, w, h);
    x.fillStyle = "rgba(255,255,255,.05)";
    for (let q = 0; q < w; q += 10) x.fillRect(X + q, Y, 1, h);
    x.fillStyle = o.c2 || "#1b130d";
    x.fillRect(X, Y + h - 5, w, 5);
    x.fillStyle = "rgba(255,255,255,.12)";
    x.fillRect(X, Y + h - 6, w, 1);
  }
  function w2dLinha(x, o) {
    const X = w2X(o.x),
      Y = w2Y(o.y),
      w = o.w * W2T,
      h = o.h * W2T;
    for (let q = 0; q < (o.vert ? h : w); q += 7) {
      x.fillStyle = (q / 7) % 2 ? "#111" : "#f4c20d";
      if (o.vert) x.fillRect(X, Y + q, 5, Math.min(7, h - q));
      else x.fillRect(X + q, Y, Math.min(7, w - q), 5);
    }
  }
  function w2dElevG(x, o) {
    const X = w2X(o.x) + 2,
      w = o.w * W2T - 4;
    x.fillStyle = "#5a606b";
    x.fillRect(X, 12, w, W2WT - 12);
    x.fillStyle = "#c9ced6";
    x.fillRect(X + 3, 16, w / 2 - 4, W2WT - 18);
    x.fillRect(X + w / 2 + 1, 16, w / 2 - 4, W2WT - 18);
    x.fillStyle = "#ffb000";
    x.fillRect(X + w / 2 - 6, 8, 12, 5);
    w2Tx(x, "▲▼", X + w / 2, 10.5, 4, "#111", 900);
  }
  function w2dTramp(x, o, t) {
    const X = w2X(o.x),
      Y = w2Y(o.y);
    for (let r = 0; r < o.h; r++)
      for (let q = 0; q < o.w; q++) {
        const cx = X + q * W2T + 16,
          cy = Y + r * W2T + 16,
          s = 1 + Math.sin(t * 5 + q + r * 2) * 0.05;
        x.fillStyle = "#1d3557";
        x.fillRect(cx - 15, cy - 15, 30, 30);
        x.fillStyle = "#e63946";
        x.fillRect(cx - 15, cy - 15, 30, 3);
        x.fillStyle = "#111827";
        x.beginPath();
        x.ellipse(cx, cy, 11 * s, 11 * s, 0, 0, Math.PI * 2);
        x.fill();
      }
  }
  function w2dPista2(x, o, t) {
    /* pista de karts: asfalto com zebras e karts às voltas */
    const X = w2X(o.x),
      Y = w2Y(o.y),
      w = o.w * W2T,
      h = o.h * W2T;
    x.fillStyle = "#4a7a3a";
    x.fillRect(X, Y, w, h);
    x.fillStyle = "#3a3d44";
    w2RR(x, X + 4, Y + 4, w - 8, h - 8, 26);
    x.fill();
    x.fillStyle = "#4a7a3a";
    w2RR(x, X + 34, Y + 34, w - 68, h - 68, 10);
    x.fill();
    for (let q = 0; q < w - 60; q += 8) {
      x.fillStyle = (q / 8) % 2 ? "#fff" : "#e63946";
      x.fillRect(X + 30 + q, Y + 30, 8, 3);
      x.fillRect(X + 30 + q, Y + h - 33, 8, 3);
    }
    x.fillStyle = "#fff";
    for (let q = 0; q < 4; q++) x.fillRect(X + w / 2 + (q % 2) * 4, Y + 4 + q * 7, 4, 7);
    const per = 2 * (w - 38) + 2 * (h - 38);
    ["#e63946", "#2a9d8f", "#f4c20d"].forEach((c, q) => {
      let d = (t * (70 + q * 9) + q * 90) % per,
        px,
        py,
        ang;
      const a = w - 38,
        b = h - 38;
      if (d < a) (px = X + 19 + d), (py = Y + 19), (ang = 0);
      else if ((d -= a) < b) (px = X + 19 + a), (py = Y + 19 + d), (ang = Math.PI / 2);
      else if ((d -= b) < a) (px = X + 19 + a - d), (py = Y + 19 + b), (ang = Math.PI);
      else (d -= a), (px = X + 19), (py = Y + 19 + b - d), (ang = -Math.PI / 2);
      x.save();
      x.translate(px, py);
      x.rotate(ang);
      x.fillStyle = "#111";
      x.fillRect(-7, -6, 4, 3);
      x.fillRect(-7, 3, 4, 3);
      x.fillRect(3, -6, 4, 3);
      x.fillRect(3, 3, 4, 3);
      x.fillStyle = c;
      w2RR(x, -8, -4, 16, 8, 3);
      x.fill();
      x.fillStyle = "#fff";
      x.beginPath();
      x.arc(-1, 0, 2.4, 0, Math.PI * 2);
      x.fill();
      x.restore();
    });
  }
  function w2dCofreF(x, o) {
    /* porta redonda do cofre-forte, na parede */
    const cx = w2X(o.x) + (o.w * W2T) / 2,
      Y = w2Y(o.y) + 4;
    x.fillStyle = "#3c434d";
    x.fillRect(cx - 30, Y - 30, 60, 34);
    x.fillStyle = "#6b7280";
    x.beginPath();
    x.arc(cx, Y - 12, 17, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = "#a3aab5";
    x.beginPath();
    x.arc(cx, Y - 12, 13, 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = "#4b5563";
    x.lineWidth = 2;
    for (let q = 0; q < 6; q++) {
      const a = (q * Math.PI) / 3;
      x.beginPath();
      x.moveTo(cx, Y - 12);
      x.lineTo(cx + Math.cos(a) * 10, Y - 12 + Math.sin(a) * 10);
      x.stroke();
    }
    x.fillStyle = "#e5e7eb";
    x.beginPath();
    x.arc(cx, Y - 12, 3.5, 0, Math.PI * 2);
    x.fill();
    for (let q = 0; q < 6; q++) {
      x.fillStyle = "#d1d5db";
      x.beginPath();
      x.arc(cx + Math.cos((q * Math.PI) / 3 + 0.5) * 15, Y - 12 + Math.sin((q * Math.PI) / 3 + 0.5) * 15, 1.4, 0, Math.PI * 2);
      x.fill();
    }
  }
  function w2dOuro(x, o) {
    const X = w2X(o.x) + 4,
      Y = w2Y(o.y) + 10;
    for (let r = 0; r < 3; r++)
      for (let q = 0; q < 3 - r; q++) {
        const bx = X + q * 8 + r * 4,
          by = Y + 8 - r * 5;
        x.fillStyle = "#b8860b";
        x.fillRect(bx, by + 2, 8, 3);
        x.fillStyle = "#ffd34d";
        x.fillRect(bx, by, 8, 3);
      }
  }
  /* ---------- as plantas ---------- */
  function w2Plano(S, kd, c) {
    const e = c.lk.em,
      nm = c.nm,
      A = (o) => w2Add(S, Object.assign({ ac: "deco" }, o)),
      cad = (x, y, d, c1) => {
        w2Add(S, { x, y, st: true, dr: w2dCad, d, c1 });
        w2Spot(S, x, y, d === 2 ? 2 : d === 1 ? 1 : d === 0 ? 0 : 3, true);
      },
      mesa = (x, y, ic, c1) => {
        A({ x, y, hz: 12, tp: 4, dr: w2dMesa, ic, c1, nm: "Mesa", fala: w2Rnd(["Esta mesa já viu muita conversa.", "A mesa da janela é a melhor.", "Reservada. Para mim."]) });
        if (x > 0) cad(x - 1, y, 2, c1 ? shade(c1, 0.6) : "#7a4a2a");
        if (x < 9) cad(x + 1, y, 1, c1 ? shade(c1, 0.6) : "#7a4a2a");
      },
      mesaL = (x, y, w, xad, ic, up, dn, c1) => {
        A({ x, y, w, h: 1, hz: 12, dr: w2dMesaL, xad, ic, c1, nm: "Mesa corrida", fala: "Aqui come-se como em casa da avó." });
        for (let q = 0; q < w; q++) {
          if (up) cad(x + q, y - 1, 0);
          if (dn) cad(x + q, y + 1, 3);
        }
      },
      planta = (x, y, big) => A({ x, y, hz: big ? 30 : 14, tp: big ? 14 : 6, dr: w2dPlanta, big, nm: "Planta", fala: "Alguém tem de regar isto." }),
      spot = (x, y, d) => w2Spot(S, x, y, d, false),
      P = { sp: [], zn: null, mg: null, sg: [6, 10], lz: [] };
    S.fach = true;
    w2Mat(S);
    /* ===== café e pastelaria: fabrico, despensa, gerência, balcão com montra e sala ===== */
    if (kd === "cafe") {
      w2FZ(S, 0, 0, 3, 2, "cozinha", "#eceae4", "#d9d6cf");
      w2WZ(S, 0, 3, "#e8e6df", "brancos");
      w2FZ(S, 4, 0, 6, 2, "cimento", "#9a958c", "#928d84");
      w2WZ(S, 4, 6, "#8a7a66", "");
      w2WV(S, 4, 0, 2);
      w2WH(S, 3, 0, 3, { gap: [2], lb: "FABRICO", dc: "azulejo" });
      P.mg = w2Of(S, "R", { g: 1 });
      A({ x: 0, y: 0, w: 2, h: 1, hz: 26, dr: w2dForno, ic: "🥐", nm: "Forno", fala: "Sai fornada nova de dez em dez minutos." });
      A({ x: 2, y: 0, w: 2, h: 1, hz: 16, dr: w2dCx, c1: "#e2e5e9", c2: "#a7b0bb", ic: ["🥣", "🧈"], fd: "gav", nm: "Bancada de amassar", fala: "Massa folhada feita à mão. Ou quase." });
      A({ x: 0, y: 2, hz: 12, dr: w2dSaco, nm: "Sacos de farinha", fala: "Farinha de Valongo, da boa." });
      A({ x: 3, y: 2, hz: 24, dr: w2dPrat, c1: "#9aa3ad", ic: ["🥖", "🥐"], nm: "Carro dos tabuleiros", fala: "Cuidado, que ainda está quente!" });
      A({ x: 5, y: 0, hz: 34, dr: w2dPrat, c1: "#7a6a5a", ic: ["📦", "🥫", "☕"], nm: "Prateleira da despensa", fala: "Café em grão para um mês. Ou uma semana." });
      A({ x: 6, y: 0, hz: 18, dr: w2dCx, c1: "#c8a165", c2: "#9a7444", ic: ["📦"], nm: "Caixotes", fala: "Copos, pires e guardanapos." });
      w2Trap(S, 4, 1);
      A({ x: 0, y: 3, w: 2, h: 1, hz: 18, dr: w2dCx, c1: "#3a3f4b", c2: "#262a33", ic: ["☕", "🫖"], fd: "painel", nm: "Máquina do café", fala: "Um cimbalino a sair!" });
      A({ id: "bal", x: 0, y: 4, w: 7, h: 1, hz: 17, dr: w2dCx, c1: "#efe6d2", c2: "#7a4b32", fd: "painel", nm: "Balcão", fala: "Balcão de mármore, como manda a tradição." });
      A({ x: 4, y: 4, w: 3, h: 1, hz: 10, oz: 17, tp: 20, so: false, zk: 0.3, dr: w2dCx, c1: "rgba(200,235,255,.35)", c2: "rgba(170,215,245,.45)", fd: "vid", ic2: ["🥐", "🥮", "🍰", "🥖", "🍪"], ins: 5, nm: "Montra dos bolos", fala: "Os pastéis de nata acabam antes do almoço." });
      w2RegOn(S, 2, 4, [
        [2, 5],
        [2, 3],
        [1, 5],
        [3, 5],
      ]);
      w2Board(S, 9, 4);
      P.sp = [
        [2, 3, 0],
        [1, 1, 3],
        [4, 3, 0],
        [2, 1, 3],
        [5, 3, 0],
      ];
      P.zn = [2, 3, 5, 3];
      mesa(1, 7, "☕");
      mesa(1, 10, "🥐");
      mesa(8, 7, "🍰");
      mesa(8, 10, "☕");
      A({ x: 9, y: 5, hz: 28, dr: w2dFrigo, ic: ["🍰", "🧁", "🥤"], nm: "Frigorífico dos bolos", fala: "Bolo de bolacha, o mais pedido." });
      A({ x: 6, y: 11, hz: 22, dr: w2dCx, c1: "#c9b38a", c2: "#8a6a44", ic: ["📰"], nm: "Jornais", fala: "O Jogo, o JN e a Bola. Tudo do dia." });
      planta(3, 11);
      planta(0, 5, true);
      spot(4, 7, 3);
      spot(6, 9, 2);
      P.lz = [
        [1, 1],
        [5, 1],
        [8, 1],
        [3, 6],
        [6, 6],
        [3, 9],
        [6, 9],
      ];
    } else if (kd === "rest") {
      /* ===== tasca e restaurante: cozinha com passe, corredor do alçapão, gerência, balcão das imperiais e sala ===== */
      w2FZ(S, 0, 0, 5, 2, "cozinha", "#eceae4", "#cfd3d6");
      w2WZ(S, 0, 5, "#e8e6df", "brancos");
      w2FZ(S, 6, 0, 6, 2, "cimento", "#9a958c", "#928d84");
      w2WZ(S, 6, 6, "#8a7a66", "");
      w2WV(S, 6, 0, 2);
      w2WH(S, 3, 0, 1, { dc: "azulejo" });
      w2WH(S, 3, 2, 3, { hz: 12, ic: ["🍽️", "🍲", "🍽️"], lb: "" });
      w2WH(S, 3, 4, 4, { dc: "azulejo" });
      S.eh[3 * S.W + 5] = 0;
      P.mg = w2Of(S, "R", { dc: "garrafas", lb: "" });
      A({ x: 0, y: 0, w: 2, h: 1, hz: 16, an: true, dr: w2dFogao, nm: "Fogão", fala: "Tripas à moda do Porto, a apurar desde manhã." });
      A({ x: 2, y: 0, hz: 16, dr: w2dCx, c1: "#3a3f4b", c2: "#c9ced6", ic: ["🔥"], fd: "grelha", nm: "Grelha", fala: "Bifanas e entremeada a estalar." });
      A({ x: 3, y: 0, hz: 16, dr: w2dLava, nm: "Lava-loiça", fala: "Uma montanha de pratos. Outra vez." });
      A({ x: 4, y: 0, hz: 34, dr: w2dFrigo, ic: ["🥩", "🐟", "🧀"], nm: "Arca", fala: "Bacalhau de molho desde ontem." });
      A({ x: 5, y: 0, hz: 30, dr: w2dPrat, c1: "#9aa3ad", ic: ["🍲", "🫕"], nm: "Tachos", fala: "Tachos de alumínio para o batalhão." });
      A({ x: 1, y: 2, w: 2, h: 1, hz: 15, dr: w2dCx, c1: "#c9ced6", c2: "#9aa3ad", ic: ["🔪", "🧅", "🥔"], nm: "Bancada", fala: "Cebola picada, como manda a lei." });
      w2Trap(S, 6, 0);
      A({ id: "bal", x: 7, y: 4, w: 3, h: 1, hz: 17, dr: w2dCx, c1: "#e7e2d8", c2: "#5b3a22", fd: "painel", ic: ["", "", "🍺"], nm: "Balcão", fala: "Uma imperial e um prego no pão!" });
      w2RegOn(S, 8, 4, [
        [8, 5],
        [8, 3],
        [7, 5],
        [9, 5],
      ]);
      w2Board(S, 4, 3);
      P.sp = [
        [8, 3, 0],
        [1, 1, 3],
        [3, 1, 3],
        [3, 3, 3],
        [9, 3, 0],
      ];
      P.zn = [7, 3, 9, 3];
      mesaL(0, 6, 3, true, ["🍽️", "🍷"], true, true);
      mesaL(0, 9, 3, true, ["🍽️", "🥘"], true, true);
      mesaL(7, 7, 3, true, ["🍽️", "🍺"], true, true);
      A({ x: 7, y: 10, hz: 26, dr: w2dPipa, lb: "VINHO", nm: "Pipa", fala: "Vinho da casa. Do bom." });
      A({ x: 9, y: 10, hz: 26, dr: w2dPipa, lb: "", nm: "Pipa", fala: "Verde tinto, só para os entendidos." });
      spot(4, 6, 0);
      spot(5, 9, 0);
      P.lz = [
        [1, 1],
        [4, 1],
        [8, 1],
        [2, 6],
        [8, 6],
        [2, 9],
        [5, 4],
      ];
    } else if (kd === "bar") {
      /* ===== bar, discoteca, casino ou sala de concertos: gerência, palco ou cabine, bar comprido, pista e WC ===== */
      const show = e === "🎸" || e === "🎼",
        cas = e === "🎰";
      P.mg = w2Of(S, "L", { wl: "#3a2a4a", wb: "", f1: "#3a2240", f2: "#331e39", lb: "PRIVADO" });
      w2FZ(S, 8, 0, 9, 2, "wc", "#dfe8f0", "#c9d6e2");
      w2WZ(S, 8, 9, "#cfd9e2", "brancos");
      w2WV(S, 8, 0, 2);
      w2WH(S, 3, 8, 9, { gap: [8], lb: "WC" });
      A({ x: 9, y: 0, hz: 22, dr: w2dCx, c1: "#f4f6f8", c2: "#d5dbe3", ic: ["🚽"], nm: "WC", fala: "Ocupado! Já vou!" });
      A({ x: 9, y: 2, hz: 16, dr: w2dLava, nm: "Lavatório", fala: "O espelho daqui já viu de tudo." });
      if (show) {
        A({ x: 3, y: 0, w: 5, h: 2, fl: true, st: true, dr: w2dPlat, c1: "#2a2a33", nm: "Palco", ac: "" });
        A({ x: 3, y: 0, hz: 30, dr: w2dCx, c1: "#16161c", c2: "#0d0d12", ic: ["🔊"], fd: "grelha", nm: "Amplificador", fala: "Volume no onze." });
        A({ x: 7, y: 0, hz: 30, dr: w2dCx, c1: "#16161c", c2: "#0d0d12", ic: ["🔊"], fd: "grelha", nm: "Amplificador", fala: "Volume no onze." });
        A({ x: 5, y: 0, hz: 14, dr: w2dCx, c1: "#2a2a33", c2: "#16161c", ic: [e === "🎼" ? "🎹" : "🥁"], isz: 16, nm: e === "🎼" ? "Piano" : "Bateria", fala: "Tum-tss, tum-tss." });
        S.wall.push({ t: "neon", x: 4, w: 3, s: e === "🎼" ? "MÚSICA" : "LIVE", c: "#5dd6ff" });
      } else {
        A({ x: 3, y: 0, w: 5, h: 2, fl: true, st: true, dr: w2dPlat, c1: "#251a33", nm: "Cabine", ac: "" });
        A({ x: 3, y: 0, hz: 30, dr: w2dCx, c1: "#16161c", c2: "#0d0d12", ic: ["🔊"], fd: "grelha", nm: "Coluna", fala: "Isto abana o prédio todo." });
        A({ x: 7, y: 0, hz: 30, dr: w2dCx, c1: "#16161c", c2: "#0d0d12", ic: ["🔊"], fd: "grelha", nm: "Coluna", fala: "Isto abana o prédio todo." });
        A({ x: 4, y: 1, w: 3, h: 1, hz: 16, dr: w2dCx, c1: "#2a2a33", c2: "#16161c", ic: ["🎧", "💿", "🎛️"], fd: "painel", nm: "Cabine do DJ", fala: "Põe mais alto!" });
        S.wall.push({ t: "neon", x: 4, w: 3, s: cas ? "CASINO" : "PLANO C", c: cas ? "#ffd34d" : "#ff3fa4" });
      }
      A({ x: 0, y: 5, w: 1, h: 5, hz: 34, dr: w2dPrat, c1: "#2a1d3a", gar: 1, it: ["🍾", "🥃", "🍸", "🍷", "🍹"], nm: "Garrafeira", fala: "Gin de todas as cores." });
      A({ id: "bal", x: 2, y: 5, w: 1, h: 5, hz: 17, dr: w2dCx, c1: "#1a1426", c2: "#3a1d52", fd: "painel", ic: ["🍸", "🍹", "🧊", "🍋", "🥃"], isz: 10, nm: "Bar", fala: "Mais uma rodada?" });
      w2RegOn(S, 2, 6, [
        [3, 6],
        [1, 6],
      ]);
      for (let y = 7; y <= 9; y++) {
        w2Add(S, { x: 3, y, st: true, dr: w2dCad, d: 1, c1: "#c0392b" });
        w2Spot(S, 3, y, 1, true);
      }
      w2Trap(S, 0, 10);
      w2Board(S, 0, 4);
      P.sp = show
        ? [
            [1, 6, 2],
            [5, 1, 0],
            [4, 1, 0],
            [1, 8, 2],
          ]
        : [
            [1, 6, 2],
            [1, 8, 2],
            [5, 0, 0],
            [1, 9, 2],
          ];
      P.zn = [1, 5, 1, 9];
      if (cas) {
        A({ x: 4, y: 4, w: 2, h: 1, hz: 14, an: true, dr: w2dMaq, cat: "jogo", nm: "Roleta", fala: "Tudo no vermelho!" });
        A({ x: 4, y: 6, w: 2, h: 1, hz: 14, an: true, dr: w2dMaq, cat: "jogo", nm: "Roleta", fala: "Façam as vossas apostas." });
        A({ x: 4, y: 8, w: 3, h: 1, hz: 14, dr: w2dCx, c1: "#1f6b45", c2: "#5b3a1e", ic: ["🃏", "🪙", "♠️"], nm: "Mesa de póquer", fala: "Só se joga com dinheiro limpo. Mais ou menos." });
        [4, 5, 6].forEach((x) => spot(x, 9, 3));
        [6].forEach((x) => [4, 6].forEach((y) => spot(x, y, 1)));
        for (let y = 4; y <= 9; y++) {
          A({ x: 9, y, hz: 30, tp: 6, an: true, dr: w2dSlot, nm: "Slot machine", fala: "Esta paga. Às vezes." });
          spot(8, y, 2);
        }
        S.th.fl = "alcatifa";
        S.th.f1 = "#5a1020";
        S.th.f2 = "#4e0d1b";
      } else if (show) {
        if (e === "🎼") {
          for (let y = 5; y <= 9; y += 2) for (let x = 4; x <= 8; x++) cad(x, y, 3, "#8e1b3a");
        } else for (let q = 0; q < 10; q++) spot(4 + (q % 4), 3 + Math.floor(q / 4), 3);
        A({ x: 9, y: 9, hz: 28, dr: w2dCx, c1: "#16161c", c2: "#0d0d12", ic: ["🔊"], fd: "grelha", nm: "Coluna", fala: "Testa, um, dois." });
      } else {
        A({ x: 4, y: 4, w: 4, h: 4, fl: true, an: true, so: false, dr: w2dPista, nm: "Pista de dança", fala: "A pista é minha!" });
        for (let q = 0; q < 4; q++) for (let r = 0; r < 4; r++) if ((q + r) % 2 === 0) spot(4 + q, 4 + r, 3);
        w2Add(S, { x: 9, y: 5, w: 1, h: 2, hz: 9, dr: w2dSofa, c1: "#6a1b9a", ac: "deco", nm: "Sofá VIP", fala: "Zona VIP. Tu és VIP." });
        w2Add(S, { x: 9, y: 8, w: 1, h: 2, hz: 9, dr: w2dSofa, c1: "#1b6a9a", ac: "deco", nm: "Sofá", fala: "Só um bocadinho sentado." });
        [5, 6, 8, 9].forEach((y) => spot(8, y, 2));
        S.disco = { x: 6, y: 6 };
      }
      P.lz = [
        [1, 1],
        [5, 1],
        [8, 1],
        [1, 7],
        [5, 6],
        [8, 7],
        [5, 10],
      ];
    } else if (kd === "vinho") {
      /* ===== caves do vinho do Porto: nave de pipas com arcos, gerência ao centro, prova e garrafeira à entrada ===== */
      w2FZ(S, 0, 8, 9, 11, "madeira", "#8c5f3d", "#7e5536");
      w2FZ(S, 3, 0, 6, 2, "alcatifa", "#5b2a35", "#532630");
      w2WZ(S, 3, 6, "#7a5a3c", "madeira");
      w2WV(S, 3, 0, 2);
      w2WV(S, 7, 0, 2);
      w2WH(S, 3, 3, 6, { gap: [5], lb: "ADMINISTRAÇÃO" });
      w2Desk(S, 3, 1, [
        [3, 2],
        [4, 2],
        [5, 1],
      ]);
      w2Safe(S, 6, 0, [[6, 1]]);
      P.mg = [4, 0, 0];
      S.wall.push({ t: "quadro", x: 5, w: 1, ic: "🍇", c: "#6b2a3a" });
      for (let y = 0; y <= 7; y++) {
        A({ x: 0, y, w: 2, h: 1, hz: 22, dr: w2dPipaD, lb: y === 3 ? "1922" : y === 6 ? "TAWNY" : "", nm: "Pipa", fala: w2Rnd(["Esta tem mais anos do que a minha avó.", "Vinho do Porto a envelhecer em paz.", "Não se mexe. Está a dormir."]) });
        A({ x: 8, y, w: 2, h: 1, hz: 22, dr: w2dPipaD, lb: y === 4 ? "RUBY" : y === 1 ? "1957" : "", nm: "Pipa", fala: w2Rnd(["Cheira a madeira e a história.", "Colheita especial. Não toques.", "Esta é para o casamento da Wadilla."]) });
      }
      [2, 5].forEach((y) => A({ x: 2, y, w: 6, h: 1, st: true, dr: (xx, o) => w2dArco(xx, o), nm: "", ac: "" }));
      w2Trap(S, 2, 0);
      A({ id: "bal", x: 6, y: 9, w: 3, h: 1, hz: 17, dr: w2dCx, c1: "#5b3a22", c2: "#3b2414", fd: "painel", ic: ["🍷", "", "🍾"], nm: "Balcão da prova", fala: "Um cálice de Tawny para provar?" });
      w2RegOn(S, 7, 9, [
        [7, 10],
        [7, 8],
        [6, 10],
        [8, 10],
      ]);
      A({ x: 9, y: 8, w: 1, h: 3, hz: 34, dr: w2dPrat, c1: "#4b2e19", gar: 1, it: ["🍷", "🍾"], nm: "Garrafeira", fala: "Garrafas de 1900 e troca o passo." });
      mesa(1, 9, "🍷", "#6b4426");
      A({ x: 3, y: 10, hz: 22, dr: w2dPipa, lb: "", nm: "Pipa-mesa", fala: "Aqui prova-se de pé." });
      spot(3, 9, 3);
      spot(2, 11, 0);
      w2Board(S, 5, 8);
      P.sp = [
        [7, 8, 0],
        [2, 4, 1],
        [7, 3, 2],
        [6, 8, 0],
      ];
      P.zn = [2, 3, 7, 7];
      spot(2, 6, 1);
      spot(7, 6, 2);
      spot(2, 1, 1);
      P.lz = [
        [2, 1],
        [7, 1],
        [4, 4],
        [4, 7],
        [2, 9],
        [7, 9],
      ];
    } else if (kd === "loja") {
      /* ===== loja: armazém com alçapão, gerência, expositores ao centro e caixa à saída ===== */
      const feira = /Feira/.test(nm),
        lav = nm.startsWith("Lavandaria"),
        posto = e === "⛽",
        I = e === "💍" ? ["💍", "💎", "⌚", "📿"] : e === "📚" ? ["📕", "📗", "📘", "📙"] : e === "📶" ? ["📱", "💻", "🎧", "⌚"] : e === "🛒" ? ["🍎", "🥫", "🧃", "🍞"] : posto ? ["🍫", "🥤", "🛢️", "🍿"] : e === "🧺" ? ["👕", "🧦", "👖", "🧺"] : ["👕", "👗", "👟", "👜"];
      w2FZ(S, 0, 0, 3, 2, "cimento", "#9a958c", "#928d84");
      w2WZ(S, 0, 3, "#8a8f96", "");
      w2WV(S, 4, 0, 2);
      w2WH(S, 3, 0, 3, { gap: [3], lb: "ARMAZÉM" });
      P.mg = w2Of(S, "R", { g: 1 });
      A({ x: 0, y: 0, w: 2, h: 1, hz: 34, dr: w2dPrat, c1: "#8a6a44", ic: ["📦", "📦", "🏷️"], nm: "Estante do armazém", fala: "Stock para o Natal todo." });
      A({ x: 2, y: 0, hz: 20, dr: w2dCx, c1: "#c8a165", c2: "#9a7444", ic: ["📦"], nm: "Caixotes", fala: "Chegou mercadoria. Da legal." });
      A({ x: 1, y: 2, hz: 14, dr: w2dCx, c1: "#c8a165", c2: "#9a7444", ic: ["🛒"], nm: "Porta-paletes", fala: "Quem é que deixou isto aqui no meio?" });
      w2Trap(S, 0, 2);
      if (posto) for (let q = 4; q <= 6; q++) A({ x: q, y: 0, hz: 34, dr: w2dFrigo, ic: ["🥤", "🧃", "🍺"], nm: "Frigorífico", fala: "Bebidas fresquinhas." });
      else if (e === "🛒") for (let q = 4; q <= 6; q++) A({ x: q, y: 0, hz: 34, dr: w2dFrigo, ic: ["🥛", "🧀", "🥩"], nm: "Frigorífico", fala: "Iogurtes a acabar o prazo. Promoção!" });
      else if (e === "📶") S.wall.push({ t: "painel", x: 4, w: 3, L: ["  5G INVICTA", "  FIBRA 1GB", "  -50% HOJE", "  VÓS TV"] });
      else S.wall.push({ t: "espelho", x: 4, w: 3 });
      A({ id: "bal", x: 6, y: 9, w: 3, h: 1, hz: 17, dr: w2dCx, c1: "#f3f5f7", c2: "#5d7a96", fd: "painel", ic: ["", "🛍️", "🏷️"], nm: "Caixa", fala: "Cartão ou dinheiro?" });
      w2RegOn(S, 7, 9, [
        [7, 10],
        [7, 8],
        [6, 10],
        [8, 10],
      ]);
      w2Board(S, 5, 3);
      P.sp = [
        [7, 8, 0],
        [2, 1, 3],
        [5, 4, 0],
        [8, 8, 0],
      ];
      P.zn = [4, 3, 6, 8];
      if (feira) {
        S.th = Object.assign({}, S.th, { fl: "cimento", f1: "#a9a49a", f2: "#9e998f" });
        [
          [0, 5, "#d62828"],
          [0, 8, "#f4a261"],
          [6, 5, "#2a9d8f"],
        ].forEach(([x, y, cl]) => {
          A({ x, y, w: 3, h: 1, hz: 13, tp: 34, dr: w2dBanca, c1: cl, ic: e === "🧺" ? ["🧸", "📻", "👢", "🏺"] : ["👕", "👟", "🧢", "🕶️"], nm: "Banca", fala: "É tudo original. Mais ou menos." });
          [x, x + 1, x + 2].forEach((sx) => spot(sx, y + 1, 3));
        });
      } else if (lav) {
        for (let y = 4; y <= 8; y++) {
          A({ x: 0, y, hz: 22, an: true, dr: w2dMaqLav, nm: "Máquina de lavar", fala: "Lava tudo. Até dinheiro." });
          spot(1, y, 1);
        }
        for (let y = 4; y <= 7; y++) A({ x: 9, y, hz: 22, an: true, dr: w2dMaqLav, sec: 1, nm: "Secador", fala: "Quentinho." });
        A({ x: 3, y: 6, w: 2, h: 1, hz: 14, dr: w2dCx, c1: "#e9edf1", c2: "#a7b3c0", ic: ["👕", "👖"], nm: "Mesa de dobrar", fala: "Ninguém dobra lençóis de canto como eu." });
        spot(8, 5, 2);
        spot(8, 6, 2);
      } else if (e === "💍") {
        [
          [0, 4],
          [0, 7],
          [8, 4],
        ].forEach(([x, y]) => {
          A({ x, y, w: 2, h: 2, hz: 18, dr: w2dCx, c1: "rgba(210,235,255,.55)", c2: "#3a2a5e", fd: "vid", ic2: I, ic: I.slice(0, 3), isz: 10, nm: "Expositor", fala: "Filigrana de Gondomar. Ouro do bom." });
          spot(x + 2 > 9 ? x - 1 : x + 2, y, x > 5 ? 2 : 1);
        });
        A({ x: 4, y: 6, w: 2, h: 1, hz: 18, dr: w2dCx, c1: "rgba(210,235,255,.55)", c2: "#3a2a5e", fd: "vid", ic2: I, ic: ["💎", "💍"], nm: "Ilha", fala: "Este anel é para a Wadilla. Mas não lhe digas." });
        spot(4, 7, 3);
        spot(5, 7, 3);
        S.wall.push({ t: "icone", x: 0, w: 1, ic: "📹" });
      } else {
        const alto = e === "📚" ? "#6b4426" : "#e9edf1",
          frente = e === "📚" ? "#4b2e19" : "#a7b3c0";
        [1, 3, 7].forEach((x) => {
          A({ x, y: 4, w: 1, h: 4, hz: e === "📚" ? 34 : 26, dr: w2dPrat, c1: alto, c2: frente, ic: I, it: I, nm: "Prateleira", fala: w2Rnd(["Arrumado pela cor. Quase.", "Leve dois, pague três.", "Isto sai como pãezinhos quentes."]) });
          spot(x - 1, 5, 2);
          spot(x + 1, 6, 1);
        });
        A({ x: 9, y: 4, w: 1, h: 4, hz: 34, dr: w2dPrat, c1: alto, c2: frente, ic: I, it: I, nm: "Estante", fala: "Até ao teto, como deve ser." });
        if (e === "📚") {
          w2Add(S, { x: 0, y: 9, w: 2, h: 1, hz: 9, dr: w2dSofa, c1: "#7b2a35", ac: "deco", nm: "Cadeirão", fala: "Ler aqui é de borla." });
          spot(0, 10, 3);
          spot(1, 10, 3);
        } else {
          A({ x: 0, y: 9, w: 3, h: 1, hz: 14, dr: w2dCx, c1: "#e9edf1", c2: "#a7b3c0", ic: I, isz: 11, nm: "Promoções", fala: "Tudo a metade do preço. Ou do dobro." });
          [0, 1, 2].forEach((x) => spot(x, 10, 3));
        }
      }
      planta(9, 11);
      P.lz = [
        [1, 1],
        [5, 1],
        [8, 1],
        [2, 5],
        [5, 6],
        [8, 6],
        [3, 9],
        [7, 10],
      ];
    } else if (kd === "garagem") {
      /* ===== oficina, stand, praça de táxis ou kartódromo: armazém de peças, gerência envidraçada, receção ===== */
      const kart = e === "🏁",
        stand = e === "🚘";
      w2FZ(S, 0, 0, 2, 2, "cimento", "#8f9298", "#83868c");
      w2WZ(S, 0, 2, "#5f6b78", "");
      w2WV(S, 3, 0, 2);
      w2WH(S, 3, 0, 2, { gap: [2], lb: "PEÇAS" });
      P.mg = w2Of(S, "R", { g: 1, fl: "mosaico", f1: "#d9dde2", f2: "#cfd4da", wl: "#5f6b78", wb: "" });
      A({ x: 0, y: 0, w: 2, h: 1, hz: 34, dr: w2dPrat, c1: "#5f6b78", ic: ["🛞", "🔩", "🔋", "⚙️"], nm: "Estante das peças", fala: "Há de tudo. Só não há o que procuras." });
      A({ x: 0, y: 2, hz: 24, dr: w2dPipa, c1: "#2a5a8a", lb: "ÓLEO", nm: "Bidão", fala: "Não fumes aqui, por favor." });
      w2Trap(S, 1, 2);
      S.wall.push({ t: "ferramentas", x: 3, w: 4 });
      A({ x: 3, y: 0, w: 3, h: 1, hz: 17, dr: w2dCx, c1: "#a43a2a", c2: "#6e2418", ic: ["🔧", "🗜️", "🪛"], fd: "gav", nm: "Bancada", fala: "O torno ainda é do meu avô." });
      A({ x: 6, y: 0, hz: 22, dr: w2dCx, c1: "#3a3f4b", c2: "#262a33", ic: ["💨"], fd: "grelha", nm: "Compressor", fala: "Brrrrr." });
      if (kart) {
        A({ x: 0, y: 4, w: 9, h: 4, st: true, so: false, dr: (xx, o) => w2dPistaFundo(xx, o), ac: "" });
        A({ x: 0, y: 4, w: 9, h: 4, fl: true, an: true, dr: w2dPista2, nm: "Pista", ac: "deco", fala: "Volta mais rápida: 41 segundos. Minha, claro.", at: [[4, 8], [5, 3]] });
        for (let y = 4; y <= 7; y++) for (let x = 0; x <= 8; x++) S.blk[y * S.W + x] = 1;
        S.th.fl = "asfalto";
        S.th.f1 = "#3d4048";
        S.th.f2 = "#393c43";
      } else {
        const cor = e === "🚕" ? ["#f4c20d", "#f4c20d"] : stand ? ["#111827", "#c0392b"] : ["#3a86ff", "#bfc5cc"];
        [1, 7].forEach((x, q) => {
          if (!stand) A({ x: x - 1, y: 4, w: 4, h: 3, st: true, dr: (xx, o) => w2dBaia(xx, o), ac: "" });
          A({ x, y: 4, w: 2, h: 3, dr: w2dCarro, c1: cor[q], lb: e === "🚕" ? "TÁXI" : stand ? "€ 24 900" : "", nm: stand ? "Carro à venda" : "Carro", fala: stand ? "Seminovo. Só andou ao domingo." : "Precisa de óleo. E de um milagre." });
          spot(x === 1 ? 3 : 6, 5, x === 1 ? 1 : 2);
        });
        A({ x: 9, y: 7, w: 1, h: 2, hz: 30, dr: w2dPrat, c1: "#2b2b30", ic: ["🛞"], it: ["🛞", "🛞"], nm: "Pneus", fala: "Pneus em segunda mão. Ou terceira." });
        if (stand) S.th = Object.assign({}, S.th, { fl: "mosaico", f1: "#eef0f3", f2: "#dde2e8" });
      }
      w2WH(S, 8, 0, 3, { gap: [3], g: 1, lb: "RECEÇÃO" });
      w2FZ(S, 0, 8, 3, 11, "mosaico", "#d9dde2", "#cfd4da");
      A({ id: "bal", x: 0, y: 9, w: 3, h: 1, hz: 17, dr: w2dCx, c1: "#e9edf1", c2: "#3a3f4a", fd: "painel", ic: ["", "", "🔑"], nm: "Receção", fala: "Fica pronto amanhã. Ou depois." });
      w2RegOn(S, 1, 9, [
        [1, 10],
        [1, 8],
        [0, 10],
        [2, 10],
      ]);
      w2Add(S, { x: 6, y: 10, w: 3, h: 1, hz: 8, dr: w2dSofa, c1: "#3a3f4b", ac: "deco", nm: "Cadeiras de espera", fala: "Há café de máquina. Mau, mas há." });
      [6, 7, 8].forEach((x) => spot(x, 9, 0));
      A({ x: 9, y: 10, hz: 26, dr: w2dCx, c1: "#3a3f4b", c2: "#262a33", ic: ["☕"], fd: "painel", nm: "Máquina do café", fala: "Café a 50 cêntimos. Sabe a 10." });
      w2Board(S, 3, 10);
      P.sp = kart
        ? [
            [1, 8, 0],
            [4, 2, 3],
            [6, 1, 3],
          ]
        : [
            [1, 8, 0],
            [3, 5, 1],
            [6, 5, 2],
            [4, 1, 3],
          ];
      P.zn = kart ? [3, 1, 6, 2] : [3, 3, 6, 7];
      if (kart) [5, 6, 7, 8].forEach((x) => spot(x, 8, 3));
      P.lz = [
        [1, 1],
        [5, 1],
        [8, 1],
        [2, 5],
        [7, 5],
        [1, 9],
        [7, 9],
      ];
    } else if (kd === "estacao") {
      /* ===== estação, cais, terminal ou teleférico: bilheteira, torniquetes, cais e o veículo a passar ===== */
      const v = e === "🚇" ? "metro" : e === "⛵" ? "barco" : e === "🚡" ? "cabina" : "aviao";
      P.mg = w2Of(S, "L", { wl: "#3e5f86", wb: "", lb: "CHEFIA", g: 1 });
      if (v === "barco") A({ x: 8, y: 0, w: 2, h: S.H, fl: true, an: true, dr: w2dAgua, ac: "" });
      else if (v === "cabina") w2FZ(S, 8, 0, 9, S.H - 1, "relva", "#6aa84f", "#5e9a45");
      else w2FZ(S, 8, 0, 9, S.H - 1, v === "metro" ? "linha" : "asfalto", "#4a4d55", "#45484f");
      for (let y = 0; y < S.H; y++) for (let x = 8; x <= 9; x++) S.blk[y * S.W + x] = 1;
      A({ x: 8, y: 0, w: 2, h: 1, an: true, so: false, tp: 0, zk: 20, dr: w2dVeiculo, v, sd: (c.i * 7) % 22, nm: { metro: "Metro", barco: "Rabelo", cabina: "Cabina", aviao: "Avião de carga" }[v], ac: "deco", fala: { metro: "Próxima paragem: Trindade.", barco: "Seis pontes num passeio. Bom negócio.", cabina: "A vista lá de cima é de outro mundo.", aviao: "Carga para Frankfurt. Ninguém abre as caixas." }[v] });
      A({ x: 7, y: 0, w: 1, h: S.H - 1, st: true, dr: (xx, o) => w2dLinha(xx, Object.assign({}, o, { x: 7.85, vert: 1 })), ac: "" });
      w2FZ(S, 4, 0, 7, 11, "mosaico", "#d3d9e0", "#c0c8d2");
      for (let y = 1; y <= 10; y++) if (y !== 4 && y !== 7) A({ x: 5, y, hz: 16, dr: w2dTorn, nm: "Torniquete", fala: "Valida o bilhete, se faz favor." });
      [1, 4, 7, 10].forEach((y) => spot(7, y, 2));
      [3, 8].forEach((y) => spot(6, y, 2));
      w2Add(S, { x: 6, y: 5, w: 1, h: 1, hz: 8, dr: w2dSofa, c1: "#53687f", ac: "deco", nm: "Banco", fala: "Isto atrasa sempre." });
      A({ id: "bal", x: 1, y: 5, w: 3, h: 1, hz: 17, dr: w2dCx, c1: "#eef1f4", c2: "#263c58", fd: "vid", ic2: ["🎫", "🗺️", "🎫"], nm: "Bilheteira", fala: "Um Andante, se faz favor." });
      w2RegOn(S, 2, 5, [
        [2, 6],
        [2, 4],
        [1, 6],
        [3, 6],
      ]);
      A({ x: 0, y: 8, hz: 28, dr: w2dCx, c1: "#1f4e9c", c2: "#163a75", ic: ["🎫"], fd: "painel", nm: "Máquina dos bilhetes", fala: "Aceita moedas. Às vezes." });
      A({ x: 0, y: 9, hz: 28, dr: w2dCx, c1: "#1f4e9c", c2: "#163a75", ic: ["🎫"], fd: "painel", nm: "Máquina dos bilhetes", fala: "Fora de serviço. Clássico." });
      A({ x: 3, y: 9, hz: 30, dr: w2dCx, c1: "#22313f", c2: "#111", ic: ["🗺️"], fd: "painel", nm: "Mapa da rede", fala: "Da Trindade a todo o lado." });
      w2Trap(S, 0, 3);
      w2Board(S, 3, 3);
      spot(1, 8, 2);
      spot(2, 10, 0);
      P.sp = [
        [2, 4, 0],
        [6, 2, 2],
        [1, 4, 0],
      ];
      P.zn = [0, 3, 4, 4];
      S.wall.push({ t: "painel", x: 4, w: 3 });
      P.lz = [
        [1, 1],
        [5, 1],
        [2, 6],
        [6, 4],
        [6, 8],
        [2, 9],
      ];
    } else if (kd === "gin") {
      /* ===== ginásio, bowling, padel, surf, escalada, clube ou trampolins: balneário, gerência, receção à entrada ===== */
      P.mg = w2Of(S, "R", { g: 1, fl: "mosaico", f1: "#e9edf1", f2: "#dde2e8", wl: "#e8e4dc", wb: "" });
      const pista = e === "🎳",
        campo = e === "🎾" || e === "🐉";
      if (!pista) {
        w2FZ(S, 0, 0, 2, 2, "wc", "#cfe0ee", "#bcd2e4");
        w2WZ(S, 0, 2, "#cfd9e2", "brancos");
        w2WV(S, 3, 0, 2);
        w2WH(S, 3, 0, 2, { gap: [2], lb: "BALNEÁRIO" });
        A({ x: 0, y: 0, w: 3, h: 1, hz: 30, dr: w2dCacifo, nm: "Cacifos", fala: "O 13 está sempre trancado. Ninguém sabe porquê." });
        w2Add(S, { x: 0, y: 2, w: 2, h: 1, hz: 8, dr: w2dCx, c1: "#c8a165", c2: "#9a7444", ac: "deco", nm: "Banco", fala: "Cheira a ténis molhados." });
        w2Trap(S, 2, 1);
      } else w2Trap(S, 2, 10);
      w2FZ(S, 6, 9, 9, 11, "mosaico", "#e9edf1", "#dde2e8");
      A({ id: "bal", x: 7, y: 9, w: 3, h: 1, hz: 17, dr: w2dCx, c1: "#f2f2f2", c2: "#d9653b", fd: "painel", ic: ["🥤", "", "🔑"], nm: "Receção", fala: "Cartão de sócio, se faz favor." });
      w2RegOn(S, 8, 9, [
        [8, 10],
        [8, 8],
        [7, 10],
        [9, 10],
      ]);
      w2Board(S, 6, 11);
      P.sp = [
        [8, 8, 0],
        [4, 4, 0],
        [1, 1, 3],
      ];
      P.zn = [3, 3, 6, 7];
      if (pista) {
        S.th = Object.assign({}, S.th, { fl: "alcatifa", f1: "#1d2a5a", f2: "#1a254f" });
        for (let q = 0; q < 3; q++) {
          A({ x: q * 2, y: 0, w: 2, h: 7, st: true, dr: (xx, o) => w2dPistaB(xx, o), ac: "" });
          for (let y = 0; y < 7; y++) for (let x = q * 2; x < q * 2 + 2; x++) S.blk[y * S.W + x] = 1;
          A({ x: q * 2, y: 7, w: 2, h: 1, hz: 12, dr: w2dCx, c1: "#3a3f4b", c2: "#262a33", ic: ["🎳", "🔵"], nm: "Retorno das bolas", fala: "Strike! Ou quase." });
          spot(q * 2, 8, 3);
          spot(q * 2 + 1, 8, 3);
        }
        S.wall.push({ t: "painel", x: 0, w: 6, L: ["PISTA 1   RUI  187", "PISTA 2   WADI 203", "PISTA 3   BRUNO 99"] });
        P.sp[1] = [6, 4, 1];
        P.zn = [6, 3, 6, 7];
      } else if (campo) {
        A({ x: 3, y: 3, w: 7, h: 5, st: true, dr: (xx, o) => w2dCampo(xx, o, e === "🐉"), ac: "" });
        if (e === "🎾") {
          w2WH(S, 3, 3, 6, { g: 1 });
          w2WH(S, 8, 3, 9, { g: 1, gap: [6] });
          w2WV(S, 3, 3, 7, { g: 1 });
        } else A({ x: 0, y: 6, w: 2, h: 1, hz: 22, dr: w2dCx, c1: "rgba(210,235,255,.5)", c2: "#1d3a8a", fd: "vid", ic2: ["🏆", "🥇", "🏆"], ic: ["🏆", "🏆"], nm: "Vitrine dos troféus", fala: "Somos os maiores da Invicta!" });
        [4, 8].forEach((x) => [4, 6].forEach((y) => spot(x, y, x === 4 ? 2 : 1)));
        spot(0, 8, 0);
        P.sp[1] = [2, 5, 2];
        P.zn = [0, 4, 2, 8];
      } else {
        if (e === "🧗") S.wall.push({ t: "escalada", x: 3, w: 4 });
        else S.wall.push({ t: "espelho", x: 3, w: 4 });
        if (e === "🤸") {
          A({ x: 3, y: 3, w: 4, h: 4, fl: true, an: true, dr: w2dTramp, ac: "deco", nm: "Trampolins", fala: "Mais alto! Mais alto!" });
          for (let q = 0; q < 4; q++) spot(3 + q, 3 + (q % 2) * 2, 3);
        } else if (e === "🧗") {
          A({ x: 3, y: 0, w: 4, h: 2, fl: true, st: true, dr: (xx, o) => w2dTapete(xx, Object.assign({}, o, { c1: "#2a4a8a", c2: "#1d3557" })), ac: "" });
          A({ x: 4, y: 5, w: 2, h: 2, hz: 30, dr: w2dCx, c1: "#8f9aa8", c2: "#6b7686", ic: ["🔴", "🟡", "🟢", "🔵"], nm: "Bloco de boulder", fala: "Agarra no amarelo. Não, no outro amarelo." });
          [3, 4, 5, 6].forEach((x) => spot(x, 1, 3));
        } else {
          A({ x: 3, y: 0, w: 3, h: 1, hz: 18, dr: w2dCx, c1: "#2b2f3a", c2: "#1b1e26", ic: e === "🏄" ? ["🏄", "🏄", "🏄"] : ["🏋️", "🏋️", "🏋️"], nm: e === "🏄" ? "Pranchas" : "Halteres", fala: e === "🏄" ? "Hoje há ondas em Matosinhos." : "Isto pesa mais do que parece." });
          A({ x: 0, y: 5, w: 2, h: 1, hz: 10, dr: w2dCx, c1: "#1b1e26", c2: "#d9653b", ic: e === "🏄" ? ["🩱"] : ["💪"], nm: e === "🏄" ? "Fatos de surf" : "Banco de supino", fala: "Mais uma! Só mais uma!" });
          for (let x = 3; x <= 6; x++) {
            A({ x, y: 4, hz: 16, dr: w2dCx, c1: "#3a3f4b", c2: "#16171d", ic: ["🏃"], isz: 10, nm: "Passadeira", fala: "Corro e não saio do sítio." });
            spot(x, 5, 3);
          }
          A({ x: 1, y: 8, hz: 26, dr: w2dCx, c1: "#c0392b", c2: "#8e1b1b", r: 9, ins: 9, nm: "Saco de boxe", fala: "Pum! Pum!" });
          for (let x = 7; x <= 9; x++) {
            A({ x, y: 5, hz: 18, dr: w2dCx, c1: "#2b2f3a", c2: "#d9653b", ic: ["🚴"], isz: 11, ins: 6, nm: "Bicicleta", fala: "Spinning às sete. Da manhã!" });
            spot(x, 6, 3);
          }
          A({ x: 7, y: 7, w: 2, h: 1, hz: 30, dr: w2dCx, c1: "#3a3f4b", c2: "#1b1e26", ic: ["🏋️", "🏋️"], fd: "grelha", nm: "Máquina de agachamentos", fala: "Hoje é dia de pernas. Outra vez." });
          A({ x: 9, y: 8, hz: 26, dr: w2dCx, c1: "#e9edf1", c2: "#a7b3c0", ic: ["🚰"], nm: "Bebedouro", fala: "Hidratação, campeão!" });
          A({ x: 3, y: 7, w: 3, h: 2, fl: true, st: true, dr: (xx, o) => w2dTapete(xx, Object.assign({}, o, { c1: "#2b2f3a", c2: "#d9653b" })), ac: "" });
          spot(0, 7, 0);
          spot(4, 8, 3);
          spot(2, 9, 1);
        }
      }
      planta(9, 11);
      P.lz = [
        [1, 1],
        [5, 1],
        [8, 1],
        [2, 5],
        [5, 5],
        [8, 5],
        [3, 9],
        [8, 10],
      ];
    } else if (kd === "fora") {
      /* ===== ao ar livre: praia com mar, ou parque de campismo e trilhos com árvores; receção numa casota ===== */
      const praia = e === "⛱️";
      P.mg = w2Of(S, "L", { wl: "#8a6a44", wb: "madeira", fl: "madeira", f1: "#a0714a", f2: "#8c5f3d", lb: "RECEÇÃO", c: "#8a5a32" });
      if (praia) {
        A({ x: 3, y: 0, w: 7, h: 2, fl: true, an: true, dr: w2dAgua, ac: "deco", nm: "Mar", fala: "A água está a 15 graus. Fresquinha!" });
        for (let y = 0; y < 2; y++) for (let x = 3; x <= 9; x++) S.blk[y * S.W + x] = 1;
        S.wall.push({ t: "janela", x: 3, w: 7 });
      }
      A({ id: "bal", x: 0, y: 4, w: 3, h: 1, hz: 17, dr: w2dCx, c1: "#d9b48a", c2: "#8a5a32", fd: "painel", ic: praia ? ["🧊", "", "🍹"] : ["🗺️", "", "🔥"], nm: "Balcão", fala: praia ? "Um sumo natural e um gelado?" : "Mapa dos trilhos é de borla." });
      w2RegOn(S, 1, 4, [
        [1, 5],
        [1, 3],
        [0, 5],
        [2, 5],
      ]);
      w2Trap(S, 0, 3);
      w2Board(S, 3, 4);
      P.sp = [
        [1, 3, 0],
        [6, 4, 0],
      ];
      P.zn = [0, 3, 2, 3];
      if (praia) {
        [
          [4, 4],
          [7, 4],
          [1, 7],
          [5, 7],
          [8, 8],
        ].forEach(([x, y], q) => {
          A({ x, y, hz: 30, tp: 10, dr: w2dSol, c1: ["#e63946", "#3a86ff", "#f4a261", "#2a9d8f", "#9b5de5"][q], nm: "Chapéu de sol", fala: "Protetor fator 50, pelo menos." });
          spot(x + 1, y, 1);
        });
        A({ x: 9, y: 3, hz: 34, dr: w2dCx, c1: "#e63946", c2: "#fff", ic: ["🛟"], nm: "Cadeira do nadador-salvador", fala: "Bandeira amarela. Cuidado." });
      } else {
        A({ x: 4, y: 4, w: 2, h: 2, hz: 20, dr: w2dTenda, c1: "#e67e22", nm: "Tenda", fala: "Dormir aqui? Só com bom tempo." });
        A({ x: 7, y: 6, w: 2, h: 2, hz: 20, dr: w2dTenda, c1: "#2a9d8f", nm: "Tenda", fala: "Cheira a pinheiro e a fumo." });
        A({ x: 2, y: 8, so: true, an: true, dr: w2dFogo, nm: "Fogueira", fala: "Alguém trouxe os marshmallows?" });
        [
          [1, 8, 2],
          [3, 8, 1],
          [2, 9, 3],
        ].forEach(([x, y, d]) => w2Spot(S, x, y, d, true));
        A({ x: 6, y: 9, w: 2, h: 1, hz: 12, dr: w2dMesaL, c1: "#8a5a32", c2: "#5b3a1e", ic: ["🧺", "🍞"], nm: "Mesa de piquenique", fala: "Bifanas e broa. Piquenique à séria." });
        spot(6, 10, 3);
        spot(7, 10, 3);
        [
          [9, 3],
          [3, 0],
          [6, 0],
          [9, 0],
          [0, 9],
          [9, 10],
        ].forEach(([x, y]) => A({ x, y, hz: 30, tp: 18, dr: w2dArv, nm: "Árvore", fala: "Isto é que é ar puro." }));
        A({ x: 4, y: 1, w: 2, h: 1, hz: 22, dr: w2dCarro, c1: "#e8e2d4", nm: "Caravana", fala: "A caravana do tio Zé. Tem tudo." });
      }
      P.lz = [];
    } else {
      /* ===== banco, hotel, museu, estúdio, queimódromo, feira medieval, zoo e escritórios ===== */
      if (e === "🏦") {
        P.mg = w2Of(S, "L", { g: 1 });
        w2FZ(S, 3, 0, 6, 2, "mosaico", "#7a7f88", "#6f747c");
        w2WZ(S, 3, 6, "#5a606b", "");
        w2WV(S, 7, 0, 2, { hz: 26, c: "#6b7280" });
        w2WH(S, 3, 3, 6, { hz: 26, c: "#6b7280" });
        for (let y = 0; y < 3; y++) for (let x = 3; x <= 6; x++) S.blk[y * S.W + x] = 1;
        [3, 4, 5, 6].forEach((x, q) => A({ x, y: q % 2 ? 1 : 0, st: true, dr: w2dOuro, ac: "" }));
        A({ x: 3, y: 2, w: 4, h: 1, so: false, tp: 34, zk: 0.1, dr: w2dCofreF, ac: "deco", at: [[4, 3], [5, 3]], nm: "Cofre-forte", fala: "Atrás desta porta está o golpe da vida." });
        w2FZ(S, 7, 0, 9, 2, "alcatifa", "#2a3a5a", "#26354f");
        w2WZ(S, 7, 9, "#6b5a3e", "madeira");
        w2WH(S, 3, 7, 9, { gap: [8], g: 1, lb: "CRÉDITO" });
        A({ x: 8, y: 0, w: 2, h: 1, hz: 14, dr: w2dSecr, ic: "📈", nm: "Gestor de conta", fala: "Um crédito à habitação? Com estes juros?" });
        w2Trap(S, 9, 2);
        A({ id: "bal", x: 0, y: 6, w: 7, h: 1, hz: 17, dr: w2dCx, c1: "#e9e3d6", c2: "#5a4a32", fd: "vid", ic2: ["💶", "📄", "🖋️"], nm: "Balcão dos caixas", fala: "Próximo! Senha 47!" });
        w2RegOn(S, 1, 6, [
          [1, 7],
          [1, 5],
          [0, 7],
          [2, 7],
        ]);
        [3, 5].forEach((x) => A({ x, y: 6, hz: 10, oz: 17, tp: 30, so: false, zk: 0.35, dr: w2dCx, c1: "rgba(200,230,255,.5)", c2: "rgba(170,210,240,.5)", nm: "Guiché", fala: "Fechado para almoço.", ins: 6 }));
        A({ x: 1, y: 8, w: 3, h: 1, so: false, st: true, dr: w2dCorda, nm: "Fila", ac: "" });
        A({ x: 9, y: 5, hz: 30, dr: w2dCx, c1: "#3a3f4b", c2: "#1b1e26", ic: ["🏧"], fd: "painel", nm: "Multibanco", fala: "Levanta-se aqui o que se depositou lá em baixo." });
        w2Add(S, { x: 6, y: 10, w: 3, h: 1, hz: 9, dr: w2dSofa, c1: "#4b2e19", ac: "deco", nm: "Sofá", fala: "À espera da vez." });
        [6, 7, 8].forEach((x) => w2Spot(S, x, 9, 0, false));
        [1, 2, 3].forEach((x) => spot(x, 9, 3));
        w2Board(S, 8, 4);
        P.sp = [
          [1, 5, 0],
          [3, 5, 0],
          [5, 5, 0],
          [8, 1, 3],
        ];
        P.zn = [0, 3, 6, 5];
        P.sg = [3, 10];
      } else if (e === "🏨") {
        P.mg = w2Of(S, "L", {});
        S.wall.push({ t: "elevador", x: 4, w: 1 });
        S.wall.push({ t: "elevador", x: 5, w: 1 });
        w2FZ(S, 7, 0, 9, 3, "madeira", "#6b4426", "#5e3b21");
        w2WZ(S, 7, 9, "#3a2a1e", "madeira");
        A({ x: 7, y: 1, w: 3, h: 1, hz: 17, dr: w2dCx, c1: "#2a1d12", c2: "#4b2e19", fd: "painel", ic: ["🍸", "🥃", "🍾"], nm: "Bar do hotel", fala: "Um Porto tónico, para abrir o apetite." });
        S.wall.push({ t: "prateleira", x: 7, w: 3, gar: 1 });
        [7, 8, 9].forEach((x) => cad(x, 2, 3, "#8e1b3a"));
        A({ id: "bal", x: 0, y: 5, w: 3, h: 1, hz: 17, dr: w2dCx, c1: "#2a1d12", c2: "#6b4426", fd: "painel", ic: ["🛎️", "", "🔑"], nm: "Receção", fala: "Tem reserva em nome de quem?" });
        w2RegOn(S, 1, 5, [
          [1, 6],
          [1, 4],
          [0, 6],
          [2, 6],
        ]);
        A({ x: 0, y: 3, w: 2, h: 1, hz: 30, dr: w2dPrat, c1: "#4b2e19", ic: ["🔑", "🗝️"], nm: "Chaves", fala: "Suite 101: a do costume." });
        A({ x: 3, y: 6, w: 4, h: 4, st: true, dr: (xx, o) => w2dTapete(xx, Object.assign({}, o, { c1: "#8e1b3a", c2: "#e2b84a" })), ac: "" });
        w2Add(S, { x: 3, y: 7, w: 1, h: 2, hz: 9, dr: w2dSofa, c1: "#e9e3d6", ac: "deco", nm: "Sofá", fala: "Veludo verdadeiro. Não te sentes com as calças sujas." });
        w2Add(S, { x: 6, y: 7, w: 1, h: 2, hz: 9, dr: w2dSofa, c1: "#e9e3d6", ac: "deco", nm: "Sofá", fala: "Aqui faz-se negócio de fato e gravata." });
        A({ x: 4, y: 7, w: 2, h: 2, hz: 10, dr: w2dMesaL, c1: "#2a1d12", ic: ["🍵", "📰"], nm: "Mesa de centro", fala: "Revistas de 2009." });
        [7, 8].forEach((y) => {
          spot(3, y - 1, 3);
          spot(6, y + 2, 0);
        });
        A({ x: 8, y: 6, w: 1, h: 1, hz: 20, dr: w2dCx, c1: "#c8a165", c2: "#8a6a44", ic: ["🧳"], nm: "Carrinho das malas", fala: "Isto não é meu. Juro." });
        w2Trap(S, 2, 4);
        w2Board(S, 9, 4);
        planta(9, 10, true);
        planta(0, 10, true);
        spot(4, 1, 3);
        spot(5, 1, 3);
        P.sp = [
          [1, 4, 0],
          [8, 0, 0],
          [0, 4, 0],
        ];
        P.zn = [0, 4, 2, 4];
      } else if (e === "🖼️") {
        P.mg = w2Of(S, "R", {});
        w2WV(S, 5, 4, 8, { gap: [6], c: "#f4f1ea", hz: 26 });
        w2WH(S, 4, 0, 3, { c: "#f4f1ea", hz: 26, dc: "quadros", gap: [2] });
        S.wall.push({ t: "quadro", x: 0, w: 1, ic: "🖼️", c: "#c8a165" });
        S.wall.push({ t: "quadro", x: 2, w: 1, ic: "🌅", c: "#c8a165" });
        S.wall.push({ t: "quadro", x: 4, w: 1, ic: "🏰", c: "#c8a165" });
        [
          [1, 1, "🏺"],
          [5, 1, "🗿"],
          [1, 6, "🗽"],
          [7, 6, "🏺"],
          [2, 9, "🗿"],
        ].forEach(([x, y, ic]) => {
          A({ x, y, hz: 20, dr: w2dCx, c1: "#f4f1ea", c2: "#d8d2c4", ic: [ic], isz: 16, icy: -6, ins: 7, nm: "Peça do museu", fala: "Isto vale mais do que a minha casa." });
          spot(x, y + 1, 3);
        });
        A({ x: 6, y: 9, w: 2, h: 1, so: false, st: true, dr: w2dCorda, nm: "", ac: "" });
        A({ id: "bal", x: 7, y: 9, w: 3, h: 1, hz: 17, dr: w2dCx, c1: "#f4f1ea", c2: "#6b4a2b", fd: "painel", ic: ["🎟️", "", "📖"], nm: "Bilheteira", fala: "Bilhete normal ou com guia?" });
        w2RegOn(S, 8, 9, [
          [8, 10],
          [8, 8],
          [7, 10],
          [9, 10],
        ]);
        w2Trap(S, 3, 3);
        w2Board(S, 6, 3);
        P.sp = [
          [8, 8, 0],
          [3, 6, 3],
          [6, 6, 1],
        ];
        P.zn = [6, 4, 9, 7];
      } else if (e === "🎬") {
        P.mg = w2Of(S, "R", {});
        w2FZ(S, 0, 0, 2, 2, "madeira", "#a0714a", "#8c5f3d");
        w2WZ(S, 0, 2, "#f4e7d2", "");
        w2WV(S, 3, 0, 2);
        w2WH(S, 3, 0, 2, { gap: [2], lb: "CAMARIM" });
        A({ x: 0, y: 0, w: 2, h: 1, hz: 16, dr: w2dCx, c1: "#f4f1ea", c2: "#c8a165", ic: ["💄", "🪞"], nm: "Espelho do camarim", fala: "Mais pó de arroz!" });
        w2Trap(S, 0, 2);
        A({ x: 3, y: 0, w: 4, h: 3, fl: true, st: true, dr: w2dPlat, c1: "#6b4426", nm: "Cenário", ac: "" });
        S.wall.push({ t: "janela", x: 3, w: 4 });
        w2Add(S, { x: 3, y: 1, w: 2, h: 1, hz: 9, dr: w2dSofa, c1: "#e9c46a", ac: "deco", nm: "Sofá do cenário", fala: "Novela das nove, cena 42." });
        A({ x: 5, y: 1, hz: 10, dr: w2dMesa, ic: "☕", c1: "#4b2e19", nm: "Mesa do cenário", fala: "O café é de plástico." });
        [
          [3, 5],
          [6, 5],
        ].forEach(([x, y]) => A({ x, y, hz: 24, dr: w2dCx, c1: "#1b1e26", c2: "#111", ic: ["🎥"], isz: 16, icy: -6, nm: "Câmara", fala: "Luz, câmara... ação!" }));
        A({ x: 1, y: 5, hz: 30, dr: w2dCx, c1: "#3a3f4b", c2: "#262a33", ic: ["💡"], r: 8, ins: 8, nm: "Projetor", fala: "Cuidado que queima." });
        A({ x: 8, y: 5, hz: 30, dr: w2dCx, c1: "#3a3f4b", c2: "#262a33", ic: ["💡"], r: 8, ins: 8, nm: "Projetor", fala: "Mais luz na cara do galã." });
        A({ x: 4, y: 7, hz: 14, dr: w2dCx, c1: "#c0392b", c2: "#8e1b1b", ic: ["🎬"], nm: "Cadeira do realizador", fala: "Corta! Outra vez!" });
        A({ id: "bal", x: 0, y: 9, w: 3, h: 1, hz: 17, dr: w2dCx, c1: "#e9e3d6", c2: "#3a3f4a", fd: "painel", ic: ["📋", "", "🎟️"], nm: "Produção", fala: "Os figurantes almoçam às duas." });
        w2RegOn(S, 1, 9, [
          [1, 10],
          [1, 8],
          [0, 10],
          [2, 10],
        ]);
        w2Board(S, 8, 9);
        [4, 5].forEach((x) => spot(x, 4, 0));
        spot(5, 7, 1);
        spot(7, 7, 2);
        P.sp = [
          [1, 8, 0],
          [4, 2, 0],
          [5, 6, 3],
        ];
        P.zn = [2, 4, 7, 7];
      } else if (e === "🏰") {
        P.mg = w2Of(S, "L", { wl: "#6b5a48", wb: "tijolo", lb: "TESOURARIA" });
        A({ x: 4, y: 0, w: 4, h: 2, fl: true, st: true, dr: w2dPlat, c1: "#7a5230", nm: "Estrado", ac: "" });
        A({ x: 5, y: 0, w: 2, h: 1, hz: 30, dr: w2dCx, c1: "#c9a227", c2: "#8a6a1e", ic: ["👑"], isz: 16, nm: "Trono", fala: "Aqui senta-se o rei da Invicta. Eu." });
        S.wall.push({ t: "icone", x: 4, w: 1, ic: "🛡️" });
        S.wall.push({ t: "icone", x: 7, w: 1, ic: "🛡️" });
        mesaL(1, 5, 4, false, ["🍖", "🍷"], true, true, "#7a5230");
        mesaL(6, 8, 3, false, ["🍗", "🍺"], true, true, "#7a5230");
        A({ x: 9, y: 3, hz: 28, dr: w2dCx, c1: "#8a8f99", c2: "#5a606b", ic: ["🛡️"], isz: 15, icy: -6, nm: "Armadura", fala: "Há alguém lá dentro? Olá?" });
        A({ x: 0, y: 9, hz: 18, dr: w2dCx, c1: "#6b4426", c2: "#4b2e19", ic: ["⚔️"], nm: "Armeiro", fala: "Espadas de cartão. Quase todas." });
        A({ id: "bal", x: 7, y: 3, w: 2, h: 1, hz: 17, dr: w2dCx, c1: "#8a6a44", c2: "#5b3a1e", fd: "painel", ic: ["🍺", "🪙"], nm: "Taberna", fala: "Hidromel, meu senhor?" });
        w2RegOn(S, 8, 3, [
          [8, 4],
          [8, 2],
          [7, 4],
        ]);
        w2Trap(S, 3, 3);
        w2Board(S, 9, 6);
        P.sp = [
          [8, 2, 0],
          [5, 1, 0],
          [3, 7, 3],
        ];
        P.zn = [3, 3, 6, 3];
      } else if (e === "🦁") {
        P.mg = w2Of(S, "R", { wl: "#5d8a3e", wb: "", fl: "madeira", f1: "#a0714a", f2: "#8c5f3d", lb: "VETERINÁRIO" });
        S.th = Object.assign({}, S.th, { fl: "pedra", f1: "#c9b48a", f2: "#bfa97e" });
        w2FZ(S, 0, 0, 6, 5, "relva", "#7aa74e", "#6e9a45");
        w2WZ(S, 0, 6, "#8fb9d9", "");
        A({ x: 0, y: 0, w: 7, h: 6, st: true, dr: (xx, o) => w2dGrade(xx, o), ac: "" });
        for (let y = 0; y < 6; y++) for (let x = 0; x <= 6; x++) S.blk[y * S.W + x] = 1;
        A({ x: 1, y: 1, w: 2, h: 2, so: false, tp: 8, dr: (xx, o) => w2Em(xx, "🦁", w2X(o.x) + 32, w2Y(o.y) + 30, 30), nm: "Leão", ac: "deco", fala: "Não lhe dês de comer. Nem a mão.", at: [[2, 6]] });
        A({ x: 4, y: 1, w: 2, h: 2, so: false, tp: 20, dr: (xx, o) => w2Em(xx, "🦒", w2X(o.x) + 32, w2Y(o.y) + 22, 34), nm: "Girafa", ac: "deco", fala: "Pescoço de girafa. Literalmente.", at: [[5, 6]] });
        A({ x: 2, y: 4, hz: 12, dr: w2dCx, c1: "#7d7468", c2: "#5a5248", r: 9, nm: "Rocha", fala: "A rocha preferida do leão.", at: [[2, 6], [3, 6]] });
        [1, 2, 3, 4, 5].forEach((x) => spot(x, 6, 3));
        A({ id: "bal", x: 7, y: 9, w: 3, h: 1, hz: 17, dr: w2dCx, c1: "#f4a261", c2: "#8a5a32", fd: "painel", ic: ["🧸", "", "🎟️"], nm: "Lojinha", fala: "Um peluche para a Wadilla?" });
        w2RegOn(S, 8, 9, [
          [8, 10],
          [8, 8],
          [7, 10],
          [9, 10],
        ]);
        w2Trap(S, 9, 4);
        w2Board(S, 7, 4);
        P.sp = [
          [8, 8, 0],
          [3, 7, 3],
        ];
        P.zn = [7, 5, 9, 7];
        spot(1, 9, 0);
        spot(2, 10, 0);
      } else if (e === "🎓") {
        P.mg = w2Of(S, "R", { wl: "#9aa3ad", wb: "", fl: "cimento", f1: "#a9a49a", f2: "#9e998f", lb: "CONTENTOR" });
        A({ x: 1, y: 0, w: 5, h: 2, fl: true, st: true, dr: w2dPlat, c1: "#2a2a33", nm: "Palco", ac: "" });
        A({ x: 1, y: 0, hz: 30, dr: w2dCx, c1: "#16161c", c2: "#0d0d12", ic: ["🔊"], fd: "grelha", nm: "Coluna", fala: "Hoje é noite de Queima!" });
        A({ x: 5, y: 0, hz: 30, dr: w2dCx, c1: "#16161c", c2: "#0d0d12", ic: ["🔊"], fd: "grelha", nm: "Coluna", fala: "Bebe, bebe, bebe!" });
        A({ x: 3, y: 0, hz: 14, dr: w2dCx, c1: "#2a2a33", c2: "#16161c", ic: ["🥁"], isz: 16, nm: "Bateria", fala: "Tum-tss, tum-tss." });
        S.wall.push({ t: "neon", x: 1, w: 5, s: "QUEIMA", c: "#ffd34d" });
        A({ x: 0, y: 5, w: 3, h: 1, hz: 13, tp: 34, dr: w2dBanca, c1: "#e63946", ic: ["🍺", "🍺", "🌭"], nm: "Barraca", fala: "Duas finas e um cachorro!" });
        A({ id: "bal", x: 7, y: 6, w: 3, h: 1, hz: 13, tp: 34, dr: w2dBanca, c1: "#1d3557", ic: ["🍺", "", "🍟"], nm: "Barraca da tuna", fala: "Bebe, bebe, bebe!" });
        w2RegOn(
          S,
          8,
          6,
          [
            [8, 7],
            [8, 5],
            [7, 7],
          ],
          13,
        );
        [0, 1, 2].forEach((x) => spot(x, 6, 3));
        for (let q = 0; q < 8; q++) spot(1 + (q % 4), 3 + Math.floor(q / 4), 3);
        w2Trap(S, 9, 3);
        w2Board(S, 6, 4);
        P.sp = [
          [8, 5, 0],
          [3, 1, 0],
        ];
        P.zn = [7, 4, 9, 5];
      } else {
        P.mg = w2Of(S, "R", { g: 1 });
        w2Add(S, { x: 0, y: 7, w: 3, h: 1, hz: 9, dr: w2dSofa, c1: "#7b2a35", ac: "deco", nm: "Sofá", fala: "Confortável demais para quem está de serviço." });
        [0, 1, 2].forEach((x) => w2Spot(S, x, 6, 0, false));
        A({ id: "bal", x: 0, y: 3, w: 3, h: 1, hz: 17, dr: w2dCx, c1: "#cdb898", c2: "#6b4a2b", fd: "painel", ic: ["📁", "", "☎️"], nm: "Receção", fala: "Tem marcação?" });
        w2RegOn(S, 1, 3, [
          [1, 4],
          [1, 2],
          [0, 4],
          [2, 4],
        ]);
        w2Trap(S, 0, 1);
        w2Board(S, 3, 1);
        [
          [4, 4],
          [4, 7],
        ].forEach(([x, y]) => {
          A({ x, y, w: 2, h: 1, hz: 14, dr: w2dSecr, ic: "📊", nm: "Secretária", fala: "Relatórios até ao teto." });
          cad(x, y - 1, 0, "#2b2f3a");
          cad(x + 1, y - 1, 0, "#2b2f3a");
        });
        A({ x: 8, y: 6, w: 2, h: 2, hz: 12, dr: w2dMesaL, c1: "#2a1d12", ic: ["☕", "📄"], nm: "Mesa de reuniões", fala: "Reunião às dez. Outra vez." });
        A({ x: 9, y: 9, hz: 28, dr: w2dCx, c1: "#e9edf1", c2: "#a7b3c0", ic: ["🚰"], nm: "Garrafão de água", fala: "Aqui é que se sabem as novidades." });
        [7, 9].forEach((y) => spot(7, y, 1));
        P.sp = [
          [1, 2, 0],
          [4, 3, 0],
          [5, 6, 0],
        ];
        P.zn = [0, 1, 2, 2];
      }
      if (!S.objs.some((o) => o.dr === w2dPlanta)) planta(9, 11, true);
      P.lz = [
        [1, 1],
        [5, 1],
        [8, 1],
        [2, 6],
        [7, 6],
        [2, 9],
        [7, 9],
      ];
    }
    return P;
  }
  function w2dArco(x, o) {
    const X = w2X(o.x),
      Y = w2Y(o.y),
      w = o.w * W2T;
    const g = x.createLinearGradient(0, Y + 6, 0, Y + 26);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(0.5, "rgba(0,0,0,.22)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g;
    x.fillRect(X, Y + 6, w, 20);
    x.fillStyle = "rgba(255,230,190,.06)";
    x.fillRect(X, Y + 15, w, 2);
  }
  function w2dBaia(x, o) {
    const X = w2X(o.x) + 3,
      Y = w2Y(o.y) + 3,
      w = o.w * W2T - 6,
      h = o.h * W2T - 6;
    x.fillStyle = "rgba(0,0,0,.08)";
    x.fillRect(X, Y, w, h);
    x.setLineDash([6, 4]);
    x.strokeStyle = "#f4c20d";
    x.lineWidth = 2;
    x.strokeRect(X, Y, w, h);
    x.setLineDash([]);
    x.fillStyle = "#5a606b";
    [
      [X + 18, Y + 4],
      [X + w - 22, Y + 4],
      [X + 18, Y + h - 10],
      [X + w - 22, Y + h - 10],
    ].forEach(([a, b]) => x.fillRect(a, b, 4, 6));
  }
  function w2dPistaFundo(x, o) {
    x.fillStyle = "#2f3a2a";
    x.fillRect(w2X(o.x), w2Y(o.y), o.w * W2T, o.h * W2T);
  }
  function w2dGrade(x, o) {
    const X = w2X(o.x),
      Y = w2Y(o.y),
      w = o.w * W2T,
      h = o.h * W2T;
    x.strokeStyle = "#5b4636";
    x.lineWidth = 2.5;
    x.strokeRect(X + 2, Y + 2, w - 4, h - 4);
    x.fillStyle = "#5b4636";
    for (let q = 0; q < w; q += 10) x.fillRect(X + q, Y + h - 8, 2, 8);
    for (let q = 0; q < h; q += 10) x.fillRect(X + w - 8, Y + q, 8, 2);
    x.fillStyle = "rgba(90,70,40,.25)";
    x.fillRect(X + 4, Y + h - 14, w - 8, 8);
  }
  function w2dMaqLav(x, o, t) {
    const X = w2X(o.x) + 4,
      Y = w2Y(o.y) + 6;
    w2Box(x, X, Y, 24, 18, o.hz, "#f2f4f7", "#d5dbe3", 3);
    const fy = Y + 18 - o.hz,
      cx = X + 12,
      cy = fy + o.hz / 2 + 1;
    x.fillStyle = "#9aa3ad";
    x.beginPath();
    x.arc(cx, cy, 8, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = o.sec ? "#f4a261" : "#5fa8ff";
    x.beginPath();
    x.arc(cx, cy, 6, 0, Math.PI * 2);
    x.fill();
    const a = t * (o.sec ? 4 : 7) + o.y;
    x.fillStyle = "rgba(255,255,255,.7)";
    for (let q = 0; q < 3; q++) {
      x.beginPath();
      x.arc(cx + Math.cos(a + q * 2.1) * 3.5, cy + Math.sin(a + q * 2.1) * 3.5, 1.4, 0, Math.PI * 2);
      x.fill();
    }
  }
