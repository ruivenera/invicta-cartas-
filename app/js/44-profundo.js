  /* ================= Invicta 16.2: jogo mais fundo dentro das salas ================= */
  /* Obras (melhorias compradas dentro de cada negócio, que mudam a sala e o rendimento), acontecimentos
     (fiscal da ASAE, carteirista, cliente desordeiro, crítico), avarias e rusgas nas caves,
     e regatear a próxima entrega com o negociante. Só funções neste módulo. */
  function w2ObDef() {
    return [
      ["eq", "🛠️", "Equipamento", "Máquinas e balcão novos: +6% de rendimento por nível."],
      ["sa", "🪑", "Sala maior", "Mais lugares e mais clientes: +4% de rendimento por nível."],
      ["de", "🖼️", "Decoração", "Quadros, tapetes e luzes: +4% de rendimento por nível."],
      ["se", "📹", "Segurança", "Câmaras e alarme: +1 na defesa contra os gangues e menos assaltos."],
    ];
  }
  function w2Ob(c) {
    const b = (BX[c.i] = BX[c.i] || {});
    b.ob = b.ob || {};
    return b.ob;
  }
  function w2ObLv(c, k) {
    const b = BX[c.i];
    return (b && b.ob && b.ob[k]) || 0;
  }
  function w2ObCost(c, k, lv) {
    return Math.max(500, Math.round((c.bz.price * [0.12, 0.25, 0.5][lv] * (k === "se" ? 0.8 : 1)) / 100) * 100);
  }
  /* multiplicador do rendimento: obras e o efeito do crítico */
  function w2ObMult(c) {
    const b = BX[c.i];
    if (!b) return 1;
    const o = b.ob;
    let m = o ? 1 + 0.06 * (o.eq || 0) + 0.04 * (o.sa || 0) + 0.04 * (o.de || 0) : 1;
    if (b.cr > Date.now()) m *= 1.2;
    return m;
  }
  function w2ObBuy(c, k) {
    if (!biz[c.i]) return;
    const o = w2Ob(c),
      lv = o[k] || 0;
    if (lv >= 3) return toast("Esta obra já está no máximo.");
    const v = w2ObCost(c, k, lv);
    if (euros < v) return toast(`As obras custam ${eur(v)} limpos.`);
    euros -= v;
    o[k] = lv + 1;
    save();
    hud();
    sfx("lock");
    hapt("medio");
    const d = w2ObDef().find((x) => x[0] === k);
    toast(`🔨 Obras feitas no ${c.nm}: ${d[2]} nível ${lv + 1}.`, "ok");
    if (W2 && W2.on && W2.S && W2.S.k === "biz" && W2.S.i === c.i) {
      w2Again();
      const S = W2.S;
      for (let q = 0; q < 14; q++) W2.pt.push({ x: w2X(2 + Math.random() * 6), y: w2Y(4 + Math.random() * 5), vx: (Math.random() - 0.5) * 40, vy: -20 - Math.random() * 40, t: W2.t, c: "rgba(210,200,180,.9)" });
      w2Pop(w2X(5), w2Y(6), "🔨 " + d[2] + " " + "★".repeat(lv + 1), "#ffe7a6");
      w2Say(S.me, "Ficou mesmo bem!", 2);
      w2ObPan(S);
    }
  }
  function w2ObPan(S) {
    const c = S.c,
      o = w2Ob(c);
    w2Pan(
      `<p class="w2pt">🔨 Obras no ${esc(c.nm)}</p><p class="w2hint">Agora rende <b>${eur(bInc(c))}/h</b>, com +${Math.round((0.06 * (o.eq || 0) + 0.04 * (o.sa || 0) + 0.04 * (o.de || 0)) * 100)}% das obras. Tens ${eur(euros)} limpos.</p><div class="w2obl">${w2ObDef()
        .map(([k, e, n, d]) => {
          const lv = o[k] || 0,
            v = lv < 3 ? w2ObCost(c, k, lv) : 0;
          return `<div class="w2ob"><span class="w2obe">${e}</span><span class="w2obn"><b>${n} <i>${"★".repeat(lv)}${"☆".repeat(3 - lv)}</i></b><small>${d}</small></span>${lv < 3 ? `<button class="bb ${euros >= v ? "col" : ""}" data-w2a="obra:${k}" ${euros >= v ? "" : "disabled"}>${eur(v)}</button>` : `<em>✅</em>`}</div>`;
        })
        .join("")}</div><button class="w2pk" data-w2a="casa" aria-label="Fechar">✕</button>`,
    );
  }
  /* a sala muda com as obras: balcão com acabamentos, mais lugares, quadros, tapete, luzes e câmaras */
  function w2ObVis(S) {
    const c = S.c,
      eq = w2ObLv(c, "eq"),
      sa = w2ObLv(c, "sa"),
      de = w2ObLv(c, "de"),
      se = w2ObLv(c, "se");
    const bal = S.objs.find((o) => o.id === "bal");
    if (bal && eq) {
      const d0 = bal.dr;
      bal.dr = (x, o, t) => {
        d0(x, o, t);
        w2dAcab(x, o, eq);
      };
    }
    if (sa) {
      S.cliN = (S.cliN || 2) + sa;
      let n = 0;
      for (let y = 5; y <= S.H - 2 && n < sa * 2; y++)
        for (let x = 0; x <= 9 && n < sa * 2; x++) {
          if (!w2Ok(S, x, y) || S.sp.some((p) => p.x === x && p.y === y) || (x >= 4 && x <= 5)) continue;
          if ((x + y * 3) % 4) continue;
          w2Spot(S, x, y, Math.random() < 0.5 ? 3 : 0, false);
          n++;
        }
    }
    if (de >= 1) w2Add(S, { x: 3, y: S.H - 2, w: 4, h: 2, st: true, dr: (x, o) => w2dTapete(x, Object.assign({}, o, { c1: "#8e1b3a", c2: "#e2b84a" })), ac: "" });
    if (de >= 2) S.objs.forEach((o) => o.t === "wh" && !o.g && !o.dc && o.w >= 2 && (o.dc = "quadros"));
    if (de >= 3) {
      [
        [2, 7],
        [7, 7],
        [5, 9],
      ].forEach(([x, y]) => w2Lamp(S, x, y, 110, "255,200,120"));
      S.th.dark = Math.max(S.th.dark, 0.26);
    }
    if (se >= 1) S.wall.push({ t: "icone", x: S.wall.some((w) => w.x === 0) ? 9 : 0, w: 1, ic: "📹" });
    if (se >= 2) S.wall.push({ t: "icone", x: 6, w: 1, ic: "🚨" });
    S.obSe = se;
  }
  function w2dAcab(x, o, lv) {
    const ins = o.ins != null ? o.ins : 3,
      X = w2X(o.x) + ins,
      Y = w2Y(o.y) + ins - (o.oz || 0),
      w = o.w * W2T - ins * 2,
      h = o.h * W2T - ins * 2,
      hz = o.hz;
    x.fillStyle = lv >= 3 ? "#e2b84a" : lv >= 2 ? "#c9ced6" : "rgba(255,255,255,.55)";
    x.fillRect(X, Y + h - hz - 1, w, 2);
    x.fillRect(X, Y + h - 3, w, 2);
    if (lv >= 2)
      for (let q = 8; q < w; q += 22) {
        x.fillStyle = lv >= 3 ? "rgba(255,214,90,.9)" : "rgba(255,255,255,.7)";
        x.beginPath();
        x.arc(X + q, Y + h - hz / 2, 1.3, 0, Math.PI * 2);
        x.fill();
      }
  }
  /* ---------- acontecimentos ---------- */
  function w2EvLook(k) {
    return (
      {
        ladrao: { sk: SK[2], hc: "#111", o: "#2b2f3a", h: "short", b: "stub", fem: false, p: "#1b1e26", a: [], t: "beanie", tc: "#111" },
        asae: { sk: SK[1], hc: "#5a3b22", o: "#f4f1ea", h: "part", b: "", fem: false, p: "#2b3a52", a: ["glasses", "badge"], t: "", tc: "" },
        bebado: { sk: SK[1], hc: "#7a5230", o: "#c0392b", h: "mad", b: "full", fem: false, p: "#34495e", a: [], t: "", tc: "" },
        critico: { sk: SK[3], hc: "#1a120c", o: "#111827", h: "slick", b: "", fem: false, p: "#111", a: ["shades", "chain"], t: "beret", tc: "#8e1b3a" },
      }[k] || w2LookR(7)
    );
  }
  /* escolhe se há um acontecimento ao entrar (no máximo um a cada 2 h por negócio) */
  function w2EvTry(S) {
    const c = S.c,
      b = (BX[c.i] = BX[c.i] || {}),
      now = Date.now();
    if (b.ev && (b.ev.k === "asae" || b.ev.k === "critico") && now - b.ev.t < 864e5) return w2EvGo(S, b.ev.k);
    if (b.evT && now - b.evT < 2 * 3.6e6) return;
    b.evT = now;
    if (Math.random() > 0.55) return save();
    const p = Math.floor(pend(c)),
      se = w2ObLv(c, "se"),
      L = [
        ["ladrao", p >= 150 ? 3 * (1 - 0.25 * se) : 0],
        ["asae", 2],
        ["bebado", 2],
        ["critico", 1.5],
      ],
      tot = L.reduce((a, x) => a + x[1], 0);
    let r = Math.random() * tot;
    for (const [k, w] of L) {
      r -= w;
      if (r < 0) return w2EvGo(S, k);
    }
  }
  function w2EvGo(S, k) {
    const c = S.c,
      b = (BX[c.i] = BX[c.i] || {}),
      reg = S.sp.find((p) => p.reg),
      door = S.door ? S.door[0] : 4;
    if (k === "asae" || k === "critico") b.ev = { k, t: b.ev && b.ev.k === k ? b.ev.t : Date.now() };
    save();
    const ch = w2Ch({ k: "ev", ek: k, lk: w2EvLook(k), sp: k === "ladrao" ? 2.3 : 1.5, dir: k === "ladrao", x: door, y: S.H + 0.7, wt: 0.4 });
    /* entra pela porta e vai a pé (com caminho) até ao sítio */
    const vai = (tx, ty, f) => {
      ch.p = [[door, S.H - 1]];
      ch.arr = (h) => {
        if (w2Walk(h, tx, ty)) h.arr = f;
        else f(h);
      };
    };
    ch.nm = { ladrao: "Carteirista", asae: "Fiscal da ASAE", bebado: "Cliente desordeiro", critico: "Crítico de restaurantes" }[k];
    ch.ro = { ladrao: "Toca nele para o apanhar!", asae: "Quer ver a papelada", bebado: "Está a assustar os clientes", critico: "Escreve no Jornal de Notícias" }[k];
    if (k === "ladrao") {
      const amt = Math.max(50, Math.floor(pend(c) * 0.25));
      ch.amt = amt;
      vai(reg ? reg.x : 4, reg ? reg.y : 6, (h) => {
        if (pend(c) < amt) return w2EvSai(h);
        biz[c.i] += (amt / Math.max(1, bInc(c))) * 3.6e6;
        save();
        h.levou = 1;
        w2Say(h, "Isto agora é meu!", 1.6);
        if (S.regCh) w2Say(S.regCh, "Ladrão! Agarra que é ladrão!", 2.2);
        sfx("alarm");
        w2Pop(w2X(h.x) + 16, w2Y(h.y) - 30, "−" + eur(amt), "#ff8a8a");
        h.sp = 1.9;
        setTimeout(() => w2EvSai(h), 500);
      });
    } else if (k === "asae") {
      vai(reg ? reg.x : 4, reg ? reg.y : 6, (h) => {
        h.d = 3;
        w2Say(h, "Inspeção da ASAE! A papelada, se faz favor.", 3.5);
      });
    } else if (k === "bebado") {
      ch.p = [[door, S.H - 2]];
      ch.ai = w2AiBebado;
      S.cliN = Math.max(0, (S.cliN || 2) - 2);
      ch.arr = (h) => w2Say(h, "Mais um copo! Eu pago amanhã!", 2.6);
    } else if (k === "critico") {
      const s = S.sp.filter((p) => !p.u && !p.reg && p.sit)[0] || S.sp.find((p) => !p.u && !p.reg);
      if (s) {
        s.u = ch;
        vai(s.x, s.y, (h) => {
          h.d = s.d;
          h.sit = s.sit;
          w2Say(h, "Vim fazer uma crítica. Surpreendam-me. 📸", 3);
        });
      }
    }
    ch.bd = 1;
    S.ch.push(ch);
    S.ev = ch;
    hapt("leve");
  }
  function w2EvSai(h) {
    const S = W2 && W2.S;
    if (!S) return;
    h.out = true;
    h.p = [[S.door ? S.door[0] : 4, S.H - 1]];
    h.arr = (x) => {
      x.p = [[x.x, S.H + 0.8]];
      x.arr = (z) => {
        z.hid = true;
        if (z.ek === "ladrao" && z.levou && !z.apanhado) {
          toast(`🦹 O carteirista fugiu com ${eur(z.amt)} da caixa. Com 📹 Segurança nas obras há menos assaltos.`, "bad");
          sfx("bad");
        }
        const q = S.ch.indexOf(z);
        if (q > -1) S.ch.splice(q, 1);
        if (S.ev === z) S.ev = null;
      };
    };
  }
  function w2AiBebado(ch, dt) {
    ch.wt -= dt;
    if (ch.wt > 0) return;
    ch.wt = 1.5 + Math.random() * 2;
    const S = W2.S,
      tx = Math.max(0, Math.min(9, Math.round(ch.x) + Math.floor(Math.random() * 5) - 2)),
      ty = Math.max(5, Math.min(S.H - 2, Math.round(ch.y) + Math.floor(Math.random() * 5) - 2));
    if (w2Ok(S, tx, ty)) w2Walk(ch, tx, ty);
    if (Math.random() < 0.3) w2Say(ch, w2Rnd(["Ó patrão, és o maior!", "Quem é que mexeu no chão?", "Mais um copo!", "Esta música é minha!"]), 2);
  }
  function w2EvInfo(S, o) {
    const c = S.c,
      m = mgrC(c);
    if (o.ek === "asae") {
      const multa = Math.max(300, Math.round((c.bz.price * 0.05) / 50) * 50),
        ok = Math.round(Math.min(0.9, 0.45 + (m ? est(m)[0] * 0.04 : 0) + 0.05 * w2ObLv(c, "de")) * 100);
      return `<div class="w2ph"><span class="w2pe">📋</span><div><b>Fiscal da ASAE</b><small>Inspeção ao ${esc(c.nm)}</small></div></div><div class="w2evl"><button class="bb" data-w2a="ev:papel">📄 Mostrar a papelada <small>${ok}% de correr bem${m ? " (gerente ajuda)" : ""}</small></button><button class="bb" data-w2a="ev:multa">💶 Pagar a coima <small>${eur(multa)} limpos</small></button><button class="bb" data-w2a="ev:env">✉️ Oferecer um envelope <small>${eur(multa * 2)} sujos · a PJI pode reparar</small></button></div>`;
    }
    if (o.ek === "critico") {
      const v = Math.max(200, Math.round((c.bz.price * 0.03) / 50) * 50);
      return `<div class="w2ph"><span class="w2pe">⭐</span><div><b>Crítico de restaurantes</b><small>Uma boa crítica enche a casa</small></div></div><div class="w2evl"><button class="bb col" data-w2a="ev:oferta">🍽️ Oferecer o melhor da casa <small>${eur(v)} limpos · +20% de rendimento durante 12 h</small></button><button class="bb" data-w2a="ev:ignora">🙄 Deixar estar <small>logo se vê o que escreve</small></button></div>`;
    }
    if (o.ek === "bebado") return `<div class="w2ph"><span class="w2pe">🍺</span><div><b>Cliente desordeiro</b><small>Os clientes estão a ir embora</small></div></div><p class="w2hint">Vai ter com ele e põe-no na rua${bzSec(c.i) || w2ObLv(c, "se") >= 3 ? " (o segurança ajuda)" : ""}.</p>`;
    if (o.ek === "ladrao") return `<div class="w2ph"><span class="w2pe">🦹</span><div><b>Carteirista</b><small>${o.levou ? `Levou ${eur(o.amt)} da caixa!` : "Anda a rondar a caixa"}</small></div></div><p class="w2hint">Toca nele antes que chegue à porta!</p>`;
    return "";
  }
  function w2EvAct(S, o) {
    const c = S.c,
      me = S.me;
    if (o.ek === "ladrao") {
      if (o.apanhado || o.out && o.y >= S.H) return;
      const se = w2ObLv(c, "se"),
        ok = Math.random() < 0.65 + 0.1 * se;
      w2Say(me, "Alto aí!", 1.4);
      if (ok && o.levou) {
        o.apanhado = 1;
        biz[c.i] -= (o.amt / Math.max(1, bInc(c))) * 3.6e6;
        ST.rep = (ST.rep || 0) + 5;
        save();
        hud();
        sfx("coin");
        hapt("forte");
        w2Say(o, "Ai! Tome lá, tome lá!", 1.8);
        w2Pop(w2X(o.x) + 16, w2Y(o.y) - 30, "+" + eur(o.amt), "#7CFC9A");
        w2Coins(w2X(o.x) + 16, w2Y(o.y) - 10, 8);
        toast(`🦹 Apanhaste o carteirista! Os ${eur(o.amt)} voltaram para a caixa. +5 de reputação.`, "ok");
        o.sp = 2.4;
        w2EvSai(o);
      } else if (ok) {
        o.apanhado = 1;
        w2Say(o, "Eu só estava a ver!", 1.6);
        w2EvSai(o);
      } else {
        w2Say(o, "Apanha-me se puderes!", 1.4);
        o.sp = 2.6;
      }
      return w2Info(o);
    }
    if (o.ek === "bebado") {
      w2Say(me, "Vá, para a rua, que já chega!", 2);
      w2Say(o, "Tá bem, tá bem... Eu volto amanhã!", 2.2);
      ST.rep = (ST.rep || 0) + 3;
      S.cliN += 2;
      save();
      hapt("medio");
      o.ai = null;
      w2EvSai(o);
      toast("🍺 Puseste o cliente desordeiro na rua. Os clientes voltaram. +3 de reputação.", "ok");
      return;
    }
    w2Say(o, o.ek === "asae" ? "Então? A papelada?" : "Hmm... estou a decidir.", 2);
    return w2Info(o);
  }
  function w2EvBtn(S, a) {
    const c = S.c,
      o = S.ev,
      b = (BX[c.i] = BX[c.i] || {}),
      m = mgrC(c);
    if (!o) return w2Home();
    const fim = (txt, kind) => {
      delete b.ev;
      save();
      hud();
      w2Money();
      toast(txt, kind || "ok");
      setTimeout(() => w2EvSai(o), 900);
      w2Home();
    };
    if (o.ek === "asae") {
      const multa = Math.max(300, Math.round((c.bz.price * 0.05) / 50) * 50);
      if (a === "papel") {
        const ok = Math.random() < Math.min(0.9, 0.45 + (m ? est(m)[0] * 0.04 : 0) + 0.05 * w2ObLv(c, "de"));
        if (ok) {
          ST.rep = (ST.rep || 0) + 10;
          w2Say(o, "Está tudo em ordem. Bom trabalho.", 2.4);
          hapt("medio");
          return fim("📄 A papelada estava em ordem. A ASAE foi-se embora. +10 de reputação.");
        }
        euros = Math.max(0, euros - multa);
        w2Say(o, "Faltam aqui umas licenças...", 2.4);
        sfx("bad");
        return fim(`📄 Faltavam licenças: coima de ${eur(multa)}.`, "bad");
      }
      if (a === "multa") {
        if (euros < multa) return toast(`Não tens ${eur(multa)} limpos.`);
        euros -= multa;
        w2Say(o, "Pago está pago. Até à próxima.", 2.2);
        return fim(`💶 Pagaste a coima de ${eur(multa)}.`);
      }
      if (a === "env") {
        if (sujo < multa * 2) return toast(`Precisas de ${eur(multa * 2)} sujos.`);
        sujo -= multa * 2;
        const ok = Math.random() < 0.8;
        POL.pj = Math.min(100, POL.pj + (ok ? 3 : 6));
        if (ok) {
          w2Say(o, "Não vi nada. Bom dia.", 2.2);
          return fim("✉️ O fiscal aceitou o envelope. A PJI reparou um bocadinho (+3%).");
        }
        euros = Math.max(0, euros - multa * 2);
        w2Say(o, "Isto é uma tentativa de suborno!", 2.4);
        sfx("bad");
        return fim(`✉️ O fiscal não aceitou: coima de ${eur(multa * 2)} e a PJI ficou de olho (+6%).`, "bad");
      }
    }
    if (o.ek === "critico") {
      const v = Math.max(200, Math.round((c.bz.price * 0.03) / 50) * 50);
      if (a === "oferta") {
        if (euros < v) return toast(`Não tens ${eur(v)} limpos.`);
        euros -= v;
        b.cr = Date.now() + 12 * 3.6e6;
        ST.rep = (ST.rep || 0) + 15;
        w2Say(o, "Divinal! Cinco estrelas! ⭐⭐⭐⭐⭐", 2.6);
        w2Pop(w2X(o.x) + 16, w2Y(o.y) - 34, "⭐⭐⭐⭐⭐", "#ffd65a");
        hapt("forte");
        sfx("win");
        return fim(`⭐ Crítica de 5 estrelas no Jornal de Notícias! O ${c.nm} rende +20% durante 12 h. +15 de reputação.`);
      }
      if (a === "ignora") {
        w2Say(o, "Hum. Três estrelas, vá.", 2);
        return fim("🙄 O crítico deu três estrelas. Nem bom, nem mau.", "");
      }
    }
  }
  /* ---------- caves: avarias ---------- */
  function cvJam(c) {
    const b = BX[c.i];
    if (!b || !b.op) return false;
    if (!b.jt) {
      b.jt = Date.now() + (8 + Math.random() * 12) * 3.6e6;
      return false;
    }
    return Date.now() >= b.jt;
  }
  function cvFix(c) {
    const b = BX[c.i];
    if (!b) return;
    b.jt = Date.now() + (8 + Math.random() * 12) * 3.6e6;
    save();
  }
  /* ---------- caves: susto de rusga ---------- */
  function w2RzTry(S) {
    const c = S.c,
      b = BX[c.i] || {};
    if (!S.op || S.off || S.stk < 1 || POL.pj < 55) return;
    if (b.rzT && Date.now() - b.rzT < 6 * 3.6e6) return;
    b.rzT = Date.now();
    save();
    if (Math.random() > 0.5) return;
    w2RzGo(S);
  }
  function w2RzGo(S) {
    S.rz = { t0: W2.t, n: 0, need: 3, dur: 10 };
    sfx("alarm");
    hapt("forte");
    w2Say(S.me, "Cheira-me a rusga! Esconde a mercadoria!", 2.6);
    w2Pan(`<p class="w2pt">🚨 A PJ está à porta!</p><p class="w2hint">Toca <b>3 vezes</b> nas caixas da mercadoria para as esconder no túnel antes que entrem. Faltam <b data-w2v="rz">10 s</b>.</p>`);
  }
  function w2RzTick(S) {
    const R = S.rz;
    if (!R || R.fim) return;
    const left = R.dur - (W2.t - R.t0);
    if (left <= 0) {
      R.fim = 1;
      const c = S.c,
        b = BX[c.i],
        perdeu = Math.floor(S.stk * 0.4);
      if (b && perdeu >= 1) b.ot = (b.ot || Date.now()) + (perdeu / Math.max(1, S.opInc)) * 3.6e6;
      POL.pj = Math.min(100, POL.pj + 4);
      save();
      hud();
      S.stk = stkOf(c);
      sfx("bad");
      toast(`🚨 A PJ entrou e levou ${eur(perdeu)} em mercadoria. Investigação +4%.`, "bad");
      w2Home();
    }
  }
  function w2RzTap(S) {
    const R = S.rz;
    if (!R || R.fim) return false;
    R.n++;
    hapt("leve");
    sfx("click");
    const o = S.objs.find((q) => q.id === "stk");
    if (o) w2Pop(w2X(o.x) + 48, w2Y(o.y) - 10, `${R.n}/${R.need}`, "#ffe7a6");
    if (R.n >= R.need) {
      R.fim = 1;
      POL.pj = Math.max(0, POL.pj - 6);
      save();
      hud();
      sfx("win");
      hapt("medio");
      w2Say(S.me, "Ufa! Não encontraram nada.", 2.2);
      toast("🚨 Escondeste a mercadoria a tempo. A PJ saiu de mãos a abanar. Investigação −6%.", "ok");
      w2Home();
    }
    return true;
  }
  /* ---------- regatear com o negociante ---------- */
  function ngDeal(N) {
    const S = ngS(),
      d = S.dl && S.dl[N.k];
    if (!d) return 0;
    if (d.u < Date.now()) {
      delete S.dl[N.k];
      return 0;
    }
    return d.p;
  }
  function ngDealUse(N) {
    const S = ngS();
    if (S.dl) delete S.dl[N.k];
  }
  function ngHagOk(N) {
    const S = ngS();
    return !(S.hg && S.hg[N.k] === today()) && !ngDeal(N);
  }
  function ngHagP(N, pct) {
    return Math.max(0.05, Math.min(0.95, 0.97 - pct * 2.3 + ngTrust(N) * 0.05 + (seedRand(today() + "hm" + N.k)() - 0.5) * 0.2));
  }
  function w2HagPan(S) {
    const N = S.N;
    if (ngDeal(N)) return w2Pan(`<p class="w2pt">🤝 Já têm um acordo</p><p class="w2hint">A próxima entrega para o ${esc(N.n)} paga <b>+${Math.round(ngDeal(N) * 100)}%</b>.</p><button class="w2pk" data-w2a="casa" aria-label="Fechar">✕</button>`);
    if (!ngHagOk(N)) return w2Pan(`<p class="w2pt">🤝 Hoje já não</p><p class="w2hint">Ele já não quer falar de preços hoje. Volta amanhã.</p><button class="w2pk" data-w2a="casa" aria-label="Fechar">✕</button>`);
    w2Pan(
      `<p class="w2pt">🤝 Regatear a próxima entrega</p><p class="w2hint">Quanto lhe pedes a mais? Se aceitar, a próxima carrinha para aqui (nos próximos 3 dias) paga mais. Se recusar, perdes 1 de confiança.</p><div class="w2evl">${[0.05, 0.1, 0.2, 0.3]
        .map((p) => {
          const pr = ngHagP(N, p),
            cor = pr >= 0.7 ? "🟢" : pr >= 0.4 ? "🟡" : "🔴";
          return `<button class="bb" data-w2a="hag:${p}">+${Math.round(p * 100)}% <small>${cor} ${Math.round(pr * 100)}% de aceitar</small></button>`;
        })
        .join("")}</div><button class="w2pk" data-w2a="casa" aria-label="Fechar">✕</button>`,
    );
  }
  function w2Hag(S, p) {
    const N = S.N,
      G = ngS(),
      ng = S.ngCh;
    if (!ngHagOk(N)) return w2HagPan(S);
    G.hg = G.hg || {};
    G.hg[N.k] = today();
    const ok = Math.random() < ngHagP(N, p);
    if (ok) {
      G.dl = G.dl || {};
      G.dl[N.k] = { p, u: Date.now() + 3 * 864e5 };
      w2Say(ng, w2Rnd(["Negócio fechado. Mas não te habitues.", "Está bem, está bem. Só desta vez.", "Tens lábia, tu. Combinado."]), 2.8);
      sfx("coin");
      hapt("forte");
      toast(`🤝 ${N.n} aceitou: a próxima entrega para aqui paga +${Math.round(p * 100)}%.`, "ok");
    } else {
      G.t[N.k] = Math.max(0, (G.t[N.k] || 0) - 1);
      w2Say(ng, w2Rnd(["Estás a gozar comigo?", "Por esse preço, vai vender à Feira da Vandoma.", "Não. E não insistas."]), 2.8);
      sfx("bad");
      hapt("medio");
      toast(`🤝 ${N.n} não gostou da proposta. Confiança −1.`, "bad");
    }
    save();
    w2Home();
  }
  function w2dObras(x, o) {
    const cx = w2X(o.x) + 16,
      Y = w2Y(o.y);
    w2Sh(x, cx, Y + 26, 10, 3.5, 0.22);
    x.fillStyle = "#e76f00";
    x.beginPath();
    x.moveTo(cx - 9, Y + 26);
    x.lineTo(cx - 2, Y - 2);
    x.lineTo(cx + 2, Y - 2);
    x.lineTo(cx + 9, Y + 26);
    x.fill();
    x.fillStyle = "#fff";
    x.fillRect(cx - 6, Y + 8, 12, 3);
    x.fillRect(cx - 4, Y + 16, 8, 3);
    x.fillStyle = "#3a3f4b";
    x.fillRect(cx - 12, Y + 23, 24, 4);
    w2Em(x, "🔨", cx + 9, Y - 4, 10);
  }
