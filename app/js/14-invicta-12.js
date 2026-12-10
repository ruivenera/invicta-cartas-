  /* ===== Invicta 12 ===== */
  /* --- jornal da invicta --- */
  function mhToday() {
    const R = seedRand(today() + "jornal");
    return MHL[Math.floor(R() * MHL.length)];
  }
  function mhB(g) {
    const m = mhToday();
    return (m.h || 0) + (m.z && g && m.z.includes(g.pl) ? m.zb : 0);
  }
  /* --- bónus extra dos golpes --- */
  function plcB(g) {
    if (!g) return 0;
    return Math.min(
      8,
      D.filter((c) => c.kind === "plc" && cnt[c.i] && c.lk.z.includes(g.pl)).reduce((a, c) => a + c.lk.b, 0),
    );
  }
  function disfN(t) {
    return (t || []).filter((x) => x.c && !x.c.kind && EQ[x.c.i] && EQ[x.c.i].gear != null && D[EQ[x.c.i].gear] && D[EQ[x.c.i].gear].role === "Disfarce" && cnt[EQ[x.c.i].gear]).length;
  }
  function disfB(t) {
    return Math.min(8, Math.round(disfN(t) * 2 * (mhToday().dx || 1)));
  }
  function jtFood() {
    return JT.f != null && D[JT.f] && cnt[JT.f] && D[JT.f].kind === "food" ? D[JT.f] : null;
  }
  function jtB() {
    const f = jtFood();
    if (!f) return 0;
    return ({ Comum: 1, Rara: 2, Épica: 3, Lendária: 4, Mítica: 4 }[f.r] || 1) + (PORTO.includes(f.nm) ? 1 : 0) + (setOn("pf") ? 2 : 0);
  }
  function setB() {
    return (setOn("vf") ? 3 : 0) + (setOn("pl") ? 2 : 0) + (setOn("hv") ? 2 : 0) + (setOn("vgs") ? 3 : 0) + (setOn("nts") ? 2 : 0) + (setOn("t1s") ? 3 : 0) + SETS.reduce((a, s) => a + (typeof s[5] === "number" && setOn(s[0]) ? s[5] : 0), 0);
  }
  function insKnow() {
    const b = D.find((c) => c.nm === "Brás Cardoso");
    return !!(b && cnt[b.i]);
  }
  function insB() {
    const v = INS.lv >= 100 ? -12 : INS.lv >= 60 ? -5 : 0;
    return insKnow() ? Math.round(v / 2) : v;
  }
  function catB() {
    const c = catOn();
    return c ? (est(c)[0] >= 8 ? 3 : 2) : 0;
  }
  function x12B(g, t) {
    const v = [mhB(g), plcB(g), disfB(t), jtB(), setB(), catB(), znB(g), locB(g, t)],
      pos = v.filter((x) => x > 0).reduce((a, x) => a + x, 0),
      neg = v.filter((x) => x < 0).reduce((a, x) => a + x, 0);
    return Math.min(12, pos) + neg + insB();
  }
  /* --- treino de cães --- */
  function dtLv(i, k) {
    return ((DT.tr[i] || {})[k] || 0) | 0;
  }
  function dtArr(i) {
    return [dtLv(i, "f"), dtLv(i, "m"), dtLv(i, "d"), 0];
  }
  function dtLevel(i) {
    return 1 + dtLv(i, "f") + dtLv(i, "m") + dtLv(i, "d");
  }
  function dtStart(i, k) {
    if (!dogOk(i)) return;
    if (DT.cur) return toast(`🎓 O canil está ocupado com o ${D[DT.cur.i].nm}.`);
    const l = dtLv(i, k);
    if (l >= 3) return;
    const [cost, h] = TRC[l];
    if (euros < cost) return toast(`O treino custa ${eur(cost)} limpos.`);
    euros -= cost;
    DT.cur = { i, k, end: Date.now() + h * 36e5 };
    save();
    hud();
    if (MSUB === "base") baseUI();
    toast(`🎓 ${D[i].nm} começou a treinar ${TRK[k][1].toLowerCase()}. Fica pronto daqui a ${h} h.`, "ok");
  }
  function dtTick() {
    if (!DT.cur || Date.now() < DT.cur.end) return false;
    const { i, k } = DT.cur;
    DT.tr[i] = DT.tr[i] || {};
    DT.tr[i][k] = (DT.tr[i][k] || 0) + 1;
    DT.cur = null;
    toast(`🎓 ${D[i].nm} aprendeu a ${TRK[k][1].toLowerCase()} melhor: nível ${DT.tr[i][k]}. ${D[i].nm} está agora no nível ${dtLevel(i)}.`, "ok");
    return true;
  }
  function dtRow(d) {
    const cur = DT.cur && DT.cur.i === d.i ? DT.cur : null;
    return `<div class="dtr"><small class="dtl">🎓 Nível ${dtLevel(d.i)}${cur ? ` · a treinar ${TRK[cur.k][1].toLowerCase()} · ${obLeft(cur.end)}` : ""}</small><div class="dtk">${Object.entries(TRK)
      .map(([k, v]) => {
        const l = dtLv(d.i, k),
          nx = l < 3 ? TRC[l] : null;
        return `<button class="dtb ${l ? "on" : ""}" data-dtr="${d.i}:${k}" ${!nx || DT.cur ? "disabled" : ""} title="${esc(v[3])}"><b>${v[0]} ${v[1]}</b><small>${"★".repeat(l)}${"☆".repeat(3 - l)}</small><small>${nx ? `${eur(nx[0])} · ${nx[1]} h` : "Máximo"}</small></button>`;
      })
      .join("")}</div></div>`;
  }
  /* --- gatos espiões --- */
  function catOn() {
    const i = CTS.on;
    return i != null && D[i] && cnt[i] && D[i].kind === "cat" ? D[i] : null;
  }
  function catPanel() {
    const l = D.filter((c) => c.kind === "cat" && cnt[c.i]),
      all = D.filter((c) => c.kind === "cat"),
      c = catOn();
    let h = `<h3 class="hq">🐈 Gato de serviço <span class="cnt">${l.length}/${all.length}</span></h3><p class="hbase">O gato de serviço espia para a Família: faz o reconhecimento dos golpes de graça, ouve pistas sobre toupeiras, descobre até onde o rival licita no leilão e baralha o inspetor.</p>`;
    if (!l.length) return h + `<p class="rvcalm">Ainda não tens gatos. Saem nos pacotes.</p>`;
    h += `<div class="dogl">${l
      .map((x) => {
        const e = est(x);
        return `<div class="dogr ${c && c.i === x.i ? "duty" : ""}"><button class="dogp" data-cv="${x.i}">${pic(x)}</button><div class="dogt"><b>${esc(x.nm)} <small>${esc(x.r)}</small></b><small>${esc(x.role)}</small><small>${e.map((v, k) => `${STL.cat[k]} ${v}`).join(" · ")}</small>${c && c.i === x.i ? `<button class="bb" data-catoff>😴 Tirar de serviço</button>` : `<button class="bb buy" data-caton="${x.i}">🕵️ Pôr de serviço</button>`}</div></div>`;
      })
      .join("")}</div>`;
    return h;
  }
  /* --- inspetor Brás Cardoso --- */
  function insAdd(v) {
    INS.lv = Math.max(0, Math.min(100, INS.lv + v * (catOn() ? 0.7 : 1)));
  }
  function insTick() {
    const now = Date.now();
    if (!INS.t) INS.t = now;
    const d = (now - INS.t) / 864e5;
    INS.t = now;
    if (d > 0) INS.lv = Math.max(0, INS.lv - 4 * d);
  }
  function insLine() {
    const l = Math.round(INS.lv);
    return `<div class="insb ${l >= 100 ? "hot" : l >= 60 ? "warm" : ""}"><span>🕵️ Inspetor Brás «O Cão de Caça»</span><i><s style="width:${l}%"></s></i><small>${l >= 100 ? `Está à vossa espera: ${insB()}% nos golpes e, se falharem, vão de certeza a tribunal.` : l >= 60 ? `Anda perto: ${insB()}% nos golpes.` : "Ainda não vos encontrou."}${insKnow() ? " Conheces os métodos dele: metade do efeito." : ""}</small>${l > 0 ? `<button class="bb" data-insfk ${euros < 1500 || (INS.fk || 0) > Date.now() ? "disabled" : ""}>🗂️ Plantar pistas falsas · 1 500 € (−25)${(INS.fk || 0) > Date.now() ? ` · daqui a ${obLeft(INS.fk)}` : ""}</button>` : ""}</div>`;
  }
  /* --- tribunal --- */
  const JGL = {
    of: ["👨‍⚖️", "Defensor oficioso", 0, 0, "Grátis, mas mal leu o processo."],
    lp: ["👩‍💼", "Dra. Lurdes Pires", 2000, 12, "Advogada do bairro, conhece os juízes todos."],
    pa: ["🐆", "Dr. Albano «O Pantera»", 7500, 25, "O advogado mais caro do Porto. Nunca perdeu um caso em direto na televisão."],
  };
  const JGB = {
    no: ["🙅", "Sem suborno", 0, 0, 0],
    of: ["📁", "Oficial de justiça", 3000, 12, 0.15],
    jz: ["⚖️", "O juiz", 10000, 28, 0.3],
  };
  function jgJudge() {
    const j = D.find((c) => c.nm === "Mário Teixeira");
    return !!(j && cnt[j.i]);
  }
  function jgCalc() {
    const b = BEA > -1 && cnt[BEA],
      law = JG.law === "bea" ? 20 : JGL[JG.law][3],
      wit = (JG.wit || []).reduce((a, i) => {
        const l = est(D[i])[3];
        return a + (l < 4 ? -6 : Math.round(l * 1.5));
      }, 0),
      br = JGB[JG.br],
      brv = br[3] + (JG.br === "jz" && jgJudge() ? 10 : 0),
      base = 30 - wanted * 4 - (INS.lv >= 100 ? 10 : 0);
    return { b, law, wit, brv, risk: JG.br === "jz" && jgJudge() ? 0.1 : br[4], ch: Math.max(5, Math.min(90, base + law + wit + brv)), base };
  }
  function jgOpen() {
    if (!JG) return;
    const g = GO.find((x) => x.id === JG.g),
      k = jgCalc(),
      lawOpts = Object.entries(JGL).concat(k.b ? [["bea", ["👩‍⚖️", D[BEA].nm, 0, 20, "A tua advogada de confiança. Não cobra à Família."]]] : []),
      wits = D.filter((c) => !c.kind && cnt[c.i] && c.f !== "V" && c.f !== "L")
        .sort((a, z) => est(z)[3] - est(a)[3])
        .slice(0, 8);
    let h = `<div class="jgh"><em>⚖️</em><div><small>Tribunal de São João Novo</small><h2 class="hti">A Família Venera vai a julgamento</h2><small>Acusados do golpe «${esc(g ? g.n : "")}»${jgJudge() ? " · Conheces o juiz Mário Teixeira" : ""}</small></div></div>`;
    h += `<h3 class="hq">1. Advogado</h3><div class="jgo">${lawOpts
      .map(([kk, v]) => `<button class="obb ${JG.law === kk ? "sel" : ""}" data-jglaw="${kk}"><b>${v[0]} ${esc(v[1])}</b><small>${v[2] ? eur(v[2]) + " limpos · " : "Grátis · "}+${v[3]}%</small><small>${esc(v[4])}</small></button>`)
      .join("")}</div>`;
    h += `<h3 class="hq">2. Testemunhas <span class="cnt">${(JG.wit || []).length}/2</span></h3><p class="hbase">Quem tem boa Lábia convence o juiz. Quem tem menos de 4 atrapalha-se.</p><div class="jgw">${wits
      .map((c) => {
        const on = (JG.wit || []).includes(c.i),
          l = est(c)[3];
        return `<button class="mosb ${on ? "sel" : ""}" data-jgwit="${c.i}"><span class="cav">${pic(c)}</span><b>${esc(c.nm)}</b><small>Lábia ${l} · ${l < 4 ? "−6%" : "+" + Math.round(l * 1.5) + "%"}</small></button>`;
      })
      .join("") || `<p class="eqb">Não tens ninguém para testemunhar.</p>`}</div>`;
    h += `<h3 class="hq">3. Suborno</h3><div class="jgo">${Object.entries(JGB)
      .map(([kk, v]) => `<button class="obb ${JG.br === kk ? "sel" : ""}" data-jgbr="${kk}"><b>${v[0]} ${v[1]}</b><small>${v[2] ? eur(v[2]) + " sujos · +" + (v[3] + (kk === "jz" && jgJudge() ? 10 : 0)) + "%" : "Sem risco"}</small>${v[4] ? `<small>${Math.round((kk === "jz" && jgJudge() ? 0.1 : v[4]) * 100)}% de ser descoberto</small>` : ""}</button>`)
      .join("")}</div>`;
    h += `<div class="opsum"><h3>🔨 Hipóteses de absolvição: ${k.ch}%</h3><small>Começa em ${k.base}% (estrelas e inspetor) · advogado +${k.law}% · testemunhas ${k.wit >= 0 ? "+" : ""}${k.wit}% · suborno +${k.brv}%</small><small>Se não forem absolvidos, ainda há 20% de hipóteses de pena suspensa com multa. Senão, vão para Custoias 3 dias.</small><button class="hgo" data-jggo>🔨 Ouvir a sentença</button></div>`;
    $("jgBox").innerHTML = h;
    if (!$("dJg").open)
      try {
        $("dJg").showModal();
      } catch (e) {}
  }
  function jgGo() {
    if (!JG) return;
    const k = jgCalc(),
      law = JG.law === "bea" ? 0 : JGL[JG.law][2],
      br = JGB[JG.br];
    if (euros < law) return toast(`O advogado custa ${eur(law)} limpos.`);
    if (sujo < br[2]) return toast(`O suborno precisa de ${eur(br[2])} sujos.`);
    euros -= law;
    sujo -= br[2];
    let ch = k.ch,
      found = false;
    if (br[2] && Math.random() < k.risk) {
      found = true;
      ch = Math.max(2, ch - (JG.br === "jz" ? 35 : 25));
    }
    const r = Math.random() * 100;
    let res, msg;
    if (r < ch) {
      res = "abs";
      wanted = Math.max(0, wanted - 1);
      ST.abs = (ST.abs || 0) + 1;
      msg = "Absolvidos! A Família sai pela porta da frente do tribunal, de sorriso na cara. −1 estrela de procurado.";
    } else if (r < ch + 20) {
      res = "sus";
      const f = Math.min(euros, 3000);
      euros -= f;
      msg = `Pena suspensa. Pagam ${eur(f)} de multa e saem em liberdade, mas o juiz não gostou nada de vos ver.`;
    } else {
      res = "pr";
      PR = { on: 1, t: Date.now(), until: Date.now() + 3 * 864e5, next: Date.now(), tries: 0 };
      msg = "Condenados! A Família vai para a prisão de Custoias durante 3 dias. Enquanto lá estiverem, os negócios rendem metade, as caves param e não há golpes. A não ser que fujam…";
    }
    if (found) msg = `🚨 O suborno foi descoberto em pleno julgamento! ${msg}`;
    JG = null;
    obLog("⚖️", msg);
    save();
    hud();
    golpes();
    ach();
    sfx(res === "abs" ? "Lendária" : "alarm");
    $("jgBox").innerHTML = `<div class="cine pcine ${res === "pr" ? "raid" : ""}"><div class="lbx t"></div><svg class="scn" viewBox="0 0 360 170" aria-hidden="true"><rect width="360" height="170" fill="${res === "abs" ? "#1f4d2e" : res === "sus" ? "#4d3a1f" : "#3a0d1a"}"/><text x="180" y="105" text-anchor="middle" font-size="70">${res === "abs" ? "🕊️" : res === "sus" ? "💶" : "⛓️"}</text></svg><div class="lbx b"></div><div class="stamp">${res === "abs" ? "ABSOLVIDOS" : res === "sus" ? "PENA SUSPENSA" : "CONDENADOS"}</div></div><p class="hp">${esc(msg)}</p>${res === "pr" ? `<button class="hgo" data-prgo>⛓️ Ir para Custoias</button>` : `<button class="hgo" data-jgclose>Continuar</button>`}`;
  }
  /* --- prisão de Custoias --- */
  const PRG0 = () => ({ st: 0, lives: 2, route: "tunel", helper: null, run: false });
  let PRG = null;
  const PRR = {
    tunel: ["🥄", "Túnel com a colher", ["Escavar o último metro", "Passar por baixo do pátio", "Sair no esgoto da rua"], "Zeca Colher"],
    roupa: ["🧺", "Camião da lavandaria", ["Esconder no cesto da roupa", "Passar o portão no camião", "Saltar com o camião em andamento"], "Big Gil"],
    lencol: ["🪢", "Corda de lençóis", ["Serrar as grades da janela", "Descer pela corda", "Saltar o muro de fora"], "Tó Lençol"],
  };
  function prGuard() {
    const G = ["Guarda Ferraz", "Guarda Lurdes", "Chefe Santos"],
      n = G[Math.floor(Date.now() / (4 * 36e5)) % 3];
    return D.find((c) => c.nm === n);
  }
  function prZone() {
    const g = prGuard(),
      h = PRG && PRG.helper != null ? D[PRG.helper] : null;
    let z = 22;
    if (h) z += h.nm === PRR[PRG.route][3] ? 14 : h.nm === "Mestre Chaves" ? 10 : 6;
    if (setOn("cs")) z += 10;
    if (g) {
      z += g.nm === "Guarda Ferraz" ? -6 : g.nm === "Chefe Santos" ? -4 : 4;
      if (cnt[g.i]) z += 6;
    }
    return Math.max(10, Math.min(60, z));
  }
  function prUI() {
    if (!PR.on) return;
    if (!PRG) PRG = PRG0();
    const g = prGuard(),
      helpers = D.filter((c) => c.f === "cus" && cnt[c.i]),
      cd = (PR.next || 0) > Date.now();
    let h = `<div class="jgh"><em>⛓️</em><div><small>Estabelecimento Prisional de Custoias</small><h2 class="hti">Plano de fuga</h2><small>Pena até ${new Date(PR.until).toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long" })} às ${new Date(PR.until).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })}</small></div></div>`;
    if (PRG.run) {
      const R = PRR[PRG.route];
      h += `<div class="prg"><p class="hbase">${R[0]} ${esc(R[1])} · Passo ${PRG.st + 1} de 3 · ${"❤️".repeat(PRG.lives)}${"🖤".repeat(2 - PRG.lives)}</p><h3>${esc(R[2][PRG.st])}</h3><div class="prbar" id="prBar"><i class="prz" style="left:${PRG.zx}%;width:${PRG.z}%"></i><b class="prc" id="prC"></b></div><p class="hbase">Toca em «Agora!» quando o cursor estiver na zona verde. ${g ? `O ${esc(g.nm)} anda a fazer a ronda.` : ""}</p><button class="hgo prnow" data-prnow>Agora!</button></div>`;
      $("jgBox").innerHTML = h;
      prLoop();
      return;
    }
    h += `<p class="hbase">De serviço: ${g ? `<b>${esc(g.nm)}</b> (${g.nm === "Guarda Ferraz" ? "nunca dorme: mais difícil" : g.nm === "Chefe Santos" ? "tem as chaves todas: difícil" : "distrai-se com as novelas: mais fácil"})${cnt[g.i] ? " · deve-te um favor e faz vista grossa" : ""}` : "ninguém"}.</p>`;
    h += `<h3 class="hq">1. Por onde fogem?</h3><div class="jgo">${Object.entries(PRR)
      .map(([k, r]) => `<button class="obb ${PRG.route === k ? "sel" : ""}" data-prroute="${k}"><b>${r[0]} ${esc(r[1])}</b><small>Ideal com ${esc(r[3])}</small></button>`)
      .join("")}</div>`;
    h += `<h3 class="hq">2. Quem ajuda?</h3><div class="jgw">${helpers
      .map((c) => `<button class="mosb ${PRG.helper === c.i ? "sel" : ""}" data-prhelp="${c.i}"><span class="cav">${pic(c)}</span><b>${esc(c.nm)}</b><small>${esc(c.nk)}</small></button>`)
      .join("") || `<p class="eqb">Não tens colegas de cela. As cartas da ⛓️ Malta de Custoias saem nos pacotes.</p>`}</div>`;
    h += `<div class="opsum"><h3>🟩 Zona segura: ${prZone()}%</h3><small>Três passos. Tens duas vidas: se falhares duas vezes, apanham-vos e a pena aumenta um dia.</small><button class="hgo" data-prstart ${cd ? "disabled" : ""}>${cd ? `⏳ Próxima tentativa daqui a ${obLeft(PR.next)}` : "🏃 Tentar fugir"}</button><button class="bb" data-jgclose>Esperar na cela</button></div>`;
    $("jgBox").innerHTML = h;
  }
  function prOpen() {
    if (!PR.on) return;
    prUI();
    if (!$("dJg").open)
      try {
        $("dJg").showModal();
      } catch (e) {}
  }
  function prNewStage() {
    PRG.z = prZone() - PRG.st * 3;
    PRG.zx = Math.round(5 + Math.random() * (90 - PRG.z));
    PRG.t0 = performance.now();
    PRG.sp = 0.8 + PRG.st * 0.3;
  }
  function prPos() {
    const f = (((performance.now() - PRG.t0) / 1000) * PRG.sp) % 2;
    return (f < 1 ? f : 2 - f) * 100;
  }
  function prLoop() {
    const c = $("prC");
    if (!c || !PRG || !PRG.run) return;
    c.style.left = prPos() + "%";
    requestAnimationFrame(prLoop);
  }
  function prNow() {
    if (!PRG || !PRG.run) return;
    const p = prPos(),
      ok = p >= PRG.zx && p <= PRG.zx + PRG.z;
    if (ok) {
      sfx("click");
      PRG.st++;
      if (PRG.st >= 3) {
        PRG.run = false;
        PR = { on: 0 };
        wanted = wUp(wanted + 1);
        maxW = Math.max(maxW, wanted);
        ST.esc = (ST.esc || 0) + 1;
        obLog("⛓️", "A Família fugiu de Custoias! Toda a polícia do Porto anda à procura deles.");
        save();
        hud();
        golpes();
        ach();
        sfx("Lendária");
        $("jgBox").innerHTML = `<div class="cine pcine"><div class="lbx t"></div><svg class="scn" viewBox="0 0 360 170" aria-hidden="true"><rect width="360" height="170" fill="#10142c"/><text x="180" y="108" text-anchor="middle" font-size="70">🏃‍♀️🏃‍♂️</text></svg><div class="lbx b"></div><div class="stamp">FUGIRAM!</div></div><p class="hp">A Família Venera fugiu de Custoias! Estão livres, mas com mais uma estrela de procurado.</p><button class="hgo" data-jgclose>Continuar</button>`;
        return;
      }
      prNewStage();
      prUI();
    } else {
      PRG.lives--;
      sfx("fail");
      if (PRG.lives <= 0) {
        PRG.run = false;
        PR.until += 864e5;
        PR.next = Date.now() + 4 * 36e5;
        PR.tries = (PR.tries || 0) + 1;
        save();
        toast("🚨 Apanhados a meio da fuga! Mais um dia de pena. Podes tentar outra vez daqui a 4 horas.");
        prUI();
        return;
      }
      toast("😬 Por pouco! O guarda olhou para trás. Tenta outra vez.");
      prNewStage();
      prUI();
    }
  }
  function prTick() {
    if (PR.on && Date.now() >= PR.until) {
      PR = { on: 0 };
      wanted = 0;
      obLog("⛓️", "A Família cumpriu a pena e saiu de Custoias com a ficha limpa.");
      toast("🔓 A Família cumpriu a pena e saiu de Custoias. Ficha limpa: 0 estrelas.", "ok");
      return true;
    }
    return false;
  }
  function prBanner() {
    if (!PR.on) return "";
    return `<div class="hxb"><em>⛓️</em><div><strong>A Família está presa em Custoias</strong><small>Sai a ${new Date(PR.until).toLocaleDateString("pt-PT", { weekday: "long", day: "numeric" })} às ${new Date(PR.until).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })}. Os negócios rendem metade e as caves estão paradas.</small><button class="bb" data-propen>🏃 Plano de fuga</button></div></div>`;
  }
  /* --- leilão de domingo --- */
  function auWin() {
    const d = new Date();
    return d.getDay() === 0 && d.getHours() >= 19;
  }
  function auNext() {
    const d = new Date(),
      n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + ((7 - d.getDay()) % 7), 19, 0, 0);
    if (n <= d) n.setDate(n.getDate() + 7);
    return n;
  }
  function auEnsure() {
    if (!auWin() || AU.wk === wkKey()) return false;
    const ok = (c) => !["sec", "trof", "brand", "event", "opc"].includes(c.kind) && c.r !== "Mítica" && c.r !== "Secreta" && !(c.lk && c.lk.law) && c.f !== "L" && c.f !== "V" && !c.hx && !c.ed && !c.holo && !c.t1 && !c.pass && !c.gg && relOk(c);
    let pool = D.filter((c) => ok(c) && !cnt[c.i] && c.r === "Lendária");
    if (!pool.length) pool = D.filter((c) => ok(c) && !cnt[c.i] && c.r === "Épica");
    if (!pool.length) pool = D.filter((c) => ok(c) && c.r === "Lendária");
    const lot = pool[Math.floor(Math.random() * pool.length)],
      wk = wkKey(),
      rv = parseInt(wk.replace(/\D/g, "").slice(-2), 10) % 2 ? "lx" : "corvos",
      base = { Lendária: 8000, Épica: 3500, Rara: 1500 }[lot.r] || 3000;
    AU = { wk, lot: lot.i, rv, st: Math.round((base * 0.6) / 500) * 500, bid: Math.round((base * 0.6) / 500) * 500, by: "", max: Math.round((base * (0.9 + Math.random() * 0.9) * (rv === "lx" ? 1.15 : 1)) / 100) * 100, done: 0, res: "", log: [] };
    toast(`🔨 O leilão do mercado negro abriu! Hoje há ${lot.nm} (${lot.r}). Vai à 🛒 Loja → Mercado negro.`, "ok");
    return true;
  }
  function auRv() {
    return AU.rv === "lx" ? ["🚋", "Duarte «O Alfacinha»"] : ["🐦‍⬛", "Vítor Corvo"];
  }
  function auBid(step) {
    if (!auWin() || AU.wk !== wkKey() || AU.done) return;
    const nb = AU.by ? AU.bid + step : AU.st;
    if (sujo < nb) return toast(`Precisas de ${eur(nb)} sujos para licitar.`);
    const [re, rn] = auRv();
    AU.bid = nb;
    AU.by = "me";
    AU.log.unshift(`🙋 Tu: ${eur(nb)}`);
    if (AU.max > nb) {
      const rb = Math.min(AU.max, nb + [500, 1000, 1500][Math.floor(Math.random() * 3)]);
      AU.bid = rb;
      AU.by = "rv";
      AU.log.unshift(`${re} ${rn}: ${eur(rb)}`);
      sfx("click");
    } else {
      AU.done = 1;
      AU.res = "win";
      sujo -= nb;
      cnt[AU.lot] = (cnt[AU.lot] || 0) + 1;
      ST.auw = (ST.auw || 0) + 1;
      AU.log.unshift(`🔨 ${rn} desistiu. Vendido à Família por ${eur(nb)}!`);
      obLog("🔨", `Ganhaste ${D[AU.lot].nm} no leilão por ${eur(nb)} sujos.`);
      album();
      ach();
      sfx("Lendária");
      toast(`🔨 Vendido! ${D[AU.lot].nm} é teu por ${eur(nb)} sujos.`, "ok");
    }
    AU.log = AU.log.slice(0, 8);
    save();
    hud();
    auUI();
  }
  function auQuit() {
    if (AU.done) return;
    const [re, rn] = auRv();
    AU.done = 1;
    AU.res = "lose";
    AU.log.unshift(`${re} ${rn} levou a carta por ${eur(AU.bid)}.`);
    obLog("🔨", `${rn} ganhou o leilão de domingo.`);
    save();
    auUI();
  }
  function auSpy() {
    const c = catOn();
    if (setOn("ct")) return `🐈 Os gatos do bairro ouviram tudo: o rival não passa dos ${eur(AU.max)}.`;
    if (c && est(c)[0] >= 8) return `🐈 ${c.nm} espiou: o rival não deve passar dos ${eur(Math.round((AU.max * 1.1) / 500) * 500)}.`;
    if (c) return `🐈 ${c.nm} espiou: o rival traz entre ${eur(Math.round((AU.max * 0.75) / 500) * 500)} e ${eur(Math.round((AU.max * 1.25) / 500) * 500)}.`;
    return "";
  }
  function auUI() {
    const el = $("auBox");
    if (!el) return;
    if (AU.wk && AU.wk !== wkKey() && !AU.done) {
      AU.done = 1;
      AU.res = "lose";
    }
    if (auWin() && AU.wk === wkKey()) {
      const c = D[AU.lot],
        [re, rn] = auRv();
      el.innerHTML = `<div class="auc"><div class="auh"><em>🔨</em><div><b>Leilão de domingo à noite</b><small>Paga-se em dinheiro sujo · ${re} Contra ${esc(rn)} · fecha à meia-noite</small></div></div><div class="aug"><div class="aucard">${front(c, "", true)}</div><div class="aus"><small>Lance atual</small><b>${AU.by ? eur(AU.bid) : "—"}</b><small>${AU.by === "rv" ? `${re} ${esc(rn)} está a ganhar` : AU.by === "me" ? "Estás a ganhar" : `Base: ${eur(AU.st)}`}</small>${auSpy() ? `<p class="auspy">${esc(auSpy())}</p>` : ""}${
        AU.done
          ? `<p class="hp">${AU.res === "win" ? "🏆 A carta é tua!" : `😤 ${esc(rn)} levou a carta.`}</p>`
          : `<div class="aub">${AU.by ? [500, 1000, 2500].map((s) => `<button class="bb buy" data-aubid="${s}">+${eur(s)}</button>`).join("") : `<button class="bb buy" data-aubid="0">🙋 Abrir com ${eur(AU.st)}</button>`}<button class="bb" data-auquit>🏳️ Desistir</button></div>`
      }</div></div>${AU.log.length ? `<ul class="obl">${AU.log.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>`;
    } else {
      const n = auNext(),
        last = AU.wk ? (AU.res === "win" ? `Último leilão: ganhaste ${D[AU.lot].nm}.` : AU.res === "lose" ? `Último leilão: ${auRv()[1]} levou ${D[AU.lot].nm}.` : "") : "";
      el.innerHTML = `<div class="auc off"><div class="auh"><em>🔨</em><div><b>Leilão de domingo à noite</b><small>Todos os domingos das 19h à meia-noite há uma carta rara a leilão, contra os Corvos ou os Alfacinhas. Paga-se em sujo. Abre daqui a ${obLeft(n.getTime())}.${last ? " " + esc(last) : ""}</small></div></div></div>`;
    }
  }
  /* --- desafio semanal do Alfacinha --- */
  const LXT = {
    rt: ["🚐", "Faz 3 entregas de carrinha sem seres apanhado", () => OB.s.rt || 0, 3],
    rot: ["⚡", "Ganha 8 pacotes na Rotina", () => PB.tot || 0, 8],
    pk: ["🎴", "Abre 12 pacotes", () => packs || 0, 12],
    heist: ["🎯", "Faz o golpe da semana com sucesso", () => ST.win || 0, 1],
    gym: ["🏋️", "Treina 4 vezes no ginásio", () => ST.gym || 0, 4],
    au: ["🔨", "Ganha o leilão de domingo", () => ST.auw || 0, 1],
  };
  function lxTick() {
    if (!ulOk("lx")) return false;
    const wk = wkKey();
    if (LX.wk === wk) {
      if (!LX.done && LXT[LX.k] && LXT[LX.k][2]() - LX.b >= LXT[LX.k][3]) {
        LX.done = 1;
        LX.res = "win";
        PB.g++;
        euros += 2000;
        ST.lxw = (ST.lxw || 0) + 1;
        obLog("🚋", "Ganhaste o desafio do Alfacinha: +1 Pacote Dourado e 2 000 €.");
        toast("🚋 Ganhaste o desafio do Alfacinha! +1 Pacote Dourado e 2 000 €. Ele voltou para Lisboa de cabeça baixa.", "ok");
        return true;
      }
      return false;
    }
    if (LX.wk && !LX.done) {
      const f = Math.min(euros, 1000);
      euros -= f;
      obLog("🚋", `Perdeste o desafio do Alfacinha e pagaste ${eur(f)} da aposta.`);
      toast(`🚋 O Alfacinha ganhou a aposta da semana passada. Pagaste ${eur(f)}.`);
    }
    const ks = Object.keys(LXT),
      k = ks[Math.floor(Math.random() * ks.length)];
    LX = { wk, k, b: LXT[k][2](), done: 0, res: "" };
    return true;
  }
  function lxCard() {
    if (!ulOk("lx") || !LX.wk || !LXT[LX.k]) return "";
    const t = LXT[LX.k],
      p = Math.min(t[3], Math.max(0, t[2]() - LX.b));
    return `<button class="tdc ${LX.done ? "ok" : "todo"}" data-td="lx"><em>🚋</em><strong>Desafio do Alfacinha</strong><small>${LX.done ? "Ganhaste esta semana" : `${t[0]} ${esc(t[1])} · ${p}/${t[3]}`}</small></button>`;
  }
  /* --- coleções com bónus --- */
  function setsHTML() {
    const P = ST.setp || {};
    return `<h3 class="hq">🧩 Coleções com bónus</h3><p class="setn">Toca numa coleção para veres as cartas que faltam. Cada coleção completa dá 1 Pacote Dourado e 2 000 €.</p><div class="sets">${SETS.map(([k, e, n, f, d]) => {
      const l = D.filter(f),
        h = l.filter((c) => cnt[c.i]).length,
        ok = l.length && h === l.length,
        near = !ok && l.length && h / l.length >= 0.75;
      return `<button class="set ${ok ? "on" : ""} ${near ? "near" : ""}" data-setk="${k}"><b>${e} ${esc(n)}</b><small>${h}/${l.length} · ${esc(d)}${ok && P[k] ? " · 🏅" : near ? ` · faltam ${l.length - h}` : ""}</small><i><s style="width:${l.length ? Math.round((h / l.length) * 100) : 0}%"></s></i></button>`;
    }).join("")}</div>`;
  }
  /* --- eventos --- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    const dr = t.closest("[data-dtr]");
    if (dr) {
      const [i, k] = dr.dataset.dtr.split(":");
      dtStart(+i, k);
      return;
    }
    const co = t.closest("[data-caton]");
    if (co) {
      CTS.on = +co.dataset.caton;
      save();
      if (MSUB === "base") baseUI();
      toast(`🐈 ${D[CTS.on].nm} está de serviço. Ouvidos atentos.`, "ok");
      return;
    }
    if (t.closest("[data-catoff]")) {
      CTS.on = null;
      save();
      if (MSUB === "base") baseUI();
      return;
    }
    if (t.closest("[data-insfk]")) {
      if (euros < 1500 || (INS.fk || 0) > Date.now()) return;
      euros -= 1500;
      INS.lv = Math.max(0, INS.lv - 25);
      INS.fk = Date.now() + 864e5;
      save();
      hud();
      golpes();
      toast("🗂️ Pistas falsas plantadas. O Inspetor Brás foi atrás de um fantasma para Gaia.", "ok");
      return;
    }
    const jl = t.closest("[data-jglaw]");
    if (jl && JG) {
      JG.law = jl.dataset.jglaw;
      jgOpen();
      return;
    }
    const jw = t.closest("[data-jgwit]");
    if (jw && JG) {
      const i = +jw.dataset.jgwit;
      JG.wit = JG.wit || [];
      if (JG.wit.includes(i)) JG.wit = JG.wit.filter((x) => x !== i);
      else if (JG.wit.length < 2) JG.wit.push(i);
      jgOpen();
      return;
    }
    const jb = t.closest("[data-jgbr]");
    if (jb && JG) {
      JG.br = jb.dataset.jgbr;
      jgOpen();
      return;
    }
    if (t.closest("[data-jggo]")) {
      jgGo();
      return;
    }
    if (t.closest("[data-jgclose]")) {
      PRG = null;
      $("dJg").close();
      return;
    }
    if (t.closest("[data-prgo]") || t.closest("[data-propen]")) {
      PRG = null;
      prOpen();
      return;
    }
    const prr = t.closest("[data-prroute]");
    if (prr && PRG) {
      PRG.route = prr.dataset.prroute;
      prUI();
      return;
    }
    const prh = t.closest("[data-prhelp]");
    if (prh && PRG) {
      const i = +prh.dataset.prhelp;
      PRG.helper = PRG.helper === i ? null : i;
      prUI();
      return;
    }
    if (t.closest("[data-prstart]")) {
      if (!PR.on || (PR.next || 0) > Date.now()) return;
      PRG.run = true;
      PRG.st = 0;
      PRG.lives = 2;
      prNewStage();
      prUI();
      return;
    }
    if (t.closest("[data-prnow]")) {
      prNow();
      return;
    }
    const ab = t.closest("[data-aubid]");
    if (ab) {
      auBid(+ab.dataset.aubid);
      return;
    }
    if (t.closest("[data-auquit]")) {
      auQuit();
      return;
    }
  });
  document.addEventListener("change", (e) => {
    const j = e.target.closest("#jtSel");
    if (j) {
      const v = +j.value;
      JT.f = v >= 0 ? v : null;
      save();
      golpes();
      planUI();
      if (JT.f != null) toast(`🍽️ Jantar de equipa: ${D[JT.f].nm}. Energia para o golpe: +${jtB()}%.`, "ok");
    }
  });
  $("dJg").addEventListener("close", () => {
    if (PRG) PRG.run = false;
  });
  function x12Tick() {
    let ch = false;
    insTick();
    if (dtTick()) ch = true;
    if (prTick()) ch = true;
    if (auEnsure()) ch = true;
    if (lxTick()) ch = true;
    if (ch) {
      save();
      hud();
      golpes();
      ach();
    }
    if (location.hash.slice(1) === "loja" && LSUB === "mn") auUI();
    if (location.hash.slice(1) === "mapa" && MSUB === "base" && DT.cur) baseUI();
  }
  if (!ST.v12) {
    const now = Date.now();
    OB.et = now + (4.5 + Math.random()) * 864e5;
    OB.mt = Math.max(OB.mt || 0, now + 6 * 864e5);
    OB.ct = Math.max(OB.ct || 0, now + 4 * 864e5);
    ST.v12 = 1;
    save();
  }
  setInterval(x12Tick, 30000);
  setTimeout(() => {
    x12Tick();
    if (JG) jgOpen();
  }, 3000);
