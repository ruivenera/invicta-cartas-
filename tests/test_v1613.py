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
    # os três primeiros já foram refeitos
    for nome in ("Comendador Amável Pipa", "Mestre Teotónio do Rabelo", "Bruto do Cais"):
        assert app.ev(f"D.find(x=>x.nm==={nome!r}&&!x.kind).lk.img").startswith("img/c")
    assert app.ev("fetch('img/c616.webp').then(r=>r.status)") == 200
    assert app.errors == []
