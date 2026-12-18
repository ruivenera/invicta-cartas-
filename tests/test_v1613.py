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
