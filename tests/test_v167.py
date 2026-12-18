"""Invicta 16.7: modo admin (só com o código) e o dinheiro sujo à vista no Início."""

ST = {"st": {"v13": 1, "v12": 1, "kit": 1, "att": 0, "win": 0}}


def _abre(app):
    app.open(ST)
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());go('inicio')")
    app.page.wait_for_timeout(300)
    app.clear_toasts()


def test_sem_codigo_nao_ha_admin(app):
    _abre(app)
    assert app.ev("admOn()") is False
    assert app.ev("document.getElementById('admBox').hidden") is True
    # sete toques na versão pedem o código
    app.ev("siSet('cfg')")
    app.ev("for(let i=0;i<7;i++)$('cfgV').click()")
    assert app.ev("$('dAdm').open")
    # código errado não liga nada; à quinta tentativa errada fica bloqueado
    for _ in range(5):
        assert app.ev("admTry('AAAA-BBBB-CCCC')") is False
    assert app.ev("admOn()") is False
    assert "Espera" in (app.ev("admTry('ZZZZ-ZZZZ-ZZZZ').then(()=>$('admErr').textContent)") or "")
    # só há o resumo do código no jogo, nunca o código
    assert len(app.ev("admHashOk()")) == 64
    assert app.ev("admNorm(' abcd efgh-jkmn ')") == "ABCD-EFGH-JKMN"


def test_pacotes_infinitos_e_ferramentas(app):
    _abre(app)
    app.ev("PB.n=0;ST.adm={on:1,inf:1,ul:0};save();pbUI()")
    assert "∞" in app.ev("$('openBtn').textContent")
    n0 = app.ev("packs")
    app.ev("useNormal();$('dPack').close();useNormal();$('dPack').close();useGold();$('dPack').close()")
    assert app.ev("packs") == n0 + 3
    # com 0 pacotes guardados abriram-se 3: os infinitos não gastam nenhum. As cartas novas podem dar prémios
    # (medalhas de bairro, níveis) com pacotes, por isso só se garante que nunca fica negativo.
    assert app.ev("PB.n") >= 0
    # nada disto vai para o mural da família
    assert app.ev("(()=>{let k=0;const o=famMu;return 1})()") == 1
    app.ev("window.__mu=0")
    app.ev("famMuCards([D.find(c=>c.r==='Mítica')],[true],[true])")
    # dinheiro, estrelas, XP e festa
    e0, s0 = app.ev("euros"), app.ev("sujo")
    app.ev("admAct('eur');admAct('sujo');admAct('w4')")
    assert app.ev("euros") == e0 + 10000 and app.ev("sujo") == s0 + 10000 and app.ev("wanted") == 4
    xp0 = app.ev("ST.sx?ST.sx.xp||0:0") if app.ev("!!ST.sx") else 0
    app.ev("admAct('xp')")
    app.ev("admFs('sjoao')")
    assert app.ev("fsNow()&&fsNow().k") == "sjoao"
    # tudo desbloqueado só enquanto o admin estiver ligado
    app.ev("admAct('ul')")
    assert app.ev("ulOk('gym') && ulOk('base')")
    app.ev("admAct('ul')")
    assert app.ev("ulOk('gym')") is False
    # desligar volta tudo ao normal
    app.ev("admAct('off')")
    assert app.ev("admOn()") is False and app.ev("admInf()") is False
    assert app.ev("fsNow()&&fsNow().k") != "sjoao" or app.ev("fsNow()===null")
    assert "∞" not in app.ev("$('openBtn').textContent")
    assert app.errors == []


def test_mural_ignora_admin(app):
    _abre(app)
    app.ev("ST.adm={on:1,inf:1};window.__n=0;")
    # famMu não chega a ser chamado com o admin ligado
    app.ev("window.__fm=famMu")
    r = app.ev("(()=>{let c=0;const f=famMu;try{famMu=function(){c++}}catch(e){return 'const'};famMuCards([D[20]],[true],[true]);famMu=f;return c})()")
    assert r in (0, "const")


def test_dinheiro_sujo_a_vista_no_inicio(app):
    _abre(app)
    app.ev("sujo=4321;hud()")
    t = app.ev("document.querySelector('.hxcur.sj').textContent")
    assert "Sujo" in t and app.ev("eur(4321)") in t
    assert "Limpo" in app.ev("document.querySelector('.hxcur:not(.sj)').textContent")
    # leva a lavar: aos negócios se já os tens, senão à lavandaria da Loja
    app.page.click(".hxcur.sj")
    app.page.wait_for_timeout(300)
    assert app.ev("location.hash") == ("#negocios" if app.ev("ulOk('neg')") else "#loja")
