/* مسار — «سمّي الأجزاء»: أسئلة تسمية على صور المحاضرات.
   الصور هنا نسخة من غير أسماء (الأسماء متشالة من الصورة)، ورقم على كل جزء،
   والطالب يختار اسم الجزء اللي عليه الرقم. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;

  var FIGS = {
    'anatomy-l1': [
      {
        src: 'img/kidney-blank.webp',
        title: 'الكلية — قطاع طولي',
        parts: [
          { en: "Renal cortex", ar: "القشرة الكلوية", x: 75.5, y: 4.5 },
          { en: "Renal medulla", ar: "النخاع الكلوي", x: 86.5, y: 14.0 },
          { en: "Renal papilla", ar: "الحليمة الكلوية", x: 88.5, y: 22.5 },
          { en: "Renal pyramid", ar: "الهرم الكلوي", x: 90.0, y: 34.5 },
          { en: "Renal column", ar: "العمود الكلوي", x: 91.0, y: 56.5 },
          { en: "Fibrous capsule", ar: "المحفظة الليفية", x: 90.0, y: 77.5 },
          { en: "Hilum", ar: "سرة الكلية", x: 38.0, y: 10.0 },
          { en: "Renal artery", ar: "الشريان الكلوي", x: 34.5, y: 23.5 },
          { en: "Renal vein", ar: "الوريد الكلوي", x: 34.5, y: 31.0 },
          { en: "Renal pelvis", ar: "حوض الكلية", x: 34.5, y: 53.0 },
          { en: "Ureter", ar: "الحالب", x: 33.5, y: 63.5 },
          { en: "Major calyx", ar: "الكأس الكبير", x: 40.0, y: 75.5 },
          { en: "Minor calyx", ar: "الكأس الصغير", x: 46.0, y: 81.5 }
        ]
      },
      {
        src: 'img/nephron-blank.webp',
        title: 'النفرون — وحدة تكوين البول',
        parts: [
          { en: "Glomerulus", ar: "الكبيبة", x: 25.0, y: 9.0 },
          { en: "Afferent arteriole", ar: "الشريان الوارد", x: 13.0, y: 16.5 },
          { en: "Efferent arteriole", ar: "الشريان الصادر", x: 46.5, y: 16.5 },
          { en: "Bowman capsule", ar: "محفظة بومان", x: 72.0, y: 16.5 },
          { en: "Proximal convoluted tubule", ar: "النبيب الملتوي الداني", x: 15.5, y: 30.0 },
          { en: "Distal convoluted tubule", ar: "النبيب الملتوي القاصي", x: 86.0, y: 30.5 },
          { en: "Renal artery", ar: "الشريان الكلوي", x: 12.5, y: 46.0 },
          { en: "Collecting tubule", ar: "النبيب الجامع", x: 88.5, y: 48.0 },
          { en: "Renal vein", ar: "الوريد الكلوي", x: 13.0, y: 59.0 },
          { en: "Descending limb of loop of Henle", ar: "الضلع النازل من عروة هينلي", x: 86.5, y: 69.0 },
          { en: "Loop of Henle", ar: "عروة هينلي", x: 44.0, y: 72.5 },
          { en: "Ascending limb of loop of Henle", ar: "الضلع الصاعد من عروة هينلي", x: 86.0, y: 85.0 }
        ]
      }
    ]
  };

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /* لكل شكل: كل الأجزاء مرقّمة، والسؤال بيسأل على جزء واحد فيهم */
  function buildQuestionSet(fig) {
    var qs = shuffle(fig.parts.slice()).map(function (p) {
      var others = fig.parts.filter(function (o) { return o.en !== p.en; });
      var wrong = shuffle(others.slice()).slice(0, 3);
      var opts = shuffle([p].concat(wrong));
      return { part: p, opts: opts, ans: opts.indexOf(p) };
    });
    return qs;
  }

  function build(id) {
    var figs = FIGS[id];
    var box = el('div', 'lm');

    var intro = el('div', 'lm-intro');
    intro.appendChild(el('p', 'lm-lead', 'صور من المحاضرة من غير أسماء. كل جزء عليه رقم، وانت تختار اسمه من الاختيارات. الإجابة بتظهر لما تختار.'));
    var start = el('button', 'lm-start', 'ابدأ تسمية الأجزاء');
    start.type = 'button';
    intro.appendChild(start);
    box.appendChild(intro);

    var run = el('div', 'lm-run');
    run.style.display = 'none';
    box.appendChild(run);

    var figIdx = 0, qs = [], qi = 0, score = 0, total = 0, answered = false;

    function showScore() {
      run.innerHTML = '';
      var done = el('div', 'lm-done');
      done.appendChild(el('div', 'lm-score', 'نتيجتك: ' + ar(score) + ' من ' + ar(total)));
      var msg = score >= Math.round(total * 0.8) ? 'ممتاز — عارف الأجزاء كويس.'
        : score >= Math.round(total * 0.5) ? 'كويس، بس فيه أجزاء محتاجة تثبيت.'
        : 'ارجع للصور في المحاضرة تاني، وبعدها جرّب من جديد.';
      done.appendChild(el('p', 'lm-msg', msg));
      var again = el('button', 'lm-start', 'أعد من الأول');
      again.type = 'button';
      again.onclick = function () { figIdx = 0; score = 0; total = 0; startRun(); };
      done.appendChild(again);
      run.appendChild(done);
    }

    function showQ() {
      answered = false;
      run.innerHTML = '';
      var fig = figs[figIdx];
      var item = qs[qi];

      var head = el('div', 'lm-head');
      head.appendChild(el('span', 'lm-fig', fig.title));
      head.appendChild(el('span', 'lm-n', 'سؤال ' + ar(qi + 1) + ' من ' + ar(qs.length)));
      run.appendChild(head);

      var frame = el('div', 'lm-frame');
      var img = document.createElement('img');
      img.src = fig.src;
      img.alt = fig.title;
      img.className = 'lm-img';
      frame.appendChild(img);
      fig.parts.forEach(function (p, i) {
        var m = el('span', 'lm-mk' + (p.en === item.part.en ? ' on' : ''), ar(i + 1));
        m.style.left = p.x + '%';
        m.style.top = p.y + '%';
        frame.appendChild(m);
      });
      run.appendChild(frame);

      var qtext = el('p', 'lm-q');
      var num = fig.parts.indexOf(item.part) + 1;
      qtext.innerHTML = 'الجزء رقم ' + ar(num) + ' اسمه إيه؟';
      run.appendChild(qtext);

      var opts = el('div', 'lm-opts');
      item.opts.forEach(function (o, i) {
        var b = el('button', 'lm-opt');
        b.type = 'button';
        b.innerHTML = '<span class="lm-k">' + ar(i + 1) + '</span><span class="lm-t"><b>' + o.en + '</b><i>' + o.ar + '</i></span>';
        b.onclick = function () {
          if (answered) return;
          answered = true;
          total++;
          var right = (i === item.ans);
          if (right) score++;
          var all = opts.querySelectorAll('.lm-opt');
          for (var k = 0; k < all.length; k++) {
            all[k].disabled = true;
            if (k === item.ans) all[k].classList.add('ok');
            else if (k === i) all[k].classList.add('bad');
          }
          var fb = el('div', 'lm-fb ' + (right ? 'ok' : 'bad'));
          fb.appendChild(el('b', null, right ? 'صح' : 'غلط — الصح: ' + item.part.en));
          fb.appendChild(el('p', 'lm-ex', item.part.en + ' — ' + item.part.ar));
          run.appendChild(fb);
          var last = (figIdx === figs.length - 1 && qi === qs.length - 1);
          var next = el('button', 'lm-next', last ? 'شوف النتيجة' : 'السؤال اللي بعده');
          next.type = 'button';
          next.onclick = function () {
            qi++;
            if (qi < qs.length) { showQ(); return; }
            figIdx++; qi = 0;
            if (figIdx < figs.length) { qs = buildQuestionSet(figs[figIdx]); showQ(); }
            else showScore();
          };
          run.appendChild(next);
        };
        opts.appendChild(b);
      });
      run.appendChild(opts);
    }

    function startRun() {
      intro.style.display = 'none';
      run.style.display = 'block';
      figIdx = 0; qi = 0;
      qs = buildQuestionSet(figs[0]);
      showQ();
    }

    start.onclick = startRun;
    return box;
  }

  function mount(id) {
    if (!FIGS[id]) return;
    var host = document.querySelector('.reading');
    if (!host || document.getElementById('labelCard')) return;
    var sec = document.createElement('section');
    sec.id = 'labelCard';
    sec.className = 'lm-card';
    var h = el('div', 'lm-headbar');
    h.appendChild(el('b', null, 'سمّي الأجزاء'));
    h.appendChild(el('span', null, 'من الصور'));
    sec.appendChild(h);
    sec.appendChild(build(id));
    host.appendChild(sec);
  }

  document.addEventListener('masar:lesson', function (e) {
    var id = e.detail && e.detail.id;
    if (id) mount(id);
  });
})();
