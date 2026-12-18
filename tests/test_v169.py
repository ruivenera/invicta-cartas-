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
    assert app.ev("APPV") in ("16.9.1", "16.10", "16.11", "16.12", "16.13")


# ---- 16.9.1: retratos como ficheiros estáticos, um por carta ----
import os, sys, glob, json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def test_retratos_servidos_como_ficheiros_estaticos():
    t = open(os.path.join(ROOT, "wrangler.toml")).read()
    assert "[assets]" in t and 'directory = "./app/static"' in t
    fs = sorted(os.path.basename(f) for f in glob.glob(os.path.join(ROOT, "app", "static", "img", "*.webp")))
    assert "r-vitor.webp" in fs and len(fs) >= 13
    # só imagens na pasta servida: nada de código nem segredos
    assert all(f.endswith(".webp") for f in os.listdir(os.path.join(ROOT, "app", "static", "img")))
    assert os.listdir(os.path.join(ROOT, "app", "static")) == ["img"]
    # o Worker só leva os 13 originais (reserva); os c<N>.webp ficam de fora para ele não crescer
    w = open(os.path.join(ROOT, "src", "index.js"), encoding="utf-8").read()
    assert '"/img/r-vitor.webp"' in w and not re.search(r'"/img/c\d+\.webp"', w)
    # 16.13: as cenas e as lojas desenhadas dos negociantes também ficam de fora
    assert not re.search(r'"/img/(sc|ngh|ngs)-', w)


def test_lista_de_retratos_bate_com_os_ficheiros():
    m = open(os.path.join(ROOT, "app", "js", "58-retratos.js"), encoding="utf-8").read()
    n = json.loads(m.split("return ", 1)[1].split(";", 1)[0])
    fs = sorted(int(os.path.basename(f)[1:-5]) for f in glob.glob(os.path.join(ROOT, "app", "static", "img", "c*.webp")) if os.path.basename(f)[1:-5].isdigit())
    assert n == fs


def test_retrato_cN_entra_na_carta(app):
    _abre(app)
    # simula um retrato novo: a carta passa a mostrar a imagem em vez do desenho
    app.ev("(()=>{const c=D.find(x=>!x.kind&&!x.lk.img);window.__rt=c.i;c.lk.img='img/c'+c.i+'.webp';return 1})()")
    i = app.ev("window.__rt")
    assert f'img/c{i}.webp' in app.ev(f"art(D[{i}])")
    assert f'img/c{i}.webp' in app.ev(f"pic(D[{i}])")
    app.ev(f"delete D[{i}].lk.img")


def test_ferramenta_corta_para_600x720(tmp_path):
    sys.path.insert(0, os.path.join(ROOT, "tools"))
    import retratos
    from PIL import Image

    for wh in [(1024, 1280), (1024, 1536), (1536, 1024), (500, 600)]:
        src = tmp_path / f"in{wh[0]}x{wh[1]}.png"
        Image.new("RGB", wh, (30, 60, 120)).save(src)
        d = retratos.retrato(str(src), 626, str(tmp_path / "out"))
        assert os.path.basename(d) == "c626.webp"
        im = Image.open(d)
        assert im.size == (600, 720) and im.format == "WEBP"
