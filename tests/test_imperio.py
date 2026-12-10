"""Invicta 15.1: mercadoria, carrinhas e negociantes, túneis, defesa carta a carta, Início e estrelas nos golpes."""
import datetime

NOVO = {"st": {"v13": 1, "v12": 1, "dogs": 1, "att": 12, "win": 8}}
# dá cartas, dinheiro e três negócios com cave e operação montada há 10 horas
PREP = """(()=>{D.forEach((c,i)=>{if(i%2===0)cnt[c.i]=1});euros=200000;sujo=5000;
const cv=BIZ.filter(c=>hasCave(c)).slice(0,3);cv.forEach(c=>{cnt[c.i]=1;biz[c.i]=Date.now()-3*36e5});
['falso','contra','pirata'].forEach((k,j)=>{const oc=opCard(k);if(oc)cnt[oc.i]=1;BX[cv[j].i]={op:k,ot:Date.now()-10*36e5}});
save();ulScan();window.__cv=cv.map(c=>c.i);document.querySelectorAll('dialog[open]').forEach(d=>d.close());return window.__cv})()"""


def prep(app):
    app.open(NOVO)
    return app.ev(PREP)


def test_recolher_nao_leva_a_mercadoria(app):
    cv = prep(app)
    st = app.ev(f"stkOf(D[{cv[0]}])")
    assert st > 1000
    s0 = app.ev("sujo")
    app.ev("collect(null)")
    assert app.ev("sujo") == s0
    assert app.ev(f"stkOf(D[{cv[0]}])") >= st
    # vender à porta paga 60%
    app.ev(f"vdPort({cv[0]})")
    assert app.ev("sujo") == s0 + int(st * 0.6)
    assert app.ev(f"stkOf(D[{cv[0]}])") == 0


def test_carrinha_vende_a_um_negociante(app):
    cv = prep(app)
    app.ev("location.hash='negocios'")
    app.page.wait_for_timeout(200)
    app.ev("negSet('vendas')")
    app.page.wait_for_timeout(200)
    assert app.ev("document.querySelectorAll('#vdBox .ngi2').length") == app.ev("ngL().length") == app.ev("Z.length")
    app.ev(f"VDW.a={cv[0]};vdUI()")
    raw = app.ev(f"stkOf(D[{cv[0]}])")
    app.page.click("[data-vdsend]")
    r = app.ev("OB.rt[0]")
    assert r["n"] is not None and r["raw"] == raw and r["cg"] > 0
    assert app.ev(f"stkOf(D[{cv[0]}])") == 0
    # chega e paga
    s0 = app.ev("sujo")
    app.ev("OB.rt.forEach(r=>{r.t-=r.d+1000;r.ok=true});obTick()")
    assert app.ev("OB.rt.length") == 0
    assert app.ev("sujo") == s0 + r["cg"]
    assert app.ev(f"ST.ng.t[{r['n']}]") == 1
    # o negociante aparece no mapa
    app.ev("location.hash='mapa'")
    app.page.wait_for_timeout(200)
    app.ev("msSet('mapa')")
    app.page.wait_for_timeout(300)
    # 16.4: os negociantes que ainda não conheces só aparecem bem perto
    assert app.ev("document.querySelectorAll('#mk .ngm').length") == app.ev("ngL().filter(n=>ngKnown(n)||(sel.t==='n'&&sel.v===n.k)).length")
    app.ev("setZoom(5)")
    assert app.ev("document.querySelectorAll('#mk .ngm').length") == app.ev("ngL().length")
    assert app.errors == []


def test_tunel_entre_negocios(app):
    cv = prep(app)
    app.ev(f"bizDlg({cv[0]})")
    app.page.wait_for_timeout(200)
    app.page.click("#dBiz [data-bzmode='tun']")
    app.page.click(f"[data-tnb='{cv[0]}-{cv[1]}']")
    k = app.ev(f"lkKey({cv[0]},{cv[1]})")
    assert app.ev(f"OB.lk['{k}']>Date.now()")
    assert not app.ev(f"tnHas({cv[0]})")
    # depois de escavado: a carrinha leva a mercadoria das duas caves
    app.ev(f"OB.lk['{k}']=Date.now()-1000")
    assert app.ev(f"tnHas({cv[0]})")
    assert len(app.ev(f"stkParts({cv[0]})")) == 2
    app.ev("location.hash='mapa'")
    app.page.wait_for_timeout(200)
    app.ev("msSet('mapa')")
    app.page.wait_for_timeout(300)
    assert app.ev("document.querySelectorAll('#mk .oblk').length") >= 1
    assert app.errors == []


def jogar(app, n, stat="1"):
    app.page.click("[data-dlgo]")
    for _ in range(n):
        app.page.click(".dlh:not(:disabled)")
        if app.ev("DLM.cur.stat==null"):
            app.page.click(f"[data-dls='{stat}']")
        elif app.ev("DLM.cur.resp==null"):
            # quando atacam, responde-se a defender (15.5)
            app.page.click("[data-dlr='def']")
        app.page.click("[data-dlrev]")
        app.page.click("[data-dlnx]")


def test_defesa_do_negocio_em_duelo(app):
    cv = prep(app)
    app.ev("RV.lv=1;rvStart();document.querySelectorAll('.toast').forEach(t=>t.remove())")
    assert app.ev("!!RV.a")
    app.ev("GSUB='rivais';location.hash='golpes'")
    app.page.wait_for_timeout(200)
    app.ev("gsSet('rivais')")
    app.page.wait_for_timeout(200)
    app.page.click("[data-rvdef]")
    assert app.ev("DLM.mode") == "biz" and app.ev("DLM.n") == 3
    jogar(app, 3)
    assert app.ev("DLM.ph") == "end"
    assert app.ev("RV.a") is None
    assert app.ev("RV.w+RV.l") == 1
    assert app.errors == []


def test_ataque_a_base(app):
    prep(app)
    app.ev("BS.lv={cmd:1,ars:1};ST.bat=Date.now()-1000;save();dfBaseTick()")
    assert app.ev("dfBaseOn()")
    assert app.ev("nowList()[0].t") == "Defender a base dos Corvos"
    app.ev("dfStart('base')")
    assert app.ev("DLM.n") == 5
    # as salas da base dão pontos: comando na Astúcia, arsenal no Músculo
    i = app.ev("DLM.my[0].i")
    assert app.ev(f"DLM.my[0].st[0]") >= app.ev(f"est(D[{i}])[0]") + 1
    jogar(app, 5)
    assert app.ev("ST.ba") is None and app.ev("!!ST.bal")
    # sem resposta a tempo, perde-se
    app.ev("$('dDuel').close();ST.bat=Date.now()-1000;dfBaseTick();ST.ba.end=Date.now()-1;dfBaseTick()")
    assert app.ev("ST.bal.win") is False and app.ev("dfSab()") == 5
    assert app.errors == []


def test_inicio_noticias_tempo_e_proximos_passos(app):
    app.page.clock.set_fixed_time(datetime.datetime(2026, 12, 8, 12, 0))
    app.open(NOVO)
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());location.hash='inicio'")
    app.page.wait_for_timeout(300)
    t = app.ev("$('nwBox').textContent")
    assert "Jornal da Invicta" in t and "Amanhã" in t and "Última hora" in t
    assert app.ev("document.querySelectorAll('#nwBox .nwd').length") == 3
    assert app.ev("document.querySelectorAll('#nowBox .nowi').length") >= 1
    # a linha de ajuda muda com o separador e só aparece no ecrã certo
    assert "resumo do dia" in app.ev("document.querySelector('.thelp:not([hidden]) p').textContent")
    app.ev("siSet('rotina')")
    app.page.wait_for_timeout(100)
    assert "Rotina" in app.ev("document.querySelector('.thelp:not([hidden]) p').textContent") or "pacotes" in app.ev("document.querySelector('.thelp:not([hidden]) p').textContent")
    app.ev("location.hash='colecao'")
    app.page.wait_for_timeout(300)
    vis = app.ev("[...document.querySelectorAll('.thelp')].filter(x=>!x.hidden).map(x=>x.dataset.view)")
    assert vis == ["colecao"]
    assert app.errors == []


def test_estrelas_e_repeticoes(app):
    app.open(NOVO)
    r = app.ev(
        """(()=>{const g=GO[0];done[g.id]=true;H={alert:10,rep:false};const a=gsWin(g,true);
        const c0=chance(g,team(g));H={alert:10,rep:true};gsWin(g,false);gsWin(g,false);
        return [ST.gs[g.id],a,repN(g),repPen(g),gsTot()]})()"""
    )
    assert r[0] == 3 and "3 estrelas" in r[1][0]
    assert r[2] == 2 and r[3] == 6
    # 6 estrelas dão um Pacote Dourado
    g0 = app.ev("PB.g||0")
    app.ev("H={alert:10,rep:false};done[GO[1].id]=true;gsWin(GO[1],true)")
    assert app.ev("gsTot()") >= 6 and app.ev("PB.g") == g0 + 1
    assert app.ev("document.querySelector('#gsBar')!==null")
