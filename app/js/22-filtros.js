  /* ================= Invicta 14.3: mais filtros na coleção e favoritas ================= */
  /* Só funções: a coleção é desenhada antes de este módulo correr. O estado fica em afGet.v. */
  function afGet() {
    if (!afGet.v) {
      let v = null;
      try {
        v = JSON.parse(localStorage.getItem("invictaFiltros") || "null");
      } catch (e) {}
      v = v && typeof v === "object" ? v : {};
      afGet.v = { r: Array.isArray(v.r) ? v.r : [], k: Array.isArray(v.k) ? v.k : [], x: Array.isArray(v.x) ? v.x : [], z: typeof v.z === "string" ? v.z : "" };
    }
    return afGet.v;
  }
  function afSave() {
    try {
      localStorage.setItem("invictaFiltros", JSON.stringify(afGet()));
    } catch (e) {}
  }
  function afKind(c) {
    return c.kind || "pessoa";
  }
  function afKinds() {
    return [
      ["pessoa", "👥 Pessoas"],
      ["car", "🚗 Veículos"],
      ["gun", "🔫 Armas"],
      ["gear", "🎒 Equipamento"],
      ["food", "🍽️ Comida"],
      ["brand", "🏪 Negócios"],
      ["opc", "🏭 Operações"],
      ["cave", "🍷 Caves"],
      ["base", "🏠 Bases"],
      ["lux", "💎 Luxo"],
      ["plc", "🏛️ Lugares"],
      ["event", "🎉 Eventos"],
      ["dog", "🐕 Cães"],
      ["cat", "🐈 Gatos"],
      ["trof", "🏆 Troféus"],
      ["sec", "🔍 Segredos"],
    ];
  }
  function afRars() {
    return [
      ["Comum", "Comum"],
      ["Rara", "Rara"],
      ["Épica", "Épica"],
      ["Lendária", "Lendária"],
      ["Mítica", "Mítica"],
      ["Secreta", "Secreta"],
    ];
  }
  function afXs() {
    return [
      ["fav", "❤️ Favoritas", (c) => favHas(c.i)],
      ["dup", "🔁 Repetidas", (c) => (cnt[c.i] || 0) >= 2],
      ["troca", "🔄 Para trocar", (c) => (cnt[c.i] || 0) >= 2 && famTradable(c)],
      ["up", "⬆️ Melhoradas", (c) => !!cnt[c.i] && lvl(c) > 1],
      ["holo", "🌈 Holográficas", (c) => !!c.holo],
      ["t1", "🏆 Temporada 1", (c) => !!c.t1],
      ["natal", "🎄 Natal", (c) => c.ed === "natal"],
      ["ph", "📷 Com retrato", (c) => PH.has(c.i)],
    ];
  }
  function afZones() {
    const m = {};
    D.forEach((c) => {
      const z = znOf(c);
      if (z) m[z] = (m[z] || 0) + 1;
    });
    return Object.entries(m).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "pt"));
  }
  function afOk(c) {
    const A = afGet();
    if (A.r.length && !A.r.includes(c.r)) return false;
    if (A.k.length && !A.k.includes(afKind(c))) return false;
    if (A.z && znOf(c) !== A.z) return false;
    if (A.x.length) {
      const X = afXs();
      for (const k of A.x) {
        const f = X.find((x) => x[0] === k);
        if (f && !f[2](c)) return false;
      }
    }
    return true;
  }
  function afCount() {
    const A = afGet();
    return A.r.length + A.k.length + A.x.length + (A.z ? 1 : 0);
  }
  function afLabels() {
    const A = afGet(),
      K = afKinds(),
      X = afXs();
    return [...A.r, ...A.k.map((k) => (K.find((x) => x[0] === k) || [k, k])[1]), ...A.x.map((k) => (X.find((x) => x[0] === k) || [k, k])[1]), ...(A.z ? ["📍 " + A.z] : [])];
  }
  function afUI() {
    const A = afGet(),
      box = $("afBox"),
      on = $("afOn");
    if (box) {
      const base = D.filter((c) => inCat(c)),
        n = (f) => base.filter(f).length,
        chip = (attr, v, t, sel, c) => `<button class="afc" ${attr}="${esc(v)}" aria-pressed="${sel}">${esc(t)}${c != null ? ` <small>${c}</small>` : ""}</button>`;
      box.innerHTML = `<div class="afrow"><b>Raridade</b><div class="afcs">${afRars()
        .map(([v, t]) => chip("data-afr", v, t, A.r.includes(v), n((c) => c.r === v)))
        .join("")}</div></div><div class="afrow"><b>Tipo de carta</b><div class="afcs">${afKinds()
        .filter(([v]) => base.some((c) => afKind(c) === v))
        .map(([v, t]) => chip("data-afk", v, t, A.k.includes(v), n((c) => afKind(c) === v)))
        .join("")}</div></div><div class="afrow"><b>Mostrar só</b><div class="afcs">${afXs()
        .map(([v, t, f]) => chip("data-afx", v, t, A.x.includes(v), n(f)))
        .join("")}</div></div><div class="afrow"><b>Zona do Porto</b><select id="afZ" aria-label="Zona do Porto"><option value="">📍 Todas as zonas</option>${afZones()
        .map(([z, k]) => `<option value="${esc(z)}" ${A.z === z ? "selected" : ""}>${esc(z)} (${k})</option>`)
        .join("")}</select></div>${afCount() ? `<button class="afclr" data-afclr>✕ Limpar os ${afCount()} filtros</button>` : ""}`;
    }
    if (on) {
      const L = afLabels(),
        hid = !$("atools") || $("atools").hidden;
      on.hidden = !(L.length && hid);
      on.innerHTML = L.length && hid ? `<span>🔎 Filtros: ${L.map(esc).join(" · ")}</span><button data-afclr aria-label="Limpar os filtros">✕</button>` : "";
    }
    const sb = document.querySelector("[data-asrch]");
    if (sb) sb.textContent = afCount() + (AQ ? 1 : 0) ? `🔎 ${afCount() + (AQ ? 1 : 0)}` : "🔎";
  }
  function afToggle(key, v) {
    const A = afGet(),
      l = A[key];
    const i = l.indexOf(v);
    if (i >= 0) l.splice(i, 1);
    else l.push(v);
    afSave();
    album();
    afUI();
  }
  function afClear() {
    afGet.v = { r: [], k: [], x: [], z: "" };
    afSave();
    album();
    afUI();
  }
  /* ---------- favoritas ---------- */
  function favHas(i) {
    return !!(ST.fav && ST.fav.includes(i));
  }
  function favToggle(i) {
    ST.fav = Array.isArray(ST.fav) ? ST.fav : [];
    const k = ST.fav.indexOf(i);
    if (k >= 0) ST.fav.splice(k, 1);
    else ST.fav.push(i);
    save();
    favBtn(i);
    album();
    toast(k >= 0 ? "🤍 Tiraste das favoritas." : "❤️ Está nas favoritas. Filtra-as na Coleção, em 🔎 → Mostrar só.", "ok");
  }
  function favBtn(i) {
    const b = $("favB");
    if (b) b.textContent = favHas(i) ? "❤️ Favorita" : "🤍 Favorita";
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const r = t.closest("[data-afr]");
    if (r) return afToggle("r", r.dataset.afr);
    const k = t.closest("[data-afk]");
    if (k) return afToggle("k", k.dataset.afk);
    const x = t.closest("[data-afx]");
    if (x) return afToggle("x", x.dataset.afx);
    if (t.closest("[data-afclr]")) return afClear();
    if (t.closest("#favB")) {
      const c = $("fi") && $("fi").querySelector("[data-i]");
      if (c) favToggle(+c.dataset.i);
    }
  });
  document.addEventListener("change", (e) => {
    if (e.target.id !== "afZ") return;
    afGet().z = e.target.value;
    afSave();
    album();
    afUI();
  });
  afUI();
