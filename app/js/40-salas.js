  /* ================= Invicta 16.0: mundo 2D — salas dos negócios e caves ================= */
  /* Cada negócio tem uma sala desenhada pelo tipo (café, tasca, bar, loja, caves de vinho, oficina, estação, ginásio, escritório).
     O pessoal das cartas que tens está ao balcão, o gerente à secretária, os clientes entram e saem.
     A caixa registadora recolhe o rendimento, o cofre lava dinheiro e o alçapão desce à cave.
     Na cave estão as máquinas da operação, a mercadoria, a carrinha e os túneis. */
  function w2Kind(c) {
    const e = c.lk.em,
      n = c.nm;
    if (/^Caf[eé]/.test(n) || ["☕", "🥪", "🥐", "🥮", "🍰", "🎷", "🍵", "🥖", "🍪", "🫙", "🧀", "🍫"].includes(e)) return "cafe";
    if (["🥩", "🐟", "🦞", "🍖", "🍔", "🌭", "🥙", "🥞", "🍺"].includes(e)) return "rest";
    if (["🪩", "🍸", "🎸", "🎼", "🎰"].includes(e)) return "bar";
    if (e === "🍷") return "vinho";
    if (["🛍️", "🛒", "💍", "📚", "🧺", "📶", "⛽"].includes(e)) return "loja";
    if (["🚕", "🚘", "🏁"].includes(e)) return "garagem";
    if (["🚇", "✈️", "⛵", "🚡"].includes(e)) return "estacao";
    if (["💪", "🤸", "🎳", "🎾", "🏄", "🧗", "🐉"].includes(e)) return "gin";
    if (["⛺", "🌲", "⛱️"].includes(e)) return "fora";
    return "escr";
  }
  function w2Theme(k, c) {
    const T = {
      cafe: { fl: "xadrez", f1: "#efe4cf", f2: "#8a5a3c", wl: "#c98b5b", wb: "#7a4b32", dark: 0.1 },
      rest: { fl: "madeira", f1: "#a0714a", f2: "#8c5f3d", wl: "#f2ead8", wb: "azul", dark: 0.14 },
      bar: { fl: "escuro", f1: "#2a2340", f2: "#211b34", wl: "#2e2346", wb: "#1a1228", dark: 0.46 },
      vinho: { fl: "pedra", f1: "#6c5b4c", f2: "#5d4e41", wl: "#6b4434", wb: "tijolo", dark: 0.4 },
      loja: { fl: "mosaico", f1: "#eef0f3", f2: "#dde2e8", wl: "#dfe7ee", wb: "#9fb2c4", dark: 0.04 },
      garagem: { fl: "cimento", f1: "#8f9298", f2: "#83868c", wl: "#5f6b78", wb: "#e0b028", dark: 0.16 },
      estacao: { fl: "mosaico", f1: "#d3d9e0", f2: "#c0c8d2", wl: "#3e5f86", wb: "#263c58", dark: 0.06 },
      gin: { fl: "borracha", f1: "#3b404b", f2: "#353a44", wl: "#e8e4dc", wb: "#d9653b", dark: 0.08 },
      escr: { fl: "alcatifa", f1: "#7b2a35", f2: "#702631", wl: "#efe6d6", wb: "#b89566", dark: 0.08 },
      fora: { fl: c.lk.em === "⛱️" ? "areia" : "relva", f1: c.lk.em === "⛱️" ? "#ecd9a8" : "#6aa84f", f2: c.lk.em === "⛱️" ? "#e2cc94" : "#5e9a45", wl: "#8fb9d9", wb: "#5d8a3e", dark: 0.04 },
      cave: { fl: "pedra", f1: "#4d4a47", f2: "#45423f", wl: "#5a3d30", wb: "tijolo", dark: 0.56 },
    };
    if (k === "escr" && c.lk.em === "🏦") return Object.assign({}, T.escr, { f1: "#d9d2c3", f2: "#cfc7b6", fl: "mosaico", wl: "#e9e3d6", wb: "#7d6a4a" });
    if (k === "escr" && c.lk.em === "🖼️") return Object.assign({}, T.escr, { fl: "madeira", f1: "#b08a5e", f2: "#a07c52", wl: "#f4f1ea", wb: "" });
    if (k === "escr" && c.lk.em === "🏰") return Object.assign({}, T.escr, { fl: "pedra", f1: "#7d7468", f2: "#706759", wl: "#8a7a64", wb: "tijolo", dark: 0.3 });
    if (k === "escr" && c.lk.em === "🎓") return Object.assign({}, T.escr, { fl: "relva", f1: "#6aa84f", f2: "#5e9a45", wl: "#1d3557", wb: "#e63946", dark: 0.12 });
    return T[k] || T.escr;
  }
  function w2Noite() {
    const h = new Date().getHours();
    return h >= 20 || h < 7;
  }
  function w2New(k, c, H) {
    const S = { k, i: c.i, c, W: 10, H: H || 11, objs: [], ch: [], wall: [], lz: [], lamps: [], sp: [], door: null, nt: w2Noite(), fz: [], wz: [] };
    S.LW = W2B * 2 + S.W * W2T;
    S.LH = W2WT + S.H * W2T + W2BB;
    S.blk = new Uint8Array(S.W * S.H);
    S.eh = new Uint8Array(S.W * (S.H + 1));
    S.ev = new Uint8Array((S.W + 1) * S.H);
    return S;
  }
  function w2Add(S, o) {
    o = Object.assign({ w: 1, h: 1, hz: 0 }, o);
    if (o.so == null) o.so = !o.fl && !o.st;
    if (o.so)
      for (let y = o.y; y < o.y + o.h; y++)
        for (let x = o.x; x < o.x + o.w; x++) if (x >= 0 && y >= 0 && x < S.W && y < S.H) S.blk[y * S.W + x] = 1;
    S.objs.push(o);
    return o;
  }
  function w2Spot(S, x, y, d, sit) {
    if (w2Ok(S, x, y)) S.sp.push({ x, y, d: d || 0, sit: !!sit, u: null });
  }
  function w2Lamp(S, tx, ty, r, col) {
    const x = w2X(tx) + 16,
      y = w2Y(ty) + 6;
    S.lz.push({ x, y: y + 10, r: r || 90 });
    S.lamps.push({ x, y, c: col || "255,214,140" });
  }
  /* ---------- objetos: desenho ---------- */
  function w2dCx(x, o) {
    const ins = o.ins != null ? o.ins : 3,
      X = w2X(o.x) + ins,
      Y = w2Y(o.y) + ins - (o.oz || 0),
      w = o.w * W2T - ins * 2,
      h = o.h * W2T - ins * 2 - (o.dp || 0),
      hz = o.hz;
    w2Box(x, X, Y, w, h, hz, o.c1 || "#8a6a4a", o.c2 || "#6a4a32", o.r);
    const fy = Y + h - hz,
      fw = w;
    if (o.fd === "gav") {
      x.strokeStyle = "rgba(0,0,0,.28)";
      x.lineWidth = 1;
      const n = Math.max(1, Math.round(fw / 22));
      for (let q = 1; q < n; q++) {
        x.beginPath();
        x.moveTo(X + (q * fw) / n, fy + 3);
        x.lineTo(X + (q * fw) / n, fy + hz - 2);
        x.stroke();
      }
      x.fillStyle = "rgba(255,255,255,.35)";
      for (let q = 0; q < n; q++) x.fillRect(X + ((q + 0.5) * fw) / n - 3, fy + hz * 0.45, 6, 1.5);
    } else if (o.fd === "vid") {
      x.fillStyle = "rgba(190,225,255,.32)";
      x.fillRect(X + 3, fy + 2, fw - 6, hz - 4);
      x.fillStyle = "rgba(255,255,255,.4)";
      x.fillRect(X + 4, fy + 3, 2, hz - 6);
      if (o.ic2) {
        const n = Math.max(1, Math.floor((fw - 6) / 12));
        for (let q = 0; q < n; q++) w2Em(x, o.ic2[q % o.ic2.length], X + 9 + q * ((fw - 12) / n), fy + hz / 2 + 0.5, Math.min(10, hz - 4));
      }
    } else if (o.fd === "porta") {
      x.fillStyle = "rgba(0,0,0,.18)";
      x.fillRect(X + 2, fy + 2, fw - 4, hz - 4);
      x.fillStyle = "#d8dde3";
      x.fillRect(X + fw - 7, fy + 4, 2, hz - 8);
    } else if (o.fd === "grelha") {
      x.fillStyle = "rgba(0,0,0,.35)";
      for (let q = 0; q < 4; q++) x.fillRect(X + 4, fy + 3 + q * ((hz - 4) / 4), fw - 8, 1.2);
    } else if (o.fd === "painel") {
      x.strokeStyle = "rgba(255,255,255,.14)";
      x.lineWidth = 1;
      const n = Math.max(1, Math.round(fw / 30));
      for (let q = 0; q < n; q++) x.strokeRect(X + 3 + (q * fw) / n, fy + 3, fw / n - 6, hz - 6);
    }
    if (o.ic) {
      const n = o.ic.length,
        cy = Y - hz + h / 2;
      for (let q = 0; q < n; q++) w2Em(x, o.ic[q], X + (q + 0.5) * (fw / n), cy + (o.icy || 0), o.isz || 13);
    }
    if (o.lb) w2Tx(x, o.lb, X + fw / 2, fy + hz / 2 + 0.5, 6.5, o.lbc || "#fff", 800);
  }
  function w2dMesa(x, o) {
    const cx = w2X(o.x) + 16,
      Y = w2Y(o.y),
      c1 = o.c1 || "#c89b6a";
    w2Sh(x, cx, Y + 26, 12, 4, 0.25);
    x.fillStyle = "#3a2a1e";
    x.fillRect(cx - 2, Y + 12, 4, 13);
    x.fillStyle = shade(c1, 0.7);
    x.beginPath();
    x.ellipse(cx, Y + 12, 13, 7.5, 0, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = c1;
    x.beginPath();
    x.ellipse(cx, Y + 10, 13, 7.5, 0, 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = "rgba(0,0,0,.35)";
    x.lineWidth = 0.8;
    x.stroke();
    x.fillStyle = "rgba(255,255,255,.25)";
    x.beginPath();
    x.ellipse(cx - 3, Y + 7.5, 6, 2, 0, 0, Math.PI * 2);
    x.fill();
    if (o.ic) w2Em(x, o.ic, cx, Y + 9, 10);
  }
  function w2dCad(x, o) {
    const X = w2X(o.x),
      Y = w2Y(o.y),
      c = o.c1 || "#7a4a2a";
    w2Sh(x, X + 16, Y + 26, 8, 3, 0.18);
    x.fillStyle = shade(c, 0.75);
    if (o.d === 2) x.fillRect(X + 7, Y + 6, 4, 20);
    else if (o.d === 1) x.fillRect(X + 21, Y + 6, 4, 20);
    else if (o.d === 0) x.fillRect(X + 8, Y + 6, 16, 5);
    x.fillStyle = c;
    w2RR(x, X + 9, Y + 13, 14, 12, 3);
    x.fill();
    x.strokeStyle = "rgba(0,0,0,.3)";
    x.lineWidth = 0.8;
    x.stroke();
    if (o.d === 3) {
      x.fillStyle = shade(c, 0.75);
      x.fillRect(X + 8, Y + 24, 16, 4);
    }
  }
  function w2dMesaL(x, o) {
    const X = w2X(o.x) + 2,
      Y = w2Y(o.y) + 4,
      w = o.w * W2T - 4,
      h = o.h * W2T - 8;
    w2Box(x, X, Y, w, h, 12, o.c1 || "#f4efe6", o.c2 || "#6b4426", 3);
    if (o.xad) {
      x.save();
      w2RR(x, X, Y - 12, w, h, 3);
      x.clip();
      x.fillStyle = "rgba(200,40,50,.55)";
      for (let q = 0; q < w; q += 6) for (let r = 0; r < h; r += 6) if (((q + r) / 6) % 2 === 0) x.fillRect(X + q, Y - 12 + r, 6, 6);
      x.restore();
    }
    if (o.ic) {
      const n = Math.max(1, o.w * 2 - 1);
      for (let q = 0; q < n; q++) w2Em(x, o.ic[q % o.ic.length], X + 8 + (q * (w - 16)) / Math.max(1, n - 1), Y - 12 + h / 2, 10);
    }
  }
  function w2dPlanta(x, o) {
    const cx = w2X(o.x) + 16,
      Y = w2Y(o.y),
      big = o.big;
    w2Sh(x, cx, Y + 27, 9, 3.5, 0.25);
    x.fillStyle = o.c1 || "#b5653a";
    x.beginPath();
    x.moveTo(cx - 8, Y + 14);
    x.lineTo(cx + 8, Y + 14);
    x.lineTo(cx + 6, Y + 27);
    x.lineTo(cx - 6, Y + 27);
    x.closePath();
    x.fill();
    x.fillStyle = shade(o.c1 || "#b5653a", 0.8);
    x.fillRect(cx - 9, Y + 12, 18, 3);
    const L = big
      ? [
          [-6, -2, 8],
          [6, -4, 8],
          [0, -12, 9],
          [-4, 4, 7],
          [5, 5, 7],
          [0, -2, 8],
        ]
      : [
          [-5, 6, 6],
          [5, 5, 6],
          [0, 0, 7],
          [0, 8, 5],
        ];
    L.forEach(([dx, dy, r], q) => {
      x.fillStyle = q % 2 ? "#2f7d32" : "#3f9a43";
      x.beginPath();
      x.ellipse(cx + dx, Y + dy + (big ? 0 : 2), r, r * 0.8, 0, 0, Math.PI * 2);
      x.fill();
    });
    x.fillStyle = "rgba(255,255,255,.18)";
    x.beginPath();
    x.ellipse(cx - 2, Y + (big ? -12 : -1), 3, 2, 0, 0, Math.PI * 2);
    x.fill();
  }
  function w2dPipa(x, o) {
    const cx = w2X(o.x) + 16,
      Y = w2Y(o.y);
    w2Sh(x, cx, Y + 27, 12, 4, 0.28);
    x.fillStyle = o.c1 || "#6b3e1f";
    w2RR(x, cx - 11, Y - 2, 22, 28, 7);
    x.fill();
    x.fillStyle = "rgba(255,255,255,.1)";
    x.fillRect(cx - 7, Y, 3, 24);
    x.fillStyle = "#3b3b40";
    x.fillRect(cx - 11, Y + 3, 22, 2.5);
    x.fillRect(cx - 11, Y + 18, 22, 2.5);
    x.fillStyle = shade(o.c1 || "#6b3e1f", 1.22);
    x.beginPath();
    x.ellipse(cx, Y - 1, 10, 4.5, 0, 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = "rgba(0,0,0,.35)";
    x.lineWidth = 0.8;
    x.stroke();
    if (o.lb) w2Tx(x, o.lb, cx, Y + 11, 6, "#f3d9a6", 800);
  }
  function w2dTapete(x, o) {
    const X = w2X(o.x) + 3,
      Y = w2Y(o.y) + 3,
      w = o.w * W2T - 6,
      h = o.h * W2T - 6;
    x.fillStyle = o.c1 || "#8e1b3a";
    w2RR(x, X, Y, w, h, 3);
    x.fill();
    x.strokeStyle = o.c2 || "#e2b84a";
    x.lineWidth = 1.5;
    w2RR(x, X + 4, Y + 4, w - 8, h - 8, 2);
    x.stroke();
  }
  function w2dAlc(x, o) {
    const X = w2X(o.x) + 3,
      Y = w2Y(o.y) + 3;
    x.fillStyle = "#1d140e";
    x.fillRect(X - 1, Y - 1, 28, 28);
    x.fillStyle = "#7a5230";
    x.fillRect(X, Y, 26, 26);
    x.fillStyle = "rgba(0,0,0,.25)";
    for (let q = 1; q < 4; q++) x.fillRect(X, Y + q * 6.5, 26, 1);
    x.fillStyle = "#4b4b52";
    x.fillRect(X + 2, Y + 3, 4, 20);
    x.fillRect(X + 20, Y + 3, 4, 20);
    x.strokeStyle = "#c0c4cc";
    x.lineWidth = 1.6;
    x.beginPath();
    x.arc(X + 13, Y + 14, 4, 0, Math.PI * 2);
    x.stroke();
  }
  function w2dTap(x, o) {
    const X = w2X(o.x) + 4,
      Y = w2Y(o.y) + 10,
      w = o.w * W2T - 8;
    x.fillStyle = "#5a4636";
    w2RR(x, X, Y, w, 18, 3);
    x.fill();
    x.strokeStyle = "rgba(255,255,255,.2)";
    x.lineWidth = 1;
    w2RR(x, X + 2, Y + 2, w - 4, 14, 2);
    x.stroke();
    w2Tx(x, o.lb || "BEM-VINDO", X + w / 2, Y + 9.5, 6.5, "rgba(255,240,210,.8)", 800);
  }
  function w2dReg(x, o, t) {
    const S = W2.S,
      X = w2X(o.x) + 5,
      Y = w2Y(o.y) - (o.oz || 0) + 6,
      p = Math.floor(pend(S.c)),
      mx = Math.max(1, bInc(S.c) * 12),
      f = Math.min(1, p / mx);
    w2Box(x, X, Y, 22, 13, 9, "#2b2f3a", "#1c1f27", 2);
    x.fillStyle = "#0d1f14";
    x.fillRect(X + 3, Y - 7, 16, 6);
    w2Tx(x, p >= 1 ? eur(p).replace(/\s?€/, "") : "0", X + 11, Y - 3.8, 5, "#7CFC9A", 700);
    x.fillStyle = "#3a3f4c";
    x.fillRect(X + 2, Y + 1, 18, 2);
    const n = p < 1 ? 0 : 1 + Math.round(f * 4);
    for (let q = 0; q < n; q++) {
      const sx = X + 23 + (q % 2) * 5,
        sy = Y + 6 - Math.floor(q / 2) * 3;
      x.fillStyle = "#c79a1e";
      x.beginPath();
      x.ellipse(sx, sy + 1.2, 3, 1.6, 0, 0, Math.PI * 2);
      x.fill();
      x.fillStyle = "#ffd34d";
      x.beginPath();
      x.ellipse(sx, sy, 3, 1.6, 0, 0, Math.PI * 2);
      x.fill();
    }
    if (p >= 1) {
      const a = 0.25 + Math.sin(t * 4) * 0.15;
      x.fillStyle = `rgba(124,252,154,${a})`;
      x.beginPath();
      x.ellipse(X + 11, Y - 4, 15, 9, 0, 0, Math.PI * 2);
      x.fill();
    }
  }
  function w2dSlot(x, o, t) {
    const X = w2X(o.x) + 5,
      Y = w2Y(o.y) + 8;
    w2Box(x, X, Y, 22, 16, 30, "#8e1b3a", "#5e1026", 4);
    x.fillStyle = "#111";
    x.fillRect(X + 3, Y - 26, 16, 9);
    const R = ["🍒", "🔔", "7️⃣", "⭐", "🍋"],
      sp = Math.floor(t * 7 + o.x * 3) % 40 < 12;
    for (let q = 0; q < 3; q++) w2Em(x, R[(sp ? Math.floor(t * 12 + q * 2) : o.x + q * 2) % R.length], X + 5.5 + q * 5.5, Y - 21.4, 5);
    const on = Math.floor(t * 4 + o.x) % 2;
    for (let q = 0; q < 4; q++) {
      x.fillStyle = (q + on) % 2 ? "#ffd34d" : "#ff5d73";
      x.beginPath();
      x.arc(X + 4 + q * 4.7, Y - 29, 1.3, 0, Math.PI * 2);
      x.fill();
    }
    x.fillStyle = "#c9c9c9";
    x.fillRect(X + 22, Y - 22, 2, 10);
    x.fillStyle = "#e63946";
    x.beginPath();
    x.arc(X + 23, Y - 23, 2.2, 0, Math.PI * 2);
    x.fill();
  }
  function w2dPista(x, o, t) {
    const X = w2X(o.x),
      Y = w2Y(o.y);
    for (let r = 0; r < o.h; r++)
      for (let q = 0; q < o.w; q++) {
        const hu = (t * 70 + (q + r) * 55 + ((q * r) % 3) * 40) % 360;
        x.fillStyle = `hsla(${hu},85%,58%,.62)`;
        x.fillRect(X + q * W2T + 1, Y + r * W2T + 1, W2T - 2, W2T - 2);
        x.fillStyle = "rgba(255,255,255,.12)";
        x.fillRect(X + q * W2T + 3, Y + r * W2T + 3, W2T - 6, 3);
      }
  }
  function w2dCarro(x, o) {
    const ins = 4,
      X = w2X(o.x) + ins,
      Y = w2Y(o.y) + ins,
      w = o.w * W2T - ins * 2,
      h = o.h * W2T - ins * 2,
      v = h > w,
      c = o.c1 || "#e63946";
    w2Sh(x, X + w / 2, Y + h / 2 + 4, w / 2 + 3, h / 2 + 2, 0.3);
    x.fillStyle = "#16171d";
    const wh = v
      ? [
          [X - 2, Y + 8],
          [X + w - 3, Y + 8],
          [X - 2, Y + h - 16],
          [X + w - 3, Y + h - 16],
        ]
      : [
          [X + 8, Y - 2],
          [X + 8, Y + h - 3],
          [X + w - 16, Y - 2],
          [X + w - 16, Y + h - 3],
        ];
    wh.forEach(([a, b]) => (v ? x.fillRect(a, b, 5, 9) : x.fillRect(a, b, 9, 5)));
    x.fillStyle = shade(c, 0.7);
    w2RR(x, X, Y + 2, w, h, 7);
    x.fill();
    x.fillStyle = c;
    w2RR(x, X, Y, w, h - 2, 7);
    x.fill();
    x.strokeStyle = "rgba(0,0,0,.4)";
    x.lineWidth = 1;
    x.stroke();
    x.fillStyle = "#1b2a3a";
    if (v) {
      w2RR(x, X + 3, Y + h * 0.24, w - 6, h * 0.16, 3);
      x.fill();
      w2RR(x, X + 3, Y + h * 0.66, w - 6, h * 0.1, 3);
      x.fill();
      x.fillStyle = shade(c, 1.12);
      w2RR(x, X + 4, Y + h * 0.42, w - 8, h * 0.22, 3);
      x.fill();
      x.fillStyle = "#fff6c2";
      x.fillRect(X + 3, Y + 1, 5, 3);
      x.fillRect(X + w - 8, Y + 1, 5, 3);
    } else {
      w2RR(x, X + w * 0.62, Y + 3, w * 0.14, h - 8, 3);
      x.fill();
      w2RR(x, X + w * 0.18, Y + 3, w * 0.1, h - 8, 3);
      x.fill();
      x.fillStyle = shade(c, 1.12);
      w2RR(x, X + w * 0.3, Y + 4, w * 0.3, h - 10, 3);
      x.fill();
      x.fillStyle = "#fff6c2";
      x.fillRect(X + w - 4, Y + 3, 3, 5);
      x.fillRect(X + w - 4, Y + h - 10, 3, 5);
    }
    if (o.ic) w2Em(x, o.ic, X + w / 2, Y + h / 2 - 1, 12);
    if (o.lb) w2Tx(x, o.lb, X + w / 2, Y + h / 2 + 9, 6, "#fff", 800);
  }
  function w2dBanca(x, o) {
    const X = w2X(o.x) + 2,
      Y = w2Y(o.y) + 6,
      w = o.w * W2T - 4,
      h = o.h * W2T - 10;
    w2Box(x, X, Y, w, h, 13, "#d9c3a0", "#8a6a44", 2);
    if (o.ic) for (let q = 0; q < o.w * 2; q++) w2Em(x, o.ic[q % o.ic.length], X + 8 + (q * (w - 16)) / Math.max(1, o.w * 2 - 1), Y - 13 + h / 2, 10);
    x.fillStyle = "#5b4636";
    x.fillRect(X + 1, Y - 34, 2, 22);
    x.fillRect(X + w - 3, Y - 34, 2, 22);
    for (let q = 0; q < w; q += 8) {
      x.fillStyle = (q / 8) % 2 ? "#ffffff" : o.c1 || "#d62828";
      x.fillRect(X + q, Y - 40, Math.min(8, w - q), 9);
    }
    x.fillStyle = "rgba(0,0,0,.2)";
    x.fillRect(X, Y - 31, w, 2);
  }
  function w2dSofa(x, o) {
    const X = w2X(o.x) + 2,
      Y = w2Y(o.y) + 5,
      w = o.w * W2T - 4,
      h = o.h * W2T - 9,
      c = o.c1 || "#5b3a8a";
    w2Box(x, X, Y, w, h, 9, shade(c, 1.1), shade(c, 0.7), 5);
    x.fillStyle = shade(c, 0.85);
    w2RR(x, X, Y - 16, w, 8, 4);
    x.fill();
    x.fillStyle = shade(c, 0.9);
    w2RR(x, X - 1, Y - 12, 5, h + 4, 2);
    x.fill();
    w2RR(x, X + w - 4, Y - 12, 5, h + 4, 2);
    x.fill();
  }
  function w2dPalco(x, o) {
    const X = w2X(o.x) + 1,
      Y = w2Y(o.y) + 2,
      w = o.w * W2T - 2,
      h = o.h * W2T - 4;
    w2Box(x, X, Y, w, h, 9, "#2a2a33", "#16161c", 2);
    x.fillStyle = "rgba(255,255,255,.05)";
    for (let q = 0; q < w; q += 10) x.fillRect(X + q, Y - 9, 1, h);
    const I = o.ic || ["🎸", "🥁", "🎤", "🎹"];
    I.forEach((s, q) => w2Em(x, s, X + 14 + (q * (w - 28)) / Math.max(1, I.length - 1), Y - 9 + h / 2, 14));
  }
  function w2dTenda(x, o) {
    const X = w2X(o.x) + 2,
      Y = w2Y(o.y) + 4,
      w = o.w * W2T - 4,
      h = o.h * W2T - 6,
      c = o.c1 || "#e67e22";
    w2Sh(x, X + w / 2, Y + h, w / 2 + 2, 5, 0.3);
    x.fillStyle = shade(c, 0.7);
    x.beginPath();
    x.moveTo(X, Y + h);
    x.lineTo(X + w / 2, Y - 10);
    x.lineTo(X + w, Y + h);
    x.closePath();
    x.fill();
    x.fillStyle = c;
    x.beginPath();
    x.moveTo(X + 3, Y + h);
    x.lineTo(X + w / 2, Y - 6);
    x.lineTo(X + w / 2, Y + h);
    x.closePath();
    x.fill();
    x.fillStyle = "#2a1a10";
    x.beginPath();
    x.moveTo(X + w / 2 - 6, Y + h);
    x.lineTo(X + w / 2, Y + h - 14);
    x.lineTo(X + w / 2 + 6, Y + h);
    x.closePath();
    x.fill();
  }
  function w2dSol(x, o) {
    const cx = w2X(o.x) + 16,
      Y = w2Y(o.y);
    x.fillStyle = "#e9f1f7";
    x.fillRect(cx - 9, Y + 8, 18, 22);
    x.fillStyle = "#3a86ff";
    for (let q = 0; q < 3; q++) x.fillRect(cx - 9, Y + 12 + q * 7, 18, 2.5);
    x.fillStyle = "#6b4a2b";
    x.fillRect(cx - 1, Y - 12, 2, 30);
    for (let q = 0; q < 8; q++) {
      x.fillStyle = q % 2 ? "#fff" : o.c1 || "#e63946";
      x.beginPath();
      x.moveTo(cx, Y - 12);
      x.arc(cx, Y - 12, 16, (q * Math.PI) / 4, ((q + 1) * Math.PI) / 4);
      x.closePath();
      x.fill();
    }
  }
  function w2dFogo(x, o, t) {
    const cx = w2X(o.x) + 16,
      Y = w2Y(o.y) + 20;
    for (let q = 0; q < 8; q++) {
      const a = (q * Math.PI) / 4;
      x.fillStyle = "#6f6a64";
      x.beginPath();
      x.ellipse(cx + Math.cos(a) * 10, Y + Math.sin(a) * 5, 3.4, 2.4, 0, 0, Math.PI * 2);
      x.fill();
    }
    x.fillStyle = "#5b3a1e";
    x.fillRect(cx - 8, Y - 2, 16, 3);
    const f = 1 + Math.sin(t * 17) * 0.12 + Math.sin(t * 7.3) * 0.08;
    x.fillStyle = "#ff7b00";
    x.beginPath();
    x.ellipse(cx, Y - 6 * f, 6, 9 * f, 0, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = "#ffd34d";
    x.beginPath();
    x.ellipse(cx, Y - 4 * f, 3.4, 5.5 * f, 0, 0, Math.PI * 2);
    x.fill();
  }
  function w2dArv(x, o) {
    const cx = w2X(o.x) + 16,
      Y = w2Y(o.y);
    w2Sh(x, cx, Y + 27, 13, 4.5, 0.3);
    x.fillStyle = "#6b4426";
    x.fillRect(cx - 3, Y + 6, 6, 21);
    [
      [0, -14, 13, "#2e7d32"],
      [-8, -4, 10, "#388e3c"],
      [8, -5, 10, "#2e7d32"],
      [0, -2, 11, "#43a047"],
    ].forEach(([dx, dy, r, c]) => {
      x.fillStyle = c;
      x.beginPath();
      x.arc(cx + dx, Y + dy, r, 0, Math.PI * 2);
      x.fill();
    });
  }
  function w2dVaga(x, o) {
    const cx = w2X(o.x) + 16,
      Y = w2Y(o.y);
    w2Sh(x, cx, Y + 26, 8, 3, 0.2);
    x.fillStyle = "#6b4426";
    x.fillRect(cx - 7, Y + 8, 2, 18);
    x.fillRect(cx + 5, Y + 8, 2, 18);
    x.fillStyle = "#fff8e6";
    x.fillRect(cx - 10, Y - 2, 20, 16);
    x.strokeStyle = "#c0392b";
    x.lineWidth = 1;
    x.strokeRect(cx - 9.5, Y - 1.5, 19, 15);
    w2Tx(x, "PRO-", cx, Y + 3, 5.5, "#c0392b", 900);
    w2Tx(x, "CURA-SE", cx, Y + 9, 5.5, "#c0392b", 900);
  }
  function w2dQuadroP(x, o) {
    const X = w2X(o.x) + 3;
    x.fillStyle = "#6b4a2b";
    x.fillRect(X, 10, 26, 34);
    x.fillStyle = "#c7a77a";
    x.fillRect(X + 2, 12, 22, 30);
    const S = W2.S,
      L = bzStaff(S.c);
    for (let q = 0; q < Math.min(6, L.length); q++) {
      x.fillStyle = cnt[L[q].i] ? "#fff" : "rgba(255,255,255,.4)";
      x.fillRect(X + 4 + (q % 2) * 10, 14 + Math.floor(q / 2) * 9, 8, 7);
    }
    x.fillStyle = "#c0392b";
    x.beginPath();
    x.arc(X + 13, 12, 1.6, 0, Math.PI * 2);
    x.fill();
  }
  /* --- caves --- */
  function w2dEscada(x, o) {
    const X = w2X(o.x) + 2,
      w = o.w * W2T - 4;
    for (let q = 0; q < 7; q++) {
      const y = W2WT + 26 - q * 11;
      x.fillStyle = shade("#7a6a5a", 0.7 + q * 0.06);
      x.fillRect(X, y, w, 11);
      x.fillStyle = "rgba(0,0,0,.35)";
      x.fillRect(X, y + 9, w, 2);
    }
    x.fillStyle = "#3b3026";
    x.fillRect(X - 2, W2WT - 52, 3, 80);
    x.fillRect(X + w - 1, W2WT - 52, 3, 80);
    x.fillStyle = "rgba(255,230,160,.35)";
    x.fillRect(X, W2WT - 54, w, 6);
  }
  function w2dTunel(x, o) {
    const S = W2.S;
    if (o.lado === "f") {
      const X = w2X(o.x) + 2,
        w = W2T - 4;
      x.fillStyle = "#4a3a2c";
      x.fillRect(X - 3, 12, w + 6, W2WT - 12);
      x.fillStyle = o.ok ? "#07080c" : "#2a241e";
      w2RR(x, X + 1, 16, w - 2, W2WT - 14, 10);
      x.fill();
      x.fillStyle = "#6b4a2b";
      x.fillRect(X - 3, 12, w + 6, 5);
      if (!o.ok) {
        x.fillStyle = "#f5c400";
        x.fillRect(X, 36, w, 5);
      }
      x.fillStyle = "#5b5b63";
      x.fillRect(X + 8, W2WT, 2, 30);
      x.fillRect(X + w - 10, W2WT, 2, 30);
    } else {
      const Y = w2Y(o.y);
      x.fillStyle = "#4a3a2c";
      x.fillRect(W2B - 8, Y - 2, 12, W2T + 4);
      x.fillStyle = o.ok ? "#07080c" : "#2a241e";
      w2RR(x, W2B - 8, Y + 2, 10, W2T - 4, 4);
      x.fill();
      x.fillStyle = "#5b5b63";
      x.fillRect(W2B, Y + 8, 26, 2);
      x.fillRect(W2B, Y + W2T - 10, 26, 2);
      x.fillStyle = "#6b4a2b";
      for (let q = 0; q < 4; q++) x.fillRect(W2B + 2 + q * 7, Y + 6, 3, W2T - 12);
      if (!o.ok) {
        x.fillStyle = "#f5c400";
        x.fillRect(W2B - 2, Y + 4, 4, W2T - 8);
      }
    }
  }
  function w2dMaq(x, o, t) {
    const S = W2.S,
      on = S.opOn,
      X = w2X(o.x) + 2,
      Y = w2Y(o.y) + 4,
      w = o.w * W2T - 4,
      h = W2T - 8,
      cat = o.cat;
    const top = { moda: "#d9c7a8", tech: "#3a4150", carga: "#8a6b45", comes: "#b8c0c8", jogo: "#1f6b45", noite: "#3a3a44" }[cat] || "#7a7a7a";
    w2Box(x, X, Y, w, h, 15, top, shade(top, 0.62), 3);
    const ty = Y - 15,
      cy = ty + h / 2;
    if (cat === "tech") {
      for (let q = 0; q < 2; q++) {
        const mx = X + 8 + q * (w / 2);
        x.fillStyle = "#0e1118";
        x.fillRect(mx, ty - 10, 20, 14);
        x.fillStyle = on ? `hsl(${(150 + q * 60 + t * 20) % 360},70%,${45 + Math.sin(t * 3 + q) * 8}%)` : "#1a1e28";
        x.fillRect(mx + 2, ty - 8, 16, 10);
        if (on) {
          x.fillStyle = "rgba(255,255,255,.35)";
          x.fillRect(mx + 2, ty - 8 + ((t * 20 + q * 5) % 10), 16, 1);
        }
      }
      w2Em(x, o.ic || "📱", X + w - 8, cy + 2, 9);
    } else if (cat === "moda") {
      x.fillStyle = "#f4f4f4";
      w2RR(x, X + 6, ty + 2, 22, 11, 3);
      x.fill();
      x.fillStyle = "#c0392b";
      x.fillRect(X + 22, ty + 4 + (on ? Math.abs(Math.sin(t * 14)) * 4 : 0), 2, 5);
      x.fillStyle = "#8e44ad";
      x.fillRect(X + 32, ty + 3, w - 40, 9);
      w2Em(x, o.ic || "👜", X + w - 10, cy, 10);
    } else if (cat === "carga") {
      x.fillStyle = "#2b2b30";
      x.fillRect(X + 2, ty + 3, w - 4, h - 6);
      x.fillStyle = "#4a4a52";
      const off = on ? (t * 14) % 8 : 0;
      for (let q = -8; q < w; q += 8) x.fillRect(X + 4 + q + off, ty + 3, 3, h - 6);
      for (let q = 0; q < 2; q++) {
        const bx = X + 6 + ((on ? t * 14 : 0) + q * (w / 2)) % (w - 16);
        x.fillStyle = "#c8a165";
        x.fillRect(bx, ty + 1, 10, 9);
        x.strokeStyle = "rgba(0,0,0,.4)";
        x.strokeRect(bx + 0.5, ty + 1.5, 9, 8);
      }
    } else if (cat === "comes") {
      for (let q = 0; q < 2; q++) {
        const px = X + 12 + q * (w / 2);
        x.fillStyle = "#6f7680";
        x.beginPath();
        x.ellipse(px, ty + 7, 8, 5, 0, 0, Math.PI * 2);
        x.fill();
        x.fillStyle = q ? "#8e1b3a" : "#c8742a";
        x.beginPath();
        x.ellipse(px, ty + 6, 6.5, 3.5, 0, 0, Math.PI * 2);
        x.fill();
        if (on) {
          x.fillStyle = "rgba(255,255,255,.25)";
          const s = (t * 0.8 + q * 0.5) % 1;
          x.beginPath();
          x.arc(px + Math.sin(t * 3 + q) * 2, ty + 2 - s * 14, 3 + s * 3, 0, Math.PI * 2);
          x.fill();
        }
      }
      w2Em(x, o.ic || "🍷", X + w - 8, cy, 9);
    } else if (cat === "jogo") {
      x.fillStyle = "#2e8b57";
      w2RR(x, X + 3, ty + 2, w - 6, h - 4, 6);
      x.fill();
      const a = on ? t * 3 : 0;
      x.fillStyle = "#5b3a1e";
      x.beginPath();
      x.arc(X + 14, cy, 7, 0, Math.PI * 2);
      x.fill();
      for (let q = 0; q < 8; q++) {
        x.fillStyle = q % 2 ? "#c0392b" : "#111";
        x.beginPath();
        x.moveTo(X + 14, cy);
        x.arc(X + 14, cy, 6, a + (q * Math.PI) / 4, a + ((q + 1) * Math.PI) / 4);
        x.closePath();
        x.fill();
      }
      w2Em(x, "🃏", X + w - 18, cy, 9);
      w2Em(x, "🎲", X + w - 8, cy, 8);
    } else {
      for (let q = 0; q < 4; q++) {
        x.fillStyle = "#5b3a1e";
        x.fillRect(X + 4 + q * ((w - 8) / 4), ty + 3, (w - 8) / 4 - 2, h - 6);
        x.fillStyle = on ? "#43a047" : "#556b4f";
        x.beginPath();
        x.ellipse(X + 4 + (q + 0.5) * ((w - 8) / 4) - 1, ty + 5, 4.5, 3.4, 0, 0, Math.PI * 2);
        x.fill();
      }
      if (on) {
        x.fillStyle = `rgba(190,120,255,${0.18 + Math.sin(t * 2) * 0.05})`;
        x.fillRect(X, ty - 6, w, h + 4);
      }
    }
    for (let q = 0; q < 3; q++) {
      x.fillStyle = on ? ((Math.floor(t * 3 + q + o.x) % 3) === q ? "#2ecc71" : "#e74c3c") : "#333";
      x.beginPath();
      x.arc(X + 6 + q * 5, Y + h - 6, 1.3, 0, Math.PI * 2);
      x.fill();
    }
    if (o.jam && S.jam) {
      for (let q = 0; q < 3; q++) {
        const s = (t * 0.6 + q / 3) % 1;
        x.fillStyle = `rgba(60,60,60,${0.45 * (1 - s)})`;
        x.beginPath();
        x.arc(X + w / 2 + Math.sin(t * 2 + q) * 4, Y - 18 - s * 22, 4 + s * 6, 0, Math.PI * 2);
        x.fill();
      }
      if (Math.floor(t * 3) % 2) {
        x.fillStyle = "rgba(230,57,70,.35)";
        w2RR(x, X - 2, Y - 18, w + 4, h + 20, 5);
        x.fill();
      }
    }
    if (S.off) {
      x.save();
      x.translate(X + w / 2, Y - 2);
      x.rotate(-0.18);
      x.fillStyle = "#f5c400";
      x.fillRect(-w / 2 - 3, -4, w + 6, 7);
      w2Tx(x, "PJ · SELADO · PJ", 0, 0, 5.5, "#111", 900);
      x.restore();
    }
  }
  function w2dPilha(x, o, t) {
    const S = W2.S,
      v = S.stk,
      n = v < 1 ? 0 : Math.min(12, 1 + Math.floor(v / Math.max(60, S.opInc * 2))),
      X = w2X(o.x),
      Y = w2Y(o.y),
      ic = S.catIc || "📦";
    x.fillStyle = "#4a3a2c";
    x.fillRect(X + 4, Y + 6, o.w * W2T - 8, o.h * W2T - 10);
    x.fillStyle = "rgba(0,0,0,.25)";
    for (let q = 0; q < o.w * W2T - 8; q += 7) x.fillRect(X + 4 + q, Y + 6, 2, o.h * W2T - 10);
    for (let q = 0; q < n; q++) {
      const col = q % 3,
        row = Math.floor(q / 3) % 2,
        lay = Math.floor(q / 6),
        bx = X + 8 + col * 26,
        by = Y + 22 + row * 34 - lay * 13;
      w2Box(x, bx, by, 22, 18, 13, "#c8a165", "#9a7444", 2);
      x.strokeStyle = "rgba(90,60,20,.6)";
      x.lineWidth = 1;
      x.beginPath();
      x.moveTo(bx + 2, by - 11);
      x.lineTo(bx + 20, by + 4);
      x.moveTo(bx + 20, by - 11);
      x.lineTo(bx + 2, by + 4);
      x.stroke();
      if (q === n - 1) w2Em(x, ic, bx + 11, by - 4, 9);
    }
    if (!n) w2Tx(x, "vazio", X + (o.w * W2T) / 2, Y + (o.h * W2T) / 2, 8, "rgba(255,255,255,.35)", 700);
  }
  function w2dVan(x, o) {
    const X = w2X(o.x) + 3,
      Y = w2Y(o.y) + 6,
      w = o.w * W2T - 6,
      h = o.h * W2T - 14,
      hz = o.hz;
    w2Sh(x, X + w / 2, Y + h + 2, w / 2 + 4, 7, 0.35);
    x.fillStyle = "#15161b";
    [X + 10, X + w - 24].forEach((wx) => {
      w2RR(x, wx, Y + h - 6, 14, 8, 3);
      x.fill();
    });
    /* caixa de carga */
    w2Box(x, X, Y, w - 22, h, hz, "#f1ece2", "#d8d0c0", 4);
    /* cabine */
    w2Box(x, X + w - 24, Y + 4, 24, h - 4, hz - 4, "#e9e3d6", "#cfc6b4", 5);
    x.fillStyle = "#24364d";
    w2RR(x, X + w - 9, Y + 4 - (hz - 4) + 3, 7, h - 10, 2);
    x.fill();
    x.fillStyle = "rgba(255,255,255,.35)";
    x.fillRect(X + w - 8, Y + 4 - (hz - 4) + 5, 1.5, h - 14);
    x.fillStyle = "#fff6c2";
    x.fillRect(X + w - 2, Y + h - 6, 2, 4);
    /* pintura do lado */
    const fy = Y + h - hz;
    x.fillStyle = "#c8742a";
    x.fillRect(X + 3, fy + 3, w - 30, 4);
    w2Tx(x, "PÃO QUENTE", X + (w - 22) / 2, fy + 12, 7.5, "#8a4b1a", 900);
    w2Em(x, "🥖", X + (w - 22) / 2, Y - hz + h / 2, 13);
    x.strokeStyle = "rgba(0,0,0,.15)";
    x.lineWidth = 1;
    for (let q = 10; q < w - 26; q += 12) {
      x.beginPath();
      x.moveTo(X + q, Y - hz + 3);
      x.lineTo(X + q, Y - hz + h - 3);
      x.stroke();
    }
  }
  function w2dGer(x, o, t) {
    const X = w2X(o.x) + 4,
      Y = w2Y(o.y) + 8;
    w2Box(x, X, Y, 24, 16, o.hz, "#5a6b4a", "#3e4a33", 3);
    x.fillStyle = "rgba(0,0,0,.4)";
    for (let q = 0; q < 4; q++) x.fillRect(X + 4, Y - o.hz + 3 + q * 3, 16, 1.2);
    x.fillStyle = Math.floor(t * 2) % 2 ? "#2ecc71" : "#145a32";
    x.beginPath();
    x.arc(X + 19, Y + 9, 1.6, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = "#f5c400";
    x.fillRect(X + 3, Y + 7, 8, 4);
    w2Em(x, "⚡", X + 7, Y + 9, 5);
  }
  function w2dSecr(x, o) {
    const X = w2X(o.x) + 2,
      Y = w2Y(o.y) + 6,
      w = o.w * W2T - 4,
      h = W2T - 12;
    w2Box(x, X, Y, w, h, 14, o.c1 || "#6b4426", o.c2 || "#4b2e19", 2);
    const ty = Y - 14;
    x.fillStyle = "#2b2f3a";
    x.fillRect(X + w / 2 - 10, ty - 6, 20, 12);
    x.fillStyle = o.scr || "#5fa8ff";
    x.fillRect(X + w / 2 - 8, ty - 4, 16, 8);
    x.fillStyle = "#fff";
    x.fillRect(X + 6, ty + 3, 9, 7);
    x.fillStyle = "rgba(0,0,0,.25)";
    for (let q = 0; q < 3; q++) x.fillRect(X + 7, ty + 4.5 + q * 2, 7, 0.8);
    if (o.ic) w2Em(x, o.ic, X + w - 10, ty + 4, 10);
  }
  function w2dCofre(x, o) {
    const X = w2X(o.x) + 5,
      Y = w2Y(o.y) + 6;
    w2Box(x, X, Y, 22, 18, 22, "#5b6470", "#3c434d", 3);
    x.fillStyle = "#2b3038";
    x.beginPath();
    x.arc(X + 11, Y + 6, 4.5, 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = "#c9ced6";
    x.lineWidth = 1.2;
    x.stroke();
    x.fillStyle = "#c9ced6";
    x.fillRect(X + 17, Y + 3, 2, 7);
  }
  /* ---------- a personagem do jogador ---------- */
  function w2MeCard() {
    const k = ST.w2me;
    if (k != null && D[k] && cnt[k] && !D[k].kind) return D[k];
    let nm = "Rui Venera";
    try {
      const v = typeof famLoad === "function" ? famLoad() : null,
        f = ((v && v.nm) || "").toLowerCase();
      if (f.startsWith("wadi")) nm = "Wadilla Amorim";
      else if (f.startsWith("brun")) nm = "Bruno Venera";
      else if (f.startsWith("carin")) nm = "Carina Venera";
    } catch (e) {}
    return D.find((x) => x.nm === nm) || D.find((x) => !x.kind);
  }
  function w2Me(x, y) {
    const c = w2MeCard();
    return w2Ch({ k: "eu", x, y, sp: 4.6, lk: w2LookC(c), nm: c.nm, c, d: 3 });
  }
  /* ---------- falas ---------- */
  function w2Lines(k) {
    return {
      staff: ["Atão, patrão? Está tudo a andar.", "A caixa hoje está boa, carago!", "Os clientes não param de entrar.", "Isto aqui é o melhor sítio da Invicta.", "Se a Judiciária perguntar, eu não sei de nada.", "Ó chefe, quando é o aumento?", "Hoje até os turistas cá vieram."],
      cli: ["Um fino, se faz favor!", "Isto é que é uma casa, carago.", "Ó menino, a conta!", "Vim cá por causa da fama.", "Já não vinha cá desde o São João.", "Que fila, valha-me Deus.", "Isto está mais caro, não está?", "O Porto é uma nação!"],
      cafe: ["Um cimbalino e um pastel de nata.", "Há torradas?", "Meia de leite, se faz favor."],
      rest: ["Uma francesinha bem regada!", "Traga mais pão, se faz favor.", "Isto é que é comer!"],
      bar: ["Mais uma rodada!", "Que som brutal!", "Hoje fecho a casa."],
      vinho: ["Este Porto é de que ano?", "Mais um cálice, por favor.", "Cheira a madeira e a história."],
      loja: ["Tem isto noutro tamanho?", "Estava em promoção, não estava?", "Só estou a ver, obrigado."],
      garagem: ["Quanto leva pela revisão?", "Faz um jeitinho no preço?", "O carro faz um barulho esquisito."],
      estacao: ["A que horas sai o próximo?", "Um bilhete de ida e volta.", "Isto atrasa sempre!"],
      gin: ["Hoje é dia de pernas.", "Mais uma série e vou embora.", "Quem é que deixou os pesos no chão?"],
      escr: ["Tenho marcação às três.", "Posso falar com o responsável?", "Isto aqui é chique, hã?"],
      fora: ["Que dia bonito!", "Alguém trouxe as bifanas?", "Isto é que é vida."],
      neg: ["Isto caiu de algum camião?", "Tens disto em tamanho maior?", "O patrão está?", "Pago em notas pequenas.", "Não vi nada. Não estive aqui.", "Há desconto para amigos?"],
      obra: ["Mercadoria pronta, chefe.", "Cuidado, que a PJ anda a rondar.", "A carrinha está pronta quando quiseres.", "Mais uma caixa e fechamos o turno.", "Lá em cima ninguém sabe disto."],
    }[k];
  }
  function w2Rnd(L) {
    return L[Math.floor(Math.random() * L.length)];
  }
  /* ---------- inteligência das pessoas ---------- */
  function w2AiCli(ch, dt) {
    ch.wt -= dt;
    if (ch.wt > 0) return;
    const S = W2.S;
    if (ch.sp0) {
      ch.sp0.u = null;
      ch.sp0 = null;
    }
    if (ch.out) {
      const q = S.ch.indexOf(ch);
      if (q > -1) S.ch.splice(q, 1);
      if (S.cliN) S.cliT = W2.t + 2 + Math.random() * 5;
      return;
    }
    if (ch.n-- <= 0 || !S.sp.length) return w2Sai(ch);
    const L = S.sp.filter((s) => !s.u);
    if (!L.length) return w2Sai(ch);
    const s = L[Math.floor(Math.random() * L.length)];
    s.u = ch;
    ch.sp0 = s;
    if (!w2Walk(ch, s.x, s.y)) {
      s.u = null;
      ch.sp0 = null;
      ch.wt = 1;
      return;
    }
    ch.arr = (c) => {
      c.d = s.d;
      c.sit = s.sit;
      c.wt = 4 + Math.random() * 7;
      if (Math.random() < 0.3) w2Say(c, Math.random() < 0.5 ? w2Rnd(w2Lines("cli")) : w2Rnd(w2Lines(S.kd) || w2Lines("cli")), 2.6);
      if (s.reg && S.regCh) {
        c.wt = 2.5;
        setTimeout(() => {
          if (!W2 || W2.S !== S || !S.regCh) return;
          w2Say(S.regCh, S.k === "neg" ? w2Rnd(["Volta amanhã, que há mais.", "Isto não saiu daqui, entendido?", "Paga em notas pequenas."]) : `São ${2 + Math.floor(Math.random() * 18)} €, obrigado!`, 2);
          const o = S.objs.find((q) => q.id === "caixa" || q.id === "balanca");
          if (o) w2Coins(w2X(o.x) + 16, w2Y(o.y) - 16, 3);
        }, 700);
      }
    };
  }
  function w2Sai(ch) {
    const S = W2.S;
    ch.out = true;
    ch.sit = false;
    const dx = S.door ? S.door[Math.floor(Math.random() * S.door.length)] : 4;
    if (!w2Walk(ch, dx, S.H - 1)) {
      ch.wt = 0;
      return;
    }
    ch.arr = (c) => {
      c.p.push([dx, S.H + 0.7]);
      c.arr = (cc) => {
        cc.hid = true;
        cc.wt = 0;
      };
    };
  }
  function w2NovoCli(S, seat) {
    const sd = Math.floor(Math.random() * 99991),
      c = w2Ch({ k: "cli", sp: 1.5 + Math.random() * 0.5, lk: w2LookR(sd), n: 1 + Math.floor(Math.random() * 3), wt: 0 });
    if (seat) {
      const L = S.sp.filter((s) => !s.u && !s.reg);
      if (!L.length) return;
      const s = L[Math.floor(Math.random() * L.length)];
      s.u = c;
      c.sp0 = s;
      c.x = s.x;
      c.y = s.y;
      c.d = s.d;
      c.sit = s.sit;
      c.wt = 2 + Math.random() * 8;
    } else {
      const dx = S.door ? S.door[Math.floor(Math.random() * S.door.length)] : 4;
      c.x = dx;
      c.y = S.H + 0.7;
      c.p = [[dx, S.H - 1]];
      c.d = 3;
      c.wt = 0;
    }
    c.ai = w2AiCli;
    S.ch.push(c);
  }
  function w2AiStaff(ch, dt) {
    ch.wt -= dt;
    const S = W2.S,
      me = S.me;
    if (!ch.hi && Math.hypot(me.x - ch.x, me.y - ch.y) < 2.2) {
      ch.hi = 1;
      w2Say(ch, w2Rnd(["Bom dia, patrão!", "Olha quem chegou!", "Atão, chefe?", "Boas, patrão!"]), 2.2);
    }
    if (ch.wt > 0) return;
    ch.wt = 3 + Math.random() * 6;
    if (ch.k === "mgr" || ch.k === "seg") return;
    if (ch.hx != null && (ch.x !== ch.hx || ch.y !== ch.hy)) {
      w2Walk(ch, ch.hx, ch.hy);
      ch.arr = (c) => (c.d = c.hd || 0);
      return;
    }
    if (Math.random() < 0.35 && ch.zone) {
      const [x0, y0, x1, y1] = ch.zone,
        tx = x0 + Math.floor(Math.random() * (x1 - x0 + 1)),
        ty = y0 + Math.floor(Math.random() * (y1 - y0 + 1));
      if (w2Ok(S, tx, ty) && !S.ch.some((o) => o !== ch && Math.round(o.x) === tx && Math.round(o.y) === ty)) {
        w2Walk(ch, tx, ty);
        ch.arr = (c) => {
          c.d = Math.floor(Math.random() * 4);
          c.wt = 1.5 + Math.random() * 2;
        };
        return;
      }
    }
    ch.d = [0, 0, 1, 2, 3][Math.floor(Math.random() * 5)];
  }
  function w2AiObra(ch, dt) {
    ch.wt -= dt;
    const S = W2.S;
    if (ch.wt > 0) return;
    ch.wt = 7 + Math.random() * 8;
    if (!S.opOn || S.off) {
      ch.wk = false;
      return;
    }
    const pl = S.objs.find((o) => o.ac === "stk");
    if (ch.x === ch.hx && ch.y === ch.hy && pl && Math.random() < 0.55) {
      const tx = pl.x - 1,
        ty = pl.y + Math.floor(Math.random() * pl.h);
      ch.wk = false;
      if (w2Walk(ch, tx, ty))
        ch.arr = (c) => {
          c.d = 2;
          w2Say(c, "📦", 1.2);
          c.wt = 1.4;
          c.ai = (cc, d2) => {
            cc.wt -= d2;
            if (cc.wt > 0) return;
            cc.ai = w2AiObra;
            w2Walk(cc, cc.hx, cc.hy);
            cc.arr = (c3) => {
              c3.d = c3.hd;
              c3.wk = true;
              c3.wt = 6 + Math.random() * 6;
            };
          };
        };
      return;
    }
    ch.wk = true;
  }
  /* ---------- sala do negócio ---------- */
  function w2Biz(i, de) {
    const c = D[i],
      kd = w2Kind(c),
      S = w2New("biz", c, 12),
      th = (S.th = Object.assign({}, w2Theme(kd, c))),
      cv = hasCave(c);
    S.kd = kd;
    S.ti = `${c.lk.em} ${c.nm}`;
    S.su = `📍 ${c.pl} · Nível ${lvl(c)}`;
    S.door = [4, 5];
    S.opOn = true;
    if (S.nt && kd !== "bar" && kd !== "fora") th.dark = Math.min(0.42, th.dark + 0.16);
    const P = w2Plano(S, kd, c);
    w2ObVis(S);
    /* o cone das obras fica perto da porta, num sítio que não tape caminho nenhum */
    for (const [x, y] of [
      [3, S.H - 1],
      [6, S.H - 1],
      [2, S.H - 1],
      [7, S.H - 1],
      [1, S.H - 1],
      [8, S.H - 1],
      [0, S.H - 1],
      [9, S.H - 1],
      [6, S.H - 2],
      [3, S.H - 2],
    ]) {
      if (!w2Ok(S, x, y) || S.sp.some((p) => p.x === x && p.y === y)) continue;
      S.blk[y * S.W + x] = 1;
      if (w2Alcanca(S)) {
        S.blk[y * S.W + x] = 0;
        w2Add(S, { id: "obras", t: "obras", x, y, hz: 22, tp: 10, dr: w2dObras, ac: "obras", nm: "Obras", bd: () => (w2ObDef().some(([k]) => w2ObLv(c, k) < 3 && euros >= w2ObCost(c, k, w2ObLv(c, k))) ? "🔨" : "") });
        break;
      }
      S.blk[y * S.W + x] = 0;
    }
    /* luzes */
    (P.lz.length
      ? P.lz
      : [
          [2, 2],
          [7, 2],
          [2, 7],
          [7, 7],
        ]
    ).forEach(([x, y]) => w2Lamp(S, x, y, kd === "bar" || kd === "vinho" ? 95 : 120, kd === "bar" ? (x < 5 ? "255,90,200" : "90,200,255") : "255,214,140"));
    /* pessoas */
    const SP = P.sp,
      L = bzStaff(c),
      own = L.filter((x) => cnt[x.i]),
      miss = L.length - own.length;
    own.forEach((x, q) => {
      const ch = w2Ch({ k: "staff", lk: w2LookC(x), nm: x.nm, ro: x.role, c: x, sp: 1.4, ai: w2AiStaff });
      if (q < SP.length) {
        ch.x = ch.hx = SP[q][0];
        ch.y = ch.hy = SP[q][1];
        ch.d = ch.hd = SP[q][2];
        if (q === 0) {
          S.regCh = ch;
          ch.zone = P.zn;
        }
      } else {
        const s = S.sp.filter((p) => !p.u && !p.reg);
        if (!s.length) return;
        const p = s[Math.floor(Math.random() * s.length)];
        p.u = ch;
        ch.x = ch.hx = p.x;
        ch.y = ch.hy = p.y;
        ch.d = ch.hd = p.d;
        ch.sit = p.sit;
        ch.ro = x.role + " · cliente da casa";
      }
      S.ch.push(ch);
    });
    if (miss > 0 && own.length < SP.length) {
      const p = SP[own.length];
      if (w2Ok(S, p[0], p[1])) w2Add(S, { id: "vaga", t: "vaga", x: p[0], y: p[1], so: false, hz: 14, tp: 6, dr: w2dVaga, ac: "vaga", nm: "Procura-se pessoal", at: [[p[0], p[1]]] });
    }
    const m = mgrC(c);
    if (m && P.mg) S.ch.push(w2Ch({ k: "mgr", x: P.mg[0], y: P.mg[1], d: P.mg[2], lk: w2LookC(m), nm: m.nm, ro: "Gerente", c: m, ai: w2AiStaff, hx: P.mg[0], hy: P.mg[1] }));
    if (bzSec(i) || w2ObLv(c, "se") >= 3) {
      const g = w2Livre(S, P.sg[0], P.sg[1]);
      if (g) S.ch.push(w2Ch({ k: "seg", x: g[0], y: g[1], d: 0, lk: { sk: SK[4], hc: "#111", o: "#1b1b22", h: "buzz", b: "trim", fem: false, p: "#111" }, nm: "Segurança", ro: "Seguranças à porta", ai: w2AiStaff, hx: g[0], hy: g[1] }));
    }
    const nc = Math.min(S.sp.filter((p) => !p.u).length, 2 + Math.min(4, lvl(c)) + w2ObLv(c, "sa"));
    S.cliN = nc;
    for (let q = 0; q < Math.max(1, nc - 1); q++) w2NovoCli(S, true);
    S.cliT = 1.5;
    /* a personagem */
    let me;
    if (de === "alcapao" && cv && S.alc) {
      me = w2Me(S.alc[0], S.alc[1]);
      me.d = 0;
      const n = w2Livre(S, S.alc[0], S.alc[1] + 1, S.alc);
      if (n) me.p = [n];
    } else if (de === "fica") me = w2Me(5, 9);
    else {
      me = w2Me(4.5, S.H + 0.6);
      me.p = [
        [5, S.H - 1],
        [5, S.H - 3],
      ];
      me.d = 3;
    }
    S.me = me;
    S.ch.push(me);
    S.tick = (dt) => {
      const vis = S.ch.filter((h) => h.k === "cli" && !h.out).length;
      if (vis < S.cliN && W2.t > S.cliT) {
        S.cliT = W2.t + 4 + Math.random() * 6;
        w2NovoCli(S, false);
      }
    };
    if (de !== "fica" || (BX[i] && BX[i].ev)) setTimeout(() => W2 && W2.S === S && w2EvTry(S), de === "fica" ? 50 : 2200);
    S.glow = (x, t) => w2GlowStd(S, x, t);
    S.home = () => w2HomeBiz(S);
    S.info = (o) => w2InfoBiz(S, o);
    S.act = (o) => w2ActBiz(S, o);
    S.btn = (a, el) => w2BtnBiz(S, a, el);
    S.live = (k) => {
      if (k === "pend") return eur(Math.floor(pend(c)));
      if (k === "lav") return eur(lavAvail(c));
      if (k === "stk") return eur(stkOf(c));
      return null;
    };
    return S;
  }
  /* chega-se a todos os lugares e a todas as coisas a partir da porta? */
  function w2Alcanca(S) {
    const W = S.W,
      seen = new Uint8Array(W * S.H),
      q = [[4, S.H - 1]];
    seen[(S.H - 1) * W + 4] = 1;
    while (q.length) {
      const [x, y] = q.pop();
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx,
            ny = y + dy;
          if ((!dx && !dy) || !w2Pass(S, x, y, nx, ny) || seen[ny * W + nx]) continue;
          seen[ny * W + nx] = 1;
          q.push([nx, ny]);
        }
    }
    const ok = (x, y) => x >= 0 && y >= 0 && x < W && y < S.H && seen[y * W + x];
    if (S.sp.some((p) => !ok(p.x, p.y))) return false;
    for (const o of S.objs) {
      if (!o.ac || o.ac === "deco" || o.k) continue;
      const L = o.at || [];
      if (L.length && !L.some(([x, y]) => ok(x, y))) return false;
    }
    return true;
  }
  /* um quadrado livre perto de (x,y), a que se chega a pé (sem contar com 'fora') */
  function w2Livre(S, x, y, fora) {
    let best = null,
      bd = 99;
    for (let yy = y - 2; yy <= y + 2; yy++)
      for (let xx = x - 2; xx <= x + 2; xx++) {
        if (!w2Ok(S, xx, yy)) continue;
        if (fora && xx === fora[0] && yy === fora[1]) continue;
        const d = Math.hypot(xx - x, yy - y);
        if (d < bd) {
          bd = d;
          best = [xx, yy];
        }
      }
    return best;
  }
  function w2dPistaB(x, o) {
    const X = w2X(o.x) + 2,
      Y = w2Y(o.y),
      w = o.w * W2T - 4,
      h = o.h * W2T;
    x.fillStyle = "#d9b47a";
    x.fillRect(X, Y, w, h);
    x.fillStyle = "rgba(0,0,0,.25)";
    x.fillRect(X, Y, 4, h);
    x.fillRect(X + w - 4, Y, 4, h);
    x.fillStyle = "rgba(255,255,255,.18)";
    for (let q = 10; q < w - 8; q += 6) x.fillRect(X + q, Y, 0.8, h);
    for (let q = 0; q < 3; q++) for (let r = 0; r <= q; r++) w2Em(x, "🎳", X + w / 2 - q * 6 + r * 12, Y + 6 + q * 6, 7);
  }
  function w2dCampo(x, o, fut) {
    const X = w2X(o.x) + 2,
      Y = w2Y(o.y) + 2,
      w = o.w * W2T - 4,
      h = o.h * W2T - 4;
    x.fillStyle = fut ? "#3f9a43" : "#2f6fb5";
    x.fillRect(X, Y, w, h);
    x.strokeStyle = "rgba(255,255,255,.8)";
    x.lineWidth = 1.5;
    x.strokeRect(X + 3, Y + 3, w - 6, h - 6);
    x.beginPath();
    x.moveTo(X + 3, Y + h / 2);
    x.lineTo(X + w - 3, Y + h / 2);
    x.stroke();
    if (fut) {
      x.beginPath();
      x.arc(X + w / 2, Y + h / 2, 12, 0, Math.PI * 2);
      x.stroke();
      w2Em(x, "⚽", X + w / 2 + 6, Y + h / 2 + 10, 10);
    } else {
      x.fillStyle = "#eee";
      x.fillRect(X + 3, Y + h / 2 - 1.5, w - 6, 3);
    }
  }
  function w2dRecinto(x, o) {
    const X = w2X(o.x) + 2,
      Y = w2Y(o.y) + 2,
      w = o.w * W2T - 4,
      h = o.h * W2T - 4;
    x.fillStyle = "#c9a26b";
    x.fillRect(X, Y, w, h);
    x.fillStyle = "#7aa74e";
    x.fillRect(X + 6, Y + 6, w - 12, h - 18);
    x.strokeStyle = "#5b4636";
    x.lineWidth = 2;
    x.strokeRect(X + 1, Y + 1, w - 2, h - 2);
    for (let q = 0; q < w; q += 8) {
      x.fillStyle = "#5b4636";
      x.fillRect(X + q, Y + h - 6, 2, 6);
    }
  }
  function w2GlowStd(S, x, t) {
    if (S.th.dark < 0.25 && !S.disco) return;
    x.save();
    x.globalCompositeOperation = "lighter";
    for (const l of S.lamps) {
      const g = x.createRadialGradient(l.x, l.y, 0, l.x, l.y, 34);
      g.addColorStop(0, `rgba(${l.c},.42)`);
      g.addColorStop(1, `rgba(${l.c},0)`);
      x.fillStyle = g;
      x.beginPath();
      x.arc(l.x, l.y, 34, 0, Math.PI * 2);
      x.fill();
    }
    if (S.disco) {
      const cx = w2X(S.disco.x == null ? 2.5 : S.disco.x),
        cy = w2Y(S.disco.y == null ? 6.5 : S.disco.y);
      for (let q = 0; q < 6; q++) {
        const a = t * 0.9 + (q * Math.PI) / 3,
          px = cx + Math.cos(a) * 46,
          py = cy + Math.sin(a) * 30;
        x.fillStyle = `hsla(${(q * 60 + t * 40) % 360},90%,65%,.18)`;
        x.beginPath();
        x.arc(px, py, 7, 0, Math.PI * 2);
        x.fill();
      }
    }
    x.restore();
    if (S.th.dark < 0.25) return;
    for (const l of S.lamps) {
      x.fillStyle = `rgba(${l.c},.95)`;
      x.beginPath();
      x.arc(l.x, l.y, 2.2, 0, Math.PI * 2);
      x.fill();
    }
    if (S.disco) {
      const cx = w2X(S.disco.x == null ? 2.5 : S.disco.x),
        cy = w2Y(S.disco.y == null ? 6.5 : S.disco.y) - 30;
      x.fillStyle = "#cfd6df";
      x.beginPath();
      x.arc(cx, cy, 6, 0, Math.PI * 2);
      x.fill();
      x.fillStyle = "rgba(255,255,255,.8)";
      for (let q = 0; q < 5; q++) x.fillRect(cx - 4 + ((q * 3 + Math.floor(t * 6)) % 8), cy - 4 + ((q * 5) % 8), 1.5, 1.5);
    }
  }
  /* ---------- painéis e ações da sala ---------- */
  function w2HomeBiz(S) {
    const c = S.c,
      L = bzStaff(c),
      own = L.filter((x) => cnt[x.i]).length,
      cv = hasCave(c),
      m = mgrC(c);
    return `<div class="w2ph"><span class="w2pe" style="--bc:${c.lk.col}">${c.lk.em}</span><div><b>${esc(c.nm)}</b><small>${eur(bInc(c))}/h · acumula até 12 h${m ? ` · 👔 ${esc(m.nk || m.nm)}` : ""}</small></div></div>
<div class="w2st"><span>💶 Na caixa <b data-w2v="pend">${eur(Math.floor(pend(c)))}</b></span><span>👥 Pessoal <b>${own}/${L.length}</b></span>${cv ? `<span>🕳️ <b>${BX[c.i] && BX[c.i].op && OPT[BX[c.i].op] ? esc(OPT[BX[c.i].op].n) : "Cave vazia"}</b></span>` : ""}</div>
${(ST.w2n || 0) < 4 ? `<p class="w2hint">Toca no chão para andar e nas coisas para as usar${cv ? ". O <b>alçapão</b> desce à cave" : ""}.</p>` : ""}
<div class="w2pb"><button class="bb col" data-w2a="ir:caixa">💶 Caixa</button><button class="bb" data-w2a="ir:cofre">🧺 Cofre</button><button class="bb" data-w2a="ir:ger">👔 Gerir</button><button class="bb" data-w2a="ir:obras">🔨 Obras</button>${cv ? `<button class="bb" data-w2a="ir:alc">🕳️ Cave</button>` : ""}</div>`;
  }
  function w2InfoBiz(S, o) {
    const c = S.c;
    if (o.k === "ev") return w2EvInfo(S, o);
    if (o.k) return w2InfoCh(o);
    if (o.ac === "obras") return `<p class="w2pt">🔨 Obras</p><p class="w2hint">Melhora o ${esc(c.nm)}: equipamento, sala, decoração e segurança.</p>`;
    switch (o.ac) {
      case "col":
        return `<p class="w2pt">💶 ${esc(o.nm)}</p><p class="w2hint">Tem <b data-w2v="pend">${eur(Math.floor(pend(c)))}</b>. O negócio rende ${eur(bInc(c))}/h e a caixa enche até 12 horas.</p>`;
      case "cof":
        return `<p class="w2pt">🧺 Cofre</p><p class="w2hint">Lava até <b data-w2v="lav">${eur(lavAvail(c))}</b> de dinheiro sujo, com uma taxa de ${lavFee(c)}%. Tens ${eur(Math.floor(sujo))} sujos.</p><div class="w2pb"><button class="bb" data-w2a="lav" ${sujo < 1 || lavAvail(c) < 1 ? "disabled" : ""}>🧺 Lavar agora</button></div>`;
      case "ger": {
        const m = mgrC(c);
        return `<p class="w2pt">👔 Gerência</p><p class="w2hint">${m ? `<b>${esc(m.nm)}</b> gere a casa: +${Math.round((mgrMult(c) - 1) * 100)}% de rendimento.` : "Ainda não há gerente. Um gerente com Astúcia e Lábia faz render mais."}</p><div class="w2pb"><button class="bb" data-w2a="gerir">⚙️ Gerir o negócio</button><button class="bb" data-w2a="mgr">👔 ${m ? "Trocar" : "Escolher"} gerente</button></div>`;
      }
      case "pes":
        return w2PesHTML(c);
      case "vaga":
        return `<p class="w2pt">📌 Procura-se pessoal</p><p class="w2hint">Ainda te faltam cartas do pessoal deste negócio. Cada uma que tiveres aparece aqui a trabalhar e dá +5% ao rendimento (até +20%).</p>`;
      case "alc":
        return `<p class="w2pt">🕳️ Alçapão</p><p class="w2hint">Desce à cave: máquinas, mercadoria, carrinha e túneis.</p>`;
      case "semcave":
        return `<p class="w2pt">📦 Arrecadação</p><p class="w2hint">Este negócio não tem cave. Só os negócios a partir de 5 000 € é que têm.</p>`;
      case "sair":
        return `<p class="w2pt">🚪 Porta da rua</p><p class="w2hint">Sai do negócio. Em breve dá para andar pela cidade.</p>`;
      default:
        return `<p class="w2pt">${esc(o.nm || "")}</p>`;
    }
  }
  function w2InfoCh(o) {
    const c = o.c,
      tag = { staff: "👥 Pessoal", mgr: "👔 Gerente", seg: "🛡️ Segurança", cli: "🧍 Cliente", obra: "👷 Trabalhador da cave", eu: "🎭 Tu" }[o.k] || "";
    return `<div class="w2ph">${c ? `<span class="w2pc">${pic(c)}</span>` : `<span class="w2pe">🧍</span>`}<div><b>${esc(o.nm || (o.k === "cli" ? "Cliente" : o.k === "obra" ? "Trabalhador" : ""))}</b><small>${tag}${o.ro ? " · " + esc(o.ro) : ""}</small></div></div>`;
  }
  function w2PesHTML(c) {
    const L = bzStaff(c);
    if (!L.length) return `<p class="w2pt">👥 Pessoal</p><p class="w2hint">Este negócio não tem pessoal de cartas.</p>`;
    return `<p class="w2pt">👥 Pessoal · +${Math.round((bzStaffMult(c) - 1) * 100)}% de rendimento</p><div class="w2pl">${L.map((x) => (cnt[x.i] ? `<span class="w2pi">${pic(x)}<small>${esc(x.nk || x.nm)}</small></span>` : `<span class="w2pi w2nx"><i>❔</i><small>Por descobrir</small></span>`)).join("")}</div>`;
  }
  function w2ActBiz(S, o) {
    const c = S.c,
      me = S.me;
    if (o.k === "ev") return w2EvAct(S, o);
    if (o.ac === "obras") return w2ObPan(S);
    if (o.k) {
      const L = o.k === "cli" ? w2Lines(Math.random() < 0.5 ? "cli" : S.kd) || w2Lines("cli") : o.k === "seg" ? ["Ninguém passa sem eu deixar.", "Tudo calmo, patrão."] : o.k === "mgr" ? ["Os números estão bons, patrão.", "Se aumentar o pessoal, rende mais.", "Assina aqui, se faz favor."] : w2Lines("staff");
      w2Say(o, w2Rnd(L), 2.8);
      return w2Info(o);
    }
    switch (o.ac) {
      case "col": {
        const p = Math.floor(pend(c));
        if (p < 1) {
          w2Say(me, "Ainda não há nada na caixa.", 2);
          return w2Info(o);
        }
        collect(c.i);
        hapt("forte");
        const px = w2X(o.x) + 16,
          py = w2Y(o.y) - 20;
        w2Pop(px, py, "+" + eur(p));
        w2Coins(px, py + 6, 10);
        if (S.regCh) w2Say(S.regCh, "Aqui está, patrão!", 2);
        sfx("coin");
        w2Money();
        return w2Info(o);
      }
      case "cof": {
        w2Info(o);
        if (sujo < 1) return w2Say(me, "Não tenho dinheiro sujo para lavar.", 2.2);
        if (lavAvail(c) < 1) return w2Say(me, "O cofre ainda está cheio. Volto mais logo.", 2.2);
        return;
      }
      case "ger":
      case "pes":
      case "vaga":
      case "semcave":
        return w2Info(o);
      case "alc":
        sfx("flip");
        return w2Fade(() => w2Load("cave", c.i, "alcapao"));
      case "sair":
        me.p = [[me.x, S.H + 0.8]];
        me.arr = () => w2Close();
        W2.busy = 1;
        setTimeout(() => {
          if (W2) W2.busy = 0;
          if (W2 && W2.on) w2Close();
        }, 900);
        return;
      default:
        if (o.fala) w2Say(me, o.fala, 2.6);
        return w2Info(o);
    }
  }
  function w2BtnBiz(S, a, el) {
    const c = S.c;
    if (a.startsWith("ir:")) {
      const o = S.objs.find((q) => q.id === a.slice(3));
      if (o) w2Pick(o);
      return;
    }
    if (a === "eu") return w2EuPan();
    if (a.startsWith("eu:")) return w2EuSet(+a.slice(3));
    if (a.startsWith("ev:")) return w2EvBtn(S, a.slice(3));
    if (a.startsWith("obra:")) return w2ObBuy(c, a.slice(5));
    if (a === "gerir") return bizDlg(c.i);
    if (a === "mgr") return bizDlg(c.i, "mgr");
    if (a === "lav") {
      const s0 = sujo,
        e0 = euros;
      launder(c.i);
      if (euros > e0) {
        hapt("medio");
        const o = S.objs.find((q) => q.id === "cofre");
        w2Pop(w2X(o.x) + 16, w2Y(o.y) - 24, "+" + eur(euros - e0), "#7CFC9A");
        w2Pop(w2X(o.x) + 16, w2Y(o.y) - 8, "−" + eur(Math.floor(s0 - sujo)) + " sujos", "#ffb3b3");
        sfx("coin");
      }
      w2Money();
      return w2Info(S.objs.find((q) => q.id === "cofre"));
    }
  }
  /* ---------- escolher a personagem ---------- */
  function w2EuPan() {
    const me = w2MeCard(),
      L = D.filter((x) => !x.kind && cnt[x.i])
        .sort((a, b) => (b.i === me.i) - (a.i === me.i) || ["Mítica", "Lendária", "Épica", "Rara", "Comum"].indexOf(a.r) - ["Mítica", "Lendária", "Épica", "Rara", "Comum"].indexOf(b.r))
        .slice(0, 60);
    w2Pan(`<p class="w2pt">🎭 Com quem andas?</p><p class="w2hint">Escolhe uma carta tua. É essa pessoa que anda pelas salas.</p><div class="w2pl w2eul">${L.map((x) => `<button class="w2pi ${x.i === me.i ? "on" : ""}" data-w2a="eu:${x.i}" aria-label="Andar com ${esc(x.nm)}">${pic(x)}<small>${esc(x.nk || x.nm)}</small></button>`).join("")}</div><button class="w2pk" data-w2a="casa" aria-label="Fechar">✕</button>`);
  }
  function w2EuSet(i) {
    if (!D[i] || !cnt[i]) return;
    ST.w2me = i;
    save();
    const S = W2.S,
      c = D[i];
    S.me.lk = w2LookC(c);
    S.me.nm = c.nm;
    S.me.c = c;
    w2Say(S.me, "Agora sou eu!", 1.8);
    w2Home();
  }
  /* ---------- a cave ---------- */
  function w2Cave(i, de) {
    const c = D[i],
      S = w2New("cave", c),
      b = BX[i] || {},
      op = b.op && OPT[b.op] ? b.op : null,
      cat = op ? gdCat(op) : null;
    S.th = w2Theme("cave", c);
    S.kd = "cave";
    S.ti = `🕳️ Cave · ${c.nm}`;
    S.su = op ? `${OPT[op].n} · ${eur(opInc(c))} sujos/h` : "Sem operação montada";
    S.op = op;
    S.cat = cat;
    S.catIc = cat ? gdCats()[cat][0] : "📦";
    S.off = b.off > Date.now() || !!PR.on;
    S.opOn = opOn(c);
    S.opInc = op ? opInc(c) : 0;
    S.stk = stkOf(c);
    S.jam = !!op && cvJam(c);
    if (S.jam) S.su += " · ⚠️ máquina encravada";
    S.fl = 1;
    S.wall.push({ t: "canos", x: 2, w: 6 });
    S.wall.push({ t: "icone", x: 3, w: 2, ic: op ? OPT[op].n.split(" ")[0] : "🕳️" });
    cvList(c)
      .slice(0, 3)
      .forEach((ci, q) => S.wall.push({ t: "icone", x: 5 + q, w: 1, ic: D[ci].lk.ic || "🧱" }));
    if (S.off) S.wall.push({ t: "fita", x: 2, w: 5 });
    w2Add(S, { id: "esc", t: "esc", x: 0, y: 0, w: 2, h: 1, st: true, hz: 46, tp: 0, dr: w2dEscada, ac: "subir", nm: "Escadas para o negócio", at: [[0, 0], [1, 0]], bd: () => "⬆️" });
    w2Add(S, { id: "op", t: "secr", x: 3, y: 0, w: 2, h: 1, hz: 14, dr: w2dSecr, scr: op ? "#7CFC9A" : "#5f6b7a", ic: op ? OPT[op].n.split(" ")[0] : "📋", c1: "#5b5b63", c2: "#3a3a40", ac: "op", nm: "Bancada da operação", at: [[3, 1], [4, 1]], bd: () => (op ? "" : "☠️") });
    /* máquinas */
    const nm = op ? 2 + (lvl(c) >= 2 ? 1 : 0) + (lvl(c) >= 4 ? 1 : 0) : 2,
      MP = [
        [1, 3],
        [4, 3],
        [1, 6],
        [4, 6],
      ];
    for (let q = 0; q < nm; q++) {
      const [x, y] = MP[q];
      if (op) {
        const jm = S.jam && q === c.i % nm;
        w2Add(S, { id: "m" + q, t: "maq", x, y, w: 2, h: 1, hz: 15, tp: 14, an: true, dr: w2dMaq, cat, ic: S.catIc, ac: "maq", jam: jm, nm: OPT[op].n.replace(/^\S+\s/, ""), bd: jm ? () => (S.jam ? "⚠️ Encravada" : "") : null });
        const wk = w2Ch({ k: "obra", x: x + (q % 2), y: y - 1, d: 0, hx: x + (q % 2), hy: y - 1, hd: 0, lk: w2LookR(i * 31 + q * 7), nm: "Trabalhador", ro: gdName(op), ai: w2AiObra, wk: S.opOn && !S.off && !jm, wt: 2 + q * 3 });
        if (jm) {
          wk.jam = 1;
          setTimeout(() => W2 && W2.S === S && S.jam && w2Say(wk, "Chefe, a máquina encravou!", 2.6), 1500);
        }
        S.ch.push(wk);
      } else w2Add(S, { id: "m" + q, t: "cx", x, y, w: 2, h: 1, hz: 12, dr: w2dCx, c1: "#cfcfcf", c2: "#9a9a9a", ic: ["🧹"], ins: 4, ac: "vazio", nm: "Mesa vazia" });
    }
    /* mercadoria e carrinha */
    w2Add(S, { id: "stk", t: "pilha", x: 7, y: 2, w: 3, h: 3, hz: 26, tp: 20, an: true, dr: w2dPilha, ac: "stk", nm: "Mercadoria", bd: () => (S.stk >= 1 ? "📦 " + eur(S.stk) : "") });
    w2Add(S, { id: "van", t: "van", x: 6, y: 8, w: 3, h: 2, hz: 18, tp: 8, dr: w2dVan, ac: "van", nm: "Carrinha", bd: () => (S.stk >= 1 ? "🚐" : "") });
    S.bay = [6, 8];
    /* o resto da cave: prateleiras, descanso, gerador e bidões */
    w2Add(S, { id: "prt", t: "cx", x: 0, y: 2, w: 1, h: 2, hz: 30, dr: w2dCx, c1: "#6b5a48", c2: "#4a3d30", ic: ["🧰", "🔦"], isz: 11, fd: "gav", ac: "deco", nm: "Prateleira", fala: "Lanternas, fita-cola e um pé de cabra. O kit do costume." });
    w2Add(S, { id: "pausa", t: "mesa", x: 2, y: 9, hz: 12, tp: 4, dr: w2dMesa, ic: "☕", c1: "#8a7a6a", ac: "deco", nm: "Mesa do intervalo", fala: "Aqui ninguém trabalha. Oficialmente." });
    w2Add(S, { x: 1, y: 9, st: true, dr: w2dCad, d: 2, c1: "#5a4a3a" });
    w2Add(S, { x: 3, y: 9, st: true, dr: w2dCad, d: 1, c1: "#5a4a3a" });
    w2Add(S, { id: "ger2", t: "ger", x: 4, y: 10, hz: 20, an: true, dr: w2dGer, ac: "deco", nm: "Gerador", fala: "Se isto vai abaixo, ficamos às escuras." });
    [5, 6].forEach((y) => w2Add(S, { t: "bid", x: 9, y, hz: 24, dr: w2dPipa, c1: y === 5 ? "#2a5a8a" : "#8a2a2a", lb: y === 5 ? "ÁGUA" : "", ac: "deco", nm: "Bidão", fala: "Melhor não perguntar o que está aqui dentro." }));
    /* túneis */
    const TP = [
        { x: 8, y: 0, lado: "f", at: [[8, 1]] },
        { x: 0, y: 5, lado: "e", at: [[0, 5]] },
        { x: 0, y: 8, lado: "e", at: [[0, 8]] },
      ],
      TN = tnOf(i);
    TN.slice(0, 3).forEach((tn, q) => {
      const ok = tnBuilt(tn.k),
        p = TP[q];
      w2Add(S, { id: "tn" + q, t: "tun", x: p.x, y: p.y, st: true, hz: p.lado === "f" ? 46 : 6, tp: 0, dr: w2dTunel, lado: p.lado, ok, to: tn.o, tk: tn.k, ac: "tun", nm: "Túnel para o " + D[tn.o].nm, at: p.at, bd: () => (ok ? "⛏️" : "🚧") });
    });
    if (TN.length < 3) {
      const p = TP[TN.length];
      w2Add(S, { id: "cavar", t: "tun", x: p.x, y: p.y, st: true, hz: p.lado === "f" ? 46 : 6, tp: 0, dr: (x, o) => w2dCavar(x, o), lado: p.lado, ac: "cavar", nm: "Parede para escavar", at: p.at });
    }
    /* luzes */
    [
      [1, 1],
      [5, 2],
      [2, 5],
      [5, 7],
      [8, 5],
      [8, 9],
      [1, 9],
    ].forEach(([x, y]) => w2Lamp(S, x, y, 118, S.off ? "255,90,90" : "255,200,120"));
    /* personagem */
    let me;
    if (de && de.startsWith("tunel:")) {
      const from = +de.slice(6),
        q = TN.findIndex((t) => t.o === from),
        p = TP[q > -1 ? q : 0];
      me = w2Me(p.at[0][0], p.at[0][1]);
      me.d = p.lado === "f" ? 0 : 2;
      if (p.lado !== "f") me.p = [[p.at[0][0] + 1, p.at[0][1]]];
    } else if (de === "fica") me = w2Me(3, 2);
    else {
      me = w2Me(1, 0);
      me.d = 0;
      me.p = [[1, 1]];
    }
    S.me = me;
    S.ch.push(me);
    S.tick = () => {
      if (Math.floor(W2.t) !== S.tk) {
        S.tk = Math.floor(W2.t);
        S.stk = stkOf(c);
      }
      if (S.rz) w2RzTick(S);
    };
    S.pick = (t) => t.id === "stk" && S.rz && !S.rz.fim && w2RzTap(S);
    if (de !== "fica") setTimeout(() => W2 && W2.S === S && w2RzTry(S), 2500);
    S.glow = (x, t) => {
      w2GlowStd(S, x, t);
      for (let q = 0; q < (RM ? 6 : 16); q++) {
        const px = (q * 53 + t * (6 + (q % 3) * 3)) % S.LW,
          py = W2WT + ((q * 97 + Math.sin(t * 0.5 + q) * 20 + t * 4) % (S.H * W2T));
        x.fillStyle = "rgba(255,240,200,.16)";
        x.fillRect(px, py, 1.3, 1.3);
      }
    };
    S.home = () => w2HomeCave(S);
    S.info = (o) => w2InfoCave(S, o);
    S.act = (o) => w2ActCave(S, o);
    S.btn = (a, el) => w2BtnCave(S, a, el);
    S.live = (k) => (k === "stk" ? eur(S.stk) : k === "rz" && S.rz ? Math.max(0, Math.ceil(S.rz.dur - (W2.t - S.rz.t0))) + " s" : null);
    return S;
  }
  function w2dCavar(x, o) {
    if (o.lado === "f") {
      const X = w2X(o.x) + 4;
      x.strokeStyle = "rgba(255,255,255,.35)";
      x.setLineDash([3, 3]);
      x.lineWidth = 1.2;
      w2RR(x, X, 18, W2T - 8, W2WT - 18, 8);
      x.stroke();
      x.setLineDash([]);
      w2Em(x, "⛏️", X + (W2T - 8) / 2, 40, 12);
    } else {
      const Y = w2Y(o.y);
      x.strokeStyle = "rgba(255,255,255,.35)";
      x.setLineDash([3, 3]);
      x.lineWidth = 1.2;
      x.strokeRect(W2B + 1, Y + 3, 10, W2T - 6);
      x.setLineDash([]);
      w2Em(x, "⛏️", W2B + 16, Y + 16, 11);
    }
  }
  function w2HomeCave(S) {
    const c = S.c,
      op = S.op,
      tn = tnOf(c.i).filter((t) => tnBuilt(t.k)).length;
    return `<div class="w2ph"><span class="w2pe" style="--bc:#3a2a1e">🕳️</span><div><b>Cave · ${esc(c.nm)}</b><small>${op ? `${esc(OPT[op].n)} · ${eur(S.opInc)} sujos/h` : "Ainda sem operação"}${S.off ? " · 🚨 selada" : ""}</small></div></div>
<div class="w2st">${S.jam ? `<span class="w2warn">⚠️ Encravada</span>` : ""}<span>📦 Mercadoria <b data-w2v="stk">${eur(S.stk)}</b></span><span>🕵️ PJI <b>${Math.round(POL.pj)}%</b></span><span>⛏️ Túneis <b>${tn}</b></span></div>
${(ST.w2n || 0) < 4 || !op ? `<p class="w2hint">${op ? "A mercadoria junta-se nas caixas até 24 h. A <b>carrinha</b> leva-a a um negociante." : "Toca na <b>bancada</b> para montar uma operação."}</p>` : ""}
<div class="w2pb">${op ? `<button class="bb col" data-w2a="ir:van">🚐 Carrinha</button>` : ""}<button class="bb" data-w2a="ir:op">☠️ Operação</button><button class="bb" data-w2a="ir:esc">⬆️ Subir</button></div>`;
  }
  function w2InfoCave(S, o) {
    const c = S.c,
      op = S.op;
    if (o.k) return w2InfoCh(o);
    switch (o.ac) {
      case "op":
        return `<p class="w2pt">☠️ Operação</p><p class="w2hint">${op ? `<b>${esc(OPT[op].n)}</b>: ${eur(S.opInc)} sujos/h. ${esc(OPT[op].d || "")}${S.off ? " 🚨 A PJ selou a cave por uns tempos." : ""}` : "A cave está vazia. Uma operação rende dinheiro sujo, mas faz subir a investigação da PJI."}</p><div class="w2pb"><button class="bb" data-w2a="opset">${op ? "⚙️ Mudar operação" : "☠️ Montar operação"}</button></div>`;
      case "maq":
        return `<p class="w2pt">${S.catIc} ${esc(o.nm)}</p><p class="w2hint">Aqui faz-se ${esc(gdName(op))}. ${S.opOn ? "Está a trabalhar." : "Está parada."}</p>`;
      case "stk":
      case "van":
        return `<p class="w2pt">${o.ac === "van" ? "🚐 Carrinha" : "📦 Mercadoria"}</p><p class="w2hint">Há <b data-w2v="stk">${eur(S.stk)}</b> em ${esc(op ? gdName(op) : "mercadoria")}. Um negociante paga o valor todo (e mais, se gostar). À porta só dá 60%, em sujo.</p><div class="w2pb"><button class="bb col" data-w2a="carrinha" ${S.stk < 1 ? "disabled" : ""}>🚐 Levar a um negociante</button><button class="bb" data-w2a="porta" ${S.stk < 1 ? "disabled" : ""}>🏪 Vender à porta</button></div>`;
      case "tun": {
        const ok = tnBuilt(o.tk),
          d = D[o.to];
        return `<p class="w2pt">⛏️ ${esc(o.nm)}</p><p class="w2hint">${ok ? (biz[o.to] && hasCave(d) ? "Liga esta cave à do outro lado. Dá para passar por aqui." : "Liga a um negócio que já não é teu, ou sem cave.") : `Ainda estão a escavar. Falta ${obLeft(OB.lk[o.tk])}.`}</p>`;
      }
      case "cavar":
        return `<p class="w2pt">⛏️ Escavar um túnel</p><p class="w2hint">Um túnel liga esta cave a outro negócio teu: junta a mercadoria e esconde as carrinhas.</p><div class="w2pb"><button class="bb" data-w2a="tunsel">⛏️ Escolher o destino</button></div>`;
      case "subir":
        return `<p class="w2pt">⬆️ Escadas</p><p class="w2hint">Volta para o ${esc(c.nm)}.</p>`;
      case "vazio":
        return `<p class="w2pt">🧹 Mesa vazia</p><p class="w2hint">Monta uma operação para pôr isto a trabalhar.</p><div class="w2pb"><button class="bb" data-w2a="opset">☠️ Montar operação</button></div>`;
      default:
        return `<p class="w2pt">${esc(o.nm || "")}</p>`;
    }
  }
  function w2ActCave(S, o) {
    const c = S.c,
      me = S.me;
    if (o.k) {
      w2Say(o, S.off ? "A PJ esteve cá. Calma com isto." : w2Rnd(w2Lines("obra")), 2.6);
      return w2Info(o);
    }
    switch (o.ac) {
      case "subir":
        sfx("flip");
        return w2Fade(() => w2Load("biz", c.i, "alcapao"));
      case "tun": {
        const d = D[o.to];
        if (!tnBuilt(o.tk)) {
          w2Say(me, "Ainda não dá para passar.", 2);
          return w2Info(o);
        }
        if (!biz[o.to] || !hasCave(d)) {
          w2Say(me, "Do outro lado já não é nosso.", 2);
          return w2Info(o);
        }
        sfx("flip");
        return w2Fade(() => w2Load("cave", o.to, "tunel:" + c.i));
      }
      case "maq":
        if (o.jam && S.jam) {
          cvFix(c);
          S.jam = false;
          S.stk = stkOf(c);
          S.su = S.su.replace(" · ⚠️ máquina encravada", "");
          $("w2Su").textContent = S.su;
          S.ch.filter((h) => h.jam).forEach((h) => {
            h.jam = 0;
            h.wk = true;
            w2Say(h, "Já trabalha! Obrigado, chefe.", 2.2);
          });
          w2Pop(w2X(o.x) + 32, w2Y(o.y) - 26, "🔧 Arranjada!", "#7CFC9A");
          sfx("lock");
          hapt("medio");
          toast("🔧 Arranjaste a máquina. A cave volta a produzir a 100%.", "ok");
          return w2Home();
        }
        if (S.ch.some((h) => h.k === "obra")) {
          const w = S.ch.filter((h) => h.k === "obra").sort((a, b) => Math.hypot(a.x - me.x, a.y - me.y) - Math.hypot(b.x - me.x, b.y - me.y))[0];
          w2Say(w, S.off ? "Está tudo parado por causa da PJ." : w2Rnd(w2Lines("obra")), 2.4);
        }
        return w2Info(o);
      default:
        if (o.fala) w2Say(me, o.fala, 2.4);
        return w2Info(o);
    }
  }
  function w2BtnCave(S, a) {
    const c = S.c;
    if (a.startsWith("ir:")) {
      const o = S.objs.find((q) => q.id === a.slice(3));
      if (o) w2Pick(o);
      return;
    }
    if (a === "eu") return w2EuPan();
    if (a.startsWith("eu:")) return w2EuSet(+a.slice(3));
    if (a === "opset") return bizDlg(c.i, "op");
    if (a === "tunsel") return bizDlg(c.i, "tun");
    if (a === "carrinha") {
      w2Close();
      return vdOpen(c.i, null);
    }
    if (a === "porta") {
      const s0 = sujo;
      vdPort(c.i);
      S.stk = stkOf(c);
      if (sujo > s0) {
        const o = S.objs.find((q) => q.id === "van");
        w2Pop(w2X(o.x) + 48, w2Y(o.y) - 10, "+" + eur(Math.floor(sujo - s0)) + " sujos", "#ffd27a");
        w2Coins(w2X(o.x) + 48, w2Y(o.y), 8);
      }
      w2Money();
      return w2Info(S.objs.find((q) => q.id === "van"));
    }
  }
  /* entradas: mapa, Negócios, caves e janela de gestão */
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-w2biz],[data-w2cave]");
    if (!t) return;
    e.preventDefault();
    try {
      if (t.dataset.w2cave != null) w2Open("cave", +t.dataset.w2cave, "escada");
      else w2Open("biz", +t.dataset.w2biz, "porta");
    } catch (er) {
      errLog("w2Open: " + er.message, er.stack);
      toast("Não deu para entrar agora. Tenta outra vez.");
      try {
        w2Close();
      } catch (e2) {}
    }
  });
