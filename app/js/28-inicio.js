  /* ================= Invicta 15.1: Início mais claro ================= */
  /* Notícias e tempo num só bloco, "o que fazer agora" com os próximos passos e uma linha de ajuda
     por baixo de cada menu, a dizer para que serve cada ecrã. Só funções e var aqui. */
  function nwS() {
    if (!Array.isArray(ST.nw)) ST.nw = [];
    return ST.nw;
  }
  /* crónica: o que a Família fez, contado como notícia */
  function nwAdd(e, x) {
    const L = nwS();
    L.unshift({ t: Date.now(), e, x });
    ST.nw = L.slice(0, 10);
    if (document.body.dataset.v === "inicio") nwUI();
  }
  function wxSimD(off) {
    const d = new Date(Date.now() + off * 864e5),
      seed = d.getFullYear() * 500 + d.getMonth() * 40 + d.getDate() + 0.26,
      r = (Math.sin(seed * 91.7) + 1) / 2,
      wet = [0, 1, 2, 3, 9, 10, 11].includes(d.getMonth()),
      ty = r < (wet ? 0.33 : 0.1) ? "chuva" : r < (wet ? 0.48 : 0.18) ? "chuvisco" : r < (wet ? 0.6 : 0.26) ? "nevoeiro" : r < 0.8 ? "nuvem" : "sol",
      tp = wet ? 9 + Math.round(r * 7) : 18 + Math.round(r * 9);
    return { ty, mx: tp + 2, mn: tp - 4 };
  }
  function wxFc() {
    const W = typeof WX !== "undefined" && WX && WX.src === "live" && Array.isArray(WX.fc) && Date.now() - WX.t < 12 * 36e5 ? WX.fc : null;
    return [0, 1, 2].map((k) => (W && W[k]) || wxSimD(k));
  }
  function wxHint(ty) {
    return { nevoeiro: ["+6%", "pos"], chuva: ["−3%", "neg"], chuvisco: ["+2%", "pos"], trovoada: ["+5%", "pos"], neve: ["−5%", "neg"], sol: ["+3% em zonas turísticas", "pos"], nuvem: ["sem efeito", ""] }[ty] || ["", ""];
  }
  function nwUI() {
    const el = $("nwIn");
    if (!el) return;
    const mh = mhToday(),
      w = wxNow(),
      fc = wxFc(),
      l = wxMods(null),
      d = new Date(),
      dia = d.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long" }),
      fx = [mh.d].filter(Boolean);
    el.innerHTML = `<div class="nwh"><span>📰 Jornal da Invicta</span><small>${esc(dia)}</small></div><div class="nwm"><em>${mh.e}</em><div><h3>${esc(mh.t)}</h3>${fx.length ? `<p>${esc(fx.join(" "))}</p>` : ""}</div></div><div class="nwx"><div class="nwnow"><em>${WXT[w.ty][0]}</em><div><b>${w.tp}°C</b><span>${esc(WXT[w.ty][1])} no Porto</span><small>${w.src === "live" ? "🛰️ Tempo real" : "Previsão da Invicta"}${w.w >= 30 ? ` · 💨 ${w.w} km/h` : ""}</small></div></div><div class="nwfc">${fc
      .map((f, k) => {
        const dn = k === 0 ? "Hoje" : k === 1 ? "Amanhã" : new Date(Date.now() + k * 864e5).toLocaleDateString("pt-PT", { weekday: "short" }).replace(".", ""),
          h = wxHint(f.ty);
        return `<div class="nwd"><small>${esc(dn)}</small><em>${(WXT[f.ty] || WXT.nuvem)[0]}</em><b>${f.mx}°<i>${f.mn}°</i></b><small class="${h[1]}">${esc(h[0])}</small></div>`;
      })
      .join("")}</div></div>${
      l.length
        ? `<div class="nwfx"><b>Hoje nos golpes</b><div class="wxl">${l
            .map((m) => `<span class="${m.v > 0 ? "pos" : "neg"}">${m.e} ${esc(m.t)} <b>${m.v > 0 ? "+" : ""}${m.v}%</b>${m.z ? ` <small>em ${esc(m.z.slice(0, 3).join(", "))}${m.z.length > 3 ? "…" : ""}</small>` : ""}</span>`)
            .join("")}</div></div>`
        : ""
    }`;
    const cr = $("nwCr");
    if (cr) {
      const L = nwS().slice(0, 3);
      cr.innerHTML = L.length
        ? `<div class="nwc"><b>🗞️ Crónica da cidade</b><ul>${L.map((x) => {
            const t = new Date(x.t),
              hj = t.toDateString() === new Date().toDateString();
            return `<li><small>${hj ? String(t.getHours()).padStart(2, "0") + ":" + String(t.getMinutes()).padStart(2, "0") : t.toLocaleDateString("pt-PT", { day: "numeric", month: "short" })}</small><span>${x.e} ${esc(x.x)}</span></li>`;
          }).join("")}</ul></div>`
        : "";
    }
  }
  /* o que fazer agora: os próximos passos, por ordem de importância */
  function nowList() {
    const L = [],
      add = (pr, e, t, s, at) => L.push({ pr, e, t, s, at });
    if (dfBaseOn()) add(100, "🏠", "Defender a base dos Corvos", `Faltam ${dfLeft()} · 5 rounds carta a carta`, 'data-dfbase');
    if (RV.a) add(95, rvG().e, `Defender o ${D[RV.a.b].nm}`, `${rvG().n} ${rvVb(rvG().n, "estão", "está")} lá · faltam ${rvLeft()}`, 'data-td="rival"');
    const gr = gqS().ra;
    if (gr && gr.on) add(96, gqOf(gr.g).e, `Defender o ${D[gr.b].nm}`, `${gqOf(gr.g).n} vieram vingar-se · faltam ${obLeft(gr.end)}`, "data-gqr");
    const gv = gqVans()[0];
    if (gv && ulOk("riv")) add(45, "🚐", `Emboscar a carrinha d${gv.G.k === "CP" ? "a" : "os"} ${gv.G.n.replace(/^(Os|A) /, "")}`, `${eur(gv.v)} em ${gdName(gv.op)} · chega daqui a ${obLeft(gv.dep + gv.dur)}`, `data-gqv="${gv.id}"`);
    if (DY.d !== today() && !dyFirst()) add(90, "🎁", "Recolher o prémio diário", dyPackOk() ? "Hoje traz um pacote grátis" : `Dinheiro todos os dias · pacote grátis de 3 em 3 dias`, 'data-td="daily"');
    if (PB.n > 0) add(85, "🎴", `Abrir ${PB.n} ${PB.n === 1 ? "pacote" : "pacotes"}`, "Cartas novas para a coleção e para a equipa", 'data-now="pack"');
    const gk = GO.findIndex((g, k) => unlocked(k) && !done[g.id]);
    if (gk >= 0 && !hxLeft()) {
      const g = GO[gk],
        t = planTeam(g) || team(g),
        ch = t.every((x) => x.c) ? chance(g, t) : 0;
      add(80, g.e, `Fazer o golpe ${g.n}`, ch ? `${ch}% de sucesso · golpe novo desta semana` : `Falta: ${t.filter((x) => !x.c).map((x) => SLN[x.sl]).join(", ")}`, 'data-td="golpe"');
    }
    if (ulOk("cave") && stkAll() >= 300 && vanRoad() < vanMax()) add(70, "🚐", `Vender ${eur(stkAll())} em mercadoria`, "Uma carrinha leva-a a um negociante", 'data-now="vd"');
    const pc = Math.floor(pendAll());
    if (pc >= 100) add(65, "💶", `Recolher ${eur(pc)} dos negócios`, "Dinheiro limpo à espera", 'data-now="col"');
    const la = Math.min(Math.floor(sujo), lavAll());
    if (la >= 500) add(55, "🧺", `Lavar ${eur(la)} de dinheiro sujo`, "Nos negócios: o sujo passa a limpo", 'data-now="lav"');
    if (PB.day.n < DAY_MAX) add(50, "⚡", "Fazer uma atividade da Rotina", `${PB.day.n} de ${DAY_MAX} pacotes ganhos hoje`, 'data-td="rotina"');
    if (gk < 0 || hxLeft()) {
      const rp = Math.max(0, HXR - hxRep().length);
      if (rp && GO.some((g) => done[g.id]) && !hxLeft(true)) add(40, "🔁", "Repetir um golpe", `Restam ${rp} esta semana · ganha estrelas ⭐`, 'data-td="golpe"');
    }
    return L.sort((a, b) => b.pr - a.pr).slice(0, 4);
  }
  function nowUI() {
    try {
      fsUI();
    } catch (e) {}
    const el = $("nowBox");
    if (!el) return;
    const L = nowList();
    el.innerHTML = `<div class="nowb"><h2>👉 O que fazer agora</h2>${
      L.length
        ? `<div class="nowl">${L.map((x) => `<button class="nowi" ${x.at}><em>${x.e}</em><span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span><i aria-hidden="true">›</i></button>`).join("")}</div>`
        : `<p class="nowok">✅ Está tudo em dia. Os negócios continuam a render e as caves a produzir. Volta mais logo.</p>`
    }</div>`;
  }
  /* uma linha por baixo de cada menu a explicar o ecrã */
  function thText() {
    return {
      "inicio:hoje": "📅 O resumo do dia: notícias e tempo, o que fazer agora, prémios diários e missões.",
      "inicio:rotina": "⚡ Atividades reais (estudar, ler, treinar) que dão pacotes.",
      "inicio:fam": "👨‍👩‍👧 A família: toca numa pessoa para veres o perfil, mandar mensagem ou propor troca.",
      "inicio:conq": "🏆 Conquistas e estilos de carta que já desbloqueaste.",
      "inicio:historia": "📖 A história da Família Venera e o guia de cada parte do jogo.",
      "inicio:cfg": "⚙️ Som, avisos no telemóvel, cópia de segurança e modo leve.",
      "colecao:album": "🎴 Todas as cartas. Toca numa para a ver, melhorar e equipar.",
      "colecao:bairros": "🗺️ Cada carta é de uma zona. Junta as de um bairro para ganhares medalhas e bónus.",
      "colecao:com": "💬 O bairro comenta os golpes e aparecem candidatos à equipa.",
      "golpes:golpes": "🎯 Escolhe um golpe, vê a equipa e a % de sucesso. Um golpe novo por semana e 3 repetições. Cada golpe dá até 3 ⭐.",
      "golpes:plan": "📋 Escolhe quem entra em cada papel, o equipamento e as táticas antes do golpe.",
      "golpes:gym": "🏋️ As cartas treinam em tempo real e ganham +1 para sempre numa estatística.",
      "golpes:equipa": "👥 A Velha Guarda, as equipas guardadas (até 8 pessoas) e os laços entre cartas.",
      "golpes:rivais": "⚔️ As três gangues revezam-se a atacar os teus negócios. Defende carta a carta, como no duelo.",
      "policia:ops": "🚔 Do outro lado da lei: resolve casos com as cartas da polícia.",
      "policia:piquete": "🚨 Onde anda a polícia hoje. Evita essas zonas nos golpes e nas carrinhas.",
      "policia:efetivos": "👮 As cartas da polícia que já encontraste.",
      "mapa:mapa": "🗺️ Zonas, negócios, golpes, negociantes 🤝 e túneis 🟫. Toca num sítio para veres o que há lá.",
      "mapa:base": "🏠 O esconderijo: melhora as salas para teres bónus nos golpes e na defesa.",
      "negocios:meus": "💼 Os teus negócios: recolhe o limpo, lava o sujo e gere cada um em ⚙️ Gerir.",
      "negocios:caves": "🕳️ Operações nas caves: produzem mercadoria e fazem subir a investigação.",
      "negocios:vendas": "🚐 Manda carrinhas vender a mercadoria aos negociantes de cada zona.",
      "negocios:venda": "🛒 Negócios que podes comprar com a carta do negócio.",
      "loja:pk": "🎴 Pacotes de cartas: o diário, o dourado e os especiais.",
      "loja:mn": "🕶️ Cartas raras a pronto e o leilão de domingo.",
      "loja:sv": "🧺 Lavar dinheiro, esconder a Família e chamar a advogada.",
    };
  }
  function thUpd() {
    const T = thText();
    document.querySelectorAll("nav.gsub").forEach((nv) => {
      const p = nv.nextElementSibling;
      if (!p || !p.classList.contains("thelp")) return;
      const b = nv.querySelector('button[aria-pressed="true"]');
      if (!b) return;
      const s = b.dataset.is || b.dataset.cms || b.dataset.gs || b.dataset.pss || b.dataset.mss || b.dataset.nss || b.dataset.ls,
        t = T[nv.dataset.view + ":" + s] || "",
        q = p.firstElementChild;
      if (q && q.textContent !== t) q.textContent = t;
      if (q) q.hidden = !t;
    });
  }
  function thInit() {
    if (thInit.done) return;
    thInit.done = 1;
    document.querySelectorAll("nav.gsub").forEach((nv) => {
      if (nv.nextElementSibling && nv.nextElementSibling.classList.contains("thelp")) return;
      const d = document.createElement("div");
      d.className = "thelp";
      d.dataset.view = nv.dataset.view;
      d.innerHTML = `<p class="wrap"></p>`;
      d.hidden = nv.hidden;
      nv.after(d);
    });
    thUpd();
    let q = 0;
    new MutationObserver(() => {
      if (q) return;
      q = 1;
      requestAnimationFrame(() => {
        q = 0;
        thUpd();
      });
    }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["aria-pressed"] });
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-now]");
    if (!t) return;
    const k = t.dataset.now;
    if (k === "pack") $("openBtn").click();
    else if (k === "vd") vdOpen(null, null);
    else if (k === "col") collect(null);
    else if (k === "lav") {
      NSUB = "meus";
      go("negocios");
    }
  });
  thInit();
  nwUI();
  nowUI();
  dfUI();
  setInterval(() => {
    if (!document.hidden && document.body.dataset.v === "inicio") {
      nowUI();
      dfUI();
    }
  }, 30000);
