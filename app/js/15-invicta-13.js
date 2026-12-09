  /* ================= Invicta 13: Natal, Velha Guarda e minijogos ================= */
  function xmasArt(c, u) {
    const k = c.lk.xm,
      snow = Array.from(
        { length: 28 },
        (_, j) =>
          `<circle cx="${(rnd(j * 7 + c.i) * 200).toFixed(0)}" cy="${(rnd(j * 11 + c.i * 3) * 240).toFixed(0)}" r="${(0.8 + rnd(j * 5 + c.i) * 1.8).toFixed(1)}" fill="#fff" opacity="${(0.35 + rnd(j + c.i * 2) * 0.5).toFixed(2)}"/>`,
      ).join("");
    let s = `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${u}x" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1a3a"/><stop offset=".62" stop-color="#2a1030"/><stop offset="1" stop-color="#5a0f22"/></linearGradient><radialGradient id="${u}g" cx=".5" cy=".58" r=".55"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".5"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient><linearGradient id="${u}au" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9c7514"/><stop offset=".5" stop-color="#ffe38a"/><stop offset="1" stop-color="#b98a1c"/></linearGradient><linearGradient id="${u}tr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2bb673"/><stop offset="1" stop-color="#0f5a2e"/></linearGradient></defs><rect width="200" height="240" fill="url(#${u}x)"/><circle cx="100" cy="140" r="120" fill="url(#${u}g)"/><g>${snow}</g>`;
    const plate = (y) =>
      `<ellipse cx="100" cy="${y + 7}" rx="88" ry="30" fill="#000" opacity=".3"/><ellipse cx="100" cy="${y}" rx="88" ry="30" fill="#f6f2ea"/><ellipse cx="100" cy="${y - 2}" rx="70" ry="21" fill="#e9e2d6"/><ellipse cx="100" cy="${y}" rx="84" ry="28" fill="none" stroke="#1f4e9c" stroke-width="2.5" opacity=".65"/>`;
    const dots = (n, x0, y0, w, h, col, r, seed) =>
      `<g fill="${col}">${Array.from({ length: n }, (_, j) => `<circle cx="${(x0 + rnd(seed + j * 3) * w).toFixed(1)}" cy="${(y0 + rnd(seed + j * 7 + 1) * h).toFixed(1)}" r="${r}"/>`).join("")}</g>`;
    const lights = (pts) =>
      pts.map(([x, y], j) => `<circle class="xtw" cx="${x}" cy="${y}" r="3.4" fill="${["#ff3b3b", "#ffd166", "#4cc9f0", "#f72585", "#7dffb5"][j % 5]}" style="animation-delay:${((j * 0.37) % 2).toFixed(2)}s"/>`).join("");
    const A = {
      bac: () =>
        plate(176) +
        `<g><path d="M38 172q8-24 32-16q-2 20-32 16Z" fill="#2f7d3a"/><path d="M46 184q14-18 32-8q-10 16-32 8Z" fill="#3f9a4a"/><path d="M44 172q12-6 22-12M54 182q10-4 18-8" stroke="#a6d98a" stroke-width="1.5" fill="none" opacity=".7"/></g><g fill="#f2d27a" stroke="#c9a24a" stroke-width="1.5"><ellipse cx="146" cy="166" rx="16" ry="11"/><ellipse cx="160" cy="180" rx="13" ry="9"/><ellipse cx="132" cy="184" rx="12" ry="8"/></g><ellipse cx="66" cy="192" rx="13" ry="8.5" fill="#fff"/><circle cx="66" cy="192" r="5.2" fill="#f2b632"/><path d="M72 150q28-20 62-6q8 12 2 24q-32 14-62 4q-10-10-2-22Z" fill="#f4ede0" stroke="#d8c8ae" stroke-width="2"/><path d="M78 152q26-13 54-4" stroke="#e0b86a" stroke-width="5" fill="none" opacity=".75"/><g stroke="#d8c8ae" stroke-width="1.5" fill="none">${[88, 100, 112, 124].map((x) => `<path d="M${x} 150q4 8 0 18"/>`).join("")}</g><path d="M66 162q32 12 70-2" stroke="#e8c23a" stroke-width="3" fill="none" opacity=".6"/><g fill="#f6e7c8" stroke="#c9a24a" stroke-width=".8"><ellipse cx="104" cy="142" rx="3" ry="2"/><ellipse cx="92" cy="146" rx="2.6" ry="1.8"/></g>`,
      rab: () =>
        plate(184) +
        [
          [0, 0, -8],
          [12, -16, 6],
          [-10, -30, -4],
        ]
          .map(
            ([dx, dy, r]) =>
              `<g transform="translate(${100 + dx} ${168 + dy}) rotate(${r})"><rect x="-46" y="-15" width="92" height="34" rx="12" fill="#a4561a"/><rect x="-42" y="-20" width="84" height="31" rx="11" fill="#e3a14a"/><path d="M-34-8q34-9 68 0" stroke="#f6d08a" stroke-width="4" fill="none" opacity=".7"/></g>`,
          )
          .join("") +
        dots(40, 50, 128, 100, 50, "#fff", 1.3, 11) +
        dots(26, 54, 132, 92, 44, "#7a3b12", 1.1, 29) +
        `<path d="M150 196q10-6 20 0" stroke="#d98c2a" stroke-width="4" fill="none" opacity=".7"/>`,
      bolo: () =>
        plate(186) +
        `<ellipse cx="100" cy="170" rx="72" ry="30" fill="#9c5a1c"/><ellipse cx="100" cy="163" rx="72" ry="30" fill="#d9944a"/><ellipse cx="100" cy="162" rx="27" ry="10" fill="#8a4a14"/><ellipse cx="100" cy="164" rx="24" ry="8" fill="#e9e2d6"/>` +
        Array.from({ length: 14 }, (_, j) => {
          const a = (j / 14) * Math.PI * 2,
            x = 100 + 49 * Math.cos(a),
            y = 163 + 20 * Math.sin(a);
          return `<rect x="${(x - 5).toFixed(1)}" y="${(y - 3.5).toFixed(1)}" width="10" height="7" rx="2.5" fill="${["#d62828", "#2bb673", "#f77f00", "#ffd166"][j % 4]}" transform="rotate(${((j * 37) % 60) - 30} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
        }).join("") +
        dots(34, 34, 140, 132, 46, "#fff", 1.2, 53) +
        `<ellipse cx="156" cy="204" rx="8" ry="5" fill="#8a5a2a"/><path d="M151 203q5-3 10 0" stroke="#b5814a" stroke-width="1.2" fill="none"/>`,
      emb: () =>
        `<ellipse cx="100" cy="208" rx="72" ry="12" fill="#000" opacity=".35"/><rect x="40" y="104" width="120" height="100" rx="6" fill="#b50f2a"/><rect x="34" y="88" width="132" height="26" rx="6" fill="#e0243f"/><rect x="92" y="88" width="16" height="116" fill="url(#${u}au)"/><rect x="40" y="132" width="120" height="13" fill="url(#${u}au)" opacity=".9"/><path d="M100 88q-30-34-44-14q-6 14 44 14Z" fill="url(#${u}au)"/><path d="M100 88q30-34 44-14q6 14-44 14Z" fill="url(#${u}au)"/><path d="M150 88V52" stroke="#aeb4bd" stroke-width="3"/><circle class="xblink" cx="150" cy="50" r="5.5" fill="#ff3b3b"/><g transform="rotate(-8 76 172)"><rect x="48" y="160" width="58" height="24" rx="4" fill="#f6f2ea"/><text x="77" y="176" text-anchor="middle" font-size="9" font-weight="800" font-family="Inter,sans-serif" fill="#b50f2a">NÃO ABRIR</text></g>`,
      cam: () =>
        `<path d="M58 54l42 12 42-12 36 42-18 22-16-12v100H56V106l-16 12-18-22Z" fill="#b5122b"/><path d="M80 58q20 16 40 0" stroke="#1f8a4c" stroke-width="8" fill="none"/><rect x="56" y="104" width="88" height="18" fill="#f4f4f2"/><path d="M56 122l11-14 11 14 11-14 11 14 11-14 11 14 11-14 11 14" fill="#1f8a4c"/><rect x="56" y="190" width="88" height="14" fill="#f4f4f2"/><path d="M56 190l11 12 11-12 11 12 11-12 11 12 11-12 11 12 11-12" fill="#1f8a4c"/><g fill="#f4f4f2">${[
          [78, 150],
          [122, 150],
          [100, 170],
        ]
          .map(([x, y]) => `<path d="M${x} ${y - 10}v20M${x - 9} ${y - 5}l18 10M${x - 9} ${y + 5}l18-10" stroke="#f4f4f2" stroke-width="2.6" stroke-linecap="round"/>`)
          .join("")}</g><path d="M40 118l-16 70h16l14-60Z" fill="#9c0f24"/><path d="M160 118l16 70h-16l-14-60Z" fill="#9c0f24"/>`,
      arv: () =>
        `<g fill="#16213f"><rect x="0" y="146" width="44" height="94"/><rect x="156" y="138" width="44" height="102"/><rect x="58" y="104" width="84" height="136"/><rect x="88" y="52" width="24" height="56"/><path d="M84 54l16-18 16 18Z"/></g><g fill="#ffd38a" opacity=".35">${[66, 80, 120, 134].map((x) => `<rect x="${x}" y="118" width="6" height="9"/><rect x="${x}" y="140" width="6" height="9"/>`).join("")}</g><rect x="92" y="196" width="16" height="22" fill="#5a3415"/><path d="M100 50L64 104h18L52 146h22L40 198h120l-34-52h22l-30-42h18Z" fill="url(#${u}tr)"/><path d="M70 100q30 16 60 0M60 142q40 18 80 0M48 192q52 20 104 0" stroke="url(#${u}au)" stroke-width="2.6" fill="none"/>${lights([
          [84, 96],
          [100, 104],
          [116, 96],
          [72, 136],
          [92, 148],
          [110, 148],
          [128, 136],
          [58, 184],
          [80, 196],
          [100, 200],
          [120, 196],
          [142, 184],
          [100, 78],
          [88, 122],
          [114, 122],
          [70, 166],
          [132, 166],
        ])}<path d="M100 30l4.2 9 9.8 1.2-7.2 6.8 1.9 9.6L100 52l-8.7 4.6 1.9-9.6-7.2-6.8 9.8-1.2Z" fill="url(#${u}au)"/><rect y="216" width="200" height="24" fill="#e9eef7" opacity=".85"/>`,
      pres: () =>
        `<g stroke="#ffe38a" stroke-width="1.4" opacity=".55">${[0, 45, 90, 135].map((a) => `<path d="M100 22v36" transform="rotate(${a} 100 40)"/>`).join("")}</g><path d="M100 26l4 9 9.6 1.2-7 6.6 1.8 9.4L100 48l-8.4 4.2 1.8-9.4-7-6.6 9.6-1.2Z" fill="url(#${u}au)"/><path d="M34 122L100 78L166 122Z" fill="#6b3a1f"/><path d="M34 122L100 78L166 122" stroke="#3a2010" stroke-width="3" fill="none"/><rect x="46" y="120" width="108" height="74" fill="#2a1a10"/><rect x="46" y="120" width="7" height="74" fill="#7a4a24"/><rect x="147" y="120" width="7" height="74" fill="#7a4a24"/><g fill="#e9c98a" opacity=".5">${dots(18, 50, 186, 100, 8, "#e9c98a", 1.6, 91)}</g><path d="M66 194q0-40 13-42q13 2 13 42Z" fill="#2f6fde"/><circle cx="79" cy="146" r="8" fill="#f0c8a8"/><path d="M71 146q8-12 16 0" fill="#2f6fde"/><path d="M118 194q0-46 14-48q14 2 14 48Z" fill="#7a4a24"/><circle cx="132" cy="140" r="8" fill="#e0b48f"/><path d="M124 136q8-6 16 0" stroke="#5a3b22" stroke-width="3" fill="none"/><path d="M90 194h28l-4-12h-20Z" fill="#c98a2b"/><ellipse cx="104" cy="182" rx="8" ry="4.5" fill="#f6f2ea"/><circle cx="104" cy="179" r="3" fill="#f0c8a8"/><rect y="194" width="200" height="46" fill="#14213d"/><path d="M0 214q50-8 100 0t100 0M0 228q50-8 100 0t100 0" stroke="#2f8fb0" stroke-width="2.4" fill="none" opacity=".55"/>`,
      van: () =>
        `<g fill="#16213f"><rect x="0" y="120" width="34" height="80"/><rect x="164" y="104" width="36" height="96"/></g><ellipse cx="100" cy="200" rx="88" ry="10" fill="#000" opacity=".35"/><g transform="translate(0 6)"><rect x="40" y="62" width="34" height="26" rx="3" fill="#2bb673"/><rect x="54" y="62" width="6" height="26" fill="#ffd166"/><rect x="78" y="54" width="40" height="34" rx="3" fill="#c8102e"/><rect x="94" y="54" width="8" height="34" fill="#ffd166"/><rect x="122" y="68" width="26" height="20" rx="3" fill="#4cc9f0"/><rect x="133" y="68" width="5" height="20" fill="#f4f4f2"/><path d="M98 54q-10-12-16-4q2 6 16 4ZM98 54q10-12 16-4q-2 6-16 4Z" fill="#ffd166"/></g><path d="M20 186V104q0-10 10-10h104l28 34h16q8 0 8 10v48Z" fill="#f4f6f9"/><path d="M136 100l24 28h-24Z" fill="#bfe3ff"/><rect x="20" y="140" width="166" height="11" fill="#c8102e"/><rect x="70" y="94" width="13" height="92" fill="#c8102e"/><path d="M76 140q-18-20-28-8q2 12 28 8ZM76 140q18-20 28-8q-2 12-28 8Z" fill="#e0243f"/><text x="118" y="176" text-anchor="middle" font-size="12" font-weight="800" font-family="Righteous,Inter,sans-serif" fill="#c8102e" letter-spacing="1">PRENDAS</text><rect x="174" y="154" width="10" height="6" rx="2" fill="#ffd166"/>${wheel(52, 188, 15)}${wheel(150, 188, 15)}`,
    };
    s += (A[k] || A.emb)();
    return s + `</svg>`;
  }
  /* --- motor dos minijogos novos --- */
  function cdist(a, b) {
    const d = Math.abs(a - b) % 40;
    return Math.min(d, 40 - d);
  }
  function wRule(w) {
    const nOf = (c) => w.filter((x) => x === c).length,
      first = (c) => w.indexOf(c),
      last = (c) => w.lastIndexOf(c),
      nm = (c) => WCOL[c][0],
      R = [];
    for (let c = 0; c < WCOL.length; c++) {
      const n = nOf(c);
      if (n === 1) R.push({ t: `Corta o único fio ${nm(c)}.`, a: first(c), h: 0 });
      if (n === 1 && first(c) < w.length - 1) R.push({ t: `Corta o fio que está logo abaixo do fio ${nm(c)}.`, a: first(c) + 1, h: 1 });
      if (n >= 2) R.push({ t: `Há mais do que um fio ${nm(c)}. Corta o último.`, a: last(c), h: 1 });
      if (n >= 2) R.push({ t: `Corta o segundo fio ${nm(c)} a contar de cima.`, a: w.indexOf(c, first(c) + 1), h: 1 });
      if (n === 0 && w.length >= 3) R.push({ t: `Se não houver nenhum fio ${nm(c)}, corta o terceiro fio. Se houver, corta o primeiro.`, a: 2, h: 2 });
    }
    const r = nOf(0),
      b = nOf(1);
    if (r >= 1 && b >= 1) R.push({ t: "Se houver mais fios vermelhos do que azuis, corta o primeiro vermelho. Se não, corta o último azul.", a: r > b ? first(0) : last(1), h: 2 });
    return R;
  }
  function mgWires(el, o, done) {
    const n = o.n || 4;
    let w = [],
      R = [];
    for (let tries = 0; tries < 50 && !R.length; tries++) {
      w = Array.from({ length: n }, () => Math.floor(Math.random() * WCOL.length));
      R = wRule(w).filter((x) => x.h >= (o.hard ? 1 : 0));
    }
    if (!R.length) R = wRule(w);
    const rule = R[Math.floor(Math.random() * R.length)],
      wrong = w.map((_, k) => k).filter((k) => k !== rule.a),
      safe = o.safe ? wrong[Math.floor(Math.random() * wrong.length)] : -1,
      T = o.time * 1000,
      me = (MG = { k: "w", t0: performance.now(), end: false });
    const wave = () => {
      const a = Math.random() * 16 - 8,
        b = Math.random() * 16 - 8;
      return [`M8 20C44 ${(20 + a).toFixed(1)} 96 ${(20 - a).toFixed(1)} 150 20`, `M150 20C204 ${(20 + b).toFixed(1)} 256 ${(20 - b).toFixed(1)} 292 20`];
    };
    el.innerHTML = `<div class="mgw"><div class="mgnote"><b>📝 Nota do técnico</b><p>${esc(rule.t)}</p></div><div class="mgtime" aria-hidden="true"><i id="mgT"></i></div><div class="wbox">${w
      .map((c, k) => {
        const [p1, p2] = wave();
        return `<button class="wire${k === safe ? " safe" : ""}" data-wire="${k}" style="--wc:${WCOL[c][1]}" aria-label="Fio ${k + 1}, ${WCOL[c][0]}${k === safe ? ". O Nuno diz que não é este" : ""}"><span class="wn">${k + 1}</span><svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><g class="wl"><path d="${p1}" class="wo"/><path d="${p1}" class="wc"/></g><g class="wr"><path d="${p2}" class="wo"/><path d="${p2}" class="wc"/></g></svg>${k === safe ? `<span class="wsafe">🔧 este não</span>` : ""}</button>`;
      })
      .join("")}</div><div class="vres" id="mgR" aria-live="polite">Lê a nota e corta um fio.</div></div>`;
    const bar = el.querySelector("#mgT");
    const fin = (ok, k, why) => {
      if (me.end) return;
      me.end = true;
      if (MG === me) MG = null;
      el.querySelectorAll("[data-wire]").forEach((b) => (b.disabled = true));
      if (k != null) {
        const b = el.querySelector(`[data-wire="${k}"]`);
        if (b) b.classList.add("cut", ok ? "good" : "bad");
      }
      if (!ok) {
        const ab = el.querySelector(`[data-wire="${rule.a}"]`);
        if (ab) ab.classList.add("ans");
      }
      done({ ok, fast: ok && performance.now() - me.t0 < T * 0.5, why });
    };
    me.cut = (k) => {
      sfx("click");
      fin(k === rule.a, k, k === rule.a ? "" : "wrong");
    };
    const tick = (now) => {
      if (me.end) return;
      if (!el.isConnected) {
        me.end = true;
        if (MG === me) MG = null;
        return;
      }
      const f = Math.max(0, 1 - (now - me.t0) / T);
      bar.style.width = (f * 100).toFixed(1) + "%";
      bar.classList.toggle("low", f < 0.3);
      if (f <= 0) return fin(false, null, "time");
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  function mgCombo(el, o, done) {
    const n = o.n || 3,
      tol = o.tol || 0,
      R = o.R || 5,
      T = o.time * 1000,
      tg = [];
    while (tg.length < n) {
      const v = Math.floor(Math.random() * 40);
      if (!tg.length || cdist(v, tg[tg.length - 1]) >= 8) tg.push(v);
    }
    const start = Math.floor(Math.random() * 40);
    const me = (MG = { k: "c", rot: -start * 9, val: start, j: 0, res: [], t0: performance.now(), end: false });
    const ticks = Array.from(
      { length: 40 },
      (_, k) =>
        `<path d="M110 12v${k % 5 ? 7 : 13}" stroke="#c9ced8" stroke-width="${k % 5 ? 1.5 : 2.6}" transform="rotate(${k * 9} 110 110)"/>${k % 5 ? "" : `<text x="110" y="40" text-anchor="middle" font-size="12" font-weight="700" font-family="Inter,sans-serif" fill="#e6e9f2" transform="rotate(${k * 9} 110 110)">${k}</text>`}`,
    ).join("");
    const grip = Array.from({ length: 24 }, (_, k) => `<path d="M110 54v8" stroke="#5b6488" stroke-width="2" transform="rotate(${k * 15} 110 110)"/>`).join("");
    el.innerHTML = `<div class="mgc"><div class="cslots">${tg.map((_, j) => `<span id="cs${j}" class="${j === 0 ? "on" : ""}">?</span>`).join("")}</div><div class="mgtime" aria-hidden="true"><i id="mgT"></i></div><div class="cdial" id="cdial"><svg viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="106" fill="#11141f" stroke="#8a93a8" stroke-width="4"/><g id="cdg" transform="rotate(${me.rot} 110 110)">${ticks}<circle cx="110" cy="110" r="60" fill="#2a3048" stroke="#454d6b" stroke-width="3"/>${grip}</g><path d="M110 3l-9 13h18Z" fill="#ff5d7a"/><circle cx="110" cy="110" r="32" fill="#e6e9f2"/></svg><b class="cnum" id="cnum">${start}</b></div><div class="cear"><span>🩺 Ouvido</span><i><b id="cearB"></b></i><em id="cclk"></em></div><div class="crow"><button class="bb cstep" data-cstep="-1" aria-label="Número anterior">◀</button><button class="hgo" data-cfix>🔒 Fixar</button><button class="bb cstep" data-cstep="1" aria-label="Número seguinte">▶</button></div><div class="vres" id="mgR" aria-live="polite">Roda o disco com o dedo e escuta.</div></div>`;
    const dial = el.querySelector("#cdial"),
      g = el.querySelector("#cdg"),
      bar = el.querySelector("#mgT");
    const upd = (st) => {
      if (me.j >= n) return;
      const d = cdist(me.val, tg[me.j]),
        p = d > R ? 0 : 1 - d / (R + 1);
      el.querySelector("#cnum").textContent = me.val;
      el.querySelector("#cearB").style.width = (p * 100).toFixed(0) + "%";
      dial.classList.toggle("hot", d === 0);
      el.querySelector("#cclk").textContent = d === 0 ? "clique!" : "";
      if (st) tone(d === 0 ? 1700 : 700 + p * 500, d === 0 ? 0.07 : 0.025, "square", d === 0 ? 0.05 : 0.012);
    };
    const set = (rot) => {
      me.rot = rot;
      g.setAttribute("transform", `rotate(${rot.toFixed(1)} 110 110)`);
      const v = (((Math.round(-rot / 9) % 40) + 40) % 40) | 0;
      if (v !== me.val) {
        me.val = v;
        upd(true);
      }
    };
    const fin = (timeout) => {
      if (me.end) return;
      me.end = true;
      if (MG === me) MG = null;
      el.querySelectorAll("[data-cfix],[data-cstep]").forEach((b) => (b.disabled = true));
      dial.classList.remove("hot");
      const ex = me.res.filter((x) => x === "ex").length,
        miss = me.res.filter((x) => x === "miss").length + (timeout ? n - me.res.length : 0);
      tg.forEach((v, j) => {
        const s = el.querySelector("#cs" + j);
        if (s && me.res[j] !== "ex") s.insertAdjacentHTML("beforeend", `<small>${v}</small>`);
      });
      const v = miss === 0 ? (ex === n ? 12 : 8) : miss === 1 && !timeout ? 3 : -6;
      done({ v, ex, miss, timeout });
    };
    me.step = (dir) => set(me.rot - dir * 9);
    me.fix = () => {
      if (me.end) return;
      const d = cdist(me.val, tg[me.j]),
        q = d <= tol ? "ex" : d === tol + 1 ? "near" : "miss";
      me.res.push(q);
      const s = el.querySelector("#cs" + me.j);
      if (s) {
        s.textContent = me.val;
        s.className = q;
      }
      sfx(q === "miss" ? "bad" : "click");
      me.j++;
      if (me.j >= n) return fin(false);
      el.querySelector("#cs" + me.j).classList.add("on");
      const r = el.querySelector("#mgR");
      r.textContent = q === "miss" ? "❌ Não era esse. Vamos ao número seguinte." : q === "near" ? "😬 Quase! Vamos ao número seguinte." : "✅ Clique! Vamos ao número seguinte.";
      r.className = "vres " + (q === "miss" ? "neg" : "pos");
      upd(false);
    };
    let a0 = null;
    const ang = (e) => {
      const r = dial.getBoundingClientRect();
      return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
    };
    dial.addEventListener("pointerdown", (e) => {
      if (me.end) return;
      a0 = ang(e);
      try {
        dial.setPointerCapture(e.pointerId);
      } catch (x) {}
      e.preventDefault();
    });
    dial.addEventListener("pointermove", (e) => {
      if (a0 == null || me.end) return;
      const a = ang(e);
      let d = a - a0;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      a0 = a;
      set(me.rot + d);
    });
    const up = () => (a0 = null);
    dial.addEventListener("pointerup", up);
    dial.addEventListener("pointercancel", up);
    upd(false);
    const tick = (now) => {
      if (me.end) return;
      if (!el.isConnected) {
        me.end = true;
        if (MG === me) MG = null;
        return;
      }
      const f = Math.max(0, 1 - (now - me.t0) / T);
      bar.style.width = (f * 100).toFixed(1) + "%";
      bar.classList.toggle("low", f < 0.3);
      if (f <= 0) return fin(true);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const wi = t.closest("[data-wire]");
    if (wi && MG && MG.k === "w" && !MG.end) {
      MG.cut(+wi.dataset.wire);
      return;
    }
    const cs = t.closest("[data-cstep]");
    if (cs && MG && MG.k === "c" && !MG.end) {
      MG.step(+cs.dataset.cstep);
      return;
    }
    if (t.closest("[data-cfix]") && MG && MG.k === "c" && !MG.end) {
      MG.fix();
      return;
    }
    const tr = t.closest("[data-vgtr]");
    if (tr) {
      vgTrain(tr.dataset.vgtr, tr.dataset.vgpr === "1");
      return;
    }
    const gt = t.closest("[data-vgget]");
    if (gt) {
      const c = D[+gt.dataset.vgget];
      if (c && vgReady(c.nm)) {
        vgGive(c.nm);
        view(c.i);
      }
      return;
    }
    const vv = t.closest("[data-vgv]");
    if (vv) {
      if ($("dMg").open) $("dMg").close();
      view(+vv.dataset.vgv);
      return;
    }
    const gx = t.closest("[data-gsx]");
    if (gx) setTimeout(() => gsSet(gx.dataset.gsx), 60);
    const lx = t.closest("[data-lsx]");
    if (lx) setTimeout(() => lsSet(lx.dataset.lsx), 60);
  });
  /* --- minijogos dentro do golpe --- */
  function vgIn(nm) {
    return !!(H && H.t && crewOf().some((x) => x.c && x.c.nm === nm));
  }
  function mgTime(s) {
    return s + (vgIn("Sónia Soares") ? 4 : 0);
  }
  function hTech() {
    return Math.max(0, ...H.t.filter((x) => x.sl === "gear" && x.c).map((x) => est(x.c)[2]));
  }
  function hWires() {
    hk = null;
    const g = H.g,
      n = Math.min(6, 4 + (g.diff >= 50 ? 1 : 0) + (g.diff >= 75 ? 1 : 0)),
      time = mgTime(Math.max(8, 13 - Math.floor(g.diff / 25)) + spLv("hacker") + (hTech() >= 9 ? 2 : 0)),
      nuno = vgIn("Nuno Venera");
    $("hbox").innerHTML =
      hHead(2) +
      `<p class="hp">Este alarme não tem código: tem fios. Lê a nota do técnico e corta o fio certo antes que o tempo acabe.${nuno ? " O Nuno já riscou um fio errado." : ""}</p><div id="mgBox"></div>`;
    mgWires($("mgBox"), { n, time, hard: g.diff >= 60, safe: nuno }, (r) => {
      const res = $("mgR");
      if (r.ok) {
        const v = r.fast ? 10 : 8;
        H.hb += v;
        VG.c.wires = (VG.c.wires || 0) + 1;
        if (res) {
          res.textContent = `✂️ Fio certo! Alarme desligado. +${v}%`;
          res.className = "vres pos";
        }
        sfx("lock");
        H.log.push(`✂️ Alarme: fio certo cortado${r.fast ? " num instante" : ""}`);
      } else {
        H.hb -= 5;
        H.alert += 20;
        H.clean = false;
        if (res) {
          res.textContent = r.why === "time" ? "⏰ Acabou o tempo! O alarme ficou em modo silencioso. −5%" : "💥 Fio errado! O alarme ficou em modo silencioso. −5%";
          res.className = "vres neg";
        }
        sfx("alarm");
        H.log.push(r.why === "time" ? "✂️ Alarme: acabou o tempo dos fios" : "✂️ Alarme: fio errado");
      }
      later(hVault, 1600);
    });
  }
  function hCombo() {
    dial = null;
    const g = H.g,
      n = g.diff >= 50 || H.lk > 0 ? 3 : 2,
      ale = vgIn("Alessandra Fidalgo"),
      steth = H.t.some((x) => x.c && x.c.nm === "Estetoscópio de Cofre"),
      R = 5 + (steth || hTech() >= 8 ? 2 : 0) + Math.min(3, spLv("cofre")),
      time = mgTime((n === 3 ? 26 : 18) + 2 * spLv("cofre"));
    $("hbox").innerHTML =
      hHead(3) +
      `<p class="hp">Fechadura ${H.lk + 1} de ${H.locks}: disco de combinação. Roda o disco com o dedo e escuta. Quando o 🩺 encher e aparecer “clique!”, carrega em “Fixar”.${ale ? " A Alessandra ouve por ti: um número ao lado também conta." : ""}</p><div id="mgBox"></div>`;
    mgCombo($("mgBox"), { n, time, tol: ale ? 1 : 0, R }, (r) => {
      const res = $("mgR");
      H.lb += r.v;
      if (r.v === 12) H.perfect++;
      if (r.v < 0) {
        H.alert += 15;
        H.clean = false;
      } else VG.c.combo = (VG.c.combo || 0) + 1;
      if (res) {
        res.textContent =
          r.v === 12 ? "🔓 Perfeito! +12%" : r.v === 8 ? "🔓 Aberta! +8%" : r.v === 3 ? "😬 Abriu à justa. +3%" : r.timeout ? "⏰ Acabou o tempo! Disparou um alarme. −6%" : "🚨 Números errados! Disparou um alarme. −6%";
        res.className = "vres " + (r.v > 0 ? "pos" : "neg");
      }
      sfx(r.v > 0 ? "lock" : "alarm");
      H.lk++;
      later(() => {
        if (H.lk < H.locks) hVault();
        else {
          H.log.push(`🔓 Cofre: ${H.locks} fechadura${H.locks > 1 ? "s" : ""}, ${H.perfect} perfeita${H.perfect === 1 ? "" : "s"} (${H.lb >= 0 ? "+" : ""}${H.lb}%)`);
          hEvent();
        }
      }, 1600);
    });
  }
  /* --- Velha Guarda --- */
  function vgCard(nm) {
    return D.find((x) => x.f === "VG" && x.nm === nm);
  }
  function vgHas(nm) {
    const c = vgCard(nm);
    return !!(c && cnt[c.i]);
  }
  function vgProg(m) {
    const p = m.p;
    if (p.k === "gift") return [1, 1];
    if (p.k === "wires" || p.k === "combo") return null;
    if (p.k === "all") return [VGM.filter((x) => x.p.k !== "all" && vgHas(x.nm)).length, 5];
    return [Math.min(p.n, VG.c[p.k] || 0), p.n];
  }
  function vgReady(nm) {
    const m = VGM.find((x) => x.nm === nm),
      pr = m && vgProg(m);
    return !!(pr && pr[0] >= pr[1] && !vgHas(nm) && rank() >= 2);
  }
  function vgGive(nm) {
    const c = vgCard(nm);
    if (!c || cnt[c.i]) return c;
    cnt[c.i] = 1;
    save();
    famMu("vg", `juntou ${c.nm} da Velha Guarda à coleção.`);
    chips();
    album();
    ach();
    vgUI();
    sfx("Mítica");
    toast(`🌈 ${c.nm} entrou na tua coleção! Passa o dedo pela carta para a veres brilhar.`, "ok");
    return c;
  }
  function vgUI() {
    const el = $("vgBox");
    if (!el) return;
    const own = VGM.filter((m) => vgHas(m.nm)).length,
      fm = (v) => v.toLocaleString("pt-PT");
    el.innerHTML = `<div class="vghd"><b>👑 ${own} de 6 mestres</b><span class="vgbar"><i style="width:${((own / 6) * 100).toFixed(0)}%"></i></span></div><div class="vgl">${VGM.map((m) => {
      const c = vgCard(m.nm);
      if (!c) return "";
      const has = cnt[c.i],
        pr = vgProg(m),
        ready = pr && pr[0] >= pr[1];
      let act = "";
      if (has) act = `<span class="vgok">✅ Na coleção · toca no retrato para a veres</span>`;
      else if (rank() < 2) act = `<span class="vgq">🔒 A Velha Guarda só recebe quem já é ${RANKS[2][1]} (reputação nos golpes).</span>`;
      else if (m.p.k === "wires") act = `<button class="bb vgb" data-vgtr="fios" data-vgpr="1">🔧 Fazer a prova</button>`;
      else if (m.p.k === "combo") act = `<button class="bb vgb" data-vgtr="disco" data-vgpr="1">🔐 Fazer a prova</button>`;
      else if (ready) act = `<button class="hgo vgb" data-vgget="${c.i}">🎁 Receber a carta</button>`;
      else act = `<span class="vgpb" aria-hidden="true"><i style="width:${((pr[0] / pr[1]) * 100).toFixed(0)}%"></i></span><small class="vgq">${fm(pr[0])} de ${fm(pr[1])}</small>`;
      return `<div class="vgt ${has ? "has" : ""}"><button class="vgp" ${has ? `data-vgv="${c.i}" aria-label="Ver a carta de ${esc(c.nm)}"` : 'tabindex="-1" aria-hidden="true"'}>${pic(c)}</button><div class="vgx"><b>${esc(c.nm)}</b><small>${esc(c.nk)} · ${esc(c.role)}</small>${has ? "" : `<p>${esc(m.p.t)}</p>`}<p class="vgfx"><span>Na equipa:</span> ${m.e} ${esc(m.fx)}</p>${act}</div></div>`;
    }).join("")}</div>${schHTML()}`;
  }
  function schHTML() {
    const hj = schToday();
    return `<div class="vgsch"><b>🎓 Escola da Velha Guarda</b><p>Todos os minijogos dos golpes, dois por dia. Amanhã são outros. Podes repetir à vontade e a primeira vitória de cada um, hoje, dá ${eur(SCHP)} limpos.</p><div class="schg">${hj
      .map((k) => {
        const G = SCH.find((x) => x.k === k),
          w = schWon(k);
        return `<button class="schb ${w ? "won" : ""}" data-vgtr="${k}" data-vgpr="0"><em>${G.e}</em><b>${esc(G.n)}</b><small>${w ? "✅ Prémio de hoje ganho" : `🎁 ${eur(SCHP)} na primeira vitória`}</small></button>`;
      })
      .join("")}</div><small class="schn">Na Escola: ${SCH.map((x) => x.e).join(" ")} · cada dia dois diferentes</small></div>`;
  }
  function vgTrain(k, prova) {
    if (!prova && !schToday().includes(k)) {
      toast(`🎓 Hoje a Escola treina ${schToday()
        .map((x) => SCH.find((y) => y.k === x).n.toLowerCase())
        .join(" e ")}.`);
      return;
    }
    vgRound({ k, prova: !!prova, round: 0 });
  }
  function vgRound(st) {
    const fios = st.k === "fios",
      G = SCH.find((x) => x.k === st.k) || SCH[2],
      title = st.prova ? (fios ? "🔧 Prova do Nuno: três fios seguidos" : "🔐 Prova da Alessandra: disco de três números") : `${G.e} ${G.n}`,
      sub = st.prova
        ? fios
          ? `Fio ${st.round + 1} de 3. Se errares um, recomeças do primeiro.`
          : "Três números sem errar nenhum. Roda o disco com o dedo e fixa quando ouvires o clique."
        : `Escola da Velha Guarda. ${G.d}${schWon(st.k) ? " O prémio de hoje já está ganho." : ` A primeira vitória de hoje dá ${eur(SCHP)}.`}`;
    $("mgDlg").innerHTML = `<div class="mgh"><h2 class="hti">${title}</h2><p class="hp">${sub}</p></div><div id="mgBox2"></div><div class="mgfoot" id="mgFoot"></div><button class="hx" data-close>Fechar</button>`;
    if (!$("dMg").open) $("dMg").showModal();
    const box = $("mgBox2"),
      say = (ok, msg) => {
        const r = box.querySelector("#mgR") || box.querySelector("#mcMsg");
        if (r) {
          r.textContent = msg;
          r.className = "vres " + (ok ? "pos" : "neg");
        }
        sfx(ok ? "lock" : "bad");
      },
      again = (lab) => {
        $("mgFoot").innerHTML = `<button class="hgo" data-vgtr="${st.k}" data-vgpr="${st.prova ? 1 : 0}">${lab || "🔁 Outra vez"}</button>`;
      },
      won = (nm) => {
        const c = vgGive(nm);
        $("mgFoot").innerHTML = c ? `<button class="hgo" data-vgv="${c.i}">🌈 Ver a carta de ${esc(c.nm)}</button>` : "";
      },
      tres = (ok, msg) => {
        const pz = ok ? schPrize(st.k) : 0;
        say(ok, msg + (pz ? ` +${eur(pz)} do prémio de hoje!` : ""));
        if (pz) toast(`🎓 Prémio da Escola: +${eur(pz)} limpos.`, "ok");
        again();
      };
    if (!st.prova && st.k !== "fios" && st.k !== "disco") {
      if (st.k === "cams") mgCams(box, { T: 2.1 + Math.random() * 0.5 }, (r) => tres(r.ok === r.n, r.ok === r.n ? "🕶️ Passaste as três marcas sem seres visto!" : `🚨 Passaste ${r.ok} de ${r.n} marcas sem seres visto.`));
      else if (st.k === "code") mgCode(box, { len: 4 + (Math.random() < 0.5 ? 1 : 0) }, (r) => tres(r.ok, r.ok ? "💻 Código certo! Alarme desligado." : "❌ Código errado. O alarme ficou em modo silencioso."));
      else if (st.k === "agulha") mgNeedle(box, { arc: 48 + Math.floor(Math.random() * 10), speed: 210 + Math.random() * 60 }, (r) => tres(r.v >= 8, r.v === 12 ? "🔓 Perfeito, mesmo no meio!" : r.v === 8 ? "🔓 Aberta!" : r.v === 3 ? "😬 Por pouco. Não conta como vitória." : "🚨 Disparou o alarme."));
      else if (st.k === "fuga") mgFuga(box, (r) => tres(r.ok, r.ok ? "🏠 Despistaste o piquete!" : "🚨 O piquete apanhou-te."));
      return;
    }
    if (fios)
      mgWires(box, { n: st.prova ? 5 : 4 + Math.floor(Math.random() * 2), time: st.prova ? 12 : 15, hard: st.prova || Math.random() < 0.5 }, (r) => {
        if (!st.prova) return tres(r.ok, r.ok ? (r.fast ? "✂️ Fio certo, e num instante!" : "✂️ Fio certo!") : r.why === "time" ? "⏰ Acabou o tempo." : "💥 Fio errado. O certo está assinalado.");
        if (!r.ok) {
          say(false, (r.why === "time" ? "⏰ Acabou o tempo." : "💥 Fio errado.") + " Recomeça do primeiro fio.");
          return again("🔁 Recomeçar a prova");
        }
        st.round++;
        if (st.round >= 5) {
          say(true, "✂️ Cinco fios certos seguidos! O Nuno está orgulhoso.");
          return won("Nuno Venera");
        }
        say(true, `✂️ Certo! Já vais em ${st.round} de 5.`);
        setTimeout(() => {
          if ($("dMg").open && $("mgBox2") === box) vgRound(st);
        }, 1300);
      });
    else
      mgCombo(box, { n: st.prova ? 4 : 3, time: st.prova ? 36 : 34, tol: 0, R: st.prova ? 5 : 6 }, (r) => {
        const ok = r.miss === 0 && !r.timeout;
        if (st.prova && ok) {
          say(true, "🔓 Quatro números à primeira! A Alessandra aprova.");
          return won("Alessandra Fidalgo");
        }
        const m = ok ? (r.v === 12 ? "🔓 Perfeito! Os três números à primeira." : "🔓 Aberto!") : r.timeout ? "⏰ Acabou o tempo. Os números certos estão por baixo." : "❌ Houve números errados. Os certos estão por baixo.";
        if (!st.prova) return tres(ok, m);
        say(ok, m);
        again("🔁 Tentar a prova outra vez");
      });
  }
  function vgIntro() {
    if (ST.v13) return;
    ST.v13 = 1;
    const s = vgCard("Sónia Soares");
    if (s) cnt[s.i] = Math.max(1, cnt[s.i] || 0);
    if (xmOn()) XM.free = (XM.free || 0) + 1;
    save();
    chips();
    album();
    ach();
    setTimeout(function w13() {
      const o = $("opening");
      if (o && !o.hidden) return setTimeout(w13, 900);
      toast(`👑 A Velha Guarda chegou! A Sónia Soares já está na coleção.${ulOk("plan") ? " Vê os outros mestres em 🎯 Golpes → Equipa." : ""}${xmOn() ? " 🎄 E tens um Pacote de Natal grátis na Loja." : ""}`, "ok");
    }, 5600);
  }
  /* --- Edição de Natal --- */
  function xmOn() {
    const t = Date.now();
    return t >= XMS && t < XME;
  }
  function xmDay() {
    if (XM.d !== today()) {
      XM.d = today();
      XM.n = 0;
    }
  }
  function xmLeft() {
    return Math.max(0, Math.ceil((XME - Date.now()) / 864e5));
  }
  function xmCan() {
    if (!xmOn()) return false;
    xmDay();
    return XM.free > 0 || (XM.n < XMD && euros >= XMP);
  }
  function xmGift() {
    if (!xmOn()) return;
    const d = new Date();
    if (d.getMonth() === 11 && (d.getDate() === 24 || d.getDate() === 25) && XM.g25 !== d.getFullYear()) {
      XM.g25 = d.getFullYear();
      XM.free = (XM.free || 0) + 2;
      save();
      toast("🎁 Feliz Natal! A Velha Guarda deixou-te 2 Pacotes de Natal grátis na 🛒 Loja.", "ok");
    }
  }
  function xmDraw(miss) {
    const pool = D.filter((c) => c.ed === "natal"),
      cr = {};
    pool.forEach((c) => (cr[c.r] = (cr[c.r] || 0) + 1));
    const src = miss ? pool.filter((c) => !cnt[c.i]) : pool,
      wf = (c) => (XMW[c.r] || 10) / cr[c.r],
      tot = src.reduce((a, c) => a + wf(c), 0);
    let x = Math.random() * tot;
    for (const c of src) {
      x -= wf(c);
      if (x < 0) return c;
    }
    return src[src.length - 1];
  }
  function xmBuy() {
    if (!xmOn()) {
      toast("🎄 A Edição de Natal já terminou.");
      return;
    }
    xmDay();
    let free = false;
    if (XM.free > 0) {
      XM.free--;
      free = true;
    } else {
      if (XM.n >= XMD) {
        toast(`🎄 Já abriste ${XMD} Pacotes de Natal hoje. Amanhã há mais.`);
        return;
      }
      if (euros < XMP) {
        toast(`🎄 O Pacote de Natal custa ${eur(XMP)} limpos.`);
        return;
      }
      euros -= XMP;
      XM.n++;
    }
    XM.op = (XM.op || 0) + 1;
    const got = [xmDraw(), xmDraw(), xmDraw()];
    if (D.some((c) => c.ed === "natal" && !cnt[c.i]) && got.every((c) => cnt[c.i])) got[2] = xmDraw(true);
    packs++;
    const isNew = got.map((c) => {
        const n = !cnt[c.i];
        cnt[c.i] = (cnt[c.i] || 0) + 1;
        return n;
      }),
      shy = got.map((c) => {
        const y = !SH[c.i] && Math.random() < 0.06;
        if (y) {
          SH[c.i] = 1;
          ST.shiny = (ST.shiny || 0) + 1;
        }
        return y;
      });
    save();
    stats();
    album();
    zone();
    golpes();
    ach();
    ficha();
    packStage(got, false);
    PK.isNew = isNew;
    PK.shy = shy;
    PK.xm = 1;
    sxAdd(10 + 5 * isNew.filter(Boolean).length, "pacote");
    famMuCards(got, isNew, shy);
    $("pT").textContent = free ? "🎁 Pacote de Natal grátis" : "🎄 Pacote de Natal";
    const fo = $("foil");
    if (fo) {
      fo.classList.add("xmas");
      const sm = fo.querySelector("small");
      if (sm) sm.textContent = "3 cartas · Edição de Natal";
    }
    mEv("pacote", 1);
    mEv("nova", isNew.filter(Boolean).length);
    xmUI();
    if (!$("dPack").open) $("dPack").showModal();
  }
  function xmUI() {
    const el = $("pkX");
    if (!el) return;
    const on = xmOn();
    el.hidden = !on;
    if (!on) return;
    xmDay();
    const L = D.filter((c) => c.ed === "natal"),
      own = L.filter((c) => cnt[c.i]).length,
      left = xmLeft();
    $("pkXn").textContent = `${own} de ${L.length} cartas de Natal · ${left === 1 ? "último dia" : `faltam ${left} dias`}`;
    const b = el.querySelector('[data-pk="xmas"]');
    if (b) {
      b.textContent = XM.free > 0 ? `🎁 Abrir grátis (${XM.free})` : XM.n >= XMD ? "✅ Já abriste 3 hoje" : `Abrir · ${eur(XMP)}`;
      b.disabled = !xmCan();
    }
  }
  /* --- holográficas: brilham quando o dedo passa por cima --- */
  function holoOff() {
    if (HL) {
      HL.classList.remove("hlon");
      HL = null;
    }
  }
  function holoTouch(e) {
    const p = e.touches && e.touches[0];
    if (!p) return;
    const el = document.elementFromPoint(p.clientX, p.clientY),
      c = el && el.closest(".card.holo:not(.lock),.vgt.has .vgp");
    if (HL && HL !== c) holoOff();
    if (!c) return;
    const r = c.getBoundingClientRect(),
      px = Math.min(1, Math.max(0, (p.clientX - r.left) / r.width)),
      py = Math.min(1, Math.max(0, (p.clientY - r.top) / r.height));
    c.style.setProperty("--hx", (px * 100).toFixed(0) + "%");
    c.style.setProperty("--hy", (py * 100).toFixed(0) + "%");
    c.classList.add("hlon");
    HL = c;
  }
  document.addEventListener("touchstart", holoTouch, { passive: true });
  document.addEventListener("touchmove", holoTouch, { passive: true });
  document.addEventListener("touchend", () => setTimeout(holoOff, 450), { passive: true });
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const c = e.target.closest && e.target.closest(".card.holo:not(.lock),.vgt.has .vgp");
    if (HL && HL !== c) holoOff();
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--hx", (((e.clientX - r.left) / r.width) * 100).toFixed(0) + "%");
    c.style.setProperty("--hy", (((e.clientY - r.top) / r.height) * 100).toFixed(0) + "%");
    c.classList.add("hlon");
    HL = c;
  });
  $("dMg").addEventListener("close", () => {
    if ($("dMg").open) return;
    if (!$("dHeist").open) MG = null;
    if (MC && MC.tr) MC = null;
    $("mgDlg").innerHTML = "";
    vgUI();
  });
  /* ================= Invicta 13.1: Escola da Velha Guarda com todos os minijogos ================= */
  function schToday() {
    const d = new Date(),
      n = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() - new Date(2026, 0, 1).getTime()) / 864e5),
      a = ((n % 6) + 6) % 6;
    let b = (((n * 2 + 3) % 6) + 6) % 6;
    if (b === a) b = (b + 1) % 6;
    return [SCH[a].k, SCH[b].k];
  }
  function schWon(k) {
    return VG.c.sd === today() && (VG.c.sw || "").split(",").includes(k);
  }
  function schPrize(k) {
    if (VG.c.sd !== today()) {
      VG.c.sd = today();
      VG.c.sw = "";
    }
    if (schWon(k) || !schToday().includes(k)) return 0;
    VG.c.sw = (VG.c.sw ? VG.c.sw + "," : "") + k;
    euros += SCHP;
    save();
    hud();
    return SCHP;
  }
  function mgCams(el, o, done) {
    const n = 3,
      xs = [36, 112, 190, 268],
      T = o.T || 2.3,
      me = { i: 0, ok: 0, busy: false, th: 0, t0: performance.now(), end: false };
    el.innerHTML = `<svg class="cor" viewBox="0 0 320 170" role="img" aria-label="Corredor com uma câmara de vigilância"><rect width="320" height="170" fill="#121729"/><rect width="320" height="18" fill="#0b0f1e"/><g stroke="#1c2340" stroke-width="2">${[60, 120, 180, 240, 300].map((x) => `<path d="M${x} 18V140"/>`).join("")}</g><path d="M0 140H320V170H0Z" fill="#1d2440"/><path class="cone2" d="M160 22L160 140Z" fill="#ffe066" opacity=".26"/>${xs
      .slice(1)
      .map((x, k) => `<g class="mk" data-mk="${k + 1}"><ellipse cx="${x}" cy="148" rx="13" ry="4" fill="none" stroke="#7dffb5" stroke-dasharray="3 3"/></g>`)
      .join(
        "",
      )}<rect x="298" y="70" width="20" height="70" fill="#6b4f2a"/><circle cx="302" cy="106" r="2" fill="#f2c14e"/><rect x="151" y="6" width="18" height="12" rx="3" fill="#8a93a8"/><circle class="rec" cx="160" cy="22" r="4" fill="#ff5d7a"/><g class="thief2" style="transform:translate(${xs[0]}px,140px);transition:transform .6s ease"><circle cy="-36" r="7" fill="#05060d"/><path d="M-8-29h16l3 22h-7l-2 7h-4l-2-7h-7Z" fill="#05060d"/><path d="M-5-38h10" stroke="#ff5d7a" stroke-width="2"/></g></svg><div class="vres" id="mgR" aria-live="polite">Marca 1 de ${n}</div><button class="hgo mgcgo">🕶️ Avançar</button>`;
    const cone = el.querySelector(".cone2"),
      svg = el.querySelector(".cor"),
      r = (a) => (160 + 118 * Math.tan((a * Math.PI) / 180)).toFixed(1);
    const tick = (now) => {
      if (me.end || !el.isConnected) return;
      me.th = 52 * Math.sin(((now - me.t0) / 1000 / T) * 2 * Math.PI);
      cone.setAttribute("d", `M160 22L${r(me.th - 13)} 140L${r(me.th + 13)} 140Z`);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    el.querySelector(".mgcgo").addEventListener("click", () => {
      if (me.end || me.busy) return;
      me.busy = true;
      const x = xs[me.i + 1],
        ang = (Math.atan((x - 160) / 118) * 180) / Math.PI,
        seen = Math.abs(ang - me.th) < 15,
        res = el.querySelector("#mgR");
      el.querySelector(".thief2").style.transform = `translate(${x}px,140px)`;
      me.i++;
      if (seen) {
        res.textContent = "🚨 A câmara apanhou-te!";
        res.className = "vres neg";
        sfx("alarm");
        svg.classList.add("caught");
        setTimeout(() => svg.classList.remove("caught"), 700);
      } else {
        me.ok++;
        res.textContent = "✅ Passaste sem ser visto.";
        res.className = "vres pos";
        sfx("click");
      }
      const m = el.querySelector(`[data-mk="${me.i}"]`);
      if (m) m.classList.add(seen ? "bad" : "ok");
      if (me.i >= n) {
        me.end = true;
        el.querySelector(".mgcgo").disabled = true;
        setTimeout(() => done({ ok: me.ok, n }), 500);
      } else setTimeout(() => (me.busy = false), 650);
    });
  }
  function mgCode(el, o, done) {
    const len = o.len || 4,
      seq = Array.from({ length: len }, () => Math.floor(Math.random() * 4)),
      me = { i: 0, on: false, end: false };
    el.innerHTML = `<div class="pads">${PADC.map((c, k) => `<button class="pad" data-pad2="${k}" style="--pc:${c}" disabled aria-label="Botão ${k + 1}">${PADS[k]}</button>`).join("")}</div><div class="kdots">${seq.map(() => "<i></i>").join("")}</div><div class="vres" id="mgR" aria-live="polite">A mostrar o código…</div>`;
    const lit = (k) => {
      const b = el.querySelector(`[data-pad2="${k}"]`);
      if (!b) return;
      b.classList.add("lit");
      tone(PADF[k], 0.3, "square", 0.04);
      setTimeout(() => b.classList.remove("lit"), 380);
    };
    const gap = RM ? 900 : 720;
    seq.forEach((k, j) =>
      setTimeout(() => {
        if (el.isConnected && !me.end) lit(k);
      }, 700 + j * gap),
    );
    setTimeout(
      () => {
        if (!el.isConnected || me.end) return;
        me.on = true;
        el.querySelectorAll("[data-pad2]").forEach((b) => (b.disabled = false));
        el.querySelector("#mgR").textContent = `A tua vez: 0 de ${len}`;
      },
      700 + len * gap,
    );
    const fin = (ok) => {
      me.end = true;
      me.on = false;
      el.querySelectorAll("[data-pad2]").forEach((b) => (b.disabled = true));
      done({ ok });
    };
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-pad2]");
      if (!b || !me.on || me.end) return;
      const k = +b.dataset.pad2;
      lit(k);
      if (seq[me.i] === k) {
        me.i++;
        const d = el.querySelectorAll(".kdots i")[me.i - 1];
        if (d) d.className = "ok";
        el.querySelector("#mgR").textContent = `A tua vez: ${me.i} de ${len}`;
        if (me.i === len) fin(true);
      } else fin(false);
    });
  }
  function mgNeedle(el, o, done) {
    const arc = o.arc || 50,
      start = 40 + Math.random() * 260,
      speed = o.speed || 230,
      me = { ang: 0, t0: performance.now(), run: true };
    const R = 80,
      pt = (a) => [100 + R * Math.cos(((a - 90) * Math.PI) / 180), 100 + R * Math.sin(((a - 90) * Math.PI) / 180)],
      arcP = (a0, a1) => {
        const [p, q] = pt(a0),
          [r, s] = pt(a1);
        return `M${p.toFixed(1)} ${q.toFixed(1)}A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${r.toFixed(1)} ${s.toFixed(1)}`;
      };
    el.innerHTML = `<div class="vault"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#20263a" stroke="#8a93a8" stroke-width="4"/><circle cx="100" cy="100" r="80" fill="none" stroke="#343c55" stroke-width="16"/><path d="${arcP(start - 12, start + arc + 12)}" stroke="#f2c94c" stroke-width="16" fill="none"/><path d="${arcP(start, start + arc)}" stroke="#2bb673" stroke-width="16" fill="none"/><path d="${arcP(start + arc / 3, start + (arc * 2) / 3)}" stroke="#7dffb5" stroke-width="16" fill="none"/>${Array.from({ length: 36 }, (_, k) => `<path d="M100 8v${k % 3 ? 6 : 12}" stroke="#8a93a8" stroke-width="2" transform="rotate(${k * 10} 100 100)"/>`).join("")}<g class="needle2"><path d="M100 100L100 22" stroke="#ff5d7a" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="12" fill="#e6e9f2"/><circle cx="100" cy="100" r="5" fill="#20263a"/></g></svg><div class="vres" id="mgR" aria-live="polite"></div></div><button class="hgo mgnstop">🔓 Parar</button>`;
    const nd = el.querySelector(".needle2");
    const tick = (now) => {
      if (!me.run || !el.isConnected) return;
      me.ang = (((now - me.t0) / 1000) * speed) % 360;
      nd.setAttribute("transform", `rotate(${me.ang.toFixed(1)} 100 100)`);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    const stop = () => {
      if (!me.run) return;
      me.run = false;
      el.querySelector(".mgnstop").disabled = true;
      const d = (((me.ang - start) % 360) + 360) % 360;
      const v = d >= arc / 3 && d <= (arc * 2) / 3 ? 12 : d <= arc ? 8 : d >= 360 - 12 || d <= arc + 12 ? 3 : -6;
      done({ v });
    };
    el.querySelector(".mgnstop").addEventListener("click", stop);
    el.querySelector(".vault svg").addEventListener("click", stop);
  }
  function mgFuga(el, done) {
    if (!$("dHeist").open) $("hbox").innerHTML = "";
    const d = duoObj(DUOS[Math.floor(Math.random() * DUOS.length)]),
      pl = ["Baixa", "Ribeira", "Boavista", "Matosinhos", "Gaia", "Serra de Valongo"][Math.floor(Math.random() * 6)];
    mcStart(d, `Treino na Escola: o piquete está em ${pl}. Leva a carrinha ao esconderijo.`, { el, pl, done });
  }
  if (R12) {
    const r = R12;
    R12 = null;
    try {
      if (r.dt) DT = Object.assign(DT, r.dt);
      if (r.jg) JG = r.jg;
      if (r.pr) PR = Object.assign(PR, r.pr);
      if (r.au) AU = r.au;
      if (r.cts) CTS = r.cts;
      if (r.ins) INS = Object.assign(INS, r.ins);
      if (r.lx) LX = r.lx;
      if (r.jt) JT = r.jt;
      if (r.xm) XM = Object.assign(XM, r.xm);
      if (r.vg && r.vg.c) VG.c = Object.assign(VG.c, r.vg.c);
    } catch (e) {}
    save();
    try {
      hud();
      route();
    } catch (e) {}
  }
  vgIntro();
  xmGift();
  xmUI();
  vgUI();
