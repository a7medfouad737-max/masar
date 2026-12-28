/* مسار · «نبض» — المتصدرين: ترتيب حقيقي من progress المستخدمين في Firestore */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') return;
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  var host = document.getElementById('lbHost');

  function dock() {
    if (document.getElementById('nh-dock')) return;
    var d = document.createElement('nav');
    d.id = 'nh-dock';
    d.innerHTML = '<a href="index.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/></svg>الرئيسية</a>'
      + '<a href="catalog.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 5h7v15H4zM13 5h7v15h-7z"/></svg>المواد</a>'
      + '<button type="button" data-soon="الشات"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20 14a3 3 0 0 1-3 3H8l-4 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3Z"/></svg>الشات</button>'
      + '<a class="on" href="leaderboard.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M7 4h10v4a5 5 0 0 1-10 0Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-1M7 5H5a2 2 0 0 0 0 4h1M9 17h6M12 13v4M8 21h8"/></svg>مسابقات</a>'
      + '<a href="account.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>حسابي</a>';
    document.documentElement.appendChild(d);
  }

  function j(s) { try { return JSON.parse(s || '{}'); } catch (e) { return {}; } }

  /* النقاط = ١٠ لكل محاضرة مخلّصة + أفضل نسبة كويز ÷ ١٠ + يوم مذاكرة × ٢ */
  function points(prog) {
    var v1 = j(prog['masar.v1']);
    var done = v1.done ? Object.keys(v1.done).length : 0;
    var q = v1.quiz || {}, best = 0;
    Object.keys(q).forEach(function (k) { best += (q[k] && q[k].best) || 0; });
    var dv = v1.visits || v1.days || {};
    var days = Object.keys(dv).length;
    return Math.round(done * 10 + best / 10 + days * 2);
  }
  function detail(prog) {
    var v1 = j(prog['masar.v1']);
    var done = v1.done ? Object.keys(v1.done).length : 0;
    var q = v1.quiz || {}, n = Object.keys(q).length;
    return { done: done, quizzes: n };
  }

  function empty(msg, cta) {
    host.innerHTML = '<div class="lb-hero"><div class="lb-k">ترتيب حقيقي</div>'
      + '<div class="lb-big">الترتيب<small>من تقدمك</small></div>'
      + '<div class="lb-sub">الترتيب بيتحسب من تقدمك الفعلي: محاضرات مخلّصة + نتايج كويزات + أيام مذاكرة.</div></div>'
      + '<div class="lb-empty"><b>' + msg + '</b>' + (cta || '') + '</div>';
  }

  function boot() {
    window.__lbBoot = boot;
    dock();
    if (typeof firebase === 'undefined' || !firebase.firestore) {
      /* الـSDK بيوصل متأخر أحيانًا — بنستنى بدل ما نقول «محتاج إنترنت» */
      var tr = (window.__lbTries = (window.__lbTries || 0) + 1);
      if (tr < 40) { setTimeout(function () { if (window.__lbBoot) window.__lbBoot(); }, 250); return; }
      empty('الترتيب محتاج إنترنت'); return;
    }
    var auth = firebase.auth ? firebase.auth() : null;
    var me = auth && auth.currentUser ? auth.currentUser.uid : null;
    var db;
    try { db = firebase.firestore(); } catch (e) { empty('الترتيب محتاج إنترنت'); return; }

    /* بنقرا من board؛ ولو القواعد لسه مش منشورة بنرجع لـusers مؤقتًا */
    function loadRows() {
      return db.collection('board').orderBy('points', 'desc').limit(200).get().then(function (snap) {
        var rows = [];
        snap.forEach(function (d) {
          var u = d.data() || {};
          var pts = u.points || 0;
          rows.push({ uid: d.id, name: u.name || 'طالب', pts: pts, done: u.lectures || 0, quizzes: u.quizzes || 0, zero: !pts });
        });
        rows.sort(function (a, b) { return (b.pts - a.pts) || String(a.name).localeCompare(String(b.name)); });
        return rows;
      })['catch'](function () {
        return db.collection('users').limit(200).get().then(function (snap) {
          var rows = [];
          snap.forEach(function (d) {
            var u = d.data() || {};
            var pts = points(u.progress || {});
            if (!pts) return;
            var dt = detail(u.progress || {});
            rows.push({ uid: d.id, name: u.name || u.username || 'طالب', pts: pts, done: dt.done, quizzes: dt.quizzes });
          });
          rows.sort(function (a, b) { return b.pts - a.pts; });
          return rows;
        });
      });
    }

    loadRows().then(function (rows) {
      if (!rows.length) { empty('لسه محدش جمع نقاط', '<p>خلص محاضرة أو كويز وهتلاقي اسمك هنا.</p>'); return; }
      var mine = rows.filter(function (r) { return r.uid === me; })[0];
      var withPts = rows.filter(function (r) { return r.pts > 0; }).length;
      var top = rows;
      host.innerHTML = '<div class="lb-hero"><div class="lb-k">المتصدرين</div>'
        + '<div class="lb-big">' + ar(withPts) + '<small>عندهم نقاط من ' + ar(rows.length) + '</small></div>'
        + '<div class="lb-sub">' + (mine ? 'مركزك: ' + ar(rows.indexOf(mine) + 1) + ' · ' + ar(mine.pts) + ' نقطة' : 'سجّل دخولك عشان تدخل الترتيب') + '</div></div>'
        + '<div class="lb-list">' + top.map(function (r, i) {
          var rk = i + 1;
          var cls = rk === 1 ? 'g' : rk === 2 ? 's' : rk === 3 ? 'b' : '';
          return '<div class="lb-row' + (r.uid === me ? ' me' : '') + (r.pts ? '' : ' zero') + '">'
            + '<span class="lb-r ' + cls + '">' + ar(rk) + '</span>'
            + '<span class="lb-n">' + esc(r.name) + '<small>' + ar(r.done) + ' محاضرة · ' + ar(r.quizzes) + ' كويز</small></span>'
            + '<span class="lb-p">' + ar(r.pts) + '<i>نقطة</i></span></div>';
        }).join('') + '</div>'
        + '<p class="lb-note">النقاط: ١٠ لكل محاضرة مخلّصة، وأفضل نسبة كويز ÷ ١٠، ويومين لكل يوم مذاكرة.</p>';
    })['catch'](function () {
      empty('مش قادر أجيب الترتيب', '<p>اتأكد من النت وارجع تاني.</p>');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 700); });
  else setTimeout(boot, 700);
})();
