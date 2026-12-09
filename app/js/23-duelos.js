  /* ================= Invicta 14.4: duelos da família ================= */
  /* Jornada semanal (de segunda a domingo) a partir de 14 de dezembro de 2026: desafias cada pessoa da família uma vez.
     Equipa de 5 pessoas com orçamento de 14 pontos; 5 rounds; nos rounds ímpares atacas tu (Truque, Força ou Conversa),
     nos pares escolhe a equipa do outro (que joga sozinha, com a ordem e a tática que o dono deixou).
     Três trunfos por duelo: Espiar, Adrenalina e Golpe de mestre (minijogo). Só funções e var aqui. */
  var DLM = null;
  function dlT0() {
    return new Date(2026, 11, 14).getTime();
  }
  function dlOpen() {
    return Date.now() >= dlT0();
  }
  function dlJor() {
    return Math.floor((Date.now() - dlT0()) / (7 * 864e5)) + 1;
  }
  function dlWk(t) {
    const d = new Date(t || Date.now()),
      u = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())),
      dn = u.getUTCDay() || 7;
    u.setUTCDate(u.getUTCDate() + 4 - dn);
    const y = u.getUTCFullYear();
    return y + "-W" + String(Math.ceil(((u - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7)).padStart(2, "0");
  }
  function dlS() {
    if (!ST.dl || typeof ST.dl !== "object") ST.dl = {};
    const S = ST.dl;
    S.c = Array.isArray(S.c) ? S.c : [];
    S.tac = S.tac || "eq";
    S.seen = S.seen || {};
    return S;
  }
  function dlCost(c) {
    return { Comum: 1, Rara: 2, Épica: 3, Lendária: 4, Mítica: 5, Secreta: 4 }[c.r] || 2;
  }
  function dlBud() {
    return 14;
  }
  function dlElig(c) {
    return !!c && !c.kind && !!cnt[c.i];
  }
  function dlPow(c) {
    return est(c).reduce((a, b) => a + b, 0);
  }
  function dlTacs() {
    return [
      ["rap", "⚡ Ataque rápido", "+1 nos rounds 1 e 2"],
      ["eq", "⚖️ Equilibrada", "+2 no round 3"],
      ["res", "🛡️ Resistência", "+1 nos rounds 4 e 5"],
    ];
  }
  function dlTacB(tac, r) {
    if (!tac || tac === "none") return 0;
    return tac === "rap" ? (r < 2 ? 1 : 0) : tac === "res" ? (r >= 3 ? 1 : 0) : r === 2 ? 2 : 0;
  }
  /* a melhor equipa que cabe no orçamento (para quem ainda não escolheu) */
  function dlAuto() {
    const L = D.filter(dlElig).sort((a, b) => dlPow(b) - dlPow(a)),
      out = [];
    let spent = 0;
    for (const c of L) {
      if (out.length >= 5) break;
      const k = dlCost(c),
        left = 5 - out.length - 1;
      if (spent + k + left <= dlBud()) {
        out.push(c.i);
        spent += k;
      }
    }
    return out;
  }
  function dlTeam() {
    const S = dlS();
    let t = S.c.filter((i) => dlElig(D[i]));
    const cost = t.reduce((a, i) => a + dlCost(D[i]), 0);
    if (t.length !== 5 || cost > dlBud()) t = dlAuto();
    return t;
  }
  function dlBonds(ids) {
    const s = new Set();
    LIDX.forEach((b) => {
      if (b.ids.every((i) => ids.includes(i))) b.ids.forEach((i) => s.add(i));
    });
    return s;
  }
  function dlSnap() {
    const ids = dlTeam();
    if (ids.length < 5) return null;
    const bd = dlBonds(ids);
    return { c: ids.map((i) => ({ i, nm: D[i].nm, r: D[i].r, st: est(D[i]).map((v) => v + (bd.has(i) ? 1 : 0)), lc: bd.has(i) ? 1 : 0, eq: dlEqSnap(i) })), tac: dlS().tac };
  }
  /* equipa de treino: a Velha Guarda em versão de aquecimento */
  function dlBot() {
    const nm = ["Carlos Fidalgo", "Palmira Félix", "Nuno Venera", "Alessandra Fidalgo", "Sónia Soares"];
    return {
      nm: "Velha Guarda (treino)",
      av: "👑",
      dt: {
        c: nm.map((n, k) => {
          const c = D.find((x) => x.nm === n) || D[k];
          return { i: c.i, nm: c.nm, r: c.r, st: c.st.map((v) => Math.max(3, v - 3 + (k % 2))), lc: 0 };
        }),
        tac: ["rap", "eq", "res"][Math.floor(Math.random() * 3)],
      },
    };
  }
  /* ---------- resultados, tabela e prémios ---------- */
  function dlRes(j, wk) {
    return ((j && j.dl) || []).filter((x) => x.wk === wk);
  }
  function dlTable(j, wk) {
    const T = {};
    ((j && j.ms) || []).forEach((m) => (T[m.pid] = { pid: m.pid, nm: m.nm, av: m.av, J: 0, V: 0, E: 0, D: 0, P: 0, rf: 0, rc: 0 }));
    dlRes(j, wk).forEach((x) => {
      const A = T[x.a],
        B = T[x.d];
      if (!A || !B) return;
      const [a, b] = x.sc;
      A.J++;
      B.J++;
      A.rf += a;
      A.rc += b;
      B.rf += b;
      B.rc += a;
      if (a > b) {
        A.V++;
        A.P += 3;
        B.D++;
      } else if (a < b) {
        B.V++;
        B.P += 3;
        A.D++;
      } else {
        A.E++;
        B.E++;
        A.P++;
        B.P++;
      }
    });
    return Object.values(T).sort((a, b) => b.P - a.P || b.rf - b.rc - (a.rf - a.rc) || a.nm.localeCompare(b.nm, "pt"));
  }
  function dlAfter(j) {
    const S = dlS(),
      me = famLoad().pid,
      wk = dlWk(),
      pw = dlWk(Date.now() - 7 * 864e5);
    let ch = false;
    ((j && j.dl) || []).forEach((x) => {
      if (x.d !== me || S.seen[x.id] || (x.wk !== wk && x.wk !== pw)) return;
      S.seen[x.id] = 1;
      ch = true;
      const a = (j.ms.find((m) => m.pid === x.a) || {}).nm || "Alguém";
      if (x.sc[1] > x.sc[0]) {
        sxAdd(50, "duelo");
        toast(`🛡️ A tua equipa defendeu-se de ${a}: ${x.sc[1]}-${x.sc[0]}! +50 XP`, "ok");
      } else if (x.sc[1] < x.sc[0]) toast(`⚔️ ${a} venceu a tua equipa ${x.sc[0]}-${x.sc[1]}. Desafia-o de volta!`);
      else toast(`⚔️ Empataste com ${a}: ${x.sc[0]}-${x.sc[1]}.`);
    });
    // campeão da semana passada (uma vez)
    if (dlOpen() && S.chp !== pw && dlRes(j, pw).length) {
      S.chp = pw;
      ch = true;
      const T = dlTable(j, pw),
        top = T[0] && T[0].P;
      if (top > 0 && T.filter((x) => x.P === top).some((x) => x.pid === me)) {
        PB.g++;
        sxAdd(250, "duelo");
        S.cw = (S.cw || 0) + 1;
        famMu("duelo", "foi o campeão dos duelos da semana! 🏆");
        sfx("Mítica");
        toast("🏆 Foste o campeão dos duelos da semana passada: +1 Pacote Dourado e +250 XP!", "ok");
      }
    }
    for (const k of Object.keys(S.seen)) if (+k < ((j.dl || [])[0] || { id: 0 }).id - 500) delete S.seen[k];
    if (S.pend) dlFlush();
    if (ch) save();
  }
  /* ---------- o painel dos duelos na Família ---------- */
  function dlHTML() {
    const v = famLoad(),
      j = v.st,
      me = v.pid;
    if (!j) return "";
    const others = j.ms.filter((m) => m.pid !== me),
      wk = dlWk(),
      R = dlRes(j, wk),
      tm = dlTeam(),
      days = Math.max(0, Math.ceil((dlT0() - Date.now()) / 864e5));
    let h = `<div class="dlhub"><div class="t1h"><b>⚔️ Duelos da família</b><span>${dlOpen() ? `Jornada ${dlJor()} · até domingo` : `começam a 14 de dezembro`}</span></div>`;
    if (!dlOpen())
      h += `<p class="dlp1">Os duelos abrem na <b>segunda-feira, 14 de dezembro</b>${days ? ` (faltam ${days} dia${days > 1 ? "s" : ""})` : ""}. Depois há uma jornada por semana: desafias cada pessoa da família uma vez e a tua equipa defende-se sozinha dos desafios dos outros. Monta a equipa e treina já.</p>`;
    else {
      h += `<div class="dlops">${
        others
          .map((m) => {
            const mine = R.find((x) => x.a === me && x.d === m.pid),
              theirs = R.find((x) => x.a === m.pid && x.d === me),
              res = mine ? (mine.sc[0] > mine.sc[1] ? "✅" : mine.sc[0] < mine.sc[1] ? "❌" : "🤝") + ` ${mine.sc[0]}-${mine.sc[1]}` : "";
            return `<div class="dlop"><span class="famav">${esc(m.av || "🙂")}</span><div><b>${esc(m.nm)}</b><small>${m.dt ? `Equipa pronta · ${dlTacs().find((t) => t[0] === m.dt.tac) ? "tática secreta" : ""}` : "Ainda sem equipa: tem de abrir a app"}${theirs ? ` · desafiou-te: ${theirs.sc[0]}-${theirs.sc[1]}` : ""}</small></div>${
              mine ? `<span class="dlres">${res}</span>` : `<button class="hgo" data-dlvs="${m.pid}" ${m.dt && tm.length === 5 ? "" : "disabled"}>⚔️ Desafiar</button>`
            }</div>`;
          })
          .join("") || `<p class="famnote">Convida alguém para a família para haver duelos.</p>`
      }</div>`;
      const T = dlTable(j, wk);
      if (others.length)
        h += `<table class="dltab"><thead><tr><th></th><th>Jornada ${dlJor()}</th><th>J</th><th>V</th><th>E</th><th>D</th><th>Pts</th></tr></thead><tbody>${T.map(
          (r, k) => `<tr class="${r.pid === me ? "me" : ""}"><td>${k + 1}.</td><td>${esc(r.av || "")} ${esc(r.nm)}</td><td>${r.J}</td><td>${r.V}</td><td>${r.E}</td><td>${r.D}</td><td><b>${r.P}</b></td></tr>`,
        ).join("")}</tbody></table><p class="famnote">Vitória 3 pontos, empate 1. Quem acabar a semana em 1.º ganha um Pacote Dourado e 250 XP.</p>`;
    }
    h += `${tm.length < 5 ? `<p class="famnote">Precisas de pelo menos 5 cartas de pessoas para teres equipa.</p>` : `<div class="dlmini">${tm.map((i) => `<span class="im" title="${esc(D[i].nm)}">${pic(D[i])}</span>`).join("")}</div>`}<div class="ftra"><button class="sec" data-dlteam>🃏 A tua equipa</button><button class="sec" data-dltreino ${tm.length < 5 ? "disabled" : ""}>🥊 Treinar</button></div></div>`;
    return h;
  }
  /* ---------- editor da equipa ---------- */
  var DLED = null;
  function dlTeamOpen() {
    DLED = { c: dlTeam().slice(), tac: dlS().tac };
    dlTeamUI();
    if (!$("dDuel").open) $("dDuel").showModal();
  }
  function dlTeamUI() {
    const E = DLED,
      spent = E.c.reduce((a, i) => a + dlCost(D[i]), 0),
      L = D.filter(dlElig).sort((a, b) => dlPow(b) - dlPow(a)),
      bd = dlBonds(E.c);
    $("dlBox").innerHTML = `<div class="dld"><h2 class="hti">🃏 A tua equipa de duelo</h2><p class="hp">Escolhe 5 pessoas. Cada raridade custa pontos e tens ${dlBud()}: Comum 1, Rara 2, Épica 3, Lendária 4, Mítica 5. Duas cartas com laço de família na mesma equipa ganham +1 em tudo. A ordem é a que a tua equipa usa quando te desafiam.</p><div class="dlbud"><i><s style="width:${Math.min(100, (spent / dlBud()) * 100)}%"></s></i><b>${spent} / ${dlBud()} pontos · ${E.c.length} / 5 cartas</b></div><ol class="dlord">${E.c
      .map(
        (i, k) =>
          `<li><span class="im">${pic(D[i])}</span><div><b>${esc(D[i].nm)}${bd.has(i) ? " 💞" : ""}</b><small>${esc(D[i].r)} · ${dlCost(D[i])} pts · ${STN.map((s, q) => s.slice(0, 3) + " " + (est(D[i])[q] + (bd.has(i) ? 1 : 0))).join(" · ")}</small></div><button class="sec" data-dlup="${k}" ${k ? "" : "disabled"} aria-label="Subir">↑</button><button class="sec" data-dlrm="${i}" aria-label="Tirar">✕</button></li>`,
      )
      .join("")}</ol><h3 class="hq">Tática da defesa</h3><div class="afcs">${dlTacs()
      .map(([k, n, d]) => `<button class="afc" data-dltac="${k}" aria-pressed="${E.tac === k}">${n} <small>${d}</small></button>`)
      .join("")}</div><h3 class="hq">As tuas pessoas</h3><div class="fcis">${L.slice(0, 80)
      .map((c) => {
        const on = E.c.includes(c.i),
          fits = on || (E.c.length < 5 && spent + dlCost(c) <= dlBud());
        return `<button class="fci ${on ? "sel" : ""}" data-dladd="${c.i}" ${fits ? "" : "disabled"}><span class="im">${pic(c)}</span><b>${esc(c.nm)}</b><small>${esc(c.r)} · ${dlCost(c)} pts · força ${dlPow(c)}</small>${on ? "<i>✓ na equipa</i>" : ""}</button>`;
      })
      .join("")}</div><div class="ftra"><button class="hgo" data-dlsave ${E.c.length === 5 ? "" : "disabled"}>💾 Guardar equipa</button><button class="sec" data-dlauto>✨ Escolher por mim</button><button class="sec" data-close>Fechar</button></div></div>`;
  }
  /* ---------- o duelo ---------- */
  function dlCard(x, cls, show) {
    const c = D[x.i] && D[x.i].nm === x.nm ? D[x.i] : D.find((y) => y.nm === x.nm) || D[x.i];
    return `<div class="dlc r-${esc(x.r)} ${cls || ""}"><span class="im">${c ? pic(c) : "?"}</span><b>${esc(x.nm)}${x.lc ? " 💞" : ""}</b><div class="dlst">${STN.map((s, k) => `<i class="${show === k ? "on" : ""}"><small>${s.slice(0, 3)}</small>${x.st[k]}</i>`).join("")}</div></div>`;
  }
  function dlBack() {
    return `<div class="dlc back"><div class="cback"><div class="cbi">${LOGO}<b>INVICTA</b></div></div></div>`;
  }
  function dlVs(pid, treino) {
    const v = famLoad(),
      j = v.st,
      o = treino ? dlBot() : j && j.ms.find((m) => m.pid === pid),
      mine = dlSnap();
    if (!mine) return toast("⚔️ Precisas de 5 cartas de pessoas na equipa.");
    if (!o || !o.dt) return toast("⚔️ Essa pessoa ainda não tem equipa. Tem de abrir a app.");
    if (!treino) {
      if (!dlOpen()) return toast("⚔️ Os duelos abrem a 14 de dezembro.");
      if (dlRes(j, dlWk()).some((x) => x.a === v.pid && x.d === pid)) return toast("⚔️ Já desafiaste esta pessoa esta semana.");
    }
    DLM = { pid: treino ? null : pid, treino: !!treino, wk: dlWk(), o: { nm: o.nm, av: o.av }, op: o.dt.c.slice(0, 5), otac: o.dt.tac, my: mine.c, hand: [0, 1, 2, 3, 4], r: 0, sc: [0, 0], tr: { spy: 1, adr: 1, gm: 1 }, cur: null, log: [], ph: "intro", ok: false };
    dlRender();
    if (!$("dDuel").open) $("dDuel").showModal();
  }
  function dlChooser() {
    return DLM.r % 2 === 0 ? "me" : "op";
  }
  function dlGhostStat() {
    const c = DLM.op[DLM.r],
      o = [0, 1, 3].sort((a, b) => c.st[b] - c.st[a]);
    return Math.random() < 0.75 ? o[0] : o[1];
  }
  function dlNewRound() {
    DLM.cur = { mine: null, stat: dlChooser() === "op" ? dlGhostStat() : null, resp: null, spy: false, adr: 0, gm: 0, ex: 0, done: false };
    DLM.ph = "pick";
  }
  function dlRender() {
    const M = DLM,
      box = $("dlBox");
    if (!M || !box) return;
    const NR = M.n || 5,
      dots = Array.from({ length: NR }, (_, k) => {
        const l = M.log[k];
        return `<i class="${l ? l.w : k === M.r && M.ph !== "intro" && M.ph !== "end" ? "on" : ""}"></i>`;
      }).join(""),
      me = famLoad(),
      head = `<div class="dlsb"><div class="dlpl"><span class="famav">${esc(me.av || "🦊")}</span><b>Tu</b><em>${M.sc[0]}</em></div><div class="dlrd">${dots}</div><div class="dlpl op"><em>${M.sc[1]}</em><b>${esc(M.o.nm)}</b><span class="famav">${esc(M.o.av || "🙂")}</span></div></div>`;
    if (M.ph === "intro") {
      box.innerHTML = `<div class="dld">${head}<h2 class="hti dlti">${M.ti ? esc(M.ti) : `⚔️ Duelo da Invicta${M.treino ? " · treino" : ` · Jornada ${dlJor()}`}`}</h2>${M.sub ? `<p class="dlsub">${M.sub}</p>` : ""}<div class="dlfan me">${M.my.map((x) => dlCard(x, "sm")).join("")}</div><div class="dlvsb">VS</div><div class="dlfan op">${M.op.map(() => dlBack()).join("")}</div><ul class="dlrules">${M.rules ? M.rules.map((x) => `<li>${x}</li>`).join("") : ""}${M.rules ? "" : `<li>5 rounds, cada carta joga uma vez.</li>`}${M.rules ? "" : `<li>${dlRuleTxt(5, esc(M.o.nm))}</li><li>O equipamento entra em jogo: arma na Força, ferramenta no Truque, carro na esquiva, comida e luxo onde dão pontos.</li><li>Trunfos, um de cada: 🕵️ Espiar, 💪 Adrenalina (+2) e 🎯 Golpe de mestre (até +3).</li>${M.treino ? "<li>No treino não há prémios nem pontos.</li>" : "<li>Se fechares a meio, os rounds que faltam contam como perdidos.</li>"}`}</ul><div class="ftra"><button class="hgo" data-dlgo>⚔️ Começar</button><button class="sec" data-close>Agora não</button></div></div>`;
      return;
    }
    if (M.ph === "end") {
      const win = M.sc[0] > M.sc[1],
        draw = M.sc[0] === M.sc[1];
      box.innerHTML = `<div class="dld">${head}<div class="dlend ${win ? "w" : draw ? "e" : "l"}"><em>${win ? "🏆" : draw ? "🤝" : "💥"}</em><h2 class="hti">${M.endH ? esc(M.endH) : win ? "Ganhaste o duelo!" : draw ? "Empate!" : `${esc(M.o.nm)} ganhou`}</h2><b>${M.sc[0]} - ${M.sc[1]}</b><p>${M.endTxt ? M.endTxt : M.treino ? "Treino feito. Quando os duelos abrirem, é a sério." : M.ok ? (win ? "+1 pacote e +100 XP da temporada." : draw ? "+50 XP da temporada." : "+30 XP da temporada. Para a semana há mais.") : "📶 Sem ligação: guardei o resultado e envio quando houver rede."}</p></div><ol class="dllog">${M.log
        .map((l, k) => `<li class="${l.w}"><span>R${k + 1}</span>${esc(l.t)}</li>`)
        .join("")}</ol><div class="ftra"><button class="hgo" data-close>Fechar</button></div></div>`;
      if (win && !M.treino) fireworks();
      return;
    }
    const C = M.cur,
      oc = M.op[M.r],
      mine = C.mine != null ? M.my[C.mine] : null,
      showOp = C.done || C.spy,
      stat = C.stat,
      iAtk = dlChooser() === "me",
      AT = dlAtk();
    let msg = "",
      ctl = "";
    if (C.done) {
      msg = C.res;
      ctl = `<button class="hgo" data-dlnx>${M.r >= NR - 1 ? "🏁 Ver o resultado" : `➡️ Round ${M.r + 2}`}</button>`;
    } else if (C.mine == null) {
      msg = iAtk ? `Round ${M.r + 1}: <b>és tu a atacar</b>. Escolhe a carta, depois o tipo de ataque.` : `Round ${M.r + 1}: ${esc(M.o.nm)} ataca com <b>${AT[stat][0]} ${AT[stat][1]}</b>. Escolhe quem responde: defende em ${STN[stat]} ou esquiva-se em ${STN[2]}.`;
    } else if (iAtk && stat == null) {
      msg = `Como ataca ${esc(mine.nm)}?`;
      ctl = `<div class="dlstats dlatk">${[0, 1, 3]
        .map((k) => `<button class="dlsbtn" data-dls="${k}"><em>${AT[k][0]}</em><small>${AT[k][1]}</small><b>${mine.st[k]}</b>${dlEqTag(mine, k, true)}</button>`)
        .join("")}</div>`;
    } else if (!iAtk && C.resp == null) {
      msg = `Como responde ${esc(mine.nm)} ao ${AT[stat][1].toLowerCase()}?`;
      ctl = `<div class="dlstats dlatk"><button class="dlsbtn" data-dlr="def"><em>🛡️</em><small>Defender · ${STN[stat]}</small><b>${mine.st[stat]}</b>${dlEqTag(mine, stat, true)}</button><button class="dlsbtn" data-dlr="dodge"><em>💨</em><small>Esquivar · ${STN[2]}</small><b>${mine.st[2]}</b>${dlEqTag(mine, 2, true)}</button></div>`;
    } else {
      const bo = C.adr + C.gm + (C.ex || 0),
        k = iAtk ? stat : C.resp === "dodge" ? 2 : stat,
        what = iAtk ? `${AT[stat][0]} ataca` : C.resp === "dodge" ? "💨 esquiva-se" : "🛡️ defende";
      msg = `${esc(mine.nm)} ${what} com ${mine.st[k] + bo}${bo ? ` (com +${bo})` : ""}. Usa um trunfo ou ${iAtk ? "ataca" : "revela"}.`;
      ctl = `<button class="hgo dlrev" data-dlrev>${iAtk ? "👊 Atacar" : "⚔️ Revelar"}</button>`;
    }
    const canSpy = M.tr.spy && !C.spy && !C.done && C.mine == null,
      canBoost = !C.done && C.mine != null && stat != null && (iAtk || C.resp != null),
      showK = C.done ? C.k : iAtk ? stat : C.resp === "dodge" ? 2 : stat;
    box.innerHTML = `<div class="dld">${head}<div class="dlrole ${iAtk ? "atk" : "def"}">${iAtk ? "👊 Atacas tu" : `🛡️ ${esc(M.o.nm)} ataca`}</div><div class="dlar"><div class="dlslot me ${C.done ? (C.w === "w" ? "win" : C.w === "l" ? "lose" : "") : ""}">${mine ? dlCard(mine, "", showK) : `<div class="dlc ph">?</div>`}${C.done ? `<span class="dlval">${C.mv}</span>` : ""}</div><div class="dlvs">${C.done ? (iAtk ? "👊" : C.resp === "dodge" ? "💨" : "🛡️") : "VS"}</div><div class="dlslot op ${C.done ? (C.w === "l" ? "win" : C.w === "w" ? "lose" : "") : ""}">${showOp ? dlCard(oc, C.done && !C.spyShown ? "flip" : "", C.done ? C.ok2 : stat) : dlBack()}${C.done ? `<span class="dlval">${C.ov}</span>` : ""}</div>${C.done && C.fx && !C.fxShown ? dlFxHTML(C.fx) : ""}</div><p class="dlmsg ${C.done ? "ban " + C.w : ""}">${msg}</p>${ctl}${
      C.done
        ? ""
        : `<div class="dltr"><button data-dlt="spy" ${canSpy ? "" : "disabled"} class="${M.tr.spy ? "" : "used"}">🕵️ Espiar</button><button data-dlt="adr" ${canBoost && M.tr.adr ? "" : "disabled"} class="${M.tr.adr ? "" : "used"}">💪 Adrenalina</button><button data-dlt="gm" ${canBoost && M.tr.gm ? "" : "disabled"} class="${M.tr.gm ? "" : "used"}">🎯 Golpe de mestre</button>${Object.entries(M.ex || {})
            .map(([k, x]) => `<button data-dlt="${k}" ${canBoost && M.tr[k] ? "" : "disabled"} class="${M.tr[k] ? "" : "used"}">${x[0]}</button>`)
            .join("")}</div>`
    }<div class="dlhand">${M.hand
      .map((k) => `<button class="dlh ${C.mine === k ? "sel" : ""}" data-dlc="${k}" ${C.mine != null || C.done ? "disabled" : ""}>${dlCard(M.my[k], "sm", iAtk ? null : stat)}${dlEqTag(M.my[k], iAtk ? null : stat)}</button>`)
      .join("")}</div><div id="dlMg"></div></div>`;
    if (C.done && C.fx) C.fxShown = 1;
    if (C.done && !C.anim) {
      C.anim = 1;
      box.querySelectorAll(".dlval").forEach((el) => {
        const to = +el.textContent,
          t0 = performance.now();
        el.textContent = "0";
        const step = (now) => {
          const f = Math.min(1, (now - t0) / 650);
          el.textContent = String(Math.round(to * f));
          if (f < 1 && el.isConnected) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }
  }
  function dlReveal() {
    const M = DLM,
      C = M.cur,
      a = M.my[C.mine],
      b = M.op[M.r],
      s0 = C.stat,
      iAtk = dlChooser() === "me",
      AT = dlAtk(),
      tb = dlTacB(M.otac, M.r),
      bo = C.adr + C.gm + (C.ex || 0);
    let mv, ov, w, k, ok2, txt;
    if (iAtk) {
      /* tu atacas: o adversário defende ou esquiva-se, como lhe der mais jeito (quase sempre) */
      const dv = b.st[s0] + tb,
        dd = b.st[2] + tb,
        best = dd > dv ? "dodge" : "def",
        resp = Math.random() < 0.8 ? best : best === "def" ? "dodge" : "def";
      mv = a.st[s0] + bo;
      ov = resp === "dodge" ? dd : dv;
      k = s0;
      ok2 = resp === "dodge" ? 2 : s0;
      w = mv > ov ? "w" : "l";
      C.oresp = resp;
      txt = w === "w" ? `✅ Acertaste! ${esc(a.nm)} atacou com ${AT[s0][0]} ${mv} e ${esc(b.nm)} ${resp === "dodge" ? `não conseguiu esquivar-se (${ov})` : `não aguentou a defesa (${ov})`}.` : `❌ ${esc(b.nm)} ${resp === "dodge" ? `esquivou-se (${ov})` : `defendeu (${ov})`} o ataque de ${esc(a.nm)} (${mv}).`;
    } else {
      /* atacam-te: defendes no mesmo atributo ou esquivas-te em Condução; em empate ganha quem defende */
      k = C.resp === "dodge" ? 2 : s0;
      ok2 = s0;
      ov = b.st[s0] + tb;
      mv = a.st[k] + bo;
      w = mv >= ov ? "w" : "l";
      txt = w === "w" ? `✅ ${esc(a.nm)} ${C.resp === "dodge" ? `esquivou-se (${mv})` : `aguentou o ataque (${mv})`}: ${esc(b.nm)} falhou com ${AT[s0][0]} ${ov}.` : `❌ ${esc(b.nm)} acertou com ${AT[s0][0]} ${ov}. ${esc(a.nm)} ${C.resp === "dodge" ? "não se esquivou" : "não aguentou"} (${mv}).`;
    }
    C.done = true;
    C.w = w;
    C.mv = mv;
    C.ov = ov;
    C.k = k;
    C.ok2 = ok2;
    C.spyShown = C.spy;
    C.fx = dlFx(a, k, iAtk ? "atk" : C.resp, true).concat(dlFx(b, ok2, iAtk ? C.oresp : "atk", false));
    if (w === "w") M.sc[0]++;
    if (w === "l") M.sc[1]++;
    C.res = txt + (tb ? ` (tática de ${esc(M.o.nm)}: +${tb})` : "");
    M.log.push({ w, t: iAtk ? `${a.nm} ${AT[s0][0]} ${mv} × ${ov} ${C.oresp === "dodge" ? "💨" : "🛡️"} ${b.nm}` : `${a.nm} ${C.resp === "dodge" ? "💨" : "🛡️"} ${mv} × ${ov} ${AT[s0][0]} ${b.nm}` });
    M.hand = M.hand.filter((x) => x !== C.mine);
    sfx(w === "w" ? "coin" : "bad");
    if (navigator.vibrate) navigator.vibrate(w === "w" ? 30 : [20, 40, 20]);
    dlRender();
  }
  function dlRuleTxt(n, foe) {
    return `Nos rounds 1, 3${n > 3 ? " e 5" : ""} atacas tu: escolhes a carta e o ataque (🧠 Truque, 👊 Força ou 🗣️ Conversa) e ${foe} defende ou esquiva-se. ${n > 3 ? "Nos rounds 2 e 4" : "No round 2"} ataca ${foe} e tu respondes: 🛡️ defender no mesmo atributo ou 💨 esquivar em Condução, onde o carro ajuda. Em empate ganha quem defende.`;
  }
  /* tipos de ataque */
  function dlAtk() {
    return { 0: ["🧠", "Truque"], 1: ["👊", "Força"], 3: ["🗣️", "Conversa"] };
  }
  /* o equipamento de cada carta: o teu vem do jogo, o dos outros vem na fotografia da equipa */
  function dlEqSnap(i) {
    const e = EQ[i],
      o = {};
    if (!e) return undefined;
    ["gun", "car", "gear", "food", "lux"].forEach((s) => {
      if (e[s] != null && cnt[e[s]]) o[s] = e[s];
    });
    return Object.keys(o).length ? o : undefined;
  }
  function dlEqOf(x, mine) {
    if (mine && D[x.i] && D[x.i].nm === x.nm && cnt[x.i]) return dlEqSnap(x.i) || {};
    return x.eq || {};
  }
  /* que equipamento entra em jogo numa estatística: arma no Músculo, carro na Condução, ferramenta na Astúcia, comida e luxo onde derem pontos */
  function dlEqItems(x, k, mine) {
    const e = dlEqOf(x, mine),
      out = [],
      slot = { 0: "gear", 1: "gun", 2: "car" }[k];
    if (slot && e[slot] != null && D[e[slot]]) out.push(D[e[slot]]);
    ["food", "lux"].forEach((s) => {
      const it = e[s] != null ? D[e[s]] : null;
      if (it && it.lk && it.lk.sb === k) out.push(it);
    });
    return out;
  }
  function dlEqTag_(x, k, mine) {
    if (k == null) return "";
    const L = dlEqItems(x, k, mine !== false);
    return L.length ? `<span class="dleq">${L.map((it) => `${{ gun: "🎯", car: "🚗", gear: "🧰", food: "🍽️", lux: "⌚" }[it.kind] || "✨"}+${eqPts(it)}`).join(" ")}</span>` : "";
  }
  function dlFx_(x, k, how, mine) {
    return dlEqItems(x, k, mine).map((it) => ({ c: it, me: mine, how: it.kind === "food" ? "food" : how || "atk", t: `+${eqPts(it)} ${STN[k]}` }));
  }
  function dlFxHTML(L) {
    if (!L.length) return "";
    const ic = { atk: "💥", def: "🛡️", dodge: "💨", food: "🍽️" };
    const cnt2 = { me: 0, op: 0 };
    return `<div class="dlfx">${L.map(
      (f, n) =>
        `<div class="dlfxi ${f.me ? "me" : "op"} fx-${f.how}" style="animation-delay:${n * 0.3}s;top:${2 + cnt2[f.me ? "me" : "op"]++ * 34}%"><span class="dlfxc">${pic(f.c)}</span><b>${ic[f.how] || "✨"} ${esc(f.c.nm)}</b><small>${f.t}</small><em class="dlfxb">${ic[f.how] || "✨"}</em></div>`,
    ).join("")}</div>`;
  }
  function dlNext() {
    const M = DLM;
    if (M.r >= (M.n || 5) - 1) return dlEnd();
    M.r++;
    dlNewRound();
    dlRender();
  }
  async function dlEnd(forfeit) {
    const M = DLM;
    if (!M || M.ph === "end") return;
    if (forfeit) {
      while (M.log.length < (M.n || 5)) {
        M.log.push({ w: "l", t: "Desististe deste round" });
        M.sc[1]++;
      }
    }
    M.ph = "end";
    if (M.mode) {
      try {
        M.onEnd(M, forfeit);
      } catch (e) {}
    } else if (!M.treino) {
      const S = dlS();
      S.pend = { wk: M.wk, d: M.pid, sc: M.sc.slice(), log: M.log.map((l) => l.t) };
      save();
      M.ok = await dlFlush();
    }
    if ($("dDuel").open) dlRender();
  }
  async function dlFlush() {
    const S = dlS(),
      p = S.pend,
      v = famLoad();
    if (!p || !v.code || dlFlush.busy) return false;
    dlFlush.busy = true;
    const r = await famPost(v.code + "/duelo", { ...famAuth(), ...p });
    dlFlush.busy = false;
    if (r.status === 0 || r.status >= 500) return false;
    S.pend = null;
    if (r.j && r.j.ok) {
      const win = p.sc[0] > p.sc[1],
        draw = p.sc[0] === p.sc[1];
      if (win) PB.n++;
      S.w = (S.w || 0) + (win ? 1 : 0);
      S.pl = (S.pl || 0) + 1;
      sxAdd(win ? 100 : draw ? 50 : 30, "duelo");
      save();
      pbUI();
      famView(r.j);
      return true;
    }
    save();
    if (r.j && r.j.err) toast("⚔️ " + r.j.err);
    return false;
  }
  function dlGolpe() {
    const M = DLM,
      el = $("dlMg");
    if (!el || !M.tr.gm) return;
    M.tr.gm = 0;
    el.className = "dlmg";
    el.innerHTML = `<p class="hp">🎯 Golpe de mestre: para o ponteiro na zona verde. No meio vale +3.</p><div id="dlMg2"></div>`;
    mgNeedle($("dlMg2"), { arc: 46, speed: 250 }, (r) => {
      const b = r.v === 12 ? 3 : r.v === 8 ? 2 : r.v === 3 ? 1 : 0;
      M.cur.gm = b;
      sfx(b ? "lock" : "bad");
      toast(b ? `🎯 Golpe de mestre: +${b}!` : "🎯 Falhaste o golpe de mestre.", b ? "ok" : "");
      setTimeout(dlRender, 700);
    });
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const vs = t.closest("[data-dlvs]");
    if (vs) return dlVs(vs.dataset.dlvs, false);
    if (t.closest("[data-dltreino]")) return dlVs(null, true);
    if (t.closest("[data-dlteam]")) return dlTeamOpen();
    if (DLED && $("dDuel").open && !DLM) {
      const ad = t.closest("[data-dladd]");
      if (ad) {
        const i = +ad.dataset.dladd,
          k = DLED.c.indexOf(i);
        if (k >= 0) DLED.c.splice(k, 1);
        else if (DLED.c.length < 5) DLED.c.push(i);
        return dlTeamUI();
      }
      const rm = t.closest("[data-dlrm]");
      if (rm) {
        DLED.c = DLED.c.filter((i) => i !== +rm.dataset.dlrm);
        return dlTeamUI();
      }
      const up = t.closest("[data-dlup]");
      if (up) {
        const k = +up.dataset.dlup;
        [DLED.c[k - 1], DLED.c[k]] = [DLED.c[k], DLED.c[k - 1]];
        return dlTeamUI();
      }
      const tc = t.closest("[data-dltac]");
      if (tc) {
        DLED.tac = tc.dataset.dltac;
        return dlTeamUI();
      }
      if (t.closest("[data-dlauto]")) {
        DLED.c = dlAuto();
        return dlTeamUI();
      }
      if (t.closest("[data-dlsave]")) {
        const S = dlS();
        S.c = DLED.c.slice();
        S.tac = DLED.tac;
        save();
        famSync(true);
        $("dDuel").close();
        toast("🃏 Equipa guardada. É esta que se defende quando te desafiam.", "ok");
        if (ISUB === "fam") famUI();
        return;
      }
    }
    if (!DLM || !$("dDuel").open) return;
    if (t.closest("[data-dlgo]")) {
      DLM.ph = "play";
      dlNewRound();
      sfx("Rara");
      return dlRender();
    }
    const c = t.closest("[data-dlc]");
    if (c && DLM.cur && DLM.cur.mine == null && !DLM.cur.done) {
      DLM.cur.mine = +c.dataset.dlc;
      sfx("click");
      return dlRender();
    }
    const s = t.closest("[data-dls]");
    if (s && DLM.cur && DLM.cur.stat == null) {
      DLM.cur.stat = +s.dataset.dls;
      sfx("click");
      return dlRender();
    }
    const rs = t.closest("[data-dlr]");
    if (rs && DLM.cur && DLM.cur.mine != null && DLM.cur.resp == null && !DLM.cur.done) {
      DLM.cur.resp = rs.dataset.dlr;
      sfx("click");
      return dlRender();
    }
    const tr = t.closest("[data-dlt]");
    if (tr) {
      const k = tr.dataset.dlt;
      if (k === "spy" && DLM.tr.spy) {
        DLM.tr.spy = Math.max(0, DLM.tr.spy - 1);
        DLM.cur.spy = true;
        sfx("click");
        return dlRender();
      }
      if (k === "adr" && DLM.tr.adr) {
        DLM.tr.adr = 0;
        DLM.cur.adr = 2;
        sfx("lock");
        return dlRender();
      }
      if (k === "gm") return dlGolpe();
      if (DLM.ex && DLM.ex[k] && DLM.tr[k] && DLM.cur && DLM.cur.mine != null && DLM.cur.stat != null && (dlChooser() === "me" || DLM.cur.resp) && !DLM.cur.done) {
        DLM.tr[k] = 0;
        DLM.cur.ex = (DLM.cur.ex || 0) + DLM.ex[k][1];
        sfx("lock");
        return dlRender();
      }
    }
    if (t.closest("[data-dlrev]")) return dlReveal();
    if (t.closest("[data-dlnx]")) return dlNext();
  });
  if ($("dDuel"))
    $("dDuel").addEventListener("close", () => {
      // o evento chega depois: se entretanto já se abriu outro duelo, não mexe
      if ($("dDuel").open) return;
      if (DLM && DLM.ph !== "intro" && DLM.ph !== "end" && !DLM.treino) dlEnd(true);
      DLM = null;
      DLED = null;
      if (ISUB === "fam") famUI();
    });
