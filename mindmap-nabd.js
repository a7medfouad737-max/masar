/* مسار · «نبض» — الخرائط الذهنية: فهرس المواد/المحاضرات + بار سفلي */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') return;
  var AR = '0123456789';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  var SUBJ = { quality: 'الجودة', rights: 'حقوق الإنسان', anatomy: 'التشريح', infection: 'مكافحة العدوى',
    physics: 'الفيزياء', mechanics: 'الميكانيكا', chem: 'الكيمياء', math: 'الرياضيات' };
  var NUM = { l1: 'محاضرة ١', l2: 'محاضرة ٢', l3: 'محاضرة ٣', l4: 'محاضرة ٤', l5: 'محاضرة ٥', l6: 'محاضرة ٦',
    l7: 'محاضرة ٧', l8: 'محاضرة ٨', s1: 'سكشن ١', s2: 'سكشن ٢', s3: 'سكشن ٣', s4: 'سكشن ٤',
    q1: 'أسئلة ١', q2: 'أسئلة ٢', 'l2-cf': 'محاضرة ٢' };
  function label(k) { var p = String(k).split('-'); return (SUBJ[p[0]] || '') + (NUM[p.slice(1).join('-')] ? ' — ' + NUM[p.slice(1).join('-')] : ''); }

  function dock() {
    if (document.getElementById('nh-dock')) return;
    var d = document.createElement('nav');
    d.id = 'nh-dock';
    d.innerHTML = '<a href="index.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/></svg>الرئيسية</a>'
      + '<a href="catalog.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 5h7v15H4zM13 5h7v15h-7z"/></svg>المواد</a>'
      + '<button type="button" data-soon="الشات"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20 14a3 3 0 0 1-3 3H8l-4 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3Z"/></svg>الشات</button>'
      + '<button type="button" data-soon="المسابقات"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M7 4h10v4a5 5 0 0 1-10 0Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-1M7 5H5a2 2 0 0 0 0 4h1M9 17h6M12 13v4M8 21h8"/></svg>مسابقات</button>'
      + '<a href="account.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>حسابي</a>';
    document.documentElement.appendChild(d);
  }

  function index() {
    var MM = window.MASAR_MM || {};
    var keys = Object.keys(MM);
    var top = document.querySelector('.mm-top b'); if (top) top.textContent = 'الخرايط الذهنية';
    var dl = document.getElementById('mmDl'); if (dl) dl.style.display = 'none';
    var back = document.getElementById('mmBack'); if (back) { back.textContent = 'الرئيسية'; back.href = 'index.html'; }
    var hint = document.querySelector('.mm-hint'); if (hint) hint.innerHTML = 'اختار المحاضرة وشوف الخريطة كاملة. أو جرّب <a href="mapx.html">الخريطة التفاعلية</a>.';
    var host = document.getElementById('mmHost'); if (!host) return;
    var groups = {};
    keys.forEach(function (k) { var s = k.split('-')[0]; (groups[s] = groups[s] || []).push(k); });
    Object.keys(groups).forEach(function (s) {
      groups[s].sort(function (a, b) {
        function rk(x) { var t = x.split('-').slice(1).join('-'); var m = t.match(/(\d+)/); return (t.indexOf('s') === 0 ? 100 : t.indexOf('q') === 0 ? 200 : 0) + (m ? +m[1] : 0); }
        return rk(a) - rk(b);
      });
    });
    var order = ['quality', 'rights', 'anatomy', 'infection', 'physics', 'mechanics', 'chem', 'math'];
    host.innerHTML = '<div class="nm-list">' + order.filter(function (s) { return groups[s]; }).map(function (s) {
      return '<div class="nm-g"><div class="nm-gh"><span>' + (SUBJ[s] || s) + '</span><i>' + ar(groups[s].length) + ' خريطة</i></div>'
        + groups[s].map(function (k) {
          return '<a class="nm-row" href="mind-map.html?id=' + encodeURIComponent(k) + '">'
            + '<span class="nm-d"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2C3790" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 5V2M12 22v-3M5 12H2M22 12h-3M7 7 5 5M19 19l-2-2M17 7l2-2M5 19l2-2"/></svg></span>'
            + '<span class="nm-t">' + esc(label(k)) + '</span>'
            + '<span class="nm-go"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9A9AB4" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg></span></a>';
        }).join('') + '</div>';
    }).join('') + '</div>';
  }

  function keepIndex() {
    var host = document.getElementById('mmHost');
    if (!host || !window.MutationObserver) return;
    var tries = 0;
    new MutationObserver(function () {
      if (host.querySelector('.nm-list')) return;
      if (tries++ > 6) return;
      index();
    }).observe(host, { childList: true });
  }

  function boot() {
    var id = new URLSearchParams(location.search).get('id');
    if (!id) { index(); keepIndex(); }
    dock();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 90); });
  else setTimeout(boot, 90);
})();
