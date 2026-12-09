  /* ================= Invicta 15.7: guarda-costas ================= */
  /* As funções novas correm dentro de um try: se alguma falhar com os dados de alguém, o erro fica no diagnóstico
     e a app continua a abrir (um erro no arranque deixava os menus parados). */
  function fichaPoster() {
    try {
      return fichaPoster_();
    } catch (e) {
      errLog("fichaPoster: " + (e && e.message), e && e.stack);
      return undefined;
    }
  }
  function pcSVG(k) {
    try {
      return pcSVG_(k);
    } catch (e) {
      errLog("pcSVG: " + (e && e.message), e && e.stack);
      return "";
    }
  }
  function qgSVG(k) {
    try {
      return qgSVG_(k);
    } catch (e) {
      errLog("qgSVG: " + (e && e.message), e && e.stack);
      return "";
    }
  }
  function qgCard(G) {
    try {
      return qgCard_(G);
    } catch (e) {
      errLog("qgCard: " + (e && e.message), e && e.stack);
      return "";
    }
  }
  function bzStaffMult(c) {
    try {
      return bzStaffMult_(c);
    } catch (e) {
      errLog("bzStaffMult: " + (e && e.message), e && e.stack);
      return 1;
    }
  }
  function bzStaffMini(c) {
    try {
      return bzStaffMini_(c);
    } catch (e) {
      errLog("bzStaffMini: " + (e && e.message), e && e.stack);
      return "";
    }
  }
  function bzStaffHTML(c) {
    try {
      return bzStaffHTML_(c);
    } catch (e) {
      errLog("bzStaffHTML: " + (e && e.message), e && e.stack);
      return "";
    }
  }
  function mpLabels(k) {
    try {
      return mpLabels_(k);
    } catch (e) {
      errLog("mpLabels: " + (e && e.message), e && e.stack);
      return new Set(Z.map((z) => z[0]));
    }
  }
  function base2HTML() {
    try {
      return base2HTML_();
    } catch (e) {
      errLog("base2HTML: " + (e && e.message), e && e.stack);
      return `<div class="bs2"><p>Não foi possível desenhar a base. Tenta outra vez daqui a pouco.</p></div>`;
    }
  }
  function pcB(g) {
    try {
      return pcB_(g);
    } catch (e) {
      errLog("pcB: " + (e && e.message), e && e.stack);
      return 0;
    }
  }
  function goScale() {
    try {
      return goScale_();
    } catch (e) {
      errLog("goScale: " + (e && e.message), e && e.stack);
      return undefined;
    }
  }
  function goBanner() {
    try {
      return goBanner_();
    } catch (e) {
      errLog("goBanner: " + (e && e.message), e && e.stack);
      return "";
    }
  }
  function dyFirst() {
    try {
      return dyFirst_();
    } catch (e) {
      errLog("dyFirst: " + (e && e.message), e && e.stack);
      return false;
    }
  }
  function dyPackOk() {
    try {
      return dyPackOk_();
    } catch (e) {
      errLog("dyPackOk: " + (e && e.message), e && e.stack);
      return true;
    }
  }
  function dyPackLeft() {
    try {
      return dyPackLeft_();
    } catch (e) {
      errLog("dyPackLeft: " + (e && e.message), e && e.stack);
      return 0;
    }
  }
  function fpAfter(j) {
    try {
      return fpAfter_(j);
    } catch (e) {
      errLog("fpAfter: " + (e && e.message), e && e.stack);
      return undefined;
    }
  }
  function fbCheck() {
    try {
      return fbCheck_();
    } catch (e) {
      errLog("fbCheck: " + (e && e.message), e && e.stack);
      return undefined;
    }
  }
  function dlEqTag(x, k, mine) {
    try {
      return dlEqTag_(x, k, mine);
    } catch (e) {
      errLog("dlEqTag: " + (e && e.message), e && e.stack);
      return "";
    }
  }
  function dlFx(x, k, how, mine) {
    try {
      return dlFx_(x, k, how, mine);
    } catch (e) {
      errLog("dlFx: " + (e && e.message), e && e.stack);
      return [];
    }
  }
  function artBody(c, L, u, o) {
    try {
      return artBody_(c, L, u, o);
    } catch (e) {
      errLog("artBody: " + (e && e.message), e && e.stack);
      return "";
    }
  }
  function artFace(c, L) {
    try {
      return artFace_(c, L);
    } catch (e) {
      errLog("artFace: " + (e && e.message), e && e.stack);
      return "";
    }
  }
  function skylineP(col, i) {
    try {
      return skylineP_(col, i);
    } catch (e) {
      errLog("skylineP: " + (e && e.message), e && e.stack);
      return skyline(col);
    }
  }
  function qgUI() {
    try {
      return qgUI_();
    } catch (e) {
      errLog("qgUI: " + (e && e.message), e && e.stack);
      return undefined;
    }
  }
  function ngUI() {
    try {
      return ngUI_();
    } catch (e) {
      errLog("ngUI: " + (e && e.message), e && e.stack);
      return undefined;
    }
  }
  function fprUI() {
    try {
      return fprUI_();
    } catch (e) {
      errLog("fprUI: " + (e && e.message), e && e.stack);
      return undefined;
    }
  }
  function mpLayout() {
    try {
      return mpLayout_();
    } catch (e) {
      errLog("mpLayout: " + (e && e.message), e && e.stack);
      return undefined;
    }
  }
  function staffMap() {
    try {
      return staffMap_();
    } catch (e) {
      errLog("staffMap: " + (e && e.message), e && e.stack);
      return ({ n: D.length, bz: {}, pc: {} });
    }
  }
  try {
    chatMore();
  } catch (e) {}
