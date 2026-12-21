import os
ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')); SH=os.path.join(ROOT,'shots'); os.makedirs(SH,exist_ok=True)
import http.server,threading,functools,json
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8124),functools.partial(H,directory=ROOT+'/preview')); threading.Thread(target=srv.serve_forever,daemon=True).start()
U='http://127.0.0.1:8124/index.html#test'
FAST="""()=>{const {app,ui,eng,step}=SP;eng.render=()=>{};window.log=[];window.go=(until,max=60000)=>{const g=()=>app.sim;let n=0;while(n++<max&&!until(g())){
 if(ui.open){ui.hide();continue}const q=s=>document.querySelector(s),vis=e=>e&&!e.closest('[hidden]');let b;
 if(document.querySelector('#modal h2')&&/undefined|NaN/.test(q('#modal').innerText))log.push('BADM '+q('#modal').innerText);if(vis(b=q('#modal [data-act=winterjob]'))||vis(b=q('#modal .btn'))){log.push('M:'+q('#modal h2').textContent);b.click();continue}
 if(ui.talking){const o=document.querySelectorAll('#say [data-act^=optn]');const t=q('#say p').textContent;if(/undefined|\\{|\\}|NaN/.test(t))log.push('BAD '+t);if(o.length){log.push('C:'+o[0].textContent);(o[window.pk||0]||o[0]).click()}else q('#say [data-act=say]').click();continue}
 if(app.shift){const S=app.shift;const s=S.spots.filter(x=>{const k=S.step(x);return k&&k.tap&&!S.queue.includes(x.i)})[0];if(s&&S.queue.length<2)S.tap(s.i)}
 else if(vis(b=q('#alert [data-act=duty]'))||(window.sh&&vis(b=q('#alert [data-act=shift]')))){b.click();continue}
 else if(!g().s.me.job&&g().s.tick===3)g().takeJob(g().s.day<3?'waiter':g().summer?(g().s.day>120?'fisher':'waiter'):'fisher');
 step(0.05)}return [n,app.sim.s.day,app.sim.s.story.seen.length]}}"""
def page(b,store=None,vp=(390,844)):
    c=b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=True)
    c.add_init_script("if(!sessionStorage.x){sessionStorage.x=1;"+"".join(f"localStorage.setItem({json.dumps(k)},{json.dumps(v)});" for k,v in (store or {}).items())+"localStorage.setItem('seapalace.settings',JSON.stringify({q:'low',sound:false,music:false,hold:true}))}")
    p=c.new_page();p.on('pageerror',lambda e:print('ERR',e.stack[:600]));p.on('console',lambda m:m.type=='error' and '404' not in m.text and print('CON',m.text[:300]));p.goto(U);p.wait_for_function('window.SP',timeout=100000);return p
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    p=page(b); p.click('[data-act="play:new"]'); p.wait_for_timeout(800); p.click('[data-act=choose]'); p.evaluate(FAST)
    print('new',p.evaluate("()=>{window.sh=1;const r=go(g=>g.s.day>=8);window.sh=0;return r}"))
    print('to d56',p.evaluate("()=>{SP.app.setSpeed(2);return go(g=>g.s.day>=56)}"))
    print('winter shift',p.evaluate("()=>{window.sh=1;const r=go(g=>g.s.day>=64);window.sh=0;return r}"))
    print('to end',p.evaluate("()=>{SP.app.setSpeed(4);return go(g=>g.s.story.over||g.s.over||g.s.day>300)}"))
    print('\n'.join(p.evaluate("log")))
    print(p.evaluate("()=>[SP.app.sim.s.cash,SP.app.sim.s.story.over,SP.app.sim.s.story.items.length]"))
    for k in ['work','me','story','village','ledger','storm','goal','menu','bikes','konoba','rep','fish']:
        t=p.evaluate(f"()=>{{SP.ui.show('{k}');return document.getElementById('sheet-in').innerText}}"); 
        if any(x in t for x in ('undefined','NaN','null','[object')): print('BADPANEL',k,t[:300])
        p.wait_for_timeout(350); w=p.evaluate("()=>{const e=document.getElementById('sheet-in');return e.scrollWidth-e.clientWidth}"); w and print('overflow',k,w)
        if k in('work','story','fish','menu'): p.screenshot(path=f'{SH}/p_{k}.png')
    p.evaluate("()=>{SP.ui.hide()}"); p.reload(); p.wait_for_function('window.SP',timeout=100000); print('reload:',p.evaluate("()=>document.getElementById('t-act').innerText"))
    # an owner's save from 0.6.5, like Janez's
    old=open(os.path.join(ROOT,'tools/test/old_save_0.6.5.json')).read()
    p=page(b,{'seapalace.save.v1':old,'seapalace.lang':'sl'},(1280,800)); p.click('[data-act=play]'); p.wait_for_timeout(500); p.evaluate(FAST); print('old save',p.evaluate("()=>[document.getElementById('dock').innerText.replace(/\\n+/g,' '),...go(g=>g.s.day>=30)]")); print(p.evaluate("log").__str__()[:900]); p.evaluate("()=>SP.ui.show('storm')"); p.wait_for_timeout(300)
    b.close()
