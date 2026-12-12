import json, sys
from playwright.sync_api import sync_playwright
js = open(sys.argv[1]).read()
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    pg.goto("http://localhost:8765/test.html")
    pg.wait_for_timeout(1500)
    r = pg.evaluate("s=>window.__ev(s)", js)
    open(sys.argv[2], "w").write(r if isinstance(r, str) else json.dumps(r, ensure_ascii=False))
    b.close()
