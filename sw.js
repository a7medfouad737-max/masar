/* KEEP: OneSignal Web Push — لازم يفضل في نفس الملف ده */
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
/* مسار — service worker (offline) */
const VER = 'masar-v41-publish762';
const CORE = [
  './', './index.html', './subject.html', './lesson.html', './quiz.html', './review.html',
  './mistakes.html', './daily.html', './exam.html', './quickreview.html', './about.html',
  './notes.html', './search.html', './examsoon.html', './explain.html', './sleep.html', './share.html',
  './study.html', './catalog.html', './progress.html', './week.html', './sync.html',
  './styles.css', './styles-c.css', './phase56.css', './app-c.js', './phase4.js', './phase5.js', './phase6.js', './auth.js', './auth.css', './firebase-config.js', './data.js', './data-core.js', './data-lessons.js', './find.html', './find.js', './counts.js', './rights-quiz.js', './anatomy-quiz.js', './chem-quiz.js', './physics-quiz.js', './mechanics-review.js', './exams.js', './exams.css', './notify.js', './exams.html', './alerts.html', './lastday.html', './lastday.js', './dash.html', './dash.js',
  './manifest.json', './icon-192.png', './icon-512.png', './push.js',
  './summaries.html', './summaries.js', './summaries-data.js',
  './glossary.html', './glossary.js', './glossary-data.js',
  './mindmap.html', './mindmap.js', './testme.js', './audio.js', './labelme.js', './shareimg.js', './quality-detail.js', './anatomy-detail.js', './detail-more.js', './quality-quiz.js',
  './recent.js', './daily-questions.json', './exams.js',
  './fonts.css',
  './fonts/amiri-400-1.woff2',
  './fonts/amiri-400-2.woff2',
  './fonts/amiri-400-3.woff2',
  './fonts/amiri-700-4.woff2',
  './fonts/amiri-700-5.woff2',
  './fonts/amiri-700-6.woff2',
  './fonts/tajawal-400-7.woff2',
  './fonts/tajawal-400-8.woff2',
  './fonts/tajawal-500-10.woff2',
  './fonts/tajawal-500-9.woff2',
  './fonts/tajawal-700-11.woff2',
  './fonts/tajawal-700-12.woff2',
  './fonts/tajawal-800-13.woff2',
  './fonts/tajawal-800-14.woff2',
  /* نبض: صفحات وأصول الشكل الجديد */
  './looks.js', './prefs.js', './start.html', './chat.html', './chat-nabd.js', './leaderboard.html',
  './leaderboard-nabd.js', './competitions.html', './competitions-nabd.js', './account.html',
  './account.js', './account-nabd.js', './flashcards.html', './flash-nabd.js', './mind-map.html',
  './mindmap-nabd.js', './mindmaps-data.js', './nabd.js', './catalog-nabd.js', './subject-nabd.js',
  './lesson-nabd.js', './quiz-nabd.js', './bank-nabd.js', './qpreview.js', './qbank.js', './ask-key.js',
  './styles-nabd.css', './styles-nabd-auth.css', './styles-nabd-bank.css', './styles-nabd-board.css',
  './styles-nabd-catalog.css', './styles-nabd-chat.css', './styles-nabd-comp.css', './styles-nabd-flash.css',
  './styles-nabd-home.css', './styles-nabd-lesson.css', './styles-nabd-mind.css', './styles-nabd-quiz.css',
  './styles-nabd-subject.css', './styles-account.css',
  './new.html', './new-nabd.js', './newdata.js', './styles-nabd-new.css',
  './features.html', './features-nabd.js', './styles-nabd-feat.css',
  './suborder.js',
  './nabd-legacy.js',
  './styles-nabd-legacy.css',
  /* الشكل «بنفسج حريري» — عشان يشتغل أوفلاين من أول زيارة */
  './silk.css', './silk.js', './silk-fonts.css', './styles-silk-acc.css',
  './nabd-chrome.css', './masar-redesign.css', './masar-redesign.js', './whats-new.html',
  './nabd-chrome.js',
  './styles-nabd-who.css',
  './who-nabd.js',
  './who.html',
];

/* صور الشرح المفصّل — تتحمّل مرة واحدة عشان الدروس تشتغل أوفلاين */
const IMGS = [
  './img/anatomy-l1-excretory.webp',
  './img/anatomy-l1-histology.webp',
  './img/anatomy-l1-kidney.webp',
  './img/anatomy-l1-nephron.webp',
  './img/anatomy-l1-raas.webp',
  './img/anatomy-l2-glands.webp',
  './img/anatomy-l2-histology.webp',
  './img/anatomy-l2-parts.webp',
  './img/anatomy-l2-tract.webp',
  './img/q1-juran-trilogy.webp',
  './img/q1-mindmap.webp',
  './img/q1-pdca-flow.webp',
  './img/q1-service-scale.webp',
  './img/q1-shewhart-cycle.webp',
  './img/q2-deming-cycle.webp',
  './img/q2-fishbone.webp',
  './img/q2-juran-trilogy.webp',
  './img/q2-mindmap.webp',
  './img/q2-pdca.webp',
  './img/q2-timeline.webp',
  './img/q3-accreditation.webp',
  './img/q3-dims1.webp',
  './img/q3-dims2.webp',
  './img/q3-mindmap.webp',
  './img/q3-pioneers.webp',
  './img/q3-policy.webp',
  './img/q4-gap.webp',
  './img/q4-method.webp',
  './img/q4-mindmap.webp',
  './img/q4-pathway.webp',
  './img/q4-swot.webp',
  './img/q4-tools.webp',
  './img/q5-capacity.webp',
  './img/q5-goals.webp',
  './img/q5-mindmap.webp',
  './img/q5-path.webp',
  './img/q5-swot.webp',
  './img/q5-tools.webp',
  './img/q6-capacity.webp',
  './img/q6-effectiveness.webp',
  './img/q6-evidence.webp',
  './img/q6-mindmap.webp',
  './img/q6-plans.webp',
    './img/q6-pyramid.webp',
  './img/q7-chain.webp',
  './img/q7-inputs.webp',
  './img/q7-levels.webp',
  './img/q7-mindmap.webp',
  './img/q7-processes.webp',
  './img/q7-system.webp',
  './img/q8-cycle.webp',
  './img/q8-elements.webp',
  './img/q8-gap.webp',
  './img/q8-internal.webp',
  './img/q8-mindmap.webp',
  './img/q8-pest.webp',
  './img/r1-core.webp',
  './img/r1-four.webp',
  './img/r1-generations.webp',
  './img/r1-mindmap.webp',
  './img/r1-timeline.webp',
  './img/r2-compare.webp',
  './img/r2-mindmap.webp',
  './img/r2-timeline.webp',
  './img/r2-tower.webp',
  './img/r3-dates.webp',
  './img/r3-mindmap.webp',
  './img/r3-progressive.webp',
  './img/r3-treaties.webp',
  './img/r4-connected.webp',
  './img/r4-detainee.webp',
  './img/r4-expression.webp',
  './img/r4-trial.webp',
  './img/r6-council.webp',
  './img/r6-justice.webp',
  './img/r6-mandates.webp',
  './img/r6-treatybodies.webp',
  './img/r7-international.webp',
  './img/r7-types.webp',
  './img/r7-why.webp',
  './img/r8-ai.webp',
  './img/r8-environment.webp',
  './img/r8-refugees.webp',
  './img/r8-security.webp',
];

/* التثبيت بقى خفيف عن قصد: بنثبّت الهيكل الأساسي بس، والباقي بيتحمّل في الخلفية بعد التفعيل.
   السبب: OneSignal بيستنى الـSW الجديد يتفعّل قبل ما يكمّل الاشتراك، ولما التثبيت كان بيستنى
   تحميل ~١٥٠ ملف، التفعيل كان بيتأخر دقايق (أو للأبد لو ملف واحد علّق) فالاشتراك يقف عند «بنفعّل…». */
const SHELL = ['./', './index.html', './styles.css', './styles-c.css', './app-c.js', './data.js'];

self.addEventListener('install', e => {
  /* نفعّل على طول — من غير ما نستنى تحميل الكاش */
  self.skipWaiting();
  e.waitUntil((async () => {
    try {
      const c = await caches.open(VER);
      await Promise.all(SHELL.map(async u => { try { await c.add(new Request(u, { cache: 'reload' })); } catch (err) { } }));
    } catch (err) { }
  })());
});

/* تحميل باقي الملفات في الخلفية بعد التفعيل (مش بيعطّل حاجة) */
async function warm() {
  try {
    const c = await caches.open(VER);
    await Promise.all(CORE.map(async u => {
      try { if (!(await c.match(u))) await c.add(new Request(u, { cache: 'reload' })); } catch (err) { }
    }));
    await Promise.all(IMGS.map(async u => {
      try { if (!(await c.match(u))) await c.add(new Request(u, { cache: 'reload' })); } catch (err) { }
    }));
  } catch (err) { }
}

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    /* نمسح بس كاشات مسار القديمة — مش كاش أي تطبيق تاني على نفس الدومين،
       وكاش التنبيهات (masar-notify) ميتلمسش */
    await Promise.all(keys.filter(k => k !== VER && k.indexOf('masar-') === 0 && k.indexOf('masar-notify') !== 0).map(k => caches.delete(k)));
    await self.clients.claim();
    warm();                     /* من غير await — بيشتغل في الخلفية */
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
        if (fresh && fresh.ok) { const c = await caches.open(VER); c.put(req, fresh.clone()).catch(function () { }); }
        return fresh;
      } catch (err) {
        const c2 = await caches.open(VER);
        const hit = (await c2.match(req, { ignoreSearch: true })) || (await c2.match(req)) || (await caches.match(req, { ignoreSearch: true })) || (await caches.match('./index.html'));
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
        const hitS = (await c.match(req)) || (await c.match(req, { ignoreSearch: true }));
        return hitS || new Response('', { status: 504 });
      }
      const hit = (await c.match(req)) || (await c.match(req, { ignoreSearch: true }));
      if (hit) { net; return hit; }
      const r2 = await net;
      return r2 || new Response('', { status: 504 });
    })());
  }
});

/* ---------- الإشعارات ---------- */
self.addEventListener('notificationclick', e => {
  /* إشعارات OneSignal بتتعامل في الـSDK بتاعها — منلمسهاش هنا */
  const nd = e.notification.data;
  if (!nd || nd.onesignal || !nd.url) return;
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
