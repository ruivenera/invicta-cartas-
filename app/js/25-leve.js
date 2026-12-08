  /* ================= Invicta 14.7: modo leve ================= */
  /* Mede quanto tempo o telemóvel demorou a arrancar o jogo. Se for lento, liga sozinho o modo leve:
     sem desfoque por trás das barras, sem brilhos a mexer nas cartas e com menos sombras. */
  function leveGet() {
    try {
      const L = JSON.parse(localStorage.getItem("invictaLeve") || "{}");
      return { m: L.m || "auto", slow: !!L.slow, t: L.t || 0 };
    } catch (e) {
      return { m: "auto", slow: false, t: 0 };
    }
  }
  function leveSet(L) {
    try {
      localStorage.setItem("invictaLeve", JSON.stringify(L));
    } catch (e) {}
    leveApply();
  }
  function leveOn() {
    const L = leveGet();
    return L.m === "on" || (L.m !== "off" && L.slow);
  }
  function leveApply() {
    document.documentElement.classList.toggle("lite", leveOn());
    leveUI();
  }
  function leveCheck(ms) {
    const L = leveGet();
    // média suave das últimas aberturas, para um arranque lento isolado não decidir sozinho
    const t = L.t ? Math.round(L.t * 0.6 + ms * 0.4) : Math.round(ms);
    L.t = t;
    L.slow = t > 500 || (matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    leveSet(L);
  }
  function leveUI() {
    const L = leveGet(),
      on = leveOn();
    document.querySelectorAll("[data-levebox]").forEach(
      (el) =>
        (el.innerHTML = `<div class="avbox"><h3>⚡ Modo leve</h3><p>Tira os desfoques, os brilhos a mexer e algumas sombras, para o jogo correr melhor em telemóveis mais antigos. ${
          L.m === "auto" ? `Está em automático: ${on ? "este telemóvel é mais lento, por isso está <b>ligado</b>" : "este telemóvel aguenta bem, por isso está <b>desligado</b>"}.` : on ? "Está <b>ligado</b>." : "Está <b>desligado</b>."
        }</p><div class="afcs">${[
          ["auto", "🤖 Automático"],
          ["on", "⚡ Sempre ligado"],
          ["off", "✨ Sempre desligado"],
        ]
          .map(([k, n]) => `<button class="afc" data-leve="${k}" aria-pressed="${L.m === k}">${n}</button>`)
          .join("")}</div><small class="famnote">Arranque deste telemóvel: ${L.t ? (L.t / 1000).toFixed(1) + " s" : "por medir"}.</small></div>`),
    );
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-leve]");
    if (!b) return;
    const L = leveGet();
    L.m = b.dataset.leve;
    leveSet(L);
    toast(leveOn() ? "⚡ Modo leve ligado." : "✨ Modo leve desligado.", "ok");
  });
  leveUI();
