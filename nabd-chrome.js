/* مسار · «نبض» — هيدر علوي (اسم الصفحة + ☰) وقايمة جانبية، في كل الصفحات */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') { buildPaperMenu(); return; }

  /* وضع الورق: زرار ☰ عايم بيفتح قايمة خفيفة بنفس اللينكات */
  function buildPaperMenu() {
    if (document.getElementById('nbcFabPaper')) return;
    var LINKS = [['index.html', 'الرئيسية'], ['catalog.html', 'المواد'], ['progress.html', 'النشاط'],
      ['competitions.html', 'مسابقات'], ['new.html', 'الجديد'], ['features.html', 'المزايا'],
      ['mind-map.html', 'الخرايط الذهنية'], ['summaries.html', 'الملخصات الصوتية'],
      ['alerts.html', 'الإشعارات'], ['account.html', 'حسابي']];
    var b = document.createElement('button');
    b.id = 'nbcFabPaper'; b.type = 'button'; b.setAttribute('aria-label', 'القايمة');
    b.style.cssText = 'position:fixed;top:calc(env(safe-area-inset-top) + 9px);inset-inline-start:10px;z-index:296;'
      + 'width:42px;height:42px;border-radius:14px;border:1px solid #E7E5F2;background:#fff;display:flex;'
      + 'align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(20,20,43,.14);cursor:pointer';
    b.innerHTML = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="#14142B" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    var ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:0;z-index:295;background:rgba(20,20,43,.42);display:none';
    var box = document.createElement('div');
    box.style.cssText = 'position:absolute;top:calc(env(safe-area-inset-top) + 60px);inset-inline-start:10px;width:min(260px,84vw);'
      + 'background:#fff;border-radius:18px;box-shadow:0 18px 50px rgba(20,20,43,.22);padding:10px;font-family:inherit';
    box.innerHTML = LINKS.map(function (x) {
      return '<a href="' + x[0] + '" style="display:block;padding:11px 12px;border-radius:12px;text-decoration:none;'
        + 'color:#14142B;font-weight:800;font-size:14px">' + x[1] + '</a>';
    }).join('');
    ov.appendChild(box);
    b.onclick = function () { ov.style.display = 'block'; };
    ov.onclick = function () { ov.style.display = 'none'; };
    document.documentElement.appendChild(ov);
    document.documentElement.appendChild(b);
  }
  var T = {
    home: 'الرئيسية', catalog: 'المواد', subject: 'المادة', lesson: 'المحاضرة', exam: 'بنك الأسئلة',
    quiz: 'الكويز', flashcards: 'فلاش كارد', mmap: 'الخرايط الذهنية', 'mind-map': 'الخرايط الذهنية',
    chat: 'الشات', competitions: 'المسابقات', comp: 'المسابقات', flash: 'فلاش كارد', leaderboard: 'المتصدرين', account: 'حسابي',
    settings: 'الإعدادات', profile: 'البروفايل',
    new: 'الجديد', features: 'المزايا', who: 'الطلاب', explain: 'اشرحه بكلامك', alerts: 'التنبيهات',
    progress: 'المستوى والتقدم', summaries: 'الملخصات الصوتية', start: 'ابدأ من هنا', exams: 'جدول الامتحانات',
    board: 'المتصدرين', due: 'مراجعة النهاردة', mist: 'دفتر الأخطاء', search: 'البحث', notes: 'ملاحظاتي',
    week: 'خطة الأسبوع', plan: 'خطة المراجعة', five: 'مراجعة ٥ دقايق', weak: 'نقاط ضعفك', focus: 'وضع التركيز', find: 'البحث', again: 'اشرحها تاني', card: 'كارت إنجاز', mapx: 'الخريطة التفاعلية', study: 'أدوات مذاكرة', sync: 'مزامنة بكود', glossary: 'القاموس', quickreview: 'مراجعة سريعة',
    lastday: 'مراجعة آخر يوم', sleep: 'مراجعة قبل النوم', daily: 'مراجعة يومية', dash: 'تقدّمك الأسبوعي',
    soon: 'الامتحان قرّب', about: 'عن الموقع', share: 'مشاركة', admin: 'الإدارة', mock: 'امتحان محاكاة',
    review: 'مراجعة', quiz: 'الكويز', flashcards: 'فلاش كارد', lesson: 'المحاضرة'
  };
  var page = document.body ? (document.body.getAttribute('data-page') || '') : '';
  function isAdmin() {
    try {
      var s = JSON.parse(localStorage.getItem('masar.session') || 'null') || {};
      return String(s.username || '').toLowerCase() === 'ahmedfouad'
        || String(s.email || '').toLowerCase() === 'ahmedfouad@masar-students.web.app';
    } catch (e) { return false; }
  }
  var SV = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
  function ic(p) { return '<svg ' + SV + '>' + p + '</svg>'; }
  var L = [
    { h: 'index.html', n: 'الرئيسية', i: ic('<path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/>'), k: 'home' },
    { h: 'catalog.html', n: 'المواد', i: ic('<path d="M4 5h7v15H4zM13 5h7v15h-7z"/>'), k: 'catalog' },
    { h: 'progress.html', n: 'النشاط', i: ic('<path d="M4 19h16"/><path d="M7 19v-6M12 19V7M17 19v-9"/>'), k: 'progress' },
    { h: 'competitions.html', n: 'مسابقات', i: ic('<path d="M7 4h10v4a5 5 0 0 1-10 0Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-1M7 5H5a2 2 0 0 0 0 4h1M9 17h6M12 13v4M8 21h8"/>'), k: 'competitions' },
    { h: 'account.html', n: 'حسابي', i: ic('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'), k: 'account' },
    { sep: 1 },
    { h: 'new.html', n: 'الجديد', i: ic('<path d="M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15.5l-1.8-4.7L5.5 9l4.7-1.3Z"/><path d="M17.5 15.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9Z"/>'), k: 'new' },
    { h: 'features.html', n: 'المزايا', i: ic('<path d="M12 3l2.6 6.3 6.4.5-4.9 4.2 1.5 6.2L12 16.9 6.4 20.2l1.5-6.2L3 9.8l6.4-.5Z"/>'), k: 'features' },
    { h: 'mind-map.html', n: 'الخرايط الذهنية', i: ic('<path d="M4 6.5 9 4l6 2.5L20 4v13.5L15 20l-6-2.5L4 20Z"/><path d="M9 4v13.5M15 6.5V20"/>'), k: 'mmap' },
    { h: 'summaries.html', n: 'الملخصات الصوتية', i: ic('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13" width="4" height="6" rx="2"/><rect x="17.5" y="13" width="4" height="6" rx="2"/>'), k: 'summaries' },
    { h: 'alerts.html', n: 'الإشعارات', i: ic('<path d="M18 15V10a6 6 0 1 0-12 0v5l-1.5 2.5h15Z"/><path d="M10 20a2 2 0 0 0 4 0"/>'), k: 'alerts' },
    { h: 'progress.html', n: 'المستوى والتقدم', i: ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'), k: 'progress' },
    { admin: 1, h: 'who.html', n: 'الطلاب', i: ic('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/><path d="M18 4l1 1M20 7l1 1"/>'), k: 'who' }
  ];

  function build() {
    if (document.getElementById('nbc-bar')) return;
    var title = T[page] || 'مسار';
    var bar = document.createElement('header');
    bar.className = 'nbc-bar'; bar.id = 'nbc-bar';
    document.body.classList.add('has-nbc');
    document.documentElement.classList.add('has-nbc');
    bar.innerHTML = '<button class="nbc-burger" id="nbcOpen" type="button" aria-label="القايمة">'
      + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>'
      + '<b>' + title + '</b><span class="nbc-sp"></span>';

    var scrim = document.createElement('div'); scrim.className = 'nbc-scrim'; scrim.id = 'nbcScrim';
    var dr = document.createElement('aside'); dr.className = 'nbc-drawer'; dr.id = 'nbcDrawer';
    dr.innerHTML = '<div class="nbc-dhead"><span class="nbc-dlogo">م</span><b>مسار</b>'
      + '<button class="nbc-x" id="nbcClose" type="button" aria-label="إغلاق">✕</button></div>'
      + '<nav class="nbc-nav">' + L.filter(function (x) { return !x.admin || isAdmin(); }).map(function (x) {
        if (x.sep) return '<div class="nbc-sep"></div>';
        return '<a href="' + x.h + '" class="' + (x.k === page ? 'on' : '') + '"><i>' + x.i + '</i>' + x.n + '</a>';
      }).join('') + '</nav>';

    document.body.appendChild(bar);

    /* ٣٠/١٢ — الفوتر كان بيطلع في صفحتين وبس. هنا بيتحط في أي صفحة مفيهاش فوتر. */
    function ensureFooter() {
      try {
        if (document.querySelector('.made')) return;
        if (document.getElementById('rfoot') || document.getElementById('xfoot') || document.getElementById('smfoot')) {
          var rf = document.getElementById('rfoot') || document.getElementById('xfoot');
          if (rf && rf.innerHTML.trim()) return;
        }
        var f = document.createElement('footer');
        f.className = 'nbc-foot';
        f.innerHTML = '<div class="made">CREATED BY AHMED FOUAD</div>';
        document.body.appendChild(f);
      } catch (e) { }
    }
    setTimeout(ensureFooter, 900);
    document.documentElement.appendChild(scrim);
    document.documentElement.appendChild(dr);

    function open() { dr.classList.add('on'); scrim.classList.add('on'); document.documentElement.style.overflow = 'hidden'; }
    function close() { dr.classList.remove('on'); scrim.classList.remove('on'); document.documentElement.style.overflow = ''; }
    /* الزرار العايم: بره الهيدر خالص، ثابت فوق وهو بيسكرول */
    try {
      var inbar = document.getElementById('nbcOpen');
      if (inbar) inbar.style.display = 'none';
      var fab = document.createElement('button');
      fab.id = 'nbcFab'; fab.type = 'button'; fab.setAttribute('aria-label', 'القايمة');
      fab.style.cssText = 'position:fixed;top:calc(env(safe-area-inset-top) + 9px);inset-inline-start:10px;z-index:296;'
        + 'width:42px;height:42px;border-radius:14px;border:1px solid #E7E5F2;background:#fff;display:flex;'
        + 'align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(20,20,43,.14);cursor:pointer';
      fab.innerHTML = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="#14142B" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
      fab.onclick = open;
      document.documentElement.appendChild(fab);
    } catch (e) { }
    document.getElementById('nbcOpen').onclick = open;
    document.getElementById('nbcClose').onclick = close;
    scrim.onclick = close;
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    var sx = 0, sy = 0, tracking = false;
    dr.addEventListener('touchstart', function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; tracking = true; }, { passive: true });
    dr.addEventListener('touchmove', function (e) {
      if (!tracking) return;
      var t = e.touches[0], dx = t.clientX - sx, dy = Math.abs(t.clientY - sy);
      if (dy > Math.abs(dx)) return;
      if (dx > 60) { close(); tracking = false; }
    }, { passive: true });
    dr.addEventListener('touchend', function () { tracking = false; });
    if (/[?&]nav=1/.test(location.search)) open();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
