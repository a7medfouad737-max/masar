/* ==========================================================================
   مسار v3 — حرم جامعي حي: هوية وتنظيم جديدان بالكامل فوق نفس المحتوى والمنطق.
   - شلّ تطبيق واحد (شريط جانبي / علوي / سفلي) بدل الكروم المكرر القديم.
   - الرئيسية لوحة مذاكرة يومية بأولوية واضحة + «مراجعة النهاردة».
   - لا يلمس ملفات البيانات ولا منطق الحساب/Firebase.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------- أدوات صغيرة ---------------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var ARD = '0123456789';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }
  function store() { try { return JSON.parse(localStorage.getItem('masar.v1') || '{}'); } catch (e) { return {}; } }
  function saveStore(s) { try { localStorage.setItem('masar.v1', JSON.stringify(s)); } catch (e) {} }
  function isGuest() {
    try {
      if (localStorage.getItem('masar.session')) return false;
      return localStorage.getItem('masar.guest') === '1';
    } catch (e) { return false; }
  }
  /* مصدر واحد لعدّاد الأيام المتبقية في الموقع كله.
     Math.ceil على الأيام التقويمية: النهاردة = 0، والعربية ما تقلّلش الوقت المتبقي. */
  if (!window.masarDaysLeft) window.masarDaysLeft = function (dateStr) {
    var d = new Date(dateStr);
    if (!dateStr || isNaN(d.getTime())) return 0;
    var a = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    var n = new Date();
    var b = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
    return Math.ceil((a - b) / 86400000);
  };

  var SV = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  function ic(p) { return '<svg ' + SV + '>' + p + '</svg>'; }
  /* نفس تعريف الأدمن اللي في nabd-chrome.js — عشان رابط «الطلاب» يفضل ظاهر */
  function isAdmin() {
    try {
      var ss = JSON.parse(localStorage.getItem('masar.session') || 'null') || {};
      return String(ss.username || '').toLowerCase() === 'ahmedfouad'
        || String(ss.email || '').toLowerCase() === 'ahmedfouad@masar-students.web.app';
    } catch (e) { return false; }
  }

  /* مصدر واحد لعدّ المحاضرات المكتملة: المحاضرات بس، مش السكاشن ولا ملفات الأسئلة.
     بيرجع العدد الخام لو بيانات المنهج مش محمّلة في الصفحة. */
  var _lecMap = null;
  function lecMap() {
    if (_lecMap === null) {
      _lecMap = {};
      try {
        (window.FILES || []).forEach(function (f) { if (f.part === 'lectures') _lecMap[f.id] = 1; });
      } catch (e) {}
      if (!Object.keys(_lecMap).length) _lecMap = false;
    }
    return _lecMap;
  }
  if (!window.masarIsLecture) window.masarIsLecture = function (id) {
    var m = lecMap();
    return m === false ? true : !!m[id];
  };
  if (!window.masarLecturesDone) window.masarLecturesDone = function (doneObj) {
    var keys = doneObj ? Object.keys(doneObj) : [];
    if (!keys.length) return 0;
    var m = lecMap();
    if (m === false) return keys.length;
    return keys.filter(function (k) { return m[k]; }).length;
  };
  var ICON = {
    home: ic('<path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M9.5 21v-6h5v6"/>'),
    book: ic('<path d="M5 4h13a1 1 0 0 1 1 1v15H6a2 2 0 0 1-2-2Z"/><path d="M4 18a2 2 0 0 1 2-2h13"/>'),
    chart: ic('<path d="M4 20h16"/><path d="M7 20v-6M12 20V6M17 20v-10"/>'),
    chat: ic('<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z"/>'),
    trophy: ic('<path d="M7 4h10v4a5 5 0 0 1-10 0Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-1M7 5H5a2 2 0 0 0 0 4h1M9.5 17h5M12 13v4M8 21h8"/>'),
    podium: ic('<path d="M8 21h8M12 17v4M6 3h12v5a6 6 0 0 1-12 0Z"/>'),
    spark: ic('<path d="M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15.5l-1.8-4.7L5.5 9l4.7-1.3Z"/>'),
    map: ic('<path d="M4 6.5 9 4l6 2.5L20 4v13.5L15 20l-6-2.5L4 20Z"/><path d="M9 4v13.5M15 6.5V20"/>'),
    audio: ic('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13" width="4" height="6" rx="2"/><rect x="17.5" y="13" width="4" height="6" rx="2"/>'),
    ask: ic('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5A2.5 2.5 0 1 1 12 12.5V14"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>'),
    star: ic('<path d="M12 3l2.6 6.3 6.4.5-4.9 4.2 1.5 6.2L12 16.9l-6.4 3.3 1.5-6.2L3 9.8l6.4-.5Z"/>'),
    bell: ic('<path d="M18 15V10a6 6 0 1 0-12 0v5l-1.5 2.5h15Z"/><path d="M10 20a2 2 0 0 0 4 0"/>'),
    user: ic('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    route: ic('<circle cx="5" cy="19" r="2.4"/><circle cx="19" cy="5" r="2.4"/><path d="M7 19h7a4 4 0 0 0 0-8H9a4 4 0 0 1 0-8" stroke-dasharray="3.2 3.2"/>')
  };
  var LOGO = '<span class="v2-logo v3-logo" aria-hidden="true">'
    + '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="v3g" x1="4" y1="44" x2="44" y2="4"><stop stop-color="#7C3AED"/><stop offset=".52" stop-color="#F43F5E"/><stop offset="1" stop-color="#F59E0B"/></linearGradient></defs>'
    + '<path d="M8 42V24a16 16 0 0 1 32 0v18" stroke="url(#v3g)" stroke-width="5" stroke-linecap="round"/>'
    + '<circle cx="24" cy="27" r="7.5" fill="#14B8A6"/><path d="M36.5 7.5l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3Z" fill="#F59E0B"/></svg></span>';

  /* ألوان ثابتة لكل مادة (هوية واحدة عبر المنصة) */
  var SUBJ_COLOR = {
    mechanics: '#F43F5E', math: '#7C3AED', infection: '#059669', physics: '#0284C7',
    anatomy: '#DB2777', chem: '#EA580C', quality: '#CA8A04', rights: '#16A34A'
  };
  function subjColor(id) { return SUBJ_COLOR[id] || '#2F3BA8'; }

  /* ---------------- إخفاء الكروم القديم المكرر ---------------- */
  function killOldChrome() {
    ['nbc-bar', 'nbcFab', 'nbcDrawer', 'nbcScrim', 'nbcFabPaper', 'nh-dock'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.style.setProperty('display', 'none', 'important');
    });
  }

  /* ---------------- شلّ التطبيق ---------------- */
  var NAV = [
    ['مذاكرتك', [
      ['index.html', 'الرئيسية', ICON.home],
      ['catalog.html', 'المواد', ICON.book],
      ['progress.html', 'النشاط والتقدم', ICON.chart],
      ['explain.html', 'اسأل مسار', ICON.ask]
    ]],
    ['المجتمع', [
      ['chat.html', 'الشات', ICON.chat],
      ['competitions.html', 'مسابقات', ICON.trophy],
      ['leaderboard.html', 'المتصدرين', ICON.podium]
    ]],
    ['المكتبة', [
      ['mind-map.html', 'الخرايط الذهنية', ICON.map],
      ['summaries.html', 'الملخصات الصوتية', ICON.audio],
      ['new.html', 'الجديد', ICON.spark],
      ['features.html', 'المزايا', ICON.star]
    ]],
    ['حسابك', [
      ['alerts.html', 'الإشعارات', ICON.bell],
      ['account.html', 'حسابي', ICON.user]
    ]]
  ];
  var TITLES = {
    home: 'الرئيسية', catalog: 'المواد', subject: 'المادة', lesson: 'المحاضرة',
    progress: 'النشاط والتقدم', chat: 'الشات', comp: 'مسابقات', board: 'المتصدرين',
    account: 'حسابي', features: 'المزايا', 'mind-map': 'الخرايط الذهنية', mmap: 'الخرايط الذهنية',
    summaries: 'الملخصات الصوتية', alerts: 'الإشعارات', explain: 'اسأل مسار',
    new: 'الجديد', about: 'عن الموقع', quiz: 'الكويز', flashcards: 'فلاش كارد',
    due: 'مراجعة النهاردة', mist: 'دفتر الأخطاء', exams: 'جدول الامتحانات'
  };

  function buildShell() {
    if (!document.body || $('.v2-side')) return;
    var here = (location.pathname.split('/').pop() || 'index.html');
    var page = document.body.getAttribute('data-page') || '';

    var side = document.createElement('aside');
    side.className = 'v2-side';
    side.setAttribute('aria-label', 'التنقل الرئيسي');
    side.innerHTML = '<a class="v2-brand" href="index.html">' + LOGO
      + '<span class="v2-brand-tx"><b>مسار</b><span>حرمك الجامعي الحي</span></span></a>'
      + NAV.map(function (g) {
          return '<div class="v2-nav-g"><span class="v2-nav-h">' + g[0] + '</span>'
            + g[1].map(function (x) {
                var on = x[0] === here || (here === '' && x[0] === 'index.html');
                return '<a href="' + x[0] + '"' + (on ? ' class="on" aria-current="page"' : '') + '>'
                  + x[2] + '<span>' + x[1] + '</span></a>';
              }).join('') + '</div>';
        }).join('')
      + '<div class="v2-side-foot">' + ICON.route
      + '<span>طاقة الحرم، لحد باب الامتحان.</span></div>';
    document.documentElement.appendChild(side);

    var top = document.createElement('header');
    top.className = 'v2-top';
    top.innerHTML = '<a class="v2-top-brand" href="index.html">' + LOGO + '<b>مسار</b></a>'
      + '<span class="v2-top-title">' + esc(TITLES[page] || 'مسار') + '</span>'
      + (isAdmin() ? '<a class="v2-top-ico" href="who.html" aria-label="الطلاب" title="الطلاب اللي سجلوا">'
          + ic('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/><path d="M18 4l1 1M20 7l1 1"/>') + '</a>' : '')
      + '<a class="v2-top-ico" href="alerts.html" aria-label="الإشعارات">' + ICON.bell + '</a>'
      + '<a class="v2-top-ico" href="account.html" aria-label="حسابي">' + ICON.user + '</a>';
    document.body.insertBefore(top, document.body.firstChild);

    var dockItems = [
      ['index.html', 'الرئيسية', ICON.home], ['catalog.html', 'المواد', ICON.book],
      ['progress.html', 'التقدم', ICON.chart], ['chat.html', 'الشات', ICON.chat],
      ['account.html', 'حسابي', ICON.user]
    ];
    var dock = document.createElement('nav');
    dock.className = 'v2-dock';
    dock.setAttribute('aria-label', 'التنقل الرئيسي');
    dock.innerHTML = dockItems.map(function (x) {
      var on = x[0] === here;
      return '<a href="' + x[0] + '"' + (on ? ' class="on" aria-current="page"' : '') + '>'
        + x[2] + '<span>' + x[1] + '</span></a>';
    }).join('');
    document.documentElement.appendChild(dock);
    document.body.classList.add('v2-shell'); document.body.classList.add('v3-shell');
    buildDrawerToggle(side);
  }

  /* زرار ٣ شرط عايم فوق يمين + درج القائمة على الموبايل.
     القائمة نفسها (.v2-side) هي اللي بتتحرك — مش نسخة تانية، عشان تفضل مصدر واحد. */
  function buildDrawerToggle(side) {
    if (!side || document.getElementById('mdrBtn')) return;
    var btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'mdrBtn'; btn.className = 'mdr-btn';
    btn.setAttribute('aria-label', 'القائمة'); btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span></span><span></span><span></span>';
    var scrim = document.createElement('div');
    scrim.className = 'mdr-scrim'; scrim.id = 'mdrScrim';
    document.body.appendChild(btn); document.body.appendChild(scrim);
    function open() {
      side.classList.add('open'); scrim.classList.add('on');
      btn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('mdr-lock');
    }
    function close() {
      side.classList.remove('open'); scrim.classList.remove('on');
      btn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('mdr-lock');
    }
    btn.addEventListener('click', function () {
      if (side.classList.contains('open')) close(); else open();
    });
    scrim.addEventListener('click', close);
    side.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a') : null;
      if (a) close();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* ---------------- ألوان المواد على البطاقات ---------------- */
  function paintSubjects() {
    $$('a[href*="subject.html?subject="]').forEach(function (a) {
      var m = /subject=([a-z]+)/.exec(a.getAttribute('href') || '');
      if (m) a.style.setProperty('--sc', subjColor(m[1]));
    });
    var sid = document.body && document.body.getAttribute('data-subject');
    if (sid) document.body.style.setProperty('--sc', subjColor(sid));
  }

  /* ======================================================================
     مراجعة النهاردة — قائمة أسئلة من بنك المحاضرات
     الأولوية: أخطاء سابقة (الأقدم/الأكثر تكرارًا أولًا) ← محاضرات
     مستحقة/قديمة الفتح ← أسئلة جديدة من أقرب امتحان.
     ====================================================================== */
  function reviewPool() {
    if (typeof LESSONS === 'undefined' || typeof FILES === 'undefined') return null;
    var S = store();
    var mist = S.mist || {}, opened = S.opened || {}, rev = S.rev || {};
    var now = Date.now(), DAY = 864e5;
    var fileById = {};
    FILES.forEach(function (f) { fileById[f.id] = f; });
    var subjById = {};
    if (typeof SUBJECTS !== 'undefined') SUBJECTS.forEach(function (s) { subjById[s.id] = s; });

    function item(id, qi, why, score) {
      var L = LESSONS[id], f = fileById[id];
      if (!L || !f || !L.quiz || !L.quiz[qi]) return null;
      return { id: id, qi: qi, q: L.quiz[qi], file: f, subj: subjById[f.subject], why: why, score: score };
    }

    var out = [], seen = {};
    function push(it) {
      if (!it) return;
      var k = it.id + '#' + it.qi;
      if (seen[k]) return;
      seen[k] = 1; out.push(it);
    }

    /* ١) أخطاء سابقة: اللي عدّى عليها يومين أو أكتر الأول، ثم الأكثر تكرارًا */
    Object.keys(mist).map(function (k) { return mist[k]; })
      .filter(function (m) { return m && m.id != null && m.qi != null; })
      .sort(function (a, b) {
        var da = (now - (a.ts || 0)) >= 2 * DAY ? 0 : 1;
        var db = (now - (b.ts || 0)) >= 2 * DAY ? 0 : 1;
        if (da !== db) return da - db;
        if ((b.hits || 1) !== (a.hits || 1)) return (b.hits || 1) - (a.hits || 1);
        return (a.ts || 0) - (b.ts || 0);
      })
      .forEach(function (m) {
        var days = Math.floor((now - (m.ts || now)) / DAY);
        var why = days >= 2 ? 'غلطت فيها من ' + ar(days) + ' أيام — وقت رجوعها'
          : (m.hits > 1 ? 'غلطت فيها ' + ar(m.hits) + ' مرات' : 'من دفتر أخطائك');
        push(item(m.id, m.qi, why, 100));
      });

    /* ٢) محاضرات اتفتحت من زمان أو مستحقة مراجعة: سؤال منها */
    var stale = FILES.filter(function (f) {
      return LESSONS[f.id] && LESSONS[f.id].quiz && LESSONS[f.id].quiz.length
        && (opened[f.id] || rev[f.id]);
    }).sort(function (a, b) {
      var ta = Math.min(opened[a.id] || now, (rev[a.id] || {}).last || now);
      var tb = Math.min(opened[b.id] || now, (rev[b.id] || {}).last || now);
      return ta - tb;
    });
    stale.forEach(function (f) {
      var qs = LESSONS[f.id].quiz;
      push(item(f.id, Math.floor(qs.length / 2), 'من محاضرة بقالها فترة ما اتراجعتش', 60));
    });

    /* ٣) أسئلة جديدة من أقرب امتحانات جاية (بذرة يومية ثابتة) */
    var seed = 0, dstr = new Date().toDateString();
    for (var i = 0; i < dstr.length; i++) seed = (seed * 31 + dstr.charCodeAt(i)) >>> 0;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    var upcoming = (typeof SUBJECTS !== 'undefined' ? SUBJECTS.slice() : [])
      .filter(function (s) { return s.exam && new Date(s.exam) > now; })
      .sort(function (a, b) { return new Date(a.exam) - new Date(b.exam); });
    var fresh = [];
    upcoming.forEach(function (s) {
      FILES.filter(function (f) { return f.subject === s.id && LESSONS[f.id] && LESSONS[f.id].quiz; })
        .forEach(function (f) {
          LESSONS[f.id].quiz.forEach(function (q, qi) {
            fresh.push({ id: f.id, qi: qi, exam: new Date(s.exam).getTime() });
          });
        });
    });
    fresh.sort(function (a, b) { return a.exam - b.exam; });
    /* خلط داخل نفس الامتحان بس */
    for (var j = fresh.length - 1; j > 0; j--) {
      var k2 = Math.floor(rnd() * (j + 1));
      if (fresh[j].exam === fresh[k2].exam) { var t = fresh[j]; fresh[j] = fresh[k2]; fresh[k2] = t; }
    }
    fresh.forEach(function (x) { push(item(x.id, x.qi, 'سؤال جديد من أقرب امتحان', 30)); });

    return out.slice(0, 8);
  }

  function buildReview() {
    var host = document.getElementById('v2Review');
    if (!host) return;
    var pool = reviewPool();
    if (!pool || !pool.length) { host.remove(); return; }
    var S = store();
    var mistCount = Object.keys(S.mist || {}).length;
    var idx = 0, score = 0, answered = false;
    var LET = 'ABCD';

    function head() {
      return '<div class="v2-rev-head"><div><span class="v2-kicker">حلقة المراجعة</span>'
        + '<h2>مراجعة النهاردة</h2><p>'
        + (mistCount ? 'بدأنا بأخطائك القديمة عشان تثبت، وبعدها أسئلة من أقرب امتحان.'
                     : 'أسئلة مختارة من أقرب امتحان، وكل إجابة وراها شرح فوري.')
        + '</p></div><span class="v2-rev-count">' + ar(pool.length) + ' أسئلة</span></div>'
        + '<div class="v2-rev-track" aria-hidden="true">'
        + pool.map(function (_, i) {
            return '<i class="' + (i < idx ? 'done' : i === idx ? 'now' : '') + '"></i>';
          }).join('') + '</div>';
    }

    function paint() {
      if (idx >= pool.length) return finish();
      var it = pool[idx], q = it.q;
      answered = false;
      host.innerHTML = head()
        + '<div class="v2-rev-meta"><span class="v2-rev-subj" style="--sc:' + subjColor(it.file.subject) + '">'
        + esc(it.subj ? it.subj.name : it.file.subject) + '</span>'
        + '<span class="v2-rev-lec">' + esc(it.file.title) + '</span>'
        + '<span class="v2-rev-why">' + esc(it.why) + '</span>'
        + '<span class="v2-rev-pos">سؤال ' + ar(idx + 1) + ' من ' + ar(pool.length) + '</span></div>'
        + '<h3 class="v2-rev-q"><bdi dir="ltr">' + esc(q.q) + '</bdi></h3>'
        + (q.qAr ? '<p class="v2-rev-qar">' + esc(q.qAr) + '</p>' : '')
        + '<div class="v2-rev-opts">'
        + q.opts.map(function (o, k) {
            return '<button type="button" class="v2-opt" data-k="' + k + '"><span class="v2-opt-l">'
              + LET[k] + '</span><span class="v2-opt-t"><bdi dir="ltr">' + esc(o) + '</bdi>'
              + (q.optAr && q.optAr[k] ? '<i>' + esc(q.optAr[k]) + '</i>' : '') + '</span></button>';
          }).join('')
        + '</div><div class="v2-rev-fb" aria-live="polite"></div>';
      $$('.v2-opt', host).forEach(function (b) {
        b.addEventListener('click', function () { pick(it, +b.getAttribute('data-k')); });
      });
    }

    function pick(it, k) {
      if (answered) return;
      answered = true;
      var q = it.q, ok = k === q.a;
      if (ok) score++;
      /* نفس شكل دفتر الأخطاء الحالي عشان باقي المنصة تشوفه */
      var st = store(); st.mist = st.mist || {};
      var mk = it.id + '#' + it.qi;
      if (!ok) {
        var prev = st.mist[mk] || {};
        st.mist[mk] = { k: mk, id: it.id, qi: it.qi, ts: Date.now(), hits: (prev.hits || 0) + 1,
          q: q.qAr || q.q, chose: (q.optAr && q.optAr[k]) || q.opts[k],
          correct: (q.optAr && q.optAr[q.a]) || q.opts[q.a] };
      } else if (st.mist[mk]) { delete st.mist[mk]; }
      saveStore(st);

      $$('.v2-opt', host).forEach(function (b, j) {
        b.disabled = true;
        if (j === q.a) b.classList.add('correct');
        else if (j === k) b.classList.add('wrong');
      });
      var fb = $('.v2-rev-fb', host);
      fb.innerHTML = '<div class="v2-explain ' + (ok ? 'ok' : 'bad') + '"><b>'
        + (ok ? 'إجابة صحيحة — ثبتت' : 'الإجابة الصح: ' + LET[q.a]) + '</b>'
        + (q.ex ? '<p dir="ltr" class="v2-ex-en">' + esc(q.ex) + '</p>' : '')
        + (q.exAr ? '<p>' + esc(q.exAr) + '</p>' : '')
        + (!q.ex && !q.exAr ? '<p>الصح: <bdi dir="ltr">' + esc(q.opts[q.a]) + '</bdi>'
            + (q.optAr && q.optAr[q.a] ? ' — ' + esc(q.optAr[q.a]) : '') + '</p>' : '')
        + (!ok ? '<p class="v2-ex-note">هنرجع للسؤال ده بعد يومين عشان يثبت.</p>' : '')
        + '</div><button type="button" class="v2-btn v2-rev-next">'
        + (idx + 1 < pool.length ? 'السؤال اللي بعده' : 'شوف النتيجة') + '</button>';
      $('.v2-rev-next', host).addEventListener('click', function () { idx++; paint(); });
    }

    function finish() {
      host.innerHTML = head().replace(/class="now"/g, 'class="done"')
        + '<div class="v2-rev-done"><b>خلصت مراجعة النهاردة</b>'
        + '<p>جبت ' + ar(score) + ' من ' + ar(pool.length) + '. '
        + (score === pool.length ? 'كله صح — المحطة دي اتقفلت.'
          : 'اللي غلطت فيه اتسجل في دفتر الأخطاء وهنرجع له بعد يومين.') + '</p>'
        + '<div class="v2-rev-done-btns"><a class="v2-btn" href="mistakes.html">افتح دفتر الأخطاء</a>'
        + '<button type="button" class="v2-btn ghost" id="v2RevAgain">جولة تانية</button></div></div>';
      var again = $('#v2RevAgain', host);
      if (again) again.addEventListener('click', function () {
        pool = reviewPool() || pool; idx = 0; score = 0; paint();
      });
    }
    /* بوابة بدء واضحة بدل سؤال مفاجئ أول ما الصفحة تفتح */
    function paintStart() {
      host.innerHTML = head()
        + '<div class="v2-rev-start"><button type="button" class="v2-btn" id="v2RevStart">ابدأ المراجعة</button>'
        + '<p>' + ar(pool.length) + ' أسئلة، وكل إجابة وراها شرح فوري. اللي تغلط فيه هيرجع لك بعد يومين.</p></div>';
      $('#v2RevStart', host).addEventListener('click', function () { paint(); });
    }
    paintStart();
  }

  /* ======================================================================
     الرئيسية: إعادة تنظيم من الصفر
     ====================================================================== */
  var TOOL_GROUPS = [
    ['التخطيط', ['plan.html', 'week.html', 'examsoon.html', 'exams.html']],
    ['المراجعة', ['five.html', 'review5.html', 'quickreview.html', 'again.html', 'sleep.html', 'lastday.html', 'flashcards.html']],
    ['تحليل مستواك', ['weak.html', 'mistakes.html', 'find.html', 'dash.html', 'card.html', 'share.html']],
    ['أدوات', ['focus.html', 'mapx.html', 'study.html', 'glossary.html', 'sync.html', 'search.html']]
  ];

  function sectionHead(title, sub) {
    var h = document.createElement('div');
    h.className = 'v2-sec-h';
    h.innerHTML = '<h2>' + esc(title) + '</h2>' + (sub ? '<span>' + esc(sub) + '</span>' : '');
    return h;
  }

  function examCountdown() {
    if (typeof SUBJECTS === 'undefined') return null;
    var now = Date.now();
    var up = SUBJECTS.filter(function (s) { return s.exam && new Date(s.exam) > now; })
      .sort(function (a, b) { return new Date(a.exam) - new Date(b.exam); })[0];
    if (!up) return null;
    var days = window.masarDaysLeft(up.exam);
    var el = document.createElement('a');
    el.className = 'v2-exam-card';
    el.href = 'subject.html?subject=' + up.id;
    el.style.setProperty('--sc', subjColor(up.id));
    el.innerHTML = '<span class="v2-kicker">أقرب امتحان</span>'
      + '<b class="v2-exam-days">' + (days <= 0 ? 'النهاردة' : days === 1 ? 'بكرة' : 'بعد ' + ar(days) + ' أيام') + '</b>'
      + '<span class="v2-exam-name"><bdi dir="ltr">' + esc(up.name) + '</bdi></span>'
      + '<span class="v2-exam-meta">' + esc(up.code || '') + ' · '
      + new Date(up.exam).toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' })
      + '</span><span class="v2-exam-go">ذاكر المادة ←</span>';
    return el;
  }

  function restructureHome() {
    var nh = $('.nh');
    if (!nh || nh.getAttribute('data-v2')) return;
    nh.setAttribute('data-v2', '1');

    function take(sel) { var el = $(sel, nh); return el || null; }
    function takeHeadBefore(el) {
      if (!el) return null;
      var p = el.previousElementSibling;
      return (p && p.classList.contains('a-h')) ? p : null;
    }

    var top = take('.a-top'), search = take('.a-search'), hero = take('.a-hero');
    var grid = take('.a-grid'), gridH = takeHeadBefore(grid);
    var subs = take('.a-subs'), subsH = takeHeadBefore(subs);
    var index = take('.h-index');
    var stats = take('.h-stats'), statsH = takeHeadBefore(stats);
    var due = take('.h-due');
    var badges = take('.h-badges'), badgesH = takeHeadBefore(badges);
    var tools = take('.h-tools'), toolsH = takeHeadBefore(tools);
    var lists = $$('.h-list', nh);
    var latest = lists[0] || null, latestH = takeHeadBefore(latest);
    var adds = take('.h-adds'), addsH = takeHeadBefore(adds);
    var today = take('.a-today'), todayH = takeHeadBefore(today);
    var board = take('.a-board'), boardH = takeHeadBefore(board);
    var level = take('.a-level'), app = take('.a-app');

    var dash = document.createElement('div');
    dash.className = 'v2-dash';

    function add() {
      Array.prototype.forEach.call(arguments, function (el) { if (el) dash.appendChild(el); });
    }
    function row(cls) {
      var r = document.createElement('div'); r.className = cls; dash.appendChild(r); return r;
    }

    /* ١) تحية + بحث */
    add(top, search);

    /* ملء بطاقة «كمّل من هنا» ببيانات المحاضرة بدل الفراغ */
    if (hero && typeof FILES !== 'undefined') {
      var cta = hero.querySelector('.a-cta');
      var m = cta && /[?&]id=([a-z0-9-]+)/.exec(cta.getAttribute('href') || '');
      var f = m && FILES.filter(function (x) { return x.id === m[1]; })[0];
      if (f && !hero.querySelector('.v2-hero-meta')) {
        var L = (typeof LESSONS !== 'undefined' && LESSONS[f.id]) || {};
        var meta = document.createElement('div');
        meta.className = 'v2-hero-meta';
        meta.innerHTML = (f.slides != null ? '<span>' + ar(f.slides) + ' سلايد</span>' : '')
          + '<span>' + ar((L.quiz || []).length) + ' أسئلة</span>'
          + '<span>' + ar((L.flash || []).length) + ' فلاش كارد</span>'
          + '<span>شرح عربي وإنجليزي</span>';
        var foot = hero.querySelector('.a-hero-foot');
        if (foot) hero.insertBefore(meta, foot); else hero.appendChild(meta);
      }
      hero.querySelectorAll('*:not(.a-cta)').forEach(function (e) {
        if (e.style && e.style.getPropertyValue('color')) e.style.removeProperty('color');
      });
    }

    /* ٢) مراجعة النهاردة أولًا: أوضح خطوة تالية، وباينة في أول شاشة موبايل */
    var rev = document.createElement('section');
    rev.className = 'v2-review';
    rev.id = 'v2Review';
    rev.setAttribute('aria-label', 'مراجعة النهاردة');
    dash.appendChild(rev);

    /* ٣) كمّل من هنا + أقرب امتحان */
    var heroRow = row('v2-row v2-row-hero');
    if (hero) heroRow.appendChild(hero);
    var exam = examCountdown();
    if (exam) heroRow.appendChild(exam);

    /* ٤) مسار النهاردة + إحصائيات مضغوطة */
    var midRow = row('v2-row v2-row-mid');
    var todayBox = document.createElement('section'); todayBox.className = 'v2-box';
    if (todayH) { todayH.classList.add('v2-sec-h'); todayBox.appendChild(todayH); }
    if (today) todayBox.appendChild(today);
    if (due) todayBox.appendChild(due);
    var statsBox = document.createElement('section'); statsBox.className = 'v2-box';
    if (statsH) { statsH.classList.add('v2-sec-h'); statsBox.appendChild(statsH); }
    if (stats) statsBox.appendChild(stats);
    midRow.appendChild(todayBox); midRow.appendChild(statsBox);

    /* ٥) المواد */
    if (subsH) { subsH.classList.add('v2-sec-h'); add(subsH); }
    add(subs);

    /* ٦) اختصارات سريعة */
    if (gridH) { gridH.classList.add('v2-sec-h'); add(gridH); }
    add(grid);

    /* ٧) الأدوات مجمعة */
    if (tools) {
      add(sectionHead('أدواتك', 'كل أداة في مكانها'));
      var toolLinks = $$('a.h-tool', tools);
      var used = {};
      var groupsWrap = document.createElement('div');
      groupsWrap.className = 'v2-tool-groups';
      TOOL_GROUPS.forEach(function (g) {
        var box = document.createElement('section');
        box.className = 'v2-tool-g';
        box.innerHTML = '<h3>' + esc(g[0]) + '</h3>';
        var inner = document.createElement('div');
        inner.className = 'v2-tool-list';
        g[1].forEach(function (href) {
          toolLinks.forEach(function (a) {
            if ((a.getAttribute('href') || '').indexOf(href) === 0 && !used[href]) {
              used[href] = 1; inner.appendChild(a);
            }
          });
        });
        if (inner.children.length) { box.appendChild(inner); groupsWrap.appendChild(box); }
      });
      var rest = toolLinks.filter(function (a) {
        return !Object.keys(used).some(function (h) {
          return (a.getAttribute('href') || '').indexOf(h) === 0;
        });
      });
      if (rest.length) {
        var box2 = document.createElement('section');
        box2.className = 'v2-tool-g';
        box2.innerHTML = '<h3>أكتر</h3>';
        var inner2 = document.createElement('div');
        inner2.className = 'v2-tool-list';
        rest.forEach(function (a) { inner2.appendChild(a); });
        box2.appendChild(inner2); groupsWrap.appendChild(box2);
      }
      dash.appendChild(groupsWrap);
      if (toolsH) toolsH.remove();
      tools.remove();
    }

    /* ٨) شارات + متصدرين + مستوى */
    var lowRow = row('v2-row v2-row-low');
    var badgeBox = document.createElement('section'); badgeBox.className = 'v2-box';
    if (badgesH) { badgesH.classList.add('v2-sec-h'); badgeBox.appendChild(badgesH); }
    if (badges) badgeBox.appendChild(badges);
    var boardBox = document.createElement('section'); boardBox.className = 'v2-box';
    if (boardH) { boardH.classList.add('v2-sec-h'); boardBox.appendChild(boardH); }
    if (board) boardBox.appendChild(board);
    if (level) boardBox.appendChild(level);
    lowRow.appendChild(badgeBox); lowRow.appendChild(boardBox);

    /* ٩) أحدث الدروس + آخر الإضافات (مطوية) */
    if (latestH) { latestH.classList.add('v2-sec-h'); add(latestH); }
    add(latest);
    if (adds) {
      var det = document.createElement('details');
      det.className = 'v2-details';
      var sum = document.createElement('summary');
      sum.textContent = 'آخر الإضافات على المنصة';
      det.appendChild(sum);
      det.appendChild(adds);
      dash.appendChild(det);
      if (addsH) addsH.remove();
    }

    /* ١٠) الفهرس الكامل + التطبيق */
    add(index, app);

    /* أي عناصر باقية ما اتنقلتش تفضل في آخر اللوحة بدل ما تضيع */
    Array.prototype.slice.call(nh.children).forEach(function (el) { dash.appendChild(el); });
    nh.appendChild(dash);
    v3Home(dash);
    buildReview();
  }


  /* v3: تحويل الرئيسية لبينتو الحرم الحي */
  function v3Home(dash) {
    var top = $('.a-top', dash), search = $('.a-search', dash);
    var rev = $('.v2-review', dash), heroRow = $('.v2-row-hero', dash);
    var midRow = $('.v2-row-mid', dash);
    if (!top || !rev || !heroRow || dash.querySelector('.v3-hero-band')) return;
    var band = document.createElement('section');
    band.className = 'v3-hero-band';
    dash.insertBefore(band, top);
    band.appendChild(top);
    if (search) band.appendChild(search);
    band.appendChild(heroRow);
    var bento = document.createElement('div');
    bento.className = 'v3-bento';
    dash.insertBefore(bento, rev);
    bento.appendChild(rev);
    if (midRow) {
      var sideCol = document.createElement('div');
      sideCol.className = 'v3-bento-side';
      Array.prototype.slice.call(midRow.children).forEach(function (box, i) {
        box.classList.add(i === 0 ? 'v3-bento-today' : 'v3-bento-stats');
        sideCol.appendChild(box);
      });
      bento.appendChild(sideCol);
      midRow.remove();
    }
    /* شارة سلسلة أيام نارية على صندوق الإحصائيات */
    var statsBox = $('.v3-bento-stats', bento);
    if (statsBox && !statsBox.querySelector('.v3-flame')) {
      var fl = document.createElement('span');
      fl.className = 'v3-flame';
      fl.setAttribute('aria-hidden', 'true');
      fl.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2s5 4.6 5 9.5A5 5 0 0 1 7 11.5C7 8.6 8.6 6.7 10 5c.3 1.6 1 2.7 2 3.5C12.4 6 12.2 4 12 2Z"/><path d="M12 22a7 7 0 0 1-7-7c0-2 1-3.9 2.3-5.4C8.6 11 9.7 12 11 12.4 10.4 9.8 11 7 13 4.6c2.4 2.3 6 5.6 6 10.4a7 7 0 0 1-7 7Z" opacity=".55"/></svg>';
      statsBox.appendChild(fl);
    }
    /* حرف كبير وحلقة تقدم على بطاقات المواد */
    $$('.a-sub', dash).forEach(function (card) {
      var b = card.querySelector('b');
      if (b && !card.querySelector('.v3-sub-init')) {
        var ini = document.createElement('span');
        ini.className = 'v3-sub-init';
        ini.setAttribute('aria-hidden', 'true');
        ini.textContent = (b.textContent || 'م').trim().charAt(0).toUpperCase();
        card.insertBefore(ini, card.firstChild);
      }
      var bar = card.querySelector('.a-sbar i');
      var pct = bar ? parseFloat(bar.style.width) : NaN;
      card.style.setProperty('--p', isNaN(pct) ? '0%' : pct + '%');
      if (!card.querySelector('.v3-ring')) {
        var ring = document.createElement('span');
        ring.className = 'v3-ring';
        ring.setAttribute('aria-hidden', 'true');
        card.appendChild(ring);
      }
    });
  }

  /* ---------------- حالات فارغة للضيف ---------------- */
  function emptyState() {
    if (!isGuest()) return;
    var page = document.body ? document.body.getAttribute('data-page') : '';
    var conf = {
      chat: ['الشات محتاج حساب', 'سجّل دخولك عشان تشارك في الشات مع زمايلك. تقدر تكمل مذاكرة كضيف عادي، بس تقدمك مش هيتحفظ.'],
      comp: ['المسابقات محتاجة حساب', 'سجّل دخولك عشان تدخل المسابقات وتظهر في الترتيب. تقدر تكمل مذاكرة كضيف عادي، بس تقدمك مش هيتحفظ.']
    }[page];
    if (!conf || $('.v2-empty')) return;
    var host = $('.wrap') || document.body;
    if ((host.textContent || '').trim().length > 600) return;
    var box = document.createElement('div');
    box.className = 'v2-empty';
    box.setAttribute('role', 'status');
    box.innerHTML = '<i>' + ICON.user + '</i><b>' + conf[0] + '</b><p>' + conf[1] + '</p>'
      + '<a class="v2-btn" href="account.html">تسجيل الدخول أو إنشاء حساب</a>';
    host.appendChild(box);
  }

  /* هيرو المادة: عدّ الامتحان بلون المادة */
  function subjectHero() {
    var hero = $('.sh-hero');
    if (!hero || hero.querySelector('.v2-sh-exam') || typeof SUBJECTS === 'undefined') return;
    var sid = new URLSearchParams(location.search).get('subject');
    var sub = SUBJECTS.filter(function (x) { return x.id === sid; })[0];
    if (!sub) return;
    document.body.style.setProperty('--sc', subjColor(sub.id));
    if (!sub.exam) return;
    var days = window.masarDaysLeft(sub.exam);
    var el = document.createElement('div');
    el.className = 'v2-sh-exam';
    el.innerHTML = '<span class="v2-kicker">الامتحان</span><b>'
      + (days < 0 ? 'خلص' : days === 0 ? 'النهاردة' : days === 1 ? 'بكرة' : 'بعد ' + ar(days) + ' أيام')
      + '</b><span>' + new Date(sub.exam).toLocaleDateString('ar-EG-u-nu-latn',
        { weekday: 'long', day: 'numeric', month: 'long' }) + '</span>';
    hero.appendChild(el);
  }

  function fixLinks() {
    $$('a[href*="whats-new.html"]').forEach(function (a) {
      a.setAttribute('href', a.getAttribute('href').replace('whats-new.html', 'new.html'));
    });
  }
  function a11y() {
    $$('button:not([aria-label])').forEach(function (b) {
      if (!(b.textContent || '').trim()) b.setAttribute('aria-label', b.title || 'زر');
    });
  }


  /* توضيح شارة المستوى بأساسها + تنضيف سهم كارت الامتحان */
  function polishHome() {
    var ava = $('.a-ava');
    var lv = $('.a-lv-left span');
    if (ava && lv && !ava.classList.contains('v32-lv')) {
      var nums = (lv.textContent || '').replace(/[٠-٩]/g, function (d) {
        return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);
      }).match(/\d+/g);
      var lvl = parseInt((ava.textContent || '').replace(/[٠-٩]/g, function (d) {
        return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);
      }), 10);
      if (nums && lvl) {
        var done = parseInt(nums[0], 10), need = lvl * 8;
        /* الصياغة بتقرأ «الباقي للمستوى اللي بعده» مش «إجمالي» — عشان ما تتصادمش مع ٤٣ محاضرة */
        var left = Math.max(0, need - done);
        var leftTxt = left === 0 ? 'خلّصت المستوى'
          : (left === 1 ? 'باقي محاضرة'
            : (left === 2 ? 'باقي محاضرتين'
              : 'باقي ' + ar(left) + (left <= 10 ? ' محاضرات' : ' محاضرة')));
        ava.classList.add('v32-lv');
        /* على الموبايل نص قصير عشان الحبّة ما تلفّش سطرين وتزنق التاريخ */
        var narrow = window.matchMedia && window.matchMedia('(max-width:560px)').matches;
        var shortTxt = left === 0 ? 'خلّصت المستوى' : 'باقي ' + ar(left);
        var fullTxt = leftTxt + (left ? ' للمستوى ' + ar(lvl + 1) : '');
        ava.textContent = '★ المستوى ' + ar(lvl) + ' · ' + (narrow ? shortTxt : fullTxt);
        ava.setAttribute('aria-label', 'المستوى ' + ar(lvl) + '، ' + fullTxt);
        ava.title = ava.getAttribute('aria-label');
      }
    }
    $$('.v2-exam-go').forEach(function (el) {
      el.textContent = (el.textContent || '').replace(/[←\-–—]+\s*$/, '').trim();
    });
  }

  function run() {
    killOldChrome();
    buildShell();
    paintSubjects();
    fixLinks();
    a11y();
    if (document.body && document.body.getAttribute('data-page') === 'home') {
      /* المحتوى بيترسم من سكربتات تانية؛ حاول لحد ما يظهر */
      var tries = 0;
      (function attempt() {
        if ($('.nh .a-hero')) { restructureHome(); paintSubjects(); return; }
        if (++tries < 20) setTimeout(attempt, 250);
      })();
    }
    [400, 1200, 2600, 4500].forEach(function (t) {
      setTimeout(function () { killOldChrome(); paintSubjects(); subjectHero(); polishHome(); }, t);
    });
    setTimeout(emptyState, 1400);
    setTimeout(emptyState, 3200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();

/* ---- صور الدروس: احجز المساحة من الأول ومنع القفزة ---- */
(function () {
  'use strict';
  function pass() {
    var imgs = document.querySelectorAll('#lbody img,.qfig img,.fig img,.j-arch img');
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      if (im.dataset.phDone === '1') continue;
      im.dataset.phDone = '1';
      if (im.complete && im.naturalWidth > 0) continue;   /* اتحمّلت خلاص */
      im.classList.add('img-ph');
      var r = im.getBoundingClientRect();
      if (r.top < window.innerHeight * 1.2) { im.loading = 'eager'; im.setAttribute('fetchpriority', 'high'); }
      else { im.loading = 'lazy'; }
      var done = function () { im.classList.remove('img-ph'); };
      im.addEventListener('load', done);
      im.addEventListener('error', done);
      setTimeout(done, 12000);   /* لو النت قطع: ما نسيبش الهيكل معلّق */
    }
  }
  if (document.body && document.body.getAttribute('data-page') === 'lesson') {
    [400, 1200, 2500, 4000].forEach(function (t) { setTimeout(pass, t); });
    window.addEventListener('load', function () { setTimeout(pass, 500); });
    try { new MutationObserver(pass).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }
})();
