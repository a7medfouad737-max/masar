/* مسار — ميزة «مراجعة ٥ دقايق»: أهم ٥ نقط من المحاضرة + ٥ أسئلة بمؤقت ٥ دقايق */
(function () {
  'use strict';
  var head = document.getElementById('fhead');
  var body = document.getElementById('fbody');
  if (!head || !body) return;

  var KEY = 'masar.v1', FK = 'masar.five.v1', SECS = 300;
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function load(k) { try { return JSON.parse(localStorage.getItem(k) || '{}'); } catch (e) { return {}; } }
  function save(k, o) { try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) { } }

  var S = load(KEY), F = load(FK);
  var FILES = window.FILES || [];
  var QB = window.MASAR_QBANK || {};
  var LES = window.LESSONS || {};

  /* دروس ليها ٥ أسئلة على الأقل */
  var pool = FILES.filter(function (f) { return (QB[f.id] || []).length >= 5; });
  if (!pool.length) {
    head.innerHTML = '<div class="fv-head"><a class="fv-back" href="index.html">→ الرئيسية</a><h1 class="fv-h1">مراجعة ٥ دقايق</h1></div>';
    body.innerHTML = '<div class="fv-empty">مفيش محاضرة فيها ٥ أسئلة لسه. جرّب «بنك الأسئلة».</div>';
    return;
  }

  var pick = location.hash.replace('#', '') || '';
  var current = pool.filter(function (f) { return f.id === pick; })[0];
  if (!current) {
    /* أول محاضرة لسه ما ذاكرتهاش، وإلا أول واحدة */
    var done = S.done || {};
    current = pool.filter(function (f) { return !done[f.id]; })[0] || pool[0];
  }


  /* النقاط بتيجي من المحاضرة فيها كسور وأسس؛ بنعرضها زي ما هي بدل ما نلغيها نص */
  function clean(html) {
    var d = document.createElement('div');
    d.innerHTML = String(html == null ? '' : html);
    d.querySelectorAll('script,style,iframe,object,embed,img,svg').forEach(function (n) { n.remove(); });
    d.querySelectorAll('*').forEach(function (n) {
      Array.prototype.slice.call(n.attributes).forEach(function (a) {
        if (/^on/i.test(a.name) || a.name === 'href' || a.name === 'src') n.removeAttribute(a.name);
      });
    });
    return d.innerHTML.replace(/\s+/g, ' ').trim();
  }

  function txt(s) {
    var d = document.createElement('div');
    d.innerHTML = String(s == null ? '' : s);
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function pointsOf(f) {
    var L = LES[f.id] || {};
    var out = [];
    (L.blocks || []).forEach(function (b) {
      if (out.length >= 5) return;
      if (b.items && b.items.length) {
        b.items.forEach(function (it) {
          if (out.length >= 5) return;
          var raw = Array.isArray(it) ? (it[1] || it[0]) : (it.ar || it.en || it);
          if (txt(raw)) out.push(raw);   /* بنحفظ الـ HTML عشان الكسور تفضل كسور */
        });
      } else {
        var raw2 = b.ar || b.en || '';
        if (txt(raw2) && b.t !== 'h') out.push(raw2);
      }
    });
    if (!out.length) out.push(f.title || 'المحاضرة');
    return out.slice(0, 5);
  }
  function qsOf(f) { return (QB[f.id] || []).slice(0, 5); }

  var state = { running: false, left: SECS, tick: null, answers: {}, done: false };

  function headHTML() {
    return '<div class="fv-head">'
      + '<a class="fv-back" href="index.html">→ الرئيسية</a>'
      + '<h1 class="fv-h1">مراجعة ٥ دقايق</h1>'
      + '<p class="fv-sub">أهم ٥ نقط في المحاضرة، وبعدهم ٥ أسئلة. المؤقت ٥ دقايق — لو خلص قبل ما تخلص، بنوقف ونحسب اللي جاوبته.</p>'
      + '</div>';
  }

  function pickHTML() {
    var done = S.done || {};
    return '<div class="fv-card">'
      + '<select class="fv-pick" id="fvPick">'
      + pool.map(function (f) {
        var s = (window.SUBJECTS || []).filter(function (x) { return x.id === f.subject; })[0] || {};
        var mark = done[f.id] ? '✓ ' : '';
        return '<option value="' + esc(f.id) + '"' + (f.id === current.id ? ' selected' : '') + '>' + mark + esc(s.name || '') + ' · ' + esc(f.title || f.id) + '</option>';
      }).join('')
      + '</select>'
      + '</div>';
  }

  function drawIdle() {
    var pts = pointsOf(current), qs = qsOf(current);
    var last = F[current.id];
    body.innerHTML = pickHTML()
      + '<div class="fv-card">'
      +   '<div class="fv-timer"><span class="fv-clock">' + clockTxt(SECS) + '</span><span class="fv-chip">' + ar(qs.length) + ' أسئلة</span></div>'
      +   (last ? '<div class="fv-sub" style="margin:0 0 8px">آخر مرة: ' + ar(last.score) + ' من ' + ar(last.of) + ' في ' + ar(Math.floor(last.secs / 60)) + ':' + (last.secs % 60 < 10 ? '٠' : '') + ar(last.secs % 60) + '</div>' : '')
      +   '<button class="fv-btn" id="fvStart" type="button">ابدأ الـ٥ دقايق</button>'
      + '</div>'
      + '<div class="fv-h2"><b>أهم ٥ نقط</b><span>' + esc(current.title || '') + '</span></div>'
      + '<div class="fv-card">' + pts.map(function (p, i) {
        return '<div class="fv-pt"><span class="fv-n">' + ar(i + 1) + '</span><p>' + clean(p) + '</p></div>';
      }).join('') + '</div>';
    var sel = document.getElementById('fvPick');
    if (sel) sel.onchange = function () { location.hash = sel.value; location.reload(); };
    var st = document.getElementById('fvStart');
    if (st) st.onclick = start;
  }

  function clockTxt(s) {
    var m = Math.floor(s / 60), r = s % 60;
    return ar((m < 10 ? '0' + m : '' + m) + ':' + (r < 10 ? '0' + r : '' + r));
  }

  function start() {
    state = { running: true, left: SECS, tick: null, answers: {}, done: false };
    drawRun();
    state.tick = setInterval(function () {
      state.left--;
      var el = document.getElementById('fvClock');
      if (el) { el.textContent = clockTxt(Math.max(0, state.left)); el.className = 'fv-clock' + (state.left <= 60 ? ' low' : ''); }
      if (state.left <= 0) finish();
    }, 1000);
  }

  function drawRun() {
    var qs = qsOf(current);
    body.innerHTML = pickHTML()
      + '<div class="fv-card"><div class="fv-timer">'
      +   '<span class="fv-clock" id="fvClock">' + clockTxt(SECS) + '</span>'
      +   '<span class="fv-chip" id="fvProg">٠ / ' + ar(qs.length) + '</span>'
      + '</div>'
      + '<button class="fv-btn ghost" id="fvStop" type="button">وقّف وخلّص</button></div>'
      + qs.map(function (q, qi) {
        return '<div class="fv-q" data-q="' + qi + '">'
          + '<b>' + ar(qi + 1) + '. ' + esc(q.qAr || q.q) + '</b>'
          + (q.optAr || q.opts).map(function (o, oi) {
            return '<button class="fv-o" type="button" data-q="' + qi + '" data-o="' + oi + '">' + esc(o) + '</button>';
          }).join('')
          + '</div>';
      }).join('');
    var sel = document.getElementById('fvPick');
    if (sel) sel.onchange = function () { clearInterval(state.tick); location.hash = sel.value; location.reload(); };
    document.getElementById('fvStop').onclick = finish;
    body.querySelectorAll('.fv-o').forEach(function (b) {
      b.onclick = function () { answer(+b.getAttribute('data-q'), +b.getAttribute('data-o')); };
    });
  }

  function answer(qi, oi) {
    if (state.answers[qi] !== undefined) return;
    var qs = qsOf(current), q = qs[qi];
    state.answers[qi] = oi;
    var card = body.querySelector('.fv-q[data-q="' + qi + '"]');
    if (card) {
      card.querySelectorAll('.fv-o').forEach(function (b) {
        var i = +b.getAttribute('data-o');
        b.classList.toggle('ok', i === q.a);
        b.classList.toggle('bad', i === oi && oi !== q.a);
      });
    }
    var n = Object.keys(state.answers).length;
    var pr = document.getElementById('fvProg');
    if (pr) pr.textContent = ar(n) + ' / ' + ar(qs.length);
    if (n === qs.length) setTimeout(finish, 600);
  }

  function finish() {
    if (state.done) return;
    state.done = true;
    clearInterval(state.tick);
    var qs = qsOf(current), score = 0;
    Object.keys(state.answers).forEach(function (k) { if (state.answers[k] === qs[+k].a) score++; });
    var secs = SECS - Math.max(0, state.left);
    F[current.id] = { score: score, of: qs.length, secs: secs, at: Date.now() };
    save(FK, F);
    body.innerHTML = '<div class="fv-score"><b>' + ar(score) + ' من ' + ar(qs.length) + '</b>'
      + '<span>خلّصت في ' + clockTxt(secs) + '</span></div>'
      + '<button class="fv-btn" id="fvAgain" type="button">جرّب تاني</button>'
      + '<a class="fv-btn ghost" style="display:block;text-align:center;text-decoration:none;margin-top:8px" href="lesson.html?subject=' + encodeURIComponent(current.subject) + '&id=' + encodeURIComponent(current.id) + '">افتح المحاضرة</a>'
      + '<div class="fv-card" style="margin-top:10px;margin-bottom:170px">'
      +   '<div class="fv-h2" style="margin:0 0 6px"><b>اللي جاوبته</b><span>' + esc(current.title || '') + '</span></div>'
      +   qs.map(function (q, i) {
        var a = state.answers[i];
        var ok = a === q.a;
        return '<div class="fv-pt"><span class="fv-n" style="background:' + (ok ? '#EAF8F1' : (a === undefined ? '#F3F1FA' : '#FDEDEB')) + ';color:' + (ok ? '#1D8A5F' : (a === undefined ? '#8C8CA8' : '#C0442F')) + '">' + (ok ? '✓' : (a === undefined ? '—' : '✕')) + '</span>'
          + '<p>' + esc((q.optAr || q.opts)[q.a]) + '</p></div>';
      }).join('')
      + '</div>';
    document.getElementById('fvAgain').onclick = function () { state = { running: false, left: SECS, tick: null, answers: {}, done: false }; drawIdle(); };
  }

  head.innerHTML = headHTML();
  drawIdle();
})();
