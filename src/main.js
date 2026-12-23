import { createEngine, guessQuality } from './world/engine.js';
import { zmoreUltra } from './moc.js';
import { naslov } from './naslov.js';
import { Shift } from './shift.js';
import { Sim, DEMAND, TICKS, DAY_SECONDS, hourOf, BIZ, MONTHS, JOBS, FISH, FISH_IDS } from './sim.js';
import { createUI } from './ui.js';
import { CAST, L, HEARD, SCENES as SCENES3, FIRST } from './story.js';
import { dnevnik } from './dnevnik.js';
import { telefon } from './telefon.js';
import { trgovina } from './rx.js';
import { imam, seja, uskladi } from './lastnina.js';
import { ambience, musicState, setMusic, setSong, setSound, sfx, unlock } from './audio.js';

const LANG = 'en';
const SLOT = (() => { try { return localStorage.getItem('seapalace.mesto') === '2' && (imam('mesto') || localStorage.getItem('seapalace.save.v1.2')) ? 2 : 1; } catch (e) { return 1; } })();   // the second bay
const KEY = SLOT === 2 ? 'seapalace.save.v1.2' : 'seapalace.save.v1', OPT = 'seapalace.settings', OUT = 'seapalace.most', BACK = 'seapalace.nazaj';   // OUT and BACK: hand-over to the 3D island and home again
const load = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode: play on without saving */ } };

const app = {
  version: '1.27.0', ultra: () => (moc === null ? (moc = zmoreUltra()) : moc), lang: LANG, music: musicState, mode: 'title', speed: 1, last: 1, held: false, modal: false,
  opts: Object.assign({ sound: true, music: true, song: 'theme', hold: true, q: guessQuality() }, load(OPT) || {}),
  bench: null, startBench, sim: null, look: () => eng.lookOut(), map: () => { ui.who(null); if (eng.away()) eng.goPlace('zaliv'); else { eng.wholeIsle(); if (!localStorage.getItem('seapalace.zemljevid')) { try { localStorage.setItem('seapalace.zemljevid', '1'); } catch (e) { /* private mode */ } ui.toast(matchMedia('(pointer:coarse)').matches ? L('Move the island with one finger, zoom and turn with two. Tap a place to go there.', 'Z enim prstom premikaš otok, z dvema približaš in zavrtiš. Tapni kraj in poletiš tja.', 'Jednin prston mičeš otok, s dva približiš i okreneš. Takni misto i letiš tamo.') : L('Drag to move the island, scroll to zoom, right button to turn. Click a place to go there.', 'Povleci in premikaj otok, s koleščkom približaš, z desnim gumbom zavrtiš. Klikni kraj in poletiš tja.', 'Povuci i miči otok, kotačićen približiš, desnin botunon okreneš. Klikni misto i letiš tamo.')); } } }, place: (k) => { ui.who(null); eng.goPlace(k); }, unlock, setSpeed, setOpt, newGame, play, pickNew: true, choose: (...a) => choose(...a), startShift: (k, b) => startShift(k, b), sceneDone, look3: (k) => lookAt(k), endShift: (e) => endShift(e), island: (w) => island(w), canWork3: () => canWork3(), canScene3: (sc) => canScene3(sc), scene3: () => scene3(), leave: () => { ui.who(null); eng.home(); }, shift: null, ask: 0, onPanel, onModal
};
let moc = null, nas = null, eng, ui, acc = 0, prev = 0, slow = 0, popT = 0, saveT = 0, storyT = 0, hearT = 3;

function wire() {
  app.sim.on((t, d) => {
    if (t === 'income') ui.income(d.id, d.v);
    else if (t === 'note') { if (d.tone !== 'info') ui.toast(d.text, d.tone === 'good' ? 'good' : d.tone === 'bad' ? 'bad' : ''); }
    else if (t === 'goal') { sfx.goal(); ui.toast(`${d.g.t}: done.${d.g.reward ? ` +€${d.g.reward}` : ''}`, 'good'); }
    else if (t === 'warning') { sfx.warn(); if (app.speed > 1) setSpeed(1); }
    else if (t === 'ferry') sfx.tap(); else if (t === 'repaired') sfx.hammer(); else if (sfx[t]) sfx[t]();
    if (t === 'paid') { if (!d.res) ui.paid(d); } if (t === 'winter') ui.winter(); if (t === 'year') ui.year(d.year); if (t === 'over') ui.over(); if (t === 'vipdone') ui.vipDone(d); if (t === 'sos') { sfx.warn(); setSpeed(1); ui.hud(); } if (t === 'vip') sfx.horn();
    if (t === 'dayend') ui.evening(d); if (t === 'newday' || t === 'build') save();
  });
}
function save() { if (app.mode === 'play') store(KEY, app.sim.s); }
function setSpeed(v) { app.speed = v; if (v) app.last = v; ui.speed(v); }
function setOpt(k, v) { app.opts[k] = v; store(OPT, app.opts); if (k === 'sound') setSound(v); if (k === 'music') setMusic(v); if (k === 'song') { setSong(v); if (!app.opts.music) setOpt('music', true); } if (k === 'lang') { try { localStorage.setItem('seapalace.lang', v); } catch (e) { /* private mode */ } save(); location.reload(); } if (k === 'q') { try { localStorage.removeItem('sp.poskus.q'); } catch (e) { /* private mode */ } save(); location.reload(); } ui.refresh(); }
function onPanel(id) { app.held = !!id && app.opts.hold; if (id) { ui.who(null); if (eng.away() && !eng.site(id) && id !== 'me') { app.stay = true; return; } app.stay = false; if (id === 'me' && eng.life.P.find('me') >= 0) eng.followPerson('me'); else eng.focus(id, true); } else if (app.mode === 'play' && !app.shift && !app.stay) eng.home(); }
/* the first choice of the game: who you are */
function pick(fresh) { app.mode = 'pick'; app.pickNew = fresh; app.pick = 'f'; ui.pickScreen(); eng.stageView(); }
function choose(g, name) { if (app.pickNew) { app.sim = new Sim(); wire(); } const m = app.sim.s.me; m.g = g; m.name = name; play(false); if (app.pickNew) { if (document.documentElement.dataset.no3 !== '1' && !app.frozen) { island(0, null, 1); return; } ui.toast(`Welcome to the bay, ${name}`, 'good'); } }
/* a new player lands on the island: catamaran, pier, free bike, first diamond, a job */
const firstDay = () => ({ ladja: FIRST.ship, arrive: ui.parcel(SCENES3[0]), kolo: ui.parcel(FIRST.bike), delo: ui.parcel(FIRST.job), poklic: FIRST.job.opt.map((o) => o.job) });
/* a shift the player works by hand: the clock slows down to the length of the shift */
function startShift(kind, bias) {
  const g = app.sim, duty = kind === 'storm', sea = kind === 'sea', sos = kind === 'rescue', j = duty ? 'storm' : sos ? 'rescue' : sea ? 'fisher' : g.s.me.job; if ((duty ? !g.wild : sos ? !g.s.sos : sea ? false : !g.working) || app.shift || !eng.life.PLACES[sos ? 'fisher' : j] || !eng.life.PLACES[sos ? 'fisher' : j].spots.length) return; app.ask = 0; ui.hide(); ui.who(null); if (!app.speed) setSpeed(1);
  g.live = true; const J = duty ? { to: Math.min(21, g.hour + 5), tip: 0 } : sos ? { to: Math.min(20, g.hour + 2), tip: 0 } : sea ? { to: Math.min(28, g.hour + 3.5), tip: 0 } : JOBS[j]; let b = 0; while (b < TICKS && hourOf(b / TICKS) < J.to) b++; const sh = app.shift = new Shift(j, eng.life.PLACES[sos ? 'fisher' : j], sos ? { len: 27, level: 3, energy: g.s.me.energy, heat: 1, busy: 1, tip: 0 } : duty ? { len: g.weather === 'storm' ? 46 : 32, level: 2, energy: g.s.me.energy, heat: 1, busy: g.weather === 'storm' ? 1.15 : 0.85, tip: 0 } : { level: g.skill(j), energy: g.s.me.energy, heat: g.heat(), busy: j === 'fisher' ? 1 : J.tip ? 0.7 + Math.min(1.2, g.tipsOf(j) / J.tip) * 0.4 : 0.9, tip: j === 'fisher' ? 0 : g.tipsOf(j) * 0.085 }); sh.sea = sea; sh.bias = bias; sh.a = g.s.tick; sh.b = Math.max(b, sh.a + 1); sh.day = g.s.day; document.body.classList.add('onshift'); eng.workView(sos ? 'fisher' : j); ui.shiftStart(sh); sfx.build();
}
function endShift(early) { const sh = app.shift, g = app.sim; if (!sh) return; const r = sh.result(); if (early) r.quality *= Math.min(1, sh.t / sh.o.len); app.shift = null; g.live = false; document.body.classList.remove('onshift'); if (!early) { if (sh.sea) mrx(40); else if (sh.job === 'storm' || sh.job === 'rescue') mrx(60); else mrxDelo(r.quality); } if (sh.job === 'storm') { const d = g.finishDuty(r); eng.home(); ui.dutyDone(r, d); save(); return; } if (sh.job === 'rescue') { const d = g.finishRescue(r); eng.home(); ui.rescueDone(r, d); save(); return; } if (sh.sea) { const d = g.finishSea(r, sh.bias); eng.home(); ui.seaDone(r, d); save(); return; } const pay = g.finishWork(r); eng.home(); ui.shiftDone(sh, r, pay); save(); }
function shiftStep(dt) {
  const sh = app.shift, g = app.sim; sh.update(dt); const want = Math.min(sh.b, sh.a + (sh.b - sh.a) * sh.t / sh.o.len); while (g.s.tick < want && g.s.day === sh.day && g.s.tick < TICKS - 1) g.tickOnce();
  for (const e of sh.events.splice(0)) { if (e.k === 'paid') { sfx.coin(); ui.spotPop(e.i, e.v ? '+' + eur2(e.v) : sh.job === 'fisher' ? L('Got it!', 'Je!', 'Evo je!') : sh.job === 'storm' || sh.job === 'rescue' || sh.job === 'dock' ? L('Tied', 'Privezano') : 'Done'); } else if (e.k === 'tap') sfx.tap(); else if (e.k === 'lost' || e.k === 'mistake') { sfx.no(); ui.spotPop(e.i, e.k === 'mistake' ? 'Dropped it' : sh.job === 'cook' ? L('Burnt', 'Zažgano') : sh.job === 'fisher' ? L('Got away', 'Ušla je') : sh.job === 'storm' ? L('Torn loose', 'Odtrgano') : L('Left', 'Odšli'), 'bad'); } else if (e.k === 'early') ui.spotPop(e.i, 'Not yet', 'bad'); }
  if (sh.over) endShift();
}
/* ---- the 3D island: a page of its own (voznja/), so a phone never holds two worlds. The day waits here until you are back. ---- */
function canWork3() { const g = app.sim, j = g.s.me.job, J = JOBS[j]; return /^(bikes|fisher|dock|waiter|baker|host)$/.test(j) && g.working && g.hour >= J.from - 0.4 && g.hour < J.to - 1.5; }
/* a scene can be played where it happens; storms, the first day and scenes that start work stay in the bay */
function canScene3(sc) { const g = app.sim; return app.mode === 'play' && !g.wild && g.s.day > 0 && !/^(home|light|lamp|great)$|^ev_/.test(sc.id) && !(sc.opt || []).some((o) => o.fx && o.fx.do) && !(sc.fx && sc.fx.do) && !(document.documentElement.dataset.no3 === '1'); }
function scene3() { if (app.sim.wild) return; const p = ui.sceneAway(); if (p) island(0, p); }
function island(work, scena, prvi) {
  const g = app.sim, s = g.s, m = s.me; if (app.mode !== 'play' || app.shift || app.bench || (work && !canWork3())) return; if (g.wild) { sfx.no(); ui.toast(L('Not in this wind. The island waits for a calm day.', 'Ne v tem vetru. Otok počaka na miren dan.', 'Ne po ovon vitru. Otok čeka bonacu.'), 'bad'); return; }
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7), jb = /^(fisher|dock|waiter|baker|host)$/.test(m.job) ? m.job : 'bikes'; s.most = { id, day: s.day, work: work ? 1 : 0, ...(scena ? { scena: scena.id } : {}), ...(prvi ? { prihod: 1 } : {}) }; app.ask = 0; save();
  store(OUT, { v: 1, id, at: Date.now(), work: work ? 1 : 0, scena: scena || null, prihod: prvi ? firstDay() : null, job: jb, nal: s.today.errand ? [s.today.errand] : [], ribe: Object.fromEntries(FISH_IDS.map((k) => [k, FISH[k].w[g.month]])), lang: document.documentElement.lang, g: m.g, name: m.name, cash: Math.round(s.cash), day: s.day, month: g.month, hour: g.hour, wx: g.weather, energy: m.energy, q: app.opts.q, sound: app.opts.sound, shift: { level: g.skill(jb), energy: m.energy, heat: g.heat(), busy: 0.7 + Math.min(1.2, g.tipsOf(jb) / Math.max(1, JOBS[jb].tip)) * 0.4, tip: g.tipsOf(jb) * 0.085 } }); try { localStorage.removeItem(BACK); } catch (e) { /* private mode */ }
  document.getElementById('title').hidden = true;
  if (window.SP_BAY) { openFrame(''); return; }   // private test page: the island opens over the bay
  location.href = 'voznja/';
}
function openFrame(h) { const f = document.createElement('iframe'); f.src = 'voznja/index.html' + h; f.id = 'otok'; f.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:999;background:#8fc1e6'; document.body.append(f); app.away = true; f.onload = () => f.focus(); }
if (window.SP_BAY) addEventListener('message', (e) => { const f = document.getElementById('otok'); if (e.data !== 'sp-domov' || !f || e.source !== f.contentWindow) return; f.remove(); nullTest(); if (dn.T && dn.T.vrni) testBack(); else islandBack(); });
function testBack() { delete dn.T.vrni; dn.zapisi(); tel.kartica(); }
/* what happened on the island counts once: the save remembers the trip it is waiting for */
function islandBack() {
  const g = app.sim, s = g.s, b = load(BACK), w = s.most; try { localStorage.removeItem(BACK); localStorage.removeItem(OUT); } catch (e) { /* private mode */ } if (!w) return; delete s.most; if (!b || b.id !== w.id || s.day !== w.day) { save(); return; }
  if (b.km >= 0.3) { g.cheer(6, 'island'); ui.toast(`${L('The island did you good', 'Otok ti je dobro del', 'Otok ti je legâ')}: ${b.km.toFixed(1).replace('.', LANG === 'en' ? '.' : ',')} km`, 'good'); }
  const r = b.res; if (w.work && r && /^(bikes|dock|waiter|baker|host)$/.test(g.s.me.job) && g.working) { const jb = g.s.me.job; const n = (v, hi) => Math.max(0, Math.min(hi, +v || 0)), res = { served: Math.round(n(r.served, 60)), lost: Math.round(n(r.lost, 60)), tips: Math.round(n(r.tips, 160)), quality: n(r.quality, 1), energy: n(r.energy, 100) }; g.live = true; while (g.hour < JOBS[jb].to && s.tick < TICKS - 1 && s.day === w.day) g.tickOnce(); g.live = false; const pay = g.finishWork(res); ui.shiftDone({ job: jb }, res, pay); }
  if (w.work && r) mrxDelo(r.quality); if (b.ribe && b.ribe.n > 0) { if (b.ribe.izm && w.work) mrxDelo(b.ribe.q); else mrx(50); rx.steje('ribe', Math.min(25, b.ribe.n | 0)); } if (b.nal && b.nal.k) { mrx(60 + 60 * Math.max(0, Math.min(1, +b.nal.q || 0))); if (b.nal.k === 'kolo') rx.steje('kolo'); }
  const f = b.ribe; if (f && f.ulov) { const n = Math.max(0, Math.min(25, +f.n || 0)), q = Math.max(0, Math.min(1, +f.q || 0)), list = FISH_IDS.flatMap((k) => Array(Math.max(0, Math.min(25, f.ulov[k] | 0))).fill(k));
    if (f.izm && w.work && g.s.me.job === 'fisher' && g.working) { const res = { served: Math.round(n * 2.2), lost: Math.max(0, Math.min(30, f.usle | 0)), tips: 0, quality: q, energy: Math.max(8, Math.min(40, +f.e || 20)) }; g.live = true; while (g.hour < JOBS.fisher.to && s.tick < TICKS - 1 && s.day === w.day) g.tickOnce(); g.live = false; const pay = g.finishWork(res, list); ui.shiftDone({ job: 'fisher' }, res, pay); }
    else if (!f.izm) { const got = g.seaTrip(n, q, list); if (got) ui.toast(`${L('In your crates', 'V tvojih kašetah', 'U tvojin kašetama')}: ${Object.entries(got).map(([k, v]) => `${FISH[k].name.toLowerCase()} ${v}`).join(', ')}`, 'good'); } }
  if (b.nal && b.nal.k) { const p = g.errand(b.nal.k, b.nal.q); if (p) ui.toast(`${L('Errand done', 'Naloga opravljena', 'Zadatak odrađen')}: +${LANG === 'en' ? '€' + p : p + ' €'}`, 'good'); }
  if (b.prihod && w.prihod) { const p = b.prihod, a = SCENES3[0], o = a.opt[p.i]; if (o && !s.story.seen.includes(a.id)) sceneDone(a, o.fx); if (/^(bikes|waiter|dock)$/.test(p.delo) && !s.me.job) { g.takeJob(p.delo); ui.toast(`${L('Your job', 'Tvoje delo', 'Tvoj posal')}: ${JOBS[p.delo].name}`, 'good'); } }
  if (b.scena && w.scena === b.scena.id && !s.story.seen.includes(w.scena)) { const sc = SCENES3.find((q) => q.id === w.scena), o = sc && sc.opt ? sc.opt[b.scena.i] : null; if (sc && (!sc.opt || o)) { const c = o && o.fx && o.fx.cash < 0 ? -o.fx.cash : 0; if (s.cash >= c) sceneDone(sc, o ? o.fx : sc.fx); } }
  save(); ui.hud();
}
const eur2 = (v) => '€' + (v % 1 ? v.toFixed(2) : v);
let rx = null; const mrxDelo = (q) => { const d = rx && rx.delo(q); if (d) ui.toast(`+${d} mRX`, 'good'); }; const mrx = (n) => { const d = rx && rx.zasluzi(n); if (d) ui.toast(`+${d} mRX`, 'good'); };
const RIGHT_NOW = (g) => { const m = g.s.me, J = JOBS[m.job]; return J && g.working && g.hour >= J.from - 0.4 && g.hour < J.to - 1.5; };
/* snatches of talk from people near the camera */
function hear() {
  if (app.mode !== 'play' || ui.talking || ui.open || app.modal || (app.shift && app.shift.job === 'storm') || eng.dist() > 52) return; const P = eng.life.P, m = app.sim.month, c = []; for (let i = 0; i < P.count; i++) { const k = P.keys[i]; if (/^[wsbqgk]\d|^(old|kate|tonci|jure|cook|klapa\d|pal\d)$/.test(k)) c.push(i); }
  for (let t = 0; t < 8 && c.length; t++) { const i = c[(Math.random() * c.length) | 0], k = P.keys[i], q = eng.projectAt(P.pos[i * 3], P.pos[i * 3 + 1] + 0.62, P.pos[i * 3 + 2], {}); if (!q.on) continue; const L2 = /^klapa/.test(k) ? ['♪ ♫', '♫', '♪ ♪'] : k[0] === 'k' && +k[1] >= 0 || eng.life.kid(k) ? HEARD.kid : /^(old|kate|tonci|jure|cook|pal)/.test(k) ? HEARD.local : m > 5 ? HEARD.winter : Math.random() < 0.22 ? HEARD.local : HEARD.guest; ui.heard(k, L2[(Math.random() * L2.length) | 0]); return; }
}
/* the story: at most one scene a day, always in front of the person who speaks */
function lookAt(k, palace) { if (palace) return eng.lookPalace(); const c = CAST[k]; if (c.npc && eng.life.P.find(c.npc) >= 0) eng.followPerson(c.npc); else if (c.site === 'boats') eng.arriveView(); else eng.focus(c.site, false); }
function storyStep() {
  if (app.mode !== 'play' || app.shift || app.modal || app.bench || ui.open || ui.talking || app.sim.s.over) return; const sc = app.sim.scene(); if (!sc) return;
  app.ask = 0; ui.who(null); if (sc.id === 'arrive' || sc.id === 'home') eng.arriveView(); else lookAt(sc.who, sc.palace); if (sc.id === 'great' || sc.id === 'lamp') sfx.warn(); else sfx.goal(); ui.scene(sc);
}
function sceneDone(sc, fx) {
  const g = app.sim; g.seen(sc.id); g.fx(fx || {}); if (sc.id.startsWith('ev_')) { const t = [fx.cash && `${fx.cash > 0 ? '+' : '−'}${LANG === 'en' ? '€' + Math.abs(fx.cash) : Math.abs(fx.cash) + ' €'}`, fx.energy && `${L('energy', 'moči', 'snaga')} ${fx.energy > 0 ? '+' : '−'}${Math.abs(fx.energy)}`, fx.will && `${L('spirits', 'volja', 'voja')} ${fx.will > 0 ? '+' : '−'}${Math.abs(fx.will)}`, fx.rep && `${L('the bay’s good name', 'ugled zaliva', 'ugled uvale')} ${fx.rep > 0 ? '▲' : '▼'}`, (() => { const d = rx && rx.zasluzi(50); return d && `+${d} mRX`; })()].filter(Boolean); if (t.length) ui.toast(t.join('   '), (fx.all || 0) < 0 ? 'bad' : 'good'); } else mrx(50); rx.preveri(); if (sc.id === 'light') sfx.horn(); save(); if (fx && fx.do === 'storm') { startShift('storm'); return; } if (fx && fx.do === 'sea') { startShift('sea', sc.id === 'night' ? 'srdela' : 'hobotnica'); return; } eng.home(); ui.hud(); if (fx && fx.end) ui.ending();
}
/* phone test, only for whoever opens the address with #telefon: a log of speed, slips and results, and a report to copy */
const dn = dnevnik('zaliv', app.version); let tel = null;
const nullTest = () => { app.away = false; dn.tiho = false; dn.beri(); };
function testRun(k) {
  if (k === 'zaliv') { document.getElementById('title').hidden = true; startBench(); return; }
  if (k === 'prihod') try { localStorage.setItem('seapalace.prihod.test', JSON.stringify(firstDay())); } catch (e) { /* zasebno okno */ }
  if (window.SP_BAY) { dn.tiho = true; openFrame('#t-' + k); return; } location.href = 'voznja/#t-' + k;
}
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
  if (dn.T && dn.T.vrni) { delete dn.T.vrni; dn.info(`kakovost ${app.opts.q}, ${eng.fx}, slika ${cv.width} × ${cv.height}, merilo ${Math.round(eng.scale * 100)} %, ${eng.calls()[0]} klicev, ${Math.round(eng.calls()[1] / 1000)}k trikotnikov, ${eng.gpu()}`); dn.cilj('zaliv', out.map((o) => `${o.n} ${Math.round(o.fps)}/${Math.round(o.low)}`).join(', ')); if (app.mode === 'title') document.getElementById('title').hidden = false; tel.kartica(); return; }
  ui.benchResult(out, { device: (navigator.userAgent.match(/\(([^)]+)\)/) || [])[1] || '', gpu: eng.gpu(), size: `${cv.width} × ${cv.height}`, scale: Math.round(eng.scale * 100) + '%', q: app.opts.q, fx: eng.fx, calls: eng.calls() });
}
function onModal(v) { app.modal = v; }
function newGame() { pick(true); return; app.sim = new Sim(); wire(); if (app.mode === 'title') play(true); else { save(); setSpeed(1); ui.hud(); ui.pinState(); eng.home(); } }
function play(fresh) {
  if (fresh || !app.sim.s.me.g) return pick(!!fresh);
  app.mode = 'play'; view.snap = true; ui.enter(); ui.hud(); ui.pinState(); setSpeed(1); eng.home(false, app.arrive ? 1.1 : 2.8); app.arrive = 1; if (nas) { nas.stop(); nas = null; } if (app.sim.s.most && !load(BACK)) delete app.sim.s.most; save(); if (app.sim.s.over) ui.over();
}

/* what the 3D view needs to know, rebuilt in place every frame (no garbage) */
const view = { hour: 9, wx: 'sunny', crowd: 0, riders: 0, parked: 0, tables: 0, diners: 0, beach: 0, anchor: 0, tours: 0, pax: false, fish: true, small: true, pace: 1, moored: 0, spin: false, me: {}, stage: null, biz: { workshop: {}, bikes: {}, konoba: {}, boats: {} } };
const CW = { sunny: 1, jugo: 0.6, bura: 0.14, storm: 0.02 }, bell = (h, a, b, e) => Math.max(0, Math.min(1, (h - a) / e, (b - h) / e));
const LV = { boats: (m) => (m < 6 ? 3 : 1), konoba: (m) => (m < 6 ? 5 : 1), bikes: (m) => (m < 6 ? 3 : 1), workshop: () => 2 };   // how the village runs while others own it
function fill(frac, ts) {
  const g = app.sim, s = g.s, title = app.mode === 'title' || app.mode === 'pick' || !!app.bench, h = app.bench ? SCENES[app.bench.i][1] : app.mode === 'pick' ? 17.2 : title ? (nas ? nas.hour() : 21.1) : hourOf(Math.min(0.9999, (s.tick + frac) / TICKS)), wx = app.bench ? SCENES[app.bench.i][2] : title ? 'sunny' : g.weather, m = title ? 3 : g.month;
  const v = view, cw = CW[wx], d = DEMAND[m]; v.hour = h; v.wx = wx; v.spin = app.mode === 'title' && !app.bench; if (v.spin && nas) { v.tt = nas.still ? 40 : nas.t; v.px = nas.px; v.py = nas.py; } v.pace = title ? 4 : Math.max(1, ts);
  v.crowd = title ? 0.8 : (0.05 + d * 0.95) * cw * bell(h, 6.5, 24.5, 2.5) * (0.6 + s.rep * 0.08);
  const mineB = s.biz.bikes.lvl, bopen = mineB || (d > 0.15 && cw > 0.5), rented = mineB ? s.today.bikes : Math.round(d * 13 * cw * bell(h, 8, 19, 2)), fleet = BIZ.bikes.fleet[(mineB || 3) - 1], out = title ? 5 : h > 8 && h < 19 && !s.prep.bikes ? Math.min(10, Math.ceil(rented * 0.6)) : 0;
  v.riders = out; v.parked = s.prep.bikes || wx === 'storm' ? 0 : !mineB && !bopen && !title ? 3 : Math.max(0, fleet - (h < 19 ? rented : 0));
  const mineK = s.biz.konoba.lvl, kl = title ? 3 : mineK || LV.konoba(m), open = kl && !s.prep.konoba && (mineK || title || wx !== 'storm'); v.tables = open ? [0, 4, 6, 8, 10, 12][kl] : 0;
  v.diners = title ? 12 : open ? Math.min(v.tables * 2, Math.round((mineK ? g.demand('konoba') : (78 * d + 6) * cw) / 4 * (bell(h, 17.8, 23.6, 1) + 0.4 * bell(h, 11.8, 14.8, 0.6)))) : 0; if (mineK && s.food <= 0 && !title) v.diners = 0;
  v.beach = d * (wx === 'sunny' ? 1 : wx === 'jugo' ? 0.2 : 0) * bell(h, 8.5, 20, 1.6); if (d < 0.3) v.beach = 0;
  const lee = wx === 'storm' ? 0.2 : wx === 'bura' ? 0.45 : wx === 'jugo' ? 0.75 : 1; v.anchor = title ? 0.85 : (d * 0.98 + 0.01) * lee; v.moored = Math.min(1, d * 1.1 + 0.04) * (wx === 'storm' ? 0.35 : wx === 'bura' ? 0.6 : 1);
  v.tours = title ? 0.9 : (wx === 'sunny' ? d : wx === 'jugo' ? d * 0.4 : 0) * (h > 7.5 && h < 21 ? 1 : 0.3); v.pax = title || ((g.boatSeason || (s.story.lamp && !s.story.over)) && (wx === 'sunny' || wx === 'jugo') && h > 8 && h < 19) || (app.mode === 'play' && ((s.day === 0 && h < 8) || (s.story.lamp && !s.story.over && !g.wild))); v.fish = wx === 'sunny' || wx === 'jugo'; v.small = title || !s.prep.riva;
  v.open = !!open && ((h > 11 && h < 23.6) || title); v.bikesOpen = title || (bopen && h > 7.5 && h < 19 && !s.prep.bikes); v.smith = title || (h > 7.5 && h < 18 && wx !== 'storm' && wx !== 'bura'); v.shop = h > 7 && h < 20 && wx !== 'storm'; v.oldman = wx === 'sunny' && (h > 7 || (app.mode === 'play' && s.day === 0)) && h < 21;
  v.stage = app.mode === 'pick' ? app.pick : null; { const e = v.me, m2 = s.me; e.g = app.mode === 'play' ? m2.g : null; e.shift = app.shift; e.job = app.shift ? (app.shift.job === 'rescue' ? 'fisher' : app.shift.job) : m2.job; e.rescue = !!app.shift && app.shift.job === 'rescue'; v.vip = app.mode === 'play' && g.vipHere && h > 9.5 && h < 23.2; { const B = s.biz.boats, L0 = B.lvl || (m < 6 ? 3 : 1); v.rent = title ? 6 : s.prep.boats || wx === 'storm' || wx === 'bura' ? 0 : Math.max(0, BIZ.boats.fleet[L0 - 1] - (h > 8 && h < 18.5 ? (B.lvl ? Math.ceil((s.today.boats || 0) * 0.5) : Math.round(d * 5 * cw)) : 0)); v.sosNow = !!s.sos; } e.on = !app.shift && g.onShift; e.home = !app.shift && (h > 23.4 || h < 7 || m2.sick > 0 || wx === 'storm'); }
  v.sea = app.mode === 'play' && (wx === 'sunny' || wx === 'jugo') && h > 5.4 && h < 11.6; v.lang = LANG; v.ane = app.mode === 'play' && !!s.story.over; v.own = g.boat; v.fishday = (wx === 'sunny' || wx === 'jugo') && !title; v.win = title ? 0 : [0, 0, 0, 0, 0.12, 0.35, 0.8, 1, 1, 1, 0.7, 0.3][m]; v.lamp = app.mode === 'play' && !!s.story.lamp || (app.mode === 'title' && s.story.lamp);
  for (const k in v.biz) { const b = v.biz[k]; b.lvl = title ? Math.max(1, s.biz[k].lvl) : s.biz[k].lvl || LV[k](m); b.cond = title || !s.biz[k].lvl ? 100 : s.biz[k].cond; b.stowed = k === 'konoba' ? s.prep.konoba : k === 'boats' ? s.prep.boats : s.prep.bikes; }
  return v;
}

const SPT = DAY_SECONDS / TICKS; // seconds per tick
function step(dt, first) {
  if (app.shift && !app.modal && !app.held) shiftStep(dt);
  if (app.mode === 'play' && !app.shift && !ui.talking && !app.bench && app.speed > 0 && app.speed < 4 && !app.held && !app.modal && app.opts.ask && app.asked !== app.sim.s.day && RIGHT_NOW(app.sim)) { app.asked = app.sim.s.day; app.ask = 8; sfx.goal(); }
  if ((storyT += dt) > 0.4) { storyT = 0; if (app.speed > 0 && !app.held) storyStep(); }
  if (app.ask > 0 && !app.modal && !app.held) { app.ask -= dt; if (app.ask <= 0) app.ask = 0; }
  const running = app.mode === 'play' && !app.shift && !app.ask && !app.held && !app.modal && !app.bench && app.speed > 0 && !ui.talking && !app.sim.s.over, ts = running ? app.speed : 0;
  if (running) { acc += dt * ts; let n = 0; while (acc >= SPT && n++ < 8) { acc -= SPT; app.sim.tickOnce(); if (app.modal || app.sim.s.over) { acc = 0; break; } } }
  if (nas && app.mode === 'title') nas.step(dt); eng.update(dt, fill(acc / SPT, ts), first); view.snap = false; ambience(view.wx, dt, view.hour);
  if (app.shift) ui.shiftFrame(eng, app.shift); ui.heardFrame(eng, dt); if ((hearT -= dt) < 0) { hearT = 1.5 + Math.random() * 2.2; hear(); }
  if (app.mode === 'play') { ui.placePins(eng); if ((slow += dt) > 0.25) { slow = 0; ui.hud(); ui.pinState(); ui.needle(); ui.refresh(); } if ((popT += dt) > 0.45) { popT = 0; ui.flushPops(eng); } if ((saveT += dt) > 20) { saveT = 0; save(); } }
}
function loop(now) { requestAnimationFrame(loop); if (app.frozen || app.away) { prev = now; return; } const ms = Math.max(0, now - prev); prev = now; eng.adapt(ms); benchFrame(ms); dn.slika(ms, app.bench ? 'test hitrosti' : app.shift ? 'izmena' : app.mode === 'play' ? (view.wx === 'storm' ? 'igra, nevihta' : 'igra') : 'naslov'); step(Math.min(0.05, ms / 1000)); eng.render(); }

document.addEventListener('visibilitychange', () => { if (document.hidden) save(); prev = performance.now(); });
addEventListener('pagehide', save);
addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });   // back from the island: never show a stale bay

async function boot() {
  const paint = () => new Promise((r) => { const t = setTimeout(r, 60); requestAnimationFrame(() => setTimeout(() => { clearTimeout(t); r(); }, 0)); });
  document.getElementById('title').classList.add('boot'); document.documentElement.classList.toggle('hq', /high|ultra/.test(app.opts.q) && !matchMedia('(pointer:coarse)').matches);
  setSound(app.opts.sound); setMusic(app.opts.music); setSong(app.opts.song); const s = load(KEY); app.opts.ask = app.opts.ask !== false; app.sim = new Sim(s && s.v === 1 ? s : null); ui = createUI(app); rx = trgovina({ modal: ui.modal, zapri: ui.closeModal, toast: ui.toast, sim: () => app.sim && app.sim.s, reza: () => SLOT, naReza: () => { save(); try { localStorage.setItem('seapalace.mesto', SLOT === 2 ? '1' : '2'); } catch (e) { /* private mode */ } app.mode = 'title'; location.reload(); } }); app.shop = () => rx.odpri(); wire(); ui.bar(0.3); await paint();
  try { eng = await createEngine(document.getElementById('world'), app.opts.q, 'map/', (v) => ui.bar(0.3 + v * 0.45)); } catch (e) { console.error(e); document.getElementById('t-line').textContent = (/map|fetch|webp|png/i.test(e.message) ? 'The map could not be loaded. Check the connection and reload.' : 'This device cannot show 3D graphics. Try another browser, or turn on hardware acceleration.'); document.getElementById('t-act').innerHTML = ''; return; }
  eng.onPick = (id) => { if (app.mode !== 'play' || app.shift) return; if (id === 'sea') { sfx.plop(); if (!ui.open && !eng.following) return; id = null; } if (id) { sfx.tap(); ui.show(id); } else { ui.hide(); if (eng.following) { ui.who(null); eng.home(); } } }; eng.onBolt = sfx.thunder; eng.fauna.onSight = () => { if (app.mode !== 'play' || app.shift || app.bench) return; sfx.dolphin(); const w = app.sim.cheer(4, 'dolphins'); ui.toast('Dolphins in the bay!' + (w ? ' Spirits +4' : ''), 'good'); }; eng.onGone = () => { if (app.mode !== 'play' || app.shift) return; if (ui.open) eng.focus(ui.open, true); else { ui.who(null); eng.home(); } }; eng.onPerson = (k) => { if (app.mode === 'pick') { if (k === 'mef' || k === 'mem') ui.pickSet(k[2]); return; } if (app.mode !== 'play' || app.shift) return; if (k[0] === 'c' && +k[1] >= 0) { sfx.meow(); eng.fauna.pet(+k[1]); if (app.sim.cheer(2, 'cat')) ui.toast('Spirits +2', 'good'); ui.hide(); ui.who(k); eng.followPerson(k); return; } sfx.tap(); ui.hide(); if (k === 'me') return ui.show('me'); ui.who(k); eng.followPerson(k); };
  eng.onHeavy = () => { if (!app.bench) ui.toast({ sl: 'Ultra je za to napravo zahtevna. Če zatika, izberi Visoko.', hr: 'Ultra je za ovaj uređaj zahtjevna. Ako zapinje, izaberi Visoku.' }[app.lang] || 'Ultra is heavy for this device. If it stutters, choose High.'); };
  const cv = eng.renderer.domElement; cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); dn.dogodek('zaliv: grafika se je izgubila'); if (app.opts.q === 'ultra') { app.opts.q = 'high'; store(OPT, app.opts); } save(); }); cv.addEventListener('webglcontextrestored', () => location.reload());
  nas = naslov(eng, sfx.plop); ui.bar(0.8); await paint(); step(0.016, true); eng.render(); ui.bar(1); await paint();
  ui.title(s && s.v === 1 ? `${(s.day % 10) + 1} ${MONTHS[Math.floor(s.day / 10) % 12]}, year ${Math.floor(s.day / 120) + 1}` : ''); prev = performance.now(); if (app.sim.s.most && s && s.v === 1 && app.sim.s.me.g) { const b = load(BACK); if (b && b.id === app.sim.s.most.id) { play(false); islandBack(); } }
  rx.preveri(); tel = telefon(dn, { zazeni: testRun, zapri: () => ui.closeModal(), modal: ui.modal }); dn.pripravljen(); if (location.hash === '#telefon') { if (!dn.T) dn.zacni(); history.replaceState(null, '', location.pathname + location.search); tel.kartica(); } else if (dn.T && dn.T.vrni) testBack(); app.tel = () => (dn.T ? tel : null);
  if (location.hash === '#test') app.frozen = true, window.SP = { app, get eng() { return eng; }, ui, step, view }; requestAnimationFrame(loop);
}
boot();

/* diamantki z otoka: kar čaka (brez prijave, brez povezave ali nad dnevno mejo), se prišteje tukaj, ko je račun osvežen */
{ let n = 0; const poskusi = async () => { if (!seja()) { if (n++ < 20) setTimeout(poskusi, 6000); return; } const r = await uskladi(); if (r.kaj === 'mreza' && n++ < 5) setTimeout(poskusi, 8000); else if (r.kaj === 'ok' && r.novi.length) ui.toast(`+${r.novi.length} 💎 ${L('from the island, saved to your RX account.', 'z otoka, shranjeno v tvoj RX račun.', 's otoka, spremljeno u tvoj RX račun.')}`, 'good'); }; setTimeout(poskusi, 5000); }
