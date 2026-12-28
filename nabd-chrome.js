/* مسار · «نبض» — هيدر علوي (اسم الصفحة + ☰) وقايمة جانبية، في كل الصفحات */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') return;
  var T = {
    home: 'الرئيسية', catalog: 'المواد', subject: 'المادة', lesson: 'المحاضرة', exam: 'بنك الأسئلة',
    quiz: 'الكويز', flashcards: 'فلاش كارد', mmap: 'الخرايط الذهنية', 'mind-map': 'الخرايط الذهنية',
    chat: 'الشات', competitions: 'المسابقات', leaderboard: 'المتصدرين', account: 'حسابي',
    new: 'الجديد', features: 'المزايا', who: 'الطلاب', explain: 'اسأل مسار', alerts: 'التنبيهات',
    progress: 'المستوى والتقدم', summaries: 'الملخصات الصوتية', start: 'ابدأ من هنا', exams: 'جدول الامتحانات',
    board: 'المتصدرين', due: 'مراجعة النهاردة', mist: 'دفتر الأخطاء', search: 'البحث', notes: 'ملاحظاتي',
    week: 'خطة الأسبوع', study: 'أدوات مذاكرة', sync: 'مزامنة بكود', glossary: 'القاموس', quickreview: 'مراجعة سريعة',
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
    document.documentElement.appendChild(scrim);
    document.documentElement.appendChild(dr);

    function open() { dr.classList.add('on'); scrim.classList.add('on'); document.documentElement.style.overflow = 'hidden'; }
    function close() { dr.classList.remove('on'); scrim.classList.remove('on'); document.documentElement.style.overflow = ''; }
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
