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
        capAr: 'مين أكتر عرضة للإصابة: العوامل اللي بتزود خطر الشخص.' },
      { anchor: 'What IPC measures aim to do', src: 'img/infection-l1-aims.webp',
        cap: 'The four things IPC measures are designed to do, side by side.',
        capAr: 'الأربع حاجات اللي إجراءات مكافحة العدوى معمولة عشانها، جنب بعض.' },
      { anchor: 'What IPC measures aim to do', src: 'img/infection-l1-why.webp',
        cap: 'Why IPC matters: what spreads when nothing is done, and what prevention protects.',
        capAr: 'ليه مكافحة العدوى مهمة: إيه اللي بينتشر لما مفيش إجراءات، وإيه اللي الوقاية بتحميه.' },
      { anchor: 'Gate 2: the six links', src: 'img/infection-l1-chain.webp',
        cap: 'The chain of infection: the six links in order. Breaking any one of them stops the chain.',
        capAr: 'سلسلة العدوى: الحلقات الستة بالترتيب. كسر أي حلقة منهم بيوقف السلسلة.' },
      { anchor: 'Transmission, direct and indirect', src: 'img/infection-l1-entry.webp',
        cap: 'The way a microorganism enters a new host, route by route.',
        capAr: 'طريقة دخول الميكروب لجسم جديد، طريق طريق.' },
      { anchor: 'Transmission, direct and indirect', src: 'img/infection-l1-routes.webp',
        cap: 'The body\'s entry points: where the organism actually gets in.',
        capAr: 'منافذ الدخول في الجسم: الميكروب بيدخل منين بالظبط.' }
    ],
    'infection-l2': [
      { anchor: 'Stop 1: standard precautions and hand hygiene', src: 'img/infection-l2-6-4.webp',
        cap: 'The four standard precautions that apply to every patient, every time.',
        capAr: 'الاحتياطات القياسية الأربعة اللي بتتطبّق مع كل مريض، في كل مرة.' },
      { anchor: 'Stop 1: standard precautions and hand hygiene', src: 'img/infection-l2-11-4.webp',
        cap: 'How to wash your hands: the six steps, in order.',
        capAr: 'إزاي تغسل إيديك: الست خطوات بالترتيب.' },
      { anchor: 'Stop 3: respiratory hygiene and safe injections', src: 'img/infection-l2-19-4.webp',
        cap: 'Cough etiquette: what to do when you cough or sneeze, and what to do with the tissue.',
        capAr: 'آداب الكحة: تعمل إيه لما تكح أو تعطس، وبعدين تعمل إيه في المنديل.' },
      { anchor: 'Stop 3: respiratory hygiene and safe injections', src: 'img/infection-l2-23-4.webp',
        cap: 'Safe injection practice: what to do and what never to do.',
        capAr: 'الحقن الآمن: اللي لازم تعمله واللي ممنوع تعمله خالص.' },
      { anchor: 'Stop 4: cleaning, disinfection, sterilisation', src: 'img/infection-l2-29-4.webp',
        cap: 'The methods of sterilisation, and what each one kills.',
        capAr: 'طرق التعقيم، وكل طريقة بتقضي على إيه.' },
      { anchor: 'Stop 5: blood, body fluids and waste', src: 'img/infection-l2-31-4.webp',
        cap: 'The body fluids that count as infectious, all in one circle.',
        capAr: 'سوائل الجسم اللي بتُعتبر معدية، كلها في دايرة واحدة.' },
      { anchor: 'Stop 5: blood, body fluids and waste', src: 'img/infection-l2-33-4.webp',
        cap: 'How each kind of waste is segregated, by colour, and where it ends up.',
        capAr: 'كل نوع نفايات بيتفرز إزاي، باللون، وبيوصل فين في الآخر.' }
    ],
    'infection-l3': [
      { anchor: 'Gate 2: droplet precautions', src: 'img/infection-l3-11-4.webp',
        cap: 'Droplet precautions: what a patient with a droplet infection needs, and who must wear what on entry.',
        capAr: 'احتياطات الرذاذ: المريض محتاج إيه، ومين لازم يلبس إيه وقت الدخول.' },
      { anchor: 'Gate 3: airborne precautions', src: 'img/infection-l3-14-4.webp',
        cap: 'Airborne precautions: the extra measures that go with an airborne infection.',
        capAr: 'احتياطات الهواء: الإجراءات الزيادة اللي بتيجي مع العدوى اللي بتنتقل بالهوا.' },
      { anchor: 'Compare the three gates', src: 'img/infection-l3-6-4.webp',
        cap: 'The three precautions side by side: contact, droplet and airborne, and the PPE each one needs.',
        capAr: 'التلات احتياطات جنب بعض: التلامس والرذاذ والهوا، والمعدات المطلوبة في كل واحدة.' }
    ],
    'infection-l5': [
      { anchor: 'Base camp: what an HAI is', src: 'img/infection-l5-6-4.webp',
        cap: 'The four healthcare-associated infections this lecture covers: urinary, surgical site, bloodstream and pneumonia.',
        capAr: 'العدوى الأربعة المرتبطة بالرعاية الصحية اللي المحاضرة بتشرحها: البولية، موقع الجراحة، الدم، والالتهاب الرئوي.' },
      { anchor: 'Peak 1: CAUTI', src: 'img/infection-l5-11-4.webp',
        cap: 'The CAUTI prevention bundle: what to check before, during and after a urinary catheter.',
        capAr: 'حزمة الوقاية من عدوى القسطرة البولية: تعمل إيه قبل وبعد وأثناء القسطرة.' },
      { anchor: 'Peak 2: CLABSI', src: 'img/infection-l5-15-4.webp',
        cap: 'Where a central line actually sits: the insertion site and the vessels it reaches.',
        capAr: 'القسطرة الوريدية المركزية بتمشي فين بالظبط: مكان الإدخال والأوعية اللي بتوصلها.' }
    ],
    'infection-l6': [
      { anchor: 'Room 1: biosafety and biohazards', src: 'img/infection-l6-8-4.webp',
        cap: 'The five major types of pathogen a lab works with: bacterium, virus, fungus, parasite and prion.',
        capAr: 'الأنواع الخمسة الأساسية اللي المعمل بيتعامل معاها: بكتيريا، فيروس، فطر، طفيلي، وبريون.' },
      { anchor: 'Room 2: routes of exposure', src: 'img/infection-l6-14-4.webp',
        cap: 'Every route of exposure on one body: respiratory, digestive, skin, mucous membranes, conjunctiva and blood.',
        capAr: 'كل طرق التعرّض على جسم واحد: تنفسي، هضمي، جلد، أغشية مخاطية، ملتحمة، ودم.' },
      { anchor: 'Room 2: routes of exposure', src: 'img/infection-l6-17-4.webp',
        cap: 'Why the nose is such an easy way in: the cilia and mucus that catch particles, and the cells underneath.',
        capAr: 'ليه المناخير مدخل سهل: الأهداب والمخاط اللي بيمسكوا الجزيئات، والخلايا اللي تحتهم.' },
      { anchor: 'Room 3: prevention and safe lab rules', src: 'img/infection-l6-26-4.webp',
        cap: 'Biosafety in the laboratory: personal protection, the working area, hand washing and clean-up.',
        capAr: 'الأمان الحيوي في المعمل: الحماية الشخصية، منطقة الشغل، غسل الإيد، والتخلص النظيف.' },
      { anchor: 'Room 4: aerosols', src: 'img/infection-l6-19-4.webp',
        cap: 'The procedures that actually make aerosols, and how to do each one so it does not.',
        capAr: 'الإجراءات اللي بتعمل رذاذ فعلاً، وإزاي تعمل كل واحد منهم من غير ما يطلع رذاذ.' },
      { anchor: 'Room 5: the ten types of biological hazards', src: 'img/infection-l6-37-4.webp',
        cap: 'The ten types of biological hazard, each with its example.',
        capAr: 'الأنواع العشرة للمخاطر البيولوجية، وكل نوع بمثاله.' }
    ],
    'infection-l7': [
      { anchor: 'Island 1: what AMR is', src: 'img/infection-l7-amr-selection.webp',
        cap: 'Designed diagram (not from the lecture slides): how the antibiotic kills the sensitive bacteria and leaves the resistant ones to take over.',
        capAr: 'شكل مصمم — مش من ملف المحاضرة: المضاد الحيوي بيقتل البكتيريا الحساسة وبيسيب المقاومة هي اللي تتكاثر.' },
      { anchor: 'Island 3: the food chain', src: 'img/infection-l7-amr-cycle.webp',
        cap: 'Designed diagram (not from the lecture slides): resistance travels the whole circle, animals to food to people to the environment.',
        capAr: 'شكل مصمم — مش من ملف المحاضرة: المقاومة بتلف الدايرة كلها، من الحيوان للأكل للإنسان للبيئة.' },
      { anchor: 'Island 5: antibiotics and control', src: 'img/infection-l7-amr-control.webp',
        cap: 'Designed diagram (not from the lecture slides): what slows resistance down, and what speeds it up.',
        capAr: 'شكل مصمم — مش من ملف المحاضرة: إيه اللي بيبطّأ المقاومة وإيه اللي بيزوّدها.' }
    ],
    'infection-l8': [
      { anchor: 'Stage 2: why vaccinate', src: 'img/infection-l8-herd.webp',
        cap: 'Designed diagram (not from the lecture slides): the same infection at 40% and at 85% coverage — one keeps spreading, one stops.',
        capAr: 'شكل مصمم — مش من ملف المحاضرة: نفس العدوى بتغطية ٤٠٪ و٨٥٪ — واحدة بتفضل تنتشر وواحدة بتقف.' },
      { anchor: 'Stage 4: tetanus', src: 'img/infection-l8-tetanus.webp',
        cap: 'Designed diagram (not from the lecture slides): the path from a dirty wound to the toxin to locked muscles.',
        capAr: 'شكل مصمم — مش من ملف المحاضرة: الطريق من الجرح الملوّث للسمّ لحد تشنّج العضلات.' }
    ]
  };
  var plain = function (s) { return String(s || '').replace(/<[^>]+>/g, '').trim(); };
  Object.keys(FIGS).forEach(function (id) {
    var L = LESSONS[id];
    if (!L || !L.blocks) return;
    /* أشكال قديمة .jpg اتحطت قبل كده لنفس المفاهيم — صوري كلها .webp */
    L.blocks = L.blocks.filter(function (b) {
      if (!b || b.t !== 'fig' || !b.src) return true;
      return !/^infection-l\d-.*\.jpg$/i.test(String(b.src).split('/').pop());
    });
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
