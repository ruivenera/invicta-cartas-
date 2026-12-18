  /* ================= Invicta 16.0: mundo 2D (fase 1) — o motor ================= */
  /* As salas dos negócios e as caves desenhadas num canvas, vistas de cima a 3/4.
     Tocas no chão para andar (caminho A*), tocas numa pessoa ou num objeto para ires lá e fazeres alguma coisa.
     O ciclo de desenho só corre com a janela aberta e a página visível. Só funções e var neste módulo. */
  var W2 = null,
    W2noAg = 0;
  var W2T = 32,
    W2B = 10,
    W2WT = 66,
    W2BB = 18;
  function w2X(x) {
    return W2B + x * W2T;
  }
  function w2Y(y) {
    return W2WT + y * W2T;
  }
  function w2Dlg() {
    let d = $("dW2");
    if (d) return d;
    d = document.createElement("dialog");
    d.id = "dW2";
    d.className = "w2d";
    d.setAttribute("aria-label", "Sala do negócio");
    d.innerHTML = `<div class="w2"><header class="w2h"><button class="w2x" data-w2a="sair" aria-label="Sair da sala">‹</button><div class="w2t"><b id="w2Ti"></b><small id="w2Su"></small></div><button class="w2x w2tr" data-w2a="troca" aria-label="Ir para outro negócio">⇄</button><div class="w2m"><span id="w2E"></span><span id="w2S"></span></div></header><div class="w2c" id="w2C"><canvas id="w2Cv" aria-label="Sala desenhada. Toca para andar."></canvas><div class="w2f" id="w2F"></div></div><section class="w2p" id="w2P" aria-live="polite"></section></div>`;
    document.body.appendChild(d);
    d.addEventListener("cancel", (e) => {
      e.preventDefault();
      w2Close();
    });
    d.addEventListener("click", w2Click);
    d.querySelector("canvas").addEventListener("pointerdown", w2Tap);
    d.querySelector("canvas").tabIndex = -1;
    window.addEventListener("resize", () => {
      if (W2 && W2.on) w2Size();
    });
    document.addEventListener("visibilitychange", () => {
      if (W2 && W2.on && !document.hidden) W2.last = 0;
    });
    const bz = $("dBiz");
    if (bz)
      bz.addEventListener("close", () => {
        if (Date.now() < W2noAg) return;
        if (W2 && W2.on) setTimeout(w2Again, 30);
      });
    return d;
  }
  /* abre uma sala: k = "biz", "cave" ou "neg" (loja de um negociante, i = índice do negociante);
     de = por onde se entra (porta, alcapao, escada, tunel:i) */
  function w2Open(k, i, de) {
    /* 16.10–16.11: as forças e a base da Família têm cenário desenhado (59-cenas.js);
       a base antiga continua para a defesa contra os Corvos e para quem a escolhe ("classica") */
    if ((k === "fq" || k === "gar") && ["pji", "gni", "psi", "army"].includes(i)) return scOpen(k === "gar" ? i + "-gar" : i);
    if (k === "base" && de !== "classica" && !dfBaseOn()) return scOpen("fam");
    if (k === "neg") {
      const N = ngL()[i];
      if (!N) return;
      if (!ngKnown(N)) return toast(`❔ Ainda não conheces o negociante de ${N.z}. Compra um negócio lá ou junta 3 cartas desta zona.`);
    } else if (k === "qg") {
      if (!gqOf(i) || !qgKnown(i)) return toast("🏴 Ainda não sabes onde fica este QG.");
    } else if (k === "biz" || k === "cave") {
      const c = D[i];
      if (!c || c.kind !== "brand") return;
      if (!biz[i]) return toast(`O ${c.nm} ainda não é teu.`);
      if (k === "cave" && !hasCave(c)) k = "biz";
    }
    const d = w2Dlg();
    ["dBiz", "dNeg", "dQG"].forEach((id) => {
      if ($(id) && $(id).open) {
        W2noAg = Date.now() + 400;
        $(id).close();
      }
    });
    if (!d.open) {
      try {
        d.showModal();
      } catch (e) {
        d.setAttribute("open", "");
      }
    }
    try {
      $("w2Cv").focus({ preventScroll: true });
    } catch (e) {}
    const tw = $("toasts");
    if (tw && tw.parentNode !== d) d.appendChild(tw);
    W2 = W2 || { t: 0, pops: [], pt: [], mk: null };
    W2.on = true;
    W2.d = d;
    W2.cv = $("w2Cv");
    W2.cx = W2.cv.getContext("2d");
    W2.last = 0;
    W2.err = 0;
    const f = $("w2F");
    if (f) {
      f.classList.add("on");
      setTimeout(() => f.classList.remove("on"), 60);
    }
    ST.w2n = (ST.w2n || 0) + 1;
    w2Load(k, i, de || "porta");
    if (!W2.raf) W2.raf = requestAnimationFrame(w2Loop);
    sfx("lock");
  }
  function w2Close() {
    if (!W2) return;
    W2.on = false;
    if (W2.raf) cancelAnimationFrame(W2.raf);
    W2.raf = 0;
    const d = $("dW2"),
      tw = $("toasts");
    if (tw && d && tw.parentNode === d) document.body.appendChild(tw);
    if (d && d.open) d.close();
    if (W2.S) {
      W2.S.bg = null;
      W2.S.ov = null;
      W2.S = null;
    }
    try {
      muScene(null);
    } catch (e) {}
    try {
      hud();
      if (typeof zone === "function") zone();
    } catch (e) {}
  }
  /* troca de sala com um fundido a preto */
  function w2Fade(cb) {
    const f = $("w2F");
    if (!f || !W2) return cb();
    W2.busy = 1;
    f.classList.add("on");
    setTimeout(() => {
      try {
        cb();
      } catch (e) {
        w2Fail(e);
      }
      requestAnimationFrame(() => {
        f.classList.remove("on");
        if (W2) W2.busy = 0;
      });
    }, 240);
  }
  function w2Mk(k, i, de) {
    if (k === "base") return w2Base(de);
    if (k === "qg") return w2Qg(i, de);
    if (k === "esq") return w2Esq(de);
    if (k === "fq") return i === "psi" ? w2Esq(de) : w2Fq(i, de);
    if (k === "gar") return w2Gar(i, de);
    return k === "cave" ? w2Cave(i, de) : k === "neg" ? w2Neg(i, de) : w2Biz(i, de);
  }
  function w2Load(k, i, de) {
    const S = w2Mk(k, i, de);
    W2.S = S;
    W2.k0 = 0;
    W2.pops = [];
    W2.pt = [];
    W2.sel = null;
    W2.goal = null;
    W2.mk = null;
    W2.pnT = 0;
    $("w2Ti").textContent = S.ti;
    $("w2Su").textContent = S.su;
    w2Money();
    w2Size();
    w2Home();
    try {
      muScene(S);
    } catch (e) {}
  }
  /* depois de uma janela de gestão fechar, volta a montar a sala sem tirar a personagem do sítio */
  function w2Again() {
    if (!W2 || !W2.on || !W2.S) return;
    const S = W2.S,
      me = S.me,
      px = Math.round(me.x),
      py = Math.round(me.y),
      d0 = me.d;
    if ((S.k === "biz" || S.k === "cave") && !biz[S.i]) return w2Close();
    const N = w2Mk(S.k, S.k === "neg" ? S.ng : S.k === "qg" ? S.gk : S.i, "fica");
    if (px >= 0 && py >= 0 && px < N.W && py < N.H && !N.blk[py * N.W + px]) {
      N.me.x = px;
      N.me.y = py;
      N.me.p = [];
    }
    N.me.d = d0;
    W2.S = N;
    W2.sel = null;
    W2.goal = null;
    $("w2Ti").textContent = N.ti;
    $("w2Su").textContent = N.su;
    w2Money();
    w2Size();
    w2Home();
  }
  function w2Size() {
    const W = W2,
      S = W && W.S;
    if (!S) return;
    const box = $("w2C"),
      cs = getComputedStyle(box),
      cw = Math.max(200, box.clientWidth - 8),
      ch = Math.max(240, box.clientHeight - parseFloat(cs.paddingTop || 0) - parseFloat(cs.paddingBottom || 0) - 4),
      fit = Math.min(cw / S.LW, ch / S.LH, 2.2),
      dpr = Math.min(3, window.devicePixelRatio || 1),
      k = fit * dpr,
      cv = W.cv;
    cv.style.width = Math.round(S.LW * fit) + "px";
    cv.style.height = Math.round(S.LH * fit) + "px";
    const pw = Math.round(S.LW * k),
      ph = Math.round(S.LH * k);
    if (cv.width !== pw || cv.height !== ph || W.k !== k || W.k0 !== S) {
      cv.width = pw;
      cv.height = ph;
      W.k = k;
      W.fit = fit;
      W.k0 = S;
      S.bg = null;
      S.ov = null;
      S.objs.forEach((o) => (o.spr = null));
    }
  }
  function w2Fail(e) {
    if (!W2) return;
    W2.err = (W2.err || 0) + 1;
    errLog("mundo2d: " + (e && e.message), e && e.stack);
    if (W2.err > 3) {
      W2.on = false;
      if (W2.raf) cancelAnimationFrame(W2.raf);
      W2.raf = 0;
      w2Pan(`<p class="w2hint">⚠️ Houve um problema a desenhar esta sala. Sai e volta a entrar.</p><div class="w2pb"><button class="bb" data-w2a="sair">Sair</button></div>`);
    }
  }
  function w2Loop(ts) {
    const W = W2;
    if (!W || !W.on) {
      if (W) W.raf = 0;
      return;
    }
    W.raf = requestAnimationFrame(w2Loop);
    if (document.hidden || !W.S) {
      W.last = 0;
      return;
    }
    const dt = W.last ? Math.min(0.05, (ts - W.last) / 1000) : 0.016;
    W.last = ts;
    W.t += dt;
    try {
      w2Step(dt);
      /* o passo pode ter fechado a sala (sair pela porta) */
      if (!W.on || !W.S) return;
      if (!($("dBiz") && $("dBiz").open)) w2Draw();
    } catch (e) {
      w2Fail(e);
    }
  }
  /* ---------- caminhos ---------- */
  function w2Ok(S, x, y) {
    return x >= 0 && y >= 0 && x < S.W && y < S.H && !S.blk[y * S.W + x];
  }
  function w2Path(S, sx, sy, tx, ty) {
    if (!w2Ok(S, tx, ty)) return null;
    if (sx === tx && sy === ty) return [];
    const W = S.W,
      N = W * S.H,
      g = new Float32Array(N).fill(1e9),
      pr = new Int16Array(N).fill(-1),
      dn = new Uint8Array(N),
      s = sy * W + sx,
      e = ty * W + tx,
      op = [s];
    g[s] = 0;
    while (op.length) {
      let bi = 0,
        bf = 1e9;
      for (let q = 0; q < op.length; q++) {
        const n = op[q],
          f = g[n] + Math.hypot((n % W) - tx, ((n / W) | 0) - ty);
        if (f < bf) {
          bf = f;
          bi = q;
        }
      }
      const n = op.splice(bi, 1)[0];
      if (dn[n]) continue;
      dn[n] = 1;
      if (n === e) break;
      const nx = n % W,
        ny = (n / W) | 0;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const mx = nx + dx,
            my = ny + dy;
          if (!w2Pass(S, nx, ny, mx, my)) continue;
          const m = my * W + mx,
            v = g[n] + (dx && dy ? 1.414 : 1);
          if (v < g[m]) {
            g[m] = v;
            pr[m] = n;
            op.push(m);
          }
        }
    }
    if (g[e] >= 1e9) return null;
    const out = [];
    let n = e;
    while (n !== s && n > -1) {
      out.push([n % W, (n / W) | 0]);
      n = pr[n];
    }
    return out.reverse();
  }
  /* põe uma personagem a caminho de um quadrado; devolve false se não há caminho */
  function w2Walk(ch, tx, ty) {
    const S = W2.S,
      st = ch.p.length ? ch.p[0] : [Math.round(ch.x), Math.round(ch.y)],
      p = w2Path(S, st[0], st[1], tx, ty);
    if (!p) return false;
    ch.p = ch.p.length ? [ch.p[0]].concat(p) : p;
    ch.sit = false;
    return true;
  }
  /* o melhor quadrado para chegar a um objeto (o mais perto a pé) */
  function w2Near(o) {
    const S = W2.S,
      me = S.me,
      st = me.p.length ? me.p[0] : [Math.round(me.x), Math.round(me.y)];
    let L = o.at;
    if (!L) {
      L = [];
      for (let x = o.x - 1; x <= o.x + o.w; x++)
        for (let y = o.y - 1; y <= o.y + o.h; y++) {
          const inX = x >= o.x && x < o.x + o.w,
            inY = y >= o.y && y < o.y + o.h;
          if (inX && inY) continue;
          if (!inX && !inY) continue;
          const fx = Math.min(o.x + o.w - 1, Math.max(o.x, x)),
            fy = Math.min(o.y + o.h - 1, Math.max(o.y, y));
          if (!w2Edge(S, x, y, fx, fy)) continue;
          L.push([x, y]);
        }
    }
    let best = null,
      bl = 1e9;
    for (const [x, y] of L) {
      if (!w2Ok(S, x, y)) continue;
      const p = w2Path(S, st[0], st[1], x, y);
      if (!p) continue;
      const l = p.length + (y > o.y + o.h - 1 ? 0 : 0.3);
      if (l < bl) {
        bl = l;
        best = [x, y];
      }
    }
    return best;
  }
  /* ---------- pessoas ---------- */
  function w2LookC(c) {
    const L = c.lk || {};
    return { sk: L.sk || SK[L.s] || SK[1], hc: L.hc || "#2a1a10", o: L.o || "#38507a", h: L.h || "short", b: L.b || "", fem: FEM.has(c.nm), p: L.pol === "army" ? "#3b4320" : "", a: L.a || [], t: L.t || "", tc: L.tc || "" };
  }
  function w2LookR(sd) {
    let s = (sd * 9301 + 49297) % 233280;
    const r = () => (s = (s * 9301 + 49297) % 233280) / 233280,
      fem = r() < 0.5,
      O = ["#c0392b", "#2e86de", "#16a085", "#8e44ad", "#e67e22", "#2c3e50", "#d35400", "#27ae60", "#b33771", "#f1c40f", "#6d214f", "#3c6382", "#e8e2d4", "#576574"],
      HC = ["#1a120c", "#2b1a10", "#4a2f1a", "#7a5230", "#b8894e", "#e3c07a", "#9a9a9a", "#8b2e16"],
      HS = fem ? ["long", "liso", "bun", "pony", "curly", "braids"] : ["short", "crop", "buzz", "slick", "curly", "bald", "part"];
    return {
      sk: SK[Math.floor(r() * SK.length)],
      hc: HC[Math.floor(r() * HC.length)],
      o: O[Math.floor(r() * O.length)],
      h: HS[Math.floor(r() * HS.length)],
      b: !fem && r() < 0.3 ? ["trim", "full", "stub", "must"][Math.floor(r() * 4)] : "",
      fem,
      p: ["#2c3145", "#34495e", "#5d4037", "#1e272e", "#4b6584"][Math.floor(r() * 5)],
    };
  }
  function w2Ch(o) {
    return Object.assign({ x: 0, y: 0, p: [], sp: 1.6, d: 0, ph: 0, mv: false, sit: false, wt: 1 + Math.random() * 3, sd: Math.random() * 9, k: "cli", bub: null, nm: "", ro: "" }, o);
  }
  function w2Say(ch, s, dur) {
    if (!ch || !s) return;
    ch.bub = { s, t: W2.t, e: W2.t + (dur || 2.8) };
  }
  function w2Pop(px, py, s, col) {
    W2.pops.push({ x: px, y: py, s, c: col || "#7CFC9A", t: W2.t });
  }
  function w2Coins(px, py, n) {
    if (RM) n = Math.min(n, 4);
    for (let q = 0; q < n; q++) W2.pt.push({ x: px, y: py, vx: (Math.random() - 0.5) * 70, vy: -60 - Math.random() * 70, t: W2.t, c: Math.random() < 0.5 ? "#ffd34d" : "#f4b400" });
  }
  /* ---------- passo do jogo ---------- */
  function w2Step(dt) {
    const W = W2,
      S = W.S;
    for (const ch of S.ch) {
      if (ch.p.length) {
        const [tx, ty] = ch.p[0],
          dx = tx - ch.x,
          dy = ty - ch.y,
          ds = Math.hypot(dx, dy),
          st = ch.sp * dt;
        if (ds <= st) {
          ch.x = tx;
          ch.y = ty;
          ch.p.shift();
        } else {
          ch.x += (dx / ds) * st;
          ch.y += (dy / ds) * st;
        }
        if (Math.abs(dx) > Math.abs(dy) + 0.01) ch.d = dx < 0 ? 1 : 2;
        else if (ds > 0.01) ch.d = dy < 0 ? 3 : 0;
        ch.mv = true;
        ch.ph += dt * ch.sp * 7.5;
        if (!ch.p.length && ch.arr) {
          const f = ch.arr;
          ch.arr = null;
          f(ch);
          if (!W.on || W.S !== S) return;
        }
      } else {
        ch.mv = false;
        if (ch !== S.me && ch.ai) ch.ai(ch, dt);
      }
      if (ch.bub && W.t > ch.bub.e) ch.bub = null;
    }
    for (let q = W.pt.length - 1; q > -1; q--) {
      const p = W.pt[q];
      p.vy += 220 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (W.t - p.t > 1.1) W.pt.splice(q, 1);
    }
    for (let q = W.pops.length - 1; q > -1; q--) if (W.t - W.pops[q].t > 1.6) W.pops.splice(q, 1);
    if (S.tick) S.tick(dt);
    if (W.t - W.pnT > 1) {
      W.pnT = W.t;
      w2Money();
      w2Live();
    }
  }
  function w2Money() {
    const e = $("w2E"),
      s = $("w2S");
    if (e) e.textContent = "💶 " + eur(euros);
    if (s) s.textContent = "💵 " + eur(Math.floor(sujo));
  }
  /* ---------- toques ---------- */
  function w2Tap(e) {
    try {
      w2Tap_(e);
    } catch (er) {
      w2Fail(er);
    }
  }
  function w2Tap_(e) {
    const W = W2;
    if (!W || !W.S || W.busy) return;
    e.preventDefault();
    const S = W.S,
      r = W.cv.getBoundingClientRect(),
      fx = (e.clientX - r.left) / W.fit,
      fy = (e.clientY - r.top) / W.fit;
    sfx("click");
    let hit = null,
      hd = 1e9;
    for (const ch of S.ch) {
      if (ch === S.me || ch.hid) continue;
      const px = w2X(ch.x) + 16,
        py = w2Y(ch.y) + 23 - 17,
        d = Math.hypot(fx - px, (fy - py) * 0.8);
      if (d < 17 && d < hd) {
        hd = d;
        hit = ch;
      }
    }
    if (hit) return w2Pick(hit);
    let ho = null,
      hy = -1e9;
    for (const o of S.objs) {
      if (!o.ac) continue;
      const X = w2X(o.x),
        Y = w2Y(o.y),
        top = Y - (o.hz || 0) - (o.tp || 4),
        bot = Y + o.h * W2T;
      if (fx >= X - 2 && fx <= X + o.w * W2T + 2 && fy >= top && fy <= bot + 2) {
        const k = o.y + o.h + (o.zk || 0);
        if (k > hy) {
          hy = k;
          ho = o;
        }
      }
    }
    if (ho) return w2Pick(ho);
    const tx = Math.floor((fx - W2B) / W2T),
      ty = Math.floor((fy - W2WT) / W2T);
    W.mk = { x: fx, y: fy, t: W.t };
    W.sel = null;
    W.goal = null;
    if (ty >= S.H && S.door) {
      const dr = S.objs.find((o) => o.ac === "sair");
      if (dr) return w2Pick(dr);
    }
    if (w2Ok(S, tx, ty)) {
      S.me.arr = null;
      if (!w2Walk(S.me, tx, ty)) w2Say(S.me, "Não consigo passar por aqui.", 1.6);
    } else {
      let b = null,
        bd = 9;
      for (let y = ty - 1; y <= ty + 1; y++)
        for (let x = tx - 1; x <= tx + 1; x++) {
          if (!w2Ok(S, x, y)) continue;
          const d = Math.hypot(x - tx, y - ty);
          if (d < bd) {
            bd = d;
            b = [x, y];
          }
        }
      if (b) {
        S.me.arr = null;
        w2Walk(S.me, b[0], b[1]);
      }
    }
    w2Home();
  }
  /* escolheu uma pessoa ou um objeto: vai lá e, ao chegar, age */
  function w2Pick(t) {
    const W = W2,
      S = W.S,
      me = S.me;
    W.sel = t;
    W.mk = null;
    if (S.pick && S.pick(t)) return;
    if (t.k && t.dir) {
      w2Info(t);
      return w2Act(t);
    }
    let dest = null;
    if (t.k) {
      const tx = Math.round(t.x),
        ty = Math.round(t.y);
      dest = w2Near({ x: tx, y: ty, w: 1, h: 1, at: t.at });
      if (!dest && Math.hypot(me.x - t.x, me.y - t.y) < 1.6) dest = [Math.round(me.x), Math.round(me.y)];
    } else dest = w2Near(t);
    if (!dest) {
      w2Info(t);
      w2Say(me, "Não chego lá daqui.", 1.6);
      return;
    }
    W.goal = t;
    me.arr = (ch) => {
      if (W2.goal !== t) return;
      W2.goal = null;
      const tx = t.k ? t.x : t.x + (t.w - 1) / 2,
        ty = t.k ? t.y : t.y + (t.h - 1) / 2,
        dx = tx - ch.x,
        dy = ty - ch.y;
      if (Math.abs(dx) > Math.abs(dy)) ch.d = dx < 0 ? 1 : 2;
      else ch.d = dy < 0 ? 3 : 0;
      if (t.k && t !== S.me) {
        const ex = ch.x - t.x,
          ey = ch.y - t.y;
        if (!t.p.length && t.k !== "mgr") {
          if (Math.abs(ex) > Math.abs(ey)) t.d = ex < 0 ? 1 : 2;
          else t.d = ey < 0 ? 3 : 0;
        }
      }
      w2Act(t);
    };
    if (dest[0] === Math.round(me.x) && dest[1] === Math.round(me.y) && !me.p.length) {
      const f = me.arr;
      me.arr = null;
      f(me);
    } else if (!w2Walk(me, dest[0], dest[1])) {
      W.goal = null;
      me.arr = null;
    }
    w2Info(t);
  }
  /* ---------- painel de baixo ---------- */
  function w2Pan(h) {
    const p = $("w2P");
    if (p) p.innerHTML = h;
  }
  function w2Live() {
    const S = W2 && W2.S;
    if (!S || !S.live) return;
    document.querySelectorAll("#w2P [data-w2v]").forEach((el) => {
      const v = S.live(el.dataset.w2v);
      if (v != null && el.textContent !== v) el.textContent = v;
    });
  }
  function w2Home() {
    const S = W2 && W2.S;
    if (!S) return;
    W2.sel = null;
    w2Pan(S.home());
    w2Live();
    w2Res();
  }
  /* o espaço por baixo da sala acompanha a altura do painel principal, para a porta nunca ficar tapada */
  function w2Res() {
    const p = $("w2P"),
      box = $("w2C");
    if (!p || !box) return;
    const h = Math.ceil(p.offsetHeight) + 14;
    if (W2.res === h) return;
    W2.res = h;
    box.style.paddingBottom = `calc(${h}px + env(safe-area-inset-bottom))`;
    w2Size();
  }
  function w2Info(t) {
    const S = W2.S;
    const h = S.info ? S.info(t) : "";
    if (h) w2Pan(h + `<button class="w2pk" data-w2a="casa" aria-label="Fechar">✕</button>`);
    w2Live();
  }
  function w2Act(t) {
    const S = W2.S;
    if (S.act) S.act(t);
  }
  function w2Click(e) {
    const b = e.target.closest && e.target.closest("[data-w2a]");
    if (!b || !W2 || !W2.S) return;
    const a = b.dataset.w2a;
    if (a === "sair") return w2Close();
    if (a === "casa") return w2Home();
    if (W2.busy) return;
    sfx("click");
    if (a === "troca") return w2TrocaPan();
    if (a.startsWith("troca:")) return w2Troca(+a.slice(6));
    try {
      if (W2.S.btn) W2.S.btn(a, b);
    } catch (er) {
      w2Fail(er);
    }
  }
  /* ---------- desenho ---------- */
  function w2RR(x, X, Y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    x.beginPath();
    x.moveTo(X + r, Y);
    x.arcTo(X + w, Y, X + w, Y + h, r);
    x.arcTo(X + w, Y + h, X, Y + h, r);
    x.arcTo(X, Y + h, X, Y, r);
    x.arcTo(X, Y, X + w, Y, r);
    x.closePath();
  }
  function w2Sh(x, cx, cy, rx, ry, a) {
    x.fillStyle = `rgba(0,0,0,${a || 0.22})`;
    x.beginPath();
    x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    x.fill();
  }
  /* caixa a 3/4: X,Y canto de cima do chão, w,h em px, hz altura */
  function w2Box(x, X, Y, w, h, hz, top, fr, r) {
    r = r || 3;
    x.fillStyle = "rgba(0,0,0,.2)";
    w2RR(x, X + 1, Y + 3, w, h, r);
    x.fill();
    x.fillStyle = fr;
    w2RR(x, X, Y + h - hz - r, w, hz + r, r);
    x.fill();
    x.fillStyle = top;
    w2RR(x, X, Y - hz, w, h, r);
    x.fill();
    x.strokeStyle = "rgba(0,0,0,.38)";
    x.lineWidth = 1;
    w2RR(x, X + 0.5, Y - hz + 0.5, w - 1, h + hz - 1, r);
    x.stroke();
    x.fillStyle = "rgba(255,255,255,.22)";
    x.fillRect(X + r, Y - hz + 1, w - r * 2, 1.5);
    x.fillStyle = "rgba(0,0,0,.16)";
    x.fillRect(X + 1, Y + h - hz, w - 2, 1.5);
  }
  function w2Em(x, s, cx, cy, sz) {
    x.font = `${sz || 14}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",system-ui,sans-serif`;
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillStyle = "#000";
    x.fillText(s, cx, cy);
  }
  function w2Tx(x, s, cx, cy, sz, col, w, al) {
    x.font = `${w || 700} ${sz || 9}px Inter,system-ui,sans-serif`;
    x.textAlign = al || "center";
    x.textBaseline = "middle";
    x.fillStyle = col || "#fff";
    x.fillText(s, cx, cy);
  }
  function w2Spr(o) {
    const k = W2.k,
      pd = 8,
      tp = (o.hz || 0) + (o.tp || 10),
      wp = o.w * W2T + pd * 2,
      hp = o.h * W2T + tp + pd * 2,
      cv = document.createElement("canvas");
    cv.width = Math.max(1, Math.ceil(wp * k));
    cv.height = Math.max(1, Math.ceil(hp * k));
    const x = cv.getContext("2d");
    x.setTransform(k, 0, 0, k, (-w2X(o.x) + pd) * k, (-w2Y(o.y) + tp + pd) * k);
    o.dr(x, o, 0);
    o.spr = { cv, dx: w2X(o.x) - pd, dy: w2Y(o.y) - tp - pd, w: cv.width / k, h: cv.height / k };
  }
  /* fundo fixo: paredes, chão, tapetes e o que está colado à parede */
  function w2Bg() {
    const W = W2,
      S = W.S,
      k = W.k,
      cv = document.createElement("canvas");
    cv.width = W.cv.width;
    cv.height = W.cv.height;
    const x = cv.getContext("2d");
    x.setTransform(k, 0, 0, k, 0, 0);
    /* 16.13: sala com imagem desenhada à mão, com a mesma disposição da grelha: a imagem é o fundo todo */
    if (w2SkinOk(S)) {
      x.drawImage(S.skin, 0, 0, S.LW, S.LH);
      if (S.skinFx) S.skinFx(x);
      S.bg = cv;
      return;
    }
    x.fillStyle = "#0b0d15";
    x.fillRect(0, 0, S.LW, S.LH);
    const th = S.th,
      fw = S.W * W2T,
      fh = S.H * W2T;
    /* parede do fundo (cada sala de cima pode ter a sua cor e acabamento) */
    const WZ = [{ x0: 0, x1: S.W - 1, wl: th.wl, wb: th.wb }].concat(S.wz || []);
    for (let q = 0; q < S.W; q++) {
      let z = WZ[0];
      for (const w of WZ) if (q >= w.x0 && q <= w.x1) z = w;
      w2BackWall(x, w2X(q), W2T, z.wl, z.wb, q);
    }
    for (const w of S.wz || []) {
      x.fillStyle = "rgba(0,0,0,.35)";
      x.fillRect(w2X(w.x0) - 1, 0, 2, W2WT);
    }
    x.fillStyle = "rgba(0,0,0,.45)";
    x.fillRect(W2B, 0, fw, 6);
    for (const w of S.wall) w2WallItem(x, w);
    /* chão (cada zona com o seu) */
    for (let y = 0; y < S.H; y++)
      for (let xx = 0; xx < S.W; xx++) {
        let z = th;
        for (const f of S.fz || []) if (xx >= f.x0 && xx <= f.x1 && y >= f.y0 && y <= f.y1) z = f;
        w2Floor(x, z, xx, y);
        const hsh = ((xx * 73856093) ^ (y * 19349663)) >>> 0;
        x.fillStyle = `rgba(0,0,0,${0.02 + (hsh % 5) * 0.012})`;
        x.fillRect(w2X(xx) + (hsh % 23), w2Y(y) + ((hsh >> 5) % 25), 3 + (hsh % 4), 2);
        x.fillStyle = "rgba(255,255,255,.035)";
        x.fillRect(w2X(xx) + ((hsh >> 3) % 26), w2Y(y) + ((hsh >> 9) % 27), 2, 1.5);
      }
    for (const o of S.objs) if (o.st) o.dr(x, o, 0);
    /* sombras das paredes interiores no chão */
    for (const o of S.objs) {
      if (o.t === "wh") {
        const g2 = x.createLinearGradient(0, w2Y(o.y + 1), 0, w2Y(o.y + 1) + 12);
        g2.addColorStop(0, "rgba(0,0,0,.28)");
        g2.addColorStop(1, "rgba(0,0,0,0)");
        x.fillStyle = g2;
        x.fillRect(w2X(o.x), w2Y(o.y + 1), o.w * W2T, 12);
      } else if (o.t === "wv") {
        x.fillStyle = "rgba(0,0,0,.16)";
        x.fillRect(w2X(o.x) - 7, w2Y(o.y), 14, W2T);
      }
    }
    /* sombra junto às paredes */
    let sg = x.createLinearGradient(0, W2WT, 0, W2WT + 16);
    sg.addColorStop(0, "rgba(0,0,0,.35)");
    sg.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = sg;
    x.fillRect(W2B, W2WT, fw, 16);
    sg = x.createLinearGradient(W2B, 0, W2B + 12, 0);
    sg.addColorStop(0, "rgba(0,0,0,.3)");
    sg.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = sg;
    x.fillRect(W2B, W2WT, 12, fh);
    sg = x.createLinearGradient(W2B + fw, 0, W2B + fw - 12, 0);
    sg.addColorStop(0, "rgba(0,0,0,.3)");
    sg.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = sg;
    x.fillRect(W2B + fw - 12, W2WT, 12, fh);
    /* paredes dos lados e de baixo */
    const wt = shade(th.wl, 0.42);
    x.fillStyle = wt;
    x.fillRect(0, 0, W2B, S.LH);
    x.fillRect(W2B + fw, 0, W2B, S.LH);
    x.fillRect(0, W2WT + fh, S.LW, W2BB);
    x.fillStyle = "rgba(255,255,255,.14)";
    x.fillRect(W2B - 2, 0, 2, W2WT + fh);
    x.fillRect(W2B + fw, 0, 2, W2WT + fh);
    x.fillRect(0, W2WT + fh, S.LW, 2);
    if (S.fach) {
      for (let q = 0; q < S.W; q++) {
        if (S.door && S.door.includes(q)) continue;
        const X = w2X(q),
          Y = W2WT + fh;
        const g3 = x.createLinearGradient(0, Y, 0, Y + W2BB);
        g3.addColorStop(0, S.nt ? "#24305a" : "#cfe8f7");
        g3.addColorStop(1, S.nt ? "#121a33" : "#8fbad6");
        x.fillStyle = g3;
        x.fillRect(X + 2, Y + 3, W2T - 4, W2BB - 6);
        x.fillStyle = "rgba(255,255,255,.35)";
        x.fillRect(X + 6, Y + 4, 3, W2BB - 8);
        x.fillStyle = shade(th.wl, 0.35);
        x.fillRect(X, Y, 2, W2BB);
        x.fillRect(X, Y, W2T, 3);
        x.fillRect(X, Y + W2BB - 3, W2T, 3);
      }
    }
    /* luz do dia a entrar pelas montras */
    if (S.fach && !S.nt) {
      for (let q = 0; q < S.W; q++) {
        if (S.door && S.door.includes(q)) continue;
        const X = w2X(q),
          Y = W2WT + fh,
          g4 = x.createLinearGradient(0, Y, 0, Y - 70);
        g4.addColorStop(0, "rgba(255,246,214,.16)");
        g4.addColorStop(1, "rgba(255,246,214,0)");
        x.fillStyle = g4;
        x.beginPath();
        x.moveTo(X + 3, Y);
        x.lineTo(X + W2T - 3, Y);
        x.lineTo(X + W2T + 10, Y - 70);
        x.lineTo(X + 14, Y - 70);
        x.closePath();
        x.fill();
      }
    }
    if (S.door) {
      const dx = w2X(S.door[0]),
        dw = S.door.length * W2T;
      x.fillStyle = S.k === "cave" ? "#2a2a2a" : "#e9dcc0";
      x.fillRect(dx, W2WT + fh, dw, W2BB);
      const lg = x.createLinearGradient(0, W2WT + fh + W2BB, 0, W2WT + fh);
      lg.addColorStop(0, S.k === "cave" ? "rgba(255,190,90,.35)" : "rgba(255,248,220,.95)");
      lg.addColorStop(1, "rgba(255,248,220,0)");
      x.fillStyle = lg;
      x.fillRect(dx, W2WT + fh - 10, dw, W2BB + 10);
      x.fillStyle = shade(th.wl, 0.3);
      x.fillRect(dx - 3, W2WT + fh, 3, W2BB);
      x.fillRect(dx + dw, W2WT + fh, 3, W2BB);
    }
    if (S.bay) {
      const bx = w2X(S.bay[0]),
        bw = (S.bay[1] - S.bay[0] + 1) * W2T;
      x.fillStyle = "#1c1f27";
      x.fillRect(bx, W2WT + fh, bw, W2BB);
      x.fillStyle = "rgba(255,200,120,.25)";
      x.fillRect(bx, W2WT + fh + W2BB - 5, bw, 5);
      for (let q = 0; q < bw; q += 10) {
        x.fillStyle = (q / 10) % 2 ? "#111" : "#f5c400";
        x.fillRect(bx + q, W2WT + fh, Math.min(10, bw - q), 4);
      }
      x.fillStyle = "#6b7380";
      x.fillRect(bx - 3, W2WT + fh, 3, W2BB);
      x.fillRect(bx + bw, W2WT + fh, 3, W2BB);
    }
    try {
      fsDeco(x, S);
    } catch (e) {}
    S.bg = cv;
  }
  function w2BackWall(x, X, w, wl, wb, q) {
    const g = x.createLinearGradient(0, 0, 0, W2WT);
    g.addColorStop(0, shade(wl, 0.76));
    g.addColorStop(0.5, wl);
    g.addColorStop(1, shade(wl, 0.9));
    x.fillStyle = g;
    x.fillRect(X, 0, w, W2WT);
    if (wb === "azul") w2Azul(x, X, 30, w, W2WT - 30);
    else if (wb === "tijolo") w2Brick(x, X, 6, w, W2WT - 6, wl);
    else if (wb === "brancos") {
      x.fillStyle = "#f4f5f2";
      x.fillRect(X, 8, w, W2WT - 8);
      x.strokeStyle = "rgba(0,0,0,.09)";
      x.lineWidth = 0.7;
      for (let yy = 8; yy < W2WT; yy += 8) {
        x.beginPath();
        x.moveTo(X, yy);
        x.lineTo(X + w, yy);
        x.stroke();
      }
      for (let xx = 0; xx <= w; xx += 8) {
        x.beginPath();
        x.moveTo(X + xx, 8);
        x.lineTo(X + xx, W2WT);
        x.stroke();
      }
    } else if (wb === "madeira") {
      x.fillStyle = shade(wl, 0.78);
      x.fillRect(X, 26, w, W2WT - 26);
      x.strokeStyle = "rgba(0,0,0,.18)";
      x.lineWidth = 1;
      x.strokeRect(X + 4, 30, w - 8, W2WT - 36);
      x.fillStyle = "rgba(255,255,255,.12)";
      x.fillRect(X, 26, w, 1.5);
    } else if (wb) {
      x.fillStyle = wb;
      x.fillRect(X, W2WT - 24, w, 24);
      x.fillStyle = "rgba(255,255,255,.12)";
      x.fillRect(X, W2WT - 24, w, 1.5);
      x.fillStyle = "rgba(0,0,0,.12)";
      x.fillRect(X + (q % 2 ? 0 : w - 1), W2WT - 22, 1, 20);
    }
    x.fillStyle = shade(wl, 0.62);
    x.fillRect(X, 8, w, 2);
    x.fillStyle = shade(wl, 0.45);
    x.fillRect(X, W2WT - 4, w, 4);
  }
  /* paredes entre quadrados: eh[y*W+x] tapa a passagem entre (x,y-1) e (x,y); ev[y*(W+1)+x] entre (x-1,y) e (x,y) */
  function w2Edge(S, ax, ay, bx, by) {
    if (by !== ay) return !(S.eh && S.eh[Math.max(ay, by) * S.W + ax]);
    if (bx !== ax) return !(S.ev && S.ev[ay * (S.W + 1) + Math.max(ax, bx)]);
    return true;
  }
  function w2Pass(S, ax, ay, bx, by) {
    if (!w2Ok(S, bx, by)) return false;
    const dx = bx - ax,
      dy = by - ay;
    if (dx && dy) return w2Ok(S, ax + dx, ay) && w2Ok(S, ax, ay + dy) && w2Edge(S, ax, ay, ax + dx, ay) && w2Edge(S, ax + dx, ay, bx, by) && w2Edge(S, ax, ay, ax, ay + dy) && w2Edge(S, ax, ay + dy, bx, by);
    return w2Edge(S, ax, ay, bx, by);
  }
  function w2Azul(x, X, Y, w, h) {
    x.fillStyle = "#f4f6fb";
    x.fillRect(X, Y, w, h);
    const s = 12;
    for (let yy = Y; yy < Y + h; yy += s)
      for (let xx = X; xx < X + w; xx += s) {
        x.strokeStyle = "#2a5aa8";
        x.lineWidth = 1.3;
        x.beginPath();
        x.arc(xx + s / 2, yy + s / 2, s / 2 - 2.2, 0, Math.PI * 2);
        x.stroke();
        x.fillStyle = "#2a5aa8";
        x.beginPath();
        x.moveTo(xx + s / 2, yy + 2.5);
        x.lineTo(xx + s - 2.5, yy + s / 2);
        x.lineTo(xx + s / 2, yy + s - 2.5);
        x.lineTo(xx + 2.5, yy + s / 2);
        x.closePath();
        x.globalAlpha = 0.55;
        x.fill();
        x.globalAlpha = 1;
        x.strokeStyle = "rgba(40,70,130,.25)";
        x.lineWidth = 0.6;
        x.strokeRect(xx + 0.3, yy + 0.3, s - 0.6, s - 0.6);
      }
    x.fillStyle = "#1d3f7a";
    x.fillRect(X, Y, w, 2);
  }
  function w2Brick(x, X, Y, w, h, c) {
    const bh = 8,
      bw = 18;
    for (let r = 0; r * bh < h; r++)
      for (let q = -1; q * bw < w; q++) {
        const bx = X + q * bw + (r % 2 ? bw / 2 : 0),
          by = Y + r * bh;
        x.fillStyle = shade(c, 0.85 + ((r * 7 + q * 13) % 5) * 0.06);
        x.fillRect(Math.max(X, bx + 0.6), by + 0.6, Math.min(bw - 1.2, X + w - bx), bh - 1.2);
      }
  }
  function w2Floor(x, th, tx, ty) {
    const X = w2X(tx),
      Y = w2Y(ty),
      T = W2T,
      a = th.f1,
      b = th.f2,
      f = th.fl;
    if (f === "xadrez") {
      const h = T / 2;
      for (let q = 0; q < 4; q++) {
        x.fillStyle = (q + (q > 1 ? 1 : 0)) % 2 ? b : a;
        x.fillRect(X + (q % 2) * h, Y + (q > 1 ? h : 0), h, h);
      }
      x.fillStyle = "rgba(0,0,0,.06)";
      x.fillRect(X, Y + T - 1, T, 1);
    } else if (f === "madeira") {
      for (let q = 0; q < 4; q++) {
        x.fillStyle = shade(q % 2 ? a : b, 0.94 + (((tx * 3 + ty * 5 + q) * 7) % 5) * 0.03);
        x.fillRect(X, Y + q * 8, T, 8);
        x.fillStyle = "rgba(0,0,0,.18)";
        x.fillRect(X, Y + q * 8 + 7.4, T, 0.6);
        x.fillRect(X + (((ty * 4 + q) * 11) % T), Y + q * 8, 0.8, 8);
      }
    } else if (f === "cozinha" || f === "wc") {
      const s2 = T / 4;
      for (let q = 0; q < 16; q++) {
        x.fillStyle = (q + (q >> 2)) % 2 ? a : b;
        x.fillRect(X + (q % 4) * s2, Y + (q >> 2) * s2, s2, s2);
      }
      x.strokeStyle = "rgba(0,0,0,.1)";
      x.lineWidth = 0.6;
      for (let q = 1; q < 4; q++) {
        x.beginPath();
        x.moveTo(X + q * s2, Y);
        x.lineTo(X + q * s2, Y + T);
        x.moveTo(X, Y + q * s2);
        x.lineTo(X + T, Y + q * s2);
        x.stroke();
      }
    } else if (f === "asfalto") {
      x.fillStyle = (tx * 7 + ty * 3) % 5 ? a : b;
      x.fillRect(X, Y, T, T);
      x.fillStyle = "rgba(255,255,255,.05)";
      for (let q = 0; q < 8; q++) x.fillRect(X + ((q * 13 + tx * 5) % 30), Y + ((q * 7 + ty * 11) % 30), 1.2, 1.2);
    } else if (f === "linha") {
      x.fillStyle = "#5b544c";
      x.fillRect(X, Y, T, T);
      x.fillStyle = "#6e665c";
      for (let q = 0; q < 10; q++) x.fillRect(X + ((q * 11 + tx * 7) % 30), Y + ((q * 13 + ty * 5) % 30), 2, 2);
      x.fillStyle = "#4a3a2c";
      for (let q = 2; q < T; q += 8) x.fillRect(X + q, Y + 3, 4, T - 6);
      x.fillStyle = "#b8bec6";
      x.fillRect(X, Y + 7, T, 2.5);
      x.fillRect(X, Y + T - 10, T, 2.5);
    } else if (f === "pedra") {
      x.fillStyle = (tx * 7 + ty * 3) % 3 ? a : b;
      x.fillRect(X, Y, T, T);
      x.strokeStyle = "rgba(0,0,0,.35)";
      x.lineWidth = 1;
      x.strokeRect(X + 1, Y + 1, T - 2, T - 2);
      x.fillStyle = "rgba(255,255,255,.06)";
      x.fillRect(X + 2, Y + 2, T - 4, 3);
    } else if (f === "mosaico") {
      x.fillStyle = a;
      x.fillRect(X, Y, T, T);
      x.fillStyle = b;
      x.fillRect(X, Y, T / 2, T / 2);
      x.fillRect(X + T / 2, Y + T / 2, T / 2, T / 2);
      x.strokeStyle = "rgba(0,0,0,.08)";
      x.strokeRect(X + 0.5, Y + 0.5, T - 1, T - 1);
    } else if (f === "cimento") {
      x.fillStyle = (tx + ty) % 2 ? a : shade(a, 0.97);
      x.fillRect(X, Y, T, T);
      x.fillStyle = "rgba(0,0,0,.08)";
      x.fillRect(X + ((tx * 13) % 20), Y + ((ty * 7) % 22), 6, 4);
      x.strokeStyle = "rgba(0,0,0,.12)";
      x.strokeRect(X + 0.5, Y + 0.5, T - 1, T - 1);
    } else if (f === "borracha") {
      x.fillStyle = (tx + ty) % 2 ? a : b;
      x.fillRect(X, Y, T, T);
      x.fillStyle = "rgba(255,255,255,.05)";
      for (let q = 0; q < 6; q++) x.fillRect(X + ((q * 11 + tx * 5) % 30), Y + ((q * 7 + ty * 3) % 30), 1.5, 1.5);
    } else if (f === "relva" || f === "areia") {
      x.fillStyle = (tx * 5 + ty * 3) % 4 ? a : b;
      x.fillRect(X, Y, T, T);
      x.fillStyle = f === "relva" ? "rgba(20,60,10,.25)" : "rgba(120,90,40,.18)";
      for (let q = 0; q < 5; q++) x.fillRect(X + ((q * 13 + tx * 7) % 30), Y + ((q * 9 + ty * 5) % 30), f === "relva" ? 1 : 2, f === "relva" ? 3 : 1.5);
    } else {
      x.fillStyle = (tx + ty) % 2 ? a : b;
      x.fillRect(X, Y, T, T);
      if (f === "alcatifa") {
        x.fillStyle = "rgba(255,220,150,.07)";
        x.fillRect(X + 6, Y + 6, T - 12, T - 12);
      }
    }
  }
  /* coisas na parede do fundo */
  function w2WallItem(x, w) {
    const X = w2X(w.x),
      ww = (w.w || 1) * W2T,
      cx = X + ww / 2;
    switch (w.t) {
      case "letreiro": {
        x.fillStyle = "rgba(0,0,0,.35)";
        w2RR(x, X + 3, 11, ww - 4, 20, 4);
        x.fill();
        x.fillStyle = w.c || "#1d2238";
        w2RR(x, X + 2, 9, ww - 4, 20, 4);
        x.fill();
        x.strokeStyle = w.c2 || "#e2b84a";
        x.lineWidth = 1.2;
        w2RR(x, X + 3.5, 10.5, ww - 7, 17, 3);
        x.stroke();
        w2Em(x, w.ic, X + 13, 19.5, 11);
        let s = w.s;
        x.font = "800 8.5px Inter,system-ui,sans-serif";
        while (s.length > 4 && x.measureText(s).width > ww - 30) s = s.slice(0, -2) + "…";
        w2Tx(x, s, cx + 7, 19.5, 8.5, w.c2 || "#ffe7a6", 800);
        break;
      }
      case "janela": {
        x.fillStyle = "#3b2a1e";
        x.fillRect(X + 4, 12, ww - 8, 34);
        const g = x.createLinearGradient(0, 14, 0, 44);
        g.addColorStop(0, w.n ? "#1b2550" : "#9fd3f5");
        g.addColorStop(1, w.n ? "#3b2d5e" : "#e8f6ff");
        x.fillStyle = g;
        x.fillRect(X + 6, 14, ww - 12, 30);
        x.fillStyle = w.n ? "#ffe9a8" : "rgba(60,80,110,.55)";
        for (let q = 0; q < 4; q++) x.fillRect(X + 8 + q * ((ww - 16) / 4), 30 - (q % 2) * 6, (ww - 16) / 4 - 2, 14 + (q % 2) * 6);
        x.fillStyle = "#3b2a1e";
        x.fillRect(cx - 1, 14, 2, 30);
        x.fillRect(X + 6, 28, ww - 12, 2);
        break;
      }
      case "quadro": {
        x.fillStyle = "#6b4a2b";
        x.fillRect(X + 5, 12, ww - 10, 28);
        x.fillStyle = w.c || "#2f6f5e";
        x.fillRect(X + 8, 15, ww - 16, 22);
        if (w.ic) w2Em(x, w.ic, cx, 26, 14);
        break;
      }
      case "menu": {
        x.fillStyle = "#222";
        x.fillRect(X + 4, 10, ww - 8, 32);
        x.strokeStyle = "#a57b45";
        x.lineWidth = 2;
        x.strokeRect(X + 4, 10, ww - 8, 32);
        x.fillStyle = "rgba(255,255,255,.75)";
        for (let q = 0; q < 4; q++) x.fillRect(X + 9, 17 + q * 6, ww - 26 - (q % 2) * 8, 1.6);
        x.fillStyle = "#ffd27a";
        for (let q = 0; q < 4; q++) x.fillRect(X + ww - 14, 17 + q * 6, 5, 1.6);
        break;
      }
      case "prateleira": {
        for (let r = 0; r < 2; r++) {
          const y = 16 + r * 18;
          x.fillStyle = "#5a3a22";
          x.fillRect(X + 2, y + 12, ww - 4, 3);
          const L = w.ic || ["🍾"];
          for (let q = 0; q < Math.floor((ww - 6) / 10); q++) {
            if (w.gar) {
              const cc = ["#1e7a3a", "#7a1e2e", "#c9a227", "#2a4a8a", "#8a5a1e"][(q + r * 2) % 5];
              x.fillStyle = cc;
              x.fillRect(X + 5 + q * 10, y + 2, 5, 10);
              x.fillRect(X + 6.5 + q * 10, y - 2, 2, 4);
              x.fillStyle = "rgba(255,255,255,.35)";
              x.fillRect(X + 5.6 + q * 10, y + 3, 1, 7);
            } else w2Em(x, L[(q + r) % L.length], X + 8 + q * 10, y + 6, 8);
          }
        }
        break;
      }
      case "espelho": {
        x.fillStyle = "#9aa3ad";
        x.fillRect(X + 2, 8, ww - 4, 44);
        const g = x.createLinearGradient(X, 8, X + ww, 52);
        g.addColorStop(0, "#dfe9f3");
        g.addColorStop(0.5, "#b9c8d8");
        g.addColorStop(1, "#e8f0f8");
        x.fillStyle = g;
        x.fillRect(X + 4, 10, ww - 8, 40);
        x.fillStyle = "rgba(255,255,255,.5)";
        for (let q = 0; q < ww; q += 40) {
          x.beginPath();
          x.moveTo(X + q + 10, 50);
          x.lineTo(X + q + 24, 10);
          x.lineTo(X + q + 30, 10);
          x.lineTo(X + q + 16, 50);
          x.fill();
        }
        break;
      }
      case "neon": {
        x.save();
        x.shadowColor = w.c || "#ff3fa4";
        x.shadowBlur = 10;
        x.strokeStyle = w.c || "#ff3fa4";
        x.lineWidth = 2;
        w2RR(x, X + 4, 12, ww - 8, 24, 8);
        x.stroke();
        x.font = "800 10px Inter,system-ui,sans-serif";
        x.fillStyle = "#fff";
        x.textAlign = "center";
        x.textBaseline = "middle";
        x.fillText(w.s || "BAR", cx, 24.5);
        x.restore();
        break;
      }
      case "relogio": {
        x.fillStyle = "#f8f4ea";
        x.beginPath();
        x.arc(cx, 24, 9, 0, Math.PI * 2);
        x.fill();
        x.strokeStyle = "#3a2a1a";
        x.lineWidth = 1.5;
        x.stroke();
        x.beginPath();
        x.moveTo(cx, 24);
        x.lineTo(cx, 18);
        x.moveTo(cx, 24);
        x.lineTo(cx + 4, 26);
        x.stroke();
        break;
      }
      case "painel": {
        x.fillStyle = "#11151f";
        x.fillRect(X + 3, 9, ww - 6, 34);
        x.fillStyle = "#ffb000";
        x.font = "700 6.5px ui-monospace,Menlo,monospace";
        x.textAlign = "left";
        x.textBaseline = "middle";
        (w.L || ["PORTO  10:15", "GAIA   10:30", "LEÇA   10:45", "MAIA   11:00"]).forEach((s, q) => x.fillText(s, X + 7, 15 + q * 7.5));
        break;
      }
      case "ferramentas": {
        x.fillStyle = "#c9b38a";
        x.fillRect(X + 3, 10, ww - 6, 36);
        x.fillStyle = "rgba(0,0,0,.25)";
        for (let q = 0; q < 6; q++) for (let r = 0; r < 4; r++) x.fillRect(X + 7 + q * ((ww - 14) / 6), 13 + r * 8, 1, 1);
        const I = ["🔧", "🔨", "🪛", "🪚", "⚙️"];
        for (let q = 0; q < Math.floor((ww - 8) / 16); q++) w2Em(x, I[q % I.length], X + 12 + q * 16, 24 + (q % 2) * 10, 11);
        break;
      }
      case "cofreg": {
        x.fillStyle = "#4b5563";
        x.beginPath();
        x.arc(cx, 28, 15, 0, Math.PI * 2);
        x.fill();
        x.fillStyle = "#9ca3af";
        x.beginPath();
        x.arc(cx, 28, 12, 0, Math.PI * 2);
        x.fill();
        x.strokeStyle = "#374151";
        x.lineWidth = 2;
        for (let q = 0; q < 6; q++) {
          const a = (q * Math.PI) / 3;
          x.beginPath();
          x.moveTo(cx, 28);
          x.lineTo(cx + Math.cos(a) * 9, 28 + Math.sin(a) * 9);
          x.stroke();
        }
        x.fillStyle = "#e5e7eb";
        x.beginPath();
        x.arc(cx, 28, 3.4, 0, Math.PI * 2);
        x.fill();
        break;
      }
      case "escalada": {
        x.fillStyle = "#8f9aa8";
        x.fillRect(X + 2, 4, ww - 4, 58);
        const C = ["#e74c3c", "#f1c40f", "#2ecc71", "#3498db", "#9b59b6", "#e67e22"];
        for (let q = 0; q < (ww / 7) | 0; q++) {
          x.fillStyle = C[q % C.length];
          x.beginPath();
          x.arc(X + 6 + ((q * 17) % (ww - 10)), 8 + ((q * 23) % 50), 2.6, 0, Math.PI * 2);
          x.fill();
        }
        break;
      }
      case "canos": {
        x.strokeStyle = "#6b5a48";
        x.lineWidth = 4;
        x.beginPath();
        x.moveTo(X, 14);
        x.lineTo(X + ww, 14);
        x.stroke();
        x.strokeStyle = "#4a4038";
        x.lineWidth = 3;
        x.beginPath();
        x.moveTo(X, 22);
        x.lineTo(X + ww, 22);
        x.stroke();
        x.fillStyle = "#3a3028";
        for (let q = 8; q < ww; q += 30) x.fillRect(X + q, 10, 4, 16);
        break;
      }
      case "icone": {
        x.fillStyle = "rgba(0,0,0,.35)";
        w2RR(x, cx - 12, 12, 24, 24, 6);
        x.fill();
        w2Em(x, w.ic, cx, 24, 14);
        break;
      }
      case "elevador":
        w2dElevG(x, w);
        break;
      case "fita": {
        x.save();
        x.translate(cx, 30);
        x.rotate(-0.12);
        x.fillStyle = "#f5c400";
        x.fillRect(-ww / 2, -5, ww, 10);
        x.fillStyle = "#111";
        x.font = "800 6.5px Inter,system-ui,sans-serif";
        x.textAlign = "center";
        x.textBaseline = "middle";
        x.fillText("PJ · NÃO PASSAR · PJ · NÃO PASSAR", 0, 0.5);
        x.restore();
        break;
      }
    }
  }
  /* luz: escuro por cima com buracos nas lâmpadas (meia resolução, chega bem) */
  function w2Ov() {
    const W = W2,
      S = W.S,
      k = W.k / 2,
      cv = document.createElement("canvas");
    cv.width = Math.ceil(S.LW * k);
    cv.height = Math.ceil(S.LH * k);
    const x = cv.getContext("2d");
    x.setTransform(k, 0, 0, k, 0, 0);
    x.fillStyle = `rgba(6,8,18,${S.th.dark})`;
    x.fillRect(0, 0, S.LW, S.LH);
    x.globalCompositeOperation = "destination-out";
    for (const l of S.lz) {
      const g = x.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r);
      g.addColorStop(0, "rgba(0,0,0,1)");
      g.addColorStop(0.55, "rgba(0,0,0,.65)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = g;
      x.beginPath();
      x.arc(l.x, l.y, l.r, 0, Math.PI * 2);
      x.fill();
    }
    x.globalCompositeOperation = "source-over";
    const v = x.createRadialGradient(S.LW / 2, S.LH / 2, S.LH * 0.35, S.LW / 2, S.LH / 2, S.LH * 0.78);
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(0,0,0,.42)");
    x.fillStyle = v;
    x.fillRect(0, 0, S.LW, S.LH);
    S.ov = cv;
  }
  /* a imagem da sala já chegou? (até lá desenha-se como sempre) */
  function w2SkinOk(S) {
    return !!(S && S.skin && S.skin.complete && S.skin.naturalWidth);
  }
  function w2Draw() {
    const W = W2,
      S = W && W.S;
    if (!S || !W.on) return;
    const x = W.cx,
      k = W.k,
      t = W.t,
      sk = w2SkinOk(S);
    if (!S.bg || (sk && !S.bgSk)) {
      S.bgSk = sk;
      w2Bg();
    }
    if (!S.ov && !sk) w2Ov();
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.drawImage(S.bg, 0, 0);
    x.setTransform(k, 0, 0, k, 0, 0);
    if (!sk) for (const o of S.objs) if (o.fl && !o.st) o.dr(x, o, t);
    /* marca do toque */
    if (W.mk && t - W.mk.t < 0.7) {
      const a = 1 - (t - W.mk.t) / 0.7;
      x.strokeStyle = `rgba(255,214,90,${a})`;
      x.lineWidth = 2;
      x.beginPath();
      x.ellipse(W.mk.x, W.mk.y, 6 + (1 - a) * 10, 3 + (1 - a) * 5, 0, 0, Math.PI * 2);
      x.stroke();
    }
    const L = W.ds || (W.ds = []);
    L.length = 0;
    /* com imagem, os móveis já estão pintados: só se desenham as pessoas */
    if (!sk) for (const o of S.objs) if (!o.st && !o.fl) L.push(o);
    for (const ch of S.ch) if (!ch.hid) L.push(ch);
    L.sort((a, b) => (a.k ? (a.y + 0.62) * W2T : (a.y + a.h + (a.zk || 0)) * W2T) - (b.k ? (b.y + 0.62) * W2T : (b.y + b.h + (b.zk || 0)) * W2T));
    for (const e of L) {
      if (e.k) (e.drw ? e.drw(x, e, t) : w2Pers(x, e, t));
      else if (e.an) e.dr(x, e, t);
      else {
        if (!e.spr) w2Spr(e);
        x.drawImage(e.spr.cv, e.spr.dx, e.spr.dy, e.spr.w, e.spr.h);
      }
    }
    /* luz e sombras */
    if (S.ov && !sk) {
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.globalAlpha = S.fl ? 0.92 + Math.sin(t * 13) * 0.03 + (Math.sin(t * 3.1) > 0.97 ? 0.05 : 0) : 1;
      x.drawImage(S.ov, 0, 0, W.cv.width, W.cv.height);
      x.globalAlpha = 1;
      x.setTransform(k, 0, 0, k, 0, 0);
    }
    if (S.glow && !sk) S.glow(x, t);
    /* sinais por cima das coisas que dá para usar */
    for (const o of S.objs) {
      if (!o.bd) continue;
      const s = o.bd();
      if (!s) continue;
      const cx = w2X(o.x) + (o.w * W2T) / 2 + (o.bdx || 0),
        cy = w2Y(o.y) - (o.oz || 0) - (o.hz || 0) - 14 + (o.bdy || 0) + Math.sin(t * 3 + o.x) * 2;
      x.fillStyle = "rgba(14,16,28,.78)";
      x.font = "800 9px Inter,system-ui,sans-serif";
      const tw = Math.max(18, x.measureText(s).width + 10);
      w2RR(x, cx - tw / 2, cy - 9, tw, 17, 8);
      x.fill();
      x.strokeStyle = "rgba(255,214,90,.8)";
      x.lineWidth = 1;
      x.stroke();
      w2Tx(x, s, cx, cy, 9, "#ffe7a6", 800);
    }
    if (W.sel && !W.sel.k) {
      const o = W.sel,
        a = 0.55 + Math.sin(t * 5) * 0.25;
      x.strokeStyle = `rgba(255,214,90,${a})`;
      x.lineWidth = 1.5;
      x.setLineDash([4, 3]);
      w2RR(x, w2X(o.x) - 1, w2Y(o.y) - (o.hz || 0) - 2, o.w * W2T + 2, o.h * W2T + (o.hz || 0) + 3, 5);
      x.stroke();
      x.setLineDash([]);
    }
    for (const ch of S.ch) {
      if (ch.k !== "ev" || ch.hid || ch.out || ch.bub) continue;
      const px = w2X(ch.x) + 16,
        py = w2Y(ch.y) - 22 + Math.sin(t * 6) * 2;
      x.fillStyle = "#e63946";
      x.beginPath();
      x.arc(px, py, 7, 0, Math.PI * 2);
      x.fill();
      w2Tx(x, "!", px, py + 0.5, 10, "#fff", 900);
    }
    for (const ch of S.ch) if (ch.bub && !ch.hid) w2Bub(x, ch, t);
    for (const p of W.pt) {
      x.fillStyle = p.c;
      x.beginPath();
      x.ellipse(p.x, p.y, 3, 3 * Math.abs(Math.cos((t - p.t) * 9)) + 0.6, 0, 0, Math.PI * 2);
      x.fill();
    }
    for (const p of W.pops) {
      const a = (t - p.t) / 1.6,
        y = p.y - a * 34;
      x.globalAlpha = Math.min(1, 2.2 - a * 2);
      x.font = "900 13px Inter,system-ui,sans-serif";
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.lineWidth = 3;
      x.strokeStyle = "rgba(0,0,0,.75)";
      x.strokeText(p.s, p.x, y);
      x.fillStyle = p.c;
      x.fillText(p.s, p.x, y);
      x.globalAlpha = 1;
    }
  }
  function w2Bub(x, ch, t) {
    const px = w2X(ch.x) + 16,
      py = w2Y(ch.y) + 23 - 50,
      a = Math.min(1, (t - ch.bub.t) * 6, (ch.bub.e - t) * 4);
    if (a <= 0) return;
    x.globalAlpha = a;
    x.font = "600 9px Inter,system-ui,sans-serif";
    const words = ch.bub.s.split(" "),
      lines = [];
    let ln = "";
    for (const w of words) {
      const n = ln ? ln + " " + w : w;
      if (x.measureText(n).width > 118 && ln) {
        lines.push(ln);
        ln = w;
      } else ln = n;
    }
    if (ln) lines.push(ln);
    const L = lines.slice(0, 3),
      bw = Math.max(...L.map((s) => x.measureText(s).width)) + 12,
      bh = L.length * 11 + 8,
      W = W2.S.LW;
    let bx = px - bw / 2;
    bx = Math.max(2, Math.min(W - bw - 2, bx));
    const by = Math.max(2, py - bh);
    x.fillStyle = "rgba(0,0,0,.25)";
    w2RR(x, bx + 1, by + 2, bw, bh, 7);
    x.fill();
    x.fillStyle = ch === W2.S.me ? "#fff6d6" : "#ffffff";
    w2RR(x, bx, by, bw, bh, 7);
    x.fill();
    x.beginPath();
    x.moveTo(px - 4, by + bh - 0.5);
    x.lineTo(px + 4, by + bh - 0.5);
    x.lineTo(px, by + bh + 5);
    x.closePath();
    x.fill();
    x.fillStyle = "#1b2033";
    x.textAlign = "center";
    x.textBaseline = "middle";
    L.forEach((s, q) => x.fillText(s, bx + bw / 2, by + 9.5 + q * 11));
    x.globalAlpha = 1;
  }
  /* uma pessoa: pernas, corpo, braços, cabeça, cabelo, olhos e barba, virada para baixo, esquerda, direita ou cima */
  function w2Pers(x, ch, t) {
    const L = ch.lk,
      px = w2X(ch.x) + 16,
      py = w2Y(ch.y) + 23,
      d = ch.d,
      mv = ch.mv,
      sw = mv ? Math.sin(ch.ph) : 0,
      bob = mv ? Math.abs(Math.sin(ch.ph)) * 1.4 : Math.sin(t * 2.1 + ch.sd) * 0.45 + (ch.wk ? Math.abs(Math.sin(t * 6 + ch.sd)) * 1.2 : 0),
      side = d === 1 || d === 2,
      fl = d === 1 ? -1 : 1,
      skin = L.sk,
      hc = L.hc,
      o = L.o,
      pc = L.p || shade(o, 0.38),
      long = L.fem || ["long", "liso", "braids", "pony"].includes(L.h),
      bald = L.h === "bald",
      sy = ch.sit ? 3 : 0;
    x.save();
    x.translate(px, py);
    x.scale(1.26, 1.26);
    if (ch === W2.S.me || ch === W2.sel) {
      const a = ch === W2.sel ? 0.55 + Math.sin(t * 5) * 0.3 : 0.45;
      x.strokeStyle = ch === W2.S.me ? `rgba(255,214,90,${a})` : `rgba(120,200,255,${a})`;
      x.lineWidth = 1.4;
      x.beginPath();
      x.ellipse(0, 0.5, 10.5, 4.2, 0, 0, Math.PI * 2);
      x.stroke();
    }
    w2Sh(x, 0, 0.5, 8.2, 3, 0.3);
    x.translate(0, -bob + sy);
    if (!ch.sit) {
      x.fillStyle = pc;
      if (!side) {
        const l1 = Math.max(0, sw) * 2.2,
          l2 = Math.max(0, -sw) * 2.2;
        x.fillRect(-4.4, -8, 3.8, 7.5 - l1);
        x.fillRect(0.6, -8, 3.8, 7.5 - l2);
        x.fillStyle = "#16171d";
        x.fillRect(-4.6, -1.8 - l1, 4.2, 2.2);
        x.fillRect(0.4, -1.8 - l2, 4.2, 2.2);
      } else {
        x.fillStyle = shade(pc, 0.75);
        x.fillRect(-2 - sw * 3, -8, 3.8, 7.5);
        x.fillStyle = pc;
        x.fillRect(-2 + sw * 3, -8, 3.8, 7.5);
        x.fillStyle = "#16171d";
        x.fillRect(-2 - sw * 3 + (fl > 0 ? 0 : -1), -1.8, 4.6, 2.2);
        x.fillRect(-2 + sw * 3 + (fl > 0 ? 0 : -1), -1.8, 4.6, 2.2);
      }
    }
    if (long && d !== 3) {
      x.fillStyle = shade(hc, 0.85);
      w2RR(x, -7.6, -29.5, 15.2, L.h === "pony" || L.h === "bun" ? 9 : 15.5, 5);
      x.fill();
    }
    /* braços de trás */
    const ac = shade(o, 0.82);
    if (side) {
      x.fillStyle = shade(ac, 0.85);
      w2RR(x, -1.5 - sw * 2.5 * fl, -17.5, 3.4, 9, 1.6);
      x.fill();
    }
    /* corpo */
    x.fillStyle = o;
    if (side) w2RR(x, -5.6, -19.5, 11.2, 12.5, 4);
    else w2RR(x, -7, -19.5, 14, 12.5, 4.5);
    x.fill();
    x.fillStyle = "rgba(0,0,0,.14)";
    x.fillRect(side ? -5.6 : -7, -11, side ? 11.2 : 14, 4);
    x.strokeStyle = "rgba(0,0,0,.35)";
    x.lineWidth = 0.8;
    if (side) w2RR(x, -5.6, -19.5, 11.2, 12.5, 4);
    else w2RR(x, -7, -19.5, 14, 12.5, 4.5);
    x.stroke();
    if (d === 0) {
      x.fillStyle = skin;
      x.beginPath();
      x.moveTo(-2.4, -19.5);
      x.lineTo(2.4, -19.5);
      x.lineTo(0, -16.2);
      x.closePath();
      x.fill();
    }
    const AC = L.a || [];
    if (d !== 3 && (AC.includes("chain") || AC.includes("silver") || AC.includes("rolex"))) {
      x.strokeStyle = AC.includes("silver") ? "#d9dde2" : "#e2b84a";
      x.lineWidth = 1.1;
      x.beginPath();
      x.arc(side ? fl * 1 : 0, -19, 3.6, Math.PI * 0.15, Math.PI * 0.85);
      x.stroke();
    }
    if (d === 0 && (AC.includes("badge") || AC.includes("emblem"))) {
      x.fillStyle = "#e2b84a";
      x.beginPath();
      x.arc(-3.6, -15.5, 1.5, 0, Math.PI * 2);
      x.fill();
    }
    if (d === 0 && AC.includes("steth")) {
      x.strokeStyle = "#9aa3ad";
      x.lineWidth = 0.9;
      x.beginPath();
      x.arc(0, -17, 3.4, 0.1, Math.PI - 0.1);
      x.stroke();
    }
    /* braços */
    x.fillStyle = ac;
    if (!side) {
      const a1 = ch.wk ? Math.sin(t * 8 + ch.sd) * 1.5 : sw * 1.6;
      w2RR(x, -9.6, -18.2 + a1, 3.2, 9, 1.6);
      x.fill();
      w2RR(x, 6.4, -18.2 - a1, 3.2, 9, 1.6);
      x.fill();
      x.fillStyle = skin;
      x.beginPath();
      x.arc(-8, -9 + a1, 1.8, 0, Math.PI * 2);
      x.arc(8, -9 - a1, 1.8, 0, Math.PI * 2);
      x.fill();
    } else {
      w2RR(x, -1.5 + sw * 2.5 * fl, -17.5, 3.4, 9, 1.6);
      x.fill();
      x.fillStyle = skin;
      x.beginPath();
      x.arc(0.2 + sw * 2.5 * fl, -8.4, 1.8, 0, Math.PI * 2);
      x.fill();
    }
    /* cabeça */
    const hx = side ? fl * 0.8 : 0,
      hy = -26;
    x.fillStyle = skin;
    x.beginPath();
    x.arc(hx, hy, 7.6, 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = "rgba(0,0,0,.35)";
    x.lineWidth = 0.8;
    x.stroke();
    if (side) {
      x.fillStyle = shade(skin, 0.86);
      x.beginPath();
      x.arc(hx - fl * 2.6, hy + 0.5, 1.8, 0, Math.PI * 2);
      x.fill();
    }
    /* cabelo */
    if (!bald) {
      x.fillStyle = hc;
      if (d === 3) {
        x.beginPath();
        x.arc(hx, hy - 0.5, 7.9, 0, Math.PI * 2);
        x.fill();
        if (long) w2RR(x, -7.6, hy, 15.2, 11, 4);
        x.fill();
      } else {
        const sh = ["buzz", "crop"].includes(L.h) ? 0.6 : 1;
        x.beginPath();
        x.arc(hx, hy - 0.4, 8, Math.PI * (1.02 + (side ? (fl > 0 ? -0.06 : 0.12) : 0)), Math.PI * (1.98 + (side ? (fl > 0 ? -0.12 : 0.06) : 0)));
        x.closePath();
        x.fill();
        if (sh > 0.7) {
          if (side) {
            x.beginPath();
            x.ellipse(hx - fl * 4, hy - 1, 4.6, 5.6, 0, 0, Math.PI * 2);
            x.fill();
          } else {
            x.beginPath();
            x.ellipse(hx - 3.4, hy - 4.2, 4.2, 2.6, -0.3, 0, Math.PI * 2);
            x.ellipse(hx + 3.2, hy - 4.6, 4, 2.4, 0.4, 0, Math.PI * 2);
            x.fill();
            if (long) {
              x.fillRect(hx - 7.8, hy - 3, 2.6, 9);
              x.fillRect(hx + 5.2, hy - 3, 2.6, 9);
            }
          }
        }
        if (L.h === "curly" || L.h === "fluffy" || L.h === "mad") {
          for (let q = 0; q < 6; q++) {
            x.beginPath();
            x.arc(hx - 6.5 + q * 2.6, hy - 6 - (q % 2) * 1.5, 2.6, 0, Math.PI * 2);
            x.fill();
          }
        }
        if (L.h === "bun" || L.h === "pony") {
          x.beginPath();
          x.arc(hx - (side ? fl * 6 : 0), hy - 8.5, 3.2, 0, Math.PI * 2);
          x.fill();
        }
      }
    }
    /* cara */
    if (d !== 3) {
      const blink = (t + ch.sd) % 4.2 < 0.12;
      x.fillStyle = "#1b1b22";
      if (!side) {
        if (blink) {
          x.fillRect(hx - 3.8, hy + 0.6, 2.4, 0.8);
          x.fillRect(hx + 1.4, hy + 0.6, 2.4, 0.8);
        } else {
          x.beginPath();
          x.ellipse(hx - 2.6, hy + 0.8, 1.05, 1.45, 0, 0, Math.PI * 2);
          x.ellipse(hx + 2.6, hy + 0.8, 1.05, 1.45, 0, 0, Math.PI * 2);
          x.fill();
        }
        if (L.fem) {
          x.fillStyle = "rgba(230,90,110,.28)";
          x.beginPath();
          x.arc(hx - 4.4, hy + 3.4, 1.6, 0, Math.PI * 2);
          x.arc(hx + 4.4, hy + 3.4, 1.6, 0, Math.PI * 2);
          x.fill();
        }
      } else if (!blink) {
        x.beginPath();
        x.ellipse(hx + fl * 3.2, hy + 0.8, 1, 1.4, 0, 0, Math.PI * 2);
        x.fill();
      }
      if (AC.includes("shades") || AC.includes("mask")) {
        x.fillStyle = AC.includes("mask") ? "#1b1b22" : "#111318";
        if (side) x.fillRect(hx + fl * 1.2 - 1.6, hy - 0.4, 4.2, 2.4);
        else {
          x.fillRect(hx - 5.2, hy - 0.2, 4.2, 2.6);
          x.fillRect(hx + 1, hy - 0.2, 4.2, 2.6);
          x.fillRect(hx - 1, hy + 0.2, 2, 0.9);
        }
        x.fillStyle = "rgba(255,255,255,.35)";
        if (!side) x.fillRect(hx - 4.6, hy + 0.2, 1.4, 0.8);
      } else if (AC.includes("glasses")) {
        x.strokeStyle = "#2b2f3a";
        x.lineWidth = 0.8;
        x.beginPath();
        if (side) x.arc(hx + fl * 3.1, hy + 0.8, 1.9, 0, Math.PI * 2);
        else {
          x.arc(hx - 2.6, hy + 0.8, 2, 0, Math.PI * 2);
          x.moveTo(hx + 4.6, hy + 0.8);
          x.arc(hx + 2.6, hy + 0.8, 2, 0, Math.PI * 2);
        }
        x.stroke();
      }
      if (!side && (AC.includes("hoops") || AC.includes("pearl") || AC.includes("pstud") || AC.includes("stud"))) {
        x.fillStyle = AC.includes("pearl") ? "#f4f1ea" : "#e2b84a";
        x.beginPath();
        x.arc(hx - 7.3, hy + 3.2, AC.includes("hoops") ? 1.4 : 0.9, 0, Math.PI * 2);
        x.arc(hx + 7.3, hy + 3.2, AC.includes("hoops") ? 1.4 : 0.9, 0, Math.PI * 2);
        x.fill();
      }
      if (L.b) {
        x.fillStyle = shade(hc, 0.95);
        x.globalAlpha = L.b === "stub" || L.b === "trim" ? 0.5 : 0.92;
        if (L.b === "must") x.fillRect(hx - 3 + (side ? fl * 2 : 0), hy + 3.2, side ? 3.5 : 6, 1.4);
        else {
          x.beginPath();
          if (side) x.arc(hx + fl * 2, hy + 2.2, 5.2, Math.PI * 0.1, Math.PI * 0.9);
          else x.arc(hx, hy + 1.6, 6.6, Math.PI * 0.12, Math.PI * 0.88);
          x.closePath();
          x.fill();
        }
        x.globalAlpha = 1;
      }
    }
    if (L.t) w2Chapeu(x, L.t, L.tc || "#2b2f3a", hx, hy, d, fl, side);
    if ((L.a || []).includes("flor") && d !== 3) {
      x.fillStyle = "#e63946";
      x.beginPath();
      x.arc(hx + (side ? -fl * 4 : 5), hy - 5, 1.8, 0, Math.PI * 2);
      x.fill();
    }
    x.restore();
  }
  function w2Chapeu(x, t, c, hx, hy, d, fl, side) {
    const bx = side ? fl * 4.5 : 0,
      by = d === 3 ? -1.5 : 2.5;
    if (t === "chef") {
      x.fillStyle = "#f8f8f6";
      w2RR(x, hx - 6, hy - 15, 12, 9, 4);
      x.fill();
      x.fillRect(hx - 7, hy - 7.5, 14, 3);
      return;
    }
    if (t === "santa") {
      x.fillStyle = "#c1121f";
      x.beginPath();
      x.moveTo(hx - 7.5, hy - 5);
      x.quadraticCurveTo(hx, hy - 16, hx + 8 * (side ? -fl : 1), hy - 9);
      x.lineTo(hx + 7.5, hy - 5);
      x.fill();
      x.fillStyle = "#fff";
      x.fillRect(hx - 8, hy - 6, 16, 2.6);
      x.beginPath();
      x.arc(hx + 8 * (side ? -fl : 1), hy - 9, 1.8, 0, Math.PI * 2);
      x.fill();
      return;
    }
    if (t === "band" || t === "wrap") {
      x.fillStyle = c;
      x.fillRect(hx - 7.9, hy - 4.6, 15.8, t === "wrap" ? 5 : 2.4);
      return;
    }
    x.fillStyle = c;
    x.beginPath();
    if (t === "beanie") x.ellipse(hx, hy - 5, 8.3, 6.2, 0, Math.PI, 0);
    else if (t === "beret") x.ellipse(hx + (side ? 0 : 1.5), hy - 6.5, 8.8, 3.6, -0.15, 0, Math.PI * 2);
    else x.ellipse(hx, hy - 4.6, 8.2, 5.2, 0, Math.PI, 0);
    x.fill();
    if (t === "cap" || t === "kepi" || t === "capt" || t === "flat") {
      x.fillStyle = shade(c, 0.78);
      if (d === 0) x.fillRect(hx - 6.5, hy - 5 + by - 2.5, 13, 2.4);
      else if (side) x.fillRect(hx + bx - 1, hy - 5.2, 7 * fl, 2.2);
      if (t === "capt" || t === "kepi") {
        x.fillStyle = t === "capt" ? "#f4f1ea" : c;
        x.fillRect(hx - 7.5, hy - 10.5, 15, 3.5);
        x.fillStyle = "#e2b84a";
        if (d === 0) x.fillRect(hx - 1.2, hy - 9.5, 2.4, 2);
      }
    }
  }
