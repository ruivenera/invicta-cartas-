"""Invicta 16.0: entrar nos negócios e nas caves (salas desenhadas a 2D, tocar para andar)."""

SET = """(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());ST.v13=1;ST.v12=1;ST.kit=1;ST.att=30;ST.win=10;euros=50000;sujo=20000;
D.filter(c=>!c.kind).slice(0,200).forEach(c=>cnt[c.i]=1);
const a=BIZ.find(x=>x.nm==='Café Majestoso'), b=BIZ.find(x=>x.nm==='Caves Sandemónio');
[a,b].forEach(c=>{cnt[c.i]=1;biz[c.i]=Date.now()-5*36e5;BX[c.i]={op:'falso',ot:Date.now()-6*36e5}});
bzStaff(a).forEach(x=>cnt[x.i]=1);
save();hud();return [a.i,b.i]})()"""


def _abre(app):
    app.open({"st": {"v13": 1, "v12": 1, "kit": 1, "att": 30, "win": 10}})
    r = app.ev(SET)
    app.clear_toasts()
    return r


def _tile(app, tx, ty):
    return app.ev(f"(()=>{{const r=$('w2Cv').getBoundingClientRect();return [r.left+(W2B+{tx}*W2T+16)*W2.fit, r.top+(W2WT+{ty}*W2T+16)*W2.fit]}})()")


def test_entrar_no_negocio_desenha_a_sala(app):
    a, b = _abre(app)
    app.ev(f"w2Open('biz',{a})")
    app.page.wait_for_timeout(600)
    assert app.ev("$('dW2').open")
    assert app.ev("W2.S.k") == "biz"
    ids = app.ev("W2.S.objs.map(o=>o.id).filter(Boolean)")
    for k in ["caixa", "cofre", "ger", "alc", "tap", "quadro"]:
        assert k in ids
    # o pessoal das cartas que tens está lá dentro
    assert app.ev("W2.S.ch.filter(h=>h.k==='staff').length") == app.ev(f"bzStaff(D[{a}]).length")
    px = app.ev("(()=>{const c=$('w2Cv'),d=c.getContext('2d').getImageData(c.width/2|0,c.height/2|0,1,1).data;return d[0]+d[1]+d[2]})()")
    assert px > 60
    assert app.ev("W2.err") == 0
    assert app.errors == []


def test_tocar_no_chao_poe_a_personagem_a_andar(app):
    a, b = _abre(app)
    app.ev(f"w2Open('biz',{a})")
    app.page.wait_for_timeout(1500)
    x, y = _tile(app, 7, 5)
    app.page.mouse.click(x, y)
    app.page.wait_for_timeout(2200)
    assert app.ev("[Math.round(W2.S.me.x),Math.round(W2.S.me.y)]") == [7, 5]
    assert app.errors == []


def test_a_caixa_registadora_recolhe_o_dinheiro(app):
    a, b = _abre(app)
    app.ev(f"w2Open('biz',{a})")
    app.page.wait_for_timeout(400)
    e0 = app.ev("euros")
    p = app.ev(f"Math.floor(pend(D[{a}]))")
    assert p > 0
    app.page.click("[data-w2a='ir:caixa']")
    app.page.wait_for_timeout(3500)
    assert app.ev("euros") >= e0 + p
    assert app.ev(f"pend(D[{a}])") < 1
    assert app.errors == []


def test_o_alcapao_desce_a_cave_e_as_escadas_sobem(app):
    a, b = _abre(app)
    app.ev(f"w2Open('biz',{a})")
    app.page.wait_for_timeout(400)
    app.page.click("[data-w2a='ir:alc']")
    app.page.wait_for_timeout(5000)
    assert app.ev("W2.S.k") == "cave"
    ids = app.ev("W2.S.objs.map(o=>o.id).filter(Boolean)")
    for k in ["esc", "op", "stk", "van", "m0", "m1"]:
        assert k in ids
    assert app.ev("W2.S.ch.filter(h=>h.k==='obra').length") >= 2
    app.page.click("[data-w2a='ir:esc']")
    app.page.wait_for_timeout(4000)
    assert app.ev("W2.S.k") == "biz"
    assert app.errors == []


def test_vender_a_mercadoria_a_porta_na_cave(app):
    a, b = _abre(app)
    app.ev(f"w2Open('cave',{a})")
    app.page.wait_for_timeout(400)
    s0 = app.ev("sujo")
    assert app.ev("W2.S.stk") > 0
    app.ev("W2.S.btn('porta')")
    assert app.ev("sujo") > s0
    assert app.ev("W2.S.stk") < 1
    assert app.errors == []


def test_um_tunel_leva_a_outra_cave(app):
    a, b = _abre(app)
    app.ev(f"OB.lk[lkKey({a},{b})]=Date.now()-1000;save()")
    app.ev(f"w2Open('cave',{a})")
    app.page.wait_for_timeout(1000)
    assert app.ev("W2.S.objs.filter(o=>o.ac==='tun').length") == 1
    app.ev("w2Pick(W2.S.objs.find(o=>o.ac==='tun'))")
    app.page.wait_for_timeout(4000)
    assert app.ev("W2.S.k") == "cave"
    assert app.ev("W2.S.i") == b
    assert app.errors == []


def test_entrar_pela_janela_de_gestao_e_voltar_depois_de_gerir(app):
    a, b = _abre(app)
    app.ev(f"bizDlg({a})")
    app.page.wait_for_timeout(300)
    app.page.click(f"#dBiz [data-w2biz='{a}']")
    app.page.wait_for_timeout(700)
    assert app.ev("W2.on && !$('dBiz').open")
    # a personagem entra pela porta e não salta para o meio da sala
    app.page.wait_for_timeout(1500)
    assert app.ev("Math.round(W2.S.me.y)") == app.ev("W2.S.H-3")
    app.ev("W2.S.btn('gerir')")
    app.page.wait_for_timeout(300)
    assert app.ev("$('dBiz').open")
    app.ev("$('dBiz').close()")
    app.page.wait_for_timeout(400)
    assert app.ev("W2.on && W2.S.k==='biz' && W2.raf>0")
    assert app.errors == []


def test_sair_fecha_a_sala_para_o_desenho_e_devolve_os_avisos(app):
    a, b = _abre(app)
    app.ev(f"w2Open('biz',{a})")
    app.page.wait_for_timeout(300)
    assert app.ev("$('toasts').parentNode.id") == "dW2"
    app.page.click(".w2x")
    app.page.wait_for_timeout(200)
    assert not app.ev("$('dW2').open")
    assert app.ev("W2.raf") == 0
    assert app.ev("$('toasts').parentNode===document.body")
    assert app.errors == []


def test_sair_pela_porta_a_pe_nao_da_erro(app):
    a, b = _abre(app)
    app.ev("localStorage.removeItem('invictaErros')")
    app.ev(f"w2Open('biz',{a})")
    app.page.wait_for_timeout(1500)
    app.ev("w2Pick(W2.S.objs.find(o=>o.id==='tap'))")
    app.page.wait_for_timeout(3000)
    assert not app.ev("$('dW2').open")
    assert "mundo2d" not in (app.ev("localStorage.getItem('invictaErros')") or "")
    # e voltar a entrar a seguir também funciona
    app.ev(f"w2Open('biz',{a})")
    app.page.wait_for_timeout(500)
    assert app.ev("W2.on && W2.S.k==='biz'")
    assert "mundo2d" not in (app.ev("localStorage.getItem('invictaErros')") or "")
    assert app.errors == []


def test_escolher_com_que_carta_se_anda(app):
    a, b = _abre(app)
    app.ev(f"w2Open('biz',{a})")
    app.page.wait_for_timeout(300)
    app.page.click(".w2tr")
    app.page.click("[data-w2a='eu']")
    k = app.ev("+document.querySelectorAll('#w2P [data-w2a^=\"eu:\"]')[3].dataset.w2a.slice(3)")
    app.page.click(f"[data-w2a='eu:{k}']")
    assert app.ev("ST.w2me") == k
    assert app.ev("W2.S.me.nm") == app.ev(f"D[{k}].nm")
    assert app.errors == []


def test_todas_as_salas_e_caves_desenham_sem_erros(app):
    _abre(app)
    app.ev("BIZ.forEach(c=>{cnt[c.i]=1;biz[c.i]=Date.now()-36e5;BX[c.i]=Object.assign(BX[c.i]||{},{op:Object.keys(OPT)[c.i%Object.keys(OPT).length],ot:Date.now()-36e5})})")
    app.ev(f"w2Open('biz',BIZ[0].i)")
    app.page.wait_for_timeout(200)
    bad = app.ev("""(()=>{const out=[];for(const c of BIZ){for(const k of ['biz','cave']){if(k==='cave'&&!hasCave(c))continue;try{w2Load(k,c.i,'porta');w2Draw();for(let q=0;q<30;q++)w2Step(0.05);w2Draw()}catch(e){out.push(c.nm+' '+k+': '+e.message)}}}return out})()""")
    assert bad == []
    assert app.ev("W2.err") == 0
    assert app.errors == []


def test_cada_negocio_tem_planta_propria_e_tudo_se_alcanca(app):
    _abre(app)
    app.ev("BIZ.forEach(c=>{cnt[c.i]=1;biz[c.i]=Date.now()-36e5;bzStaff(c).forEach(x=>cnt[x.i]=1)})")
    app.ev("w2Open('biz',BIZ[0].i)")
    app.page.wait_for_timeout(200)
    bad = app.ev("""(()=>{const out=[],plantas=new Set();for(const c of BIZ){w2Load('biz',c.i,'porta');const S=W2.S;S.me.x=4;S.me.y=S.H-1;S.me.p=[];
      plantas.add(S.kd+':'+S.objs.filter(o=>o.t==='wh'||o.t==='wv').length);
      for(const id of ['caixa','cofre','ger','tap','quadro',hasCave(c)?'alc':'arr']){const o=S.objs.find(q=>q.id===id);if(!o||!w2Near(o))out.push(c.nm+' '+id)}
      for(const sp of S.sp)if(!w2Path(S,4,S.H-1,sp.x,sp.y))out.push(c.nm+' lugar '+sp.x+','+sp.y)}
      return {out,n:plantas.size}})()""")
    assert bad["out"] == []
    # as salas não são todas iguais: há várias plantas com paredes diferentes
    assert bad["n"] >= 9
    assert app.errors == []


def test_as_paredes_nao_se_atravessam(app):
    a, b = _abre(app)
    app.ev(f"w2Open('biz',{a})")
    app.page.wait_for_timeout(200)
    # na cozinha do café só se entra pela porta: o caminho não corta a parede
    p = app.ev("w2Path(W2.S,2,3,1,1)")
    assert p is not None
    assert app.ev("w2Edge(W2.S,1,2,1,3)") is False
    assert app.ev("w2Edge(W2.S,2,2,2,3)") is True
    assert app.errors == []


def test_botao_entrar_aparece_nos_negocios(app):
    a, b = _abre(app)
    app.ev("go('negocios');negSet('meus')")
    app.page.wait_for_timeout(500)
    assert app.ev(f"!!document.querySelector('[data-w2biz=\"{a}\"]')")
    app.ev(f"document.querySelector('[data-w2biz=\"{a}\"]').click()")
    app.page.wait_for_timeout(400)
    assert app.ev("W2.on && W2.S.i") == a
    assert app.errors == []
