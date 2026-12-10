"""Invicta 16.2: obras nas salas, acontecimentos, avarias e rusgas nas caves, regatear com os negociantes."""

SET = """(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());ST.v13=1;ST.v12=1;ST.kit=1;ST.att=30;ST.win=10;euros=500000;sujo=50000;
D.filter(c=>!c.kind).slice(0,200).forEach(c=>cnt[c.i]=1);
BIZ.forEach(c=>{cnt[c.i]=1;biz[c.i]=Date.now()-5*36e5});
const a=BIZ.find(x=>x.nm==='Café Majestoso');BX[a.i]={op:'falso',ot:Date.now()-6*36e5,evT:Date.now()};
save();hud();return a.i})()"""


def _abre(app):
    app.open({"st": {"v13": 1, "v12": 1, "kit": 1, "att": 30, "win": 10}})
    r = app.ev(SET)
    app.clear_toasts()
    return r


def test_obras_sobem_o_rendimento_e_custam_dinheiro(app):
    a = _abre(app)
    i0 = app.ev(f"bInc(D[{a}])")
    e0 = app.ev("euros")
    custo = app.ev(f"w2ObCost(D[{a}],'eq',0)")
    app.ev(f"w2ObBuy(D[{a}],'eq')")
    assert app.ev(f"w2ObLv(D[{a}],'eq')") == 1
    assert app.ev("euros") == e0 - custo
    assert app.ev(f"bInc(D[{a}])") >= round(i0 * 1.05)
    for _ in range(4):
        app.ev(f"w2ObBuy(D[{a}],'eq')")
    assert app.ev(f"w2ObLv(D[{a}],'eq')") == 3
    assert app.errors == []


def test_obras_no_maximo_mudam_as_salas_sem_tapar_caminhos(app):
    _abre(app)
    app.ev("BIZ.forEach(c=>{BX[c.i]=Object.assign(BX[c.i]||{},{ob:{eq:3,sa:3,de:3,se:3},evT:Date.now()})});w2Open('biz',BIZ[0].i)")
    app.page.wait_for_timeout(200)
    bad = app.ev("""(()=>{const out=[];for(const c of BIZ){w2Load('biz',c.i,'porta');const S=W2.S;
      for(const id of ['caixa','cofre','ger','tap','obras',hasCave(c)?'alc':'arr']){const o=S.objs.find(q=>q.id===id);if(!o||!w2Near(o))out.push(c.nm+' '+id)}
      for(const sp of S.sp)if(!w2Path(S,4,S.H-1,sp.x,sp.y))out.push(c.nm+' lugar');w2Draw()}return out})()""")
    assert bad == []
    assert app.ev("W2.S.ch.some(h=>h.k==='seg')")
    assert app.errors == []


def test_fiscal_da_asae_resolve_se_com_a_papelada_ou_com_a_coima(app):
    a = _abre(app)
    app.ev(f"w2Open('biz',{a})")
    app.page.wait_for_timeout(300)
    app.ev("w2EvGo(W2.S,'asae')")
    assert app.ev(f"BX[{a}].ev.k") == "asae"
    e0 = app.ev("euros")
    app.ev("W2.S.btn('ev:multa')")
    assert app.ev("euros") < e0
    assert app.ev(f"BX[{a}].ev") is None
    assert app.errors == []


def test_apanhar_o_carteirista_devolve_o_dinheiro(app):
    a = _abre(app)
    app.ev(f"w2Open('biz',{a})")
    app.page.wait_for_timeout(300)
    p0 = app.ev(f"Math.floor(pend(D[{a}]))")
    app.ev("w2EvGo(W2.S,'ladrao')")
    app.page.wait_for_function("()=>window.__ev('!!(W2.S.ev&&W2.S.ev.levou)')", timeout=12000)
    assert app.ev(f"Math.floor(pend(D[{a}]))") < p0
    app.ev("Math.random=()=>0.1;w2Pick(W2.S.ev)")
    assert abs(app.ev(f"Math.floor(pend(D[{a}]))") - p0) <= 2
    assert app.errors == []


def test_critico_satisfeito_da_mais_rendimento_e_desordeiro_vai_para_a_rua(app):
    a = _abre(app)
    app.ev(f"w2Open('biz',{a})")
    app.page.wait_for_timeout(300)
    i0 = app.ev(f"bInc(D[{a}])")
    app.ev("w2EvGo(W2.S,'critico');W2.S.btn('ev:oferta')")
    assert app.ev(f"bInc(D[{a}])") >= round(i0 * 1.18)
    app.ev("w2EvGo(W2.S,'bebado')")
    r0 = app.ev("ST.rep")
    app.ev("w2Act(W2.S.ev)")
    assert app.ev("ST.rep") == r0 + 3
    assert app.errors == []


def test_maquina_encravada_produz_a_metade_ate_arranjar(app):
    a = _abre(app)
    full = app.ev(f"BX[{a}].jt=Date.now()+36e5;opPend(D[{a}])")
    half = app.ev(f"BX[{a}].jt=Date.now()-6*36e5;opPend(D[{a}])")
    assert half < full * 0.6
    app.ev(f"w2Open('cave',{a})")
    app.page.wait_for_timeout(300)
    assert app.ev("W2.S.jam") is True
    app.ev("w2Act(W2.S.objs.find(o=>o.jam))")
    assert app.ev("W2.S.jam") is False
    assert app.ev(f"opPend(D[{a}])") >= full * 0.95
    assert app.errors == []


def test_rusga_escondida_a_tempo_baixa_a_investigacao(app):
    a = _abre(app)
    app.ev(f"POL.pj=70;w2Open('cave',{a})")
    app.page.wait_for_timeout(300)
    app.ev("w2RzGo(W2.S);const o=W2.S.objs.find(q=>q.id==='stk');w2Pick(o);w2Pick(o);w2Pick(o)")
    assert app.ev("POL.pj") == 64
    # sem esconder, a PJ leva mercadoria
    s0 = app.ev("W2.S.stk")
    app.ev("w2RzGo(W2.S);W2.S.rz.t0=W2.t-11;w2RzTick(W2.S)")
    assert app.ev("W2.S.stk") < s0
    assert app.errors == []


def test_regatear_cria_acordo_para_a_proxima_entrega(app):
    _abre(app)
    k = app.ev("ngL().findIndex(ngKnown)")
    app.ev(f"w2Open('neg',{k})")
    app.page.wait_for_timeout(300)
    base = app.ev(f"ngPay(ngL()[{k}],[{{v:1000,cat:'moda'}}]).pay")
    app.ev("Math.random=()=>0;w2Hag(W2.S,0.2)")
    assert abs(app.ev(f"ngDeal(ngL()[{k}])") - 0.2) < 1e-9
    assert app.ev(f"ngPay(ngL()[{k}],[{{v:1000,cat:'moda'}}]).pay") > base * 1.15
    assert app.ev(f"ngHagOk(ngL()[{k}])") is False
    app.ev(f"ngDealUse(ngL()[{k}])")
    assert app.ev(f"ngDeal(ngL()[{k}])") == 0
    assert app.errors == []


def test_regatear_demais_perde_confianca(app):
    _abre(app)
    k = app.ev("ngL().findIndex(ngKnown)")
    app.ev(f"ngS().t[{k}]=5;w2Open('neg',{k})")
    app.page.wait_for_timeout(300)
    app.ev("Math.random=()=>0.999;w2Hag(W2.S,0.3)")
    assert app.ev(f"ngTrust(ngL()[{k}])") == 4
    assert app.errors == []
