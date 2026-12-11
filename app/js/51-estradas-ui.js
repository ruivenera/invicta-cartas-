  /* ================= Invicta 16.5: o mapa com estradas a sério ================= */
  /* Autoestradas, nacionais, avenidas e ruas com a hierarquia de um mapa a sério: contorno e enchimento, largura que
     cresce com a aproximação (em píxeis do ecrã, não do mapa), pontes por cima do rio, comboio e metro, manchas
     urbanas por baixo dos parques, nomes ao longo das avenidas e placas das autoestradas. Só funções aqui. */
  function rdInit() {
    if (rdInit.k) return;
    const D2 = rdData(),
      svg = $("msvg"),
      st = $("mpSt"),
      mn = $("rdMain");
    if (!svg || !st || !mn) return;
    rdInit.k = 1;
    const base = svg.querySelector(':scope > g[clip-path="url(#lc)"]');
    if (base) base.insertAdjacentHTML("afterbegin", `<path class="rdurb" d="${D2.urb}"/>`);
    const P = (cls, d) => (d ? `<path class="rdc ${cls}" d="${d}"/>` : "");
    st.innerHTML = P("rd-stc rdmin", D2.stm) + P("rd-stc", D2.stM) + P("rd-st rdmin", D2.stm) + P("rd-st", D2.stM);
    if ($("mpRd")) $("mpRd").innerHTML = "";
    mn.innerHTML =
      P("rd-railc", D2.rail) +
      P("rd-rail", D2.rail) +
      P("rd-prc", D2.pr) +
      P("rd-trc", D2.tr) +
      P("rd-mwc", D2.mw) +
      P("rd-pr", D2.pr) +
      P("rd-tr", D2.tr) +
      P("rd-mw", D2.mw) +
      P("rd-bc rd-bcrail", D2.railb) +
      P("rd-rail", D2.railb) +
      P("rd-bc rd-bcpr", D2.bpr) +
      P("rd-pr", D2.bpr) +
      P("rd-bc rd-bctr", D2.btr) +
      P("rd-tr", D2.btr) +
      P("rd-bc rd-bcmw", D2.bmw) +
      P("rd-mw", D2.bmw) +
      D2.metro.map(([n, col, d]) => `<path class="rdc rd-metro" data-l="${n}" style="stroke:${col}" d="${d}"/>`).join("");
  }
  /* nomes e placas: de tamanho fixo no ecrã, como os marcadores */
  function rdLabSVG(k) {
    const D2 = rdData(),
      z = zoom,
      out = [],
      put = [],
      /* nada por cima do nome de uma zona nem de outra etiqueta de estrada */
      free = (x, y, r) => Z.every((q) => Math.hypot(q[1] - x, q[2] - y) > 30 * k) && put.every(([a, b]) => Math.hypot(a - x, b - y) > r * k) && put.push([x, y]);
    D2.sh.forEach(([x, y, ref, cls]) => {
      if (cls === "tr" && z < 1.6) return;
      if (!free(x, y, 46)) return;
      const w = 9 + ref.length * 6.2;
      out.push(`<g class="rdsh ${cls}" transform="translate(${x} ${y}) scale(${k})"><rect x="${(-w / 2).toFixed(1)}" y="-8" width="${w.toFixed(1)}" height="16" rx="4"/><text y="4" text-anchor="middle">${ref}</text></g>`);
    });
    D2.lab.forEach(([x, y, a, n, cls]) => {
      if ((cls === "pr" && z < 3.2) || (cls === "tr" && z < 2.2) || (cls === "mw" && z < 2.2)) return;
      if (!free(x, y, 70)) return;
      out.push(`<g class="rdl rdl-${cls}" transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><text text-anchor="middle" dy="3.2">${esc(n)}</text></g>`);
    });
    return out.join("");
  }
