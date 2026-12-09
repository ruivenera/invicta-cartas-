  /* ================= Invicta 15.6: a base nova ================= */
  /* A base da Família Venera como um centro de planeamento: a sala desenhada, as salas para escolher,
     o que cada uma dá agora e no próximo nível, o que é preciso para melhorar e atalhos em baixo. Só funções e var aqui. */
  var BSEL = "cmd";
  /* o que cada sala dá num nível */
  function bsFx(k, v) {
    if (!v) return [["⏳", "Ainda sem efeito: melhora para ativar."]];
    const d = Math.min(2, v);
    return {
      cmd: [["🎯", `+${v}% em todos os golpes`], ["🛡️", `+${d} de Astúcia aos defensores da base`]],
      ars: [["🔫", `+${2 * v}% nos golpes com arma na equipa`], ["🛡️", `+${d} de Músculo aos defensores`]],
      gar: [["🚗", `+${2 * v}% nos golpes com veículo`], ["🚐", `+${v} ${v === 1 ? "carrinha" : "carrinhas"} de vendas`], ["🛡️", `+${d} de Condução aos defensores`]],
      gym: [["🏋️", `Treinos ${15 * v}% mais rápidos`]],
      cof: [["🔒", `Protege ${25 * v}% do dinheiro sujo nas rusgas e nos ataques`]],
      rad: [["📡", `−${5 * v} de alerta no início de cada golpe`], ["🛡️", `+${d} de Lábia aos defensores`]],
      lab: [["🖨️", `−${2 * v}% na taxa de lavagem de todos os negócios`]],
    }[k];
  }
  function bsScene() {
    const k = BSEL,
      R = BROOM[k],
      dg = dogBase(),
      L = BS.lv || {};
    return `<svg class="bs2sc" viewBox="0 0 360 210" role="img" aria-label="Sala de planeamento da base">
<defs><linearGradient id="bswl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2c1a"/><stop offset="1" stop-color="#26160c"/></linearGradient><linearGradient id="bswn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1440"/><stop offset="1" stop-color="#3a2a6a"/></linearGradient><radialGradient id="bslp" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>
<rect width="360" height="210" fill="url(#bswl)"/>
<g stroke="#1c0f07" stroke-width="1" opacity=".35">${Array.from({ length: 9 }, (_, r) => `<path d="M0 ${r * 18 + 9}h360"/>${Array.from({ length: 10 }, (_, c) => `<path d="M${c * 40 + (r % 2) * 20} ${r * 18 + 9}v18"/>`).join("")}`).join("")}</g>
<path d="M238 26q42-30 84 0v96h-84Z" fill="url(#bswn)" stroke="#1c0f07" stroke-width="5"/><path d="M280 4v118M238 62h84" stroke="#1c0f07" stroke-width="3"/>
<path d="M240 112q40-34 80 0" stroke="#c9a15a" stroke-width="3" fill="none"/><path d="M240 104h80" stroke="#c9a15a" stroke-width="2"/>${[256, 268, 292, 304].map((x) => `<path d="M${x} ${x < 280 ? 104 : 104}v${x === 268 || x === 292 ? -14 : -8}" stroke="#c9a15a" stroke-width="1.2"/>`).join("")}
${[248, 262, 300, 312].map((x, n) => `<rect x="${x}" y="${84 + (n % 2) * 6}" width="6" height="${14 - (n % 2) * 6}" fill="#f6c453" opacity=".8"/>`).join("")}<path d="M296 74l4-10 4 10Z" fill="#c9a15a"/>
<g transform="translate(150 18)"><path d="M0 0h60v74l-30 16-30-16Z" fill="#121212" stroke="#c9a15a" stroke-width="2"/><text x="30" y="34" text-anchor="middle" font-size="20">🐺</text><text x="30" y="56" text-anchor="middle" font-family="Righteous,Inter,sans-serif" font-size="8.5" fill="#e9c46a">FAMÍLIA</text><text x="30" y="66" text-anchor="middle" font-family="Righteous,Inter,sans-serif" font-size="8.5" fill="#e9c46a">VENERA</text></g>
<g transform="translate(22 30)"><rect width="104" height="74" rx="4" fill="#c8a27a" stroke="#6b4a2a" stroke-width="3"/><path d="M10 14q20 10 34-2t50 8M14 40q30-12 50 4t30-6M20 60q24-8 40 2" stroke="#8a6a4a" stroke-width="1.4" fill="none"/>${[
      [26, 20, "#e63946"],
      [58, 34, "#e63946"],
      [80, 22, "#2a9d8f"],
      [40, 52, "#f4a261"],
      [86, 56, "#e63946"],
    ]
      .map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`)
      .join("")}<rect x="6" y="6" width="22" height="16" fill="#f1faee" transform="rotate(-6 17 14)"/><rect x="74" y="44" width="24" height="18" fill="#f1faee" transform="rotate(5 86 53)"/></g>
<rect x="0" y="150" width="360" height="60" fill="#1a0e06"/><path d="M60 140h200l12 26H48Z" fill="#6b3a1e" stroke="#2a160a" stroke-width="2"/><path d="M70 166h180v34H70Z" fill="#4a2814"/>
<g transform="translate(92 118)"><path d="M0 22l8-20h14l-6 20Z" fill="#2a2a2a"/><ellipse cx="15" cy="2" rx="14" ry="6" fill="#3a3a3a"/><ellipse cx="15" cy="30" rx="26" ry="14" fill="url(#bslp)"/></g>
<g transform="translate(176 120)"><rect width="46" height="28" rx="3" fill="#1b1f2a" stroke="#555" stroke-width="1.5"/><rect x="3" y="3" width="40" height="22" fill="#1f6f8b"/><path d="M-6 28h58l-4 6H-2Z" fill="#2a2e3a"/></g>
<rect x="280" y="150" width="56" height="34" rx="4" fill="#3d4a2a" stroke="#1c240f" stroke-width="2"/><path d="M280 162h56" stroke="#1c240f" stroke-width="2"/>
${dg ? `<g transform="translate(18 120)"><foreignObject width="70" height="84"><div xmlns="http://www.w3.org/1999/xhtml" class="bs2dog">${pic(dg)}</div></foreignObject></g>` : `<text x="44" y="182" text-anchor="middle" font-size="40">🐕</text>`}
<g transform="translate(316 38)"><circle r="22" fill="rgba(0,0,0,.55)" stroke="#ffcc4d" stroke-width="2.5"/><text y="8" text-anchor="middle" font-size="22">${R[0]}</text></g>
<text x="316" y="76" text-anchor="middle" font-size="9" font-family="Inter" font-weight="800" fill="#ffcc4d">${"★".repeat(L[k] || 0)}${"☆".repeat(3 - (L[k] || 0))}</text>
</svg>`;
  }
  function base2HTML_() {
    const L = BS.lv || {},
      tot = Object.values(L).reduce((a, v) => a + v, 0),
      ks = Object.keys(BROOM);
    if (!BROOM[BSEL]) BSEL = ks[0];
    const k = BSEL,
      R = BROOM[k],
      v = L[k] || 0,
      nx = v < 3 ? v + 1 : 0,
      need = nx >= 2 ? D.find((c) => c.kind === "base" && c.lk.room === k && c.lk.lv === nx) : null,
      has = !need || cnt[need.i],
      cost = nx ? BCOST[v] : 0,
      ok = nx && has && euros >= cost,
      dg = dogBase(),
      list = (F, cls) => `<ul class="bs2fx ${cls || ""}">${F.map(([e, t]) => `<li><em>${e}</em>${esc(t)}</li>`).join("")}</ul>`;
    return `<div class="bs2">
<div class="bs2top"><span class="bs2crest">🐺</span><div><b>Base da Família Venera</b><small>Centro de planeamento · Campanhã, Porto</small></div><span class="bs2st">⭐ ${tot}/${ks.length * 3}</span></div>
<div class="bs2mn"><span>💶 ${eur(euros)}</span><span>💵 ${eur(Math.floor(sujo))}</span><span>🛡️ Defesa +${dfBaseLv()}</span></div>
${bsScene()}
<div class="bs2rooms" role="tablist" aria-label="Salas da base">${ks
      .map((r) => {
        const lv = L[r] || 0,
          nx2 = lv < 3 ? lv + 1 : 0,
          nd = nx2 >= 2 ? D.find((c) => c.kind === "base" && c.lk.room === r && c.lk.lv === nx2) : null,
          can = nx2 && (!nd || cnt[nd.i]) && euros >= BCOST[lv];
        return `<button class="bs2r ${r === k ? "on" : ""}" data-bsroom="${r}" role="tab" aria-selected="${r === k}"><em>${BROOM[r][0]}</em><b>${esc(BROOM[r][1])}</b><small>${"★".repeat(lv)}${"☆".repeat(3 - lv)}</small>${can ? `<i class="bs2dot" aria-label="Pode melhorar"></i>` : ""}</button>`;
      })
      .join("")}</div>
<div class="bs2d">
<div class="bs2dh"><em>${R[0]}</em><div><b>${esc(R[1])}</b><small>${esc(R[2])}</small></div></div>
<div class="bs2lv"><b>Nível ${v} / 3</b><span>${"★".repeat(v)}${"☆".repeat(3 - v)}</span></div>
${list(bsFx(k, v))}
${nx ? `<h4 class="bs2nx">Próximo nível (${nx}):</h4>${list(bsFx(k, nx), "nx")}<h4 class="bs2rq">Requisitos de melhoria:</h4><div class="bs2req"><div class="${euros >= cost ? "ok" : "no"}"><em>💶</em><span>${eur(cost)} limpos</span><i>${euros >= cost ? "✅" : "❌"}</i></div>${
          need
            ? `<div class="${has ? "ok" : "no"}"><span class="bs2c">${has ? pic(need) : "🔒"}</span><span>${has ? esc(need.nm) : `Carta da sala (nível ${nx})`}<small>${has ? "" : "Sai nos pacotes"}</small></span><i>${has ? "1/1 ✅" : "0/1"}</i></div>`
            : ""
        }</div><button class="bs2up" data-bup="${k}" ${ok ? "" : "disabled"}>⬆️ Melhorar para nível ${nx}</button>` : `<p class="bs2max">✅ Esta sala está no nível máximo.</p>`}
</div>
<div class="bs2bar">
<button class="bs2b dog" data-bsgo="dog">${dg ? `<span class="bs2bi">${pic(dg)}</span><span><b>${esc(dg.nm)}</b><small>Cão de guarda · nível ${lvl(dg)}</small></span>` : `<span class="bs2bi e">🐕</span><span><b>Sem cão</b><small>Escolhe um cão de guarda</small></span>`}</button>
<button class="bs2b" data-bsgo="plan"><em>🗺️</em><b>Planeamento</b><small>Organiza os golpes</small></button>
<button class="bs2b" data-bsgo="def"><em>🛡️</em><b>Defesa da base</b><small>${dfBaseOn() ? "⚠️ Estão a atacar!" : "Reforça a segurança"}</small></button>
<button class="bs2b" data-bsgo="inv"><em>📦</em><b>Inventário</b><small>Cartas da base</small></button>
<button class="bs2b" data-bsgo="up"><em>📈</em><b>Melhorias</b><small>Evolui a base</small></button>
</div></div>`;
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t.closest) return;
    const s = t.closest("[data-bsroom]");
    if (s) {
      BSEL = s.dataset.bsroom;
      sfx("click");
      baseUI();
      const d = document.querySelector(".bs2d");
      if (d && d.getBoundingClientRect().top > innerHeight - 120) d.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const g = t.closest("[data-bsgo]");
    if (!g) return;
    const w = g.dataset.bsgo;
    if (w === "dog") {
      const el = document.querySelector("#baseBox .dogbox");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (w === "plan") {
      go("golpes");
      setTimeout(() => gsSet("plan"), 60);
    } else if (w === "def") {
      if (dfBaseOn()) dfStart("base");
      else {
        const el = document.querySelector("#baseBox .bs2def");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (w === "inv") {
      go("colecao");
    } else if (w === "up") {
      const L = BS.lv || {},
        nxt = Object.keys(BROOM).find((r) => (L[r] || 0) < 3 && euros >= BCOST[L[r] || 0]) || Object.keys(BROOM).find((r) => (L[r] || 0) < 3);
      if (nxt) BSEL = nxt;
      baseUI();
      const d = document.querySelector(".bs2d");
      if (d) d.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
