/* عدّ عربي صح: 1 «محاضرة واحدة» · 2 «محاضرتين» · 3-10 «محاضرات» · 11+ «محاضرة» */
function masarPlural(n, one, two, few, many, fmt) {
  fmt = fmt || function (x) { return String(x); };
  n = Math.abs(Number(n) || 0);
  var m = n % 100;
  if (n === 1) return one;
  if (n === 2) return two;
  if (m >= 3 && m <= 10) return fmt(n) + ' ' + few;
  return fmt(n) + ' ' + many;
}
/* مسار · «نبض» — صفحة الجديد: كل إضافة بتاريخها الحقيقي من الريبو */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') return;
  if (!document.body || document.body.getAttribute('data-page') !== 'new') return;
  var AR = '0123456789';
  var MO = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  var host = document.getElementById('nwHost');

  function dock() {
    if (document.getElementById('nh-dock')) return;
    var d = document.createElement('nav');
    d.id = 'nh-dock';
    d.innerHTML = '<a href="index.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/></svg>الرئيسية</a>'
      + '<a href="catalog.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 5h7v15H4zM13 5h7v15h-7z"/></svg>المواد</a>'
      + '<a href="chat.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20 14a3 3 0 0 1-3 3H8l-4 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3Z"/></svg>الشات</a>'
      + '<a href="competitions.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M7 4h10v4a5 5 0 0 1-10 0Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-1M7 5H5a2 2 0 0 0 0 4h1M9 17h6M12 13v4M8 21h8"/></svg>مسابقات</a>'
      + '<a href="account.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>حسابي</a>';
    document.documentElement.appendChild(d);
  }

  function rel(iso) {
    var d = new Date(iso + 'T00:00:00');
    var t = new Date(); t.setHours(0, 0, 0, 0);
    var days = Math.round((t - d) / 86400000);
    if (days <= 0) return 'النهاردة';
    if (days === 1) return 'امبارح';
    if (days === 2) return 'من يومين';
    if (days < 11) return 'من ' + ar(days) + ' أيام';
    return 'من ' + ar(days) + ' يوم';
  }
  function dShort(iso) {
    var d = new Date(iso + 'T00:00:00');
    return ar(d.getDate()) + ' ' + MO[d.getMonth()];
  }
  function dLabel(iso) {
    var d = new Date(iso + 'T00:00:00');
    return ar(d.getDate()) + ' ' + MO[d.getMonth()] + ' ' + ar(d.getFullYear());
  }

  var items = (window.MASAR_NEW && window.MASAR_NEW.items) || [];
  var C = window.MASAR_COUNTS || {};
  var filter = '';

  function meta(it) {
    var p = [];
    if (it.q) p.push(masarPlural(it.q, '<bdi dir="ltr">سؤال واحد</bdi>', '<bdi dir="ltr">سؤالين</bdi>', '<bdi dir="ltr">' + ar(it.q) + '</bdi> أسئلة', '<bdi dir="ltr">' + ar(it.q) + '</bdi> سؤال'));
    if (it.c) p.push('<bdi dir="ltr">' + ar(it.c) + '</bdi> كارت');
    if (it.m) p.push(masarPlural(it.m, 'خريطة واحدة', 'خريطتين', '<bdi dir="ltr">' + ar(it.m) + '</bdi> خرايط', '<bdi dir="ltr">' + ar(it.m) + '</bdi> خريطة'));
    return '<span class="nw-s">' + esc(it.sn) + '</span>'
      + (p.length ? '<span class="nw-c">' + p.join(' · ') + '</span>' : '');
  }
  function kind(it) {
    if (/\/s\d+$|-s\d+$/.test(it.id) || /^Section/i.test(it.title)) return 'سكشن';
    return 'محاضرة';
  }

  function row(it) {
    return '<a class="nw-row" href="' + esc(it.href) + '">'
      + '<span class="nw-ic">' + kind(it) + '</span>'
      + '<span class="nw-tx"><b>' + esc(it.title) + '</b>' + meta(it) + '</span>'
      + '<span class="nw-d">' + dShort(it.d) + '</span></a>';
  }

  function paint() {
    if (!items.length) {
      host.innerHTML = '<div class="nw-empty"><b>لسه مفيش جديد</b>'
        + '<p>أول ما تنزل حاجة هتلاقيها هنا.</p></div>';
      return;
    }
    var subs = [];
    items.forEach(function (i) { if (subs.indexOf(i.s) < 0) subs.push(i.s); });
    if (typeof window.MASAR_SORT_SUBJECTS === 'function') {
      subs = window.MASAR_SORT_SUBJECTS(subs.map(function (id) { return { id: id }; })).map(function (x) { return x.id; });
    }
    var chips = '<div class="nw-chips"><button type="button" class="' + (filter === '' ? 'on' : '') + '" data-f="">الكل</button>'
      + subs.map(function (s) {
        var nm = (items.filter(function (i) { return i.s === s; })[0] || {}).sn || s;
        return '<button type="button" class="' + (filter === s ? 'on' : '') + '" data-f="' + esc(s) + '">' + esc(nm) + '</button>';
      }).join('') + '</div>';

    var list = items.filter(function (i) { return !filter || i.s === filter; });
    var days = [];
    list.forEach(function (i) { if (days.indexOf(i.d) < 0) days.push(i.d); });
    days.sort().reverse();

    var body = days.map(function (d) {
      var rows = list.filter(function (i) { return i.d === d; });
      return '<div class="nw-day"><b>' + rel(d) + '</b><i></i><span>' + dLabel(d) + '</span></div>'
        + rows.map(row).join('');
    }).join('');

    host.innerHTML = '<div class="nw-hero"><div class="nw-k">كل اللي نزل على مسار</div>'
      + '<div class="nw-big"><bdi dir="ltr">' + ar(items.length) + '</bdi> محاضرة وسكشن</div>'
      + '<div class="nw-sub"><bdi dir="ltr">' + ar(C.questions || 0) + '</bdi> سؤال · <bdi dir="ltr">' + ar(C.cards || 0) + '</bdi> مصطلح · <bdi dir="ltr">' + ar(C.maps || 0) + '</bdi> خريطة — الأحدث فوق.</div>'
      + '</div>' + chips + body;

    var chipsEl = host.querySelector('.nw-chips');
    if (chipsEl) { chipsEl.scrollTop = 0; }
    Array.prototype.forEach.call(host.querySelectorAll('.nw-chips button'), function (b) {
      b.onclick = function () { filter = b.getAttribute('data-f'); paint(); };
    });
  }

  function boot() {
    dock();
    var chrome = document.getElementById('chrome'); if (chrome) chrome.style.display = 'none';
    var old = document.getElementById('dock'); if (old) old.style.display = 'none';
    paint();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 500); });
  else setTimeout(boot, 500);
})();
