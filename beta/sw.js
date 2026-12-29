/* ============================================================
   مسار · service worker البيتا — سكوپ /masar/beta/ بس.
   شبكة أولًا دايمًا: أي صفحة أو ملف بيتجاب من السيرفر، والكاش
   للطوارئ بس (لو النت قطع). عشان مفيش نسخة قديمة تظهر لأحمد.
   ============================================================ */
const VER = 'masar-beta-v1';

self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (ks) {
        return Promise.all(ks.filter(function (k) { return k.indexOf('masar-beta') === 0 && k !== VER; })
          .map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(function (res) {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(VER).then(function (c) { c.put(req, copy); }).catch(function () {});
        }
        return res;
      })
      .catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || caches.match(req, { ignoreSearch: true }) || new Response('', { status: 504 });
        });
      })
  );
});
