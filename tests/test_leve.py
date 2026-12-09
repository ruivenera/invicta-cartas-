"""Desempenho: a coleção e os golpes só se desenham quando estão à vista, e o modo leve."""

NOVO = {"st": {"v13": 1, "v12": 1, "dogs": 1}}


def test_colecao_desenha_cartas_aos_poucos(app):
    app.open(NOVO)
    app.ev("D.forEach(c=>cnt[c.i]=1);document.querySelectorAll('dialog[open]').forEach(d=>d.close());go('colecao')")
    # todas as cartas estão lá (para filtros e toques), mas só as primeiras têm arte
    assert app.ev("document.querySelectorAll('#album .card').length") == app.ev("D.length")
    assert app.ev("document.querySelectorAll('#album .card.ph').length") > 400
    assert app.ev("document.getElementsByTagName('*').length") < 40000
    # ao descer, as cartas ganham arte
    app.ev("document.querySelector('#album .card.ph').scrollIntoView()")
    app.page.wait_for_timeout(400)
    vis = app.ev("[...document.querySelectorAll('#album .card')].filter(e=>{const r=e.getBoundingClientRect();return r.top>0&&r.bottom<innerHeight})")
    assert app.ev("[...document.querySelectorAll('#album .card')].filter(e=>{const r=e.getBoundingClientRect();return r.top>0&&r.bottom<innerHeight&&e.classList.contains('ph')}).length") == 0
    # tocar numa carta ainda por desenhar abre-a na mesma
    app.ev("document.querySelectorAll('#album .card.ph')[50].click()")
    assert app.ev("$('dView').open")
    assert app.errors == []


def test_nada_se_redesenha_escondido(app):
    app.open(NOVO)
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());go('inicio');$('album').innerHTML='';album();golpes()")
    assert app.ev("$('album').innerHTML") == ""
    assert app.ev("album.dirty && golpes.dirty")
    app.ev("go('colecao')")
    assert app.ev("document.querySelectorAll('#album .card').length") > 0


def test_modo_leve(app):
    app.open(NOVO)
    app.ev("leveSet({m:'on',slow:false,t:100})")
    assert app.ev("document.documentElement.classList.contains('lite')")
    app.ev("leveSet({m:'auto',slow:false,t:100})")
    assert not app.ev("document.documentElement.classList.contains('lite')")
    app.ev("leveCheck(5000);leveCheck(5000)")
    assert app.ev("document.documentElement.classList.contains('lite')")
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());siSet('cfg')")
    assert "Modo leve" in app.page.inner_text("[data-levebox]")


def test_tres_cartas_do_inicio_aparecem_logo(app):
    app.open(NOVO)
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());go('inicio')")
    assert app.ev("document.querySelectorAll('#fan .card').length") == 3


def test_cartas_por_desbloquear_so_mostram_o_trabalho(app):
    app.open(NOVO)
    i = app.ev("D.findIndex((c,i)=>!cnt[i]&&!c.kind)")
    nm, role = app.ev(f"[D[{i}].nm,D[{i}].role]")
    h = app.ev(f"front(D[{i}])+back(D[{i}])")
    assert nm not in h and "???" in h and role in h
    assert app.ev(f"D[{i}].bio") not in h
    app.ev(f"cnt[{i}]=1")
    assert nm in app.ev(f"front(D[{i}])")
    # na pesquisa, as cartas que não tens só aparecem pelo trabalho
    app.ev(f"delete cnt[{i}];AQ=nq9(D[{i}].nm)")
    assert i not in app.ev("scopeList().map(c=>c.i)")


def test_jogador_novo_consegue_fazer_o_primeiro_golpe(app):
    # telemóvel acabado de instalar, sem nada
    app.open()
    assert app.ev("ulOk('plan')")
    assert app.ev("ST.kit") == 1
    # começa sem cartas, só com 3 pacotes de iniciante
    assert app.ev("D.filter(c=>cnt[c.i]).length") == 0
    assert app.ev("[ST.sp,PB.n,PB.g||0,Object.keys(biz).length]") == [3, 3, 0, 0]
    for _ in range(3):
        app.ev("useNormal();if($('dPack').open)$('dPack').close();0")
    assert app.ev("ST.sp") == 0
    assert app.ev("(()=>{const g=GO[0],t=planTeam(g)||team(g);return t.every(x=>x.c)&&chance(g,t)>0})()")
    # o kit não volta a ser dado
    app.ev("const c=D.find(x=>x.nm==='Kit de Gazuas');delete cnt[c.i];kitCheck()")
    assert app.ev("!cnt[D.find(x=>x.nm==='Kit de Gazuas').i]")
