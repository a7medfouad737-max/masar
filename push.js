/* مسار — إشعارات Web Push (OneSignal)
   بيشتغل على المتصفح أو الموقع مقفول: الإشعار بيوصلك من خدمة Push نفسها،
   مش محتاج الصفحة تكون مفتوحة.
   الزرار بيظهر لحد ما المستخدم يسمح، وبيختفي بعد التفعيل. */
(function () {
  'use strict';

  /* ---------- تشخيص (بيشتغل بس مع ?pushdebug=1) ---------- */
  var DEBUG = /[?&]pushdebug=1/.test(location.search);
  var lastErr = '';
  var T = { sdk: '—', cb: false, initStart: false, initEnd: false, swScope: '', swActive: null, subCheck: '—' };
  window.__swCalls = window.__swCalls || [];
  if (DEBUG) {
    try {
      var _reg = navigator.serviceWorker.register.bind(navigator.serviceWorker);
      navigator.serviceWorker.register = function (u, o) {
        window.__swCalls.push(String(u) + ' | scope=' + ((o && o.scope) || ''));
        return _reg(u, o).then(function (r) { window.__swCalls.push('OK ' + String(u)); return r; },
          function (e) { window.__swCalls.push('FAIL ' + String(u) + ' ' + (e && e.message)); throw e; });
      };
    } catch (e) { }
    window.addEventListener('unhandledrejection', function (ev) {
      var r = ev.reason || {};
      if (/onesignal|push|subscription|service worker/i.test(String(r.message || r))) {
        lastErr = String(r.message || r).slice(0, 160);
      }
    });
    window.addEventListener('error', function (ev) {
      if (/onesignal/i.test(String(ev.message || ''))) lastErr = String(ev.message).slice(0, 160);
    });
  }

  var APP_ID = 'db81d12d-614a-40b5-804f-8bbc91716f7c';
  var SAFARI_ID = 'web.onesignal.auto.424123c9-df63-4140-aac8-764c37d1fc19';
  var SDK_SRC = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';

  function basePath() {
    try { return new URL('.', location.href).pathname; } catch (e) { return '/masar/'; }
  }

  function isIOS() {
    var ua = navigator.userAgent || '';
    if (/iPad|iPhone|iPod/.test(ua)) return true;
    return navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  }
  function isStandalone() {
    try {
      return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
        navigator.standalone === true;
    } catch (e) { return false; }
  }
  function supported() {
    return ('serviceWorker' in navigator) && ('PushManager' in window) && ('Notification' in window);
  }

  /* ---------- تحميل SDK ---------- */
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  if (!document.querySelector('script[data-onesignal]')) {
    var sc = document.createElement('script');
    sc.src = SDK_SRC;
    sc.defer = true;
    sc.setAttribute('data-onesignal', '1');
    sc.onload = function () { T.sdk = 'اتحمّل'; };
    sc.onerror = function () { T.sdk = 'فشل'; lastErr = 'SDK ما اتحمّلش'; render(); };
    document.head.appendChild(sc);
  }

  var OS = null;          /* مرجع OneSignal بعد التهيئة */
  var ready = false;      /* التهيئة خلصت */
  var waiters = [];

  window.OneSignalDeferred.push(async function (OneSignal) {
    T.cb = true;
    try {
      if (DEBUG) { try { OneSignal.Debug.setLogLevel('trace'); } catch (e) { } }
      T.initStart = true;
      await OneSignal.init({
        appId: APP_ID,
        safari_web_id: SAFARI_ID,
        serviceWorkerPath: basePath() + 'sw.js',
        serviceWorkerParam: { scope: basePath() },
        notifyButton: { enable: false },
        allowLocalhostAsSecureOrigin: true,
        welcomeNotification: { disable: true }
      });
      /* مفيش أي برومبت تلقائي — الإذن بيطلب من زرار المستخدم بس */
      try { OneSignal.Slidedown && OneSignal.Slidedown.close && OneSignal.Slidedown.close(); } catch (e) { }
    } catch (e) { }
    T.initEnd = true;
    OS = OneSignal;
    ready = true;
    try {
      OneSignal.User.PushSubscription.addEventListener('change', function () { render(); });
    } catch (e) { }
    waiters.splice(0).forEach(function (fn) { try { fn(OneSignal); } catch (e) { } });
    render();
    autoOptIn();
  });

  function whenReady(fn) {
    if (ready) { try { fn(OS); } catch (e) { } return; }
    waiters.push(fn);
  }

  /* ---------- حالة الإذن ---------- */
  function permission() {
    if (!supported()) return 'unsupported';
    try {
      if (OS && OS.Notifications && typeof OS.Notifications.permission === 'boolean') {
        return OS.Notifications.permission ? 'granted' : 'default';
      }
    } catch (e) { }
    return Notification.permission;
  }

  /* ---------- الحالة الحقيقية للاشتراك (مش بس إذن المتصفح) ---------- */
  function rawPermission() {
    if (!supported()) return 'unsupported';
    try { return Notification.permission; } catch (e) { return 'default'; }
  }

  /* optedIn + id من OneSignal: دول اللي بيقولوا إن الاشتراك متسجل فعلًا */
  function sub() {
    try {
      var ps = OS && OS.User && OS.User.PushSubscription;
      if (!ps) return { known: false, optedIn: null, id: null, ok: false };
      var id = ps.id || null;
      var optedIn = (typeof ps.optedIn === 'boolean') ? ps.optedIn : null;
      return { known: true, optedIn: optedIn, id: id, ok: !!(optedIn && id) };
    } catch (e) { return { known: false, optedIn: null, id: null, ok: false }; }
  }

  /* لو الإذن موجود والاشتراك مش متسجل: نكمّل التسجيل من غير أي ضغطة */
  var autoTried = false;
  function autoOptIn() {
    if (autoTried) return;
    autoTried = true;
    if (rawPermission() !== 'granted') return;
    if (sub().ok) return;
    optInNow();
  }

  /* تأكد إن فيه service worker متسجل قبل الاشتراك (بيغطي حالة ما الإذن يتقبل في نفس الجلسة) */
  function ensureSW() {
    return new Promise(function (resolve) {
      try {
        if (!('serviceWorker' in navigator)) return resolve(false);
        navigator.serviceWorker.getRegistration(basePath()).then(function (r) {
          if (r && (r.active || r.installing || r.waiting)) return resolve(true);
          navigator.serviceWorker.register(basePath() + 'sw.js?appId=' + APP_ID + '&sdkVersion=160902', { scope: basePath() })
            .then(function () { resolve(true); })
            .catch(function (e) { lastErr = 'تسجيل الـSW فشل: ' + String((e && e.message) || e).slice(0, 120); resolve(false); });
        }).catch(function () { resolve(false); });
      } catch (e) { resolve(false); }
    });
  }

  /* إعادة تسجيل: بيفصل الاشتراك وبيرجع يوصله، عشان السيرفر يعرف الجهاز من جديد */
  function resync() {
    return new Promise(function (resolve) {
      whenReady(async function (OneSignal) {
        try { await OneSignal.User.PushSubscription.optOut(); } catch (e) { }
        await new Promise(function (r) { setTimeout(r, 1500); });
        try { await OneSignal.User.PushSubscription.optIn(); } catch (e) { }
        for (var k = 0; k < 8 && !sub().ok; k++) { await new Promise(function (r) { setTimeout(r, 700); }); }
        render();
        resolve(sub().ok);
      });
    });
  }

  function optInNow() {
    return new Promise(function (resolve) {
      whenReady(async function (OneSignal) {
        await ensureSW();
        try {
          await OneSignal.User.PushSubscription.optIn();
        } catch (e) { lastErr = String((e && e.message) || e).slice(0, 160); }
        /* الاشتراك مش فوري دايمًا — نستنى شوية ونتأكد من id */
        for (var k = 0; k < 6; k++) {
          if (sub().ok) break;
          await new Promise(function (r) { setTimeout(r, 700); });
        }
        if (!sub().ok && !lastErr) lastErr = 'الاشتراك ما اتسجلش (id فاضي)';
        render();
        resolve(sub().ok);
      });
    });
  }

  /* ---------- طلب الإذن ---------- */
  function enable() {
    return new Promise(function (resolve) {
      whenReady(async function (OneSignal) {
        try {
          var ok = await OneSignal.Notifications.requestPermission();
          if (ok) {
            await ensureSW();
            try { await OneSignal.User.PushSubscription.optIn(); } catch (e) { }
            for (var k = 0; k < 6 && !sub().ok; k++) {
              await new Promise(function (r) { setTimeout(r, 700); });
            }
          }
          if (!ok) {
            /* لو المتصفح رافض خالص، مفيش حاجة تتعمل غير إننا نقوله */
            if (Notification.permission === 'denied') { render(); }
          }
          render();
          resolve(!!ok);
        } catch (e) { resolve(false); }
      });
      /* لو الـSDK اتأخر أكتر من ٨ ثواني، نطلب الإذن الأصلي على الأقل */
      setTimeout(function () {
        if (!ready && supported()) {
          try { Notification.requestPermission().then(function () { render(); resolve(Notification.permission === 'granted'); }); } catch (e) { resolve(false); }
        }
      }, 8000);
    });
  }

  /* ---------- الواجهة ---------- */
  var CSS = '' +
    '.push-card{display:flex;gap:12px;align-items:center;background:var(--paper,#fff);' +
    'border:1.5px solid var(--line,#E7DFD2);border-radius:20px;padding:14px;margin:14px 0;' +
    'box-shadow:0 6px 18px rgba(35,35,91,.06)}' +
    '.push-card .pc-ico{flex:0 0 auto;width:42px;height:42px;border-radius:14px;display:flex;align-items:center;' +
    'justify-content:center;background:#FFF1E3;color:var(--terra,#F2762E);font-size:20px}' +
    '.push-card .pc-txt{flex:1 1 auto;min-width:0}' +
    '.push-card b{display:block;font-size:14.5px;font-weight:800;color:var(--ink,#23235B);margin-bottom:2px}' +
    '.push-card span{display:block;font-size:12px;font-weight:600;line-height:1.7;color:var(--ink-soft,#6B6B85)}' +
    '.push-card button{flex:0 0 auto;border:0;border-radius:14px;padding:11px 15px;font-family:inherit;' +
    'font-size:13.5px;font-weight:800;background:var(--terra,#F2762E);color:#fff;cursor:pointer;white-space:nowrap}' +
    '.push-card button[disabled]{opacity:.6}' +
    '.push-card .pc-x{flex:0 0 auto;border:0;background:transparent;color:var(--ink-soft,#6B6B85);' +
    'font-size:18px;line-height:1;padding:4px 6px;cursor:pointer}' +
    '.push-ok{display:flex;gap:10px;align-items:center;background:#E8F5EF;border:1px solid #BFE3D5;' +
    'border-radius:16px;padding:11px 14px;margin:12px 0;font-size:12.5px;font-weight:800;color:#2E8B7A}' +
    '@media(max-width:420px){.push-card{flex-wrap:wrap}.push-card button{width:100%}}';

  var CSS2 = '' +
    /* المودال بيفتح في الطبقة العليا (dialog) عشان يبان فوق أي حاجة مهما كان الـtransform */
    '.push-modal{border:0;padding:0;background:transparent;max-width:calc(100vw - 32px);max-height:100vh;overflow:visible}' +
    '.push-modal::backdrop{background:rgba(35,35,91,.45)}' +
    '.push-fallback{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;' +
    'padding:18px;background:rgba(35,35,91,.45);overflow:auto;-webkit-overflow-scrolling:touch}' +
    '.pm-card{width:100%;max-width:360px;background:var(--paper,#fff);border:1.5px solid var(--line,#E7DFD2);' +
    'border-radius:22px;padding:22px 20px;text-align:center;box-shadow:0 18px 40px rgba(35,35,91,.22);box-sizing:border-box}' +
    '.pm-ico{width:52px;height:52px;border-radius:18px;background:#FFF1E3;color:var(--terra,#F2762E);' +
    'display:flex;align-items:center;justify-content:center;font-size:24px;margin:0 auto 12px}' +
    '.pm-card h3{margin:0 0 6px;font-size:17px;font-weight:800;color:var(--ink,#23235B)}' +
    '.pm-card p{margin:0 0 16px;font-size:13px;font-weight:600;line-height:1.8;color:var(--ink-soft,#6B6B85)}' +
    '.pm-card .pm-yes{display:block;width:100%;border:0;border-radius:16px;padding:15px;font-family:inherit;' +
    'font-size:15.5px;font-weight:800;background:var(--terra,#F2762E);color:#fff;cursor:pointer}' +
    '.pm-card .pm-yes[disabled]{opacity:.6}' +
    '.pm-card .pm-no{display:block;width:100%;border:0;background:transparent;color:var(--ink-soft,#6B6B85);' +
    'font-family:inherit;font-size:13px;font-weight:700;padding:12px 0 0;cursor:pointer}' +
    '@media(max-width:380px){.pm-card{padding:18px 16px}.pm-card h3{font-size:16px}}';

  function style() {
    if (document.getElementById('push-css')) return;
    var st = document.createElement('style');
    st.id = 'push-css';
    st.textContent = CSS + CSS2;
    document.head.appendChild(st);
  }

  function host() {
    /* صفحة التنبيهات: فوق خالص. غير كده: تحت الهيرو/البحث في الرئيسية */
    var a = document.getElementById('nbody');
    if (a) return { el: a, pos: 'afterbegin' };
    var d = document.getElementById('duecard');
    if (d && d.parentNode) return { el: d, pos: 'beforebegin' };
    var w = document.querySelector('.wrap');
    if (w) return { el: w, pos: 'afterbegin' };
    return null;
  }

  function showOK() {
    var page = document.body && document.body.dataset ? document.body.dataset.page : '';
    if (page !== 'alerts') return;
    if (document.getElementById('pushOK')) return;
    var h = host();
    if (!h) return;
    style();
    var d = document.createElement('div');
    d.id = 'pushOK';
    d.className = 'push-ok';
    var sid = sub().id || '';
    d.innerHTML = '✓ إشعارات مسار مفعّلة على الجهاز ده — هتوصلك حتى لو الموقع مقفول.' +
      (sid ? '<span style="font-weight:600;opacity:.65;margin-inline-start:6px">#' + sid.slice(0, 8) + '</span>' : '');
    h.el.insertAdjacentElement(h.pos === 'afterbegin' ? 'afterbegin' : 'beforebegin', d);
  }

  /* ---------- تذكير الإشعارات: مودال بيظهر لوحده أول ما الموقع يفتح ---------- */
  var SNOOZE_KEY = 'masar.push.snooze';
  var SNOOZE_DAYS = 7;

  function snoozed() {
    try {
      var t = parseInt(localStorage.getItem(SNOOZE_KEY) || '0', 10) || 0;
      return (Date.now() - t) < SNOOZE_DAYS * 86400000;
    } catch (e) { return false; }
  }
  function snooze() { try { localStorage.setItem(SNOOZE_KEY, String(Date.now())); } catch (e) { } }
  /* قفل نهائي: لو المستخدم قفل الشريط، ما يتعرضش تاني */
  var DISMISS_KEY = 'masar.push.dismissed';
  function dismissed() { try { return localStorage.getItem(DISMISS_KEY) === '1'; } catch (e) { return false; } }
  function dismiss() { try { localStorage.setItem(DISMISS_KEY, '1'); } catch (e) { } }

  function closeModal() {
    var m = document.getElementById('pushModal');
    if (!m) return;
    try { if (m.close && m.open) m.close(); } catch (e) { }
    m.remove();
  }

  function openModal() {
    if (document.getElementById('pushModal')) return;
    var page = document.body && document.body.dataset ? document.body.dataset.page : '';
    if (page !== 'home') return;                 /* المودال في الرئيسية بس */
    if (permission() !== 'default') return;      /* متسمح بيه خلاص أو مرفوض */
    if (dismissed()) return;
    if (snoozed()) return;
    style();

    var iosHint = isIOS() && !isStandalone();
    /* كارت بينزلق من تحت — مش مودال: الصفحة تفضل مقروءة ومستخدمة وراه */
    var m = document.createElement('div');
    m.className = 'push-modal push-sheet';
    m.id = 'pushModal';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'false');
    m.setAttribute('aria-labelledby', 'pmTitle');
    m.innerHTML =
      '<div class="pm-card">' +
        '<button type="button" class="pm-x" id="pmX" aria-label="إغلاق">×</button>' +
        '<div class="pm-ico">🔔</div>' +
        '<h3 id="pmTitle">خلّي مسار يفتكرك</h3>' +
        (iosHint
          ? '<p>على آيفون لازم تضيف مسار للشاشة الرئيسية الأول: زرار المشاركة ← «إضافة إلى الشاشة الرئيسية»، وبعدين افتحه من هناك وفعّل الإشعارات.</p>' +
            '<button type="button" class="pm-yes" id="pmYes">تمام، فهمت</button>'
          : '<p>إشعار بيوصلك أول ما ينزل ملف أو محاضرة جديدة — حتى لو الموقع مقفول.</p>' +
            '<button type="button" class="pm-yes" id="pmYes">فعّل الإشعارات</button>' +
            '<button type="button" class="pm-no" id="pmNo">مش دلوقتي</button>') +
      '</div>';
    /* كارت في تدفق الصفحة بعد الهيرو — مش طبقة فوق المحتوى، عشان ما يغطّيش كارت الامتحان */
    var hero = document.querySelector('.v2-hero, .a-hero, #hero, .hero');
    var wrap = document.querySelector('.wrap') || document.body;
    if (hero && hero.parentNode) hero.parentNode.insertBefore(m, hero.nextSibling);
    else wrap.insertBefore(m, wrap.firstChild);

    var yes = m.querySelector('#pmYes');
    yes.addEventListener('click', function () {
      if (iosHint) { snooze(); closeModal(); return; }
      yes.disabled = true; yes.textContent = 'بنفعّل…';
      enable().then(function (ok) {
        closeModal();
        if (!ok) { yes.disabled = false; yes.textContent = 'فعّل الإشعارات'; }
        render();
      });
    });
    var no = m.querySelector('#pmNo');
    if (no) no.addEventListener('click', function () { dismiss(); closeModal(); });
    var x = m.querySelector('#pmX');
    if (x) x.addEventListener('click', function () { dismiss(); closeModal(); });
    m.addEventListener('cancel', function (ev) { ev.preventDefault(); dismiss(); closeModal(); });
    document.addEventListener('keydown', function esc(ev) {
      if (ev.key === 'Escape') { dismiss(); closeModal(); document.removeEventListener('keydown', esc); }
    });
  }

  /* ---------- واجهة الحالة: بتعتمد على الاشتراك الفعلي مش على إذن المتصفح ---------- */
  function wireGo(b, kind) {
    b.addEventListener('click', function () {
      var txt = b.textContent;
      b.disabled = true; b.textContent = 'بنفعّل…';
      var p = kind === 'ask' ? enable() : optInNow();
      p.then(function () {
        if (!sub().ok) { b.disabled = false; b.textContent = txt; }
        render();
      });
    });
  }

  function wireX(card) {
    var x = card.querySelector('#pushX');
    if (!x) return;
    x.addEventListener('click', function () {
      try { sessionStorage.setItem('masar.push.hide', '1'); } catch (e) { }
      card.remove();
    });
  }

  function renderCard(kind) {
    var page = document.body && document.body.dataset ? document.body.dataset.page : '';
    var card = document.getElementById('pushCard');
    var title = 'خلّي مسار يفتكرك';
    var body = 'إشعار بيوصلك على تليفونك أول ما ينزل ملف أو محاضرة جديدة — حتى لو الموقع مقفول.';
    var btn = 'اسمح بالإشعارات';
    var label = '';

    if (kind === 'denied') {
      title = 'الإشعارات مرفوضة';
      body = 'الإشعارات مرفوضة للموقع ده. افتح إعدادات المتصفح ← إعدادات الموقع ← الإشعارات وسمح لمسار، وبعدين حدّث الصفحة.';
      btn = '';
    } else if (kind === 'pending') {
      title = 'الإشعارات مسموحة — فاضل التسجيل';
      body = 'المتصفح سامح بالإشعارات، بس الاشتراك نفسه لسه مش متسجل على الجهاز ده. بنكمّله دلوقتي من غير أي ضغطة.';
      btn = 'كمّل التفعيل';
      label = 'مش مفعّل';
    } else if (kind === 'off') {
      title = 'الإشعارات مش مفعّلة';
      body = 'المتصفح سامح، بس اشتراك الإشعارات مقفول على الجهاز ده. اضغط عشان نرجّعه.';
      btn = 'رجّعه';
      label = 'مش مفعّل';
    } else if (isIOS() && !isStandalone()) {
      body = 'على آيفون: ضيف مسار للشاشة الرئيسية الأول (مشاركة ← إضافة إلى الشاشة الرئيسية)، وبعدين فعّل الإشعارات من هنا.';
    }

    var html =
      '<div class="pc-ico">🔔</div>' +
      '<div class="pc-txt"><b>' + title + (label ? ' · ' + label : '') + '</b>' +
      '<div class="pc-body"><span>' + body + '</span></div></div>' +
      (btn ? '<button type="button" id="pushGo">' + btn + '</button>' : '') +
      '<button type="button" class="pc-x" id="pushX" aria-label="إخفاء">×</button>';

    if (!card) {
      var h = host();
      if (!h) return;
      style();
      card = document.createElement('div');
      card.className = 'push-card';
      card.id = 'pushCard';
      h.el.insertAdjacentElement(h.pos === 'afterbegin' ? 'afterbegin' : 'beforebegin', card);
    }
    card.innerHTML = html;
    var go = card.querySelector('#pushGo');
    if (go) wireGo(go, kind);
    wireX(card);
    try { if (sessionStorage.getItem('masar.push.hide') === '1' && page !== 'alerts') card.remove(); } catch (e) { }
  }

  /* ---------- شريحة الحالة في صفحة التنبيهات: من الاشتراك الحقيقي ---------- */
  function syncChip() {
    var page = document.body && document.body.dataset ? document.body.dataset.page : '';
    if (page !== 'alerts') return;
    var chip = document.querySelector('#nbody .n-state');
    if (!chip) return;
    var st = sub(), p = rawPermission(), txt, cls;
    if (p === 'unsupported') { txt = 'مش مدعوم'; cls = 'n-no'; }
    else if (p === 'denied') { txt = 'مرفوض'; cls = 'n-no'; }
    else if (st.ok) { txt = 'مفعّل'; cls = 'n-ok'; }
    else if (p === 'granted') { txt = 'مش مفعّل'; cls = 'n-no'; }
    else { txt = 'مش متسأل'; cls = 'n-mid'; }
    chip.textContent = txt;
    chip.className = 'n-state ' + cls;
  }

  /* هل المتصفح نفسه عنده PushSubscription؟ (بيبان في سطر التشخيص) */
  function probeSub() {
    try {
      if (!('serviceWorker' in navigator) || !navigator.serviceWorker.getRegistration) return;
      navigator.serviceWorker.getRegistration(basePath()).then(function (r) {
        if (!r || !r.pushManager) { T.subCheck = 'مفيش SW'; return; }
        r.pushManager.getSubscription().then(function (sub) {
          T.subCheck = sub ? 'موجود' : 'مفيش';
          var el = document.getElementById('pushDiag');
          if (el) showDiag();
        }).catch(function (e) { T.subCheck = 'خطأ: ' + String((e && e.message) || e).slice(0, 40); });
      }).catch(function () { });
    } catch (e) { }
  }

  function readSW() {
    try {
      navigator.serviceWorker.getRegistration().then(function (r) {
        if (!r) { T.swScope = ''; T.swActive = null; return; }
        T.swScope = r.scope;
        T.swActive = !!r.active;
        var el = document.getElementById('pushDiag');
        if (el) showDiag();
      }).catch(function () { });
    } catch (e) { }
  }

  function showDiag() {
    var page = document.body && document.body.dataset ? document.body.dataset.page : '';
    if (page !== 'alerts') return;
    if (!/[?&]pushdebug=1/.test(location.search)) return;
    var st = sub();
    var txt = 'تشخيص: إذن ' + rawPermission() + ' · مشترك ' + (st.ok ? 'أيوه' : 'لأ') +
      ' · optedIn ' + String(st.optedIn) + ' · id ' + (st.id ? st.id.slice(0, 8) : '—') +
      ' · SDK ' + T.sdk + ' · كولباك ' + (T.cb ? 'أيوه' : 'لأ') +
      ' · init ' + (T.initEnd ? 'خلص' : T.initStart ? 'بدأ' : 'ما بدأش') +
      ' · SW ' + (T.swScope ? T.swScope.replace(location.origin, '') + (T.swActive ? ' active' : ' مش active') : 'مفيش') +
      ' · اشتراك المتصفح ' + T.subCheck +
      (lastErr ? ' · آخر خطأ: ' + lastErr : '');
    var el = document.getElementById('pushDiag');
    if (!el) {
      var h = host();
      if (!h) return;
      style();
      el = document.createElement('div');
      el.id = 'pushDiag';
      el.style.cssText = 'font:600 10.5px/1.7 inherit;color:#8A8AA0;margin:6px 2px 0;direction:rtl;word-break:break-word';
      h.el.insertAdjacentElement(h.pos === 'afterbegin' ? 'afterbegin' : 'beforebegin', el);
    }
    el.innerHTML = '<span>' + txt + '</span>';
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = 'إعادة التسجيل';
    b.style.cssText = 'margin-inline-start:8px;border:0;background:none;color:var(--terra,#F2762E);font:inherit;font-weight:800;text-decoration:underline;cursor:pointer;padding:0';
    b.onclick = function () { b.disabled = true; b.textContent = 'بنعيد التسجيل…'; resync().then(function () { b.disabled = false; b.textContent = 'إعادة التسجيل'; }); };
    el.appendChild(b);
  }

  function showResync() {
    var page = document.body && document.body.dataset ? document.body.dataset.page : '';
    if (page !== 'alerts') return;
    var st = sub();
    var el = document.getElementById('pushResync');
    var demo = DEBUG && /[?&]pushdemo=1/.test(location.search);
    if (!st.ok && !demo) { if (el) el.remove(); return; }
    if (el) return;
    var h = host();
    if (!h) return;
    style();
    el = document.createElement('div');
    el.id = 'pushResync';
    el.className = 'push-card';
    el.innerHTML = '<div class="pc-ico">↻</div>' +
      '<div class="pc-txt"><b>الإشعارات مفعّلة على الجهاز ده</b>' +
      '<div class="pc-body"><span>لو الإشعارات مش واصلة، اضغط «إعادة التسجيل» عشان الجهاز يتسجل من جديد على السيرفر.</span></div></div>' +
      '<button type="button" id="pushResyncGo">إعادة التسجيل</button>';
    h.el.insertAdjacentElement(h.pos === 'afterbegin' ? 'afterbegin' : 'beforebegin', el);
    var b = el.querySelector('#pushResyncGo');
    b.onclick = function () {
      b.disabled = true; b.textContent = 'بنعيد التسجيل…';
      resync().then(function (ok) {
        b.disabled = false;
        b.textContent = ok ? 'تم. جرّب دلوقتي' : 'إعادة التسجيل';
        if (ok) { var t = el.querySelector('.pc-body span'); if (t) t.textContent = 'اتسجل من جديد. لو لسه مش واصلك إشعار، ابعت لأحمد سطر التشخيص.'; }
      });
    };
  }

  function render() {
    readSW();
    probeSub();
    var p = rawPermission();
    var st = sub();
    var card = document.getElementById('pushCard');
    var okEl = document.getElementById('pushOK');

    if (p === 'unsupported') { if (card) card.remove(); if (okEl) okEl.remove(); return; }

    /* «مفعّل» بس لما الاشتراك متسجل فعلًا: optedIn + id */
    if (p === 'granted' && st.ok) { if (card) card.remove(); showOK(); showResync(); return; }
    if (okEl) okEl.remove();

    if (p === 'denied') { renderCard('denied'); showDiag(); syncChip(); return; }
    if (p === 'granted') {
      if (st.known && st.optedIn === false) { renderCard('off'); showDiag(); syncChip(); return; }
      autoOptIn();
      renderCard('pending');
      showDiag();
      syncChip();
      return;
    }
    renderCard('ask');
    showDiag();
    syncChip();
    showResync();
  }

  function boot() {
    render();
    /* لو التهيئة علّقت، منسيبش الزرار بيلف للأبد */
    setTimeout(function () {
      if (ready) return;
      lastErr = lastErr || 'init علّق' + (T.cb ? ' (الكولباك اشتغل)' : ' (الكولباك ما اشتغلش)');
      render();
    }, 15000);
    /* الشريط ما يفتحش فورًا: بعد تمرير بسيط، أو في الزيارة التانية بعد ٤ ثواني */
    (function () {
      var opened = false;
      var open = function () { if (opened) return; opened = true; try { openModal(); } catch (e) { } };
      var seen = false;
      try { seen = localStorage.getItem('masar.home.seen') === '1'; localStorage.setItem('masar.home.seen', '1'); } catch (e) { }
      window.addEventListener('scroll', function () { if ((window.scrollY || 0) > 120) open(); }, { passive: true });
      if (seen) setTimeout(open, 4000);
    })();
    /* لو المستخدم سمح من بره (إعدادات المتصفح) */
    document.addEventListener('visibilitychange', function () { if (!document.hidden) render(); });
  }

  window.MASAR_PUSH = {
    enable: enable,
    permission: permission,
    state: function () {
      var st = sub();
      return { ready: ready, permission: rawPermission(), subscribed: st.ok, optedIn: st.optedIn, id: st.id };
    },
    optIn: optInNow,
    resync: resync,
    trace: function () { return T; },
    diag: function () {
      var st = sub();
      return { permission: rawPermission(), subscribed: st.ok, optedIn: st.optedIn, id: st.id, lastErr: lastErr, swCalls: window.__swCalls };
    },
    refresh: render,
    openModal: openModal
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

/* ===== كارت الإشعارات: بينزلق من تحت، مش بيقفل الشاشة ===== */
(function () {
  if (document.getElementById('push-sheet-css')) return;
  var st = document.createElement('style');
  st.id = 'push-sheet-css';
  st.textContent = [
    /* كارت صغير في تدفق الصفحة، مش طبقة فوقها */
    '.push-modal.push-sheet{position:static!important;inset:auto!important;bottom:auto!important;display:block!important;',
    'background:transparent!important;padding:0 12px!important;margin:10px 0!important;',
    'max-width:none!important;max-height:none!important;pointer-events:auto!important;z-index:auto!important;',
    'animation:none!important;overflow:visible!important}',
    '.push-sheet .pm-card{pointer-events:auto;position:relative;width:100%;max-width:none!important;',
    'box-shadow:0 2px 10px -4px rgba(35,30,90,.16)!important;border-radius:18px!important;padding:10px 12px!important}',
    '.push-sheet .pm-x{position:absolute!important;inset-inline-end:6px!important;top:2px!important;',
    'width:36px!important;height:36px!important;border:0!important;background:transparent!important;color:#6B6B85!important;',
    'font-size:20px!important;line-height:1!important;cursor:pointer!important;border-radius:999px!important}',
    /* شريط رفيع: أيقونة مخفية، عنوان سطر واحد، أزرار جنب بعض */
    '.push-sheet .pm-ico{display:none!important}',
    '.push-sheet h3{font-size:13.5px!important;margin:0 0 7px!important;padding-inline-end:38px;text-align:start}',
    '.push-sheet p{display:none!important}',
    '.push-sheet .pm-yes,.push-sheet .pm-no{display:inline-block!important;width:auto!important;min-height:38px!important;',
    'padding:0 16px!important;margin:0!important;border-radius:12px!important;font-size:13px!important;text-align:center}',
    '.push-sheet .pm-yes{margin-inline-end:8px!important}',
    '.push-sheet .pm-ico{width:34px;height:34px;font-size:17px;margin:0 auto 4px}',
    '.push-sheet h3{font-size:15px;margin:0 0 4px}',
    '.push-sheet p{font-size:12.5px;line-height:1.55;margin:0 0 10px}',
    '.push-sheet .pm-yes,.push-sheet .pm-no{min-height:44px}',
    '@keyframes pmUp{from{transform:translateY(28px);opacity:0}to{transform:translateY(0);opacity:1}}',
    '@media (prefers-reduced-motion:reduce){.push-modal.push-sheet{animation:none}}'
  ].join('');
  document.head.appendChild(st);
})();
