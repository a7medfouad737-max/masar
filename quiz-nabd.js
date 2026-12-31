/* مسار · «نبض» — صفحة الكويز (quiz.html): ترويسة + بار سفلي، ومن غير محاضرة → بنك الأسئلة */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') return;
  if (!document.body || document.body.getAttribute('data-page') !== 'quiz') return;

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

  function boot() {
    var id = new URLSearchParams(location.search).get('id');
    if (!id) { location.replace('exam.html'); return; }
    var chrome = document.getElementById('chrome'); if (chrome) chrome.style.display = 'none';
    var old = document.getElementById('dock'); if (old) old.style.display = 'none';
    dock();
  }
  /* نسبة مئوية كبيرة تحت الدرجة في شاشة النتيجة */
  var AR = '0123456789';
  function num(t) { var v = ''; String(t).replace(/[٠-٩]/g, function (c) { v += AR.indexOf(c); return ''; }); return parseInt(v, 10); }
  function watchScore() {
    var host = document.getElementById('qbody');
    if (!host || !window.MutationObserver) return;
    new MutationObserver(function () {
      var sc = host.querySelector('.scorecard');
      if (!sc || sc.querySelector('.n-pct')) return;
      var big = sc.querySelector('.big');
      if (!big) return;
      var m = big.textContent.split('من');
      var a = num(m[0] || ''), b = num(m[1] || '');
      if (!b) return;
      var p = Math.round(a / b * 100);
      var el = document.createElement('div');
      el.className = 'n-pct';
      el.textContent = String(p).replace(/[0-9]/g, function (d) { return AR[+d]; }) + '٪';
      big.parentNode.insertBefore(el, big.nextSibling);
    }).observe(host, { childList: true, subtree: true });
  }

  function boot2() { watchScore(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot2);
  else setTimeout(boot2, 120);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else setTimeout(boot, 60);
})();
