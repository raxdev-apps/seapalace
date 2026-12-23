/* A playable shift: guests come, the player taps what to do next. Pure logic, shared by all jobs. */
export const SHIFT_SECONDS = 48;
/* each spot walks through these steps. tap: needs the player, wait: patience or duration in seconds */
/* what Marija bakes: time in the oven, what the guest leaves for it */
export const PECIVO = [{ icon: 'bread', t: 1, v: 1 }, { icon: 'burek', t: 1.3, v: 1.35 }, { icon: 'roglj', t: 0.75, v: 1.1 }];
export const STEPS = {
  waiter: { spots: 6, every: 3.4, steps: [
    { k: 'order', icon: 'note', tap: 1, wait: 13, act: 0.7, e: 0.7 }, { k: 'cooking', icon: 'pot', wait: 5.5 },
    { k: 'serve', icon: 'plate', tap: 1, via: 1, wait: 13, act: 0.6, e: 1.1 }, { k: 'eating', wait: 6 },
    { k: 'bill', icon: 'euro', tap: 1, wait: 12, act: 0.6, e: 0.6, pay: 1 }] },
  cook: { spots: 4, every: 2.7, steps: [
    { k: 'raw', icon: 'fish', tap: 1, wait: 11, act: 0.6, e: 1 }, { k: 'grill', icon: 'flame', wait: 5.2, early: 1 },
    { k: 'done', icon: 'plate', tap: 1, wait: 4.6, act: 0.5, e: 1, pay: 1, sharp: 1 }] },
  baker: { spots: 4, every: 2.9, steps: [
    { k: 'dough', icon: 'dough', tap: 1, wait: 12, act: 0.8, e: 1 }, { k: 'rise', wait: 3.2 },
    { k: 'in', icon: 'flame', tap: 1, wait: 9, act: 0.5, e: 0.7 }, { k: 'bake', icon: 'bread', wait: 4.4, early: 1 },
    { k: 'out', icon: 'bread', tap: 1, wait: 4.4, act: 0.5, e: 0.8, pay: 1, sharp: 1 }] },
  host: { spots: 4, every: 3.5, steps: [
    { k: 'arrive', icon: 'key', tap: 1, via: 1, wait: 13, act: 0.6, e: 0.9 }, { k: 'stay', icon: 'bed', wait: 5 },
    { k: 'clean', icon: 'broom', tap: 1, wait: 14, act: 1.4, e: 1.3, pay: 1 }] },
  bikes: { spots: 6, every: 3.4, steps: [
    { k: 'rent', icon: 'helmet', tap: 1, via: 1, wait: 13, act: 0.7, e: 0.8 }, { k: 'out', wait: 9 },
    { k: 'check', icon: 'pump', tap: 1, wait: 15, act: 1.5, e: 1.1, pay: 1 }] },
  shop: { spots: 4, every: 4.2, steps: [
    { k: 'ask', icon: 'crate', tap: 1, via: 1, wait: 13, act: 0.6, e: 0.7 }, { k: 'look', wait: 3.5 },
    { k: 'till', icon: 'euro', tap: 1, wait: 11, act: 0.6, e: 0.5, pay: 1 }] },
  fisher: { spots: 6, every: 2.2, steps: [
    { k: 'soak', icon: 'wave', wait: 4.4, early: 1 }, { k: 'bite', icon: 'fish', tap: 1, wait: 4.6, act: 0.8, e: 1.3, pay: 1, sharp: 1 }] },
  dock: { spots: 4, every: 3.6, steps: [
    { k: 'rope', icon: 'rope', tap: 1, wait: 11, act: 0.9, e: 1.1 }, { k: 'settle', wait: 4 },
    { k: 'fee', icon: 'euro', tap: 1, wait: 12, act: 0.6, e: 0.6, pay: 1 }] },
  rescue: { spots: 6, every: 1.6, steps: [
    { k: 'rope', icon: 'rope', tap: 1, wait: 7.5, act: 0.75, e: 1.5, pay: 1 }] },
  storm: { spots: 6, every: 2.1, steps: [
    { k: 'rope', icon: 'rope', tap: 1, wait: 9, act: 1.1, e: 1.6, pay: 1 }] }
};
export class Shift {
  /* place: {spots: [{x,z}], via: {x,z}, home: {x,z}} */
  constructor(job, place, o = {}) {
    this.job = job; this.C = STEPS[job]; this.place = place; this.o = { level: 1, energy: 80, heat: 1, busy: 1, len: SHIFT_SECONDS, rnd: Math.random, ...o };
    this.spots = place.spots.slice(0, this.C.spots).map((p, i) => ({ i, p, s: -1, t: 0, T: 1 })); this.t = 0; this.next = 0.6; this.queue = []; this.x = place.home.x; this.z = place.home.z; this.dir = 0; this.moving = false; this.acting = 0; this.carry = false;
    this.served = 0; this.lost = 0; this.tips = 0; this.used = 0; this.good = 0; this.events = [];
  }
  get left() { return Math.max(0, this.o.len - this.t); }
  get energy() { return Math.max(0, this.o.energy - this.used); }
  get tired() { return this.energy < 25; }
  get over() { return this.t >= this.o.len; }
  step(sp) { return sp.s >= 0 ? this.C.steps[sp.s] : null; }
  tap(i) { const sp = this.spots[i], st = sp && this.step(sp); if (!st || (!st.tap && !st.early) || this.queue.includes(i)) return false; if (st.early) { this.events.push({ k: 'early', i }); return false; } if (this.queue.length > 3) return false; this.queue.push(i); return true; }
  icon(sp, st) { return sp.kind !== undefined && (st.k === 'bake' || st.k === 'out' || st.k === 'in') ? PECIVO[sp.kind].icon : st.icon; }
  to(sp, s) { if (this.job === 'baker' && !s) sp.kind = (this.o.rnd() * 3) | 0; sp.s = s; const st = this.step(sp); if (!st) return; sp.t = 0; sp.T = st.wait * (st.tap ? (0.92 + 0.05 * this.o.level) : 0.85 + this.o.rnd() * 0.35) * (st.k === 'bake' ? PECIVO[sp.kind].t : 1); }
  lose(sp) { this.lost++; this.events.push({ k: 'lost', i: sp.i }); sp.s = -1; const q = this.queue.indexOf(sp.i); if (q >= 0) { this.queue.splice(q, 1); if (!q) { this.acting = 0; this.leg = 0; this.carry = false; } } }
  update(dt) {
    if (this.over) return; this.t += dt; const C = this.C, rush = 0.75 + 0.5 * Math.sin(Math.min(1, this.t / this.o.len) * Math.PI);
    if (this.left > 9 && (this.next -= dt * this.o.busy * rush) < 0) { const free = this.spots.filter((s) => s.s < 0); if (free.length) this.to(free[(this.o.rnd() * free.length) | 0], 0); this.next = C.every * (0.7 + this.o.rnd() * 0.6); }
    for (const sp of this.spots) { const st = this.step(sp); if (!st) continue; if (this.queue[0] === sp.i && (this.acting || this.leg)) continue; sp.t += dt; if (sp.t >= sp.T) { if (st.tap) this.lose(sp); else this.to(sp, sp.s + 1); } }
    this.moving = false; if (!this.queue.length) { const h = this.place.home; if (Math.hypot(h.x - this.x, h.z - this.z) > 0.1 && !this.spots.some((s) => { const q = this.step(s); return q && q.tap; })) this.walk(h, dt, 0.6); return; }
    const sp = this.spots[this.queue[0]], st = this.step(sp); if (!st || !st.tap) { this.queue.shift(); this.leg = 0; return; }
    if (this.acting > 0) { if ((this.acting -= dt) <= 0) { this.acting = 0; this.finish(sp, st); } return; }
    if (st.via && !this.leg) { if (this.walk(this.place.via, dt)) { this.leg = 1; this.carry = true; } return; }
    if (this.walk(sp.p, dt, 1, this.job === 'waiter' ? 0.12 : 0.62)) this.acting = st.act * (this.tired ? 1.4 : 1);
  }
  walk(p, dt, k = 1, near = 0.1) { const dx = p.x - this.x, dz = p.z - this.z, d = Math.hypot(dx, dz), v = (2.7 + 0.22 * this.o.level) * k * (this.tired ? 0.7 : 1) * dt; if (d > 0.02) this.dir = Math.atan2(dx, dz); if (d <= near + v) { return true; } this.x += dx / d * v; this.z += dz / d * v; this.moving = true; return false; }
  finish(sp, st) {
    this.queue.shift(); this.leg = 0; this.carry = false; this.used += st.e * this.o.heat; const speed = 1 - sp.t / sp.T; sp.q = (sp.q || 0) + speed; this.events.push({ k: 'tap', i: sp.i });
    if (this.tired && this.o.rnd() < 0.14) { this.events.push({ k: 'mistake', i: sp.i }); this.lose(sp); return; }
    if (st.pay) { const q = Math.min(1, sp.q / this.C.steps.filter((x) => x.tap).length * 1.35); this.served++; this.good += q; const v = Math.round((this.o.tip || 0) * (sp.kind === undefined ? 1 : PECIVO[sp.kind].v) * (0.4 + q * 1.2) * 2) / 2; this.tips += v; this.events.push({ k: 'paid', i: sp.i, v, q }); sp.q = 0; sp.s = -1; } else this.to(sp, sp.s + 1);
  }
  result() { const n = this.served + this.lost; return { served: this.served, lost: this.lost, tips: Math.round(this.tips), quality: n ? (this.served / n) * (0.6 + 0.4 * (this.served ? this.good / this.served : 0)) : 0.5, energy: this.used }; }
}
