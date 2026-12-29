/* مسار — صور من العروض الأصلية لسكاشن الأناتومي (s1 · s3 · s4)
   بيحط بلوك «شكل» بعد عنوان معيّن جوه الدرس، مع تعليق إنجليزي وعربي.
   مبيلمسش data.js ومبيغيّرش أي نص. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;
  var FIGS = {
    'anatomy-s1': [
      { anchor: 'The circulatory system', src: 'img/anatomy-s1-flow.webp',
        cap: 'The whole loop: the heart in the middle, arteries leaving it, capillaries in the tissues, veins coming back.',
        capAr: 'الدورة كاملة: القلب في النص، الشرايين طالعة منه، الشعيرات في الأنسجة، والأوردة راجعة له.' },
      { anchor: 'Structure and function of the three vessels', src: 'img/anatomy-s1-route.webp?v=2',
        cap: 'Artery leaves the heart, capillaries exchange substances, vein returns to the heart. The arrows show the direction.',
        capAr: 'الشريان طالع من القلب، الشعيرات بتتبادل المواد، والوريد راجع للقلب. الأسهم بتوضّح الاتجاه.' },
      { anchor: 'Veins: classification and the arm', src: 'img/anatomy-s1-armveins.webp?v=2',
        cap: 'The deep veins of the arm: brachial, radial and ulnar.',
        capAr: 'أوردة الذراع العميقة: البراكيال، والراديال، والأولنار.' }
    ],
    'anatomy-s3': [
      { anchor: 'What a microscope is', src: 'img/anatomy-s3-microscope.webp',
        cap: 'The light microscope: the eyepiece on top, the objective lenses below it, and the stage in the middle.',
        capAr: 'الميكروسكوب الضوئي: العدسة العينية فوق، والعدسات الشيئية تحتها، والمنصة في النص.' },
      { anchor: 'The parts of the light microscope', src: 'img/anatomy-s3-parts.webp',
        cap: 'The parts by name: eyepiece, objective lenses, condenser, iris, light source, coarse and fine adjustment knobs.',
        capAr: 'أجزاء الميكروسكوب بأسمائها: العينية، والشيئية، والمكثف، والحجاب، ومصدر الضوء، وضابطا الضبط الخشن والدقيق.' }
    ],
    'anatomy-s4': [
      { anchor: 'The heart and where the aorta starts', src: 'img/anatomy-s4-heart.webp?v=2',
        cap: 'The aorta from the heart: the ascending part, then the arch, then the descending, thoracic and abdominal parts.',
        capAr: 'الأورطي من القلب: الجزء الصاعد، ثم القوس، ثم النازل، ثم الصدري، ثم البطني.' },
      { anchor: 'The four sections', src: 'img/anatomy-s4-segments.webp',
        cap: 'The four sections of the aorta, numbered: ascending, arch, descending and abdominal.',
        capAr: 'أقسام الأورطي الأربعة مرقّمة: الصاعد، والقوس، والنازل، والبطنية.' },
      { anchor: 'The four sections', src: 'img/anatomy-s4-body.webp',
        cap: 'The arterial tree in the whole body: from the aorta to every organ.',
        capAr: 'شجرة الشرايين في الجسم كله: من الأورطي لكل عضو.' },
      { anchor: 'The four sections', src: 'img/anatomy-s4-branches.webp',
        cap: 'Branches of the descending aorta: the intercostal arteries between the ribs, with the subcostal and superior phrenic arteries below.',
        capAr: 'فروع الأورطي النازل: الشرايين الوربية بين الضلوع، وتحتها الشريان تحت الضلعي والشريان الحجابي العلوي.' }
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
