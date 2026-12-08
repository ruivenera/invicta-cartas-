  /* ================= Invicta 15.1: estrelas nos golpes e repetições mais difíceis ================= */
  /* Cada golpe dá até 3 estrelas: 1 por o fazer, 2 se for limpo (sem erros e sem pressa), 3 se for limpo e com pouco alerta.
     As estrelas juntas dão prémios. Repetir sempre o mesmo golpe fica mais difícil: a polícia já conhece o sítio.
     Só funções e var aqui. */
  function gsS() {
    if (!ST.gs || typeof ST.gs !== "object") ST.gs = {};
    if (!ST.gr || typeof ST.gr !== "object") ST.gr = {};
    return ST.gs;
  }
  function gsOf(g) {
    return gsS()[g.id] || (done[g.id] ? 1 : 0);
  }
  function gsTot() {
    return GO.reduce((a, g) => a + gsOf(g), 0);
  }
  function gsMil() {
    return [
      [6, "🏆 1 Pacote Dourado", () => (PB.g = (PB.g || 0) + 1)],
      [15, "🎴 3 pacotes", () => (PB.n += 3)],
      [30, "🏆 2 Pacotes Dourados", () => (PB.g = (PB.g || 0) + 2)],
      [50, "💶 20 000 € limpos", () => (euros += 20000)],
      [75, "🏆 3 Pacotes Dourados e 50 000 € limpos", () => ((PB.g = (PB.g || 0) + 3), (euros += 50000))],
    ];
  }
  function gsNext() {
    const t = gsTot();
    return gsMil().find((m) => m[0] > t) || null;
  }
  /* devolve as linhas a mostrar no fim do golpe */
  function gsWin(g, clean) {
    gsS();
    const st = 1 + (clean ? 1 : 0) + (clean && H && H.alert < 35 ? 1 : 0),
      old = gsOf(g),
      t0 = gsTot(),
      out = [];
    if (H && H.rep) {
      const L = (ST.gr[g.id] = (ST.gr[g.id] || []).filter((x) => x > Date.now() - 28 * 864e5));
      L.push(Date.now());
    }
    if (st > old) ST.gs[g.id] = st;
    out.push(`${"⭐".repeat(st)}${"☆".repeat(3 - st)} ${st === 3 ? "Golpe perfeito: 3 estrelas!" : st === 2 ? "Golpe limpo: 2 estrelas. Com menos alerta eram 3." : "1 estrela. Sem erros e sem pressa dá 2."}${st > old && old ? " Novo recorde!" : ""}`);
    const t1 = gsTot();
    gsMil().forEach(([n, txt, give]) => {
      if (t0 < n && t1 >= n && !(ST.gsm || []).includes(n)) {
        give();
        ST.gsm = (ST.gsm || []).concat(n);
        out.push(`🎉 ${n} estrelas juntas: ganhaste ${txt}!`);
      }
    });
    return out;
  }
  /* repetições: −3% por cada vez que repetiram este golpe com sucesso nas últimas 4 semanas (até −12%) */
  function repN(g) {
    gsS();
    return (ST.gr[g.id] || []).filter((x) => x > Date.now() - 28 * 864e5).length;
  }
  function repPen(g) {
    if (!g || !done[g.id]) return 0;
    return Math.min(12, 3 * repN(g));
  }
  function gsTag(g) {
    const s = gsOf(g),
      p = repPen(g);
    return `${s ? `<span class="gst" title="${s} de 3 estrelas">${"⭐".repeat(s)}${"☆".repeat(3 - s)}</span>` : ""}${p ? `<span class="gpen" title="Já repetiram este golpe ${repN(g)} vezes nas últimas 4 semanas">🔁 −${p}%</span>` : ""}`;
  }
  function gsBarUI() {
    const el = $("gsBar");
    if (!el) return;
    const t = gsTot(),
      nx = gsNext(),
      prev = gsMil()
        .filter((m) => m[0] <= t)
        .map((m) => m[0])
        .pop() || 0,
      p = nx ? Math.round(((t - prev) / (nx[0] - prev)) * 100) : 100;
    el.innerHTML = `<div class="gsb"><div><b>⭐ ${t} de ${GO.length * 3} estrelas</b><small>${nx ? `Próximo prémio aos ${nx[0]}: ${esc(nx[1])}` : "Todos os prémios ganhos!"}</small></div><div class="fpbar"><i style="width:${p}%"></i></div><small class="gsh">1 ⭐ por fazer o golpe · 2 ⭐ sem erros e sem pressa · 3 ⭐ limpo e com pouco alerta. Repetir o mesmo golpe fica 3% mais difícil de cada vez.</small></div>`;
  }
