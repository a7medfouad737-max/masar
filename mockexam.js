/* masarPlural ممكن تكون معرّفة في صفحة تانية — دي نسخة احتياطية عشان الصفحة ما تقعش */
if (typeof window.masarPlural !== 'function') {
  window.masarPlural = function (n, one, two, few, many, fmt) {
    var f = fmt || function (x) { return String(x); };
    if (n === 1) return one;
    if (n === 2) return two;
    if (n >= 3 && n <= 10) return f(n) + ' ' + few;
    return f(n) + ' ' + many;
  };
  var masarPlural = window.masarPlural;
}
/* مسار — امتحان محاكي كامل بالوقت: اختيار عدد الأسئلة والوقت، مؤقت، درجة ومراجعة الغلط */
(function () {
  'use strict';

  var SUBJ = [
    ['all', 'كل المواد'], ['anatomy', 'التشريح'], ['infection', 'مكافحة العدوى'],
    ['physics', 'الفيزياء'], ['chem', 'الكيمياء'], ['quality', 'الجودة'],
    ['rights', 'حقوق الإنسان'], ['mechanics', 'الميكانيكا'], ['math', 'الرياضيات']
  ];
  var COUNTS = [10, 20, 40, 60];
  var MINS = [15, 30, 45, 60, 90];
  var KEY = 'masar.mock.attempts';

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '0123456789'[+d]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function mmss(s) { s = Math.max(0, s); return ar(pad(Math.floor(s / 60))) + ':' + ar(pad(s % 60)); }
  function isLatin(t) { return /[A-Za-z]/.test(String(t || '')); }
  function bdi(t, ltr) {
    var b = document.createElement('bdi');
    if (ltr) b.setAttribute('dir', 'ltr');
    b.textContent = t == null ? '' : t;
    return b;
  }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function host() { return document.getElementById('mxHost'); }

  var BANK = window.MASAR_QBANK || {};
  var state = { subj: 'all', count: 40, mins: 60, qs: [], ans: [], i: 0, left: 0, timer: null, startedAt: 0 };

  function pool(subj) {
    var out = [];
    Object.keys(BANK).forEach(function (k) {
      if (subj !== 'all' && k.indexOf(subj + '-') !== 0) return;
      (BANK[k] || []).forEach(function (q) { out.push({ q: q, lesson: k }); });
    });
    return out;
  }

  function build(subj, n) {
    var byLesson = {};
    pool(subj).forEach(function (x) { (byLesson[x.lesson] = byLesson[x.lesson] || []).push(x); });
    Object.keys(byLesson).forEach(function (k) { shuffle(byLesson[k]); });
    var keys = shuffle(Object.keys(byLesson));
    var picked = [], i = 0;
    while (picked.length < n && keys.length) {
      var k = keys[i % keys.length];
      if (byLesson[k].length) picked.push(byLesson[k].pop());
      i++;
      if (i > n * 40) break;
    }
    return picked.map(function (x) {
      var q = x.q;
      var idx = [0, 1, 2, 3].slice(0, (q.opts || []).length);
      shuffle(idx);
      var opts = idx.map(function (j) { return q.opts[j]; });
      var optAr = idx.map(function (j) { return (q.optAr || q.opts)[j]; });
      var a = idx.indexOf(q.a);
      return { q: q.q, qAr: q.qAr || '', opts: opts, optAr: optAr, a: a < 0 ? 0 : a, lesson: x.lesson };
    });
  }

  /* ---------- شاشة الإعداد ---------- */
  function setup() {
    clearInterval(state.timer);
    var h = host(); h.innerHTML = '';

    var c1 = el('div', 'card');
    c1.appendChild(el('div', 'lbl', 'المادة'));
    var chips = el('div', 'chips');
    SUBJ.forEach(function (s) {
      var b = el('button', 'chip' + (state.subj === s[0] ? ' on' : ''), s[1]);
      b.onclick = function () { state.subj = s[0]; setup(); };
      chips.appendChild(b);
    });
    c1.appendChild(chips);
    h.appendChild(c1);

    var total = pool(state.subj).length;
    /* لو العدد المطلوب أكبر من المتاح في المادة، نقصّه للمتاح */
    if (state.count > total) state.count = total;

    var c2 = el('div', 'card');
    c2.appendChild(el('div', 'lbl', 'عدد الأسئلة'));
    var ch2 = el('div', 'chips');
    var list = COUNTS.slice();
    if (total > 0 && total < COUNTS[0] && list.indexOf(total) < 0) list.unshift(total);
    list.forEach(function (n) {
      var off = n > total;
      var b = el('button', 'chip' + (state.count === n ? ' on' : ''), masarPlural(n, 'سؤال واحد', 'سؤالين', 'أسئلة', 'سؤال', ar));
      if (off) {
        b.disabled = true;
        b.style.opacity = '.4';
        b.style.cursor = 'not-allowed';
        b.title = 'المتاح ' + ar(total) + ' سؤال';
      } else {
        b.onclick = function () { state.count = n; setup(); };
      }
      ch2.appendChild(b);
    });
    c2.appendChild(ch2);
    c2.appendChild(el('div', 'lbl', 'الوقت')).style.marginTop = '14px';
    var ch3 = el('div', 'chips');
    MINS.forEach(function (m) {
      var b = el('button', 'chip' + (state.mins === m ? ' on' : ''), ar(m) + ' دقيقة');
      b.onclick = function () { state.mins = m; setup(); };
      ch3.appendChild(b);
    });
    c2.appendChild(ch3);
    h.appendChild(c2);

    var go = el('button', 'go', 'ابدأ الامتحان');
    go.onclick = function () { start(); };
    h.appendChild(go);
    if (!total) {
      h.appendChild(el('div', 'hint', 'مفيش أسئلة في الاختيار ده — جرّب مادة تانية.'));
      go.disabled = true; go.style.opacity = '.5';
    } else if (total < COUNTS[0]) {
      h.appendChild(el('div', 'hint', 'المتاح ' + ar(total) + ' سؤال في الاختيار ده — الاختبار هيبقى ' + ar(total) + ' سؤال.'));
    } else {
      h.appendChild(el('div', 'hint', 'المتاح في الاختيار ده: ' + ar(total) + ' سؤال'));
    }

    var last = lastAttempt();
    if (last) {
      var c3 = el('div', 'card');
      c3.appendChild(el('div', 'lbl', 'آخر امتحان'));
      c3.appendChild(el('div', 'q', ar(last.score) + ' من ' + ar(last.total) + ' · ' + last.date));
      h.appendChild(c3);
    }
  }

  /* ---------- تشغيل الامتحان ---------- */
  function start() {
    var avail = pool(state.subj).length;
    if (state.count > avail) state.count = avail;
    var qs = build(state.subj, state.count);
    if (!qs.length) { alert('مفيش أسئلة في المادة دي'); return; }
    state.qs = qs; state.ans = new Array(qs.length).fill(-1);
    state.i = 0; state.left = state.mins * 60; state.startedAt = Date.now();
    clearInterval(state.timer);
    state.timer = setInterval(tick, 1000);
    render();
  }

  function tick() {
    state.left--;
    var t = document.getElementById('mxTimer');
    if (t) { t.textContent = mmss(state.left); t.className = 'timer' + (state.left <= 60 ? ' low' : ''); }
    if (state.left <= 0) { clearInterval(state.timer); finish(true); }
  }

  function render() {
    var h = host(); h.innerHTML = '';
    var q = state.qs[state.i];

    var head = el('div', 'card');
    var meta = el('div', 'meta');
    meta.appendChild(el('span', null, 'سؤال ' + ar(state.i + 1) + ' من ' + ar(state.qs.length)));
    var tm = el('span', 'timer' + (state.left <= 60 ? ' low' : ''), mmss(state.left)); tm.id = 'mxTimer';
    meta.appendChild(tm);
    head.appendChild(meta);
    var bar = el('div', 'bar'); var fill = el('i'); bar.appendChild(fill);
    fill.style.width = Math.round(((state.i + 1) / state.qs.length) * 100) + '%';
    head.appendChild(bar);
    h.appendChild(head);

    var card = el('div', 'card');
    var qt = el('div', 'q');
    var ltrQ = isLatin(q.q) && !isLatin(q.qAr);
    qt.appendChild(bdi(q.q, ltrQ));
    if (ltrQ && q.qAr && q.qAr !== q.q) {
      var sp = el('span', 'ar');
      sp.appendChild(bdi(q.qAr, false));
      qt.appendChild(sp);
    }
    card.appendChild(qt);

    var opts = el('div', 'opts');
    q.opts.forEach(function (o, j) {
      var b = el('button', 'opt' + (state.ans[state.i] === j ? ' on' : ''));
      b.appendChild(el('span', 'k', ['أ', 'ب', 'ج', 'د'][j] || ar(j + 1)));
      var ltrO = isLatin(o) && !isLatin((q.optAr || [])[j]);
      var txt = el('span');
      txt.appendChild(bdi(o, ltrO));
      var oa = (q.optAr || [])[j];
      if (ltrO && oa && oa !== o) {
        var oas = el('span', 'ar');
        oas.appendChild(bdi(oa, false));
        txt.appendChild(oas);
      }
      b.appendChild(txt);
      b.onclick = function () { state.ans[state.i] = j; render(); };
      opts.appendChild(b);
    });
    card.appendChild(opts);
    h.appendChild(card);

    var nav = el('div', 'nav');
    var prev = el('button', 'go ghost', 'السابق');
    prev.disabled = state.i === 0;
    prev.onclick = function () { if (state.i > 0) { state.i--; render(); } };
    nav.appendChild(prev);
    if (state.i < state.qs.length - 1) {
      var next = el('button', 'go', 'التالي');
      next.onclick = function () { state.i++; render(); };
      nav.appendChild(next);
    } else {
      var fin = el('button', 'go', 'سلّم الامتحان');
      fin.onclick = function () { finish(false); };
      nav.appendChild(fin);
    }
    h.appendChild(nav);

    if (state.i < state.qs.length - 1) {
      var fin2 = el('button', 'go ghost', 'إنهاء وتسليم دلوقتي');
      fin2.style.marginTop = '9px';
      fin2.onclick = function () { finish(false); };
      h.appendChild(fin2);
    }
    var answered = state.ans.filter(function (a) { return a >= 0; }).length;
    h.appendChild(el('div', 'hint', 'جاوبت ' + ar(answered) + ' من ' + ar(state.qs.length)));
  }

  /* ---------- النتيجة ---------- */
  function finish(auto) {
    clearInterval(state.timer);
    var correct = 0, wrong = [], skipped = 0;
    state.qs.forEach(function (q, i) {
      var a = state.ans[i];
      if (a < 0) { skipped++; return; }
      if (a === q.a) correct++; else wrong.push({ q: q, a: a });
    });
    var total = state.qs.length;
    var used = state.mins * 60 - Math.max(0, state.left);
    var pct = Math.round((correct / total) * 100);
    saveAttempt({ date: new Date().toLocaleDateString('ar-EG-u-nu-latn'), score: correct, total: total, pct: pct, subj: state.subj, mins: state.mins, used: used });

    var h = host(); h.innerHTML = '';
    var c = el('div', 'card');
    c.appendChild(el('div', 'score', ar(pct) + '٪'));
    c.appendChild(el('div', 'hint', pct >= 85 ? 'ممتاز — جاهز للامتحان' : pct >= 70 ? 'كويس، راجع الغلط' : 'محتاج مراجعة للمحاضرات الضعيفة'));
    var st = el('div', 'stats');
    st.appendChild(stat('صح', correct));
    st.appendChild(stat('غلط', total - correct - skipped));
    st.appendChild(stat('متساب', skipped));
    c.appendChild(st);
    c.appendChild(el('div', 'hint', 'الوقت المستخدم: ' + mmss(used) + ' من ' + mmss(state.mins * 60)));
    if (auto) c.appendChild(el('div', 'hint', 'الوقت خلص — الامتحان اتسلّم تلقائي'));
    h.appendChild(c);

    if (wrong.length) {
      var r = el('div', 'card');
      r.appendChild(el('div', 'lbl', 'راجع الغلط (' + ar(wrong.length) + ')'));
      wrong.forEach(function (w, n) {
        var box = el('div', 'rev');
        var rq = el('div', 'rq');
        rq.appendChild(document.createTextNode(ar(n + 1) + '. '));
        rq.appendChild(bdi(w.q.q, isLatin(w.q.q)));
        box.appendChild(rq);
        var mine = el('div', 'bad');
        mine.appendChild(document.createTextNode('إجابتك: '));
        mine.appendChild(bdi(w.q.opts[w.a] || '—', isLatin(w.q.opts[w.a])));
        box.appendChild(mine);
        var right = el('div', 'good');
        right.appendChild(document.createTextNode('الصح: '));
        right.appendChild(bdi(w.q.opts[w.q.a], isLatin(w.q.opts[w.q.a])));
        box.appendChild(right);
        var link = el('a', 'hint', 'افتح المحاضرة: ' + w.q.lesson);
        link.href = 'lesson.html?id=' + encodeURIComponent(w.q.lesson);
        link.style.display = 'block'; link.style.textDecoration = 'underline';
        box.appendChild(link);
        r.appendChild(box);
      });
      h.appendChild(r);
    }

    var again = el('button', 'go', 'امتحان جديد');
    again.onclick = function () { setup(); };
    h.appendChild(again);
    var home = el('a', 'go ghost', 'رجوع لصفحة الامتحان');
    home.href = 'exam.html'; home.style.display = 'block'; home.style.textAlign = 'center';
    home.style.textDecoration = 'none'; home.style.marginTop = '9px'; home.style.padding = '15px';
    h.appendChild(home);
  }

  function stat(label, v) {
    var d = el('div', 'stat');
    d.appendChild(el('b', null, ar(v)));
    d.appendChild(el('span', null, label));
    return d;
  }

  function saveAttempt(a) {
    try {
      var all = JSON.parse(localStorage.getItem(KEY) || '[]');
      all.push(a); if (all.length > 60) all = all.slice(-60);
      localStorage.setItem(KEY, JSON.stringify(all));
    } catch (e) { }
  }
  function lastAttempt() {
    try {
      var all = JSON.parse(localStorage.getItem(KEY) || '[]');
      return all.length ? all[all.length - 1] : null;
    } catch (e) { return null; }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();
