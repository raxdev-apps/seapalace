/* SeaPalace – simulation core. Pure logic, no DOM, no Three.js, so it can be
   balanced headlessly (tools/balance.mjs). Runs in fixed ticks: the result never
   depends on frame rate. */

export const TICKS = 40;            // ticks per in-game day
export const DAYS_PER_MONTH = 10;
export const YEAR = 120;
export const DAY_SECONDS = 24;      // real seconds per day at 1x
export const MONTHS = ['May', 'June', 'July', 'August', 'September', 'October', 'November', 'December', 'January', 'February', 'March', 'April'];
export const OVERDRAFT = -1500;

export const DEMAND = [0.5, 0.72, 0.95, 1, 0.72, 0.4, 0.07, 0.05, 0.04, 0.05, 0.09, 0.2];
//            sunny jugo  bura  storm
const WX_ODDS = [
  [0.74, 0.20, 0.06, 0], [0.85, 0.12, 0.03, 0], [0.90, 0.08, 0.02, 0], [0.86, 0.09, 0.03, 0.02],
  [0.74, 0.17, 0.06, 0.03], [0.56, 0.25, 0.13, 0.06], [0.40, 0.28, 0.22, 0.10], [0.40, 0.23, 0.27, 0.10],
  [0.38, 0.20, 0.31, 0.11], [0.38, 0.20, 0.33, 0.09], [0.50, 0.25, 0.19, 0.06], [0.66, 0.23, 0.09, 0.02]
];
export const WX = ['sunny', 'jugo', 'bura', 'storm'];
export const WX_INFO = {
  sunny: { name: 'Maestral', kts: 9, from: 'NW', deg: 315, text: 'Fair summer breeze. Best days for business.' },
  jugo: { name: 'Jugo', kts: 24, from: 'SE', deg: 135, text: 'Warm wind and heavy swell. Fewer guests, ferry runs a day late.' },
  bura: { name: 'Bura', kts: 48, from: 'NE', deg: 45, text: 'Violent dry gusts. Ferry cancelled, unsecured property gets damaged.' },
  storm: { name: 'Mega storm', kts: 76, from: 'S', deg: 180, text: 'The bay takes the full force of the sea. Secure everything.' }
};

export const BIZ = {
  workshop: {
    name: 'The Workshop', price: 0, upkeep: [22, 32, 46, 66, 94],
    upgrade: [900, 2600, 6200, 14000], speed: [1, 1.4, 1.9, 2.5, 3.3], partsOff: [0, 0.1, 0.2, 0.3, 0.4]
  },
  bikes: {
    name: 'Rent-a-Bike', price: 0, upkeep: [18, 28, 42, 62, 90],
    upgrade: [800, 2200, 5200, 11500], fleet: [6, 10, 15, 21, 30], rate: [20, 22, 24, 27, 30]
  },
  konoba: {
    name: 'Local Konoba', price: 2400, upkeep: [78, 126, 190, 280, 400],
    upgrade: [2600, 6500, 14500, 30000], seats: [16, 24, 34, 48, 66], spend: [20, 22, 24, 27, 31]
  }
};
export const BIZ_IDS = ['workshop', 'bikes', 'konoba'];
export const PHASE2 = {
  bakery: { name: 'Bakery & Grocery', text: 'Fresh bread at six in the morning for campers, apartment guests and yacht crews.' },
  boats: { name: 'Rent-a-Boat & Moorings', text: 'High hourly profit and overnight berths, always one swell away from trouble.' },
  apartments: { name: 'Stone Apartments', text: 'Terraced rooms above the bay with steady summer income.' }
};
export const PRICE = { ferryFee: 30, vanTrip: 90, food: { ferry: 6, van: 4 }, parts: { ferry: 15, van: 10 } };
export const HAND_WAGE = 45;
export const PREP = {
  bikes: { name: 'Stow the bikes', cost: 35, text: 'Protects the bike shop and fleet. No rentals while stowed.' },
  konoba: { name: 'Take in awnings and terrace', cost: 60, text: 'Protects the Konoba. Indoor tables only, 40% of seats.' },
  riva: { name: 'Double the moorings, close shutters', cost: 45, text: 'Protects the Riva, piers and Workshop.' }
};

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const round = Math.round;

export const hourOf = (f) => (f < 0.86 ? 6 + (f / 0.86) * 17 : 23 + ((f - 0.86) / 0.14) * 7); // 6..30

export class Sim {
  constructor(save) {
    this.listeners = [];
    this.s = save || Sim.fresh();
    if (!save) { this.rollTo(0); this.startDay(true); }
  }

  static fresh(seed = (Math.random() * 2 ** 31) | 0) {
    return {
      v: 1, seed: seed || 1, tick: 0, day: 0,
      cash: 1500, rep: 3, food: 0, parts: 4,
      biz: {
        workshop: { lvl: 1, cond: 100 },
        bikes: { lvl: 1, cond: 100, fleet: 82, price: 1 },
        konoba: { lvl: 0, cond: 70, price: 1 }
      },
      riva: 88,
      wx: [], guess: [],                       // actual weather per day, shown guess for day+2
      prep: { bikes: false, konoba: false, riva: false },
      jobs: [], orders: [], van: 0, hand: false, loan: 0, loanUsed: false,
      today: null, hist: [], months: [], goal: 0, stats: { rentals: 0, guests: 0, repairs: 0, ferries: 0, vans: 0, prepared: 0, survived: 0, best: 0 },
      over: false, log: []
    };
  }

  /* ---- events ---- */
  on(f) { this.listeners.push(f); }
  emit(type, data) { for (const f of this.listeners) f(type, data || {}); }
  note(text, tone = 'info') {
    this.s.log.unshift({ d: this.s.day, text, tone });
    if (this.s.log.length > 40) this.s.log.length = 40;
    this.emit('note', { text, tone });
  }
  rnd() { // mulberry32, saved with the game
    let t = (this.s.seed = (this.s.seed + 0x6d2b79f5) | 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /* ---- calendar ---- */
  get month() { return Math.floor(this.s.day / DAYS_PER_MONTH) % 12; }
  get summer() { return this.month < 6; }
  get year() { return Math.floor(this.s.day / YEAR) + 1; }
  get dom() { return (this.s.day % DAYS_PER_MONTH) + 1; }
  get hour() { return hourOf(this.s.tick / TICKS); }
  get weather() { return this.s.wx[0].k; }
  get wild() { const w = this.weather; return w === 'bura' || w === 'storm'; }
  daysToSummer() { return this.summer ? 0 : YEAR - (this.s.day % YEAR); }
  daysToWinter() { return this.summer ? 60 - (this.s.day % YEAR) : 0; }

  /* ---- weather queue: wx[0] today, wx[1] tomorrow (certain), wx[2] (likely) ---- */
  rollTo() {
    const s = this.s;
    while (s.wx.length < 3) {
      const i = s.wx.length, day = s.day + i, m = Math.floor(day / DAYS_PER_MONTH) % 12;
      const prev = i ? s.wx[i - 1].k : 'sunny';
      const o = WX_ODDS[m].slice();
      if (day < 5) { o[0] = 1; o[1] = o[2] = o[3] = 0; }
      else if (day === 7) { o[0] = o[1] = o[3] = 0; o[2] = 1; }       // first Bura: a gentle lesson
      else if (day < 24) { o[3] = 0; if (day < 14) o[2] = 0; }
      if (prev === 'storm') { o[0] += o[3] + o[2]; o[3] = o[2] = 0; }
      else if (prev === 'bura') { o[2] *= 1.25; o[3] = 0; }
      let r = this.rnd() * (o[0] + o[1] + o[2] + o[3]), k = 0;
      while (k < 3 && (r -= o[k]) >= 0) k++;
      const w = { k: WX[k], p: day === 7 ? 0.7 : 0.8 + this.rnd() * 0.45 };
      w.sure = 70 + round(this.rnd() * 20);
      w.g = this.rnd() * 100 < w.sure ? w.k : WX[clamp(k + (this.rnd() < 0.5 && k > 0 ? -1 : 1), 0, 3)];
      s.wx.push(w);
    }
  }
  forecast() {
    const [a, b, c] = this.s.wx;
    return [{ k: a.k, sure: 100 }, { k: b.k, sure: 100 }, { k: c.g, sure: c.sure }];
  }

  /* ---- derived numbers ---- */
  lvl(id) { return this.s.biz[id].lvl; }
  owned(id) { return !!(this.s.biz[id] && this.s.biz[id].lvl); }
  integrity() {
    let n = 1, t = this.s.riva;
    for (const id of BIZ_IDS) if (this.owned(id)) { t += this.s.biz[id].cond; n++; }
    return t / n;
  }
  cond(target) { return target === 'riva' ? this.s.riva : target === 'fleet' ? this.s.biz.bikes.fleet : this.s.biz[target].cond; }
  foodCap() { return 40 + this.lvl('konoba') * 60; }
  partsCap() { return 15 + this.lvl('workshop') * 15; }
  usableBikes() {
    const b = this.s.biz.bikes; if (!b.lvl) return 0;
    return round(BIZ.bikes.fleet[b.lvl - 1] * clamp((b.fleet - 8) / 47, 0, 1));
  }
  seats() {
    const k = this.s.biz.konoba; if (!k.lvl) return 0;
    return round(BIZ.konoba.seats[k.lvl - 1] * (this.s.prep.konoba ? 0.4 : 1) * (k.cond < 35 ? 0 : k.cond < 60 ? 0.6 : 1));
  }
  efficiency() { return this.s.van > 0 ? (this.s.hand ? 0.85 : 0.5) : 1; }
  upkeepOf(id) { const b = this.s.biz[id]; return b.lvl ? round(BIZ[id].upkeep[b.lvl - 1] * (this.summer ? 1 : 0.75)) : 0; }
  upkeep() { return BIZ_IDS.reduce((a, id) => a + this.upkeepOf(id), 0) + (this.s.hand ? HAND_WAGE : 0) + (this.s.loan > 0 ? 50 : 0); }
  priceDemand(p) { return p === 0 ? 1.25 : p === 1 ? 1 : 0.5 + 0.1 * this.s.rep; }
  demand(id, k = this.weather, m = this.month) {
    const s = this.s, b = s.biz[id]; if (!b.lvl) return 0;
    const wx = id === 'bikes' ? { sunny: 1, jugo: 0.55, bura: 0.08, storm: 0 }[k] : { sunny: 1, jugo: 0.8, bura: 0.4, storm: 0.06 }[k];
    let d = (id === 'bikes' ? 27 : 78) * DEMAND[m];
    if (id === 'konoba') d += 5;                                      // locals, all year
    return d * wx * (0.55 + 0.15 * s.rep) * (0.6 + 0.4 * s.riva / 100) * this.priceDemand(b.price);
  }
  ticket(id) {
    const b = this.s.biz[id], base = (id === 'bikes' ? BIZ.bikes.rate : BIZ.konoba.spend)[Math.max(0, b.lvl - 1)];
    return base * [0.8, 1, 1.3][b.price];
  }
  /* What a guest thinks of the bay, 0..1 each. Shown to the player as is. */
  repParts() {
    const s = this.s, out = [['Bay in good repair', clamp((this.integrity() - 30) / 65, 0, 1)]];
    out.push(['Bikes in good shape', clamp((s.biz.bikes.fleet - 20) / 60, 0, 1)]);
    if (this.owned('konoba')) out.push(['Kitchen stocked', s.food > 25 ? 1 : s.food / 25]);
    const ids = ['bikes', 'konoba'].filter((i) => this.owned(i));
    out.push(['Fair prices', ids.reduce((a, i) => a + [1, 0.72, 0.25][s.biz[i].price], 0) / ids.length]);
    out.push(['Quality of the village', clamp(BIZ_IDS.reduce((a, i) => a + this.lvl(i), 0) / 12, 0.2, 1)]);
    return out;
  }

  /* ---- actions: each returns {ok, msg} ---- */
  no(msg) { return { ok: false, msg }; }
  pay(n, cat) { this.s.cash -= n; if (this.s.today) this.s.today.out[cat] = (this.s.today.out[cat] || 0) + n; }
  earn(n, cat) { this.s.cash += n; if (this.s.today) this.s.today.in[cat] = (this.s.today.in[cat] || 0) + n; }
  done(type, msg) { this.checkGoal(); this.emit('change'); this.emit(type, {}); return { ok: true, msg }; }

  buy(id) {
    const b = this.s.biz[id], c = BIZ[id].price;
    if (b.lvl) return this.no('You already own it.');
    if (this.s.cash < c) return this.no(`You need €${c} to buy it.`);
    this.pay(c, 'invest'); b.lvl = 1; b.cond = Math.max(b.cond, 88);
    this.note(`${BIZ[id].name} is yours. Stock up on food before the first evening.`, 'good');
    return this.done('build', `${BIZ[id].name} bought`);
  }
  upgradeCost(id) { return BIZ[id].upgrade[this.lvl(id) - 1] || 0; }
  upgrade(id) {
    const c = this.upgradeCost(id), b = this.s.biz[id];
    if (!c) return this.no('Already at the top level.');
    if (this.s.cash < c) return this.no(`You need €${c} for this upgrade.`);
    if (b.cond < 60) return this.no('Repair the building first.');
    this.pay(c, 'invest'); b.lvl++;
    if (id === 'bikes') b.fleet = Math.min(100, b.fleet + 15);
    this.note(`${BIZ[id].name} upgraded to level ${b.lvl}.`, 'good');
    return this.done('build', `Upgraded to level ${b.lvl}`);
  }
  setPrice(id, p) { this.s.biz[id].price = p; return this.done('tap'); }

  jobSpec(target) {
    const d = 100 - this.cond(target), L = this.lvl('workshop') - 1, off = 1 - BIZ.workshop.partsOff[L];
    if (target === 'fleet') {
      const n = BIZ.bikes.fleet[this.lvl('bikes') - 1];
      return { parts: Math.max(1, Math.ceil(n * d / 100 * 0.8 * off)), cash: 0, hours: 1.5 + n * d / 100 * 0.7 };
    }
    return { parts: Math.max(1, Math.ceil(d / 6 * off)), cash: round(d * 7 * off), hours: 1 + d * 0.32 };
  }
  repair(target, quiet) {
    const s = this.s;
    if (s.jobs.some((j) => j.t === target)) return this.no('Already on the Workshop list.');
    if (this.cond(target) > 98) return this.no('Nothing to fix here.');
    const j = this.jobSpec(target);
    if (s.parts < j.parts) return this.no(`Needs ${j.parts} spare parts, you have ${s.parts}.`);
    if (j.cash && s.cash < j.cash) return this.no(`Needs €${j.cash} for materials.`);
    s.parts -= j.parts; if (j.cash) this.pay(j.cash, 'repairs');
    s.jobs.push({ t: target, h: j.hours, left: j.hours });
    if (quiet) return { ok: true };
    return this.done('hammer', s.jobs.length > 1 ? 'Added to the Workshop list' : 'The crew is on it');
  }

  orderCost(mode, food, parts) {
    return food * PRICE.food[mode] + parts * PRICE.parts[mode] + (mode === 'ferry' ? PRICE.ferryFee : PRICE.vanTrip);
  }
  incoming(kind) { return this.s.orders.reduce((a, o) => a + o[kind], 0); }
  ferryEta() { // 1 day if ordered before 14:00, else 2
    return this.hour < 14 ? 1 : 2;
  }
  order(mode, food, parts) {
    const s = this.s; food = Math.max(0, food | 0); parts = Math.max(0, parts | 0);
    if (!food && !parts) return this.no('Choose what to order first.');
    const c = this.orderCost(mode, food, parts);
    if (s.cash < c) return this.no(`You need €${c} for this order.`);
    if (s.food + this.incoming('food') + food > this.foodCap()) return this.no(`Food store holds ${this.foodCap()}.`);
    if (s.parts + this.incoming('parts') + parts > this.partsCap()) return this.no(`Parts store holds ${this.partsCap()}.`);
    if (mode === 'van') {
      if (this.wild) return this.no('No ferry today, so the van cannot leave the island.');
      if (s.van > 0) return this.no('You are still catching up from the last van run.');
      this.pay(c, 'supplies'); s.food += food; s.parts += parts; s.van = TICKS; s.stats.vans++;
      this.note(`Van run done. The village runs at ${s.hand ? 85 : 50}% for a day.`);
      return this.done('coin', 'Stock is in the store');
    }
    this.pay(c, 'supplies');
    const eta = this.ferryEta();
    s.orders.push({ food, parts, cost: c, day: s.day + eta });
    this.note(`Order placed. Ferry due ${eta === 1 ? 'tomorrow' : 'in 2 days'} at 10:00.`);
    return this.done('coin', 'Order placed');
  }

  prepare(id, on = true, quiet) {
    const s = this.s; if (s.prep[id] === on) return this.no('');
    if (on) {
      if (id === 'konoba' && !this.owned('konoba')) return this.no('You do not own the Konoba yet.');
      if (s.cash - PREP[id].cost < OVERDRAFT) return this.no('Not enough cash.');
      this.pay(PREP[id].cost, 'storm'); s.stats.prepared++;
    }
    s.prep[id] = on;
    return quiet ? { ok: true } : this.done('tap', on ? 'Secured' : 'Open again');
  }
  prepIds() { return this.owned('konoba') ? ['bikes', 'konoba', 'riva'] : ['bikes', 'riva']; }
  prepareAll() {
    const ids = this.prepIds().filter((i) => !this.s.prep[i]);
    if (!ids.length) return this.no('Everything is already secured.');
    for (const i of ids) { const r = this.prepare(i, true, true); if (!r.ok) return r; }
    return this.done('build', 'The bay is secured');
  }
  planNight() { // secure everything at 23:00, after the last guests
    this.s.plan = !this.s.plan; return this.done('tap', this.s.plan ? 'The crew will secure the bay at 23:00' : 'Plan cancelled');
  }
  toggleHand() { this.s.hand = !this.s.hand; this.note(this.s.hand ? 'Island hand hired.' : 'Island hand let go.'); return this.done('tap'); }
  takeLoan() {
    const s = this.s; if (s.loanUsed) return this.no('The bank will not lend again.');
    s.loanUsed = true; s.loan = 80; s.over = false; this.earn(3000, 'loan');
    this.note('The bank lent you €3,000. It takes €50 a day for 80 days.');
    return this.done('coin', '€3,000 received');
  }

  /* ---- time ---- */
  startDay(first) {
    const s = this.s, k = this.weather;
    s.today = { d: s.day, in: {}, out: {}, bikes: 0, guests: 0, lost: 0, acc: { bikes: this.rnd(), konoba: this.rnd() } };
    if (!first && !this.wild && (s.prep.bikes || s.prep.konoba || s.prep.riva)) {
      s.prep.bikes = s.prep.konoba = s.prep.riva = false;
      this.note('The wind has dropped. Bikes and terrace are out again.');
    }
    if (k === 'bura') this.note(this.prepIds().every((i) => s.prep[i]) ? 'Bura is here and the bay is secured.' : 'Bura is here. Ferry cancelled.', 'warn');
    if (k === 'storm') this.note('Mega storm over the bay. Hold on.', 'bad');
    const n = s.wx[1].k;
    if (n === 'bura' || n === 'storm') this.emit('warning', { k: n });
    // auto work by the hired hand
    if (s.hand) for (const t of ['fleet', 'riva', ...BIZ_IDS]) {
      if (BIZ_IDS.includes(t) && !this.owned(t)) continue;
      if (this.cond(t) < (t === 'fleet' ? 65 : 85) && !this.wild) this.repair(t, true);
    }
  }

  tickOnce() {
    const s = this.s; if (s.over) return;
    const h = this.hour, k = this.weather, w = s.wx[0], t = s.today, eff = this.efficiency();

    // storm damage, 9:00-21:00
    if ((k === 'bura' || k === 'storm') && h >= 9 && h < 21) {
      const per = (k === 'bura' ? 15 : 40) * w.p / 28;      // ~28 ticks in the window
      const keep = k === 'bura' ? 0.15 : 0.3;
      const hit = (cur, f, safe) => Math.max(0, cur - per * f * (safe ? keep : 1) * (0.6 + this.rnd() * 0.8));
      s.riva = hit(s.riva, 1.1, s.prep.riva);
      s.biz.workshop.cond = hit(s.biz.workshop.cond, 0.55, s.prep.riva);
      s.biz.bikes.cond = hit(s.biz.bikes.cond, 0.9, s.prep.bikes);
      s.biz.bikes.fleet = hit(s.biz.bikes.fleet, 1, s.prep.bikes);
      if (this.owned('konoba')) s.biz.konoba.cond = hit(s.biz.konoba.cond, 1.15, s.prep.konoba);
    }

    // rentals 8:00-18:00
    if (h >= 8 && h < 18 && !s.prep.bikes && s.biz.bikes.cond > 25) {
      t.acc.bikes += this.demand('bikes') * eff / 23.5;
      while (t.acc.bikes >= 1) {
        t.acc.bikes--;
        if (t.bikes < this.usableBikes()) {
          t.bikes++; s.stats.rentals++;
          const n = BIZ.bikes.fleet[this.lvl('bikes') - 1];
          s.biz.bikes.fleet = Math.max(0, s.biz.bikes.fleet - 5.2 / n);
          const v = round(this.ticket('bikes')); this.earn(v, 'bikes'); this.emit('income', { id: 'bikes', v });
        } else t.lost++;
      }
    }
    // tavern: a light lunch, a full evening
    if (this.owned('konoba') && ((h >= 12 && h < 14.5) || (h >= 18 && h < 23))) {
      t.acc.konoba += this.demand('konoba') * eff / 17.6;
      if (t.acc.konoba >= 2) {
        const want = Math.floor(t.acc.konoba), room = Math.floor(this.seats() * 1.5) - t.guests;
        t.acc.konoba -= want;
        const n = Math.max(0, Math.min(want, room, s.food));
        if (n) {
          s.food -= n; t.guests += n; s.stats.guests += n;
          const v = round(n * this.ticket('konoba')); this.earn(v, 'konoba'); this.emit('income', { id: 'konoba', v });
        }
        t.lost += want - n;
        if (s.food <= 0 && !t.dry) { t.dry = 1; this.note('The Konoba is out of food. Guests are leaving hungry.', 'bad'); }
      }
    }
    // workshop
    if (s.jobs.length && h >= 6 && h < 22) {
      const j = s.jobs[0], slow = k === 'storm' ? 0.25 : k === 'bura' ? 0.5 : 1;
      j.left -= (17 / 34.4) * BIZ.workshop.speed[this.lvl('workshop') - 1] * eff * slow * (s.biz.workshop.cond < 40 ? 0.6 : 1);
      if (j.left <= 0) {
        s.jobs.shift(); s.stats.repairs++;
        if (j.t === 'riva') s.riva = 100; else if (j.t === 'fleet') s.biz.bikes.fleet = 100; else s.biz[j.t].cond = 100;
        this.note(`${JOB_NAME[j.t]}: repaired.`, 'good'); this.checkGoal(); this.emit('repaired', { t: j.t });
      }
    }
    // ferry at 10:00
    if (!t.ferry && h >= 10) {
      t.ferry = 1;
      const due = s.orders.filter((o) => o.day <= s.day);
      if (due.length) {
        if (k === 'jugo' && !due[0].late) { due.forEach((o) => { o.day = s.day + 1; o.late = 1; }); this.note('Heavy swell. Your delivery comes a day late.', 'warn'); }
        else if (this.wild) {
          const back = due.reduce((a, o) => a + o.cost, 0);
          s.orders = s.orders.filter((o) => !due.includes(o)); this.earn(back, 'refund');
          this.note(`Ferry cancelled by ${WX_INFO[k].name}. Order refunded: €${back}.`, 'bad'); this.emit('cancelled');
        } else {
          s.orders = s.orders.filter((o) => !due.includes(o));
          let f = 0, p = 0; due.forEach((o) => { f += o.food; p += o.parts; });
          s.food += f; s.parts += p; s.stats.ferries++;
          this.note(`Ferry is in: ${[f && f + ' food', p && p + ' parts'].filter(Boolean).join(' and ')}.`, 'good'); this.checkGoal(); this.emit('ferry');
        }
      }
    }
    if (s.plan && h >= 23) { s.plan = false; const r = this.prepareAll(); this.note(r.ok ? 'The crew has secured the bay for the night.' : r.msg, r.ok ? 'good' : 'warn'); }
    if (s.van > 0) s.van--;
    if (++s.tick >= TICKS) { s.tick = 0; this.endDay(); }
  }

  endDay() {
    const s = this.s, t = s.today, wasSummer = this.summer;
    for (const id of BIZ_IDS) if (this.owned(id)) this.pay(this.upkeepOf(id), 'upkeep');
    if (s.hand) this.pay(HAND_WAGE, 'wages');
    if (s.loan > 0) { s.loan--; this.pay(50, 'loan'); }
    // reputation drifts toward what guests see; slower in winter
    const p = this.repParts(), avg = p.reduce((a, x) => a + x[1], 0) / p.length;
    const target = clamp(1 + avg * 4 - Math.min(0.8, t.lost * 0.015), 1, 5);
    s.rep = clamp(s.rep + (target - s.rep) * (wasSummer ? 0.07 : 0.025), 1, 5);

    const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
    const inc = sum(t.in), exp = sum(t.out);
    s.hist.push({ d: s.day, i: round(inc), e: round(exp), c: round(s.cash) });
    if (s.hist.length > 30) s.hist.shift();
    const mk = Math.floor(s.day / DAYS_PER_MONTH);
    let m = s.months[s.months.length - 1];
    if (!m || m.k !== mk) { m = { k: mk, i: 0, e: 0, x: 0 }; s.months.push(m); if (s.months.length > 24) s.months.shift(); }
    m.i += round(inc - (t.in.loan || 0)); m.e += round(exp - (t.out.invest || 0)); m.x += round(t.out.invest || 0); m.c = round(s.cash);
    s.stats.best = Math.max(s.stats.best, round(inc - exp + (t.out.invest || 0)));
    if (this.wild) s.stats.survived++;
    this.emit('dayend', { net: round(inc - exp), day: s.day });

    s.day++; s.wx.shift(); this.rollTo();
    if (s.cash < OVERDRAFT) { s.over = true; this.emit('over'); }
    this.startDay();
    this.checkGoal();
    if (s.day % YEAR === 60) this.emit('winter');
    if (s.day % YEAR === 0) this.emit('year', { year: this.year - 1 });
    this.emit('newday'); this.emit('change');
  }

  /* ---- goals: also the tutorial ---- */
  checkGoal() {
    const g = GOALS[this.s.goal]; if (!g || this.s.over) return;
    if (g.test(this)) { this.s.goal++; if (g.reward) this.earn(g.reward, 'goals'); this.emit('goal', { g }); }
  }
  goal() { return GOALS[this.s.goal]; }
}

export const JOB_NAME = { fleet: 'Bike service', riva: 'Riva and piers', workshop: 'The Workshop', bikes: 'Bike shop', konoba: 'Local Konoba' };

export const GOALS = [
  { t: 'Order spare parts', d: 'You have 4 parts. Order at least 8 more by ferry.', open: 'supplies', reward: 60, test: (g) => g.s.stats.ferries + g.s.stats.vans > 0 || g.incoming('parts') >= 8 },
  { t: 'Service the bikes', d: 'Worn bikes stand idle. Service the fleet in your Workshop.', open: 'bikes', reward: 60, test: (g) => g.s.stats.repairs > 0 },
  { t: 'Secure the bay', d: 'Watch the forecast. Before Bura hits, secure bikes and moorings.', open: 'storm', reward: 100, test: (g) => g.s.stats.prepared >= 2 },
  { t: 'Buy the Konoba', d: 'For sale at €2,400. Keep about €250 on the side for the first food order.', open: 'konoba', reward: 200, test: (g) => g.owned('konoba') },
  { t: 'Serve 60 guests', d: 'Order food and keep the kitchen stocked every evening.', open: 'supplies', reward: 150, test: (g) => g.s.stats.guests >= 60 },
  { t: 'Upgrade the Workshop', d: 'Level 2 repairs faster. You will need it in winter.', open: 'workshop', reward: 200, test: (g) => g.lvl('workshop') >= 2 },
  { t: 'Reach 3.8 stars', d: 'Tap the stars to see what guests think of the bay.', open: 'rep', reward: 300, test: (g) => g.s.rep >= 3.8 },
  { t: 'Survive the winter', d: 'Keep cash for upkeep and repairs until 1 May.', open: 'ledger', reward: 1000, test: (g) => g.s.day >= YEAR },
  { t: 'Grow the Konoba to level 4', d: 'Yacht crews want a proper terrace.', open: 'konoba', reward: 1500, test: (g) => g.lvl('konoba') >= 4 },
  { t: 'Reach 4.5 stars', d: 'Make this the best bay on the coast.', open: 'rep', reward: 2500, test: (g) => g.s.rep >= 4.5 }
];
