"""Invicta 16.10: a PJI com cenário desenhado (secção e garagem), o Max e a frota preta descaracterizada."""

import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ST = {"st": {"v13": 1, "v12": 1, "kit": 1, "att": 3, "win": 3}}


def _abre(app):
    app.open(ST)
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());SCFAST=1")
    app.clear_toasts()


def test_cartas_novas_no_fim(app):
    _abre(app)
    assert app.ev("D.length") >= 670
    m = app.ev("JSON.stringify(D[665])")
    assert '"nm":"Max"' in m and '"kind":"dog"' in m and "PJI" in m
    carros = app.ev("D.slice(666, 670).map(c=>[c.kind,c.lk.liv,c.lk.col,c.lk.law])")
    assert all(k == "car" and liv == "pji" and col == "#15171c" and law == 1 for k, liv, col, law in carros)
    # o Seat Leão também passa a preto
    assert app.ev("D.find(c=>c.nm==='Seat Leão Descaracterizado').lk.col") == "#15171c"
    assert app.ev("D.filter(c=>c.kind==='car'&&c.lk.liv==='pji').length") == 5
    assert app.ev("D.filter(c=>c.kind==='car'&&c.lk.liv==='pji').every(c=>vkForce(c)==='pji')")


def test_entrar_na_pji_abre_o_cenario(app):
    _abre(app)
    app.ev("w2Go('fq:pji')")
    app.page.wait_for_timeout(400)
    assert app.ev("$('dSc').open")
    assert app.ev("$('scTi').textContent") == "Secção da PJI"
    assert app.ev("$('scImg').getAttribute('src')") == "img/sc-pji.webp"
    assert app.ev("!(W2&&W2.on)")
    # salas tocáveis
    for h in ["hot:quadro", "hot:gab", "hot:int", "hot:lab", "hot:arq", "hot:prova", "go:pji-gar", "go:sair"]:
        assert app.ev(f"!!document.querySelector('#scOv [data-sca=\"{h}\"]')"), h
    # cada carta da PJI tem um lugar (❔ enquanto não a tens)
    assert app.ev("document.querySelectorAll('#scOv .scb').length") == app.ev("fqCards('pji').length")
    assert app.ev("document.querySelectorAll('#scOv .scb.scq').length") == app.ev("fqCards('pji').filter(c=>!cnt[c.i]).length")


def test_cartas_descobertas_aparecem_no_seu_lugar(app):
    _abre(app)
    app.ev("(()=>{const c=D.find(c=>c.nm==='Lúcia Paiva');cnt[c.i]=1;w2Go('fq:pji');return 1})()")
    app.page.wait_for_timeout(300)
    i = app.ev("D.find(c=>c.nm==='Lúcia Paiva').i")
    st = app.ev(f"document.querySelector('#scOv [data-sca=\"c:{i}\"]').getAttribute('style')")
    assert "left:16%" in st and "top:21%" in st
    app.ev(f"document.querySelector('#scOv [data-sca=\"c:{i}\"]').click()")
    assert "Lúcia Paiva" in app.ev("$('scP').textContent")
    app.ev(f"document.querySelector('#scP [data-sca=\"v:{i}\"]').click()")
    app.page.wait_for_timeout(300)
    assert app.ev("[...document.querySelectorAll('dialog[open]')].some(d=>d.id!=='dSc')")


def test_garagem_com_carros_e_canil_do_max(app):
    _abre(app)
    app.ev("(()=>{cnt[D.find(c=>c.nm==='Max').i]=1;cnt[D.find(c=>c.nm==='Range Rôver Sombra').i]=1;w2Go('fq:pji');return 1})()")
    app.page.wait_for_timeout(300)
    app.ev("document.querySelector('[data-sca=\"go:pji-gar\"]').click()")
    assert app.ev("$('scTi').textContent") == "Garagem da PJI"
    assert app.ev("document.querySelectorAll('#scOv .sccar').length") == 5
    assert app.ev("document.querySelectorAll('#scOv .sccar.on').length") == 1
    assert app.ev("document.querySelectorAll('#scOv .scfree').length") == 4
    app.ev("document.querySelector('#scOv [data-sca=\"dog\"]').click()")
    assert "Max" in app.ev("$('scP').textContent")
    # a porta "ENTRAR" volta à secção; a garagem também abre pelo botão das forças
    app.ev("document.querySelector('#scOv [data-sca=\"go:pji\"]').click()")
    assert app.ev("$('scTi').textContent") == "Secção da PJI"
    app.ev("vkGo('pji')")
    assert app.ev("$('scTi').textContent") == "Garagem da PJI"
    app.ev("document.querySelector('[data-sca=\"sair\"]').click()")
    assert not app.ev("$('dSc').open")


def test_cenario_ajusta_se_ao_ecra(app):
    _abre(app)
    for w, h in [(375, 667), (390, 844), (768, 1024), (1280, 800)]:
        app.page.set_viewport_size({"width": w, "height": h})
        app.ev("w2Go('fq:pji')")
        app.page.wait_for_timeout(250)
        r = app.ev("(()=>{const b=$('scSt').getBoundingClientRect();return [b.left,b.top,b.width,b.height,innerWidth,innerHeight]})()")
        x, y, bw, bh, iw, ih = r
        assert bw > 200 and x >= -1 and x + bw <= iw + 1 and y + bh <= ih + 1, (w, h, r)
        assert abs(bw / bh - 1199 / 1312) < 0.02
        # as zonas ficam presas à imagem (em %)
        assert "%" in app.ev("document.querySelector('#scOv .scz0').getAttribute('style')")
        app.ev("scClose()")
    app.page.set_viewport_size({"width": 390, "height": 844})


def test_imagens_dos_cenarios_ficam_fora_do_worker():
    w = open(os.path.join(ROOT, "src", "index.js"), encoding="utf-8").read()
    assert '"/img/sc-pji.webp"' not in w and '"/img/sc-pji-gar.webp"' not in w
    for f in ["sc-pji.webp", "sc-pji-gar.webp"]:
        assert os.path.getsize(os.path.join(ROOT, "app", "static", "img", f)) > 50000


def test_versao(app):
    _abre(app)
    assert app.ev("APPV") in ("16.10", "16.11", "16.12", "16.13")


def test_menu_das_cartas_sobe_e_desce(app):
    _abre(app)
    app.ev("w2Go('fq:pji')")
    app.page.wait_for_timeout(300)
    # fechado: só a pega à vista, a imagem fica com o espaço todo
    assert app.ev("$('scP').classList.contains('min')")
    assert "abrir" in app.ev("$('scGt').textContent")
    vis = app.ev("(()=>{const b=$('scP').getBoundingClientRect();return innerHeight-b.top})()")
    assert vis < 90, vis
    # tocar na pega abre a lista; tocar outra vez fecha
    app.ev("document.querySelector('.scgrab').click()")
    app.page.wait_for_timeout(400)
    assert not app.ev("$('scP').classList.contains('min')")
    assert app.ev("!!$('scPc').querySelector('.w2pl')")
    app.ev("document.querySelector('.scgrab').click()")
    assert app.ev("$('scP').classList.contains('min')")
    # tocar numa sala abre o menu com o que tocaste; o ✕ volta a fechar
    app.ev("document.querySelector('#scOv [data-sca=\"hot:lab\"]').click()")
    assert not app.ev("$('scP').classList.contains('min')")
    assert "Laboratório" in app.ev("$('scPc').textContent")
    app.ev("document.querySelector('#scPc [data-sca=\"casa\"]').click()")
    assert app.ev("$('scP').classList.contains('min')")
    app.ev("scClose()")
