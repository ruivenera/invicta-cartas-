"""Invicta 16.11: as bases desenhadas da GNI, PSI, Exército e da Família Venera, com as garagens, os cães e tu a andar lá dentro."""

import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ST = {"st": {"v13": 1, "v12": 1, "kit": 1, "att": 3, "win": 3}}
CENAS = ["pji", "pji-gar", "gni", "gni-gar", "psi", "psi-gar", "army", "army-gar", "fam", "fam-1"]


def _abre(app):
    app.open(ST)
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());SCFAST=1")
    app.clear_toasts()


def test_tres_caes_novos_no_fim(app):
    _abre(app)
    assert app.ev("D.length") == 673
    assert app.ev("D.every((c,k)=>c.i===k)")
    caes = app.ev("D.slice(670).map(c=>[c.nm,c.kind,c.r,c.st.reduce((a,b)=>a+b,0)])")
    assert [c[0] for c in caes] == ["Trovão", "Luna", "Bóris"]
    assert all(k == "dog" and r == "Épica" and 28 <= s <= 30 for _, k, r, s in caes)


def test_cada_cenario_tem_imagem_rede_e_zonas_coerentes(app):
    _abre(app)
    r = app.ev(
        """(()=>{const out=[],S0=scDefs();Object.entries(S0).forEach(([k,S])=>{
      if(!S.nodes[S.start])out.push(k+': sem início');
      Object.entries(S.from||{}).forEach(([a,n])=>{if(!S0[a])out.push(k+': origem '+a);if(!S.nodes[n])out.push(k+': nó '+n)});
      S.edges.split(/\\s+/).forEach(e=>{const [a,b]=e.split('-');if(!S.nodes[a]||!S.nodes[b])out.push(k+': aresta '+e)});
      /* todos os nós se alcançam a partir da entrada */
      const g=scGraph(S),seen=new Set([S.start]),q=[S.start];while(q.length){const u=q.shift();g[u].forEach(([v])=>{if(!seen.has(v)){seen.add(v);q.push(v)}})}
      Object.keys(S.nodes).forEach(n=>{if(!seen.has(n))out.push(k+': nó solto '+n)});
      (S.hot||[]).forEach(z=>{if(z.at&&!S.nodes[z.at])out.push(k+': zona '+z.id);if(z.go&&z.go!=='sair'&&!S0[z.go])out.push(k+': porta '+z.go);if(z.x<0||z.y<0||z.x+z.w>100.5||z.y+z.h>100.5)out.push(k+': fora '+z.id)});
      (S.ppl||[]).forEach(([x,y,nm])=>{if(nm&&!scCard(nm))out.push(k+': carta '+nm)});
      (S.walk||[]).forEach(nm=>{if(!scCard(nm))out.push(k+': anda '+nm)});
      (S.cars||[]).forEach(x=>{if(!scCard(x[4],'car'))out.push(k+': carro '+x[4])});
      if(S.dog&&S.dog[6]!=='@base'&&!scCard(S.dog[6],'dog'))out.push(k+': cão '+S.dog[6]);
      if(S.dogIn&&!scCard(S.dogIn[2],'dog'))out.push(k+': cão '+S.dogIn[2]);
      if(!(S.hot||[]).some(z=>z.go))out.push(k+': sem portas');
    });return out})()"""
    )
    assert r == []
    assert sorted(app.ev("Object.keys(scDefs())")) == sorted(CENAS)
    w = open(os.path.join(ROOT, "src", "index.js"), encoding="utf-8").read()
    for k in CENAS:
        f = os.path.join(ROOT, "app", "static", "img", f"sc-{k}.webp")
        assert os.path.getsize(f) > 50000, k
        assert f'"/img/sc-{k}.webp"' not in w


def test_entrar_nas_forcas_abre_os_cenarios(app):
    _abre(app)
    for k, ti in (("gni", "Posto da GNI"), ("psi", "Esquadra da PSI"), ("army", "Quartel do Exército")):
        app.ev(f"w2Go('fq:{k}')")
        assert app.ev("$('dSc').open"), k
        assert app.ev("$('scTi').textContent") == ti
        assert app.ev("$('scImg').getAttribute('src')") == f"img/sc-{k}.webp"
        assert app.ev("!(W2&&W2.on)")
        # todas as cartas da força têm lugar (paradas ou a andar), com ❔ enquanto não as tens
        assert app.ev("document.querySelectorAll('#scOv .scb[data-sca^=\"c:\"]').length") == app.ev(f"fqCards('{k}').length")
        assert app.ev("!!document.querySelector('#scAv')")
        # a garagem abre pela porta desenhada e pelo botão das forças
        app.ev(f"document.querySelector('#scOv [data-sca=\"go:{k}-gar\"]').click()")
        assert app.ev("scGo.k") == f"{k}-gar"
        app.ev("scClose()")
        app.ev(f"vkGo('{k}')")
        assert app.ev("scGo.k") == f"{k}-gar"
        app.ev("scClose()")
    assert app.errors == []


def test_garagens_com_as_viaturas_e_os_caes(app):
    _abre(app)
    app.ev("D.forEach(c=>{if(c.kind==='car'||c.kind==='dog')cnt[c.i]=1})")
    esperado = {
        "gni-gar": (["Nissã Patrulha da GNI", "Toióta Terra-Cruzador", "Mota BMV de Trânsito", "Lancha Costeira da GNI"], "Trovão"),
        "psi-gar": (["Skóda Kodiaque da PSI", "Mota da PSI", "Carrinha do Corpo de Intervenção"], "Luna"),
        "army-gar": (["Helicóptero Militar", "Blindado Pandúrio 8x8"], "Bóris"),
    }
    for k, (carros, cao) in esperado.items():
        app.ev(f"scOpen('{k}')")
        v = app.ev("[...document.querySelectorAll('#scOv .sccar.on')].map(b=>b.getAttribute('aria-label'))")
        assert v == carros, k
        # viaturas desenhadas sem carta também respondem
        if app.ev("document.querySelectorAll('#scOv [data-sca^=\"gen:\"]').length"):
            app.ev("document.querySelector('#scOv [data-sca^=\"gen:\"]').click()")
            assert not app.ev("$('scP').classList.contains('min')")
        app.ev("document.querySelector('#scOv [data-sca=\"dog\"]').click()")
        assert cao in app.ev("$('scPc').textContent"), k
        app.ev("scClose()")
    assert app.errors == []


def test_andar_pelos_corredores(app):
    _abre(app)
    app.ev("scOpen('gni')")
    # entra-se pela porta da rua
    assert app.ev("[parseFloat($('scAv').style.left),parseFloat($('scAv').style.top)]") == [50, 85]
    # caminho pelos corredores, sem atravessar paredes: da rua ao gabinete passa pelo corredor do meio
    p = app.ev("scPath(scDefs().gni,'ent','cmd')")
    assert p[0] == "ent" and p[-1] == "cmd" and "c5" in p and "tl" in p
    # tocar numa sala: vai lá e depois mostra a sala
    app.ev("document.querySelector('#scOv [data-sca=\"hot:arm\"]').click()")
    assert app.ev("[parseFloat($('scAv').style.left),parseFloat($('scAv').style.top)]") == [82, 29]
    assert "Armaria" in app.ev("$('scPc').textContent")
    # tocar no chão: anda até lá
    app.ev("(()=>{const r=$('scSt').getBoundingClientRect();$('scOv').dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:r.left+r.width*0.37,clientY:r.top+r.height*0.64}));return 1})()")
    x, y = app.ev("[parseFloat($('scAv').style.left),parseFloat($('scAv').style.top)]")
    assert abs(x - 37) < 1.5 and abs(y - 64) < 1.5
    # vindo da garagem, entra-se pela porta da frota
    app.ev("scGo('gni-gar');scGo('gni')")
    assert app.ev("[parseFloat($('scAv').style.left),parseFloat($('scAv').style.top)]") == [30, 80]
    app.ev("scClose()")
    assert app.errors == []


def test_andar_com_animacao(app):
    _abre(app)
    app.ev("SCFAST=0;scOpen('psi')")
    app.page.wait_for_timeout(200)
    app.ev("document.querySelector('#scOv [data-sca=\"hot:cel\"]').click()")
    app.page.wait_for_timeout(120)
    assert app.ev("$('scAv').classList.contains('walk')")
    assert app.ev("$('scP').classList.contains('min')")
    app.page.wait_for_timeout(2600)
    assert not app.ev("$('scAv').classList.contains('walk')")
    assert app.ev("[parseFloat($('scAv').style.left),parseFloat($('scAv').style.top)]") == [80, 76]
    assert "Celas" in app.ev("$('scPc').textContent")
    app.ev("scClose();SCFAST=1")
    assert app.errors == []


def test_base_da_familia_dois_pisos(app):
    _abre(app)
    app.ev("D.filter(c=>c.f==='V'||c.f==='VG').forEach(c=>cnt[c.i]=1);BS.lv={};euros=5000;sujo=1234")
    app.ev("w2Go('base')")
    assert app.ev("$('dSc').open")
    assert app.ev("scGo.k") == "fam"
    assert app.ev("$('scImg').getAttribute('src')") == "img/sc-fam.webp"
    # a família toda está na base (menos tu, que és o boneco), repartida pelos dois pisos
    a = app.ev("[...document.querySelectorAll('#scOv .scb[data-sca^=\"c:\"]')].map(b=>+b.dataset.sca.slice(2))")
    app.ev("document.querySelector('#scOv [data-sca=\"go:fam-1\"]').click()")
    assert app.ev("scGo.k") == "fam-1"
    assert app.ev("$('scImg').getAttribute('src')") == "img/sc-fam-1.webp"
    # pelas escadas chega-se ao fundo delas
    assert app.ev("[parseFloat($('scAv').style.left),parseFloat($('scAv').style.top)]") == [50, 34]
    b = app.ev("[...document.querySelectorAll('#scOv .scb[data-sca^=\"c:\"]')].map(b=>+b.dataset.sca.slice(2))")
    fam = app.ev("D.filter(c=>!c.kind&&(c.f==='V'||c.f==='VG')&&c.i!==20).map(c=>c.i)")
    assert sorted(a + b) == sorted(fam)
    assert not set(a) & set(b)
    # o cofre mostra o dinheiro e melhora-se ali mesmo
    app.ev("document.querySelector('#scOv [data-sca=\"hot:cof\"]').click()")
    t = app.ev("$('scPc').textContent")
    assert "1234" in t.replace(".", "").replace(" ", "").replace("\u00a0", "") and "nível 0 de 3" in t
    app.ev("document.querySelector('#scPc [data-sca=\"up:cof\"]').click()")
    assert app.ev("BS.lv.cof") == 1
    assert "nível 1 de 3" in app.ev("$('scPc').textContent")
    # sem dinheiro, o botão fica desligado
    assert app.ev("document.querySelector('#scPc [data-sca=\"up:cof\"]').disabled")
    # o canil: o cão de guarda da base
    app.ev("DG.base=D.find(c=>c.nm==='Bóris').i;cnt[DG.base]=1;scGo('fam-1')")
    app.ev("document.querySelector('#scOv [data-sca=\"dog\"]').click()")
    assert "Bóris" in app.ev("$('scPc').textContent")
    # voltar a subir
    app.ev("document.querySelector('#scNav [data-sca=\"go:fam\"]').click()")
    assert app.ev("scGo.k") == "fam"
    app.ev("scClose()")
    assert app.errors == []


def test_salas_da_familia_levam_aos_sitios_certos(app):
    _abre(app)
    app.ev("w2Go('base')")
    # planeamento leva aos golpes
    app.ev("document.querySelector('#scOv [data-sca=\"hot:plan\"]').click()")
    assert "Próximo golpe" in app.ev("$('scPc').textContent") or "golpes feitos" in app.ev("$('scPc').textContent")
    app.ev("document.querySelector('#scPc [data-sca=\"golpes\"]').click()")
    app.page.wait_for_timeout(300)
    assert not app.ev("$('dSc').open")
    assert app.ev("location.hash").startswith("#golpes")
    # comunicações abre o telemóvel
    app.ev("w2Go('base')")
    app.ev("document.querySelector('#scOv [data-sca=\"hot:com\"]').click()")
    assert "Sala de rádio" in app.ev("$('scPc').textContent")
    app.ev("document.querySelector('#scPc [data-sca=\"phone\"]').click()")
    assert app.ev("$('dPhone').open")
    app.ev("$('dPhone').close()")
    # descanso: o alvo dos dardos
    app.ev("w2Go('base')")
    app.ev("document.querySelector('#scOv [data-sca=\"hot:desc\"]').click()")
    app.ev("document.querySelector('#scPc [data-sca=\"dardo\"]').click()")
    assert app.ev("typeof ST.drd") == "number"
    # piso 2 em obras
    app.ev("document.querySelector('#scOv [data-sca=\"hot:piso2\"]').click()")
    assert "obras" in app.ev("$('scPc').textContent")
    app.ev("scClose()")
    assert app.errors == []


def test_base_antiga_continua_para_a_defesa(app):
    _abre(app)
    # o botão "Base antiga" abre a base de antes (canvas)
    app.ev("w2Go('base')")
    app.ev("document.querySelector('#scNav [data-sca=\"go:classic\"]').click()")
    app.page.wait_for_timeout(300)
    assert not app.ev("$('dSc').open")
    assert app.ev("W2.on") and app.ev("W2.S.k") == "base"
    app.ev("w2Close()")
    # com os Corvos a atacar, entrar na base vai direto à defesa de antes
    app.ev("ST.ba={t:Date.now(),end:Date.now()+3*36e5};w2Go('base')")
    app.page.wait_for_timeout(300)
    assert app.ev("W2.on") and app.ev("W2.S.alarm") is True
    app.ev("ST.ba=null;w2Close()")
    assert app.errors == []


def test_cartas_que_andam_pela_base(app):
    _abre(app)
    app.ev("SCFAST=0;cnt[D.find(c=>c.nm==='Tiago Fontes').i]=1;scOpen('gni')")
    i = app.ev("D.find(c=>c.nm==='Tiago Fontes').i")
    el = f"document.querySelector('#scOv .scnpc[data-sca=\"c:{i}\"]')"
    assert app.ev(f"!!{el}")
    p0 = app.ev(f"{el}.getAttribute('style')")
    app.page.wait_for_timeout(5500)
    assert app.ev(f"{el}.getAttribute('style')") != p0
    # tocar nele mostra a carta
    app.ev("SCFAST=1")
    app.ev(f"{el}.click()")
    assert "Tiago Fontes" in app.ev("$('scPc').textContent")
    app.ev("scClose()")
    assert app.errors == []


def test_cenarios_ajustam_se_ao_ecra(app):
    _abre(app)
    for w, h in [(375, 667), (390, 844), (768, 1024), (1280, 800)]:
        app.page.set_viewport_size({"width": w, "height": h})
        for k in ("gni", "fam", "fam-1"):
            app.ev(f"scOpen('{k}')")
            app.page.wait_for_timeout(120)
            x, y, bw, bh, iw, ih = app.ev("(()=>{const b=$('scSt').getBoundingClientRect();return [b.left,b.top,b.width,b.height,innerWidth,innerHeight]})()")
            ar = app.ev(f"scDefs()['{k}'].w/scDefs()['{k}'].h")
            assert abs(bw / bh - ar) < 0.02, (w, h, k)
            assert bw > 200 and y + bh <= ih + 1, (w, h, k)
            if k == "fam-1" and w < 900 and h > w:
                # imagem deitada num telemóvel de pé: maior do que o ecrã, arrasta-se para o lado e segue o boneco
                assert bw > iw
                assert app.ev("$('scW').scrollWidth > $('scW').clientWidth")
                a = app.ev("(()=>{const r=$('scAv').getBoundingClientRect();return r.left+r.width/2})()")
                assert 0 < a < iw, (w, h, a)
            else:
                assert x >= -1 and x + bw <= iw + 1, (w, h, k)
            app.ev("scClose()")
    app.page.set_viewport_size({"width": 390, "height": 844})
    assert app.errors == []


def test_todos_os_retratos_ligados_as_cartas(app):
    _abre(app)
    # cada static/img/c<N>.webp aparece na sua carta, mesmo nas cartas criadas no fim (Exército, cães)
    assert app.ev("rtList().filter(i=>!D[i]||D[i].lk.img!=='img/c'+i+'.webp')") == []
    assert app.ev("rtList().includes(664)")


def test_versao(app):
    _abre(app)
    assert app.ev("APPV") in ("16.11", "16.12", "16.13")
