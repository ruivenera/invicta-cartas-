  /* ================= Invicta 16.3: música ambiente ================= */
  /* Música feita no momento com o WebAudio (não há ficheiros de som): guitarra de fado nos cafés, marcha nas tascas,
     house nos bares, um zumbido escuro nas caves, tensão na base e no QG, lounge nas lojas e escritórios.
     No São João e no Natal a música muda. Volumes separados para a música e para os efeitos.
     Só funções e var sem valor inicial neste módulo. */
  var MU;
  function muCfg() {
    return CFG.mu || "salas";
  }
  function muVol() {
    return CFG.vm == null ? 0.5 : Math.max(0, Math.min(1, +CFG.vm));
  }
  function fxVol() {
    return CFG.vf == null ? 1 : Math.max(0, Math.min(1, +CFG.vf));
  }
  /* saída dos efeitos, com o volume das definições */
  function fxOut(a) {
    if (!a._fx) {
      a._fx = a.createGain();
      a._fx.connect(a.destination);
    }
    const v = fxVol();
    if (Math.abs(a._fx.gain.value - v) > 0.001) a._fx.gain.value = v;
    return a._fx;
  }
  function muN(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }
  function muRnd(s) {
    let x = s >>> 0 || 1;
    return () => {
      x ^= x << 13;
      x ^= x >>> 17;
      x ^= x << 5;
      return (x >>> 0) / 4294967296;
    };
  }
  function muInit() {
    if (MU) return MU;
    MU = { th: null, ac: null, out: null, next: 0, step: 0, mel: null, melBar: -1, g: 0 };
    setInterval(muTick, 60);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) muHush();
    });
    return MU;
  }
  /* escolher o tema pela sala onde se está */
  function muTheme(S) {
    let th = "rua";
    if (S) {
      if (S.k === "cave") th = "cave";
      else if (S.k === "base") th = "base";
      else if (S.k === "qg") th = "qg";
      else if (S.k === "esq" || S.k === "fq") th = "esq";
      else if (S.k === "neg") th = S.N && (S.N.lo === "noite" || S.N.lo === "jogo") ? "bar" : "lounge";
      else th = { cafe: "cafe", rest: "rest", bar: "bar", vinho: "cafe", loja: "lounge", garagem: "base", estacao: "lounge", gin: "bar", fora: "rua", escr: "lounge" }[S.kd] || "lounge";
    }
    try {
      const f = fsNow();
      if (f && f.k === "sjoao" && ["cafe", "rest", "bar", "rua"].includes(th)) th = "marcha";
      else if (f && f.k === "natal" && ["cafe", "lounge", "rua"].includes(th)) th = "natal";
    } catch (e) {}
    return th;
  }
  function muScene(S) {
    muInit();
    const m = muCfg();
    if (m === "off" || (!S && m !== "sempre")) return muSet(null);
    muSet(muTheme(S));
  }
  function muSet(th) {
    muInit();
    if (MU.th === th) return;
    const a = MU.ac;
    if (MU.out && a && a.state === "running") {
      const old = MU.out;
      try {
        old.gain.cancelScheduledValues(a.currentTime);
        old.gain.setTargetAtTime(0.0001, a.currentTime, 0.12);
      } catch (e) {}
      setTimeout(() => {
        try {
          old.disconnect();
        } catch (e) {}
      }, 900);
    }
    MU.out = null;
    MU.th = th;
    MU.mel = null;
    MU.melBar = -1;
  }
  function muHush() {
    if (!MU || !MU.out || !MU.ac) return;
    try {
      MU.out.gain.setTargetAtTime(0.0001, MU.ac.currentTime, 0.05);
    } catch (e) {}
    MU.g = 0;
  }
  function muOut() {
    const a = typeof AC !== "undefined" ? AC : null;
    if (!a || a.state !== "running") return null;
    if (MU.ac !== a || !MU.out) {
      MU.ac = a;
      MU.out = a.createGain();
      MU.out.gain.value = 0.0001;
      MU.out.connect(a.destination);
      MU.next = a.currentTime + 0.08;
      MU.step = 0;
      MU.g = 0;
      MU.nb = null;
    }
    return MU.out;
  }
  function muTick() {
    if (!MU || !MU.th) return;
    if (document.hidden || !sndOn || muVol() <= 0) return muHush();
    const o = muOut();
    if (!o) return;
    const a = MU.ac,
      T = muThemes()[MU.th];
    if (!T) return;
    const sp = 60 / T.bpm / 4;
    if (MU.next < a.currentTime - 0.3) MU.next = a.currentTime + 0.05;
    let n = 0;
    while (MU.next < a.currentTime + 0.22 && n++ < 8) {
      try {
        T.st(MU.step, MU.next, sp, T);
      } catch (e) {}
      MU.step++;
      MU.next += sp;
    }
    const g = Math.max(0.0001, muVol() * 0.3 * (T.v || 1));
    if (Math.abs(MU.g - g) > 0.001) {
      MU.g = g;
      try {
        o.gain.setTargetAtTime(g, a.currentTime, 0.4);
      } catch (e) {}
    }
  }
  /* ---------- instrumentos ---------- */
  function muOsc(t, f, d, type, v, att, dest, det) {
    const a = MU.ac,
      o = a.createOscillator(),
      g = a.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(f, t);
    if (det) o.detune.setValueAtTime(det, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v), t + (att || 0.008));
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(dest || MU.out);
    o.start(t);
    o.stop(t + d + 0.05);
    return o;
  }
  function muPluck(t, m, v, d) {
    muOsc(t, muN(m), d || 0.7, "triangle", v || 0.12);
    muOsc(t, muN(m + 12), (d || 0.7) * 0.4, "sine", (v || 0.12) * 0.25);
  }
  function muBell(t, m, v) {
    muOsc(t, muN(m), 1.4, "sine", v || 0.08);
    muOsc(t, muN(m) * 2.76, 0.5, "sine", (v || 0.08) * 0.3);
  }
  function muBass(t, m, d, v) {
    muOsc(t, muN(m), d, "triangle", v || 0.22, 0.012);
    muOsc(t, muN(m), d * 0.6, "sine", (v || 0.22) * 0.6, 0.012);
  }
  function muPad(t, notes, d, v, cut, type) {
    const a = MU.ac,
      fl = a.createBiquadFilter();
    fl.type = "lowpass";
    fl.frequency.setValueAtTime(cut || 900, t);
    fl.connect(MU.out);
    notes.forEach((m, k) => {
      const o = a.createOscillator(),
        g = a.createGain(),
        at = Math.min(0.4, d * 0.3);
      o.type = type || "sawtooth";
      o.frequency.setValueAtTime(muN(m), t);
      o.detune.setValueAtTime(k % 2 ? 6 : -6, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(v || 0.03, t + at);
      g.gain.setValueAtTime(v || 0.03, t + Math.max(at, d - 0.15));
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g).connect(fl);
      o.start(t);
      o.stop(t + d + 0.05);
    });
  }
  function muNoise() {
    const a = MU.ac;
    if (MU.nb && MU.nb.sampleRate === a.sampleRate) return MU.nb;
    const b = a.createBuffer(1, Math.floor(a.sampleRate * 0.4), a.sampleRate),
      x = b.getChannelData(0);
    for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
    MU.nb = b;
    return b;
  }
  function muHit(t, d, v, typ, f) {
    const a = MU.ac,
      s = a.createBufferSource(),
      fl = a.createBiquadFilter(),
      g = a.createGain();
    s.buffer = muNoise();
    fl.type = typ || "highpass";
    fl.frequency.setValueAtTime(f || 7000, t);
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(fl).connect(g).connect(MU.out);
    s.start(t);
    s.stop(t + d + 0.02);
  }
  function muKick(t, v) {
    const a = MU.ac,
      o = a.createOscillator(),
      g = a.createGain();
    o.frequency.setValueAtTime(120, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    g.gain.setValueAtTime(v || 0.5, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    o.connect(g).connect(MU.out);
    o.start(t);
    o.stop(t + 0.3);
  }
  function muSnare(t, v) {
    muHit(t, 0.14, v || 0.12, "bandpass", 1800);
    muOsc(t, 190, 0.08, "triangle", (v || 0.12) * 0.6);
  }
  function muDrip(t) {
    const a = MU.ac,
      o = a.createOscillator(),
      g = a.createGain(),
      f = 900 + Math.random() * 900;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.09);
    g.gain.setValueAtTime(0.05, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    o.connect(g).connect(MU.out);
    o.start(t);
    o.stop(t + 0.2);
  }
  /* melodia: uma frase de 2 compassos que se repete e muda de 4 em 4 */
  function muMel(T, bar, scale, dens) {
    const k = Math.floor(bar / 4);
    if (MU.mel && MU.melBar === k) return MU.mel;
    const r = muRnd(k * 7919 + T.bpm * 31 + 13),
      L = [];
    let p = Math.floor(r() * scale.length);
    for (let q = 0; q < 16; q++) {
      if (r() > (dens || 0.45)) {
        L.push(null);
        continue;
      }
      p = Math.max(0, Math.min(scale.length - 1, p + Math.floor(r() * 5) - 2));
      L.push(scale[p]);
    }
    MU.mel = L;
    MU.melBar = k;
    return L;
  }
  function muScale(root, minor) {
    const iv = minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11],
      L = [];
    for (let o = 0; o < 2; o++) iv.forEach((s) => L.push(root + o * 12 + s));
    return L;
  }
  /* ---------- temas ---------- */
  function muThemes() {
    return {
      cafe: { bpm: 74, v: 1, ch: [[57, 60, 64], [50, 57, 62, 65], [52, 56, 59, 64], [57, 60, 64]], sc: muScale(69, true), st: muStCafe },
      rest: { bpm: 96, v: 0.95, ch: [[48, 52, 55], [53, 57, 60], [55, 59, 62], [48, 52, 55]], sc: muScale(72), st: muStMarcha },
      marcha: { bpm: 116, v: 1, ch: [[48, 52, 55], [55, 59, 62], [48, 52, 55], [53, 57, 60]], sc: muScale(72), st: muStMarcha },
      bar: { bpm: 120, v: 0.9, ch: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], sc: muScale(69, true), st: muStBar },
      cave: { bpm: 60, v: 1.1, ch: [[45, 52], [41, 48], [43, 50], [45, 52]], st: muStCave },
      base: { bpm: 96, v: 0.95, ch: [[50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 49, 52]], sc: muScale(62, true), st: muStHeist },
      esq: { bpm: 104, v: 0.85, ch: [[45, 48, 52], [41, 45, 48], [43, 47, 50], [40, 44, 47]], sc: muScale(57, true), st: muStHeist },
      qg: { bpm: 84, v: 1, ch: [[52, 55, 59], [48, 52, 55], [50, 53, 57], [47, 51, 54]], sc: muScale(64, true), st: muStStealth },
      lounge: { bpm: 86, v: 0.9, ch: [[50, 53, 57, 60], [55, 59, 62, 65], [48, 52, 55, 59], [57, 60, 64, 67]], sc: muScale(62), st: muStLounge },
      rua: { bpm: 80, v: 0.8, ch: [[48, 52, 55, 59], [53, 57, 60, 64], [50, 53, 57, 60], [55, 59, 62, 65]], sc: muScale(72), st: muStLounge },
      natal: { bpm: 100, v: 0.9, ch: [[55, 59, 62], [48, 52, 55], [50, 54, 57], [55, 59, 62]], sc: muScale(67), st: muStNatal },
    };
  }
  function muCh(T, i) {
    return T.ch[Math.floor(i / 16) % T.ch.length];
  }
  function muStCafe(i, t, sp, T) {
    const c = muCh(T, i),
      p = i % 16,
      pat = [0, 2, 1, 2, 3, 2, 1, 2],
      bar = Math.floor(i / 16);
    if (p % 2 === 0) {
      const n = c[pat[(p / 2) % pat.length] % c.length] + (pat[(p / 2) % pat.length] >= c.length ? 12 : 0);
      muPluck(t, n, 0.07, 0.9);
    }
    if (p === 0 || p === 8) muBass(t, c[0] - 12, sp * 7, 0.16);
    const m = muMel(T, bar, T.sc, 0.3)[(bar % 2) * 8 + Math.floor(p / 2)];
    if (p % 2 === 1 && m && Math.random() < 0.8) muPluck(t, m, 0.09, 1.1);
  }
  function muStMarcha(i, t, sp, T) {
    const c = muCh(T, i),
      p = i % 16,
      bar = Math.floor(i / 16);
    if (p === 0) muBass(t, c[0] - 12, sp * 3, 0.24);
    if (p === 8) muBass(t, c[2] - 24, sp * 3, 0.22);
    if (p === 4 || p === 12) {
      muPad(t, c, sp * 2.5, 0.028, 1800, "square");
      muSnare(t, 0.05);
    }
    if (p === 0 || p === 8) muKick(t, 0.25);
    if (p % 2 === 0) {
      const m = muMel(T, bar, T.sc, 0.6)[(bar % 2) * 8 + p / 2];
      if (m) {
        muOsc(t, muN(m), sp * 1.8, "square", 0.035, 0.01, null, 0);
        muOsc(t, muN(m), sp * 1.8, "sawtooth", 0.02, 0.01, null, 9);
      }
    }
  }
  function muStBar(i, t, sp, T) {
    const c = muCh(T, i),
      p = i % 16,
      bar = Math.floor(i / 16);
    if (p % 4 === 0) muKick(t, 0.55);
    if (p % 4 === 2) {
      muHit(t, 0.09, 0.05);
      muBass(t, c[0] - 12, sp * 1.6, 0.2);
    }
    if (p % 2 === 1) muHit(t, 0.03, 0.025);
    if (p === 4 || p === 12) muHit(t, 0.12, 0.07, "bandpass", 1500);
    if (p === 0 || p === 6 || (p === 10 && bar % 2)) muPad(t, c.map((n) => n + 12), sp * 1.5, 0.035, 2200);
    if (p % 2 === 0 && bar % 4 >= 2) {
      const m = muMel(T, bar, T.sc, 0.35)[(bar % 2) * 8 + p / 2];
      if (m) muPluck(t, m + 12, 0.04, 0.25);
    }
  }
  function muStCave(i, t, sp, T) {
    const c = muCh(T, i),
      p = i % 16;
    if (p === 0) muPad(t, [c[0] - 12, c[1] - 12], sp * 16, 0.06, 260, "sawtooth");
    if (p === 0 || p === 8) muKick(t, 0.18);
    if (Math.random() < 0.07) muDrip(t);
    if (p === 10 && Math.random() < 0.4) muOsc(t, muN(c[1] + 12), 1.6, "sine", 0.03, 0.4);
  }
  function muStHeist(i, t, sp, T) {
    const c = muCh(T, i),
      p = i % 16,
      bar = Math.floor(i / 16);
    if (p % 2 === 0) muBass(t, c[0] - 12, sp * 1.2, p % 4 === 0 ? 0.22 : 0.15);
    muHit(t, 0.025, p % 4 === 2 ? 0.03 : 0.015);
    if (p === 4 || p === 12) muSnare(t, 0.07);
    if (p === 0) muKick(t, 0.35);
    if (p === 0 || p === 10) muPad(t, c, sp * 2, 0.03, 1400, "square");
    if (p % 4 === 3 && bar % 2) {
      const m = muMel(T, bar, T.sc, 0.5)[(bar % 2) * 8 + Math.floor(p / 2)];
      if (m) muPluck(t, m + 12, 0.035, 0.3);
    }
  }
  function muStStealth(i, t, sp, T) {
    const c = muCh(T, i),
      p = i % 16;
    if (p % 4 === 0) muHit(t, 0.02, 0.03, "highpass", 9000);
    if (p === 0 || p === 6 || p === 10) muBass(t, c[0] - 12, sp * 3, 0.16);
    if (p === 0) muPad(t, [c[0], c[2]], sp * 16, 0.02, 700, "triangle");
    if (Math.random() < 0.06) muPluck(t, c[Math.floor(Math.random() * c.length)] + 24, 0.03, 0.4);
  }
  function muStLounge(i, t, sp, T) {
    const c = muCh(T, i),
      p = i % 16,
      bar = Math.floor(i / 16);
    if (p === 0) muPad(t, c, sp * 16, 0.022, 1100, "triangle");
    if (p % 4 === 0) muBass(t, c[(p / 4) % c.length] - 12, sp * 3.5, 0.16);
    if (p === 0 || p === 8) muKick(t, 0.18);
    if (p % 4 === 2) muHit(t, 0.05, 0.022);
    if (p === 4 || p === 12) muHit(t, 0.09, 0.03, "bandpass", 2600);
    if (p % 2 === 0) {
      const m = muMel(T, bar, T.sc, 0.32)[(bar % 2) * 8 + p / 2];
      if (m) muOsc(t, muN(m), sp * 3, "sine", 0.07, 0.02);
    }
  }
  function muStNatal(i, t, sp, T) {
    const c = muCh(T, i),
      p = i % 16,
      bar = Math.floor(i / 16);
    if (p % 2 === 0) muHit(t, 0.06, 0.03, "highpass", 6500);
    if (p === 0 || p === 8) muBass(t, c[0] - 12, sp * 6, 0.16);
    if (p === 0) muPad(t, c, sp * 16, 0.02, 1200, "triangle");
    if (p % 2 === 0) {
      const m = muMel(T, bar, T.sc, 0.5)[(bar % 2) * 8 + p / 2];
      if (m) muBell(t, m + 12, 0.06);
    }
  }
  /* ---------- definições ---------- */
  function muUI() {
    const el = $("muBox");
    if (!el) return;
    const m = muCfg(),
      b = (v, e, n, d) => `<button class="cfgb ${m === v ? "on" : ""}" data-mu="${v}" aria-pressed="${m === v}"><em>${e}</em><b>${n}</b>${d ? `<small>${d}</small>` : ""}</button>`;
    el.innerHTML = `<h3>🎵 Música</h3><div class="cfgo">${b("off", "🔕", "Desligada")}${b("salas", "🏪", "Nas salas", "Negócios, caves e base")}${b("sempre", "🎶", "Sempre")}</div><label class="vol"><span>🎵 Volume da música</span><input type="range" min="0" max="100" step="5" value="${Math.round(muVol() * 100)}" data-vol="vm" aria-label="Volume da música"><b>${Math.round(muVol() * 100)}%</b></label><label class="vol"><span>🔔 Volume dos efeitos</span><input type="range" min="0" max="100" step="5" value="${Math.round(fxVol() * 100)}" data-vol="vf" aria-label="Volume dos efeitos"><b>${Math.round(fxVol() * 100)}%</b></label>`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-mu]");
    if (!b) return;
    CFG.mu = b.dataset.mu;
    cfgSave();
    sfx("click");
    muUI();
    muScene(W2 && W2.on ? W2.S : null);
  });
  document.addEventListener("input", (e) => {
    const r = e.target.closest && e.target.closest("[data-vol]");
    if (!r) return;
    const k = r.dataset.vol,
      v = Math.max(0, Math.min(1, +r.value / 100));
    CFG[k] = v;
    const o = r.parentElement && r.parentElement.querySelector("b");
    if (o) o.textContent = Math.round(v * 100) + "%";
    try {
      localStorage.setItem("invictaCfg", JSON.stringify(CFG));
    } catch (er) {}
  });
  document.addEventListener("change", (e) => {
    const r = e.target.closest && e.target.closest("[data-vol]");
    if (!r) return;
    cfgSave();
    if (r.dataset.vol === "vf") sfx("coin");
    else if (muCfg() !== "off" && !(MU && MU.th)) {
      muSet("rua");
      setTimeout(() => muScene(W2 && W2.on ? W2.S : null), 2500);
    }
  });
  muInit();
  if (muCfg() === "sempre") muScene(null);
