"""Invicta 15.2: gangues do Porto (Corvos, Confraria das Pipas e Lobos da Lota): cartas, negócios, carrinhas e ataques."""
import datetime

NOVO = {"st": {"v13": 1, "v12": 1, "dogs": 1, "att": 12, "win": 8}}
PREP = """(()=>{D.forEach((c,i)=>{if(i%2===0)cnt[c.i]=1});euros=200000;sujo=5000;
const b=BIZ.find(c=>c.pl==='Boavista');biz[b.i]=Date.now()-3*36e5;cnt[b.i]=1;save();ulScan();
document.querySelectorAll('dialog[open]').forEach(d=>d.close());return b.i})()"""


def jogar(app, n, stat="0"):
    app.page.click("[data-dlgo]")
    for _ in range(n):
        app.page.click(".dlh:not(:disabled)")
        if app.ev("DLM.cur.stat==null"):
            app.page.click(f"[data-dls='{stat}']")
        elif app.ev("DLM.cur.resp==null"):
            # quando atacam, responde-se a defender (15.5)
            app.page.click("[data-dlr='def']")
        app.page.click("[data-dlrev]")
        app.page.click("[data-dlnx]")


def test_tres_gangues_com_dez_cartas(app):
    app.open(NOVO)
    for k in ("R", "CP", "LL"):
        m = app.ev(f"gqMembers('{k}').map(c=>c.r)")
        assert len(m) == 10, k
        assert "Lendária" in m
    # cada gangue manda em zonas com negócios e operações nas caves
    for k in ("R", "CP", "LL"):
        assert app.ev(f"gqBiz(gqOf('{k}')).length") >= 5
        assert app.ev(f"(G=>gqBiz(G).filter(c=>gqOp(G,c)).length)(gqOf('{k}'))") >= 3
    # comprar um negócio tira-o à gangue
    i = app.ev("gqBiz(gqOf('CP'))[0].i")
    app.ev(f"biz[{i}]=Date.now()")
    assert app.ev(f"gqOwner(D[{i}])") is None


def test_emboscar_uma_carrinha(app):
    # a esta hora há carrinhas das três gangues na rua
    app.page.clock.set_fixed_time(datetime.datetime(2026, 12, 8, 13, 40))
    app.open(NOVO)
    app.ev(PREP)
    vs = app.ev("gqVans().map(v=>v.id)")
    assert len(vs) >= 1
    s0 = app.ev("sujo")
    app.ev(f"dfStart('gv','{vs[0]}')")
    assert app.ev("DLM.n") == 3
    app.ev("DLM.my.forEach(x=>x.st=x.st.map(()=>20))")
    jogar(app, 3)
    assert app.ev("DLM.endH") == "Carrinha apanhada!"
    assert app.ev("sujo") > s0
    assert vs[0] not in app.ev("gqVans().map(v=>v.id)")
    # aparece no mapa enquanto anda na rua
    app.ev("location.hash='mapa'")
    app.page.wait_for_timeout(200)
    app.ev("msSet('mapa')")
    app.page.wait_for_timeout(300)
    assert app.ev("document.querySelectorAll('#mk .gqv').length") == len(vs) - 1
    # cada zona de gangue tem um círculo fixo da cor dela
    assert app.ev("document.querySelectorAll('#mk circle.gqz').length") == app.ev("gqL().reduce((a,G)=>a+G.z.filter(z=>Z.some(x=>x[0]===z)).length,0)")
    assert app.errors == []


def test_assaltar_negocio_e_cave(app):
    app.open(NOVO)
    app.ev(PREP)
    G = app.ev("(G=>{const c=gqBiz(G).find(c=>gqOp(G,c));return c.i})(gqOf('LL'))")
    app.ev("GSUB='rivais';location.hash='golpes'")
    app.page.wait_for_timeout(200)
    app.ev("gsSet('rivais');gqS().sel='LL';gqUI()")
    app.page.wait_for_timeout(200)
    app.page.click(f"[data-gqb='{G}']")
    assert app.ev("DLM.mode") == "gb" and app.ev("DLM.n") == 3
    app.ev("DLM.my.forEach(x=>x.st=x.st.map(()=>20))")
    s0 = app.ev("sujo")
    jogar(app, 3)
    assert app.ev("sujo") > s0
    assert app.ev(f"gqCd('b{G}')") > 0
    app.ev("$('dDuel').close()")
    # a cave tem 5 rounds
    app.ev(f"dfStart('gc',{G})")
    assert app.ev("DLM.n") == 5
    app.ev("DLM.my.forEach(x=>x.st=x.st.map(()=>20))")
    jogar(app, 5)
    assert app.ev(f"gqCd('c{G}')") > 0
    assert app.ev("gqS().w.LL") == 2
    # o negócio fica em alerta: não dá para repetir já
    app.ev("$('dDuel').close()")
    app.ev(f"dfStart('gb',{G})")
    assert not app.ev("$('dDuel').open")
    assert app.errors == []


def test_quatro_ataques_por_dia_e_vinganca(app):
    app.open(NOVO)
    app.ev(PREP)
    bs = app.ev("(G=>gqBiz(G).slice(0,5).map(c=>c.i))(gqOf('CP'))")
    for b in bs[:4]:
        app.ev(f"dfStart('gb',{b})")
        app.ev("DLM.my.forEach(x=>x.st=x.st.map(()=>20))")
        jogar(app, 3)
        app.ev("$('dDuel').close()")
    assert app.ev("gqLeft()") == 0
    app.ev(f"dfStart('gb',{bs[4]})")
    assert not app.ev("$('dDuel').open")
    # três vitórias deixam a Confraria furiosa: vingança marcada
    ra = app.ev("gqS().ra")
    assert ra and ra["g"] == "CP"
    app.ev("gqS().ra.at=Date.now()-1;gqTick()")
    assert app.ev("gqS().ra.on")
    assert app.ev("nowList()[0].t").startswith("Defender o ")
    app.ev("dfStart('gr')")
    assert app.ev("DLM.def") is True
    app.ev("DLM.my.forEach(x=>x.st=x.st.map(()=>20))")
    jogar(app, 3)
    assert app.ev("gqS().ra") is None
    assert app.errors == []


def test_corvos_com_dez_cartas_na_defesa(app):
    app.open(NOVO)
    app.ev(PREP)
    app.ev("RV.lv=5")
    nms = app.ev("dfFoes(5,0,'R',true).map(x=>x.nm)")
    assert "Vítor Corvo" in nms
    fr = app.ev("RV.lv=1;dfFoes(3,0,'R').map(x=>x.r)")
    assert "Lendária" not in fr
