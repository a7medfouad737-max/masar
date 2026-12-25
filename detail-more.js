/* مسار — بيحط بلوك «ملخص المحاضرة» في آخر أي درس ليه ملخص في summaries-data.js.
   (quality-detail.js بيعمل ده للجودة وحقوق الإنسان؛ الملف ده بيكمّل باقي المواد.) */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined' || !window.MASAR_SUMM) return;
  var NUMS = ['١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '١٠'];
  var LTR = /[A-Za-z\u0391-\u03c9][A-Za-z0-9\u0391-\u03c9\u00b0\u00b7\u00b2\u00b3\u0394\u03b1\u03b2\u03c0\/\\(\\)\[\]\s=\u00d7\u2212+.,\-]{0,70}/g;
  function wrapLtr(t) {
    return String(t).replace(LTR, function (m) { return '<bdi dir="ltr">' + m + '</bdi>'; });
  }

  Object.keys(window.MASAR_SUMM).forEach(function (id) {
    var L = LESSONS[id];
    if (!L || !L.blocks) return;
    var has = L.blocks.some(function (b) {
      return b && b.t === 'h' && String(b.en || '').indexOf('ملخص المحاضرة') >= 0;
    });
    if (has) return;
    L.blocks.push({ t: 'h', en: 'ملخص المحاضرة' });
    L.blocks.push({
      t: 'steps',
      items: window.MASAR_SUMM[id].map(function (s, i) {
        if (s && typeof s === 'object') return [s.en || '', wrapLtr(s.ar || '')];
        return ['نقطة ' + (NUMS[i] || (i + 1)), s];
      })
    });
  });
})();
