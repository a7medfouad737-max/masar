/* مسار — service worker (offline) */
const VER = 'masar-v7-7';
const CORE = [
  './', './index.html', './subject.html', './lesson.html', './quiz.html', './review.html',
  './mistakes.html', './daily.html', './exam.html', './quickreview.html', './about.html',
  './notes.html', './search.html', './examsoon.html', './explain.html', './sleep.html', './share.html',
  './study.html', './catalog.html', './progress.html', './week.html', './sync.html',
  './styles.css', './styles-c.css', './phase56.css', './app-c.js', './phase4.js', './phase5.js', './phase6.js', './auth.js', './auth.css', './firebase-config.js', './admin.js', './admin.html', './data.js',
  './manifest.json', './icon-192.png', './icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VER);
    for (const u of CORE) { try { await c.add(new Request(u, { cache: 'reload' })); } catch (err) {} }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== VER).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => { if (e.data === 'skip-waiting') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === location.origin;

  if (req.mode === 'navigate' || (same && req.destination === 'document')) {
    e.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const c = await caches.open(VER); c.put(req, fresh.clone());
        return fresh;
      } catch (err) {
        const hit = await caches.match(req) || await caches.match('./index.html');
        return hit || new Response('offline', { status: 503 });
      }
    })());
    return;
  }

  if (same) {
    e.respondWith((async () => {
      const c = await caches.open(VER);
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r && r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
      if (hit) { net; return hit; }
      const r = await net;
      return r || new Response('', { status: 504 });
    })());
  }
});
