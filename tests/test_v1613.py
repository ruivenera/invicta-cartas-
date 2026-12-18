"""Invicta 16.13: os 13 retratos originais refeitos no estilo novo substituem os antigos, carta a carta."""

ORIG = {"Comendador Amável Pipa": "cp-amavel", "Mestre Teotónio do Rabelo": "cp-teotonio", "Bruto do Cais": "ll-bruto",
        "Pipas": "r-pipas", "Vítor Corvo": "r-vitor", "Sandra Navalha": "r-sandra", "Coronel Brito": "l-brito",
        "Brás Cardoso": "l-bras", "Sargento Cardoso": "l-cardoso", "Vítor Teles": "l-teles", "Hugo Byte": "l-byte"}


def test_originais_refeitos_usam_o_retrato_novo(app):
    app.open()
    novos = set(app.ev("rtList()"))
    for nome, f in ORIG.items():
        i, img = app.ev(f"(()=>{{const c=D.find(x=>x.nm==={nome!r}&&!x.kind);return [c.i,c.lk.img]}})()")
        assert img == (f"img/c{i}.webp" if i in novos else f"img/{f}.webp"), nome
    # as 11 cartas originais já foram todas refeitas
    for nome in ORIG:
        assert app.ev(f"D.find(x=>x.nm==={nome!r}&&!x.kind).lk.img").startswith("img/c")
    assert app.ev("fetch('img/c616.webp').then(r=>r.status)") == 200
    # os negociantes mantêm o nome do ficheiro (a imagem é a nova)
    assert app.ev("ngImg({n:'Joaquim do Rabelo'})") == "img/ng-joaquim.webp"
    assert app.ev("fetch('img/ng-ermelinda.webp').then(r=>r.status)") == 200
    assert app.errors == []


def _joaquim(app):
    app.open()
    app.ev("euros=20000;const b=BIZ.find(c=>c.pl==='Ribeira');cnt[b.i]=1;biz[b.i]=Date.now();save()")
    return app.ev("ngL().findIndex(N=>N.n==='Joaquim do Rabelo')")


def test_loja_do_negociante_mais_elaborada(app):
    k = _joaquim(app)
    app.ev(f"ngOpen({k})")
    app.page.wait_for_timeout(200)
    # cena larga com a placa (nome, zona e frase), confiança com louros, títulos e linhas com desenho por trás
    assert app.ev("document.querySelector('#ngBox .nghero .nghi').getAttribute('src')") == "img/ngh-joaquim.webp"
    assert app.ev("document.querySelector('#ngBox .ngplate q').textContent.length") > 10
    assert "Joaquim do Rabelo" in app.ev("document.querySelector('#ngBox .ngpn b').textContent")
    assert app.ev("document.querySelectorAll('#ngBox .ngtr .ngla svg').length") == 2
    assert app.ev("document.querySelectorAll('#ngBox .ngr .ngwm').length") >= 3
    assert app.ev("!!document.querySelector('#ngBox .ngr.lo')")
    # a imagem carrega e a cena está dentro da zona que faz scroll
    app.page.wait_for_function("document.querySelector('#ngBox .nghi').naturalWidth>0")
    assert app.ev("!!document.querySelector('#ngBox .ngbd .nghero')")
    # os separadores continuam todos a funcionar
    for t in ("s", "m", "u", "v"):
        app.page.click(f"[data-ngtab='{t}']")
        assert app.ev("!!document.querySelector('#ngBox .nghero')")
    # um negociante sem cena larga fica com o retrato atrás do balcão e a mesma placa
    k2 = app.ev("ngL().findIndex(N=>N.n==='Dona Ermelinda da Lota')")
    app.ev(f"ngS().t[{k2}]=1;ngOpen({k2})")
    assert app.ev("document.querySelector('#ngBox .ngpt img').getAttribute('src')") == "img/ng-ermelinda.webp"
    assert app.ev("!!document.querySelector('#ngBox .ngplate q')")
    assert app.errors == []


def test_espaco_do_negociante_com_a_imagem_dele(app):
    k = _joaquim(app)
    app.ev(f"w2Open('neg',{k},'fica')")
    app.page.wait_for_function("W2&&W2.S&&W2.S.skin&&W2.S.skin.complete&&W2.S.skin.naturalWidth>0")
    app.page.wait_for_timeout(300)
    # a imagem é o fundo; só ficam tu e o negociante (pintado na imagem, mas tocável)
    assert app.ev("W2.S.skin.getAttribute('src')") == "img/ngs-joaquim.webp"
    assert app.ev("w2SkinOk(W2.S)") is True
    assert app.ev("W2.S.ch.length") == 2 and app.ev("W2.S.ch.includes(W2.S.ngCh)")
    assert app.ev("W2.S.cliN") == 0
    # o mesmo tamanho e as mesmas zonas de tocar de sempre
    assert app.ev("[W2.S.LW,W2.S.LH]") == [340, 468]
    for z in ("balanca", "precos", "tras", "van"):
        assert app.ev(f"!!W2.S.objs.find(o=>o.id==='{z}')"), z
    # tocar no negociante: vai lá e ele fala
    app.ev("w2Pick(W2.S.ngCh)")
    app.page.wait_for_function("!!W2.S.ngCh.bub", timeout=8000)
    # a balança abre a loja dele no separador de vender
    app.ev("w2Act(W2.S.objs.find(o=>o.id==='balanca'))")
    app.page.wait_for_timeout(200)
    assert app.ev("$('dNeg').open") is True and app.ev("NGP.tab") == "v"
    app.ev("$('dNeg').close()")
    # os outros negociantes continuam com a loja desenhada como antes
    k2 = app.ev("ngL().findIndex(N=>N.n==='Dona Ermelinda da Lota')")
    app.ev(f"ngS().t[{k2}]=1;w2Open('neg',{k2},'fica')")
    app.page.wait_for_timeout(300)
    assert app.ev("!W2.S.skin") and app.ev("W2.S.ch.length") > 2
    assert app.errors == []
