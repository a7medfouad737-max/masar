/* مسار — صفحة الحساب: الملف الشخصي + الإعدادات */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var body = $('#accBody');
  var S = { uid: '', email: '', name: '', username: '', gender: 'm', photo: '', settings: {}, tab: (location.hash === '#settings' ? 'settings' : 'profile'), newPhoto: '' };
  var db = null, auth = null, user = null;

  function sess() { try { return JSON.parse(localStorage.getItem('masar.session') || 'null'); } catch (e) { return null; } }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function prefs(k, d) { try { var v = localStorage.getItem('masar.prefs.' + k); return v == null ? d : v; } catch (e) { return d; } }
  function setPref(k, v) { try { localStorage.setItem('masar.prefs.' + k, v); } catch (e) { } }

  function waitFB(cb, n) {
    n = n || 0;
    if (window.firebase && firebase.apps && firebase.apps.length && firebase.auth) {
      try { auth = firebase.auth(); db = firebase.firestore(); user = auth.currentUser; } catch (e) { }
      if (user) { S.uid = user.uid; S.email = user.email || ''; return cb(); }
    }
    if (n > 60) return cb();
    setTimeout(function () { waitFB(cb, n + 1); }, 200);
  }

  /* ---------- الصورة ---------- */
  function compress(file, cb) {
    var fr = new FileReader();
    fr.onload = function () {
      var img = new Image();
      img.onload = function () {
        var max = 400, w = img.width, h = img.height;
        if (w > max || h > max) { var r = Math.min(max / w, max / h); w = Math.round(w * r); h = Math.round(h * r); }
        var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(img, 0, 0, w, h);
        cb(cv.toDataURL('image/jpeg', 0.82));
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }

  /* ---------- الملف الشخصي ---------- */
  function logout() {
    try { localStorage.removeItem('masar.session'); } catch (e) { }
    if (window.auth) window.auth.signOut().then(function () { location.reload(); }).catch(function () { location.reload(); });
    else location.reload();
  }

  function profileHTML() {
    var initial = (S.name || S.username || '؟').trim().charAt(0);
    return '' +
      '<a class="acc-card" href="profile.html" style="display:flex;align-items:center;gap:10px;text-decoration:none;color:inherit">' +
        '<span style="width:30px;height:30px;border-radius:10px;background:#F3F0FF;color:#2C3790;display:grid;place-items:center;flex:none">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="3.4"/><path d="M5 20a7 7 0 0114 0"/></svg></span>' +
        '<span style="flex:1"><b style="display:block;font-size:12.5px">بروفايلي العام</b>' +
        '<span style="display:block;font-size:10.5px;color:#8A86A8;margin-top:2px">زي ما الطلبة التانية بتشوفه</span></span>' +
        '<span style="font-size:10.5px;font-weight:600;color:#2C3790;background:#F3F0FF;border-radius:999px;padding:5px 10px">افتح</span></a>' +
      '<div class="acc-card">' +
        '<div class="avatar-row">' +
          '<div class="avatar" id="av">' + (S.photo ? '<img src="' + esc(S.photo) + '" alt="">' : esc(initial)) + '</div>' +
          '<div class="who"><b>' + esc(S.name || 'من غير اسم') + '</b><span dir="ltr" style="display:block;text-align:right">@' + esc(S.username || '') + '</span></div>' +
          '<button class="pick" id="pickBtn" type="button">غيّر الصورة</button>' +
          '<input type="file" id="photoIn" accept="image/*" hidden>' +
        '</div>' +
        '<p class="hint">الصورة بتتصغّر على جهازك قبل الرفع (أقصى ٤٠٠px) — مش بتطلع من تليفونك بحجمها الأصلي.</p>' +
      '</div>' +
      '<div class="acc-card">' +
        '<h2>بياناتك</h2>' +
        '<div class="field2"><label>اسمك اللي بيظهر</label><input id="fName" maxlength="40" value="' + esc(S.name) + '"></div>' +
        '<div class="field2"><label>اسم المستخدم</label><input id="fUser" maxlength="20" value="' + esc(S.username) + '" dir="ltr"><div class="st" id="uSt"></div></div>' +
        '<div class="field2"><label>النوع</label><div class="seg" id="fGender">' +
          '<button type="button" data-g="m" class="' + (S.gender !== 'f' ? 'on' : '') + '">ذكر</button>' +
          '<button type="button" data-g="f" class="' + (S.gender === 'f' ? 'on' : '') + '">أنثى</button>' +
        '</div></div>' +
        '<button class="acc-btn" id="saveProfile" type="button">حفظ التغييرات</button>' +
        '<div class="acc-msg" id="pMsg"></div>' +
      '</div>' +
      '<div class="acc-card">' +
        '<h2>تغيير الباسورد</h2>' +
        '<p class="hint">لازم تكتب الباسورد الحالي الأول — دي طريقة فايربيس للتأكد إنك صاحب الحساب.</p>' +
        '<div class="field2"><label>الباسورد الحالي</label><input id="pwOld" type="password" autocomplete="current-password"></div>' +
        '<div class="field2"><label>الباسورد الجديد</label><input id="pwNew" type="password" autocomplete="new-password"></div>' +
        '<div class="field2"><label>الباسورد الجديد تاني</label><input id="pwNew2" type="password" autocomplete="new-password"></div>' +
        '<button class="acc-btn ghost" id="savePw" type="button">تغيير الباسورد</button>' +
        '<div class="acc-msg" id="pwMsg"></div>' +
      '</div>' +
      '<div class="acc-card">' +
        '<button class="acc-btn ghost" id="btnOutP" type="button">الخروج من الحساب</button>' +
      '</div>';
  }

  function wireProfile() {
    var av = $('#av');
    $('#pickBtn').onclick = function () { $('#photoIn').click(); };
    $('#photoIn').onchange = function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      compress(f, function (data) {
        S.newPhoto = data;
        av.innerHTML = '<img src="' + data + '" alt="">';
      });
    };
    var op = $('#btnOutP'); if (op) op.onclick = logout;
    var g = $('#fGender');
    g.querySelectorAll('button').forEach(function (b) {
      b.onclick = function () {
        g.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on'); S.gender = b.dataset.g;
      };
    });
    var uf = $('#fUser'), st = $('#uSt'), t = null;
    function check() {
      var v = uf.value.trim().toLowerCase();
      if (!v) { st.className = 'st'; st.textContent = ''; return; }
      if (!/^[\u0621-\u064Aa-zA-Z0-9._-]{2,20}$/.test(v)) { st.className = 'st bad'; st.textContent = 'من ٢ لـ ٢٠ حرف، من غير مسافات.'; return; }
      if (v === (S.username || '').toLowerCase()) { st.className = 'st'; st.textContent = 'ده اسمك الحالي.'; return; }
      st.className = 'st'; st.textContent = 'بنتأكد إن الاسم متاح…';
      db.collection('usernames').doc(v).get().then(function (snap) {
        if (snap.exists && snap.data().uid !== S.uid) { st.className = 'st bad'; st.textContent = 'الاسم ده محجوز — جرّب غيره.'; }
        else { st.className = 'st ok'; st.textContent = 'الاسم متاح ✓'; }
      }).catch(function () { st.className = 'st'; st.textContent = 'مش قادر أتأكد دلوقتي — هنتأكد وقت الحفظ.'; });
    }
    uf.oninput = function () { clearTimeout(t); t = setTimeout(check, 500); };

    /* ---------- كتابة بيانات المستخدم ----------
       بعض المستندات القديمة اتعملت قبل ما حقول gender/createdAt تتضاف،
       وقواعد فايربيز بترفض أي تعديل على مستند ناقص (permission-denied).
       هنا بنعيد بناء المستند بنفس بياناته + الحقول الناقصة، من غير ما نضيّع أي حقل. */
    function fullDocFrom(d, data) {
      var fresh = {}, k;
      for (k in d) { if (Object.prototype.hasOwnProperty.call(d, k)) fresh[k] = d[k]; }
      if (!fresh.gender) fresh.gender = data.gender || S.gender || 'm';
      if (!fresh.createdAt) fresh.createdAt = firebase.firestore.FieldValue.serverTimestamp();
      if (!fresh.username) fresh.username = (S.email || '').split('@')[0] || S.username;
      fresh.role = 'student';
      fresh.lastSeen = firebase.firestore.FieldValue.serverTimestamp();
      for (k in data) { if (Object.prototype.hasOwnProperty.call(data, k)) fresh[k] = data[k]; }
      return fresh;
    }

    function repairAndWrite(data) {
      var ref = db.collection('users').doc(S.uid);
      return ref.get().then(function (snap) {
        if (!snap.exists) return ref.set(fullDocFrom({}, data));
        var d = snap.data() || {};
        /* منعيدش البناء غير لو المستند ناقص فعلاً. بنصلّح مستند المستخدم نفسه مهما كان دوره
           (هو اللي بيعيد بناء سجله من بياناته). قواعد الإنشاء بتقبل role = 'student' بس،
           فالمستند الجديد بيتكتب طالب — وصلاحية الأدمن في القواعد معمولة بالإيميل مش بالدور. */
        if (d.gender && d.createdAt) throw new Error('rules');
        try { localStorage.setItem('masar.userdoc.bak.' + S.uid, JSON.stringify(d)); } catch (e) { }
        var fresh = fullDocFrom(d, data);
        return ref.delete().then(function () { return ref.set(fresh); });
      });
    }

    function writeProfile(data) {
      var ref = db.collection('users').doc(S.uid);
      return ref.set(data, { merge: true }).catch(function (e) {
        if (e && e.code === 'permission-denied') return repairAndWrite(data);
        throw e;
      });
    }

    $('#saveProfile').onclick = function () {
      var btn = this, msg = $('#pMsg');
      var name = $('#fName').value.trim(), un = uf.value.trim().toLowerCase();
      if (name.length < 1 || name.length > 40) { msg.className = 'acc-msg bad'; msg.textContent = 'اكتب اسمك (لحد ٤٠ حرف).'; return; }
      var old = (S.username || '').toLowerCase();
      if (un && un !== old) {
        /* اسم المستخدم مقفول دلوقتي: الإيميل في فايربيز مبني عليه، فتغييره بيكسر الدخول */
        msg.className = 'acc-msg bad'; msg.textContent = 'اسم المستخدم مش بيتغيّر دلوقتي — كلّم الأدمن.'; return;
      }
      btn.disabled = true; msg.className = 'acc-msg'; msg.textContent = 'بنحفظ…';
      var data = { name: name, gender: S.gender, updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
      if (S.newPhoto) data.photo = S.newPhoto;
      writeProfile(data).then(function () {
        /* بنتأكد إن الاسم وصل فعلاً قبل ما نقول «اتحفظ» */
        return db.collection('users').doc(S.uid).get();
      }).then(function (snap) {
        var d = (snap && snap.data()) || {};
        if (d.name !== name) throw new Error('الاسم لسه ما وصلش للسيرفر — جرّب تاني.');
        var s = sess() || {}; s.name = name; s.username = old || un; s.gender = S.gender;
        try { localStorage.setItem('masar.session', JSON.stringify(s)); } catch (e) { }
        S.name = name; S.username = old || un; S.photo = S.newPhoto || S.photo; S.newPhoto = '';
        if (user && user.updateProfile) user.updateProfile({ displayName: name }).catch(function () { });
        msg.className = 'acc-msg'; msg.textContent = 'اتحفظ ✓';
        var who = document.querySelector('.avatar-row .who b'); if (who) who.textContent = name;
        btn.disabled = false;
      }).catch(function (e) {
        msg.className = 'acc-msg bad';
        var code = e && e.code, m = e && e.message;
        msg.textContent = (code === 'permission-denied' || m === 'rules')
          ? 'مش قادر أحفظ الاسم — فيه مشكلة صلاحيات في مستند حسابك على فايربيز. جرّب تاني، ولو كررتها كلّم الأدمن.'
          : (m || 'حصلت مشكلة، جرب تاني.');
        btn.disabled = false;
      });
    };

    $('#savePw').onclick = function () {
      var btn = this, msg = $('#pwMsg');
      var o = $('#pwOld').value, n = $('#pwNew').value, n2 = $('#pwNew2').value;
      if (!o || !n) { msg.className = 'acc-msg bad'; msg.textContent = 'اكتب الباسورد الحالي والجديد.'; return; }
      if (n.length < 6) { msg.className = 'acc-msg bad'; msg.textContent = 'الباسورد الجديد ٦ حروف على الأقل.'; return; }
      if (n !== n2) { msg.className = 'acc-msg bad'; msg.textContent = 'الباسوردين الجداد مش زي بعض.'; return; }
      btn.disabled = true; msg.className = 'acc-msg'; msg.textContent = 'بنتأكد منك…';
      var cred = firebase.auth.EmailAuthProvider.credential(S.email, o);
      user.reauthenticateWithCredential(cred).then(function () { return user.updatePassword(n); }).then(function () {
        msg.className = 'acc-msg'; msg.textContent = 'الباسورد اتغيّر ✓';
        $('#pwOld').value = ''; $('#pwNew').value = ''; $('#pwNew2').value = '';
        btn.disabled = false;
      }).catch(function (e) {
        var m = 'حصلت مشكلة، جرب تاني.';
        if (e && (e.code === 'auth/wrong-password' || e.code === 'auth/invalid-credential')) m = 'الباسورد الحالي غلط.';
        if (e && e.code === 'auth/too-many-requests') m = 'محاولات كتير — استنى شوية.';
        if (e && e.code === 'auth/weak-password') m = 'الباسورد الجديد ضعيف.';
        msg.className = 'acc-msg bad'; msg.textContent = m; btn.disabled = false;
      });
    };
  }

  /* ---------- الإعدادات ---------- */
  function settingsHTML() {
    var look = prefs('look', 'nabd');
    var fs = prefs('fs', '1');
    var motion = prefs('motion', '1') !== '0';
    var notif = prefs('notif', '1') !== '0';
    var subj = prefs('subject', '');
    var timer = prefs('timer', '0');
    var shuf = prefs('shuffle', '1') !== '0';
    var _sl = (window.SUBJECTS || []).slice();
    if (typeof window.MASAR_SORT_SUBJECTS === 'function') _sl = window.MASAR_SORT_SUBJECTS(_sl);
    var subs = _sl.map(function (s) {
      return '<option value="' + s.id + '"' + (subj === s.id ? ' selected' : '') + '>' + esc(s.name) + '</option>';
    }).join('');
    return '' +
      (window.MASAR_SHOW_LOOK_SWITCH ? '<div class="acc-card">' +
        '<h2>شكل الموقع</h2>' +
        '<div class="opt-cards" id="lookPick">' +
          '<button type="button" class="opt-card nabd ' + (look !== 'paper' ? 'on' : '') + '" data-v="nabd">'
            + '<div class="pv"><i class="m-h"></i><i class="m-r"><b></b><b></b></i></div>'
            + '<b>نبض</b><em>بنفسجي وخفيف — الشكل الجديد</em></button>' +
          '<button type="button" class="opt-card paper ' + (look === 'paper' ? 'on' : '') + '" data-v="paper">'
            + '<div class="pv"><i class="m-h"></i><i class="m-r"><b></b><b></b></i></div>'
            + '<b>ورق مقصوص</b><em>الشكل القديم بإطارات سودا</em></button>' +
        '</div>' +
      '</div>' : '') +
      '<div class="acc-card">' +
        '<h2>القراية</h2>' +
        '<div class="field2"><label>حجم الخط</label><div class="seg" id="fsPick">' +
          '<button type="button" data-v="0.9" class="' + (fs === '0.9' ? 'on' : '') + '">أصغر</button>' +
          '<button type="button" data-v="1" class="' + (fs === '1' ? 'on' : '') + '">عادي</button>' +
        '</div></div>' +
        '<div class="seg" id="fsPick2" style="grid-template-columns:1fr 1fr;margin-top:-6px">' +
          '<button type="button" data-v="1.15" class="' + (fs === '1.15' ? 'on' : '') + '">أكبر</button>' +
          '<button type="button" data-v="1.3" class="' + (fs === '1.3' ? 'on' : '') + '">أكبر كتير</button>' +
        '</div>' +
        '<div class="row2"><div><div class="t">تقليل الحركة</div><div class="s">بيوقف الأنيميشن والانتقالات</div></div>' +
          '<button class="sw ' + (motion ? '' : 'on') + '" id="swMotion" type="button"><i></i></button></div>' +
      '</div>' +
      '<div class="acc-card">' +
        '<h2>المذاكرة</h2>' +
        '<div class="field2"><label>المادة الافتراضية</label><select id="selSubj"><option value="">من غير تفضيل</option>' + subs + '</select></div>' +
        '<div class="field2"><label>مؤقت الكويز</label><select id="selTimer">' +
          '<option value="0"' + (timer === '0' ? ' selected' : '') + '>من غير مؤقت</option>' +
          '<option value="15"' + (timer === '15' ? ' selected' : '') + '>١٥ دقيقة</option>' +
          '<option value="25"' + (timer === '25' ? ' selected' : '') + '>٢٥ دقيقة</option>' +
          '<option value="45"' + (timer === '45' ? ' selected' : '') + '>٤٥ دقيقة</option>' +
        '</select></div>' +
        '<div class="row2"><div><div class="t">ترتيب الأسئلة عشوائي</div><div class="s">الأسئلة تيجي مبعترة كل مرة</div></div>' +
          '<button class="sw ' + (shuf ? 'on' : '') + '" id="swShuffle" type="button"><i></i></button></div>' +
      '</div>' +
      '<div class="acc-card">' +
        '<h2>الإشعارات</h2>' +
        '<div class="row2"><div><div class="t">إشعارات الموقع</div><div class="s">توصلك لما ينزل ملف جديد</div></div>' +
          '<button class="sw ' + (notif ? 'on' : '') + '" id="swNotif" type="button"><i></i></button></div>' +
      '</div>' +
      '<div class="acc-card">' +
        '<button class="acc-btn ghost" id="btnOut" type="button">الخروج من الحساب</button>' +
      '</div>' +
      '<div class="acc-card danger-card">' +
        '<h2>حذف الحساب</h2>' +
        '<p class="hint">ده بيمسح حسابك وبياناتك من مسار نهائيًا. مش ممكن نرجّعها.</p>' +
        '<div class="field2"><label>الباسورد</label><input id="delPw" type="password"></div>' +
        '<button class="acc-btn danger" id="btnDel" type="button">احذف حسابي</button>' +
        '<div class="acc-msg" id="delMsg"></div>' +
      '</div>';
  }

  function wireSettings() {
    $('#lookPick').querySelectorAll('.opt-card').forEach(function (b) {
      b.onclick = function () {
        setPref('look', b.dataset.v);
        try { localStorage.setItem('masar.look', b.dataset.v); } catch (e) { }
        location.reload();
      };
    });
    [$('#fsPick'), $('#fsPick2')].forEach(function (g) {
      if (!g) return;
      g.querySelectorAll('button').forEach(function (b) {
        b.onclick = function () {
          setPref('fs', b.dataset.v);
          document.querySelectorAll('#fsPick button,#fsPick2 button').forEach(function (x) { x.classList.remove('on'); });
          document.querySelectorAll('#fsPick button[data-v="' + b.dataset.v + '"],#fsPick2 button[data-v="' + b.dataset.v + '"]').forEach(function (x) { x.classList.add('on'); });
          var w = document.querySelector('.wrap');
          if (w) { if (b.dataset.v === '1') w.style.zoom = ''; else w.style.zoom = b.dataset.v; }
        };
      });
    });
    var sm = $('#swMotion');
    sm.onclick = function () {
      var on = !sm.classList.contains('on');
      sm.classList.toggle('on', on);
      setPref('motion', on ? '0' : '1');
      document.documentElement.setAttribute('data-motion', on ? 'off' : '');
    };
    var sh = $('#swShuffle');
    sh.onclick = function () { var on = !sh.classList.contains('on'); sh.classList.toggle('on', on); setPref('shuffle', on ? '1' : '0'); };
    var sn = $('#swNotif');
    sn.onclick = function () {
      var on = !sn.classList.contains('on');
      sn.classList.toggle('on', on);
      setPref('notif', on ? '1' : '0');
      if (on && 'Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(function () { });
    };
    $('#selSubj').onchange = function () { setPref('subject', this.value); };
    $('#selTimer').onchange = function () { setPref('timer', this.value); };
    $('#btnOut').onclick = logout;
    $('#btnDel').onclick = function () {
      var btn = this, msg = $('#delMsg'), pw = $('#delPw').value;
      if (!pw) { msg.className = 'acc-msg bad'; msg.textContent = 'اكتب الباسورد الأول.'; return; }
      if (!confirm('متأكد؟ الحساب والبيانات هيتمسحوا خلاص.')) return;
      btn.disabled = true; msg.className = 'acc-msg'; msg.textContent = 'بنمسح…';
      var cred = firebase.auth.EmailAuthProvider.credential(S.email, pw);
      user.reauthenticateWithCredential(cred).then(function () {
        return db.collection('users').doc(S.uid).delete().catch(function () { });
      }).then(function () {
        if (S.username) return db.collection('usernames').doc(String(S.username).toLowerCase()).delete().catch(function () { });
      }).then(function () { return user.delete(); }).then(function () {
        try { localStorage.removeItem('masar.session'); } catch (e) { }
        location.replace('index.html');
      }).catch(function (e) {
        var m = 'حصلت مشكلة، جرب تاني.';
        if (e && (e.code === 'auth/wrong-password' || e.code === 'auth/invalid-credential')) m = 'الباسورد غلط.';
        msg.className = 'acc-msg bad'; msg.textContent = m; btn.disabled = false;
      });
    };
  }

  function render() {
    try {
      body.innerHTML = S.tab === 'profile' ? profileHTML() : settingsHTML();
      if (S.tab === 'profile') wireProfile(); else wireSettings();
    } catch (err) {
      body.innerHTML = '<div class="acc-card"><p class="hint">حصلت مشكلة في تحميل الصفحة: ' + esc(err && err.message) + '</p></div>';
    }
  }

  $('#accTabs').querySelectorAll('button').forEach(function (b) {
    if (b.dataset.t === S.tab) { document.querySelectorAll('#accTabs button').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); }
    b.onclick = function () {
      if (b.dataset.t === 'settings') { location.href = 'settings.html'; return; }
      document.querySelectorAll('#accTabs button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on'); S.tab = b.dataset.t; render();
    };
  });

  function start() {
    var s = sess() || {};
    S.uid = s.uid || ''; S.email = s.email || ''; S.name = s.name || ''; S.username = s.username || ''; S.gender = s.gender || 'm';
    if (!S.uid) { body.innerHTML = '<div class="acc-card"><p class="hint">محتاج تسجل دخول الأول.</p>'
      + '<a class="acc-login" href="start.html">سجّل دخولك</a></div>'; return; }
    render();
    waitFB(function () {
      if (!db) return;
      db.collection('users').doc(S.uid).get().then(function (snap) {
        if (!snap.exists) return;
        var d = snap.data() || {};
        if (d.photo) { S.photo = d.photo; var av = $('#av'); if (av) av.innerHTML = '<img src="' + d.photo + '" alt="">'; }
        if (d.name && !S.name) { S.name = d.name; var n = $('#fName'); if (n) n.value = d.name; }
        if (d.username && !S.username) { S.username = d.username; var u = $('#fUser'); if (u) u.value = d.username; }
        if (d.gender) S.gender = d.gender;
      }).catch(function () { });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
