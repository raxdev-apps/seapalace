// Headless check of boats, guests, VIP and rescues: node tools/boats.mjs
import { Sim, BIZ } from '../src/sim.js';
const life = (seed, o) => {
  const g = new Sim(null); g.s = Sim.fresh(seed); g.s.me.g = 'm'; g.rollTo(); g.startDay(true); const s = g.s, inc = {}, ev = { vip: 0, vipdone: [], sos: 0 }; const em = g.emit.bind(g); g.emit = (t, d) => { if (t === 'vip') ev.vip++; if (t === 'sos') ev.sos++; if (t === 'vipdone') ev.vipdone.push(d.ok.length); em(t, d); };
  s.day = 1; s.cash = 6000; s.biz.boats.lvl = o.lvl; if (o.alone) {} let moor = 0, md = 0; const t0 = s.cash;
  while (s.day < 60 && !s.over) { if (o.care && s.tick === 5) { if (s.parts < 8) g.order('ferry', 0, 10); for (const t of ['engines', 'boats']) if (g.cond(t) < 75 && !s.jobs.some((q) => q.t === t)) g.repair(t, true); const f = g.forecast(); if (['storm', 'bura'].includes(f[1].k)) g.prepareAll(); }
    const before = s.day; const a = s.today; g.tickOnce(); if (s.day !== before) { for (const k in a.in) inc[k] = (inc[k] || 0) + a.in[k]; moor += s.moored; md++; } }
  return { lvl: o.lvl, cash: Math.round(s.cash), perDay: Math.round((s.cash - t0) / 59), boatsIn: Math.round((inc.boats || 0) / 59), moorIn: Math.round((inc.moor || 0) / 59), moored: +(moor / md).toFixed(1), eng: Math.round(s.biz.boats.eng), cond: Math.round(s.biz.boats.cond), rep: +s.rep.toFixed(2), vip: ev.vip, got: ev.vipdone.join(''), sos: ev.sos, upkeep: g.upkeepOf('boats') };
};
for (const lvl of [1, 3, 5]) for (const care of [0, 1]) for (const seed of [7, 7919]) console.log(care ? 'care' : 'lazy', JSON.stringify(life(seed, { lvl, care })));
