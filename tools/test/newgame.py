import os
ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')); SH=os.path.join(ROOT,'shots'); os.makedirs(SH,exist_ok=True)
src=open(os.path.join(ROOT,'tools/test/e2e.py')).read().split('with sync_playwright()')[0]; exec(src.split('\n',2)[2])
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for vp in [(390,844),(1280,800)]:
        p=page(b,vp=vp); p.click('[data-act="play:new"]'); p.click('[data-act=choose]',timeout=20000); p.wait_for_timeout(1500); p.evaluate("()=>{const s=SP.app.sim.s;s.day=9;s.cash=777;window.dispatchEvent(new Event('pagehide'));document.dispatchEvent(new Event('visibilitychange'))}")
        p.reload(); p.wait_for_function('window.SP',timeout=100000); p.wait_for_selector('#t-act [data-act=restart]'); print(p.inner_text('#t-act').replace('\n','|'))
        p.click('#t-act [data-act=restart]'); p.wait_for_timeout(500); p.screenshot(path=f'{SH}/ng_{vp[0]}.png'); p.click('#modal [data-act=closemodal]',timeout=20000); print('cancel ok, still title',p.is_visible('#title'))
        p.click('#t-act [data-act=restart]'); p.click('#modal [data-act=wipe]',timeout=20000); p.wait_for_timeout(500); p.screenshot(path=f'{SH}/ng2_{vp[0]}.png'); p.click('[data-act=choose]',timeout=20000); p.wait_for_timeout(2500); print('title new',p.evaluate("()=>[SP.app.mode,SP.app.sim.s.day,SP.app.sim.s.cash,document.getElementById('title').className,document.getElementById('modal').hidden,SP.ui.talking]"))
        # and from the menu inside the game
        p.evaluate("()=>{while(SP.ui.talking){const o=document.querySelector('#say [data-act^=optn]');(o||document.querySelector('#say [data-act=say]')).click()}SP.app.sim.s.day=5;SP.ui.show('menu')}"); p.wait_for_timeout(500); p.click('#sheet [data-act=restart]'); p.click('#modal [data-act=wipe]',timeout=20000); p.click('[data-act=choose]',timeout=20000); p.wait_for_timeout(1500); print('menu new',p.evaluate("()=>[SP.app.mode,SP.app.sim.s.day,SP.app.sim.s.cash,SP.app.sim.speed]"))
    b.close()
