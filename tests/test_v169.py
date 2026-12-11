"""Invicta 16.9: todas as cartas no estilo ilustrado dos retratos — traço a tinta, roupa com detalhe por
gangue, força e papel, olhos de pálpebra pesada, Porto ao fundo com janelas acesas."""

import re

ST = {"st": {"v13": 1, "v12": 1, "kit": 1, "att": 3, "win": 3}}


def _abre(app):
    app.open(ST)
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
    app.clear_toasts()


def test_todas_as_cartas_desenhadas_tem_traco(app):
    _abre(app)
    # todas as cartas sem retrato em imagem levam contorno a tinta; as 13 em imagem ficam como estão
    # (as que são só um emoji grande levam o contorno de autocolante; umas poucas são desenhadas só a traço)
    sem = app.ev("D.filter(c=>!(c.lk&&c.lk.img)).filter(c=>{const s=art(c);return !/stroke=\"#1b1311\"/.test(s)&&!/feMorphology/.test(s)}).map(c=>c.nm)")
    assert len(sem) <= 8, sem
    assert app.ev("D.filter(c=>!c.kind&&!(c.lk&&(c.lk.img||c.lk.ph))).every(c=>/stroke=\"#1b1311\"/.test(art(c)))")
    assert app.ev("D.filter(c=>c.lk&&c.lk.img).every(c=>/<image /.test(art(c))&&!/#1b1311/.test(art(c)))")


def test_svg_valido_e_ids_unicos(app):
    _abre(app)
    bad = app.ev(
        """D.filter((c,k)=>k%3===0).map(c=>{const s=art(c);const d=new DOMParser().parseFromString(s,'image/svg+xml');
        const err=d.querySelector('parsererror');const ids=[...d.querySelectorAll('[id]')].map(e=>e.id);
        return err||new Set(ids).size!==ids.length?c.nm:null}).filter(Boolean)"""
    )
    assert bad == []


def test_roupa_por_grupo_e_papel(app):
    _abre(app)
    k = app.ev(
        """(()=>{const o={};D.filter(c=>!c.kind).forEach(c=>{const k=ofKind(c);if(k)o[k]=(o[k]||0)+1});return o})()"""
    )
    for t in ["tac", "camo", "farda", "hood", "zip", "oil", "vest", "apron", "blazer", "knit", "tee", "jersey", "robe", "traje", "bata"]:
        assert k.get(t, 0) >= 1, t
    # polícias de farda com colete; o exército de camuflado ou farda de oficial
    assert app.ev("D.filter(c=>!c.kind&&['psi','gni'].includes(c.lk.pol)).every(c=>['tac','blazer'].includes(ofKind(c))||c.lk.suit)")
    assert app.ev("D.filter(c=>!c.kind&&c.lk.pol==='army').every(c=>['camo','farda'].includes(ofKind(c))||c.lk.suit)")
    # os Corvos de capuz, os Lobos da Lota de oleado, a Confraria de colete
    assert app.ev("D.filter(c=>c.f==='R'&&!c.kind&&!c.lk.img).every(c=>!ofKind(c)||ofKind(c)==='hood')")
    assert app.ev("D.filter(c=>c.f==='LL'&&!c.kind&&!c.lk.img).every(c=>!ofKind(c)||['oil','apron'].includes(ofKind(c)))")
    # quem já tinha roupa própria (fato, camisa aberta, alças) mantém-na
    assert app.ev("D.filter(c=>!c.kind&&(c.lk.suit||c.lk.shirt||c.lk.tank)).every(c=>ofKind(c)==='')")


def test_olhos_pesados_nos_homens(app):
    _abre(app)
    # homens adultos com pálpebra pesada; mulheres e sorrisos rasgados com os olhos de sempre
    assert app.ev("D.filter(c=>!c.kind&&!c.lk.img&&!FEM.has(c.nm)&&!c.lk.yng&&c.lk.m!=='bigsmile').every(c=>stHeavy(c,c.lk,false))")
    assert not app.ev("stHeavy(D[0],{m:'bigsmile'},false)")
    assert not app.ev("stHeavy(D[0],{},true)")


def test_porto_ao_fundo_com_janelas(app):
    _abre(app)
    s = app.ev("art(D.find(c=>!c.kind&&!c.lk.img&&c.i%3===0))")
    assert "#ffcf7a" in s  # janelas acesas
    assert app.ev("D.filter(c=>!c.kind&&!c.lk.img).every(c=>/#ffcf7a/.test(art(c)))")


def test_tinta_nao_estraga_brilhos_nem_linhas(app):
    _abre(app)
    out = app.ev(
        """inkFig('<circle cx="1" cy="1" r="1.2" fill="#fff"/><path d="M0 0" stroke="#f00"/><g opacity=".3"><path d="M1 1"/></g>'
        +'<g stroke="#0f0"><path d="M2 2"/></g><path data-nk="1" d="M3 3"/><path d="M4 4" fill="#123"/><defs><path d="M5 5"/></defs>')"""
    )
    assert out.count('stroke="#1b1311"') == 1
    assert 'd="M4 4" fill="#123" stroke="#1b1311"' in out


def test_torre_dos_clerigos_desenhada(app):
    _abre(app)
    s = app.ev("art(D.find(c=>c.nm==='Torre dos Clérigos'))")
    assert "🗼" not in s
    assert "#c9a227" in s


def test_emojis_grandes_com_contorno(app):
    _abre(app)
    s = app.ev("art(D.find(c=>c.kind==='opc'))")
    assert "feMorphology" in s
    assert re.search(r'<text[^>]*filter="url\(#ik\d+\)"', s)


def test_versao(app):
    _abre(app)
    assert app.ev("APPV") == "16.9"
