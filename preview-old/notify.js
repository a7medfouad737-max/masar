/* مسار — الإشعارات والتذكيرات (محلي بالكامل، من غير سيرفر)
   بيشتغل على كل صفحة: يقرا إعدادات المستخدم من localStorage، يشوف التذكيرات اللي فاتت
   ويطلعها، ويجهّز اللي جاي وهو الموقع مفتوح. */
(function () {
  'use strict';

  var KEY = 'masar.notify';
  var SENT = 'masar.notify.sent';
  var CONTENT = 'masar.notify.content';
  var CACHE = 'masar-notify';

  var DEF = { on: false, examDay: true, examHour: true, newContent: true };

  function read(k, d) {
    try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; }
  }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }

  function settings() {
    var s = read(KEY, null);
    if (!s) return { on: DEF.on, examDay: DEF.examDay, examHour: DEF.examHour, newContent: DEF.newContent };
    return { on: !!s.on, examDay: s.examDay !== false, examHour: s.examHour !== false, newContent: s.newContent !== false };
  }
  function save(patch) {
    var s = settings();
    for (var k in patch) if (Object.prototype.hasOwnProperty.call(patch, k)) s[k] = patch[k];
    write(KEY, s);
    return s;
  }

  function supported() { return typeof Notification !== 'undefined'; }
  function permission() { return supported() ? Notification.permission : 'unsupported'; }

  function statusText() {
    var p = permission();
    if (p === 'unsupported') return 'المتصفح ده مش بيدعم الإشعارات.';
    if (p === 'granted') return 'الإشعارات مسموحة.';
    if (p === 'denied') return 'الإشعارات مرفوضة من إعدادات المتصفح.';
    return 'لسه ما اتسألتش عن الإشعارات.';
  }

  function reg() {
    if (!('serviceWorker' in navigator)) return Promise.resolve(null);
    return navigator.serviceWorker.getRegistration().then(function (r) {
      if (r && r.active) return r;
      if (location.protocol !== 'https:' && location.hostname !== 'localhost') return r || null;
      /* لو الـSW لسه بيتثبت، نستنى يبقى جاهز — من غير كده الإشعار بيضيع */
      return navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
        .then(function () { return navigator.serviceWorker.ready; })
        .then(function (rr) { return rr || r || null; })
        .catch(function () { return r || null; });
    }).catch(function () { return null; });
  }

  /* إظهار إشعار: من خلال الـservice worker لو موجود (بيشتغل والتاب في الخلفية)،
     وإلا Notification عادي. */
  function show(title, body, tag, url) {
    var opts = {
      body: body || '',
      tag: tag || 'masar',
      icon: 'icon-192.png',
      badge: 'icon-192.png',
      dir: 'rtl',
      lang: 'ar',
      data: { url: url || 'index.html' }
    };
    if (!supported() || Notification.permission !== 'granted') return Promise.resolve(false);
    return reg().then(function (r) {
      if (r && r.showNotification) {
        return r.showNotification(title, opts).then(function () { return true; }).catch(function () {
          try { new Notification(title, opts); return true; } catch (e) { return false; }
        });
      }
      try { new Notification(title, opts); return true; } catch (e) { return false; }
    }).catch(function () { return false; });
  }

  function request() {
    if (!supported()) return Promise.resolve('unsupported');
    if (Notification.permission === 'granted') return Promise.resolve('granted');
    if (Notification.permission === 'denied') return Promise.resolve('denied');
    return Notification.requestPermission().then(function (p) {
      if (p === 'granted') save({ on: true });
      return p;
    });
  }

  /* ---------- التذكيرات ---------- */
  function examReminders(now) {
    var list = [];
    var E = window.MASAR_EXAMS || [];
    E.forEach(function (e) {
      var st = new Date(e.start).getTime();
      if (now >= st) return;                       /* بدأ خلاص */
      if (settings().examDay) list.push({ key: e.id + ':day', at: st - 24 * 3600 * 1000, exam: e, kind: 'day' });
      if (settings().examHour) list.push({ key: e.id + ':hour', at: st - 3600 * 1000, exam: e, kind: 'hour' });
    });
    return list;
  }

  function fmtLeft(ms) {
    var p = window.MASAR_SPLIT ? window.MASAR_SPLIT(ms) : { d: Math.floor(ms / 86400000), h: Math.floor(ms / 3600000) % 24 };
    if (p.d > 0) return p.d + ' يوم و' + p.h + ' ساعة';
    if (p.h > 0) return p.h + ' ساعة';
    return Math.max(1, Math.floor(ms / 60000)) + ' دقيقة';
  }

  function title(e, kind) {
    var st = new Date(e.start).getTime(), left = st - Date.now();
    if (kind === 'hour') return 'فاضل ساعة على: ' + e.name;
    return (left > 12 * 3600 * 1000 ? 'بكرة امتحان: ' : 'امتحان قرب: ') + e.name;
  }
  function bodyText(e, kind, now) {
    var st = new Date(e.start).getTime(), left = st - now;
    return e.code + ' · الامتحان الساعة ' + e.start.slice(11, 16) + ' بتوقيت مصر' + (left > 0 ? ' · باقي ' + fmtLeft(left) : '');
  }

  /* يشوف التذكيرات المستحقة (فات وقتها أو جاء وقتها) ويطلعها مرة واحدة */
  function checkDue() {
    if (!settings().on || permission() !== 'granted') return 0;
    var now = Date.now(), sent = read(SENT, {}), n = 0;
    examReminders(now).forEach(function (r) {
      if (now < r.at) return;                       /* لسه بدري */
      if (sent[r.key]) return;                      /* اتبعت قبل كده */
      n++;
      /* بنسجّل إنه اتبعت بس لما يطلع فعلًا — عشان ما يضيعش لو الـSW لسه مش جاهز */
      show(title(r.exam, r.kind), bodyText(r.exam, r.kind, now), 'masar-' + r.key, 'exams.html').then(function (ok) {
        if (!ok) return;
        var s2 = read(SENT, {}); s2[r.key] = Date.now(); write(SENT, s2);
      });
    });
    return n;
  }

  /* مؤقتات داخل الصفحة للتذكيرات القريبة (بتشتغل والتاب مفتوح ولو مش ظاهر) */
  var timers = [];
  function scheduleTimers() {
    timers.forEach(function (t) { clearTimeout(t); });
    timers = [];
    if (!settings().on || permission() !== 'granted') return;
    var now = Date.now(), sent = read(SENT, {});
    examReminders(now).forEach(function (r) {
      if (sent[r.key]) return;
      var wait = r.at - now;
      if (wait <= 0 || wait > 6 * 3600 * 1000) return;   /* القريب بس */
      timers.push(setTimeout(function () {
        var s2 = read(SENT, {});
        if (s2[r.key]) return;
        show(title(r.exam, r.kind), bodyText(r.exam, r.kind, Date.now()), 'masar-' + r.key, 'exams.html').then(function (ok) {
          if (!ok) return;
          var s3 = read(SENT, {}); s3[r.key] = Date.now(); write(SENT, s3);
        });
      }, wait));
    });
  }

  /* ---------- محتوى جديد ---------- */
  function checkContent() {
    var n = (window.FILES || []).length;
    if (!n) return;
    var prev = read(CONTENT, null);
    if (prev == null) { write(CONTENT, n); return; }   /* أول مرة: نسجّل بس */
    if (n > prev && settings().on && settings().newContent && permission() === 'granted') {
      show('نزل محتوى جديد على مسار', 'بقى فيه ' + n + ' ملف بدل ' + prev + '. افتح الرئيسية تشوف الجديد.', 'masar-content', 'index.html');
    }
    if (n !== prev) write(CONTENT, n);
  }

  /* ---------- نسخة التذكيرات للـservice worker (عشان periodicsync) ---------- */
  function snapshot() {
    if (!('caches' in window)) return Promise.resolve();
    var now = Date.now(), sent = read(SENT, {});
    var payload = {
      on: settings().on,
      permission: permission(),
      reminders: examReminders(now).filter(function (r) { return !sent[r.key]; }).map(function (r) {
        return { key: r.key, at: r.at, title: title(r.exam, r.kind), body: bodyText(r.exam, r.kind, now), url: 'exams.html' };
      }),
      updated: now
    };
    return caches.open(CACHE).then(function (c) {
      return c.put(new Request('reminders.json'), new Response(JSON.stringify(payload), { headers: { 'Content-Type': 'application/json' } }));
    }).catch(function () { });
  }

  function periodicSync() {
    if (!('serviceWorker' in navigator) || !('periodicSync' in (navigator.serviceWorker && navigator.serviceWorker))) return;
    reg().then(function (r) {
      if (!r || !r.periodicSync) return;
      if (permission() !== 'granted') return;
      r.periodicSync.register('masar-check', { minInterval: 12 * 3600 * 1000 }).catch(function () { });
    }).catch(function () { });
  }

  function tickAll() { checkDue(); scheduleTimers(); checkContent(); snapshot(); }

  function boot() {
    if (!supported()) return;
    try { checkContent(); } catch (e) { }
    tickAll();
    try { periodicSync(); } catch (e) { }
    setInterval(function () { try { tickAll(); } catch (e) { } }, 5 * 60 * 1000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { try { tickAll(); } catch (e) { } } });
  }

  window.MASAR_NOTIFY = {
    settings: settings, save: save, permission: permission, statusText: statusText,
    request: request, show: show, checkDue: checkDue, scheduleTimers: scheduleTimers,
    checkContent: checkContent, snapshot: snapshot, periodicSync: periodicSync,
    reminders: examReminders, refresh: tickAll
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
