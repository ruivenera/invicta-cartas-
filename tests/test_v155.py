"""Invicta 15.5: retratos, Alfacinhas, loja do negociante, duelos com ataque/defesa/esquiva, QG das gangues,
pessoal dos negócios, pontos de controlo, golpes que crescem, pacote que se rasga e boas-vindas legíveis."""

VET = {"st": {"v13": 1, "v12": 1, "dogs": 1, "kit": 1, "att": 20, "rep": 400}}


def test_alfacinhas_sao_dez_e_retratos_novos(app):
    app.open(VET)
    assert app.ev("D.filter(c=>c.f==='lx'&&!c.kind).length") == 10
    nomes = app.ev("D.filter(c=>c.lk&&c.lk.img&&!c.kind).map(c=>c.nm)")
    assert {"Vítor Corvo", "Hugo Byte", "Comendador Amável Pipa", "Coronel Brito"} <= set(nomes)
    # a carta usa o retrato e o ficheiro existe
    # 16.13: o Vítor Corvo foi refeito no estilo novo (img/c354.webp); o original continua servido como reserva
    assert "img/c354.webp" in app.ev("(()=>{const c=D.find(x=>x.nm==='Vítor Corvo');cnt[c.i]=1;return front(c)})()")
    assert app.ev("fetch('img/r-vitor.webp').then(r=>r.status)") == 200
    # as cartas desenhadas ganham o Porto ao fundo e os emblemas das gangues
    svg = app.ev("(()=>{const c=D.find(x=>x.nm==='Gordo Ferro'),s=c.lk.img;delete c.lk.img;const r=art(c);c.lk.img=s;return r})()")
    assert "M7 176Q40 112 74 176" in svg or "M0 176V140" in svg
    assert app.errors == []


def test_loja_do_negociante(app):
    app.open(VET)
    app.ev("euros=20000;const b=BIZ.find(c=>c.pl==='Ribeira');cnt[b.i]=1;biz[b.i]=Date.now();save()")
    k = app.ev("ngL().findIndex(N=>N.n==='Joaquim do Rabelo')")
    app.ev(f"ngOpen({k})")
    app.page.wait_for_timeout(200)
    assert app.ev("$('dNeg').open") is True
    txt = app.page.inner_text("#ngBox")
    assert "Joaquim do Rabelo" in txt and "Vender" in txt and "Melhorias" in txt
    # 16.13: o Joaquim tem a cena larga feita à mão; os outros continuam com o retrato atrás do balcão
    assert app.ev("document.querySelector('#ngBox .nghi').getAttribute('src')") == "img/ngh-joaquim.webp"
    # separadores
    for t in ("s", "m", "u"):
        app.page.click(f"[data-ngtab='{t}']")
    t0 = app.ev(f"ngTrust(ngL()[{k}])")
    app.page.click("[data-ngup='jd']")
    assert app.ev(f"ngTrust(ngL()[{k}])") == t0 + 1
    assert app.ev("euros") == 20000 - 1500
    # um negociante sem retrato feito à mão também aparece atrás do balcão
    k2 = app.ev("ngL().findIndex(N=>N.n==='Sr. Albano dos Penhores')")
    app.ev(f"ngS().t[{k2}]=1;ngOpen({k2})")
    assert app.ev("!!document.querySelector('#ngBox .ngpt svg')")
    assert app.errors == []


def test_duelo_ataque_defesa_e_esquiva(app):
    app.open(VET)
    app.ev(
        """D.filter(c=>!c.kind&&c.f!=='L').slice(0,8).forEach(c=>cnt[c.i]=1);
        const ids=D.filter(c=>!c.kind&&cnt[c.i]).slice(0,5).map(c=>c.i);const sd=D.find(c=>c.nm==='Sardinha Congelada');
        cnt[sd.i]=1;ids.forEach(i=>EQ[i]={gun:sd.i});dlS().c=ids;save();dlVs(null,true)"""
    )
    app.page.click("[data-dlgo]")
    app.page.click(".dlh:not(:disabled)")
    # a atacar: três tipos de ataque, sem a Condução
    assert app.ev("[...document.querySelectorAll('[data-dls]')].map(b=>b.dataset.dls)") == ["0", "1", "3"]
    app.page.click("[data-dls='1']")
    app.page.click("[data-dlrev]")
    # a arma aparece no ecrã quando se ataca com Força
    assert app.ev("!!document.querySelector('.dlfx .dlfxi.me')")
    assert "Sardinha" in app.page.inner_text(".dlfx")
    app.page.click("[data-dlnx]")
    # a defender: escolhe-se defender ou esquivar
    app.page.click(".dlh:not(:disabled)")
    assert app.ev("document.querySelectorAll('[data-dlr]').length") == 2
    # em empate ganha quem defende
    app.ev("DLM.my[DLM.cur.mine].st=[5,5,5,5];DLM.op[DLM.r].st=[5,5,5,5];DLM.otac='none'")
    app.page.click("[data-dlr='dodge']")
    app.page.click("[data-dlrev]")
    assert app.ev("DLM.cur.w") == "w"
    assert app.errors == []


def test_qg_das_gangues(app):
    app.open(VET)
    app.ev("D.filter(c=>!c.kind&&c.f!=='L'&&c.f!=='LL').slice(0,10).forEach(c=>cnt[c.i]=1);sujo=20000;save()")
    assert app.ev("qgKnown('LL')") is False
    app.ev("qgOpen('LL')")
    assert "Ainda não sabes onde fica" in app.page.inner_text("#qgBox")
    app.ev("gqS().w.LL=3;qgUI()")
    assert app.ev("qgKnown('LL')") is True
    # sabotar a câmara frigorífica devolve a adrenalina
    app.page.click("[data-qgsab='fri']")
    assert app.ev("sujo") == 20000 - app.ev("qgSabCost('LL')")
    app.page.click("[data-qggo]")
    assert app.ev("DLM.mode") == "qg" and app.ev("DLM.tr.adr") == 1
    assert app.ev("DLM.op.every(c=>D[c.i].f==='LL')")
    app.ev("DLM.ph='play';dlNewRound();DLM.sc=[3,2];dlEnd()")
    assert app.ev("qgS('LL').w") == 1 and app.ev("gqS().w.LL") == 0
    assert app.ev("qgCd('LL')>0")
    # no mapa aparece o QG
    app.ev("msSet('mapa')")
    app.page.wait_for_timeout(300)
    assert app.ev("document.querySelectorAll('#mk .qgm').length") >= 1
    assert app.errors == []


def test_pessoal_pontos_de_controlo_e_golpes_que_crescem(app):
    app.open(VET)
    # todos os negócios têm pessoal e as cartas do pessoal fazem render mais
    assert app.ev("BIZ.every(c=>bzStaff(c).length>0)")
    r = app.ev("(()=>{const c=BIZ.find(b=>bzStaff(b).length>=2);biz[c.i]=Date.now();const a=bInc(c);bzStaff(c).forEach(x=>cnt[x.i]=1);return [a,bInc(c)]})()")
    assert r[1] > r[0]
    # pontos de controlo: a torre do aeroporto
    p = app.ev("(()=>{const p=pcL().find(x=>x.k==='torre');const g=GO.find(x=>x.pl===p.z)||{pl:p.z};const a=pcB(g);pcStaff(p).forEach(x=>cnt[x.i]=1);return [pcOwn(p),pcB(g)-a]})()")
    assert p == [True, 5]
    # golpes: a cada 6 concluídos sobem de nível
    app.ev("ST.win=0;goScale.t=null;goScale()")
    base = app.ev("[GO[2].rw,GO[2].diff,GO[2].slots.length]")
    app.ev("ST.win=24;goScale()")
    novo = app.ev("[GO[2].rw,GO[2].diff,GO[2].slots.length]")
    assert novo[0] > base[0] and novo[1] == base[1] + 4 and novo[2] == base[2] + 2
    assert app.errors == []


def test_pacote_rasga_com_o_dedo_e_boas_vindas_legiveis(app):
    app.open()
    bg = app.ev("getComputedStyle(document.querySelector('.hbox.wbox')).backgroundImage")
    assert "radial-gradient" in bg
    assert "Invicta 11" not in app.ev("$('dWelcome').textContent")
    assert app.ev("getComputedStyle(document.body).userSelect") == "none"
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());useNormal()")
    app.page.wait_for_timeout(300)
    b = app.page.query_selector("#foil").bounding_box()
    y = b["y"] + b["height"] * 0.15
    app.page.mouse.move(b["x"] + 8, y)
    app.page.mouse.down()
    for k in range(1, 14):
        app.page.mouse.move(b["x"] + 8 + k * 20, y)
    app.page.mouse.up()
    app.page.wait_for_timeout(700)
    assert app.ev("document.querySelectorAll('#pack .f3').length") == 3
    assert app.errors == []


def test_base_nova(app):
    app.open(VET)
    app.ev("euros=50000;ST.win=5;BS.lv={cmd:1};save();ulScan()")
    app.page.evaluate("()=>{location.hash='mapa'}")
    app.page.wait_for_timeout(300)
    app.ev("msSet('base')")
    app.page.wait_for_timeout(300)
    txt = app.page.inner_text("#baseBox")
    assert "Base da Família Venera" in txt and "Próximo nível" in txt and "Requisitos de melhoria" in txt
    assert app.ev("document.querySelectorAll('.bs2r').length") == 7
    app.page.click("[data-bsroom='ars']")
    assert "Arsenal" in app.page.inner_text(".bs2d")
    app.page.click(".bs2up")
    assert app.ev("BS.lv.ars") == 1
    assert app.errors == []
