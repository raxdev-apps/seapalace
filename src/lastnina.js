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
const pisiDia = (r) => { try { localStorage.setItem(DIA, JSON.stringify(r)); } catch (e) { /* zasebno okno */ } };
export function najdi(k) { const r = beri(DIA) || {}, s = seja(); if (!moje(r[k], s)) { r[k] = { t: Date.now(), u: s ? s.uid : null }; pisiDia(r); } }
/* vrne { kaj: 'prijava' | 'mreza' | 'ok', novi, cakajo } */
export async function uskladi() {
  const s = seja(); if (!s) return { kaj: 'prijava' }; if (s.do && s.do * 1000 < Date.now()) return { kaj: 'mreza' }; const r = beri(DIA) || {}, L = Object.keys(r).filter((k) => moje(r[k], s));
  try {
    const o = await fetch(SB + 'rx_find', { method: 'POST', headers: { apikey: KLJUC, authorization: 'Bearer ' + s.at, 'content-type': 'application/json' }, body: JSON.stringify({ p_app: 'seapalace', p_items: L }) }); if (!o.ok) return { kaj: 'mreza' }; const j = await o.json(), z = beri(DIA) || {};
    for (const k of j.found) z[k] = { t: (z[k] && z[k].t) || Date.now(), u: s.uid }; pisiDia(z); return { kaj: 'ok', novi: j.new, cakajo: j.waiting, stanje: j.gems };
  } catch (e) { return { kaj: 'mreza' }; }
}
