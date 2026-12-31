/* مسار — «رحلة الدرس»: غلاف + محطات + خريطة + تقدّم محفوظ.
   المحتوى إنجليزي أساسي، وتحته بلوك ترجمة عربي قابل للفتح. */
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
  var ORD = ['الأولى', 'التانية', 'التالتة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'التامنة'];

  var state = { cur: -1, done: {} };
  try {
    var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (raw && typeof raw.cur === 'number') { state.cur = raw.cur; state.done = raw.done || {}; }
  } catch (e) {}
  var isMobile = function () { return window.matchMedia('(max-width:900px)').matches; };
  var mapCollapsed = false;
  try {
    var storedMap = localStorage.getItem(MAPKEY);
    mapCollapsed = storedMap === 'closed' || (storedMap === null && isMobile());
  } catch (e) { mapCollapsed = isMobile(); }
  /* الترجمة: مفتوحة على الديسكتوب، مقفولة على الموبايل */
  var trOpen = !isMobile();

  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function doneCount() { return Object.keys(state.done).length; }
  function pct() {
    var total = J.stations.length + 1;
    return Math.min(100, Math.round(doneCount() / total * 100));
  }

  var root = document.createElement('section');
  root.className = 'jr';
  root.id = 'jr';

  function head() {
    return '<div class="jr-head">'
      + '<div class="jr-brand"><span class="jr-logo">م</span>'
      + '<span class="jr-brand-t"><b>مسار</b><i>AHMED FOUAD</i></span></div>'
      + '<div class="jr-headprog"><span>أنجزت <b>' + ar(pct()) + '٪</b> من الرحلة</span>'
      + (pct() > 0 ? '<div class="jr-bar"><i style="width:' + pct() + '%"></i></div>' : '') + '</div>'
      + '</div>';
  }

  /* النص العربي: نعزل أي مقطع لاتيني أو رياضي جواه عشان ترتيبه مايتلخبطش */
  function ar(s) {
    var t = esc(s);
    var M = 'A-Za-z0-9\u2212\u00B2\u00B3\u2081\u2082\u221A\u00BD+=()\\/.,\u00B7\\-\u00D7\u00F7';
    return t.replace(new RegExp('[' + M + '][' + M + '\\s]*', 'g'), function (m) {
      if (!/[A-Za-z0-9\u2212\u221A=]/.test(m)) return m;
      var cut = m.replace(/\s+$/, '');
      return '<bdi dir="ltr">' + cut + '</bdi>' + m.slice(cut.length);
    });
  }
  function trBox(inner) {
    return '<div class="jr-tr' + (trOpen ? ' is-open' : '') + '" data-tr>'
      + '<button type="button" class="jr-tr-b" data-trtoggle>'
      + '<span class="jr-tr-i">ع</span><span class="jr-tr-t">ترجمة <i>— الترجمة بالعربي</i></span>'
      + '<span class="jr-tr-x">▾</span></button>'
      + '<div class="jr-tr-body">' + inner + '</div></div>';
  }
  function tr(text) { return trBox('<p>' + ar(text) + '</p>'); }

  function cover() {
    return '<div class="jr-cover">'
      + '<div class="jr-kicker">' + esc(J.kicker || 'رحلة درس') + '</div>'
      + '<h1>' + esc(J.titleAr) + '</h1>'
      + '<div class="jr-en-title">' + esc(J.title) + '</div>'
      + '<p class="jr-p">' + esc(J.intro) + '</p>'
      + tr(J.introAr)
      + '<div class="jr-chips">'
      + '<span class="jr-chip">' + ar(J.stations.reduce(function (a, x) { return a + (x.min || 0); }, 0) || J.minutes) + ' دقيقة</span>'
      + '<span class="jr-chip">' + ar(J.stations.length) + ' محطات</span>'
      + '<span class="jr-chip">' + ar(J.stations.length + J.quiz.length) + ' سؤال تثبيت</span>'
      + '<span class="jr-chip">الشرح إنجليزي + ترجمة عربي</span>'
      + '</div>'
      + '<div class="jr-outcomes"><b>بعد الرحلة دي هتقدر…</b><ul dir="ltr">'
      + J.outcomes.map(function (o, k) {
        var en = Array.isArray(o) ? o[0] : o;
        var a2 = Array.isArray(o) ? o[1] : (J.outcomesAr || [])[k];
        return '<li><span class="jr-li-en"><b class="jr-tick">✓</b>' + esc(en) + '</span>'
          + (a2 ? '<span class="jr-li-ar">' + ar(a2) + '</span>' : '') + '</li>';
      }).join('')
      + '</ul></div>'
      + '<div class="jr-langkey"><b>مفتاح اللغة</b>'
      + '<div class="row"><span class="k mix">إنجليزي + ترجمة عربي</span>'
      + '<span class="d">كل حاجة في الرحلة: الشرح، الأمثلة، الأهداف، تنبيهات الامتحان، أسئلة وقفة التثبيت والكويز — إنجليزي أساسي وتحته العربي.</span></div>'
      + '<div class="row"><span class="k full">عربي كامل</span>'
      + '<span class="d">الاستثناء الوحيد: مادة الجودة ومادة حقوق الإنسان.</span></div></div>'
      + '<button type="button" class="jr-start" id="jrStart">يلا نبدأ الرحلة ←</button>'
      + '</div>';
  }

  function mapHTML() {
    var items = J.stations.map(function (s, i) {
      var cls = (state.cur === i ? 'on ' : '') + (state.done[s.id] ? 'done' : '');
      return '<li class="' + cls.trim() + '"><button type="button" data-go="' + i + '">'
        + '<span class="n">' + (state.done[s.id] ? '✓' : ar(i + 1)) + '</span>'
        + '<span class="nm"><b>' + esc(s.titleAr) + '</b><i>' + esc(s.title) + '</i></span>'
        + '<span class="mn">' + ar(s.min) + 'د</span></button></li>';
    }).join('');
    var sumCls = state.cur === J.stations.length ? 'on' : '';
    items += '<li class="' + sumCls + '"><button type="button" data-go="' + J.stations.length + '">'
      + '<span class="n">★</span><span class="nm"><b>الخلاصة والمراجعة</b><i>Summary &amp; quiz</i></span></button></li>';
    return '<aside class="jr-map' + (mapCollapsed && isMobile() ? ' is-collapsed' : '') + '" id="jrMap">'
      + '<div class="jr-map-h"><span>خريطة الرحلة</span>'
      + '<span class="jr-map-sub" id="jrMapSub">' + ar(Math.max(1, state.cur + 1)) + ' من ' + ar(J.stations.length + 1) + ' · أنجزت ' + ar(pct()) + '٪</span>'
      + '<button type="button" id="jrMapToggle" aria-label="فتح أو قفل خريطة الرحلة">' + (mapCollapsed ? '▾' : '▴') + '</button></div>'
      + '<ul class="jr-map-list" id="jrMapList">' + items + '</ul>'
      + '<button type="button" class="jr-alltr" id="jrAllTr">' + (trOpen ? 'إخفاء كل الترجمات' : 'إظهار كل الترجمات') + '</button>'
      + '<div class="jr-key">'
      + '<span><i style="background:#4B3BD6"></i>تعريف</span>'
      + '<span><i style="background:#0A7A66"></i>مثال وتطبيق</span>'
      + '<span><i style="background:#A63A1C"></i>فخ في الامتحان</span>'
      + '<span><i style="background:#7A2E9E"></i>مصطلح إنجليزي مهم</span></div>'
      + '</aside>';
  }

  function stationHTML(i) {
    var s = J.stations[i];
    var opts = s.check.options.map(function (o, k) {
      var en = typeof o === 'string' ? o : o.en;
      var a2 = typeof o === 'string' ? '' : (o.ar || '');
      return '<button type="button" class="jr-opt" data-opt="' + k + '">'
        + '<bdi dir="ltr" class="o-en">' + esc(en) + '</bdi>'
        + (a2 ? '<i class="o-ar">' + ar(a2) + '</i>' : '') + '</button>';
    }).join('');
    var steps = (s.example ? s.example.steps : []).map(function (st, k) {
      return '<div class="jr-step"><button type="button" data-step="' + k + '">'
        + '<bdi dir="ltr" class="jr-st-q">' + esc(st.q) + '</bdi>'
        + (st.qAr ? '<i class="jr-ar">' + ar(st.qAr) + '</i>' : '') + '</button>'
        + '<div class="sol"><bdi dir="ltr" class="jr-st-a">' + esc(st.a) + '</bdi>'
        + (st.aAr ? '<i class="jr-ar">' + ar(st.aAr) + '</i>' : '') + '</div></div>';
    }).join('');
    return '<div class="jr-station">'
      + '<div class="jr-st-h"><span class="jr-st-n">' + ar(i + 1) + '</span>'
      + '<div><div class="jr-st-k">المحطة ' + (ORD[i] || ar(i + 1)) + '</div>'
      + '<h2>' + esc(s.titleAr) + '</h2><div class="jr-en">' + esc(s.title) + '</div></div>'
      + '</div>'
      + figureHTML(s)
      + '<div class="jr-tags"><span class="jr-tag def">تعريف</span>'
      + '<span class="jr-tag term">مصطلح إنجليزي مهم</span></div>'
      + '<p class="jr-p">' + esc(s.body) + '</p>'
      + tr(s.bodyAr)
      + (s.term ? '<div class="jr-term"><span class="q">مصطلح إنجليزي مهم</span>'
        + '<bdi dir="ltr" class="en">' + esc(s.term.en) + '</bdi>'
        + '<span class="ar">' + esc(s.term.ar) + '</span></div>' : '')
      + '<div class="jr-check" data-ans="' + s.check.answer + '"><b>وقفة تثبيت</b>'
      + '<div class="jr-q-en" dir="ltr">' + esc(s.check.q) + '</div>'
      + (s.check.qAr ? '<div class="jr-q-ar">' + ar(s.check.qAr) + '</div>' : '')
      + opts
      + '<div class="jr-chk-btns">'
      + (s.check.hint ? '<button type="button" class="jr-hint-b" data-hint>تلميح</button>' : '')
      + '<button type="button" class="jr-reveal" data-reveal>شوف الإجابة</button></div>'
      + (s.check.hint ? '<div class="jr-hint"><p class="jr-p" dir="ltr">' + esc(s.check.hint) + '</p>'
        + (s.check.hintAr ? '<p class="jr-why-ar">' + ar(s.check.hintAr) + '</p>' : '') + '</div>' : '')
      + '<div class="jr-why"><p class="jr-p" dir="ltr">' + esc(s.check.why) + '</p>'
      + (s.check.whyAr ? '<p class="jr-why-ar">' + ar(s.check.whyAr) + '</p>' : '') + '</div></div>'
      + (s.example ? '<div class="jr-tags"><span class="jr-tag ex">مثال وتطبيق</span></div>'
        + '<div class="jr-ex"><b><bdi dir="ltr">' + esc(s.example.title) + '</bdi>'
        + (s.example.titleAr ? '<i class="jr-ar">' + ar(s.example.titleAr) + '</i>' : '') + '</b>' + steps + '</div>' : '')
      + (s.exam ? '<div class="jr-tags"><span class="jr-tag trap">فخ في الامتحان</span></div>'
        + '<div class="jr-exam"><b>خيالك في الامتحان</b>'
        + '<p class="jr-p" dir="ltr">' + esc(s.exam) + '</p>'
        + (s.examAr ? tr(s.examAr) : '') + '</div>' : '')
      + '<div class="jr-nav"><button type="button" data-nav="prev">السابق</button>'
      + '<button type="button" class="pri" data-nav="next">' + (i === J.stations.length - 1 ? 'الخلاصة والمراجعة' : 'المحطة اللي بعدها') + '</button></div>'
      + '</div>';
  }


  /* ---------- صور توضيحية SVG (بدون أي أصل خارجي) ---------- */
  function grid() {
    var g = '', i;
    for (i = 90; i <= 330; i += 30) g += '<line x1="' + i + '" y1="20" x2="' + i + '" y2="170"/>';
    for (i = 20; i <= 170; i += 30) g += '<line x1="60" y1="' + i + '" x2="340" y2="' + i + '"/>';
    return g;
  }
  function axes() {
    return '<g stroke="#B9B2D6" stroke-width="1.6" fill="none">'
      + '<line x1="40" y1="170" x2="344" y2="170" marker-end="url(#jrAh)"/>'
      + '<line x1="60" y1="192" x2="60" y2="18" marker-end="url(#jrAh)"/></g>'
      + '<text x="348" y="174" class="jrs-l">x</text>'
      + '<text x="52" y="16" class="jrs-l">y</text>';
  }
  function axes0(k) {
    if (k === 'slope' || k === 'intercept' || k === 'pointslope' || k === 'interceptform' || k === 'parallel' || k === 'distance') {
      return '<g stroke="#EFEBFB" stroke-width="1">' + grid() + '</g>' + axes();
    }
    return '';
  }
  function figureHTML(s) {
    var k = s.kind || 'slope';
    var body = '';
    if (k === 'slope') {
      body = '<line x1="80" y1="164" x2="320" y2="40" class="jrs-line"/>'
        + '<path d="M110 150 L290 150 L290 60" class="jrs-dash" fill="none"/>'
        + '<circle cx="110" cy="150" r="4.5" class="jrs-pt"/><circle cx="290" cy="60" r="4.5" class="jrs-pt"/>'
        + '<text x="112" y="144" class="jrs-t">A</text><text x="296" y="58" class="jrs-t">B</text>'
        + '<text x="196" y="166" class="jrs-l">run = x₂ − x₁</text>'
        + '<text x="296" y="108" class="jrs-l">rise = y₂ − y₁</text>';
    } else if (k === 'intercept') {
      body = '<line x1="60" y1="66" x2="330" y2="152" class="jrs-line"/>'
        + '<circle cx="60" cy="66" r="4.5" class="jrs-pt"/>'
        + '<text x="40" y="62" class="jrs-t">c</text>'
        + '<text x="200" y="104" class="jrs-l">y = m x + c</text>'
        + '<path d="M60 66 L120 66 L120 82" class="jrs-dash" fill="none"/>'
        + '<text x="126" y="78" class="jrs-l">1 step</text>';
    } else if (k === 'pointslope') {
      body = '<line x1="80" y1="158" x2="326" y2="46" class="jrs-line"/>'
        + '<circle cx="176" cy="118" r="5" class="jrs-pt"/>'
        + '<text x="184" y="112" class="jrs-t">(x₁, y₁)</text>'
        + '<path d="M176 118 L266 118 L266 82" class="jrs-dash" fill="none"/>'
        + '<text x="190" y="134" class="jrs-l">m = rise / run</text>';
    } else if (k === 'interceptform') {
      body = '<line x1="60" y1="56" x2="286" y2="170" class="jrs-line"/>'
        + '<circle cx="60" cy="56" r="4.5" class="jrs-pt"/><circle cx="286" cy="170" r="4.5" class="jrs-pt"/>'
        + '<text x="42" y="52" class="jrs-t">b</text><text x="290" y="186" class="jrs-t">a</text>'
        + '<text x="150" y="96" class="jrs-l">x / a + y / b = 1</text>';
    } else if (k === 'parallel') {
      body = '<line x1="86" y1="132" x2="330" y2="52" class="jrs-line"/>'
        + '<line x1="86" y1="170" x2="330" y2="90" class="jrs-line"/>'
        + '<line x1="196" y1="34" x2="228" y2="126" class="jrs-line jrs-alt"/>'
        + '<path d="M204 90 L216 86 L220 98" class="jrs-dash" fill="none"/>'
        + '<text x="240" y="70" class="jrs-l">m₁ = m₂</text>'
        + '<text x="240" y="112" class="jrs-l">m₁ · m₂ = −1</text>';
    } else if (k === 'stages') {
      var st = s.stages || [], n = st.length, cols = n <= 4 ? n : 3, rows = Math.ceil(n / cols);
      var bw = n <= 4 ? 78 : 100, bh = 40, gapx = 14, gapy = 40;
      var totalW = cols * bw + (cols - 1) * gapx, x0 = (360 - totalW) / 2, y0 = 46;
      body = '';
      for (var si2 = 0; si2 < n; si2++) {
        var col = si2 % cols, row = Math.floor(si2 / cols);
        var bx = x0 + col * (bw + gapx), by = y0 + row * (bh + gapy);
        body += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="10" class="jrs-box"/>'
          + '<text x="' + (bx + 8) + '" y="' + (by + 18) + '" class="jrs-l">' + (si2 + 1) + '</text>'
          + '<text x="' + (bx + 6) + '" y="' + (by + 33) + '" class="jrs-t" style="font-size:9.5px">' + esc(st[si2]).slice(0, 22) + '</text>';
        if (col < cols - 1 && si2 < n - 1) {
          body += '<line x1="' + (bx + bw) + '" y1="' + (by + bh / 2) + '" x2="' + (bx + bw + gapx - 3) + '" y2="' + (by + bh / 2) + '" class="jrs-line"/>';
        }
      }
    } else if (k === 'gates') {
      body = '<rect x="52" y="74" width="256" height="98" rx="10" class="jrs-wall"/>';
      for (var gi = 0; gi < 6; gi++) {
        var gx = 66 + gi * 40;
        body += '<path d="M' + gx + ' 172 L' + gx + ' 126 A14 14 0 0 1 ' + (gx + 28) + ' 126 L' + (gx + 28) + ' 172 Z" class="jrs-gate"/>'
          + '<text x="' + (gx + 10) + '" y="66" class="jrs-l">' + (gi + 1) + '</text>';
      }
      body += '<text x="150" y="192" class="jrs-l">lock one gate = chain stops</text>';
    } else if (k === 'shield') {
      body = '<path d="M150 34 L232 62 V118 C232 152 196 174 150 184 C104 174 68 152 68 118 V62 Z" class="jrs-shield"/>';
      for (var si = 0; si < 4; si++) {
        body += '<path d="M' + (100 + (si % 2) * 46) + ' ' + (86 + Math.floor(si / 2) * 34) + ' l7 8 l13 -16" class="jrs-tick"/>';
      }
      body += '<text x="248" y="86" class="jrs-l">prevent</text><text x="248" y="110" class="jrs-l">break</text>'
        + '<text x="248" y="134" class="jrs-l">reduce</text><text x="248" y="158" class="jrs-l">protect</text>';
    } else if (k === 'chain') {
      var lbl = ['Agent', 'Reservoir', 'Exit', 'Transmit', 'Entry', 'Host'];
      body = '';
      for (var ci = 0; ci < 6; ci++) {
        var cx = 52 + ci * 51;
        if (ci < 5) body += '<line x1="' + (cx + 18) + '" y1="100" x2="' + (cx + 33) + '" y2="100" class="jrs-dash"/>';
        body += '<circle cx="' + cx + '" cy="100" r="17" class="jrs-node"/>'
          + '<text x="' + (cx - 3) + '" y="104" class="jrs-t" fill="#fff">' + (ci + 1) + '</text>'
          + '<text x="' + (cx - 24) + '" y="134" class="jrs-l">' + lbl[ci] + '</text>';
      }
      body += '<text x="88" y="170" class="jrs-l">six links, one chain</text>';
    } else if (k === 'transmit') {
      body = '<circle cx="80" cy="62" r="14" class="jrs-node"/><circle cx="200" cy="62" r="14" class="jrs-node"/>'
        + '<line x1="98" y1="62" x2="180" y2="62" class="jrs-line" marker-end="url(#jrAh)"/>'
        + '<text x="96" y="40" class="jrs-l">direct · droplets, contact</text>'
        + '<circle cx="80" cy="140" r="14" class="jrs-node"/>'
        + '<rect x="152" y="120" width="40" height="40" rx="8" class="jrs-box"/>'
        + '<circle cx="264" cy="140" r="14" class="jrs-node"/>'
        + '<line x1="98" y1="140" x2="146" y2="140" class="jrs-line"/><line x1="196" y1="140" x2="246" y2="140" class="jrs-line"/>'
        + '<text x="212" y="112" class="jrs-l">vehicle</text>'
        + '<text x="96" y="182" class="jrs-l">indirect · air, water, food, insects</text>';
    } else if (k === 'host') {
      body = '<circle cx="96" cy="72" r="20" class="jrs-node"/><path d="M66 170 C66 126 126 126 126 170" class="jrs-body"/>';
      var fac = ['age', 'immunity', 'chronic disease', 'nutrition', 'vaccination'];
      for (var fi = 0; fi < 5; fi++) {
        body += '<rect x="168" y="' + (40 + fi * 26) + '" width="150" height="20" rx="10" class="jrs-box"/>'
          + '<text x="176" y="' + (54 + fi * 26) + '" class="jrs-l">' + fac[fi] + '</text>';
      }
    } else if (k === 'cycle') {
      body = '<circle cx="104" cy="66" r="16" class="jrs-node"/><text x="84" y="42" class="jrs-l">mosquito</text>'
        + '<circle cx="248" cy="66" r="16" class="jrs-node"/><text x="238" y="42" class="jrs-l">person</text>'
        + '<circle cx="248" cy="150" r="16" class="jrs-node"/><text x="238" y="182" class="jrs-l">liver</text>'
        + '<circle cx="104" cy="150" r="16" class="jrs-node"/><text x="76" y="182" class="jrs-l">red cells</text>'
        + '<line x1="122" y1="66" x2="228" y2="66" class="jrs-line"/>'
        + '<line x1="248" y1="84" x2="248" y2="130" class="jrs-line"/>'
        + '<line x1="230" y1="150" x2="124" y2="150" class="jrs-line"/>'
        + '<line x1="104" y1="132" x2="104" y2="84" class="jrs-line"/>';
    } else {
      body = '<line x1="110" y1="140" x2="260" y2="70" class="jrs-line"/>'
        + '<path d="M110 140 L260 140 L260 70" class="jrs-dash" fill="none"/>'
        + '<circle cx="110" cy="140" r="4.5" class="jrs-pt"/><circle cx="260" cy="70" r="4.5" class="jrs-pt"/>'
        + '<text x="96" y="156" class="jrs-t">A</text><text x="266" y="66" class="jrs-t">B</text>'
        + '<text x="170" y="156" class="jrs-l">run</text><text x="266" y="110" class="jrs-l">rise</text>'
        + '<text x="168" y="96" class="jrs-l">d</text>';
    }
    if (s.img) {
      return '<figure class="jr-fig"><img class="jr-img" src="' + esc(s.img) + '" alt="' + esc(s.cap || s.title) + '" loading="lazy">'
        + (s.cap ? '<figcaption><bdi dir="ltr" class="cap-en">' + esc(s.cap) + '</bdi>'
          + (s.capAr ? '<i class="cap-ar">' + ar(s.capAr) + '</i>' : '') + '</figcaption>' : '')
        + '</figure>';
    }
    return '<figure class="jr-fig"><svg class="jr-svg" viewBox="0 0 360 200" role="img" aria-label="'
      + esc(s.title) + '">'
      + '<defs><marker id="jrAh" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">'
      + '<path d="M0,0 L6,3 L0,6 z" fill="#B9B2D6"/></marker></defs>'
      + '<g stroke="#EFEBFB" stroke-width="1">' + grid() + '</g>'
      + axes0(k) + body + '</svg>'
      + (s.cap ? '<figcaption><bdi dir="ltr" class="cap-en">' + esc(s.cap) + '</bdi>'
        + (s.capAr ? '<i class="cap-ar">' + ar(s.capAr) + '</i>' : '') + '</figcaption>' : '')
      + '</figure>';
  }

  function summaryHTML() {
    var q = J.quiz.map(function (x, k) {
      var o = x.options.map(function (v, j) {
        var en = typeof v === 'string' ? v : v.en;
        var a2 = typeof v === 'string' ? '' : (v.ar || '');
        return '<button type="button" class="jr-opt" data-q="' + k + '" data-opt="' + j + '">'
          + '<bdi dir="ltr" class="o-en">' + esc(en) + '</bdi>'
          + (a2 ? '<i class="o-ar">' + ar(a2) + '</i>' : '') + '</button>';
      }).join('');
      return '<div class="jr-quiz" data-ans="' + x.answer + '">'
        + '<div class="jr-q-en" dir="ltr">' + ar(k + 1) + '. ' + esc(x.q) + '</div>'
        + (x.qAr ? tr(x.qAr) : '') + o
        + '<div class="jr-why"><p class="jr-p" dir="ltr">' + esc(x.why || '') + '</p>'
        + (x.whyAr ? '<p class="jr-why-ar">' + ar(x.whyAr) + '</p>' : '') + '</div></div>';
    }).join('');
    return '<div class="jr-sum"><h2>الخلاصة والمراجعة</h2>'
      + '<div class="jr-tags"><span class="jr-tag def">تعريف</span></div>'
      + '<ul class="jr-sum-en" dir="ltr">' + J.summary.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>'
      + (J.summaryAr ? trBox('<ul class="jr-ar-list" dir="rtl">' + J.summaryAr.map(function (x) { return '<li>' + ar(x) + '</li>'; }).join('') + '</ul>') : '')
      + '<div class="jr-tags"><span class="jr-tag ex">مثال وتطبيق</span></div>'
      + '<b class="jr-quiz-lbl">كويز سريع — الإجابة مخفية لحد ما تدوس</b>'
      + q
      + '<div class="jr-nav"><button type="button" data-nav="prev">رجوع للمحطة الأخيرة</button>'
      + '<button type="button" class="pri" data-nav="restart">ابدأ الرحلة من الأول</button></div></div>';
  }

  function render(scroll) {
    var body;
    if (state.cur < 0) body = cover();
    else if (state.cur >= J.stations.length) body = summaryHTML();
    else body = stationHTML(state.cur);
    root.innerHTML = head() + '<div class="jr-body' + (state.cur < 0 ? ' no-map' : '') + '">'
      + (state.cur < 0 ? '' : mapHTML()) + '<div class="jr-main">' + body + '</div></div>';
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

    var all = root.querySelector('#jrAllTr');
    if (all) all.onclick = function () {
      var boxes = root.querySelectorAll('[data-tr]');
      var anyClosed = false;
      boxes.forEach(function (b) { if (!b.classList.contains('is-open')) anyClosed = true; });
      trOpen = anyClosed;
      boxes.forEach(function (b) { b.classList.toggle('is-open', trOpen); });
      all.textContent = trOpen ? 'إخفاء كل الترجمات' : 'إظهار كل الترجمات';
    };

    root.querySelectorAll('[data-trtoggle]').forEach(function (b) {
      b.onclick = function () {
        var box = b.closest('[data-tr]');
        box.classList.toggle('is-open');
        var allb = root.querySelector('#jrAllTr');
        if (allb) {
          var anyClosed = false;
          root.querySelectorAll('[data-tr]').forEach(function (x) { if (!x.classList.contains('is-open')) anyClosed = true; });
          allb.textContent = anyClosed ? 'إظهار كل الترجمات' : 'إخفاء كل الترجمات';
        }
      };
    });

    root.querySelectorAll('[data-go]').forEach(function (b) {
      b.onclick = function () {
        var i = +b.getAttribute('data-go');
        state.cur = i;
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

    root.querySelectorAll('[data-hint]').forEach(function (b) {
      b.onclick = function () {
        var box = b.closest('.jr-check');
        var h = box && box.querySelector('.jr-hint');
        if (h) h.classList.toggle('on');
      };
    });
    root.querySelectorAll('[data-reveal]').forEach(function (b) {
      b.onclick = function () {
        var box = b.closest('.jr-check');
        if (!box) return;
        var ans = +box.getAttribute('data-ans');
        box.dataset.locked = '1';
        box.querySelectorAll('.jr-opt').forEach(function (x, j) { if (j === ans) x.classList.add('ok'); });
        var why = box.querySelector('.jr-why');
        if (why) why.classList.add('on');
      };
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
    /* في صفحات الرحلات الهيدر القديم بيتشال خالص — هيدر الرحلة هو الهيدر */
    function dropOldTop() {
      var t = document.querySelector('.lh-top');
      if (t && t.parentNode) t.parentNode.removeChild(t);
    }
    dropOldTop(); setTimeout(dropOldTop, 500); setTimeout(dropOldTop, 1600); setTimeout(dropOldTop, 3200);
    /* مسافة سفلية بقدر البار الثابت «ابدأ الكويز» — وإلا بيغطي آخر سطر */
    function padBottom() {
      var b = document.querySelector('.lh-bar');
      var h = b ? Math.round(b.getBoundingClientRect().height) : 0;
      document.documentElement.style.setProperty('--jr-dock', (h || 68) + 'px');
    }
    padBottom(); setTimeout(padBottom, 700); setTimeout(padBottom, 2000);
    window.addEventListener('resize', padBottom);
    var first = wrap.firstElementChild;
    if (first) wrap.insertBefore(root, first); else wrap.appendChild(root);
    render(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
