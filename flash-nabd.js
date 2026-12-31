/* مسار · «نبض» — فلاش كارد: اختيار المادة + شكل الكروت + البار السفلي */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') return;
  var AR = '0123456789';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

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

  function picker() {
    var host = document.getElementById('host');
    var T = window.MASAR_TERMS || [], S = (typeof SUBJECTS !== 'undefined') ? SUBJECTS : (window.SUBJECTS || []);
    if (!host || !S.length) return;
    var stat = document.querySelector('.fc-stat'); if (stat) stat.style.display = 'none';
    var bar = document.querySelector('.fc-bar'); if (bar) bar.style.display = 'none';
    var top = document.querySelector('.fc-top b'); if (top) top.textContent = 'فلاش كارد';
    var total = T.length;
    host.innerHTML = '<div class="nf-hero"><div class="nf-k">مراجعة بالكروت</div>'
      + '<div class="nf-big">' + ar(total) + '<small>مصطلح</small></div>'
      + '<div class="nf-sub">اختار المادة وابدأ — الكارت اللي تنساه بيرجع بعد يوم.</div></div>'
      + '<div class="nf-list">' + S.filter(function (s) {
        return T.filter(function (t) { return t.s === s.id; }).length > 0;
      }).map(function (s) {
        var n = T.filter(function (t) { return t.s === s.id; }).length;
        return '<a class="nf-row" href="flashcards.html?subject=' + s.id + '">'
          + '<span class="nf-n">' + ar(n) + '</span>'
          + '<span class="nf-t">' + esc(s.name) + '</span>'
          + '<span class="nf-go"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9A9AB4" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg></span></a>';
      }).join('') + '</div>';
  }

  function boot() {
    var has = /[?&]subject=/.test(location.search);
    if (!has) picker();
    else {
      var t = document.querySelector('.fc-top b'); if (t) t.textContent = 'فلاش كارد';
      var stat = document.querySelector('.fc-stat');
      if (stat) { stat.className = 'fc-stat nf-stat'; }
    }
    dock();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 80); });
  else setTimeout(boot, 80);
})();
