/* مسار — صفحة أحمد: مين سجل */
(function () {
  'use strict';
  var CFG = window.MASAR_FB || {};
  /* أسماء الدخول المسموح لها تفتح الصفحة دي — لازم تتطابق مع نفس اللستة في قواعد Firestore */
  var ADMINS = ['ahmedfouad'];
  var head = document.getElementById('adhead');
  var body = document.getElementById('adbody');
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); };

  function shell(inner) {
    head.innerHTML = '<div class="s5-head"><a class="s5-back" href="index.html">→ الرئيسية</a>' +
      '<div class="s5-kicker">الإدارة</div><h1>مين سجل</h1>' +
      '<p class="s5-sub">قائمة الحسابات اللي اتعملت على الموقع.</p></div>';
    body.innerHTML = inner;
  }

  if (!CFG.configured) { shell('<div class="s5-empty">الحسابات لسه مش متفعلة على الموقع.</div>'); return; }

  var cached = null;
  try { cached = JSON.parse(localStorage.getItem('masar.session') || 'null'); } catch (e) { cached = null; }
  if (!cached) { shell('<div class="s5-empty">ادخل بحسابك الأول.</div>'); return; }
  var uname = String(cached.username || '').toLowerCase();
  if (ADMINS.indexOf(uname) === -1) { shell('<div class="s5-empty">الصفحة دي لحساب أحمد بس.</div>'); return; }

  var base = CFG.sdk;
  function load(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }

  shell('<div class="s5-empty">بجيب القائمة…</div>');
  load(base + 'firebase-app-compat.js')
    .then(function () { return load(base + 'firebase-auth-compat.js'); })
    .then(function () { return load(base + 'firebase-firestore-compat.js'); })
    .then(function () {
      if (!firebase.apps.length) firebase.initializeApp({ apiKey: CFG.apiKey, authDomain: CFG.authDomain, projectId: CFG.projectId, storageBucket: CFG.storageBucket, messagingSenderId: CFG.messagingSenderId, appId: CFG.appId });
      return firebase.firestore().collection('users').orderBy('createdAt', 'desc').limit(200).get();
    })
    .then(function (qs) {
      var total = (window.FILES || []).length || 62;
      var rows = [];
      qs.forEach(function (d) {
        var u = d.data() || {};
        var done = 0;
        try { done = Object.keys((JSON.parse((u.progress || {})['masar.v1'] || '{}').done) || {}).length; } catch (e) { done = 0; }
        var pct = total ? Math.round(done / total * 100) : 0;
        var cr = u.createdAt && u.createdAt.toDate ? u.createdAt.toDate() : null;
        var ls = u.lastSeen && u.lastSeen.toDate ? u.lastSeen.toDate() : null;
        var f = function (dt) { return dt ? dt.toLocaleDateString('ar-EG', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '—'; };
        rows.push('<div class="s5-li s5-link" style="cursor:default"><span class="s5-li-s">' + (u.gender === 'f' ? 'أنثى' : 'ذكر') + '</span>' +
          '<span class="s5-li-q"><b>' + esc(u.name || d.id) + '</b><br><small>@' + esc(u.username || '') + ' · سجل ' + f(cr) + ' · آخر دخول ' + f(ls) + '</small></span>' +
          '<span class="s5-li-d">' + (done ? pct + '%' : '—') + '</span></div>');
      });
      if (!rows.length) { shell('<div class="s5-empty">مفيش حسابات مسجلة لسه.</div>'); return; }
      shell('<div class="s5-row"><span class="s5-chip">' + qs.size + ' حساب</span></div><div class="s5-list">' + rows.join('') + '</div>');
    })
    .catch(function (e) {
      var why = (e && (e.code || e.message)) || '';
      shell('<div class="s5-empty">مش عارف أجيب القائمة دلوقتي — اتأكد من النت.' +
        (why ? '<br><small style="opacity:.7">' + esc(why) + '</small>' : '') + '</div>');
    });
})();
