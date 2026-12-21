import { createEngine, guessQuality } from './world/engine.js';
import { Sim, DEMAND, TICKS, DAY_SECONDS, hourOf, BIZ, MONTHS } from './sim.js';
import { createUI } from './ui.js';
import { ambience, musicState, setMusic, setSound, sfx, unlock } from './audio.js';

const KEY = 'seapalace.save.v1', OPT = 'seapalace.settings';
const load = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode: play on without saving */ } };

const app = {
  version: '0.5.0', music: musicState, mode: 'title', speed: 1, last: 1, held: false, modal: false,
  opts: Object.assign({ sound: true, music: true, hold: true, q: guessQuality() }, load(OPT) || {}),
  bench: null, startBench, sim: null, look: () => eng.lookOut(), unlock, setSpeed, setOpt, newGame, play, onPanel, onModal
};
let eng, ui, acc = 0, prev = 0, slow = 0, popT = 0, saveT = 0;

function wire() {
  app.sim.on((t, d) => {
    if (t === 'income') ui.income(d.id, d.v);
    else if (t === 'note') { if (d.tone !== 'info') ui.toast(d.text, d.tone === 'good' ? 'good' : d.tone === 'bad' ? 'bad' : ''); }
    else if (t === 'goal') { sfx.goal(); ui.toast(`${d.g.t}: done. +€${d.g.reward}`, 'good'); }
    else if (t === 'warning') { sfx.warn(); if (app.speed > 1) setSpeed(1); }
    else if (t === 'ferry') sfx.horn(); else if (t === 'repaired') sfx.hammer(); else if (sfx[t]) sfx[t]();
    if (t === 'winter') ui.winter(); if (t === 'year') ui.year(d.year); if (t === 'over') ui.over();
    if (t === 'newday' || t === 'build') save();
  });
}
function save() { if (app.mode === 'play') store(KEY, app.sim.s); }
function setSpeed(v) { app.speed = v; if (v) app.last = v; ui.speed(v); }
function setOpt(k, v) { app.opts[k] = v; store(OPT, app.opts); if (k === 'sound') setSound(v); if (k === 'music') setMusic(v); if (k === 'q') { save(); location.reload(); } ui.refresh(); }
function onPanel(id) { app.held = !!id && app.opts.hold; if (id) eng.focus({ storm: 'none', supplies: 'none' }[id] || id, true); else if (app.mode === 'play') eng.home(); }
/* speed test: five 6-second flights through the hardest scenes */
const SCENES = [['Whole bay, midday', 12, 'sunny'], ['Waterfront, afternoon', 15.5, 'sunny'], ['Street close up', 11, 'sunny'], ['Mega storm', 14, 'storm'], ['Sunset over the sea', 19.6, 'sunny']];
function startBench() { ui.closeModal(); ui.hide(); app.bench = { i: 0, t: -0.7, ms: [], out: [] }; document.body.classList.add('bench'); }
function benchFrame(ms) {
  const b = app.bench; if (!b) return; b.t += ms / 1000; if (b.t > 0) b.ms.push(ms);
  if (b.t >= 6) { const a = b.ms.slice().sort((x, y) => x - y), avg = a.reduce((x, y) => x + y, 0) / a.length; b.out.push({ n: SCENES[b.i][0], fps: 1000 / avg, low: 1000 / a[Math.min(a.length - 1, Math.floor(a.length * 0.99))] }); b.ms = []; b.t = -0.7; if (++b.i >= SCENES.length) return endBench(); }
  eng.fly(b.i, Math.max(0, Math.min(1, b.t / 6)));
}
function endBench() {
  const out = app.bench.out; app.bench = null; document.body.classList.remove('bench'); eng.home(true); const cv = eng.renderer.domElement;
  ui.benchResult(out, { device: (navigator.userAgent.match(/\(([^)]+)\)/) || [])[1] || '', gpu: eng.gpu(), size: `${cv.width} × ${cv.height}`, scale: Math.round(eng.scale * 100) + '%', q: app.opts.q, fx: eng.fx, calls: eng.calls() });
}
function onModal(v) { app.modal = v; }
function newGame() { app.sim = new Sim(); wire(); if (app.mode === 'title') play(true); else { save(); setSpeed(1); ui.hud(); ui.pinState(); eng.home(); } }
function play(fresh) {
  if (fresh) { app.sim = new Sim(); wire(); }
  app.mode = 'play'; ui.enter(); ui.hud(); ui.pinState(); setSpeed(1); eng.home(); save(); if (app.sim.s.over) ui.over();
}

/* what the 3D view needs to know, rebuilt in place every frame (no garbage) */
const view = { hour: 9, wx: 'sunny', crowd: 0, riders: 0, parked: 0, tables: 0, diners: 0, beach: 0, anchor: 0, tours: 0, pax: false, fish: true, ferry: true, small: true, pace: 1, moored: 0, spin: false, biz: { workshop: {}, bikes: {}, konoba: {} } };
const CW = { sunny: 1, jugo: 0.6, bura: 0.14, storm: 0.02 }, bell = (h, a, b, e) => Math.max(0, Math.min(1, (h - a) / e, (b - h) / e));
function fill(frac, ts) {
  const g = app.sim, s = g.s, title = app.mode === 'title' || !!app.bench, h = app.bench ? SCENES[app.bench.i][1] : title ? 18.7 : hourOf(Math.min(0.9999, (s.tick + frac) / TICKS)), wx = app.bench ? SCENES[app.bench.i][2] : title ? 'sunny' : g.weather, m = title ? 3 : g.month;
  const v = view, cw = CW[wx], d = DEMAND[m]; v.hour = h; v.wx = wx; v.spin = title && !app.bench; v.pace = title ? 4 : Math.max(1, ts);
  v.crowd = title ? 0.8 : (0.05 + d * 0.95) * cw * bell(h, 6.5, 24.5, 2.5) * (0.6 + s.rep * 0.08);
  const fleet = BIZ.bikes.fleet[s.biz.bikes.lvl - 1], out = title ? 5 : h > 8 && h < 19 && !s.prep.bikes ? Math.min(8, Math.ceil(s.today.bikes * 0.6)) : 0;
  v.riders = out; v.parked = s.prep.bikes || wx === 'storm' ? 0 : Math.max(0, fleet - (h < 19 ? s.today.bikes : 0));
  const kl = title ? 3 : s.biz.konoba.lvl, open = kl && !s.prep.konoba; v.tables = open ? [0, 4, 6, 8, 10, 12][kl] : 0;
  v.diners = title ? 12 : open ? Math.min(v.tables * 2, Math.round(g.demand('konoba') / 4 * (bell(h, 17.8, 23.6, 1) + 0.4 * bell(h, 11.8, 14.8, 0.6)))) : 0; if (s.food <= 0 && !title) v.diners = 0;
  v.beach = d * (wx === 'sunny' ? 1 : wx === 'jugo' ? 0.2 : 0) * bell(h, 8.5, 20, 1.6); if (d < 0.3) v.beach = 0;
  const lee = wx === 'storm' ? 0.2 : wx === 'bura' ? 0.45 : wx === 'jugo' ? 0.75 : 1; v.anchor = title ? 0.85 : (d * 0.98 + 0.01) * lee; v.moored = Math.min(1, d * 1.1 + 0.04) * (wx === 'storm' ? 0.35 : wx === 'bura' ? 0.6 : 1);
  v.tours = title ? 0.9 : (wx === 'sunny' ? d : wx === 'jugo' ? d * 0.4 : 0) * (h > 7.5 && h < 21 ? 1 : 0.3); v.pax = title || (d > 0.45 && (wx === 'sunny' || wx === 'jugo')); v.fish = wx === 'sunny' || wx === 'jugo'; v.ferry = wx === 'sunny' || wx === 'jugo'; v.small = title || !s.prep.riva;
  for (const k in v.biz) { const b = v.biz[k]; b.lvl = title ? Math.max(1, s.biz[k].lvl) : s.biz[k].lvl; b.cond = title ? 100 : s.biz[k].cond; b.stowed = k === 'konoba' ? s.prep.konoba : s.prep.bikes; }
  return v;
}

const SPT = DAY_SECONDS / TICKS; // seconds per tick
function step(dt, first) {
  const running = app.mode === 'play' && !app.held && !app.modal && !app.bench && app.speed > 0 && !app.sim.s.over, ts = running ? app.speed : 0;
  if (running) { acc += dt * ts; let n = 0; while (acc >= SPT && n++ < 8) { acc -= SPT; app.sim.tickOnce(); if (app.modal || app.sim.s.over) { acc = 0; break; } } }
  eng.update(dt, fill(acc / SPT, ts), first); ambience(view.wx, dt, view.hour);
  if (app.mode === 'play') { ui.placePins(eng); if ((slow += dt) > 0.25) { slow = 0; ui.hud(); ui.pinState(); ui.needle(); ui.refresh(); } if ((popT += dt) > 0.45) { popT = 0; ui.flushPops(eng); } if ((saveT += dt) > 20) { saveT = 0; save(); } }
}
function loop(now) { requestAnimationFrame(loop); if (app.frozen) return; const ms = now - prev; prev = now; eng.adapt(ms); benchFrame(ms); step(Math.min(0.05, ms / 1000)); eng.render(); }

document.addEventListener('visibilitychange', () => { if (document.hidden) save(); prev = performance.now(); });
addEventListener('pagehide', save);

async function boot() {
  const paint = () => new Promise((r) => { const t = setTimeout(r, 60); requestAnimationFrame(() => setTimeout(() => { clearTimeout(t); r(); }, 0)); });
  document.getElementById('title').classList.add('boot'); document.documentElement.classList.toggle('hq', app.opts.q === 'high' && !matchMedia('(pointer:coarse)').matches);
  setSound(app.opts.sound); setMusic(app.opts.music); const s = load(KEY); app.sim = new Sim(s && s.v === 1 ? s : null); ui = createUI(app); wire(); ui.bar(0.3); await paint();
  try { eng = await createEngine(document.getElementById('world'), app.opts.q, 'map/', (v) => ui.bar(0.3 + v * 0.45)); } catch (e) { console.error(e); document.getElementById('t-line').textContent = (/map|fetch|webp|png/i.test(e.message) ? 'The map could not be loaded. Check the connection and reload.' : 'This device cannot show 3D graphics. Try another browser, or turn on hardware acceleration.'); document.getElementById('t-act').innerHTML = ''; return; }
  eng.onPick = (id) => { if (app.mode !== 'play') return; if (id) { sfx.tap(); ui.show(id); } else ui.hide(); }; eng.onBolt = sfx.thunder;
  const cv = eng.renderer.domElement; cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); save(); }); cv.addEventListener('webglcontextrestored', () => location.reload());
  ui.bar(0.8); await paint(); step(0.016, true); eng.render(); ui.bar(1); await paint();
  ui.title(s && s.v === 1 ? `${(s.day % 10) + 1} ${MONTHS[Math.floor(s.day / 10) % 12]}, year ${Math.floor(s.day / 120) + 1}` : ''); prev = performance.now();
  if (location.hash === '#test') app.frozen = true, window.SP = { app, get eng() { return eng; }, ui, step, view }; requestAnimationFrame(loop);
}
boot();
