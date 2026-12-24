/* Kaj igralec ima. Kupljeno je zapisano na strežniku pri Google računu; tu je samo zadnja prebrana kopija, vezana na ta račun.
   Zasluženo z igranjem je v seapalace.rx in gre v oblak skupaj z igro. Uporabljata oba dela igre: zaliv in otok. */
const SB = 'https://aruqrtbptaypfivhpoxe.supabase.co/rest/v1/rpc/', KLJUC = 'sb_publishable_QbsHqY8PkpiXXwkLOk9oWg_0AsbT1Gp';
const beri = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
export const RXK = 'seapalace.rx', KUP = 'rx_owned_seapalace', ZETON = 'sb-aruqrtbptaypfivhpoxe-auth-token';
export const seja = () => { const t = beri(ZETON), s = t && (t.currentSession || t); return s && s.access_token && s.user ? { uid: s.user.id, at: s.access_token, do: s.expires_at || 0 } : null; };
export const kupljeno = (k) => { const c = beri(KUP), s = seja(); return !!(c && s && c.uid === s.uid && Array.isArray(c.items) && c.items.includes(k)); };
export const zasluzeno = (k) => { const r = beri(RXK); return !!(r && r.od && r.od[k]); };
export const imam = (k) => kupljeno(k) || zasluzeno(k);
export const izbira = () => { const r = beri(RXK) || {}; return { barva: imam('barve') ? r.barva || 0 : 0, barka: imam('barka') && r.barka !== 0 }; };
export const NA_URO = 3000, NA_DAN = 20000;   // RXplaneconomy 2027: največ 20.000 mRX na dan
/* koliko mRX se danes in to uro še sme prišteti */
export function prostor(R) { const h = Math.floor(Date.now() / 36e5), d = new Date().toLocaleDateString('sv'); if (!R.ura || R.ura[0] !== h) R.ura = [h, 0]; if (!R.dan || R.dan[0] !== d) R.dan = [d, 0]; return Math.max(0, Math.min(NA_URO - R.ura[1], NA_DAN - R.dan[1])); }
//   // več mRX na uro igra ne da, zaliv in otok skupaj
export function zasluziMrx(n) { const R = Object.assign({ v: 1, mrx: 0, st: {}, od: {} }, beri(RXK)); n = Math.max(0, Math.min(Math.round(n), prostor(R))); if (!n) return 0; R.ura[1] += n; R.dan[1] += n; R.mrx += n; try { localStorage.setItem(RXK, JSON.stringify(R)); } catch (e) { return 0; } return n; }
/* Najem vozil na otoku: prvi dan prvega obiska je vse brezplačno, potem velja najem do polnoči. Navadno kolo je vedno zastonj, da nihče ne obtiči. */
export const NAJEM = { kolo: 0, ekolo: 50, skuter: 100, kvad: 150, eavto: 200 };
const danes = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }, zapis = () => Object.assign({ v: 1, mrx: 0, st: {}, od: {} }, beri(RXK)), pisiRx = (R) => { try { localStorage.setItem(RXK, JSON.stringify(R)); return true; } catch (e) { return false; } };
export const stanjeMrx = () => Math.floor(zapis().mrx);
export function prviDan() { const R = zapis(); if (!R.prvi) { R.prvi = danes(); pisiRx(R); } return R.prvi === danes(); }
export const cenaNajma = (k) => { if (!NAJEM[k] || prviDan()) return 0; const n = zapis().najem; return n && n.dan === danes() && n.v[k] ? 0 : NAJEM[k]; };
export function najmi(k) { const c = cenaNajma(k); if (!c) return true; const R = zapis(); if (R.mrx < c) return false; R.mrx -= c; if (!R.najem || R.najem.dan !== danes()) R.najem = { dan: danes(), v: {} }; R.najem.v[k] = 1; return pisiRx(R); }
/* barva barke, barva majice */
export const BARVE = [[0, 0], [0x1f6fa8, 0x1f6fa8], [0xc8442f, 0xd9503a], [0xf0b429, 0xf0b429], [0x2f8f6b, 0x2f8f6b], [0x7a4fa3, 0x8a5fb3]];
/* Otok nima skupne datoteke rx-cloud.js, zato aktivne minute pošlje sam, po istem pravilu: ena na minuto, samo ob pravem dotiku. Šteje strežnik. */
export function aktivnost() {
  let dotik = false; for (const k of ['pointerdown', 'keydown', 'wheel']) addEventListener(k, (e) => { if (e.isTrusted) dotik = true; }, { capture: true, passive: true });
  setInterval(() => { const s = seja(); if (!dotik || !s || document.hidden) return; dotik = false; fetch(SB + 'rx_activity_ping', { method: 'POST', headers: { apikey: KLJUC, authorization: 'Bearer ' + s.at, 'content-type': 'application/json' }, body: '{"p_app":"seapalace"}' }).catch(() => {}); }, 60000);
}

/* Skriti diamantki. Na napravi je samo zapis najdbe z računom, ki jo je našel; diamant prišteje izključno strežnik (rx_find),
   enkrat na račun in v dnevni meji. Kar najdeš brez prijave, dobi prvi račun, ki se na tej napravi prijavi. */
const DIA = 'seapalace.diamanti', moje = (q, s) => q && q.t && (!q.u || !s || q.u === s.uid);
export const najdeni = () => { const r = beri(DIA) || {}, s = seja(); return Object.fromEntries(Object.entries(r).filter(([, q]) => moje(q, s))); };
/* diamantek tedna: ime po tednu ISO v Ljubljani, enako kot na strežniku (rx_find_items) */
export const teden = (zdaj = new Date()) => { const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Ljubljana' }).format(zdaj).split('-').map(Number), t = new Date(Date.UTC(y, m - 1, d)), dan = (t.getUTCDay() + 6) % 7, n = Math.floor((t / 864e5 - dan + 3) / 7); t.setUTCDate(t.getUTCDate() - dan + 3); const l = t.getUTCFullYear(), w = 1 + Math.floor((t - Date.UTC(l, 0, 1)) / 6048e5); return { k: `teden_${l}_${String(w).padStart(2, '0')}`, n }; };
const pisiDia = (r) => { try { localStorage.setItem(DIA, JSON.stringify(r)); } catch (e) { /* zasebno okno */ } };
export function najdi(k) { const r = beri(DIA) || {}, s = seja(); if (!moje(r[k], s)) { r[k] = { t: Date.now(), u: s ? s.uid : null }; pisiDia(r); } }
/* vrne { kaj: 'prijava' | 'mreza' | 'ok', novi, cakajo } */
export async function uskladi() {
  const s = seja(); if (!s) return { kaj: 'prijava' }; if (s.do && s.do * 1000 < Date.now()) return { kaj: 'mreza' }; const r = beri(DIA) || {}, L = Object.keys(r).filter((k) => moje(r[k], s) && (!k.startsWith('teden_') || Date.now() - r[k].t < 7e8));
  try {
    const o = await fetch(SB + 'rx_find', { method: 'POST', headers: { apikey: KLJUC, authorization: 'Bearer ' + s.at, 'content-type': 'application/json' }, body: JSON.stringify({ p_app: 'seapalace', p_items: L }) }); if (!o.ok) return { kaj: 'mreza' }; const j = await o.json(), z = beri(DIA) || {};
    for (const k of j.found) z[k] = { t: (z[k] && z[k].t) || Date.now(), u: s.uid }; pisiDia(z); return { kaj: 'ok', novi: j.new, cakajo: j.waiting, stanje: j.gems };
  } catch (e) { return { kaj: 'mreza' }; }
}
