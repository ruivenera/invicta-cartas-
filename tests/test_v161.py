"""Invicta 16.1: lojas dos negociantes em 2D, prémio diário com calendário e série protegida,
lista de desejos (também no perfil da família), pacotes com a melhor carta no fim e trocar de negócio nas salas."""

SET = """(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());ST.v13=1;ST.v12=1;ST.kit=1;ST.att=30;ST.win=10;euros=50000;sujo=20000;
D.filter(c=>!c.kind).slice(0,200).forEach(c=>cnt[c.i]=1);
BIZ.slice(0,30).forEach(c=>{cnt[c.i]=1;biz[c.i]=Date.now()-5*36e5});
save();hud();return BIZ[0].i})()"""


def _abre(app):
    app.open({"st": {"v13": 1, "v12": 1, "kit": 1, "att": 30, "win": 10}})
    r = app.ev(SET)
    app.clear_toasts()
    return r


def test_todas_as_lojas_dos_negociantes_abrem_e_tudo_se_alcanca(app):
    _abre(app)
    r = app.ev("""(()=>{const out=[];const L=ngL();w2Open('neg',L.findIndex(ngKnown));for(const N of L){w2Load('neg',N.k,'porta');const S=W2.S;S.me.x=4;S.me.y=S.H-1;S.me.p=[];
      for(const id of ['balanca','precos','tras','van','tap']){const o=S.objs.find(q=>q.id===id);if(!o||!w2Near(o))out.push(N.n+' '+id)}
      if(!S.ngCh)out.push(N.n+' sem negociante');
      for(const sp of S.sp)if(!w2Path(S,4,S.H-1,sp.x,sp.y))out.push(N.n+' lugar');w2Draw()}return out})()""")
    assert r == []
    assert app.ev("W2.err") == 0
    assert app.errors == []


def test_falar_com_o_negociante_abre_a_loja_dele_e_volta(app):
    _abre(app)
    k = app.ev("ngL().findIndex(ngKnown)")
    assert k > -1
    app.ev(f"w2Open('neg',{k})")
    app.page.wait_for_timeout(400)
    assert app.ev("W2.S.k") == "neg"
    app.page.click("[data-w2a='ir:balanca']")
    app.page.wait_for_timeout(3500)
    assert app.ev("$('dNeg').open && NGP.tab==='v'")
    app.ev("$('dNeg').close()")
    app.page.wait_for_timeout(300)
    assert app.ev("W2.on && W2.S.k==='neg'")
    assert app.errors == []


def test_painel_do_negociante_tem_entrar_em_2d(app):
    _abre(app)
    k = app.ev("ngL().findIndex(ngKnown)")
    assert f'data-w2neg="{k}"' in app.ev(f"ngPanel({k})")


def test_premio_diario_mostra_o_calendario_e_guarda_a_serie_uma_vez(app):
    app.open()
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());ST.ini=Date.now()-20*864e5;ST.g1=1;DY.p=today();DY.s=5;DY.d=dyAnte();delete DY.gr;0")
    app.ev("daily()")
    assert app.ev("DY.s") == 6
    assert app.ev("$('dDay').open")
    assert app.ev("document.querySelectorAll('#dyBox .dyt').length") == 7
    assert "série ficou guardada" in app.ev("$('dyBox').textContent")
    # na mesma semana, falhar outra vez já recomeça
    app.ev("$('dDay').close();DY.d=dyAnte();daily()")
    assert app.ev("DY.s") == 1
    assert app.errors == []


def test_lista_de_desejos_no_album_na_carta_e_na_familia(app):
    _abre(app)
    i = app.ev("D.find(c=>!cnt[c.i]&&!c.kind).i")
    app.ev(f"view({i})")
    assert app.ev("$('wlB').hidden") is False
    app.page.click("#wlB")
    assert app.ev(f"wlHas({i})")
    assert i in app.ev("famPub().wl")
    app.ev("$('dView').close();go('colecao');OWN='want';ff='all';album();0")
    app.page.wait_for_timeout(500)
    assert app.ev(f"!!document.querySelector('#album [data-i=\"{i}\"]')")
    # quando sai num pacote, sai da lista
    app.ev(f"packStage([D[{i}],D[{i}],D[{i}]],false);PK.isNew=[true,false,false];PK.shy=[false,false,false];$('dPack').showModal();tear()")
    app.page.wait_for_timeout(600)
    app.ev("reveal(0)")
    assert "Da tua lista" in app.ev("$('nw0').textContent")
    assert not app.ev(f"wlHas({i})")
    assert app.errors == []


def test_pacote_guarda_a_melhor_carta_para_o_fim_e_brilha_antes(app):
    app.open()
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());const M=D.find(c=>c.r==='Mítica'&&!c.kind),C=D.find(c=>c.r==='Comum');packStage([M,C,C],false);PK.isNew=[true,false,false];PK.shy=[false,false,false];$('dPack').showModal();tear();0")
    app.page.wait_for_timeout(700)
    assert app.ev("PK.got.map(c=>c.r)") == ["Comum", "Comum", "Mítica"]
    assert app.ev("document.querySelectorAll('.slot.pv-m').length") == 1
    assert app.errors == []


def test_trocar_de_negocio_sem_sair_da_sala(app):
    a = _abre(app)
    b = app.ev("BIZ[3].i")
    app.ev(f"w2Open('biz',{a})")
    app.page.wait_for_timeout(300)
    app.page.click(".w2tr")
    assert app.ev("document.querySelectorAll('#w2P [data-w2a^=\"troca:\"]').length") == 30
    app.page.click(f"[data-w2a='troca:{b}']")
    app.page.wait_for_timeout(700)
    assert app.ev("W2.S.i") == b
    assert app.errors == []


def test_vibracao_nao_falha(app):
    app.open()
    app.ev("hapt('leve');hapt('medio');hapt('forte');0")
    assert app.errors == []
