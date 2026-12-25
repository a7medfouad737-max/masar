/* مسار — service worker (offline) */
const VER = 'masar-v9-22';
const CORE = [
  './', './index.html', './subject.html', './lesson.html', './quiz.html', './review.html',
  './mistakes.html', './daily.html', './exam.html', './quickreview.html', './about.html',
  './notes.html', './search.html', './examsoon.html', './explain.html', './sleep.html', './share.html',
  './study.html', './catalog.html', './progress.html', './week.html', './sync.html',
  './styles.css', './styles-c.css', './phase56.css', './app-c.js', './phase4.js', './phase5.js', './phase6.js', './auth.js', './auth.css', './firebase-config.js', './data.js', './rights-quiz.js', './anatomy-quiz.js', './chem-quiz.js', './physics-quiz.js', './mechanics-review.js', './exams.js', './exams.css', './notify.js', './exams.html', './alerts.html', './lastday.html', './lastday.js', './dash.html', './dash.js',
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
      const net = fetch(req).then(r => { if (r && r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
      if (req.destination === 'script' || req.destination === 'style') {
        const r = await net;
        if (r) return r;
        const hitS = await c.match(req);
        return hitS || new Response('', { status: 504 });
      }
      const hit = await c.match(req);
      if (hit) { net; return hit; }
      const r2 = await net;
      return r2 || new Response('', { status: 504 });
    })());
  }
});

/* ---------- الإشعارات ---------- */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './index.html';
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) {
      if (c.url.indexOf(url) !== -1 && 'focus' in c) return c.focus();
    }
    if (self.clients.openWindow) return self.clients.openWindow(url);
  })());
});

/* فحص التذكيرات في الخلفية لما المتصفح يسمح (best effort، مش مضمون) */
self.addEventListener('periodicsync', e => {
  if (e.tag !== 'masar-check') return;
  e.waitUntil((async () => {
    try {
      const c = await caches.open('masar-notify');
      const r = await c.match(new Request('reminders.json'));
      if (!r) return;
      const data = await r.json();
      if (!data || !data.on || data.permission !== 'granted') return;
      const now = Date.now();
      const due = (data.reminders || []).filter(x => x.at <= now);
      for (const d of due) {
        await self.registration.showNotification(d.title, {
          body: d.body, tag: 'masar-' + d.key, icon: 'icon-192.png', badge: 'icon-192.png',
          dir: 'rtl', lang: 'ar', data: { url: d.url || 'exams.html' }
        });
      }
      if (due.length) {
        const keys = due.map(d => d.key);
        data.reminders = (data.reminders || []).filter(x => keys.indexOf(x.key) === -1);
        data.updated = now;
        await c.put(new Request('reminders.json'), new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } }));
      }
    } catch (err) { }
  })());
});
