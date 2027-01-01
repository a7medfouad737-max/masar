/* مسار — الحساب: Firebase Auth + Firestore، وصيغة الكلام حسب النوع
   لو firebase-config.js لسه configured:false الملف ده مبيعملش حاجة والموقع شغال عادي. */
(function () {
  'use strict';

  var CFG = window.MASAR_FB || {};
  var A_KEY = 'masar.session';          // الحساب المخزّن على الجهاز (بيشتغل أوفلاين)
  var DATA_KEYS = ['masar.v1', 'masar.p5', 'masar.p6'];
  var LS = window.localStorage;
  var P = Object.getPrototypeOf(LS);
  var rawGet = P.getItem, rawSet = P.setItem, rawDel = P.removeItem;
  var getRaw = function (k) { return rawGet.call(LS, k); };
  var setRaw = function (k, v) { return rawSet.call(LS, k, v); };
  var delRaw = function (k) { return rawDel.call(LS, k); };

  var cached = null;
  try { cached = JSON.parse(getRaw(A_KEY) || 'null'); } catch (e) { cached = null; }

  var NS = cached && cached.uid ? cached.uid : '';
  var own = function (k) { return k === A_KEY; };
  var mapKey = function (k) {
    k = String(k);
    if (!NS || own(k) || k.indexOf('masar.') !== 0) return k;
    return k + '@' + NS;
  };

  var onWrite = null; // بيتظبط لما المزامنة تشتغل
  P.getItem = function (k) { return rawGet.call(this, mapKey(k)); };
  P.setItem = function (k, v) {
    var r = rawSet.call(this, mapKey(k), v);
    if (onWrite) onWrite();
    return r;
  };
  P.removeItem = function (k) { var r = rawDel.call(this, mapKey(k)); if (onWrite) onWrite(); return r; };

  if (!CFG.configured) return; // لسه مفيش مشروع Firebase — الموقع شغال من غير حساب

  /* ---------- صيغة الكلام حسب النوع ---------- */
  var L = '\u0621-\u064A';
  function wb(w) { return new RegExp('(?<![' + L + '])' + w + '(?![' + L + '])', 'g'); }
  var WORDS = {
    'إنت': 'إنتي', 'أنت': 'أنتي', 'انت': 'انتي',
    'عايز': 'عايزة', 'عاوز': 'عاوزة', 'حابب': 'حابة', 'متأكد': 'متأكدة',
    'جاهز': 'جاهزة', 'مشغول': 'مشغولة', 'واثق': 'واثقة', 'قادر': 'قادرة',
    'فاكر': 'فاكرة', 'ناسي': 'ناسية', 'غلطان': 'غلطانة', 'شاطر': 'شاطرة',
    'مسجل': 'مسجلة', 'بتاعك': 'بتاعتك'
  };
  var IMP = {
    'تابع': 'تابعي', 'دوس': 'دوسي', 'اضغط': 'اضغطي', 'اختار': 'اختاري', 'اكتب': 'اكتبي',
    'افتح': 'افتحي', 'جرب': 'جربي', 'كمل': 'كملي', 'ذاكر': 'ذاكري',
    'راجع': 'راجعي', 'حدد': 'حددي', 'اعمل': 'اعملي', 'احفظ': 'احفظي',
    'اقرا': 'اقري', 'اقرأ': 'اقرأي', 'شوف': 'شوفي', 'خد': 'خدي',
    'سيب': 'سيبي', 'قول': 'قولي', 'روح': 'روحي', 'تعال': 'تعالي',
    'استخدم': 'استخدمي', 'حاول': 'حاولي', 'افتكر': 'افتكري',
    'سمّع': 'سمّعي', 'علّق': 'علّقي', 'علق': 'علقي', 'انزل': 'انزلي',
    'اطلع': 'اطلعي', 'بص': 'بصي', 'احسب': 'احسبي'
  };
  var STEMS = ['خلص', 'فهم', 'عمل', 'فتح', 'نسي', 'قدر', 'عرف', 'كتب', 'حفظ', 'ضاف', 'ضف',
    'اختبر', 'جرب', 'ذاكر', 'راجع', 'كمل', 'سجل', 'دخل', 'خرج', 'حط', 'ساب', 'جاب', 'جب',
    'شاف', 'شف', 'قال', 'ساعد', 'تابع', 'حمل', 'نزل', 'رفع', 'استخدم', 'قرا', 'قرأ', 'لعب',
    'حل', 'رتب', 'قفل', 'فكر', 'خطط', 'قسم', 'حسب', 'قارن', 'جمع', 'ظبط'];

  function fem(t) {
    var out = t, k;
    for (k in WORDS) out = out.replace(wb(k), WORDS[k]);
    for (k in IMP) out = out.replace(wb(k), IMP[k]);
    for (var i = 0; i < STEMS.length; i++) {
      var s = STEMS[i];
      out = out.replace(new RegExp(s + 'ت(?=ها|هم|ه|ك)', 'g'), s + 'تي');
      out = out.replace(new RegExp(s + 'ت(?![' + L + '])', 'g'), s + 'تي');
    }
    return out;
  }

  var G = (cached && cached.gender) || 'm';
  var applied = new WeakMap();
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|CANVAS)$/;

  var SKIP_CLS = /(^|\s)(ch-m|ch-nm|ch-b|ch-q|ch-tx|ch-sheet-q|ch-pintx|lb-n|acc-n)(\s|$)/;
  function inUserContent(n) {
    var el = n.parentNode;
    for (var i = 0; el && i < 6; i++, el = el.parentNode) {
      if (el.nodeType === 1 && el.className && typeof el.className === 'string' && SKIP_CLS.test(el.className)) return true;
      if (el.nodeType === 1 && el.hasAttribute && el.hasAttribute('data-nogender')) return true;
    }
    return false;
  }
  function doText(n) {
    var cur = n.nodeValue;
    if (inUserContent(n)) return;
    if (!cur || !cur.trim()) return;
    if (applied.get(n) === cur) return;
    var t = G === 'f' ? fem(cur) : cur;
    applied.set(n, t);
    if (t !== cur) n.nodeValue = t;
  }
  function doTree(root) {
    if (!root) return;
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1) return;
    if (SKIP.test(root.tagName) || (root.classList && (root.classList.contains('auth-gate') || root.classList.contains('acc-bar')))) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) doText(n);
  }
  function watchGender() {
    doTree(document.body);
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === 'characterData') doText(m.target);
        else for (var j = 0; j < m.addedNodes.length; j++) doTree(m.addedNodes[j]);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  /* ---------- Firebase ---------- */
  var app = null, auth = null, db = null, uid = null, PUBPHOTO = '';

  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = src; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
  }
  function boot() {
    return loadScript(CFG.sdk + 'firebase-app-compat.js')
      .then(function () { return loadScript(CFG.sdk + 'firebase-auth-compat.js'); })
      .then(function () { return loadScript(CFG.sdk + 'firebase-firestore-compat.js'); })
      .then(function () {
        app = firebase.initializeApp({
          apiKey: CFG.apiKey, authDomain: CFG.authDomain, projectId: CFG.projectId,
          storageBucket: CFG.storageBucket, messagingSenderId: CFG.messagingSenderId, appId: CFG.appId
        });
        auth = firebase.auth();
        db = firebase.firestore();
        try { db.enablePersistence({ synchronizeTabs: true }).catch(function () { }); } catch (e) { }
        return true;
      });
  }

  var email = function (u) { return String(u).trim().toLowerCase().replace(/\s+/g, '') + '@' + CFG.emailDomain; };

  function pack() {
    var o = {};
    DATA_KEYS.forEach(function (k) { var v = getRaw(k + '@' + NS); if (v) o[k] = v; });
    return o;
  }
  function pull(remote) {
    if (!remote) return false;
    var changed = false;
    DATA_KEYS.forEach(function (k) {
      var r = remote[k];
      if (!r) return;
      var local = getRaw(k + '@' + NS);
      if (!local) { setRaw(k + '@' + NS, r); changed = true; return; }
      try {
        var a = JSON.parse(local), b = JSON.parse(r), m = merge(a, b);
        var s = JSON.stringify(m);
        if (s !== local) { setRaw(k + '@' + NS, s); changed = true; }
      } catch (e) { }
    });
    return changed;
  }
  function merge(a, b) {
    if (Array.isArray(a) || Array.isArray(b)) {
      var u = [].concat(a || [], b || []);
      var out = [], seen = {};
      u.forEach(function (x) {
        var k;
        try { k = typeof x === 'object' && x !== null ? JSON.stringify(x) : String(typeof x) + ':' + String(x); }
        catch (e) { k = 'ref:' + String(x); }
        if (!Object.prototype.hasOwnProperty.call(seen, k)) { seen[k] = 1; out.push(x); }
      });
      return out;
    }
    if (a && b && typeof a === 'object' && typeof b === 'object') {
      var o = {}, k;
      for (k in a) o[k] = a[k];
      for (k in b) {
        if (!(k in o)) { o[k] = b[k]; continue; }
        var x = o[k], y = b[k];
        if (typeof x === 'number' && typeof y === 'number') o[k] = Math.max(x, y);
        else if (x && y && typeof x === 'object' && typeof y === 'object') o[k] = merge(x, y);
        else if (y && y.ts && x && x.ts) o[k] = y.ts > x.ts ? y : x;
      }
      return o;
    }
    return (b === undefined || b === null) ? a : b;
  }

  var pushT = null;
  function schedulePush() {
    if (!uid || !db) return;
    clearTimeout(pushT);
    pushT = setTimeout(function () {
      var packed = pack();
      db.collection('users').doc(uid).set({
        progress: packed, lastSeen: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true }).catch(function () { });
      /* سطر المتصدرين: اسم + نقاط بس (مفيش بيانات خاصة) */
      try {
        var v1 = JSON.parse(packed['masar.v1'] || '{}');
        var dn = v1.done ? Object.keys(v1.done).length : 0;
        var qz = v1.quiz || {}, bs = 0;
        Object.keys(qz).forEach(function (k) { bs += (qz[k] && qz[k].best) || 0; });
        var dv = v1.visits || v1.days || {};
        var pts = Math.round(dn * 10 + bs / 10 + Object.keys(dv).length * 2);
        var sess = {};
        try { sess = JSON.parse(getRaw(A_KEY) || '{}'); } catch (e2) { }
        var nm = sess.name || sess.username || 'طالب';
        /* أرقام الأسبوع للتحدي — نفس حساب competitions-nabd.js */
        var ws = new Date(); ws.setHours(0, 0, 0, 0);
        ws.setDate(ws.getDate() - ((ws.getDay() + 1) % 7));
        function ymd2(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
        var wkKey = ymd2(ws);
        var w = (v1.wk || {})[wkKey] || {};
        var wLec = w.d ? Object.keys(w.d).length : 0;
        var wq = w.q || {}, wsum = 0, wn = 0;
        Object.keys(wq).forEach(function (k) { if (wq[k] > 0) { wsum += wq[k]; wn++; } });
        var we = new Date(ws.getTime()); we.setDate(we.getDate() + 6);
        var wDays = 0;
        (v1.visits || []).forEach(function (d) { if (d >= wkKey && d <= ymd2(we)) wDays++; });
        /* حقول البروفايل العامة: الشارات وتقدّم كل مادة — من غير أي بيانات خاصة */
        var bySubj = {}, fullSubs = [], perfect = false, streak = 0;
        try {
          var FL = (typeof FILES !== 'undefined' ? FILES : (window.FILES || []));
          var idmap = {};
          FL.forEach(function (f) { idmap[f.id] = f.subject; });
          Object.keys(v1.done || {}).forEach(function (id) {
            var sb = idmap[id]; if (sb) bySubj[sb] = (bySubj[sb] || 0) + 1;
          });
          var subsList = (window.SUBJECTS || (typeof SUBJECTS !== 'undefined' ? SUBJECTS : [])) || [];
          subsList.forEach(function (sb) {
            var fs = FL.filter(function (f) { return f.subject === sb.id; });
            if (fs.length && fs.every(function (f) { return v1.done && v1.done[f.id]; })) fullSubs.push(sb.id);
          });
          Object.keys(qz).forEach(function (k) { if (((qz[k] && qz[k].best) || 0) >= 100) perfect = true; });
          var days = Object.keys(v1.visits || v1.days || {}).sort();
          var dd = new Date(); dd.setHours(0, 0, 0, 0);
          for (;;) {
            var kk = dd.getFullYear() + '-' + String(dd.getMonth() + 1).padStart(2, '0') + '-' + String(dd.getDate()).padStart(2, '0');
            if (days.indexOf(kk) > -1) { streak++; dd.setDate(dd.getDate() - 1); } else break;
          }
        } catch (e4) { }
        /* سطر المتصدرين (الحقول القديمة) — بيكتب لوحده عشان يفضل شغال لو القواعد لسه قديمة */
        db.collection('board').doc(uid).set({
          name: nm, points: pts, lectures: dn, quizzes: Object.keys(qz).length,
          weekKey: wkKey, weekLec: wLec, weekQuiz: wn ? Math.round(wsum / wn) : 0, weekQuizN: wn, weekDays: wDays,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true }).catch(function () { });
        /* حقول البروفايل العامة — لو القواعد ما اتحدّثتش بعد، الكتابة دي بترجع مرفوضة وبنكمل عادي */
        db.collection('board').doc(uid).set({
          username: String(sess.username || '').toLowerCase(), photo: String(PUBPHOTO || ''),
          pub: { done: dn, subj: bySubj, full: fullSubs, perfect: perfect, streak: streak,
            /* ids المحاضرات المخلّصة — تتكتب مع العدد مش بدله، وأي نسخة قديمة بتتجاهلها */
            doneIds: (function () { try { return Object.keys(v1.done || {}); } catch (e) { return []; } })(),
            hide: (function(){ try { return localStorage.getItem('masar.prefs.hide') === '1'; } catch (e) { return false; } })(),
            hideSubjects: (function(){ try { return localStorage.getItem('masar.prefs.hideSubjects') === '1'; } catch (e) { return false; } })() }
        }, { merge: true }).catch(function () { });
      } catch (e3) { }
    }, 1800);
  }

  function saveSession(u) {
    cached = u;
    setRaw(A_KEY, JSON.stringify(u));
  }

  function afterLogin(u) {
    NS = u.uid;
    uid = u.uid;
    saveSession(u);
    G = u.gender || 'm';
    return db.collection('users').doc(u.uid).get().then(function (snap) {
      var d = snap.exists ? snap.data() : null;
      if (d && d.photo) PUBPHOTO = d.photo;
      if (!d) {
        /* حساب موجود من غير مستند users (تسجيل اتقطع قبل ما المستند يتكتب).
           بنكمّل المستند من بيانات الحساب نفسه: الاسم المعروض + اسم الدخول من الإيميل. */
        var un = String(u.email || (cached && cached.email) || '').split('@')[0] || '';
        if (un) {
          var rec = {
            name: u.name || un, username: un, role: 'student',
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            lastSeen: firebase.firestore.FieldValue.serverTimestamp(), progress: {}
          };
          if (u.gender || (cached && cached.gender)) rec.gender = u.gender || cached.gender;
          d = rec;
          db.collection('users').doc(u.uid).set(rec, { merge: true }).catch(function () { });
        }
      }
      if (d) {
        var merged = { uid: u.uid, email: u.email || (cached && cached.email) || '', name: d.name || u.name, username: d.username || u.username, gender: d.gender || u.gender, role: d.role || 'student' };
        saveSession(merged);
        pull(d.progress);
        G = merged.gender;
      }
      db.collection('users').doc(u.uid).set({ lastSeen: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }).catch(function () { });
      /* آخر ظهور حقيقي: بيتحدّث مع النشاط (رجوع للتاب أو فوكس النافذة) — كل ٥ دقايق بالكتير */
      try {
        if (!window.__masarSeen) {
          window.__masarSeen = 1;
          var seenAt = Date.now();
          var touchSeen = function () {
            if (Date.now() - seenAt < 300000) return;
            seenAt = Date.now();
            try {
              db.collection('users').doc(u.uid)
                .set({ lastSeen: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true })
                ['catch'](function () { });
            } catch (e) { }
          };
          document.addEventListener('visibilitychange', function () { if (!document.hidden) touchSeen(); });
          window.addEventListener('focus', touchSeen);
        }
      } catch (e) { }
      onWrite = schedulePush;
      return true;
    }).catch(function () { onWrite = schedulePush; return true; });
  }

  /* ---------- شاشة الحساب ---------- */
  var esc = function (t) {
    return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };
  var ERR = {
    'auth/email-already-in-use': 'اسم الدخول ده محجوز، اختار اسم تاني.',
    'auth/invalid-email': 'اسم الدخول فيه حروف مش مسموحة.',
    'auth/weak-password': 'الباسورد ضعيف — ٦ حروف على الأقل.',
    'auth/wrong-password': 'الاسم أو الباسورد غلط.',
    'auth/user-not-found': 'الاسم أو الباسورد غلط.',
    'auth/invalid-credential': 'الاسم أو الباسورد غلط.',
    'auth/network-request-failed': 'مفيش نت — جرب تاني لما النت يرجع.',
    'auth/too-many-requests': 'محاولات كتير — استنى شوية وجرب تاني.'
  };

  function gate() {
    var mode = location.hash === '#signup' ? 'signup' : 'login';
    var el = document.createElement('div');
    el.className = 'auth-gate';
    el.id = 'authGate';
    el.innerHTML =
      '<div class="auth-card">' +
        '<div class="auth-mark">م</div>' +
        '<h1 class="auth-title">مسار</h1>' +
        '<p class="auth-lead" id="auLead">اعمل حسابك — اسم دخول وباسورد من عندك، وتقدّمك يتحفظ ويتزامن بين أجهزتك.</p>' +
        '<form id="authForm" novalidate>' +
          '<label class="auth-f" id="auUserw"><span>اسم الدخول</span><input id="auUser" type="text" autocomplete="username" placeholder="من غير مسافات — مثال: ahmed" autocapitalize="off"></label>' +
          '<label class="auth-f" id="auDispw"><span>اسمك اللي بيظهر</span><input id="auDisplay" type="text" placeholder="زي ما تحب — مثال: أحمد فؤاد"></label>' +
          '<label class="auth-f"><span>الباسورد</span><input id="auPass" type="password" autocomplete="new-password" placeholder="••••••"></label>' +
          '<label class="auth-f" id="auPass2w"><span>الباسورد تاني</span><input id="auPass2" type="password" autocomplete="new-password" placeholder="••••••"></label>' +
          '<div class="auth-g" id="auGw"><span>النوع</span>' +
            '<div class="auth-gb"><button type="button" class="auth-gbtn on" data-g="m">ذكر</button>' +
            '<button type="button" class="auth-gbtn" data-g="f">أنثى</button></div></div>' +
          '<button class="auth-go" type="submit" id="auGo">اعمل الحساب</button>' +
          '<div class="auth-err" id="auErr"></div>' +
        '</form>' +
        '<button type="button" class="auth-switch" id="auSwitch">عندك حساب؟ ادخل</button>' +
        '<button type="button" class="auth-forgot" id="auForgot">نسيت الباسورد؟</button>' +
        '<button type="button" class="auth-guest" id="auGuest">تصفّح كضيف من غير حساب</button>' +
        '<p class="auth-note">الباسورد محفوظ في خدمة الحسابات مش عندنا، والموقع مش بيشوفه.</p>' +
      '</div>';
    document.documentElement.appendChild(el);
    document.documentElement.classList.add('auth-locked');

    var gender = 'm';
    var gb = el.querySelectorAll('.auth-gbtn');
    for (var i = 0; i < gb.length; i++) {
      gb[i].addEventListener('click', function () {
        gender = this.getAttribute('data-g');
        for (var k = 0; k < gb.length; k++) gb[k].classList.toggle('on', gb[k] === this);
      });
    }

    var gbtn = el.querySelector('#auGuest');
    if (gbtn) gbtn.addEventListener('click', function () {
      /* الضيف بيكمّل في نفس الصفحة اللي فتحها — مش بيترمي على الرئيسية */
      try { localStorage.setItem('masar.guest', '1'); } catch (e) { }
      el.parentNode && el.parentNode.removeChild(el);
      document.documentElement.classList.remove('auth-locked');
      uid = null; onWrite = null;
      guestBanner();
    });
    var fbtn = el.querySelector('#auForgot');
    if (fbtn) fbtn.addEventListener('click', function () {
      /* الحسابات باسم دخول بس (مفيش إيميل حقيقي متسجّل)، فمفيش استعادة
         تلقائية ممكنة — بنقول ده بصراحة بدل ما نوعد بإيميل مش هيوصل. */
      el.querySelector('#auErr').textContent =
        'حسابك باسم دخول بس ومفيش إيميل متسجّل عليه، فالاستعادة التلقائية مش متاحة. كلّم أحمد فؤاد وهو يرجّعلك حسابك، أو اعمل حساب جديد وتقدّمك على الجهاز ده هيفضل زي ما هو.';
    });

    function setMode(m) {
      mode = m;
      var signup = mode === 'signup';
      el.querySelector('#auLead').textContent = signup
        ? 'اعمل حسابك — اسم دخول وباسورد من عندك، وتقدّمك يتحفظ ويتزامن بين أجهزتك.'
        : 'أهلاً تاني — اكتب اسم الدخول والباسورد.';
      el.querySelector('#auPass2w').style.display = signup ? '' : 'none';
      el.querySelector('#auDispw').style.display = signup ? '' : 'none';
      el.querySelector('#auGw').style.display = signup ? '' : 'none';
      el.querySelector('#auGo').textContent = signup ? 'اعمل الحساب' : 'دخول';
      el.querySelector('#auSwitch').textContent = signup ? 'عندك حساب؟ ادخل' : 'معندكش حساب؟ اعمل واحد';
      el.querySelector('#auForgot').style.display = signup ? 'none' : '';
      el.querySelector('#auPass').setAttribute('autocomplete', signup ? 'new-password' : 'current-password');
      el.querySelector('#auErr').textContent = '';
    }
    setMode(mode);
    el.querySelector('#auSwitch').addEventListener('click', function () {
      setMode(mode === 'signup' ? 'login' : 'signup');
    });

    el.querySelector('#authForm').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var err = el.querySelector('#auErr'), go = el.querySelector('#auGo');
      var user = el.querySelector('#auUser').value.trim();
      var disp = (el.querySelector('#auDisplay').value || '').trim() || user;
      var pw = el.querySelector('#auPass').value;
      err.textContent = '';
      if (mode === 'signup') {
        if (!/^[\u0621-\u064Aa-zA-Z0-9._-]{2,20}$/.test(user)) { err.textContent = 'اسم الدخول من ٢ لـ ٢٠ حرف، من غير مسافات أو رموز غريبة.'; return; }
        if (disp.length < 1 || disp.length > 40) { err.textContent = 'اكتب اسمك اللي هيظهر على الموقع (لحد ٤٠ حرف).'; return; }
        if (pw.length < 6) { err.textContent = 'الباسورد ٦ حروف على الأقل.'; return; }
        if (pw !== el.querySelector('#auPass2').value) { err.textContent = 'الباسوردين مش زي بعض.'; return; }
        go.disabled = true; go.textContent = '...';
        auth.createUserWithEmailAndPassword(email(user), pw).then(function (cred) {
          var u = cred.user;
          var doc = {
            name: disp, username: user.toLowerCase(), gender: gender, role: 'student',
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            lastSeen: firebase.firestore.FieldValue.serverTimestamp(),
            progress: {}
          };
          /* التوكن ممكن يكون لسه مش واصل لـFirestore بعد إنشاء الحساب مباشرة،
             فبنستنى التوكن وبنعيد المحاولة بدل ما نسيب الحساب من غير مستند. */
          function writeDoc(tries) {
            return db.collection('users').doc(u.uid).set(doc, { merge: true })['catch'](function (e) {
              if (tries <= 0) throw e;
              return new Promise(function (res) { setTimeout(res, 700); })
                .then(function () { return u.getIdToken(true); })
                .then(function () { return writeDoc(tries - 1); });
            });
          }
          return u.updateProfile({ displayName: disp }).then(function () {
            return u.getIdToken(true);
          }).then(function () {
            return writeDoc(2);
          }).then(function () {
            /* التقدّم القديم على الجهاز يترحّل للحساب الجديد */
            DATA_KEYS.forEach(function (k) {
              var old = getRaw(k);
              if (old && !getRaw(k + '@' + u.uid)) setRaw(k + '@' + u.uid, old);
            });
            return afterLogin({ uid: u.uid, email: u.email || '', name: disp, username: user.toLowerCase(), gender: gender });
          }).then(function () {
            db.collection('users').doc(u.uid).set({ progress: pack() }, { merge: true }).catch(function () { });
            location.reload();
          });
        }).catch(function (e) {
          var created = auth.currentUser && auth.currentUser.email === email(user);
          err.textContent = created
            ? 'الحساب اتعمل بس حفظ البيانات ما كمّلش. سجّل دخول عادي وهنكمّل بياناتك تلقائيًا.'
            : (ERR[e.code] || 'حصلت مشكلة، جرب تاني.');
          go.disabled = false; go.textContent = 'اعمل الحساب';
        });
      } else {
        if (!user || !pw) { err.textContent = 'اكتب اسم الدخول والباسورد.'; return; }
        go.disabled = true; go.textContent = '...';
        auth.signInWithEmailAndPassword(email(user), pw).then(function (cred) {
          var u = cred.user;
          return db.collection('users').doc(u.uid).get().then(function (snap) {
            var d = snap.exists ? snap.data() : {};
            return afterLogin({ uid: u.uid, email: u.email || '', name: d.name || u.displayName || user, username: d.username || user.toLowerCase(), gender: d.gender || 'm', role: d.role || 'student' });
          }).then(function () { location.reload(); });
        }).catch(function (e) { err.textContent = ERR[e.code] || 'الاسم أو الباسورد غلط.'; go.disabled = false; go.textContent = 'دخول'; });
      }
    });
  }

  /* ---------- شريط الحساب ---------- */
  function accountBar() {
    if (document.querySelector('.acc-bar')) return;
    /* صفحة الإدارة من غير شريط الحساب */
    if (document.body && document.body.getAttribute('data-page') === 'admin') return;
    /* الشكل الجديد عنده صفحة حساب كاملة (الاسم/الجنس/الخروج) — الشريط العايم ده من الشكل القديم */
    if (document.documentElement.getAttribute('data-look') === 'nabd') return;
    var bar = document.createElement('div');
    bar.className = 'acc-bar';
    bar.innerHTML = '<button type="button" class="acc-n" id="accName" title="عدّل اسمك">' + esc(cached.name || '') + '</button>' +
      '<button type="button" class="acc-g" id="accGender">' + (G === 'f' ? 'أنثى' : 'ذكر') + '</button>' +
      '<button type="button" class="acc-o" id="accOut">خروج</button>';
    document.body.appendChild(bar);
    bar.querySelector('#accOut').addEventListener('click', function () {
      try { auth && auth.signOut(); } catch (e) { }
      delRaw(A_KEY);
      location.reload();
    });
    bar.querySelector('#accName').addEventListener('click', function () {
      var cur = cached.name || '';
      bar.innerHTML = '<input class="acc-in" id="accIn" type="text" maxlength="40" value="' + esc(cur) + '">' +
        '<button type="button" class="acc-g" id="accSave">حفظ</button>' +
        '<button type="button" class="acc-o" id="accCancel">إلغاء</button>';
      var inp = bar.querySelector('#accIn');
      inp.focus(); try { inp.select(); } catch (e) { }
      bar.querySelector('#accCancel').addEventListener('click', function () { location.reload(); });
      bar.querySelector('#accSave').addEventListener('click', function () {
        var v = inp.value.trim();
        if (v.length < 1) { inp.value = cur; return; }
        var sv = bar.querySelector('#accSave');
        if (!db || !uid) { cached.name = v; setRaw(A_KEY, JSON.stringify(cached)); location.reload(); return; }
        sv.disabled = true; sv.textContent = '...';
        var fail = function (t) { sv.disabled = false; sv.textContent = t; setTimeout(function () { try { sv.textContent = 'حفظ'; } catch (e) { } }, 4000); };
        var ref = db.collection('users').doc(uid);
        ref.set({ name: v }, { merge: true }).catch(function (e) {
          if (!e || e.code !== 'permission-denied') throw e;
          /* مستند قديم ناقص حقول (gender/createdAt): قواعد فايربيز بترفض أي تعديل عليه،
             فبنعيد بناءه بنفس بياناته + الحقول الناقصة. */
          return ref.get().then(function (snap) {
            if (!snap.exists) return ref.set({ name: v, username: (cached.email || '').split('@')[0], role: 'student', gender: cached.gender || 'm', createdAt: firebase.firestore.FieldValue.serverTimestamp(), lastSeen: firebase.firestore.FieldValue.serverTimestamp() });
            var d = snap.data() || {};
            if (d.gender && d.createdAt) throw e;
            var fresh = {}, k;
            for (k in d) { if (Object.prototype.hasOwnProperty.call(d, k)) fresh[k] = d[k]; }
            if (!fresh.gender) fresh.gender = cached.gender || 'm';
            if (!fresh.createdAt) fresh.createdAt = firebase.firestore.FieldValue.serverTimestamp();
            if (!fresh.username) fresh.username = (cached.email || '').split('@')[0];
            fresh.role = 'student';
            fresh.lastSeen = firebase.firestore.FieldValue.serverTimestamp();
            fresh.name = v;
            try { localStorage.setItem('masar.userdoc.bak.' + uid, JSON.stringify(d)); } catch (e2) { }
            return ref.delete().then(function () { return ref.set(fresh); });
          });
        }).then(function () {
          return ref.get();
        }).then(function (snap) {
          if (((snap && snap.data()) || {}).name !== v) throw new Error('الاسم لسه ما وصلش للسيرفر');
          cached.name = v;
          setRaw(A_KEY, JSON.stringify(cached));
          location.reload();
        }).catch(function (e) {
          fail(e && e.code === 'permission-denied' ? 'فشل الحفظ' : 'فشل الحفظ');
        });
      });
    });
    bar.querySelector('#accGender').addEventListener('click', function () {
      var g = G === 'f' ? 'm' : 'f';
      if (db && uid) db.collection('users').doc(uid).set({ gender: g }, { merge: true }).catch(function () { });
      cached.gender = g;
      setRaw(A_KEY, JSON.stringify(cached));
      location.reload();
    });
  }

  function guestBanner() {
    if (document.getElementById('guestBar')) return;
    var b = document.createElement('div');
    b.id = 'guestBar';
    try { if (localStorage.getItem('masar.guestBarOff') === '1') return; } catch (e) { }
    b.innerHTML = '<span>وضع الضيف: تقدّمك مش بيتحفظ</span><a href="start.html">اعمل حساب عشان يتحفظ</a>'
      + '<button type="button" id="guestBarX" aria-label="اقفل الشريط">✕</button>';
    b.querySelector('#guestBarX').addEventListener('click', function () {
      try { localStorage.setItem('masar.guestBarOff', '1'); } catch (e) { }
      b.parentNode && b.parentNode.removeChild(b);
    });
    /* في التدفّق فوق المحتوى (مش ثابت فوق البار السفلي) عشان ما يغطّيش أي كارت */
    var host = document.querySelector('.wrap');
    if (host && host.parentNode) host.parentNode.insertBefore(b, host);
    else document.body.insertBefore(b, document.body.firstChild);
  }

  function start() {
    var isGuest = false;
    try { isGuest = localStorage.getItem('masar.guest') === '1'; } catch (e) { }
    if (isGuest && !cached) {
      /* زائر: الموقع بيشتغل قراءة بس — مفيش كتابة ولا مزامنة */
      uid = null; onWrite = null;
      guestBanner();
      setTimeout(function () { try { doTree(document.body); } catch (e) { } }, 800);
      return;
    }
    if (!cached) {
      var shown = false;
      var show = function () { if (shown) return; shown = true; try { gate(); } catch (e) { } };
      boot().then(show).catch(show);
      setTimeout(show, 7000);
      return;
    }
    /* داخِل قبل كده: الموقع بيفتح عادي (حتى أوفلاين) والمزامنة بتحصل في الخلفية */
    G = cached.gender || 'm';
    uid = cached.uid;
    accountBar();
    watchGender();
    setTimeout(function () { try { doTree(document.body); } catch (e) { } }, 1200);
    boot().then(function () {
      onWrite = schedulePush;
      auth.onAuthStateChanged(function (u) {
        if (!u) { delRaw(A_KEY); location.reload(); return; }
        afterLogin({ uid: u.uid, email: u.email || cached.email || '', name: cached.name, username: cached.username, gender: cached.gender, role: cached.role })
          .then(function () { schedulePush(); });
      });
    }).catch(function () { });
  }

  function guard() { try { start(); } catch (e) { if (window.console) console.warn('auth:', e); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', guard);
  else guard();
})();
