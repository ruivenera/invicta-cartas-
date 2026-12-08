"""Bairros: cada carta tem uma zona do mapa, medalhas, ronda e pacote do bairro."""

NOVO = {"st": {"v13": 1, "v12": 1, "dogs": 1}}


def test_todas_as_cartas_tem_bairro_do_mapa(app):
    app.open(NOVO)
    assert app.ev("D.every(c=>Z.some(z=>z[0]===znOf(c)))")
    # todos os bairros do mapa têm cartas
    assert app.ev("Z.map(z=>z[0]).filter(z=>!znStats()[z])") == []
    # a zona de quem já tinha zona não muda
    assert app.ev("D.filter(c=>c.pl).every(c=>znOf(c)===c.pl)")


def test_primeira_vez_sem_chuva_de_premios(app):
    app.open(NOVO)
    app.ev("ST.znI=0;ST.zn={};D.forEach(c=>cnt[c.i]=1);PB.n=0;PB.g=0;znInv();znCheck()")
    assert app.ev("[PB.n,PB.g]") == [2, 1]
    # depois, cada medalha nova dá o seu prémio
    app.ev("const z=Object.keys(ST.zn)[0];ST.zn[z]=0;znCheck()")
    assert app.ev("PB.g") >= 3


def test_ronda_e_pacote_do_bairro(app):
    app.open(NOVO)
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());znDlg('Ribeira')")
    app.page.click("[data-znr='Ribeira']")
    assert app.ev("ST.zr===today()")
    assert not app.ev("znRondaOk()")
    app.ev("$('dView').close();euros=20000;znPack('Ribeira')")
    assert app.ev("PK.got.every(c=>znOf(c)==='Ribeira')")
    assert app.ev("znPkLeft()") == 2
    assert app.errors == []


def test_bonus_nos_golpes_e_no_ecra(app):
    app.open(NOVO)
    g = "GO.find(g=>g.pl==='Ribeira')"
    app.ev("D.forEach(c=>{if(znOf(c)==='Ribeira')cnt[c.i]=1});znInv()")
    assert app.ev(f"znB({g})") == 4
    assert app.ev(f"locB({g},D.filter(c=>!c.kind&&znOf(c)==='Ribeira').slice(0,5).map(c=>({{c}})))") == 6
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());go('colecao');cmSet('bairros')")
    assert app.page.locator(".znt").count() == app.ev("Object.keys(znStats()).length")
    app.ev("view(D.find(c=>znOf(c)==='Ribeira').i)")
    assert "Ribeira" in app.page.inner_text(".znl")
    assert app.errors == []


def test_gente_do_grande_porto_e_feiras(app):
    app.open(NOVO)
    assert app.ev("D.filter(c=>c.f==='BR').length") >= 55
    for z in ["Espinho", "Leça do Balio", "São Mamede de Infesta"]:
        assert app.ev(f"D.filter(c=>c.f==='BR'&&c.pl==='{z}').length") >= 6
    assert app.ev("['Feira de Espinho','Feira Medieval de São Mamede','Flame Kebab'].every(n=>BIZ.some(c=>c.nm===n))")
    assert app.ev("BIZ.find(c=>c.nm==='Flame Kebab').pl") == "São Mamede de Infesta"
    # os índices das cartas antigas não mudaram (trocas e gravações dependem disso)
    assert app.ev("D.every((c,i)=>c.i===i)")
