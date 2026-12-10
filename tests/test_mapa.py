"""Invicta 15.3: mapa maior, negócios afastados, estradas e ruas, Esmoriz e a caravana."""

NOVO = {"st": {"v13": 1, "v12": 1, "dogs": 1, "att": 12, "win": 8}}


def abrir_mapa(app):
    app.open(NOVO)
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());location.hash='mapa'")
    app.page.wait_for_timeout(300)
    app.ev("msSet('mapa')")
    app.page.wait_for_timeout(500)


def test_negocios_afastados_e_em_terra(app):
    abrir_mapa(app)
    d = app.ev(
        """(()=>{let m=1e9;for(let a=0;a<BIZ.length;a++)for(let b=a+1;b<BIZ.length;b++)m=Math.min(m,Math.hypot(BIZ[a].bz.x-BIZ[b].bz.x,BIZ[a].bz.y-BIZ[b].bz.y));return m})()"""
    )
    assert d >= 40
    assert app.ev("BIZ.every(c=>c.bz.x>=mpCoast(c.bz.y)+10)")
    # o mapa abre mais perto e deixa aproximar muito mais
    assert app.ev("zoom") >= 3
    app.ev("setZoom(20)")
    assert app.ev("zoom") == 8


def test_estradas_ligam_todas_as_zonas_e_ha_ruas(app):
    abrir_mapa(app)
    r = app.ev(
        """(()=>{const {P,E}=mpEdges();const par=P.map((_,i)=>i),f=i=>par[i]===i?i:(par[i]=f(par[i]));E.forEach(([a,b])=>par[f(a)]=f(b));
        return [P.length,new Set(P.map((_,i)=>f(i))).size,E.length]})()"""
    )
    assert r[1] == 1 and r[2] >= r[0] - 1
    assert app.ev("document.querySelectorAll('#mpRd path').length") >= 2
    # 15.6: as ruas são só as que levam aos negócios: cada negócio fica ligado ao centro da sua zona
    assert app.ev("document.querySelectorAll('#mpSt clipPath').length") == 0
    segs = app.ev("($('mpSt').querySelector('path').getAttribute('d').match(/M/g)||[]).length")
    zonas = app.ev("Z.filter(z=>BIZ.some(c=>c.pl===z[0])).length")
    assert segs == app.ev("BIZ.filter(c=>Z.some(z=>z[0]===c.pl)).length")
    assert zonas > 20
    # nada de quadrículas por cima da cidade e as ruas vêem-se sempre
    assert app.ev("getComputedStyle(document.querySelector('#msvg rect[fill=\"url(#ub)\"]')).display") == "none"
    app.ev("setZoom(1)")
    assert app.ev("getComputedStyle($('mpSt')).display") != "none"
    # de longe, os negócios que não são teus escondem-se e as etiquetas não se tapam
    app.ev("markers()")
    assert app.ev("[...document.querySelectorAll('#mk .bm:not(.s-own)')].every(e=>getComputedStyle(e).display==='none')")
    assert app.ev("document.querySelectorAll('#mk .pin.nl').length") > 0
    app.ev("setZoom(3.5)")
    assert app.ev("getComputedStyle($('mpSt')).display") != "none"
    # nenhum negócio fica dentro do Douro
    assert app.ev("BIZ.every(c=>mpRivers().every(([x,y,hw])=>Math.hypot(c.bz.x-x,c.bz.y-y)>=hw))")


def test_esmoriz(app):
    abrir_mapa(app)
    assert app.ev("Z.some(z=>z[0]==='Esmoriz')")
    assert app.ev("$('msvg').getAttribute('viewBox')") == "-150 -1050 1300 2700"
    ppl = app.ev("D.filter(c=>!c.kind&&c.pl==='Esmoriz').length")
    assert ppl == 10
    nm = app.ev("BIZ.filter(c=>c.pl==='Esmoriz').map(c=>c.nm)")
    assert set(nm) == {"Padaria Pa Rita", "Rulote dos Cachorros", "Rulote das Tripas", "Acampamento de Esmoriz"}
    assert app.ev("ngL().some(n=>n.z==='Esmoriz')")
    assert app.ev("znOf(D.find(c=>c.nm==='Caravana do Joost'))") == "Esmoriz"
    car = app.ev("(()=>{const c=D.find(x=>x.nm==='Caravana do Joost');cnt[c.i]=1;return [c.kind,c.lk.body,art(c).length,front(c).includes('Caravana')]})()")
    assert car[0] == "car" and car[1] == "caravan" and car[2] > 500 and car[3]
    app.ev("select('z','Esmoriz')")
    assert "Esmoriz" in app.ev("$('mpanel').textContent")
    assert app.errors == []


def test_ecra_inteiro(app):
    """16.4: no telemóvel o mapa abre em ecrã inteiro; o ✕ volta ao mapa normal e a escolha fica guardada."""
    abrir_mapa(app)
    app.page.wait_for_timeout(200)
    assert app.ev("document.body.classList.contains('mapfs')")
    assert app.ev("getComputedStyle(document.querySelector('.mg')).position") == "fixed"
    app.page.click("#zfs")
    assert not app.ev("document.body.classList.contains('mapfs')")
    assert app.ev("CFG.mpc") == 1
    app.page.click("#zfs")
    assert app.ev("document.body.classList.contains('mapfs')")
    app.ev("location.hash='inicio'")
    app.page.wait_for_timeout(200)
    assert not app.ev("document.body.classList.contains('mapfs')")
