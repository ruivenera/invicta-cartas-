"""Invicta 16.8: cartas sem favorita/retrato, quatro entradas na Polícia, dez cartas do Exército,
veículos nas garagens (heliporto e doca) e golpes diários."""

ST = {"st": {"v13": 1, "v12": 1, "kit": 1, "att": 3, "win": 3}}


def _abre(app):
    app.open(ST)
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
    app.clear_toasts()


def test_carta_sem_favorita_nem_retrato(app):
    _abre(app)
    app.ev("cnt[4]=1;view(4)")
    app.page.wait_for_timeout(200)
    assert not app.page.is_visible("#favB")
    assert not app.page.is_visible("#phB")
    assert app.ev("afXs().every(x=>x[0]!=='fav'&&x[0]!=='ph')")


def test_dez_cartas_do_exercito_no_fim(app):
    _abre(app)
    assert app.ev("fqCards('army').length") == 10
    # as novas ficam no fim, para não mexer nos números das cartas guardadas
    assert app.ev("D.slice(658, 665).every(c=>forceOf(c)==='army')")
    assert app.ev("D.length") >= 665
    assert app.ev("D.every((c,k)=>c.i===k)")
    # todas aparecem no quartel quando descobertas
    app.ev("SCFAST=1;fqCards('army').forEach(c=>cnt[c.i]=1);w2Go('fq:army')")
    app.page.wait_for_timeout(300)
    assert app.ev("document.querySelectorAll('#scOv .scb[data-sca^=\"c:\"]:not(.scq)').length") == 10
    app.ev("scClose()")


def test_policia_tem_as_quatro_entradas(app):
    _abre(app)
    app.ev("D.filter(c=>leiAg(c)).slice(0,3).forEach(c=>cnt[c.i]=1);go('policia');psSet('ops')")
    app.page.wait_for_timeout(300)
    t = app.ev("[...document.querySelectorAll('#opBox .fqtile')].map(b=>b.dataset.w2go)")
    assert t == ["fq:psi", "fq:gni", "fq:pji", "fq:army"]
    assert "Entrar na esquadra" not in app.ev("$('opBox').textContent")


def test_garagens_heliporto_e_doca(app):
    _abre(app)
    app.ev("D.forEach(c=>{if(c.kind==='car')cnt[c.i]=1})")
    # a frota da GNI no cenário desenhado (16.11): carros na garagem e a lancha no cais
    app.ev("SCFAST=1;w2Go('fq:gni')")
    app.ev("document.querySelector('#scNav [data-sca=\"go:gni-gar\"]').click()")
    assert app.ev("$('scTi').textContent") == "Garagem da GNI"
    v = app.ev("[...document.querySelectorAll('#scOv .sccar.on')].map(b=>b.getAttribute('aria-label'))")
    assert "Lancha Costeira da GNI" in v and "Nissã Patrulha da GNI" in v
    app.ev("scClose()")
    # as garagens antigas (canvas) continuam por dentro: a da Família e a do Exército
    app.ev("w2Open('base',null,'classica')")
    app.page.wait_for_timeout(300)
    # o Exército: o helicóptero vai para o heliporto
    app.ev("w2Load('gar','army','porta')")
    assert ["Helicóptero Militar", "w2dHeli"] in app.ev("W2.S.objs.filter(o=>o.vc).map(o=>[o.vc.nm,o.dr.name])")
    # a Família: muitos carros dão mais garagens ao lado, e todos aparecem numa delas
    app.ev("w2Load('gar','fam','porta')")
    n = app.ev("vkPages('fam')")
    assert n >= 2
    vistos = app.ev("W2.S.objs.filter(o=>o.vc).length")
    for p in range(2, n + 1):
        app.ev(f"w2Load('gar','fam/{p}','porta')")
        vistos += app.ev("W2.S.objs.filter(o=>o.vc).length")
    assert vistos == app.ev("vkList('fam').length")
    # voltar leva à base
    app.ev("w2Load('gar','fam','porta');W2.S.btn('volta')")
    app.page.wait_for_timeout(900)
    assert app.ev("W2.S.k") == "base"
    app.ev("w2Close()")
    assert app.errors == []


def test_golpes_diarios(app):
    _abre(app)
    # golpe novo feito ontem: hoje há outro
    app.ev("ST.hx=Date.now()-864e5;ST.hr=[]")
    assert app.ev("hxLeft()") == 0
    # golpe novo feito hoje: o próximo é amanhã, à meia-noite
    app.ev("ST.hx=Date.now()")
    assert app.ev("hxNext()") == app.ev("hxDay1()")
    # três repetições por dia; as de ontem não contam
    app.ev("ST.hr=[Date.now()-864e5,Date.now()-864e5,Date.now()-864e5]")
    assert app.ev("hxLeft(true)") == 0
    app.ev("ST.hr=[Date.now(),Date.now(),Date.now()]")
    assert app.ev("hxNext(true)") == app.ev("hxDay1()")
    assert "Todos os dias" in app.ev("hxBanner()")
