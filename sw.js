// Offline režim hry Dobyj věž.
// Hra se načítá z mezipaměti hned (i bez internetu) a na pozadí si stáhne novější verzi,
// a jakmile ji má, hra se sama jednou znovu načte (od verze 2.0.1). Při vydání nové verze stačí zvýšit číslo v CACHE.
const CACHE = 'dobyj-vez-2.2.1';
const CORE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png'
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  // cache: 'reload' obejde mezipaměť prohlížeče, ať se stáhne opravdu nová verze
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const own = url.origin === location.origin;
  if (!own && !FONT_HOSTS.includes(url.hostname)) return;

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: own });
    const fresh = fetch(req)
      .then(res => {
        if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
        return res;
      })
      .catch(() => hit);
    if (hit) {
      e.waitUntil(fresh);
      return hit;
    }
    const res = await fresh;
    return res || (req.mode === 'navigate' ? cache.match('index.html') : Response.error());
  })());
});
