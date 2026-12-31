/* مسار · «نبض» — المسابقات: تحدي أسبوعي حقيقي من نشاط الأسبوع في Firestore */
(function () {

/* عبارة العدد كاملة بالعربي: ١ و٢ من غير رقم، ٣–١٠ جمع، ١١+ مفرد */
function masarCount(n, one, two, few, many, fmt) {
  fmt = fmt || function (x) { return String(x); };
  n = Math.abs(Number(n) || 0);
  var m = n % 100;
  if (n === 1) return one;
  if (n === 2) return two;
  if (m >= 3 && m <= 10) return fmt(n) + ' ' + few;
  return fmt(n) + ' ' + many;
}

  'use strict';
  if (window.MASAR_LOOK === 'paper') return;
  var AR = '0123456789';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  var host = document.getElementById('lbHost');

  function dock() {
    if (document.getElementById('nh-dock')) return;
    var d = document.createElement('nav');
    d.id = 'nh-dock';
    d.innerHTML = '<a href="index.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/></svg>الرئيسية</a>'
      + '<a href="catalog.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 5h7v15H4zM13 5h7v15h-7z"/></svg>المواد</a>'
      + '<a href="chat.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20 14a3 3 0 0 1-3 3H8l-4 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3Z"/></svg>الشات</a>'
      + '<a class="on" href="competitions.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M7 4h10v4a5 5 0 0 1-10 0Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-1M7 5H5a2 2 0 0 0 0 4h1M9 17h6M12 13v4M8 21h8"/></svg>مسابقات</a>'
      + '<a href="account.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>حسابي</a>';
    document.documentElement.appendChild(d);
  }

  function j(s) { try { return JSON.parse(s || '{}'); } catch (e) { return {}; } }
  function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function weekStart() {
    var d = new Date(); d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - ((d.getDay() + 1) % 7)); /* السبت بداية الأسبوع */
    return d;
  }
  var MON = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function dm(d) { return ar(d.getDate()) + ' ' + MON[d.getMonth()]; }

  var WS = weekStart();
  var WE = new Date(WS.getTime()); WE.setDate(WE.getDate() + 6);
  var WKEY = ymd(WS);
  var WI = Math.floor(WS.getTime() / 604800000);
  var THEMES = [
    { t: 'مين يخلص أكتر محاضرات الأسبوع ده', k: 'lec', u: 'محاضرة', h: 'كل محاضرة بتعلّمها «خلصتها» بتتحسب هنا مرة واحدة.' },
    { t: 'مين يجيب أعلى متوسط في كويزات الأسبوع ده', k: 'quiz', u: '٪', h: 'متوسط أفضل نسبة كويز لكل محاضرة جرّبتها الأسبوع ده.' },
    { t: 'مين يذاكر أكتر أيام الأسبوع ده', k: 'days', u: 'يوم', h: 'كل يوم بتفتح فيه مسار وتذاكر فيه بيتحسب يوم.' }
  ];
  var TH = THEMES[WI % 3];

  /* أرقام الأسبوع من progress: محاضرات الأسبوع + أفضل كويز + أيام المذاكرة */
  function weekOf(prog) {
    var v1 = j(prog['masar.v1']);
    var w = (v1.wk || {})[WKEY] || {};
    var lec = w.d ? Object.keys(w.d).length : 0;
    var q = w.q || {}, sum = 0, n = 0;
    Object.keys(q).forEach(function (k) { if (q[k] > 0) { sum += q[k]; n++; } });
    var days = 0;
    (v1.visits || []).forEach(function (d) { if (d >= WKEY && d <= ymd(WE)) days++; });
    return { lec: lec, quiz: n ? Math.round(sum / n) : 0, qn: n, days: days, pts: lec * 10 + Math.round(sum / 10) + days * 2 };
  }

  function countdown() {
    var end = new Date(WS.getTime()); end.setDate(end.getDate() + 7);
    var ms = end - new Date();
    if (ms < 0) ms = 0;
    var d = Math.floor(ms / 86400000), h = Math.floor(ms % 86400000 / 3600000), m = Math.floor(ms % 3600000 / 60000);
    return { d: d, h: h, m: m };
  }

  function hero(count, mine, rank) {
    var cd = countdown();
    return '<div class="cp-hero"><div class="cp-k">تحدي الأسبوع</div>'
      + '<div class="cp-goal">' + esc(TH.t) + '</div>'
      + '<div class="cp-week">من السبت ' + dm(WS) + ' لـ الجمعة ' + dm(WE) + '</div>'
      + '<div class="cp-clock"><em>فاضل على آخر الأسبوع</em>'
      + '<span><bdi dir="ltr">' + ar(cd.d) + '</bdi><i>يوم</i></span>'
      + '<span><bdi dir="ltr">' + ar(cd.h) + '</bdi><i>ساعة</i></span>'
      + '<span><bdi dir="ltr">' + ar(cd.m) + '</bdi><i>دقيقة</i></span>'
      + '</div>'
      + '<div class="cp-stat">' + (count ? '<bdi dir="ltr">' + ar(count) + '</bdi><span>داخل التحدي</span>' : '<span>التحدي لسه فاضي</span>') + '</div>'
      + (mine && rank ? '<div class="cp-me"><span>مركزك</span><b><bdi dir="ltr">' + ar(rank) + '</bdi></b><span>·</span>'
        + '<b><bdi dir="ltr">' + ar(mine[TH.k]) + '</bdi></b><span>' + TH.u + '</span></div>' : '')
      + '</div>';
  }

  function note() {
    return '<p class="cp-note">الترتيب بيتحسب من نشاط الأسبوع ده بس — ' + esc(TH.h) + ' الأرقام من تقدّم الطلاب على الموقع، والأسبوع بيبدأ من جديد كل سبت.</p>';
  }

  function gate(msg, cta) {
    host.innerHTML = hero(0, null, 0)
      + '<div class="cp-empty"><b>' + msg + '</b>' + (cta || '') + '</div>' + note();
  }

  function boot() {
    dock();
    /* auth.js بيحمّل SDK فايربيز بعد ما الصفحة تفتح، فالصفحة ممكن تسبقه.
       بدل ما نطلع «محتاج إنترنت» على طول، بنستنى الـSDK لحد ١٢ ثانية. */
    if (typeof firebase === 'undefined' || !firebase.firestore) {
      if (boot._w) return;
      var tries = 0;
      boot._w = setInterval(function () {
        if (typeof firebase !== 'undefined' && firebase.firestore) { clearInterval(boot._w); boot._w = 0; boot(); }
        else if (++tries > 24) { clearInterval(boot._w); boot._w = 0; gate('التحدي محتاج إنترنت'); }
      }, 500);
      return;
    }
    var auth = firebase.auth ? firebase.auth() : null;

    /* بنستنى أول حالة تسجيل دخول قبل أي قراءة:
       قاعدة board بتسمح بالقراءة للمسجّلين بس، فقراءة قبل ما الجلسة ترجع = permission-denied
       وكانت بتطلع رسالة «اتأكد من النت» وهي مش مشكلة نت. */
    var started = false;
    function start(uid) {
      if (started) return;
      started = true;
      run(uid || null);
    }
    if (auth && typeof auth.onAuthStateChanged === 'function') {
      var off = null;
      try { off = auth.onAuthStateChanged(function (u) { if (off) { try { off(); } catch (e) { } off = null; } start(u ? u.uid : null); }); } catch (e) { }
      /* لو الحالة ما وصلتش في ٤ ثواني، بنكمّل باللي عندنا بدل ما الصفحة تفضل فاضية */
      setTimeout(function () { start(auth.currentUser ? auth.currentUser.uid : null); }, 4000);
    } else {
      start(auth && auth.currentUser ? auth.currentUser.uid : null);
    }
  }

  function run(me) {
    var db;
    try { db = firebase.firestore(); } catch (e) { gate('التحدي محتاج إنترنت'); return; }

    /* مش داخل بحساب: مفيش قراءة أصلاً — بنقوله يسجّل دخول بدل رسالة نت كدّابة */
    if (!me) {
      host.innerHTML = hero(0, null, 0)
        + '<div class="cp-join"><b>سجّل دخولك عشان تدخل التحدي</b>'
        + '<p>الترتيب بيتحسب من نشاطك انت على الموقع، فمحتاج حسابك الأول.</p>'
        + '<a class="cp-btn" href="index.html#login">سجّل دخولك</a></div>' + note();
      return;
    }

    function loadRows() {
      /* بنقرا من board؛ ولو القواعد لسه مش منشورة بنرجع لـusers مؤقتًا */
      return db.collection('board').limit(300).get().then(function (snap) {
        var rows = [];
        snap.forEach(function (d) {
          var u = d.data() || {};
          if ((u.pub || {}).hide === true) return;
          if (u.weekKey !== WKEY) return;
          var w = { lec: u.weekLec || 0, quiz: u.weekQuiz || 0, qn: u.weekQuizN || (u.weekQuiz ? 1 : 0), days: u.weekDays || 0, pts: u.points || 0 };
          if (!w[TH.k] && !w.pts) return;
          rows.push({ uid: d.id, name: u.name || 'طالب', w: w });
        });
        return rows;
      })['catch'](function (err) {
        var code = (err && (err.code || err.message)) || '';
        if (/permission|insufficient/i.test(code)) return [];
        return db.collection('users').limit(200).get().then(function (snap) {
          var rows = [];
          snap.forEach(function (d) {
            var u = d.data() || {};
            var w = weekOf(u.progress || {});
            if (!w[TH.k] && !w.pts) return;
            rows.push({ uid: d.id, name: u.name || u.username || 'طالب', w: w });
          });
          return rows;
        });
      });
    }

    loadRows().then(function (rows) {
      rows.sort(function (a, b) { return b.w[TH.k] - a.w[TH.k] || b.w.pts - a.w.pts; });
      var mine = null, rank = 0;
      rows.forEach(function (r, i) { if (r.uid === me) { mine = r.w; rank = i + 1; } });

      if (!rows.length) {
        gate('لسه محدش دخل التحدي — كن أول واحد',
          '<p>علّم محاضرة إنك خلصتها أو اعمل كويز، وهتلاقي اسمك في التحدي على طول.</p>'
          + '<a class="cp-btn" href="catalog.html">ابدأ من المواد</a>');
        return;
      }

      var list = rows.slice(0, 50).map(function (r, i) {
        var rk = i + 1, cls = rk === 1 ? 'g' : rk === 2 ? 's' : rk === 3 ? 'b' : '';
        return '<div class="cp-row' + (r.uid === me ? ' me' : '') + '">'
          + '<span class="cp-r ' + cls + '">' + ar(rk) + '</span>'
          + '<span class="cp-n">' + esc(r.name) + '<small>' + masarCount(r.w.lec || 0, 'محاضرة واحدة', 'محاضرتين', 'محاضرات', 'محاضرة', ar) + ' · ' + masarCount(r.w.qn || 0, 'كويز واحد', 'كويزين', 'كويزات', 'كويز', ar) + ' · ' + masarCount(r.w.days || 0, 'يوم واحد', 'يومين', 'أيام', 'يوم', ar) + '</small>'
          + '<span class="cp-v"><bdi dir="ltr">' + ar(r.w[TH.k]) + '</bdi><i>' + TH.u + '</i></span></div>';
      }).join('');

      var meCard = '';
      if (!me) {
        meCard = '<div class="cp-join"><b>مش داخل التحدي</b><p>سجّل دخولك عشان تتسجل في تحدي الأسبوع وتشوف مركزك.</p>'
          + '<a class="cp-btn" href="index.html#login">سجّل دخولك</a></div>';
      } else if (mine && rank) {
        meCard = '<div class="cp-join mine"><b>مركزك في التحدي</b><p><bdi dir="ltr">' + ar(mine[TH.k]) + '</bdi> ' + TH.u
          + ' · ' + ar(mine.pts) + ' نقطة الأسبوع</p></div>';
      } else {
        meCard = '<div class="cp-join"><b>لسه ملكش نشاط الأسبوع ده</b><p>خلّص محاضرة واحدة وهتظهر في الترتيب.</p>'
          + '<a class="cp-btn" href="catalog.html">افتح المواد</a></div>';
      }

      host.innerHTML = hero(rows.length, mine, rank)
        + meCard
        + '<div class="cp-list-h">الترتيب — الأسبوع ده</div>'
        + '<div class="cp-list">' + list + '</div>' + note();
    })['catch'](function (err) {
      var code = (err && (err.code || err.message)) || '';
      if (/permission|insufficient/i.test(code)) {
        gate('محتاج تسجيل دخول', '<p>سجّل دخولك بحسابك عشان تشوف ترتيب التحدي.</p><a class="cp-btn" href="index.html#login">سجّل دخولك</a>');
      } else {
        gate('مش قادر أجيب التحدي', '<p>اتأكد من النت وارجع تاني.</p>');
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 700); });
  else setTimeout(boot, 700);
})();
