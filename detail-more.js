/* مسار — بيحط بلوك «ملخص المحاضرة» في آخر أي درس ليه ملخص في summaries-data.js.
   (quality-detail.js بيعمل ده للجودة وحقوق الإنسان؛ الملف ده بيكمّل باقي المواد.) */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined' || !window.MASAR_SUMM) return;
  var NUMS = ['١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '١٠'];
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
        if (s && typeof s === 'object') return [s.en || '', s.ar || ''];
        return ['نقطة ' + (NUMS[i] || (i + 1)), s];
      })
    });
  });
})();
