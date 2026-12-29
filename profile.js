/* مسار · البروفايل — صفحة عامة للطلبة («لوحة ملوّنة»)
   بتقرا الاسم والصورة والنقاط والشارات وبس. مفيش إيميل ولا أي بيانات شخصية. */
(function () {
  'use strict';
  var host = document.getElementById('pfHost');
  if (!host) return;

  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function sess() { try { return JSON.parse(localStorage.getItem('masar.session') || 'null') || {}; } catch (e) { return {}; } }
  function j(s) { try { return JSON.parse(s || '{}'); } catch (e) { return {}; } }
  function files() { return window.FILES || (typeof FILES !== 'undefined' ? FILES : []); }
  function subs() { return window.SUBJECTS || (typeof SUBJECTS !== 'undefined' ? SUBJECTS : []); }

  var me = sess();
  var q = {};
  try { q = new URLSearchParams(location.search); } catch (e) { }
  var want = String(q.get('u') || '').trim();
  var self = !want || want === String(me.uid || '');

  var P = { uid: '', name: '', username: '', photo: '', prog: {}, self: self, rank: 0, total: 0 };
  var auth = null, db = null;

  /* نفس معادلة النقاط اللي في المتصدرين */
  function points(prog) {
    var v1 = j(prog['masar.v1']);
    var done = v1.done ? Object.keys(v1.done).length : 0;
    var qq = v1.quiz || {}, best = 0;
    Object.keys(qq).forEach(function (k) { best += (qq[k] && qq[k].best) || 0; });
    var dv = v1.visits || v1.days || {};
    return Math.round(done * 10 + best / 10 + Object.keys(dv).length * 2);
  }
  function counts(prog) {
    var v1 = j(prog['masar.v1']);
    var done = v1.done ? Object.keys(v1.done) : [];
    var qq = v1.quiz || {};
    return { done: done.length, doneIds: done, quizzes: Object.keys(qq).length, quiz: qq, visits: (v1.visits || v1.days || {}), raw: v1 };
  }
  function streakOf(v1) {
    var days = Object.keys(v1.visits || v1.days || {}).sort();
    var run = 0, d = new Date(); d.setHours(0, 0, 0, 0);
    for (;;) {
      var k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      if (days.indexOf(k) > -1) { run++; d.setDate(d.getDate() - 1); } else break;
    }
    return run;
  }
  function badgeList(c) {
    var anySubj = subs().some(function (s) {
      var fs = files().filter(function (f) { return f.subject === s.id; });
      return fs.length && fs.every(function (f) { return c.doneIds.indexOf(f.id) > -1; });
    });
    var perfect = Object.keys(c.quiz).some(function (k) { return ((c.quiz[k] && c.quiz[k].best) || 0) >= 100; });
    return [
      ['🏆', 'خلصت مادة كاملة', anySubj],
      ['١٠', 'خلصت ١٠ دروس', c.done >= 10],
      ['✓', '١٠ من ١٠ في كويز', perfect],
      ['▤', 'أول درس خلصته', c.done >= 1],
      ['▲', '٥ أيام على التوالي', streakOf(c.raw) >= 5]
    ];
  }

  function heroHTML() {
    var initial = (P.name || P.username || '؟').trim().charAt(0);
    return '<div class="sa-phero">'
      + '<div class="band"><div class="dots"></div>'
      + (P.self ? '<a class="edit" href="account.html"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 20h4l10-10-4-4L4 16z"/></svg>تعديل</a>' : '')
      + '</div>'
      + '<div class="pbody">'
      + '<div class="pav">' + (P.photo ? '<img src="' + esc(P.photo) + '" alt="">' : esc(initial)) + '</div>'
      + '<h2>' + esc(P.name || 'طالب') + '</h2>'
      + '<div class="user">@' + esc(P.username || '') + '</div>'
      + '<div class="sa-chips"><span class="sa-chip">المستوى ' + ar(P.level) + '</span>'
      + (P.self ? '<span class="sa-chip g">ده حسابك</span>' : '')
      + '</div></div></div>';
  }

  function statsHTML(c) {
    var pts = P.boardOnly ? (P.boardPoints || 0) : points(P.prog);
    var doneN = P.boardOnly ? (P.boardLec || 0) : c.done;
    var rank = P.rank ? ar(P.rank) : '—';
    return '<div class="sa-pstats">'
      + '<div class="sa-stat"><div class="k">النقاط</div><b>' + ar(pts) + '</b></div>'
      + '<div class="sa-stat"><div class="k">الترتيب</div><b>' + rank + (P.total ? ' <small>من ' + ar(P.total) + '</small>' : '') + '</b></div>'
      + '<div class="sa-stat"><div class="k">محاضرات خلصها</div><b>' + ar(doneN) + '</b></div>'
      + '</div>';
  }

  function levelHTML(c) {
    var inLvl = (P.boardOnly ? (P.boardLec || 0) : c.done) % 8;
    var left = 8 - inLvl;
    var pc = Math.round(inLvl / 8 * 100);
    return '<div class="sa-lvl"><div class="r"><b>للمستوى ' + ar(P.level + 1) + '</b>'
      + '<span>' + ar(inLvl) + ' من ٨ محاضرات</span></div>'
      + '<div class="bar"><em style="width:' + pc + '%"></em></div>'
      + '<small>' + (left ? 'فاضل ' + ar(left) + ' محاضرة ويطلع للمستوى اللي بعده' : 'خلص مستوى كامل') + '</small></div>';
  }

  function badgesHTML(c) {
    var list = badgeList(c);
    return '<div class="sa-sec"><div class="sa-sec-h"><b>الشارات</b><i></i>'
      + '<span style="font-size:10px;font-weight:600;color:#5B45F0">' + ar(list.filter(function (b) { return b[2]; }).length) + ' من ' + ar(list.length) + '</span></div>'
      + '<div class="sa-badges">' + list.map(function (b) {
        return '<span class="sa-badge' + (b[2] ? '' : ' off') + '"><span class="e">' + b[0] + '</span>' + b[1] + '</span>';
      }).join('') + '</div></div>';
  }

  function subjHTML(c) {
    var list = subs().filter(function (s) { return files().some(function (f) { return f.subject === s.id; }); });
    if (!list.length) return '';
    return '<div class="sa-sec"><div class="sa-sec-h"><b>المواد</b><i></i></div>'
      + '<div class="sa-card">' + list.map(function (s) {
        var fs = files().filter(function (f) { return f.subject === s.id; });
        var dn = fs.filter(function (f) { return c.doneIds.indexOf(f.id) > -1; }).length;
        var pc = fs.length ? Math.round(dn / fs.length * 100) : 0;
        return '<div class="sa-subj"><span class="dot" style="background:' + esc(s.color || '#5B45F0') + '"></span>'
          + '<span class="nm">' + esc(s.name) + '</span>'
          + '<span class="bar"><em style="width:' + pc + '%;background:' + esc(s.color || '#5B45F0') + '"></em></span>'
          + '<span class="pc">' + ar(pc) + '٪</span></div>';
      }).join('') + '</div></div>';
  }

  function render() {
    var c = counts(P.prog);
    P.level = Math.floor((P.boardOnly ? (P.boardLec || 0) : c.done) / 8) + 1;
    host.innerHTML = heroHTML() + statsHTML(c) + levelHTML(c)
      + (P.boardOnly ? '' : badgesHTML(c) + subjHTML(c))
      + '<div class="sa-foot">مسار · الإعدادات والبروفايل</div>';
  }

  function empty(t, s) {
    host.innerHTML = '<div class="sa-empty" style="margin-top:14px"><b>' + t + '</b><p>' + s + '</p>'
      + '<a class="sa-btn" href="leaderboard.html" style="display:block;text-decoration:none">شوف الترتيب</a></div>';
  }

  function dock() {
    if (document.getElementById('nh-dock')) return;
    var d = document.createElement('nav');
    d.id = 'nh-dock';
    d.innerHTML = '<a href="index.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/></svg>الرئيسية</a>'
      + '<a href="catalog.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 5h7v15H4zM13 5h7v15h-7z"/></svg>المواد</a>'
      + '<a href="chat.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20 14a3 3 0 0 1-3 3H8l-4 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3Z"/></svg>الشات</a>'
      + '<a href="leaderboard.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M7 4h10v4a5 5 0 0 1-10 0Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-1M7 5H5a2 2 0 0 0 0 4h1M9 17h6M12 13v4M8 21h8"/></svg>مسابقات</a>'
      + '<a class="on" href="account.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>حسابي</a>';
    document.documentElement.appendChild(d);
  }

  function waitFB(cb, n) {
    n = n || 0;
    if (window.firebase && firebase.apps && firebase.apps.length && firebase.auth) {
      try { auth = firebase.auth(); db = firebase.firestore(); } catch (e) { }
      if (db) return cb();
    }
    if (n > 60) return cb();
    setTimeout(function () { waitFB(cb, n + 1); }, 200);
  }

  function withSelf() {
    /* لصاحب الحساب: تقدّم الجهاز أدقّ من المستند لو أحدث */
    if (!P.self) return P.prog;
    var local = {};
    try { local = { 'masar.v1': localStorage.getItem('masar.v1') || '{}' }; } catch (e) { }
    var a = j(local['masar.v1']).done || {}, b = j(P.prog['masar.v1']).done || {};
    if (Object.keys(a).length >= Object.keys(b).length) return local;
    return P.prog;
  }

  function rankOf(uid) {
    if (!db) return;
    /* الترتيب من مجموعة board (مسموح قراءتها لأي طالب) مش من users */
    db.collection('board').orderBy('points', 'desc').limit(300).get().then(function (snap) {
      var i = 0;
      snap.forEach(function (d) { i++; if (d.id === uid && !P.rank) P.rank = i; });
      P.total = snap.size || i;
      if (P.rank) render();
    })['catch'](function () { });
  }

  function start() {
    dock();
    host.innerHTML = '<div class="sa-empty" style="margin-top:14px"><b>بنحمّل البروفايل…</b><p>لحظات.</p></div>';
    if (!me.uid && !want) {
      empty('محتاج تسجل دخول الأول', 'البروفايل بيظهر لحساب مسجّل.');
      return;
    }
    waitFB(function () {
      if (!db) { empty('مش قادر أفتح البروفايل', 'اتأكد من النت وجرّب تاني.'); return; }
      var p;
      if (self) {
        P.uid = me.uid;
        p = db.collection('users').doc(P.uid).get();
      } else if (/^[A-Za-z0-9]{20,}$/.test(want)) {
        P.uid = want;
        p = db.collection('users').doc(want).get();
      } else {
        p = db.collection('usernames').doc(want.toLowerCase()).get().then(function (s) {
          if (!s.exists) return null;
          P.uid = (s.data() || {}).uid || '';
          return P.uid ? db.collection('users').doc(P.uid).get() : null;
        }).then(function (snap) {
          if (snap) return snap;
          /* الحسابات القديمة اللي اتسجلت قبل مجموعة usernames: بندوّر على الاسم في users */
          return db.collection('users').where('username', '==', want.toLowerCase()).limit(1).get()
            .then(function (q) {
              if (!q || q.empty) return null;
              var d0 = q.docs[0];
              P.uid = d0.id;
              return d0;
            })['catch'](function () { return null; });
        });
      }
      p.then(function (snap) {
        if (!snap || !snap.exists) { empty('مفيش طالب بالاسم ده', 'اتأكد من اللينك أو شوف الترتيب.'); return; }
        var d = snap.data() || {};
        P.name = d.name || d.username || 'طالب';
        P.username = d.username || '';
        P.photo = d.photo || '';
        P.prog = d.progress || {};
        if (P.self) P.prog = withSelf();
        P.self = P.self || (d.username && me.username && String(d.username).toLowerCase() === String(me.username).toLowerCase());
        render();
        rankOf(P.uid);
      })['catch'](function () {
        /* مستند users مقفول على صاحبه، فبنجيب اللي متاح للكل من board */
        if (!P.uid) { empty('مش قادر أفتح البروفايل', 'اتأكد من النت وجرّب تاني.'); return; }
        db.collection('board').doc(P.uid).get().then(function (b) {
          if (!b.exists) { empty('مفيش طالب بالاسم ده', 'اتأكد من اللينك أو شوف الترتيب.'); return; }
          var d = b.data() || {};
          P.name = d.name || 'طالب';
          P.boardOnly = true;
          P.boardPoints = d.points || 0;
          P.boardLec = d.lectures || 0;
          render();
          rankOf(P.uid);
        })['catch'](function () { empty('مش قادر أفتح البروفايل', 'اتأكد من النت وجرّب تاني.'); });
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
