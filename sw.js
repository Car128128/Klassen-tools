// Hält die Klassen-Tools offline verfügbar. Lädt nur Dateien dieser Seite.
const CACHE = 'klassen-tools-6a1f0c3e7b';
const FILES = ["./", "index.html", "korallenriff/", "korallenriff/index.html", "korallenriff/manifest.webmanifest", "korallenriff/icon-180.png", "korallenriff/icon-192.png", "korallenriff/icon-512.png", "laermeisen/", "laermeisen/index.html", "laermeisen/manifest.webmanifest", "laermeisen/icon-180.png", "laermeisen/icon-192.png", "laermeisen/icon-512.png", "muendliche-noten/", "muendliche-noten/index.html", "muendliche-noten/manifest.webmanifest", "muendliche-noten/icon-180.png", "muendliche-noten/icon-192.png", "muendliche-noten/icon-512.png"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('klassen-tools-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then((res) => { if (res && res.ok) c.put(req, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    const res = await net;
    return res || new Response('Offline und noch nicht gespeichert.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }));
});
