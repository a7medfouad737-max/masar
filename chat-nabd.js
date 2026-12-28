/* مسار · «نبض» — الشات: عام + شات لكل مادة، على Firestore */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') return;
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  var SUBJ = (typeof SUBJECTS !== 'undefined') ? SUBJECTS : (window.SUBJECTS || []);
  var list = document.getElementById('chList');
  var tabs = document.getElementById('chTabs');
  var input = document.getElementById('chInput');
  var send = document.getElementById('chSend');
  var db = null, me = null, myName = 'طالب', room = 'general', unsub = null;

  function fitComposer() {
    var d = document.getElementById('nh-dock');
    if (!d) return;
    var r = d.getBoundingClientRect();
    var gap = window.innerHeight - r.top + 10;
    if (!isFinite(gap) || gap < 80) gap = 84;
    if (gap > 160) gap = 160;
    document.documentElement.style.setProperty('--ch-dock', gap + 'px');
  }

  function dock() {
    if (document.getElementById('nh-dock')) { fitComposer(); return; }
    var d = document.createElement('nav');
    d.id = 'nh-dock';
    d.innerHTML = '<a href="index.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/></svg>الرئيسية</a>'
      + '<a href="catalog.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 5h7v15H4zM13 5h7v15h-7z"/></svg>المواد</a>'
      + '<a class="on" href="chat.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20 14a3 3 0 0 1-3 3H8l-4 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3Z"/></svg>الشات</a>'
      + '<a href="leaderboard.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M7 4h10v4a5 5 0 0 1-10 0Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-1M7 5H5a2 2 0 0 0 0 4h1M9 17h6M12 13v4M8 21h8"/></svg>مسابقات</a>'
      + '<a href="account.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>حسابي</a>';
    document.documentElement.appendChild(d);
    fitComposer();
    window.addEventListener('resize', fitComposer);
    setTimeout(fitComposer, 400);
    setTimeout(fitComposer, 1500);
  }

  function paintTabs() {
    var rooms = [{ id: 'general', n: 'عام' }].concat(SUBJ.map(function (s) { return { id: 'subject-' + s.id, n: s.name }; }));
    tabs.innerHTML = rooms.map(function (r) {
      return '<button class="ch-t' + (r.id === room ? ' on' : '') + '" data-r="' + r.id + '">' + esc(r.n) + '</button>';
    }).join('');
    [].forEach.call(tabs.children, function (b) {
      b.onclick = function () {
        room = b.getAttribute('data-r'); paintTabs(); listen();
        try { b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); } catch (e) { }
      };
    });
    var on = tabs.querySelector('.ch-t.on');
    if (on) { try { on.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) { } }
  }

  function note(txt, cta) {
    list.innerHTML = '<div class="ch-note"><b>' + txt + '</b>' + (cta || '') + '</div>';
  }

  function listen() {
    if (unsub) { unsub(); unsub = null; }
    if (!db) return;
    note('بجيب الرسايل…');
    unsub = db.collection('chats').doc(room).collection('messages')
      .orderBy('ts', 'desc').limit(80)
      .onSnapshot(function (snap) {
        var rows = [];
        snap.forEach(function (d) { var m = d.data() || {}; rows.push(m); });
        rows.reverse();
        if (!rows.length) { note('مفيش رسايل لسه', '<p>ابعت أول رسالة.</p>'); return; }
        list.innerHTML = rows.map(function (m) {
          var mine = me && m.uid === me;
          var t = m.ts && m.ts.toDate ? m.ts.toDate() : null;
          var hh = t ? ar(String(t.getHours()).padStart(2, '0')) + ':' + ar(String(t.getMinutes()).padStart(2, '0')) : '';
          return '<div class="ch-m' + (mine ? ' me' : '') + '">'
            + (mine ? '' : '<span class="ch-nm">' + esc(m.name || 'طالب') + '</span>')
            + '<div class="ch-b">' + esc(m.text) + '</div>'
            + '<span class="ch-time">' + hh + '</span></div>';
        }).join('');
        list.scrollTop = list.scrollHeight;
      }, function (e) {
        var offline = navigator.onLine === false;
        note(offline ? 'الشات محتاج إنترنت' : 'مش قادر أفتح الشات دلوقتي',
             '<p>' + esc(offline ? 'اتأكد من الاتصال وارجع تاني.' : 'جرّب تحدّث الصفحة.') + '</p>');
      });
  }

  function boot() {
    /* خانة الكتابة بره .wrap — لأن أي transform على .wrap بيكسر position:fixed */
    var ci = document.querySelector('.ch-in');
    if (ci && ci.parentElement !== document.documentElement) document.documentElement.appendChild(ci);
    dock(); paintTabs();
    var tries = 0;
    (function waitFb() {
      if (typeof firebase === 'undefined' || !firebase.firestore) {
        if (++tries > 24) {
          note(navigator.onLine === false ? 'الشات محتاج إنترنت' : 'مش قادر أفتح الشات دلوقتي',
               '<p>' + (navigator.onLine === false ? 'اتأكد من الاتصال وارجع تاني.' : 'جرّب تحدّث الصفحة.') + '</p>');
          return;
        }
        return setTimeout(waitFb, 250);
      }
      start();
    })();

    function start() {
    var auth = firebase.auth ? firebase.auth() : null;
    auth.onAuthStateChanged(function (u) {
      if (!u) {
        if (unsub) { unsub(); unsub = null; }
        me = null; db = null;
        note('سجّل دخولك الأول', '<p>الشات للمسجلين بس — كل واحد بيكتب باسمه.</p><a class="ch-cta" href="start.html">دخول / إنشاء حساب</a>');
        return;
      }
      me = u.uid;
      db = firebase.firestore();
      db.collection('users').doc(me).get().then(function (d) {
        var x = d.data() || {};
        myName = x.name || x.username || (u.email || 'طالب');
      })['catch'](function () { })['then'](function () { listen(); });
    });
    }
  }

  send.onclick = function () {
    if (!db || !me) { note('سجّل دخولك الأول'); return; }
    var t = (input.value || '').trim();
    if (!t) return;
    var payload = {
      uid: me, name: myName, text: t.slice(0, 1000),
      ts: firebase.firestore.FieldValue.serverTimestamp(),
      type: room === 'general' ? 'عام' : 'مادة'
    };
    input.value = '';
    db.collection('chats').doc(room).collection('messages').add(payload).then(function () {
      input.value = '';
    })['catch'](function (e) {
      input.value = t;
      note('الرسالة ما اتبعتتش', '<p>' + esc(e && e.code === 'permission-denied' ? 'القواعد لسه مش منشورة على Firestore.' : 'جرّب تاني.') + '</p>');
    });
  };
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') send.click(); });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 700); });
  else setTimeout(boot, 700);
})();
