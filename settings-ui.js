/* مسار · الإعدادات — التصميم المعتمد (كحلي #2C3790 على #F8F9FA)
   كل صف هنا بيغيّر حاجة حقيقية وبيتحفظ على الجهاز، والاسم/الصورة من الحساب. */
(function () {
  'use strict';
  var host = document.getElementById('saHost');
  if (!host) return;

  function prefs(k, d) { try { var v = localStorage.getItem('masar.prefs.' + k); return v == null ? d : v; } catch (e) { return d; } }
  function setPref(k, v) { try { localStorage.setItem('masar.prefs.' + k, v); } catch (e) { } }
  function sess() { try { return JSON.parse(localStorage.getItem('masar.session') || 'null') || {}; } catch (e) { return {}; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  var S = { uid: '', name: '', username: '', photo: '', college: '', level: 1 };
  var db = null, auth = null, user = null;

  var IC = {
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M18 15V9a6 6 0 10-12 0v6l-2 3h16z"/><path d="M10 21h4"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 010 7"/></svg>',
    font: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 19l6-14 6 14M6.5 14h7"/><path d="M17 19h4"/></svg>',
    screen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18-2.5-3-2.5-15 0-18z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 4v11M8 11l4 4 4-4M5 20h14"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/></svg>'
  };

  /* الخصوصية: '1' = مقفول (مخفي) */
  function hideOn() { return prefs('hide', '0') === '1'; }
  function hideSubjOn() { return prefs('hideSubjects', '0') === '1'; }
  function pushPriv(k, val) {
    try {
      if (!db || !S.uid) return;
      var o = {}; o['pub.' + k] = !!val;
      db.collection('board').doc(S.uid).set(o, { merge: true })['catch'](function () { });
    } catch (e) { }
  }
  function fsLabel(v) {
    return v === '0.9' ? 'أصغر' : v === '1.15' ? 'أكبر' : v === '1.3' ? 'أكبر كتير' : 'عادي';
  }
  function fsNext(v) {
    var order = ['0.9', '1', '1.15', '1.3'];
    var i = order.indexOf(v); if (i < 0) i = 1;
    return order[(i + 1) % order.length];
  }
  function applyFs(v) {
    var w = document.querySelector('.ui-wrap');
    if (!w) return;
    w.style.zoom = (v === '1') ? '' : v;
  }
  function sw(k, on) {
    return '<button type="button" class="ui-sw' + (on ? ' on' : '') + '" data-sw="' + k + '" aria-pressed="' + (on ? 'true' : 'false') + '"><i></i></button>';
  }

  function bodyHTML() {
    var initial = (S.name || S.username || '؟').trim().charAt(0);
    var notif = prefs('notif', '1') !== '0';
    var review = prefs('review', '1') !== '0';
    var reviewTime = prefs('reviewTime', '8:00 م');
    var sounds = prefs('sounds', '0') === '1';
    var fs = prefs('fs', '1');

    return ''
      + '<div class="ui-card ui-acc">'
      + '<div class="av">' + (S.photo ? '<img src="' + esc(S.photo) + '" alt="">' : IC.user) + '</div>'
      + '<div class="who"><b>' + esc(S.name || 'من غير اسم') + '</b><span>' + esc(S.college || ('@' + (S.username || ''))) + '</span></div>'
      + '<span class="chev">' + IC.chev + '</span>'
      + '</div>'

      + '<div class="ui-sec"><b>التفضيلات</b><i></i></div>'
      + '<div class="ui-card">'
      + '<div class="ui-row"><div class="ui-ic">' + IC.bell + '</div>'
      + '<div class="ui-tx"><b>الإشعارات</b><span>تنبيهات المحاضرات والمسابقات</span></div>' + sw('notif', notif) + '</div>'
      + '<div class="ui-row"><div class="ui-ic">' + IC.clock + '</div>'
      + '<div class="ui-tx"><b>تنبيه المراجعة</b><span>كل يوم ' + esc(reviewTime) + '</span></div>' + sw('review', review) + '</div>'
      + '<div class="ui-row"><div class="ui-ic">' + IC.sound + '</div>'
      + '<div class="ui-tx"><b>الأصوات</b><span>صوت الإجابة والتنبيهات</span></div>' + sw('sounds', sounds) + '</div>'
      + '</div>'

      + '<div class="ui-sec"><b>المظهر</b><i></i></div>'
      + '<div class="ui-card">'
      + '<div class="ui-row tap" data-act="fs"><div class="ui-ic">' + IC.font + '</div>'
      + '<div class="ui-tx"><b>حجم الخط</b></div>'
      + '<span class="ui-val" id="fsVal">' + fsLabel(fs) + IC.chev + '</span></div>'
      + '<div class="ui-row"><div class="ui-ic">' + IC.screen + '</div>'
      + '<div class="ui-tx"><b>وضع العرض</b></div>'
      + '<span class="ui-val">فاتح دايمًا</span></div>'
      + '</div>'

      + '<div class="ui-sec"><b>الحساب</b><i></i></div>'
      + '<div class="ui-card">'
      + '<div class="ui-row"><div class="ui-ic">' + IC.globe + '</div>'
      + '<div class="ui-tx"><b>اللغة</b></div>'
      + '<span class="ui-val">العربية' + IC.chev + '</span></div>'
      + '<div class="ui-row"><div class="ui-ic">' + IC.eye + '</div>'
      + '<div class="ui-tx"><b>ظهور للطلبة</b><span>بروفايلك واسمك في المتصدرين</span></div>' + sw('hide', !hideOn()) + '</div>'
      + '<div class="ui-row"><div class="ui-ic">' + IC.chart + '</div>'
      + '<div class="ui-tx"><b>إظهار تقدّم المواد</b><span>قسم «المواد» في بروفايلك</span></div>' + sw('hideSubjects', !hideSubjOn()) + '</div>'
      + '<div class="ui-row tap" data-act="pw"><div class="ui-ic">' + IC.lock + '</div>'
      + '<div class="ui-tx"><b>تغيير الباسورد</b></div>'
      + '<span class="ui-val">' + IC.chev + '</span></div>'
      + '<div class="ui-row tap" data-act="export"><div class="ui-ic">' + IC.down + '</div>'
      + '<div class="ui-tx"><b>تصدير بياناتي</b><span>نسخة من تقدّمك على جهازك</span></div>'
      + '<span class="ui-val">' + IC.chev + '</span></div>'
      + '</div>'

      + '<div id="pwPanel" class="ui-card" style="display:none;margin-top:10px;padding:14px">'
      + '<div class="ui-tx" style="margin-bottom:10px"><b>تغيير الباسورد</b><span>اكتب الباسورد الحالي والجديد</span></div>'
      + '<input id="pwOld" type="password" placeholder="الباسورد الحالي" autocomplete="current-password" style="width:100%;margin-bottom:8px;border:1px solid #E7E9F2;border-radius:12px;padding:11px 13px;font-family:inherit;font-size:12.5px;background:#F8F9FA">'
      + '<input id="pwNew" type="password" placeholder="الباسورد الجديد" autocomplete="new-password" style="width:100%;margin-bottom:8px;border:1px solid #E7E9F2;border-radius:12px;padding:11px 13px;font-family:inherit;font-size:12.5px;background:#F8F9FA">'
      + '<input id="pwNew2" type="password" placeholder="الباسورد الجديد تاني" autocomplete="new-password" style="width:100%;margin-bottom:10px;border:1px solid #E7E9F2;border-radius:12px;padding:11px 13px;font-family:inherit;font-size:12.5px;background:#F8F9FA">'
      + '<button class="ui-btn" id="pwSave" type="button">حفظ الباسورد</button>'
      + '<div class="ui-note" id="pwMsg"></div>'
      + '</div>'

      + '<div style="margin-top:14px"><button class="ui-btn danger" type="button" data-act="out">تسجيل الخروج</button></div>'
      + '<div class="ui-foot">مسار · الإعدادات</div>';
  }

  function render() {
    if (!S.uid) {
      host.innerHTML = '<div class="ui-empty"><b>محتاج تسجل دخول الأول</b>'
        + '<p>الإعدادات بتتحفظ على حسابك عشان تفضل معاك على أي جهاز.</p>'
        + '<a class="ui-btn" href="login.html?next=settings.html">سجّل دخولك</a></div>';
      return;
    }
    host.innerHTML = bodyHTML();
    wire();
    applyFs(prefs('fs', '1'));
  }

  function wire() {
    var sws = host.querySelectorAll('[data-sw]');
    for (var i = 0; i < sws.length; i++) {
      sws[i].onclick = function () {
        var k = this.getAttribute('data-sw');
        var on = !this.classList.contains('on');
        this.classList.toggle('on', on);
        this.setAttribute('aria-pressed', on ? 'true' : 'false');
        setPref(k, on ? '1' : '0');
        if (k === 'hide' || k === 'hideSubjects') {
          setPref(k, on ? '0' : '1');
          pushPriv(k, !on);
        }
        if (k === 'notif' && on && 'Notification' in window && Notification.permission === 'default') {
          try { Notification.requestPermission(); } catch (e) { }
        }
      };
    }
    var acts = host.querySelectorAll('[data-act]');
    for (var j = 0; j < acts.length; j++) {
      acts[j].onclick = function () {
        var a = this.getAttribute('data-act');
        if (a === 'fs') {
          var next = fsNext(prefs('fs', '1'));
          setPref('fs', next);
          var el = document.getElementById('fsVal');
          if (el) el.innerHTML = fsLabel(next) + IC.chev;
          applyFs(next);
          return;
        }
        if (a === 'pw') {
          var p = document.getElementById('pwPanel');
          if (p) p.style.display = (p.style.display === 'none' || !p.style.display) ? 'block' : 'none';
          return;
        }
        if (a === 'export') { exportData(); return; }
        if (a === 'out') { doLogout(); return; }
      };
    }
    var save = document.getElementById('pwSave');
    if (save) save.onclick = changePw;
  }

  function exportData() {
    var out = { exportedAt: new Date().toISOString(), account: { name: S.name, username: S.username }, prefs: {}, progress: null };
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k.indexOf('masar.prefs.') === 0) out.prefs[k.slice(12)] = localStorage.getItem(k);
        if (k === 'masar.v1') out.progress = localStorage.getItem(k);
      }
    } catch (e) { }
    try {
      var blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'masar-data.json';
      document.body.appendChild(a); a.click(); a.remove();
      msg('اتنزّلت نسخة من بياناتك.');
    } catch (e) { msg('مش قادر أصدّر دلوقتي.'); }
  }
  function msg(t) {
    var m = document.getElementById('pwMsg');
    if (m) m.textContent = t;
  }

  function changePw() {
    var o = document.getElementById('pwOld'), n = document.getElementById('pwNew'), n2 = document.getElementById('pwNew2');
    if (!o.value || !n.value) { msg('اكتب الباسورد الحالي والجديد.'); return; }
    if (n.value.length < 6) { msg('الباسورد 6 حروف على الأقل.'); return; }
    if (n.value !== n2.value) { msg('الباسوردين مش زي بعض.'); return; }
    msg('بنجرّب…');
    if (!auth || !user) { msg('محتاج نت عشان تغيّر الباسورد.'); return; }
    var cred = firebase.auth.EmailAuthProvider.credential(user.email, o.value);
    user.reauthenticateWithCredential(cred).then(function () {
      return user.updatePassword(n.value);
    }).then(function () {
      msg('الباسورد اتغيّر ✓');
      o.value = n.value = n2.value = '';
    })['catch'](function (e) {
      msg(e && e.code === 'auth/wrong-password' ? 'الباسورد الحالي غلط.' : 'مش قادر أغيّره دلوقتي.');
    });
  }

  function doLogout() {
    try { localStorage.removeItem('masar.session'); } catch (e) { }
    var done = function () { location.href = 'index.html'; };
    if (auth) auth.signOut().then(done)['catch'](done); else done();
  }

  /* ---------- الدوك ---------- */
  function dock() {
    var d = document.getElementById('ui-dock');
    if (!d) return;
    var items = [
      ['index.html', 'الرئيسية', '<path d="M4 11l8-7 8 7v8a2 2 0 01-2 2H6a2 2 0 01-2-2z"/>'],
      ['catalog.html', 'المواد', '<path d="M4 5h7v15H4zM13 5h7v15h-7z"/>'],
      ['messages.html', 'الشات', '<path d="M20 14a3 3 0 01-3 3H8l-4 3V6a3 3 0 013-3h10a3 3 0 013 3z"/>'],
      ['levels.html', 'مسابقات', '<path d="M7 4h10v4a5 5 0 01-10 0z"/><path d="M17 5h2a2 2 0 010 4h-1M7 5H5a2 2 0 000 4h1M9 17h6M12 13v4M8 21h8"/>'],
      ['profile.html', 'حسابي', '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>']
    ];
    var page = document.body.getAttribute('data-page');
    d.innerHTML = items.map(function (it) {
      var on = (page === 'settings' || page === 'profile') && it[0] === 'profile.html';
      on = on || (page === 'messages' && it[0] === 'messages.html');
      on = on || (page === 'levels' && it[0] === 'levels.html');
      return '<a href="' + it[0] + '" class="' + (on ? 'on' : '') + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + it[2] + '</svg>' + it[1] + '</a>';
    }).join('');
  }

  function boot() {
    var s = sess();
    S.uid = s.uid || '';
    S.name = s.name || '';
    S.username = s.username || '';
    dock();
    render();
    var b = document.getElementById('uiBack');
    if (b) b.onclick = function () { if (history.length > 1) history.back(); else location.href = 'profile.html'; };

    /* بنحمّل Firebase SDK هنا بنفسنا — الصفحة مالهاش علاقة بشاشة الدخول */
    var CFG = window.MASAR_FB || {};
    function loadScript(src) {
      return new Promise(function (res, rej) {
        var s = document.createElement('script');
        s.src = src; s.onload = res; s.onerror = rej;
        document.head.appendChild(s);
      });
    }
    if (CFG.configured && !(window.firebase && firebase.apps && firebase.apps.length)) {
      loadScript(CFG.sdk + 'firebase-app-compat.js')
        .then(function () { return loadScript(CFG.sdk + 'firebase-auth-compat.js'); })
        .then(function () { return loadScript(CFG.sdk + 'firebase-firestore-compat.js'); })
        .then(function () {
          try {
            firebase.initializeApp({
              apiKey: CFG.apiKey, authDomain: CFG.authDomain, projectId: CFG.projectId,
              storageBucket: CFG.storageBucket, messagingSenderId: CFG.messagingSenderId, appId: CFG.appId
            });
          } catch (e) { }
          waitFB();
        })['catch'](function () { });
    } else { waitFB(); }

    var tries = 0;
    function waitFB() {
      if (window.firebase && firebase.apps && firebase.apps.length) {
        try { auth = firebase.auth(); db = firebase.firestore(); } catch (e) { }
        if (db && S.uid) {
          db.collection('users').doc(S.uid).get().then(function (snap) {
            var d = snap.exists ? (snap.data() || {}) : {};
            if (d.name) S.name = d.name;
            if (d.photo) S.photo = d.photo;
            if (d.username) S.username = d.username;
            if (d.settings && d.settings.college) S.college = d.settings.college;
            if (d.progress) {
              var v1 = {};
              try { v1 = JSON.parse(d.progress['masar.v1'] || '{}'); } catch (e) { }
              S.level = Math.floor(Object.keys(v1.done || {}).length / 8) + 1;
            }
            render();
          })['catch'](function () { });
        }
        try { auth.onAuthStateChanged(function (u) { user = u; }); } catch (e) { }
        return;
      }
      if (tries++ > 60) return;
      setTimeout(waitFB, 200);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
