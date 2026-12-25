// SeaPalace service worker. The version is stamped by build.mjs.
const V = 'sp-677c5efd', CORE = ['./', 'game.js?v=677c5efd', 'game.hr.js?v=677c5efd', 'game.sl.js?v=677c5efd', 'manifest.webmanifest', 'fonts/marcellus-400.woff2', 'fonts/figtree-500.woff2', 'fonts/figtree-600.woff2', 'fonts/figtree-700.woff2', 'icons/icon-192.png', 'map/world.json', 'map/otok.json', 'map/far.webp', 'map/near.webp', 'map/leaf.webp', 'map/depth.png', 'map/depthfar.png', 'map/music/theme.mp3', 'map/music/ljeto.mp3', ...['stone', 'ruin', 'plaster', 'brick', 'roof', 'quay'].map((k) => `map/mat/${k}.webp`)];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('sp-') && x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url), scope = new URL(self.registration.scope).pathname;
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(scope)) return; // shared RAXDEV files always from the network
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).then((r) => { if (r.ok && u.pathname === scope) { const c = r.clone(); caches.open(V).then((x) => x.put('./', c)); } return r; }).catch(() => (u.pathname === scope ? caches.match('./') : Response.error()))); return; }
  e.respondWith(caches.match(e.request).then((h) => h || fetch(e.request)));
});
