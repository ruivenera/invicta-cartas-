"""Invicta 16.12: no modo admin ficam todas as cartas desbloqueadas, e ao desligar volta a coleção verdadeira."""

ST = {"st": {"v13": 1, "v12": 1, "kit": 1, "att": 3, "win": 3}, "c": {"20": 2, "5": 1, "100": 1}, "e": 1234}


def _espera(app):
    app.page.wait_for_function("()=>typeof window.__ev==='function'", timeout=30000)
    app.page.wait_for_timeout(500)


def _abre(app, adm=None):
    s = {k: (dict(v) if isinstance(v, dict) else v) for k, v in ST.items()}
    if adm is not None:
        s["st"] = dict(s["st"], adm=adm)
    app.open(s)
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
    app.clear_toasts()


def test_sem_admin_a_colecao_e_a_verdadeira(app):
    _abre(app)
    assert app.ev("admAllOn()") is False
    assert app.ev("D.filter(c=>cnt[c.i]).length") < app.ev("D.length")


def test_quem_ja_era_admin_fica_com_todas_as_cartas(app):
    _abre(app, {"on": 1, "inf": 1, "ul": 0})
    assert app.ev("admAllOn()") is True
    assert app.ev("D.every(c=>cnt[c.i]>=1)")
    # o jogo verdadeiro fica guardado para voltar
    real = app.ev("JSON.parse(ST.adm.bk)")
    assert real["c"]["20"] == 2 and real["e"] == 1234 and len(real["c"]) < app.ev("D.length")
    # o botão aparece ligado nas Definições
    app.ev("siSet('cfg')")
    assert app.ev("document.querySelector('[data-adm=\"all\"]').getAttribute('aria-pressed')") == "true"
    # nada vai para a família enquanto a coleção é de teste
    assert app.ev("famSync(true)") is False
    app.ev("famMu('bairro','teste')")
    assert app.ev("(famLoad().mq||[]).length") == 0
    assert app.errors == []


def _real(app):
    """o que um arranque normal mostra (o jogo junta as ofertas de boas-vindas ao abrir)"""
    _abre(app)
    return app.ev("D.filter(c=>cnt[c.i]).map(c=>c.i)")


def test_desligar_repoe_a_colecao_e_o_jogo(app):
    real = _real(app)
    _abre(app, {"on": 1, "inf": 1, "ul": 0})
    assert app.ev("admAllOn()") is True
    n = len(real)
    # mexe no jogo enquanto está tudo ligado
    app.ev("euros=999999;save()")
    with app.page.expect_navigation():
        app.ev("admAct('all')")
    _espera(app)
    assert app.ev("admOn()") is True and app.ev("admAllOn()") is False
    assert app.ev("D.filter(c=>cnt[c.i]).map(c=>c.i)") == real and app.ev("cnt[20]") == 2
    assert app.ev("euros") == 1234
    assert app.ev("ST.adm.bk") is None
    # e não volta a ligar sozinho
    app.open()
    assert app.ev("admAllOn()") is False
    # voltar a ligar pelo botão
    with app.page.expect_navigation():
        app.ev("admAct('all')")
    _espera(app)
    assert app.ev("admAllOn()") is True and app.ev("D.every(c=>cnt[c.i]>=1)")
    assert app.errors == []


def test_desligar_o_admin_tambem_repoe(app):
    real = _real(app)
    _abre(app, {"on": 1, "inf": 1, "ul": 0})
    n = len(real)
    with app.page.expect_navigation():
        app.ev("admAct('off')")
    _espera(app)
    assert app.ev("admOn()") is False
    assert app.ev("D.filter(c=>cnt[c.i]).map(c=>c.i)") == real and n < app.ev("D.length")
    assert app.errors == []


def test_versao(app):
    _abre(app)
    assert app.ev("APPV") in ("16.12", "16.13")
