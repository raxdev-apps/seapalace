// Headless balance check: three kinds of player, many seeds.  npm run balance
import { Sim, TICKS, YEAR, BIZ } from '../src/sim.js';
const styles = {
  careless: { reserve: () => 50, prep: 0, stock: 1 },
  steady: { reserve: (g) => (g.summer ? 400 + Math.max(0, 60 - g.daysToWinter() - 15) * 0.02 * g.upkeep() * 60 : g.daysToSummer() * g.upkeep()), prep: 1, stock: 1 },
  passive: { reserve: () => 1e9, prep: 0, stock: 0 }
};
function play(style, seed, years = 2) {
  const st = Sim.fresh(seed), g = new Sim(null); g.s = st; g.rollTo(); g.startDay(true);
  const c = styles[style], res = { marks: {} };
  while (g.s.day < YEAR * years && !g.s.over) {
    if (g.s.tick === 2) {
      const f = g.forecast(), s = g.s;
      if (c.prep && (g.wild)) g.prepareAll();
      if (c.stock) {
        for (const t of ['fleet', 'riva', 'konoba', 'bikes', 'workshop']) if ((t !== 'konoba' || g.owned(t)) && g.cond(t) < (t === 'fleet' ? 68 : 78)) g.repair(t, true);
        const wf = g.owned('konoba') ? Math.max(0, Math.min(g.foodCap(), Math.ceil(Math.min(g.demand('konoba', 'sunny'), g.seats() * 1.5) * 2.6)) - s.food - g.incoming('food')) : 0;
        const wp = Math.max(0, Math.min(g.partsCap(), g.summer ? 14 : 24) - s.parts - g.incoming('parts'));
        const okf = f[1].k === 'sunny' || f[1].k === 'jugo';
        if ((wf > 12 || wp > 7) && okf) {
          let a = wf, b = wp > 3 ? wp : 0; const room = s.cash - 20;            // buy what the cash allows
          b = Math.min(b, Math.max(0, Math.floor((room - 30) / 15))); a = Math.min(a, Math.max(0, Math.floor((room - 30 - b * 15) / 6)));
          if (a + b > 3) g.order('ferry', a, b);
        }
      }
      const free = s.cash - c.reserve(g);
      if (!g.owned('konoba')) { if (free > BIZ.konoba.price) g.buy('konoba'); }
      else { const id = ['workshop', 'bikes', 'konoba'].filter((i) => g.upgradeCost(i)).sort((a, b) => g.upgradeCost(a) - g.upgradeCost(b))[0]; if (id && free > g.upgradeCost(id)) g.upgrade(id); }
    }
    g.tickOnce();
    const d = g.s.day; if (g.s.tick === 0 && [15, 30, 60, 90, 120, 180, 240].includes(d)) res.marks[d] = Math.round(g.s.cash) + '/' + ['workshop', 'bikes', 'konoba'].map((i) => g.lvl(i)).join('') + '/' + g.s.rep.toFixed(1);
    if (g.s.day && !res.kon && g.owned('konoba')) res.kon = g.s.day;
  }
  res.over = g.s.over ? g.s.day : 0; return res;
}
for (const st of Object.keys(styles)) {
  const N = 60, R = []; for (let i = 1; i <= N; i++) R.push(play(st, i * 7919));
  const over = R.filter((r) => r.over);
  console.log(`\n${st}: bankrupt ${over.length}/${N}` + (over.length ? `, median day ${over.map((r) => r.over).sort((a, b) => a - b)[over.length >> 1]}` : ''));
  const kon = R.map((r) => r.kon || 999).sort((a, b) => a - b); console.log('  konoba bought: median day', kon[N >> 1]);
  for (const r of R.slice(0, 5)) console.log('  ', JSON.stringify(r.marks), r.over || '');
}
