"""Duelos da família e mural."""
import datetime

from test_familia import familia, sync


def em(a, *data):
    a.page.clock.set_fixed_time(datetime.datetime(*data))


def jogar(a):
    a.page.click("[data-dlgo]")
    for _ in range(5):
        a.page.click(".dlh:not(:disabled)")
        if a.ev("DLM.cur.stat==null"):
            a.page.click("[data-dls='1']")
        elif a.ev("DLM.cur.resp==null"):
            # quando atacam, responde-se a defender (15.5)
            a.page.click("[data-dlr='def']")
        a.page.click("[data-dlrev]")
        a.page.click("[data-dlnx]")


def test_duelos_so_abrem_a_14_de_dezembro(app):
    em(app, 2026, 12, 10, 12)
    app.open({"st": {"v13": 1, "v12": 1, "dogs": 1}})
    assert not app.ev("dlOpen()")
    em(app, 2026, 12, 14, 9)
    app.open(wait=600)
    assert app.ev("dlOpen()") and app.ev("dlJor()") == 1
    em(app, 2026, 12, 22, 9)
    app.open(wait=600)
    assert app.ev("dlJor()") == 2


def test_equipa_respeita_o_orcamento(app):
    app.open({"st": {"v13": 1, "v12": 1, "dogs": 1}})
    app.ev("D.forEach(c=>{if(!c.kind)cnt[c.i]=1})")
    t = app.ev("dlAuto()")
    assert len(t) == 5
    assert app.ev(f"{t}.reduce((a,i)=>a+dlCost(D[i]),0)") <= 14
    assert app.ev("dlSnap().c.length") == 5


def test_treino_e_duelo_a_serio(pessoa, fam_url):
    rui, bruno = familia(pessoa, fam_url)
    for a in (rui, bruno):
        em(a, 2026, 12, 15, 20)
        a.page.reload()
        a.page.wait_for_function("()=>typeof window.__ev==='function'")
        a.page.wait_for_timeout(600)
        a.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());D.forEach(c=>{if(!c.kind&&c.i%2)cnt[c.i]=1});save()")
    sync(bruno, rui, bruno, rui)
    # treino contra a Velha Guarda, sem prémios
    rui.ev("dlVs(null,true)")
    jogar(rui)
    assert rui.ev("DLM.ph") == "end"
    assert rui.ev("!dlS().pend")
    rui.ev("$('dDuel').close()")
    # duelo a sério
    xp0 = rui.ev("ST.sx.xp||0")
    rui.ev("dlVs(famLoad().st.ms.find(m=>m.nm==='Bruno').pid,false)")
    jogar(rui)
    rui.page.wait_for_function("()=>window.__ev('famLoad().st.dl.length===1')")
    assert rui.ev("ST.sx.xp") > xp0
    # só uma vez por semana
    rui.ev("$('dDuel').close();dlVs(famLoad().st.ms.find(m=>m.nm==='Bruno').pid,false)")
    assert not rui.ev("$('dDuel').open")
    sync(bruno)
    assert bruno.ev("Object.keys(dlS().seen).length") == 1
    assert "duelo" in bruno.ev("famLoad().st.mu[0].tx")
    assert rui.errors == [] and bruno.errors == []


def test_fechar_a_meio_conta_como_derrota(pessoa, fam_url):
    rui, bruno = familia(pessoa, fam_url)
    for a in (rui, bruno):
        em(a, 2026, 12, 16, 20)
        a.page.reload()
        a.page.wait_for_function("()=>typeof window.__ev==='function'")
        a.page.wait_for_timeout(600)
        a.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());D.forEach(c=>{if(!c.kind&&c.i%3)cnt[c.i]=1});save()")
    sync(bruno, rui, bruno, rui)
    rui.ev("dlVs(famLoad().st.ms.find(m=>m.nm==='Bruno').pid,false)")
    rui.page.click("[data-dlgo]")
    rui.ev("$('dDuel').close()")
    rui.page.wait_for_function("()=>window.__ev('famLoad().st.dl.length===1')")
    assert rui.ev("famLoad().st.dl[0].sc") == [0, 5]


def test_mural_com_reacoes(pessoa, fam_url):
    rui, bruno = familia(pessoa, fam_url)
    rui.ev("siSet('fam')")
    rui.page.fill("#muTx", "Olá família!")
    rui.page.click("[data-musend]")
    rui.page.wait_for_function("()=>window.__ev('famLoad().st.mu[0].tx===\"Olá família!\"')")
    bruno.ev("siSet('hoje')")
    sync(bruno)
    assert bruno.ev("muNew()") >= 1
    bruno.ev("siSet('fam')")
    bruno.page.click("[data-mure][data-r='🔥']")
    bruno.page.wait_for_function("()=>window.__ev('(famLoad().st.mu[0].re[\"🔥\"]||[]).length===1')")
    assert bruno.ev("muNew()") == 0
    # as cartas raras aparecem sozinhas no mural
    rui.ev("famMuCards([D.find(c=>c.r==='Lendária')],[true],[false]);famSync(true)")
    rui.page.wait_for_function("()=>window.__ev('famLoad().st.mu[0].k===\"carta\"')")


def test_negocios_novos_no_mapa(app):
    app.open({"st": {"v13": 1, "v12": 1, "dogs": 1}})
    nomes = ["Café Guaraná", "Casa da Músika", "Caves Calém-te", "O Gavetão", "Hard Clube"]
    assert app.ev(f"{nomes}.every(n=>BIZ.some(c=>c.nm===n&&c.bz&&c.bz.price>0))")
    # nenhum negócio novo em cima de outro no mapa
    perto = app.ev("BIZ.filter(c=>c.bz.bi>50).flatMap(a=>BIZ.filter(b=>b!==a&&Math.hypot(a.bz.x-b.bz.x,a.bz.y-b.bz.y)<22).map(b=>a.nm+'/'+b.nm))")
    assert perto == []
