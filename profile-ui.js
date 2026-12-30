/* مسار · حسابي — التصميم المعتمد (كحلي #2C3790)
   بيشتغل لصاحبه (تفاصيل كاملة) وللطلبة التانيين من مستند board العام،
   وبيحترم pub.hide و pub.hideSubjects. أرقام لاتينية بس. */
(function () {
  'use strict';
  var host = document.getElementById('pfHost');
  if (!host) return;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function sess() { try { return JSON.parse(localStorage.getItem('masar.session') || 'null') || {}; } catch (e) { return {}; } }
  function j(s) { try { return JSON.parse(s || '{}'); } catch (e) { return {}; } }
  function files() { return window.FILES || (typeof FILES !== 'undefined' ? FILES : []); }
  function subs() { return window.SUBJECTS || (typeof SUBJECTS !== 'undefined' ? SUBJECTS : []); }
  function sortSubs(l) { try { return window.MASAR_SORT_SUBJECTS ? window.MASAR_SORT_SUBJECTS(l) : l; } catch (e) { return l; } }

  var me = sess();
  var q = {};
  try { q = new URLSearchParams(location.search); } catch (e) { }
  var want = String(q.get('u') || '').trim();
  var self = !want || want === String(me.uid || '');

  var P = { uid: '', name: '', username: '', photo: '', college: '', self: self, rank: 0, total: 0, C: null, noSubjects: false };
  var db = null;

  var IC = {
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
    first: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5 4h14v16H5z"/><path d="M9 9h6M9 13h6"/></svg>',
    ten: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 12l2 2 4-4"/></svg>',
    days: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 3l2.5 6H21l-5 4 2 6-6-4-6 4 2-6-5-4h6.5z"/></svg>',
    full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="9" r="5"/><path d="M8 14l-1 7 5-3 5 3-1-7"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 20h4l10-10-4-4L4 16z"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/></svg>'
  };

  function points(prog) {
    var v1 = j(prog['masar.v1']);
    var done = v1.done ? Object.keys(v1.done).length : 0;
    var qq = v1.quiz || {}, best = 0;
    Object.keys(qq).forEach(function (k) { best += (qq[k] && qq[k].best) || 0; });
    var dv = v1.visits || v1.days || {};
    return Math.round(done * 10 + best / 10 + Object.keys(dv).length * 2);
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
  function ctxFromProgress(prog) {
    var v1 = j(prog['masar.v1']);
    var ids = v1.done ? Object.keys(v1.done) : [];
    var bySubj = {};
    files().forEach(function (f) { if (ids.indexOf(f.id) > -1) bySubj[f.subject] = (bySubj[f.subject] || 0) + 1; });
    var full = subs().filter(function (s) {
      var fs = files().filter(function (f) { return f.subject === s.id; });
      return fs.length && fs.every(function (f) { return ids.indexOf(f.id) > -1; });
    }).map(function (s) { return s.id; });
    var qq = v1.quiz || {};
    var perfect = Object.keys(qq).some(function (k) { return ((qq[k] && qq[k].best) || 0) >= 100; });
    return { done: ids.length, bySubj: bySubj, full: full, perfect: perfect, streak: streakOf(v1), pts: points(prog) };
  }
  function ctxFromBoard(d) {
    var pub = d.pub || {};
    return {
      done: typeof pub.done === 'number' ? pub.done : (d.lectures || 0),
      bySubj: pub.subj || {},
      full: pub.full || [],
      perfect: !!pub.perfect,
      streak: pub.streak || 0,
      pts: d.points || 0
    };
  }
  function badges(c) {
    return [
      ['first', 'أول درس', c.done >= 1],
      ['ten', '10 دروس', c.done >= 10],
      ['days', 'خمس أيام', (c.streak || 0) >= 5],
      ['full', 'مادة كاملة', (c.full || []).length > 0]
    ];
  }

  function heroHTML(c) {
    var initial = (P.name || P.username || '؟').trim().charAt(0);
    var lvl = Math.floor(c.done / 8) + 1;
    var sub = P.college ? esc(P.college) : ('@' + esc(P.username || ''));
    var earned = badges(c).filter(function (b) { return b[2]; }).length;
    return '<div class="ui-hero">'
      + '<div class="top">'
      + '<div class="av">' + (P.photo ? '<img src="' + esc(P.photo) + '" alt="">' : IC.user) + '</div>'
      + '<div class="who"><b>' + esc(P.name || 'طالب') + '</b><span>' + sub + '</span>'
      + '<span class="lvl">' + IC.bolt + 'المستوى ' + lvl + '</span></div>'
      + '</div>'
      + '<div class="stats">'
      + '<div class="stat"><b>' + c.done + '</b><span>محاضرة خلصت</span></div>'
      + '<div class="stat"><b>' + c.pts + '</b><span>نقطة</span></div>'
      + '<div class="stat"><b>' + earned + '</b><span>شارة</span></div>'
      + '</div></div>';
  }

  function subjectsHTML(c) {
    var all = sortSubs(subs());
    var withFiles = all.filter(function (s) { return files().some(function (f) { return f.subject === s.id; }); });
    var shown = [], rest = [];
    withFiles.forEach(function (s) { if ((c.bySubj[s.id] || 0) > 0) shown.push(s); else rest.push(s); });
    if (!shown.length) shown = withFiles.slice(0, 4);
    var rows = shown.map(function (s) {
      var total = files().filter(function (f) { return f.subject === s.id; }).length;
      var dn = Math.min(c.bySubj[s.id] || 0, total);
      var pc = total ? Math.round(dn / total * 100) : 0;
      return '<div class="ui-subj">'
        + '<span class="bar"><em style="width:' + pc + '%;background:' + esc(s.color || '#2C3790') + '"></em></span>'
        + '<span class="num">' + dn + ' من ' + total + '</span>'
        + '<span class="nm"><b>' + esc(s.name) + '</b><span>' + esc(s.code || '') + '</span></span>'
        + '<span class="dot" style="background:' + esc(s.color || '#2C3790') + '"></span>'
        + '</div>';
    }).join('');
    return '<div class="ui-sec"><b>موادك</b><a href="catalog.html">كل المواد</a></div>'
      + '<div class="ui-card">' + rows + '</div>'
      + (rest.length ? '<div class="ui-card" style="margin-top:10px"><a class="ui-row tap" href="catalog.html" style="justify-content:space-between">'
        + '<span class="ui-tx"><b>' + rest.length + ' مواد ثانوية</b></span><span class="ui-val">' + IC.chev + '</span></a></div>' : '');
  }

  function badgesHTML(c) {
    var list = badges(c);
    return '<div class="ui-sec"><b>إنجازاتك</b><span>كل الشارات</span></div>'
      + '<div class="ui-card"><div class="ui-badges">' + list.map(function (b) {
        return '<div class="ui-badge' + (b[2] ? '' : ' off') + '"><div class="e">' + IC[b[0]] + '</div><b>' + b[1] + '</b></div>';
      }).join('') + '</div></div>';
  }

  function render() {
    var c = P.C;
    host.innerHTML = heroHTML(c)
      + (P.noSubjects ? '' : subjectsHTML(c))
      + badgesHTML(c)
      + (P.self ? '<div style="margin-top:14px"><a class="ui-btn ghost" href="account.html">' + IC.pen + 'عدّل الملف</a></div>' : '')
      + '<div class="ui-foot">مسار · الحساب</div>';
  }

  function empty(t, s, href) {
    host.innerHTML = '<div class="ui-empty" style="margin-top:14px"><b>' + t + '</b><p>' + s + '</p>'
      + (href ? '<a class="ui-btn" href="' + href + '">شوف الترتيب</a>' : '') + '</div>';
  }

  function dock() {
    var d = document.getElementById('ui-dock');
    if (!d) return;
    var items = [
      ['index.html', 'الرئيسية', '<path d="M4 11l8-7 8 7v8a2 2 0 01-2 2H6a2 2 0 01-2-2z"/>', ''],
      ['catalog.html', 'المواد', '<path d="M4 5h7v15H4zM13 5h7v15h-7z"/>', ''],
      ['chat.html', 'الشات', '<path d="M20 14a3 3 0 01-3 3H8l-4 3V6a3 3 0 013-3h10a3 3 0 013 3z"/>', ''],
      ['competitions.html', 'مسابقات', '<path d="M7 4h10v4a5 5 0 01-10 0z"/><path d="M17 5h2a2 2 0 010 4h-1M7 5H5a2 2 0 000 4h1M9 17h6M12 13v4M8 21h8"/>', ''],
      ['profile.html', 'حسابي', '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>', 'on']
    ];
    d.innerHTML = items.map(function (it) {
      return '<a href="' + it[0] + '" class="' + it[3] + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + it[2] + '</svg>' + it[1] + '</a>';
    }).join('');
  }

  function rankOf(uid) {
    if (!db) return;
    db.collection('board').orderBy('points', 'desc').limit(300).get().then(function (snap) {
      var i = 0;
      snap.forEach(function (d) { i++; if (d.id === uid && !P.rank) P.rank = i; });
      P.total = snap.size || i;
    })['catch'](function () { });
  }

  function fromBoard(doc) {
    var d = doc.data() || {};
    var pub = d.pub || {};
    if (pub.hide === true) {
      empty('البروفايل ده مش متاح', 'صاحبه قافل الظهور للطلبة من الإعدادات.', 'leaderboard.html');
      return;
    }
    P.uid = doc.id;
    P.name = d.name || 'طالب';
    P.username = d.username || '';
    P.photo = d.photo || '';
    P.noSubjects = pub.hideSubjects === true;
    P.C = ctxFromBoard(d);
    render();
    rankOf(P.uid);
  }

  /* القواعد بتطلب مستخدم مسجّل؛ Firebase بيرجّع الجلسة من الجهاز، فبنستناها */
  function waitAuth() {
    return new Promise(function (res) {
      var done = false;
      var fin = function () { if (!done) { done = true; res(true); } };
      try {
        if (firebase.auth().currentUser) return fin();
        var un = firebase.auth().onAuthStateChanged(function (u) { if (u) { try { un(); } catch (e) { } fin(); } });
        setTimeout(fin, 3000);
      } catch (e) { fin(); }
    });
  }

  function loadSDK() {
    var CFG = window.MASAR_FB || {};
    function s(src) { return new Promise(function (res, rej) { var e = document.createElement('script'); e.src = src; e.onload = res; e.onerror = rej; document.head.appendChild(e); }); }
    if (window.firebase && firebase.apps && firebase.apps.length) { db = firebase.firestore(); return waitAuth().then(function () { return true; }); }
    if (!CFG.configured) return Promise.resolve(false);
    return s(CFG.sdk + 'firebase-app-compat.js')
      .then(function () { return s(CFG.sdk + 'firebase-auth-compat.js'); })
      .then(function () { return s(CFG.sdk + 'firebase-firestore-compat.js'); })
      .then(function () {
        try {
          firebase.initializeApp({ apiKey: CFG.apiKey, authDomain: CFG.authDomain, projectId: CFG.projectId, storageBucket: CFG.storageBucket, messagingSenderId: CFG.messagingSenderId, appId: CFG.appId });
        } catch (e) { }
        db = firebase.firestore();
        return waitAuth().then(function () { return true; });
      })['catch'](function () { return false; });
  }

  function start() {
    dock();
    host.innerHTML = '<div class="ui-empty" style="margin-top:14px"><b>بنحمّل الحساب…</b><p>لحظات.</p></div>';
    if (!me.uid && !want) {
      empty('محتاج تسجل دخول الأول', 'البروفايل بيظهر لحساب مسجّل.', 'login.html?next=profile.html');
      return;
    }
    loadSDK().then(function (ok) {
      if (!ok || !db) { empty('مش قادر أفتح الحساب', 'اتأكد من النت وجرّب تاني.', ''); return; }
      if (self) {
        P.uid = me.uid;
        db.collection('users').doc(P.uid).get().then(function (snap) {
          var d = snap && snap.exists ? (snap.data() || {}) : {};
          P.name = d.name || me.name || 'طالب';
          P.username = d.username || me.username || '';
          P.photo = d.photo || '';
          P.college = (d.settings && d.settings.college) || '';
          var prog = d.progress || {};
          try {
            var local = { 'masar.v1': localStorage.getItem('masar.v1') || '{}' };
            var a = j(local['masar.v1']).done || {}, b = j(prog['masar.v1']).done || {};
            if (Object.keys(a).length >= Object.keys(b).length) prog = local;
          } catch (e) { }
          P.C = ctxFromProgress(prog);
          render();
          rankOf(P.uid);
        })['catch'](function () {
          db.collection('board').doc(P.uid).get().then(function (b) {
            if (!b.exists) { empty('مفيش بيانات للحساب ده', 'جرّب تاني بعد شوية.', ''); return; }
            fromBoard(b);
          })['catch'](function () { empty('مش قادر أفتح الحساب', 'اتأكد من النت وجرّب تاني.', ''); });
        });
        return;
      }
      if (/^[A-Za-z0-9]{20,}$/.test(want)) {
        db.collection('board').doc(want).get().then(function (snap) {
          if (!snap || !snap.exists) { empty('مفيش طالب بالاسم ده', 'اتأكد من اللينك أو شوف الترتيب.', 'leaderboard.html'); return; }
          fromBoard(snap);
        })['catch'](function () { empty('مش قادر أفتح البروفايل', 'اتأكد من النت وجرّب تاني.', ''); });
      } else {
        db.collection('board').where('username', '==', want.toLowerCase()).limit(1).get().then(function (r) {
          if (!r || r.empty) { empty('مفيش طالب بالاسم ده', 'اتأكد من اللينك أو شوف الترتيب.', 'leaderboard.html'); return; }
          fromBoard(r.docs[0]);
        })['catch'](function () { empty('مش قادر أفتح البروفايل', 'اتأكد من النت وجرّب تاني.', ''); });
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
