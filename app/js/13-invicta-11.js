  /* ================= Invicta 11 ================= */
  /* --- golpe semanal: a polícia anda à procura --- */
  /* golpes novos: 1 por semana; golpes repetidos: 3 por semana, com contagem à parte */
  function hxRep() {
    const now = Date.now();
    return (ST.hr || []).filter((t) => t > now - 7 * 864e5).sort((a, b) => a - b);
  }
  function hxNext(rep) {
    if (!rep) return (ST.hx || 0) + 7 * 864e5;
    const l = hxRep();
    return l.length < HXR ? 0 : l[l.length - HXR] + 7 * 864e5;
  }
  function hxLeft(rep) {
    return Math.max(0, hxNext(rep) - Date.now());
  }
  function hxShort(rep) {
    const th = Math.ceil(hxLeft(rep) / 36e5),
      d = Math.floor(th / 24),
      h = th % 24;
    return d >= 1 ? `${d} d${h && d < 3 ? ` ${h} h` : ""}` : `${Math.max(1, h)} h`;
  }
  function hxWhen(rep) {
    const t = new Date(hxNext(rep));
    return t.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long" }) + " às " + t.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
  }
  function hxCommit() {
    if (!H || H.cm) return;
    H.cm = 1;
    if (H.rep) ST.hr = hxRep().concat(Date.now());
    else ST.hx = Date.now();
    save();
  }
  function hxBlock(rep) {
    sfx("click");
    toast(
      rep
        ? `🚨 Já repetiram ${HXR} golpes esta semana e a polícia está atenta. A próxima repetição só é possível ${hxWhen(true)} (daqui a ${hxShort(true)}).`
        : `🚨 Não podem fazer um golpe novo ainda. Há muita polícia à vossa procura. O próximo golpe novo só é possível ${hxWhen()} (daqui a ${hxShort()}). Os golpes já feitos podem repetir-se ${HXR} vezes por semana.`,
    );
  }
  function hxBanner() {
    const nl = hxLeft(),
      rl = hxLeft(true),
      rn = Math.max(0, HXR - hxRep().length);
    const nw = nl ? `🚨 Golpe novo daqui a ${hxShort()}` : "🟢 Golpe novo disponível",
      rp = rl ? `🔁 Repetições daqui a ${hxShort(true)}` : `🔁 ${rn} repetiç${rn === 1 ? "ão" : "ões"} esta semana`;
    return `<div class="hxb ${nl ? "" : "ok"}"><em>${nl ? "🚨" : "🟢"}</em><div><strong>${nw} · ${rp}</strong><small>1 golpe novo por semana e até ${HXR} repetições de golpes já feitos, cada um com a sua contagem.${nl ? ` Próximo golpe novo: ${esc(hxWhen())}.` : " Escolham bem o golpe novo."}</small></div></div>`;
  }
  /* --- atualizar só o que mudou (evita saltos no ecrã) --- */
  function patchKids(a, b) {
    const an = a.childNodes,
      bn = b.childNodes;
    if (an.length !== bn.length) {
      while (a.firstChild) a.removeChild(a.firstChild);
      [...bn].forEach((n) => a.appendChild(n.cloneNode(true)));
      return;
    }
    for (let j = 0; j < bn.length; j++) {
      const x = an[j],
        y = bn[j];
      if (x.nodeType !== y.nodeType || x.nodeName !== y.nodeName) {
        a.replaceChild(y.cloneNode(true), x);
        continue;
      }
      if (x.nodeType === 3) {
        if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue;
        continue;
      }
      if (x.nodeType !== 1) continue;
      const dt = x.tagName === "DETAILS";
      for (const at of [...x.attributes]) if (!y.hasAttribute(at.name) && !(dt && at.name === "open")) x.removeAttribute(at.name);
      for (const at of [...y.attributes]) if (x.getAttribute(at.name) !== at.value && !(dt && at.name === "open")) x.setAttribute(at.name, at.value);
      patchKids(x, y);
    }
  }
  function fillLast(g) {
    if (!g) return;
    requestAnimationFrame(() => {
      const k = [...g.children].filter((x) => x.offsetParent !== null);
      if (k.length < 2) return;
      const last = k[k.length - 1],
        prev = k[k.length - 2];
      last.style.gridColumn = "";
      if (last.offsetTop > prev.offsetTop + 4 && last.offsetWidth < g.clientWidth * 0.7) last.style.gridColumn = "1 / -1";
    });
  }
  function morph(el, h) {
    if (!el || el.__h === h) return;
    if (el.__h != null && el.firstChild) {
      const t = document.createElement("template");
      t.innerHTML = h;
      patchKids(el, t.content);
    } else el.innerHTML = h;
    el.__h = h;
  }
  /* --- aparência: claro, escuro, escuro à noite ou sistema --- */
  function apDark() {
    const a = CFG.ap,
      h = new Date().getHours();
    return a === "escuro" || (a === "noite" && (h >= 20 || h < 8)) || (a === "sistema" && matchMedia("(prefers-color-scheme: dark)").matches);
  }
  function apApply() {
    const d = apDark();
    document.documentElement.dataset.theme = d ? "dark" : "light";
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", d ? "#05060a" : "#10142c");
  }
  function cfgSave() {
    try {
      localStorage.setItem("invictaCfg", JSON.stringify(CFG));
    } catch (e) {}
    save();
  }
  try {
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", apApply);
  } catch (e) {}
  setInterval(apApply, 60000);
  apApply();
  /* --- definições --- */
  function cfgUI() {
    if (!$("cfgAp")) return;
    $("cfgAp").innerHTML = APO.map(
      ([k, e, n, d]) => `<button class="cfgb ${CFG.ap === k ? "on" : ""}" data-cfgap="${k}" aria-pressed="${CFG.ap === k}"><em>${e}</em><b>${n}</b><small>${d}</small></button>`,
    ).join("");
    $("cfgApN").textContent = CS.th
      ? "Tens um tema do Estilo das cartas ligado e as cores do tema mandam. Escolhe o tema Clássico aqui em baixo para usares este fundo."
      : apDark()
        ? "Agora está escuro."
        : "Agora está claro.";
    $("cfgMap").innerHTML = [
      [false, "🗺️", "Normal", "O mapa ilustrado"],
      [true, "🛰️", "Satélite", "Vista de cima"],
    ]
      .map(([v, e, n, d]) => `<button class="cfgb ${SAT === v ? "on" : ""}" data-cfgsat="${v ? 1 : 0}" aria-pressed="${SAT === v}"><em>${e}</em><b>${n}</b><small>${d}</small></button>`)
      .join("");
    $("cfgSnd").innerHTML = [
      [true, "🔊", "Ligado"],
      [false, "🔇", "Desligado"],
    ]
      .map(([v, e, n]) => `<button class="cfgb ${sndOn === v ? "on" : ""}" data-cfgsnd="${v ? 1 : 0}" aria-pressed="${sndOn === v}"><em>${e}</em><b>${n}</b></button>`)
      .join("");
    const fp = fpList(),
      fd = fp.filter((x) => x[3]()).length;
    $("cfgFpN").textContent = FP.done ? "🧭 Primeiros passos concluídos." : `🧭 Primeiros passos: ${fd} de ${fp.length}. Prémio no fim: 1 Pacote Dourado e 2 000 €.`;
    $("cfgV").textContent = `Invicta ${APPV} · Temporada 1 · ${D.length} cartas`;
    diagUI();
    cfgBkUI();
  }
  function cfgBkUI() {
    if (!$("bkCodeT")) return;
    const ok = BK && BK.code;
    $("bkCodeT").textContent = ok ? bkFmt(BK.code) : "Ainda sem código";
    const d = BK && BK.t ? new Date(BK.t) : null;
    $("bkSt").innerHTML = bkBusy
      ? "⏳ A guardar a cópia…"
      : bkErr
        ? `⚠️ ${esc(bkErr)}${/workers\.dev$/.test(location.hostname) ? "" : " Abre a app Invicta pelo ícone do ecrã principal para usares a cópia na nuvem."}`
        : d
          ? `✅ Última cópia: ${d.toLocaleDateString("pt-PT", { day: "numeric", month: "short" })} às ${d.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })}${BK.auto ? " · 🔁 guarda sozinha de 10 em 10 minutos" : ""}`
          : "Ainda não guardaste nenhuma cópia.";
    $("bkSt").className = "bkst " + (bkErr ? "neg" : d ? "pos" : "");
    $("bkAuto").textContent = BK && BK.auto ? "🔁 Automática: ligada" : "🔁 Automática: desligada";
    $("bkAuto").setAttribute("aria-pressed", !!(BK && BK.auto));
    if ($("cfgDot")) $("cfgDot").hidden = !!(BK && BK.seen);
  }
  function bkFoundUI(msg, cls) {
    const el = $("bkFound");
    if (!el) return;
    if (msg) {
      el.innerHTML = `<p class="bkst ${cls || ""}">${msg}</p>`;
      return;
    }
    const j = bkFound && bkFound.j;
    if (!j) {
      el.innerHTML = "";
      return;
    }
    const d = new Date(j.t),
      m = j.sum || {};
    el.innerHTML = `<div class="bkprev"><strong>${bkFound.prev ? "⏪ Cópia anterior" : "☁️ Cópia encontrada"}</strong><small>${d.toLocaleDateString("pt-PT", { weekday: "short", day: "numeric", month: "short" })} às ${d.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })}</small><p>${m.n != null ? `🎴 ${m.n} de ${m.tot} cartas · 💶 ${eur(m.e || 0)} · 🎯 ${m.g || 0} golpes · 🏪 ${m.b || 0} negócios` : ""}</p><div class="bkrow"><button class="bkgo ${bkFound.arm ? "arm" : ""}" data-bk="restore">${bkFound.arm ? "⚠️ Toca outra vez para substituir" : "📥 Repor esta cópia"}</button>${bkFound.prev ? "" : `<button class="bkb" data-bk="prev">⏪ Ver a cópia anterior</button>`}</div></div>`;
  }
  async function bkLook(prev) {
    const code = bkClean(($("bkCode") || {}).value || (bkFound && bkFound.code) || "");
    if (code.length !== 12) {
      bkFoundUI("O código tem 12 letras e números, como ABCD-EFGH-JK23.", "neg");
      return;
    }
    bkFoundUI("🔎 A procurar…");
    let r, j;
    try {
      r = await fetch(BKAPI + "/api/backup/" + code + (prev ? "?prev=1" : ""), { cache: "no-store" });
      j = await r.json();
    } catch (e) {
      bkFoundUI(`⚠️ Sem ligação ao servidor da cópia.${/workers\.dev$/.test(location.hostname) ? "" : " Abre a app Invicta pelo ícone do ecrã principal."}`, "neg");
      return;
    }
    if (!r.ok || !j || !j.data) {
      bkFoundUI("❌ " + esc((j && j.err) || "Não há nenhuma cópia com este código."), "neg");
      return;
    }
    bkFound = { code, prev: !!prev, j, arm: false };
    bkFoundUI();
  }
  async function bkRestore() {
    if (!bkFound || !bkFound.j) return;
    if (!bkFound.arm) {
      bkFound.arm = true;
      bkFoundUI();
      return;
    }
    const { code, j } = bkFound;
    bkFoundUI("⏳ A repor…");
    let fotos = null;
    try {
      const r = await fetch(BKAPI + "/api/backup/" + code + "/fotos", { cache: "no-store" });
      if (r.ok) fotos = (await r.json()).f || null;
    } catch (e) {}
    try {
      const ks = [];
      for (let k = 0; k < localStorage.length; k++) {
        const x = localStorage.key(k);
        if (x && x.startsWith("invicta") && x !== "invictaWx") ks.push(x);
      }
      ks.forEach((x) => localStorage.removeItem(x));
      Object.entries(j.data).forEach(([k, v]) => {
        if (k.startsWith("invicta") && k !== "invictaBk" && typeof v === "string") localStorage.setItem(k, v);
      });
      localStorage.setItem("invictaBk", JSON.stringify({ code, t: j.t, auto: true, seen: true, fs: "" }));
    } catch (e) {
      bkFoundUI("❌ Não foi possível guardar neste aparelho.", "neg");
      return;
    }
    if (fotos && db) {
      try {
        await tx("readwrite", (st) => st.clear());
        for (const [k, u] of Object.entries(fotos)) {
          if (!u) continue;
          const b = await (await fetch(u)).blob();
          await tx("readwrite", (st) => st.put(b, +k));
        }
      } catch (e) {}
    }
    bkFoundUI("✅ Cópia reposta. A abrir…", "pos");
    setTimeout(() => location.reload(), 800);
  }
  /* --- primeiros passos --- */
  function fpList() {
    return [
      ["pack", "🎁", "Recolhe o pacote diário", () => !!DY.d, () => go("inicio")],
      ["rol", "🎰", "Joga a roleta da entrada", () => !!IN.d, () => go("inicio")],
      ["view", "🔎", "Abre uma carta tua no álbum", () => !!FP.ok.view, () => (go("colecao"), cmSet("album"))],
      ["rot", "⚡", "Ganha um pacote na Rotina", () => (PB.tot || 0) > 0, () => (go("inicio"), siSet("rotina"))],
      ["heist", "🎯", "Faz o primeiro golpe", () => (ST.att || 0) > 0, () => (go("golpes"), gsSet("golpes"))],
      ["biz", "🏪", "Tem o primeiro negócio", () => Object.keys(biz).length > 0, () => (go("negocios"), negSet(mbDue() ? "meus" : "venda")), "neg"],
      ["eq", "🎒", "Equipa uma pessoa no plano", () => Object.values(EQ).some((e) => e && Object.values(e).some((v) => v != null)), () => (go("golpes"), gsSet("plan")), "plan"],
      ["tm", "⭐", "Guarda uma equipa", () => TM.some(Boolean), () => (go("golpes"), gsSet("equipa")), "plan"],
      ["gym", "🏋️", "Treina alguém no ginásio", () => (ST.gym || 0) > 0 || GY.s.some(Boolean), () => (go("golpes"), gsSet("gym")), "gym"],
      ["base", "🏠", "Melhora uma sala da base", () => Object.values(BS.lv || {}).some((v) => v > 0), () => (go("mapa"), msSet("base")), "base"],
      ["com", "💬", "Espreita a Comunidade", () => !!FP.ok.com, () => (go("colecao"), cmSet("com")), "com"],
      ["bk", "☁️", "Guarda a cópia na nuvem", () => !!(BK && BK.t), () => (go("inicio"), siSet("cfg"))],
    ];
  }
  function fpUI(open) {
    const el = $("fpBox");
    if (!el) return;
    if (FP.done && !open && !FP.show) {
      el.innerHTML = "";
      return;
    }
    const l = fpList(),
      n = l.filter((x) => x[3]()).length,
      all = n === l.length;
    el.innerHTML = `<details class="fpd" ${open || n === 0 || all ? "open" : ""}><summary><span>🧭 Primeiros passos</span><b>${n}/${l.length}</b><span class="fpbar"><i style="width:${Math.round((n / l.length) * 100)}%"></i></span></summary><ol class="fpl">${l
      .map(([k, e, t, ok, , uk]) => {
        const d = ok();
        if (!d && uk && !ulOk(uk)) return `<li class="lk"><em>🔒</em><span>${t}<small>${esc(ulDef()[uk].how)}</small></span></li>`;
        return `<li class="${d ? "ok" : ""}"><em>${d ? "✅" : e}</em><span>${t}</span>${d ? "" : `<button class="bb" data-fpgo="${k}">Ir</button>`}</li>`;
      })
      .join("")}</ol>${
      FP.done
        ? `<p class="fpn">🏁 Prémio recebido. Bom jogo!</p><button class="bb" data-fphide>Esconder</button>`
        : all
          ? `<button class="hgo" data-fpclaim>🎁 Receber o prémio: 1 Pacote Dourado e 2 000 €</button>`
          : `<p class="fpn">Ao completares tudo, ganhas 1 Pacote Dourado e 2 000 €.</p>`
    }</details>`;
  }
  /* --- negócio do mês (dia 21) --- */
  function mbDue() {
    if (!MB.first) return "first";
    const d = new Date();
    return d.getDate() >= 21 && MB.last !== ymOf(d) ? ymOf(d) : "";
  }
  function mbNext() {
    const d = new Date(),
      n = d.getDate() >= 21 || MB.last === ymOf(d) ? new Date(d.getFullYear(), d.getMonth() + 1, 21) : new Date(d.getFullYear(), d.getMonth(), 21);
    return n.toLocaleDateString("pt-PT", { day: "numeric", month: "long" });
  }
  function mbOffer() {
    const due = mbDue();
    if (!due) return [];
    const free = BIZ.filter((c) => !biz[c.i]);
    if (MB.om !== due) MB.of = [];
    MB.of = (MB.of || []).filter((i) => !biz[i] && D[i]);
    const w = (c) => {
      const p = c.bz.price;
      return p <= 5000 ? 6 : p <= 9000 ? 4 : p <= 18000 ? 2 : p <= 35000 ? 0.6 : 0.25;
    };
    while (MB.of.length < 3) {
      const pool = free.filter((c) => !MB.of.includes(c.i));
      if (!pool.length) break;
      let t = pool.reduce((a, c) => a + w(c), 0) * Math.random();
      let pick = pool[pool.length - 1];
      for (const c of pool) {
        t -= w(c);
        if (t <= 0) {
          pick = c;
          break;
        }
      }
      MB.of.push(pick.i);
    }
    if (MB.om !== due || MB.of.join() !== (mbOffer.k || "")) {
      MB.om = due;
      mbOffer.k = MB.of.join();
      save();
    }
    return MB.of.map((i) => D[i]);
  }
  function mbClaim(i) {
    const due = mbDue();
    if (!due || !(MB.of || []).includes(i) || biz[i]) return;
    const c = D[i];
    if (!cnt[i]) cnt[i] = 1;
    biz[i] = Date.now();
    if (due === "first") MB.first = true;
    else MB.last = due;
    MB.of = [];
    MB.om = "";
    save();
    hud();
    album();
    zone();
    ach();
    negSet("meus");
    sfx("Lendária");
    toast(`🎁 ${c.nm} é teu! Já está a render ${eur(bInc(c))}/h. O próximo negócio grátis chega a ${mbNext()}.`, "ok");
  }
  function mbBox() {
    const of = mbOffer();
    if (!of.length)
      return `<div class="mbx off"><em>🗓️</em><div><strong>Negócio do mês</strong><small>No dia 21 de cada mês escolhes um negócio grátis. O próximo chega a ${mbNext()}.</small></div></div>`;
    return `<div class="mbx"><div class="mbh"><em>🎁</em><div><strong>${MB.first ? "Negócio do mês" : "Negócio de boas-vindas"}</strong><small>Escolhe 1 de 3. Fica teu de graça e começa logo a render.</small></div></div><div class="mbg">${of
      .map(
        (c) =>
          `<button class="mbo" data-mbc="${c.i}"><span class="bico" style="--bc:${c.lk.col}">${c.lk.em}</span><b>${esc(c.nm)}</b><small>📍 ${esc(c.pl)} · ${esc(c.r)}</small><span class="mbi">${eur(bInc(c))}/h</span><small>Vale ${eur(c.bz.price)}${hasCave(c) ? " · 🕳️ com cave" : ""}</small></button>`,
      )
      .join("")}</div></div>`;
  }
  /* --- coleção: álbum e comunidade --- */
  function cmSet(s) {
    CMSUB = ulSub("cm", s) ? s || "album" : "album";
    document.querySelectorAll("[data-cm]").forEach((el) => el.classList.toggle("subhide", el.dataset.cm !== CMSUB));
    document.querySelectorAll("[data-cms]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cms === CMSUB ? "true" : "false"));
    if (CMSUB === "album" && album.dirty) album();
    if (CMSUB === "bairros") znUI();
    if (CMSUB === "com") {
      if (!FP.ok.com) {
        FP.ok.com = 1;
        save();
      }
      FP.cd = today();
      save();
      comUI();
    }
    comDot();
  }
  function comDot() {
    const d = $("comDot");
    if (d) d.hidden = FP.cd === today() || comPeople().length < 2;
  }
  function comPeople() {
    return D.filter((c) => !c.kind && cnt[c.i]);
  }
  function comKind(c) {
    if (c.f === "V") return "venera";
    if (c.f === "L") return "lei";
    if (c.f === "R") return "corvo";
    if (c.f === "S") return "heroi";
    if (c.f === "H") return "estrela";
    return THF.test(c.role) ? "ladrao" : "inocente";
  }
  function comUI() {
    const el = $("comBox");
    if (!el) return;
    const P = comPeople(),
      R = seedRand(today() + "comunidade" + P.length),
      pick = (l) => l[Math.floor(R() * l.length)],
      by = (k) => P.filter((c) => comKind(c) === k),
      hoods = ["B", "Fz", "M", "G", "C", "A", "N", "U"].filter((k) => F[k]);
    let h = `<div class="vbh">${hoods
      .map((k) => {
        const t = D.filter((c) => c.f === k && !c.kind),
          n = t.filter((c) => cnt[c.i]).length,
          r = t.length ? n / t.length : 0,
          v = VIBE.filter((x) => r >= x[0]).pop();
        return `<div class="vb"><b>${F[k].e} ${esc(F[k].n)}</b><small>${v[1]} ${v[2]} · ${n}/${t.length}</small><i><s style="width:${Math.round(r * 100)}%"></s></i></div>`;
      })
      .join("")}</div>`;
    if (P.length < 2) {
      el.innerHTML = h + `<p class="rvcalm">O bairro ainda está calado. Junta pelo menos duas pessoas e começam as conversas.</p>`;
      return;
    }
    const sp = (c) => SPC[spOf(c)] || ["⭐", "Faz-tudo"],
      top = (c) => {
        const e = est(c);
        let k = 0;
        e.forEach((v, j) => {
          if (v > e[k]) k = j;
        });
        return [STN[k], e[k]];
      },
      dn = GO.filter((g) => done[g.id]),
      nx = GO.find((g, k) => unlocked(k) && !done[g.id]),
      gname = () => (dn.length ? pick(dn) : nx || GO[0]).n,
      ruiW = P.find((c) => c.nm === "Rui Venera"),
      wadW = P.find((c) => c.nm === "Wadilla Amorim"),
      boss = wadW && ruiW ? pick([ruiW, wadW]) : wadW || ruiW || by("venera")[0],
      T = [];
    const inn = by("inocente").concat(by("estrela")),
      thf = by("ladrao").concat(by("corvo").length ? [] : []),
      lei = by("lei"),
      cor = by("corvo");
    const two = (l) => {
      const a = pick(l);
      let b = pick(l);
      for (let k = 0; k < 5 && b === a; k++) b = pick(l);
      return b === a ? null : [a, b];
    };
    // boatos dos inocentes
    if (inn.length >= 2)
      for (let k = 0; k < Math.min(3, 1 + Math.floor(inn.length / 12)); k++) {
        const pr = two(inn);
        if (!pr) break;
        const [a, b] = pr,
          g = gname(),
          L = [
            [
              [a, `Ouviste falar do golpe «${g}»? Dizem que foi a Dupla Venera.`],
              [b, ["Eu estava lá perto. Só vi um carro a fugir e alguém a sorrir.", "Dizem tanta coisa… Eu cá não vi nada. E se vi, já me esqueci.", "Se foram eles, foi bem feito. Nem um vidro partido."][k % 3]],
            ],
            [
              [a, pick(["Anda tanta polícia na rua esta semana. Aconteceu alguma coisa?", "Hoje vi a Inspetora Helena a fazer perguntas a toda a gente."])],
              [b, `Dizem que é por causa do golpe «${g}». Eu não sei de nada, só sou ${a === b ? "" : esc(b.role.toLowerCase())}.`],
              [a, "Pois. Ninguém sabe de nada. Como sempre."],
            ],
            [
              [a, pick(["O meu primo jura que viu o Rui Venera a comprar natas na Baixa.", "Dizem que a Wadilla Amorim entra em qualquer banco como se fosse a dona."])],
              [b, pick(["Natas? Esse homem abre cofres com o olhar, não precisa de natas.", "E sai de lá com a mesma calma. Dizem que são namorados, aqueles dois.", "Contigo é sempre «um primo». Desconfio."])],
            ],
          ];
        T.push({ t: "💬 Boato", l: L[(k + Math.floor(R() * 3)) % L.length] });
      }
    // candidaturas dos ladrões
    thf
      .slice()
      .sort(() => R() - 0.5)
      .slice(0, Math.min(3, 1 + Math.floor(thf.length / 4)))
      .forEach((c) => {
        const [sn, sv] = top(c),
          [se, sl] = sp(c),
          o = thf.filter((x) => x !== c),
          r2 = o.length ? pick(o) : null,
          l = [[c, pick([`Tenho ${sv} de ${sn} e sou ${se} ${sl}. Se a Dupla Venera precisar de alguém para o próximo golpe, é só ligar.`, `Já viram a minha ficha? ${sn}: ${sv}. ${se} ${sl}. A equipa Venera fica a ganhar comigo.`, `Ouvi dizer que a equipa Venera vai precisar de mais gente. ${sv} de ${sn}, ${sl.toLowerCase()} de primeira. Estou disponível.`])]];
        if (r2) {
          const [sn2, sv2] = top(r2);
          l.push([r2, sv2 >= sv ? `${sv}? Eu tenho ${sv2} de ${sn2} e não ando a gabar-me no grupo.` : `Calma. Eu só tenho ${sv2} de ${sn2}, mas nunca falhei uma fuga.`]);
        }
        if (boss) l.push([boss, pick(["Vamos ver no próximo plano. Quem treinar no ginásio tem lugar garantido.", "Mostrem o que valem. A equipa escolhe-se na sala de planeamento.", "Gosto da atitude. Falamos depois do golpe da semana."])]);
        T.push({ t: "🙋 Candidatura à equipa Venera", l, c: c.i });
      });
    // a polícia desconfia
    if (lei.length >= 2) {
      const [a, b] = two(lei) || [lei[0], lei[1]];
      T.push({
        t: "🚓 Conversa de esquadra",
        l: [
          [a, dn.length ? `A Dupla Venera já tem ${dn.length} golpe${dn.length > 1 ? "s" : ""} no currículo. Um dia escorregam.` : "Esta cidade anda calma demais. Não gosto."],
          [b, pick(["Tenho uma pista nova. Só preciso de um mandado.", "Escorregam, escorregam. Mas aqueles dois nunca deixam rasto.", "Mais um café e vamos ver as câmaras outra vez."])],
        ],
      });
    }
    // os Corvos
    if (cor.length) {
      const a = pick(cor);
      T.push({ t: "🐦‍⬛ Os Corvos", l: [[a, pick(["Os Venera têm sorte. Isso acaba.", "Esta semana há visita a um negócio deles. Avisem quem tiverem de avisar.", "Um dia a Invicta é nossa."])]].concat(boss ? [[boss, pick(["Sonha.", "Estamos à vossa espera.", "Tragam o guarda-chuva. Vai chover."])]] : []) });
    }
    // a dupla
    if (ruiW && wadW)
      T.push({
        t: "💛 A Dupla Venera",
        l: pick([
          [
            [wadW, "Já viste o tamanho do cofre do Banco Central?"],
            [ruiW, "Já. Contigo ao lado, abre-se sozinho."],
          ],
          [
            [ruiW, "Jantar na Ribeira hoje? Sem golpes, só nós."],
            [wadW, "Só nós. E talvez uma vista de olhos ao banco da esquina."],
          ],
          [
            [wadW, "A equipa está a crescer. Estou orgulhosa de nós."],
            [ruiW, "A melhor dupla da Invicta. E a mais bonita."],
          ],
        ]),
      });
    // vida do bairro
    if (inn.length >= 3) {
      const [a, b] = two(inn) || [inn[0], inn[1]];
      T.push({
        t: "☕ Vida do bairro",
        l: [
          [a, pick(["Alguém viu o meu gato? Desapareceu desde o último golpe.", "Hoje o café está mais caro. A culpa deve ser dos turistas.", "Vem aí chuva. O Porto é assim.", "Amanhã há francesinha lá em casa. Quem vem?"])],
          [b, pick(["Está no telhado do vizinho, como sempre.", "Tudo sobe menos os ordenados.", "Chuva no Porto? Que novidade.", "Eu levo a sobremesa."])],
        ],
      });
    }
    let mt = 7 * 60 + 40;
    const tm = () => {
      mt = Math.min(23 * 60 + 50, mt + 25 + Math.floor(R() * 70));
      return `${String(Math.floor(mt / 60)).padStart(2, "0")}:${String(mt % 60).padStart(2, "0")}`;
    };
    for (let k = T.length - 1; k > 0; k--) {
      const j = Math.floor(R() * (k + 1));
      [T[k], T[j]] = [T[j], T[k]];
    }
    h += `<h3 class="hq">💬 Conversas de hoje <span class="cnt">${T.length}</span></h3><div class="cmt">${T.map(
      (x, k) =>
        `<article class="cth"><header><b>${x.t}</b><small>${tm(k)}</small></header>${x.l
          .map(([c, m]) => `<div class="cmsg ${comKind(c)}"><button class="cav" data-cv="${c.i}" aria-label="${esc(c.nm)}">${pic(c)}</button><div><b>${esc(c.nm)}</b><p>${esc(m)}</p></div></div>`)
          .join("")}${x.c != null ? `<button class="bb cvb" data-cv="${x.c}">🔎 Ver a ficha</button>` : ""}</article>`,
    ).join("")}</div><p class="hbase">Há mais conversas à medida que juntas pessoas. Mudam todos os dias.</p>`;
    el.innerHTML = h;
  }
  /* --- pó de cartas --- */
  function dust() {
    let v = 0,
      n = 0;
    D.forEach((c) => {
      const k = cnt[c.i] || 0;
      if (k > 1 && PODUST[c.r]) {
        v += (k - 1) * PODUST[c.r];
        n += k - 1;
        cnt[c.i] = 1;
      }
    });
    PO += v;
    save();
    hud();
    album();
    zone();
    golpes();
    ach();
    note(n ? `Desfizeste ${n} repetida${n > 1 ? "s" : ""} em ✨ ${v} de pó. Tens ${PO} de pó.` : "Não tens cartas repetidas para desfazer.");
  }
  /* --- limites de compra --- */
  function limDay() {
    if (LIM.g !== today()) {
      LIM.g = today();
      LIM.gn = 0;
    }
    if (LIM.l !== wkKey()) {
      LIM.l = wkKey();
      LIM.ln = 0;
    }
  }
  /* --- ginásio: cada treino na mesma estatística custa mais --- */
  /* --- Rotina: hábitos, sequência e semana --- */
  function rtWeek() {
    const d = new Date(),
      w = (d.getDay() + 6) % 7,
      out = [];
    for (let k = 0; k < 7; k++) {
      const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() - w + k),
        key = dkey(x),
        n = (PB.log || []).filter((l) => dkey(new Date(l.t)) === key).length;
      out.push({ d: ["S", "T", "Q", "Q", "S", "S", "D"][k], n, fut: k > w, today: k === w, key });
    }
    return out;
  }
  function rtExtra() {
    const st = PB.st && PB.st.s && (PB.st.d === today() || PB.st.d === yest()) ? PB.st.s : 0,
      nx = STRK.find((x) => x[0] > st) || [st + 30, "🌟", "Pacote Lendário grátis"],
      pv = STRK.filter((x) => x[0] <= st).pop(),
      base = pv ? pv[0] : 0,
      wk = rtWeek(),
      good = wk.filter((x) => x.n >= 2).length,
      wkDone = PB.wk === wkKey(),
      mins = (PB.log || []).filter((l) => dkey(new Date(l.t)) === today()).reduce((a, l) => a + (l.m || 0), 0);
    return `<div class="rtx">
      <div class="rtc"><h3>🔥 Sequência: ${st} dia${st === 1 ? "" : "s"}</h3><div class="fpbar"><i style="width:${Math.round(((st - base) / (nx[0] - base)) * 100)}%"></i></div><small>Próximo prémio aos ${nx[0]} dias: ${nx[1]} ${nx[2]}.${PB.fz && PB.fz.w === wkKey() ? " 🧊 Dia de descanso desta semana já usado." : " 🧊 Se falhares um dia, o descanso da semana guarda a sequência."}</small></div>
      <div class="rtc"><h3>📅 Semana produtiva: ${good}/5</h3><div class="rtw">${wk.map((x) => `<span class="${x.n >= 2 ? "ok" : x.n ? "half" : ""} ${x.today ? "tdy" : ""} ${x.fut ? "fut" : ""}"><b>${x.d}</b><i>${x.n || ""}</i></span>`).join("")}</div><small>${wkDone ? "✅ Baú da semana recebido: 1 Pacote Dourado e 1 500 €." : "5 dias com 2 ou mais atividades dão 1 Pacote Dourado e 1 500 €."}</small></div>
      <div class="rtc"><h3>⏱️ Hoje: ${mins} min</h3><small>As sessões com cronómetro dão ✨ 10 de pó extra. A primeira atividade antes das 9h dá 🌅 300 € de madrugador.</small>${(PB.lg || 0) > 0 ? `<button class="hgo" data-rtlg>🌟 Abrir Pacote Lendário (${PB.lg})</button>` : ""}</div>
    </div>`;
  }
  function rtCustom() {
    const cu = PB.cu || [];
    return `<div class="rcu"><h3 class="hq">🧩 Os meus hábitos</h3><p class="hbase">Junta até 4 hábitos teus (por exemplo, o curso, a skincare ou o inglês). Contam como as outras atividades.</p>${cu.length < 4 ? `<div class="rcf"><input id="rcE" maxlength="2" placeholder="⭐" aria-label="Emoji"><input id="rcN" maxlength="24" placeholder="Nome do hábito" aria-label="Nome do hábito"><select id="rcM" aria-label="Minutos"><option value="0">Sem cronómetro</option><option value="15">15 min</option><option value="20">20 min</option><option value="25">25 min</option><option value="30" selected>30 min</option><option value="45">45 min</option><option value="60">60 min</option></select><button class="bb buy" data-rcadd>➕ Juntar</button></div>` : ""}${cu.length ? `<div class="rcl">${cu.map((a) => `<span>${esc(a.e)} ${esc(a.n)}${a.min ? ` · ${a.min} min` : ""}<button data-rcdel="${a.k}" aria-label="Apagar ${esc(a.n)}">✕</button></span>`).join("")}</div>` : ""}</div>`;
  }
  function rtCheer(a) {
    const P = comPeople().filter((c) => c.f === "V" || c.f === "B" || c.f === "U");
    const c = P.length ? P[Math.floor(Math.random() * P.length)] : null;
    if (!c) return "";
    const L = [
      "Boa! Um dia produtivo vale mais do que um cofre aberto.",
      `${a.n}? Assim é que se faz. A equipa Venera quer gente assim.`,
      "Continua. Cada pacote destes vem de trabalho a sério.",
      "Grande! Amanhã há mais.",
      "Isto sim, é um golpe bem dado: no tempo perdido.",
    ];
    return `<div class="rcheer"><span class="cav">${pic(c)}</span><div><b>${esc(c.nm)}</b><p>${esc(L[Math.floor(Math.random() * L.length)])}</p></div></div>`;
  }
  function rtAfter(timed) {
    const extra = [];
    if (timed) {
      PO += 10;
      extra.push("✨ +10 de pó pela sessão com cronómetro");
    }
    if (PB.day.n === 1 && new Date().getHours() < 9) {
      euros += 300;
      extra.push("🌅 +300 € de madrugador");
    }
    const wk = rtWeek();
    if (PB.wk !== wkKey() && wk.filter((x) => x.n >= 2).length >= 5) {
      PB.wk = wkKey();
      PB.g++;
      euros += 1500;
      extra.push("📅 Semana produtiva: Pacote Dourado e 1 500 €");
    }
    return extra;
  }
  /* --- eventos --- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    const cs = t.closest("[data-cms]");
    if (cs) {
      cmSet(cs.dataset.cms);
      sfx("click");
      return;
    }
    const cv = t.closest("[data-cv]");
    if (cv) {
      view(+cv.dataset.cv);
      return;
    }
    const mb = t.closest("[data-mbc]");
    if (mb) {
      mbClaim(+mb.dataset.mbc);
      return;
    }
    const ap = t.closest("[data-cfgap]");
    if (ap) {
      CFG.ap = ap.dataset.cfgap;
      cfgSave();
      apApply();
      cfgUI();
      sfx("click");
      return;
    }
    const sa = t.closest("[data-cfgsat]");
    if (sa) {
      satSet(sa.dataset.cfgsat === "1");
      cfgUI();
      sfx("click");
      return;
    }
    const sn = t.closest("[data-cfgsnd]");
    if (sn) {
      sndOn = sn.dataset.cfgsnd === "1";
      try {
        localStorage.setItem("invictaSom", sndOn ? "1" : "0");
      } catch (e2) {}
      sndBtn();
      cfgUI();
      if (sndOn) sfx("coin");
      return;
    }
    const co = t.closest("[data-cfgo]");
    if (co) {
      const k = co.dataset.cfgo;
      if (k === "fp") {
        FP.show = 1;
        siSet("hoje");
        fpUI(true);
        setTimeout(() => $("fpBox").scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      } else if (k === "guia") siSet("historia");
      else if (k === "est") {
        siSet("cfg");
        setTimeout(() => $("estCfg").scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      }
      else {
        wStep = 0;
        welcome();
        $("dWelcome").showModal();
      }
      return;
    }
    const bk = t.closest("[data-bk]");
    if (bk) {
      const k = bk.dataset.bk;
      if (k === "copy") {
        bkEnsure();
        const v = bkFmt(BK.code);
        (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject())
          .then(() => toast("📋 Código copiado. Guarda-o nas Notas.", "ok"))
          .catch(() => toast("O teu código: " + v));
        BK.seen = true;
        bkStore();
        cfgBkUI();
      } else if (k === "save") {
        BK = bkEnsure();
        BK.seen = true;
        bkStore();
        cfgBkUI();
        bkPush(true).then((ok) => {
          cfgBkUI();
          if (ok) toast("☁️ Cópia guardada na nuvem.", "ok");
        });
        cfgBkUI();
      } else if (k === "auto") {
        bkEnsure();
        BK.auto = !BK.auto;
        bkStore();
        cfgBkUI();
      } else if (k === "look") bkLook(false);
      else if (k === "prev") bkLook(true);
      else if (k === "restore") bkRestore();
      return;
    }
    const fg = t.closest("[data-fpgo]");
    if (fg) {
      const x = fpList().find((y) => y[0] === fg.dataset.fpgo);
      if (x) x[4]();
      return;
    }
    if (t.closest("[data-fpclaim]")) {
      if (FP.done || !fpList().every((x) => x[3]())) return;
      FP.done = true;
      PB.g++;
      euros += 2000;
      save();
      hud();
      pbUI();
      fpUI(true);
      sfx("Lendária");
      toast("🏁 Primeiros passos concluídos! +1 Pacote Dourado e 2 000 €.", "ok");
      return;
    }
    if (t.closest("[data-fphide]")) {
      FP.show = 0;
      fpUI();
      return;
    }
    if (t.closest("[data-rtlg]")) {
      if (!(PB.lg > 0)) return;
      PB.lg--;
      save();
      openPack("legend");
      rotGrid();
      return;
    }
    if (t.closest("[data-rcadd]")) {
      const n = ($("rcN").value || "").trim(),
        em = ($("rcE").value || "").trim() || "⭐",
        m = +$("rcM").value || 0;
      if (n.length < 2) {
        toast("Escreve o nome do hábito.");
        return;
      }
      PB.cu = PB.cu || [];
      if (PB.cu.length >= 4) return;
      PB.cu.push({ k: "cu" + Date.now().toString(36), e: [...em].slice(0, 2).join(""), n, s: n.toLowerCase(), d: m ? `${m} minutos de ${n.toLowerCase()}` : n, min: m, ph: `O que fizeste em «${n}»?` });
      save();
      rotGrid();
      sfx("click");
      return;
    }
    const rd = t.closest("[data-rcdel]");
    if (rd) {
      if (PB.tm && PB.tm.k === rd.dataset.rcdel) return toast("Esse hábito tem uma sessão a decorrer.");
      PB.cu = (PB.cu || []).filter((a) => a.k !== rd.dataset.rcdel);
      save();
      rotGrid();
      return;
    }
  });
  $("cfgBtn").addEventListener("click", () => {
    go("inicio");
    siSet("cfg");
    window.scrollTo(0, 0);
  });
  $("dustBtn").addEventListener("click", dust);
  {
    const ci = $("bkCode");
    if (ci)
      ci.addEventListener("input", () => {
        const v = bkClean(ci.value).slice(0, 12);
        ci.value = bkFmt(v);
        if (bkFound && bkFound.code !== v) {
          bkFound = null;
          bkFoundUI();
        }
      });
  }
  try {
    MS.l.forEach((m) => {
      if ((m.k === "golpe" || m.k === "plano") && m.n > 1) m.n = 1;
    });
  } catch (e) {}
  cfgUI();
  fpUI();
  comDot();
  if (location.hash.slice(1) === "colecao") cmSet(CMSUB);
  try {
    if (!localStorage.getItem("invictaV11")) {
      localStorage.setItem("invictaV11", "1");
      setTimeout(function w7() {
        const o = $("opening");
        if (o && !o.hidden) return setTimeout(w7, 900);
        toast("🆕 Invicta 11: ⚙️ Definições com cópia na nuvem e fundo escuro, 1 golpe por semana, Comunidade na Coleção, negócio grátis todos os dias 21 e uma Rotina nova.", "ok");
      }, 2400);
    }
  } catch (e) {}
  /* --- Invicta 11.1: sala da cave --- */
  function opCard(k) {
    return D.find((c) => c.kind === "opc" && c.lk.op === k) || null;
  }
  function opHave(k) {
    const oc = opCard(k);
    return !!(oc && cnt[oc.i]);
  }
  function opLvM(k) {
    const oc = opCard(k);
    return oc && cnt[oc.i] ? 1 + 0.15 * (lvl(oc) - 1) : 1;
  }
  function chefeF(ch) {
    const c = ch != null && D[ch] && cnt[ch] && !D[ch].kind ? D[ch] : null;
    if (!c) return { k: 1, h: 1, c: null };
    const e = est(c),
      sp = spOf(c);
    let k = 1 + 0.015 * (e[2] + e[3]),
      h = Math.max(0.6, 1 - 0.025 * e[0]);
    if (sp === "hacker") k *= 1.1;
    if (sp === "cofre") k *= 1.08;
    if (sp === "musculo") k *= 1.05;
    if (sp === "cerebro" || sp === "disfarce" || sp === "vigia") h *= 0.88;
    return { k, h, c };
  }
  function opCalc(c, op, ch, rt) {
    const o = OPT[op],
      R = RIT[rt] || RIT.nor,
      f = chefeF(ch);
    return {
      inc: Math.round(c.bz.inc * o.k * (1 + 0.2 * (lvl(c) - 1)) * mgrMult(c) * cvM(c, "k") * opLvM(op) * f.k * R[2] * (1 + 0.12 * lkCount(c)) * (mhToday().op || 1)),
      heat: +(o.h * Math.max(0.55, 1 - mgrS(c, 0) * 0.03) * cvM(c, "h") * f.h * R[3] * (1 + 0.04 * lkCount(c))).toFixed(2),
    };
  }
  function chefeOf(ci) {
    for (const k in BX) if (BX[k] && BX[k].ch === ci && biz[k] && BX[k].op) return D[+k];
    return null;
  }
  const pct = (x) => (x >= 1 ? "+" : "−") + Math.abs(Math.round((x - 1) * 100)) + "%";
  function opBuilder(i) {
    const c = D[i];
    if (!biz[i]) return;
    bzCur = i;
    bzMode = "op";
    const b = BX[i] || {};
    if (!OPW || OPW.i !== i) {
      OPW = { i, op: b.op && OPT[b.op] ? b.op : null, ch: b.ch != null ? b.ch : null, rt: b.rt || "nor" };
      if (!OPW.op) {
        const av = Object.keys(OPT).filter((k) => opHave(k) && rank() >= OPT[k].rk && (!OPT[k].z || OPT[k].z.includes(c.pl)));
        if (av.length === 1) OPW.op = av[0];
      }
    }
    const W = OPW,
      ops = Object.entries(OPT)
        .filter(([k, o]) => !o.z || o.z.includes(c.pl))
        .sort((a, z) => (opHave(z[0]) ? 1 : 0) - (opHave(a[0]) ? 1 : 0) || (z[1].z ? 1 : 0) - (a[1].z ? 1 : 0) || a[1].k - z[1].k),
      cur = b.op && OPT[b.op] ? b.op : null;
    let h = `<div class="bzh"><span class="bico" style="--bc:${c.lk.col}">${c.lk.em}</span><div><small>📍 ${esc(c.pl)} · 🕳️ Cave</small><h2 class="hti">Sala da cave</h2></div></div>`;
    const steps = [
      ["1", "Operação", !!W.op],
      ["2", "Chefe", W.ch != null],
      ["3", "Ritmo", true],
      ["4", "Melhorias", cvList(c).length > 0],
      ["5", "Cão", !!dogCv(c)],
    ];
    h += `<div class="opst">${steps.map(([n, t, ok]) => `<span class="${ok ? "ok" : ""}"><b>${ok ? "✓" : n}</b>${t}</span>`).join("")}</div>`;
    const mine = ops.filter(([k]) => opHave(k)),
      lockd = ops.filter(([k]) => !opHave(k));
    h += `<h3 class="hq">1. Escolhe a operação</h3><p class="hbase">Cada operação precisa da carta dela. As cartas de operação saem nos pacotes e no mercado negro. As que têm 📍 só existem nesta zona.</p><div class="opl">${
      mine
        .map(([k, o]) => {
          const oc = opCard(k),
            rok = rank() >= o.rk,
            cl = opCalc(c, k, W.ch, W.rt);
          return `<button class="opo ${W.op === k ? "on" : ""} ${rok ? "" : "lk"}" data-opk="${k}"><span class="opic">${o.n.split(" ")[0]}</span><span class="opt"><b>${esc(o.n.split(" ").slice(1).join(" "))}${cur === k ? " · em curso" : ""}</b><small>${o.z ? "📍 Só aqui · " : ""}${oc ? esc(oc.r) : ""}${oc && lvl(oc) > 1 ? ` · Nível ${lvl(oc)}` : ""}</small><small class="opv">💵 ${eur(cl.inc)}/h · 🕵️ +${cl.heat.toLocaleString("pt-PT")}/h${rok ? "" : ` · 🔒 ${RANKS[o.rk][1]}`}</small></span>${W.op === k ? "<em>✓</em>" : ""}</button>`;
        })
        .join("") || `<p class="eqb">Ainda não tens cartas de operação para esta cave.</p>`
    }</div>${
      lockd.length
        ? `<details class="oplk"><summary>🔒 Mais ${lockd.length} operações por desbloquear</summary><div class="oplg">${lockd
            .map(([k, o]) => {
              const oc = opCard(k);
              return `<button class="opz" data-opk="${k}"><span>${o.n.split(" ")[0]}</span><b>${esc(o.n.split(" ").slice(1).join(" "))}</b><small>${oc ? esc(oc.r) : ""}${o.z ? " · 📍" : ""}</small></button>`;
            })
            .join("")}</div></details>`
        : ""
    }`;
    const cands = D.filter((x) => !x.kind && cnt[x.i] && x.f !== "L" && (x.f !== "S" || (x.lk && x.lk.anti)) && (!chefeOf(x.i) || chefeOf(x.i).i === i))
      .map((x) => ({ x, f: chefeF(x.i) }))
      .sort((a, z) => z.f.k / z.f.h - a.f.k / a.f.h)
      .slice(0, 12);
    h += `<h3 class="hq">2. Escolhe o chefe da cave</h3><p class="hbase">Condução e Lábia vendem mais. Astúcia esconde a operação. Hackers, arrombadores e cérebros têm bónus.</p><div class="eql opch">${cands
      .map(({ x, f }) => `<button class="eqo ${W.ch === x.i ? "on" : ""}" data-opch="${x.i}"><span class="im">${pic(x)}</span><span><b>${esc(x.nm)}</b><small>${(SPC[spOf(x)] || ["⭐"])[0]} ${pct(f.k)} lucro · ${pct(f.h)} investigação</small></span>${W.ch === x.i ? "<em>✓</em>" : ""}</button>`)
      .join("") || `<p class="eqb">Precisas de cartas de pessoas para chefiar a cave.</p>`}${W.ch != null ? `<button class="bb" data-opch="-1">Sem chefe</button>` : ""}</div>`;
    h += `<h3 class="hq">3. Escolhe o ritmo</h3><div class="oprt">${Object.entries(RIT)
      .map(([k, r]) => `<button class="cfgb ${W.rt === k ? "on" : ""}" data-oprt="${k}"><em>${r[0]}</em><b>${r[1]}</b><small>${r[2] === 1 ? "Lucro e investigação normais" : `${pct(r[2])} lucro · ${pct(r[3])} investigação`}</small><small class="rtd">${r[4]}</small></button>`)
      .join("")}</div>`;
    const cv = cvList(c);
    h += `<h3 class="hq">4. Melhorias da cave</h3><div class="opcv">${[0, 1]
      .map((s) => {
        const x = cv[s] != null ? D[cv[s]] : null;
        return `<span class="${x ? "on" : ""}">${x ? `${x.lk.ic} ${esc(x.nm)}<small>${esc(x.role)}</small>` : `➕ Lugar ${s + 1} vazio<small>Põe uma carta de caves</small>`}</span>`;
      })
      .join("")}</div><button class="bb" data-opcv="${i}">🧱 Trocar melhorias</button><h3 class="hq">5. Cão de guarda</h3>${dogOwned().length ? `<select class="dogsel" data-dogcv="${i}" aria-label="Cão de guarda"><option value="-1">Sem cão</option>${dogOwned().map((d) => `<option value="${d.i}" ${DG.cv[i] === d.i ? "selected" : ""}>${esc(d.nm)} · Mordida ${est(d)[1]} · Faro ${est(d)[0]}${dogPost(d.i) && dogPost(d.i) !== "cv:" + i ? " · está noutro posto" : ""}</option>`).join("")}</select><p class="hbase">Mordida e Lealdade defendem a cave dos Corvos. Com Faro 7 ou mais, o cão fareja uma pista extra quando há uma toupeira.</p>` : `<p class="hbase">Ainda não tens cães. Saem nos pacotes.</p>`}`;
    if (W.op) {
      const o = OPT[W.op],
        cl = opCalc(c, W.op, W.ch, W.rt),
        oth = BIZ.filter((x) => x.i !== i && opOn(x)).reduce((a, x) => a + opHeat(x), 0),
        net = (oth + cl.heat) * (cnt[BEA] ? 0.85 : 1) - 1.5,
        hrs = net > 0 ? (100 - POL.pj) / net : Infinity,
        same = cur === W.op,
        free = !same && !ST.op1,
        cost = same ? 0 : free ? 0 : o.cost,
        have = opHave(W.op),
        rok = rank() >= o.rk,
        ok = have && rok && euros >= cost;
      h += `<div class="opsum"><h3>📋 Resumo</h3><div class="opg"><div><small>💵 Sujo por hora</small><b>${eur(cl.inc)}</b></div><div><small>🕵️ Investigação</small><b>+${cl.heat.toLocaleString("pt-PT")}/h</b></div><div><small>🚨 Rusga se nada mudar</small><b>${hrs === Infinity ? "Não chega" : hrs < 1 ? "Menos de 1 h" : "≈ " + Math.round(hrs) + " h"}</b></div><div><small>💶 Montagem</small><b>${same ? "Já montada" : free ? "Grátis" : eur(cost)}</b></div></div>${free ? `<p class="hbase">🎁 A primeira operação é por conta da casa.</p>` : ""}${!have ? `<p class="hbase">🔒 Falta a carta desta operação.</p>` : !rok ? `<p class="hbase">🔒 Precisas de ser ${RANKS[o.rk][1]}.</p>` : euros < cost ? `<p class="hbase">Faltam ${eur(cost - euros)} limpos.</p>` : ""}<button class="hgo" data-opgo ${ok ? "" : "disabled"}>${same ? "💾 Guardar alterações" : `☠️ Montar ${esc(o.n.split(" ").slice(1).join(" "))}`}</button></div>`;
    } else h += `<p class="hbase opnone">Escolhe uma operação para veres quanto rende.</p>`;
    h += `<div class="hrow2">${cur ? `<button class="bb" data-bzop="">🧹 Desmontar a operação</button>` : ""}<button class="bb" data-bzback>Voltar</button></div>`;
    $("bzBox").innerHTML = h;
    if (!$("dBiz").open) {
      try {
        $("dBiz").showModal();
      } catch (e) {}
    }
  }
  function opGo() {
    const W = OPW;
    if (!W || !W.op) return;
    const c = D[W.i],
      o = OPT[W.op],
      b = (BX[W.i] = BX[W.i] || {}),
      same = b.op === W.op,
      free = !same && !ST.op1,
      cost = same ? 0 : free ? 0 : o.cost;
    if (!opHave(W.op)) return toast(`🔒 Precisas da carta «${o.n.split(" ").slice(1).join(" ")}».`);
    if (rank() < o.rk) return toast(`🔒 Precisas de ser ${RANKS[o.rk][1]} para montar isto.`);
    if (euros < cost) return toast(`Precisas de ${eur(cost)} limpos para montar a operação.`);
    euros -= cost;
    if (!same) {
      b.op = W.op;
      b.ot = Date.now();
      delete b.off;
      ST.op1 = 1;
      ST.ops = (ST.ops || 0) + 1;
    }
    if (W.ch != null) b.ch = W.ch;
    else delete b.ch;
    b.rt = W.rt;
    save();
    hud();
    zone();
    ach();
    polUI();
    if (NSUB === "caves") caveUI();
    if (same) {
      toast(`💾 Cave do ${c.nm} atualizada: ${eur(opInc(c))} sujos por hora.`, "ok");
      opBuilder(W.i);
      return;
    }
    const f = chefeF(b.ch),
      st = ["🪟 Tapar as janelas da cave", "📦 Descarregar o material", f.c ? `👤 ${f.c.nm} assume o comando` : "👤 O gerente fica de olho", `${RIT[b.rt][0]} Ritmo: ${RIT[b.rt][1].toLowerCase()}`, "💡 Acender as luzes e trancar a porta", `✅ A funcionar: ${eur(opInc(c))} sujos por hora`];
    $("bzBox").innerHTML = `<div class="opanim"><div class="opbig">${o.n.split(" ")[0]}</div><h2 class="hti">${esc(o.n.split(" ").slice(1).join(" "))}</h2><p class="hbase">Cave do ${esc(c.nm)} · 📍 ${esc(c.pl)}</p><ol class="opsteps">${st.map((x, k) => `<li style="animation-delay:${(0.25 + k * 0.55).toFixed(2)}s">${esc(x)}</li>`).join("")}</ol><div class="hrow2"><button class="hgo" data-opdone>🕳️ Ver as caves</button><button class="bb" data-opmgr="${W.i}">🛠️ Gerir a cave</button></div></div>`;
    sfx("lock");
    setTimeout(() => sfx("Lendária"), 3200);
    OPW = null;
  }
  function opGift() {
    if (ST.opg) return;
    let best = null;
    BIZ.filter((c) => biz[c.i] && hasCave(c)).forEach((c) => {
      Object.entries(OPT).forEach(([k, o]) => {
        if (o.z && o.z.includes(c.pl) && o.rk <= rank() && (!best || o.k > OPT[best].k)) best = k;
      });
    });
    const k = best || "falso",
      oc = opCard(k);
    if (!oc) return;
    cnt[oc.i] = Math.max(1, cnt[oc.i] || 0);
    ST.opg = 1;
    save();
    album();
    setTimeout(function w8() {
      const o = $("opening");
      if (o && !o.hidden) return setTimeout(w8, 900);
      toast(`🎁 Presente: carta de operação «${oc.nm}». A primeira operação é por conta da casa: Negócios → Caves → Montar operação.`, "ok");
    }, 3000);
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const ok = t.closest("[data-opk]");
    if (ok && OPW) {
      const k = ok.dataset.opk,
        o = OPT[k];
      if (!opHave(k)) {
        const oc = opCard(k);
        toast(`🔒 Falta a carta «${oc ? oc.nm : k}»${oc ? ` (${oc.r})` : ""}. Sai nos pacotes e no mercado negro.`);
        return;
      }
      if (rank() < o.rk) {
        toast(`🔒 Precisas de ser ${RANKS[o.rk][1]} para montar isto.`);
        return;
      }
      OPW.op = k;
      sfx("click");
      opBuilder(OPW.i);
      return;
    }
    const oh = t.closest("[data-opch]");
    if (oh && OPW) {
      const v = +oh.dataset.opch;
      OPW.ch = v >= 0 ? v : null;
      sfx("click");
      opBuilder(OPW.i);
      return;
    }
    const orr = t.closest("[data-oprt]");
    if (orr && OPW) {
      OPW.rt = orr.dataset.oprt;
      sfx("click");
      opBuilder(OPW.i);
      return;
    }
    if (t.closest("[data-opgo]")) {
      opGo();
      return;
    }
    const ocv = t.closest("[data-opcv]");
    if (ocv) {
      const i = +ocv.dataset.opcv;
      $("dBiz").close();
      CVP = { b: i, s: 0 };
      go("negocios");
      negSet("caves");
      setTimeout(() => {
        const x = $("cv" + i);
        if (x) x.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 80);
      return;
    }
    if (t.closest("[data-opdone]")) {
      $("dBiz").close();
      go("negocios");
      negSet("caves");
      return;
    }
    const om = t.closest("[data-opmgr]");
    if (om) {
      OPW = null;
      opBuilder(+om.dataset.opmgr);
      return;
    }
  });
  $("dBiz").addEventListener("close", () => {
    OPW = null;
  });
  opGift();
  /* ===== Invicta 11.2: submundo das caves ===== */
  function bairroOf(c) {
    return IMPB.find((b) => b[3].includes(c.pl)) || null;
  }
  function impStat() {
    const cv = BIZ.filter((c) => hasCave(c)),
      tot = IMPB.filter((b) => cv.some((c) => b[3].includes(c.pl))),
      on = tot.filter((b) => cv.some((c) => biz[c.i] && BX[c.i] && BX[c.i].op && b[3].includes(c.pl)));
    return { tot, on };
  }
  function impTitle() {
    const { tot, on } = impStat();
    if (!on.length) return ["🌫️", "Sem império"];
    if (on.length === tot.length) return ["👑", "Imperador da Invicta Obscura"];
    const t = IMPT.filter((x) => on.length >= x[0]).pop();
    return [t[1], t[2]];
  }
  function lkCount(c) {
    if (!BX[c.i] || !BX[c.i].op) return 0;
    let n = 0;
    for (const k in OB.lk) {
      const [a, b] = k.split("-").map(Number),
        o = a === c.i ? b : b === c.i ? a : null;
      if (o != null && biz[o] && BX[o] && BX[o].op) n++;
    }
    return Math.min(3, n);
  }
  function obLog(e, m) {
    OB.log.unshift({ t: Date.now(), e, m });
    OB.log = OB.log.slice(0, 15);
  }
  function obActive() {
    return BIZ.filter((c) => opOn(c));
  }
  function cvPause(c, h) {
    const b = BX[c.i];
    if (!b || !b.op) return;
    const o = Math.floor(opPend(c));
    if (o > 0) sujo += o;
    b.pz = Date.now() + h * 36e5;
    b.ot = b.pz;
  }
  function cvLose(c, f) {
    const b = BX[c.i];
    if (!opOn(c)) return 0;
    const p = opPend(c),
      inc = opInc(c) || 1,
      keep = p * (1 - f);
    b.ot = Date.now() - (keep / inc) * 36e5;
    return Math.floor(p - keep);
  }
  function cvShut(c, h) {
    const b = BX[c.i];
    if (!b) return;
    b.off = Date.now() + h * 36e5 * cvM(c, "rs");
    b.ot = b.off;
  }
  /* --- eventos --- */
  function evP(fx, c) {
    return typeof fx.p === "function" ? fx.p(c) : fx.p;
  }
  function evFail(c, f) {
    const pr = [];
    if (f.pj) {
      POL.pj = Math.min(100, POL.pj + f.pj);
      pr.push(`🕵️ +${f.pj}% de investigação`);
    }
    if (f.close) {
      cvShut(c, f.close);
      pr.push(`cave fechada ${f.close} h`);
    }
    if (f.lose) {
      const l = cvLose(c, f.lose);
      pr.push(`perdeste ${eur(l)} sujos`);
    }
    if (f.star) {
      wanted = wUp(wanted + 1);
      maxW = Math.max(maxW, wanted);
      pr.push("⭐ +1 estrela de procurado");
    }
    return `${f.m || "Correu mal."} ${pr.join(" · ")}.`;
  }
  function evSpawn() {
    const l = obActive().filter((c) => !OB.ev.some((e) => e.b === c.i));
    if (!l.length) return false;
    const c = l[Math.floor(Math.random() * l.length)],
      used = OB.ev.map((e) => e.k),
      pool = CEV.filter((e) => !used.includes(e.k)),
      E = pool[Math.floor(Math.random() * pool.length)];
    OB.ev.push({ id: Date.now().toString(36) + Math.floor(Math.random() * 99), k: E.k, b: c.i, t: Date.now(), x: Date.now() + 12 * 36e5 });
    toast(`${E.e} ${E.t} na cave do ${c.nm}. Vai a Negócios → Caves.`);
    sfx("alarm");
    return true;
  }
  function evDo(id, ch) {
    const ev = OB.ev.find((e) => e.id === id);
    if (!ev) return;
    const E = CEV.find((x) => x.k === ev.k),
      c = D[ev.b],
      o = E.o.find((x) => x[0] === ch),
      fx = o[4];
    let msg = "";
    if (fx.cost) {
      if (fx.dirty) {
        if (sujo < fx.cost) return toast(`Precisas de ${eur(fx.cost)} sujos.`);
        sujo -= fx.cost;
      } else {
        if (euros < fx.cost) return toast(`Precisas de ${eur(fx.cost)} limpos.`);
        euros -= fx.cost;
      }
      msg = fx.ok;
    } else if (fx.pause) {
      cvPause(c, fx.pause);
      msg = `A cave fica parada ${fx.pause} h. O sujo já feito foi recolhido.`;
    } else {
      if (Math.random() < evP(fx, c)) {
        msg = fx.win;
        if (fx.gain) {
          const g = Math.round(opInc(c) * fx.gain);
          sujo += g;
          msg += ` +${eur(g)} sujos.`;
        }
      } else msg = evFail(c, fx.fail);
    }
    OB.ev = OB.ev.filter((e) => e.id !== id);
    OB.s.ev = (OB.s.ev || 0) + 1;
    obLog(E.e, `${c.nm}: ${msg}`);
    save();
    hud();
    polUI();
    ach();
    obRefresh();
    toast(`${E.e} ${msg}`, /Correu mal|perdeste|fechada|estrela|investigação/.test(msg) ? "" : "ok");
  }
  /* --- toupeira --- */
  function moClues(cu, inn) {
    const C = D[cu],
      out = [];
    for (const xi of inn) {
      const X = D[xi],
        op = [];
      if (C.f !== X.f && F[X.f]) op.push(`A toupeira não é de ${F[X.f].e} ${F[X.f].n}.`);
      const sc = spOf(C),
        sx = spOf(X);
      if (sc !== sx && SPC[sx]) op.push(`A toupeira não tem a especialidade ${SPC[sx][0]} ${SPC[sx][1]}.`);
      if (C.r !== X.r) op.push(`A carta da toupeira não é ${X.r}.`);
      const ec = est(C),
        ex = est(X);
      for (let k = 0; k < 4; k++) if (ec[k] !== ex[k]) op.push(`A toupeira tem ${ec[k] > ex[k] ? "mais" : "menos"} ${STN[k]} do que ${X.nm}.`);
      if (!op.length) return null;
      out.push(op[Math.floor(Math.random() * op.length)]);
    }
    return out;
  }
  function moSpawn() {
    const l = obActive();
    if (!l.length) return false;
    const c = l[Math.floor(Math.random() * l.length)],
      b = BX[c.i],
      P = D.filter((x) => !x.kind && cnt[x.i] && x.f !== "V" && x.f !== "L" && x.f !== "VG");
    if (P.length < 3) return false;
    for (let tries = 0; tries < 8; tries++) {
      const sus = [];
      if (b.ch != null && cnt[b.ch] && D[b.ch].f !== "V" && D[b.ch].f !== "L" && D[b.ch].f !== "VG") sus.push(b.ch);
      while (sus.length < 3) {
        const x = P[Math.floor(Math.random() * P.length)].i;
        if (!sus.includes(x)) sus.push(x);
      }
      sus.sort(() => Math.random() - 0.5);
      const cul = sus[Math.floor(Math.random() * 3)],
        cl = moClues(
          cul,
          sus.filter((x) => x !== cul),
        );
      if (!cl) continue;
      const sn = dogCv(c) && (est(dogCv(c))[0] >= 7 || dtLv(dogCv(c).i, "f") >= 2);
      OB.mo = { b: c.i, t: Date.now(), x: Date.now() + 24 * 36e5, sus, cul, cl, n: sn ? 2 : 1, w: 0, dog: sn ? dogCv(c).i : null };
      if (!sn && catOn()) {
        OB.mo.n = 2;
        OB.mo.cat = catOn().i;
      }
      toast(`🐀 Há uma toupeira da PJI na cave do ${c.nm}.${sn ? ` O ${dogCv(c).nm} farejou logo uma pista extra.` : catOn() ? ` O ${catOn().nm} ouviu uma conversa e trouxe uma pista.` : ""} Descobre quem é antes da rusga.`);
      sfx("alarm");
      return true;
    }
    return false;
  }
  function moAccuse(i) {
    const m = OB.mo;
    if (!m) return;
    const c = D[m.b],
      x = D[i];
    if (i === m.cul) {
      POL.pj = Math.max(0, POL.pj - 20);
      sujo += 1000;
      OB.s.mo = (OB.s.mo || 0) + 1;
      OB.mo = null;
      OB.mt = Date.now() + (6 + Math.random() * 2) * 864e5;
      const msg = `Era ${x.nm}! A toupeira foi despachada para Vigo antes de falar com a PJI. 🕵️ −20% de investigação e +${eur(1000)} sujos que ela tinha escondidos.`;
      obLog("🐀", msg);
      toast("🐀 " + msg, "ok");
      sfx("Lendária");
    } else {
      m.w++;
      if (m.w >= 2) {
        moFail("errou");
        return;
      }
      POL.pj = Math.min(100, POL.pj + 10);
      toast(`😠 ${x.nm} não era a toupeira e ficou ofendido. 🕵️ +10% de investigação. Só tens mais uma tentativa.`);
      sfx("fail");
    }
    save();
    hud();
    polUI();
    ach();
    obRefresh();
  }
  function moFail(why) {
    const m = OB.mo;
    if (!m) return;
    const c = D[m.b],
      x = D[m.cul];
    cvShut(c, 12);
    POL.pj = Math.min(100, POL.pj + 25);
    OB.s.mof = (OB.s.mof || 0) + 1;
    OB.mo = null;
    OB.mt = Date.now() + (6 + Math.random() * 2) * 864e5;
    insAdd(15);
    const msg = `${why === "errou" ? "Acusaste as pessoas erradas." : "O tempo acabou."} A toupeira era ${x.nm}, que entregou tudo à Judiciária. A cave do ${c.nm} fica fechada 12 horas e a investigação subiu 25%.`;
    obLog("🐀", msg);
    save();
    hud();
    polUI();
    obRefresh();
    polDlg("raid", msg);
  }
  /* --- Corvos atrás das caves --- */
  function crDef(c, ch) {
    const b = BX[c.i] || {},
      f = chefeF(b.ch);
    let d = 15;
    if (f.c) {
      const e = est(f.c),
        sp = spOf(f.c);
      d = 20 + e[1] * 6 + e[0] * 3 + (sp === "musculo" ? 15 : 0) + (sp === "tiro" ? 10 : 0);
    }
    d += cvList(c).length * 5 + lkCount(c) * 8 + ((BS.lv || {}).ars || 0) * 5;
    const dg = dogCv(c);
    if (dg) d += est(dg)[1] * 2 + est(dg)[3] + dtLv(dg.i, "m") * 4;
    if (setOn("dg")) d += 10;
    if (ch === "ref") d += 30;
    return Math.round(d);
  }
  function crSpawn() {
    const l = obActive().sort((a, z) => opInc(z) - opInc(a));
    if (!l.length) return false;
    const c = l[0];
    OB.cr = { b: c.i, t: Date.now(), at: Date.now() + 3 * 36e5, ch: "", str: Math.round(45 + Math.random() * 40 + Math.min(30, (RV.w || 0) * 3)) };
    toast(`🐦‍⬛ Os Corvos andam a rondar a cave do ${c.nm}. Atacam daqui a 3 horas.`);
    sfx("alarm");
    return true;
  }
  function crChoose(ch) {
    const r = OB.cr;
    if (!r || r.ch) return;
    const c = D[r.b];
    if (ch === "ref") {
      if (euros < 600) return toast("Reforçar a guarda custa 600 € limpos.");
      euros -= 600;
    }
    if (ch === "esv") cvPause(c, 3);
    r.ch = ch;
    save();
    hud();
    obRefresh();
    toast(ch === "ref" ? "💪 Mais gente à porta da cave. Que venham." : ch === "esv" ? "📦 Cave esvaziada. Os Corvos vão encontrar caixas vazias." : "🎲 O chefe da cave trata do assunto.", "ok");
  }
  function crResolve() {
    const r = OB.cr,
      c = D[r.b],
      f = chefeF((BX[c.i] || {}).ch);
    let msg;
    if (r.ch === "esv") {
      msg = `Os Corvos entraram na cave do ${c.nm} e encontraram-na vazia. Foram-se embora de mãos a abanar.`;
      OB.s.crd = (OB.s.crd || 0) + 1;
    } else {
      const d = crDef(c, r.ch);
      if (d >= r.str) {
        sujo += 600;
        msg = `${f.c ? f.c.nm : "A guarda da cave"} defendeu a cave do ${c.nm} (🛡️ ${d} contra ⚔️ ${r.str}). Os Corvos fugiram e deixaram ${eur(600)} sujos para trás.`;
        OB.s.crd = (OB.s.crd || 0) + 1;
      } else {
        const l = cvLose(c, 0.6);
        msg = `Os Corvos entraram na cave do ${c.nm} (⚔️ ${r.str} contra 🛡️ ${d}) e levaram ${eur(l)} da produção.`;
        OB.s.crl = (OB.s.crl || 0) + 1;
      }
    }
    OB.cr = null;
    OB.ct = Date.now() + (4 + Math.random() * 2) * 864e5;
    obLog("🐦‍⬛", msg);
    toast("🐦‍⬛ " + msg, /defendeu|vazia/.test(msg) ? "ok" : "");
  }
  /* --- rotas de distribuição --- */
  function rtDist(a, b) {
    const A = D[a].bz,
      B = D[b].bz;
    return Math.hypot(A.x - B.x, A.y - B.y) / 50;
  }
  function rtVeh(vi) {
    if (vi == null || vi < 0 || !cnt[vi]) return { sp: 1, ds: 0, n: "🚐 Carrinha da cave", c: null };
    const v = D[vi],
      s = est(v);
    return { sp: Math.max(0.55, 1 - 0.05 * (s[0] - 5)), ds: 0.015 * (s[2] - 5), n: `${(v.lk && v.lk.em) || "🚗"} ${v.nm}`, c: v };
  }
  function rtPlan(a, b, vi) {
    const km = rtDist(a, b),
      V = rtVeh(vi),
      c = D[a],
      RIO = ["Ribeira", "Gaia", "Afurada", "Foz", "Avintes", "Leixões", "Matosinhos", "Praia da Madalena", "Palácio de Cristal"],
      body = V.c ? V.c.lk.body : "",
      boat = ["boat", "speed", "jet"].includes(body),
      river = RIO.includes(D[a].pl) && RIO.includes(D[b].pl),
      moto = ["moto", "vespa", "scoot", "bike"].includes(body) && km < 6,
      dur = Math.max(5, Math.round((8 + km * 2.2) * V.sp * (moto ? 0.6 : 1))) * 6e4,
      cargo = Math.round(opInc(c) * (1.5 + km / 8) * (BX[b] && BX[b].op ? 1.15 : 1) * (boat && river ? 1.2 : 1)),
      risk = Math.max(0.03, Math.min(0.6, (0.05 + km * 0.006 + wanted * 0.04 + (POL.gni || 0) / 400 - V.ds - (lkCount(c) ? 0.02 : 0) - (moto ? 0.03 : 0) + (mhToday().rt || 0)) * (boat && river ? 0.5 : 1)));
    return { km, dur, cargo, risk, V, boat, river, moto, bad: boat && !river ? "🌊 Os barcos só fazem rotas entre zonas à beira-rio." : "" };
  }
  function rtBusy(a) {
    return OB.rt.some((r) => r.a === a) || (OB.rc[a] || 0) > Date.now();
  }
  function rtSend() {
    const { a, b, v } = RTW;
    if (a == null || b == null || a === b) return;
    if (OB.rt.length >= 2) return toast("Só há duas carrinhas. Espera que uma chegue.");
    if (!opOn(D[a])) return toast("A cave de origem tem de estar a funcionar.");
    if (rtBusy(a)) return toast("Essa cave já mandou uma carrinha há pouco.");
    if (v >= 0 && (OB.vc[v] || 0) > Date.now()) return toast("Esse veículo está apreendido.");
    const P = rtPlan(a, b, v),
      zs = [D[a].pl, D[b].pl];
    if (P.bad) return toast(P.bad);
    OB.rt.push({ a, b, v: v >= 0 ? v : null, t: Date.now(), d: P.dur, cg: P.cargo, rk: +P.risk.toFixed(3), ok: Math.random() >= P.risk, z: zs[Math.floor(Math.random() * 2)] });
    OB.rc[a] = Date.now() + 4 * 36e5;
    RTW = { a: null, b: null, v: -1 };
    save();
    sfx("go");
    toast(`🚐 A carrinha saiu do ${D[a].nm} para o ${D[b].nm}. Chega daqui a ${Math.round(P.dur / 6e4)} min.`, "ok");
    rtUI();
    if (MSUB === "mapa") markers();
  }
  function rtResolve() {
    let ch = false;
    OB.rt = OB.rt.filter((r) => {
      if (Date.now() < r.t + r.d) return true;
      ch = true;
      const a = D[r.a],
        b = D[r.b];
      let msg;
      if (r.ok) {
        sujo += r.cg;
        OB.s.rt = (OB.s.rt || 0) + 1;
        msg = `A carrinha do ${a.nm} chegou ao ${b.nm} e entregou tudo: +${eur(r.cg)} sujos.`;
        obLog("🚐", msg);
        toast("🚐 " + msg, "ok");
      } else {
        POL.gni = Math.min(100, (POL.gni || 0) + 20);
        wanted = wUp(wanted + 1);
        maxW = Math.max(maxW, wanted);
        if (r.v != null) OB.vc[r.v] = Date.now() + 24 * 36e5;
        insAdd(10);
        OB.s.rtc = (OB.s.rtc || 0) + 1;
        msg = `O piquete mandou parar a carrinha perto de ${r.z}. Perdeste a carga de ${eur(r.cg)}${r.v != null ? ` e ${D[r.v].nm} fica apreendido 24 h` : ""}. ⭐ +1 estrela.`;
        obLog("🚓", msg);
        toast("🚓 " + msg);
        sfx("alarm");
      }
      return false;
    });
    return ch;
  }
  function rtUI() {
    const el = $("rtBox");
    if (!el) return;
    const caves = BIZ.filter((c) => biz[c.i] && BX[c.i] && BX[c.i].op),
      own = BIZ.filter((c) => biz[c.i]);
    let h = `<h3 class="hq">🚐 Rotas de distribuição</h3><p class="hbase">Manda a mercadoria de uma cave numa carrinha para outro negócio teu. Quanto mais longe, mais paga, mas o piquete pode mandar parar. Há duas carrinhas e cada cave só manda uma de 4 em 4 horas.</p>`;
    if (OB.rt.length)
      h += `<div class="rtl">${OB.rt
        .map((r) => {
          const p = Math.min(1, (Date.now() - r.t) / r.d);
          return `<div class="rtr"><b>🚐 ${esc(D[r.a].nm)} → ${esc(D[r.b].nm)}</b><small>${r.v != null ? esc(D[r.v].nm) + " · " : ""}carga ${eur(r.cg)} · risco ${Math.round(r.rk * 100)}% · chega daqui a ${obLeft(r.t + r.d)}</small><div class="fpbar"><i style="width:${Math.round(p * 100)}%"></i></div></div>`;
        })
        .join("")}</div>`;
    if (!caves.length) {
      h += `<p class="rvcalm">Precisas de uma cave com operação montada para mandar carrinhas.</p>`;
    } else if (own.length < 2) {
      h += `<p class="rvcalm">Precisas de outro negócio para onde mandar a mercadoria.</p>`;
    } else {
      const W = RTW;
      if (W.a == null || !caves.some((c) => c.i === W.a)) W.a = (caves.find((c) => !rtBusy(c.i) && opOn(c)) || caves[0]).i;
      const dests = own.filter((c) => c.i !== W.a).sort((x, z) => rtDist(W.a, x.i) - rtDist(W.a, z.i));
      if (W.b == null || W.b === W.a || !dests.some((c) => c.i === W.b)) W.b = dests[Math.min(dests.length - 1, 2)].i;
      const cars = D.filter((x) => x.f === "car" && cnt[x.i]).sort((x, z) => est(z)[0] + est(z)[2] - est(x)[0] - est(x)[2]).slice(0, 8),
        P = rtPlan(W.a, W.b, W.v),
        busy = rtBusy(W.a),
        imp = W.v >= 0 && (OB.vc[W.v] || 0) > Date.now();
      h += `<div class="rtp"><label>Origem<select id="rtA">${caves.map((c) => `<option value="${c.i}" ${c.i === W.a ? "selected" : ""}>🕳️ ${esc(c.nm)}${rtBusy(c.i) ? " · ⏳" : !opOn(c) ? " · parada" : ""}</option>`).join("")}</select></label><label>Destino<select id="rtB">${dests.map((c) => `<option value="${c.i}" ${c.i === W.b ? "selected" : ""}>${c.lk.em} ${esc(c.nm)} · ${rtDist(W.a, c.i).toFixed(1).replace(".", ",")} km</option>`).join("")}</select></label><label>Veículo<select id="rtV"><option value="-1">🚐 Carrinha da cave</option>${cars.map((x) => `<option value="${x.i}" ${x.i === W.v ? "selected" : ""}>${esc(x.nm)} · ${STL.car[0]} ${est(x)[0]} · ${STL.car[2]} ${est(x)[2]}${(OB.vc[x.i] || 0) > Date.now() ? " · apreendido" : ""}</option>`).join("")}</select></label></div><div class="opg rtg"><div><small>📏 Distância</small><b>${P.km.toFixed(1).replace(".", ",")} km</b></div><div><small>⏱️ Viagem</small><b>${Math.round(P.dur / 6e4)} min</b></div><div><small>💵 Carga</small><b>${eur(P.cargo)}</b></div><div><small>🚓 Risco de piquete</small><b>${Math.round(P.risk * 100)}%</b></div></div>${P.bad ? `<p class="pwarn">${P.bad}</p>` : P.boat && P.river ? `<p class="hbase">🌊 Rota pelo rio: metade do risco e +20% de carga.</p>` : P.moto ? `<p class="hbase">🛵 Fura o trânsito: mais rápido e menos risco.</p>` : ""}${mhToday().rt ? `<p class="hbase">📰 ${esc(mhToday().t)}: ${mhToday().rt > 0 ? "+" : ""}${Math.round(mhToday().rt * 100)}% de risco hoje.</p>` : ""}<button class="hgo" data-rtgo ${busy || imp || P.bad || OB.rt.length >= 2 || !opOn(D[W.a]) ? "disabled" : ""}>${OB.rt.length >= 2 ? "🚐 As duas carrinhas estão na estrada" : busy ? `⏳ Esta cave volta a mandar daqui a ${obLeft(OB.rc[W.a] || Date.now())}` : imp ? "🚫 Veículo apreendido" : !opOn(D[W.a]) ? "⏸️ A cave está parada" : "🚐 Mandar a carrinha"}</button>`;
    }
    const lg = OB.log.filter((x) => x.e === "🚐" || x.e === "🚓").slice(0, 4);
    if (lg.length) h += `<ul class="obl">${lg.map((x) => `<li>${x.e} ${esc(x.m)}</li>`).join("")}</ul>`;
    el.innerHTML = h;
  }
  /* --- mapa: ligações e carrinhas --- */
  function obMapSVG(k) {
    let s = "";
    for (const key in OB.lk) {
      const [a, b] = key.split("-").map(Number);
      if (!D[a] || !D[b] || !D[a].bz || !D[b].bz) continue;
      s += `<line class="oblk" x1="${D[a].bz.x}" y1="${D[a].bz.y}" x2="${D[b].bz.x}" y2="${D[b].bz.y}" stroke-width="${(5 * k).toFixed(1)}"/>`;
    }
    OB.rt.forEach((r) => {
      const A = D[r.a].bz,
        B = D[r.b].bz,
        p = Math.min(1, (Date.now() - r.t) / r.d),
        x = A.x + (B.x - A.x) * p,
        y = A.y + (B.y - A.y) * p,
        left = Math.max(1, (r.t + r.d - Date.now()) / 1000);
      s += `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="#18203a" stroke-opacity=".55" stroke-linecap="round" stroke-width="${(9 * k).toFixed(1)}"/><line class="obrt" x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke-width="${(5 * k).toFixed(1)}" stroke-dasharray="${(12 * k).toFixed(1)} ${(8 * k).toFixed(1)}"/><g><g transform="scale(${k})"><circle r="15" fill="#18203a"/><text y="6" text-anchor="middle" font-size="16">🚐</text></g><animateMotion dur="${left.toFixed(0)}s" fill="freeze" path="M${x.toFixed(1)} ${y.toFixed(1)} L${B.x} ${B.y}"/></g>`;
    });
    return s;
  }
  /* --- caves: topo com império, problemas, toupeira e Corvos --- */
  function obTop() {
    const { tot, on } = impStat(),
      [te, tn] = impTitle();
    let h = `<div class="imp"><div class="imph"><em>${te}</em><div><small>👑 Império obscuro</small><b>${esc(tn)}</b><small>Operações em ${on.length} de ${tot.length} bairros</small></div></div><div class="impb">${tot
      .map((b) => {
        const ok = on.includes(b);
        return `<span class="${ok ? "on" : ""}">${b[1]} ${esc(b[2])}</span>`;
      })
      .join("")}</div>`;
    const pairs = [];
    tot.forEach((bb) => {
      const cv = BIZ.filter((c) => biz[c.i] && hasCave(c) && BX[c.i] && BX[c.i].op && bb[3].includes(c.pl));
      for (let x = 0; x < cv.length; x++) for (let y = x + 1; y < cv.length; y++) pairs.push([cv[x], cv[y], bb]);
    });
    h += pairs.length
      ? `<div class="impl">${pairs
          .map(([a, b, bb]) => {
            const on2 = !!OB.lk[lkKey(a.i, b.i)];
            return on2
              ? `<span class="lkon">🔗 ${esc(a.nm)} ↔ ${esc(b.nm)} · ligadas</span>`
              : `<button class="bb" data-oblk="${a.i}-${b.i}">🔗 Ligar ${esc(a.nm)} ↔ ${esc(b.nm)} · 3 000 €</button>`;
          })
          .join("")}</div><p class="hbase">Cada túnel entre caves do mesmo bairro dá +12% de lucro a cada uma (até +36%), +8 de defesa contra os Corvos e menos risco nas carrinhas.</p>`
      : `<p class="hbase">Com duas caves a funcionar no mesmo bairro, podes ligá-las por um túnel: +12% de lucro em cada e mais defesa contra os Corvos.</p>`;
    h += `</div>`;
    const al = [];
    OB.ev.forEach((ev) => {
      const E = CEV.find((x) => x.k === ev.k),
        c = D[ev.b];
      if (!E || !c) return;
      al.push(
        `<div class="obe"><div class="obeh"><em>${E.e}</em><div><b>${esc(E.t)}</b><small>Cave do ${esc(c.nm)} · ⏳ ${obLeft(ev.x)} para decidir</small></div></div><p>${esc(E.d(c))}</p><div class="obo">${E.o
          .map((o) => {
            const fx = o[4],
              extra = fx.cost ? ` · ${eur(fx.cost)}${fx.dirty ? " sujos" : ""}` : fx.pause ? ` · parada ${fx.pause} h` : ` · ${Math.round(evP(fx, c) * 100)}% de correr bem`;
            return `<button class="obb ${o[0]}" data-obev="${ev.id}:${o[0]}"><b>${o[1]} ${o[2]}</b><small>${esc(o[3])}${extra}</small></button>`;
          })
          .join("")}</div></div>`,
      );
    });
    if (OB.mo) {
      const m = OB.mo,
        c = D[m.b];
      al.push(
        `<div class="obe mo"><div class="obeh"><em>🐀</em><div><b>Há uma toupeira na cave do ${esc(c.nm)}</b><small>Um informador da PJI está a passar tudo à Judiciária. Descobre quem é antes da rusga · ⏳ ${obLeft(m.x)}</small></div></div><ol class="mocl">${m.cl
          .slice(0, m.n)
          .map((x, k) => `<li>${k === 1 && m.dog != null && D[m.dog] ? `🐕 ${esc(D[m.dog].nm)} farejou: ` : k === 1 && m.cat != null && D[m.cat] ? `🐈 ${esc(D[m.cat].nm)} ouviu: ` : "🔎 "}${esc(x)}</li>`)
          .join("")}</ol>${m.n < m.cl.length ? `<button class="bb" data-mocl>🔎 Pagar a um informador: mais uma pista · 400 €</button>` : ""}<div class="mos">${m.sus
          .map((i) => {
            const x = D[i],
              e = est(x),
              sp = SPC[spOf(x)] || ["⭐", ""];
            return `<button class="mosb" data-moac="${i}"><span class="cav">${pic(x)}</span><b>${esc(x.nm)}</b><small>${F[x.f] ? F[x.f].e + " " + esc(F[x.f].n) : ""}</small><small>${sp[0]} ${esc(sp[1])} · ${esc(x.r)}</small><small>${e.map((v, k) => `${STN[k].slice(0, 3)} ${v}`).join(" · ")}</small></button>`;
          })
          .join("")}</div><p class="hbase">Toca em quem achas que é a toupeira. ${m.w ? "Só tens mais uma tentativa." : "Tens duas tentativas."}</p></div>`,
      );
    }
    if (OB.cr) {
      const r = OB.cr,
        c = D[r.b],
        f = chefeF((BX[c.i] || {}).ch),
        d0 = crDef(c, "");
      al.push(
        `<div class="obe cr"><div class="obeh"><em>🐦‍⬛</em><div><b>Os Corvos vão atacar a cave do ${esc(c.nm)}</b><small>Chegam daqui a ${obLeft(r.at)} · ⚔️ força estimada ${Math.max(10, r.str - 10)}–${r.str + 10}</small></div></div><p>${f.c ? `${esc(f.c.nm)} chefia a cave` : "A cave não tem chefe"}${dogCv(c) ? ` e o ${esc(dogCv(c).nm)} está de guarda` : ""}: 🛡️ defesa ${d0}.${f.c ? "" : " Põe um chefe na sala da cave."}${dogCv(c) ? "" : " Um cão de guarda também ajuda."}</p>${
          r.ch
            ? `<p class="hbase">Escolheste: ${r.ch === "ref" ? `💪 Reforçar a guarda (🛡️ ${crDef(c, "ref")})` : r.ch === "esv" ? "📦 Esvaziar a cave" : "🎲 Deixar o chefe tratar"}.</p>`
            : `<div class="obo"><button class="obb pay" data-obcr="ref"><b>💪 Reforçar a guarda</b><small>+30 de defesa · 600 €</small></button><button class="obb hide" data-obcr="esv"><b>📦 Esvaziar a cave</b><small>Recolhe o sujo e pára 3 h</small></button><button class="obb risk" data-obcr="chefe"><b>🎲 Deixar o chefe tratar</b><small>🛡️ ${d0} contra a força deles</small></button></div>`
        }</div>`,
      );
    }
    if (al.length) h += `<h3 class="hq">🚨 Problemas nas caves <span class="cnt">${al.length}</span></h3><div class="obal">${al.join("")}</div>`;
    const lg = OB.log.slice(0, 6);
    if (lg.length) h += `<details class="obld"><summary>📜 Notícias do submundo</summary><ul class="obl">${lg.map((x) => `<li>${x.e} ${esc(x.m)}</li>`).join("")}</ul></details>`;
    return h;
  }
  function obProblems() {
    return OB.ev.length + (OB.mo ? 1 : 0) + (OB.cr && !OB.cr.ch ? 1 : 0);
  }
  function obDot() {
    const d = $("negDot");
    if (d) d.hidden = !obProblems();
  }
  function obRefresh() {
    if (location.hash.slice(1) === "negocios" && NSUB === "caves") caveUI();
    if (location.hash.slice(1) === "mapa" && MSUB === "mapa") {
      rtUI();
      markers();
    }
    obDot();
  }
  function obAch() {
    const { tot, on } = impStat();
    return [
      ["🕳️", "Primeira operação", "Monta a tua primeira operação numa cave.", (ST.ops || 0) > 0 || BIZ.some((c) => BX[c.i] && BX[c.i].op)],
      ["🏚️", "Patrão de bairro", "Tem operações em 2 bairros.", on.length >= 2],
      ["🦹", "Senhor do submundo", "Tem operações em 3 bairros.", on.length >= 3],
      ["👑", "Imperador da Invicta Obscura", "Tem operações em todos os bairros com caves.", tot.length > 0 && on.length === tot.length],
      ["🔗", "Rede subterrânea", "Liga duas caves do mesmo bairro.", Object.keys(OB.lk).length > 0],
      ["🧯", "Bombeiro de serviço", "Resolve 10 problemas nas caves.", (OB.s.ev || 0) >= 10],
      ["🐀", "Caça à toupeira", "Descobre uma toupeira da PJI.", (OB.s.mo || 0) >= 1],
      ["🛡️", "Ninguém toca na cave", "Defende 3 ataques dos Corvos às caves.", (OB.s.crd || 0) >= 3],
      ["🚐", "Entregas ao domicílio", "Faz 10 entregas sem ser apanhado.", (OB.s.rt || 0) >= 10],
      ["🐕", "Matilha completa", "Junta todos os cães.", D.filter((c) => c.kind === "dog").every((c) => cnt[c.i])],
      ["⚖️", "Absolvidos", "Sai em liberdade de um julgamento.", (ST.abs || 0) >= 1],
      ["⛓️", "Fuga de Custoias", "Foge da prisão de Custoias.", (ST.esc || 0) >= 1],
      ["🔨", "Martelo final", "Ganha um leilão de domingo.", (ST.auw || 0) >= 1],
      ["🎓", "Cão adestrado", "Treina um truque de um cão até ao nível 3.", Object.values(DT.tr).some((x) => Object.values(x || {}).some((v) => v >= 3))],
      ["🐈", "Rede de espiões", "Junta todos os gatos de bairro.", setOn("ct")],
      ["🚋", "Volta para Lisboa", "Ganha um desafio do Alfacinha.", (ST.lxw || 0) >= 1],
      ["🧩", "Colecionador", "Completa três coleções com bónus.", SETS.filter((x) => setOn(x[0])).length >= 3],
      ["🦴", "Guarda de honra", "Tem um cão na base, um numa cave e um nos golpes ao mesmo tempo.", !!dogBase() && !!dogG() && BIZ.some((c) => dogCv(c))],
    ];
  }
  /* --- relógio do submundo --- */
  function obTick() {
    const now = Date.now();
    let ch = false;
    OB.ev.forEach((ev) => {
      if (ev.x > now) return;
      const E = CEV.find((x) => x.k === ev.k),
        c = D[ev.b];
      if (E && c && BX[c.i] && BX[c.i].op) {
        const msg = evFail(c, E.o[2][4].fail);
        obLog(E.e, `${c.nm}: ninguém tratou de «${E.t.toLowerCase()}». ${msg}`);
      }
      ev.dead = 1;
      ch = true;
    });
    OB.ev = OB.ev.filter((e) => !e.dead && biz[e.b] && BX[e.b] && BX[e.b].op);
    const act = obActive().length > 0;
    if (act) {
      if (!OB.et) {
        OB.et = now + 20 * 6e4;
        ch = true;
      } else if (now >= OB.et && OB.ev.length < 2) {
        if (evSpawn()) ch = true;
        OB.et = now + (4.5 + Math.random()) * 864e5;
      }
      if (!OB.mt) {
        OB.mt = now + 10 * 36e5;
        ch = true;
      } else if (now >= OB.mt && !OB.mo) {
        if (moSpawn()) ch = true;
        else OB.mt = now + 6 * 36e5;
      }
      if (!OB.ct) {
        OB.ct = now + 8 * 36e5;
        ch = true;
      } else if (now >= OB.ct && !OB.cr) {
        if (crSpawn()) ch = true;
      }
    }
    if (OB.mo && now >= OB.mo.x) {
      moFail("tempo");
      ch = true;
    }
    if (OB.cr && now >= OB.cr.at) {
      if (BIZ.some((c) => c.i === OB.cr.b && biz[c.i])) crResolve();
      else OB.cr = null;
      ch = true;
    }
    if (rtResolve()) ch = true;
    if (ch) {
      save();
      hud();
      polUI();
      ach();
    }
    obRefresh();
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const ev = t.closest("[data-obev]");
    if (ev) {
      const [id, ch] = ev.dataset.obev.split(":");
      evDo(id, ch);
      return;
    }
    const ma = t.closest("[data-moac]");
    if (ma) {
      moAccuse(+ma.dataset.moac);
      return;
    }
    if (t.closest("[data-mocl]")) {
      if (!OB.mo || OB.mo.n >= OB.mo.cl.length) return;
      if (euros < 400) return toast("A pista custa 400 € limpos.");
      euros -= 400;
      OB.mo.n++;
      save();
      hud();
      obRefresh();
      sfx("click");
      return;
    }
    const cr = t.closest("[data-obcr]");
    if (cr) {
      crChoose(cr.dataset.obcr);
      return;
    }
    const lk = t.closest("[data-oblk]");
    if (lk) {
      const [a, b] = lk.dataset.oblk.split("-").map(Number);
      if (euros < 3000) return toast("Abrir o túnel custa 3 000 € limpos.");
      euros -= 3000;
      OB.lk[lkKey(a, b)] = Date.now();
      obLog("🔗", `Túnel aberto entre ${D[a].nm} e ${D[b].nm}.`);
      save();
      hud();
      ach();
      obRefresh();
      sfx("lock");
      toast(`🔗 ${D[a].nm} e ${D[b].nm} estão ligadas. +12% de lucro em cada.`, "ok");
      return;
    }
    if (t.closest("[data-rtgo]")) {
      rtSend();
      return;
    }
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.id === "rtA") {
      RTW.a = +t.value;
      RTW.b = null;
      rtUI();
    } else if (t.id === "rtB") {
      RTW.b = +t.value;
      rtUI();
    } else if (t.id === "rtV") {
      RTW.v = +t.value;
      rtUI();
    }
  });
  setInterval(obTick, 30000);
  setTimeout(obTick, 2500);
  /* ===== Invicta 11.3: cães ===== */
  function dogOwned() {
    return D.filter((c) => c.kind === "dog" && cnt[c.i]);
  }
  function dogPost(i) {
    if (DG.base === i) return "base";
    if (DG.g === i) return "golpes";
    for (const k in DG.cv) if (DG.cv[k] === i) return "cv:" + k;
    return "";
  }
  function dogFree(i) {
    if (DG.base === i) DG.base = null;
    if (DG.g === i) DG.g = null;
    for (const k in DG.cv) if (DG.cv[k] === i) delete DG.cv[k];
  }
  function dogSet(i, post) {
    if (!dogOk(i)) return;
    dogFree(i);
    if (post === "base") DG.base = i;
    else if (post === "golpes") DG.g = i;
    else if (post && post.startsWith("cv:")) DG.cv[post.slice(3)] = i;
    save();
    ach();
    golpes();
    if (MSUB === "base") baseUI();
    if (NSUB === "caves") caveUI();
    if (GSUB === "plan") planUI();
    if (OPW && $("dBiz").open) opBuilder(OPW.i);
    const d = D[i];
    toast(
      post === "base"
        ? `🏠 ${d.nm} está a guardar a base.`
        : post === "golpes"
          ? `🎯 ${d.nm} vai nos golpes: +${dogB()}% e ajuda na fuga.`
          : post
            ? `🕳️ ${d.nm} está a guardar a cave do ${D[+post.slice(3)].nm}.`
            : `💤 ${d.nm} está a descansar.`,
      "ok",
    );
  }
  function dogPostName(i) {
    const p = dogPost(i);
    return p === "base" ? "🏠 A guardar a base" : p === "golpes" ? "🎯 Nos golpes" : p ? `🕳️ Cave do ${D[+p.slice(3)].nm}` : "💤 A descansar";
  }
  function dogSel(i, id) {
    const caves = BIZ.filter((c) => biz[c.i] && hasCave(c)),
      p = dogPost(i);
    return `<select class="dogsel" data-dogsel="${i}" ${id ? `id="${id}"` : ""} aria-label="Posto de ${esc(D[i].nm)}"><option value="">💤 A descansar</option><option value="base" ${p === "base" ? "selected" : ""}>🏠 Guardar a base</option><option value="golpes" ${p === "golpes" ? "selected" : ""}>🎯 Ajudar nos golpes</option>${caves.map((c) => `<option value="cv:${c.i}" ${p === "cv:" + c.i ? "selected" : ""}>🕳️ Guardar a cave do ${esc(c.nm)}</option>`).join("")}</select>`;
  }
  function dogFx(d) {
    const e = est(d);
    return `🏠 Base: −${e[1] * 3}% na rusga, +${Math.round(e[1] * 1.5)} contra os Corvos · 🕳️ Cave: +${e[1] * 2 + e[3] + dtLv(d.i, "m") * 4} de defesa${e[0] >= 7 ? ", fareja toupeiras" : ""} · 🎯 Golpes: +${Math.round((e[2] + e[0]) * 0.3) + dtLv(d.i, "d")}%`;
  }
  function dogPanel() {
    const l = dogOwned(),
      all = D.filter((c) => c.kind === "dog");
    let h = `<h3 class="hq">🐕 Cães da Dupla <span class="cnt">${l.length}/${all.length}</span></h3><p class="hbase">Cada cão tem um posto: guardar a base, guardar uma cave ou ajudar a despistar a polícia nas fugas. Os cães saem nos pacotes.</p>`;
    if (!l.length) return h + `<p class="rvcalm">Ainda não tens cães.</p>`;
    h += `<div class="dogl">${l
      .map((d) => {
        const e = est(d);
        return `<div class="dogr"><button class="dogp" data-cv="${d.i}">${pic(d)}</button><div class="dogt"><b>${esc(d.nm)} <small>${esc(d.r)}</small></b><small>${esc(d.role)}</small><small>${e.map((v, k) => `${STL.dog[k]} ${v}`).join(" · ")}</small><small class="dogfx">${dogFx(d)}</small>${dogSel(d.i)}${dtRow(d)}</div></div>`;
      })
      .join("")}</div>`;
    return h;
  }
  function dogGift() {
    if (ST.dogs) return;
    const r = D.find((c) => c.kind === "dog" && c.nm === "Rolly"),
      p = D.find((c) => c.kind === "dog" && c.nm === "Pituco");
    [r, p].forEach((c) => c && (cnt[c.i] = Math.max(1, cnt[c.i] || 0)));
    if (r && DG.base == null) DG.base = r.i;
    if (p && DG.g == null) DG.g = p.i;
    ST.dogs = 1;
    save();
    album();
    golpes();
    ach();
    setTimeout(function w9() {
      const o = $("opening");
      if (o && !o.hidden) return setTimeout(w9, 900);
      toast("🐕 O Rolly e o Pituco chegaram a casa! O Rolly guarda a base e o Pituco vai nos golpes. Troca os postos em 🗺️ Mapa → Base.", "ok");
    }, 5200);
  }
  document.addEventListener("change", (e) => {
    const s = e.target.closest("[data-dogsel]");
    if (s) dogSet(+s.dataset.dogsel, s.value);
    const g = e.target.closest("#dogPlan");
    if (g) {
      const v = +g.value;
      if (v >= 0) dogSet(v, "golpes");
      else if (DG.g != null) dogSet(DG.g, "");
    }
    const cvd = e.target.closest("[data-dogcv]");
    if (cvd) {
      const ci = +cvd.dataset.dogcv,
        v = +cvd.value;
      if (v >= 0) dogSet(v, "cv:" + ci);
      else if (DG.cv[ci] != null) dogSet(DG.cv[ci], "");
    }
  });
  dogGift();
