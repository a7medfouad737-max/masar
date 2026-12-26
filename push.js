/* مسار — إشعارات Web Push (OneSignal)
   بيشتغل على المتصفح أو الموقع مقفول: الإشعار بيوصلك من خدمة Push نفسها،
   مش محتاج الصفحة تكون مفتوحة.
   الزرار بيظهر لحد ما المستخدم يسمح، وبيختفي بعد التفعيل. */
(function () {
  'use strict';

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
    document.head.appendChild(sc);
  }

  var OS = null;          /* مرجع OneSignal بعد التهيئة */
  var ready = false;      /* التهيئة خلصت */
  var waiters = [];

  window.OneSignalDeferred.push(async function (OneSignal) {
    try {
      await OneSignal.init({
        appId: APP_ID,
        safari_web_id: SAFARI_ID,
        serviceWorkerPath: 'sw.js',
        serviceWorkerParam: { scope: basePath() },
        notifyButton: { enable: false },
        allowLocalhostAsSecureOrigin: true,
        welcomeNotification: { disable: true }
      });
      /* مفيش أي برومبت تلقائي — الإذن بيطلب من زرار المستخدم بس */
      try { OneSignal.Slidedown && OneSignal.Slidedown.close && OneSignal.Slidedown.close(); } catch (e) { }
    } catch (e) { }
    OS = OneSignal;
    ready = true;
    waiters.splice(0).forEach(function (fn) { try { fn(OneSignal); } catch (e) { } });
    render();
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

  /* ---------- طلب الإذن ---------- */
  function enable() {
    return new Promise(function (resolve) {
      whenReady(async function (OneSignal) {
        try {
          var ok = await OneSignal.Notifications.requestPermission();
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

  function style() {
    if (document.getElementById('push-css')) return;
    var st = document.createElement('style');
    st.id = 'push-css';
    st.textContent = CSS;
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
    d.innerHTML = '✓ إشعارات مسار مفعّلة على الجهاز ده — هتوصلك حتى لو الموقع مقفول.';
    h.el.insertAdjacentElement(h.pos === 'afterbegin' ? 'afterbegin' : 'beforebegin', d);
  }

  function render() {
    var page = document.body && document.body.dataset ? document.body.dataset.page : '';
    var p = permission();
    var card = document.getElementById('pushCard');

    if (p === 'granted') { if (card) card.remove(); showOK(); return; }
    if (p === 'unsupported') { if (card) card.remove(); return; }

    if (card) { if (p === 'denied') card.querySelector('.pc-body').innerHTML =
      'الإشعارات مرفوضة للموقع ده. افتح إعدادات المتصفح ← إعدادات الموقع ← الإشعارات وسمح لمسار، وبعدين حدّث الصفحة.'; return; }

    var h = host();
    if (!h) return;
    style();

    var body = 'إشعار بيوصلك على تليفونك أول ما ينزل ملف أو محاضرة جديدة — حتى لو الموقع مقفول.';
    if (isIOS() && !isStandalone()) {
      body = 'على آيفون: ضيف مسار للشاشة الرئيسية الأول (مشاركة ← إضافة إلى الشاشة الرئيسية)، وبعدين فعّل الإشعارات من هنا.';
    }

    card = document.createElement('div');
    card.className = 'push-card';
    card.id = 'pushCard';
    card.innerHTML =
      '<div class="pc-ico">🔔</div>' +
      '<div class="pc-txt"><b>خلّي مسار يفتكرك</b><div class="pc-body"><span>' + body + '</span></div></div>' +
      '<button type="button" id="pushGo">اسمح بالإشعارات</button>' +
      '<button type="button" class="pc-x" id="pushX" aria-label="إخفاء">×</button>';

    h.el.insertAdjacentElement(h.pos === 'afterbegin' ? 'afterbegin' : 'beforebegin', card);

    card.querySelector('#pushGo').addEventListener('click', function () {
      var b = this;
      b.disabled = true; b.textContent = 'بنفعّل…';
      enable().then(function (ok) {
        if (!ok) { b.disabled = false; b.textContent = 'اسمح بالإشعارات'; }
        render();
      });
    });
    /* الإخفاء بيخفي الزرار في الزيارة دي بس — بيرجع لحد ما الإشعارات تتفعّل */
    card.querySelector('#pushX').addEventListener('click', function () {
      try { sessionStorage.setItem('masar.push.hide', '1'); } catch (e) { }
      card.remove();
    });
    try { if (sessionStorage.getItem('masar.push.hide') === '1' && page !== 'alerts') card.remove(); } catch (e) { }

    if (page !== 'alerts') { /* مفيش حاجة */ }
  }

  function boot() {
    render();
    /* لو المستخدم سمح من بره (إعدادات المتصفح) */
    document.addEventListener('visibilitychange', function () { if (!document.hidden) render(); });
  }

  window.MASAR_PUSH = {
    enable: enable,
    permission: permission,
    state: function () { return { ready: ready, permission: permission() }; },
    refresh: render
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
