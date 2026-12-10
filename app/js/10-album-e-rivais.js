  /* ================= Invicta 8.0: álbum, separadores, brilhantes ================= */
  function fgOf(k) {
    for (const g in FGRP) if (FGRP[g].f.includes(k)) return g;
    return "pes";
  }
  function nq9(s) {
    return s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }
  function inCat(c) {
    if (ff === "all") return true;
    if (ff === "myth") return c.r === "Mítica";
    if (ff.startsWith("g:")) return fgOf(c.f) === ff.slice(2);
    return c.f === ff;
  }
  function scopeList() {
    const q = nq9(AQ.trim());
    return D.filter((c) => inCat(c) && afOk(c) && (!q || nq9(cnt[c.i] ? c.nm + " " + c.nk + " " + c.role : c.role).includes(q)));
  }
  function ownOk(c) {
    return OWN === "have" ? !!cnt[c.i] : OWN === "miss" ? !cnt[c.i] : OWN === "shiny" ? !!(SH[c.i] && cnt[c.i]) : OWN === "want" ? wlHas(c.i) && !cnt[c.i] : true;
  }
  function ownUI() {
    const el = $("own");
    if (!el) return;
    const l = scopeList(),
      n = {
        all: l.length,
        have: l.filter((c) => cnt[c.i]).length,
        miss: l.filter((c) => !cnt[c.i]).length,
        shiny: l.filter((c) => SH[c.i] && cnt[c.i]).length,
        want: l.filter((c) => wlHas(c.i) && !cnt[c.i]).length,
      };
    el.innerHTML = [
      ["all", "📚 Todas"],
      ["have", "✅ Tenho"],
      ["miss", "❔ Faltam"],
      ["shiny", "✨ Brilhantes"],
      ["want", "⭐ Desejos"],
    ]
      .map(([k, t]) => `<button data-own="${k}" aria-pressed="${OWN === k}"><span>${t}</span><b>${n[k]}</b></button>`)
      .join("");
  }
  function chips() {
    const g = ff.startsWith("g:") ? ff.slice(2) : F[ff] ? fgOf(ff) : ff === "myth" ? "esp" : "";
    const tally = (fs) => {
      const l = D.filter((c) => fs.includes(c.f));
      return ` <small>${l.filter((c) => cnt[c.i]).length}/${l.length}</small>`;
    };
    let h = `<button class="chipx" data-asrch aria-pressed="${!$("atools").hidden}" aria-label="Procurar e ordenar">🔎</button><button class="chipb" data-f="all" aria-pressed="${ff === "all"}">Todas${tally(Object.keys(F))}</button>`;
    h += Object.entries(FGRP)
      .map(([k, v]) => {
        const fs = Object.keys(F).filter((f) => fgOf(f) === k);
        return `<button class="chipb grp ${g === k ? "on" : ""}" data-f="g:${k}" aria-pressed="${ff === "g:" + k}">${v.n}${tally(fs)}</button>`;
      })
      .join("");
    if (g) {
      h +=
        `<span class="chsep" aria-hidden="true"></span>` +
        Object.keys(F)
          .filter((f) => fgOf(f) === g)
          .map((k) => {
            const v = F[k];
            return `<button class="chipb" data-f="${k}" aria-pressed="${ff === k}">${esc(v.e + " " + v.n)}${tally([k])}</button>`;
          })
          .join("") +
        (g === "esp" ? `<button class="chipb" data-f="myth" aria-pressed="${ff === "myth"}">✨ Míticas</button>` : "");
    }
    $("chips").innerHTML = h;
    ownUI();
    afUI();
  }
  /* A coleção só se desenha quando está à vista, e cada carta só ganha a arte quando chega perto do ecrã.
     Antes, cada mudança redesenhava as 600 cartas (dezenas de milhares de elementos) e travava os telemóveis. */
  function albumVis() {
    const a = $("album"),
      sec = a && a.closest("section");
    return document.body.dataset.v === "colecao" && !(sec && sec.classList.contains("subhide"));
  }
  function albumCard(c) {
    const h = front(c, packs && !cnt[c.i] ? "no" : "");
    return favHas(c.i) ? h.replace(/<\/button>$/, `<i class="favh" aria-label="Favorita">❤️</i></button>`) : h;
  }
  function albumFill(el) {
    if (!el.isConnected || !el.classList.contains("ph")) return;
    const c = D[+el.dataset.i];
    if (c) el.outerHTML = albumCard(c);
  }
  function albumIO() {
    if (albumIO.o !== undefined) return albumIO.o;
    albumIO.o =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (es) =>
              es.forEach((e) => {
                if (e.isIntersecting) {
                  albumIO.o.unobserve(e.target);
                  albumFill(e.target);
                }
              }),
            { rootMargin: "900px 0px" },
          )
        : null;
    return albumIO.o;
  }
  function fanUI() {
    const el = $("fan");
    if (el) el.innerHTML = [5, 20, CORSA].map((i) => front(D[i], "", true)).join("");
  }
  function album() {
    ownUI();
    fanUI();
    if (!albumVis()) {
      album.dirty = true;
      return;
    }
    album.dirty = false;
    const l = scopeList().filter(ownOk),
      RO = { Mítica: 0, Secreta: 0.5, Lendária: 1, Épica: 2, Rara: 3, Comum: 4 };
    if (AS === "n") l.sort((a, b) => ordOf(a) - ordOf(b));
    if (AS === "r") l.sort((a, b) => RO[a.r] - RO[b.r] || ordOf(a) - ordOf(b));
    if (AS === "lv") l.sort((a, b) => lvl(b) - lvl(a) || (cnt[b.i] || 0) - (cnt[a.i] || 0));
    if (AS === "dup") l.sort((a, b) => (cnt[b.i] || 0) - (cnt[a.i] || 0));
    if (AS === "new") l.sort((a, b) => b.i - a.i);
    if (AS === "nm") l.sort((a, b) => a.nm.localeCompare(b.nm, "pt"));
    if (AS === "st") l.sort((a, b) => est(b).reduce((x, y) => x + y, 0) - est(a).reduce((x, y) => x + y, 0) || ordOf(a) - ordOf(b));
    const em = {
      all: "Não há cartas com esse nome aqui.",
      have: "Ainda não tens cartas aqui. Abre um pacote para começar.",
      miss: "🎉 Não te falta nenhuma carta aqui.",
      shiny: "Ainda não tens cartas brilhantes aqui. Cada carta de um pacote tem 5% de hipótese de sair ✨ brilhante (8% nos dourados).",
    };
    const io = albumIO();
    let nPh = 0;
    if (io) io.disconnect();
    $("album").innerHTML =
      Object.entries(F)
        .map(([k, f]) => {
          const list = l.filter((c) => c.f === k);
          if (!list.length) return "";
          const t = D.filter((c) => c.f === k),
            g = t.filter((c) => cnt[c.i]).length;
          return `<section class="fac"><div class="fh"><div><h2>${f.e} ${esc(f.n)}</h2><p>${esc(f.d)}</p></div><span>${g}/${t.length}</span></div><div class="grid">${list
            .map((c) => (io && nPh++ > 12 ? `<button class="card ph" data-i="${c.i}" aria-label="${esc(c.nm)}"></button>` : albumCard(c)))
            .join("")}</div></section>`;
        })
        .join("") || `<p class="aempty">${afCount() ? `Nenhuma carta com estes filtros. <button class="afclr" data-afclr>✕ Limpar filtros</button>` : em[OWN]}</p>`;
    if (io) $("album").querySelectorAll(".card.ph").forEach((el) => io.observe(el));
    csSumUI();
    if ($("csd") && $("csd").open) csUI();
  }
  /* --- separadores do Início e da Loja --- */
  function siSet(s) {
    ISUB = s;
    document.querySelectorAll("[data-si]").forEach((el) => el.classList.toggle("subhide", el.dataset.si !== s));
    document.querySelectorAll("[data-is]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.is === s ? "true" : "false"));
    if (s === "hoje") {
      todayUI();
      misUI();
      if (typeof chatUI === "function") chatUI();
    }
    if (s === "rotina") rotGrid();
    if (s === "cfg") cfgUI();
    if (s === "hoje") fpUI();
    if (s === "fam") famUI();
    if (s === "fam" || s === "cfg") avUI();
    if (s === "cfg") leveUI();
  }
  function lsSet(s) {
    if (!ulSub("ls", s)) s = "pk";
    LSUB = s;
    document.querySelectorAll("[data-sl]").forEach((el) => el.classList.toggle("subhide", el.dataset.sl !== s));
    document.querySelectorAll("[data-ls]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.ls === s ? "true" : "false"));
    if (s === "pk") pkInfo();
    if (s === "mn") auUI();
  }
  function todayUI() {
    t1UI();
    nwUI();
    nowUI();
    dfUI();
    const el = $("tday");
    if (!el) return;
    pbDay();
    const d = today(),
      fr = DY.d === d,
      rt = IN.d === d,
      won = rt && IN.w === d,
      sh = Object.keys(SH).filter((i) => cnt[i]).length;
    el.innerHTML = `<div class="tdh"><h2>📅 O teu dia</h2><span>${(fr && DY.p === d ? 3 : 0) + (won ? 3 : 0) + PB.day.n * 3} cartas ganhas hoje</span></div><div class="tdg">
   <button class="tdc ${fr ? "ok" : "todo"}" data-td="daily"><em>🎁</em><strong>Prémio diário</strong><small>${dyFirst() ? "Amanhã: 1 Pacote Dourado" : `${fr ? "✅ Recolhido" : "Toca para recolher"} · ${dyPackOk() || (ST.ini && !ST.g1) ? "com pacote" : `pacote daqui a ${dyPackLeft()} d`}`}</small></button>
   <button class="tdc ${rt ? (won ? "ok" : "used") : "todo"}" data-td="roleta"><em>🎰</em><strong>Roleta da entrada</strong><small>${rt ? (won ? "🎯 Acertaste! +1 pacote" : "Tentativa usada · amanhã há mais") : "1 tentativa · três iguais = pacote"}</small></button>
   <button class="tdc ${PB.day.n >= DAY_MAX ? "ok" : ""}" data-td="rotina"><em>⚡</em><strong>Rotina</strong><small>${PB.day.n} de ${DAY_MAX} pacotes ganhos</small></button>
   <button class="tdc" data-td="brilho"><em>✨</em><strong>Brilhantes</strong><small>${sh} na coleção</small></button>${!ulOk("riv") ? "" : RV.a ? `<button class="tdc alert" data-td="rival"><em>🚨</em><strong>Ataque: ${esc(rvG().n)}</strong><small>${esc(D[RV.a.b].nm)} · faltam ${rvLeft()}</small></button>` : `<button class="tdc" data-td="rival"><em>🐦‍⬛</em><strong>Rivais</strong><small>${rvOwnBiz().length ? `Tudo calmo · ${RV.w} defesas` : "Só atacam quem tem negócios"}</small></button>`}<button class="tdc ${hxLeft() ? "used" : "todo"}" data-td="golpe"><em>${hxLeft() ? "🚨" : "🎯"}</em><strong>Golpe da semana</strong><small>${hxLeft() ? `Novo daqui a ${hxShort()}` : "Golpe novo disponível"} · 🔁 ${Math.max(0, HXR - hxRep().length)} repetições</small></button>${ulOk("neg") ? `<button class="tdc ${mbDue() ? "todo" : "ok"}" data-td="mb"><em>🎁</em><strong>Negócio do mês</strong><small>${mbDue() ? "Escolhe 1 de 3 grátis" : "Próximo a " + mbNext()}</small></button>` : ""}${PR.on ? `<button class="tdc alert" data-td="pr"><em>⛓️</em><strong>Presos em Custoias</strong><small>Toca para planear a fuga</small></button>` : ""}${JG ? `<button class="tdc alert" data-td="jg"><em>⚖️</em><strong>Julgamento</strong><small>Prepara a defesa</small></button>` : ""}${auWin() && ulOk("mn") ? `<button class="tdc todo" data-td="au"><em>🔨</em><strong>Leilão de domingo</strong><small>${AU.done ? (AU.res === "win" ? "Ganhaste!" : "Já fechou") : "Está a decorrer"}</small></button>` : ""}${lxCard()}${BIZ.some((c) => biz[c.i] && BX[c.i] && BX[c.i].op) ? `<button class="tdc ${obProblems() ? "todo" : "ok"}" data-td="caves"><em>${impTitle()[0]}</em><strong>Submundo</strong><small>${obProblems() ? `${obProblems()} problema${obProblems() > 1 ? "s" : ""} nas caves` : "Tudo calmo nas caves"}</small></button>` : ""}</div>`;
    fillLast(el.querySelector(".tdg"));
    cycUI();
  }
  function pkInfo() {
    const el = $("pkInfo");
    if (!el) return;
    const d = today(),
      fr = DY.d === d,
      rt = IN.d === d,
      won = rt && IN.w === d;
    pbDay();
    el.innerHTML = `<strong>🎴 Como ganhas cartas</strong><ul><li>${fr ? "✅" : "⬜"} Prémio diário: dinheiro todos os dias e um pacote grátis de 3 em 3 dias${dyPackOk() ? " (hoje há pacote)" : ` (próximo daqui a ${dyPackLeft()} d)`}</li><li>${PB.day.n ? "✅" : "⬜"} Rotina: ${PB.day.n} de ${DAY_MAX} pacotes hoje</li><li>${rt ? (won ? "✅" : "❌") : "⬜"} Roleta da entrada: uma tentativa por dia, três iguais dão um pacote</li></ul><small>Cada carta de um pacote tem 5% de hipótese de sair ✨ brilhante, com +1 em todas as estatísticas.</small>`;
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const ow = t.closest("[data-own]");
    if (ow) {
      OWN = ow.dataset.own;
      try {
        localStorage.setItem("invictaOwn", OWN);
      } catch (x) {}
      album();
      return;
    }
    if (t.closest("[data-asrch]")) {
      const a = $("atools");
      a.hidden = !a.hidden;
      if (a.hidden && AQ) {
        AQ = "";
        $("aq").value = "";
        album();
      }
      chips();
      if (!a.hidden) setTimeout(() => $("aq").focus(), 50);
      return;
    }
    const is = t.closest("[data-is]");
    if (is) {
      siSet(is.dataset.is);
      sfx("click");
      return;
    }
    const ls = t.closest("[data-ls]");
    if (ls) {
      lsSet(ls.dataset.ls);
      sfx("click");
      return;
    }
    const td = t.closest("[data-td]");
    if (td) {
      const k = td.dataset.td;
      if (k === "daily") {
        if (DY.d !== today()) daily();
        else toast("🎁 Já recolheste o pacote de hoje. Volta amanhã.");
      } else if (k === "roleta") {
        if (IN.d !== today()) introRun(true);
        else
          toast(
            IN.w === today()
              ? "🎯 Hoje já acertaste na roleta. Amanhã há outra tentativa."
              : "🎰 A tentativa de hoje já foi usada. Amanhã há outra.",
          );
      } else if (k === "rotina") siSet("rotina");
      else if (k === "golpe") {
        GSUB = "golpes";
        go("golpes");
        if (hxLeft() && hxLeft(true)) hxBlock(true);
      } else if (k === "mb") {
        NSUB = "meus";
        go("negocios");
      } else if (k === "caves") {
        NSUB = "caves";
        go("negocios");
      } else if (k === "pr") prOpen();
      else if (k === "jg") jgOpen();
      else if (k === "au") {
        go("loja");
        lsSet("mn");
      } else if (k === "lx") {
        const t2 = LXT[LX.k];
        if (t2) toast(`🚋 Desafio do Alfacinha: ${t2[1]}. Se ganhares: 1 Pacote Dourado e 2 000 €. Se perderes: pagas 1 000 €.`);
      } else if (k === "rival") {
        GSUB = "rivais";
        go("golpes");
      } else if (k === "brilho") {
        OWN = "shiny";
        try {
          localStorage.setItem("invictaOwn", OWN);
        } catch (x) {}
        ff = "all";
        chips();
        album();
        go("colecao");
      }
      return;
    }
  });
  /* ================= Invicta 8.1: rivais e estatísticas ================= */
  function useAdd(t, win) {
    (t || []).forEach((x) => {
      const c = x && x.c;
      if (!c) return;
      const u = (US[c.i] = US[c.i] || { g: 0, w: 0, d: 0 });
      u.g++;
      if (win) u.w++;
    });
  }
  function rvOwnBiz() {
    return BIZ.filter((c) => biz[c.i]);
  }
  function rvIntel() {
    return D.filter((c) => c.f === "R" && cnt[c.i]).length;
  }
  function defPow(c) {
    const e = est(c);
    let v = e[1] * 1.6 + e[0] * 0.8 + e[2] * 0.4 + e[3] * 0.4;
    const s = spOf(c),
      l = spLvC(c);
    if (s === "musculo" || s === "tiro") v += l * 3;
    else if (s === "vigia" || s === "cerebro") v += l * 2;
    return Math.round(v);
  }
  function rvCands() {
    return D.filter((c) => elig(c, "p") && c.f !== "R");
  }
  function rvSel() {
    RV.sel = (RV.sel || []).filter((i) => D[i] && cnt[i] && elig(D[i], "p") && D[i].f !== "R").slice(0, 3);
    return RV.sel;
  }
  function rvChance(extra) {
    const s = rvSel();
    if (!s.length) return 0;
    const P = s.reduce((a, i) => a + defPow(D[i]), 0),
      R = 50 + RV.lv * 14 + (extra || 0),
      b = bondB(s.map((i) => ({ c: D[i] })));
    return Math.max(8, Math.min(95, Math.round(50 + (P - R) * 1.2 + rvIntel() * 3 + b + (dogBase() ? est(dogBase())[1] * 1.5 : 0))));
  }
  const rvH = (h) => Date.now() + h * 3.6e6;
  function rvLog(x) {
    RV.log = [{ t: Date.now(), x }, ...(RV.log || [])].slice(0, 8);
  }
  function rvBadge() {
    const on = !!RV.a;
    document.body.classList.toggle("rvatk", on);
    const d = $("rvDot");
    if (d) d.hidden = !on;
  }
  function rvStart() {
    const l = rvOwnBiz();
    if (!l.length) return;
    const c = l[Math.floor(Math.random() * l.length)],
      G = rvNextG();
    RV.gi = (RV.gi || 0) + 1;
    RV.a = { b: c.i, t: Date.now(), end: rvH(3), g: G.k };
    RV.last = null;
    rvLog(`🚨 ${G.n} ${rvVb(G.n, "atacaram", "atacou")} o ${c.nm}.`);
    save();
    rvBadge();
    sfx("click");
    toast(`${G.e} ${G.n} ${rvVb(G.n, "estão", "está")} a atacar o teu ${c.nm}! Tens 3 horas para responder em 🎯 Golpes › ⚔️ Rivais.`);
    todayUI();
    if (GSUB === "rivais") rivUI();
  }
  function rvLose(auto) {
    const G = rvG(),
      c = D[RV.a.b],
      p = Math.floor(pend(c));
    if (biz[c.i]) biz[c.i] = Date.now();
    const sj = Math.floor(sujo * 0.15 * (1 - 0.25 * ((BS.lv || {}).cof || 0)) * (bzSec(c.i) ? 0.5 : 1));
    sujo -= sj;
    let cl = 0;
    if (sj < 500) {
      cl = Math.min(2000, Math.floor(euros * 0.05));
      euros -= cl;
    }
    const lost =
      [p ? `${eur(p)} da receita` : "", sj ? `${eur(sj)} sujos` : "", cl ? `${eur(cl)} limpos` : ""].filter(Boolean).join(", ") ||
      "nada de valor";
    RV.l++;
    RV.a = null;
    RV.next = rvH(6 + Math.random() * 5);
    const LL = rvLines(G.k, false),
      tx = LL[Math.floor(Math.random() * LL.length)].replace("{a}", "A equipa");
    RV.last = { win: false, h: auto ? "Chegaram tarde" : "Perderam a rua", x: tx, d: `Levaram ${lost} do ${c.nm}.` };
    rvLog(`❌ ${c.nm}: levaram ${lost}.`);
    save();
    hud();
    rvBadge();
    todayUI();
    toast(auto ? `${G.e} Enquanto estavas fora, ${rvLow(G.n)} ${rvVb(G.n, "assaltaram", "assaltou")} o ${c.nm}: ${rvVb(G.n, "levaram", "levou")} ${lost}.` : `${G.e} ${G.n} ${rvVb(G.n, "levaram", "levou")} ${lost} do ${c.nm}.`);
    if (GSUB === "rivais") rivUI();
  }
  /* forced: o resultado do duelo de defesa (Invicta 15.1) */
  function rvDefend(forced) {
    if (!RV.a) return;
    const ch = forced != null ? 1 : rvChance(0);
    if (!ch) {
      toast("Escolhe pelo menos uma carta para defender.");
      return;
    }
    const s = rvSel(),
      G = rvG(),
      c = D[RV.a.b],
      win = forced != null ? !!forced : Math.random() * 100 < ch,
      a = s.length ? D[s[0]].nm : "A equipa";
    s.forEach((i) => {
      const u = (US[i] = US[i] || { g: 0, w: 0, d: 0 });
      u.d = (u.d || 0) + 1;
    });
    if (win) {
      const r = 400 + RV.lv * 300;
      sujo += r;
      RV.w++;
      RV.cw++;
      mEv("defesa", 1);
      if (RV.w % 2 === 0) RV.lv = Math.min(5, RV.lv + 1);
      RV.a = null;
      RV.next = rvH(6 + Math.random() * 5);
      RV.last = {
        win: true,
        h: "Negócio defendido",
        x: ((L) => L[Math.floor(Math.random() * L.length)])(rvLines(G.k, true)).replace("{a}", a),
        d: `+${eur(r)} sujos que ${rvLow(G.n)} ${rvVb(G.n, "deixaram", "deixou")} para trás.${G.k === "R" && RV.w % 2 === 0 && RV.lv < 5 ? " Os Corvos vão voltar mais fortes." : ""}`,
      };
      rvLog(`🛡️ ${c.nm} defendido por ${s.map((i) => D[i].nk).join(", ")} (+${eur(r)}).`);
      save();
      hud();
      ach();
      rvBadge();
      todayUI();
      sfx("win");
      rivUI();
    } else {
      sfx("lose");
      rvLose(false);
    }
  }
  function rvPay() {
    if (!RV.a) return;
    const v = 600 * RV.lv;
    if (!canPay(v)) {
      toast("Não tens dinheiro para pagar a proteção.");
      return;
    }
    const how = pay(v),
      c = D[RV.a.b];
    RV.p++;
    RV.a = null;
    RV.next = rvH(14 + Math.random() * 6);
    RV.last = {
      win: true,
      h: "Proteção paga",
      x: "A Sandra Navalha contou as notas duas vezes e foi-se embora sem dizer nada.",
      d: `−${eur(v)} ${how === "sujo" ? "sujos" : "limpos"}. Só voltam para a semana.`,
    };
    rvLog(`💸 Proteção paga pelo ${c.nm} (−${eur(v)}).`);
    save();
    hud();
    rvBadge();
    todayUI();
    sfx("coin");
    rivUI();
  }
  function rvCounter(forced) {
    if (RV.a || RV.cw < 2) return;
    const ch = forced != null ? 1 : rvChance(15);
    if (!ch) {
      toast("Escolhe pelo menos uma carta para o contra-ataque.");
      return;
    }
    const s = rvSel(),
      win = forced != null ? !!forced : Math.random() * 100 < ch;
    s.forEach((i) => {
      const u = (US[i] = US[i] || { g: 0, w: 0, d: 0 });
      u.d = (u.d || 0) + 1;
    });
    if (win) {
      const r = 4000 + RV.lv * 1500,
        fl = D.find((c) => c.nm === "Bandeira dos Corvos"),
        nw = fl && !cnt[fl.i];
      if (fl) cnt[fl.i] = (cnt[fl.i] || 0) + 1;
      sujo += r;
      RV.lv = 1;
      RV.cw = 0;
      RV.cd++;
      RV.next = rvH(24);
      RV.last = {
        win: true,
        h: "Esconderijo tomado",
        x: `${D[s[0]].nm} entrou primeiro no armazém dos Corvos em Campanhã. O Vítor Corvo fugiu pela linha do comboio.`,
        d: `+${eur(r)} sujos${nw ? " e a carta 🏴 Bandeira dos Corvos" : ""}. Os Corvos voltam ao nível 1.`,
      };
      rvLog(`🏴 Contra-ataque bem-sucedido (+${eur(r)}).`);
      sfx("Mítica");
      save();
      hud();
      stats();
      album();
      ach();
      rivUI();
      if (nw) setTimeout(() => view(fl.i), 600);
    } else {
      wanted = wUp(wanted + 1);
      maxW = Math.max(maxW, wanted);
      RV.cw = 0;
      RV.lv = Math.min(5, RV.lv + 1);
      RV.next = rvH(4 + Math.random() * 3);
      RV.last = {
        win: false,
        h: "Emboscada",
        x: "Os Corvos estavam à espera. A equipa fugiu pela Feira da Vandoma com a PSI atrás.",
        d: "+1 estrela de procurado. Os Corvos ficaram mais fortes.",
      };
      rvLog("❌ Contra-ataque falhado.");
      sfx("lose");
      save();
      hud();
      rivUI();
    }
  }
  function rvTick() {
    const now = Date.now();
    if (RV.a) {
      if (now > RV.a.end) rvLose(true);
      else rvBadge();
      return;
    }
    if (!rvOwnBiz().length || !ulOk("riv")) return;
    rvWeek();
    if (RV.wdone || now < RV.at || document.querySelector("dialog[open]")) return;
    const op = $("opening");
    if (op && !op.hidden) return;
    RV.wdone = true;
    rvStart();
  }
  function rvLeft() {
    if (!RV.a) return "";
    const m = Math.max(0, Math.ceil((RV.a.end - Date.now()) / 6e4));
    return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min` : `${m} min`;
  }
  function rivUI() {
    const el = $("rivBox");
    if (!el) return;
    const HG = RV.a ? rvG() : rvNextG(),
      boss = rvBoss(HG.k),
      own = rvOwnBiz(),
      s = rvSel(),
      it = rvIntel();
    const stars = "★".repeat(RV.lv) + "☆".repeat(5 - RV.lv);
    let h = dfCard() + `<div class="rvh"><span class="im rvb">${boss && cnt[boss.i] ? pic(boss) : `<span class="unk">${HG.e}</span>`}</span><div><small>${RV.a ? "Está a atacar" : "Próxima a atacar"}</small><strong>${HG.e} ${esc(HG.n)}</strong><span class="rvst" title="Força">${stars}</span><p>🛡️ ${RV.w} ${RV.w === 1 ? "defesa" : "defesas"} · ❌ ${RV.l} ${RV.l === 1 ? "perda" : "perdas"} · 💸 ${RV.p} ${RV.p === 1 ? "proteção" : "proteções"}${RV.cd ? ` · 🏴 ${RV.cd} ${RV.cd === 1 ? "contra-ataque" : "contra-ataques"}` : ""}</p><p>🕵️ Informadores: ${it} de ${D.filter((c) => c.f === "R").length} cartas dos Corvos${it >= 3 ? " · espiar 2 vezes na defesa" : ""}</p></div></div>`;
    if (RV.last)
      h += `<div class="rvres ${RV.last.win ? "w" : "l"}"><strong>${RV.last.win ? "✅" : "❌"} ${esc(RV.last.h)}</strong><p>${esc(RV.last.x)}</p><small>${esc(RV.last.d)}</small></div>`;
    if (RV.a) {
      const c = D[RV.a.b];
      h += `<div class="rva"><div class="rvat"><span class="im">${pic(c)}</span><div><strong>🚨 Ataque ao ${esc(c.nm)}</strong><p>⏳ Tens ${rvLeft()} para responder. Se não fizeres nada, levam a receita do negócio e 15% do dinheiro sujo.</p></div></div></div>`;
    } else if (!own.length)
      h += `<p class="rvcalm">As gangues só atacam quem tem negócios. Quando tiveres o primeiro, os Corvos, a Confraria das Pipas e os Lobos da Lota começam a revezar-se.</p>`;
    else {
      const m = (RV.next || 0) - Date.now(),
        z = own[Math.floor(Date.now() / 3.6e6) % own.length];
      h += `<p class="rvcalm">${HG.e} Dizem que ${rvLow(HG.n)} ${rvVb(HG.n, "andam", "anda")} a rondar o ${esc(z.nm)}. ${RV.wdone ? "Esta semana já houve ataque. Para a semana é a vez de outra gangue." : "Há um ataque por semana, num dia diferente, e as gangues revezam-se: Corvos, Lobos da Lota, Confraria das Pipas."}</p>`;
    }
    const cnd = rvCands().sort((a, b) => defPow(b) - defPow(a)),
      show = [...s.map((i) => D[i]), ...cnd.filter((c) => !s.includes(c.i)).slice(0, 9)];
    const can = RV.a || (RV.cw >= 3 && !RV.a);
    const sn = s.map((i) => esc(D[i].nm)).join(", ");
    if (RV.a) {
      const ch = rvChance(0),
        v = 600 * RV.lv;
      h += `<p class="rvsel">${s.length ? `🛡️ Na defesa: <b>${sn}</b>` : "🛡️ Escolhe até 3 cartas na lista abaixo, ou entram sozinhas as mais fortes. A defesa é carta a carta, como no duelo."}</p><div class="rvact"><button class="bb rvgo" data-rvdef>⚔️ Defender em duelo · 3 rounds</button><button class="bb" data-rvpay ${canPay(v) ? "" : "disabled"}>💸 Pagar proteção · ${eur(v)}</button></div>`;
    }
    h += `${tmRow("def")}<h3 class="hq">🛡️ Equipa de defesa <small>(até 3 cartas)</small></h3><div class="rvp">${show.map((c) => `<button class="eqo ${s.includes(c.i) ? "on" : ""}" data-rvp="${c.i}"><span class="im">${pic(c)}</span><span><b>${esc(c.nm)}</b><small>Defesa ${defPow(c)}${spOf(c) ? ` · ${SPC[spOf(c)][0]} ${SPC[spOf(c)][1]}` : ""}</small></span></button>`).join("") || `<p class="eqb">Ainda não tens cartas de pessoas.</p>`}</div>`;
    const bl = bondsIn(s.map((i) => ({ c: D[i] })));
    if (bl.length)
      h += `<p class="rvbond">${bl.map((b) => `${b.v > 0 ? "🤝" : "⚡"} ${esc(b.t)} ${b.v > 0 ? "+" : ""}${b.v}%`).join(" · ")}</p>`;
    h += `<div class="rvc"><strong>🏴 Contra-ataque ao esconderijo</strong><p>${RV.cw >= 2 ? `Os Corvos estão expostos. Entra no armazém deles em Campanhã com a equipa de defesa.` : `Defende ${2 - RV.cw} ${2 - RV.cw === 1 ? "ataque" : "ataques"} seguidos para descobrires o esconderijo.`} Se correr bem, ganhas muito dinheiro sujo e a carta 🏴 Bandeira dos Corvos, e os Corvos voltam ao nível 1.</p><div class="rvbar"><i style="width:${Math.min(100, (RV.cw / 2) * 100)}%"></i></div>${RV.cw >= 2 && !RV.a ? `<button class="bb rvgo" data-rvctr>🏴 Contra-atacar em duelo · 5 rounds</button>` : ""}</div>`;
    if (RV.log && RV.log.length)
      h += `<h3 class="hq">📜 Histórico</h3><ul class="rvlog">${RV.log
        .map((l) => {
          const d = new Date(l.t);
          return `<li><small>${d.toLocaleDateString("pt-PT", { day: "numeric", month: "short" })} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}</small> ${esc(l.x)}</li>`;
        })
        .join("")}</ul>`;
    el.innerHTML = h;
    rvBadge();
    gqUI();
  }
  /* --- estatísticas da coleção --- */
  function csSumUI() {
    const el = $("csSum");
    if (!el) return;
    const o = D.filter((c) => cnt[c.i]).length;
    el.textContent = `${Math.round((o / D.length) * 100)}%`;
  }
  function csUI() {
    const el = $("csBox");
    if (!el) return;
    const own = D.filter((c) => cnt[c.i]),
      pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
    const shy = own.filter((c) => SH[c.i]).length,
      up = own.filter((c) => lvl(c) > 1).length,
      dup = own.reduce((a, c) => a + cnt[c.i] - 1, 0);
    const bar = (a, b, lab, attr) =>
      `<div class="csr" ${attr || ""}><span class="csl">${lab}</span><i><b style="width:${pct(a, b)}%"></b></i><span class="csn">${a}/${b}</span></div>`;
    const RR = ["Comum", "Rara", "Épica", "Lendária", "Mítica", "Secreta"];
    const facs = Object.entries(F)
      .map(([k, f]) => {
        const t = D.filter((c) => c.f === k);
        return { k, f, t: t.length, g: t.filter((c) => cnt[c.i]).length };
      })
      .filter((x) => x.t);
    const near = facs.filter((x) => x.g < x.t && x.g > 0 && x.k !== "trof" && x.k !== "sec").sort((a, b) => a.t - a.g - (b.t - b.g))[0],
      full = facs.filter((x) => x.g === x.t);
    const used = Object.entries(US)
      .map(([i, u]) => ({ c: D[i], u }))
      .filter((x) => x.c && cnt[x.c.i])
      .sort((a, b) => b.u.g + (b.u.d || 0) - (a.u.g + (a.u.d || 0)))
      .slice(0, 5);
    const strong = own
      .filter((c) => !c.kind && c.f !== "L")
      .sort((a, b) => score(b) - score(a))
      .slice(0, 5);
    const reps = own
      .filter((c) => cnt[c.i] > 1)
      .sort((a, b) => cnt[b.i] - cnt[a.i])
      .slice(0, 5);
    const mini = (l, f) =>
      `<div class="csl2">${l
        .map((x) => {
          const c = x.c || x;
          return `<button class="eqo" data-cv="${c.i}"><span class="im">${pic(c)}</span><span><b>${esc(c.nm)}</b><small>${f(x)}</small></span></button>`;
        })
        .join("")}</div>`;
    el.innerHTML = `<div class="csk"><div><b>${own.length}</b><small>de ${D.length} cartas · ${pct(own.length, D.length)}%</small></div><div><b>${shy}</b><small>✨ brilhantes</small></div><div><b>${up}</b><small>⬆️ melhoradas</small></div><div><b>${dup}</b><small>🔁 repetidas a mais</small></div></div>
  ${near ? `<p class="csnear">🎯 Faltam <b>${near.t - near.g}</b> para completares ${near.f.e} ${esc(near.f.n)}.${full.length ? ` Já tens ${full.length} ${full.length === 1 ? "fação completa" : "fações completas"}.` : ""}</p>` : ""}
  <h3 class="hq">💎 Por raridade</h3>${RR.map((r) => {
    const t = D.filter((c) => c.r === r);
    return t.length ? bar(t.filter((c) => cnt[c.i]).length, t.length, r) : "";
  }).join("")}
  <h3 class="hq">🗂️ Por fação <small>(toca para filtrar)</small></h3>${facs
    .sort((a, b) => b.g / b.t - a.g / a.t || b.t - a.t)
    .map((x) => bar(x.g, x.t, `${x.f.e} ${esc(x.f.n)}`, `role="button" tabindex="0" data-csf="${x.k}"`))
    .join("")}
  <h3 class="hq">🎯 Mais usadas</h3>${used.length ? mini(used, (x) => [x.u.g ? `${x.u.g} ${x.u.g === 1 ? "golpe" : "golpes"} · ${pct(x.u.w, x.u.g)}% de sucesso` : "", x.u.d ? `${x.u.d} ${x.u.d === 1 ? "defesa" : "defesas"}` : ""].filter(Boolean).join(" · ")) : `<p class="eqb">A contagem começou com esta versão. Cada golpe e cada defesa contra os Corvos passam a contar aqui.</p>`}
  <h3 class="hq">💪 Mais fortes</h3>${strong.length ? mini(strong, (c) => `Força ${Math.round(score(c))} · ${est(c).join(" · ")}`) : `<p class="eqb">Abre pacotes para veres as tuas melhores cartas.</p>`}
  ${reps.length ? `<h3 class="hq">🔁 Mais repetidas</h3>${mini(reps, (c) => `×${cnt[c.i]} · nível ${lvl(c)}`)}` : ""}`;
    el.insertAdjacentHTML("beforeend", setsHTML());
  }
  const RVWIN = [
    "{a} esperou atrás do balcão e os Corvos fugiram pela porta das traseiras.",
    "{a} fechou a rua com duas carrinhas. O Pipas ainda tentou fugir de mota e caiu no passeio.",
    "O Gordo Ferro tentou arrombar a porta, mas {a} já estava do outro lado.",
    "{a} trocou o cofre por um cheio de tremoços. Os Corvos só repararam em Campanhã.",
  ];
  const RVLOSE = [
    "Os Corvos entraram pelo telhado e levaram a caixa registadora.",
    "A Rita Fusível cortou a luz do quarteirão e, quando a luz voltou, faltava o dinheiro.",
    "{a} chegou tarde: só encontrou uma pena preta em cima do balcão.",
  ];
  document.addEventListener("click", (e) => {
    const t = e.target;
    const rp = t.closest("[data-rvp]");
    if (rp) {
      const i = +rp.dataset.rvp;
      let s = rvSel();
      s = s.includes(i) ? s.filter((x) => x !== i) : s.length >= 3 ? [...s.slice(1), i] : [...s, i];
      RV.sel = s;
      save();
      rivUI();
      return;
    }
    if (t.closest("[data-rvdef]")) {
      dfStart("biz");
      return;
    }
    if (t.closest("[data-rvpay]")) {
      rvPay();
      return;
    }
    if (t.closest("[data-rvctr]")) {
      dfStart("ctr");
      return;
    }
    const cf = t.closest("[data-csf]");
    if (cf) {
      ff = cf.dataset.csf;
      OWN = "all";
      chips();
      album();
      const a = $("album");
      if (a) a.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
      return;
    }
  });
  {
    const d = $("csd");
    if (d)
      d.addEventListener("toggle", () => {
        if (d.open) csUI();
      });
  }
  setInterval(() => {
    rvTick();
    if (RV.a && GSUB === "rivais" && document.body.dataset.v === "golpes") rivUI();
    if (document.body.dataset.v === "inicio" && ISUB === "hoje") todayUI();
  }, 30000);
  setTimeout(rvTick, 4000);
  rvBadge();
