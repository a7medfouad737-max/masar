/* مسار · «نبض» — الرئيسية الجديدة (موك أب الاتجاه أ بالحرف)
   كل رقم هنا محسوب من ملفات الموقع أو من تقدّم أحمد الحقيقي.
   مفيش أي محتوى مخترع: اللي بياناته مش موجودة بيظهر بحالة «لسه». */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') return;
  if (!document.body || document.body.getAttribute('data-page') !== 'home') return;

  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function store() { try { return JSON.parse(localStorage.getItem('masar.v1') || '{}'); } catch (e) { return {}; } }
  function session() { try { return JSON.parse(localStorage.getItem('masar.session') || 'null') || {}; } catch (e) { return {}; } }

  var ICON = {
    android: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 9h12v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2Z"/><path d="M8 9a4 4 0 0 1 8 0"/><path d="M9 6 8 4M15 6l1-2M4 10v5M20 10v5"/></svg>',
    bell: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#3B3B60" stroke-width="1.8" stroke-linecap="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/></svg>',
    search: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#9A9AB4" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    q: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M9 9a3 3 0 1 1 4.5 2.6c-.9.6-1.5 1.2-1.5 2.4"/><circle cx="12" cy="18" r="1" fill="currentColor" stroke="none"/></svg>',
    f: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="3" y="6" width="13" height="13" rx="3"/><path d="M8 3h10a3 3 0 0 1 3 3v10"/></svg>',
    m: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/></svg>',
    a: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M21 12a8 8 0 1 1-3.2-6.4"/><path d="M21 4v5h-5"/></svg>',
    fire: '<svg width="11" height="11" viewBox="0 0 24 24" fill="#FF7A59"><path d="M12 2s5 5 5 9a5 5 0 0 1-10 0c0-1.6.8-3 1.5-4 .3 1.6 1.5 2.6 2.5 2.6 1.4 0 2-1 2-2.3C13 5.6 12 4 12 2Z"/></svg>',
    home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/></svg>',
    books: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 5h7v15H4zM13 5h7v15h-7z"/></svg>',
    chat: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20 14a3 3 0 0 1-3 3H8l-4 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3Z"/></svg>',
    cup: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M7 4h10v4a5 5 0 0 1-10 0Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-1M7 5H5a2 2 0 0 0 0 4h1M9 17h6M12 13v4M8 21h8"/></svg>',
    me: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>'
  };

  function build() {
    if (document.querySelector('.nh')) return;
    if (typeof FILES === 'undefined' || !FILES.length || typeof SUBJECTS === 'undefined') return;
    var wrap = document.querySelector('.wrap');
    if (!wrap) return;

    var S = store(), sess = session();
    S.done = S.done || {}; S.quiz = S.quiz || {};
    var isFin = function (id) { return typeof window.MASAR_SUBJECT_DONE === 'function' && window.MASAR_SUBJECT_DONE(id); };
    var actFiles = FILES.filter(function (f) { return !isFin(f.subject); });
    var doneIds = Object.keys(S.done).filter(function (id) {
      var f = FILES.filter(function (x) { return x.id === id; })[0];
      return !f || !isFin(f.subject);
    });
    var done = doneIds.length, total = actFiles.length;
    var level = Math.floor(done / 8) + 1;
    var name = (sess.name || sess.displayName || 'أحمد').trim().split(/\s+/)[0];
    var C = (typeof window.MASAR_RECOUNT === 'function' ? window.MASAR_RECOUNT() : window.MASAR_COUNTS) || {};

    /* ---- الهيدر ---- */
    var now = new Date();
    var WD = ['الأحد', 'الاتنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    var MO = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    var dateTxt = WD[now.getDay()] + ' ' + ar(now.getDate()) + ' ' + MO[now.getMonth()] + ' ' + ar(now.getFullYear());
    var timeTxt = now.toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' });

    /* ---- ترتيب المواد حسب أقرب امتحان (نفس الترتيب المستخدم في «مسار النهاردة») ---- */
    var order = SUBJECTS.slice().sort(function (a, b) {
      var ea = (typeof window.MASAR_EXAM_OF === 'function' ? window.MASAR_EXAM_OF(a.id) : null);
      var eb = (typeof window.MASAR_EXAM_OF === 'function' ? window.MASAR_EXAM_OF(b.id) : null);
      var ta = ea ? new Date(ea.start).getTime() : Infinity, tb = eb ? new Date(eb.start).getTime() : Infinity;
      return ta - tb;
    });
    var firstStation = null;
    order.forEach(function (s) {
      if (firstStation || isFin(s.id)) return;
      var f = FILES.filter(function (x) { return x.subject === s.id && !S.done[x.id]; })[0];
      if (f) firstStation = f;
    });

    /* ---- كمّل من هنا: آخر محاضرة فتحتها، وإلا أول محطة في «مسار النهاردة» (نفس المصدر) ---- */
    var lastId = (S.last && FILES.some(function (f) { return f.id === S.last && !S.done[f.id] && !isFin(f.subject); })) ? S.last
      : (firstStation || actFiles.filter(function (f) { return !S.done[f.id]; })[0] || actFiles[0] || FILES[0]).id;
    var lf = FILES.filter(function (f) { return f.id === lastId; })[0];
    var lsub = SUBJECTS.filter(function (s) { return s.id === lf.subject; })[0] || SUBJECTS[0];
    var qz = (S.quiz || {})[lf.id] || null;
    var hpct = qz && qz.best ? Math.round(qz.best) : 0;
    var heroHref = 'lesson.html?subject=' + encodeURIComponent(lf.subject) + '&id=' + encodeURIComponent(lf.id);

    /* ---- أقرب امتحان ---- */
    var chipTxt = '';
    if (typeof window.MASAR_NEXT_EXAM === 'function' && typeof window.MASAR_SPLIT === 'function') {
      var ex = window.MASAR_NEXT_EXAM();
      if (ex) {
        var p = window.MASAR_SPLIT(new Date(ex.start).getTime() - now.getTime());
        if (p) {
          var parts = [];
          if (p.d) parts.push('<bdi dir="ltr">' + ar(p.d) + '</bdi> يوم');
          if (p.h) parts.push('<bdi dir="ltr">' + ar(p.h) + '</bdi> ساعة');
          chipTxt = parts.length ? parts.join(' ') : 'باقي أقل من ساعة';
        }
      }
    }

    /* ---- موادك ---- */
    var _subsOrdered = (typeof window.MASAR_SORT_SUBJECTS === 'function') ? window.MASAR_SORT_SUBJECTS(SUBJECTS) : SUBJECTS;
    var subsHTML = _subsOrdered.filter(function (s) { return !isFin(s.id); }).map(function (s) {
      var fs = FILES.filter(function (f) { return f.subject === s.id && f.part === 'lectures'; });
      if (!fs.length) fs = FILES.filter(function (f) { return f.subject === s.id; });
      var dn = fs.filter(function (f) { return S.done[f.id]; }).length;
      var pct = fs.length ? Math.round(dn / fs.length * 100) : 0;
      var qn = (C.perSubject && C.perSubject[s.id] && C.perSubject[s.id].questions) || 0;
      var exd = '';
      if (typeof window.MASAR_SUBJECT_DONE === 'function' && window.MASAR_SUBJECT_DONE(s.id)) {
        exd = 'خلص';
      } else if (typeof window.MASAR_EXAM_OF_SUBJECT === 'function') {
        var e2 = window.MASAR_EXAM_OF_SUBJECT(s.id);
        if (e2) {
          var dp = String(e2.start).slice(0, 10).split('-');
          exd = 'امتحان ' + ar(+dp[2]) + ' ' + MO[+dp[1] - 1];
        }
      }
      return '<a class="a-sub" href="subject.html?subject=' + encodeURIComponent(s.id) + '">'
        + '<b><span class="a-dot" style="background:' + esc(s.color) + '"></span>' + esc(s.name) + '</b>'
        + '<em class="a-em"><bdi dir="ltr">' + ar(fs.length) + '</bdi> محاضرة' + (qn ? ' · <bdi dir="ltr">' + ar(qn) + '</bdi> سؤال' : '') + '</em>'
        + (exd ? '<span class="a-ex">' + esc(exd) + '</span>' : '')
        + '<div class="a-sbar"><i style="width:' + pct + '%;background:' + esc(s.color) + '"></i></div>'
        + '</a>';
    }).join('');

    /* ---- مسار النهاردة: أقرب ٣ محطات حقيقية (أقرب امتحان الأول، وأول محاضرة لسه ما خلصتهاش) ---- */
    var stations = [];
    order.filter(function (s) { return !isFin(s.id); }).forEach(function (s) {
      if (stations.length >= 3) return;
      var f = FILES.filter(function (x) { return x.subject === s.id && !S.done[x.id]; })[0];
      if (f) stations.push({ f: f, s: s });
    });
    var stationsHTML = stations.map(function (o, i) {
      return '<a class="a-trow" href="lesson.html?subject=' + encodeURIComponent(o.f.subject) + '&id=' + encodeURIComponent(o.f.id) + '">'
        + '<span class="t">' + ar(i + 1) + '</span>'
        + '<span class="bar" style="background:' + esc(o.s.color) + '"></span>'
        + '<span class="tx"><b>' + esc(o.f.title) + '</b><span class="s">' + esc(o.s.name) + ' · ' + ar(o.f.slides) + ' سلايد</span></span>'
        + '<span class="st">ابدأ</span>'
        + '</a>';
    }).join('');
    if (!stations.length) {
      stationsHTML = '<div class="a-trow"><span class="tx"><b>خلصت كل المحاضرات</b><span class="s">مفيش محطة لسه — روح على الكويزات</span></span></div>';
    }


    /* ---- الجديد: آخر ٣ إضافات حقيقية من newdata.js ---- */
    function newBlock() {
      var N = window.MASAR_NEW;
      if (!N || !N.items || !N.items.length) return '';
      var t = new Date(); t.setHours(0, 0, 0, 0);
      function dShort(iso) {
        var d = new Date(iso + 'T00:00:00');
        return ar(d.getDate()) + ' ' + MO[d.getMonth()];
      }
      function rel(iso) {
        var d = new Date(iso + 'T00:00:00');
        var n = Math.round((t - d) / 86400000);
        if (n <= 0) return 'النهاردة';
        if (n === 1) return 'امبارح';
        if (n === 2) return 'من يومين';
        if (n < 11) return 'من ' + ar(n) + ' أيام';
        return 'من ' + ar(n) + ' يوم';
      }
      var rows = N.items.slice(0, 3).map(function (it) {
        var m = [esc(it.sn)];
        if (it.q) m.push('<bdi dir="ltr">' + ar(it.q) + '</bdi> سؤال');
        if (it.c) m.push('<bdi dir="ltr">' + ar(it.c) + '</bdi> كارت');
        if (it.m) m.push('خريطة');
        return '<a class="a-new-row" href="' + esc(it.href) + '">'
          + '<span class="ic2">' + (it.q && !it.c ? '؟' : 'م') + '</span>'
          + '<span class="tx2"><b>' + esc(it.title) + '</b><small>' + m.join(' · ') + '</small></span>'
          + '<span class="d2">' + dShort(it.d) + '</span></a>';
      }).join('');
      return '<div class="a-new"><div class="a-new-h"><b>الجديد</b><a href="new.html">كل الجديد</a></div>'
        + rows
        + '<div class="a-new-h" style="margin-top:10px"><a href="features.html">مزايا مسار — كل اللي الموقع بيعمله</a></div>'
        + '</div>';
    }

    var html = ''
      + '<div class="a-top">'
      +   '<div class="a-hello"><div class="a-date">' + esc(dateTxt) + ' · ' + esc(timeTxt) + '</div><h2>أهلًا يا ' + esc(name) + '</h2></div>'
      +   '<div class="a-actions">'
      +     '<a class="a-ico" href="alerts.html" aria-label="التنبيهات">' + ICON.bell + '</a>'
      +     '<a class="a-ava" href="account.html" aria-label="المستوى ' + ar(level) + '">' + ar(level) + '</a>'
      +   '</div>'
      + '</div>'

      + '<div class="a-search">' + ICON.search
      +   '<input id="nhq" type="search" placeholder="دوّر على محاضرة أو مادة…" autocomplete="off">'
      +   '<kbd>بحث</kbd><div class="a-res" id="nhres"></div>'
      + '</div>'

      + '<div class="a-hero">'
      +   '<div class="a-hero-top"><span class="a-chip">كمّل من هنا</span><span class="a-hero-time">' + esc(lsub.code || lsub.name) + '</span></div>'
      +   '<h3>' + esc(lsub.name) + '</h3>'
      +   '<p>' + esc(lf.title) + '</p>'
      +   '<div class="a-bar"><i style="width:' + hpct + '%"></i></div>'
      +   '<div class="a-hero-foot"><span>' + (hpct ? ar(hpct) + '٪ في كويز المحاضرة' : 'لسه ما عملتش كويز المحاضرة دي') + '</span>'
      +   '<a class="a-cta" href="' + heroHref + '">افتح المحاضرة</a></div>'
      + '</div>'

      + '<div class="a-app" id="aApp" hidden>'
      +   '<span class="a-app-ic">' + ICON.android + '</span>'
      +   '<span class="a-app-tx"><b>حمّل تطبيق مسار</b><span>نفس حسابك ومحتواك</span></span>'
      +   '<a class="a-app-go" id="aAppGo" href="#" rel="noopener">تحميل</a>'
      + '</div>'
      + '<div class="a-level">'
      +   '<div class="a-lv-left"><div class="a-lv-num">' + ar(level) + '</div>'
      +   '<div><b>المستوى ' + ar(level) + '</b><span><bdi dir="ltr">' + ar(done) + '</bdi> من <bdi dir="ltr">' + ar(total) + '</bdi> ملف للفصل الدراسي</span></div></div>'
      +   '<div class="a-pills">' + (chipTxt ? '<div class="a-pill">' + ICON.fire + chipTxt + '</div>' : '') + '</div>'
      + '</div>'

      + '<div class="a-h"><b>روح على طول</b><a href="catalog.html">كل الأدوات</a></div>'
      + '<div class="a-grid">'
      +   '<a class="a-tile" href="exam.html"><div class="ic i-q">' + ICON.q + '</div><b>بنك الأسئلة</b><span>' + '<bdi dir="ltr">' + ar(C.questions || 0) + '</bdi> سؤال</span></a>'
      +   '<a class="a-tile" href="flashcards.html"><div class="ic i-f">' + ICON.f + '</div><b>فلاش كاردز</b><span>' + '<bdi dir="ltr">' + ar(C.cards || 0) + '</bdi> كارت</span></a>'
      +   '<a class="a-tile" href="mindmap.html"><div class="ic i-m">' + ICON.m + '</div><b>خرائط ذهنية</b><span>' + '<bdi dir="ltr">' + ar(C.maps || 0) + '</bdi> خريطة</span></a>'
      +   '<a class="a-tile" href="explain.html" id="nhask"><div class="ic i-a">' + ICON.a + '</div><b>اسأل مسار</b><span>مساعد المنهج</span></a>'
      + '</div>'

      + newBlock()
      + '<div class="a-h"><b>موادك</b><span>' + '<bdi dir="ltr">' + ar(SUBJECTS.length) + '</bdi> مواد</span></div>'
      + '<div class="a-subs">' + subsHTML + '</div>'

      + '<div class="a-h"><b>مسار النهاردة</b><span>' + ar(stations.length) + ' محطات</span></div>'
      + '<div class="a-today">' + stationsHTML + '</div>'

      + '<div class="a-h"><b>ترتيب الأسبوع</b><span>الترتيب الكامل</span></div>'
      + '<a class="a-board" id="nhBoard" href="leaderboard.html">'
      +   '<div class="eic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M7 4h10v4a5 5 0 0 1-10 0Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-1M7 5H5a2 2 0 0 0 0 4h1M9 17h6M12 13v4M8 21h8"/></svg></div>'
      +   '<b id="nhBoardT">شوف ترتيب المتصدرين</b>'
      +   '<span id="nhBoardS">مين الأول في مسار الأسبوع ده؟</span>'
      + '</a>';

    var hdr = document.querySelector('#chrome .hdr');
    if (hdr) hdr.style.display = 'none';
    var oldDock = document.getElementById('dock');
    if (oldDock) oldDock.style.display = 'none';

    var host = document.createElement('div');
    host.className = 'nh';
    host.innerHTML = html;
    wrap.insertBefore(host, wrap.firstChild);

    /* بحث حقيقي على المحاضرات والمواد */
    var inp = document.getElementById('nhq'), res = document.getElementById('nhres');
    if (inp && res) {
      inp.addEventListener('input', function () {
        var v = inp.value.trim().toLowerCase();
        if (v.length < 2) { res.classList.remove('open'); res.innerHTML = ''; return; }
        var hits = FILES.filter(function (f) {
          var s = SUBJECTS.filter(function (x) { return x.id === f.subject; })[0] || {};
          return (f.title || '').toLowerCase().indexOf(v) > -1
            || (s.name || '').toLowerCase().indexOf(v) > -1
            || (f.detail || '').toLowerCase().indexOf(v) > -1;
        }).slice(0, 6);
        res.innerHTML = hits.length ? hits.map(function (f) {
          var s = SUBJECTS.filter(function (x) { return x.id === f.subject; })[0] || {};
          return '<a href="lesson.html?subject=' + encodeURIComponent(f.subject) + '&id=' + encodeURIComponent(f.id) + '">'
            + esc(f.title) + '<em>' + esc(s.name) + '</em></a>';
        }).join('') : '<div class="empty">مفيش نتيجة بالاسم ده</div>';
        res.classList.add('open');
      });
    }

    var ask = document.getElementById('nhask');
    if (ask) ask.onclick = function (e) {
      if (window.MASAR_ASK && window.MASAR_ASK.open) { e.preventDefault(); window.MASAR_ASK.open(); }
    };

    buildDock();
  }

  /* البار السفلي: ٥ أيقونات زي الموك أب */
  function buildDock() {
    if (document.getElementById('nh-dock')) return;
    var d = document.createElement('nav');
    d.id = 'nh-dock';
    d.innerHTML = ''
      + '<a class="on" href="index.html">' + ICON.home + 'الرئيسية</a>'
      + '<a href="catalog.html">' + ICON.books + 'المواد</a>'
      + '<a href="chat.html">' + ICON.chat + 'الشات</a>'
      + '<a href="competitions.html">' + ICON.cup + 'مسابقات</a>'
      + '<a href="account.html">' + ICON.me + 'حسابي</a>';
    document.documentElement.appendChild(d);
    var note = document.createElement('div');
    note.id = 'nh-note';
    document.documentElement.appendChild(note);
    d.addEventListener('click', function (e) {
      var b = e.target.closest('[data-soon]');
      if (!b) return;
      note.textContent = b.getAttribute('data-soon') + ' لسه مش جاهزة — هتتفتح في مرحلة جاية';
      note.classList.add('show');
      setTimeout(function () { note.classList.remove('show'); }, 2200);
    });
  }

  var APK = 'https://github.com/a7medfouad737-max/masar-app/releases/latest/download/masar-latest.apk';
  function appCard() {
    var box = document.getElementById('aApp');
    if (!box) return;
    fetch(APK, { method: 'HEAD' }).then(function (r) {
      if (r && r.ok) {
        box.hidden = false;
        var go = document.getElementById('aAppGo');
        if (go) { go.href = APK; go.textContent = 'تحميل'; }
      } else {
        box.hidden = false;
        box.classList.add('soon');
        var g2 = document.getElementById('aAppGo');
        if (g2) { g2.removeAttribute('href'); g2.textContent = 'قريبًا'; g2.setAttribute('aria-disabled', 'true'); }
      }
    })['catch'](function () {
      box.hidden = false; box.classList.add('soon');
      var g3 = document.getElementById('aAppGo');
      if (g3) { g3.removeAttribute('href'); g3.textContent = 'قريبًا'; }
    });
  }

  function fillBoard() {
    var t = document.getElementById('nhBoardT'), sub = document.getElementById('nhBoardS');
    if (!t || typeof firebase === 'undefined' || !firebase.firestore) return;
    var db;
    try { db = firebase.firestore(); } catch (e) { return; }
    db.collection('board').orderBy('points', 'desc').limit(3).get().then(function (snap) {
      var rows = [];
      snap.forEach(function (d) { var u = d.data() || {}; if (u.points) rows.push(u.name || 'طالب'); });
      if (!rows.length) return;
      t.textContent = rows.join(' · ');
      sub.textContent = 'المتصدرين الأسبوع ده — اضغط للترتيب الكامل';
    })['catch'](function () { });
  }

  function boot() {
    build();
    setTimeout(appCard, 1200);
    setTimeout(fillBoard, 2600);
    var tries = 0;
    var t = setInterval(function () {
      if (document.querySelector('.nh') || ++tries > 12) clearInterval(t);
      else build();
    }, 250);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else setTimeout(boot, 60);
})();
