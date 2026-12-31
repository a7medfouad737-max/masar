/* مسار — صور أسئلة الفيزياء
   بتربط كل سؤال بشكله الأصلي من ملف الشيت (Circuit Sheet 4) أو من عرض السكاشن،
   والشكل المصمم للسبيروميتر بيتكتب عليه إنه توضيحي.
   لازم تتحمّل بعد data.js و physics-quiz.js وقبل app-c.js. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;

  var IMG = {
    /* شيت الدوائر: كل سؤال بشكله من نفس السلايد */
    'physics-q2': {
      0: 'img/phys-q2-01.png',
      1: 'img/phys-q2-02.png',
      2: 'img/phys-q2-03.png',
      3: 'img/phys-q2-04.png',
      4: 'img/phys-q2-05.png',
      5: 'img/phys-q2-06.png',
      6: 'img/phys-q2-07.png',
      7: 'img/phys-q2-08.png',
      8: 'img/phys-q2-09.png',
      9: 'img/phys-q2-10.png',
      10: 'img/phys-q2-11.png',
      11: 'img/phys-q2-12.png',
      12: 'img/phys-q2-13.png',
      13: 'img/phys-q2-14.png'
    },
    /* السبيروميتر: هندسة a و h و R من عرض السكاشن، والشكل التوضيحي للمحدب والمقعر */
    'physics-q1': {
      19: 'img/phys-spherometer-geom.png',
      20: 'img/phys-spherometer-signs.webp',
      21: 'img/phys-spherometer-rise.png'
    },
    'physics-q3': {
      19: 'img/phys-spherometer-geom.png',
      20: 'img/phys-spherometer-signs.webp',
      21: 'img/phys-spherometer-rise.png'
    }
  };

  /* 1) نثبّت الصورة على بيانات السؤال نفسها */
  function apply() {
    Object.keys(IMG).forEach(function (id) {
      var L = LESSONS[id];
      if (!L || !L.quiz) return;
      var m = IMG[id];
      Object.keys(m).forEach(function (k) {
        var q = L.quiz[+k];
        if (q && !q.img) q.img = m[k];
      });
    });
  }
  apply();

  /* 2) كارت الكويز ما بيرسمش q.img، فنحقن الشكل جوه الكارت الظاهر */
  function currentId() {
    var m = /[?&]id=([^&]+)/.exec(location.search);
    return m ? decodeURIComponent(m[1]) : null;
  }

  function norm(t) {
    return (t || '').replace(/\s+/g, ' ').trim();
  }

  function attach(card) {
    if (!card || card.querySelector('.qfig')) return;
    var id = currentId();
    if (!id || !IMG[id]) return;
    var L = LESSONS[id];
    if (!L || !L.quiz) return;
    var h2 = card.querySelector('h2');
    if (!h2) return;
    var t = norm(h2.textContent);
    var q = null;
    for (var i = 0; i < L.quiz.length; i++) {
      if (norm(L.quiz[i].q) === t) { q = L.quiz[i]; break; }
    }
    if (!q || !q.img) return;
    var fig = document.createElement('figure');
    fig.className = 'qfig';
    var im = document.createElement('img');
    im.src = q.img;
    im.alt = '';
    im.loading = 'lazy';
    im.decoding = 'async';
    fig.appendChild(im);
    h2.parentNode.insertBefore(fig, h2.nextSibling);
  }

  function sweep() {
    var cards = document.querySelectorAll('#qbody .qcard, .qcard');
    for (var i = 0; i < cards.length; i++) attach(cards[i]);
  }

  function boot() {
    sweep();
    var host = document.getElementById('qbody') || document.body;
    if (!host || !window.MutationObserver) return;
    var pending = false;
    new MutationObserver(function () {
      if (pending) return;
      pending = true;
      setTimeout(function () { pending = false; sweep(); }, 30);
    }).observe(host, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
