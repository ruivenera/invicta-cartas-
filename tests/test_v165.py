"""Invicta 16.5: o mapa com estradas a sério (autoestradas, nacionais, avenidas, ruas, pontes, comboio e metro)."""

ST = {"st": {"v13": 1, "v12": 1, "kit": 1, "att": 30, "win": 10}}

PREP = """(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  D.filter(c=>!c.kind).slice(0,300).forEach(c=>cnt[c.i]=1);BIZ.slice(0,40).forEach(c=>cnt[c.i]=1);save();location.hash='mapa'})()"""

# os pontos (vértices) de um ou mais caminhos SVG
PTS = "d=>(d.match(/-?\\d+(?:\\.\\d+)?/g)||[]).map(Number).reduce((a,v,i)=>(i%2?a[a.length-1].push(v):a.push([v]),a),[])"


def _mapa(app):
    app.open(ST)
    app.ev(PREP)
    app.page.wait_for_timeout(300)
    app.ev("msSet('mapa')")
    app.page.wait_for_timeout(600)
    app.clear_toasts()


def test_ha_estradas_de_todos_os_tipos(app):
    _mapa(app)
    n = app.ev(
        """(()=>{const q=s=>document.querySelectorAll('#rdMain '+s).length;
        return {mw:q('.rd-mw'),tr:q('.rd-tr'),pr:q('.rd-pr'),rail:q('.rd-railc'),ponte:q('.rd-bc'),metro:q('.rd-metro'),
        ruas:document.querySelectorAll('#mpSt .rd-st').length,urb:document.querySelectorAll('#msvg .rdurb').length}})()"""
    )
    assert n["mw"] >= 2 and n["tr"] >= 2 and n["pr"] >= 2 and n["rail"] >= 1
    assert n["ponte"] >= 4 and n["metro"] == 6 and n["ruas"] == 2 and n["urb"] == 1
    # as linhas antigas entre zonas já não se desenham
    assert app.ev("$('mpRd').children.length") == 0
    assert app.ev("document.querySelectorAll('#msvg .xrd').length") == 0
    # as larguras não crescem com o mapa (são píxeis do ecrã)
    assert app.ev("getComputedStyle(document.querySelector('#rdMain .rd-mw')).vectorEffect") == "non-scaling-stroke"


def test_nada_no_mar_nem_no_rio_fora_das_pontes(app):
    _mapa(app)
    r = app.ev(
        f"""(()=>{{const P={PTS},D2=rdData(),bad=[];
        const agua=([x,y],f)=>mpRivers().some(([a,b,hw],i)=>Math.hypot(a-x,b-y)<(f?hw:Math.min(hw,i<99?18:4.5)));
        ['mw','tr','pr','rail'].forEach(k=>P(D2[k]).forEach(p=>{{if(p[0]<mpCoast(p[1])+3)bad.push(['mar',k,p]);}}));
        ['mw','tr','pr'].forEach(k=>D2[k].split('M').filter(Boolean).forEach(s=>{{const q=P(s);q.slice(1,-1).forEach(p=>{{if(agua(p))bad.push(['rio',k,p])}})}}));
        const pontes=['bmw','btr','bpr','railb'].flatMap(k=>D2[k].split('M').filter(Boolean)).map(P);
        return [bad.slice(0,5),bad.length,pontes.length,pontes.every(q=>q.some((p,i)=>agua(p,1)||(i&&agua([(p[0]+q[i-1][0])/2,(p[1]+q[i-1][1])/2],1))))]}})()"""
    )
    assert r[1] == 0, r[0]
    # há pontes e todas passam por cima de água
    assert r[2] >= 6 and r[3]


def test_pontes_do_douro_nos_sitios_certos(app):
    _mapa(app)
    xs = app.ev(
        f"""(()=>{{const P={PTS},D2=rdData();return ['bmw','btr','bpr','railb'].flatMap(k=>D2[k].split('M').filter(Boolean))
        .map(s=>P(s)).filter(q=>q.some(([x,y])=>y>520&&y<700&&x>250)).map(q=>Math.round(q.reduce((a,p)=>a+p[0],0)/q.length))}})()"""
    )
    # Arrábida, Luís I, Infante, São João (comboio) e Freixo: as pontes desenhadas no mapa
    for x in (302, 578, 640, 678, 800):
        assert any(abs(v - x) < 22 for v in xs), (x, xs)


def test_todas_as_zonas_tem_estrada_perto(app):
    _mapa(app)
    longe = app.ev(
        f"""(()=>{{const P={PTS},D2=rdData(),pts=P(D2.mw+D2.tr+D2.pr+D2.bmw+D2.btr+D2.bpr+D2.stM+D2.stm);
        return Z.filter(z=>!pts.some(([x,y])=>Math.hypot(x-z[1],y-z[2])<70)).map(z=>z[0])}})()"""
    )
    assert longe == []


def test_nomes_e_placas_conforme_o_zoom(app):
    _mapa(app)
    app.ev("setZoom(1)")
    app.ev("markers()")
    assert app.ev("document.querySelectorAll('#rdLab .rdl').length") == 0
    assert app.ev("document.querySelectorAll('#rdLab .rdsh').length") > 3
    # de longe as ruas pequenas e o metro não aparecem
    assert app.ev("getComputedStyle(document.querySelector('#mpSt .rdmin')).display") == "none"
    assert app.ev("getComputedStyle(document.querySelector('#rdMain .rd-metro')).display") == "none"
    app.ev("setZoom(4,560,520)")
    app.ev("markers()")
    assert app.ev("$('msvg').classList.contains('z3') && !$('msvg').classList.contains('z5')")
    assert app.ev("[...document.querySelectorAll('#rdLab .rdl text')].some(t=>t.textContent==='Avenida dos Aliados')")
    assert app.ev("getComputedStyle(document.querySelector('#mpSt .rdmin')).display") != "none"
    assert app.ev("getComputedStyle(document.querySelector('#rdMain .rd-metro')).display") != "none"
    # as etiquetas não se tapam umas às outras
    d = app.ev(
        """(()=>{const g=[...document.querySelectorAll('#rdLab > g')].map(e=>e.transform.baseVal.getItem(0).matrix).map(m=>[m.e,m.f]);let m=1e9;
        for(let a=0;a<g.length;a++)for(let b=a+1;b<g.length;b++)m=Math.min(m,Math.hypot(g[a][0]-g[b][0],g[a][1]-g[b][1]));return [m,1300/$('msvg').getBoundingClientRect().width]})()"""
    )
    assert d[0] >= 46 * d[1] - 0.5
    app.ev("setZoom(6)")
    assert app.ev("$('msvg').classList.contains('z5')")


def test_satelite_e_noite_nao_partem(app):
    _mapa(app)
    app.ev("document.body.classList.contains('mapfs')||mpFull(true)")
    app.ev("satSet(true)")
    assert app.ev("getComputedStyle(document.querySelector('#msvg .rdurb')).display") == "none"
    assert app.ev("getComputedStyle(document.querySelector('#rdMain .rd-mw')).display") != "none"
    app.ev("satSet(false)")
    assert app.ev("document.querySelectorAll('#rdMain path').length") > 20
    assert app.errors == []


def test_icones_em_terra_e_sem_se_taparem(app):
    _mapa(app)
    r = app.ev(
        """(()=>{const riv=mpRivers(),bad=[];
        const agua=(x,y,m)=>x<mpCoast(y)+(m||8)||riv.some(([a,b,hw],i)=>Math.hypot(a-x,b-y)<(i<99?26:8));
        POI.forEach(([e,n,x,y])=>{if(n.startsWith('Ponte')){if(!riv.slice(0,99).some(([a,b])=>Math.hypot(a-x,b-y)<20))bad.push(['ponte fora do rio',n])}else if(agua(x,y))bad.push(['poi',n,x,y])});
        /* os golpes ficam longe da margem: o círculo do marcador não pode cair no rio */
        Object.entries(GPOS).forEach(([k,[x,y]])=>{if(agua(x,y)||riv.slice(0,99).some(([a,b])=>Math.hypot(a-x,b-y)<36))bad.push(['golpe',k,x,y])});
        fqSpots().forEach(q=>{if(agua(q.p[0],q.p[1],14))bad.push(['forca',q.v])});
        Z.forEach(z=>{const [x,y]=gqBadge(z);if(agua(x,y,10))bad.push(['emblema',z[0],x,y])});
        const P=[...Z.map(z=>['zona '+z[0],z[1],z[2]]),...POI.map(p=>['poi '+p[1],p[2],p[3]]),...Object.entries(GPOS).map(([k,p])=>['golpe '+k,p[0],p[1]]),...fqSpots().map(q=>[q.v,q.p[0],q.p[1]])];
        for(let a=0;a<P.length;a++)for(let b=a+1;b<P.length;b++)if(Math.hypot(P[a][1]-P[b][1],P[a][2]-P[b][2])<20)bad.push(['juntos',P[a][0],P[b][0]]);
        return bad})()"""
    )
    assert r == []
    # depois de arrumados, os negócios também ficam fora de água e longe dos sítios das forças
    assert app.ev("BIZ.every(c=>c.bz.x>=mpCoast(c.bz.y)+10 && fqPosL().every(([x,y])=>Math.hypot(c.bz.x-x,c.bz.y-y)>=18))")


def test_barrinha_e_uma_lagoa_sem_onda(app):
    _mapa(app)
    assert app.ev("document.querySelectorAll('#msvg .lagoa').length") == 1
    # a onda (o "mar" em cima da praia) saiu, tal como a placa N109 solta e os nomes repetidos
    assert app.ev("!document.querySelector('#msvg path[d^=\"M150 1380q\"]')")
    txt = app.ev("[...document.querySelectorAll('#msvg text.mi')].map(t=>t.textContent)")
    for n in ("Esmoriz", "Póvoa de Varzim", "Vila do Conde", "Serra de Valongo", "N109"):
        assert n not in txt
    assert "Barrinha" in txt
    # nenhuma estrada nem a linha do comboio atravessa a lagoa
    dentro = app.ev(
        f"""(()=>{{const P={PTS},D2=rdData();return ['mw','tr','pr','rail','bmw','btr','bpr','railb'].flatMap(k=>P(D2[k]))
        .filter(([x,y])=>((x-194)/40)**2+((y-1386)/19)**2<1).length}})()"""
    )
    assert dentro == 0


def test_quatro_sitios_das_forcas(app):
    _mapa(app)
    app.ev("markers()")
    vs = app.ev("[...document.querySelectorAll('#mk .mqx')].map(g=>g.dataset.mqx)")
    for k in ("psi", "gni", "pji", "army"):
        assert "fq:" + k in vs
        # o ponto de controlo da força não aparece repetido
        assert app.ev(f"document.querySelectorAll('#mk .pcm[data-pc=\"{k}\"]').length") == 0
    app.ev("select('x','fq:gni')")
    t = app.ev("$('mpanel').textContent")
    assert "Posto da GNI" in t and "Entrar no posto" in t
    assert app.ev("!!document.querySelector('#mpanel [data-w2go=\"fq:gni\"]')")
    # duas cartas da GNI descobertas: aparecem as duas no posto desenhado (16.11), e mais nenhuma da GNI
    app.ev("SCFAST=1;fqCards('gni').forEach(c=>delete cnt[c.i]);fqCards('gni').slice(0,2).forEach(c=>cnt[c.i]=1)")
    app.ev("w2Go('fq:gni')")
    app.page.wait_for_timeout(300)
    assert app.ev("$('scTi').textContent") == "Posto da GNI"
    ids = app.ev("[...document.querySelectorAll('#scOv .scb[data-sca^=\"c:\"]:not(.scq)')].map(b=>+b.dataset.sca.slice(2)).sort((a,b)=>a-b)")
    assert ids == app.ev("fqCards('gni').slice(0,2).map(c=>c.i).sort((a,b)=>a-b)")
    assert "2 de " in app.ev("$('scGt').textContent")
    # tocar numa pessoa mostra a carta
    i = ids[0]
    app.ev(f"document.querySelector('#scOv [data-sca=\"c:{i}\"]').click()")
    assert "Ver a carta" in app.ev("$('scPc').textContent")
    app.ev(f"document.querySelector('#scPc [data-sca=\"v:{i}\"]').click()")
    assert app.ev("$('dView').open")
    app.ev("$('dView').close();scClose()")
    # os outros abrem e cada um só tem as cartas da sua força, todas com lugar
    # (a PJI tem cenário desenhado desde a 16.10: test_v1610)
    for k, ti in (("army", "Quartel do Exército"), ("psi", "Esquadra da PSI")):
        app.ev(f"fqCards('{k}').slice(0,1).forEach(c=>cnt[c.i]=1)")
        app.ev(f"w2Go('fq:{k}')")
        assert app.ev("$('scTi').textContent") == ti
        assert app.ev("[...document.querySelectorAll('#scOv .scb[data-sca^=\"c:\"]')].every(b=>forceOf(D[+b.dataset.sca.slice(2)])==='" + k + "')")
        assert app.ev("document.querySelectorAll('#scOv .scb[data-sca^=\"c:\"]').length") == app.ev(f"fqCards('{k}').length")
        app.ev("scClose()")
    # na polícia, cada força tem o botão para entrar no seu sítio
    app.ev("rosterUI()")
    assert app.ev("document.querySelectorAll('#rosterBox [data-w2go^=\"fq:\"]').length") == 4
    assert app.errors == []
