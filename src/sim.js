/* SeaPalace – simulation core. Pure logic, no DOM, no Three.js, so it can be
   balanced headlessly (tools/balance.mjs). Runs in fixed ticks: the result never
   depends on frame rate. */

import { L, fresh as freshStory, nextScene, apply, trust, chat, OWNER, CAST, FOLK } from './story.js';
import { dailyEvent, eventNow } from './dogodki.js';

export const TICKS = 40;            // ticks per in-game day
export const DAYS_PER_MONTH = 10;
/* the great storm: end of September, the evening before the last catamaran. Saves that already stood close to the old date (day 54) keep it for this year. */
export const GALE = 48, BOAT_SEASON = 50;   // the catamaran calls at the bay from 1 May to the end of September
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
  jugo: { name: 'Jugo', kts: 24, from: 'SE', deg: 135, text: 'Warm wind and heavy swell. Fewer guests, the ferry to Sobrica runs a day late.' },
  bura: { name: 'Bura', kts: 48, from: 'NE', deg: 45, text: 'Violent dry gusts. No ferry in Sobrica, unsecured property gets damaged.' },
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
  },
  bakery: {
    name: 'Bakery & Grocery', price: 0, upkeep: [44, 66, 98, 142, 200],
    upgrade: [1900, 4800, 10500, 21000], loaves: [30, 44, 62, 86, 116], spend: [7, 8, 9, 10, 12]
  },
  apartments: {
    name: 'Stone Apartments', price: 0, upkeep: [40, 66, 104, 156, 230],
    upgrade: [3200, 7800, 16500, 32000], rooms: [3, 5, 8, 12, 18], rate: [58, 64, 72, 82, 96]
  },
  boats: {
    name: L('Boats and moorings', 'Čolni in privezi', 'Brodi i vezovi'), price: 0, upkeep: [46, 70, 104, 150, 210],
    upgrade: [2400, 6000, 13000, 26000], fleet: [3, 5, 7, 10, 14], rate: [48, 54, 61, 69, 78], berths: [4, 6, 9, 13, 18], fee: [28, 32, 38, 46, 56]
  }
};
/* ---- the player: a person with a job first, an owner much later ---- */
export const JOBS = {
  waiter: { name: 'Waiter', at: 'konoba', place: 'Local Konoba', from: 17.5, to: 23, pay: 40, tip: 32, e: 33, text: 'Take orders, carry plates, bring the bill. Fair pay, and the tips are yours.' },
  cook: { name: 'Grill cook', at: 'konoba', place: 'Local Konoba', from: 17.5, to: 23, pay: 56, tip: 9, e: 38, text: 'Fish on the grill, off at the right moment. The best wage and the hottest place.' },
  baker: { name: L('Baker', 'Delo v pekarni', 'Posal u pekari'), at: 'bakery', place: L('Marija’s bakery', 'Marijina pekarna', 'Marijina pekara'), from: 6, to: 10.5, pay: 46, tip: 8, e: 31, text: L('Bread, burek and croissants, out of the oven at the right moment. The afternoon and the evening are yours.', 'Kruh, burek in rogljički, iz peči ob pravem trenutku. Popoldne in večer sta tvoja.', 'Kruv, burek i kroasani, iz peći u pravi čas. Popodne i večer su tvoji.') },
  host: { name: L('Apartments', 'Apartmaji', 'Apartmani'), at: 'apartments', place: L('Kate’s apartments', 'Katini apartmaji', 'Katini apartmani'), from: 10, to: 15.5, pay: 45, tip: 18, e: 30, text: L('Keys, suitcases, fresh sheets. A smile at the door is worth more than a new sofa. Evenings are free.', 'Ključi, kovčki, sveže rjuhe. Nasmeh na vratih velja več kot nov kavč. Večeri so prosti.', 'Ključi, koferi, čisti lancuni. Osmih na vratima vridi više od novoga kauča. Večeri su slobodne.') },
  bikes: { name: 'Bike hand', at: 'bikes', place: 'Rent-a-Bike', from: 8, to: 17.5, pay: 44, tip: 14, e: 29, text: 'Hand out bikes and helmets, check what comes back. Evenings are free.' },
  dock: { name: L('Dockhand', 'Delo na privezih', 'Mornar na vezu'), at: 'boats', place: L('Moorings', 'Privezi', 'Vezovi'), from: 13.5, to: 19.5, pay: 42, tip: 26, e: 30, text: L('Catch the ropes, tie the yachts, smile at captains who cannot park. Evenings are free.', 'Ujemi vrvi, priveži jahte, nasmehni se kapitanom, ki ne znajo parkirati. Večeri so prosti.', 'Uvati cimu, veži jahtu, nasmij se kapetanu šta ne zna parkirat. Večeri su slobodne.') },
  shop: { name: 'Shop assistant', at: 'bakery', place: 'Village shop', from: 8, to: 14, pay: 34, tip: 0, e: 12, winter: 1, text: 'Shelves, till and deliveries. Low pay, four days in seven, but it is warm.' },
  fisher: { name: L('Fisherman', 'Ribolov', 'Ribar'), at: 'boats', place: L('On Tonči’s boat', 'Na Tončijevi barki', 'Na Tončijevon leutu'), from: 6, to: 11.5, pay: 18, tip: 30, e: 31, all: 1, text: L('Out before the sun. Sardines, mackerel and octopus in summer, squid and bream in winter. The catch is yours to sell.', 'Na morje pred soncem. Poleti srdele, skuše in hobotnice, pozimi lignji in orade. Ulov prodaš po svoje.', 'Na more prin sunca. Liti srdela, skuša i hobotnica, zimi lignja i orada. Ulov prodaješ kome oćeš.') }
};
/* what swims when: weight by month from May to April, value of one crate portion */
export const FISH = {
  srdela: { name: L('Sardines', 'Srdele', 'Srdela'), v: 3, w: [0.6, 1, 1, 1, 0.8, 0.3, 0.05, 0, 0, 0, 0.1, 0.3], c: '#9fb6c4' },
  skusa: { name: L('Mackerel', 'Skuše', 'Skuša'), v: 4, w: [0.3, 0.6, 0.8, 0.7, 0.6, 0.3, 0.05, 0, 0, 0, 0.05, 0.2], c: '#5f8fa3' },
  hobotnica: { name: L('Octopus', 'Hobotnice', 'Hobotnica'), v: 9, w: [0.3, 0.28, 0.24, 0.22, 0.3, 0.32, 0.2, 0.1, 0.1, 0.12, 0.22, 0.34], c: '#b8697a' },
  orada: { name: L('Sea bream', 'Orade', 'Orada'), v: 6, w: [0.12, 0.08, 0.08, 0.08, 0.22, 0.5, 0.6, 0.55, 0.5, 0.4, 0.3, 0.2], c: '#c9b36a' },
  lignja: { name: L('Squid', 'Lignji', 'Lignja'), v: 5, w: [0, 0, 0, 0, 0.1, 0.5, 1, 1, 1, 0.8, 0.5, 0.15], c: '#d9a7b5' },
  zubatac: { name: L('Dentex', 'Zobatci', 'Zubatac'), v: 12, w: [0.12, 0.06, 0.04, 0.05, 0.08, 0.1, 0.07, 0.04, 0.04, 0.05, 0.1, 0.14], c: '#d98a5c' }
};
export const FISH_IDS = Object.keys(FISH);
export const LEVELS = [0, 14, 40, 85, 150], RANK = ['Beginner', 'Handy', 'Skilled', 'Expert', 'Master'];
export const BUY = { bikes: { price: 2600, need: ['bikes'], lvl: 3 }, workshop: { price: 2200, need: ['bikes'], lvl: 2 }, konoba: { price: 8500, need: ['waiter', 'cook'], lvl: 4 }, bakery: { price: 4200, need: ['baker', 'shop'], lvl: 3 }, apartments: { price: 7600, need: ['host'], lvl: 3 }, boats: { price: 6400, need: ['dock', 'fisher'], lvl: 3 } };
export const LIVING = { summer: 20, winter: 28, pantry: 14 };   // winter: fresh food from the shop; with a full pantry only the room is paid
/* ---- the house in winter: firewood, a pantry and things that break. Prepared in September it is an adventure, unprepared it is dangerous. */
export const HOUSE = { burn: [0, 0, 0, 0, 0, 0, 1, 1, 2, 2, 1, 1], wood: { pre: 4, win: 7 }, food: { pre: 7, win: 11 }, maxWood: 100, maxFood: 45, from: 40, seal: 60, pay: 0 };
export const FAULTS = {
  roof: { name: L('The roof leaks', 'Streha pušča', 'Krov propušta'), text: L('Damp walls. One more log every night.', 'Vlažne stene. Vsako noč zgori eno poleno več.', 'Vlažni miri. Svaku noć gori jedna cipanica više.'), fix: 95, mat: 25, e: 30 },
  stove: { name: L('The stove is cracked', 'Peč je počila', 'Peć je pukla'), text: L('No fire, no warm night.', 'Brez ognja ni tople noči.', 'Bez vatre nema tople noći.'), fix: 80, mat: 15, e: 24 },
  pipe: { name: L('A frozen pipe', 'Zamrznjena cev', 'Smrznuta cijev'), text: L('You buy water by the bottle, €6 a day.', 'Vodo kupuješ po steklenicah, 6 € na dan.', 'Vodu kupuješ na boce, 6 € na dan.'), fix: 70, mat: 15, e: 20 },
  shutter: { name: L('A torn shutter', 'Odtrgana polkna', 'Išćupana škura'), text: L('The next storm comes straight into the pantry.', 'Naslednja nevihta pride naravnost v shrambo.', 'Iduća nevera ulazi ravno u smočnicu.'), fix: 60, mat: 12, e: 18 }
};
const TROUBLE = { 67: ['Winter boots and a decent coat', 65], 101: ['Dentist on the mainland', 110], 112: ['Bus pass and paperwork for the season', 40] };
export const BIZ_IDS = ['workshop', 'bikes', 'bakery', 'konoba', 'apartments', 'boats'];
/* who comes to the bay: share of arrivals, what one spends, how often each kind walks in */
export const TIERS = {
  hiker: { name: L('Hikers and campers', 'Pohodniki in kampisti', 'Planinari i kampisti'), share: 0.46, k: 0.72, w: { bikes: 0.6, konoba: 0.2, boats: 0.08, bakery: 0.5, apartments: 0.15 }, c: '#8fb573', text: L('By bus, with a tent. Many, but careful with money.', 'Z avtobusom in šotorom. Veliko jih je, a pazijo na denar.', 'Autobuson i s tendon. Ima ih puno, ma pazu na šolde.') },
  car: { name: L('Car and motorbike guests', 'Gostje z avti in motorji', 'Gosti s autima i motorima'), share: 0.34, k: 1.04, w: { bikes: 0.34, konoba: 0.45, boats: 0.5, bakery: 0.4, apartments: 0.7 }, c: '#f0b44c', text: L('Stay for a week, eat out, rent boats.', 'Ostanejo teden dni, jedo zunaj, najamejo čoln.', 'Ostanu šetemanu, jidu vanka, uzmu brod.') },
  sail: { name: L('Sailors', 'Jadralci', 'Jedriličari'), share: 0.2, k: 1.28, w: { bikes: 0.06, konoba: 0.35, boats: 0.42, bakery: 0.35, apartments: 0.15 }, c: '#4fd3c0', text: L('Arrive in the afternoon, tie up, and want dinner.', 'Pridejo popoldne, se privežejo in želijo večerjo.', 'Dođu popodne, vežu se i oće večeru.') }
};
export const VIP_WANT = {
  fish: { t: L('Two fine fish straight from the boat', 'Dve lepi ribi naravnost z barke', 'Dvi lipe ribe ravno s broda'), how: L('Bream, dentex or octopus from your crates', 'Orada, zobatec ali hobotnica iz tvojih kašet', 'Orada, zubatac oli hobotnica iz tvojih kašeta'), give: 1 },
  peka: { t: L('Octopus under the bell', 'Hobotnica izpod peke', 'Hobotnica ispod peke'), how: L('Bring Ante two octopus', 'Antetu prinesi dve hobotnici', 'Donesi Anti dvi hobotnice'), give: 1 },
  souv: { t: L('Something made by hand', 'Nekaj ročno narejenega', 'Nešto napravjeno na ruke'), how: L('Two wooden swallows', 'Dve leseni lastovki', 'Dvi drvene lastavice'), give: 1 },
  service: { t: L('Service with a smile', 'Postrežba z nasmehom', 'Posluga s osmijehon'), how: L('Work a shift by hand today, and do it well', 'Danes sam oddelaj izmeno, in to dobro', 'Odradi danas šihtu na ruke, i to dobro') },
  bikes: { t: L('Perfect bikes for the lakes', 'Brezhibna kolesa do jezer', 'Bičiklete ka nove za jezera'), how: L('Bikes in at least 70% shape', 'Kolesa v vsaj 70 % stanju', 'Bičiklete barenko 70 % ispravne') },
  berth: { t: L('A safe place for the tender', 'Varen privez za pomožni čoln', 'Siguran vez za tender'), how: L('Your boats and moorings above 70%', 'Tvoji čolni in privezi nad 70 %', 'Tvoji brodi i vezovi priko 70 %') },
  clean: { t: L('A tidy Riva', 'Urejena riva', 'Uredna riva'), how: L('Riva and piers above 80%', 'Riva in pomoli nad 80 %', 'Riva i mulovi priko 80 %') }
};
const YACHTS = ['Aurora', 'Bella Notte', 'Nordstern', 'Lady Vesna', 'Mistral', 'Octavia'];
export const PHASE2 = {};
export const PRICE = { ferryFee: 30, vanTrip: 90, food: { ferry: 6, van: 4 }, parts: { ferry: 15, van: 10 } };
export const HAND_WAGE = 45;
export const PREP = {
  bikes: { name: 'Stow the bikes', cost: 35, text: 'Protects the bike shop and fleet. No rentals while stowed.' },
  konoba: { name: 'Take in awnings and terrace', cost: 60, text: 'Protects the Konoba. Indoor tables only, 40% of seats.' },
  boats: { name: L('Haul out the rental boats', 'Izvleci čolne na suho', 'Izvuci brode na suvo'), cost: 70, text: L('Protects boats, engines and berths. No rentals, no moorings.', 'Zaščiti čolne, motorje in priveze. Ni najema in ne nočitev.', 'Čuva brode, motore i vezove. Nema najma ni vezova.') },
  riva: { name: 'Double the moorings, close shutters', cost: 45, text: 'Protects the Riva, piers and Workshop.' }
};

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const round = Math.round;

export const hourOf = (f) => (f < 0.86 ? 6 + (f / 0.86) * 17 : 23 + ((f - 0.86) / 0.14) * 7); // 6..30

export class Sim {
  constructor(save) {
    this.listeners = [];
    this.s = save || Sim.fresh();
    if (save && !save.me) { this.s.me = Sim.fresh(1).me; this.s.goal += CAREER; }   // saves from before 0.6 keep their businesses
    if (save && !save.story) { this.s.story = freshStory(); if (this.s.day > 0) this.s.story.seen.push('arrive', 'konoba1', 'bikes1', 'first'); } if (this.s.me.xp.fisher === undefined) this.s.me.xp.fisher = 0; if (this.s.me.xp.dock === undefined) this.s.me.xp.dock = 0; if (this.s.me.xp.host === undefined) this.s.me.xp.host = 0; this.s.biz.apartments = this.s.biz.apartments || { lvl: 0, cond: 90, price: 1, stars: 3.6 }; if (this.s.me.xp.baker === undefined) this.s.me.xp.baker = 0; this.s.biz.bakery = this.s.biz.bakery || { lvl: 0, cond: 90, price: 1 }; this.s.biz.boats = this.s.biz.boats || { lvl: 0, cond: 90, eng: 84, price: 1 }; if (this.s.vipLast === undefined) Object.assign(this.s, { vip: null, vipLast: this.s.day, sos: 0, moored: 0 }); this.s.fish = this.s.fish || {}; this.s.peka = this.s.peka || 0; { const f = freshStory(), o = this.s.story; for (const k in f) if (o[k] === undefined) o[k] = f[k]; for (const k in f.t) if (o.t[k] === undefined) o.t[k] = f.t[k]; }   // saves from before 0.7 step into the story
    if (save && this.s.tt === undefined) { const d = this.s.day % YEAR; if (d >= GALE - 3 && d <= 54) this.s.galeOld = this.s.day; } this.s.tt = 1;   // saves from before 1.1.1: the storm moved to the end of September
    if (!save) { this.rollTo(0); this.startDay(true); }
  }

  static fresh(seed = (Math.random() * 2 ** 31) | 0) {
    return {
      v: 1, seed: seed || 1, tick: 0, day: 0,
      cash: 280, rep: 3, food: 0, parts: 4,
      me: { g: null, name: '', energy: 90, will: 80, job: null, xp: { waiter: 0, cook: 0, bikes: 0, shop: 0, fisher: 0, dock: 0, baker: 0, host: 0 }, off: false, rest: true, friends: true, sick: 0, shifts: 0, played: 0, best: 0 },
      biz: {
        workshop: { lvl: 0, cond: 90 },
        bikes: { lvl: 0, cond: 92, fleet: 82, price: 1 },
        konoba: { lvl: 0, cond: 70, price: 1 },
        bakery: { lvl: 0, cond: 90, price: 1 },
        apartments: { lvl: 0, cond: 90, price: 1, stars: 3.6 },
        boats: { lvl: 0, cond: 90, eng: 84, price: 1 }
      },
      riva: 88,
      wx: [], guess: [],                       // actual weather per day, shown guess for day+2
      prep: { bikes: false, konoba: false, boats: false, riva: false },
      jobs: [], orders: [], van: 0, hand: false, loan: 0, loanUsed: false,
      today: null, hist: [], months: [], goal: 0, stats: { rentals: 0, guests: 0, repairs: 0, ferries: 0, vans: 0, prepared: 0, survived: 0, best: 0 },
      over: false, log: [], story: freshStory(), fish: {}, ord: null, peka: 0, vip: null, vipLast: -9, sos: 0, moored: 0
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

  /* ---- the player ---- */
  get limit() { return this.owner ? OVERDRAFT : -300; }
  get owner() { return BIZ_IDS.some((i) => this.s.biz[i].lvl > 0); }
  skill(j) { const x = this.s.me.xp[j] || 0; let l = 1; while (l < 5 && x >= LEVELS[l]) l++; return l; }
  topSkill() { return Math.max(...Object.keys(JOBS).map((j) => this.skill(j))); }
  living() { return this.summer ? LIVING.summer : (this.house.food > 0 ? LIVING.pantry : LIVING.winter) + (this.broken('pipe') ? 6 : 0); }
  /* ---- the house in winter ---- */
  get house() { const s = this.s; if (!s.house) s.house = s.day % YEAR >= 60 ? { wood: 25, food: 10, broke: [], cold: 0, seal: 0 } : { wood: 0, food: 0, broke: [], cold: 0, seal: 0 }; return s.house; }   // an older save that wakes up in winter gets a small stock
  get houseOpen() { return !this.summer || this.s.day % YEAR >= HOUSE.from; }
  broken(k) { return this.house.broke.some((b) => b.k === k); }
  burn(d = 0) { const m = Math.floor((this.s.day + d) / DAYS_PER_MONTH) % 12, b = HOUSE.burn[m]; return b ? b + (this.broken('roof') ? 1 : 0) + (!d && this.wild ? 1 : 0) : 0; }
  woodNeed() { let n = 0; const d0 = this.s.day % YEAR; for (let d = Math.max(60, d0); d < YEAR; d++) n += HOUSE.burn[Math.floor(d / DAYS_PER_MONTH)]; return Math.min(HOUSE.maxWood, round(n * 1.15)); }
  woodDays() { let w = this.house.wood, n = 0; while (n < 60) { const b = Math.max(1, this.burn(n)); if (w < b) break; w -= b; n++; } return n; }
  stockPrice(k) { return HOUSE[k][this.summer ? 'pre' : 'win']; }
  stock(k, n) {
    const h = this.house, c = this.stockPrice(k), room = (k === 'wood' ? HOUSE.maxWood : HOUSE.maxFood) - h[k]; if (!this.houseOpen) return this.no(L('Stipe starts cutting in September.', 'Stipe začne sekati septembra.', 'Stipe počinje ciplat u devetom misecu.'));
    if (!this.summer && this.wild) return this.no(L('Nothing is delivered in this wind.', 'V tem vetru nihče ne dostavlja.', 'Po ovon vitru niko ne dostavja.')); n = Math.min(n, room); if (n < 1) return this.no(L('There is no more room.', 'Ni več prostora.', 'Nema više mista.')); if (this.s.cash < n * c) return this.no(L('Not enough money.', 'Premalo denarja.', 'Nema dosta šoldi.'));
    h[k] += n; this.pay(n * c, 'house'); return this.done('build');
  }
  /* by hand, once a day: driftwood after a storm, fallen branches otherwise */
  gather() {
    const s = this.s, m = s.me, h = this.house; if (!this.houseOpen) return this.no(L('Too early for firewood.', 'Za drva je še prezgodaj.', 'Još je rano za drva.')); if (s.today.gath) return this.no(L('Enough for today.', 'Za danes je dovolj.', 'Dosta za danas.')); if (this.wild) return this.no(L('Not in this wind.', 'Ne v tem vetru.', 'Ne po ovon vitru.')); if (m.sick || m.energy < 28) return this.no(L('You are too tired.', 'Premalo moči.', 'Nemaš snage.')); if (h.wood >= HOUSE.maxWood) return this.no(L('There is no more room.', 'Ni več prostora.', 'Nema više mista.'));
    const drift = s.blew === s.day - 1, n = drift ? 6 : 3; s.today.gath = 1; m.energy -= 16; h.wood = Math.min(HOUSE.maxWood, h.wood + n); return this.done('hammer', `${drift ? L('Driftwood after the storm', 'Naplavljen les po nevihti', 'Drva šta ih je more izbacilo') : L('Branches from the forest', 'Veje iz gozda', 'Grane iz šume')}: +${n}`);
  }
  sealHouse() { const h = this.house, m = this.s.me, y = this.year; if (h.seal === y) return this.no(L('Already done.', 'Že narejeno.', 'Već je učinjeno.')); if (!this.houseOpen) return this.no(''); if (this.s.cash < HOUSE.seal) return this.no(L('Not enough money.', 'Premalo denarja.', 'Nema dosta šoldi.')); if (m.energy < 30) return this.no(L('You are too tired.', 'Premalo moči.', 'Nemaš snage.')); h.seal = y; m.energy -= 20; this.pay(HOUSE.seal, 'house'); return this.done('hammer', L('Roof, stove and shutters checked', 'Streha, peč in polkna pregledani', 'Krov, peć i škure pregledani')); }
  faultCost(b) { return round(FAULTS[b.k].fix * (this.s.day - b.d >= 4 ? 1.5 : 1)); }
  mend(k, self) {
    const h = this.house, b = h.broke.find((q) => q.k === k), F = FAULTS[k], m = this.s.me; if (!b) return this.no(''); if (this.wild && k !== 'stove') return this.no(L('Not in this wind.', 'Ne v tem vetru.', 'Ne po ovon vitru.')); const c = self ? F.mat : this.faultCost(b);
    if (this.s.cash < c) return this.no(L('Not enough money.', 'Premalo denarja.', 'Nema dosta šoldi.')); if (self && (m.sick || m.energy < F.e + 6)) return this.no(L('You are too tired.', 'Premalo moči.', 'Nemaš snage.')); this.pay(c, 'house'); if (self) { m.energy -= F.e; m.will = clamp(m.will + 5, 0, 100); } else this.trust('stipe', 1); h.broke = h.broke.filter((q) => q !== b); return this.done('hammer', L('Fixed', 'Popravljeno', 'Popravjeno'));
  }
  houseNight() {
    const s = this.s, h = this.house, m = s.me; if (this.wild) s.blew = s.day; if (this.summer) return;
    const storm = this.weather === 'storm'; if (storm && this.broken('shutter') && h.food) { const n = Math.min(5, h.food); h.food -= n; this.note(L('Rain through the torn shutter spoiled part of the pantry.', 'Dež je skozi odtrgana polkna uničil del zalog.', 'Kiša je kroz škuru uništila dija smočnice.'), 'bad'); }
    if (h.food > 0) h.food--; else if (storm) { m.energy = clamp(m.energy - 14, 0, 100); m.will = clamp(m.will - 5, 0, 100); this.note(L('The shop is shut and the pantry is empty. You go to bed on an empty stomach.', 'Trgovina je zaprta, shramba prazna. Spat greš s praznim želodcem.', 'Butiga je zatvorena, smočnica prazna. Ideš leć praznoga štumika.'), 'bad'); }
    const b = this.burn(), warm = !this.broken('stove') && h.wood >= b; if (warm) { h.wood -= b; h.cold = 0; } else {
      h.cold++; m.energy = clamp(m.energy - 18, 0, 100); m.will = clamp(m.will - 4, 0, 100); if (h.cold === 1) this.note(this.broken('stove') ? L('The stove is dead. You can see your breath.', 'Peč ne gori. Vidiš svojo sapo.', 'Peć ne gori. Vidiš svoj dah.') : L('The firewood is gone. You sleep in your coat.', 'Drv je zmanjkalo. Spiš v plašču.', 'Nestalo je drva. Spavaš u kaputu.'), 'bad');
      if (h.cold >= 2 && !m.sick && this.rnd() < 0.3) { m.sick = 4; this.pay(60, 'doctor'); this.note(L('The cold got into your chest. Four days in bed, €60 for the doctor.', 'Mraz ti je legel na pljuča. Štiri dni v postelji, 60 € za zdravnika.', 'Zima ti je sila na prsa. Četiri dana u posteji, 60 € za likara.'), 'bad'); } }
    if (s.day % YEAR < 114 && h.broke.length < 2 && this.rnd() < (storm ? 0.42 : this.weather === 'bura' ? 0.17 : 0.035) * (h.seal === this.year ? 0.45 : 1)) { const free = Object.keys(FAULTS).filter((k) => !this.broken(k)), k = free[Math.floor(this.rnd() * free.length)]; h.broke.push({ k, d: s.day + 1 }); this.note(`${FAULTS[k].name}.`, 'bad'); this.emit('fault', { k }); }
  }
  heat() { return (this.month === 2 || this.month === 3) && this.weather === 'sunny' ? 1.2 : 1; }
  /* why there is no work today: '' or a reason; shutFor: season, rota, storm or bura */
  shut(j, d = 0) { const k = this.shutFor(j, d); return k ? { season: JOBS[j].winter ? 'Needs you from November' : 'Closed until May', rota: 'Not on the rota today', sea: L('Nobody goes out in this wind', 'V tem vetru nihče ne gre na morje', 'Po ovon vitru niko ne gre na more'), storm: 'Closed in the storm', bura: 'No rentals in Bura' }[k] : ''; }
  /* ---- people and story ---- */
  get story() { return this.s.story; }
  scene() { return nextScene(this) || eventNow(this); }
  seen(id) { const st = this.s.story; if (id.startsWith('ev_')) { st.ev = st.ev || {}; st.ev[id.slice(3)] = this.s.day; this.s.today.ev = null; return; } if (!st.seen.includes(id)) st.seen.push(id); st.last = this.s.day; }
  fx(o) { apply(this, o); this.emit('change'); }
  trust(k, n) { trust(this, k, n); }
  chat(k) { const r = chat(this, k); if (r.first) this.checkGoal(); return r; }
  /* ---- guests: three kinds, each with its own purse ---- */
  tier(k, n, v) { const t = this.s.today; t.tiers = t.tiers || {}; const q = (t.tiers[k] = t.tiers[k] || [0, 0]); q[0] += n; q[1] += v; }
  sell(id, n, extra = 0) { const ks = Object.keys(TIERS), W = ks.map((k) => TIERS[k].w[id] * (k === 'sail' ? 1 + (this.s.moored || 0) * 0.05 : 1)), sum = W.reduce((a, b) => a + b, 0), mean = ks.reduce((a, k, i) => a + W[i] * TIERS[k].k, 0) / sum; let r = this.rnd() * sum, i = 0; while (i < 2 && (r -= W[i]) >= 0) i++; const v = round((n + extra) * this.ticket(id) * TIERS[ks[i]].k / (0.5 * mean + 0.5)); this.tier(ks[i], n, v); return v; }
  crowd() { const n = 190 * DEMAND[this.month] * ({ sunny: 1, jugo: 0.75, bura: 0.4, storm: 0.15 })[this.weather] * (0.5 + this.s.rep * 0.1), o = {}; for (const k in TIERS) o[k] = round(n * TIERS[k].share * (k === 'sail' && this.owned('boats') ? 1.25 : 1)); return o; }
  /* ---- VIP: announced a day ahead, three wishes, judged at midnight ---- */
  callVip() {
    const s = this.s; if (s.vip || !this.summer || s.day < 9 || DEMAND[this.month] < 0.45 || s.wx[1].k !== 'sunny' || s.day - s.vipLast < 6 || Math.floor((s.day + 1) / DAYS_PER_MONTH) % 12 > 5 || this.rnd() > 0.38) return;
    const pool = ['fish', 'peka', 'service']; if (s.story.souv >= 2) pool.push('souv', 'souv'); for (const [k, id] of [['bikes', 'bikes'], ['berth', 'boats']]) if (this.owned(id)) pool.push(k, k); if (this.owner) pool.push('clean'); const want = []; while (want.length < 3 && pool.length) { const k = pool.splice(Math.floor(this.rnd() * pool.length), 1)[0]; if (!want.includes(k)) want.push(k); }
    s.vip = { day: s.day + 1, yacht: YACHTS[Math.floor(this.rnd() * YACHTS.length)], want, got: {} }; this.note(`${L('Tomorrow the superyacht', 'Jutri pride superjahta', 'Sutra dolazi superjahta')} ${s.vip.yacht}. ${L('See what they wish for.', 'Poglej, kaj si želijo.', 'Vidi šta želu.')}`, 'good'); this.emit('vip');
  }
  get vipHere() { return !!this.s.vip && this.s.vip.day === this.s.day; }
  vipFish() { return ['zubatac', 'orada', 'hobotnica'].reduce((a, k) => a + (this.s.fish[k] || 0), 0); }
  vipOk(k) { const s = this.s, v = s.vip; if (!v) return false; if (VIP_WANT[k].give) return !!v.got[k]; return k === 'service' ? this.vipHere && (s.today.q || 0) >= 0.65 : k === 'bikes' ? s.biz.bikes.fleet >= 70 : k === 'berth' ? s.biz.boats.eng >= 70 && s.biz.boats.cond >= 70 : s.riva >= 80; }
  vipCan(k) { return k === 'fish' ? this.vipFish() >= 2 : k === 'peka' ? (this.s.fish.hobotnica || 0) >= 2 || (this.owned('konoba') && this.s.peka >= 4) : this.s.story.souv >= 2; }
  vipGive(k) { const s = this.s, v = s.vip; if (!v || v.got[k] || !this.vipCan(k)) return this.no(L('You do not have it yet.', 'Tega še nimaš.', 'To još nemaš.')); if (k === 'souv') s.story.souv -= 2; else if (k === 'peka' && (s.fish.hobotnica || 0) < 2) s.peka -= 4; else { let n = 2; for (const q of k === 'peka' ? ['hobotnica'] : ['orada', 'zubatac', 'hobotnica']) while (n && s.fish[q] > 0) { s.fish[q]--; n--; } } v.got[k] = 1; return this.done('coin', L('Set aside for the guests', 'Pripravljeno za goste', 'Ostavjeno za goste')); }
  vipLeave() { const s = this.s, v = s.vip, ok = v.want.filter((k) => this.vipOk(k)), n = ok.length, own = this.owner ? 1.7 : 1, tip = round([0, 60, 160, 420][n] * own), rep = [this.owner ? -0.25 : 0, this.owner ? -0.05 : 0, 0.15, 0.35][n]; s.vip = null; s.vipLast = s.day; if (tip) { this.earn(tip, 'vip'); this.tier('vip', 6, tip); } s.rep = clamp(s.rep + rep, 1, 5); if (n === 3) { s.stats.vips = (s.stats.vips || 0) + 1; for (const k of FOLK) this.trust(k, 2); } if (!n && !this.owner) return this.note(`${v.yacht} ${L('has sailed on.', 'je odplula naprej.', 'je otišla dalje.')}`); this.emit('vipdone', { yacht: v.yacht, want: v.want, ok, tip, rep }); }
  /* ---- trouble at sea ---- */
  coastGuard(late) { const s = this.s; if (!s.sos) return this.no(''); s.sos = 0; if (this.owned('boats')) { this.pay(140, 'rescue'); s.rep = clamp(s.rep - (late ? 0.12 : 0.05), 1, 5); } this.note(this.owned('boats') ? L('The coast guard brought them in and sent the bill: €140.', 'Obalna straža jih je pripeljala in poslala račun: 140 €.', 'Obalna straža ji je dovela i poslala račun: 140 €.') : L('The coast guard brought them in.', 'Obalna straža jih je pripeljala.', 'Obalna straža ji je dovela.'), 'warn'); return this.done('tap'); }
  finishRescue(r) { const s = this.s, m = s.me, q = r.quality, tip = round(40 + 90 * q); s.sos = 0; m.energy = clamp(m.energy - r.energy, 0, 100); m.will = clamp(m.will + 6 + q * 6, 0, 100); m.played++; m.xp.fisher += 1; this.earn(tip, 'thanks'); s.rep = clamp(s.rep + (q > 0.45 ? 0.12 : 0), 1, 5); for (const k of FOLK) this.trust(k, 1 + q * 2); this.trust('tonci', 3); s.stats.rescues = (s.stats.rescues || 0) + 1; this.checkGoal(); return { tip, energy: r.energy }; }
  /* ---- fishing: the catch is real, goes into crates and is sold by hand ---- */
  get boat() { return !!this.s.story.flags.boat; }
  units(j, res) { const wx = this.weather === 'jugo' ? 1.1 : 1; return Math.max(1, round((res ? res.served * 0.5 : 4.4 + this.skill('fisher') * 0.6) * (this.boat ? 1.35 : 1) * wx * (this.summer ? 1 : 0.62))); }
  avgFish() { let a = 0, b = 0; for (const k of FISH_IDS) { const w = FISH[k].w[this.month]; a += w * FISH[k].v; b += w; } return a / b; }
  haul(n, bias, list) { const got = {}, s = this.s; for (let i = 0; i < n; i++) { let k = null; if (list && list.length) k = list[Math.floor((i + 0.5) * list.length / n) % list.length]; else if (bias && i % 2 === 0) k = bias; else { const W = FISH_IDS.map((q) => FISH[q].w[this.month]); let r = this.rnd() * W.reduce((a, b) => a + b, 0), q = 0; while (q < W.length - 1 && (r -= W[q]) >= 0) q++; k = FISH_IDS[q]; } got[k] = (got[k] || 0) + 1; s.fish[k] = (s.fish[k] || 0) + 1; } return got; }
  get crates() { return FISH_IDS.reduce((a, k) => a + (this.s.fish[k] || 0), 0); }
  fishPrice(k, to) { return FISH[k].v * (to === 'ante' ? 1.5 : 1 + this.s.story.t.kate * 0.002) * (this.s.story.flags.coop ? 1.1 : 1); }
  worth() { return round(FISH_IDS.reduce((a, k) => a + (this.s.fish[k] || 0) * this.fishPrice(k), 0)); }
  newOrder() { const m = this.month, r = this.rnd(), k = r < 0.58 ? 'hobotnica' : r < 0.8 ? (m < 6 ? 'skusa' : 'lignja') : 'orada', n = 2 + Math.floor(this.rnd() * (this.summer ? 4 : 2)) + (k === 'hobotnica' ? 0 : 2); this.s.ord = { k, n, had: 0 }; }
  sellKate() { const v = this.worth(), s = this.s; if (!v) return this.no(L('The crates are empty.', 'Kašete so prazne.', 'Kašete su prazne.')); s.fish = {}; this.earn(v, 'fish'); this.trust('kate', 1); return this.done('coin', `Kate: +${v} €`); }
  deliver() { const o = this.s.ord, s = this.s; if (!o) return this.no(''); const n = Math.min(o.n - o.had, s.fish[o.k] || 0); if (!n) return this.no(L('You have none of these.', 'Teh nimaš.', 'Toga nemaš.')); s.fish[o.k] -= n; o.had += n; let v = round(n * this.fishPrice(o.k, 'ante')); const full = o.had >= o.n; if (full) v += 8; this.earn(v, 'fish'); this.trust('ante', full ? 3 : 1); if (full) s.stats.orders = (s.stats.orders || 0) + 1; return this.done('coin', `Ante: +${v} €`); }
  toKitchen() { const s = this.s, n = this.crates; if (!n || !this.owned('konoba')) return this.no(L('The crates are empty.', 'Kašete so prazne.', 'Kašete su prazne.')); const p = ((s.fish.hobotnica || 0) + (s.fish.zubatac || 0) + (s.fish.orada || 0)) * 3; s.food = Math.min(this.foodCap(), s.food + n * 2); s.peka += p; s.fish = {}; return this.done('build', p ? `${L('Portions of peka tonight', 'Porcij peke za nocoj', 'Porcija ispod peke za večeras')}: ${s.peka}` : L('The kitchen has fresh fish', 'V kuhinji je sveža riba', 'U kužini je friška riba')); }
  finishSea(r, bias) { const m = this.s.me, got = this.haul(this.units('fisher', r), bias); m.energy = clamp(m.energy - r.energy, 0, 100); m.will = clamp(m.will + 4, 0, 100); m.played++; m.xp.fisher += 1.2 + r.quality * 0.8; this.trust('tonci', 2); this.checkGoal(); return { got, energy: r.energy }; }
  /* errands and fishing on the 3D island: the island sends only a grade, the money is decided here. One paid errand a day. */
  errand(k, q) { const s = this.s, m = s.me, P = { kolo: 24, gostje: 32, ribe: 26, kruh: 22, taksi: 30 }[k]; if (!P || s.today.errand) return 0; q = clamp(+q || 0, 0, 1); s.today.errand = k; const pay = round(P * (0.4 + 0.6 * q)); this.earn(pay, 'errand'); m.energy = clamp(m.energy - 12, 0, 100); m.will = clamp(m.will + 2, 0, 100); m.xp.bikes += k === 'kolo' ? 0.4 : 0; this.trust({ kolo: 'iva', gostje: this.summer ? 'iva' : 'marija', ribe: 'ante', kruh: 'marija', taksi: 'ante' }[k], 1 + q); s.stats.errands = (s.stats.errands || 0) + 1; this.checkGoal(); this.emit('change'); return pay; }
  seaTrip(n, q, list) { const s = this.s, m = s.me; if (s.today.errand || !list.length) return null; s.today.errand = 'ribolov'; const got = this.haul(Math.max(1, round(clamp(n, 0, 20) * 0.6 * (this.boat ? 1.2 : 1))), null, list); m.energy = clamp(m.energy - 14, 0, 100); m.will = clamp(m.will + 4, 0, 100); m.xp.fisher += 0.5 + q * 0.4; this.trust('tonci', 1); this.checkGoal(); this.emit('change'); return got; }
  /* storm duty: every pair of hands on the Riva */
  get duty() { const h = this.hour; return this.wild && h >= 8.5 && h < 19 && !this.s.today.duty && !this.s.me.sick && this.s.me.energy > 12; }
  finishDuty(r) {
    const s = this.s, m = s.me, q = r.quality, st = s.story, great = this.weather === 'storm', pay = round((great ? 40 : 24) * (0.4 + q * 0.8)); s.today.duty = 1; s.today.held = q; st.duty++; m.energy = clamp(m.energy - r.energy, 0, 100); m.will = clamp(m.will + 4 + q * 6, 0, 100); m.played++;
    const t = round(1 + q * (great ? 7 : 3)); for (const k of FOLK) this.trust(k, t); this.earn(pay, 'thanks'); if (st.flags.final && !st.lamp) st.flags.lit = 1; this.checkGoal(); return { pay, trust: t, energy: r.energy, great };
  }
  /* winter craft: small swallows of olive wood for the summer stall */
  carve() { const s = this.s, m = s.me; if (this.summer) return this.no(L('Carving is winter work.', 'Rezbarjenje je zimsko delo.')); if (s.today.carved) return this.no(L('Enough for today.', 'Za danes je dovolj.')); if (m.energy < 25) return this.no(L('You are too tired.', 'Premalo moči.')); s.today.carved = 1; m.energy -= 12; s.story.souv += 2; m.will = clamp(m.will + 2, 0, 100); this.trust('stipe', 1); return this.done('hammer', L('Two wooden swallows more', 'Dve leseni lastovki več')); }

  shutFor(j, d = 0) {
    const J = JOBS[j], day = this.s.day + d, m = Math.floor(day / DAYS_PER_MONTH) % 12, k = (this.s.wx[d] || this.s.wx[0]).k;
    if (J.all) return k === 'sunny' || k === 'jugo' ? '' : 'sea'; if (J.winter ? m < 6 : m > 5) return 'season';
    if (J.winter && day % 7 > 3) return 'rota'; if (k === 'storm') return 'storm'; return j === 'bikes' && k === 'bura' ? 'bura' : '';
  }
  wage(j) { return round(JOBS[j].pay * (1 + 0.12 * (this.skill(j) - 1))); }
  tipsOf(j) { if (j === 'fisher') return this.units(j) * this.avgFish() / 0.75; return JOBS[j].tip * DEMAND[this.month] * ({ sunny: 1, jugo: 0.75, bura: 0.4, storm: 0 })[this.weather] * (0.85 + 0.1 * this.skill(j)); }
  get working() { const m = this.s.me; return !!m.job && !m.sick && !m.off && !this.s.today.worked && !this.shut(m.job); }
  get onShift() { const J = JOBS[this.s.me.job]; return this.working && this.hour >= J.from && this.hour < J.to; }
  takeJob(j) {
    const m = this.s.me; if (m.job === j) { m.job = null; return this.done('tap', 'You are free again'); }
    if (this.shutFor(j) === 'season') return this.no(this.shut(j) + '.'); m.job = j; m.off = false; this.note(`New job: ${JOBS[j].name.toLowerCase()} at the ${JOBS[j].place.replace('Local ', '')}.`, 'good');
    return this.done('build', `See you at ${String(Math.floor(JOBS[j].from)).padStart(2, '0')}:${JOBS[j].from % 1 ? '30' : '00'}`);
  }
  dayOff() { const m = this.s.me; if (this.s.today.worked) return this.no('Today is already behind you.'); m.off = !m.off; return this.done('tap', m.off ? 'A day by the sea' : 'Back to work'); }
  cheer(n, key) { const t = this.s.today; t.joy = t.joy || {}; if (t.joy[key]) return false; t.joy[key] = 1; const m = this.s.me; m.will = clamp(m.will + n, 0, 100); this.emit('change'); return true; }   // small joys, once a day each
  toggle(k) { this.s.me[k] = !this.s.me[k]; return this.done('tap'); }
  /* res: result of a shift the player worked by hand, otherwise a routine day */
  finishWork(res, list) {
    const s = this.s, m = s.me, j = m.job, J = JOBS[j]; if (!j || s.today.worked) return null; const low = m.will < 25 ? 0.8 : 1, was = this.skill(j);
    const fishing = j === 'fisher', base = (fishing && this.boat ? 0 : this.wage(j)) * (this.weather === 'bura' ? 0.6 : 1), got = fishing ? this.haul(this.units(j, res), null, list) : null, w = round(base * low * (res ? 0.75 + 0.4 * res.quality : 1)), t = fishing ? 0 : res ? res.tips : round(this.tipsOf(j) * 0.75 * low), e = res ? res.energy : J.e * this.heat();
    s.today.worked = 1; if (res) s.today.q = Math.max(s.today.q || 0, res.quality); m.shifts++; if (res) m.played++; m.energy = clamp(m.energy - e, 0, 100); if (res) m.will = clamp(m.will + (res.quality > 0.7 ? 3 : 0), 0, 100); m.xp[j] += res ? 1.2 + res.quality * 0.8 : 1; m.best = Math.max(m.best, w + t); { const k = { waiter: 'ante', cook: 'ante', bikes: 'iva', shop: 'marija', baker: 'marija', host: 'kate', fisher: 'tonci', dock: 'tonci' }[j]; this.trust(k, res ? 0.6 + res.quality * 0.9 : 0.6); }
    if (w) this.earn(w, 'work'); if (t) this.earn(t, 'tips'); const up = this.skill(j); if (up > was) this.note(`${J.name}: you are now ${RANK[up - 1].toLowerCase()}. The pay goes up.`, 'good');
    this.checkGoal(); this.emit('paid', { job: j, wage: w, tips: t, got, res, energy: e, up: up > was ? up : 0 }); return { wage: w, tips: t, got, energy: e, up: up > was ? up : 0 };
  }
  liveDay() { // food, room, sleep, spirits
    const s = this.s, m = s.me, worked = s.today.worked, cost = this.living() - (worked && JOBS[m.job] && JOBS[m.job].at === 'konoba' ? 6 : 0); this.pay(cost, 'living'); this.houseNight();
    let e = worked ? 29 : m.sick ? 34 : 46, w = this.summer ? (worked ? -1.6 : 7) : worked ? -3.2 : -2.4; if (this.wild) w -= 1.5;
    if (m.friends && m.will < 45 && !m.sick && !(this.weather === 'storm') && s.cash > 15) { w += this.summer ? 13 : 16; e -= 5; this.pay(10, 'friends'); if (!s.today.said) this.note('An evening with friends. You laugh for the first time in days.', 'good'); }
    m.energy = clamp(m.energy + e * (m.will < 25 ? 0.8 : 1), 0, 100); m.will = clamp(m.will + w, 0, 100);
    if (m.sick) { if (!--m.sick) this.note('You are back on your feet.', 'good'); } else if (worked && m.energy < 34 && this.rnd() < 0.45) { m.sick = 3; this.pay(40, 'doctor'); this.note('You worked yourself into a fever. Three days in bed, €40 for the doctor.', 'bad'); }
    const tr = TROUBLE[s.day % YEAR]; if (tr && !this.owner) { this.pay(tr[1], 'home'); this.note(`${tr[0]}: €${tr[1]}.`, 'warn'); }
    if (this.crates) { const v = round(this.worth() * 0.7); s.fish = {}; this.earn(v, 'fish'); if (v) this.note(`${L('Kate sold what was left in the crates', 'Kate je prodala, kar je ostalo v kašetah', 'Kate je prodala šta je ostalo u kašetama')}: ${v} €`); }
    if (this.summer && s.story.souv > 0) { const n = Math.min(Math.max(0, s.story.souv - (s.vip && s.vip.want.includes('souv') && !s.vip.got.souv ? 2 : 0)), Math.max(1, round(DEMAND[this.month] * 3 * (this.weather === 'sunny' ? 1 : 0.4)))); s.story.souv -= n; this.earn(n * 11, 'souv'); }
    if (m.job && !JOBS[m.job].winter && !JOBS[m.job].all && s.day % YEAR === 59) { m.job = null; } if (m.job && JOBS[m.job].winter && s.day % YEAR === 119) m.job = null;
  }

  /* ---- calendar ---- */
  get month() { return Math.floor(this.s.day / DAYS_PER_MONTH) % 12; }
  get summer() { return this.month < 6; }
  get year() { return Math.floor(this.s.day / YEAR) + 1; }
  get dom() { return (this.s.day % DAYS_PER_MONTH) + 1; }
  get hour() { return hourOf(this.s.tick / TICKS); }
  get weather() { return this.s.wx[0].k; }
  get gale() { const s = this.s, y = Math.floor(s.day / YEAR); return y * YEAR + (s.galeOld !== undefined && Math.floor(s.galeOld / YEAR) === y ? 54 : GALE); }
  get boatSeason() { return this.s.day % YEAR < BOAT_SEASON; }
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
      const gale = Math.floor(day / YEAR) * YEAR + (Math.floor(day / YEAR) === Math.floor((s.galeOld || -1) / YEAR) ? 54 : GALE);
      if (day === gale) { o[0] = o[1] = o[2] = 0; o[3] = 1; } else if (day === gale - 1) { o[0] = 1; o[1] = o[2] = o[3] = 0; }   // the great storm at the end of September, after a day of glassy sea
      else if (day < 5) { o[0] = 1; o[1] = o[2] = o[3] = 0; }
      else if (day === 7) { o[0] = o[1] = o[3] = 0; o[2] = 1; }       // first Bura: a gentle lesson
      else if (day < 24) { o[3] = 0; if (day < 14) o[2] = 0; }
      if (day === gale) { /* always */ } else if (prev === 'storm') { o[0] += o[3] + o[2]; o[3] = o[2] = 0; }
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
  cond(target) { return target === 'riva' ? this.s.riva : target === 'fleet' ? this.s.biz.bikes.fleet : target === 'engines' ? this.s.biz.boats.eng : this.s.biz[target].cond; }
  foodCap() { return 40 + this.lvl('konoba') * 60; }
  partsCap() { return 15 + this.lvl('workshop') * 15; }
  usableBikes() {
    const b = this.s.biz.bikes; if (!b.lvl) return 0;
    return round(BIZ.bikes.fleet[b.lvl - 1] * clamp((b.fleet - 8) / 47, 0, 1));
  }
  usableBoats() { const b = this.s.biz.boats; return b.lvl ? Math.max(0, round(BIZ.boats.fleet[b.lvl - 1] * clamp((b.eng - 8) / 47, 0, 1))) : 0; }
  berths() { const b = this.s.biz.boats; return b.lvl ? round(BIZ.boats.berths[b.lvl - 1] * (b.cond < 35 ? 0.3 : b.cond < 60 ? 0.7 : 1)) : 0; }
  /* a wind forecast fills the harbour: everyone looks for shelter */
  mooring() { const n = this.s.wx[1].k, w = { sunny: 1, jugo: 0.75, bura: 0.2, storm: 0 }[this.weather] * (n === 'bura' || n === 'storm' ? 0.5 : n === 'jugo' ? 1.25 : 1); return Math.min(this.berths(), round(26 * DEMAND[this.month] * w * (0.45 + 0.14 * this.s.rep) * this.priceDemand(this.s.biz.boats.price))); }
  fee() { const b = this.s.biz.boats; return round(BIZ.boats.fee[Math.max(0, b.lvl - 1)] * [0.8, 1, 1.3][b.price]); }
  seats() {
    const k = this.s.biz.konoba; if (!k.lvl) return 0;
    return round(BIZ.konoba.seats[k.lvl - 1] * (this.s.prep.konoba ? 0.4 : 1) * (k.cond < 35 ? 0 : k.cond < 60 ? 0.6 : 1));
  }
  efficiency() { return this.s.van > 0 ? (this.s.hand ? 0.85 : 0.5) : 1; }
  upkeepOf(id) { const b = this.s.biz[id]; return b.lvl ? round(BIZ[id].upkeep[b.lvl - 1] * (this.summer ? 1 : 0.75)) : 0; }
  upkeep() { return BIZ_IDS.reduce((a, id) => a + this.upkeepOf(id), 0) + (this.s.hand ? HAND_WAGE : 0) + (this.s.loan > 0 ? this.s.loanDay || 50 : 0) + this.living(); }
  priceDemand(p) { return p === 0 ? 1.25 : p === 1 ? 1 : 0.5 + 0.1 * this.s.rep; }
  demand(id, k = this.weather, m = this.month) {
    const s = this.s, b = s.biz[id]; if (!b.lvl) return 0;
    const wx = id === 'boats' ? { sunny: 1, jugo: 0.25, bura: 0, storm: 0 }[k] : id === 'bikes' ? { sunny: 1, jugo: 0.55, bura: 0.08, storm: 0 }[k] : id === 'apartments' ? { sunny: 1, jugo: 0.95, bura: 0.75, storm: 0.4 }[k] : id === 'bakery' ? { sunny: 1, jugo: 0.9, bura: 0.6, storm: 0.1 }[k] : { sunny: 1, jugo: 0.8, bura: 0.4, storm: 0.06 }[k];
    let d = (id === 'bikes' ? 27 : id === 'boats' ? 15 : id === 'bakery' ? 46 : id === 'apartments' ? 19 * (0.3 + 0.2 * (b.stars || 3.6)) : 78) * DEMAND[m]; if (id === 'bakery') d += 7 + (s.moored || 0) * 0.8; if (id === 'konoba') d += (s.moored || 0) * 0.9;
    if (id === 'konoba') d += 5;                                      // locals, all year
    return d * wx * (0.55 + 0.15 * s.rep) * (0.6 + 0.4 * s.riva / 100) * this.priceDemand(b.price);
  }
  ticket(id) {
    const b = this.s.biz[id], base = (id === 'bikes' ? BIZ.bikes.rate : id === 'boats' ? BIZ.boats.rate : id === 'bakery' ? BIZ.bakery.spend : id === 'apartments' ? BIZ.apartments.rate : BIZ.konoba.spend)[Math.max(0, b.lvl - 1)];
    return base * [0.8, 1, 1.3][b.price] * (id === 'konoba' && this.baking ? 1.06 : id === 'apartments' && this.baking ? 1.1 : 1);
  }
  /* our own warm bread on the tables of our own Konoba */
  get baking() { return this.owned('bakery') && this.s.biz.bakery.cond >= 40; }
  rooms() { const b = this.s.biz.apartments; return b.lvl ? round(BIZ.apartments.rooms[b.lvl - 1] * (b.cond < 35 ? 0 : b.cond < 60 ? 0.6 : 1)) : 0; }
  /* what goes over the counter: bread, burek, croissants */
  shelf() { const n = this.s.today.bread || 0, b = round(n * 0.35), c = round(n * (this.summer ? 0.25 : 0.15)); return [n - b - c, b, c]; }
  loaves() { const b = this.s.biz.bakery; return b.lvl ? round(BIZ.bakery.loaves[b.lvl - 1] * (b.cond < 35 ? 0 : b.cond < 60 ? 0.6 : 1)) : 0; }
  /* What a guest thinks of the bay, 0..1 each. Shown to the player as is. */
  repParts() {
    const s = this.s, out = [['Bay in good repair', clamp((this.integrity() - 30) / 65, 0, 1)]];
    if (this.owned('bikes')) out.push(['Bikes in good shape', clamp((s.biz.bikes.fleet - 20) / 60, 0, 1)]);
    if (this.owned('boats')) out.push([L('Boats that start', 'Čolni, ki vžgejo', 'Brodi šta upalu'), clamp((s.biz.boats.eng - 20) / 60, 0, 1)]);
    if (this.owned('konoba')) out.push(['Kitchen stocked', s.food > 25 ? 1 : s.food / 25]);
    const ids = ['bikes', 'bakery', 'konoba', 'apartments', 'boats'].filter((i) => this.owned(i));
    out.push(['Fair prices', ids.length ? ids.reduce((a, i) => a + [1, 0.72, 0.25][s.biz[i].price], 0) / ids.length : 0.72]);
    out.push(['Quality of the village', clamp(BIZ_IDS.reduce((a, i) => a + this.lvl(i), 0) / 12, 0.2, 1)]);
    return out;
  }

  /* ---- actions: each returns {ok, msg} ---- */
  no(msg) { return { ok: false, msg }; }
  pay(n, cat) { this.s.cash -= n; if (this.s.today) this.s.today.out[cat] = (this.s.today.out[cat] || 0) + n; }
  earn(n, cat) { this.s.cash += n; if (this.s.today) this.s.today.in[cat] = (this.s.today.in[cat] || 0) + n; }
  done(type, msg) { this.checkGoal(); this.emit('change'); this.emit(type, {}); return { ok: true, msg }; }

  /* what still stands between the player and the keys: [text, done] */
  terms(id) {
    const B = BUY[id], l = Math.max(...B.need.map((j) => this.skill(j)));
    return [[L('One full summer in the bay', 'Eno celo poletje v zalivu'), this.s.day >= 60], [`${L('Trust', 'Zaupanje')}: ${CAST[OWNER[id]].name}, ${L('two hearts or more', 'vsaj dve srci')}`, this.s.story.t[OWNER[id]] >= 30], [`${RANK[B.lvl - 1]} ${B.need.map((j) => JOBS[j].name.toLowerCase()).join(' or ')}`, l >= B.lvl], [`€${B.price.toLocaleString('en-GB')} in the bank`, this.s.cash >= B.price]];
  }
  canBuy(id) { return !this.owned(id) && this.terms(id).every((t) => t[1]); }
  buy(id) {
    const b = this.s.biz[id]; if (b.lvl) return this.no('You already own it.');
    const miss = this.terms(id).find((t) => !t[1]); if (miss) return this.no(`Still missing: ${miss[0].toLowerCase()}.`);
    this.pay(BUY[id].price, 'invest'); b.lvl = 1; b.cond = Math.max(b.cond, 88);
    this.note(`${BIZ[id].name} is yours. The old owner shook your hand and gave you the keys.`, 'good');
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
    const d = 100 - this.cond(target), L = Math.max(0, this.lvl('workshop') - 1), off = 1 - BIZ.workshop.partsOff[L];
    if (target === 'engines') { const n = BIZ.boats.fleet[this.lvl('boats') - 1]; return { parts: Math.max(1, Math.ceil(n * d / 100 * 2 * off)), cash: 0, hours: 1.5 + n * d / 100 * 1.6 }; }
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
      if (this.wild) return this.no('No ferry in Sobrica today, so the van cannot leave the island.');
      if (s.van > 0) return this.no('You are still catching up from the last van run.');
      this.pay(c, 'supplies'); s.food += food; s.parts += parts; s.van = TICKS; s.stats.vans++;
      this.note(`Van run done. The village runs at ${s.hand ? 85 : 50}% for a day.`);
      return this.done('coin', 'Stock is in the store');
    }
    this.pay(c, 'supplies');
    const eta = this.ferryEta();
    s.orders.push({ food, parts, cost: c, day: s.day + eta });
    this.note(`Order placed. The van from Sobrica is due ${eta === 1 ? 'tomorrow' : 'in 2 days'} at 10:00.`);
    return this.done('coin', 'Order placed');
  }

  prepare(id, on = true, quiet) {
    const s = this.s; if (s.prep[id] === on) return this.no('');
    if (on) {
      if (id === 'konoba' && !this.owned('konoba')) return this.no('You do not own the Konoba yet.');
      if (s.cash - PREP[id].cost < this.limit) return this.no('Not enough cash.');
      this.pay(PREP[id].cost, 'storm'); s.stats.prepared++;
    }
    s.prep[id] = on;
    return quiet ? { ok: true } : this.done('tap', on ? 'Secured' : 'Open again');
  }
  prepIds() { return [...['bikes', 'konoba', 'boats'].filter((i) => this.owned(i)), 'riva']; }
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
    const big = this.owner; s.loanUsed = true; s.loan = 80; s.loanDay = big ? 50 : 9; s.over = false; this.earn(big ? 3000 : 600, 'loan');
    this.note(big ? 'The bank lent you €3,000. It takes €50 a day for 80 days.' : 'Friends lent you €600. You give back €9 a day for 80 days.');
    return this.done('coin', big ? '€3,000 received' : '€600 from friends');
  }

  /* ---- time ---- */
  startDay(first) {
    const s = this.s, k = this.weather;
    s.today = { d: s.day, in: {}, out: {}, bikes: 0, guests: 0, lost: 0, acc: { bikes: this.rnd(), konoba: this.rnd() } };
    this.newOrder(); s.sos = 0; this.callVip(); dailyEvent(this); if (this.summer && k === 'jugo' && s.day > 9 && this.rnd() < (this.owned('boats') ? 0.55 : 0.3)) s.today.sosAt = 11 + this.rnd() * 4;
    if (!first && !this.wild && (s.prep.bikes || s.prep.konoba || s.prep.boats || s.prep.riva)) {
      s.prep.bikes = s.prep.konoba = s.prep.boats = s.prep.riva = false;
      this.note('The wind has dropped. Bikes and terrace are out again.');
    }
    { const m = s.me; m.off = !!(m.rest && m.job && !m.sick && (m.energy < 38) && !this.shut(m.job)); if (m.off) this.note('You are worn out. Today you rest.'); }
    if (!this.owner) { if (k === 'bura' || k === 'storm') this.note(k === 'bura' ? 'Bura is here. No boat to the bay, no ferry in Sobrica.' : 'Mega storm over the bay. Stay inside.', 'warn'); s.riva = Math.min(100, s.riva + 7); this.emit('change'); return; }
    if (k === 'bura') this.note(this.prepIds().every((i) => s.prep[i]) ? 'Bura is here and the bay is secured.' : 'Bura is here. No ferry in Sobrica.', 'warn');
    if (k === 'storm') this.note('Mega storm over the bay. Hold on.', 'bad');
    const n = s.wx[1].k;
    if (n === 'bura' || n === 'storm') this.emit('warning', { k: n });
    // auto work by the hired hand
    if (s.hand) for (const t of ['fleet', 'engines', 'riva', ...BIZ_IDS]) {
      if (t === 'engines' && !this.owned('boats') || t === 'fleet' && !this.owned('bikes')) continue;
      if (BIZ_IDS.includes(t) && !this.owned(t)) continue;
      if (this.cond(t) < (t === 'fleet' || t === 'engines' ? 65 : 85) && !this.wild) this.repair(t, true);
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
      s.riva = hit(s.riva, 1.1 * (1 - 0.6 * (t.held || 0)), s.prep.riva);
      if (this.owned('workshop')) s.biz.workshop.cond = hit(s.biz.workshop.cond, 0.55, s.prep.riva);
      if (this.owned('bikes')) s.biz.bikes.cond = hit(s.biz.bikes.cond, 0.9, s.prep.bikes);
      if (this.owned('boats')) { s.biz.boats.cond = hit(s.biz.boats.cond, 1.25, s.prep.boats); s.biz.boats.eng = hit(s.biz.boats.eng, 1.1, s.prep.boats); }
      if (this.owned('bikes')) s.biz.bikes.fleet = hit(s.biz.bikes.fleet, 1, s.prep.bikes);
      if (this.owned('apartments')) s.biz.apartments.cond = hit(s.biz.apartments.cond, 0.8, s.prep.riva);
      if (this.owned('bakery')) s.biz.bakery.cond = hit(s.biz.bakery.cond, 0.7, s.prep.riva);
      if (this.owned('konoba')) s.biz.konoba.cond = hit(s.biz.konoba.cond, 1.15, s.prep.konoba);
    }

    // the player's own working day
    { const J = JOBS[s.me.job]; if (J && this.working && h >= J.to && !this.live) this.finishWork(null); }
    // rentals 8:00-18:00
    if (this.owned('bikes') && h >= 8 && h < 18 && !s.prep.bikes && s.biz.bikes.cond > 25) {
      t.acc.bikes += this.demand('bikes') * eff / 23.5;
      while (t.acc.bikes >= 1) {
        t.acc.bikes--;
        if (t.bikes < this.usableBikes()) {
          t.bikes++; s.stats.rentals++;
          const n = BIZ.bikes.fleet[this.lvl('bikes') - 1];
          s.biz.bikes.fleet = Math.max(0, s.biz.bikes.fleet - 5.2 / n);
          const v = this.sell('bikes', 1); this.earn(v, 'bikes'); this.emit('income', { id: 'bikes', v });
        } else t.lost++;
      }
    }
    // apartments: keys change hands once a day; every night wears the rooms a little
    if (this.owned('apartments') && h >= 15 && t.rooms === undefined) {
      const b = s.biz.apartments, R = this.rooms(), want = Math.floor(this.demand('apartments') * eff + this.rnd()), n = Math.min(R, want); t.rooms = n; t.lost += Math.min(4, Math.max(0, want - R));
      if (n) { const v = this.sell('apartments', n); s.stats.nights = (s.stats.nights || 0) + n; b.cond = Math.max(0, b.cond - 1.1 * n / R); this.earn(v, 'apartments'); this.emit('income', { id: 'apartments', v }); }
      const goal = clamp(1.6 + b.cond / 100 * 2.2 + [0.6, 0.3, -0.35][b.price] + (this.baking ? 0.35 : 0) + (s.me.job === 'host' && t.q ? t.q * 0.7 : 0), 1, 5); b.stars = clamp((b.stars || 3.6) + (goal - (b.stars || 3.6)) * 0.12, 1, 5);
    }
    // bakery: everything is sold before noon
    if (this.owned('bakery') && h >= 6 && h < 11) {
      t.acc.bakery = (t.acc.bakery || 0) + this.demand('bakery') * eff / 10.1; const want = Math.floor(t.acc.bakery);
      if (want >= 2) { t.acc.bakery -= want; const n = Math.max(0, Math.min(want, this.loaves() - (t.bread || 0))); if (n) { t.bread = (t.bread || 0) + n; s.stats.bread = (s.stats.bread || 0) + n; const v = this.sell('bakery', n); this.earn(v, 'bakery'); this.emit('income', { id: 'bakery', v }); } t.lost += (want - n) * 0.5; }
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
          const pk = Math.min(n, s.peka || 0); s.peka = (s.peka || 0) - pk; const v = this.sell('konoba', n, pk * 0.6); this.earn(v, 'konoba'); this.emit('income', { id: 'konoba', v });
        }
        t.lost += want - n;
        if (s.food <= 0 && !t.dry) { t.dry = 1; this.note('The Konoba is out of food. Guests are leaving hungry.', 'bad'); }
      }
    }
    // boats: hired by the half day, berths filled before supper
    if (this.owned('boats') && !s.prep.boats && s.biz.boats.cond > 25) {
      if (h >= 8 && h < 18) { t.acc.boats = (t.acc.boats || 0) + this.demand('boats') * eff / 23.5; while (t.acc.boats >= 1) { t.acc.boats--; if ((t.boats || 0) < this.usableBoats() * 2) { t.boats = (t.boats || 0) + 1; s.stats.hires = (s.stats.hires || 0) + 1; s.biz.boats.eng = Math.max(0, s.biz.boats.eng - 7 / BIZ.boats.fleet[this.lvl('boats') - 1]); const v = this.sell('boats', 1); this.earn(v, 'boats'); this.pay(6, 'fuel'); this.emit('income', { id: 'boats', v }); } else t.lost++; } }
      if (h >= 18.8 && !t.moor) { t.moor = 1; const n = s.moored = this.mooring(), v = n * this.fee(); if (n) { this.earn(v, 'moor'); this.tier('sail', n * 2, v); this.emit('income', { id: 'boats', v }); } }
    }
    // somebody always goes out when the old men say do not
    if (t.sosAt && h >= t.sosAt && !t.sos) { t.sos = 1; s.sos = h + 2.6; this.note(L('A rental boat with tourists is drifting towards the rocks!', 'Najeti čoln s turisti nosi proti čerem!', 'Brod s turistima nosi na seku!'), 'bad'); this.emit('sos'); }
    if (s.sos && h > s.sos) this.coastGuard(true);
    // workshop
    if (s.jobs.length && h >= 6 && h < 22) {
      const j = s.jobs[0], slow = k === 'storm' ? 0.25 : k === 'bura' ? 0.5 : 1;
      j.left -= (17 / 34.4) * BIZ.workshop.speed[Math.max(0, this.lvl('workshop') - 1)] * eff * slow * (s.biz.workshop.cond < 40 ? 0.6 : 1);
      if (j.left <= 0) {
        s.jobs.shift(); s.stats.repairs++;
        if (j.t === 'riva') s.riva = 100; else if (j.t === 'fleet') s.biz.bikes.fleet = 100; else if (j.t === 'engines') s.biz.boats.eng = 100; else s.biz[j.t].cond = 100;
        this.note(`${JOB_NAME[j.t]}: repaired.`, 'good'); this.checkGoal(); this.emit('repaired', { t: j.t });
      }
    }
    // the van from the Sobrica ferry, at 10:00
    if (!t.ferry && h >= 10) {
      t.ferry = 1;
      const due = s.orders.filter((o) => o.day <= s.day);
      if (due.length) {
        if (k === 'jugo' && !due[0].late) { due.forEach((o) => { o.day = s.day + 1; o.late = 1; }); this.note('Heavy swell. Your delivery comes a day late.', 'warn'); }
        else if (this.wild) {
          const back = due.reduce((a, o) => a + o.cost, 0);
          s.orders = s.orders.filter((o) => !due.includes(o)); this.earn(back, 'refund');
          this.note(`No ferry in Sobrica: ${WX_INFO[k].name}. Order refunded: €${back}.`, 'bad'); this.emit('cancelled');
        } else {
          s.orders = s.orders.filter((o) => !due.includes(o));
          let f = 0, p = 0; due.forEach((o) => { f += o.food; p += o.parts; });
          s.food += f; s.parts += p; s.stats.ferries++;
          this.note(`The van from Sobrica is here: ${[f && f + ' food', p && p + ' parts'].filter(Boolean).join(' and ')}.`, 'good'); this.checkGoal(); this.emit('ferry');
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
    if (s.me.job && this.working && !this.live) this.finishWork(null); this.liveDay();
    if (s.loan > 0) { s.loan--; this.pay(s.loanDay || 50, 'loan'); }
    if (s.vip && s.vip.day <= s.day) this.vipLeave();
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
    if (s.cash < this.limit) { s.over = true; this.emit('over'); }
    this.startDay();
    this.checkGoal();
    if (s.day % YEAR === BOAT_SEASON) this.note(L('The catamaran has stopped for this year. Until May the only way on and off the island is the ferry in Sobrica.', 'Katamaran je za letos nehal voziti. Do maja je edina pot na otok in z njega trajekt v Sobrici.', 'Katamaran je za ovu godinu sta. Do svibnja se na otok i ća gre samo trajekton iz Sobrice.'), 'warn');
    if (s.day % YEAR === HOUSE.from + 1) this.note(L('Stipe is splitting firewood. A good moment to think about winter.', 'Stipe seka drva. Dober čas za misel na zimo.', 'Stipe cipa drva. Vrime je mislit na zimu.'), 'info');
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

export const JOB_NAME = { engines: L('Boat engines', 'Motorji čolnov', 'Motori od brodi'), boats: L('Berths and slip', 'Privezi in splav', 'Vezovi i škver'), fleet: 'Bike service', riva: 'Riva and piers', workshop: 'The Workshop', bikes: 'Bike shop', konoba: 'Local Konoba', bakery: L('The bakery', 'Pekarna', 'Pekara'), apartments: L('The apartments', 'Apartmaji', 'Apartmani') };

export const CAREER = 9;   // goals before the first business
export const GOALS = [
  { t: 'Find a job', d: 'The season has started and everyone needs hands. Pick your first job.', open: 'work', reward: 0, test: (g) => !!g.s.me.job || g.s.me.shifts > 0 },
  { t: 'Work a shift yourself', d: 'When your shift begins, tap Step in. You earn more than on a routine day.', open: 'work', reward: 30, test: (g) => g.s.me.played > 0 },
  { t: 'Put €600 aside', d: 'Work, eat, sleep, repeat. Watch your energy.', open: 'me', reward: 40, test: (g) => g.s.cash >= 600 },
  { t: 'Become handy', d: 'Reach the second skill level in any job.', open: 'work', reward: 50, test: (g) => g.topSkill() >= 2 },
  { t: 'Save €1,500 for winter', d: 'From November there is almost no work. Living costs go on.', open: 'ledger', reward: 60, test: (g) => g.s.cash >= 1500 },
  { t: 'Get through the winter', d: 'Take shifts in the shop, see friends, wait for May.', open: 'me', reward: 150, test: (g) => g.s.day >= YEAR },
  { t: 'Become skilled', d: 'Third skill level. Owners start to notice you.', open: 'work', reward: 100, test: (g) => g.topSkill() >= 3 },
  { t: L('Win a friend', 'Pridobi prijatelja'), d: L('Nobody sells to a stranger. Talk to people, help in storms, reach three hearts with anyone.', 'Tujcu nihče ne proda. Pogovarjaj se, pomagaj ob nevihtah in pri komerkoli doseži tri srca.'), open: 'story', reward: 120, test: (g) => FOLK.some((k) => g.s.story.t[k] >= 50) },
  { t: 'Buy your first business', d: 'You know the work and the people know you. See what is for sale.', open: 'village', reward: 300, test: (g) => g.owner },
  { t: 'Order spare parts', d: 'You have 4 parts. Order at least 8 more from the mainland.', open: 'supplies', reward: 60, test: (g) => g.s.stats.ferries + g.s.stats.vans > 0 || g.incoming('parts') >= 8 },
  { t: 'Make your first repair', d: 'Things wear out. Put a job on the Workshop list.', open: 'workshop', reward: 60, test: (g) => g.s.stats.repairs > 0 },
  { t: 'Secure the bay', d: 'Watch the forecast. Before Bura hits, secure what is yours.', open: 'storm', reward: 100, test: (g) => g.s.stats.prepared >= 2 },
  { t: 'Buy the Konoba', d: 'The heart of the Riva. It takes an expert and a full purse.', open: 'konoba', reward: 400, test: (g) => g.owned('konoba') },
  { t: 'Serve 60 guests', d: 'Order food and keep the kitchen stocked every evening.', open: 'supplies', reward: 150, test: (g) => g.s.stats.guests >= 60 },
  { t: 'Upgrade the Workshop', d: 'Level 2 repairs faster. You will need it in winter.', open: 'workshop', reward: 200, test: (g) => g.lvl('workshop') >= 2 },
  { t: 'Reach 3.8 stars', d: 'See what guests think of the bay.', open: 'rep', reward: 300, test: (g) => g.s.rep >= 3.8 },
  { t: 'Own all three', d: 'Workshop, bikes and Konoba under one name.', open: 'village', reward: 1000, test: (g) => ['workshop', 'bikes', 'konoba'].every((i) => g.owned(i)) },
  { t: 'Grow the Konoba to level 4', d: 'Yacht crews want a proper terrace.', open: 'konoba', reward: 1500, test: (g) => g.lvl('konoba') >= 4 },
  { t: 'Reach 4.5 stars', d: 'Make this the best bay on the coast.', open: 'rep', reward: 2500, test: (g) => g.s.rep >= 4.5 },
  { t: L('Take over the moorings', 'Prevzemi priveze', 'Uzmi vezove'), d: L('Boats by day, yachts by night, trouble in between.', 'Podnevi čolni, ponoči jahte, vmes težave.', 'Po danu brodi, po noći jahte, a izmeđ nevoje.'), open: 'boats', reward: 800, test: (g) => g.owned('boats') },
  { t: L('Make a superyacht happy', 'Zadovolji goste s superjahte', 'Učini gospodu s jahte sritnon'), d: L('Three wishes, one day. All three.', 'Tri želje, en dan. Vse tri.', 'Tri želje, jedan dan. Sve tri.'), open: 'vip', reward: 500, test: (g) => (g.s.stats.vips || 0) > 0 },
  { t: L('Take over the bakery', 'Prevzemi pekarno', 'Uzmi pekaru'), d: L('Marija gets up at three. She would not mind sleeping until six.', 'Marija vstaja ob treh. Nič ne bi imela proti, če bi spala do šestih.', 'Marija se diže u tri. Ne bi joj bilo krivo spavat do šest.'), open: 'bakery', reward: 600, test: (g) => g.owned('bakery') },
  { t: L('Open your own apartments', 'Odpri svoje apartmaje', 'Otvori svoje apartmane'), d: L('Kate has rooms, but no more patience for keys.', 'Kate ima sobe, potrpljenja za ključe pa nič več.', 'Kate ima kamare, ali više nema strpljenja za ključe.'), open: 'apartments', reward: 900, test: (g) => g.owned('apartments') },
  { t: L('Reach 4.5 stars in the apartments', 'Apartmaji z oceno 4,5', 'Apartmani s ocjenon 4,5'), d: L('Clean rooms, fair prices, warm bread for breakfast.', 'Čiste sobe, poštene cene in topel kruh za zajtrk.', 'Čiste kamare, poštene cijene i vrući kruv za marendu.'), open: 'apartments', reward: 1200, test: (g) => g.owned('apartments') && g.s.biz.apartments.stars >= 4.5 }
];
