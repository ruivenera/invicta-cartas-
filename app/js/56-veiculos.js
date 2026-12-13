  /* ================= Invicta 16.8: veículos nas bases (garagem, heliporto e doca) ================= */
  /* Cada base tem uma garagem à parte, com os veículos descobertos: os carros e as motas nos lugares de
     estacionamento, os helicópteros no heliporto e os barcos na doca. A Família guarda os seus; cada força guarda
     a sua frota. Entra-se pela base (botão no painel ou portão da garagem). Só funções aqui. */
  function vkBody(c) {
    return (c.lk && c.lk.body) || "car";
  }
  function vkKind(c) {
    const b = vkBody(c);
    if (b === "heli") return "ar";
    if (b === "boat" || b === "speed" || b === "jet") return "agua";
    if (b === "tram" || b === "funi") return null; /* carris: não cabem na garagem */
    return "chao";
  }
  function vkSmall(c) {
    return ["moto", "bike", "vespa", "scoot", "quad"].includes(vkBody(c));
  }
  function vkForce(c) {
    return c.lk && c.lk.law ? c.lk.liv || (c.lk.body === "apc" ? "army" : "pji") : null;
  }
  /* a frota de quem: "fam" (a Família) ou uma força */
  function vkAll(ow) {
    return D.filter((c) => c.kind === "car" && vkKind(c) && (ow === "fam" ? !(c.lk && c.lk.law) : vkForce(c) === ow));
  }
  function vkList(ow) {
    return vkAll(ow).filter((c) => cnt[c.i]);
  }
  function vkHomeBtn(ow) {
    const n = vkList(ow).length;
    return `<div class="w2pb"><button class="bb w2gar" data-w2a="gar">🚗 Garagem e heliporto<small>${n ? `${n} ${n === 1 ? "veículo" : "veículos"}` : "ainda vazia"}</small></button></div>`;
  }
  function vkGo(ow) {
    if (["pji", "gni", "psi", "army"].includes(ow)) return scOpen(ow + "-gar");
    w2Fade(() => w2Load("gar", ow, "porta"));
  }
  /* ---------- desenho ---------- */
  function w2dLugar(x, o) {
    const X = w2X(o.x),
      Y = w2Y(o.y),
      w = o.w * W2T,
      h = o.h * W2T;
    x.strokeStyle = "rgba(255,255,255,.55)";
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(X + 2, Y + h - 2);
    x.lineTo(X + 2, Y + 3);
    x.lineTo(X + w - 2, Y + 3);
    x.lineTo(X + w - 2, Y + h - 2);
    x.stroke();
  }
  function w2dMota(x, o) {
    const cx = w2X(o.x) + (o.w * W2T) / 2,
      Y = w2Y(o.y) + 10,
      h = o.h * W2T - 20,
      c = o.c1 || "#e63946";
    w2Sh(x, cx, Y + h / 2 + 3, 9, h / 2, 0.3);
    x.fillStyle = "#16171d";
    x.fillRect(cx - 3, Y - 2, 6, 12);
    x.fillRect(cx - 3, Y + h - 10, 6, 12);
    x.fillStyle = shade(c, 0.7);
    w2RR(x, cx - 6, Y + 8, 12, h - 16, 5);
    x.fill();
    x.fillStyle = c;
    w2RR(x, cx - 5, Y + 7, 10, h - 18, 4);
    x.fill();
    x.fillStyle = "#222";
    x.fillRect(cx - 9, Y + 6, 18, 2.5);
  }
  function w2dHeli(x, o) {
    const cx = w2X(o.x) + (o.w * W2T) / 2,
      cy = w2Y(o.y) + (o.h * W2T) / 2,
      r = (Math.min(o.w, o.h) * W2T) / 2 - 3,
      c = o.c1 || "#141414";
    x.fillStyle = "#3d4048";
    x.beginPath();
    x.arc(cx, cy, r, 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = "#f2c14e";
    x.lineWidth = 3;
    x.beginPath();
    x.arc(cx, cy, r - 5, 0, Math.PI * 2);
    x.stroke();
    if (!o.vc) {
      w2Tx(x, "H", cx, cy + 1, 30, "rgba(255,255,255,.85)", 900);
      return;
    }
    w2Sh(x, cx + 3, cy + 6, 24, 10, 0.35);
    x.fillStyle = shade(c, 0.75);
    x.fillRect(cx + 8, cy - 2, 30, 5);
    x.fillRect(cx + 34, cy - 7, 4, 14);
    x.fillStyle = c;
    w2RR(x, cx - 22, cy - 11, 34, 22, 11);
    x.fill();
    x.fillStyle = "#bfe3ff";
    w2RR(x, cx - 20, cy - 7, 11, 14, 5);
    x.fill();
    x.strokeStyle = "rgba(20,20,20,.75)";
    x.lineWidth = 2.5;
    x.beginPath();
    x.moveTo(cx - 34, cy - 18);
    x.lineTo(cx + 26, cy + 18);
    x.moveTo(cx - 34, cy + 18);
    x.lineTo(cx + 26, cy - 18);
    x.stroke();
  }
  function w2dDoca(x, o) {
    const X = w2X(o.x),
      Y = w2Y(o.y),
      w = o.w * W2T,
      h = o.h * W2T,
      g = x.createLinearGradient(0, Y, 0, Y + h);
    g.addColorStop(0, "#2b6f9a");
    g.addColorStop(1, "#174a6b");
    x.fillStyle = g;
    x.fillRect(X, Y, w, h);
    x.strokeStyle = "rgba(255,255,255,.22)";
    x.lineWidth = 1.5;
    for (let yy = Y + 8; yy < Y + h; yy += 12) {
      x.beginPath();
      for (let xx = X + 4; xx < X + w - 4; xx += 12) {
        x.moveTo(xx, yy);
        x.quadraticCurveTo(xx + 3, yy - 3, xx + 6, yy);
      }
      x.stroke();
    }
  }
  function w2dBarco(x, o) {
    const X = w2X(o.x) + 4,
      Y = w2Y(o.y) + 6,
      w = o.w * W2T - 8,
      h = o.h * W2T - 12,
      c = o.c1 || "#ecf0f1";
    w2Sh(x, X + w / 2, Y + h / 2 + 4, w / 2, h / 2, 0.25);
    x.fillStyle = shade(c, 0.7);
    x.beginPath();
    x.moveTo(X, Y + 2);
    x.lineTo(X + w - 12, Y + 2);
    x.quadraticCurveTo(X + w, Y + h / 2, X + w - 12, Y + h);
    x.lineTo(X, Y + h);
    x.closePath();
    x.fill();
    x.fillStyle = c;
    x.beginPath();
    x.moveTo(X + 2, Y);
    x.lineTo(X + w - 13, Y);
    x.quadraticCurveTo(X + w - 2, Y + h / 2 - 1, X + w - 13, Y + h - 2);
    x.lineTo(X + 2, Y + h - 2);
    x.closePath();
    x.fill();
    x.fillStyle = "rgba(0,0,0,.25)";
    w2RR(x, X + 10, Y + 4, w * 0.35, h - 10, 3);
    x.fill();
  }
  function w2dPortao(x, o) {
    const X = w2X(o.x) + 3,
      Y = w2Y(o.y) + 3,
      w = o.w * W2T - 6,
      h = o.h * W2T - 8;
    x.fillStyle = "#6b7079";
    w2RR(x, X, Y, w, h, 3);
    x.fill();
    x.strokeStyle = "rgba(0,0,0,.35)";
    x.lineWidth = 1.5;
    for (let yy = Y + 4; yy < Y + h; yy += 5) {
      x.beginPath();
      x.moveTo(X + 2, yy);
      x.lineTo(X + w - 2, yy);
      x.stroke();
    }
    w2Tx(x, o.lb || "GARAGEM", X + w / 2, Y + h / 2, 7, "#fff", 900);
  }
  /* ---------- a garagem ---------- */
  /* a primeira garagem tem o heliporto e a doca; se houver muitos carros, há mais garagens ao lado (só carros) */
  function vkPages(ow) {
    const L = vkList(ow),
      chao = L.filter((c) => vkKind(c) === "chao").length,
      p1 = 12 + (L.some((c) => vkKind(c) === "agua") ? 0 : 4) - (L.some((c) => vkKind(c) === "ar") ? 2 : 0);
    return 1 + Math.max(0, Math.ceil((chao - p1) / 16));
  }
  function w2Gar(id, de) {
    const [ow, pg0] = String(id).split("/"),
      pg = Math.max(1, +pg0 || 1),
      fam = ow === "fam",
      L = vkList(ow),
      col = fam ? "#c9a15a" : POLF[ow].col,
      S = w2New("gar", { i: id, nm: "Garagem", lk: { em: "🚗", col } }, 12),
      A = (o) => w2Add(S, Object.assign({ ac: "deco" }, o)),
      chao0 = L.filter((c) => vkKind(c) === "chao"),
      ar = pg > 1 ? [] : L.filter((c) => vkKind(c) === "ar"),
      agua = pg > 1 ? [] : L.filter((c) => vkKind(c) === "agua"),
      p1 = 12 + (L.some((c) => vkKind(c) === "agua") ? 0 : 4) - (L.some((c) => vkKind(c) === "ar") ? 2 : 0),
      chao = pg > 1 ? chao0.slice(p1 + (pg - 2) * 16) : chao0;
    S.kd = "gar";
    S.gar = ow;
    S.pg = pg;
    S.pgs = vkPages(ow);
    S.ti = (fam ? "🚗 Garagem da Família Venera" : `${fqEmo(ow)} Garagem · ${fqDefs()[ow].n}`) + (S.pgs > 1 ? ` · ${pg}/${S.pgs}` : "");
    S.su = L.length ? `${chao.length} na garagem${ar.length ? ` · ${ar.length} no heliporto` : ""}${agua.length ? ` · ${agua.length} na doca` : ""}` : "Ainda sem veículos: saem nos pacotes";
    S.th = { fl: "cimento", f1: "#55585f", f2: "#4f5258", wl: fam ? "#4a2c1a" : "#3a3d44", wb: fam ? "tijolo" : "", dark: 0.22 };
    S.door = [4, 5];
    S.fach = !fam;
    w2Mat(S);
    /* porta de volta para dentro da base */
    A({ x: 4, y: 0, w: 2, h: 1, hz: 14, dr: w2dPortao, lb: pg > 1 ? "VOLTAR" : "ENTRAR", ac: "volta", nm: pg > 1 ? "Voltar à primeira garagem" : "Porta para a base", at: [[4, 1], [5, 1]] });
    /* heliporto no canto de cima, à direita */
    let slots = [0, 3, 6].flatMap((y) => [0, 2, 6, 8].map((x) => [x, y]));
    if (ar.length) {
      w2FZ(S, 7, 0, 9, 2, "cimento", "#6b6f78", "#656972");
      A({ x: 7, y: 0, w: 3, h: 3, dr: w2dHeli, c1: ar[0].lk.col, vc: ar[0], nm: ar[0].nm, fala: "Pronto a levantar voo." });
      slots = slots.filter(([x, y]) => !(y === 0 && x >= 6));
    }
    /* doca com os barcos em baixo, e um pontão ao meio até ao portão */
    if (agua.length) {
      w2FZ(S, 4, 9, 5, 11, "madeira", "#8a6a4a", "#7d5f42");
      /* a água é chão (desenha-se primeiro, por baixo dos barcos) mas não se pisa */
      A({ x: 0, y: 9, w: 4, h: 2, fl: true, so: true, dr: w2dDoca, nm: "Doca", fala: "Água do Douro, salgada a esta hora." });
      A({ x: 6, y: 9, w: 4, h: 2, fl: true, so: true, dr: w2dDoca, nm: "Doca", fala: "Água do Douro, salgada a esta hora." });
      [
        [0, 9],
        [6, 9],
        [2, 10],
        [8, 10],
        [2, 9],
        [8, 9],
        [0, 10],
        [6, 10],
      ]
        .slice(0, agua.length)
        .forEach(([x, y], q) => {
          const c = agua[q];
          A({ x, y, w: 2, h: 1, dr: w2dBarco, c1: c.lk.col, vc: c, nm: c.nm, fala: "Amarrado à doca." });
        });
    } else slots = slots.concat([0, 2, 6, 8].map((x) => [x, 9]));
    slots.forEach(([x, y], q) => {
      const c = chao[q];
      A({ x, y, w: 2, h: 2, fl: true, so: false, dr: w2dLugar, nm: "Lugar de estacionamento", fala: c ? "" : "Lugar livre." });
      if (c) A({ x, y, w: 2, h: 2, dr: vkSmall(c) ? w2dMota : w2dCarro, c1: c.lk.col, vc: c, nm: c.nm, fala: "Pronto para a fuga." });
    });
    S.mais = Math.max(0, chao.length - slots.length);
    if (S.mais) A({ x: 9, y: 11, dr: w2dPortao, lb: "➡", ac: "mais", nm: "Garagem ao lado", fala: `Mais ${S.mais} veículos na garagem ao lado.` });
    [
      [2, 2],
      [7, 2],
      [2, 5],
      [7, 5],
      [2, 8],
      [7, 8],
    ].forEach(([x, y]) => w2Lamp(S, x, y, 120, "250,245,225"));
    let me;
    if (de === "fica") me = w2Me(4, 2);
    else {
      me = w2Me(4.5, S.H + 0.6);
      me.p = [
        [4, S.H - 1],
        [4, 8],
      ];
      me.d = 3;
    }
    S.me = me;
    S.ch.push(me);
    S.glow = (x, t) => w2GlowStd(S, x, t);
    S.home = () => w2HomeGar(S);
    S.info = (o) => w2InfoGar(S, o);
    S.act = (o) => w2ActGar(S, o);
    S.btn = (a) => w2BtnGar(S, a);
    return S;
  }
  function vkListHTML(ow) {
    return `<div class="w2pl fqpl">${vkAll(ow)
      .map((c) =>
        cnt[c.i]
          ? `<button class="w2pi" data-w2a="carta:${c.i}" aria-label="${esc(c.nm)}">${pic(c)}<small>${esc(c.nk || c.nm)}</small></button>`
          : `<span class="w2pi w2nx"><i>❔</i><small>Por descobrir</small></span>`,
      )
      .join("")}</div>`;
  }
  function w2HomeGar(S) {
    const ow = S.gar,
      L = vkList(ow),
      T = vkAll(ow);
    return `<div class="w2ph"><span class="w2pe" style="--bc:${ow === "fam" ? "#c9a15a" : POLF[ow].col}">🚗</span><div><b>${ow === "fam" ? "Garagem da Família Venera" : "Frota · " + esc(fqDefs()[ow].n)}</b><small>🃏 ${L.length} de ${T.length} veículos descobertos</small></div></div>
<p class="w2hint">Carros e motas na garagem, helicópteros no heliporto e barcos na doca.${S.mais ? ` Há mais ${S.mais} na garagem ao lado.` : ""}</p>${vkListHTML(ow)}<div class="w2pb">${S.mais ? `<button class="bb col" data-w2a="mais">➡️ Garagem ao lado · mais ${S.mais}</button>` : ""}<button class="bb" data-w2a="volta">↩️ ${S.pg > 1 ? "Primeira garagem" : "Voltar para dentro"}</button></div>`;
  }
  function w2InfoGar(S, o) {
    if (o.vc) {
      const c = o.vc;
      return `<div class="w2ph"><span class="w2pc">${pic(c)}</span><div><b>${esc(c.nm)}</b><small>${vkKind(c) === "ar" ? "🚁 No heliporto" : vkKind(c) === "agua" ? "⚓ Na doca" : "🅿️ Na garagem"} · ${esc(c.r)}</small></div></div><div class="w2pb"><button class="bb" data-w2a="carta:${c.i}">🃏 Ver a carta</button></div>`;
    }
    if (o.k) return w2InfoCh(o);
    return `<p class="w2pt">${esc(o.nm || "")}</p>`;
  }
  function w2ActGar(S, o) {
    if (o.ac === "volta" || o.ac === "mais") return w2BtnGar(S, o.ac);
    if (o.k) return w2Info(o);
    if (o.fala) w2Say(S.me, o.fala, 2.2);
    return w2Info(o);
  }
  function w2BtnGar(S, a) {
    if (a.startsWith("carta:")) return fqView(+a.slice(6));
    if (a === "mais") return w2Fade(() => w2Load("gar", `${S.gar}/${S.pg + 1}`, "fica"));
    if (a === "volta") {
      const ow = S.gar;
      if (S.pg > 1) return w2Fade(() => w2Load("gar", ow, "fica"));
      return w2Fade(() => (ow === "fam" ? w2Load("base", null, "fica") : w2Load("fq", ow, "fica")));
    }
  }
