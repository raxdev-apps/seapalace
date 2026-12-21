# Screenshots and render stats from the preview build.  python3 tools/shot.py
import sys, json, http.server, threading, functools
from playwright.sync_api import sync_playwright
h = functools.partial(http.server.SimpleHTTPRequestHandler, directory='preview'); h.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8123), h); threading.Thread(target=srv.serve_forever, daemon=True).start()
JOBS = json.load(open(sys.argv[1])) if len(sys.argv) > 1 else []
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    for view in dict.fromkeys(j['v'] for j in JOBS):
        w, hh = {'m': (390, 844), 'd': (1280, 800), 'l': (844, 390)}[view]
        c = b.new_context(viewport={'width': w, 'height': hh}, device_scale_factor=1, has_touch=view != 'd')
        c.add_init_script("try{localStorage.getItem('seapalace.settings')||localStorage.setItem('seapalace.settings',JSON.stringify({q:'high',sound:false,hold:true}))}catch(e){}")
        pg = c.new_page(); pg.on('console', lambda m: m.type in ('error', 'warning') and 'GPU stall' not in m.text and print('  console:', m.text[:600])); pg.on('pageerror', lambda e: print('  PAGEERROR', e.stack[:900]))
        pg.goto('http://127.0.0.1:8123/index.html#test'); pg.wait_for_function('window.SP', timeout=150000, polling=500); pg.evaluate('SP.app.frozen=true')
        for j in [j for j in JOBS if j['v'] == view]:
            r = pg.evaluate("(js)=>{const {app,eng,ui,step,view}=SP;const settle=(n=1)=>{for(let i=0;i<n;i++)step(0.016,true);};const r=eval(js);step(0.016,true);step(1.2);ui.hud();ui.pinState();ui.placePins(eng);eng.render();return r===undefined?null:JSON.stringify(r)}", j.get('js', ''))
            pg.wait_for_timeout(700)
            pg.screenshot(path=f"shots/{j['n']}.png"); print(j['n'], r or '')
    b.close()
