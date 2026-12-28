/* مسار · «نبض» — «مين سجل» (للأدمن بس) */
(function () {
  'use strict';
  var host = document.getElementById('whoHost');
  if (!host) return;
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  var MO = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function toDate(v) {
    try {
      var d = (v && typeof v.toDate === 'function') ? v.toDate() : (v ? new Date(v) : null);
      return (d && !isNaN(d.getTime())) ? d : null;
    } catch (e) { return null; }
  }
  function fmt(v) {
    var d = toDate(v); if (!d) return '—';
    return ar(d.getDate()) + ' ' + MO[d.getMonth()] + ' ' + ar(d.getFullYear());
  }
  function sameDay(v) {
    var d = toDate(v); if (!d) return false;
    var n = new Date();
    return d.getDate() === n.getDate() && d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear();
  }
  function doneCount(v) {
    try {
      var p = v && v.progress && v.progress['masar.v1'];
      var o = typeof p === 'string' ? JSON.parse(p) : p;
      return o && o.done ? Object.keys(o.done).length : 0;
    } catch (e) { return 0; }
  }
  function sess() { try { return JSON.parse(localStorage.getItem('masar.session') || 'null') || {}; } catch (e) { return {}; } }

  var ADMIN_USER = 'ahmedfouad';
  var ADMIN_MAIL = 'ahmedfouad@masar-students.web.app';
  var s = sess();
  var isAdmin = String(s.username || '').toLowerCase() === ADMIN_USER || String(s.email || '').toLowerCase() === ADMIN_MAIL;

  function shell(inner) {
    host.innerHTML = '<div class="wh-top"><a class="wh-back" href="index.html" aria-label="رجوع">'
      + '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3B3B60" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg></a>'
      + '<span class="wh-chip">مين سجل</span><span class="wh-sp"></span></div>'
      + '<div class="wh-note">الصفحة دي ليك انت بس</div>' + inner;
  }

  if (!isAdmin) {
    shell('<div class="wh-empty">الصفحة دي ليك انت بس.</div>');
    return;
  }

  shell('<div class="wh-cards"><div class="wh-card"><b id="whTotal">—</b><span>إجمالي المسجلين</span></div>'
    + '<div class="wh-card"><b id="whToday">—</b><span>دخلوا النهاردة</span></div></div>'
    + '<div class="wh-search"><input id="whQ" type="search" placeholder="دوّر بالاسم أو اسم الدخول"></div>'
    + '<div id="whList"><div class="wh-empty">بنجيب القايمة…</div></div>');

  var rows = [];
  function render() {
    var q = (document.getElementById('whQ').value || '').trim().toLowerCase();
    var list = rows.filter(function (r) {
      return !q || (r.name + ' ' + r.username).toLowerCase().indexOf(q) > -1;
    });
    var el = document.getElementById('whList');
    if (!list.length) {
      el.innerHTML = '<div class="wh-empty">' + (rows.length ? 'مفيش حد بالاسم ده.' : 'لسه محدش سجل غيرك.') + '</div>';
      return;
    }
    el.innerHTML = list.map(function (r) {
      return '<div class="wh-row"><div class="wh-h"><b>' + esc(r.name) + '</b>'
        + '<span class="wh-g ' + (r.gender === 'f' ? 'f' : 'm') + '">' + (r.gender === 'f' ? 'أنثى' : 'ذكر') + '</span></div>'
        + '<div class="wh-u">@' + esc(r.username) + '</div>'
        + '<div class="wh-meta"><span>سجل: ' + r.created + '</span><span>آخر ظهور: ' + r.seen + '</span>'
        + '<span>' + ar(r.done) + ' محاضرة</span></div></div>';
    }).join('');
  }
  document.getElementById('whQ').oninput = render;

  function loadFirebase(cb) {
    if (window.firebase && window.firebase.initializeApp) return cb();
    var base = (window.MASAR_FB && window.MASAR_FB.sdk) || 'https://www.gstatic.com/firebasejs/10.12.2/';
    var files = ['firebase-app-compat.js', 'firebase-auth-compat.js', 'firebase-firestore-compat.js'];
    (function next(i) {
      if (i >= files.length) return cb();
      var sc = document.createElement('script');
      sc.src = base + files[i];
      sc.onload = function () { next(i + 1); };
      sc.onerror = function () { cb(new Error('sdk')); };
      document.head.appendChild(sc);
    })(0);
  }

  loadFirebase(function (err) {
    if (err || !window.firebase) {
      document.getElementById('whList').innerHTML = '<div class="wh-empty">محتاج إنترنت عشان القايمة تظهر.</div>';
      return;
    }
    var cfg = window.MASAR_FB || {};
    try { if (!firebase.apps.length) firebase.initializeApp(cfg); } catch (e) { }
    var db = firebase.firestore();
    firebase.auth().onAuthStateChanged(function (u) {
      if (!u) {
        document.getElementById('whList').innerHTML = '<div class="wh-empty">سجّل دخول الأول.</div>';
        return;
      }
      db.collection('users').orderBy('createdAt', 'desc').limit(200).get().then(function (qs) {
        var today = 0;
        rows = [];
        qs.forEach(function (d) {
          var v = d.data() || {};
          if (sameDay(v.lastSeen)) today++;
          rows.push({
            name: v.name || 'بدون اسم', username: v.username || '', gender: v.gender || 'm',
            created: fmt(v.createdAt), seen: fmt(v.lastSeen), done: doneCount(v)
          });
        });
        document.getElementById('whTotal').textContent = ar(rows.length);
        document.getElementById('whToday').textContent = ar(today);
        render();
      }).catch(function () {
        document.getElementById('whList').innerHTML = '<div class="wh-empty">مش عارف أجيب القايمة دلوقتي — جرّب تحديث.</div>';
      });
    });
  });
})();
