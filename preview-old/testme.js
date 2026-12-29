/* مسار — «اختبرني»: ١٠ أسئلة سريعة من المحاضرة (ومعاها أسئلة من نفس المادة لو المحاضرة أقل من ١٠).
   الإجابة مستخبية لحد ما تضغط، وبعد الإجابة بيستنى «السؤال اللي بعده» — مفيش انتقال لوحده. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;

  var SIZE = 10;

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function pool(id) {
    var L = LESSONS[id];
    if (!L) return [];
    var out = [];
    (L.quiz || []).forEach(function (q) { out.push({ q: q, from: L.titleAr || '', fid: id }); });
    var subj = (typeof FILES !== 'undefined' ? FILES.filter(function (f) { return f.id === id; })[0] : null);
    if (subj) {
      var others = [];
      FILES.forEach(function (f) {
        if (f.id === id || f.subject !== subj.subject || f.part !== 'lectures') return;
        var OL = LESSONS[f.id];
        if (!OL || !OL.quiz) return;
        OL.quiz.forEach(function (q) { others.push({ q: q, from: OL.titleAr || '', fid: f.id }); });
      });
      shuffle(others).forEach(function (o) { if (out.length < SIZE) out.push(o); });
    }
    return shuffle(out).slice(0, SIZE);
  }

  function arDigits(str) {
    return String(str == null ? '' : str).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  function build(id) {
    var box = el('div', 'tm');
    var intro = el('div', 'tm-intro');
    intro.appendChild(el('p', 'tm-lead', '١٠ أسئلة من المحاضرة. الإجابة مش هتظهر غير لما تختار، وبعدها بتشوف التفسير وتضغط «السؤال اللي بعده».'));
    var start = el('button', 'tm-start', 'ابدأ الـ١٠ أسئلة');
    start.type = 'button';
    intro.appendChild(start);
    box.appendChild(intro);

    var run = el('div', 'tm-run');
    run.style.display = 'none';
    box.appendChild(run);

    var questions = [], idx = 0, score = 0, answered = false, wrongBy = {};

    function showScore() {
      run.innerHTML = '';
      var done = el('div', 'tm-done');
      done.appendChild(el('div', 'tm-score', 'نتيجتك: ' + ar(score) + ' من ' + ar(questions.length)));
      var msg = score >= 8 ? 'ممتاز — المحاضرة مستقرة معاك.'
        : score >= 5 ? 'كويس، بس فيه نقط محتاجة مراجعة.'
        : 'محتاج ترجع للمحاضرة تاني، وبعدها جرّب من جديد.';
      done.appendChild(el('p', 'tm-msg', msg));

      var keys = Object.keys(wrongBy);
      if (keys.length) {
        var box2 = el('div', 'tm-weak');
        box2.appendChild(el('b', 'tm-weak-h', 'أضعف النقط عندك في الجلسة دي'));
        keys.sort(function (a, b) { return wrongBy[b].n - wrongBy[a].n; });
        keys.slice(0, 4).forEach(function (k) {
          var w = wrongBy[k];
          var row = el('a', 'tm-weak-row');
          row.href = 'lesson.html?subject=' + subjId(w.id) + '&id=' + w.id;
          row.innerHTML = '<span class="tm-weak-t">' + arDigits(w.title || w.id) + '</span><span class="tm-weak-n">' + ar(w.n) + ' غلط</span>';
          box2.appendChild(row);
        });
        done.appendChild(box2);
        try { saveWeak(wrongBy); } catch (err) {}
      }

      var again = el('button', 'tm-start', 'أعد من الأول');
      again.type = 'button';
      again.onclick = function () { questions = pool(id); idx = 0; score = 0; wrongBy = {}; startRun(); };
      done.appendChild(again);
      run.appendChild(done);
    }

    function showQ() {
      answered = false;
      run.innerHTML = '';
      var item = questions[idx];
      var q = item.q;

      var head = el('div', 'tm-head');
      head.appendChild(el('span', 'tm-n', 'سؤال ' + ar(idx + 1) + ' من ' + ar(questions.length)));
      run.appendChild(head);

      var qt = el('p', 'tm-q');
      qt.innerHTML = q.q || '';
      run.appendChild(qt);

      var opts = el('div', 'tm-opts');
      (q.opts || []).forEach(function (o, i) {
        var b = el('button', 'tm-opt');
        b.type = 'button';
        b.innerHTML = '<span class="tm-k">' + ar(i + 1) + '</span><span class="tm-t">' + o + '</span>';
        b.onclick = function () {
          if (answered) return;
          answered = true;
          var right = (i === q.a);
          if (right) score++;
          else {
            var fk = item.fid || 'x';
            if (!wrongBy[fk]) wrongBy[fk] = { n: 0, title: item.from, id: item.fid };
            wrongBy[fk].n++;
          }
          var all = opts.querySelectorAll('.tm-opt');
          for (var k = 0; k < all.length; k++) {
            all[k].disabled = true;
            if (k === q.a) all[k].classList.add('ok');
            else if (k === i) all[k].classList.add('bad');
          }
          var fb = el('div', 'tm-fb ' + (right ? 'ok' : 'bad'));
          fb.appendChild(el('b', null, right ? 'صح' : 'غلط'));
          if (q.ex) { var p = el('p', 'tm-ex'); p.innerHTML = q.ex; fb.appendChild(p); }
          run.appendChild(fb);
          var next = el('button', 'tm-next', idx + 1 < questions.length ? 'السؤال اللي بعده' : 'شوف النتيجة');
          next.type = 'button';
          next.onclick = function () {
            idx++;
            if (idx < questions.length) showQ(); else showScore();
          };
          run.appendChild(next);
        };
        opts.appendChild(b);
      });
      run.appendChild(opts);
    }

    function subjId(fid) {
      if (typeof FILES === 'undefined') return '';
      var f = FILES.filter(function (x) { return x.id === fid; })[0];
      return f ? f.subject : '';
    }

    function saveWeak(wb) {
      var key = 'masar:weak:v1';
      var all = JSON.parse(localStorage.getItem(key) || '{}');
      var now = Date.now();
      Object.keys(wb).forEach(function (k) {
        var cur = all[k] || { n: 0, title: wb[k].title, at: 0 };
        cur.n += wb[k].n; cur.title = wb[k].title || cur.title; cur.at = now;
        all[k] = cur;
      });
      localStorage.setItem(key, JSON.stringify(all));
    }

    function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }

    function startRun() {
      intro.style.display = 'none';
      run.style.display = 'block';
      showQ();
    }

    start.onclick = function () {
      questions = pool(id);
      wrongBy = {};
      if (questions.length < 3) { start.textContent = 'الأسئلة لسه مش جاهزة للمحاضرة دي'; return; }
      idx = 0; score = 0;
      startRun();
    };

    return box;
  }

  function mount(id) {
    var host = document.querySelector('.reading');
    if (!host || document.getElementById('testmeCard')) return;
    if (!LESSONS[id] || !(LESSONS[id].quiz || []).length) return;
    var sec = document.createElement('section');
    sec.id = 'testmeCard';
    sec.className = 'tm-card';
    var h = el('div', 'tm-headbar');
    h.appendChild(el('b', null, 'اختبرني'));
    h.appendChild(el('span', null, '١٠ أسئلة سريعة'));
    sec.appendChild(h);
    sec.appendChild(build(id));
    host.appendChild(sec);
  }

  document.addEventListener('masar:lesson', function (e) {
    var id = e.detail && e.detail.id;
    if (id) mount(id);
  });
})();
