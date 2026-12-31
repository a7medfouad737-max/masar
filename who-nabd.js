/* مسار · «نبض» — صفحة «الطلاب» للأدمن: كروت، بحث، ترتيب، ملخص */
(function () {
  'use strict';
  var AR = '0123456789';
  function ar(n) { return String(n == null ? '' : n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  var ADMIN_MAIL = 'ahmedfouad@masar-students.web.app';
  var host = document.getElementById('whoList');
  var sumBox = document.getElementById('whoSum');
  var state = { all: [], q: '', sort: 'seen', shown: 50 };

  function j(s) { try { return JSON.parse(s || '{}'); } catch (e) { return {}; } }
  var MON = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function dShort(ts) {
    if (!ts) return '—';
    var d = ts.toDate ? ts.toDate() : new Date(ts);
    if (isNaN(d.getTime())) return '—';
    return ar(d.getDate()) + ' ' + MON[d.getMonth()] + ' ' + ar(d.getFullYear());
  }
  function sameDay(ts) {
    if (!ts) return false;
    var d = ts.toDate ? ts.toDate() : new Date(ts);
    var n = new Date();
    return d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth() && d.getDate() === n.getDate();
  }
  function ago(ts) {
    if (!ts) return 'لسه';
    var d = ts.toDate ? ts.toDate() : new Date(ts);
    if (isNaN(d.getTime())) return 'لسه';
    var m = Math.floor((Date.now() - d.getTime()) / 60000);
    if (m < 1) return 'دلوقتي';
    if (m < 60) return 'قبل ' + ar(m) + ' دقيقة';
    var h = Math.floor(m / 60);
    if (h < 24) return 'قبل ' + ar(h) + ' ساعة';
    var dd = Math.floor(h / 24);
    if (dd === 1) return 'امبارح';
    if (dd < 7) return 'قبل ' + ar(dd) + ' أيام';
    return esc(dShort(ts));
  }
  /* المحاضرات بس — نفس مصدر بيانات المنهج (window.FILES)،
     مش كل مفتاح مكتمل: السكاشن وملفات الأسئلة مش محاضرات. */
  var LEC_IDS = (function () {
    try {
      var F = window.FILES || [], m = {};
      for (var i = 0; i < F.length; i++) if (F[i].part === 'lectures') m[F[i].id] = 1;
      return Object.keys(m).length ? m : null;
    } catch (e) { return null; }
  })();
  function metrics(prog) {
    var v1 = j(prog['masar.v1']);
    var dn = v1.done ? Object.keys(v1.done).filter(function (k) { return !LEC_IDS || LEC_IDS[k]; }).length : 0;
    var qz = v1.quiz || {}, bs = 0, qn = 0;
    Object.keys(qz).forEach(function (k) { var b = (qz[k] && qz[k].best) || 0; bs += b; if (b > 0) qn++; });
    var dv = v1.visits || v1.days || {};
    var pts = Math.round(dn * 10 + bs / 10 + Object.keys(dv).length * 2);
    var best = 0;
    Object.keys(qz).forEach(function (k) { var b = (qz[k] && qz[k].best) || 0; if (b > best) best = b; });
    return { pts: pts, lectures: dn, quizzes: qn, best: best, days: Object.keys(dv).length };
  }

  function paint() {
    var q = state.q.trim().toLowerCase();
    var rows = state.all.filter(function (r) {
      return !q || r.name.toLowerCase().indexOf(q) >= 0 || r.username.toLowerCase().indexOf(q) >= 0;
    });
    if (state.sort === 'points') rows.sort(function (a, b) { return b.pts - a.pts; });
    else if (state.sort === 'new') rows.sort(function (a, b) { return (b.createdMs || 0) - (a.createdMs || 0); });
    else rows.sort(function (a, b) { return (b.lastMs || 0) - (a.lastMs || 0) || (b.createdMs || 0) - (a.createdMs || 0); });
    var total = state.all.length;
    var today = state.all.filter(function (r) { return r.today; }).length;
    var avg = total ? Math.round(state.all.reduce(function (s, r) { return s + r.pts; }, 0) / total) : 0;
    if (sumBox) {
      sumBox.innerHTML = '<div class="who-k"><b>' + ar(total) + '</b><span>إجمالي الطلاب</span></div>'
        + '<div class="who-k"><b>' + ar(today) + '</b><span>دخلوا النهاردة</span></div>'
        + '<div class="who-k"><b>' + ar(avg) + '</b><span>متوسط النقاط</span></div>';
    }
    if (!total) { host.innerHTML = '<div class="who-empty">لسه محدش سجل غيرك</div>'; return; }
    if (!rows.length) { host.innerHTML = '<div class="who-empty">مفيش طالب بالاسم ده</div>'; return; }
    var slice = rows.slice(0, state.shown);
    host.innerHTML = slice.map(function (r) {
      return '<div class="who-card">'
        + '<div class="who-top"><b>' + esc(r.name) + '</b><span class="who-g">' + (r.gender === 'f' ? 'أنثى' : r.gender === 'm' ? 'ذكر' : 'مش محدد') + '</span></div>'
        + '<div class="who-un">@' + esc(r.username) + '</div>'
        + '<div class="who-meta">'
        +   '<span>سجل ' + esc(dShort(r.createdAt)) + '</span>'
        +   '<span>آخر ظهور ' + (r.lastMs ? ago(r.lastSeen) : 'لسه') + '</span>'
        + '</div>'
        + '<div class="who-nums">'
        +   '<span><bdi dir="ltr">' + ar(r.lectures) + '</bdi> محاضرة</span>'
        +   '<span><bdi dir="ltr">' + ar(r.quizzes) + '</bdi> كويز</span>'
        +   '<span class="who-pts"><bdi dir="ltr">' + ar(r.pts) + '</bdi> نقطة</span>'
        + '</div>'
        + '<div class="who-meta">'
        +   '<span>أفضل كويز ' + (r.best ? '<bdi dir="ltr">' + ar(r.best) + '</bdi>٪' : 'لسه') + '</span>'
        +   '<span>أيام نشاط <bdi dir="ltr">' + ar(r.days) + '</bdi></span>'
        +   '<span>اتسجل ' + esc(dShort(r.createdAt)) + '</span>'
        + '</div></div>';
    }).join('');
    if (rows.length > state.shown) {
      host.innerHTML += '<button type="button" class="who-more" id="whoMore">وريني ' + ar(Math.min(20, rows.length - state.shown)) + ' كمان</button>';
      var b = document.getElementById('whoMore');
      if (b) b.onclick = function () { state.shown += 20; paint(); };
    }
  }

  var fbTries = 0;
  function boot() {
    /* المكتبة بتتحمّل من auth.js بشكل غير متزامن — بنستنى بدل ما نلوم النت */
    if (typeof firebase === 'undefined' || !firebase.firestore || !firebase.auth) {
      if (++fbTries > 40) {
        if (host) host.innerHTML = '<div class="who-empty">مش قادر أحمّل مكتبة Firebase (سكربتات جوجل ما وصلتش). اتأكد إن النت شغال وجرّب تحديث الصفحة.</div>';
        return;
      }
      setTimeout(boot, 400);
      return;
    }
    var auth = firebase.auth();
    auth.onAuthStateChanged(function (u) {
      if (!u) { host.innerHTML = '<div class="who-empty">سجّل دخولك الأول</div>'; return; }
      var mail = String(u.email || '').toLowerCase();
      var sess = {};
      try { sess = JSON.parse(localStorage.getItem('masar.session') || '{}'); } catch (e) { }
      if (mail !== ADMIN_MAIL && String(sess.username || '') !== 'ahmedfouad') {
        host.innerHTML = '<div class="who-empty">الصفحة دي للأدمن بس</div>'; return;
      }
      var db = firebase.firestore();
      db.collection('users').get().then(function (snap) {
        var rows = [];
        snap.forEach(function (d) {
          var x = d.data() || {};
          var m = metrics(x.progress || {});
          rows.push({
            uid: d.id, name: x.name || x.username || 'طالب', username: x.username || '—',
            gender: x.gender || '', createdAt: x.createdAt, lastSeen: x.lastSeen,
            createdMs: x.createdAt && x.createdAt.toMillis ? x.createdAt.toMillis() : 0,
            lastMs: x.lastSeen && x.lastSeen.toMillis ? x.lastSeen.toMillis() : 0,
            today: sameDay(x.lastSeen), pts: m.pts, lectures: m.lectures, quizzes: m.quizzes,
            best: m.best, days: m.days
          });
        });
        state.all = rows; paint();
      })['catch'](function (err) {
        var code = (err && err.code) || '';
        var msg = code === 'permission-denied'
          ? 'مش مسموح اقرأ بيانات الطلاب من قاعدة البيانات (permission-denied) — محتاج مراجعة قواعد Firestore.'
          : code === 'unavailable'
            ? 'سيرفر Firebase مش متاح دلوقتي (unavailable) — جرّب تحديث الصفحة بعد شوية.'
            : code === 'failed-precondition'
              ? 'القراءة محتاجة فهرس ناقص في قاعدة البيانات (failed-precondition).'
              : 'مش قادر أقرا البيانات دلوقتي' + (code ? ' (' + code + ')' : '') + '.';
        host.innerHTML = '<div class="who-empty">' + msg + '</div>';
        try { if (window.console) console.warn('who:', err); } catch (e) { }
      });
    });
  }

  var si = document.getElementById('whoSearch');
  if (si) si.addEventListener('input', function () { state.q = si.value; state.shown = 20; paint(); });
  var so = document.getElementById('whoSort');
  if (so) so.addEventListener('change', function () { state.sort = so.value; state.shown = 20; paint(); });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 600); });
  else setTimeout(boot, 600);
})();
