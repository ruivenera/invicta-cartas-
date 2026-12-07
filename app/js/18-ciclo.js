  /* ================= Invicta 13.6: o ciclo do dia ================= */
  /* O jogo todo num cartão: vida real (Rotina) → cartas → dinheiro → golpes. Completar dá um pacote extra. */
  function cycSteps() {
    const d = today(),
      out = [];
    out.push({ k: "rot", e: "⚡", t: "Rotina", s: "Faz uma atividade a sério: estudar, ler, treinar ou focar.", ok: (PB.day.n || 0) >= 1, go: "rot" });
    out.push({ k: "pk", e: "🎁", t: "Pacote do dia", s: "Três cartas grátis, todos os dias.", ok: DY.d === d, go: "daily" });
    if (ulOk("neg") && Object.keys(biz).some((k) => biz[k]))
      out.push({ k: "col", e: "💶", t: "Recolher os negócios", s: "Os negócios só guardam 12 horas de rendimento.", ok: ST.cd === d, go: "col" });
    const can = !hxLeft() || !hxLeft(true);
    out.push({ k: "go", e: "🎯", t: "Golpe", s: can ? (!hxLeft() ? "Há um golpe novo disponível esta semana." : "Podes repetir um golpe já feito.") : "Hoje a polícia anda à vossa procura.", ok: ST.hd === d || !can, go: "go", off: !can && ST.hd !== d });
    return out;
  }
  function cycUI() {
    const el = $("cycBox");
    if (!el) return;
    const L = cycSteps(),
      n = L.filter((x) => x.ok).length,
      all = n === L.length,
      got = ST.cyc === today();
    el.innerHTML = `<div class="cyc ${all ? "all" : ""}"><div class="cych"><b>🔁 O ciclo do dia</b><span>${n} de ${L.length}</span></div><div class="cycl">${L.map(
      (x, j) =>
        `<button class="cyst ${x.ok ? "ok" : ""} ${x.off ? "off" : ""}" data-cyc="${x.go}"><em>${x.ok ? (x.off ? "😴" : "✅") : x.e}</em><b>${j + 1}. ${esc(x.t)}</b><small>${esc(x.s)}</small></button>`,
    ).join("")}</div>${
      all
        ? got
          ? `<p class="cycn">🏁 Ciclo de hoje fechado. Amanhã há mais.</p>`
          : `<button class="hgo cycb" data-cycb>🎁 Fechar o ciclo: +1 pacote</button>`
        : `<p class="cycn">Fecha os ${L.length} passos e ganhas um pacote extra.</p>`
    }</div>`;
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (t.closest("[data-cycb]")) {
      if (ST.cyc === today() || !cycSteps().every((x) => x.ok)) return;
      ST.cyc = today();
      ST.cycN = (ST.cycN || 0) + 1;
      PB.n++;
      sxAdd(150, "cyc");
      save();
      hud();
      cycUI();
      pbUI();
      sfx("Rara");
      toast("🎁 Ciclo do dia fechado: +1 pacote. Abre-o no topo do Início.", "ok");
      return;
    }
    const c = t.closest("[data-cyc]");
    if (!c) return;
    const k = c.dataset.cyc;
    if (k === "rot") {
      ISUB = "rotina";
      siSet("rotina");
      setTimeout(() => {
        const r = $("rotina");
        if (r) r.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    } else if (k === "daily") {
      const b = document.querySelector('[data-td="daily"]');
      if (b) b.click();
    } else if (k === "col") {
      collect();
      cycUI();
    } else if (k === "go") {
      GSUB = "golpes";
      go("golpes");
    }
  });
