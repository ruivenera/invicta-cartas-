"""A família: duas pessoas, cada uma no seu telemóvel, a trocar cartas pelo Worker."""


def sync(*apps):
    for a in apps:
        a.ev("famSync(true)")
        a.page.wait_for_function("()=>!window.__ev('FAMBUSY')", timeout=10000)


def familia(pessoa, fam_url):
    rui, bruno = pessoa(fam_url), pessoa(fam_url)
    for a in (rui, bruno):
        a.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());siSet('fam')")
    rui.page.fill("#famNm", "Rui")
    rui.page.click("[data-fcria]")
    rui.page.wait_for_function("()=>window.__ev('!!famLoad().code')")
    code = rui.ev("famLoad().code")
    bruno.page.fill("#famNm", "Bruno")
    bruno.page.fill("#famCod", code[:3] + "-" + code[3:])
    bruno.page.click("[data-fent]")
    bruno.page.wait_for_function("()=>window.__ev('!!famLoad().code')")
    return rui, bruno


def test_criar_familia_e_entrar(pessoa, fam_url):
    rui, bruno = familia(pessoa, fam_url)
    sync(rui)
    assert sorted(rui.ev("famLoad().st.ms.map(m=>m.nm)")) == ["Bruno", "Rui"]
    assert "Bruno" in rui.page.inner_text("#famBox")
    assert rui.errors == [] and bruno.errors == []


def test_troca_aceite_sem_duplicar_cartas(pessoa, fam_url):
    rui, bruno = familia(pessoa, fam_url)
    rui.ev("cnt[3]=3;delete cnt[10];save()")
    bruno.ev("cnt[10]=2;delete cnt[3];save()")
    sync(rui, bruno, rui)
    rui.ev("siSet('fam')")
    rui.page.click("[data-ftrade]")
    rui.page.click("[data-fgv='3']")
    rui.page.click("[data-fwn='10']")
    rui.page.click("[data-fsend]")
    rui.page.wait_for_function("()=>!window.__ev('$(\"dFam\").open')")
    # a carta fica guardada enquanto não há resposta
    assert rui.ev("cnt[3]") == 2
    sync(bruno)
    assert bruno.ev("famIn().length") == 1
    bruno.ev("siSet('fam')")
    bruno.page.click("[data-fok]")
    bruno.page.wait_for_function("()=>window.__ev('famIn().length===0')")
    assert bruno.ev("[cnt[3],cnt[10]]") == [1, 1]
    sync(rui)
    assert rui.ev("[cnt[3],cnt[10]]") == [2, 1]
    # sincronizar outra vez não volta a dar nem a tirar nada
    sync(rui, bruno, rui, bruno)
    assert rui.ev("[cnt[3],cnt[10]]") == [2, 1]
    assert bruno.ev("[cnt[3],cnt[10]]") == [1, 1]
    assert rui.errors == [] and bruno.errors == []


def test_prenda_recusada_volta(pessoa, fam_url):
    rui, bruno = familia(pessoa, fam_url)
    rui.ev("cnt[5]=2;save()")
    sync(rui, bruno, rui)
    rui.ev("TRD={to:famLoad().st.ms.find(m=>m.nm==='Bruno').pid,give:5,want:-1};famSend()")
    rui.page.wait_for_function("()=>window.__ev('cnt[5]===1&&Object.keys(famLoad().esc).length===1')")
    sync(bruno)
    bruno.ev("famAnswer(famIn()[0].tid,false)")
    bruno.page.wait_for_function("()=>window.__ev('famIn().length===0')")
    sync(rui)
    assert rui.ev("cnt[5]") == 2
    assert rui.ev("Object.keys(famLoad().esc).length") == 0
    assert bruno.ev("cnt[5]||0") == 0


def test_cartas_que_nao_se_trocam(pessoa, fam_url):
    rui = pessoa(fam_url)
    assert not rui.ev("famTradable(D.find(c=>c.f==='VG'))")
    assert not rui.ev("famTradable(D.find(c=>c.pass))")
    assert not rui.ev("famTradable(D.find(c=>c.kind==='sec'))")
    rui.ev("D.forEach(c=>cnt[c.i]=3)")
    assert rui.ev("famDup().every(i=>!D[i].hx&&D[i].kind!=='sec'&&D[i].kind!=='trof')")


def test_meta_da_semana_soma_a_familia(pessoa, fam_url):
    rui, bruno = familia(pessoa, fam_url)
    k = rui.ev("famGoal().k")
    need = rui.ev("famGoal().n")
    rui.ev(f"famWk()['{k}']={need // 2}")
    bruno.ev(f"famWk()['{k}']={need - need // 2}")
    sync(bruno, rui)
    g = rui.ev("famGoal()")
    assert g["ok"] and not g["got"]
    antes = rui.ev("PB.g")
    rui.ev("famClaim()")
    assert rui.ev("PB.g") == antes + 1
    rui.ev("famClaim()")
    assert rui.ev("PB.g") == antes + 1


def test_ecra_da_familia_sem_familia(app):
    app.open()
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());siSet('fam')")
    assert "Criar a família" in app.page.inner_text("#famBox")
    assert app.errors == []
