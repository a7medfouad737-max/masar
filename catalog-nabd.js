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
/* مسار · «نبض» — شاشة المواد: كارت لكل مادة + البار السفلي */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') return;
  if (!document.body || document.body.getAttribute('data-page') !== 'catalog') return;
  var AR = '0123456789';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function store() { try { return JSON.parse(localStorage.getItem('masar.v1') || '{}'); } catch (e) { return {}; } }

  function build() {
    if (document.querySelector('.nc')) return;
    if (typeof FILES === 'undefined' || typeof SUBJECTS === 'undefined' || !FILES.length) return;
    var wrap = document.querySelector('.wrap');
    if (!wrap) return;
    var S = store(); S.done = S.done || {};
    var C = (typeof window.MASAR_RECOUNT === 'function' ? window.MASAR_RECOUNT() : window.MASAR_COUNTS) || {};
    var hdr = document.querySelector('#chrome .hdr'); if (hdr) hdr.style.display = 'none';
    var old = document.getElementById('dock'); if (old) old.style.display = 'none';

    var _ord = (typeof window.MASAR_SORT_SUBJECTS === 'function') ? window.MASAR_SORT_SUBJECTS(SUBJECTS) : SUBJECTS;
    var _isDone = function (s) { return typeof window.MASAR_SUBJECT_DONE === 'function' && window.MASAR_SUBJECT_DONE(s.id); };
    function subCard(s) {
      var ps = (C.perSubject && C.perSubject[s.id]) || {};
      var fs = FILES.filter(function (f) { return f.subject === s.id && f.part === 'lectures'; });
      if (!fs.length) fs = FILES.filter(function (f) { return f.subject === s.id; });
      var dn = fs.filter(function (f) { return S.done[f.id]; }).length;
      var pct = fs.length ? Math.round(dn / fs.length * 100) : 0;
      var qn = ps.questions || 0;
      var qf = ps.qfiles || 0;
      var ex = '';
      if (typeof window.MASAR_EXAM_OF === 'function') {
        var e = window.MASAR_EXAM_OF(s.id);
        if (e) {
          var endMs = (typeof window.MASAR_EXAM_END === 'function') ? window.MASAR_EXAM_END(e) : new Date(e.end).getTime();
          if (endMs && endMs < Date.now()) ex = 'الامتحان خلص';
          else { var p = String(e.start).slice(0, 10).split('-'); ex = 'امتحان ' + ar(+p[2]) + ' ' + (['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'][+p[1] - 1] || ''); }
        }
      }
      var st = dn === 0 ? 'لسه' : (dn === fs.length ? 'خلصتها' : 'شغّال');
      return '<a class="nc-card" href="subject.html?subject=' + encodeURIComponent(s.id) + '">'
        + '<div class="nc-top"><span class="nc-dot" style="background:' + esc(s.color) + '"></span>'
        + '<b>' + esc(s.name) + '</b><span class="nc-st ' + (st === 'خلصتها' ? 'ok' : st === 'شغّال' ? 'go' : '') + '">' + st + '</span></div>'
        + '<div class="nc-meta"><span>' + masarPlural(fs.length, 'محاضرة واحدة', 'محاضرتين', 'محاضرات', 'محاضرة', ar) + '</span>' + (qf ? '<span>' + ar(qf) + ' ملف أسئلة</span>' : '') + (qn ? '<span>' + masarPlural(qn, 'سؤال واحد', 'سؤالين', 'أسئلة', 'سؤال', ar) + '</span>' : '') + (ex ? '<span class="' + (ex === 'الامتحان خلص' ? 'nc-done' : '') + '">' + esc(ex) + '</span>' : '') + '</div>'
        + '<div class="nc-bar"><i style="width:' + pct + '%;background:' + esc(s.color) + '"></i></div>'
        + '<div class="nc-pct"><bdi dir="ltr">' + ar(dn) + '</bdi> من <bdi dir="ltr">' + ar(fs.length) + '</bdi> محاضرة</div>'
        + '</a>';
    }
    var cards = _ord.filter(function (s) { return !_isDone(s); }).map(subCard).join('');
    var doneCards = _ord.filter(_isDone).map(subCard).join('');

    /* رقم واحد زي الرئيسية: كل المواد اللي ليها ملفات (٨) — والخلصوا بيتعرضوا في قسم لوحدهم */
    var activeN = _ord.filter(function (s) { return FILES.some(function (f) { return f.subject === s.id; }); }).length;
    var host = document.createElement('div');
    host.className = 'nc';
    host.innerHTML =
      '<div class="nc-head"><h2>موادك</h2><span>' + ar(activeN) + ' مواد</span></div>'
      + '<div class="nc-grid">' + cards + '</div>'
      + (doneCards ? '<div class="nc-head nc-head-done"><h2>خلصوا</h2><span>محتواهم لسه متاح</span></div>'
          + '<div class="nc-grid nc-grid-done">' + doneCards + '</div>' : '')
      + '<div class="nc-all"><a href="catalog.html?all=1">كل الملفات والفهرس الكامل</a></div>';
    wrap.insertBefore(host, wrap.firstChild);

    if (location.search.indexOf('all=1') === -1) {
      var head = document.getElementById('chead'), body = document.getElementById('cbody');
      if (head) head.style.display = 'none';
      if (body) body.style.display = 'none';
      var all = document.querySelector('.nc-all a');
      if (all) all.href = 'catalog.html?all=1';
    }
    dock();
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
    var note = document.createElement('div'); note.id = 'nh-note'; document.documentElement.appendChild(note);
    d.addEventListener('click', function (e) {
      var b = e.target.closest('[data-soon]'); if (!b) return;
      note.textContent = b.getAttribute('data-soon') + ' لسه مش جاهزة — هتتفتح في مرحلة جاية';
      note.classList.add('show'); setTimeout(function () { note.classList.remove('show'); }, 2200);
    });
  }

  function boot() { build(); var n = 0, t = setInterval(function () { if (document.querySelector('.nc') || ++n > 12) clearInterval(t); else build(); }, 250); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else setTimeout(boot, 60);
})();
