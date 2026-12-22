import os
ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')); SH=os.path.join(ROOT,'shots'); os.makedirs(SH,exist_ok=True)
import sys, json, http.server, threading, functools, time
from playwright.sync_api import sync_playwright
R=ROOT+'/preview'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8123),functools.partial(H,directory=R)); threading.Thread(target=srv.serve_forever,daemon=True).start()
D="app.mode='play';if(!app.sim.s.me.g){app.sim.s.me.g='f';app.sim.s.me.name='Mara'};ui.closeModal();ui.enter();document.getElementById('pick').hidden=true;app.ask=0;"
W=lambda d,t,w:f"app.sim.s.day={d};app.sim.s.tick={t};app.sim.s.wx[0].k='{w}';"
C=lambda p,t:f"eng.ctl.target.set({t});eng.cam.position.set({p});"
S="for(let i=0;i<%d;i++){view.snap=true;step(0.05,i%%40==0)};app.sim.s.story.last=999;"
N='app.sim.scene=()=>null;'
SJ=lambda j:"ui.hide();ui.closeModal();app.shift=null;app.sim.s.today.worked=0;app.sim.s.today.duty=0;app.sim.s.me.sick=0;app.sim.s.me.off=false;app.sim.s.me.energy=80;"+("app.startShift('storm');" if j=='storm' else f"app.sim.s.me.job='{j}';app.startShift();")+"for(let i=0;i<300;i++){app.shift&&app.shift.update(0.03)};for(let i=0;i<50;i++)eng.update(0.05,view);"
FO=lambda k,d,y=1.0,x=0:"eng.ctl.minDistance=1;{const P=eng.life.P;step(0.05,true);const i=P.find('"+k+"');window.fi=i;if(i>=0){const X=P.pos[i*3],Y=P.pos[i*3+1],Z=P.pos[i*3+2];eng.followPerson('"+k+"');for(let q=0;q<30;q++)step(0.05);eng.followPerson(null);eng.ctl.minDistance=1;eng.ctl.target.set(X,Y,Z);eng.cam.position.set(X+"+str(x)+",Y+"+str(y)+",Z+"+str(d)+");}}"
J=[]

B="app.sim.s.biz.boats.lvl=4;app.sim.s.me.energy=90;"
for v in "dm":
    J+= [(v,v+'_dock',D+N+W(35,16,'sunny')+B+SJ('dock')),
     (v,v+'_resc',D+N+W(35,14,'jugo')+B+"app.shift=null;ui.hide();ui.closeModal();document.getElementById('shift').hidden=true;document.querySelectorAll('.spot').forEach(e=>e.style.display='none');app.sim.s.sos=app.sim.hour+2;app.startShift('rescue');for(let i=0;i<120;i++){app.shift&&app.shift.update(0.03)};for(let i=0;i<50;i++)eng.update(0.05,view);")]
J+=[('d','d_bay',D+N+W(35,13,'sunny')+B+"app.shift=null;ui.hide();ui.closeModal();document.getElementById('shift').hidden=true;document.querySelectorAll('.spot').forEach(e=>e.style.display='none');eng.home(true);"+S%60),
 ('d','d_vip',D+N+W(35,13,'sunny')+B+"app.shift=null;ui.hide();ui.closeModal();document.getElementById('shift').hidden=true;document.querySelectorAll('.spot').forEach(e=>e.style.display='none');app.vipSeen=35;app.sim.s.vip={day:35,yacht:'Aurora',want:['fish','service','berth'],got:{}};"+S%60+FO('vip0',5,1.6,1.5)),
 ('d','d_rent',D+N+W(35,3,'sunny')+B+"app.shift=null;ui.hide();ui.closeModal();document.getElementById('shift').hidden=true;document.querySelectorAll('.spot').forEach(e=>e.style.display='none');"+S%40+"eng.focus('boats');for(let q=0;q<60;q++)step(0.05)")]
sel=sys.argv[1:]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for v,(w,h) in {'d':(1280,800),'m':(390,844)}.items():
        js=[j for j in J if j[0]==v and (not sel or j[1] in sel)]
        if not js: continue
        c=b.new_context(viewport={'width':w,'height':h},has_touch=v=='m'); 
        c.add_init_script("try{localStorage.setItem('seapalace.settings',JSON.stringify({q:'high',sound:false,music:false,hold:true}))}catch(e){}")
        pg=c.new_page(); pg.on('pageerror',lambda e:print('ERR',e.stack[:700])); pg.on('console',lambda m:m.type=='error' and print('con',m.text[:900]))
        t=time.time(); pg.goto('http://127.0.0.1:8123/index.html#test'); pg.wait_for_function('window.SP',timeout=200000,polling=500); print('load',time.time()-t)
        for _,n,s in js:
            try:
                print(pg.evaluate('()=>{const d=SP.eng.life.PLACES.dock;return d.fit}'));r=pg.evaluate("(js)=>{const {app,eng,ui,step,view}=SP;eval(js);for(let i=0;i<3;i++)step(0.016,true);step(0.3);if(app.mode==='play'){ui.hud();ui.pinState();ui.placePins(eng);}eng.render();return JSON.stringify([eng.life.P.tris(),eng.calls(),app.mode])}",s)
                pg.wait_for_timeout(900); pg.screenshot(path=f'{SH}/{n}.png',timeout=120000); print(n,r,flush=True)
            except Exception as e: print(n,'FAIL',str(e)[:500],flush=True)
    b.close()
