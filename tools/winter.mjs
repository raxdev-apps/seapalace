// Headless check of the first winter: node tools/winter.mjs
import { Sim, YEAR, HOUSE } from '../src/sim.js';
function run(seed, o) { const g = new Sim(null); g.s = Sim.fresh(seed); g.s.me.g = 'f'; g.rollTo(); g.startDay(true); let cold = 0, sick = 0, lowest = 1e9, faults = 0, was = 0; g.on((t) => { if (t === 'fault') faults++; });
  while (g.s.day < YEAR && !g.s.over) { const m = g.s.me, h = g.house, d = g.s.day % YEAR; if (g.s.tick === 6) { if (!g.summer && m.job !== 'shop' && o.shop) g.takeJob('shop'); if (g.summer && !m.job) g.takeJob('waiter');
      if (g.houseOpen) { if (o.plan) { if (h.seal !== g.year && m.energy > 50) g.sealHouse(); if (g.summer && d > 44) { const n = Math.min(10, g.woodNeed() - h.wood); if (n > 0) g.stock('wood', n); if (h.food < 45) g.stock('food', 5); } else if (!g.summer && g.woodDays() < 6) g.stock('wood', 10); for (const b of [...h.broke]) g.mend(b.k, m.energy > 60); }
        if (o.hand) { if (!m.sick && m.energy > 45) g.gather(); for (const b of [...h.broke]) g.mend(b.k, true); } if (o.late && !g.summer) { if (h.wood < 4) g.stock('wood', 10); for (const b of [...h.broke]) g.mend(b.k); } } }
    g.tickOnce(); if (!g.s.tick && !g.summer) { if (g.house.cold) cold++; if (m.sick > was) sick++; was = m.sick; lowest = Math.min(lowest, g.s.cash); } }
  return [Math.round(g.s.cash), Math.round(lowest), cold, sick, faults, g.s.over ? g.s.day : 0]; }
for (const [n, o] of Object.entries({ careless: {}, 'careless, shop job': { shop: 1 }, 'buys late, shop': { shop: 1, late: 1 }, 'gathers by hand, shop': { shop: 1, hand: 1 }, 'plans ahead, shop': { shop: 1, plan: 1 } })) {
  const R = Array.from({ length: 60 }, (_, i) => run((i + 1) * 7919, o)), med = (k) => R.map((r) => r[k]).sort((a, b) => a - b)[30]; console.log(n.padEnd(24), `cash ${med(0)}, worst ${Math.min(...R.map((r) => r[0]))}, lowest ${med(1)}, cold nights ${med(2)}, ill ${med(3)}, faults ${med(4)}, broke ${R.filter((r) => r[5]).length}/60`); }
