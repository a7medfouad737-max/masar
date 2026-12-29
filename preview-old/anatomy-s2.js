/* مسار — صور سكشن الأناتومي 2 (سحب الدم) من عرضه الأصلي
   بيحط بلوك «شكل» بعد عنوان معيّن جوه الدرس، مع تعليق إنجليزي وعربي.
   مبيلمسش data.js ومبيغيّرش أي نص. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;
  var FIGS = {
    'anatomy-s2': [
      { anchor: 'The superficial veins of the arm', src: 'img/anatomy-s2-armveins.webp',
        cap: 'The superficial veins of the arm by name: basilic on the little-finger side, cephalic on the thumb side, median cubital in the middle.',
        capAr: 'أوردة الذراع السطحية بأسمائها: البازيليك ناحية الخنصر، والسيفاليك ناحية الإبهام، والمديان كيوبيتال في النص.' },
      { anchor: 'The superficial veins of the arm', src: 'img/anatomy-s2-cubital.webp',
        cap: 'The median cubital vein: the one usually chosen for a blood draw.',
        capAr: 'وريد المديان كيوبيتال: ده اللي بيتختار عادةً لسحب الدم.' },
      { anchor: 'The superficial veins of the arm', src: 'img/anatomy-s2-entry.webp',
        cap: 'Where the needle goes: into the median cubital vein, along the line shown.',
        capAr: 'الإبرة بتدخل فين: في وريد المديان كيوبيتال، على الخط اللي مرسوم.' },
      { anchor: 'The eight tools', src: 'img/anatomy-s2-tubes.webp',
        cap: 'Three tubes, three cap colours: the colour tells you which additive is inside.',
        capAr: 'تلات أنابيب بتلات ألوان للأغطية: اللون بيقولك الإضافة اللي جواها إيه.' },
      { anchor: 'The eight tools', src: 'img/anatomy-s2-syringe.webp',
        cap: 'The syringe: the barrel is graduated, so the amount drawn can be read on it.',
        capAr: 'السرنجة: الجسم مدرّج، فالكمية المسحوبة بتتقرا عليه.' },
      { anchor: 'The eight tools', src: 'img/anatomy-s2-gloves.webp',
        cap: 'Gloves go on before anything else is touched.',
        capAr: 'القفازين بيتلبسوا قبل ما تلمس أي حاجة.' },
      { anchor: 'The ten steps', src: 'img/anatomy-s2-tourniquet.webp',
        cap: 'The tourniquet above the puncture site: tight enough to fill the vein, released before the needle comes out.',
        capAr: 'الرباط فوق مكان السحب: مشدود كفاية عشان الوريد ينتفخ، وبيتحل قبل ما الإبرة تطلع.' },
      { anchor: 'The ten steps', src: 'img/anatomy-s2-swabs.webp',
        cap: 'Alcohol swabs and gauze: clean the site first, press on it after the needle is out.',
        capAr: 'مسحات كحول وشاش: تعقيم المكان الأول، وضغط عليه بعد ما الإبرة تطلع.' },
      { anchor: 'The ten steps', src: 'img/anatomy-s2-bandages.webp',
        cap: 'Dressings in different sizes for after the draw.',
        capAr: 'لزقات بمقاسات مختلفة لآخر السحب.' },
      { anchor: 'The ten steps', src: 'img/anatomy-s2-sharps.webp',
        cap: 'The yellow safety box: the needle goes straight into it, never back into its cap.',
        capAr: 'صندوق الأمان الأصفر: الإبرة بتروح فيه على طول، ومش بترجع للغطا بتاعها أبداً.' },
      { anchor: 'The ten steps', src: 'img/anatomy-s2-plaster.webp',
        cap: 'A plaster over the puncture site once the bleeding has stopped.',
        capAr: 'لزقة على مكان السحب بعد ما الدم يقف.' },
      { anchor: 'The ten steps', src: 'img/anatomy-s2-scene.webp',
        cap: 'The draw as it happens: the patient seated, the arm supported, the tube below the needle.',
        capAr: 'السحب زي ما بيحصل: المريض قاعد، الذراع مسنودة، والأنبوبة تحت الإبرة.' },
      { anchor: 'Mistakes and memory tricks', src: 'img/anatomy-s2-angle.webp',
        cap: 'The angle: the needle enters at 15 to 30 degrees, through the skin and into the vein.',
        capAr: 'الزاوية: الإبرة بتدخل بزاوية ١٥ لـ٣٠ درجة، من الجلد لجوه الوريد.' }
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
