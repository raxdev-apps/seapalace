/* Interface. HTML strings plus one delegated listener; the DOM is touched only when text changes. */
import { icon, face, WXI } from './icons.js';
import { BIZ, PHASE2, PREP, PRICE, WX_INFO, MONTHS, DAYS_PER_MONTH, YEAR, HAND_WAGE, JOB_NAME, JOBS, LEVELS, RANK, BUY, LIVING, BIZ_IDS } from './sim.js';
import { sfx, SONGS } from './audio.js';

const $ = (id) => document.getElementById(id);
export const eur = (n) => (n < 0 ? '−€' : '€') + Math.abs(Math.round(n)).toLocaleString('en-GB');
const pct = (v) => Math.round(v) + '%';
const memo = new Map();
const text = (id, v) => { if (memo.get(id) !== v) { memo.set(id, v); $(id).textContent = v; } };
const html = (id, v) => { if (memo.get(id) !== v) { memo.set(id, v); $(id).innerHTML = v; return true; } return false; };
const BI = { workshop: 'wrench', bikes: 'bike', konoba: 'fork', bakery: 'bread', boats: 'boat', apartments: 'bed' };
const meter = (v) => `<div class="meter"><i class="${v < 40 ? 'low' : v < 70 ? 'mid' : ''}" style="width:${Math.max(2, v)}%"></i></div>`;
const kv = (a, b, c = '') => `<div class="kv"><span>${a}</span><b class="${c}">${b}</b></div>`;
const dial = (k, plain) => `<span class="dial">${plain ? icon(WXI[k]) : `<svg class="i" viewBox="0 0 24 24" style="transform:rotate(${WX_INFO[k].deg + 180}deg)"><path d="M12 2.5l5 17-5-3.500-5 3.500z" fill="currentColor" stroke="none"/></svg>`}</span>`;
const dateOf = (day) => `${(day % DAYS_PER_MONTH) + 1} ${MONTHS[Math.floor(day / DAYS_PER_MONTH) % 12]}`;

export function createUI(app) {
  let open = null, cart = { food: 0, parts: 0, mode: 'ferry' }, pressing = false, dirty = false;
  const G = () => app.sim;
  html('h-star', icon('star')); html('h-shield', icon('shield')); html('h-menu', icon('menu'));
  html('l-e', icon('spark')); html('l-w', icon('heart'));
  /* a worker sees work and village; an owner also gets stock and storm duty */
  const DOCK = { work: ['hands', 'Work'], me: ['me', 'You'], village: ['home', 'Village'], supplies: ['crate', 'Supplies'], storm: ['wind', 'Storm'], ledger: ['book', 'Ledger'] }; let dockKey = '';
  function dock() { const o = G().owner, k = o ? 'o' : 'w'; if (dockKey === k) return; dockKey = k; const L = o ? ['work', 'village', 'supplies', 'storm', 'ledger'] : ['work', 'me', 'village', 'ledger']; for (const m of [...memo.keys()]) if (m.startsWith('d-')) memo.delete(m); $('dock').style.gridTemplateColumns = `repeat(${L.length},1fr)`; $('dock').innerHTML = L.map((n) => `<button data-open="${n}">${icon(DOCK[n][0])}<span>${DOCK[n][1]}</span><small id="d-${n}"></small><i class="dot" id="dot-${n}" hidden></i></button>`).join(''); document.body.classList.toggle('owner', o); }
  $('speed').innerHTML = `<button data-act="look" aria-label="Look out to sea">${icon('horizon')}</button>` + [[0, icon('pause')], [1, '1×'], [2, '2×'], [4, '4×']].map(([v, t]) => `<button data-speed="${v}" aria-label="${v ? v + ' times speed' : 'Pause'}">${t}</button>`).join('');

  /* ---------- panels ---------- */
  const head = (t, s = '') => `<div class="sh"><h2>${t}${s ? `<small>${s}</small>` : ''}</h2><button class="ib" data-close aria-label="Close">${icon('close')}</button></div>`;
  const btn = (label, act, ok = true, cls = '') => `<button class="btn ${ok ? cls : 'off'}" data-act="${act}">${label}</button>`;
  function repairRow(t, note) {
    const g = G(), c = g.cond(t), job = g.s.jobs.findIndex((j) => j.t === t), sp = g.jobSpec(t), verb = t === 'fleet' ? 'Service' : 'Repair';
    const j = job >= 0 ? g.s.jobs[job] : null;
    const st = j ? (job === 0 ? `In progress, ${pct((1 - j.left / j.h) * 100)}` : `Waiting, ${job + 1} in line`) : c > 98 ? 'In top shape' : `${sp.parts} ${sp.parts > 1 ? 'parts' : 'part'}${sp.cash ? `, ${eur(sp.cash)}` : ''}, about ${Math.max(1, Math.round(sp.hours / BIZ.workshop.speed[Math.max(0, g.lvl('workshop') - 1)]))} h`;
    return `<div class="line"><div><b>${JOB_NAME[t]} <span style="font-weight:500;color:var(--mute)">${pct(c)}</span></b>${meter(c)}<small>${note && !j ? note + ' ' : ''}${st}</small></div>${j || c > 98 ? '' : btn(verb, 'repair:' + t, g.s.parts >= sp.parts && g.s.cash >= sp.cash, 'sm').replace('btn off', 'btn off sm')}</div>`;
  }
  function upgradeBox(id) {
    const g = G(), l = g.lvl(id), B = BIZ[id], c = g.upgradeCost(id);
    if (!c) return `<div class="sec"><h3>Top level reached</h3><p>Nothing left to build here.</p></div>`;
    const r = (n, a, b) => `<div>${n}<b>${a} <em>› ${b}</em></b></div>`, i = l - 1, u = r('Upkeep a day', eur(B.upkeep[i]), eur(B.upkeep[l]));
    const rows = id === 'bikes' ? r('Bikes', B.fleet[i], B.fleet[l]) + r('Rate', eur(B.rate[i]), eur(B.rate[l])) + u
      : id === 'konoba' ? r('Seats', B.seats[i], B.seats[l]) + r('Per guest', eur(B.spend[i]), eur(B.spend[l])) + u + r('Food store', g.foodCap(), g.foodCap() + 60)
        : r('Repair speed', B.speed[i] + '×', B.speed[l] + '×') + r('Parts saved', pct(B.partsOff[i] * 100), pct(B.partsOff[l] * 100)) + u + r('Parts store', g.partsCap(), g.partsCap() + 15);
    return `<div class="sec"><h3>Upgrade to level ${l + 1}</h3><div class="up">${rows}</div>${btn(`Upgrade <small>${eur(c)}</small>`, 'upgrade:' + id, g.s.cash >= c)}</div>`;
  }
  const priceSeg = (id) => { const g = G(), p = g.s.biz[id].price; return `<div class="sec"><h3>Prices</h3><div class="seg">${['Low', 'Fair', 'Premium'].map((t, i) => { const b = g.s.biz[id].price; g.s.biz[id].price = i; const v = g.ticket(id); g.s.biz[id].price = b; return `<button class="${i === p ? 'on' : ''}" data-act="price:${id}:${i}">${t}<small>${eur(v)}</small></button>`; }).join('')}</div><p style="margin:9px 0 0;font-size:14px">${['More guests and happier reviews, less from each.', 'A steady balance.', 'More from each guest. Works best with a high star rating.'][p]}</p></div>`; };

  /* ---------- the working life ---------- */
  const stepsOf = (j) => { const x = G().s.me.xp[j], l = G().skill(j); return l >= 5 ? 100 : (x - LEVELS[l - 1]) / (LEVELS[l] - LEVELS[l - 1]) * 100; };
  const clock = (h) => `${String(Math.floor(h % 24)).padStart(2, '0')}:${h % 1 ? '30' : '00'}`;
  function jobRow(j) {
    const g = G(), J = JOBS[j], m = g.s.me, cur = m.job === j, w = g.shut(j), l = g.skill(j), t = Math.round(g.tipsOf(j) * 0.6), closed = g.shutFor(j) === 'season';
    return `<div class="job ${cur ? 'on' : ''}"><div class="line" style="padding:0"><div><b>${J.name}</b><small>${J.place}, ${clock(J.from)} to ${clock(J.to)}</small></div>${closed ? `<small style="text-align:right">${w}</small>` : btn(cur ? 'Leave' : m.job ? 'Switch' : 'Take it', 'job:' + j, true, cur ? 'alt sm' : 'sm')}</div>${closed ? '' : `<p>${J.text}</p>`}<div class="up" style="margin:0"><div>Pay a day<b>${eur(g.wage(j))}${J.tip ? ` <em>+ ${closed ? 'tips' : '~' + eur(t)}</em>` : ''}</b></div><div>Tires you<b>−${Math.round(J.e * g.heat())}</b></div></div><div class="kv" style="padding-bottom:0"><span>${RANK[l - 1]}</span><b>${l < 5 ? `Level ${l} of 5` : 'Top level'}</b></div><div class="meter"><i style="width:${Math.max(2, stepsOf(j))}%"></i></div></div>`;
  }
  const terms = (id) => { const g = G(), can = g.canBuy(id); return `<div class="sec"><h3>${can ? 'It can be yours' : 'Not for sale to a newcomer'}</h3>${g.terms(id).map(([t, ok]) => `<div class="term ${ok ? 'ok' : ''}">${icon(ok ? 'check' : 'lock')}<span>${t}</span></div>`).join('')}<div style="height:10px"></div>${btn(`Buy it <small>${eur(BUY[id].price)}</small>`, 'buy:' + id, can)}</div>`; };
  const ABOUT = { konoba: 'A stone tavern on the Riva. Fish from the grill, tables by the water, and in August not a free chair until eleven.', bikes: 'Bikes for the road to the lakes and the forest paths. Busy from breakfast to sunset.', workshop: 'Boats, shutters, bike frames: whatever the sea and the wind break is mended here.' };
  const foreign = (id) => { const g = G(), js = Object.keys(JOBS).filter((j) => JOBS[j].at === id); return head(BIZ[id].name, 'Owned by a village family') + `<p>${ABOUT[id]}</p>${js.length ? `<div class="sec">${js.map(jobRow).join('')}</div>` : ''}${terms(id)}`; };

  const PANELS = {
    work() {
      const g = G(), m = g.s.me, J = JOBS[m.job], t = g.s.today, st = m.sick ? `In bed with a fever, ${m.sick} more ${m.sick > 1 ? 'days' : 'day'}` : !J ? 'You have no job yet' : t.worked ? 'Done for today' : m.off ? 'Day off' : g.shut(m.job) || (g.onShift ? 'Your shift is on' : `Today from ${clock(J.from)}`);
      const list = g.summer ? ['waiter', 'cook', 'bikes', 'shop'] : ['shop', 'waiter', 'cook', 'bikes'];
      return head('Work', st) + (J && !J.winter && g.working && g.hour < J.to - 1.5 && g.hour >= J.from - 0.4 ? btn('Step in and work this shift', 'shift') + '<div style="height:12px"></div>' : '') + `<div class="sec">${list.map(jobRow).join('')}</div>` + (J && !J.winter ? `<div class="sec"><button class="line hitrow" data-act="opt:ask"><div><b>Ask me before each shift</b><small>The clock waits a few seconds so you can step in. At 4× the days run without asking.</small></div><span class="sw ${app.opts.ask ? 'on' : ''}"></span></button></div>` : '');
    },
    me() {
      const g = G(), m = g.s.me, t = g.s.today, J = JOBS[m.job], e = m.energy, w = m.will;
      return head(m.name || 'You', J ? `${RANK[g.skill(m.job) - 1]} ${J.name.toLowerCase()}` : 'Looking for work') + `<div class="sec"><div class="kv" style="padding-bottom:0"><span style="color:var(--txt)">Energy</span><b>${pct(e)}</b></div>${meter(e)}<p style="font-size:14px">${m.sick ? 'A fever keeps you in bed.' : e < 34 ? 'You are running on empty. Keep going like this and you will fall ill.' : e < 60 ? 'Tired. In August the heat takes even more.' : 'Rested and quick on your feet.'}</p><div class="kv" style="padding-bottom:0"><span style="color:var(--txt)">Spirits</span><b>${pct(w)}</b></div>${meter(w)}<p style="font-size:14px;margin-bottom:0">${w < 25 ? 'Nothing feels worth it. You earn a fifth less.' : w < 50 ? (g.summer ? 'Work, sleep, work. A free day would help.' : 'Grey days, wind and silence. Go and see friends.') : 'Life by the sea is good.'}</p></div>
      <div class="sec">${J && !t.worked && !m.sick ? btn(m.off ? 'I will work after all' : 'Take today off', 'dayoff', true, 'alt') + '<div style="height:6px"></div>' : ''}<button class="line hitrow" data-act="tog:rest"><div><b>Rest when worn out</b><small>Takes a day off by itself when energy drops below 38%.</small></div><span class="sw ${m.rest ? 'on' : ''}"></span></button><button class="line hitrow" data-act="tog:friends"><div><b>See friends when low</b><small>€10 for an evening out when spirits drop below 45%.</small></div><span class="sw ${m.friends ? 'on' : ''}"></span></button></div>
      <div class="sec">${kv('Room and food, a day', '−' + eur(g.living()))}${kv('Shifts worked', m.shifts)}${kv('Worked by hand', m.played)}${m.best ? kv('Best day', eur(m.best)) : ''}</div>`;
    },
    village() {
      const g = G(); const row = (id) => { const own = g.owned(id), n = BIZ[id].name; return `<button class="line hitrow" data-open="${id}">${icon(BI[id])}<div><b>${n}</b><small>${own ? `Yours, level ${g.lvl(id)}` : g.canBuy(id) ? `You can buy it for ${eur(BUY[id].price)}` : `Village family. ${eur(BUY[id].price)}`}</small></div>${own ? `<b class="tag">Yours</b>` : icon('eye')}</button>`; };
      return head('Village', `${dateOf(g.s.day)}, year ${g.year}`) + `<div class="line"><div class="stars">${[1, 2, 3, 4, 5].map((i) => icon('star', g.s.rep >= i - 0.25 ? 'f' : '')).join('')}</div><button class="btn alt sm" data-open="rep">Guests say</button></div><div class="sec">${BIZ_IDS.map(row).join('')}</div><div class="sec">${Object.keys(PHASE2).map((id) => `<button class="line hitrow" data-open="${id}">${icon(BI[id])}<div><b>${PHASE2[id].name}</b><small>Opens in a later version</small></div>${icon('lock')}</button>`).join('')}</div>`;
    },
    bikes() {
      if (!G().owned('bikes')) return foreign('bikes');
      const g = G(), b = g.s.biz.bikes, t = g.s.today, n = g.usableBikes();
      return head(BIZ.bikes.name, `Level ${b.lvl}, ${BIZ.bikes.fleet[b.lvl - 1]} bikes`) + `<div class="sec">${g.s.prep.bikes ? kv('Today', 'Stowed for the storm') : kv('Rented today', `${t.bikes} of ${n} ready`)}${kv('Earned today', eur(t.in.bikes || 0))}${kv('Upkeep a day', eur(g.upkeepOf('bikes')))}</div><div class="sec">${repairRow('fleet', 'Worn bikes stay in the rack.')}${repairRow('bikes')}</div>${priceSeg('bikes')}${upgradeBox('bikes')}`;
    },
    konoba() {
      const g = G(), b = g.s.biz.konoba, t = g.s.today;
      if (!b.lvl) return foreign('konoba');
      return head(BIZ.konoba.name, `Level ${b.lvl}, ${g.seats()} seats open`) + `<div class="sec">${kv('Guests today', `${t.guests} of ${Math.floor(g.seats() * 1.5)}`)}${kv('Earned today', eur(t.in.konoba || 0))}${kv('Food in store', `${g.s.food} of ${g.foodCap()}`, g.s.food < 20 ? 'neg' : '')}${kv('Upkeep a day', eur(g.upkeepOf('konoba')))}${g.s.food < 25 ? btn('Order food', 'open:supplies', true, 'alt') : ''}</div><div class="sec">${repairRow('konoba')}</div>${priceSeg('konoba')}${upgradeBox('konoba')}`;
    },
    workshop() {
      const g = G(), s = g.s, own = g.owned('workshop'); if (!own && !g.owner) return foreign('workshop');
      return head(BIZ.workshop.name, `${own ? `Level ${g.lvl('workshop')}` : 'They work for you'}, ${s.jobs.length ? s.jobs.length + (s.jobs.length > 1 ? ' jobs' : ' job') + ' on the list' : 'crew is free'}`) + `<div class="sec">${kv('Spare parts', `${s.parts} of ${g.partsCap()}`, s.parts < 5 ? 'neg' : '')}${s.parts < 8 ? btn('Order parts', 'open:supplies', true, 'alt') : ''}</div><div class="sec">${['fleet', 'riva', 'workshop', 'bikes', 'konoba'].filter((t) => t === 'riva' || g.owned(t === 'fleet' ? 'bikes' : t)).map((t) => repairRow(t)).join('')}</div>
      <div class="sec"><button class="line hitrow" data-act="hand"><div><b>Island hand</b><small>${eur(HAND_WAGE)} a day. Starts repairs by himself each morning and covers for you on van runs.</small></div><span class="sw ${s.hand ? 'on' : ''}"></span></button></div>${own ? upgradeBox('workshop') : terms('workshop')}`;
    },
    supplies() {
      const g = G(), s = g.s, c = cart, cost = g.orderCost(c.mode, c.food, c.parts), any = c.food + c.parts > 0, eta = g.ferryEta(), fc = g.forecast(), day = fc[eta], risk = day.k === 'bura' || day.k === 'storm';
      const room = { food: g.foodCap() - s.food - g.incoming('food'), parts: g.partsCap() - s.parts - g.incoming('parts') };
      const row = (k, n, i, st) => `<div class="line">${icon(i)}<div><b>${n}</b><small>${s[k]} of ${k === 'food' ? g.foodCap() : g.partsCap()} in store${g.incoming(k) ? `, ${g.incoming(k)} on the way` : ''}. ${eur(PRICE[k][c.mode])} each</small></div><div class="step" style="flex:none"><button data-act="cart:${k}:${-st}" aria-label="Less">−</button><b>${c[k]}</b><button data-act="cart:${k}:${st}" aria-label="More">+</button></div></div>`;
      c.food = Math.max(0, Math.min(c.food, room.food)); c.parts = Math.max(0, Math.min(c.parts, room.parts));
      const info = c.mode === 'ferry' ? (risk ? `<p style="color:#ffc6b3">${WX_INFO[day.k].name} is forecast for the delivery day${day.sure < 100 ? ` (${day.sure}%)` : ''}. A cancelled ferry is refunded, but the goods will not come.</p>` : `<p>Arrives ${eta === 1 ? 'tomorrow' : 'in 2 days'} at 10:00. ${day.k === 'jugo' ? 'Jugo may delay it by a day.' : 'Bura cancels the ferry.'}</p>`) : `<p>${g.wild ? 'No ferry today, so the van cannot leave the island.' : `Lower prices and stock right away. You are gone for a day: the village runs at ${s.hand ? 85 : 50}%.`}</p>`;
      return head('Supplies', 'Everything here comes across the sea') + `<div class="seg"><button class="${c.mode === 'ferry' ? 'on' : ''}" data-act="mode:ferry">Ferry delivery<small>${eur(PRICE.ferryFee)} fee</small></button><button class="${c.mode === 'van' ? 'on' : ''}" data-act="mode:van">Mainland van run<small>${eur(PRICE.vanTrip)} trip</small></button></div><div style="padding:8px 0">${row('food', 'Food', 'fork', 10)}${row('parts', 'Spare parts', 'gear', 4)}</div>${info}${btn(any ? `${c.mode === 'ferry' ? 'Place order' : 'Send the van'} <small>${eur(cost)}</small>` : 'Choose food or parts', 'order', any && s.cash >= cost && !(c.mode === 'van' && (g.wild || s.van > 0)))}${s.orders.length ? `<div class="sec" style="margin-top:14px"><h3>On the way</h3>${s.orders.map((o) => kv([o.food && o.food + ' food', o.parts && o.parts + ' parts'].filter(Boolean).join(', '), dateOf(o.day) + (o.late ? ', late' : ''))).join('')}</div>` : ''}`;
    },
    storm() {
      const g = G(), s = g.s, f = g.forecast(), ids = g.prepIds(), all = ids.every((i) => s.prep[i]), left = ids.filter((i) => !s.prep[i]).reduce((a, i) => a + PREP[i].cost, 0), next = f[1].k === 'bura' || f[1].k === 'storm';
      return head('Storm watch', `Bay condition ${pct(g.integrity())}`) + `<div class="days">${f.map((d, i) => `<div class="w-${d.k}">${dial(d.k)}<b>${WX_INFO[d.k].name}</b><small>${['Today', 'Tomorrow', d.sure + '% sure'][i]}</small><small>${WX_INFO[d.k].kts} kn ${WX_INFO[d.k].from}</small></div>`).join('')}</div><p style="margin:12px 0 4px">${WX_INFO[next ? f[1].k : f[0].k].text}</p>
      <div class="sec">${ids.map((i) => `<button class="line hitrow" data-act="prep:${i}"><div><b>${PREP[i].name}</b><small>${eur(PREP[i].cost)}. ${PREP[i].text}</small></div><span class="sw ${s.prep[i] ? 'on' : ''}"></span></button>`).join('')}<p style="font-size:14px;margin:6px 0 12px">Damage starts at 9:00. The crew opens everything again on the first calm morning.</p>
      ${all ? btn('Everything is secured', 'none', false) : (() => { const a = (c) => btn(`Secure everything now <small>${eur(left)}</small>`, 'prepall', true, c), b = (c) => btn(s.plan ? 'Planned for 23:00. Tap to cancel' : `Secure tonight at 23:00 <small>${eur(left)}</small>`, 'plan', true, c), gap = '<div style="height:8px"></div>'; return g.wild ? a('') + gap + b('alt') : b('') + gap + a('alt'); })()}</div><div class="sec">${repairRow('riva', 'A damaged Riva keeps guests away.')}</div>`;
    },
    ledger() {
      const g = G(), s = g.s, t = s.today, N = { bikes: 'Bike rentals', konoba: 'Konoba', goals: 'Goal rewards', refund: 'Refunds', loan: 'Bank loan', invest: 'Upgrades', repairs: 'Repairs', supplies: 'Supplies', storm: 'Storm prep', upkeep: 'Upkeep', wages: 'Wages', work: 'Your pay', tips: 'Tips', living: 'Room and food', friends: 'Evening out', doctor: 'Doctor', home: 'Unplanned' };
      const rows = Object.entries(t.in).map(([k, v]) => kv(N[k], '+' + eur(v))).join('') + Object.entries(t.out).map(([k, v]) => kv(N[k], '−' + eur(v), 'neg')).join('');
      const w = g.summer ? kv('Days until winter', g.daysToWinter()) + kv(g.owner ? 'Winter upkeep, 60 days' : 'Living through winter, 60 days', eur(g.owner ? (g.upkeep() - LIVING.summer) * 0.76 * 60 + LIVING.winter * 60 : LIVING.winter * 60)) : kv('Days until 1 May', g.daysToSummer()) + kv('Cash lasts', s.cash > 0 ? Math.floor(s.cash / g.upkeep()) + ' days' : 'Overdrawn', s.cash / g.upkeep() < g.daysToSummer() ? 'neg' : '');
      return head('Ledger', `${dateOf(s.day)}, year ${g.year}`) + `<div class="sec">${kv('In the bank', eur(s.cash), s.cash < 0 ? 'neg' : '')}${kv('Due at midnight', '−' + eur(g.upkeep()))}${w}${s.loan ? kv('Loan, days left', s.loan) : ''}</div><div class="sec"><h3>Today</h3>${rows || '<p>Nothing booked yet.</p>'}</div>${s.months.length ? `<div class="sec"><h3>By month</h3>${bars(s.months.slice(-12))}</div>` : ''}${!s.loanUsed && s.cash < (g.owner ? 600 : 60) ? `<div class="sec"><h3>${g.owner ? 'Bank loan' : 'Borrow from friends'}</h3><p>${g.owner ? '€3,000 now, €50' : '€600 now, €9'} a day for 80 days. Only once.</p>${btn('Take the loan', 'loan', true, 'alt')}</div>` : ''}<div class="sec log"><h3>Harbour log</h3>${s.log.slice(0, 14).map((l) => `<div class="${l.tone}"><span>${(l.d % DAYS_PER_MONTH) + 1} ${MONTHS[Math.floor(l.d / DAYS_PER_MONTH) % 12].slice(0, 3)}</span>${l.text}</div>`).join('') || '<p>Quiet so far.</p>'}</div>`;
    },
    rep() {
      const g = G(), r = g.s.rep;
      return head('Reputation', 'More stars bring more guests') + `<div class="line"><div class="stars">${[1, 2, 3, 4, 5].map((i) => icon('star', r >= i - 0.25 ? 'f' : '')).join('')}</div><b style="font-size:22px">${r.toFixed(1)}</b></div><div class="sec">${g.repParts().map(([n, v]) => `<div class="kv" style="padding-bottom:0"><span style="color:var(--txt)">${n}</span><b>${pct(v * 100)}</b></div>${meter(v * 100)}`).join('')}${g.s.today.lost ? `<p>${g.s.today.lost} guests turned away today.</p>` : ''}</div>`;
    },
    goal() { const g = G().goal(); return g ? head(g.t, g.reward ? `Reward ${eur(g.reward)}` : '') + `<p>${g.d}</p>${btn(({ work: 'See the jobs', me: 'See how you are', village: 'Open the village', supplies: 'Open supplies', bikes: 'Open the bike shop', storm: 'Open storm watch', konoba: 'Go to the Konoba', workshop: 'Open the Workshop', rep: 'See what guests think', ledger: 'Open the ledger' })[g.open], 'open:' + g.open)}` : head('All goals reached', 'The bay is yours') + '<p>More of the village opens in the next version.</p>'; },
    menu() {
      const o = app.opts;
      return head('Menu', `SeaPalace ${app.version}`) + `<div class="sec"><button class="line hitrow" data-act="opt:sound"><div><b>Sound</b><small>Sea, wind and weather</small></div><span class="sw ${o.sound ? 'on' : ''}"></span></button><button class="line hitrow" data-act="opt:music"><div><b>Music</b><small>Tap a tune to play it</small></div><span class="sw ${o.music ? 'on' : ''}"></span></button><div class="seg" style="margin:2px 0 8px">${Object.entries(SONGS).map(([k, n]) => `<button class="${o.song === k && o.music ? 'on' : ''}" data-act="song:${k}">${n}</button>`).join('')}</div><button class="line hitrow" data-act="opt:hold"><div><b>Pause while a panel is open</b><small>Plan in peace. Turn off for a harder game.</small></div><span class="sw ${o.hold ? 'on' : ''}"></span></button></div>
      <div class="sec"><h3>Graphics</h3><div class="seg">${['low', 'medium', 'high'].map((q) => `<button class="${o.q === q ? 'on' : ''}" data-act="q:${q}">${q[0].toUpperCase() + q.slice(1)}</button>`).join('')}</div><p style="margin:9px 0 0;font-size:14px">Resolution adapts by itself to keep the picture smooth. Changing this reloads the game, your progress is saved.</p><div style="height:10px"></div>${btn('Run speed test <small>35 seconds</small>', 'bench', true, 'alt')}</div>
      <div class="sec"><h3>Language</h3><div class="seg">${[['en', 'English'], ['sl', 'Slovenščina']].map(([k, n]) => `<button class="${app.lang === k ? 'on' : ''}" data-act="lang:${k}">${n}</button>`).join('')}</div></div>
      <div class="sec"><h3>How the bay works</h3><p>You start as a pair of hands. From May to October there is work every day: take a job, step into your shifts, mind your energy and save. From November to April the bay is empty and only the shop needs help. After two full summers, with skill and savings, you can buy a business and run it through storms and winters.</p></div>
      <div class="sec"><a class="rx" href="https://raxdev-apps.github.io/" target="_blank" rel="noopener"><strong>RX</strong><span><b>More from RAXDEV</b><br>Games, apps and tools</span></a></div>${btn('Start over', 'restart', true, 'alt')}<p style="font-size:13px;margin:14px 0 0;color:var(--mute)">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" style="color:inherit">OpenStreetMap contributors</a>. Heights from <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener" style="color:inherit">Terrain Tiles</a>. Stone and roof materials from <a href="https://polyhaven.com" target="_blank" rel="noopener" style="color:inherit">Poly Haven</a>.</p>`;
    }
  };
  for (const id of Object.keys(PHASE2)) PANELS[id] = () => head(PHASE2[id].name, 'Boarded up for now') + `<p>${PHASE2[id].text}</p><p>Opens in the next version of the village.</p>`;

  function bars(m) {
    const mx = Math.max(1, ...m.map((x) => Math.max(x.i, x.e)));
    return `<div class="bars">${m.map((x) => `<div title="${MONTHS[x.k % 12]}: in ${eur(x.i)}, out ${eur(x.e)}"><i style="height:${x.i / mx * 100}%"></i><i style="height:${x.e / mx * 100}%"></i></div>`).join('')}</div><div class="xl">${m.map((x) => `<span>${MONTHS[x.k % 12].slice(0, m.length > 7 ? 1 : 3)}</span>`).join('')}</div><div class="key"><span>Income</span><span>Running costs</span></div>`;
  }

  function show(id) {
    if (!PANELS[id]) return; const same = open === id; open = id; if (id === 'supplies' && !same) seedCart();
    memo.delete('sheet-in'); html('sheet-in', PANELS[id]()); $('sheet-in').scrollTop = 0; $('sheet').classList.add('open'); $('sheet').setAttribute('aria-hidden', 'false');
    document.querySelectorAll('#dock button').forEach((b) => b.classList.toggle('on', b.dataset.open === id)); app.onPanel(id);
  }
  function hide() { if (!open) return; open = null; $('sheet').classList.remove('open'); $('sheet').setAttribute('aria-hidden', 'true'); document.querySelectorAll('#dock .on').forEach((b) => b.classList.remove('on')); app.onPanel(null); }
  function seedCart() { // a sensible first suggestion
    const g = G(), s = g.s; cart.mode = 'ferry';
    const f = g.owned('konoba') ? Math.min(g.foodCap() - s.food - g.incoming('food'), Math.ceil(Math.min(g.demand('konoba', 'sunny'), BIZ.konoba.seats[g.lvl('konoba') - 1] * 1.5) * 2.5) - s.food - g.incoming('food')) : 0;
    cart.food = Math.max(0, Math.round(f / 10) * 10); cart.parts = Math.max(0, Math.min(g.partsCap() - s.parts - g.incoming('parts'), 12 - s.parts - g.incoming('parts')));
    cart.parts = Math.ceil(cart.parts / 4) * 4; while (g.orderCost('ferry', cart.food, cart.parts) > s.cash && cart.food + cart.parts > 0) { if (cart.food >= 10) cart.food -= 10; else { cart.food = 0; cart.parts = Math.max(0, cart.parts - 4); } }
  }
  function refresh() { if (!open) return; if (pressing) { dirty = true; return; } const y = $('sheet-in').scrollTop; if (html('sheet-in', PANELS[open]())) $('sheet-in').scrollTop = y; }

  /* ---------- actions ---------- */
  function act(a) {
    const g = G(), [k, x, y] = a.split(':'); let r = { ok: true };
    if (k === 'open') return show(x); if (k === 'job') r = g.takeJob(x); else if (k === 'winterjob') { r = g.takeJob('shop'); closeModal(); } else if (k === 'dayoff') r = g.dayOff(); else if (k === 'tog') r = g.toggle(x); else if (k === 'song') { app.setOpt('song', x); sfx.tap(); return; } else if (k === 'lang') { if (x !== app.lang) app.setOpt('lang', x); return; } else if (k === 'shift') { app.startShift(); return; } else if (k === 'skip') { app.ask = 0; sfx.tap(); hud(); return; } else if (k === 'endshift') { app.endShift(true); return; } else if (k === 'spot') { if (app.shift && !app.shift.tap(+x)) sfx.no(); return; } else if (k === 'unwho') { sfx.tap(); app.leave(); return; } else if (k === 'pick') { pickSet(x); return; } else if (k === 'choose') { const n = ($('p-name').value || '').trim().slice(0, 14) || PN[app.pick]; $('pick').hidden = true; sfx.build(); app.choose(app.pick, n); return; }
    if (k === 'cart') { const cap = x === 'food' ? g.foodCap() - g.s.food - g.incoming('food') : g.partsCap() - g.s.parts - g.incoming('parts'), was = cart[x]; cart[x] = Math.max(0, Math.min(cap, cart[x] + +y)); if (was === cart[x] && +y > 0) r = { ok: false, msg: 'The store has no more room.' }; else sfx.tap(); }
    else if (k === 'mode') { cart.mode = x; sfx.tap(); }
    else if (k === 'order') { r = g.order(cart.mode, cart.food, cart.parts); if (r.ok) cart.food = cart.parts = 0; }
    else if (k === 'repair') r = g.repair(x); else if (k === 'upgrade') r = g.upgrade(x); else if (k === 'buy') r = g.buy(x); else if (k === 'price') r = g.setPrice(x, +y);
    else if (k === 'prep') r = g.prepare(x, !g.s.prep[x]); else if (k === 'prepall') r = g.prepareAll(); else if (k === 'plan') r = g.planNight(); else if (k === 'hand') r = g.toggleHand();
    else if (k === 'bench') { app.startBench(); return; }
    else if (k === 'copybench') { const t = $('bench-t'); (navigator.clipboard ? navigator.clipboard.writeText(t.textContent) : Promise.reject()).then(() => toast('Result copied'), () => { const s = getSelection(), r = document.createRange(); t.style.userSelect = 'text'; t.style.webkitUserSelect = 'text'; r.selectNodeContents(t); s.removeAllRanges(); s.addRange(r); toast('Select and copy the text'); }); return; }
    else if (k === 'look') { hide(); app.look(); sfx.tap(); return; }
    else if (k === 'loan') { r = g.takeLoan(); if (r.ok) closeModal(); }
    else if (k === 'opt' || k === 'q') { app.setOpt(k === 'q' ? 'q' : x, k === 'q' ? x : !app.opts[x]); sfx.tap(); }
    else if (k === 'restart') { modal(`<h2>Start over?</h2><p>This deletes your bay and begins again on 1 May. It cannot be undone.</p><button class="btn" data-act="closemodal">Keep my bay</button><button class="btn alt" data-act="wipe">Delete and start over</button>`); return; }
    else if (k === 'closemodal') closeModal(); else if (k === 'wipe') { closeModal(); hide(); app.newGame(); return; } else if (k === 'play') { app.play(x === 'new'); return; }
    if (r.msg) toast(r.msg, r.ok ? '' : 'bad'); if (!r.ok && r.msg) sfx.no(); refresh(); hud();
  }
  addEventListener('pointerdown', () => { pressing = true; app.unlock(); }, true); addEventListener('click', () => app.unlock(), true);   // phones only allow sound from a finished tap
  const up = () => { pressing = false; if (dirty) { dirty = false; setTimeout(refresh, 60); } }; addEventListener('pointerup', up, true); addEventListener('pointercancel', up, true);
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act],[data-open],[data-close],[data-speed]'); if (!b) return;
    if (b.dataset.act) act(b.dataset.act); else if ('close' in b.dataset) { sfx.tap(); hide(); } else if (b.dataset.speed) { sfx.tap(); app.setSpeed(+b.dataset.speed); } else { sfx.tap(); open === b.dataset.open ? hide() : show(b.dataset.open); }
  });
  addEventListener('keydown', (e) => { if (e.target.tagName === 'INPUT') { if (e.key === 'Enter') act('choose'); return; } if (e.key === 'Escape') hide(); else if (e.key === ' ' && e.target === document.body) { e.preventDefault(); app.setSpeed(app.speed ? 0 : app.last || 1); } else if ('124'.includes(e.key) && app.mode === 'play' && e.key.length === 1) app.setSpeed(+e.key); });

  /* ---------- toasts, modal ---------- */
  function toast(m, tone = '') { const t = document.createElement('div'); t.className = 'toast ' + tone; t.textContent = m; const box = $('toasts'); while (box.children.length > 1) box.firstChild.remove(); box.append(t); setTimeout(() => t.remove(), 2900); }
  function modal(h) { $('modal').innerHTML = `<div class="card" role="dialog" aria-modal="true">${h}</div>`; $('modal').hidden = false; app.onModal(true); }
  function closeModal() { if ($('modal').hidden) return; $('modal').hidden = true; app.onModal(false); }
  function winter() {
    const g = G(), own = g.owner, need = own ? g.upkeep() * 60 : LIVING.winter * 60, c = g.s.cash;
    modal(`<h2>Winter is here</h2><p>${own ? 'The last guests are gone. Until 1 May the bay lives on savings, and most of the storms come now.' : 'The last ferry with guests has left and your job left with it. Until 1 May you live on what you saved.'}</p><div class="sec">${kv('In the bank', eur(c))}${kv(own ? 'Upkeep, 60 days' : 'Room and food, 60 days', '−' + eur(need))}${kv('Left over', eur(c - need), c < need ? 'neg' : '')}</div><p>${own ? (c < need ? 'You are short. The bank lends once.' : 'You can make it, if you secure the bay before each Bura.') : 'The village shop needs a hand four days a week. It pays little, but it keeps you warm and among people.'}</p>${own ? '' : '<button class="btn" data-act="winterjob">Take the shop job</button>'}<button class="btn ${own ? '' : 'alt'}" data-act="closemodal">${own ? 'Into the winter' : 'I will manage on savings'}</button>`);
  }
  function year(n) {
    const g = G(), m = g.s.months.slice(-12), s = (k) => m.reduce((a, x) => a + x[k], 0);
    modal(`<h2>Year ${n} survived</h2><p>It is 1 May. The first ferry with guests is on its way.</p>${bars(m)}<div class="sec" style="margin-top:14px">${kv('Income', eur(s('i')))}${kv('Running costs', '−' + eur(s('e')))}${s('x') ? kv('Invested in the village', '−' + eur(s('x'))) : ''}${kv('In the bank', eur(g.s.cash))}${kv('Shifts worked', g.s.me.shifts)}${kv('Best skill', RANK[g.topSkill() - 1])}${kv('Storm days so far', g.s.stats.survived)}</div><button class="btn" data-act="closemodal">Start year ${n + 1}</button>`);
  }
  function benchResult(out, d) {
    const worst = Math.min(...out.map((o) => o.fps)), v = worst >= 55 ? 'Smooth everywhere' : worst >= 40 ? 'Good, with room to improve' : worst >= 28 ? 'Playable, but not smooth' : 'Too slow on this device';
    modal(`<h2>${v}</h2><p>Average frames per second, and the slowest one percent.</p><div class="sec">${out.map((o) => kv(o.n, `${Math.round(o.fps)} <span style="color:var(--mute);font-weight:500">/ ${Math.round(o.low)}</span>`, o.fps < 40 ? 'neg' : '')).join('')}</div><pre id="bench-t"></pre><button class="btn" data-act="copybench">Copy result</button><button class="btn alt" data-act="closemodal">Back to the bay</button>`);
    $('bench-t').textContent = [`SeaPalace ${app.version} speed test`, ...out.map((o) => `${o.n}: ${Math.round(o.fps)} fps, low ${Math.round(o.low)}`), `Graphics: ${d.q}, ${d.fx}`, `Picture: ${d.size}, scale ${d.scale}`, `Load: ${d.calls[0]} calls, ${Math.round(d.calls[1] / 1000)}k triangles`, `GPU: ${d.gpu}`, `Device: ${d.device}`].join('\n');
  }
  function over() {
    const g = G(); modal(`<h2>${g.owner ? 'The bank has closed the account' : 'You cannot pay the room'}</h2><p>You are ${eur(-g.s.cash)} in debt on ${dateOf(g.s.day)}, year ${g.year}. ${g.owner ? `The limit is ${eur(-g.limit)}.` : 'The landlady is kind, but not that kind.'}</p>${g.s.loanUsed ? '' : `<button class="btn" data-act="loan">${g.owner ? 'Take a €3,000 loan and go on' : 'Borrow €600 from friends'}</button>`}<button class="btn ${g.s.loanUsed ? '' : 'alt'}" data-act="wipe">Start again on 1 May</button>`);
  }

  /* ---------- HUD ---------- */
  function hud() {
    const g = G(), s = g.s, t = s.today, h = g.hour, sum = (o) => Object.values(o).reduce((a, b) => a + b, 0), net = sum(t.in) - (t.in.loan || 0) - sum(t.out) + (t.out.invest || 0);
    text('h-cash', eur(s.cash)); text('h-net', net ? (net > 0 ? '+' : '') + eur(net) : 'today'); $('h-net').classList.toggle('neg', net < 0); $('h-cash').classList.toggle('neg', s.cash < 0);
    dock(); const m = s.me; html('h-ava', face(m.g)); $('h-ava').hidden = !m.g; for (const [k, v] of [['b-e', m.energy], ['b-w', m.will]]) { const q = Math.round(v); if (memo.get(k) !== q) { memo.set(k, q); $(k).style.transform = `scaleX(${Math.max(0.03, q / 100)})`; $(k).className = q < 34 ? 'low' : q < 60 ? 'mid' : ''; } }
    text('h-rep', s.rep.toFixed(1)); const it = g.integrity(); text('h-int', pct(it)); $('h-int').parentNode.classList.toggle('bad', it < 60);
    text('h-date', dateOf(s.day)); text('h-time', `${String(Math.floor(h % 24)).padStart(2, '0')}:00`); text('h-season', g.summer ? `${g.daysToWinter()} days to winter` : `${g.daysToSummer()} days to summer`);
    const f = g.forecast(); html('fc', f.map((d, i) => `<span class="w-${d.k}">${dial(d.k)}<span><small>${i === 0 ? WX_INFO[d.k].kts + ' kn' : i === 1 ? 'Tomorrow' : d.sure + '% likely'}</small><b>${d.k === 'storm' ? 'Storm' : WX_INFO[d.k].name}</b></span></span>`).join(''));
    const gl = g.goal(); html('goal', gl ? `${icon('flag')}<span><b>${gl.t}</b><small>${gl.reward ? `Reward ${eur(gl.reward)}` : 'Tap to begin'}</small></span>` : `${icon('check')}<span><b>All goals reached</b></span>`);
    const J = JOBS[m.job]; text('d-work', m.sick ? 'Ill' : !J ? 'No job' : m.off ? 'Day off' : s.today.worked ? 'Done' : g.shut(m.job) ? 'Closed' : g.onShift ? 'On shift' : clock(J.from)); text('d-village', g.owner ? `${BIZ_IDS.filter((i) => g.owned(i)).length} yours` : `Year ${g.year}`); text('d-ledger', eur(-g.upkeep()) + '/d'); $('dot-work').hidden = !(!m.job && !m.sick && (g.summer || s.day % YEAR < 110)); $('dot-village').hidden = !BIZ_IDS.some((i) => g.canBuy(i)) && !(g.owner && ['riva', ...BIZ_IDS.filter((i) => g.owned(i))].some((x) => g.cond(x) < 60 && !s.jobs.some((q) => q.t === x)));
    if (!g.owner) text('d-me', pct(m.energy)); else { text('d-supplies', g.owned('konoba') ? `${s.food} / ${s.parts}` : `${s.parts} parts`); text('d-storm', g.prepIds().every((i) => s.prep[i]) ? 'Secured' : s.plan ? '23:00' : 'Open'); $('dot-supplies').hidden = !((g.owned('konoba') && s.food + g.incoming('food') < 20) || s.parts + g.incoming('parts') < 3); $('dot-storm').hidden = !(!g.prepIds().every((i) => s.prep[i]) && !s.plan && f.slice(0, 2).some((d) => d.k === 'bura' || d.k === 'storm')); }
    alertBar(f);
  }
  function alertBar(f) {
    const g = G(), s = g.s, al = $('alert'); if (app.ask > 0 && !open) { const J = JOBS[s.me.job]; al.hidden = false; al.className = 'glass ask'; html('alert', `${icon(BI[J.at])}<p><b>Your shift is starting</b>${J.name}, ${J.place}</p><button class="btn alt sm" data-act="skip">Routine</button><button class="btn sm" data-act="shift">Step in</button><i class="cd"></i>`); return; }
    if (al.className !== 'glass') al.className = 'glass'; if (!g.owner) { al.hidden = true; return; }
    const sec = g.prepIds().every((i) => s.prep[i]) || s.plan, i = f[0].k === 'bura' || f[0].k === 'storm' ? 0 : f[1].k === 'bura' || f[1].k === 'storm' ? 1 : -1, on = i >= 0 && !sec && !(i === 0 && g.hour > 20) && !open;
    const a = $('alert'); if (a.hidden === on) a.hidden = !on; if (!on) return;
    a.classList.toggle('storm', f[i].k === 'storm');
    html('alert', `${icon('warn')}<p><b>${WX_INFO[f[i].k].name} ${i ? 'tomorrow' : 'is here'}</b>${i ? 'Secure the bay tonight.' : 'Damage grows by the hour.'}</p>${i ? '<button class="btn sm" data-act="plan">Secure tonight</button>' : '<button class="btn sm" data-act="prepall">Secure now</button>'}`);
  }
  function needle() { const g = G(); $('needle').style.left = (((g.s.day % YEAR) + g.s.tick / 40) / YEAR * 100).toFixed(2) + '%'; }
  function speed(v) { document.querySelectorAll('#speed button').forEach((b) => b.classList.toggle('on', +b.dataset.speed === v)); }

  /* ---------- pins and income pops ---------- */
  const pins = {}, P = { x: 0, y: 0, on: false };
  for (const id of Object.keys(BI)) { const b = document.createElement('button'); b.className = 'pin'; b.dataset.open = id; b.setAttribute('aria-label', (BIZ[id] || PHASE2[id]).name); $('pins').append(b); pins[id] = { el: b, k: '' }; }
  function pinState() {
    const g = G(), s = g.s; for (const id in pins) {
      let c = '', ic = BI[id], ring = 0; const J = JOBS[s.me.job]; if (PHASE2[id]) { const w = J && J.at === id; c = w ? 'mine' : 'locked'; ic = w ? BI[id] : 'lock'; } else if (!g.owned(id)) { c = J && J.at === id ? 'mine' : g.canBuy(id) ? 'sale' : 'other'; }
      else { if (s.biz[id].cond < 60 || (id === 'bikes' && g.cond('fleet') < 45) || (id === 'konoba' && s.food < 10)) c = 'need'; if (id === 'workshop' && s.jobs.length) ring = Math.round((1 - s.jobs[0].left / s.jobs[0].h) * 12) / 12 || 0.04; }
      const k = c + ic + ring; if (pins[id].k !== k) { pins[id].k = k; pins[id].el.className = 'pin ' + c; pins[id].el.innerHTML = `<span>${icon(ic)}</span>${ring ? `<i><svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="19.500" pathLength="100" stroke-dasharray="${ring * 100} 100"/></svg></i>` : ''}`; }
    }
  }
  function placePins(eng) { for (const id in pins) { const p = pins[id]; eng.project(id, P); if (P.on !== p.on) { p.on = P.on; p.el.style.display = P.on ? '' : 'none'; } if (P.on) p.el.style.transform = `translate3d(${P.x.toFixed(1)}px,${P.y.toFixed(1)}px,0)`; } }
  const pops = Array.from({ length: 6 }, () => { const d = document.createElement('div'); d.className = 'pop'; $('fx').append(d); return d; }); let pi = 0; const pend = {};
  function income(id, v) { pend[id] = (pend[id] || 0) + v; }
  function flushPops(eng) { for (const id in pend) { eng.project(id, P); if (P.on) { const d = pops[pi++ % pops.length]; d.innerHTML = `<b>+${eur(pend[id])}</b>`; d.style.opacity = 1; d.style.transform = `translate3d(${P.x + 14}px,${P.y - 34}px,0)`; sfx.income(); } delete pend[id]; } }

  /* ---------- who are you ---------- */
  const PN = { f: 'Mara', m: 'Luka' };
  function pickScreen() { $('title').classList.add('gone'); setTimeout(() => { $('title').hidden = true; }, 520); for (const i of ['hud', 'low', 'dock', 'pins', 'alert']) $(i).hidden = true; hideQuiet(); const el = $('pick'); el.hidden = false; el.innerHTML = `<div class="p-top"><h2>Who are you?</h2><p>You step off the last ferry in April with one bag and ${eur(G().s.me.g ? 280 : app.pickNew ? 280 : G().s.cash)}.</p></div><div class="p-card glass"><div class="p-two">${['f', 'm'].map((g) => `<button data-act="pick:${g}" id="p-${g}">${face(g)}<b>${g === 'f' ? 'Woman' : 'Man'}</b></button>`).join('')}</div><label>Name<input id="p-name" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" value="${PN.f}"></label><button class="btn" data-act="choose">Start the season</button></div>`; pickSet(app.pick, 1); }
  function hideQuiet() { if (open) { open = null; $('sheet').classList.remove('open'); $('sheet').setAttribute('aria-hidden', 'true'); app.held = false; } }
  function pickSet(g, q) { const inp = $('p-name'), own = inp.value && inp.value !== PN.f && inp.value !== PN.m; app.pick = g; if (!own) inp.value = PN[g]; for (const k of ['f', 'm']) $('p-' + k).classList.toggle('on', k === g); if (!q) sfx.tap(); }

  /* ---------- the shift ---------- */
  const spots = Array.from({ length: 8 }, (_, i) => { const b = document.createElement('button'); b.className = 'spot'; b.dataset.act = 'spot:' + i; b.style.display = 'none'; $('fx').append(b); return { el: b, k: '' }; });
  const HOW = { waiter: 'Tap a table: take the order, bring the food, collect the bill.', cook: 'Tap to put fish on. Take it off when the ring turns gold.', bikes: 'Tap a guest to hand out a bike, then check it when it comes back.' };
  function shiftStart(sh) { const J = JOBS[sh.job]; memo.delete('shift'); $('shift').hidden = false; $('shift').innerHTML = `<div class="row"><div style="flex:1"><b>${J.name}</b><small id="sh-t"></small></div><div class="sc"><b id="sh-n">0</b><small>served</small></div><div class="sc"><b id="sh-l">0</b><small>lost</small></div>${J.tip ? '<div class="sc"><b id="sh-m">€0</b><small>tips</small></div>' : ''}<button class="ib" data-act="endshift" aria-label="Leave the shift">${icon('close')}</button></div><div class="sbar"><i id="sh-b"></i></div>`; for (const k of ['sh-t', 'sh-n', 'sh-l', 'sh-m', 'b-se']) memo.delete(k); toast(HOW[sh.job]); }
  function shiftFrame(eng, sh) {
    text('sh-n', String(sh.served)); text('sh-l', String(sh.lost)); if ($('sh-m')) text('sh-m', eur(sh.tips)); text('sh-t', `${G().hour < 10 ? '0' : ''}${Math.floor(G().hour % 24)}:00, energy ${pct(sh.energy)}${sh.tired ? ', exhausted' : ''}`); $('sh-b').style.transform = `scaleX(${(sh.left / sh.o.len).toFixed(3)})`;
    for (let i = 0; i < 8; i++) { const sp = sh.spots[i], S = spots[i], st = sp && sh.step(sp), on = st && st.icon; if (on) eng.projectAt(sp.p.x, (sp.p.y || 0.5) + (sh.job === 'cook' ? 1.15 : 1.25), sp.p.z, P); const vis = !!(on && P.on); if (S.v !== vis) { S.v = vis; S.el.style.display = vis ? '' : 'none'; } if (!vis) continue;
      const u = sp.t / sp.T, q = sh.queue.indexOf(i), c = 'spot ' + (st.tap ? (u > 0.65 ? 'hot' : 'ask') : 'wait') + (st.sharp ? ' gold' : '') + (q >= 0 ? ' q' : ''), ring = Math.round((st.tap ? 1 - u : u) * 40) / 40, k = c + st.icon + q + ring; if (S.k !== k) { if (S.c !== c + st.icon + q) { S.c = c + st.icon + q; S.el.className = c; S.el.innerHTML = `<span>${icon(st.icon)}</span><i><svg viewBox="0 0 54 54"><circle cx="27" cy="27" r="24.500" pathLength="100"/></svg></i>${q >= 0 ? `<em>${q + 1}</em>` : ''}`; } S.el.querySelector('circle').setAttribute('stroke-dasharray', `${ring * 100} 100`); S.k = k; }
      S.el.style.transform = `translate3d(${P.x.toFixed(1)}px,${P.y.toFixed(1)}px,0)`; S.x = P.x; S.y = P.y; }
  }
  function spotPop(i, t, c = '') { const S = spots[i], d = pops[pi++ % pops.length]; d.innerHTML = `<b class="${c}">${t}</b>`; d.style.opacity = 1; d.style.transform = `translate3d(${(S.x || 0) - 18}px,${(S.y || 0) - 46}px,0)`; }
  function shiftDone(sh, r, pay) {
    $('shift').hidden = true; for (const S of spots) { S.v = false; S.el.style.display = 'none'; } for (const d of pops) d.style.opacity = 0; if (!pay) return; const g = G(), q = r.quality, J = JOBS[sh.job];
    modal(`<h2>${q > 0.85 ? 'What a shift' : q > 0.6 ? 'Good work' : 'A rough one'}</h2><p>${q > 0.85 ? 'The boss pours you a glass and says nothing. That is praise.' : q > 0.6 ? 'Sore feet, honest money.' : r.lost > r.served ? 'Too many guests left. Start with those whose ring is shortest.' : 'You got through it.'}</p><div class="sec">${kv('Pay', eur(pay.wage))}${J.tip ? kv('Tips', '+' + eur(pay.tips)) : ''}${kv(sh.job === 'cook' ? 'Plates out' : sh.job === 'bikes' ? 'Rentals finished' : 'Tables served', r.served)}${r.lost ? kv('Lost', r.lost, 'neg') : ''}${kv('Energy spent', '−' + Math.round(pay.energy), g.s.me.energy < 34 ? 'neg' : '')}${kv('Energy left', pct(g.s.me.energy), g.s.me.energy < 34 ? 'neg' : '')}</div>${pay.up ? `<p><b>${J.name}: ${RANK[pay.up - 1].toLowerCase()}.</b> Better pay and more patience from guests.</p>` : ''}<button class="btn" data-act="closemodal">Go home</button>`); if (q > 0.6) sfx.goal();
  }
  function paid(d) { const J = JOBS[d.job]; if (app.speed < 4) toast(`${J.name}: ${eur(d.wage)}${d.tips ? ` and ${eur(d.tips)} tips` : ''}`, 'good'); }

  /* ---------- meet people ---------- */
  const NAMES = ['Anna', 'Jonas', 'Claire', 'Marco', 'Sofie', 'Erik', 'Nina', 'Tom', 'Giulia', 'Peter', 'Emma', 'Lukas', 'Zoé', 'Ivan', 'Katja', 'Hugo', 'Maja', 'Oliver', 'Lea', 'Matej'], FROM = ['Vienna', 'Munich', 'Ljubljana', 'Lyon', 'Milan', 'Zagreb', 'Prague', 'Bergen', 'Ghent', 'Leeds', 'Kraków', 'Graz'];
  const STAFF = { waiter: ['Toni', 'Waiter. Twelve tables, two hands.'], waiter2: ['Petra', 'Waitress. Knows every order by heart.'], cook: ['Ante', 'Grill cook. Thirty summers by the fire.'], mech: ['Iva', 'Mechanic. Every bike leaves with good brakes.'], smith: ['Stipe', 'Craftsman. Mends what the sea breaks.'], clerk: ['Marija', 'Runs the village shop.'], old: ['Nono Frane', 'Watches the sea and always knows the weather.'] };
  function who(k) {
    const el = $('who'); if (!k) { el.hidden = true; return; } let n, t; if (STAFF[k]) [n, t] = STAFF[k]; else { const c = k[0], i = +k.slice(1) || 0; const CAT = [['Mica', 'Harbour cat. Knows when the fish comes in.'], ['Bepo', 'Harbour cat. Sleeps through every storm.'], ['Luce', 'Harbour cat. Owns three houses, pays for none.'], ['Šime', 'Harbour cat. Friends with the cook.']]; if (c === 'c') { [n, t] = CAT[i % 4]; el.innerHTML = `<div><b>${n}</b><small>${t}</small></div><button class="ib" data-act="unwho" aria-label="Back to the bay">${icon('close')}</button>`; el.hidden = false; return; } n = NAMES[(i * 7 + c.charCodeAt(0)) % NAMES.length]; const f = FROM[(i * 5 + 3) % FROM.length]; t = { w: `On holiday from ${f}`, s: `From ${f}. Hungry after a day at sea`, b: `From ${f}. Not moving until sunset`, r: `From ${f}. Off to the lakes by bike`, g: `Just stepped ashore, from ${f}`, q: `From ${f}. The water is perfect`, k: 'Local kid. Jumps until dark' }[c] || 'In the bay today'; }
    el.innerHTML = `<div><b>${n}</b><small>${t}</small></div><button class="ib" data-act="unwho" aria-label="Back to the bay">${icon('close')}</button>`; el.hidden = false;
  }

  return {
    pickScreen, pickSet, shiftStart, shiftFrame, shiftDone, spotPop, paid, who, benchResult, show, hide, refresh, hud, toast, modal, closeModal, winter, year, over, needle, speed, pinState, placePins, income, flushPops, get open() { return open; }, get modalOpen() { return !$('modal').hidden; },
    title(has) { $('title').classList.remove('boot'); $('t-act').innerHTML = has ? `<button class="btn" data-act="play">Continue <small>${has}</small></button><button class="btn alt" data-act="restart">New game</button>` : '<button class="btn" data-act="play:new">Open the bay</button>'; },
    enter() { $('title').classList.add('gone'); setTimeout(() => { $('title').hidden = true; }, 520); for (const i of ['hud', 'low', 'dock', 'pins']) $(i).hidden = false; },
    bar(v) { $('t-bar').style.transform = `scaleX(${v})`; }
  };
}
