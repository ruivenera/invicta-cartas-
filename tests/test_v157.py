"""Invicta 15.7: a app abre depressa e não pára com um erro de uma parte nova."""
import glob
import os
import re
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def test_nenhuma_funcao_com_o_mesmo_nome_em_dois_modulos():
    # tudo corre num só bloco: duas funções com o mesmo nome fazem a segunda apagar a primeira
    d = defaultdict(list)
    for f in sorted(glob.glob(os.path.join(ROOT, "app", "js", "*.js"))):
        for m in re.finditer(r"^\s*(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(", open(f, encoding="utf-8").read(), re.M):
            d[m.group(1)].append(os.path.basename(f))
    rep = {k: v for k, v in d.items() if len(v) > 1}
    assert rep == {}


def test_o_mapa_so_se_arruma_quando_se_abre_e_fica_guardado(app):
    app.open({"st": {"v13": 1, "v12": 1, "dogs": 1, "kit": 1, "att": 20, "win": 5}})
    assert app.ev("mpLayout.k == null")
    assert app.ev("localStorage.getItem('invictaMpL')") is None
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());location.hash='mapa'")
    app.page.wait_for_timeout(300)
    app.ev("msSet('mapa')")
    app.page.wait_for_timeout(300)
    assert app.ev("mpLayout.k != null")
    assert app.ev("JSON.parse(localStorage.getItem('invictaMpL')).v.startsWith(APPV)")
    assert app.errors == []


def test_primeiros_passos_aparecem_para_quem_comeca(app):
    app.open()
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());fpUI(true)")
    assert len(app.ev("$('fpBox').innerHTML")) > 50


def test_uma_parte_nova_que_falhe_nao_trava_a_app(app):
    app.open({"st": {"v13": 1, "v12": 1, "dogs": 1, "kit": 1, "att": 20, "win": 5}})
    app.ev("base2HTML_=()=>{throw new Error('teste')};baseUI()")
    assert "Não foi possível desenhar a base" in app.ev("$('baseBox').innerHTML")
    assert "base2HTML: teste" in app.ev("localStorage.getItem('invictaErros')")
