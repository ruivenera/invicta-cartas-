"""Invicta 16.7: golpes com o conceito à vista (próximo golpe, como funciona, e agora?)."""

ST = {"st": {"v13": 1, "v12": 1, "kit": 1, "att": 0, "win": 0}}


def _golpes(app, todas=False):
    app.open(ST)
    app.ev(("D.forEach(c=>cnt[c.i]=1)" if todas else "D.filter(c=>!c.kind).slice(0,60).forEach(c=>cnt[c.i]=1)") + ";save();hud()")
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());go('golpes');gsSet('golpes')")
    app.page.wait_for_timeout(500)
    app.clear_toasts()


def test_proximo_golpe_no_topo_com_o_que_falta(app):
    _golpes(app)
    # o próximo golpe aparece antes da ficha criminal e do cartaz
    assert app.ev("$('gpTop').compareDocumentPosition($('ficha')) & Node.DOCUMENT_POSITION_FOLLOWING")
    k = app.ev("gpPick()")
    assert app.ev(f"document.querySelector('.gpsp h3').textContent.includes(GO[{k}].n)")
    # sem equipamento: diz o que falta e onde se arranja
    t = app.ev("document.querySelector('.gpsp').textContent")
    assert "Falta" in t and "pacotes" in t
    assert app.ev("!document.querySelector('.gpsp [data-g]')")
    # as fotos da equipa carregam
    app.page.wait_for_timeout(300)
    assert app.ev("document.querySelectorAll('.gpsp .gpm .im svg, .gpsp .gpm .im img').length") >= 1
    # os golpes bloqueados (menos o próximo) ficam recolhidos
    assert app.ev("document.querySelectorAll('.gplk .gp').length") == app.ev("GO.length") - app.ev("document.querySelectorAll('#gl > .gp').length")


def test_como_funciona_com_os_teus_numeros(app):
    _golpes(app)
    app.ev("sujo=777;wanted=2;golpes()")
    t = app.ev("document.querySelector('.gploop').textContent")
    assert app.ev("eur(777)") in t and "2 de 6 estrelas" in t
    assert app.ev("RANKS[rank()+1][1]") in t
    assert app.ev("document.querySelector('.gploop').open")


def test_golpe_e_depois_e_agora(app):
    _golpes(app, todas=True)
    assert app.ev("!!document.querySelector('.gpsp [data-g]')")
    app.page.click(".gpsp [data-g]")
    app.page.wait_for_timeout(300)
    assert app.ev("$('dHeist').open")
    app.ev("H.app='fast';finish(true)")
    app.page.wait_for_timeout(300)
    t = app.ev("document.querySelector('.gpnx').textContent")
    assert "E agora?" in t and "sujo" in t
    app.page.click(".gpnx [data-gpa='prox']")
    app.page.wait_for_timeout(400)
    assert not app.ev("$('dHeist').open")
    assert app.ev("location.hash") == "#golpes"
    assert app.errors == []
