/* مسار — صور محاضرة ١ أناتومي (الجهاز البولي)
   صورتين من ملف المحاضرة نفسه (الهستولوجي ومسار الرينين)، وصورتين مصممتين
   للكلية والنيفرون ومكتوب عليهم إنهم توضيحيين.
   مبيلمسش data.js ومبيغيّرش أي نص. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;
  var FIGS = {
    'anatomy-l1': [
      { anchor: 'Inside the kidney', src: 'img/anatomy-l1-kidney.webp',
        cap: 'The kidney in section: the cortex is the outer rim, the medulla the inner triangles, and both drain into the pelvis and down the ureter.',
        capAr: 'الكلية في مقطع: القشرة هي الحافة الخارجية، والنخاع هو المثلثات الداخلية، والاتنين بيصبّوا في الحوض وبعدها الحالب.' },
      { anchor: 'The nephron: the working unit', src: 'img/anatomy-l1-nephron.webp',
        cap: 'One nephron end to end: glomerulus and Bowman capsule, then the proximal tubule, the loop of Henle, the distal tubule and the collecting duct.',
        capAr: 'النيفرون من أوله لآخره: الكبيبة ومحفظة بومان، وبعدها النبيب القريب، ثم العروة الصاعدة والنازلة، ثم النبيب البعيد، وأخيرًا القناة الجامعة.' },
      { anchor: 'Under the microscope', src: 'img/anatomy-l1-histology.jpg',
        cap: 'Kidney cortex under the microscope: Bowman capsule and glomerulus in the middle, with proximal and distal convoluted tubules around them.',
        capAr: 'قشرة الكلية تحت الميكروسكوب: محفظة بومان والكبيبة في النص، حواليها النبيبات الملتوية القريبة والبعيدة.' },
      { anchor: 'Keeping blood pressure steady', src: 'img/anatomy-l1-raas.webp',
        cap: 'How the kidney raises blood pressure: renin from the kidney, angiotensin made in two steps, then aldosterone and vasoconstriction.',
        capAr: 'إزاي الكلية ترفع ضغط الدم: الرينين من الكلية، والأنجيوتنسين بيتكوّن على خطوتين، وبعدها الألدوستيرون وضيق الأوعية.' }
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
