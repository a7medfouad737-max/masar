/* مسار — ميزة «نقاط ضعفك»: أضعف المواضيع بالنسبة، وزرار يرجعك للي غلطت فيه */
(function () {
  'use strict';
  var head = document.getElementById('whead');
  var body = document.getElementById('wbody');
  if (!head || !body) return;

  var KEY = 'masar.v1';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function nPts(n) { return n === 1 ? 'نقطة واحدة' : (n === 2 ? 'نقطتين' : ar(n) + ' نقاط'); }
  function nWeak(n) { return n === 1 ? 'أضعف نقطة عندك دلوقتي' : (n === 2 ? 'أضعف نقطتين عندك دلوقتي' : 'أضعف ' + ar(n) + ' عندك دلوقتي'); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }

  var S = load();
  var quiz = S.quiz || {}, mist = S.mist || {};
  var FILES = window.FILES || [], SUBJ = window.SUBJECTS || [];

  /* عدد الغلطات لكل محاضرة */
  var hits = {};
  Object.keys(mist).forEach(function (k) {
    var m = mist[k] || {};
    if (!m.id) return;
    hits[m.id] = (hits[m.id] || 0) + (m.hits || 1);
  });

  /* ضعف كل محاضرة: كويز وحش + غلطات */
  function rowsFor(subjectId) {
    return FILES.filter(function (f) { return f.subject === subjectId; }).map(function (f) {
      var q = quiz[f.id] || null, h = hits[f.id] || 0;
      var best = q && typeof q.best === 'number' ? q.best : (q && q.quick ? q.quick : null);
      if (best === null && !h) return null;
      var score = (best === null ? 45 : (100 - best)) + h * 12;
      return { f: f, best: best, hits: h, score: score };
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).slice(0, 3);
  }

  var all = [];
  SUBJ.forEach(function (s) {
    var rows = rowsFor(s.id);
    if (rows.length) all.push({ s: s, rows: rows });
  });
  var flat = [];
  all.forEach(function (g) { g.rows.forEach(function (r) { flat.push({ s: g.s, r: r }); }); });
  flat.sort(function (a, b) { return b.r.score - a.r.score; });
  var top = flat.slice(0, 3);

  head.innerHTML = '<div class="wk-head">'
    + '<a class="wk-back" href="index.html">→ الرئيسية</a>'
    + '<h1 class="wk-h1">نقاط ضعفك</h1>'
    + '<p class="wk-sub">محسوبة من كويزاتك وغلطاتك: اللي درجتك فيه أقل واللي غلطت فيه أكتر بيطلع فوق. اضغط على أي واحد يرجّعك للي غلطت فيه بالظبط.</p>'
    + '</div>';

  if (!flat.length) {
    body.innerHTML = '<div class="wk-empty">لسه مفيش بيانات كفاية. اعمل كويز على أي محاضرة، واللي هتغلط فيه هيظهر هنا.</div>';
    return;
  }

  function rowHTML(t, i, color) {
    var f = t.f;
    var sub = [];
    if (t.best !== null) sub.push('أحسن نتيجة ' + ar(t.best) + '٪');
    if (t.hits) sub.push(ar(t.hits) + ' غلطة');
    var pct = Math.min(100, Math.max(8, 100 - (t.best === null ? 50 : t.best)));
    return '<div class="wk-row">'
      + '<span class="wk-n">' + ar(i + 1) + '</span>'
      + '<span class="wk-t"><b>' + esc(f.title || f.id) + (f.id === weakestId ? '<em class="wk-weak">الأضعف</em>' : '') + '</b><span>' + esc(sub.join(' · ')) + '</span>'
      +   '<span class="wk-bar"><i style="width:' + pct + '%' + (color ? ';background:' + color : '') + '"></i></span></span>'
      + '<a class="wk-go" href="lesson.html?subject=' + encodeURIComponent(f.subject) + '&id=' + encodeURIComponent(f.id) + '">راجعها</a>'
      + '</div>';
  }

  /* مفيش صندوق مكرر: أول صف هو الأضعف وبيتعلّم عليه */
  var weakestId = top.length ? top[0].r.f.id : null;

  var groups = all.map(function (g) {
    return '<div class="wk-h2"><b>' + esc(g.s.name) + '</b><span>' + nPts(g.rows.length) + '</span></div>'
      + '<div class="wk-card">' + g.rows.map(function (r, i) { return rowHTML(r, i, g.s.color); }).join('') + '</div>';
  }).join('');

  body.innerHTML = groups
    + '<p class="wk-sub" style="margin:12px 2px 0">ضعف المحاضرة بيتحسب من درجتك في الكويز ومن عدد الغلطات فيها. كل ما تعمل كويز جديد الأرقام بتتحدّث.</p>';
})();
