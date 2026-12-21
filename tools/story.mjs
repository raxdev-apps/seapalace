// Headless check of the story: node tools/story.mjs   plays the whole tale with different characters and reports the order of scenes
import { Sim, YEAR } from '../src/sim.js';
import { Shift } from '../src/shift.js';
import { SCENES, FOLK } from '../src/story.js';
const spots = (n, g) => Array.from({ length: n }, (_, i) => ({ x: i * g, z: 0 })), place = { spots: spots(6, 2.1), via: null, home: { x: 5, z: 1.4 } };
export function duty(g, react, level = 2) { const S = new Shift('storm', place, { level, energy: g.s.me.energy, busy: g.weather === 'storm' ? 1.15 : 0.85, tip: 0, rnd: () => g.rnd() }); let c = 0; while (!S.over) { S.update(0.05); if ((c -= 0.05) < 0) { const o = S.spots.filter((s) => { const q = S.step(s); return q && q.tap && !S.queue.includes(s.i); }).sort((a, b) => (a.T - a.t) - (b.T - b.t))[0]; if (o && S.queue.length < 2) S.tap(o.i); c = react; } } return S.result(); }
function run(seed, o) {
  const g = new Sim(null); g.s = Sim.fresh(seed); g.s.me.g = 'f'; g.rollTo(); g.startDay(true); const out = [], q = [];
  while (g.s.day < YEAR * 3 && !g.s.over && !g.s.story.over) {
    const m = g.s.me; if (g.s.tick === 1) { if (g.summer && !m.job) g.takeJob(o.job); if (!g.summer && !m.job) g.takeJob(o.winter); if (o.talk) for (const k of FOLK) if (g.s.day % o.talk === 0) g.chat(k); for (const id of ['bikes', 'konoba']) if (g.canBuy(id) && !o['no' + id]) { g.buy(id); out.push(`[${id} ${g.s.day}]`); } }
    const sc = g.scene(); if (sc) { const op = sc.opt && sc.opt[Math.min(o.pick, sc.opt.length - 1)], fx = op ? op.fx : sc.fx; if (typeof sc.say === 'function') sc.say(g); g.seen(sc.id); g.fx(fx || {}); out.push(sc.id + ' ' + g.s.day); if (fx && fx.do === 'storm') { const r = duty(g, o.react); q.push(r); g.finishDuty(r); } if (fx && fx.do === 'sea') g.finishSea({ served: 12, quality: 0.8, energy: 18 }, 'hobotnica'); }
    if (g.crates && g.hour > 13) { g.deliver(); g.sellKate(); }
    if (!sc && g.duty && o.help && g.hour > 10) { const r = duty(g, o.react); q.push(r); g.finishDuty(r); }
    g.tickOnce();
  }
  console.log(`\n${o.n}: day ${g.s.day}${g.s.over ? ' BANKRUPT' : ''}, €${Math.round(g.s.cash)}, trust ${FOLK.map((k) => k + ' ' + Math.round(g.s.story.t[k])).join(', ')}\n  ${out.join(', ')}\n  duty: ${q.length} times, saved ${(q.reduce((a, r) => a + r.served, 0) / q.length || 0).toFixed(1)}, lost ${(q.reduce((a, r) => a + r.lost, 0) / q.length || 0).toFixed(1)}, energy ${(q.reduce((a, r) => a + r.energy, 0) / q.length || 0).toFixed(0)}; never seen: ${SCENES.filter((s) => !g.s.story.seen.includes(s.id)).map((s) => s.id).join(', ') || 'none'}`);
}
for (const s of [7919, 15838]) { run(s, { n: 'warm waiter', job: 'waiter', winter: 'shop', pick: 1, talk: 2, help: 1, react: 0.35 }); run(s, { n: 'cold loner', job: 'bikes', winter: 'fisher', pick: 0, talk: 0, help: 0, react: 0.7, nobikes: 1 }); run(s, { n: 'last choices, slow hands', job: 'cook', winter: 'fisher', pick: 2, talk: 5, help: 1, react: 1.1 }); }
