/* مسار · الإعدادات — صفحة مستقلة («لوحة ملوّنة»)
   كل مفتاح هنا بيغيّر حاجة حقيقية في الموقع، ومفيش زرار بيعمل نفسه. */
(function () {
  'use strict';
  var host = document.getElementById('saHost');
  if (!host) return;

  var AR = '0123456789';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function sess() { try { return JSON.parse(localStorage.getItem('masar.session') || 'null') || {}; } catch (e) { return {}; } }
  function prefs(k, d) { try { var v = localStorage.getItem('masar.prefs.' + k); return v == null ? d : v; } catch (e) { return d; } }
  function setPref(k, v) { try { localStorage.setItem('masar.prefs.' + k, v); } catch (e) { } }
  function j(s) { try { return JSON.parse(s || '{}'); } catch (e) { return {}; } }
  function subs() { return window.SUBJECTS || (typeof SUBJECTS !== 'undefined' ? SUBJECTS : []); }
  function subjList() {
    var l = subs().slice();
    if (typeof window.MASAR_SORT_SUBJECTS === 'function') { try { l = window.MASAR_SORT_SUBJECTS(l); } catch (e) { } }
    return l;
  }
  function subjName(id) {
    var l = subs();
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i].name;
    return '';
  }

  var S = { uid: '', name: '', username: '', photo: '', level: 1 };
  var openPanel = '';
  var auth = null, db = null, user = null;

  function fsLabel() {
    var v = prefs('fs', '1');
    return v === '0.9' ? 'أصغر' : v === '1.15' ? 'أكبر' : v === '1.3' ? 'أكبر كتير' : 'عادي';
  }
  function motionOn() { return prefs('motion', '1') !== '0'; }
  function lookVal() { return prefs('look', window.MASAR_LOOK || 'nabd'); }
  function lookLabel() { return lookVal() === 'paper' ? 'ورق مقصوص' : 'نبض'; }
  function subjVal() { return prefs('subject', ''); }
  function subjLabel() { var id = subjVal(); return id ? (subjName(id) || 'مادة') : 'من غير تفضيل'; }
  function timerVal() { return prefs('timer', '0'); }
  function shuffleOn() { return prefs('shuffle', '1') !== '0'; }
  function notifOn() { return prefs('notif', '1') !== '0'; }
  /* الخصوصية: '1' = مقفول (مخفي). الافتراضي ظاهر. */
  function hideOn() { return prefs('hide', '0') === '1'; }
  function hideSubjOn() { return prefs('hideSubjects', '0') === '1'; }
  function browserState() {
    if (!('Notification' in window)) return { t: 'مش مدعوم', on: false, can: false };
    if (Notification.permission === 'granted') return { t: 'مفعّلة', on: true, can: false };
    if (Notification.permission === 'denied') return { t: 'مرفوضة من المتصفح', on: false, can: false };
    return { t: 'تفعيل', on: false, can: true };
  }

  var IC = {
    fs: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M7 12h10M10 17h4"/></svg>',
    motion: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 4v3M12 17v3M4.5 8l2.5 1.5M17 14.5l2.5 1.5M4.5 16l2.5-1.5M17 9.5l2.5-1.5"/></svg>',
    look: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18"/></svg>',
    subj: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 5h7v15H4zM13 5h7v15h-7z"/></svg>',
    timer: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    shuffle: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h4l8 10h4M4 17h4l2-2.5M16 7h4"/><path d="M18 4l2 3-2 3M18 14l2 3-2 3"/></svg>',
    bell: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 15V9a6 6 0 10-12 0v6l-2 3h16z"/><path d="M10 21h4"/></svg>',
    device: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 5h16v12H4z"/><path d="M8 21h8"/></svg>',
    lock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/></svg>',
    eye: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.6"/></svg>',
    chart: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    out: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 4h3a2 2 0 012 2v12a2 2 0 01-2 2h-3"/><path d="M10 8l-4 4 4 4M6 12h9"/></svg>',
    user: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="3.4"/><path d="M5 20a7 7 0 0114 0"/></svg>'
  };

  function tile(key, label, value, grad, icon) {
    return '<button type="button" class="sa-tile' + (openPanel === key ? ' on' : '') + '" data-tile="' + key + '">'
      + '<span class="ic" style="background:' + grad + '">' + icon + '</span>'
      + '<span class="k">' + label + '</span><span class="v">' + esc(value) + '</span></button>';
  }

  function panel(key, body, hint) {
    if (openPanel !== key) return '';
    return '<div class="sa-panel" data-panel="' + key + '">' + body + (hint ? '<p class="hint">' + hint + '</p>' : '') + '</div>';
  }

  function seg(key, list, cur, cls) {
    return '<div class="sa-seg' + (cls ? ' ' + cls : '') + '" data-seg="' + key + '">' + list.map(function (o) {
      return '<button type="button" data-v="' + o[0] + '" class="' + (String(o[0]) === String(cur) ? 'on' : '') + '">' + o[1] + '</button>';
    }).join('') + '</div>';
  }

  function sw(key, on) {
    return '<button type="button" class="sa-sw' + (on ? ' on' : '') + '" data-sw="' + key + '" aria-pressed="' + (on ? 'true' : 'false') + '"><i></i></button>';
  }

  function head() {
    var initial = (S.name || S.username || '؟').trim().charAt(0);
    return '<div class="lhead"><div class="kicker">حسابك</div><h1>الإعدادات</h1></div>'
      + '<div class="sa-hero" data-hero="1">'
      + '<div class="av">' + (S.photo ? '<img src="' + esc(S.photo) + '" alt="">' : esc(initial)) + '</div>'
      + '<div class="who"><b>' + esc(S.name || 'من غير اسم') + '</b><span>@' + esc(S.username || '') + '</span></div>'
      + '<div class="lv"><div class="ring"><b>' + ar(S.level) + '</b></div><small>مستواك</small></div>'
      + '</div>';
  }

  function bodyHTML() {
    var bs = browserState();
    return head()

      + '<div class="sa-sec"><div class="sa-sec-h"><b>الشكل</b><i></i></div>'
      + '<div class="sa-tiles">'
      + tile('fs', 'حجم الخط', fsLabel(), 'linear-gradient(140deg,#2C3790,#2C3790)', IC.fs)
      + tile('motion', 'الحركة', motionOn() ? 'مفعّلة' : 'مقفولة', 'linear-gradient(140deg,#1E9E6A,#4FCB9A)', IC.motion)
      + tile('look', 'شكل الموقع', lookLabel(), 'linear-gradient(140deg,#E0932B,#F5C15B)', IC.look)
      + tile('subj', 'المادة', subjLabel(), 'linear-gradient(140deg,#2C3790,#B7A8FF)', IC.subj)
      + '</div>'
      + panel('fs', seg('fs', [['0.9', 'أصغر'], ['1', 'عادي'], ['1.15', 'أكبر'], ['1.3', 'أكبر كتير']], prefs('fs', '1'), 'c4'),
        'بيتغيّر على طول في كل صفحات الموقع.')
      + panel('motion', '<div class="sa-row" style="padding-top:0"><div class="tx"><b>الحركة والتأثيرات</b>'
        + '<span>قفلها بيوقف الأنيميشن والانتقالات</span></div>' + sw('motion', motionOn()) + '</div>')
      + panel('look', seg('look', [['nabd', 'نبض'], ['paper', 'ورق مقصوص']], lookVal()) + '<p class="hint">الصفحة هتعيد تحميل نفسها بعد الاختيار.</p>')
      + panel('subj', '<select class="sa-select" data-select="subject"><option value="">من غير تفضيل</option>'
        + subjList().map(function (s) {
          return '<option value="' + esc(s.id) + '"' + (subjVal() === s.id ? ' selected' : '') + '>' + esc(s.name) + '</option>';
        }).join('') + '</select>', 'المادة اللي بتظهر الأول في الرئيسية والمواد.')
      + '</div>'

      + '<div class="sa-sec"><div class="sa-sec-h"><b>المذاكرة</b><i></i></div>'
      + '<div class="sa-card">'
      + '<div class="sa-row"><div class="ic">' + IC.timer + '</div>'
      + '<div class="tx"><b>مؤقت الكويز</b><span>الوقت اللي بيعدّ في الكويز</span></div>'
      + '<select class="sa-select" style="width:auto;padding:7px 9px;font-size:11px" data-select="timer">'
      + [['0', 'من غير مؤقت'], ['15', '١٥ دقيقة'], ['25', '٢٥ دقيقة'], ['45', '٤٥ دقيقة']].map(function (o) {
        return '<option value="' + o[0] + '"' + (timerVal() === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select></div>'
      + '<div class="sa-row"><div class="ic">' + IC.shuffle + '</div>'
      + '<div class="tx"><b>أسئلة عشوائية</b><span>الأسئلة تيجي مبعترة كل مرة</span></div>' + sw('shuffle', shuffleOn()) + '</div>'
      + '</div></div>'

      + '<div class="sa-sec"><div class="sa-sec-h"><b>الإشعارات</b><i></i></div>'
      + '<div class="sa-card">'
      + '<div class="sa-row"><div class="ic">' + IC.bell + '</div>'
      + '<div class="tx"><b>إشعارات الموقع</b><span>توصلك لما ينزل ملف جديد</span></div>' + sw('notif', notifOn()) + '</div>'
      + '<div class="sa-row"><div class="ic">' + IC.device + '</div>'
      + '<div class="tx"><b>إشعارات المتصفح</b><span>توصل حتى لو الموقع مقفول</span></div>'
      + (bs.can ? '<button type="button" data-act="perm" style="font-size:10.5px;font-weight:600;color:#2C3790;background:#F3F0FF;border-radius:999px;padding:4px 9px;border:0;font-family:inherit;cursor:pointer">' + bs.t + '</button>'
        : '<span class="val" style="' + (bs.on ? '' : 'color:#8A86A8;background:#F1EFF8') + '">' + bs.t + '</span>')
      + '</div>'
      + '</div></div>'

      + '<div class="sa-sec"><div class="sa-sec-h"><b>الخصوصية</b><i></i></div>'
      + '<div class="sa-card">'
      + '<div class="sa-row"><div class="ic">' + IC.eye + '</div>'
      + '<div class="tx"><b>ظهور للطلبة</b><span>بروفايلك واسمك في المتصدرين</span></div>' + sw('hide', !hideOn()) + '</div>'
      + '<div class="sa-row"><div class="ic">' + IC.chart + '</div>'
      + '<div class="tx"><b>إظهار تقدّم المواد</b><span>قسم «المواد» في بروفايلك</span></div>' + sw('hideSubjects', !hideSubjOn()) + '</div>'
      + '</div></div>'

      + '<div class="sa-sec"><div class="sa-sec-h"><b>الحساب</b><i></i></div>'
      + '<div class="sa-card">'
      + '<div class="sa-row"><div class="ic">' + IC.user + '</div>'
      + '<div class="tx"><b>بياناتي</b><span>الاسم والصورة والنوع</span></div>'
      + '<a class="val" href="account.html" style="text-decoration:none">تعديل</a></div>'
      + '<div class="sa-row"><div class="ic">' + IC.lock + '</div>'
      + '<div class="tx"><b>الباسورد</b><span>غيّره من هنا</span></div>'
      + '<button type="button" class="val" data-act="pw">تغيير</button></div>'
      + '<div class="sa-row red"><div class="ic">' + IC.out + '</div>'
      + '<div class="tx"><b>تسجيل الخروج</b></div>'
      + '<button type="button" class="val" data-act="out" style="background:#FFF0EC;color:#C4422A">خروج</button></div>'
      + '</div>'
      + '<div class="sa-panel" id="pwPanel" style="display:none">'
      + '<h4>تغيير الباسورد</h4>'
      + '<div class="sa-fld"><label>الباسورد الحالي</label><input id="pwOld" type="password" autocomplete="current-password"></div>'
      + '<div class="sa-fld"><label>الباسورد الجديد</label><input id="pwNew" type="password" autocomplete="new-password"></div>'
      + '<div class="sa-fld"><label>الباسورد الجديد تاني</label><input id="pwNew2" type="password" autocomplete="new-password"></div>'
      + '<button type="button" class="sa-btn" id="pwSave">غيّر الباسورد</button>'
      + '<div class="sa-msg" id="pwMsg"></div></div>'
      + '</div>'

      + '<div class="sa-sec"><div class="sa-card" style="padding:13px;border-color:#FBD6CB">'
      + '<h4 style="margin:0 0 6px;font-size:12px;font-weight:700;color:#C4422A">حذف الحساب</h4>'
      + '<p class="hint" style="margin:0 0 10px">ده بيمسح حسابك وبياناتك من مسار نهائيًا. مش ممكن نرجّعها.</p>'
      + '<div class="sa-fld"><label>الباسورد</label><input id="delPw" type="password"></div>'
      + '<button type="button" class="sa-btn danger" id="delBtn">احذف حسابي</button>'
      + '<div class="sa-msg" id="delMsg"></div></div></div>'

      + '<div class="sa-foot">مسار · الإصدار ٥٫٢</div>';
  }

  function render() {
    if (!S.uid) {
      host.innerHTML = '<div class="sa-empty"><b>محتاج تسجل دخول الأول</b>'
        + '<p>الإعدادات بتتحفظ على حسابك عشان تفضل معاك على أي جهاز.</p>'
        + '<a class="sa-btn" href="start.html" style="display:block;text-decoration:none">سجّل دخولك</a></div>';
      return;
    }
    host.innerHTML = bodyHTML();
    wire();
  }

  function applyFs(v) {
    var w = document.querySelector('.wrap');
    if (!w) return;
    if (v === '1') w.style.zoom = ''; else w.style.zoom = v;
  }

  /* بنكتب القرار في مستند board العام — dot-path عشان مايمسحش باقي pub */
  function pushPriv(k, val) {
    try {
      if (!db || !S.uid) return;
      var o = {}; o['pub.' + k] = !!val;
      db.collection('board').doc(S.uid).set(o, { merge: true })['catch'](function () { });
    } catch (e) { }
  }

  function wire() {
    var tiles = host.querySelectorAll('[data-tile]');
    for (var i = 0; i < tiles.length; i++) {
      tiles[i].onclick = function () {
        var k = this.getAttribute('data-tile');
        openPanel = (openPanel === k) ? '' : k;
        render();
      };
    }
    var segs = host.querySelectorAll('[data-seg]');
    for (var s = 0; s < segs.length; s++) {
      (function (grp) {
        var key = grp.getAttribute('data-seg');
        var btns = grp.querySelectorAll('button');
        for (var b = 0; b < btns.length; b++) {
          btns[b].onclick = function () {
            var v = this.getAttribute('data-v');
            setPref(key, v);
            if (key === 'fs') applyFs(v);
            if (key === 'look') { try { localStorage.setItem('masar.look', v); } catch (e) { } location.reload(); return; }
            render();
          };
        }
      })(segs[s]);
    }
    var sws = host.querySelectorAll('[data-sw]');
    for (var w = 0; w < sws.length; w++) {
      sws[w].onclick = function () {
        var key = this.getAttribute('data-sw');
        var on = !this.classList.contains('on');
        this.classList.toggle('on', on);
        this.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (key === 'motion') {
          setPref('motion', on ? '1' : '0');
          document.documentElement.setAttribute('data-motion', on ? '' : 'off');
        } else if (key === 'shuffle') {
          setPref('shuffle', on ? '1' : '0');
        } else if (key === 'hide' || key === 'hideSubjects') {
          setPref(key, on ? '0' : '1');
          pushPriv(key, !on);
        } else if (key === 'notif') {
          setPref('notif', on ? '1' : '0');
          if (on && 'Notification' in window && Notification.permission === 'default') {
            try { Notification.requestPermission(); } catch (e) { }
          }
        }
        render();
      };
    }
    var sels = host.querySelectorAll('[data-select]');
    for (var q = 0; q < sels.length; q++) {
      sels[q].onchange = function () {
        setPref(this.getAttribute('data-select'), this.value);
        render();
      };
    }
    var acts = host.querySelectorAll('[data-act]');
    for (var a = 0; a < acts.length; a++) {
      acts[a].onclick = function () {
        var act = this.getAttribute('data-act');
        if (act === 'perm') {
          try {
            Notification.requestPermission().then(function () { render(); })['catch'](function () { render(); });
          } catch (e) { render(); }
        }
        if (act === 'pw') {
          var p = document.getElementById('pwPanel');
          if (p) p.style.display = (p.style.display === 'none' ? 'block' : 'none');
        }
        if (act === 'out') doOut();
      };
    }
    var hero = host.querySelector('[data-hero]');
    if (hero) hero.onclick = function () { location.href = 'profile.html'; };
    var ps = document.getElementById('pwSave'); if (ps) ps.onclick = doPw;
    var db2 = document.getElementById('delBtn'); if (db2) db2.onclick = doDelete;
  }

  /* ---------- Firebase ---------- */
  function waitFB(cb, n) {
    n = n || 0;
    if (window.firebase && firebase.apps && firebase.apps.length && firebase.auth) {
      try { auth = firebase.auth(); db = firebase.firestore(); user = auth.currentUser; } catch (e) { }
      if (user) return cb();
    }
    if (n > 60) return cb();
    setTimeout(function () { waitFB(cb, n + 1); }, 200);
  }

  function doOut() {
    try { localStorage.removeItem('masar.session'); } catch (e) { }
    if (auth) auth.signOut().then(function () { location.href = 'index.html'; })['catch'](function () { location.href = 'index.html'; });
    else location.href = 'index.html';
  }

  function doPw() {
    var msg = document.getElementById('pwMsg');
    var o = document.getElementById('pwOld').value;
    var n = document.getElementById('pwNew').value;
    var n2 = document.getElementById('pwNew2').value;
    if (!o || !n) { msg.className = 'sa-msg bad'; msg.textContent = 'اكتب الباسورد الحالي والجديد.'; return; }
    if (n.length < 6) { msg.className = 'sa-msg bad'; msg.textContent = 'الباسورد الجديد ٦ حروف على الأقل.'; return; }
    if (n !== n2) { msg.className = 'sa-msg bad'; msg.textContent = 'الباسوردين الجداد مش زي بعض.'; return; }
    if (!user || !S.email) { msg.className = 'sa-msg bad'; msg.textContent = 'محتاج تكون داخل بحسابك.'; return; }
    msg.className = 'sa-msg'; msg.textContent = 'بنتأكد منك…';
    var cred = firebase.auth.EmailAuthProvider.credential(S.email, o);
    user.reauthenticateWithCredential(cred).then(function () { return user.updatePassword(n); }).then(function () {
      msg.className = 'sa-msg'; msg.textContent = 'الباسورد اتغيّر ✓';
      document.getElementById('pwOld').value = ''; document.getElementById('pwNew').value = ''; document.getElementById('pwNew2').value = '';
    })['catch'](function (e) {
      var m = 'حصلت مشكلة، جرب تاني.';
      if (e && (e.code === 'auth/wrong-password' || e.code === 'auth/invalid-credential')) m = 'الباسورد الحالي غلط.';
      if (e && e.code === 'auth/too-many-requests') m = 'محاولات كتير — استنى شوية.';
      if (e && e.code === 'auth/weak-password') m = 'الباسورد الجديد ضعيف.';
      msg.className = 'sa-msg bad'; msg.textContent = m;
    });
  }

  function doDelete() {
    var msg = document.getElementById('delMsg');
    var pw = document.getElementById('delPw').value;
    if (!pw) { msg.className = 'sa-msg bad'; msg.textContent = 'اكتب الباسورد الأول.'; return; }
    if (!confirm('متأكد؟ الحساب والبيانات هيتمسحوا خلاص.')) return;
    if (!user || !S.email) { msg.className = 'sa-msg bad'; msg.textContent = 'محتاج تكون داخل بحسابك.'; return; }
    msg.className = 'sa-msg'; msg.textContent = 'بنمسح…';
    var cred = firebase.auth.EmailAuthProvider.credential(S.email, pw);
    user.reauthenticateWithCredential(cred).then(function () {
      return db.collection('users').doc(S.uid).delete()['catch'](function () { });
    }).then(function () {
      if (S.username) return db.collection('usernames').doc(String(S.username).toLowerCase()).delete()['catch'](function () { });
    }).then(function () { return user.delete(); }).then(function () {
      try { localStorage.removeItem('masar.session'); } catch (e) { }
      location.replace('index.html');
    })['catch'](function (e) {
      var m = 'حصلت مشكلة، جرب تاني.';
      if (e && (e.code === 'auth/wrong-password' || e.code === 'auth/invalid-credential')) m = 'الباسورد غلط.';
      msg.className = 'sa-msg bad'; msg.textContent = m;
    });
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

  function start() {
    dock();
    var s = sess();
    S.uid = s.uid || ''; S.email = s.email || ''; S.name = s.name || ''; S.username = s.username || '';
    applyFs(prefs('fs', '1'));
    if (!S.uid) { render(); return; }
    /* المستوى من التقدّم المحفوظ على الجهاز، وبعدين من مستند الحساب */
    var done = 0;
    try { var v1 = j(localStorage.getItem('masar.v1')); done = Object.keys(v1.done || {}).length; } catch (e) { }
    S.level = Math.floor(done / 8) + 1;
    render();
    waitFB(function () {
      if (!db) return;
      db.collection('users').doc(S.uid).get().then(function (snap) {
        if (!snap.exists) return;
        var d = snap.data() || {};
        if (d.photo) S.photo = d.photo;
        if (d.name) S.name = d.name;
        if (d.username) S.username = d.username;
        var dd = Object.keys(j((d.progress || {})['masar.v1']).done || {}).length;
        if (dd) S.level = Math.floor(dd / 8) + 1;
        render();
      })['catch'](function () { });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
