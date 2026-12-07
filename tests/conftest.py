"""Testes da Invicta Cartas: abrem a app num Chromium sem ecrã, como num iPhone (390x844).

Antes de correr: python3 app/build.py
Correr: python3 -m pytest -q tests
"""
import functools, http.server, os, socketserver, threading
import pytest
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, "app", "dist")
SKIP_INTRO = "try{['invictaIntro3','invictaV4','invictaV5','invictaV6','invictaV7','invictaV8','invictaV81','invictaV9','invictaV10','invictaV11'].forEach(k=>localStorage.setItem(k,'1'))}catch(e){}"


def _make_test_html():
    s = open(os.path.join(DIST, "index.html"), encoding="utf-8").read()
    j = s.rfind("</script>")
    k = s.rfind("}", 0, j)
    hook = "window.__ev=s=>eval(s);"
    open(os.path.join(DIST, "test.html"), "w", encoding="utf-8").write(s[:k] + hook + s[k:])


@pytest.fixture(scope="session")
def base_url():
    _make_test_html()
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=DIST)
    handler.log_message = lambda *a, **k: None
    srv = socketserver.TCPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    yield f"http://127.0.0.1:{srv.server_address[1]}/test.html"
    srv.shutdown()


@pytest.fixture(scope="session")
def fam_url(base_url):
    """O Worker verdadeiro (com Durable Objects falsos) num servidor local, para testar a família."""
    import subprocess
    pr = subprocess.Popen(["node", os.path.join(ROOT, "tests", "servidor_teste.mjs"), DIST], stdout=subprocess.PIPE, text=True)
    port = pr.stdout.readline().strip()
    yield f"http://127.0.0.1:{port}/test.html"
    pr.terminate()


@pytest.fixture(scope="session")
def browser():
    with sync_playwright() as p:
        b = p.chromium.launch()
        yield b
        b.close()


class App:
    def __init__(self, page, url):
        self.page, self.url, self.errors = page, url, []
        page.on("pageerror", lambda e: self.errors.append(f"{e} | {(e.stack or '')[:400]}"))

    def open(self, state=None, wait=600):
        if state is not None:
            self.page.evaluate("s=>localStorage.setItem('invictaCartas',JSON.stringify(s))", state)
        self.page.goto(self.url)
        self.page.wait_for_function("()=>typeof window.__ev==='function'", timeout=30000)
        self.page.wait_for_timeout(wait)
        return self

    def ev(self, code):
        return self.page.evaluate("s=>window.__ev(s)", code)

    def clear_toasts(self):
        self.page.evaluate("()=>document.querySelectorAll('.toast').forEach(t=>t.remove())")


@pytest.fixture
def app(browser, base_url):
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True)
    ctx.add_init_script(SKIP_INTRO)
    page = ctx.new_page()
    page.goto(base_url.replace("test.html", "index.html"))
    a = App(page, base_url)
    yield a
    ctx.close()


@pytest.fixture
def pessoa(browser):
    """Cria telemóveis separados (cada um com o seu contexto), para testes com várias pessoas."""
    ctxs = []

    def novo(url):
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True)
        ctx.add_init_script(SKIP_INTRO)
        ctxs.append(ctx)
        a = App(ctx.new_page(), url)
        return a.open(wait=700)

    yield novo
    for c in ctxs:
        c.close()
