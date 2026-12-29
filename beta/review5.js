/* مسار — «مراجعة ٥ دقايق» لكل مادة: أهم النقط + المصطلحات + الأخطاء الشائعة + ٥ أسئلة،
   مع مؤقت ٥ دقايق. الصفحة بتقرا من data.js و summaries-data.js و glossary-data.js. */
(function () {
  'use strict';
  if (typeof FILES === 'undefined') return;

  function qs(k) {
    var m = location.search.match(new RegExp('[?&]' + k + '=([^&]+)'));
    return m ? decodeURIComponent(m[1]) : '';
  }
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function strip(s) { return String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
  function shortTitle(f) {
    var t = (f && f.title) || '';
    var m = t.match(/(\d+)/);
    return m ? 'م' + ar(m[1]) : t.slice(0, 12);
  }

  var SUBJ = qs('subject') || 'quality';
  var sObj = (typeof SUBJECTS !== 'undefined' ? SUBJECTS.filter(function (s) { return s.id === SUBJ; })[0] : null) || { id: SUBJ, name: SUBJ };
  var files = FILES.filter(function (f) { return f.subject === SUBJ; });
  var lessons = files.filter(function (f) { return f.part === 'lectures' || f.part === 'section'; });

  document.title = 'مراجعة ٥ دقايق · ' + sObj.name;
  document.getElementById('rv5Title').textContent = 'مراجعة ٥ دقايق · ' + sObj.name;
  document.getElementById('rv5Back').href = 'subject.html?subject=' + SUBJ;

  /* ---------- جمع المحتوى ---------- */
  var points = [];
  lessons.forEach(function (f) {
    var s = (typeof MASAR_SUMM !== 'undefined' && MASAR_SUMM[f.id]) || [];
    s.forEach(function (p) { points.push({ f: f, t: p }); });
  });
  points = shuffle(points).slice(0, 12);

  var terms = [];
  if (typeof MASAR_TERMS !== 'undefined') {
    terms = shuffle(MASAR_TERMS.filter(function (t) { return t.s === SUBJ; })).slice(0, 10);
  }

  var warns = [];
  lessons.forEach(function (f) {
    var L = (typeof LESSONS !== 'undefined' && LESSONS[f.id]) || null;
    if (!L || !L.blocks) return;
    L.blocks.forEach(function (b) {
      if (b.t === 'warn' && b.en) warns.push({ f: f, t: strip(b.en), ar: strip(b.ar) });
    });
  });
  warns = shuffle(warns).slice(0, 5);

  var quiz = [];
  lessons.forEach(function (f) {
    var L = (typeof LESSONS !== 'undefined' && LESSONS[f.id]) || null;
    if (!L || !L.quiz) return;
    L.quiz.forEach(function (q) { quiz.push(q); });
  });
  quiz = shuffle(quiz).slice(0, 5);

  var lead = document.getElementById('rv5Lead');
  var bits = [];
  if (points.length) bits.push('أهم ' + ar(points.length) + ' نقطة من ' + ar(lessons.length) + ' محاضرة');
  if (terms.length) bits.push(ar(terms.length) + ' مصطلح');
  if (warns.length) bits.push(ar(warns.length) + ' خطأ شائع');
  if (quiz.length) bits.push(ar(quiz.length) + ' أسئلة سريعة');
  lead.textContent = 'خمس دقايق بس: ' + bits.join('، و') + '.';

  /* ---------- المؤقت ---------- */
  var clock = document.getElementById('rv5Clock');
  var left = 300, timer = null, started = false;
  function tick() {
    left--;
    if (left <= 0) { left = 0; clearInterval(timer); clock.classList.add('warn'); clock.textContent = 'خلص الوقت'; return; }
    clock.textContent = ar(Math.floor(left / 60)) + ':' + ar(('0' + (left % 60)).slice(-2));
    if (left <= 60) clock.classList.add('warn');
  }

  /* ---------- الرسم ---------- */
  var body = document.getElementById('rv5Body');

  function section(title, sub) {
    var s = el('section', 'rv5-sec');
    var h = el('h2', null, title);
    if (sub) h.appendChild(el('span', null, sub));
    s.appendChild(h);
    body.appendChild(s);
    return s;
  }

  function render() {
    body.innerHTML = '';

    if (points.length) {
      var s1 = section('أهم النقط', 'من ملخصات المحاضرات');
      points.forEach(function (p) {
        var d = el('div', 'rv5-li');
        d.appendChild(el('span', 'k', shortTitle(p.f)));
        var t = el('span');
        if (p.t && typeof p.t === 'object') {
          var be = el('b', 'rv5-en', p.t.en || ''); be.dir = 'ltr';
          var ia = el('i', 'rv5-ar', p.t.ar || ''); ia.dir = 'rtl';
          t.appendChild(be); t.appendChild(ia);
        } else {
          t.textContent = p.t;
        }
        d.appendChild(t);
        s1.appendChild(d);
      });
    }

    if (terms.length) {
      var s2 = section('مصطلحات لازم تعرفها', 'إنجليزي وتحته عربي');
      terms.forEach(function (t) {
        var d = el('div', 'rv5-li rv5-term');
        d.appendChild(el('b', null, t.en));
        d.appendChild(el('i', null, t.ar + (t.def ? ' — ' + t.def : '')));
        s2.appendChild(d);
      });
    }

    if (warns.length) {
      var s3 = section('أخطاء شائعة', 'من المحاضرات');
      warns.forEach(function (w) {
        var d = el('div', 'rv5-li');
        d.appendChild(el('span', 'k', shortTitle(w.f)));
        var t = el('span');
        t.textContent = w.t + (w.ar ? ' — ' + w.ar : '');
        d.appendChild(t);
        s3.appendChild(d);
      });
    }

    if (quiz.length) {
      var s4 = section('٥ أسئلة سريعة', 'اضغط على الإجابة');
      var answered = 0, right = 0;
      var scoreEl = el('div', 'rv5-done');
      quiz.forEach(function (q, qi) {
        var card = el('div', 'rv5-q');
        var p = el('p');
        p.innerHTML = ar(qi + 1) + '. ' + (q.q || '');
        card.appendChild(p);
        var done = false;
        (q.opts || []).forEach(function (o, i) {
          var b = el('button', 'rv5-opt');
          b.type = 'button';
          b.innerHTML = o;
          b.onclick = function () {
            if (done) return;
            done = true; answered++;
            var ok = (i === q.a);
            if (ok) right++;
            var all = card.querySelectorAll('.rv5-opt');
            for (var k = 0; k < all.length; k++) {
              all[k].disabled = true;
              if (k === q.a) all[k].classList.add('ok');
              else if (k === i) all[k].classList.add('bad');
            }
            if (q.ex) { var ex = el('p', 'rv5-ex'); ex.innerHTML = q.ex; card.appendChild(ex); }
            if (answered === quiz.length) {
              scoreEl.textContent = 'نتيجتك في الخمس أسئلة: ' + ar(right) + ' من ' + ar(quiz.length);
              scoreEl.style.display = 'block';
            }
          };
          card.appendChild(b);
        });
        s4.appendChild(card);
      });
      scoreEl.style.display = 'none';
      s4.appendChild(scoreEl);
    }

    if (!points.length && !terms.length && !quiz.length) {
      body.appendChild(el('div', 'rv5-li', 'المراجعة دي بتتجهّز — لسه مفيش محتوى للمادة دي.'));
    }
  }

  document.getElementById('rv5Start').onclick = function () {
    if (started) return;
    started = true;
    this.style.display = 'none';
    timer = setInterval(tick, 1000);
    render();
  };

  /* المحتوى يظهر من غير ما يستنى لو المستخدم حب يقرا على طول */
  render();
  document.getElementById('rv5Start').textContent = 'ابدأ المؤقت (٥ دقايق)';
  document.getElementById('rv5Start').onclick = function () {
    if (started) return;
    started = true;
    this.style.display = 'none';
    timer = setInterval(tick, 1000);
  };
})();
