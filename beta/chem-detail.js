/* مسار — صور من عروض الكيمياء الأصلية (chem-s3 · chem-s4)
   بيحط بلوك «شكل» بعد عنوان معيّن جوه الدرس، مع تعليق إنجليزي وعربي.
   مبيلمسش data.js ومبيغيّرش أي نص. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;
  var FIGS = {
    'chem-s2': [
      { anchor: 'Gate 0: the physical exam', src: 'img/chem-s2-solub-1.webp',
        cap: 'Soluble: the solid went in and the tube stays clear.',
        capAr: 'قابل للذوبان: الصلب داب والأنبوبة فضلت صافية.' },
      { anchor: 'Gate 0: the physical exam', src: 'img/chem-s2-solub-2.webp',
        cap: 'Insoluble: the solid sits at the bottom and does not dissolve.',
        capAr: 'غير قابل للذوبان: الصلب قاعد في القاع ومش بيذوب.' },
      { anchor: 'Gate 0: the physical exam', src: 'img/chem-s2-solub-3.webp',
        cap: 'Two layers that do not mix: the liquid is immiscible with water.',
        capAr: 'طبقتين مش بيختلطوا: السائل غير ممتزج بالماء.' },
      { anchor: 'Gate 1: carboxylic acids', src: 'img/chem-s2-perm-1.webp',
        cap: 'Permanganate at the start: the purple is still there.',
        capAr: 'البرمنجنات في الأول: البنفسجي لسه موجود.' },
      { anchor: 'Gate 1: carboxylic acids', src: 'img/chem-s2-perm-2.webp',
        cap: 'Formic acid: the purple fades and a brown precipitate forms. That is the positive result.',
        capAr: 'حمض الفورميك: البنفسجي بيبهت وراسب بني بيتكوّن. دي النتيجة الإيجابية.' },
      { anchor: 'Gate 1: carboxylic acids', src: 'img/chem-s2-perm-3.webp',
        cap: 'Acetic acid: the purple stays as it is, with no brown precipitate.',
        capAr: 'حمض الأسيتيك: البنفسجي بيفضل زي ما هو، ومفيش راسب بني.' },
      { anchor: 'Gate 1: carboxylic acids', src: 'img/chem-s2-fecl3.webp',
        cap: 'A few drops of ferric chloride give a violet colour with salicylic acid.',
        capAr: 'شوية نقط كلوريد حديديك بتدي لون بنفسجي مع حمض الساليسيليك.' },
      { anchor: 'Gate 1: carboxylic acids', src: 'img/chem-s2-formalin.webp',
        cap: 'The formaldehyde confirmation for salicylic acid: the tube turns red.',
        capAr: 'تأكيد الفورمالدهيد للساليسيليك: الأنبوبة بتبقى حمراء.' },
      { anchor: 'Gate 4: ketones', src: 'img/chem-s2-acetone.webp',
        cap: 'Acetone, the ketone of the group: the one the iodoform test is built on.',
        capAr: 'الأسيتون، كيتون المجموعة: اللي اختبار الأيودوفورم مبني عليه.' },
      { anchor: 'Gate 4: ketones', src: 'img/chem-s2-iodoform.webp',
        cap: 'The iodoform test: yellow turbidity first, then a yellow precipitate.',
        capAr: 'اختبار الأيودوفورم: عكارة صفراء الأول، وبعدها راسب أصفر.' }
    ],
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

/* قاعدة عامة لعرض الأشكال: الشكل مبياخدش أكتر من نص الشاشة، والتعليق بيفضل معاه */
(function () {
  if (typeof document === 'undefined' || document.getElementById('fig-fit-css')) return;
  var st = document.createElement('style');
  st.id = 'fig-fit-css';
  st.textContent = 'figure.fig > img{max-height:44vh;width:auto;max-width:100%;height:auto;display:block;margin:0 auto;object-fit:contain}' +
                   'figure.fig > figcaption{max-height:none}';
  (document.head || document.documentElement).appendChild(st);
})();
