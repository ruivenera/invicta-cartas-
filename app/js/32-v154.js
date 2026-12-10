  /* ================= Invicta 15.4: começo do zero, prémios espaçados, rivais à vez e perfis da família ================= */
  /* Só funções e var aqui: o ecrã é desenhado antes de este módulo correr. */
  var FPRF = null;

  /* ---------- pacotes de iniciante: 3 pacotes, com uma pessoa e um equipamento garantidos ---------- */
  function spDraw() {
    ST.sp = Math.max(0, (ST.sp || 0) - 1);
    const out = [draw(false), draw(false), draw(false)],
      low = (c) => (c.r === "Comum" || c.r === "Rara") && !c.hx && !c.ed && !c.cap && !c.holo && relOk(c),
      isPer = (c) => !c.kind && !["L", "S", "R", "CP", "LL", "lx", "V", "VG"].includes(c.f) && !/^Velha Guarda/.test(c.role || "") && low(c),
      isGear = (c) => c.kind === "gear" && low(c),
      pick = (f) => {
        const l = D.filter(f);
        return l.length ? l[Math.floor(Math.random() * l.length)] : null;
      };
    if (!D.some((c) => cnt[c.i] && !c.kind && c.f !== "L" && c.f !== "S") && !out.some(isPer)) {
      const p = pick(isPer);
      if (p) out[0] = p;
    }
    if (!D.some((c) => cnt[c.i] && c.kind === "gear") && !out.some((c) => c.kind === "gear")) {
      const g = pick(isGear);
      if (g) out[1] = g;
    }
    return out;
  }
  /* ---------- prémio diário: dinheiro todos os dias, pacote grátis de 3 em 3 dias ---------- */
  function dyDays(a, b) {
    const p = (s) => {
      const [y, m, d] = String(s).split("-").map(Number);
      return Date.UTC(y, m - 1, d);
    };
    return Math.round((p(b) - p(a)) / 864e5);
  }
  function dyPackOk_() {
    return !DY.p || dyDays(DY.p, today()) >= 3;
  }
  function dyPackLeft_() {
    return DY.p ? Math.max(0, 3 - dyDays(DY.p, today())) : 0;
  }
  /* no dia em que se começa não há prémio: o primeiro é o Pacote Dourado do dia seguinte */
  function dyFirst_() {
    return !!(ST.ini && !ST.g1 && dkey(new Date(ST.ini)) === today());
  }
  /* ---------- o primeiro negócio que sair fica teu sem pagar ---------- */
  function fbCheck_() {
    if (ST.fb) return;
    if (BIZ.some((c) => biz[c.i])) {
      ST.fb = 1;
      return;
    }
    const c = BIZ.find((x) => cnt[x.i] && (!x.bz || !x.bz.req || done[x.bz.req]) && !(typeof gqOwner === "function" && gqOwner(x)));
    if (!c) return;
    biz[c.i] = Date.now();
    ST.fb = 1;
    save();
    setTimeout(() => {
      try {
        note(`${(c.lk && c.lk.em) || "🏪"} ${c.nm} é teu, sem pagar: o primeiro negócio que sai num pacote fica logo contigo. Rende ${eur(bInc(c))} por hora e abre as 🕳️ caves.`);
        zone();
        hud();
      } catch (e) {}
    }, 400);
  }
  /* ---------- ficha criminal: o cartaz mostra quem fez o último golpe ---------- */
  function fichaPoster_() {
    const pp = document.querySelector(".poster .pp"),
      nm = document.querySelector(".poster .nm");
    if (!pp) return;
    const lt = ST.lt && ST.lt.length ? ST.lt : (ST.win || 0) > 0 ? Object.entries(US).filter(([i, u]) => D[i] && !D[i].kind && u.g).sort((a, b) => b[1].g - a[1].g).map(([i]) => +i) : [],
      L = lt
        .map((i) => D[i])
        .filter((c) => c && cnt[c.i])
        .slice(0, 4),
      k = L.map((c) => c.i).join(",") || "-";
    if (pp.dataset.k === k) return;
    pp.dataset.k = k;
    pp.className = "pp n" + Math.max(2, L.length);
    pp.innerHTML = L.length ? L.map((c) => `<div>${art(c)}</div>`).join("") : `<div class="pq">?</div><div class="pq">?</div>`;
    if (nm) nm.textContent = L.length ? L.map((c) => c.nm).join(" · ") : "Ainda sem golpes: o cartaz espera pela primeira equipa";
    nm && nm.classList.toggle("lng", L.length > 2);
  }
  /* ---------- rivais: as três gangues revezam-se nos ataques ---------- */
  function rvOrd() {
    return ["R", "LL", "CP"];
  }
  function rvGq(k) {
    return gqL().find((g) => g.k === k) || gqL()[0];
  }
  function rvG() {
    return rvGq((RV.a && RV.a.g) || "R");
  }
  function rvNextG() {
    return rvGq(rvOrd()[(RV.gi || 0) % 3]);
  }
  function rvBoss(k) {
    return D.find((c) => c.f === k && /^Chefe/.test(c.role || "")) || D.find((c) => c.f === k && !c.kind) || null;
  }
  function rvLow(n) {
    return String(n).replace(/^Os /, "os ").replace(/^A /, "a ");
  }
  function rvVb(n, pl, sg) {
    return /^A /.test(String(n)) ? sg : pl;
  }
  function rvDe(n) {
    return String(n).replace(/^Os /, "dos ").replace(/^A /, "da ");
  }
  function rvLines(k, win) {
    if (k === "CP")
      return win
        ? [
            "{a} trocou o dinheiro da caixa por rolhas. A Confraria só reparou em Gaia.",
            "{a} fechou a rua com duas esplanadas e a Confraria teve de fugir de rabelo.",
            "O Bento Tanoeiro tentou levar o cofre dentro de uma pipa, mas {a} rolou-a de volta para dentro.",
            "{a} encheu o negócio de turistas. A Confraria não gosta de testemunhas e foi-se embora.",
          ]
        : [
            "A Confraria meteu a caixa registadora numa pipa e levou-a rio abaixo.",
            "A Leonor das Caves distraiu toda a gente com uma visita guiada e, no fim, faltava o dinheiro.",
            "{a} chegou tarde: só encontrou uma rolha de cortiça em cima do balcão.",
          ];
    if (k === "LL")
      return win
        ? [
            "{a} cortou a amarra da lancha e os Lobos ficaram a ver o dinheiro a boiar.",
            "O Bruto do Cais tentou arrombar a porta, mas {a} já estava do outro lado com um balde de gelo.",
            "{a} avisou a capitania. Os Lobos fugiram para Leixões sem levar nada.",
            "{a} trocou o saco do dinheiro por um saco de carapaus. Os Lobos só repararam na lota.",
          ]
        : [
            "Os Lobos entraram pelas traseiras a cheirar a peixe e levaram a caixa registadora.",
            "A Esperança Varina levou o dinheiro na canastra, debaixo das sardinhas.",
            "{a} chegou tarde: só encontrou uma escama de peixe em cima do balcão.",
          ];
    return win ? RVWIN : RVLOSE;
  }
  /* ---------- mais falas do Porto e conversas a dois no grupo da equipa ---------- */
  function chatMore() {
    if (chatMore.ok) return;
    chatMore.ok = 1;
    const M = {
      cofre: ["Este cofre é mais teimoso que um tripeiro em dia de jogo.", "Fechadura alemã? Abre-se com paciência e um galão.", "Atão, quem é que fechou isto com tanta força, carago?"],
      hacker: ["Pus o semáforo da Rotunda da Boavista a piscar. Foi sem querer, juro.", "O wi-fi do café ao lado da esquadra não tem password. Bô, isso não se faz."],
      vigia: ["Do Miradouro da Vitória vejo tudo. Até o piquete a comer uma bifana.", "Passou uma carrinha da Confraria na Ribeira. Ia carregada até ao tejadilho.", "Os Lobos andam a rondar o mercado de Matosinhos. Cheira-me a peixe."],
      disfarce: ["Hoje fui turista na Torre dos Clérigos. Paguei bilhete e tudo.", "Vesti-me de estudante da praxe. Ninguém olha duas vezes para um caloiro."],
      fuga: ["Pela VCI chego a Gaia em sete minutos. Seis se o semáforo for meu amigo.", "Conheço as vielas da Sé de olhos fechados. Já fugi delas assim."],
      tiro: ["Na Feira de São Mateus ganhei três ursos. O dono pediu-me para não voltar.", "No São João acertei com o martelinho num polícia. Foi sem querer, ele riu-se."],
      cerebro: ["Atão, o plano é simples: entra, sai e ninguém vê nada.", "Primeiro uma francesinha, depois o golpe. Sempre por esta ordem.", "Se o piquete passa às dez, nós passamos às dez e cinco. Não há que enganar."],
      musculo: ["Carreguei as grades de cerveja da tasca todas sozinho. O dono ainda me deu uma bifana.", "Ó meu, se for preciso empurro a carrinha até Matosinhos."],
    };
    Object.keys(M).forEach((k) => {
      if (GENL[k]) GENL[k].push(...M[k]);
    });
  }
  function chatDuo() {
    return [
      ["Ó {b}, já comeste uma francesinha hoje?", "Ainda não, carago. Depois do golpe pago eu."],
      ["{b}, o piquete passou duas vezes na Boavista.", "Deixa passar. Nós vamos pela Constituição."],
      ["Ó {b}, vais ao São João este ano?", "Vou, e levo o martelinho mais pesado da Invicta."],
      ["{b}, viste o jogo ontem no Dragoeiro?", "Nem me fales. Até o árbitro parecia da Confraria."],
      ["Ó {b}, a ponte de cima está outra vez em obras.", "Então vamos pela do Infante, que é mais bonita."],
      ["{b}, deixa-me ver o plano mais uma vez.", "Outra vez? Já o sabes de cor, carago."],
      ["Ó {b}, trouxeste os bolos de arroz?", "Trouxe dois. Um é para quem ficar de vigia."],
      ["{b}, os Lobos da Lota andam a rondar Matosinhos.", "Que rondem. Hoje o peixe é nosso."],
      ["Ó {b}, está a chover outra vez no Porto.", "No Porto não chove, molha-se. É diferente."],
      ["{b}, a tua tia da Foz ainda tem aquele carro antigo?", "Tem, mas só o tira para ir à missa e ao pão."],
      ["Ó {b}, os Corvos voltaram a Campanhã.", "Bô, os Corvos voltam sempre. Como as gaivotas."],
      ["{b}, quem ficou com o último pastel de nata?", "Não fui eu. Mas também não foi o pastel que fugiu sozinho."],
      ["Ó {b}, sabes onde fica a esquadra nova?", "Sei, é ao lado da tasca. Os polícias almoçam lá todos os dias."],
      ["{b}, amanhã há feira em Espinho.", "Então vou de disfarce de peixeiro. Ninguém desconfia de quem vende carapau."],
    ];
  }
  function chatDuoTick() {
    const ps = D.filter((c) => !c.kind && cnt[c.i] && c.f !== "L" && c.f !== "S");
    if (ps.length < 2) return null;
    const a = ps[Math.floor(Math.random() * ps.length)],
      o = ps.filter((c) => c.i !== a.i),
      b = o[Math.floor(Math.random() * o.length)],
      L = chatDuo(),
      d = L[Math.floor(Math.random() * L.length)],
      nm = (c) => c.nm.split(" ")[0];
    return [
      { i: a.i, t: d[0].replace("{b}", nm(b)) },
      { i: b.i, t: d[1].replace("{b}", nm(a)) },
    ];
  }
  /* ---------- perfis da família, mensagens e trocas ---------- */
  function fpMember(pid) {
    const v = famLoad(),
      j = v.st;
    return j && j.ms ? j.ms.find((m) => m.pid === pid) : null;
  }
  function fpDuels(j, pid) {
    let w = 0,
      l = 0;
    ((j && j.dl) || []).forEach((x) => {
      if (x.a === pid) x.sc[0] > x.sc[1] ? w++ : x.sc[0] < x.sc[1] && l++;
      else if (x.d === pid) x.sc[1] > x.sc[0] ? w++ : x.sc[1] < x.sc[0] && l++;
    });
    return [w, l];
  }
  function fpOpen(pid) {
    if (!fpMember(pid)) return;
    TRD = null;
    FPRF = pid;
    fprUI();
    if (!$("dFam").open) $("dFam").showModal();
  }
  function fprUI_() {
    const box = $("famDlg"),
      v = famLoad(),
      j = v.st,
      m = FPRF && fpMember(FPRF);
    if (!box || !m || !j) return;
    const me = m.pid === v.pid,
      p = me ? famPub() : m.pub || {},
      n = +p.n || 0,
      N = +p.N || D.length,
      pc = Math.min(100, Math.round((n / Math.max(1, N)) * 100)),
      rk = RANKS[Math.max(0, Math.min(RANKS.length - 1, +p.rk || 0))],
      [dw, dlo] = fpDuels(j, m.pid),
      top = (p.top || []).filter((x) => Array.isArray(x) && D[x[0]]),
      dms = (j.dm || []).filter((x) => (x.de === m.pid && x.para === v.pid) || (x.de === v.pid && x.para === m.pid)).slice(-30),
      keep = $("fpTx") ? $("fpTx").value : "",
      stat = (e, t, val) => `<div><em>${e}</em><b>${val}</b><span>${t}</span></div>`;
    box.innerHTML = `<div class="famd fpf"><div class="fph"><span class="famav">${esc(m.av || "🙂")}</span><div><h2 class="hti">${esc(m.nm)}${me ? " (tu)" : ""}${m.pid === j.dono ? " 👑" : ""}</h2><small>${esc(rk ? rk[1] : "Carteirista")} · nível ${+p.lv || 1} · ${me ? "agora" : famAgo(m.t)}</small></div></div>
  <div class="fpgb"><div class="fpbt"><b>🎴 ${n}/${N}</b><span>cartas na coleção · ${pc}%</span></div><i><s style="width:${pc}%"></s></i></div>
  <div class="fpst">${stat("🎯", "golpes ganhos", (+p.gw || 0) + (p.ga ? `/${+p.ga}` : ""))}${stat("⭐", "estrelas nos golpes", +p.gs || 0)}${stat("📈", "reputação", (+p.rep || 0).toLocaleString("pt-PT"))}${stat("🎴", "pacotes abertos", +p.pk || 0)}${stat("🏪", "negócios", +p.nb || 0)}${stat("⚔️", "duelos", `${dw}V ${dlo}D`)}${stat("🔁", "repetidas", (p.dup || []).length)}${stat("✨", "XP da temporada", +p.xp || 0)}</div>
  ${wlFamHTML(p, me)}<h3 class="hq">🎯 Cartas mais usadas</h3>${
    top.length
      ? `<div class="fptop">${top
          .map(([i, u]) => {
            const c = D[i],
              k = !!cnt[i];
            return `<div class="fpc ${k ? "" : "hidc"}"><span class="im">${pic(c)}</span><b>${k ? esc(c.nm) : "Carta por descobrir"}</b><small>${esc(c.r)} · ${u}×</small></div>`;
          })
          .join("")}</div>`
      : `<p class="famnote">${me ? "Ainda não usaste cartas em golpes ou duelos." : "Ainda não há cartas usadas. Atualiza quando esta pessoa jogar."}</p>`
  }${
    me
      ? `<p class="famnote">É assim que a família te vê. O nome e o boneco mudam-se em ⚙️ O teu perfil na família.</p>`
      : `<div class="fpact"><button class="hgo" data-fptrd="${m.pid}">🔄 Propor troca</button><button class="sec" data-fpdl>⚔️ Duelo</button></div>
  <h3 class="hq">💬 Mensagens</h3><div class="fpmsg" id="fpMsg">${
    dms.length
      ? dms.map((x) => `<div class="fpm ${x.de === v.pid ? "eu" : ""}"><p>${esc(x.tx)}</p><small>${famAgo(x.t)}</small></div>`).join("")
      : `<p class="famnote">Ainda não falaram. Manda a primeira mensagem.</p>`
  }</div><div class="fpin"><input id="fpTx" maxlength="200" placeholder="Escreve a ${esc(m.nm)}…" autocomplete="off" value="${esc(keep)}"><button class="hgo" data-fpsend>Enviar</button></div>`
  }<div class="dact"><button class="sec" data-fpclose>Fechar</button></div></div>`;
    const mb = $("fpMsg");
    if (mb) mb.scrollTop = mb.scrollHeight;
  }
  async function fpSend() {
    const i = $("fpTx"),
      tx = ((i && i.value) || "").trim().slice(0, 200),
      v = famLoad();
    if (!tx || !FPRF || !v.code) return;
    if (fpSend.busy) return;
    fpSend.busy = 1;
    const r = await famPost(v.code + "/msg", { ...famAuth(), to: FPRF, tx });
    fpSend.busy = 0;
    if (r.j && r.j.ok) {
      if ($("fpTx")) $("fpTx").value = "";
      famView(r.j);
      fprUI();
      sfx("click");
    } else toast("💬 " + ((r.j && r.j.err) || "Não deu para enviar."));
  }
  /* depois de cada sincronização: avisa de mensagens novas e atualiza o perfil aberto */
  function fpAfter_(j) {
    const v = famLoad(),
      L = ((j && j.dm) || []).filter((x) => x.para === v.pid),
      top = L.reduce((a, x) => Math.max(a, x.id), 0);
    if (v.dms == null) v.dms = top;
    else if (top > v.dms) {
      const x = L.filter((y) => y.id > v.dms).pop();
      v.dms = top;
      if (x && !(FPRF === x.de && $("dFam") && $("dFam").open)) toast(`💬 ${famName(x.de)}: ${x.tx.slice(0, 80)}`);
    }
    if ($("dFam") && $("dFam").open && FPRF && !TRD) fprUI();
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const pf = t.closest("[data-fprf]");
    if (pf) return fpOpen(pf.dataset.fprf);
    if (t.closest("[data-fpsend]")) return fpSend();
    const tr = t.closest("[data-fptrd]");
    if (tr) {
      const v = famLoad();
      if (!famDup().length) return toast("🔄 Ainda não tens cartas repetidas para trocar. Abre mais pacotes!");
      FPRF = null;
      TRD = { to: tr.dataset.fptrd, give: null, want: undefined, q: "" };
      famTradeUI();
      return;
    }
    if (t.closest("[data-fpdl]")) {
      FPRF = null;
      if ($("dFam").open) $("dFam").close();
      toast("⚔️ Os duelos da família estão em 📅 Início › 👨‍👩‍👧 Família, logo acima das trocas.");
      return;
    }
    if (t.closest("[data-fpclose]")) {
      FPRF = null;
      if ($("dFam").open) $("dFam").close();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.target && e.target.id === "fpTx" && e.key === "Enter") {
      e.preventDefault();
      fpSend();
    }
  });
  document.addEventListener(
    "close",
    (e) => {
      if (e.target && e.target.id === "dFam") FPRF = null;
    },
    true,
  );
