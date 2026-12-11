"""Invicta 16.6: o Início novo (azul-noite e dourado), com os dados do jogo."""

ST = {"st": {"v13": 1, "v12": 1, "kit": 1, "att": 30, "win": 10, "rep": 5200}}


def _inicio(app):
    app.open(ST)
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());D.filter(c=>!c.kind).slice(0,40).forEach(c=>cnt[c.i]=1);BIZ.slice(0,3).forEach(c=>{cnt[c.i]=1;biz[c.i]=Date.now()-36e5});save();go('inicio');hud()")
    app.page.wait_for_timeout(400)
    app.clear_toasts()


def test_topo_com_o_rui_nivel_e_dinheiro(app):
    _inicio(app)
    assert app.ev("!!document.querySelector('#hxAv svg, #hxAv img')")
    assert app.ev("$('hxLv').textContent") == app.ev("'Nv. '+(rank()+1)")
    assert app.ev("$('hxRk').textContent") == app.ev("RANKS[rank()][1]")
    assert app.ev("$('hE').textContent") == app.ev("eur(euros)")
    assert app.ev("document.querySelector('.hx h1').textContent") == "INVICTA"
    # o Porto ao anoitecer: casario, a ponte e o rio
    assert app.ev("document.querySelectorAll('#hxSkyB .hxbr circle').length") > 40
    for i in ("cfgBtn", "phoneBtn", "sndBtn", "openBtn", "goldBtn", "dayBtn", "hCol"):
        assert app.ev(f"!!$('{i}') && $('{i}').getBoundingClientRect().height>0"), i


def test_cartoes_com_dados_reais(app):
    _inicio(app)
    # temporada
    if app.ev("t1On()"):
        t = app.ev("$('hxSea').textContent")
        assert "Temporada 1" in t and app.ev("sxInfo().need.toLocaleString('pt-PT')") in t
    # missões da semana: as três primeiras, com o prémio
    m = app.ev("[...document.querySelectorAll('#hxMis .hxmr')].length")
    assert m == min(3, app.ev("MS.l.length"))
    assert app.ev("[...document.querySelectorAll('#hxMis .hxmr b')].every(b=>MS.l.some(q=>b.textContent==='+'+eur(q.rw)))")
    # coleção
    own = app.ev("D.filter(c=>cnt[c.i]).length")
    assert app.ev("+$('hN').textContent") == own
    assert app.ev("$('hxCpt').textContent") == app.ev(f"Math.floor({own}/N*100)+'%'")
    assert app.ev("document.querySelectorAll('.hxco #fan .card').length") == 3
    # império
    assert app.ev("$('hxNb').textContent") == app.ev("BIZ.filter(c=>biz[c.i]).length+' / '+BIZ.length")
    assert app.ev("$('hInc').textContent") == app.ev("eur(incAll())+'/h'")
    # festa: a que está a decorrer ou a próxima
    n = app.ev("(fsNow()||fsNext()||{}).n")
    if n:
        assert n in app.ev("$('hxEv').textContent")


def test_os_cartoes_levam_aos_sitios(app):
    _inicio(app)
    app.page.click(".hxex")
    app.page.wait_for_timeout(300)
    assert app.ev("location.hash") == "#mapa"
    app.ev("go('inicio')")
    app.page.wait_for_timeout(300)
    app.page.click(".hxco .hxcn")
    app.page.wait_for_timeout(300)
    assert app.ev("location.hash") == "#colecao"
    app.ev("go('inicio')")
    app.page.wait_for_timeout(300)
    if app.ev("!!document.querySelector('#hxEv .hxev')"):
        app.page.click("#hxEv .hxev")
        app.page.wait_for_timeout(200)
        assert app.ev("$('dFs').open")
        app.ev("$('dFs').close()")
    app.page.click("#hxMis .hxmi")
    app.page.wait_for_timeout(500)
    assert app.ev("ISUB") == "hoje"
    assert app.errors == []


def test_azul_em_toda_a_aba_e_icones_de_traco(app):
    _inicio(app)
    # o fundo azul-noite continua por baixo do topo, até ao fim da aba
    assert app.ev("getComputedStyle(document.body).backgroundColor") == "rgb(12, 18, 48)"
    app.ev("siSet('cfg')")
    assert app.ev("getComputedStyle(document.body).backgroundColor") == "rgb(12, 18, 48)"
    # noutras abas volta o fundo de sempre
    app.ev("go('colecao')")
    app.page.wait_for_timeout(200)
    assert app.ev("getComputedStyle(document.body).backgroundColor") != "rgb(12, 18, 48)"
    app.ev("go('inicio')")
    # ícones de traço na barra de baixo, no menu do Início e nos botões do topo
    assert app.ev("document.querySelectorAll('#tabs a > span > svg.ico').length") == 7
    assert app.ev("document.querySelectorAll('.isub .gsw button > span > svg.ico').length") == 6
    for b in ("cfgBtn", "phoneBtn", "sndBtn"):
        assert app.ev(f"!!$('{b}').querySelector('svg.ico')"), b
    # o botão do som troca de ícone
    app.page.click("#sndBtn")
    assert app.ev("$('sndBtn').innerHTML.includes('M16 9.6') || $('sndBtn').innerHTML.includes('M15.6 9')")
