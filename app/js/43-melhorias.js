  /* ================= Invicta 16.1: melhorias em toda a app ================= */
  /* Vibração ao toque, prémio diário com calendário e série protegida, lista de desejos (também na família),
     pacotes com antecipação (as cartas raras brilham antes de virar e a melhor fica para o fim)
     e trocar de negócio sem sair das salas. Só funções e var neste módulo. */
  var HPT = null;
  /* vibração: Android com navigator.vibrate; iPhone (iOS 18+) com o toque de um interruptor nativo */
  function hapt(k) {
    try {
      if (ST.noHapt || (CFG && CFG.hp === false)) return;
      if (navigator.vibrate) {
        navigator.vibrate(k === "forte" ? [18, 40, 28] : k === "medio" ? 16 : 8);
        return;
      }
      const host = [...document.querySelectorAll("dialog[open]")].pop() || document.body;
      if (!HPT) {
        HPT = document.createElement("label");
        HPT.setAttribute("aria-hidden", "true");
        HPT.className = "hpt";
        HPT.innerHTML = '<input type="checkbox" switch tabindex="-1">';
      }
      if (HPT.parentNode !== host) host.appendChild(HPT);
      HPT.click();
      if (k === "forte") setTimeout(() => HPT && HPT.click(), 110);
    } catch (e) {}
  }
  /* ---------- prémio diário: calendário de 7 dias ---------- */
  function dyAnte() {
    const d = new Date();
    d.setDate(d.getDate() - 2);
    return dkey(d);
  }
  /* falhar um dia não apaga a série, uma vez por semana */
  function dyGrace() {
    if (!DY.gr) return true;
    return (new Date(today()) - new Date(DY.gr)) / 864e5 >= 7;
  }
  function dyShow(v, pk, salvo) {
    try {
      let d = $("dDay");
      if (!d) {
        d = document.createElement("dialog");
        d.id = "dDay";
        d.className = "dyd";
        d.innerHTML = `<div class="dv"><div class="dbox dyb" id="dyBox"></div></div>`;
        document.body.appendChild(d);
        d.addEventListener("click", (e) => {
          if (e.target.closest("[data-dyok]") || e.target.classList.contains("dv")) d.close();
        });
      }
      const s = DY.s || 1,
        p0 = Math.floor((s - 1) / 7) * 7,
        left = dyPackLeft();
      let h = `<p class="dyk">🎁 Prémio diário</p><h2 class="hti">Dia ${s} seguido</h2><p class="dyv">+${eur(v)}${pk ? " · 🎴 pacote grátis" : ""}</p><div class="dycal">`;
      for (let q = 0; q < 7; q++) {
        const n = p0 + q + 1,
          val = 250 * Math.min(n, 7),
          st = n < s ? "ok" : n === s ? "hoje" : "",
          pkDay = n === s ? pk : n > s && (n - s) % 3 === left % 3 && n - s >= left;
        h += `<div class="dyt ${st}"><small>Dia ${n}</small><b>${st === "ok" ? "✓" : st === "hoje" ? "💶" : pkDay ? "🎴" : "💶"}</b><span>${eur(val)}</span></div>`;
      }
      h += `</div>`;
      if (salvo) h += `<p class="dysv">🛟 Falhaste um dia, mas a série ficou guardada. Isto só acontece uma vez por semana.</p>`;
      h += `<p class="dynx">Amanhã: <b>+${eur(250 * Math.min(s + 1, 7))}</b>${left > 0 ? ` · pacote grátis daqui a ${left} ${left === 1 ? "dia" : "dias"}` : ""}. A série vai até 1 750 € por dia.</p><button class="pri" data-dyok>Recolher</button>`;
      $("dyBox").innerHTML = h;
      const open = () => {
        if (!d.open) d.showModal();
        hapt("medio");
      };
      if ($("dPack") && $("dPack").open) $("dPack").addEventListener("close", () => setTimeout(open, 150), { once: true });
      else open();
    } catch (e) {
      errLog("dyShow: " + e.message, e.stack);
    }
  }
  /* ---------- lista de desejos ---------- */
  function wlList() {
    ST.wl = (ST.wl || []).filter((i) => D[i] && !cnt[i]);
    return ST.wl;
  }
  function wlHas(i) {
    return (ST.wl || []).includes(i);
  }
  function wlToggle(i) {
    const L = wlList(),
      k = L.indexOf(i);
    if (k > -1) L.splice(k, 1);
    else {
      if (L.length >= 20) return toast("⭐ A lista de desejos tem no máximo 20 cartas.");
      L.push(i);
      hapt("leve");
    }
    save();
    wlBtn(i);
    try {
      ownUI();
    } catch (e) {}
    toast(k > -1 ? "Saiu da lista de desejos." : "⭐ Na lista de desejos. A família vê-a no teu perfil.");
  }
  function wlBtn(i) {
    let b = $("wlB");
    const fav = $("favB");
    if (!b && fav) {
      b = document.createElement("button");
      b.id = "wlB";
      b.className = "sec";
      fav.parentNode.insertBefore(b, fav);
      b.addEventListener("click", () => cur != null && wlToggle(cur));
    }
    if (!b) return;
    const c = D[i];
    b.hidden = !!cnt[i] || !c || c.kind === "sec";
    b.textContent = wlHas(i) ? "⭐ Na lista de desejos" : "☆ Quero esta";
  }
  /* cartas da lista de quem está na família que tu tens repetidas */
  function wlFamHTML(p, me) {
    const L = (Array.isArray(p.wl) ? p.wl : []).filter((i) => D[i]).slice(0, 20);
    if (!L.length) return me ? `<h3 class="hq">⭐ Lista de desejos</h3><p class="famnote">Ainda não tens cartas na lista. Numa carta que te falta, toca em ☆ Quero esta.</p>` : "";
    return `<h3 class="hq">⭐ Lista de desejos</h3><div class="fptop wlf">${L.map((i) => {
      const c = D[i],
        k = !!cnt[i],
        dup = !me && (cnt[i] || 0) >= 2;
      return `<div class="fpc ${k ? "" : "hidc"} ${dup ? "wlok" : ""}"><span class="im">${pic(c)}</span><b>${k ? esc(c.nm) : "Carta por descobrir"}</b><small>${esc(c.r)}${dup ? " · 🔁 tens repetida" : ""}</small></div>`;
    }).join("")}</div>${!me && L.some((i) => (cnt[i] || 0) >= 2) ? `<p class="famnote">🔁 Tens repetidas de cartas que esta pessoa quer. Combinem uma troca.</p>` : ""}`;
  }
  /* ---------- pacotes: a melhor carta fica para o fim e as raras brilham antes de virar ---------- */
  function pkOrd() {
    if (!PK || !PK.got || PK.ord) return;
    const RO = { Comum: 0, Rara: 1, Épica: 2, Lendária: 3, Mítica: 4, Secreta: 5 },
      ix = PK.got.map((c, k) => k).sort((a, b) => (RO[PK.got[a].r] || 0) - (RO[PK.got[b].r] || 0) || a - b);
    PK.got = ix.map((k) => PK.got[k]);
    if (PK.isNew) PK.isNew = ix.map((k) => PK.isNew[k]);
    if (PK.shy) PK.shy = ix.map((k) => PK.shy[k]);
    PK.ord = 1;
  }
  function pkPrev(c) {
    return { Épica: "pv-e", Lendária: "pv-l", Mítica: "pv-m", Secreta: "pv-m" }[c.r] || "";
  }
  /* ---------- trocar de negócio sem sair das salas ---------- */
  function w2TrocaPan() {
    const S = W2.S,
      L = BIZ.filter((c) => biz[c.i]).sort((a, b) => bInc(b) - bInc(a));
    w2Pan(
      `<p class="w2pt">⇄ Os teus negócios</p><button class="bb w2eub" data-w2a="eu">🎭 Escolher com que carta andas</button><div class="w2tl">${L.map((c) => {
        const p = Math.floor(pend(c));
        return `<button class="w2ti ${S.k !== "neg" && S.i === c.i ? "on" : ""}" data-w2a="troca:${c.i}"><span class="w2pe" style="--bc:${c.lk.col}">${c.lk.em}</span><span><b>${esc(c.nm)}</b><small>${p >= 1 ? "💶 " + eur(p) + " na caixa" : eur(bInc(c)) + "/h"}${hasCave(c) && BX[c.i] && BX[c.i].op ? " · 🕳️" : ""}</small></span></button>`;
      }).join("")}</div><button class="w2pk" data-w2a="casa" aria-label="Fechar">✕</button>`,
    );
  }
  function w2Troca(i) {
    if (!biz[i]) return;
    sfx("flip");
    w2Fade(() => w2Load("biz", i, "porta"));
  }
