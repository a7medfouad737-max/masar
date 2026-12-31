/* مسار — ميزة «خطة المراجعة»: كل مادة وامتحانها وكام يوم فاضل، وبعدها خطة يوم بيوم */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') { /* الشكل القديم: الصفحة بتشتغل عادي */ }

  var head = document.getElementById('phead');
  var body = document.getElementById('pbody');
  if (!head || !body) return;

  var KEY = 'masar.v1', PK = 'masar.plan.v1', DAY = 86400000;
  var AR_D = ['الأحد', 'الاتنين', 'التلاتا', 'الأربعا', 'الخميس', 'الجمعة', 'السبت'];
  var AR_M = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  function ar(n) { return String(n); }
  /* جمع عربي صحيح: ١ مفرد، ٢ مثنى، ٣–١٠ جمع، ١١+ مفرد */
  function plural(n, one, two, few, many) {
    n = Math.abs(Number(n) || 0);
    var m = n % 100;
    if (n === 1) return one;
    if (n === 2) return two;
    if (m >= 3 && m <= 10) return few;
    return many;
  }
  /* العبارة كاملة من غير رقم مع ١ أو ٢ */
  function lecPhrase(n) {
    if (window.MasarAr && window.MasarAr.count) return window.MasarAr.count(n, { one: 'محاضرة واحدة', two: 'محاضرتين', few: 'محاضرات', many: 'محاضرة' });
    n = Math.abs(Number(n) || 0); var m = n % 100;
    if (n === 1) return 'محاضرة واحدة'; if (n === 2) return 'محاضرتين';
    if (m >= 3 && m <= 10) return ar(n) + ' محاضرات'; return ar(n) + ' محاضرة';
  }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function load(k) { try { return JSON.parse(localStorage.getItem(k) || '{}'); } catch (e) { return {}; } }
  function save(k, o) { try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) { } }
  function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function todayISO() { return ymd(new Date()); }

  var S = load(KEY), P = load(PK);
  /* مصدر واحد للعدد: progress-core (محلي فورًا، وبيتحدّث من الـboard لو مسجّل دخول) */
  var done = (window.MasarProgress && window.MasarProgress.done) ? window.MasarProgress.done().ids : (S.done || {});
  var SUBJ = window.SUBJECTS || [];
  var FILES = window.FILES || [];

  function examOf(subjectId) {
    if (window.MASAR_EXAM_OF) { var e = window.MASAR_EXAM_OF(subjectId); if (e) return e; }
    var s = SUBJ.filter(function (x) { return x.id === subjectId; })[0];
    return s && s.exam ? { subject: subjectId, start: s.exam, name: s.name } : null;
  }
  function startMs(e) { return e ? new Date(e.start).getTime() : 0; }
  /* فرق الأيام بالتقويم (مش بالكسور): ٣٠ ديسمبر → ٣ يناير = ٤ أيام */
  function daysTo(start) {
    if (window.masarDaysLeft) return window.masarDaysLeft(start);
    var e = new Date(start), t = new Date();
    if (isNaN(e.getTime())) return null;
    var a = Date.UTC(e.getFullYear(), e.getMonth(), e.getDate());
    var b = Date.UTC(t.getFullYear(), t.getMonth(), t.getDate());
    return Math.round((a - b) / 86400000);
  }
  function filesOf(id) { return FILES.filter(function (f) { return f.subject === id && f.part === 'lectures'; }); }

  function computeRows() {
    return SUBJ.map(function (s) {
    var e = examOf(s.id), all = filesOf(s.id), dn = all.filter(function (f) { return done[f.id]; }).length;
    var ms = startMs(e), left = ms ? daysTo(e.start) : null;
    return { s: s, e: e, ms: ms, left: left, all: all.length, dn: dn };
    }).filter(function (r) { return r.all > 0; }).sort(function (a, b) {
      var am = a.ms || 1e15, bm = b.ms || 1e15;
      return am - bm;
    });
  }
  var rows = computeRows();

  function daysLabel(left) {
    if (left === null) return { t: 'مفيش موعد', c: 'over' };
    if (left < 0) return { t: 'خلص', c: 'over' };
    if (left === 0) return { t: 'النهاردة', c: 'hot' };
    if (left === 1) return { t: 'بكرة', c: 'hot' };
    if (left === 2) return { t: 'فاضل يومين', c: 'hot' };
    if (left <= 10) return { t: 'فاضل ' + ar(left) + ' أيام', c: left <= 3 ? 'hot' : '' };
    return { t: 'فاضل ' + ar(left) + ' يوم', c: '' };
  }
  function examTxt(e) {
    if (!e) return 'مفيش امتحان مسجّل';
    var d = new Date(e.start);
    var h = d.getHours(), m = d.getMinutes();
    var ap = h < 12 ? 'ص' : 'م';
    var hh = h % 12; if (!hh) hh = 12;
    return ar(d.getDate()) + ' ' + AR_M[d.getMonth()] + ' · ' + ar(hh) + ':' + (m < 10 ? '0' + m : ar(m)) + ' ' + ap;
  }

  /* ---------- الخطة اليومية ---------- */
  function buildPlan() {
    var horizon = 0;
    rows.forEach(function (r) { if (r.left !== null && r.left >= 0 && r.left < 14) horizon = Math.max(horizon, r.left + 1); });
    if (!horizon) horizon = 7;
    horizon = Math.min(horizon, 14);

    /* اللي فاضل، الأقرب امتحانًا الأول */
    var queue = [];
    rows.forEach(function (r) {
      if (r.left === null || r.left < 0) return;
      filesOf(r.s.id).forEach(function (f) {
        if (done[f.id]) return;
        queue.push({ id: f.id, subject: r.s.id, title: f.title || f.name || 'محاضرة', ms: r.ms });
      });
    });
    queue.sort(function (a, b) { return (a.ms - b.ms) || String(a.id).localeCompare(String(b.id)); });

    var days = [];
    for (var i = 0; i < horizon; i++) {
      var d = new Date(Date.now() + i * DAY);
      days.push({ iso: ymd(d), label: AR_D[d.getDay()] + (i === 0 ? ' (النهاردة)' : ''), date: ar(d.getDate()) + ' ' + AR_M[d.getMonth()], items: [] });
    }
    var perDay = Math.max(1, Math.ceil(queue.length / horizon));
    if (perDay > 3) perDay = 3;
    var k = 0;
    days.forEach(function (day) {
      for (var j = 0; j < perDay && k < queue.length; j++, k++) day.items.push(queue[k]);
    });
    return { made: todayISO(), horizon: horizon, total: queue.length, days: days, ck: (P.ck || {}) };
  }

  if (!P.days || !P.days.length || P.made !== todayISO()) {
    var fresh = buildPlan();
    if (P.days && P.days.length) fresh.ck = P.ck || {};
    P = fresh;
    save(PK, P);
  }

  /* ---------- الرسم ---------- */
  function paint() {
  head.innerHTML = '<div class="pl-head">'
    + '<a class="pl-back" href="index.html">→ الرئيسية</a>'
    + '<h1 class="pl-h1">تذاكر إيه لحد الامتحان</h1>'
    + '<p class="pl-sub">كل مادة وامتحانها وكام يوم فاضل، وبعدها خطة يوم بيوم على اللي لسه ما ذاكرتوش.</p>'
    + '</div>';

  var cards = rows.map(function (r) {
    var lb = daysLabel(r.left), pct = r.all ? Math.round(r.dn / r.all * 100) : 0;
    return '<div class="pl-card">'
      + '<div class="pl-row">'
      +   '<span class="pl-dot" style="background:' + esc(r.s.color || '#2C3790') + '"></span>'
      +   '<span class="pl-name">' + esc(r.s.name) + '</span>'
      +   '<span class="pl-chip ' + lb.c + '">' + lb.t + '</span>'
      + '</div>'
      + '<div class="pl-meta">' + esc(examTxt(r.e)) + ' · ذاكرت ' + ar(r.dn) + ' من ' + lecPhrase(r.all) + '</div>'
      + '<div class="pl-bar"><i style="width:' + pct + '%;background:' + esc(r.s.color || '#2C3790') + '"></i></div>'
      + '</div>';
  }).join('');

  var dayHTML = P.days.map(function (d) {
    var items = d.items.length ? d.items.map(function (it) {
      var s = SUBJ.filter(function (x) { return x.id === it.subject; })[0] || {};
      var on = P.ck && P.ck[it.id] ? ' on' : '';
      return '<a class="pl-item" href="lesson.html?subject=' + encodeURIComponent(it.subject) + '&id=' + encodeURIComponent(it.id) + '">'
        + '<span class="pl-ck' + on + '" data-ck="' + esc(it.id) + '"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span>'
        + '<span class="pl-it"><b>' + esc(it.title) + '</b><span>' + esc(s.name || '') + '</span></span>'
        + '</a>';
    }).join('') : '<div class="pl-rest">يوم راحة — مفيش حاجة مطلوبة</div>';
    return '<div class="pl-day' + (d.iso === todayISO() ? ' now' : '') + '">'
      + '<div class="pl-dh"><b>' + esc(d.label) + '</b><span style="white-space:nowrap;flex:none">' + esc(d.date) + '</span></div>'
      + items + '</div>';
  }).join('');

  /* العدد في العنوان = محاضرات بس (الخطة نفسها فيها سكاشن وملفات أسئلة كمان) */
  var lecIds = {};
  FILES.forEach(function (f) { if (f.part === 'lectures') lecIds[f.id] = 1; });
  var lecInPlan = 0;
  P.days.forEach(function (d) { d.items.forEach(function (it) { if (lecIds[it.id]) lecInPlan++; }); });

  body.innerHTML = '<div class="pl-h2"><b>موادك وامتحاناتها</b><span>' + ar(rows.length) + ' مواد</span></div>'
    + (cards || '<div class="pl-empty">مفيش مواد متسجلة.</div>')
    + '<div class="pl-h2"><b>خطة اليوم بيوم</b><span>' + ar(lecInPlan) + ' محاضرة في الخطة</span></div>'
    + dayHTML
    + '<button class="pl-btn ghost" id="plRegen" type="button">جدّد الخطة</button>'
    + '<p class="pl-sub" style="margin:10px 2px 24px">الخطة بتتحدّث لوحدها كل يوم، وبتوزّع اللي فاضل على الأيام اللي قبل أقرب امتحان. علّم على اللي خلصته وهوش يفضل يظهر.</p>';

  body.querySelectorAll('[data-ck]').forEach(function (el) {
    el.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var id = el.getAttribute('data-ck');
      P.ck = P.ck || {};
      if (P.ck[id]) delete P.ck[id]; else P.ck[id] = 1;
      save(PK, P);
      el.classList.toggle('on');
    });
  });
  var rg = document.getElementById('plRegen');
  if (rg) rg.addEventListener('click', function () {
    var keep = (P.ck || {});
    P = buildPlan(); P.ck = keep; save(PK, P);
    location.reload();
  });
  }

  paint();

  /* بعد أول رسم: بنسأل المصدر الوحيد. لو الـboard فيه رقم مختلف بنعيد الرسم بيه،
     ولو الـboard مش متاح أو مش مسجّل دخول بنفضل على المحلي (مفيش صفر غلط). */
  if (window.MasarProgress && window.MasarProgress.refresh) {
    try {
      window.MasarProgress.refresh(function (snap) {
        if (!snap || !snap.ids || !Object.keys(snap.ids).length) return;
        if (Object.keys(snap.ids).length === Object.keys(done).length) return;
        done = snap.ids;
        rows = computeRows();
        paint();
      });
    } catch (e) { }
  }
})();
