"""Testes de fumo e de regressão da app (os erros que já apareceram não podem voltar)."""

NOVO = {"st": {"v13": 1, "v12": 1, "dogs": 1}}


def test_arranque_limpo_sem_erros(app):
    app.open()
    assert app.ev("D.length") > 400
    assert app.ev("typeof save") == "function"
    assert app.errors == []


def test_progresso_completo_sobrevive_a_reabrir(app):
    app.open(NOVO)
    app.ev(
        """D.forEach((c,i)=>{if(i%2)cnt[c.i]=1});euros=90000;sujo=50000;auWin=()=>true;auEnsure();
        const cat=D.find(c=>c.kind==='cat');cnt[cat.i]=1;CTS.on=cat.i;INS.lv=70;
        const f=D.find(c=>c.kind==='food');cnt[f.i]=1;JT.f=f.i;
        JG={g:'g1',t:Date.now(),law:'of',wit:[],br:'no'};
        const d=D.find(c=>c.kind==='dog');cnt[d.i]=1;DT.tr[d.i]={f:1};VG.c.lav=500;XM.n=1;save()"""
    )
    antes = app.ev("JSON.stringify({e:euros,ins:INS.lv,jt:JT.f,jg:!!JG,dt:DT.tr,lav:VG.c.lav,au:AU.wk})")
    app.open(wait=1500)
    depois = app.ev("JSON.stringify({e:euros,ins:INS.lv,jt:JT.f,jg:!!JG,dt:DT.tr,lav:VG.c.lav,au:AU.wk})")
    assert antes == depois
    assert app.ev("JSON.parse(localStorage.getItem('invictaCartas')).sv") == app.ev("SAVE_V")
    assert app.errors == []


def test_save_antigo_e_migrado_com_copia(app):
    app.open({"c": {"0": 1}, "e": 1234, "st": {"v13": 1, "v12": 1, "dogs": 1}})
    assert app.ev("euros") == 1234
    assert app.ev("!!localStorage.getItem('invictaCartas.antes')")
    assert app.ev("JSON.parse(localStorage.getItem('invictaCartas')).sv") == app.ev("SAVE_V")
    assert app.errors == []


def test_todas_as_cartas_desenham(app):
    app.open(NOVO)
    falhas = app.ev(
        """(()=>{const out=[];D.forEach(c=>{try{const a=art(c),f=front(c),b=back(c);
        if(!a||a.length<50||!f||!b)out.push(c.nm+': vazio')}catch(e){out.push(c.nm+': '+e.message)}});return out})()"""
    )
    assert falhas == []


def test_todas_as_vistas_abrem(app):
    app.open(NOVO)
    app.ev("D.forEach((c,i)=>{if(i%3===0)cnt[c.i]=1});euros=50000;save();chips();album()")
    vistas = [("inicio", "siSet", s) for s in ("hoje", "rotina", "conq", "historia", "cfg")]
    vistas += [("colecao", "cmSet", s) for s in ("album", "com")]
    vistas += [("golpes", "gsSet", s) for s in ("golpes", "plan", "gym", "equipa", "rivais")]
    vistas += [("policia", "psSet", "ops"), ("negocios", "negSet", "meus"), ("negocios", "negSet", "caves"), ("negocios", "negSet", "venda")]
    vistas += [("mapa", "msSet", "mapa"), ("mapa", "msSet", "base"), ("loja", "lsSet", "pk"), ("loja", "lsSet", "mn"), ("loja", "lsSet", "sv")]
    for v, f, s in vistas:
        app.ev(f"location.hash='{v}'")
        app.page.wait_for_timeout(150)
        app.ev(f"{f}('{s}')")
        app.page.wait_for_timeout(150)
    assert app.errors == []


def test_alfinetes_do_mapa_em_sitios_diferentes(app):
    app.open(NOVO)
    app.ev("ST.att=1;save();ulScan()")
    app.ev("location.hash='mapa'")
    app.page.wait_for_timeout(300)
    app.ev("msSet('mapa')")
    app.page.wait_for_timeout(600)
    pos = app.ev("[...document.querySelectorAll('#mk g.pin')].map(g=>{const r=g.getBoundingClientRect();return Math.round(r.x)+','+Math.round(r.y)})")
    assert len(pos) > 20
    assert len(set(pos)) > len(pos) * 0.9, "os nomes dos locais estão amontoados"


def test_golpe_completo_com_minijogos_novos(app):
    app.open(NOVO)
    app.ev("D.forEach((c,i)=>{if(i%2===0)cnt[c.i]=1});VGM.forEach(m=>cnt[vgCard(m.nm).i]=1);save()")
    app.ev(
        """hxLeft=()=>0;startHeist(0);H.app='fast';const ids=['Carlos Fidalgo'];let j=0;
        H.t.forEach(x=>{if(x.sl==='p'&&j<1){x.c=vgCard(ids[j++])}});H.am='fios';H.vm=['combo'];H.locks=1;hHack()"""
    )
    app.page.wait_for_timeout(400)
    app.page.click("#mgBox [data-wire='0']")
    app.page.wait_for_timeout(1900)
    for _ in range(3):
        if app.ev("!document.querySelector('[data-cfix]')||document.querySelector('[data-cfix]').disabled"):
            break
        app.page.click("[data-cfix]")
        app.page.wait_for_timeout(120)
    app.page.wait_for_timeout(1900)
    assert app.ev("!!H.evt")
    j = app.ev("H.evt.o.findIndex(o=>o[1]===-2)")
    assert j >= 0, "o Carlos devia dar a opção da anedota"
    app.page.click(f"[data-hev='{j}']")
    app.page.wait_for_timeout(300)
    app.page.click("[data-hs='route']")
    app.page.wait_for_timeout(300)
    for _ in range(2):
        app.page.click("[data-fork='0']")
        app.page.wait_for_timeout(1400)
    if app.ev("!!MC"):
        app.ev("MC=null;hChase()")
    app.page.wait_for_timeout(300)
    app.page.click("#chGo")
    app.page.wait_for_timeout(3600)
    assert app.ev("H.done")
    assert app.errors == []


def test_escola_todos_os_minijogos_abrem(app):
    app.open(NOVO)
    for k in ["cams", "code", "fios", "agulha", "disco", "fuga"]:
        app.ev(f"vgRound({{k:'{k}',prova:false,round:0}})")
        app.page.wait_for_timeout(400)
        assert app.ev("$('dMg').open")
        app.ev("$('dMg').close()")
        app.page.wait_for_timeout(100)
    assert len(app.ev("schToday()")) == 2
    assert app.errors == []


def test_golpes_novos_e_repetidos_por_dia(app):
    app.open(NOVO)
    app.ev("D.forEach((c,i)=>{if(i%2===0)cnt[c.i]=1});done.g1=true;ST.hx=Date.now()-864e5;save()")
    for _ in range(3):
        assert app.ev("(()=>{const H0=H;startHeist(0);const ok=!!(H&&H!==H0);if(ok){hxCommit();$('dHeist').close()}return ok})()")
    assert not app.ev("(()=>{const H0=H;startHeist(0);return !!(H&&H!==H0)})()")
    assert app.errors == []


def test_desbloqueio_progressivo(app):
    app.open(NOVO)
    assert not app.ev("ulOk('neg')")
    app.page.click('#tabs a[data-t="negocios"]')
    app.page.wait_for_timeout(200)
    assert app.ev("location.hash") in ("", "#inicio")
    app.ev("ST.att=1;save()")
    assert app.ev("ulOk('neg')")
    assert app.errors == []


def test_quem_ja_jogava_fica_com_tudo_aberto(app):
    app.open({"c": {"0": 1}, "p": 40, "st": {"v13": 1, "v12": 1, "dogs": 1, "win": 4, "att": 5}})
    assert app.ev("Object.keys(ulDef()).every(k=>ulOk(k))")
    assert app.ev("Object.keys(ST.uln||{}).length") == 0
    assert app.errors == []


def test_filtros_da_colecao_e_favoritas(app):
    app.open(NOVO)
    app.ev("D.forEach((c,k)=>{if(k%3)cnt[c.i]=1+(k%4===0?2:0)});save();document.querySelectorAll('dialog[open]').forEach(d=>d.close());go('colecao')")
    app.page.click("[data-asrch]")
    app.page.click("[data-afr='Épica']")
    app.page.click("[data-afx='dup']")
    assert app.ev("[...document.querySelectorAll('#album .card')].every(b=>{const c=D[+b.dataset.i];return c.r==='Épica'&&cnt[c.i]>=2})")
    assert app.ev("afCount()") == 2
    # os filtros ficam guardados e o botão diz quantos estão ligados
    assert app.ev("JSON.parse(localStorage.getItem('invictaFiltros')).r") == ["Épica"]
    assert app.page.inner_text("[data-asrch]") == "🔎 2"
    app.ev("afClear()")
    assert app.ev("document.querySelectorAll('#album .card').length") == app.ev("D.length")
    # 16.8: as cartas já não têm favorita nem "pôr retrato"
    app.ev("view(4)")
    assert not app.page.is_visible("#favB") and not app.page.is_visible("#phB")
    app.ev("$('dView').close()")
    assert app.ev("!document.querySelector(\"[data-afx='fav']\") && !document.querySelector(\"[data-afx='ph']\")")
    assert app.errors == []
