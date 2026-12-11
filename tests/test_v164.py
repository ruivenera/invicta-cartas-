"""Invicta 16.4: o mapa novo — ecrã inteiro com folha de detalhes, pesquisa, grupos de marcadores, império, alertas, câmara."""

ST = {"st": {"v13": 1, "v12": 1, "kit": 1, "att": 30, "win": 10}}

PREP = """(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());euros=80000;
  D.filter(c=>!c.kind).slice(0,300).forEach(c=>cnt[c.i]=1);BIZ.slice(0,40).forEach(c=>cnt[c.i]=1);
  BIZ.slice(0,12).forEach(c=>biz[c.i]=Date.now()-3*36e5);save();location.hash='mapa'})()"""


def _mapa(app):
    app.open(ST)
    app.ev(PREP)
    app.page.wait_for_timeout(300)
    app.ev("msSet('mapa')")
    app.page.wait_for_timeout(600)
    app.clear_toasts()


def test_abre_em_ecra_inteiro_com_resumo_e_folha(app):
    _mapa(app)
    assert app.ev("document.body.classList.contains('mapfs')")
    assert app.ev("sel.t") == "ov"
    txt = app.ev("$('mpanel').textContent")
    assert "O teu império" in txt and "Recolher tudo" in txt
    assert app.ev("$('mqSh').dataset.st") == "min"
    # a barra de baixo continua visível por cima do mapa
    assert app.ev("+getComputedStyle($('tabs')).zIndex > +getComputedStyle(document.querySelector('.mg')).zIndex")
    app.page.click(".mqgrab")
    app.page.wait_for_timeout(350)
    assert app.ev("$('mqSh').dataset.st") == "mid"
    assert app.errors == []


def test_recolher_tudo_no_resumo(app):
    _mapa(app)
    e0 = app.ev("euros")
    app.ev("mqSheet('mid')")
    app.page.wait_for_timeout(300)
    app.page.click("[data-mqa='col']")
    assert app.ev("euros") > e0
    assert app.errors == []


def test_pesquisa_encontra_e_voa_ate_ao_sitio(app):
    _mapa(app)
    app.page.fill("#mqQ", "majest")
    app.page.wait_for_timeout(150)
    assert "Café Majestoso" in app.ev("$('mqRes').textContent")
    app.page.click("[data-mqr='0']")
    app.page.wait_for_timeout(700)
    assert app.ev("sel.t") == "b"
    assert app.ev("D[sel.v].nm") == "Café Majestoso"
    assert app.ev("zoom") >= 4
    # fica no meio da parte visível, por cima da folha
    y = app.ev("(()=>{const r=document.querySelector('#mk .bm.on').getBoundingClientRect();return r.y+r.height/2})()")
    top = app.ev("$('mqSh').getBoundingClientRect().top")
    assert 100 < y < top
    app.page.fill("#mqQ", "xyzxyz")
    assert "Nada com esse nome" in app.ev("$('mqRes').textContent")
    assert app.errors == []


def test_pesquisa_ignora_acentos_e_nao_mostra_o_que_nao_conheces(app):
    _mapa(app)
    r = app.ev("mqFind('campanha').map(x=>x.n)")
    assert "Campanhã" in r
    nome = app.ev("BIZ.find(c=>!cnt[c.i]&&!biz[c.i]).nm")
    assert nome not in app.ev(f"mqFind({nome!r}.slice(0,6)).map(x=>x.n)")
    assert app.errors == []


def test_grupos_de_marcadores_ao_afastar_e_aproximar_no_toque(app):
    _mapa(app)
    app.ev("setZoom(1.5,560,500)")
    n = app.ev("document.querySelectorAll('#mk .mcl').length")
    assert n >= 3
    tot = app.ev("[...document.querySelectorAll('#mk .mcl')].reduce((a,g)=>a+ +g.querySelector(':scope > g text').textContent,0)+document.querySelectorAll('#mk .bm,#mk .gm').length")
    vis = app.ev("BIZ.filter(c=>biz[c.i]||cnt[c.i]||gqOwner(c)).length+GO.filter((g,k)=>unlocked(k)).length+Math.min(2,GO.filter((g,k)=>!unlocked(k)).length)")
    assert tot == vis
    z0 = app.ev("zoom")
    app.ev("document.querySelector('#mk .mcl').dispatchEvent(new MouseEvent('click',{bubbles:true}))")
    app.page.wait_for_timeout(600)
    assert app.ev("zoom") > z0 * 1.5
    app.ev("setZoom(7,560,500)")
    assert app.ev("document.querySelectorAll('#mk .mcl').length") == 0
    assert app.errors == []


def test_negocios_conhecidos_com_o_icone_verdadeiro(app):
    _mapa(app)
    app.ev("setZoom(7,560,500)")
    r = app.ev("""(()=>{const c=BIZ.find(x=>cnt[x.i]&&!biz[x.i]&&!gqOwner(x));const g=document.querySelector('#mk .bm[data-b="'+c.i+'"]');return [!!g, g&&g.textContent.includes(c.lk.em), g&&g.classList.contains('nmine')]})()""")
    assert r == [True, True, True]
    assert app.errors == []


def test_golpes_por_desbloquear_e_negociantes_desconhecidos_so_de_perto(app):
    _mapa(app)
    app.ev("setZoom(3,560,500)")
    assert app.ev("document.querySelectorAll('#mk .gm.lock').length") <= 2
    assert app.ev("document.querySelectorAll('#mk .ngm.lk').length") == 0
    app.ev("setZoom(6,560,500)")
    assert app.ev("document.querySelectorAll('#mk .ngm.lk').length + document.querySelectorAll('#mk .gm.lock').length") > 0
    assert app.errors == []


def test_camada_imperio_e_alertas(app):
    _mapa(app)
    app.ev("RV.a={b:BIZ[0].i,end:Date.now()+36e5,t:Date.now()}")
    app.page.click("[data-ly='imp']")
    assert app.ev("layers.imp") is True
    assert app.ev("document.querySelectorAll('#mk .mqimp').length") == app.ev("Z.length")
    app.ev("setZoom(7,D[BIZ[0].i].bz.x,D[BIZ[0].i].bz.y)")
    assert app.ev("!!document.querySelector('#mk .bm[data-b=\"'+BIZ[0].i+'\"] .mqatk')")
    app.ev("sel={t:'ov',v:null};panel()")
    assert "Os Corvos" in app.ev("$('mpanel').textContent") or "no " + app.ev("D[BIZ[0].i].nm") in app.ev("$('mpanel').textContent")
    assert app.errors == []


def test_base_esquadra_e_festa_no_mapa(app):
    _mapa(app)
    app.ev("ST.ul=Object.assign(ST.ul||{},{base:1});D.filter(c=>leiAg(c)).slice(0,3).forEach(c=>cnt[c.i]=1);FSX='sjoao';BS.lv={cmd:1};markers()")
    vs = app.ev("[...document.querySelectorAll('#mk .mqx')].map(g=>g.dataset.mqx)")
    # 16.5: a esquadra passou a ser um dos quatro sítios das forças
    assert "fq:psi" in vs and "fs" in vs
    if app.ev("ulOk('base')"):
        assert "bs" in vs
        app.ev("select('x','bs')")
        assert "Entrar na base" in app.ev("$('mpanel').textContent")
    app.ev("select('x','fq:psi')")
    assert "Entrar na esquadra" in app.ev("$('mpanel').textContent")
    app.ev("select('x','fs')")
    assert "São João" in app.ev("$('mpanel').textContent")
    app.ev("FSX=null")
    assert app.errors == []


def test_camara_lembra_o_sitio_e_centra_nos_meus(app):
    _mapa(app)
    app.ev("setZoom(5,300,300)")
    app.page.wait_for_timeout(100)
    c = app.ev("JSON.parse(sessionStorage.getItem('invictaCam'))")
    assert c["z"] == 5 and abs(c["x"] - 300) < 40
    app.page.click("#zfit")
    app.page.wait_for_timeout(700)
    vis = app.ev("""(()=>{const b=$('mbox').getBoundingClientRect(),top=$('mqSh').getBoundingClientRect().top;return BIZ.filter(c=>biz[c.i]).every(c=>{const g=document.querySelector('#mk .bm[data-b="'+c.i+'"]')||document.querySelector('#mk .mcl');return !!g})})()""")
    assert vis
    assert app.errors == []


def test_noite_e_tempo(app):
    _mapa(app)
    r = app.ev("""(()=>{const H=Date.prototype.getHours;Date.prototype.getHours=function(){return 23};mqFx();const a=$('msvg').classList.contains('mqnight');
      Date.prototype.getHours=function(){return 13};mqFx();const b=$('msvg').classList.contains('mqnight');Date.prototype.getHours=H;
      WX={ty:'chuva',tp:12,w:10,src:'live',t:Date.now(),fc:[]};mqFx();return [a,b,MQ.fx.className.includes('rain')]})()""")
    assert r == [True, False, True]
    assert app.errors == []


def test_mapa_normal_continua_a_funcionar(app):
    _mapa(app)
    app.page.click("#zfs")
    assert not app.ev("document.body.classList.contains('mapfs')")
    app.ev("select('z','Baixa')")
    assert "Baixa" in app.ev("$('mpanel').textContent")
    app.page.fill("#mqQ", "gaia")
    app.page.wait_for_timeout(100)
    assert "Gaia" in app.ev("$('mqRes').textContent")
    assert app.errors == []
