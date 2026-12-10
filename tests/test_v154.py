"""Invicta 15.4: começo do zero, prémios espaçados, loja por raridade, rivais à vez, mapa com ❓ e perfis da família."""
import datetime

from test_familia import familia, sync

VET = {"st": {"v13": 1, "v12": 1, "dogs": 1, "kit": 1, "att": 20, "rep": 400}}


def test_comeco_so_com_tres_pacotes_e_premios_espacados(app):
    # o mesmo dia em que a app já abriu (a primeira abertura grava o dia em que se começou)
    app.page.clock.set_fixed_time(datetime.datetime.now().replace(hour=12, minute=0, second=0, microsecond=0))
    app.open()
    # sem cartas oferecidas: nem a Sónia, nem o Pituco, nem o Rolly
    assert app.ev("['Sónia Soares','Pituco','Rolly'].filter(n=>{const c=D.find(x=>x.nm===n);return c&&cnt[c.i]}).length") == 0
    assert app.ev("[ST.sp,PB.n,PB.g||0,Object.keys(biz).length]") == [3, 3, 0, 0]
    for _ in range(3):
        app.ev("useNormal();if($('dPack').open)$('dPack').close();0")
    # sai sempre uma pessoa e um equipamento
    assert app.ev("D.some(c=>cnt[c.i]&&!c.kind&&c.f!=='L')") and app.ev("D.some(c=>cnt[c.i]&&c.kind==='gear')")
    # no dia em que se começa não há prémio diário
    assert app.ev("dyFirst()") is True
    assert app.ev("$('dayBtn').disabled") is True
    # no dia seguinte: 1 Pacote Dourado; depois o pacote grátis só de 3 em 3 dias
    app.ev("ST.ini=Date.now()-864e5;daily();if($('dPack').open)$('dPack').close();0")
    assert app.ev("[ST.g1,DY.p===today(),dyPackLeft()]") == [1, True, 3]
    n = app.ev("packs")
    app.ev("DY.d=yest();daily();0")
    assert app.ev("packs") == n
    app.ev("DY.d=yest();const d=new Date();d.setDate(d.getDate()-3);DY.p=dkey(d);daily();if($('dPack').open)$('dPack').close();0")
    assert app.ev("packs") == n + 1
    assert app.errors == []


def test_primeiro_negocio_sai_de_graca_e_abre_as_caves(app):
    app.open()
    assert app.ev("ulDef().cave.ok()") is False
    app.ev("const b=BIZ.find(c=>!c.bz.req&&!gqOwner(c));cnt[b.i]=1;ach();0")
    assert app.ev("Object.keys(biz).length") == 1 and app.ev("ST.fb") == 1
    assert app.ev("ulDef().cave.ok()") is True
    # o segundo já se paga
    app.ev("const b=BIZ.filter(c=>!c.bz.req&&!gqOwner(c))[1];cnt[b.i]=1;ach();0")
    assert app.ev("Object.keys(biz).length") == 1
    assert app.errors == []


def test_rotina_da_um_pacote_por_atividade(app):
    app.open(VET)
    assert app.ev("ACT_MAX") == 1


def test_loja_tem_uma_carta_de_cada_raridade(app):
    for dia in (9, 10, 11, 12):
        app.page.clock.set_fixed_time(datetime.datetime(2026, 12, dia, 12, 0))
        app.open(VET)
        r = app.ev("offers().map(c=>[c.r,c.f,!!c.holo,!!(c.hx||c.ed||c.t1||c.pass)])")
        assert [x[0] for x in r] == ["Comum", "Rara", "Épica", "Lendária"], r
        assert all(x[1] != "V" and not x[2] and not x[3] for x in r), r
    assert app.ev("[MNP.Comum,MNP.Rara,MNP['Épica'],MNP['Lendária']]") == [600, 1800, 4800, 14000]


def test_rivais_revezam_se(app):
    app.open(VET)
    app.ev("const b=BIZ.find(c=>!c.bz.req&&!gqOwner(c));cnt[b.i]=1;biz[b.i]=Date.now();save()")
    gs = []
    for _ in range(3):
        app.ev("RV.a=null;RV.wdone=0;rvStart();0")
        gs.append(app.ev("RV.a&&RV.a.g"))
    assert gs == ["R", "LL", "CP"]
    # a defesa do negócio joga contra a gangue que está a atacar
    app.ev("D.filter(c=>!c.kind&&c.f!=='L'&&!['R','CP','LL'].includes(c.f)).slice(0,6).forEach(c=>cnt[c.i]=1);dfStart('biz')")
    assert app.ev("DLM.o.nm") == "A Confraria das Pipas"
    assert app.ev("DLM.op.every(c=>D[c.i].f==='CP')")
    assert app.errors == []


def test_mapa_esconde_o_que_nao_descobriste(app):
    app.open(VET)
    app.ev("msSet('mapa')")
    app.page.wait_for_timeout(300)
    # nenhum negócio sem carta aparece, a não ser os das gangues
    r = app.ev("(()=>{const ids=[...document.querySelectorAll('#mk [data-b]')].map(x=>+x.dataset.b);return ids.filter(i=>!cnt[i]&&!biz[i]&&!gqOwner(D[i])).length})()")
    assert r == 0
    # golpes bloqueados com ❓
    assert "❓" in app.ev("$('mk').innerHTML")
    # zonas das gangues com círculo fixo
    assert app.ev("document.querySelectorAll('#mk circle.gqz').length") >= 3
    assert app.errors == []


def test_velha_guarda_so_para_assaltantes_e_sem_pai_mae_no_papel(app):
    app.open({"st": {"v13": 1, "v12": 1, "dogs": 1, "kit": 1, "rep": 0}})
    assert app.ev("rank()") < 2
    # mesmo com a prova feita, só entra quem já é Assaltante
    assert app.ev("(()=>{vgProg=()=>[9,1];return VGM.every(m=>!vgReady(m.nm))})()")
    papeis = app.ev("D.filter(c=>/^Velha Guarda/.test(c.role||'')).map(c=>c.role)")
    assert len(papeis) == 6
    assert not any(("pai" in p.lower() or "mãe" in p.lower() or "brasil" in p.lower()) for p in papeis)
    assert "Brasil" in app.ev("D.find(c=>c.nm.startsWith('Alessandra')).bio")


def test_equipas_ate_8_e_cartaz_com_a_ultima_equipa(app):
    app.open(VET)
    ids = app.ev("D.filter(c=>!c.kind&&c.f!=='L'&&c.f!=='S').slice(0,8).map(c=>c.i)")
    app.ev(f"{ids}.forEach(i=>cnt[i]=1);ST.lt={ids[:3]};save();ficha();0")
    assert app.ev("document.querySelectorAll('.poster .pp > div').length") == 3
    assert app.ev("D[%d].nm" % ids[0]) in app.ev("document.querySelector('.poster .nm').textContent")
    assert app.ev("RANKS.length") >= 11
    assert app.ev("F.V.n") == "A Família Venera" and app.ev("F.brand.n") == "Negócios"
    assert "Os teus golpes na Invicta" in app.ev("document.body.innerHTML")
    assert "Dupla Venera" not in app.ev("document.querySelector('[data-view=golpes] h2').textContent")
    assert app.errors == []


def test_perfil_da_familia_com_mensagem(pessoa, fam_url):
    rui, bruno = familia(pessoa, fam_url)
    bruno.ev("cnt[3]=2;cnt[10]=1;save()")
    sync(bruno, rui)
    rui.ev("siSet('fam')")
    bid = bruno.ev("famLoad().pid")
    rui.page.click(f"[data-fprf='{bid}']")
    rui.page.wait_for_function("()=>window.__ev('$(\"dFam\").open')")
    txt = rui.page.inner_text("#famDlg")
    assert "Bruno" in txt and "/" in txt and "Mensagens" in txt
    rui.page.fill("#fpTx", "Trocas a carta 10?")
    rui.page.click("[data-fpsend]")
    rui.page.wait_for_function("()=>window.__ev('(famLoad().st.dm||[]).length===1')")
    sync(bruno)
    assert bruno.ev("famLoad().st.dm[0].tx") == "Trocas a carta 10?"
    # propor troca a partir do perfil abre o ecrã de trocas para essa pessoa
    rui.ev("cnt[5]=3;save()")
    rui.page.click(f"[data-fptrd='{bid}']")
    assert rui.ev("TRD&&TRD.to") == bid
    assert rui.errors == [] and bruno.errors == []
