/* مسار — الملخص الصوتي لكل محاضرة (بصوت سلمى، بالمصري).
   بيحط كارت «اسمع ملخص المحاضرة» تحت عنوان الدرس على طول. */
(function () {
  'use strict';

  /* المحاضرات اللي ليها ملف صوتي */
  var AUDIO = {};
  ['quality-l1', 'quality-l2', 'quality-l3', 'quality-l4', 'quality-l5', 'quality-l6', 'quality-l7', 'quality-l8',
    'rights-l1', 'rights-l2', 'rights-l3', 'rights-l4', 'rights-l6', 'rights-l7', 'rights-l8',
    'infection-l1', 'infection-l2', 'infection-l3', 'infection-l5', 'infection-l6', 'infection-l7', 'infection-l8',
    'physics-l1', 'physics-l2-cf', 'physics-l3', 'physics-l4', 'physics-s1', 'physics-s2',
    'mechanics-l1', 'mechanics-l2', 'mechanics-l3', 'mechanics-l4', 'mechanics-l5', 'mechanics-l6', 'mechanics-l7',
    'chem-l1', 'chem-l2', 'chem-l3', 'chem-s1', 'chem-s2', 'chem-s3', 'chem-s4', 'math-l1',
    'anatomy-l1', 'anatomy-l2', 'anatomy-l3', 'anatomy-l4', 'anatomy-l6', 'anatomy-l7',
    'anatomy-s1', 'anatomy-s2', 'anatomy-s3', 'anatomy-s4', 'anatomy-q1', 'anatomy-q2'
  ].forEach(function (k) { AUDIO[k] = 'audio/' + k + '.mp3?v=3'; });

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '0123456789'[+d]; });
  }

  function mount(id) {
    if (!AUDIO[id]) return;
    if (document.getElementById('audioCard')) return;
    var head = document.getElementById('lhead');
    if (!head) return;

    var card = el('div', 'au-card');
    card.id = 'audioCard';

    var bar = el('div', 'au-head');
    bar.appendChild(el('b', 'au-t', '🎧 اسمع ملخص المحاضرة'));
    bar.appendChild(el('span', 'au-s', 'بالمصري · صوت سلمى'));
    card.appendChild(bar);

    var au = document.createElement('audio');
    au.controls = true;
    au.preload = 'none'; /* الصوت يتحمّل لما تدوس تشغيل بس */
    au.src = AUDIO[id];
    au.className = 'au-el';
    card.appendChild(au);

    var hint = el('p', 'au-hint', 'الملخص بيقول أهم نقط المحاضرة في دقيقة تقريباً — اسمعه قبل ما تذاكر أو وأنت راجع.');
    card.appendChild(hint);

    au.addEventListener('loadedmetadata', function () {
      var m = Math.floor(au.duration / 60), s = Math.round(au.duration % 60);
      var d = el('span', 'au-d', 'المدة: ' + (m ? ar(m) + ' دقيقة و' : '') + ar(s) + ' ثانية');
      bar.appendChild(d);
    }, { once: true });

    head.insertAdjacentElement('afterend', card);
  }

  document.addEventListener('masar:lesson', function (e) {
    var id = e.detail && e.detail.id;
    if (id) mount(id);
  });
})();
