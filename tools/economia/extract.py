from playwright.sync_api import sync_playwright
import json
import sys
U=sys.argv[1] if len(sys.argv)>1 else "http://localhost:8765/test.html"
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page()
    pg.add_init_script("try{localStorage.setItem('invictaIntro3','1')}catch(e){}")
    pg.goto(U);pg.wait_for_function("()=>typeof window.__ev==='function'",timeout=20000);pg.wait_for_timeout(800)
    E=lambda s:pg.evaluate("s=>window.__ev(s)",s)
    data=E("""JSON.stringify({
      biz: BIZ.map(c=>({n:c.nm,r:c.r,price:c.bz.price,inc:c.bz.inc,binc:bInc(c),lav:!!c.lk.lav,cave:typeof hasCave==='function'?!!hasCave(c):null})),
      go: GO.map(g=>({id:g.id,n:g.n,rw:g.rw,diff:g.diff,army:!!g.army})),
      W, WG, SELL, PODUST, POUP, UPC, MNP, GOLD, LEG, XMP, HMAX, DAY_MAX,
      rar: (()=>{const o={};D.forEach(c=>{if(!c.hx&&!c.ed&&c.kind!=='sec'){o[c.r]=(o[c.r]||0)+1}});return o})(),
      total: D.length,
      broom: Object.fromEntries(Object.entries(BROOM).map(([k,v])=>[k,v])),
      app: Object.fromEntries(Object.entries(APP).map(([k,v])=>[k,{loot:v.loot,st:v.st}])),
    })""")
    open('data.json','w').write(data)
    d=json.loads(data)
    print(len(d['biz']),'negócios', len(d['go']),'golpes', d['rar'], d['total'])
    print('HMAX',d['HMAX'],'DAY_MAX',d['DAY_MAX'],'GOLD',d['GOLD'],'LEG',d['LEG'])
    print('biz price range', min(x['price'] for x in d['biz']), max(x['price'] for x in d['biz']))
    print(sorted([(x['price'],x['binc']) for x in d['biz']])[:8], '...', sorted([(x['price'],x['binc']) for x in d['biz']])[-4:])
    print('go', [(g['id'],g['rw'],g['diff']) for g in d['go']])
    print('broom', json.dumps(d['broom'])[:600])
