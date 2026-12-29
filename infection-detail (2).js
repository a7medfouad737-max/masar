/* مسار — صور مكافحة العدوى من عروضه الأصلية (المحاضرة 1)
   بيحط بلوك «شكل» بعد عنوان معيّن جوه الدرس، مع تعليق إنجليزي وعربي.
   مبيلمسش data.js ومبيغيّرش أي نص. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;
  var FIGS = {
    'infection-l1': [
      { anchor: 'Gate 1: the basics', src: 'img/infection-l1-microbes.webp',
        cap: 'The organisms this whole lecture is about, seen through a microscope.',
        capAr: 'الكائنات اللي المحاضرة كلها عنها، زي ما بتظهر تحت الميكروسكوب.' },
      { anchor: 'Gate 1: the basics', src: 'img/infection-l1-risk.webp',
        cap: 'Who is more likely to catch an infection: the factors that raise a person\'s risk.',
        capAr: 'مين أكتر عرضة للإصابة: العوامل اللي بتزود خطر الشخص.' }
    ]
  };
  var plain = function (s) { return String(s || '').replace(/<[^>]+>/g, '').trim(); };
  Object.keys(FIGS).forEach(function (id) {
    var L = LESSONS[id];
    if (!L || !L.blocks) return;
    FIGS[id].slice().reverse().forEach(function (f) {
      var at = -1;
      for (var i = 0; i < L.blocks.length; i++) {
        var b = L.blocks[i];
        if (b && b.t === 'h' && plain(b.en).indexOf(f.anchor) === 0) { at = i; break; }
      }
      if (at < 0) return;
      var dup = L.blocks.some(function (b) { return b && b.src === f.src; });
      if (dup) return;
      L.blocks.splice(at + 1, 0, { t: 'fig', src: f.src, cap: f.cap, capAr: f.capAr });
    });
  });
})();
