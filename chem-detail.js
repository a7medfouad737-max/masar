/* مسار — صور من عروض الكيمياء الأصلية (chem-s3 · chem-s4)
   بيحط بلوك «شكل» بعد عنوان معيّن جوه الدرس، مع تعليق إنجليزي وعربي.
   مبيلمسش data.js ومبيغيّرش أي نص. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;
  var FIGS = {
    'chem-s3': [
      { anchor: 'The solution, solute and solvent', src: 'img/chem-s3-crystals.webp',
        cap: 'The solid before it dissolves: the crystals you start with, before the solvent pulls them apart.',
        capAr: 'المادة الصلبة قبل ما تدوب: البلورات اللي بنبدأ بيها، قبل ما المذيب يفككها.' }
    ],
    'chem-s4': [
      { anchor: 'What concentration means', src: 'img/chem-s4-dilute.webp',
        cap: 'Same volume, few particles: a dilute solution.',
        capAr: 'نفس الحجم، جزيئات قليلة: محلول مخفّف.' },
      { anchor: 'What concentration means', src: 'img/chem-s4-concentrated.webp',
        cap: 'Same volume, many particles: a concentrated solution. The cup did not change, the amount inside it did.',
        capAr: 'نفس الحجم، جزيئات كتير: محلول مركّز. الكأس ما اتغيرش، اللي جواه هو اللي اتغير.' },
      { anchor: 'Normality', src: 'img/chem-s4-flask.webp',
        cap: 'A volumetric flask: one fixed volume, marked on the neck. Every concentration formula divides by that volume.',
        capAr: 'دورق حجمي: حجم واحد ثابت متحدد على الرقبة. كل معادلة تركيز بتقسم على الحجم ده.' },
      { anchor: 'Worked examples', src: 'img/chem-s4-reagent.webp',
        cap: 'A reagent bottle in the lab: the label states the concentration you work with.',
        capAr: 'زجاجة كاشف في المعمل: الملصق مكتوب عليه التركيز اللي بتشتغل بيه.' },
      { anchor: 'Worked examples', src: 'img/chem-s4-weighing.webp',
        cap: 'The white powder on the balance: this is the mass the calculation starts from.',
        capAr: 'المسحوق الأبيض على الميزان: دي الكتلة اللي الحساب بيبدأ منها.' },
      { anchor: 'PPM', src: 'img/chem-s4-ppm.webp',
        cap: 'A handful of red dots in a whole grid: that is what one part per million looks like.',
        capAr: 'شوية نقط حمراء في شبكة كاملة: ده شكل الجزء في المليون.' },
      { anchor: 'Strength', src: 'img/chem-s4-naoh.webp',
        cap: 'Sodium hydroxide pellets as they come out of the bottle, before they go into solution.',
        capAr: 'حبيبات هيدروكسيد الصوديوم زي ما بتطلع من الزجاجة، قبل ما تدخل المحلول.' }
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
