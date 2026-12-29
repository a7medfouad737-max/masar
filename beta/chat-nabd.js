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
  var replyTo = null, isAdmin = false, msgs = {}, curPin = null;
  var ADMIN_MAIL = 'ahmedfouad@masar-students.web.app';
  try {
    var _s = JSON.parse(localStorage.getItem('masar.session') || '{}');
    isAdmin = String(_s.email || '').toLowerCase() === ADMIN_MAIL || String(_s.username || '') === 'ahmedfouad';
  } catch (e) { }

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

  function fmt(t) { return t ? ar(String(t.getHours()).padStart(2, '0')) + ':' + ar(String(t.getMinutes()).padStart(2, '0')) : ''; }

  function msgHtml(id, m) {
    var mine = me && m.uid === me;
    var t = m.ts && m.ts.toDate ? m.ts.toDate() : null;
    var del = !!m.deleted;
    var q = '';
    if (m.replyTo && m.replyTo.text) {
      q = '<div class="ch-q"><b>' + esc(m.replyTo.name || 'رسالة') + '</b><span>' + esc(String(m.replyTo.text).slice(0, 90)) + '</span></div>';
    }
    var re = m.reactions || {}, rk = Object.keys(re).filter(function (k) { return re[k] && re[k].length; });
    var reHtml = rk.length ? '<div class="ch-re">' + rk.map(function (k) {
      return '<button type="button" class="ch-rb' + ((re[k] || []).indexOf(me) >= 0 ? ' me' : '') + '" data-react="' + esc(k) + '" data-id="' + id + '">' + esc(k) + ' <bdi dir="ltr">' + ar(re[k].length) + '</bdi></button>';
    }).join('') + '</div>' : '';
    return '<div class="ch-m' + (mine ? ' me' : '') + (del ? ' del' : '') + '" data-id="' + id + '">'
      + (mine || del ? '' : '<span class="ch-nm">' + esc(m.name || 'طالب') + '</span>')
      + (m.pinned ? '<span class="ch-pinb">مثبتة</span>' : '')
      + (q ? '<div class="ch-b">' + q + '<span class="ch-tx">' + esc(del ? 'اتشالت' : m.text) + '</span></div>'
           : '<div class="ch-b"><span class="ch-tx">' + esc(del ? 'اتشالت' : m.text) + '</span></div>')
      + reHtml
      + '<span class="ch-time">' + fmt(t) + '</span></div>';
  }

  function paintPin() {
    var bar = document.getElementById('chPin');
    if (!bar) {
      bar = document.createElement('div'); bar.id = 'chPin'; bar.className = 'ch-pinbar';
      var host = document.getElementById('chList');
      host.parentNode.insertBefore(bar, host);
    }
    if (!curPin) { bar.style.display = 'none'; bar.innerHTML = ''; return; }
    bar.style.display = 'flex';
    bar.innerHTML = '<span class="ch-pindot"></span><b>' + esc(curPin.name || '') + '</b><span class="ch-pintx">' + esc(String(curPin.text || '').slice(0, 70)) + '</span>';
  }

  function listen() {
    if (unsub) { unsub(); unsub = null; }
    if (!db) return;
    note('بجيب الرسايل…');
    unsub = db.collection('chats').doc(room).collection('messages')
      .orderBy('ts', 'desc').limit(80)
      .onSnapshot(function (snap) {
        var rows = [], pin = null, newReply = null;
        var seenKey = 'masar.chat.seen.' + room;
        var seenTs = 0;
        try { seenTs = Number(localStorage.getItem(seenKey) || 0) || 0; } catch (e) { }
        snap.forEach(function (d) {
          var m = d.data() || {}; m._id = d.id; msgs[d.id] = m;
          rows.push(m);
          if (m.pinned && !m.deleted) pin = m;
          var tms = m.ts && m.ts.toMillis ? m.ts.toMillis() : 0;
          if (m.replyTo && m.replyTo.uid === me && tms > seenTs && m.uid !== me) newReply = m;
        });
        rows.reverse();
        curPin = pin; paintPin();
        if (!rows.length) { note('مفيش رسايل لسه', '<p>ابعت أول رسالة.</p>'); return; }
        list.innerHTML = rows.map(function (m) { return msgHtml(m._id, m); }).join('');
        list.scrollTop = list.scrollHeight;
        if (newReply) {
          toast('رد عليك ' + (newReply.name || 'حد') + ': ' + String(newReply.text || '').slice(0, 50));
        }
        try { localStorage.setItem(seenKey, String(Date.now())); } catch (e) { }
      }, function () {
        var offline = navigator.onLine === false;
        note(offline ? 'الشات محتاج إنترنت' : 'مش قادر أفتح الشات دلوقتي',
             '<p>' + esc(offline ? 'اتأكد من الاتصال وارجع تاني.' : 'جرّب تحدّث الصفحة.') + '</p>');
      });
  }

  var toastT = null;
  function toast(txt) {
    var el = document.getElementById('chToast');
    if (!el) { el = document.createElement('div'); el.id = 'chToast'; document.documentElement.appendChild(el); }
    el.textContent = txt; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 3200);
  }

  /* ---------- شيت الإجراءات على الرسالة ---------- */
  function sheet(id) {
    var m = msgs[id]; if (!m) return;
    var old = document.getElementById('chSheet'); if (old) old.remove();
    var mine = me && m.uid === me;
    var box = document.createElement('div');
    box.id = 'chSheet'; box.className = 'ch-sheet';
    box.innerHTML = '<div class="ch-sheet-in">'
      + '<div class="ch-sheet-q">' + esc(String(m.text || '').slice(0, 80)) + '</div>'
      + '<div class="ch-sheet-r">'
      + ['👍', '❤️', '😂'].map(function (e) { return '<button type="button" data-emoji="' + e + '">' + e + '</button>'; }).join('')
      + '</div>'
      + '<button type="button" class="ch-act" data-act="reply">رد على الرسالة</button>'
      + (isAdmin ? '<button type="button" class="ch-act" data-act="pin">' + (m.pinned ? 'شيل التثبيت' : 'ثبّت الرسالة') + '</button>' : '')
      + (mine ? '<button type="button" class="ch-act bad" data-act="del">امسح رسالتك</button>' : '')
      + '<button type="button" class="ch-act ghost" data-act="close">إلغاء</button></div>';
    document.documentElement.appendChild(box);
    requestAnimationFrame(function () { box.classList.add('open'); });
    box.addEventListener('click', function (e) {
      if (e.target === box) { close(); return; }
      var b = e.target.closest('button'); if (!b) return;
      var em = b.getAttribute('data-emoji'), act = b.getAttribute('data-act');
      if (em) { react(id, em); close(); return; }
      if (act === 'reply') { setReply(m); close(); }
      else if (act === 'del') { del(id); close(); }
      else if (act === 'pin') { pinMsg(id, !m.pinned); close(); }
      else if (act === 'close') close();
    });
    function close() { box.classList.remove('open'); setTimeout(function () { box.remove(); }, 180); }
  }

  function react(id, emoji) {
    if (!db || !me) return;
    var m = msgs[id] || {}, cur = (m.reactions && m.reactions[emoji]) || [];
    var add = cur.indexOf(me) < 0;
    var upd = {};
    upd['reactions.' + emoji] = add ? firebase.firestore.FieldValue.arrayUnion(me) : firebase.firestore.FieldValue.arrayRemove(me);
    db.collection('chats').doc(room).collection('messages').doc(id).update(upd)['catch'](function () { toast('مش قادر أسجّل التفاعل دلوقتي'); });
  }

  function del(id) {
    if (!db || !me) return;
    db.collection('chats').doc(room).collection('messages').doc(id).update({ deleted: true })['catch'](function () { toast('مش قادر أمسح الرسالة دلوقتي'); });
  }

  function pinMsg(id, on) {
    if (!db || !isAdmin) return;
    var batch = db.batch();
    if (on && curPin && curPin._id && curPin._id !== id) {
      batch.update(db.collection('chats').doc(room).collection('messages').doc(curPin._id), { pinned: false });
    }
    batch.update(db.collection('chats').doc(room).collection('messages').doc(id), { pinned: !!on });
    batch.commit()['catch'](function () { toast('التثبيت للأدمن بس'); });
  }

  function setReply(m) {
    replyTo = { uid: m.uid, name: m.name || 'طالب', text: String(m.text || '').slice(0, 120) };
    var bar = document.getElementById('chReply');
    if (!bar) {
      bar = document.createElement('div'); bar.id = 'chReply'; bar.className = 'ch-replybar';
      var ci = document.querySelector('.ch-in');
      ci.parentNode.insertBefore(bar, ci);
    }
    bar.style.display = 'flex';
    bar.innerHTML = '<span class="ch-rq">رد على <b>' + esc(replyTo.name) + '</b>: ' + esc(replyTo.text.slice(0, 50)) + '</span><button type="button" id="chReplyX">✕</button>';
    document.getElementById('chReplyX').onclick = clearReply;
    try { input.focus(); } catch (e) { }
  }
  function clearReply() {
    replyTo = null;
    var bar = document.getElementById('chReply'); if (bar) { bar.style.display = 'none'; bar.innerHTML = ''; }
  }

  list.addEventListener('click', function (e) {
    var rb = e.target.closest('.ch-rb');
    if (rb) { react(rb.getAttribute('data-id'), rb.getAttribute('data-react')); return; }
    var mEl = e.target.closest('.ch-m');
    if (mEl) sheet(mEl.getAttribute('data-id'));
  });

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
    if (replyTo) payload.replyTo = replyTo;
    input.value = '';
    db.collection('chats').doc(room).collection('messages').add(payload).then(function () {
      input.value = ''; clearReply();
    })['catch'](function (e) {
      input.value = t;
      note('الرسالة ما اتبعتتش', '<p>' + esc(e && e.code === 'permission-denied' ? 'القواعد لسه مش منشورة على Firestore.' : 'جرّب تاني.') + '</p>');
    });
  };
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') send.click(); });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 700); });
  else setTimeout(boot, 700);
})();
