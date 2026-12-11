  /* ================= Invicta 13.4: desbloqueio progressivo ================= */
  /* Quem começa vê primeiro o essencial (Rotina, pacotes, coleção e golpes); o resto abre por etapas.
     Quem já tinha progresso fica com tudo aberto. As definições vêm de uma função para poderem ser usadas no arranque. */
  function ulDef() {
    if (ulDef.c) return ulDef.c;
    const nb = () => Object.keys(biz).filter((k) => biz[k]).length,
      own = () => D.filter((c) => cnt[c.i]).length,
      ppl = () => D.filter((c) => !c.kind && cnt[c.i]).length,
      att = () => ST.att || 0,
      win = () => ST.win || 0;
    ulDef.c = {
      neg: { e: "🏪", n: "Negócios e Mapa", how: "Faz o primeiro golpe.", d: "Negócios que rendem dinheiro por hora e o mapa da Invicta. O primeiro negócio que te sair nas cartas é teu de graça.", ok: () => att() >= 1 || nb() >= 1, p: () => [Math.min(1, att() + nb()), 1] },
      serv: { e: "🧺", n: "Serviços da Loja", how: "Faz o primeiro golpe.", d: "Lavar dinheiro sujo, esconder a Família e chamar a advogada.", ok: () => att() >= 1 || sujo > 0 || wanted > 0, p: () => [att(), 1] },
      plan: { e: "📋", n: "Planeamento, Equipa e Velha Guarda", how: "Aberto desde o início.", d: "Sala de planeamento com táticas, equipas guardadas de até 8 pessoas e laços entre cartas. Os mestres da Velha Guarda só aceitam quem já é Assaltante.", ok: () => true, p: () => [1, 1] },
      pol: { e: "🚓", n: "Polícia", how: "Faz 2 golpes.", d: "Quem anda atrás da Família e, com 3 cartas de polícia, o Modo Lei.", ok: () => att() >= 2 || wanted >= 2, p: () => [Math.min(2, att()), 2] },
      gym: { e: "🏋️", n: "Ginásio", how: "Conclui 2 golpes.", d: "Treinos que sobem as estatísticas das cartas.", ok: () => win() >= 2, p: () => [Math.min(2, win()), 2] },
      riv: { e: "⚔️", n: "Rivais: as três gangues", how: "Conclui 2 golpes e tem um negócio.", d: "Os Corvos, os Lobos da Lota e a Confraria das Pipas revezam-se a atacar um negócio por semana. Defende-o ou paga proteção.", ok: () => win() >= 2 && nb() >= 1, p: () => [Math.min(2, win()) + Math.min(1, nb()), 3] },
      cave: { e: "🕳️", n: "Caves e submundo", how: "Tem um negócio.", d: "Operações escondidas nas caves dos negócios, com eventos, toupeiras, carrinhas e negociantes.", ok: () => nb() >= 1, p: () => [Math.min(1, nb()), 1] },
      base: { e: "🏠", n: "Base de planeamento", how: "Conclui 3 golpes.", d: "Sete salas para melhorar, com bónus para sempre, e os postos dos cães.", ok: () => win() >= 3, p: () => [Math.min(3, win()), 3] },
      lx: { e: "🚋", n: "Desafios do Alfacinha", how: "Conclui 3 golpes.", d: "Um desafio por semana da quadrilha de Lisboa, com prémio ou multa.", ok: () => win() >= 3, p: () => [Math.min(3, win()), 3] },
      mn: { e: "🕶️", n: "Mercado negro e leilão", how: "Junta 40 cartas.", d: "Cartas raras a pronto e o leilão de domingo contra os rivais.", ok: () => own() >= 40, p: () => [Math.min(40, own()), 40] },
      com: { e: "💬", n: "Comunidade", how: "Junta 15 pessoas.", d: "O bairro ganha vida: boatos e candidatos à equipa Venera.", ok: () => ppl() >= 15, p: () => [Math.min(15, ppl()), 15] },
    };
    return ulDef.c;
  }
  function ulInit() {
    if (ulInit.done) return;
    ulInit.done = 1;
    if (!ST.ul) ST.ul = {};
    if (!ST.uln) ST.uln = {};
    if (!ST.v134) {
      ST.v134 = 1;
      /* quem já jogava: tudo o que já cumpria fica aberto sem avisos, e quem já ia adiantado fica com tudo */
      const vet = (ST.win || 0) >= 3 || packs >= 30 || Object.keys(biz).length >= 2;
      Object.entries(ulDef()).forEach(([k, u]) => {
        let ok = vet;
        try {
          ok = ok || u.ok();
        } catch (e) {}
        if (ok) ST.ul[k] = 1;
      });
    }
  }
  function ulOk(k) {
    ulInit();
    if (admUl()) return true;
    if (ST.ul[k]) return true;
    const u = ulDef()[k];
    if (!u) return true;
    let ok = false;
    try {
      ok = !!u.ok();
    } catch (e) {}
    if (ok) {
      ST.ul[k] = 1;
      if (ulOk.ready) {
        ST.uln[k] = 1;
        setTimeout(() => {
          toast(`🔓 Desbloqueaste: ${u.e} ${u.n}! ${u.d}`, "ok");
          sfx("Épica");
          ulUI();
        }, 400);
      }
    }
    return ok;
  }
  function ulScan() {
    Object.keys(ulDef()).forEach((k) => ulOk(k));
  }
  function ulView(v) {
    const k = v === "negocios" || v === "mapa" ? "neg" : v === "policia" ? "pol" : "";
    if (!k) return true;
    const ok = ulOk(k);
    if (ok && ST.uln && ST.uln[k]) delete ST.uln[k];
    return ok;
  }
  function ulSub(kind, s) {
    const m = {
      gs: { plan: "plan", equipa: "plan", gym: "gym", rivais: "riv" },
      ls: { mn: "mn", sv: "serv" },
      cm: { com: "com" },
      ns: { caves: "cave", vendas: "cave" },
      ms: { base: "base" },
    }[kind];
    const k = m && m[s];
    const ok = !k || ulOk(k);
    if (k && ok && ST.uln && ST.uln[k]) {
      delete ST.uln[k];
      setTimeout(ulUI, 0);
    }
    return ok;
  }
  function ulUI() {
    const sel = [
      ['#tabs a[data-t="negocios"]', "neg"],
      ['#tabs a[data-t="mapa"]', "neg"],
      ['#tabs a[data-t="policia"]', "pol"],
      ['[data-gs="plan"]', "plan"],
      ['[data-gs="equipa"]', "plan"],
      ['[data-gs="gym"]', "gym"],
      ['[data-gs="rivais"]', "riv"],
      ['[data-ls="mn"]', "mn"],
      ['[data-ls="sv"]', "serv"],
      ['[data-cms="com"]', "com"],
      ['[data-nss="caves"]', "cave"],
      ['[data-nss="vendas"]', "cave"],
      ['[data-mss="base"]', "base"],
    ];
    sel.forEach(([q, k]) =>
      document.querySelectorAll(q).forEach((el) => {
        const lk = !ulOk(k);
        el.classList.toggle("ullk", lk);
        el.classList.toggle("ulnew", !lk && !!ST.uln[k]);
        if (lk) el.dataset.ulk = k;
        else delete el.dataset.ulk;
      }),
    );
    const L = $("ulList");
    if (L) {
      const D2 = ulDef(),
        ks = Object.keys(D2),
        n = ks.filter((k) => ulOk(k)).length;
      L.innerHTML = `<h3 class="hq">🔓 O que vais desbloquear · ${n} de ${ks.length}</h3><div class="ulg">${ks
        .map((k) => {
          const u = D2[k],
            ok = ulOk(k),
            p = ok ? null : u.p();
          return `<div class="ulc ${ok ? "on" : ""}"><em>${ok ? u.e : "🔒"}</em><div><b>${esc(u.n)}</b><small>${ok ? esc(u.d) : esc(u.how)}</small>${p ? `<span class="ulb"><i style="width:${Math.round((p[0] / p[1]) * 100)}%"></i></span>` : ""}</div></div>`;
        })
        .join("")}</div>`;
    }
    const B = $("ulBox");
    if (B) {
      const k = Object.keys(ST.uln || {}).find((x) => ST.uln[x]);
      const u = k && ulDef()[k];
      B.innerHTML = u
        ? `<div class="ulnb"><em>🔓</em><div><small>Desbloqueaste</small><b>${u.e} ${esc(u.n)}</b><p>${esc(u.d)}</p></div><div class="ulnbb"><button class="hgo" data-ulgo="${k}">Ver</button><button class="bb" data-ulok="${k}">OK</button></div></div>`
        : "";
    }
  }
  function ulGo(k) {
    const go2 = {
      neg: () => (go("negocios"), negSet("meus")),
      serv: () => (go("loja"), lsSet("sv")),
      plan: () => (go("golpes"), gsSet("plan")),
      pol: () => go("policia"),
      gym: () => (go("golpes"), gsSet("gym")),
      riv: () => (go("golpes"), gsSet("rivais")),
      cave: () => (go("negocios"), negSet("caves")),
      base: () => (go("mapa"), msSet("base")),
      lx: () => (go("inicio"), siSet("hoje")),
      mn: () => (go("loja"), lsSet("mn")),
      com: () => (go("colecao"), cmSet("com")),
    }[k];
    if (go2) setTimeout(go2, 0);
  }
  document.addEventListener(
    "click",
    (e) => {
      const el = e.target.closest && e.target.closest(".ullk");
      if (!el) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const u = ulDef()[el.dataset.ulk];
      if (u) toast(`🔒 ${u.e} ${u.n}: ${u.how}`);
      sfx("click");
    },
    true,
  );
  document.addEventListener("click", (e) => {
    const t = e.target;
    const g = t.closest("[data-ulgo]"),
      o = t.closest("[data-ulok]");
    if (!g && !o) return;
    const k = (g || o).dataset[g ? "ulgo" : "ulok"];
    delete ST.uln[k];
    save();
    ulUI();
    if (g) ulGo(k);
  });
  setInterval(() => {
    const b = Object.keys(ST.ul || {}).length;
    ulScan();
    if (Object.keys(ST.ul || {}).length !== b) {
      save();
      ulUI();
    }
  }, 4000);
  ulOk.ready = true;
  ulScan();
  ulUI();
  /* --- kit de principiante: ninguém fica sem poder fazer os primeiros golpes por falta de equipamento --- */
  function kitCheck() {
    if (ST.kit || (ST.att || 0) >= 5) return;
    const got = [],
      give = (nm) => {
        const c = D.find((x) => x.nm === nm);
        if (c && !cnt[c.i]) {
          cnt[c.i] = 1;
          got.push(c);
        }
      };
    if (!D.some((c) => c.kind === "gear" && cnt[c.i])) give("Kit de Gazuas");
    if (!D.some((c) => c.kind === "car" && cnt[c.i] && !(c.lk && c.lk.law))) give("Fiat Pontapé");
    if (!D.some((c) => c.kind === "gun" && cnt[c.i])) give("Martelinho de São João");
    if (D.filter((c) => !c.kind && cnt[c.i] && c.f !== "L").length < 3) give("Leandro das Mudanças");
    ST.kit = 1;
    save();
    if (!got.length) return;
    try {
      chips();
      album();
      golpes();
    } catch (e) {}
    setTimeout(() => {
      try {
        toast(`🎒 Kit de principiante para os primeiros golpes: ${got.map((c) => c.nm).join(", ")}. Vê em Golpes → 📋 Planear.`, "ok");
      } catch (e) {}
    }, 3500);
  }
  kitCheck();
  /* --- economia: cada negócio que já tens encarece o seguinte em 4% --- */
  function bPrice(c) {
    const n = Object.keys(biz).filter((k) => biz[k]).length;
    return Math.round((c.bz.price * (1 + ECO_PK * n)) / 100) * 100;
  }
