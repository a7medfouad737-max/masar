/* مسار — بودكاست المحاضرة (NotebookLM، عربي مصري + المصطلح الإنجليزي).
   بيحط كارت «اسمع بودكاست المحاضرة» تحت كارت الصوت الموجود في صفحة الدرس،
   مع زرار تنزيل MP3. لو المحاضرة ملهاش حلقة، الكارت مش بيظهر. */
(function () {
  'use strict';

  /* المحاضرات اللي ليها حلقة بودكاست — زوّد الـid هنا بعد ما ترفع الملف */
  var PODCAST = {};
  [
    /* 'quality-l1', */
  ].forEach(function (k) { PODCAST[k] = 'audio/podcast-' + k + '.mp3?v=1'; });

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }

  function mount(id) {
    if (!PODCAST[id]) return;
    if (document.getElementById('podcastCard')) return;
    var head = document.getElementById('lhead');
    if (!head) return;

    var card = el('div', 'au-card');
    card.id = 'podcastCard';
    card.dir = 'rtl';

    var bar = el('div', 'au-head');
    bar.appendChild(el('b', 'au-t', '🎙 بودكاست المحاضرة'));
    bar.appendChild(el('span', 'au-s', 'بالمصري · المصطلح إنجليزي · NotebookLM'));
    card.appendChild(bar);

    var au = document.createElement('audio');
    au.controls = true;
    au.preload = 'metadata';
    au.src = PODCAST[id];
    au.className = 'au-el';
    card.appendChild(au);

    var hint = el('p', 'au-hint', 'حلقة كاملة بتحكي شرح المحاضرة من الملخص — اسمعها وأنت ماشي أو قبل المراجعة.');
    card.appendChild(hint);

    var dl = el('a', 'au-dl', '⬇ نزّل الـ MP3');
    dl.href = PODCAST[id];
    dl.setAttribute('download', 'masar-podcast-' + id + '.mp3');
    dl.style.display = 'inline-block';
    dl.style.marginTop = '8px';
    card.appendChild(dl);

    au.addEventListener('loadedmetadata', function () {
      var m = Math.floor(au.duration / 60), s = Math.round(au.duration % 60);
      var d = el('span', 'au-d', 'المدة: ' + (m ? ar(m) + ' دقيقة و' : '') + ar(s) + ' ثانية');
      bar.appendChild(d);
    }, { once: true });

    var anchor = document.getElementById('audioCard') || head;
    anchor.insertAdjacentElement('afterend', card);
  }

  document.addEventListener('masar:lesson', function (e) {
    var id = e.detail && e.detail.id;
    if (id) mount(id);
  });
})();
