/* مسار — شرح مفصّل بالصور لمحاضرات الجودة
   بيحط صور من العروض الأصلية بتاعة المحاضرات جوه الدرس نفسه، مع تعليق عربي،
   وبينضف بلوك «ملخص المحاضرة» في آخر كل درس. مبيلمسش data.js. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;
  var BASE = 'img/';
  var FIGS = {
    'quality-l1': [
      { anchor: 'جودة الخدمة والعميل', src: 'q1-service-scale.webp', cap: 'Service quality balance', capAr: 'ميزان جودة الخدمة: كفة فيها المستوى المتوقع وكفة فيها المستوى اللي اتلقّى فعلاً، والحكم للعميل.' },
      { anchor: 'ثلاثية جوران ودائرة PDCA', src: 'q1-juran-trilogy.webp', cap: 'The Juran Trilogy', capAr: 'ثلاثية جوران: تخطيط الجودة، وتحسين الجودة، وضبط الجودة — تلات مراحل بيكملوا بعض.' },
      { anchor: 'خطط: حدد المشكلة وضع الخطة', src: 'q1-pdca-flow.webp', cap: 'PDCA flow map', capAr: 'خريطة تدفق PDCA: خطط، نفذ، افحص، اتخذ إجراءً، وبعدها الدائرة تبدأ من جديد.' },
      { anchor: 'دائرة شوهارت', src: 'q1-shewhart-cycle.webp', cap: 'Shewhart cycle', capAr: 'دائرة شوهارت-ديمنج: التحسين دوران مستمر مش محطة بنوصلها مرة واحدة.' },
      { anchor: 'ليه الجودة', src: 'q1-mindmap.webp', cap: 'Lecture mind map', capAr: 'خريطة المحاضرة: التعريف، وقواعد العميل، والرواد الأربعة، وثلاثية جوران، ودائرة التحسين.' }
    ]
  };
  var SUMM = {
    'quality-l1': [
      'الجودة: الصفات والخصائص اللي تخلي المنتج أو الخدمة يؤدي وظيفته ويرضي المستهلك — والوفاء بمتطلبات المستفيد وتجاوزها.',
      'جودة الخدمة ميزان: المستوى المتوقع = المستوى اللي اتلقّى فعلاً، والعميل دائماً على حق.',
      'الرواد الأربعة: ديمنج (متطلبات المستهلك)، كروسبي (صناعة بلا عيوب)، فيجنبوم (الرضا التام)، جوران (ملاءمة الاستعمال).',
      'ثلاثية جوران: تخطيط الجودة، وتحسين الجودة، وضبط الجودة.',
      'دائرة PDCA: خطط، نفذ، افحص، اتخذ إجراءً — وPDSA نفس الدائرة بس الفحص بقى Study.',
      'أسباب الاهتمام بالجودة: تعليمية، واقتصادية، وخارجية، وبشرية.'
    ]
  };
  Object.keys(FIGS).forEach(function (key) {
    var L = LESSONS[key];
    if (!L || !L.blocks || L.__figs) return;
    FIGS[key].forEach(function (f) {
      var idx = -1;
      for (var i = 0; i < L.blocks.length; i++) {
        var b = L.blocks[i];
        var txt = [b.en, b.ar, b.cap, b.q, (b.items && b.items[0] && (b.items[0][0] + ' ' + b.items[0][2])) || ''].join(' ');
        if (txt && txt.indexOf(f.anchor) >= 0) { idx = i; break; }
      }
      if (idx < 0) return;
      L.blocks.splice(idx + 1, 0, { t: 'fig', src: BASE + f.src, cap: f.cap, capAr: f.capAr });
    });
    if (SUMM[key]) {
      L.blocks.push({ t: 'h', en: 'Lecture summary', ar: 'ملخص المحاضرة' });
      L.blocks.push({ t: 'steps', items: SUMM[key].map(function (s, i) { return ['Summary point ' + (i + 1), s]; }) });
    }
    L.__figs = true;
  });
})();
