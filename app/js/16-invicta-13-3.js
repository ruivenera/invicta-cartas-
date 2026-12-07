  /* ================= Invicta 13.3: diagnóstico e cópias locais ================= */
  function diagErrs() {
    try {
      return JSON.parse(localStorage.getItem("invictaErros") || "[]");
    } catch (e) {
      return [];
    }
  }
  function snapList() {
    const out = [];
    const rd = (k) => {
      try {
        return JSON.parse(localStorage.getItem(k) || "null");
      } catch (e) {
        return null;
      }
    };
    const a = rd("invictaCartas.antes"),
      d1 = rd("invictaCartas.d1"),
      d2 = rd("invictaCartas.d2");
    const when = (t) => new Date(t).toLocaleString("pt-PT", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    if (d1 && d1.d) out.push({ k: "invictaCartas.d1", n: "Início do dia", w: when(d1.t), d: d1.d });
    if (d2 && d2.d) out.push({ k: "invictaCartas.d2", n: "Início do dia anterior", w: when(d2.t), d: d2.d });
    if (a && a.d) out.push({ k: "invictaCartas.antes", n: "Antes da última atualização", w: when(a.t), d: a.d });
    return out;
  }
  function diagUI() {
    const n = $("diagN");
    if (!n) return;
    const e = diagErrs();
    n.textContent = e.length
      ? `Houve ${e.length} erro${e.length > 1 ? "s" : ""} registado${e.length > 1 ? "s" : ""} neste aparelho. O último: ${e[e.length - 1].m}`
      : "Sem erros registados neste aparelho. Se algo correr mal, o relatório fica aqui para o copiares e enviares.";
    const L = snapList();
    $("snapL").innerHTML = L.length
      ? `<p class="cfgn">Cópias guardadas neste aparelho. Repor substitui o progresso atual pelo da cópia.</p>${L.map(
          (x) =>
            `<div class="snapr"><div><b>${esc(x.n)}</b><small>${esc(x.w)}</small></div><button class="bkb" data-snap="${x.k}">${diagUI.arm === x.k ? "Toca outra vez para repor" : "⏪ Repor"}</button></div>`,
        ).join("")}`
      : "";
  }
  document.addEventListener("click", async (ev) => {
    const t = ev.target;
    const dg = t.closest("[data-diag]");
    if (dg) {
      if (dg.dataset.diag === "clear") {
        try {
          localStorage.removeItem("invictaErros");
        } catch (e) {}
        diagUI();
        toast("🧹 Erros apagados.");
        return;
      }
      const rel = {
        app: APPV,
        quando: new Date().toISOString(),
        cartas: D.filter((c) => cnt[c.i]).length + "/" + D.length,
        ecra: `${innerWidth}x${innerHeight} @${devicePixelRatio}`,
        standalone: !!(navigator.standalone || matchMedia("(display-mode: standalone)").matches),
        ua: navigator.userAgent,
        erros: diagErrs(),
      };
      const txt = "Relatório Invicta\n" + JSON.stringify(rel, null, 1);
      try {
        await navigator.clipboard.writeText(txt);
        toast("📋 Relatório copiado. Cola-o numa mensagem para o Rui.", "ok");
      } catch (e) {
        prompt("Copia o relatório:", txt);
      }
      return;
    }
    const sn = t.closest("[data-snap]");
    if (sn) {
      const k = sn.dataset.snap;
      if (diagUI.arm !== k) {
        diagUI.arm = k;
        diagUI();
        setTimeout(() => {
          if (diagUI.arm === k) {
            diagUI.arm = "";
            diagUI();
          }
        }, 4000);
        return;
      }
      const x = snapList().find((y) => y.k === k);
      if (!x) return;
      try {
        localStorage.setItem("invictaCartas.desfazer", JSON.stringify({ t: Date.now(), d: localStorage.getItem("invictaCartas") }));
        localStorage.setItem("invictaCartas", x.d);
      } catch (e) {
        toast("❌ Não foi possível repor esta cópia.");
        return;
      }
      toast("⏪ Cópia reposta. A abrir…", "ok");
      setTimeout(() => location.reload(), 700);
    }
  });
