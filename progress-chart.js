/* مسار — بند ٧: رسم بياني للتقدّم
   بيقرا بياناته من نفس تخزين الموقع (masar.v1) وبيحط كارت في صفحة «تقدّمك».
   مفيش مكتبات: أعمدة HTML عادية، أرقام عربية-هندية، ثيم فاتح. */
(function () {
  'use strict';
  var KEY = 'masar.v1';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }

  var CSS = '.pc-card{background:#fff;border:2.5px solid #151515;border-radius:18px;padding:14px;margin:14px 0;box-shadow:4px 4px 0 #151515}'
    + '.pc-h{display:flex;align-items:baseline;gap:8px;justify-content:space-between;margin-bottom:10px}'
    + '.pc-h b{font:900 15.5px Tajawal,sans-serif;color:#151515}'
    + '.pc-h span{font:700 11.5px Tajawal,sans-serif;color:#6B6558}'
    + '.pc-row{display:flex;align-items:center;gap:8px;margin:9px 0}'
    + '.pc-nm{flex:0 0 84px;font:800 12.5px Tajawal,sans-serif;color:#23211D;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.pc-bar{flex:1;height:16px;background:#F1EADC;border:2px solid #151515;border-radius:99px;overflow:hidden;position:relative}'
    + '.pc-bar i{display:block;height:100%;border-inline-end:2px solid #151515;transition:width .4s}'
    + '.pc-val{flex:0 0 62px;text-align:left;font:900 12px Tajawal,sans-serif;color:#151515}'
    + '.pc-days{display:flex;gap:6px;margin-top:6px}'
    + '.pc-day{flex:1;text-align:center;font:700 10.5px Tajawal,sans-serif;color:#6B6558}'
    + '.pc-day i{display:block;height:26px;border-radius:8px;border:2px solid #D9C9A6;background:#FFF9EE;margin-bottom:4px}'
    + '.pc-day.on i{background:#F5B301;border-color:#151515}'
    + '.pc-legend{display:flex;gap:12px;flex-wrap:wrap;margin-top:10px;font:700 11.5px Tajawal,sans-serif;color:#6B6558}'
    + '.pc-legend b{color:#151515}';

  function injectCSS() {
    if (document.getElementById('pcCSS')) return;
    var s = document.createElement('style'); s.id = 'pcCSS'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function build() {
    var S = load();
    var SUBJ = (typeof SUBJECTS !== 'undefined' && SUBJECTS) ? SUBJECTS : (window.SUBJECTS || []);
    var ALLF = (typeof FILES !== 'undefined' && FILES) ? FILES : (window.FILES || []);
    var done = S.done || {}, quiz = S.quiz || {}, visits = S.visits || [];
    if (!SUBJ.length) return null;

    var rows = SUBJ.map(function (s) {
      var fs = ALLF.filter(function (f) { return f.subject === s.id; });
      if (!fs.length) return null;
      var d = fs.filter(function (f) { return done[f.id]; }).length;
      var pct = Math.round(d / fs.length * 100);
      return { s: s, d: d, n: fs.length, pct: pct };
    }).filter(Boolean);

    var totalDone = rows.reduce(function (a, r) { return a + r.d; }, 0);
    var totalAll = rows.reduce(function (a, r) { return a + r.n; }, 0);
    var quizVals = Object.keys(quiz).map(function (k) { return quiz[k] && quiz[k].best || 0; }).filter(function (v) { return v > 0; });
    var quizAvg = quizVals.length ? Math.round(quizVals.reduce(function (a, b) { return a + b; }, 0) / quizVals.length) : 0;

    var bars = rows.sort(function (a, b) { return b.pct - a.pct; }).map(function (r) {
      return '<div class="pc-row"><span class="pc-nm">' + esc(r.s.name) + '</span>'
        + '<span class="pc-bar"><i style="width:' + r.pct + '%;background:' + (r.s.color || '#C0532B') + '"></i></span>'
        + '<span class="pc-val"><bdi dir="ltr">' + ar(r.pct) + '٪</bdi></span></div>';
    }).join('');

    var days = [];
    var names = ['أحد', 'اتنين', 'تلات', 'أربع', 'خميس', 'جمعة', 'سبت'];
    for (var i = 6; i >= 0; i--) {
      var dt = new Date(Date.now() - i * 86400000);
      var key = dt.toISOString().slice(0, 10);
      days.push({ k: key, n: names[dt.getDay()], on: visits.indexOf(key) >= 0 });
    }
    var strip = days.map(function (d) {
      return '<div class="pc-day' + (d.on ? ' on' : '') + '"><i></i>' + esc(d.n) + '</div>';
    }).join('');
    var streak = 0;
    for (var j = days.length - 1; j >= 0; j--) { if (days[j].on) streak++; else break; }

    return '<div class="pc-card">'
      + '<div class="pc-h"><b>رسم التقدّم</b><span>من بياناتك على الجهاز ده</span></div>'
      + '<div class="pc-row" style="margin-top:0"><span class="pc-nm">كل المواد</span>'
      + '<span class="pc-bar"><i style="width:' + (totalAll ? Math.round(totalDone / totalAll * 100) : 0) + '%;background:#1F6F4A"></i></span>'
      + '<span class="pc-val"><bdi dir="ltr">' + ar(totalDone) + '/' + ar(totalAll) + '</bdi></span></div>'
      + bars
      + '<div class="pc-legend"><span>متوسط الكويزات: <b><bdi dir="ltr">' + ar(quizAvg) + '٪</bdi></b></span>'
      + '<span>سلسلة الأيام: <b>' + (streak ? ar(streak) + ' يوم' : 'لسه') + '</b></span></div>'
      + '<div class="pc-h" style="margin:14px 0 0"><b>آخر ٧ أيام</b><span>اليوم اللي دخلت فيه مسار</span></div>'
      + '<div class="pc-days">' + strip + '</div>'
      + '</div>';
  }

  function mount() {
    var host = document.getElementById('pbody');
    if (!host) return;
    if (document.getElementById('pcCard')) return;
    var html = build();
    if (!html) return;
    injectCSS();
    var d = document.createElement('div');
    d.id = 'pcCard';
    d.innerHTML = html;
    host.insertBefore(d, host.firstChild);
  }

  /* الصفحة بتبني محتواها من سكربت تاني — بنستنى لحد ما يظهر */
  var tries = 0;
  (function wait() {
    var host = document.getElementById('pbody');
    if (host && host.children.length) { mount(); return; }
    if (tries++ < 60) setTimeout(wait, 150);
  })();
  window.MASAR_PC = mount;
})();
