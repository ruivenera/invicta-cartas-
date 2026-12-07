"""Avisos no telemóvel: a agenda que o telemóvel manda e os avisos das trocas."""
import json
import urllib.request

from test_familia import familia, sync

SUB = "{endpoint:'https://web.push.apple.com/'+'x'.repeat(30)+'%s',keys:{p256dh:'B'+'A'.repeat(86),auth:'C'.repeat(22)}}"


def test_agenda_dos_avisos(app):
    app.open({"st": {"v13": 1, "v12": 1, "dogs": 1, "v134": 1}, "b": {}})
    ev = app.ev("avEvents()")
    ks = {e["k"] for e in ev}
    assert "rot" in ks and "temp" in ks
    # nada entre as 23h e as 9h
    horas = app.ev("avEvents().map(e=>new Date(e.t).getHours())")
    assert all(9 <= h < 23 for h in horas)
    # as categorias desligadas não vão para o servidor
    app.ev("avLoad().off=['rot']")
    assert all(e["k"] != "rot" for e in app.ev("avEvents()"))
    assert app.ev("avQuiet(new Date(2027,0,5,3,0).getTime())") == app.ev("new Date(2027,0,5,9,0).getTime()")
    assert app.ev("avQuiet(new Date(2027,0,5,23,30).getTime())") == app.ev("new Date(2027,0,6,9,0).getTime()")
    assert app.errors == []


def test_definicoes_mostram_o_botao_dos_avisos(app):
    app.open()
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());siSet('cfg')")
    assert app.page.locator("[data-avbox] .avbox").count() >= 1
    assert app.errors == []


def test_aviso_de_troca_chega_a_quem_recebe(pessoa, fam_url):
    rui, bruno = familia(pessoa, fam_url)
    for a, n in ((rui, "r"), (bruno, "b")):
        # o Chromium sem ecrã recusa notificações: finge a autorização do iPhone
        a.ev("Object.defineProperty(Notification,'permission',{get:()=>'granted',configurable:true});Notification.requestPermission=async()=>'granted'")
        a.ev(f"avSub=async()=>({{toJSON:()=>({SUB % n})}});avEnable()")
        a.page.wait_for_function("()=>window.__ev('avLoad().on===1&&!!avLoad().st')", timeout=10000)
    sync(bruno, rui)
    rui.ev("cnt[5]=2;save()")
    sync(rui)
    rui.ev("TRD={to:famLoad().st.ms.find(m=>m.nm==='Bruno').pid,give:5,want:-1};famSend()")
    rui.page.wait_for_function("()=>window.__ev('cnt[5]===1')")
    url = fam_url.replace("test.html", "__avisos")
    sent = json.loads(urllib.request.urlopen(url).read())
    msg = [s for s in sent if "prenda" in s["t"]]
    assert msg and msg[-1]["endpoint"].endswith("b")
    assert rui.errors == [] and bruno.errors == []
