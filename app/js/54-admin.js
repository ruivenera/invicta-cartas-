  /* ================= Invicta 16.7: modo admin (só na conta de quem tem o código) ================= */
  /* Para testar tudo: pacotes infinitos, dinheiro, estrelas, desbloqueios, XP e festas. Liga-se tocando 7 vezes na
     versão, nas Definições, e escrevendo o código. O código não está aqui: só o resumo (SHA-256), que não deixa
     chegar ao código. Fica guardado no estado desta conta (ST.adm). As cartas abertas em modo admin não vão para o
     mural da família. Só funções aqui. */
  function admHashOk() {
    return "2c53fe8a77ea1686ae34fc6ac9274ec070a4354d849ee52349cd9e58abf307d7";
  }
  function admNorm(s) {
    const t = String(s || "")
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "");
    return t.length === 12 ? t.match(/.{4}/g).join("-") : t;
  }
  async function admHash(code) {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("invicta-adm:" + admNorm(code)));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
  }
  function admOn() {
    return !!(ST && ST.adm && ST.adm.on);
  }
  function admInf() {
    return admOn() && ST.adm.inf !== 0;
  }
  function admUl() {
    return admOn() && !!ST.adm.ul;
  }
  /* 16.12: todas as cartas desbloqueadas no modo admin. Ao ligar guarda o jogo verdadeiro (ST.adm.bk); ao desligar
     repõe esse jogo tal como estava: cartas, dinheiro, medalhas e desbloqueios. Enquanto está ligado não se fala com
     a família, para ninguém ver a coleção de teste. */
  function admAllOn() {
    return admOn() && !!ST.adm.all;
  }
  function admAllSet(on, quiet, keep) {
    if (!ST || !ST.adm) return;
    const A = ST.adm;
    if (on) {
      if (!admOn() || A.all) return;
      save();
      let s = "";
      try {
        s = localStorage.getItem("invictaCartas") || "";
      } catch (e) {}
      A.bk = s;
      A.all = 1;
      D.forEach((c) => {
        if (!cnt[c.i]) cnt[c.i] = 1;
      });
      save();
      if (quiet) return;
      toast("🃏 Todas as cartas desbloqueadas. Quando desligares, volta a tua coleção verdadeira.", "ok");
      setTimeout(() => location.reload(), 900);
      return;
    }
    if (!A.all) return;
    let o = null;
    try {
      o = A.bk ? JSON.parse(A.bk) : null;
    } catch (e) {}
    const k2 = keep || Object.assign({}, A, { all: 0 });
    delete k2.bk;
    if (!o || typeof o !== "object" || typeof o.c !== "object") {
      /* sem a cópia não há como voltar atrás: só se desliga a marca */
      Object.keys(A).forEach((k) => delete A[k]);
      Object.assign(A, k2);
      save();
      return;
    }
    o.st = o.st || {};
    o.st.adm = k2;
    try {
      localStorage.setItem("invictaCartas", JSON.stringify(o));
      localStorage.setItem("invictaAdmMsg", k2.on ? "1" : "2");
    } catch (e) {
      toast("❌ Não deu para repor a tua coleção.");
      return;
    }
    location.reload();
  }
  /* aplica o que fica guardado (a festa forçada, todas as cartas) */
  function admApply() {
    if (admOn() && ST.adm.fsx) FSX = ST.adm.fsx;
    /* quem já era admin fica logo com todas as cartas (pode desligar nas Definições) */
    if (admOn() && ST.adm.all === undefined) {
      admAllSet(true, true);
      try {
        stats();
        album();
        hud();
      } catch (e) {}
    }
    let m = "";
    try {
      m = localStorage.getItem("invictaAdmMsg") || "";
      localStorage.removeItem("invictaAdmMsg");
    } catch (e) {}
    if (m) setTimeout(() => toast(m === "1" ? "🃏 Voltou a tua coleção verdadeira, tal como estava antes de ligares todas as cartas." : "🛠️ Modo admin desligado e a tua coleção verdadeira de volta.", "ok"), 600);
  }
  /* 7 toques na versão abrem o pedido do código */
  function admTap() {
    const t = Date.now();
    admTap.n = t - (admTap.t || 0) < 1500 ? (admTap.n || 0) + 1 : 1;
    admTap.t = t;
    if (admTap.n >= 7) {
      admTap.n = 0;
      admOn() ? (siSet("cfg"), $("admBox") && $("admBox").scrollIntoView({ behavior: "smooth", block: "start" })) : admLogin();
    }
  }
  function admLogin() {
    let d = $("dAdm");
    if (!d) {
      d = document.createElement("dialog");
      d.id = "dAdm";
      d.className = "admd";
      d.innerHTML = `<form method="dialog" class="admf"><h3>🛠️ Modo admin</h3><p>Escreve o código de admin desta conta.</p><input id="admIn" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX" maxlength="20"><p class="admerr" id="admErr" role="alert"></p><div class="admbt"><button type="button" class="bb" data-close>Cancelar</button><button type="submit" class="bb col" id="admGo">Entrar</button></div></form>`;
      document.body.appendChild(d);
      d.querySelector("form").addEventListener("submit", (e) => {
        e.preventDefault();
        admTry($("admIn").value);
      });
    }
    $("admIn").value = "";
    $("admErr").textContent = "";
    d.showModal();
  }
  async function admTry(v) {
    const L = (ST.admT = ST.admT || { n: 0, t: 0 });
    if (L.n >= 5 && Date.now() - L.t < 10 * 60e3) {
      $("admErr").textContent = "Demasiadas tentativas. Espera 10 minutos.";
      return false;
    }
    let ok = false;
    try {
      ok = (await admHash(v)) === admHashOk();
    } catch (e) {
      ok = false;
    }
    if (!ok) {
      L.n = Date.now() - L.t > 10 * 60e3 ? 1 : L.n + 1;
      L.t = Date.now();
      save();
      $("admErr").textContent = "Código errado.";
      return false;
    }
    delete ST.admT;
    ST.adm = { on: 1, inf: 1, ul: 0 };
    save();
    if ($("dAdm") && $("dAdm").open) $("dAdm").close();
    toast("🛠️ Modo admin ligado nesta conta: pacotes infinitos, todas as cartas e ferramentas de teste nas Definições.", "ok");
    admUI();
    hud();
    admAllSet(true);
    return true;
  }
  /* abre vários pacotes de seguida e diz quantas cartas novas saíram */
  function admBulk(n) {
    const own0 = D.filter((c) => cnt[c.i]).length;
    for (let k = 0; k < n; k++) openPack(false);
    const nv = D.filter((c) => cnt[c.i]).length - own0;
    toast(`🛠️ ${n} pacotes abertos · ${nv} ${nv === 1 ? "carta nova" : "cartas novas"}.`, "ok");
    pbUI();
  }
  function admAct(a) {
    if (!admOn()) return;
    const A = ST.adm;
    if (a === "all") return admAllSet(!A.all);
    if (a === "inf") A.inf = A.inf === 0 ? 1 : 0;
    else if (a === "ul") {
      A.ul = A.ul ? 0 : 1;
      ulUI();
    } else if (a === "b10") return admBulk(10);
    else if (a === "gold") {
      openPack(true);
      pbUI();
    } else if (a === "lend") openPack("legend");
    else if (a === "eur") euros += 10000;
    else if (a === "sujo") sujo += 10000;
    else if (a === "xp") sxAdd(1000, "admin");
    else if (a.startsWith("w")) {
      wanted = Math.max(0, Math.min(6, +a.slice(1)));
      WT = Date.now();
    } else if (a === "off") {
      if (A.all) return admAllSet(false, false, { on: 0 });
      ST.adm = { on: 0 };
      FSX = undefined;
      toast("🛠️ Modo admin desligado. Para voltar: 7 toques na versão e o código.");
    }
    save();
    hud();
    admUI();
    if (document.body.dataset.v === "golpes") golpes();
  }
  function admFs(k) {
    if (!admOn()) return;
    ST.adm.fsx = k || "";
    FSX = k || undefined;
    save();
    hud();
    admUI();
  }
  function admUI() {
    const b = $("admBox");
    if (!b) return;
    if (!admOn()) {
      b.innerHTML = "";
      b.hidden = true;
      return;
    }
    const A = ST.adm,
      F = fsYear(new Date().getFullYear()),
      on = (v) => (v ? "aria-pressed=\"true\"" : "aria-pressed=\"false\"");
    b.hidden = false;
    b.innerHTML = `<h3>🛠️ Modo admin <small>só nesta conta</small></h3>
<p class="admp">Para testares tudo. As cartas que abres aqui não aparecem no mural da família.</p>
<div class="admg"><button class="admt" data-adm="inf" ${on(A.inf !== 0)}><b>🎴 Pacotes infinitos</b><small>${A.inf !== 0 ? "Ligado: abrir não gasta pacotes" : "Desligado"}</small></button>
<button class="admt" data-adm="ul" ${on(A.ul)}><b>🔓 Tudo desbloqueado</b><small>${A.ul ? "Ligado: todas as abas e secções" : "Desligado"}</small></button>
<button class="admt" data-adm="all" ${on(A.all)}><b>🃏 Todas as cartas</b><small>${A.all ? "Ligado: tens as " + D.length + " cartas. Ao desligar volta o teu jogo como estava" : "Desligado: a tua coleção verdadeira"}</small></button></div>
<p class="admh">Pacotes</p><div class="admr"><button class="bb" data-adm="b10">🎴 Abrir 10</button><button class="bb" data-adm="gold">🏆 Dourado</button><button class="bb" data-adm="lend">🌟 Lendário</button></div>
<p class="admh">Dinheiro e temporada</p><div class="admr"><button class="bb" data-adm="eur">💶 +10 000 € limpo</button><button class="bb" data-adm="sujo">💵 +10 000 € sujo</button><button class="bb" data-adm="xp">⭐ +1 000 XP</button></div>
<p class="admh">Estrelas de procurado</p><div class="admr adms">${[0, 1, 2, 3, 4, 5, 6].map((n) => `<button class="bb" data-adm="w${n}" ${on(wanted === n)}>${n}★</button>`).join("")}</div>
<p class="admh">Festa</p><select id="admFs" class="admsel"><option value="">Calendário normal</option><option value="-" ${A.fsx === "-" ? "selected" : ""}>Nenhuma festa</option>${F.map((f) => `<option value="${f.k}" ${A.fsx === f.k ? "selected" : ""}>${f.e} ${esc(f.n)}</option>`).join("")}</select>
<button class="bb admoff" data-adm="off">Desligar o modo admin</button>`;
  }
  function admBind() {
    if (admBind.k) return;
    admBind.k = 1;
    document.addEventListener("click", (e) => {
      if (e.target.closest("#cfgV")) return admTap();
      const t = e.target.closest("[data-adm]");
      if (t) admAct(t.dataset.adm);
    });
    document.addEventListener("change", (e) => {
      if (e.target.id === "admFs") admFs(e.target.value);
    });
  }
