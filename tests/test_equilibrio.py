"""Invicta 15.0: estatísticas pela raridade e pelo trabalho, bónus da comida, mercado negro e leilão com a carta toda."""
import datetime

NOVO = {"st": {"v13": 1, "v12": 1, "dogs": 1, "att": 20}}
# o mercado negro abre com 40 cartas: dão-se 45 Comuns (há uma oferta de cada raridade, de Comum a Lendária)
DESBLOQ = "D.filter(c=>c.r==='Comum'&&!c.kind).slice(0,45).forEach(c=>cnt[c.i]=1);save();ulScan()"
BANDA = {"Comum": (22, 24), "Rara": (25, 27), "Épica": (28, 30), "Lendária": (31, 33), "Mítica": (37, 39), "Secreta": (30, 32)}


def test_total_das_estatisticas_segue_a_raridade(app):
    app.open(NOVO)
    cartas = app.ev("D.map(c=>({nm:c.nm,r:c.r,h:!!c.holo,st:c.st}))")
    for c in cartas:
        lo, hi = (34, 36) if c["h"] else BANDA[c["r"]]
        assert lo <= sum(c["st"]) <= hi, (c["nm"], c["r"], c["st"])
        assert all(1 <= v <= 10 for v in c["st"]), (c["nm"], c["st"])
    # cada raridade é mais forte do que a anterior, sem sobreposição
    med = app.ev(
        """(()=>{const o={};D.filter(c=>!c.holo).forEach(c=>{(o[c.r]=o[c.r]||[]).push(c.st.reduce((a,b)=>a+b,0))});
        const m={};for(const k in o)m[k]=o[k].reduce((a,b)=>a+b,0)/o[k].length;return m})()"""
    )
    assert med["Comum"] < med["Rara"] < med["Épica"] < med["Lendária"] < med["Mítica"]


def test_estatisticas_seguem_o_trabalho(app):
    app.open(NOVO)
    # Astúcia, Músculo, Condução, Lábia: o número mais alto é o que o trabalho pede
    casos = {"Taxista": 2, "Motorista": 2, "Hacker": 0, "Segurança": 1, "Bombeiro": 1, "Peixeira": 3, "Fadista": 3}
    for ini, k in casos.items():
        r = app.ev(f"D.filter(c=>!c.kind&&c.role.startsWith({ini!r})).map(c=>[c.nm,c.st])")
        assert r, ini
        for nm, st in r:
            assert st[k] == max(st), (ini, nm, st)


def test_comida_da_1_2_ou_3_pontos_numa_area(app):
    app.open(NOVO)
    comidas = app.ev("D.filter(c=>c.kind==='food').map(c=>[c.nm,c.r,c.lk.sb,eqPts(c)])")
    assert len(comidas) >= 30
    for nm, r, sb, pts in comidas:
        assert sb in (0, 1, 2, 3), nm
        assert pts == {"Comum": 1, "Rara": 2}.get(r, 3), (nm, r, pts)
    # equipar a Francesinha (Épica, Músculo) numa personagem dá +3 de Músculo
    d = app.ev(
        """(()=>{const p=D.find(c=>!c.kind&&c.r==='Comum'),f=D.find(c=>c.nm==='Francesinha do Santiaguinho');
        cnt[p.i]=1;cnt[f.i]=1;const a=est(p).slice();EQ[p.i]={food:f.i};const b=est(p);delete EQ[p.i];return [a,b]})()"""
    )
    assert [b - a for a, b in zip(*d)] == [0, 3, 0, 0]
    # a carta mostra o bónus à frente e no verso
    html = app.ev("(()=>{const f=D.find(c=>c.nm==='Bolo-Rei com Fava');cnt[f.i]=1;return front(f)+back(f)})()")
    assert "+1 Láb" in html and "+1 Lábia a quem comer" in html
    # e as comidas de Natal também dão bónus
    assert app.ev("['Bacalhau da Consoada','Rabanadas da Avó Palmira','Bolo-Rei com Fava'].every(n=>D.find(c=>c.nm===n).lk.sb!=null)")


def test_mercado_negro_mostra_a_carta_toda(app):
    app.open(NOVO)
    app.ev(DESBLOQ)
    app.ev("location.hash='loja'")
    app.page.wait_for_timeout(200)
    app.ev("lsSet('mn');shop()")
    app.page.wait_for_timeout(200)
    nomes = app.ev("[...document.querySelectorAll('#mnOffers .mi2 strong')].map(x=>x.textContent)")
    assert len(nomes) == 4 and "???" not in nomes
    assert app.ev("document.querySelectorAll('#mnOffers .card.hid').length") == 0
    assert app.ev("[...document.querySelectorAll('#mnOffers .card .cnp strong')].every(x=>x.textContent!=='???')")
    app.page.click("#mnOffers .card")
    app.page.wait_for_timeout(300)
    txt = app.ev("$('fi').textContent")
    assert nomes[0] in txt and "Ainda não tens esta carta" not in txt
    # na coleção, as cartas da montra que ainda não tens continuam escondidas
    i = app.ev("+[...document.querySelectorAll('#mnOffers .card')].map(x=>+x.dataset.i).find(i=>!cnt[i])")
    assert "???" in app.ev(f"front(D[{i}])")
    assert app.errors == []


def test_leilao_mostra_a_carta_toda(app):
    app.page.clock.set_fixed_time(datetime.datetime(2026, 12, 13, 20, 0))
    app.open(NOVO)
    app.ev(DESBLOQ)
    app.ev("auEnsure();location.hash='loja'")
    app.page.wait_for_timeout(200)
    app.ev("lsSet('mn');auUI()")
    app.page.wait_for_timeout(200)
    nm = app.ev("D[AU.lot].nm")
    assert app.ev("document.querySelectorAll('.aucard .card.hid').length") == 0
    assert nm in app.ev("document.querySelector('.aucard').textContent")
    app.page.click(".aucard .card")
    app.page.wait_for_timeout(300)
    assert nm in app.ev("$('fi').textContent")
    assert app.errors == []


def test_golpes_equilibrados_para_quem_comeca(app):
    """Um principiante com o kit e 5 pacotes faz o primeiro golpe com folga e o quarto ainda é um desafio."""
    app.open(NOVO)
    ch = app.ev(
        """(()=>{let s=7;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647};
        cnt={};['Sónia Soares','Kit de Gazuas','Fiat Pontapé','Martelinho de São João','Leandro das Mudanças'].forEach(n=>cnt[D.find(c=>c.nm===n).i]=1);
        for(let k=0;k<15;k++){const c=draw(false);cnt[c.i]=1}
        LV={};EQ={};wanted=0;score.m=null;score.b=null;
        return ['g1','g2','g3','g4','g5'].map(id=>{const g=GO.find(x=>x.id===id);return chance(g,team(g))})})()"""
    )
    assert ch[0] >= 90 and ch[1] >= 80
    assert ch[0] >= ch[1] >= ch[2] >= ch[3] >= ch[4]
    assert 30 <= ch[3] <= 75, ch
