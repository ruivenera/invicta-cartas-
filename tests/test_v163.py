"""Invicta 16.3: quem volta, garantias nos pacotes, acessibilidade, contas, coleções, festas, música e cenários 2D novos."""

BASE = {"st": {"v13": 1, "v12": 1, "kit": 1, "att": 30, "win": 10}}


def _abre(app, st=None):
    app.open(st or BASE)
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
    app.clear_toasts()


def test_garantia_da_epica_ao_oitavo_pacote(app):
    _abre(app)
    r = app.ev("""(()=>{const orig=Math.random;ST.sp=0;ST.pty={e:0,l:0,m:0};
      /* sorte péssima: só saem Comuns */
      const C=D.filter(c=>c.r==='Comum'&&!c.hx&&!c.ed&&relOk(c));let n=0,hit='';
      for(let k=0;k<8;k++){const got=[C[k],C[k+1],C[k+2]];hit=ptyApply(got,false);n=got.filter(c=>ptyRk(c.r)>=2).length}
      return [hit,n,ST.pty.e]})()""")
    assert r[0] in ("Épica", "Lendária", "Mítica")
    assert r[1] >= 1
    assert r[2] == 0
    assert app.errors == []


def test_garantia_da_lendaria_e_sem_lendarias_repetidas(app):
    _abre(app)
    r = app.ev("""(()=>{ST.pty={e:0,l:29,m:0};const C=D.filter(c=>c.r==='Comum'&&!c.hx&&!c.ed&&relOk(c));
      const got=[C[0],C[1],C[2]];const hit=ptyApply(got,false);
      const L=D.filter(c=>c.r==='Lendária'&&ptyOk(c));L.slice(1).forEach(c=>cnt[c.i]=1);const own=L[1];
      const g2=[own,C[3],C[4]];ptyApply(g2,false);
      return [hit,ST.pty.l,g2[0].i===L[0].i,cnt[g2[0].i]||0]})()""")
    assert r[0] in ("Lendária", "Mítica")
    assert r[1] == 0
    assert r[2] is True
    assert r[3] == 0
    assert app.errors == []


def test_contador_da_garantia_aparece_no_pacote_e_na_loja(app):
    _abre(app)
    app.ev("PB.n=3;useNormal()")
    app.page.wait_for_timeout(300)
    t = app.ev("$('pkPity').textContent")
    assert "Garantid" in t
    app.ev("$('dPack').close();go('loja');pbUI()")
    assert "Épica" in app.ev("$('pkPityS').textContent")
    assert app.errors == []


def test_enquanto_estiveste_fora_mostra_o_resumo_e_recolhe_tudo(app):
    _abre(app)
    app.ev("""(()=>{const c=BIZ[0];cnt[c.i]=1;biz[c.i]=Date.now()-6*36e5;PB.n=2;OB.log.unshift({t:Date.now()-36e5,e:'🚐',m:'A carrinha chegou.'});
      VB.last=Date.now()-9*36e5;VB.done=false;VB.tries=0;vbCheck()})()""")
    app.page.wait_for_timeout(200)
    assert app.ev("$('dVolta').open")
    txt = app.ev("$('dVolta').textContent")
    assert "Enquanto estiveste fora" in txt and "nas caixas" in txt and "carrinha" in txt
    e0 = app.ev("euros")
    app.page.click("[data-vb='all']")
    app.page.wait_for_timeout(200)
    assert app.ev("euros") > e0
    assert not app.ev("$('dVolta').open")
    assert app.errors == []


def test_quem_volta_cedo_nao_ve_o_resumo(app):
    _abre(app)
    app.ev("VB.last=Date.now()-36e5;VB.done=false;VB.tries=0;vbCheck()")
    assert not app.ev("!!($('dVolta')&&$('dVolta').open)")
    assert app.errors == []


def test_acessibilidade_texto_vibracao_e_simbolos(app):
    _abre(app)
    app.ev("go('inicio');siSet('cfg');cfgUI()")
    a = app.ev("parseFloat(getComputedStyle(document.querySelector('.cfgn')).fontSize)")
    app.page.click("[data-ax='tx:1.25']")
    b = app.ev("parseFloat(getComputedStyle(document.querySelector('.cfgn')).fontSize)")
    assert abs(b - a * 1.25) < 0.6
    app.page.click("[data-ax='hp:0']")
    assert app.ev("CFG.hp") is False
    assert app.ev("JSON.parse(localStorage.getItem('invictaCfg')).hp") is False
    app.page.click("[data-ax='sy:1']")
    assert app.ev("document.documentElement.classList.contains('rsym')")
    app.page.click("[data-ax='tx:1']")
    assert abs(app.ev("parseFloat(getComputedStyle(document.querySelector('.cfgn')).fontSize)") - a) < 0.1
    assert app.errors == []


def test_contas_separam_entradas_por_origem(app):
    _abre(app)
    r = app.ev("""(()=>{const c=BIZ[0];cnt[c.i]=1;biz[c.i]=Date.now()-5*36e5;save();collect(c.i);
      euros+=5000;save();const e=ST.eco[today()];return [e.cx&&e.cx[0]>0, !!e.ot]})()""")
    assert r == [True, True]
    app.ev("go('inicio');siSet('cfg');cfgUI()")
    assert "Caixas dos negócios" in app.ev("$('ecoBox').textContent")
    app.page.click("[data-ecov='w']")
    assert "7 dias" in app.ev("$('ecoBox').textContent")
    assert app.errors == []


def test_colecao_completa_da_premio_uma_so_vez(app):
    _abre(app)
    r = app.ev("""(()=>{const s=SETS.find(x=>x[0]==='her');D.filter(s[3]).forEach(c=>cnt[c.i]=1);
      const g0=PB.g,e0=euros;ach();const g1=PB.g,e1=euros;ach();return [g1-g0,e1-e0,PB.g-g1,setOn('her')]})()""")
    assert r == [1, 2000, 0, True]
    app.ev("go('colecao');album()")
    app.ev("setDlg('her')")
    assert app.ev("$('dSet').open")
    assert app.errors == []


def test_festas_datas_do_calendario(app):
    _abre(app)
    r = app.ev("""(()=>{const f=(y,k)=>{const q=fsYear(y).find(x=>x.k===k);const a=new Date(q.a),b=new Date(q.b);return [a.getMonth()+1,a.getDate(),b.getMonth()+1,b.getDate()]};
      return {q26:f(2026,'queima'),s26:f(2026,'serralves'),s25:f(2025,'serralves'),c27:f(2027,'carnaval'),sj:f(2026,'sjoao'),ano:f(2026,'ano')}})()""")
    assert r["q26"] == [5, 2, 5, 9]
    assert r["s26"] == [5, 29, 5, 31]
    assert r["s25"] == [5, 30, 6, 1]
    assert r["c27"] == [2, 6, 2, 9]
    assert r["sj"] == [6, 20, 6, 24]
    assert r["ano"] == [12, 31, 1, 1]
    assert app.errors == []


def test_festa_sobe_o_rendimento_e_tem_objetivo_com_premio(app):
    _abre(app)
    r = app.ev("""(()=>{const c=BIZ.find(x=>w2Kind(x)==='bar');cnt[c.i]=1;FSX='-';const i0=bInc(c);FSX='sjoao';const i1=bInc(c);
      const sj=D.find(x=>/São João/.test(x.nm)&&!x.ed&&!x.hx);const w=fsW(sj);
      const g0=PB.g;mEv('recolher',4);mEv('golpe',1);const S=ST.fs;FSX=null;return [i1/i0,w,S.ok,PB.g-g0,S.tr.length]})()""")
    assert 1.15 <= r[0] <= 1.25
    assert r[1] == 3
    assert r[2] == 1 and r[3] == 1 and r[4] == 1
    app.ev("FSX='sjoao';go('inicio');siSet('hoje');nowUI()")
    assert "São João" in app.ev("$('fsBox').textContent")
    app.ev("fsOpen()")
    assert app.ev("$('dFs').open")
    app.ev("FSX=null")
    assert app.errors == []


def test_salas_decoradas_na_festa_desenham_sem_erros(app):
    _abre(app)
    app.ev("BIZ.slice(0,3).forEach(c=>{cnt[c.i]=1;biz[c.i]=Date.now()})")
    for k in ["sjoao", "natal", "carnaval", "queima", "serralves", "vinho", "ano"]:
        app.ev(f"FSX='{k}';w2Open('biz',BIZ[0].i);W2.S.bg=null;w2Draw();w2Close()")
    app.ev("FSX=null")
    assert app.errors == []


def test_musica_escolhe_o_tema_pela_sala_e_respeita_as_definicoes(app):
    _abre(app)
    r = app.ev("""(()=>{const c=BIZ.find(x=>w2Kind(x)==='cafe');cnt[c.i]=1;biz[c.i]=Date.now();FSX='-';w2Open('biz',c.i);const a=MU.th;w2Close();const b=MU.th;
      CFG.mu='off';w2Open('biz',c.i);const d=MU.th;w2Close();CFG.mu='salas';FSX='sjoao';w2Open('biz',c.i);const e=MU.th;w2Close();FSX=null;return [a,b,d,e]})()""")
    assert r == ["cafe", None, None, "marcha"]
    app.ev("go('inicio');siSet('cfg');cfgUI()")
    assert app.ev("!!document.querySelector('[data-vol=vm]')")
    assert app.errors == []


def test_musica_toca_notas_sem_erros(app):
    _abre(app)
    app.page.click("body")
    r = app.ev("""(()=>{ac();const out=[];for(const k of Object.keys(muThemes())){muSet(k);MU.out=null;muOut();if(!MU.out){out.push('sem audio');break}
      const T=muThemes()[k];for(let i=0;i<64;i++)T.st(i,MU.ac.currentTime+0.05+i*0.01,0.12,T);out.push(k)}muSet(null);return out})()""")
    assert "lounge" in r or r == ["sem audio"]
    assert app.errors == []


def test_base_em_2d_com_salas_alcancaveis_e_melhorias(app):
    _abre(app)
    app.ev("BS.lv={cmd:1,rad:1,cof:3,ars:2,lab:0,gar:3,gym:1};euros=50000;sujo=2000;D.filter(c=>c.f==='VG').slice(0,3).forEach(c=>cnt[c.i]=1)")
    app.ev("w2Open('base',null,'classica')")
    app.page.wait_for_timeout(300)
    bad = app.ev("""(()=>{const S=W2.S,out=[];S.objs.filter(o=>o.ac).forEach(o=>{const d=w2Near(o);if(!d)out.push('acesso '+(o.id||o.nm));else if(!w2Path(S,4,10,d[0],d[1]))out.push('caminho '+(o.id||o.nm))});return out})()""")
    assert bad == []
    assert app.ev("W2.S.k") == "base"
    app.ev("w2BsUp('lab')")
    assert app.ev("BS.lv.lab") == 1
    app.page.wait_for_timeout(500)
    assert app.ev("W2.S.objs.find(o=>o.id==='bs-lab').ic[0]") == "🖨️"
    app.ev("w2Close()")
    assert app.errors == []


def test_base_atacada_mostra_os_corvos_e_o_alarme(app):
    _abre(app)
    app.ev("BS.lv={cmd:1};ST.ba={t:Date.now(),end:Date.now()+3*36e5};w2Open('base',null,'porta')")
    app.page.wait_for_timeout(200)
    assert app.ev("W2.S.alarm") is True
    assert app.ev("W2.S.ch.filter(h=>h.k==='ev').length") == 3
    assert "Defender" in app.ev("$('w2P').textContent")
    app.ev("ST.ba=null;w2Close()")
    assert app.errors == []


def test_qg_as_escondidas_sabotar_sem_pagar_e_ser_apanhado(app):
    _abre(app)
    app.ev("const S=gqS();S.w=S.w||{};S.w.R=3;sujo=0;w2Open('qg','R','porta')")
    app.page.wait_for_timeout(300)
    bad = app.ev("""(()=>{const S=W2.S,out=[];S.objs.filter(o=>o.ac&&o.ac!=='deco').forEach(o=>{const d=w2Near(o);if(!d||!w2Path(S,4,11,d[0],d[1]))out.push(o.id)});
      S.ch.filter(c=>c.rt).forEach(c=>c.rt.forEach(([x,y],i)=>{const n=c.rt[(i+1)%c.rt.length];if(!w2Path(S,x,y,n[0],n[1]))out.push('ronda '+x+','+y)}));return out})()""")
    assert bad == []
    app.ev("(()=>{const S=W2.S;S.me.p=[];const f=S.df[3];w2QgSab(S,f);S.me.sab.t0=W2.t-5;S.sus=0;w2QgTick(S,0.01)})()")
    assert app.ev("qgS('R').sab.por") == 1
    assert app.ev("sujo") == 0
    app.ev("(()=>{const S=W2.S;S.sus=0.999;S.me.x=8;S.me.y=2;S.me.p=[];w2QgTick(S,0.5)})()")
    app.page.wait_for_timeout(1900)
    assert not app.ev("W2.on")
    assert app.ev("ST.qgsp.R") > app.ev("Date.now()")
    app.ev("document.querySelectorAll('dialog[open]').forEach(d=>d.close());w2Go('qg:R')")
    assert not app.ev("!!(W2&&W2.on)")
    assert app.errors == []


def test_qg_vigia_ve_quem_esta_a_frente_mas_nao_atras_de_caixotes(app):
    _abre(app)
    app.ev("const S=gqS();S.w=S.w||{};S.w.R=3;ST.qgsp={};w2Open('qg','R','porta')")
    app.page.wait_for_timeout(200)
    r = app.ev("""(()=>{const S=W2.S;const g=S.ch.find(c=>c.k==='gd');g.p=[];g.x=1;g.y=6;g.d=2;g.ai=()=>{};const w=S.wt.find(q=>q.ch===g);
      S.me.p=[];S.me.x=3;S.me.y=6;const a=w2QgSees(S,w,0);S.me.x=1;S.me.y=8;const b=w2QgSees(S,w,0);
      S.me.x=3;S.me.y=4;g.x=3;g.y=6;g.d=3;const c=w2QgSees(S,w,0);return [a,b,c]})()""")
    assert r[0] is True
    assert r[1] is False
    assert r[2] is False
    app.ev("w2Close()")
    assert app.errors == []


def test_esquadra_em_2d_com_agentes_e_celas(app):
    _abre(app)
    app.ev("D.filter(c=>leiAg(c)).slice(0,5).forEach(c=>cnt[c.i]=1);LE.ok=6;w2Open('esq',null,'porta')")
    app.page.wait_for_timeout(300)
    # 16.5: na esquadra da PSI só andam as cartas da PSI que descobriste
    assert app.ev("W2.S.ch.filter(h=>h.k==='ag').length") == app.ev("fqHave('psi').length")
    assert app.ev("W2.S.ch.filter(h=>h.k==='ag').every(h=>forceOf(h.c)==='psi')")
    app.ev("w2Close();fqCards('psi').slice(0,5).forEach(c=>cnt[c.i]=1);w2Open('esq',null,'porta')")
    app.page.wait_for_timeout(300)
    assert app.ev("W2.S.ch.filter(h=>h.k==='ag').length") == 5
    assert app.ev("W2.S.ch.filter(h=>h.k==='pr').length") == 3
    bad = app.ev("""(()=>{const S=W2.S,out=[];S.objs.filter(o=>o.ac&&o.ac!=='deco').forEach(o=>{const d=w2Near(o);if(!d||!w2Path(S,4,10,d[0],d[1]))out.push(o.id||o.nm)});return out})()""")
    assert bad == []
    app.page.click("[data-w2a='casos']")
    app.page.wait_for_timeout(400)
    assert app.ev("location.hash") == "#policia"
    assert app.errors == []


def test_entradas_dos_cenarios_nos_ecras(app):
    _abre(app)
    app.ev("BS.lv={cmd:1};go('mapa');try{msSet('base')}catch(e){};baseUI()")
    assert app.ev("!!document.querySelector('#baseBox [data-w2go=base]')")
    app.ev("const S=gqS();S.w=S.w||{};S.w.R=3;qgOpen('R')")
    assert app.ev("!!document.querySelector('#qgBox [data-w2go=\"qg:R\"]')")
    app.ev("$('dQG').close();D.filter(c=>leiAg(c)).slice(0,3).forEach(c=>cnt[c.i]=1);go('policia');psSet('ops')")
    # 16.8: na Polícia há as quatro entradas (PSI, GNI, PJI e Exército)
    assert app.ev("document.querySelectorAll('#opBox [data-w2go^=\"fq:\"]').length") == 4
    assert app.errors == []
