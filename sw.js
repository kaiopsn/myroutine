/* Minha Rotina · service worker
   HTML: rede primeiro, cache se não houver internet. Resto: cache primeiro.
   Caminhos relativos, para funcionar em subpasta no GitHub Pages. */
const PREFIXO = 'minha-rotina-';
const CACHE = PREFIXO + 'v15';
const PRECACHE = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png',
  './icon-maskable-512.png', './apple-touch-icon.png', './fonts/inter.woff2', './fonts/fraunces.woff2', './fonts/fraunces-italic.woff2'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE)
    .then(c => Promise.all(PRECACHE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))))
    .then(() => self.skipWaiting())
));

self.addEventListener('activate', e => e.waitUntil(
  // Só os caches deste app: o domínio é dividido com outros.
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXO) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
    .then(() => self.clients.matchAll({ type: 'window' }))
    .then(cs => cs.forEach(c => c.postMessage({ type: 'SW_UPDATED', cache: CACHE })))
));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  const guarda = res => {
    if (res && res.status === 200) { const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
    return res;
  };
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(guarda).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
  } else {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(guarda)));
  }
});
