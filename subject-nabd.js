/* عدّ عربي صح: 1 «محاضرة واحدة» · 2 «محاضرتين» · 3-10 «محاضرات» · 11+ «محاضرة» */
/* «X من Y» كتلات منفصلة — كل رقم في سبان لوحده عشان الترتيب ما يتقلبش */
function cntHTML(a, b) {
  return '<span class="cnt" dir="rtl"><b>' + String(a) + '</b><i>من</i><b>' + String(b) + '</b></span>';
}
function masarPlural(n, one, two, few, many, fmt) {
  fmt = fmt || function (x) { return String(x); };
  n = Math.abs(Number(n) || 0);
  var m = n % 100;
  if (n === 1) return one;
  if (n === 2) return two;
  if (m >= 3 && m <= 10) return fmt(n) + ' ' + few;
  return fmt(n) + ' ' + many;
}
/* مسار · «نبض» — صفحة المادة: هيدر + هيرو + تابات + كروت المحاضرات + البار السفلي */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') return;
  if (!document.body || document.body.getAttribute('data-page') !== 'subject') return;
  var AR = '0123456789';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function store() { try { return JSON.parse(localStorage.getItem('masar.v1') || '{}'); } catch (e) { return {}; } }
  function sid() { return new URLSearchParams(location.search).get('subject') || ''; }

  function build() {
    if (document.querySelector('.sh-hero')) return;
    if (typeof FILES === 'undefined' || typeof SUBJECTS === 'undefined') return;
    var wrap = document.querySelector('.wrap');
    var head = document.getElementById('shead');
    if (!wrap || !head) return;
    var id = sid();
    var dflt = (typeof window.MASAR_DEFAULT_SUBJECT === 'function') ? window.MASAR_DEFAULT_SUBJECT() : '';
    var s = SUBJECTS.filter(function (x) { return x.id === id; })[0]
      || SUBJECTS.filter(function (x) { return x.id === dflt; })[0] || SUBJECTS[0];
    var fs = FILES.filter(function (f) { return f.subject === s.id; });
    var lec = fs.filter(function (f) { return f.part === 'lectures'; });
    var sec = fs.filter(function (f) { return f.part === 'section'; });
    var qf = fs.filter(function (f) { return f.part === 'questions'; });
    var S = store(); S.done = S.done || {};
    var dn = lec.filter(function (f) { return S.done[f.id]; }).length;

    var hdr = document.querySelector('#chrome .hdr'); if (hdr) hdr.style.display = 'none';
    var old = document.getElementById('dock'); if (old) old.style.display = 'none';
    var chrome = document.getElementById('chrome'); if (chrome) chrome.style.display = 'none';

    var top = document.createElement('div');
    top.className = 'sh-top';
    top.innerHTML = '<a class="sh-back" href="catalog.html" aria-label="رجوع">'
      + '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3B3B60" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg></a>'
      + '<span class="sh-chip">موادك</span><span class="sh-sp"></span>';
    wrap.insertBefore(top, wrap.firstChild);

    var hero = document.createElement('section');
    hero.className = 'sh-hero';
    hero.innerHTML = '<div class="sh-code">' + esc(s.code || '') + '</div>'
      + '<h1>' + esc(s.name) + '</h1>'
      + '<div class="sh-meta">'
      + '<span>' + masarPlural(lec.length, 'محاضرة واحدة', 'محاضرتين', 'محاضرات', 'محاضرة', ar) + '</span>'
      + (sec.length ? '<span>' + ar(sec.length) + ' سكشن</span>' : '')
      + (qf.length ? '<span>' + ar(qf.length) + ' ملف أسئلة</span>' : '')
      + '</div>'
      + '<div class="sh-bar"><i style="width:' + (lec.length ? Math.round(dn / lec.length * 100) : 0) + '%;background:' + esc(s.color) + '"></i></div>'
      + '<div class="sh-prog"><bdi>' + ar(dn) + ' من ' + ar(lec.length) + ' محاضرة</bdi></div>';
    wrap.insertBefore(hero, top.nextSibling);

    /* لوحة تقدّم المادة — أرقام حقيقية من التقدّم المحفوظ */
    var b0 = null;
    var allLec = fs;
    var totB = 0, totG = 0, totC = 0, totCD = 0, totM = 0, qzN = 0;
    allLec.forEach(function (f) {
      var L = (typeof LESSONS !== 'undefined' && LESSONS[f.id]) || null;
      var bl = L && L.blocks ? L.blocks.length : 0;
      totB += bl;
      totG += countGot(S, f.id);
      totC += L && L.flash ? L.flash.length : 0;
      totCD += Object.keys((S.cards || {})[f.id] || {}).length;
      totM += countMist(S, f.id);
      if ((S.quiz || {})[f.id]) qzN++;
    });
    var board = document.createElement('div');
    board.className = 'sh-board';
    board.innerHTML = '<div class="sb-c"><b>' + ar(totB ? Math.round(totG / totB * 100) : 0) + '٪</b><span>بلوكات فهمتها</span></div>'
      + '<div class="sb-c"><b>' + (totC ? cntHTML(totCD, totC) : '—') + '</b><span>بطاقات مراجعة</span></div>'
      + '<div class="sb-c"><b>' + ar(qzN) + '</b><span>كويزات</span></div>'
      + '<div class="sb-c"><b>' + ar(totM) + '</b><span>أخطاء</span></div>';
    wrap.insertBefore(board, hero.nextSibling);

    var b = head.querySelector('.back'); if (b) b.style.display = 'none';
    var ban = head.querySelector('.banner'); if (ban) ban.style.display = 'none';
    var pb = document.getElementById('pboard'); if (pb) pb.style.display = 'none';

    /* التابات: تفضل زي ما هي وظيفيًا، بس بشكل نبض */
    var tabs = document.getElementById('tabs');
    if (tabs) tabs.classList.add('sh-tabs');

    dock();
  }

  function countGot(S, id) {
    var n = 0;
    Object.keys(S.got || {}).forEach(function (k) { if (k.indexOf(id + '#') === 0) n++; });
    return n;
  }
  function countMist(S, id) {
    var n = 0;
    Object.keys(S.mist || {}).forEach(function (k) { if ((S.mist[k] || {}).id === id) n++; });
    return n;
  }
  function agoText(ts) {
    if (!ts) return 'لسه';
    var d = Math.floor((Date.now() - ts) / 864e5);
    if (d <= 0) return 'النهاردة';
    if (d === 1) return 'إمبارح';
    return 'من ' + ar(d) + ' أيام';
  }

  /* لوحة تقدّم كل محاضرة جوه الكارت نفسه: فهمت كام من كام · بطاقات · أخطاء · آخر فتح */
  function enrichList() {
    var list = document.getElementById('list');
    if (!list || list.classList.contains('mapwrap')) return;
    var S = store();
    var cards = list.querySelectorAll('.lec');
    for (var i = 0; i < cards.length; i++) {
      var el = cards[i];
      if (el.querySelector('.lec-prog')) continue;
      var a = el.querySelector('a.body');
      if (!a) continue;
      var m = /[?&]id=([^&]+)/.exec(a.getAttribute('href') || '');
      if (!m) continue;
      var id = decodeURIComponent(m[1]);
      var L = (typeof LESSONS !== 'undefined' && LESSONS[id]) || null;
      var blocks = L && L.blocks ? L.blocks.length : 0;
      var gotN = countGot(S, id);
      var cardsT = L && L.flash ? L.flash.length : 0;
      var cardsD = Object.keys((S.cards || {})[id] || {}).length;
      var mistN = countMist(S, id);
      var op = (S.opened || {})[id];
      var pct = blocks ? Math.round(gotN / blocks * 100) : 0;
      var box = document.createElement('div');
      box.className = 'lec-prog';
      box.innerHTML = '<span class="lp-c"><b>' + ar(pct) + '٪</b><i>فهمت ' + cntHTML(gotN, blocks) + '</i></span>'
        + '<span class="lp-c"><b>' + (cardsT ? cntHTML(cardsD, cardsT) : '—') + '</b><i>بطاقات مراجعة</i></span>'
        + '<span class="lp-c' + (mistN ? ' bad' : '') + '"><b>' + ar(mistN) + '</b><i>أخطاء</i></span>'
        + '<span class="lp-c"><b>' + agoText(op) + '</b><i>آخر فتح</i></span>'
        + '<span class="lp-bar"><em style="width:' + pct + '%"></em></span>';
      el.appendChild(box);
    }
  }

  function dock() {
    if (document.getElementById('nh-dock')) return;
    var d = document.createElement('nav');
    d.id = 'nh-dock';
    d.innerHTML = '<a href="index.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/></svg>الرئيسية</a>'
      + '<a class="on" href="catalog.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 5h7v15H4zM13 5h7v15h-7z"/></svg>المواد</a>'
      + '<button type="button" data-soon="الشات"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20 14a3 3 0 0 1-3 3H8l-4 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3Z"/></svg>الشات</button>'
      + '<button type="button" data-soon="المسابقات"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M7 4h10v4a5 5 0 0 1-10 0Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-1M7 5H5a2 2 0 0 0 0 4h1M9 17h6M12 13v4M8 21h8"/></svg>مسابقات</button>'
      + '<a href="account.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>حسابي</a>';
    document.documentElement.appendChild(d);
  }

  function boot() {
    build();
    var n = 0, t = setInterval(function () {
      if (document.querySelector('.sh-hero') || ++n > 14) { clearInterval(t); enrichList(); watch(); }
      else build();
    }, 250);
  }
  function watch() {
    var list = document.getElementById('list');
    if (!list || list.__lpWatch) return;
    list.__lpWatch = 1;
    new MutationObserver(function () { enrichList(); }).observe(list, { childList: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else setTimeout(boot, 60);
})();
