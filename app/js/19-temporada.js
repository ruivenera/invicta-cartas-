  /* ================= Invicta 14: Temporada 1 · O Tesouro da Invicta ================= */
  /* De 7 de dezembro de 2026 a 6 de junho de 2027. Passe de 60 níveis, 6 capítulos (um por mês),
     investimento sem fim para o dinheiro parado e o Grande Golpe no último mês.
     Só funções aqui: o ecrã de Hoje é desenhado antes de este módulo correr. */
  function t1On() {
    const n = Date.now();
    return n >= T1S && n < T1E;
  }
  function t1Over() {
    return Date.now() >= T1E;
  }
  function t1Days() {
    return Math.max(0, Math.ceil((T1E - Date.now()) / 864e5));
  }
  function capTxt(k) {
    return new Date(capDate(k)).toLocaleDateString("pt-PT", { day: "numeric", month: "long" });
  }
  function capInfo(k) {
    return [
      null,
      ["As luzes da Baixa", "🗺️", "Um mapa antigo num alfarrabista da Rua das Flores. Tem uma cruz por baixo da Sé."],
      ["Inverno no Douro", "🚤", "O nevoeiro de janeiro esconde quem anda no rio e nas caves de Gaia."],
      ["Carnaval", "🎭", "Com a Avenida cheia de foliões, ninguém repara em quem entra pelas traseiras."],
      ["A Casa da Moeda", "🪙", "Um ourives velho sabe onde ficou o último lingote da Casa da Moeda do Porto."],
      ["Primavera em Serralves", "🌳", "Entre as camélias de Serralves há caminhos que não aparecem em mapa nenhum."],
      ["A Queima e o Grande Golpe", "🎓", "A cidade inteira na rua. É agora ou nunca: o tesouro debaixo da Sé."],
    ][k];
  }
  function capNow() {
    let k = 0;
    for (let j = 1; j <= 6; j++) if (capOn(j)) k = j;
    return k;
  }
  /* ---------- estado (guardado dentro do ST) ---------- */
  function sxS() {
    if (!ST.sx || typeof ST.sx !== "object") ST.sx = {};
    const S = ST.sx;
    S.xp = S.xp || 0;
    S.lv = S.lv || 0;
    S.inv = S.inv || 0;
    S.invT = S.invT || 0;
    S.gg = S.gg || { d: "", n: 0, w: 0 };
    S.src = S.src || {};
    return S;
  }
  function sxLv() {
    return (ST.sx && ST.sx.lv) || 0;
  }
  /* XP total para chegar ao nível L: cada nível pede 1000 + 15 × nível */
  function sxTot(L) {
    return 1000 * L + (15 * L * (L + 1)) / 2;
  }
  function sxLvOf(xp) {
    let l = 0;
    while (l < 60 && xp >= sxTot(l + 1)) l++;
    return l;
  }
  function sxInfo() {
    const S = sxS(),
      lv = S.lv;
    if (lv >= 60) return { lv, cur: 1, need: 1, max: true };
    return { lv, cur: S.xp - sxTot(lv), need: sxTot(lv + 1) - sxTot(lv), max: false };
  }
  function sxPass(l) {
    return D.find((c) => c.plv === l);
  }
  function sxRew(l) {
    const p = l % 10 === 0 ? sxPass(l) : null;
    let r;
    if (p) r = { e: "🎖️", t: `Carta do passe: ${p.nm}`, k: "card" };
    else if (l % 5 === 0) r = { e: "🏆", t: "1 Pacote Dourado", k: "gold" };
    else if (l % 5 === 1) r = { e: "🎴", t: "1 pacote", k: "pk" };
    else if (l % 5 === 2) r = { e: "💶", t: `${eur(3000 + 500 * l)} limpos`, k: "eur" };
    else if (l % 5 === 3) r = { e: "✨", t: `${50 + 10 * l} de pó`, k: "po" };
    else r = { e: "🎴", t: "2 pacotes", k: "pk2" };
    if (l === 25) r.t += " + verso de carta Tesouro";
    if (l === 45) r.t += " + moldura Ouro da Temporada";
    return r;
  }
  function sxGive(l) {
    const r = sxRew(l);
    if (r.k === "card") {
      const c = sxPass(l);
      if (c) cnt[c.i] = Math.max(1, cnt[c.i] || 0);
    } else if (r.k === "gold") PB.g++;
    else if (r.k === "pk") PB.n++;
    else if (r.k === "pk2") PB.n += 2;
    else if (r.k === "eur") euros += 3000 + 500 * l;
    else if (r.k === "po") PO += 50 + 10 * l;
    return r;
  }
  function sxAdd(n, why) {
    if (!t1On() || !(n > 0)) return 0;
    const S = sxS(),
      l0 = S.lv;
    n = Math.round(n);
    S.xp += n;
    famEv("xp", n);
    S.src[why || "outro"] = (S.src[why || "outro"] || 0) + n;
    const l1 = sxLvOf(S.xp),
      got = [];
    for (let l = l0 + 1; l <= l1; l++) got.push([l, sxGive(l)]);
    S.lv = l1;
    if (Math.floor(l1 / 5) > Math.floor(l0 / 5)) famMu("nivel", `chegou ao nível ${l1} da Temporada 1.`);
    save();
    if (got.length) {
      const last = got[got.length - 1];
      setTimeout(() => {
        try {
          sfx(got.some(([, r]) => r.k === "card") ? "Lendária" : "Rara");
          toast(
            got.length > 2
              ? `🏆 Temporada 1: subiste ${got.length} níveis, até ao ${last[0]}! Os prémios já estão contigo.`
              : `🏆 Temporada 1: nível ${last[0]}! ${got.map(([, r]) => r.e + " " + r.t).join(" · ")}`,
            "ok",
          );
          hud();
          pbUI();
          if (got.some(([, r]) => r.k === "card")) {
            chips();
            album();
            ach();
          }
          t1UI();
          if ($("dTemp").open) t1Dlg();
        } catch (e) {}
      }, 1400);
    } else if ($("t1Box") && $("t1Box").firstChild) t1UI();
    return n;
  }
  /* ---------- investir no tesouro: o sorvedouro do dinheiro parado ---------- */
  function t1InvCost() {
    return Math.round((25000 * Math.pow(1.04, sxS().inv)) / 100) * 100;
  }
  function t1InvLeft() {
    const S = sxS();
    return S.invd === today() ? Math.max(0, 3 - (S.invn || 0)) : 3;
  }
  function t1Invest() {
    if (!t1On()) return toast("🏆 A temporada não está a decorrer.");
    if (!t1InvLeft()) return toast("💼 Já investiste 3 vezes hoje. Amanhã há mais.");
    const S = sxS(),
      k = t1InvCost();
    if (euros < k) return toast(`💼 O próximo investimento custa ${eur(k)} limpos. Lava dinheiro ou recolhe os negócios.`);
    euros -= k;
    if (S.invd !== today()) {
      S.invd = today();
      S.invn = 0;
    }
    S.invn++;
    S.inv++;
    S.invT += k;
    sfx("coin");
    sxAdd(250, "inv");
    hud();
    t1Dlg();
    toast(`💼 Investiste ${eur(k)} na busca do tesouro: +250 XP.`, "ok");
  }
  /* ---------- o Grande Golpe: cinco fases da Escola, pelo menos quatro certas ---------- */
  function ggOpen() {
    return t1On() && capOn(6);
  }
  function ggLeft() {
    return sxS().gg.d === today() ? 0 : 1;
  }
  function ggCard() {
    return D.find((c) => c.gg);
  }
  function ggPhases() {
    return [
      ["cams", "🕶️", "Passar as câmaras da Sé", "Atravessa o corredor sem que a câmara te veja."],
      ["code", "💻", "Desligar o alarme da cripta", "Memoriza a sequência de luzes e repete-a."],
      ["fios", "✂️", "Cortar o alarme do cofre", "Lê a nota do técnico e corta o fio certo."],
      ["disco", "🔐", "Abrir o cofre da Casa da Moeda", "Roda o disco e fixa os três números."],
      ["fuga", "🚐", "Fugir com o tesouro", "Leva a Carrinha do Tesouro ao esconderijo."],
    ];
  }
  function ggStart() {
    if (!ggOpen()) return toast(`👑 O Grande Golpe abre a ${capTxt(6)}.`);
    if (sxLv() < 40) return toast("👑 O Grande Golpe pede nível 40 no passe da temporada.");
    if (!ggLeft()) return toast("👑 Já tentaste o Grande Golpe hoje. A cidade precisa de acalmar até amanhã.");
    const S = sxS();
    S.gg.d = today();
    S.gg.n = (S.gg.n || 0) + 1;
    save();
    if ($("dTemp").open) $("dTemp").close();
    ggRound({ i: 0, ok: [] });
  }
  function ggRound(st) {
    const P = ggPhases(),
      ph = P[st.i];
    $("mgDlg").innerHTML = `<div class="mgh"><h2 class="hti">👑 Grande Golpe · fase ${st.i + 1} de 5</h2><p class="hp">${ph[1]} <b>${esc(ph[2])}</b>. ${esc(ph[3])} Precisas de pelo menos 4 fases certas.</p><div class="ggdots">${P.map(
      (_, j) => `<i class="${j < st.i ? (st.ok[j] ? "ok" : "ko") : j === st.i ? "on" : ""}"></i>`,
    ).join("")}</div></div><div id="mgBox2"></div><div class="mgfoot" id="mgFoot"></div><button class="hx" data-close>Fechar</button>`;
    if (!$("dMg").open) $("dMg").showModal();
    const box = $("mgBox2"),
      res = (ok, msg) => {
        if ($("mgBox2") !== box) return;
        st.ok[st.i] = !!ok;
        const r = box.querySelector("#mgR") || box.querySelector("#mcMsg");
        if (r) {
          r.textContent = msg;
          r.className = "vres " + (ok ? "pos" : "neg");
        } else toast(msg, ok ? "ok" : "");
        sfx(ok ? "lock" : "bad");
        const bad = st.ok.filter((x) => !x).length;
        if (bad >= 2) return ggEnd(st);
        st.i++;
        $("mgFoot").innerHTML = st.i >= 5 ? `<button class="hgo" data-ggfim>👑 Ver o resultado</button>` : `<button class="hgo" data-ggnx>➡️ Fase ${st.i + 1} de 5</button>`;
        GGST = st;
      };
    const k = ph[0];
    if (k === "cams") mgCams(box, { T: 1.9 + Math.random() * 0.3 }, (r) => res(r.ok === r.n, r.ok === r.n ? "🕶️ A câmara não te viu." : "🚨 A câmara apanhou-te num dos passos."));
    else if (k === "code") mgCode(box, { len: 6 }, (r) => res(r.ok, r.ok ? "💻 Alarme da cripta desligado." : "❌ Código errado."));
    else if (k === "fios") mgWires(box, { n: 6, time: mgTime(11), hard: true }, (r) => res(r.ok, r.ok ? "✂️ Fio certo. O cofre está calado." : r.why === "time" ? "⏰ Acabou o tempo." : "💥 Fio errado."));
    else if (k === "disco")
      mgCombo(box, { n: 3, time: mgTime(28), tol: 0, R: 5 }, (r) => {
        const ok = r.miss === 0 && !r.timeout;
        res(ok, ok ? "🔓 O cofre da Casa da Moeda abriu!" : r.timeout ? "⏰ Acabou o tempo." : "❌ Houve números errados.");
      });
    else mgFuga(box, (r) => res(r.ok, r.ok ? "🏠 A Carrinha do Tesouro chegou ao esconderijo!" : "🚨 O piquete cercou a carrinha."));
  }
  var GGST = null;
  function ggEnd(st) {
    const good = st.ok.filter(Boolean).length,
      win = good >= 4 && st.ok.length >= 5,
      S = sxS(),
      c = ggCard();
    let msg;
    if (win) {
      const first = !S.gg.w;
      S.gg.w = (S.gg.w || 0) + 1;
      const pz = first ? 250000 : 50000;
      euros += pz;
      if (first) famMu("tesouro", "encontrou O Tesouro da Invicta no Grande Golpe! 👑");
      if (c && !cnt[c.i]) cnt[c.i] = 1;
      save();
      chips();
      album();
      ach();
      hud();
      fireworks();
      sfx("Mítica");
      msg = first
        ? `👑 O TESOURO DA INVICTA É VOSSO! ${good} de 5 fases certas. +${eur(pz)} limpos e a carta holográfica ${c ? c.nm : ""}.`
        : `👑 Mais um golpe à Sé: ${good} de 5 fases certas. +${eur(pz)} limpos.`;
    } else {
      sfx("lose");
      msg = `🚨 O Grande Golpe falhou: ${good} de ${st.ok.length} fases certas. Precisas de 4 de 5. Amanhã há outra tentativa.`;
    }
    GGST = null;
    $("mgFoot").innerHTML = `<p class="vres ${win ? "pos" : "neg"}">${esc(msg)}</p>${win && c ? `<button class="hgo" data-ggv="${c.i}">🌈 Ver o Tesouro</button>` : ""}`;
    t1UI();
  }
  /* ---------- arte das cartas da temporada ---------- */
  function t1Art(c, u) {
    const L = c.lk,
      col = L.col || "#d4a017",
      gg = c.gg,
      pass = c.pass,
      sp = Array.from({ length: 9 }, (_, j) => {
        const x = 14 + rnd(c.i * 7 + j * 3) * 172,
          y = 14 + rnd(c.i * 11 + j * 5) * 150,
          r = 2 + rnd(c.i + j * 13) * 3.5;
        return `<path d="M${x.toFixed(1)} ${(y - r).toFixed(1)}L${(x + r * 0.3).toFixed(1)} ${(y - r * 0.3).toFixed(1)}L${(x + r).toFixed(1)} ${y.toFixed(1)}L${(x + r * 0.3).toFixed(1)} ${(y + r * 0.3).toFixed(1)}L${x.toFixed(1)} ${(y + r).toFixed(1)}L${(x - r * 0.3).toFixed(1)} ${(y + r * 0.3).toFixed(1)}L${(x - r).toFixed(1)} ${y.toFixed(1)}L${(x - r * 0.3).toFixed(1)} ${(y - r * 0.3).toFixed(1)}Z" fill="#fff6c2" opacity="${(0.45 + rnd(c.i + j) * 0.45).toFixed(2)}"/>`;
      }).join(""),
      rays = Array.from({ length: 16 }, (_, j) => `<path d="M100 112L${(100 + 160 * Math.cos((j * Math.PI) / 8 - 0.09)).toFixed(1)} ${(112 + 160 * Math.sin((j * Math.PI) / 8 - 0.09)).toFixed(1)}L${(100 + 160 * Math.cos((j * Math.PI) / 8 + 0.09)).toFixed(1)} ${(112 + 160 * Math.sin((j * Math.PI) / 8 + 0.09)).toFixed(1)}Z"/>`).join("");
    return `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(col, 0.42)}"/><stop offset=".6" stop-color="${shade(col, 0.7)}"/><stop offset="1" stop-color="#2a1d00"/></linearGradient><radialGradient id="${u}r"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".55" stop-color="${col}" stop-opacity=".55"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient><linearGradient id="${u}au" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9c7514"/><stop offset=".5" stop-color="#ffe38a"/><stop offset="1" stop-color="#b98a1c"/></linearGradient></defs><rect width="200" height="240" fill="url(#${u}g)"/><g fill="#ffe38a" opacity="${gg ? 0.3 : 0.14}">${rays}</g><circle cx="100" cy="112" r="76" fill="url(#${u}r)"/><circle cx="100" cy="112" r="54" fill="${shade(col, 0.5)}" stroke="url(#${u}au)" stroke-width="${pass || gg ? 6 : 4}"/><circle cx="100" cy="112" r="45" fill="none" stroke="#ffe38a" stroke-width="1.5" stroke-dasharray="3 4" opacity=".7"/>${sp}<text x="100" y="132" text-anchor="middle" font-size="56" font-family="Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif">${L.t1}</text>${
      pass || gg ? `<path d="M64 178h72l-8 12h-56Z" fill="url(#${u}au)"/><text x="100" y="188" text-anchor="middle" font-size="8.5" font-weight="800" fill="#2a1d00" font-family="system-ui,sans-serif" letter-spacing="1">${gg ? "TESOURO" : "PASSE · NV " + c.plv}</text>` : ""
    }</svg>`;
  }
  function capMyst(c) {
    return `<button class="card r-${c.r} myst t1m" data-i="${c.i}" style="--fc:#d4a017" aria-label="Carta do capítulo ${c.cap} da Temporada 1, sai a ${capTxt(c.cap)}"><span class="cin"><span class="ctop"><span>🏆 Capítulo ${c.cap}</span><b>${c.no}</b></span><span class="cart mq"><span>?</span></span><span class="cnp"><strong>???</strong><small>Sai a ${capTxt(c.cap)}</small></span></span><span class="rb">${c.r}</span></button>`;
  }
  /* ---------- ecrãs ---------- */
  function t1Tile() {
    if (t1Over()) return ["inicio", "🏆", "Temporada 1", `Terminou no nível ${sxLv()}`, "Vê o resumo da temporada", "data-t1o"];
    const I = sxInfo();
    return ["inicio", "🏆", "Temporada 1", `Nível ${I.lv} de 60`, I.max ? "Passe completo 👑" : `${I.cur} de ${I.need} XP · faltam ${t1Days()} dias`, "data-t1o"];
  }
  function t1UI() {
    const el = $("t1Box");
    if (!el) return;
    if (!t1On() && !t1Over()) {
      el.innerHTML = "";
      return;
    }
    if (t1Over()) {
      el.innerHTML = `<div class="t1b end"><div class="t1h"><b>🏆 A Temporada 1 terminou</b><span>Nível ${sxLv()} de 60</span></div><button class="hgo" data-t1o>📜 Ver o resumo</button></div>`;
      return;
    }
    const S = sxS(),
      I = sxInfo(),
      k = capNow(),
      ci = capInfo(k),
      nw = k > (S.capS || 0),
      nx = I.max ? null : sxRew(I.lv + 1),
      ggR = ggOpen() && sxLv() >= 40 && ggLeft() && !(S.gg && S.gg.w);
    el.innerHTML = `<div class="t1b"><div class="t1h"><b>🏆 Temporada 1 · O Tesouro da Invicta</b><span>faltam ${t1Days()} dias</span></div><div class="t1lv"><em>Nv ${I.lv}</em><i><s style="width:${I.max ? 100 : Math.round((I.cur / I.need) * 100)}%"></s></i><small>${I.max ? "Passe completo" : `${I.cur.toLocaleString("pt-PT")} / ${I.need.toLocaleString("pt-PT")} XP`}</small></div>${
      nw && ci ? `<p class="t1new">📖 Saiu o capítulo ${k}: ${esc(ci[0])}. Há 4 cartas novas nos pacotes.</p>` : ggR ? `<p class="t1new">👑 O Grande Golpe está aberto. Tens uma tentativa hoje.</p>` : ""
    }<small class="t1n">${nx ? `Próximo prémio, nível ${I.lv + 1}: ${nx.e} ${esc(nx.t)}` : "Chegaste ao fim do passe. Agora é o tesouro."}</small><button class="hgo" data-t1o>🏆 Abrir a temporada</button></div>`;
  }
  function t1Dlg() {
    const box = $("t1Dlg");
    if (!box) return;
    const S = sxS();
    if (t1Over()) {
      const ch = D.filter((c) => c.t1 && c.cap),
        ps = D.filter((c) => c.pass),
        tz = ggCard();
      box.innerHTML = `<div class="t1d"><h2 class="hti">📜 Temporada 1 · resumo</h2><p class="hp">A primeira temporada da Invicta acabou a 6 de junho de 2027. As cartas que ganhaste ficam para sempre.</p><div class="t1sum"><div><em>🏆</em><b>Nível ${S.lv} de 60</b><small>${S.xp.toLocaleString("pt-PT")} XP</small></div><div><em>🎴</em><b>${ch.filter((c) => cnt[c.i]).length} de ${ch.length}</b><small>cartas dos capítulos</small></div><div><em>🎖️</em><b>${ps.filter((c) => cnt[c.i]).length} de ${ps.length}</b><small>cartas do passe</small></div><div><em>👑</em><b>${tz && cnt[tz.i] ? "Encontrado" : "Por encontrar"}</b><small>O Tesouro da Invicta</small></div><div><em>💼</em><b>${eur(S.invT || 0)}</b><small>investidos em ${S.inv || 0} vezes</small></div><div><em>🎯</em><b>${S.gg.w || 0}</b><small>Grandes Golpes ganhos</small></div></div><button class="hx" data-close>Fechar</button></div>`;
      return;
    }
    const I = sxInfo(),
      k = capNow();
    S.capS = Math.max(S.capS || 0, k);
    const track = Array.from({ length: 60 }, (_, j) => {
      const l = j + 1,
        r = sxRew(l),
        got = l <= I.lv;
      return `<button class="t1c ${got ? "got" : ""} ${l === I.lv + 1 ? "nx" : ""} ${r.k === "card" ? "pc" : ""}" data-t1r="${l}" aria-label="Nível ${l}: ${esc(r.t)}"><small>${l}</small><em>${got ? "✅" : r.e}</em></button>`;
    }).join("");
    const caps = Array.from({ length: 6 }, (_, j) => {
      const n = j + 1,
        ci = capInfo(n),
        on = capOn(n),
        cs = D.filter((c) => c.cap === n),
        h = cs.filter((c) => cnt[c.i]).length;
      return `<div class="t1cap ${on ? "on" : ""} ${h === cs.length ? "full" : ""}"><em>${on ? ci[1] : "🔒"}</em><div><b>${n}. ${esc(ci[0])}</b><small>${on ? `${h} de ${cs.length} cartas · ${esc(ci[2])}` : `Sai a ${capTxt(n)}`}</small></div></div>`;
    }).join("");
    const left = t1InvLeft(),
      cost = t1InvCost(),
      tz = ggCard(),
      ggOk = ggOpen(),
      lv40 = sxLv() >= 40;
    box.innerHTML = `<div class="t1d"><h2 class="hti">🏆 Temporada 1</h2><p class="hp">O Tesouro da Invicta · até 6 de junho de 2027 · faltam ${t1Days()} dias</p><div class="t1lv big"><em>Nv ${I.lv}</em><i><s style="width:${I.max ? 100 : Math.round((I.cur / I.need) * 100)}%"></s></i><small>${I.max ? "Passe completo" : `${I.cur.toLocaleString("pt-PT")} / ${I.need.toLocaleString("pt-PT")} XP`}</small></div><h3 class="hq">🎁 Prémios do passe</h3><p class="t1tip" id="t1Tip">Os prémios entram sozinhos quando sobes de nível. Toca num nível para veres o prémio.</p><div class="t1trk">${track}</div><h3 class="hq">⚡ Como se ganha XP</h3><ul class="t1x"><li><em>⚡</em>Atividade na Rotina<b>+100</b></li><li><em>🔁</em>Fechar o ciclo do dia<b>+150</b></li><li><em>🎯</em>Golpe novo ganho · repetido · falhado<b>+150 · +60 · +30</b></li><li><em>🎴</em>Abrir um pacote, mais 5 por carta nova<b>+10</b></li><li><em>💼</em>Investir no tesouro (até 3 por dia)<b>+250</b></li></ul><h3 class="hq">💼 Investir no tesouro</h3><div class="t1inv"><p>Escavações, subornos e mapas antigos. Cada investimento dá 250 XP e o seguinte fica 4% mais caro. Já investiste ${eur(S.invT || 0)}.</p><button class="hgo" data-t1inv ${left ? "" : "disabled"}>💼 Investir ${eur(cost)} · ${left} de 3 hoje</button></div><h3 class="hq">👨‍👩‍👧 Ranking da família</h3>${famRankHTML()}<h3 class="hq">📖 Capítulos</h3><div class="t1caps">${caps}</div><h3 class="hq">👑 O Grande Golpe</h3><div class="t1gg ${tz && cnt[tz.i] ? "won" : ""}"><p>${
      tz && cnt[tz.i]
        ? `O Tesouro da Invicta já é vosso. Podes repetir o Grande Golpe uma vez por dia por 50 000 €.`
        : `Cinco fases seguidas debaixo da Sé: câmaras, alarme, fios, cofre e fuga. Com 4 certas, o tesouro é vosso: a carta holográfica O Tesouro da Invicta e 250 000 € limpos.`
    }</p><small>${ggOk ? (lv40 ? (ggLeft() ? "Aberto: tens uma tentativa hoje." : "Já tentaste hoje. Volta amanhã.") : `Precisas do nível 40 no passe (estás no ${sxLv()}).`) : `Abre a ${capTxt(6)}, para quem tiver nível 40.`}</small><button class="hgo" data-gg ${ggOk && lv40 && ggLeft() ? "" : "disabled"}>👑 Tentar o Grande Golpe</button></div><button class="hx" data-close>Fechar</button></div>`;
  }
  function t1Open() {
    t1Dlg();
    if (!$("dTemp").open) $("dTemp").showModal();
    t1UI();
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (t.closest("[data-t1o]")) {
      e.preventDefault();
      t1Open();
      return;
    }
    const r = t.closest("[data-t1r]");
    if (r) {
      const l = +r.dataset.t1r,
        w = sxRew(l),
        tip = $("t1Tip");
      if (tip) tip.textContent = `Nível ${l}: ${w.e} ${w.t}${l <= sxLv() ? " · já ganhaste" : ` · faltam ${Math.max(0, sxTot(l) - sxS().xp).toLocaleString("pt-PT")} XP`}`;
      return;
    }
    if (t.closest("[data-t1inv]")) return t1Invest();
    if (t.closest("[data-gg]")) return ggStart();
    if (t.closest("[data-ggnx]")) {
      if (GGST) ggRound(GGST);
      return;
    }
    if (t.closest("[data-ggfim]")) {
      if (GGST) ggEnd(GGST);
      return;
    }
    const v = t.closest("[data-ggv]");
    if (v) {
      $("dMg").close();
      view(+v.dataset.ggv);
    }
  });
  /* aviso de arranque da temporada, uma vez */
  (function t1Hello() {
    if (!t1On()) return;
    const S = sxS();
    if (S.hi) return;
    S.hi = 1;
    save();
    setTimeout(function w() {
      const o = $("opening");
      if ((o && !o.hidden) || document.querySelector("dialog[open]")) return setTimeout(w, 1200);
      toast("🏆 Começou a Temporada 1: O Tesouro da Invicta! Ganha XP a jogar e sobe no passe até ao nível 60.", "ok");
    }, 2500);
  })();
  t1UI();
