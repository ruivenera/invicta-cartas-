  /* ================= Invicta 14.2: avisos no telemóvel ================= */
  /* Web Push: o telemóvel subscreve com a chave VAPID do Worker e manda a sua agenda
     (negócios cheios, golpe novo, treinos, leilão, Rotina, temporada). O Durable Object Avisos
     envia cada aviso à hora certa. As trocas da família são avisadas na hora pelo próprio servidor. */
  var AVV = null,
    AVBUSY = false;
  function avLoad() {
    if (AVV) return AVV;
    let v = null;
    try {
      v = JSON.parse(localStorage.getItem("invictaAvisos") || "null");
    } catch (e) {}
    AVV = v && typeof v === "object" ? v : {};
    AVV.off = AVV.off || [];
    return AVV;
  }
  function avSave() {
    try {
      localStorage.setItem("invictaAvisos", JSON.stringify(avLoad()));
    } catch (e) {}
  }
  function avCats() {
    return [
      ["duelo", "⚔️", "Duelos da família"],
      ["troca", "🔄", "Trocas na família"],
      ["neg", "💶", "Negócios cheios"],
      ["golpe", "🎯", "Golpe novo disponível"],
      ["gym", "🏋️", "Fim dos treinos"],
      ["leilao", "🔨", "Leilão de domingo"],
      ["mb", "🎁", "Negócio do mês"],
      ["rot", "⚡", "Lembrete da Rotina às 20h30"],
      ["temp", "🏆", "Temporada: capítulos e Grande Golpe"],
      ["pr", "⛓️", "Saída da prisão"],
    ];
  }
  function avIOS() {
    return /iPhone|iPad|iPod/.test(navigator.userAgent);
  }
  function avStandalone() {
    try {
      return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    } catch (e) {
      return false;
    }
  }
  function avState() {
    if (!famOn()) return "fora";
    if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) return avIOS() && !avStandalone() ? "instalar" : "nao";
    if (Notification.permission === "denied") return "bloq";
    return avLoad().on && Notification.permission === "granted" ? "on" : "off";
  }
  function avU8(s) {
    const b = atob(String(s).replace(/-/g, "+").replace(/_/g, "/") + "===".slice((String(s).length + 3) % 4)),
      u = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    return u;
  }
  /* não acordar ninguém: entre as 23h e as 9h passa para as 9h */
  function avQuiet(t) {
    const d = new Date(t),
      h = d.getHours();
    if (h >= 23) {
      d.setDate(d.getDate() + 1);
      d.setHours(9, 0, 0, 0);
    } else if (h < 9) d.setHours(9, 0, 0, 0);
    return d.getTime();
  }
  function avAt(days, h, m) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    d.setHours(h, m || 0, 0, 0);
    return d.getTime();
  }
  function avEvents() {
    const E = [],
      now = Date.now(),
      add = (k, t, ti, bo) => {
        if (t > now + 60000) E.push({ k, t: avQuiet(t), ti, bo });
      };
    try {
      if (ulOk("neg")) {
        const ts = BIZ.filter((c) => biz[c.i]).map((c) => biz[c.i]);
        if (ts.length) add("neg", Math.min(...ts) + HMAX * 36e5, "💶 Negócios cheios", "Os negócios já guardaram 12 horas de rendimento. Recolhe para continuarem a render.");
        const d = new Date(),
          m21 = new Date(d.getFullYear(), d.getMonth() + (d.getDate() >= 21 || MB.last === ymOf(d) ? 1 : 0), 21, 10).getTime();
        add("mb", m21, "🎁 Negócio do mês", "Hoje podes escolher um negócio grátis de entre três.");
      }
      const hn = hxNext();
      if (hn > now) add("golpe", hn, "🎯 Golpe novo disponível", "A polícia acalmou. Já podes fazer um golpe novo esta semana.");
      (GY.s || []).forEach((x) => {
        if (x && D[x.i]) add("gym", x.t0 + x.d, "🏋️ Treino acabado", `${D[x.i].nm} acabou o treino. Vai ao Ginásio buscar o ponto extra.`);
      });
      if (ulOk("mn"))
        for (let k = 0; k < 2; k++) {
          const d = new Date();
          d.setDate(d.getDate() + ((7 - d.getDay()) % 7) + 7 * k);
          d.setHours(19, 0, 0, 0);
          add("leilao", d.getTime(), "🔨 Leilão de domingo", "O leilão do mercado negro já abriu. Fecha à meia-noite.");
        }
      const fez = PB.day && PB.day.d === today() && PB.day.n > 0;
      for (let k = 0; k < 3; k++) {
        if (k === 0 && fez) continue;
        add("rot", avAt(k, 20, 30), "⚡ A Rotina de hoje", PB.st && PB.st.s > 1 ? `Vais em ${PB.st.s} dias seguidos. Uma atividade chega para não perderes a sequência.` : "Lê, estuda, treina ou faz uma sessão de foco e ganha um pacote.");
      }
      for (let k = 1; k <= 6; k++)
        if (!capOn(k)) {
          add("temp", capDate(k) + 10 * 36e5, `📖 Capítulo ${k} da Temporada 1`, `Saíram 4 cartas novas: ${capInfo(k)[0]}.`);
          break;
        }
      if (!capOn(6)) add("temp", capDate(6) + 10 * 36e5 + 5 * 6e4, "👑 O Grande Golpe abriu", sxLv() >= 40 ? "Tens nível para tentar. Boa sorte debaixo da Sé!" : "Precisas do nível 40 do passe para tentar.");
      if (PR.on && PR.until) add("pr", PR.until, "⛓️ A Família saiu de Custoias", "Os negócios voltam a render tudo.");
      if (famLoad().code) {
        let t = dlT0() + 10 * 36e5;
        while (t < now + 60000) t += 7 * 864e5;
        add("duelo", t, t - 10 * 36e5 === dlT0() ? "⚔️ Os duelos da família abriram!" : "⚔️ Nova jornada de duelos", "Desafia cada pessoa da família uma vez esta semana. Quem acabar em 1.º ganha um Pacote Dourado.");
      }
    } catch (e) {}
    const off = avLoad().off;
    return E.filter((e) => !off.includes(e.k))
      .sort((a, b) => a.t - b.t)
      .slice(0, 40);
  }
  async function avPost(op, body, keep) {
    try {
      const r = await fetch("/api/push/" + op, { method: op === "chave" ? "GET" : "POST", headers: { "content-type": "application/json" }, body: op === "chave" ? undefined : JSON.stringify(body), keepalive: !!keep });
      let j = null;
      try {
        j = await r.json();
      } catch (e) {}
      return j || { ok: false, err: "Resposta inválida do servidor." };
    } catch (e) {
      return { ok: false, err: "Sem ligação à internet." };
    }
  }
  function avId() {
    const v = avLoad();
    if (!v.did) {
      v.did = famRnd(10, "abcdefghijkmnopqrstuvwxyz23456789");
      v.dkey = famRnd(24, "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789");
      avSave();
    }
    return v;
  }
  async function avSub() {
    const reg = await navigator.serviceWorker.ready,
      kj = await avPost("chave");
    if (!kj.ok) throw new Error(kj.err || "Sem chave");
    let sub = await reg.pushManager.getSubscription();
    const v = avLoad();
    if (sub && v.k && v.k !== kj.k) {
      await sub.unsubscribe();
      sub = null;
    }
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: avU8(kj.k) });
    v.k = kj.k;
    return sub;
  }
  async function avSend(keep, sub) {
    const v = avId();
    if (!v.on) return { ok: false };
    if (!sub) {
      if (!v.sub) return { ok: false };
      sub = v.sub;
    }
    const ev = avEvents(),
      sig = JSON.stringify([ev.map((e) => e.k + e.t), v.off]);
    const j = await avPost("registar", { did: v.did, dkey: v.dkey, sub, ev, off: v.off }, keep);
    if (j.ok) {
      v.sig = sig;
      v.st = Date.now();
      avSave();
    }
    return j;
  }
  async function avEnable() {
    if (AVBUSY) return;
    const st = avState();
    if (st === "fora") return toast("🔔 Os avisos só funcionam na app instalada.");
    if (st === "instalar") return toast("🔔 Primeiro adiciona a Invicta ao ecrã principal e abre-a pelo ícone.");
    if (st === "nao") return toast("🔔 Este telemóvel não suporta avisos.");
    if (st === "bloq") return toast("🔔 Os avisos estão bloqueados. Liga-os nas Definições do iPhone → Notificações → Invicta.");
    AVBUSY = true;
    let perm = "default";
    try {
      // tem de ser a primeira coisa depois do toque (o iPhone exige-o)
      perm = await Notification.requestPermission();
    } catch (e) {}
    if (perm !== "granted") {
      AVBUSY = false;
      avUI();
      return toast("🔔 Sem autorização, a Invicta não consegue mandar avisos.");
    }
    try {
      const sub = await avSub(),
        v = avId();
      v.on = 1;
      v.sub = sub.toJSON();
      const j = await avSend(false, v.sub);
      if (!j.ok) throw new Error(j.err);
      avSave();
      famSync(true);
      sfx("Rara");
      toast("🔔 Avisos ligados! Vou avisar-te das trocas, dos negócios cheios e do resto.", "ok");
    } catch (e) {
      avLoad().on = 0;
      avSave();
      toast("🔔 Não deu para ligar os avisos: " + ((e && e.message) || "erro desconhecido"));
    }
    AVBUSY = false;
    avUI();
  }
  async function avDisable() {
    const v = avLoad();
    v.on = 0;
    avSave();
    try {
      const reg = await navigator.serviceWorker.ready,
        sub = await reg.pushManager.getSubscription();
      if (sub) await sub.unsubscribe();
    } catch (e) {}
    if (v.did) await avPost("apagar", { did: v.did, dkey: v.dkey });
    v.sub = null;
    avSave();
    famSync(true);
    toast("🔕 Avisos desligados.");
    avUI();
  }
  async function avTest() {
    const v = avLoad(),
      j = await avPost("teste", { did: v.did, dkey: v.dkey });
    toast(j.ok ? "🔔 Enviei um aviso de teste. Deve chegar daqui a uns segundos." : "🔔 " + (j.err || "Não deu para enviar."), j.ok ? "ok" : "");
  }
  function avUI() {
    const st = avState(),
      v = avLoad(),
      html =
        st === "fora"
          ? `<p>Os avisos só funcionam na app instalada no telemóvel.</p>`
          : st === "instalar"
            ? `<p>No iPhone, os avisos só funcionam com a Invicta no ecrã principal: Safari → Partilhar → Adicionar ao ecrã principal. Depois abre-a pelo ícone. Precisa do iOS 16.4 ou mais recente.</p>`
            : st === "nao"
              ? `<p>Este telemóvel ou este browser não suporta avisos.</p>`
              : st === "bloq"
                ? `<p>Os avisos estão bloqueados. Para os voltar a ligar: Definições do iPhone → Notificações → Invicta.</p>`
                : st === "off"
                  ? `<p>A Invicta avisa-te quando alguém da família te propõe uma troca, quando os negócios estão cheios, quando há golpe novo e mais. Nunca entre as 23h e as 9h.</p><button class="hgo" data-avon>🔔 Ligar avisos</button>`
                  : `<p>✅ Avisos ligados. ${v.st ? `Agenda enviada ${famAgo(v.st)}.` : ""}</p><div class="avcats">${avCats()
                      .map(([k, e, n]) => `<label class="avc"><input type="checkbox" data-avk="${k}" ${v.off.includes(k) ? "" : "checked"}><span>${e} ${esc(n)}</span></label>`)
                      .join("")}</div><div class="ftra"><button class="sec" data-avt>📨 Enviar um teste</button><button class="sec" data-avoff>🔕 Desligar</button></div>`;
    document.querySelectorAll("[data-avbox]").forEach((el) => (el.innerHTML = `<div class="avbox"><h3>🔔 Avisos no telemóvel</h3>${html}</div>`));
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (t.closest("[data-avon]")) return avEnable();
    if (t.closest("[data-avoff]")) return avDisable();
    if (t.closest("[data-avt]")) return avTest();
  });
  document.addEventListener("change", (e) => {
    const c = e.target.closest && e.target.closest("[data-avk]");
    if (!c) return;
    const v = avLoad(),
      k = c.dataset.avk;
    v.off = v.off.filter((x) => x !== k);
    if (!c.checked) v.off.push(k);
    avSave();
    avSend(false);
  });
  /* manda a agenda ao sair da app (o iPhone suspende-a logo a seguir) e quando muda */
  if (famOn()) {
    document.addEventListener("visibilitychange", () => {
      const v = avLoad();
      if (!document.hidden || !v.on || !v.sub) return;
      const ev = avEvents(),
        sig = JSON.stringify([ev.map((x) => x.k + x.t), v.off]);
      if (sig !== v.sig || Date.now() - (v.st || 0) > 6 * 36e5) avSend(true);
    });
    setTimeout(async () => {
      const v = avLoad();
      if (!v.on || avState() !== "on") return;
      try {
        const sub = await avSub();
        v.sub = sub.toJSON();
        avSave();
        avSend(false, v.sub);
      } catch (e) {}
    }, 4000);
  }
  avUI();
