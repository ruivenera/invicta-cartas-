"""Temporada 1 · O Tesouro da Invicta (7 dez 2026 a 6 jun 2027): passe, capítulos, investimento e Grande Golpe."""
import datetime

NOVO = {"st": {"v13": 1, "v12": 1, "dogs": 1}}


def em(app, *data):
    app.page.clock.set_fixed_time(datetime.datetime(*data))
    return app


def test_capitulos_saem_um_por_mes(app):
    em(app, 2026, 12, 7, 10).open(NOVO)
    assert app.ev("t1On()") and app.ev("capNow()") == 1
    assert app.ev("D.filter(c=>c.t1&&c.cap).length") == 24
    assert app.ev("D.filter(c=>c.pass).length") == 6
    # nunca sai de um pacote uma carta de um capítulo por sair nem uma carta do passe
    caps = app.ev(
        """(()=>{const s=new Set();let bad=0;for(let k=0;k<20000;k++){const c=draw(k%3===0);
        if(c.hx||!relOk(c))bad++;if(c.cap)s.add(c.cap)}return [bad,[...s]]})()"""
    )
    assert caps == [0, [1]]
    # a carta por sair aparece como mistério na coleção
    assert app.ev("front(D.find(c=>c.cap===2)).includes('t1m')")
    assert app.ev("!front(D.find(c=>c.cap===1)).includes('t1m')")
    assert app.errors == []


def test_passe_sobe_de_nivel_e_entrega_premios(app):
    em(app, 2026, 12, 8, 10).open(NOVO)
    app.ev("PB.n=0;PB.g=0;euros=1000;PO=0")
    app.ev("sxAdd(sxTot(10),'teste')")
    assert app.ev("sxLv()") == 10
    # 1,6: 1 pacote · 4,9: 2 pacotes · 5: dourado · 2,7: euros · 3,8: pó · 10: carta do passe
    assert app.ev("[PB.n,PB.g,euros,PO]") == [6, 1, 1000 + 4000 + 6500, 80 + 130]
    assert app.ev("cnt[D.find(c=>c.plv===10).i]") == 1
    # o nível 60 é o máximo e os cosméticos abrem nos níveis 25 e 45
    app.ev("sxAdd(sxTot(80),'teste')")
    assert app.ev("sxLv()") == 60
    assert app.ev("D.filter(c=>c.pass).every(c=>cnt[c.i])")
    assert app.ev("cosOk('bk','t1') && cosOk('fr','t1')")
    assert app.errors == []


def test_xp_dos_pacotes_e_da_rotina(app):
    em(app, 2026, 12, 9, 10).open(NOVO)
    antes = app.ev("ST.sx.xp||0")
    app.ev("PB.n=1;useNormal()")
    assert app.ev("ST.sx.xp") - antes >= 10
    assert app.errors == []


def test_investimento_custa_mais_e_tem_limite_diario(app):
    em(app, 2026, 12, 10, 10).open(NOVO)
    app.ev("euros=1e7")
    custos = []
    for _ in range(4):
        custos.append(app.ev("t1InvCost()"))
        app.ev("t1Invest()")
    assert app.ev("ST.sx.inv") == 3
    assert custos[0] == 25000 and custos[1] > custos[0] and custos[2] > custos[1]
    assert app.ev("euros") == 1e7 - sum(custos[:3])
    assert app.ev("ST.sx.xp") == 750
    assert app.errors == []


def test_grande_golpe_so_no_ultimo_mes_com_nivel_40(app):
    em(app, 2027, 2, 1, 10).open(NOVO)
    app.ev("sxAdd(sxTot(45),'teste')")
    assert not app.ev("ggOpen()")
    em(app, 2027, 5, 10, 10).open(wait=800)
    assert app.ev("ggOpen() && sxLv()>=45")
    app.ev("ggStart()")
    assert app.ev("$('dMg').open")
    # as cinco fases abrem sem erros
    for k in range(5):
        app.ev(f"ggRound({{i:{k},ok:[true,true,true,true].slice(0,{k})}})")
        app.page.wait_for_timeout(150)
    app.ev("ggEnd({i:5,ok:[true,false,true,true,true]})")
    assert app.ev("cnt[ggCard().i]") == 1
    assert app.ev("ggLeft()") == 0
    assert app.errors == []


def test_fim_da_temporada_mostra_resumo(app):
    em(app, 2027, 6, 8, 10).open(NOVO)
    assert not app.ev("t1On()") and app.ev("t1Over()")
    assert app.ev("sxAdd(500,'x')") == 0
    app.ev("t1Open()")
    assert "resumo" in app.page.inner_text("#t1Dlg")
    assert app.errors == []
