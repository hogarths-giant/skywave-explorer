/* Offline cache for SkyWave Explorer. Bump VERSION when files change. */
const VERSION = 'skywave-v4';
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    const extra = ['./sites/pipsqueak/cakes.js'];
    const files = ['./', './index.html', './manifest.webmanifest', './css/fonts.css', './css/shell.css', './js/sfx.js', './js/web.js', './js/desktop.js', './js/boot.js',
      './icons/icon.svg', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'];
    const fonts = ['comicneue-0', 'comicneue-1', 'fredoka-0', 'fredoka-1', 'fredoka-2', 'fredoka-3', 'pressstart-0', 'pacifico-0', 'luckiest-0', 'lobster-0', 'vt323-0', 'bubblegum-0'].map(f => `./fonts/${f}.woff2`);
    const sites = ['askaroo', 'dollydazzle', 'puddlekids', 'pocketpals', 'pixiepetz', 'toonzilla', 'slimetime', 'snowball', 'pipsqueak'].flatMap(s => [`./sites/${s}/site.js`, `./sites/${s}/style.css`]);
    await c.addAll([...files, ...fonts, ...sites, ...extra]);
    self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});
// network-first so updates show up, cache fallback for offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith((async () => {
    try {
      const r = await fetch(e.request);
      const c = await caches.open(VERSION); c.put(e.request, r.clone());
      return r;
    } catch (err) {
      return (await caches.match(e.request, { ignoreSearch: true })) || Response.error();
    }
  })());
});
