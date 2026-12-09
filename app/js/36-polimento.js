  /* ================= Invicta 15.5: rasgar o pacote com o dedo ================= */
  /* Desliza o dedo ao longo do topo da saqueta: a linha de rasgão acompanha o dedo e, a meio caminho, a saqueta abre.
     Tocar continua a funcionar. Só funções e var aqui. */
  var FT = null;
  document.addEventListener(
    "pointerdown",
    (e) => {
      const f = e.target.closest && e.target.closest("#foil");
      if (!f || f.classList.contains("torn")) return;
      const r = f.getBoundingClientRect();
      FT = { f, x0: e.clientX, w: r.width, l: r.left, moved: 0 };
      f.classList.add("tearing");
      try {
        f.setPointerCapture(e.pointerId);
      } catch (x) {}
    },
    { passive: true },
  );
  document.addEventListener(
    "pointermove",
    (e) => {
      if (!FT) return;
      const d = Math.abs(e.clientX - FT.x0),
        p = Math.min(1, d / (FT.w * 0.7));
      FT.moved = Math.max(FT.moved, d);
      FT.f.style.setProperty("--tp", p.toFixed(3));
      FT.f.style.setProperty("--tx", ((e.clientX - FT.l) / FT.w).toFixed(3));
      if (p >= 1) {
        const f = FT.f;
        FT = null;
        f.classList.remove("tearing");
        if (navigator.vibrate) navigator.vibrate(25);
        tear();
      }
    },
    { passive: true },
  );
  function ftEnd() {
    if (!FT) return;
    const f = FT.f,
      moved = FT.moved;
    FT = null;
    f.classList.remove("tearing");
    if (moved > 12) {
      /* soltou a meio: o rasgão volta ao início e o toque não conta */
      f.style.setProperty("--tp", "0");
      f.dataset.drag = "1";
      setTimeout(() => delete f.dataset.drag, 60);
    }
  }
  document.addEventListener("pointerup", ftEnd, { passive: true });
  document.addEventListener("pointercancel", ftEnd, { passive: true });
  /* um arrasto que não chegou ao fim não deve abrir o pacote como se fosse um toque */
  document.addEventListener(
    "click",
    (e) => {
      const f = e.target.closest && e.target.closest("#foil");
      if (f && f.dataset.drag) {
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    },
    true,
  );
