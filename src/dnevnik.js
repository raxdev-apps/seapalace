/* Dnevnik preizkusa na telefonu. Vklopi ga naslov z #telefon. Vse ostane v napravi, dokler igralec sam ne kopira poročila.
   Zaliv in otok pišeta v isti zapis: hitrost slike po krajih, napake, zgrešeni gumbi, izidi nalog. */
const K = 'seapalace.test', beri = () => { try { return JSON.parse(localStorage.getItem(K)); } catch (e) { return null; } };
export function dnevnik(stran, verzija) {
  const D = { T: beri(), tiho: false }, t0 = performance.now(); let zad = 0, kje = 'nalaganje';
  const zapisi = () => { if (!D.T || D.tiho) return; try { localStorage.setItem(K, JSON.stringify(D.T)); } catch (e) { /* zasebno okno */ } };
  const odprto = (da) => { if (!D.T || D.tiho) return; D.T.odprto = da ? { s: stran, k: kje } : null; zapisi(); };
  D.zapisi = zapisi; D.beri = () => { D.T = beri(); };
  D.zacni = () => { D.T = { v: verzija, od: Date.now(), kraji: {}, dog: [], cilji: {}, odg: {}, mimo: {}, info: {} }; zapisi(); };
  D.koncaj = () => { D.T = null; try { localStorage.removeItem(K); } catch (e) { /* zasebno okno */ } };
  D.dogodek = (t) => { if (!D.T) return; t = String(t).slice(0, 220); const z = D.T.dog[D.T.dog.length - 1]; if (z && z.t === t) z.n++; else if (D.T.dog.length < 25) D.T.dog.push({ t, n: 1 }); zapisi(); };
  D.cilj = (k, o) => { if (!D.T) return; (D.T.cilji[k] = D.T.cilji[k] || []).push(o); D.T.cilji[k] = D.T.cilji[k].slice(-3); zapisi(); };
  D.info = (o) => { if (!D.T) return; D.T.info[stran] = o; zapisi(); };
  /* vsaka sličica: razredi po 2 ms, da je povprečje in najslabši odstotek mogoče izračunati brez dolgega zapisa */
  D.slika = (ms, kraj) => {
    if (!D.T || D.tiho || document.hidden) return; kje = kraj; if (ms > 1500) return; const k = `${stran}: ${kraj}`, q = D.T.kraji[k] = D.T.kraji[k] || { n: 0, s: 0, z: 0, h: {} }; q.n++; q.s += ms; if (ms > 100) q.z++; const b = Math.min(100, ms / 2 | 0); q.h[b] = (q.h[b] || 0) + 1;
    const t = performance.now(); if (t - zad > 3000) { zad = t; odprto(true); }
  };
  if (D.T) {
    if (D.T.odprto) D.dogodek(`Stran se je zaprla sama (${D.T.odprto.s}, ${D.T.odprto.k})`);
    odprto(true);
  }
  D.pripravljen = () => { if (D.T) D.dogodek(`${stran}: naloženo v ${((performance.now() - t0) / 1000).toFixed(0)} s`); };
  addEventListener('pagehide', () => odprto(false)); document.addEventListener('visibilitychange', () => odprto(!document.hidden));
  addEventListener('error', (e) => { if (e.message) D.dogodek(`Napaka ${stran}: ${e.message} ${(e.filename || '').split('/').pop()}:${e.lineno}:${e.colno}`); });
  addEventListener('unhandledrejection', (e) => D.dogodek(`Napaka ${stran}: ${e.reason && e.reason.message || e.reason}`));
  /* kratek tap tik ob gumbu pomeni, da je gumb premajhen */
  let d = null; addEventListener('pointerdown', (e) => { d = D.T && !D.tiho && e.pointerType === 'touch' && !(e.target.closest && e.target.closest('button,a,input,textarea,[data-act]')) ? [e.clientX, e.clientY, performance.now()] : null; }, true);
  addEventListener('pointerup', (e) => {
    if (!d || performance.now() - d[2] > 280 || Math.hypot(e.clientX - d[0], e.clientY - d[1]) > 9) return; let m = 24, g = null;
    for (const b of document.querySelectorAll('button')) { const r = b.getBoundingClientRect(); if (!r.width || getComputedStyle(b).visibility === 'hidden') continue; const x = Math.max(r.left - d[0], 0, d[0] - r.right), y = Math.max(r.top - d[1], 0, d[1] - r.bottom), l = Math.hypot(x, y); if (l < m) { m = l; g = b; } }
    if (g) { const k = (g.getAttribute('aria-label') || g.innerText || g.id || '?').trim().split('\n')[0].slice(0, 24); D.T.mimo[k] = (D.T.mimo[k] || 0) + 1; zapisi(); }
  }, true);
  return D;
}
export const izracun = (q) => { let n = 0, b = 100; const c = Math.max(1, q.n * 0.01); for (; b >= 0; b--) { n += q.h[b] || 0; if (n >= c) break; } return { fps: Math.round(1000 * q.n / q.s), low: Math.round(1000 / (b * 2 + 1)), s: Math.round(q.s / 1000), z: q.z }; };
