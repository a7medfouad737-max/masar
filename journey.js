/* مسار — «رحلة الدرس»: غلاف + محطات + خريطة + تقدّم محفوظ. */
(function () {
  'use strict';
  var id = (location.search.match(/[?&]id=([^&]+)/) || [])[1];
  if (!id) return;
  var J = (window.MASAR_JOURNEYS || {})[decodeURIComponent(id)];
  if (!J) return;

  var KEY = 'masar.journey.' + id;
  var MAPKEY = 'masar.journey.map.' + id;
  var ar = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };

  var state = { cur: -1, done: {} };
  try {
    var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (raw && typeof raw.cur === 'number') { state.cur = raw.cur; state.done = raw.done || {}; }
  } catch (e) {}
  var isMobile = function () { return window.matchMedia('(max-width:900px)').matches; };
  var mapCollapsed = false;
  try {
    var storedMap = localStorage.getItem(MAPKEY);
    /* على الموبايل مطويّة افتراضيًا — الخريطة المفتوحة كانت بتاخد الشاشة الأولى كلها */
    mapCollapsed = storedMap === 'closed' || (storedMap === null && isMobile());
  } catch (e) { mapCollapsed = isMobile(); }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function doneCount() { return Object.keys(state.done).length; }
  function pct() {
    var total = J.stations.length + 1;
    var n = doneCount() + (state.cur >= 0 ? 0 : 0);
    return Math.min(100, Math.round(n / total * 100));
  }

  var root = document.createElement('section');
  root.className = 'jr';
  root.id = 'jr';

  function cover() {
    return '<div class="jr-cover">'
      + '<h1>' + esc(J.title) + '</h1>'
      + '<div class="ar">' + esc(J.titleAr) + '</div>'
      + '<p class="jr-p">' + esc(J.intro) + '</p>'
      + '<p class="jr-p-ar">' + esc(J.introAr) + '</p>'
      + '<div class="jr-chips">'
      + '<span class="jr-chip">⏱ ' + ar(J.minutes) + ' دقيقة</span>'
      + '<span class="jr-chip">🧭 ' + ar(J.stations.length) + ' محطات</span>'
      + '<span class="jr-chip">✓ ' + ar(J.stations.length + J.quiz.length) + ' سؤال تثبيت</span>'
      + '</div>'
      + '<div class="jr-outcomes"><b>بعد الرحلة دي هتقدر…</b><ul>'
      + J.outcomes.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('')
      + '</ul></div>'
      + '<button type="button" class="jr-start" id="jrStart">يلا نبدأ الرحلة ←</button>'
      + '</div>';
  }

  function mapHTML() {
    var items = J.stations.map(function (s, i) {
      var cls = (state.cur === i ? 'on ' : '') + (state.done[s.id] ? 'done' : '');
      return '<li class="' + cls.trim() + '"><button type="button" data-go="' + i + '">'
        + '<span class="n">' + (state.done[s.id] ? '✓' : ar(i + 1)) + '</span>'
        + '<span class="nm">' + esc(s.title) + '</span>'
        + '<span class="mn">' + ar(s.min) + 'د</span></button></li>';
    }).join('');
    var sumCls = state.cur === J.stations.length ? 'on' : '';
    items += '<li class="' + sumCls + '"><button type="button" data-go="' + J.stations.length + '">'
      + '<span class="n">★</span><span class="nm">الخلاصة والمراجعة</span></button></li>';
    return '<aside class="jr-map' + (mapCollapsed && isMobile() ? ' is-collapsed' : '') + '" id="jrMap">'
      + '<div class="jr-map-h"><span>خريطة الرحلة</span>'
      + '<span class="jr-map-sub" id="jrMapSub">' + ar(Math.max(1, state.cur + 1)) + ' من ' + ar(J.stations.length + 1) + ' · أنجزت ' + ar(pct()) + '٪</span>'
      + '<button type="button" id="jrMapToggle" aria-label="فتح أو قفل خريطة الرحلة">' + (mapCollapsed ? '▾' : '▴') + '</button></div>'
      + '<ul class="jr-map-list" id="jrMapList">' + items + '</ul>'
      + '<div class="jr-key"><span><i style="background:#3B2EA8"></i>تعريف</span>'
      + '<span><i style="background:#0A7A66"></i>مثال وتطبيق</span>'
      + '<span><i style="background:#A63A1C"></i>فخ في الامتحان</span></div>'
      + '</aside>';
  }

  function stationHTML(i) {
    var s = J.stations[i];
    var opts = s.check.options.map(function (o, k) {
      return '<button type="button" class="jr-opt" data-opt="' + k + '"><bdi>' + esc(o) + '</bdi></button>';
    }).join('');
    var steps = s.example.steps.map(function (st, k) {
      return '<div class="jr-step"><button type="button" data-step="' + k + '">' + esc(st.q) + '</button>'
        + '<div class="sol"><bdi dir="ltr">' + esc(st.a) + '</bdi></div></div>';
    }).join('');
    return '<div class="jr-station">'
      + '<div class="jr-st-h"><span class="jr-st-n">' + ar(i + 1) + '</span>'
      + '<div><h2>' + esc(s.title) + '</h2><div class="ar">' + esc(s.titleAr) + '</div></div></div>'
      + '<div class="jr-fig"><bdi dir="ltr">' + esc(s.fig) + '</bdi></div>'
      + '<span class="jr-tag def">تعريف</span>'
      + '<p class="jr-p">' + esc(s.body) + '</p>'
      + '<p class="jr-p-ar">' + esc(s.bodyAr) + '</p>'
      + '<div class="jr-check" data-ans="' + s.check.answer + '"><b>وقفة تثبيت · ' + esc(s.check.q) + '</b>'
      + opts + '<div class="jr-why">' + esc(s.check.why) + '</div></div>'
      + '<span class="jr-tag ex">مثال وتطبيق</span>'
      + '<div class="jr-ex"><b>' + esc(s.example.title) + '</b>' + steps + '</div>'
      + '<span class="jr-tag trap">فخ في الامتحان</span>'
      + '<div class="jr-exam"><b>خيالك في الامتحان</b>' + esc(s.exam) + '</div>'
      + '<div class="jr-nav"><button type="button" data-nav="prev">→ السابق</button>'
      + '<button type="button" class="pri" data-nav="next">' + (i === J.stations.length - 1 ? 'الخلاصة والمراجعة ←' : 'المحطة اللي بعدها ←') + '</button></div>'
      + '</div>';
  }

  function summaryHTML() {
    var q = J.quiz.map(function (x, k) {
      var o = x.options.map(function (v, j) { return '<button type="button" class="jr-opt" data-q="' + k + '" data-opt="' + j + '"><bdi>' + esc(v) + '</bdi></button>'; }).join('');
      return '<div class="jr-quiz" data-ans="' + x.answer + '"><b>' + ar(k + 1) + '. ' + esc(x.q) + '</b>' + o + '<div class="jr-why">' + esc(x.why || '') + '</div></div>';
    }).join('');
    return '<div class="jr-sum"><h2>الخلاصة والمراجعة</h2>'
      + '<ol>' + J.summary.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>'
      + '<b style="display:block;font-size:14px;margin:0 0 8px">كويز سريع — الإجابة مخفية لحد ما تدوس</b>'
      + q
      + '<div class="jr-nav"><button type="button" data-nav="prev">→ رجوع للمحطة الأخيرة</button>'
      + '<button type="button" class="pri" data-nav="restart">ابدأ الرحلة من الأول</button></div></div>';
  }

  function render(scroll) {
    var body;
    if (state.cur < 0) body = cover();
    else if (state.cur >= J.stations.length) body = summaryHTML();
    else body = stationHTML(state.cur);
    var top = state.cur < 0 ? '' :
      '<div class="jr-top"><div class="t"><span>رحلة: ' + esc(J.title) + '</span><b>أنجزت ' + ar(pct()) + '٪ من الرحلة</b></div>'
      + '<div class="jr-bar"><i style="width:' + pct() + '%"></i></div></div>';
    root.innerHTML = top + '<div class="jr-body' + (state.cur < 0 ? ' no-map' : '') + '">' + (state.cur < 0 ? '' : mapHTML()) + '<div class="jr-main">' + body + '</div></div>';
    wire();
    if (scroll) {
      var y = root.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  }

  function wire() {
    var start = root.querySelector('#jrStart');
    if (start) start.onclick = function () { state.cur = 0; save(); render(true); };

    var tg = root.querySelector('#jrMapToggle');
    if (tg) tg.onclick = function () {
      var m = root.querySelector('#jrMap');
      var col = m.classList.toggle('is-collapsed');
      mapCollapsed = col;
      try { localStorage.setItem(MAPKEY, col ? 'closed' : 'open'); } catch (e) {}
      tg.textContent = col ? '▾' : '▴';
    };

    root.querySelectorAll('[data-go]').forEach(function (b) {
      b.onclick = function () {
        var i = +b.getAttribute('data-go');
        state.cur = i;
        /* كل المحطات اللي قبل اللي رحتها بتتحسب خلصت */
        for (var k = 0; k < Math.min(i, J.stations.length); k++) state.done[J.stations[k].id] = 1;
        save(); render(true);
      };
    });

    root.querySelectorAll('[data-nav]').forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute('data-nav');
        if (k === 'prev') state.cur = Math.max(0, state.cur - 1);
        else if (k === 'next') {
          if (state.cur >= 0 && state.cur < J.stations.length) state.done[J.stations[state.cur].id] = 1;
          state.cur = Math.min(J.stations.length, state.cur + 1);
        } else if (k === 'restart') { state.cur = 0; state.done = {}; }
        save(); render(true);
      };
    });

    root.querySelectorAll('[data-step]').forEach(function (b) {
      b.onclick = function () { b.parentElement.classList.toggle('open'); };
    });

    root.querySelectorAll('.jr-opt').forEach(function (b) {
      b.onclick = function () {
        var box = b.closest('[data-ans]');
        if (!box || box.dataset.locked) return;
        var ans = +box.getAttribute('data-ans');
        var k = +b.getAttribute('data-opt');
        box.dataset.locked = '1';
        box.querySelectorAll('.jr-opt').forEach(function (x, j) {
          if (j === ans) x.classList.add('ok');
          else if (j === k) x.classList.add('no');
        });
        var why = box.querySelector('.jr-why');
        if (why) why.classList.add('on');
      };
    });
  }

  function mount() {
    var wrap = document.querySelector('.wrap');
    if (!wrap) return;
    document.body.classList.add('journey-on');
    var first = wrap.firstElementChild;
    if (first) wrap.insertBefore(root, first); else wrap.appendChild(root);
    render(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
