/* Kaj igralec ima. Kupljeno je zapisano na strežniku pri Google računu; tu je samo zadnja prebrana kopija, vezana na ta račun.
   Zasluženo z igranjem je v seapalace.rx in gre v oblak skupaj z igro. Uporabljata oba dela igre: zaliv in otok. */
const beri = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
export const RXK = 'seapalace.rx', KUP = 'rx_owned_seapalace', ZETON = 'sb-aruqrtbptaypfivhpoxe-auth-token';
export const seja = () => { const t = beri(ZETON), s = t && (t.currentSession || t); return s && s.access_token && s.user ? { uid: s.user.id, at: s.access_token } : null; };
export const kupljeno = (k) => { const c = beri(KUP), s = seja(); return !!(c && s && c.uid === s.uid && Array.isArray(c.items) && c.items.includes(k)); };
export const zasluzeno = (k) => { const r = beri(RXK); return !!(r && r.od && r.od[k]); };
export const imam = (k) => kupljeno(k) || zasluzeno(k);
export const izbira = () => { const r = beri(RXK) || {}; return { barva: imam('barve') ? r.barva || 0 : 0, barka: imam('barka') && r.barka !== 0 }; };
/* barva barke, barva majice */
export const BARVE = [[0, 0], [0x1f6fa8, 0x1f6fa8], [0xc8442f, 0xd9503a], [0xf0b429, 0xf0b429], [0x2f8f6b, 0x2f8f6b], [0x7a4fa3, 0x8a5fb3]];
/* Otok nima skupne datoteke rx-cloud.js, zato aktivne minute pošlje sam, po istem pravilu: ena na minuto, samo ob pravem dotiku. Šteje strežnik. */
export function aktivnost() {
  let dotik = false; for (const k of ['pointerdown', 'keydown', 'wheel']) addEventListener(k, (e) => { if (e.isTrusted) dotik = true; }, { capture: true, passive: true });
  setInterval(() => { const s = seja(); if (!dotik || !s || document.hidden) return; dotik = false; fetch('https://aruqrtbptaypfivhpoxe.supabase.co/rest/v1/rpc/rx_activity_ping', { method: 'POST', headers: { apikey: 'sb_publishable_QbsHqY8PkpiXXwkLOk9oWg_0AsbT1Gp', authorization: 'Bearer ' + s.at, 'content-type': 'application/json' }, body: '{"p_app":"seapalace"}' }).catch(() => {}); }, 60000);
}
