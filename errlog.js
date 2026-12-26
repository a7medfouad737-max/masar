/* مسار — تسجيل أخطاء الجافاسكريبت على Sentry */
(function () {
  'use strict';
  var DSN = 'https://6bcd11c3d70a397d4d1677bcfd1452c6@o4512664259330048.ingest.de.sentry.io/4512665116278864';
  function page() {
    try {
      var p = location.pathname.replace(/^\//, '').replace(/\.html$/, '') || 'index';
      var q = location.search.match(/[?&]id=([^&]+)/);
      return q ? p + ':' + decodeURIComponent(q[1]) : p;
    } catch (e) { return 'unknown'; }
  }
  var s = document.createElement('script');
  s.src = 'https://browser.sentry-cdn.com/9.40.0/bundle.min.js';
  s.crossOrigin = 'anonymous';
  s.onload = function () {
    try {
      if (!window.Sentry) return;
      window.Sentry.init({
        dsn: DSN,
        environment: 'production',
        release: 'masar@1',
        tracesSampleRate: 0,
        ignoreErrors: ['ResizeObserver loop limit exceeded', 'Non-Error promise rejection captured'],
        beforeSend: function (ev) {
          try { ev.tags = Object.assign({}, ev.tags, { page: page() }); } catch (e) { }
          return ev;
        }
      });
      window.Sentry.setTag('page', page());
    } catch (e) { }
  };
  s.onerror = function () { };
  document.head.appendChild(s);
})();
