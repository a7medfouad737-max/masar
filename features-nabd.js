/* مسار · «نبض» — صفحة المزايا: بس اللي شغال فعلًا، وكل واحدة بلينك */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') return;
  if (!document.body || document.body.getAttribute('data-page') !== 'features') return;
  var AR = '0123456789';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  var host = document.getElementById('ftHost');

  function dock() {
    if (document.getElementById('nh-dock')) return;
    var d = document.createElement('nav');
    d.id = 'nh-dock';
    d.innerHTML = '<a href="index.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/></svg>الرئيسية</a>'
      + '<a href="catalog.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 5h7v15H4zM13 5h7v15h-7z"/></svg>المواد</a>'
      + '<a href="chat.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20 14a3 3 0 0 1-3 3H8l-4 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3Z"/></svg>الشات</a>'
      + '<a href="competitions.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M7 4h10v4a5 5 0 0 1-10 0Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-1M7 5H5a2 2 0 0 0 0 4h1M9 17h6M12 13v4M8 21h8"/></svg>مسابقات</a>'
      + '<a href="account.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>حسابي</a>';
    document.documentElement.appendChild(d);
  }


  var SV = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
  function ic(p) { return '<svg width="18" height="18" ' + SV + '>' + p + '</svg>'; }
  var I = {
    q: ic('<path d="M9 9a3 3 0 1 1 4 2.8c-.8.3-1 1-1 1.7"/><circle cx="12" cy="17.5" r="1"/>'),
    clock: ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    cards: ic('<rect x="3" y="6" width="12" height="14" rx="2.5"/><path d="M8 3h9a2 2 0 0 1 2 2v11"/>'),
    map: ic('<path d="M4 6.5 9 4l6 2.5L20 4v13.5L15 20l-6-2.5L4 20Z"/><path d="M9 4v13.5M15 6.5V20"/>'),
    spark: ic('<path d="M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15.5l-1.8-4.7L5.5 9l4.7-1.3Z"/><path d="M17.5 15.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9Z"/>'),
    audio: ic('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13" width="4" height="6" rx="2"/><rect x="17.5" y="13" width="4" height="6" rx="2"/>'),
    chat: ic('<path d="M20 14a3 3 0 0 1-3 3H8l-4 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3Z"/>'),
    chart: ic('<path d="M4 19h16"/><path d="M7 19v-6M12 19V7M17 19v-9"/>'),
    trophy: ic('<path d="M7 4h10v4a5 5 0 0 1-10 0Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-1M7 5H5a2 2 0 0 0 0 4h1M9 17h6M12 13v4M8 21h8"/>'),
    medal: ic('<circle cx="12" cy="14" r="5"/><path d="M9 4l1.5 5M15 4l-1.5 5"/>'),
    gear: ic('<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M4.2 7.5l2.2 1.3M17.6 15.2l2.2 1.3M4.2 16.5l2.2-1.3M17.6 8.8l2.2-1.3"/>'),
    wifi: ic('<path d="M3 9a14 14 0 0 1 18 0M6 12.5a9.5 9.5 0 0 1 12 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19.5" r="1"/>'),
    bell: ic('<path d="M18 15V10a6 6 0 1 0-12 0v5l-1.5 2.5h15Z"/><path d="M10 20a2 2 0 0 0 4 0"/>')
  };

  var C = window.MASAR_COUNTS || {};
  var q = C.questions || 0, cd = C.cards || 0, mp = C.maps || 0;

  var F = [
    { i: I.q, t: 'بنك الأسئلة', d: ar(q) + ' سؤال على المحاضرات كلها، مع الإجابة الصح والشرح.', l: 'exam.html' },
    { i: I.clock, t: 'الكويز بالمؤقت', d: 'كويز بمؤقت اختياري، تصحيح فوري ودرجة آخر المحاولة.', l: 'quiz.html' },
    { i: I.cards, t: 'فلاش كارد', d: ar((C.terms || 0)) + ' مصطلح في القاموس، لكل مادة على حدة.', l: 'flashcards.html' },
    { i: I.map, t: 'الخرايط الذهنية', d: ar(mp) + ' خريطة تربط المحاضرة كلها في صورة واحدة.', l: 'mind-map.html' },
    { i: I.spark, t: 'اسأل مسار', d: 'مساعد بيجاوب من شرح المحاضرات اللي عندك، مش من الإنترنت.', l: 'index.html#ask' },
    { i: I.spark, t: 'اشرحه بكلامك', d: 'اكتب شرحك بنفسك ومسار يقيّمه ويقولك ناقصك إيه.', l: 'explain.html' },
    { i: I.audio, t: 'الملخصات الصوتية', d: 'ملخص المحاضرة يتسمع بدل ما يتقرا.', l: 'summaries.html' },
    { i: I.chat, t: 'الشات الجماعي', d: 'شات عام بين الطلاب، وشات لكل مادة لوحدها.', l: 'chat.html' },
    { i: I.chart, t: 'المستوى والتقدم', d: 'المستوى والنقاط وعدد المحاضرات اللي خلصتها.', l: 'progress.html' },
    { i: I.trophy, t: 'تحدي الأسبوع', d: 'هدف كل أسبوع وعدّاد، والترتيب من نشاط الأسبوع بس.', l: 'competitions.html' },
    { i: I.medal, t: 'المتصدرين', d: 'ترتيب الطلاب من تقدمهم الحقيقي على الموقع.', l: 'leaderboard.html' },
    { i: I.gear, t: 'الإعدادات', d: 'شكل الموقع، حجم الخط، تقليل الحركة، والإشعارات.', l: 'account.html' },
    { i: I.wifi, t: 'يشتغل أوفلاين', d: 'الصفحات والمحاضرات بتتخزن، وتفتح من غير نت.', l: 'start.html' },
    { i: I.bell, t: 'إشعارات', d: 'إشعار أول ما ينزل ملف جديد أو محاضرة.', l: 'alerts.html' }
  ];

  function paint() {
    host.innerHTML = '<div class="ft-hero"><div class="ft-k">مزايا مسار</div>'
      + '<div class="ft-big">' + ar(F.length) + ' حاجة تقدر تعملها</div>'
      + '<div class="ft-sub">كل واحدة ليها صفحة — دوس عليها وروحلها على طول.</div></div>'
      + '<div class="ft-grid">' + F.map(function (f) {
        return '<a class="ft-card" href="' + f.l + '"><span class="ft-ic">' + f.i + '</span>'
          + '<b>' + f.t + '</b><small>' + f.d + '</small>'
          + '<span class="ft-go">افتح ←</span></a>';
      }).join('') + '</div>';
  }

  function boot() {
    dock();
    var chrome = document.getElementById('chrome'); if (chrome) chrome.style.display = 'none';
    var old = document.getElementById('dock'); if (old) old.style.display = 'none';
    paint();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 500); });
  else setTimeout(boot, 500);
})();
