/* The front page: the title rises out of the loading line, which becomes the horizon, and lies mirrored in moving water below it.
   A whole day passes slowly over the bay, longest in the blue hour. A finger on the sea leaves rings. */
const KEY = [[0, 21.1], [42, 22.3], [54, 28.6], [70, 31.6], [106, 40.6], [130, 43.6], [150, 45.1]], ALL = 150;   // seconds, hour of day
export const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
export function titleHour(t) { t %= ALL; let i = 0; while (i < KEY.length - 2 && KEY[i + 1][0] <= t) i++; const [a, x] = KEY[i], [b, y] = KEY[i + 1]; return (x + (y - x) * (t - a) / (b - a)) % 24; }

export function naslov(eng, plop) {
  const T = document.getElementById('title'), h = T.querySelector('h1'), c = document.getElementById('t-ref'), g = c.getContext('2d'), src = document.createElement('canvas'), q = src.getContext('2d'), still = calm(); let w = 0, H = 0, t = 0, on = true, last = 0, px = 0, py = 0;
  function measure() {
    const r = h.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), s = getComputedStyle(h), f = parseFloat(s.fontSize); if (!r.width) return; w = Math.round((r.width + f * 0.5) * d); H = Math.round(f * 0.78 * d); c.width = src.width = w; c.height = src.height = H; c.style.width = w / d + 'px'; c.style.height = H / d + 'px';
    q.clearRect(0, 0, w, H); q.save(); q.scale(1, -1); q.translate(0, -H); q.fillStyle = '#d9efff'; q.font = `${f * d}px Marcellus,Georgia,serif`; if ('letterSpacing' in q) q.letterSpacing = `${-0.015 * f * d}px`; q.textAlign = 'center'; q.textBaseline = 'alphabetic'; q.fillText(h.getAttribute('aria-label'), w / 2, H - 1); q.restore();   // the letters stand on the line, so the mirror starts at their feet
    q.globalCompositeOperation = 'destination-in'; const G = q.createLinearGradient(0, 0, 0, H); G.addColorStop(0, 'rgba(0,0,0,.62)'); G.addColorStop(0.5, 'rgba(0,0,0,.24)'); G.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = G; q.fillRect(0, 0, w, H); q.globalCompositeOperation = 'source-over'; draw();
  }
  function draw() { if (!w) return; g.clearRect(0, 0, w, H); const n = 34, s = H / n; for (let i = 0; i < n; i++) { const k = i / n, y = i * s, a = still ? 0 : (1.2 + k * 9) * w / 700; g.globalAlpha = still ? 1 : 0.8 + 0.2 * Math.sin(i * 1.1 - t * 2.1); g.drawImage(src, 0, y, w, s + 0.6, Math.sin(i * 0.62 - t * 1.7) * a + Math.sin(i * 0.23 + t * 0.9) * a * 0.6, y, w, s + 0.6); } g.globalAlpha = 1; }
  measure(); (document.fonts && document.fonts.ready || Promise.resolve()).then(measure); const rs = () => on && measure(); addEventListener('resize', rs);
  const ring = (e, r) => { const p = eng.seaAt(e.clientX, e.clientY); if (p) eng.rip.splash(p[0], p[1], r, 1.5); return p; };
  const down = (e) => { if (!on || e.target.closest('button,a')) return; if (ring(e, 2)) plop(); }, move = (e) => { if (!on) return; px = e.clientX / innerWidth * 2 - 1; py = e.clientY / innerHeight * 2 - 1; const n = performance.now(); if (n - last < 45 || e.target.closest('button,a')) return; last = n; ring(e, 1.1); };
  T.addEventListener('pointerdown', down); T.addEventListener('pointermove', move);
  return { get px() { return px; }, get py() { return py; }, step(dt) { if (!on) return; t += dt; if (!still) draw(); }, hour: () => (still ? 21.3 : titleHour(t)), get t() { return t; }, still, stop() { on = false; removeEventListener('resize', rs); T.removeEventListener('pointerdown', down); T.removeEventListener('pointermove', move); } };
}
