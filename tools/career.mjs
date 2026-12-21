// Headless check of the working life: node tools/career.mjs
import { Sim, YEAR, JOBS, BUY } from '../src/sim.js';
import { Shift } from '../src/shift.js';
const place = { spots: Array.from({ length: 8 }, (_, i) => ({ x: (i % 4) * 0.95 - 1.4, z: (i >> 2) * 0.9 + 1 })), via: { x: 0, z: 0 }, home: { x: 0, z: 0.4 } };
function playShift(g, react) { const m = g.s.me, j = m.job, R = () => g.rnd(), S = new Shift(j, place, { level: g.skill(j), energy: m.energy, heat: g.heat(), busy: j === 'fisher' ? 1 : 0.7 + g.tipsOf(j) / JOBS[j].tip * 0.4, tip: tipUnit(g), rnd: R }); let c = 0; while (!S.over) { S.update(0.05); if ((c -= 0.05) < 0 && S.queue.length < 2) { const o = S.spots.filter((s) => { const q = S.step(s); return q && q.tap && !S.queue.includes(s.i); }).sort((a, b) => (a.T - a.t) - (b.T - b.t))[0]; if (o) S.tap(o.i); c = react; } } return S.result(); }
export const tipUnit = (g) => g.tipsOf(g.s.me.job) * 0.85 / 10;
function life(seed, o) {
  const g = new Sim(null); g.s = Sim.fresh(seed); g.s.me.g = 'f'; g.rollTo(); g.startDay(true); const out = {}, q = []; let n = 0;
  while (g.s.day < YEAR * (o.years || 3) && !g.s.over) {
    const m = g.s.me; if (g.s.tick === 1) { if (!g.summer && m.job !== 'shop' && o.shop) g.takeJob('shop'); if (g.summer && !m.job && o.job) g.takeJob(o.job); for (const id of ['bikes', 'konoba']) if (g.canBuy(id) && !out[id]) { out[id] = g.s.day; if (o.buy) g.buy(id); } }
    if (g.onShift && m.job !== 'shop' && o.play && g.s.day % o.play === 0) { const r = playShift(g, 0.35); q.push(r); g.finishWork(r); n++; }
    if (g.crates && g.hour > 13 && o.job === 'fisher') { g.deliver(); g.sellKate(); }
    g.tickOnce(); if (!g.s.tick && [30, 60, 90, 120, 180, 240, 300, 360].includes(g.s.day)) out['d' + g.s.day] = `${Math.round(g.s.cash)} e${Math.round(m.energy)} w${Math.round(m.will)} L${g.skill(o.job || 'waiter')}`;
  }
  if (q.length) out.shift = [q.reduce((a, r) => a + r.served, 0) / q.length, q.reduce((a, r) => a + r.lost, 0) / q.length, q.reduce((a, r) => a + r.quality, 0) / q.length, q.reduce((a, r) => a + r.energy, 0) / q.length, q.reduce((a, r) => a + r.tips, 0) / q.length].map((x) => +x.toFixed(2)); out.sick = g.s.log.filter((l) => l.text.includes('fever')).length; if (g.s.over) out.over = g.s.day; return out;
}
if (process.argv[1].endsWith('career.mjs')) for (const [n, o] of Object.entries({ 'no job': { years: 1 }, 'routine waiter': { job: 'waiter', shop: 1 }, 'routine waiter, idle winter': { job: 'waiter' }, 'routine bikes': { job: 'bikes', shop: 1 }, 'routine fisher': { job: 'fisher' }, 'plays every shift, fisher': { job: 'fisher', play: 1 }, 'routine cook': { job: 'cook', shop: 1 }, 'plays every shift, waiter': { job: 'waiter', shop: 1, play: 1 }, 'plays every shift, cook': { job: 'cook', shop: 1, play: 1 }, 'plays every 3rd, bikes': { job: 'bikes', shop: 1, play: 3 } })) { console.log('\n' + n); for (let i = 1; i < 4; i++) console.log('  ', JSON.stringify(life(i * 7919, o))); }
