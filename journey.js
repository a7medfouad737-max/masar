/* مسار — «رحلة الدرس» (lesson journey)
   طبقة عرض قابلة لإعادة الاستخدام فوق بيانات الدرس الحقيقية:
   LESSONS[id].blocks / quiz / mistakes + FILES + MASAR_SUMM.
   لا تغيّر البيانات ولا تمس الحساب أو التخزين.
   قاعدة اللغة (أحمد): الشرح الأساسي إنجليزي والترجمة العربية تحته،
   إلا الجودة وحقوق الإنسان فعربي بالكامل من غير طبقة ترجمة.
   لتفعيل محاضرة جديدة: ضيف الـ id في ENABLED (واختياريًا إعدادات في CONFIG). */
(function () {
  'use strict';
  if (!document.body || document.body.getAttribute('data-page') !== 'lesson') return;

  var ENABLED = { 'anatomy-l1': 1, 'math-l1': 1, 'quality-l1': 1, 'rights-l1': 1,
    'chem-l1': 1, 'chem-l2': 1, 'chem-l3': 1,
    'chem-s1': 1, 'chem-s2': 1, 'chem-s3': 1, 'chem-s4': 1,
    'chem-q1': 1, 'chem-q2': 1,
    'anatomy-l2': 1, 'anatomy-l3': 1, 'anatomy-l4': 1, 'anatomy-l7': 1, 'anatomy-l6': 1, 'anatomy-s1': 1, 'anatomy-s2': 1, 'anatomy-s3': 1, 'anatomy-s4': 1, 'anatomy-q1': 1, 'anatomy-q2': 1,
    'quality-l2': 1, 'quality-l3': 1, 'quality-l4': 1, 'quality-l5': 1, 'quality-l6': 1, 'quality-l7': 1, 'quality-l8': 1,
    'rights-l2': 1, 'rights-l3': 1, 'rights-l4': 1, 'rights-l6': 1, 'rights-l7': 1, 'rights-l8': 1,
    'infection-l1': 1, 'infection-l2': 1, 'infection-l3': 1, 'infection-l5': 1, 'infection-l6': 1, 'infection-l7': 1, 'infection-l8': 1,
    'physics-l1': 1, 'physics-l2-cf': 1, 'physics-l3': 1, 'physics-l4': 1, 'physics-s1': 1, 'physics-s2': 1, 'physics-q1': 1, 'physics-q2': 1, 'physics-q3': 1,
    'mechanics-l1': 1, 'mechanics-l2': 1, 'mechanics-l3': 1, 'mechanics-l4': 1, 'mechanics-l5': 1, 'mechanics-l6': 1, 'mechanics-l7': 1, 'mechanics-q1': 1, 'mechanics-q2': 1, 'mechanics-q3': 1 };
  var ARABIC_ONLY_SUBJECTS = { quality: 1, rights: 1 };

  var CONFIG = {
    'anatomy-l1': {
      minutes: 12,
      coverImg: 'img/anatomy-l1-kidney.webp',
      terms: ['filter', 'nephron', 'glomerulus', 'renal cortex', 'renal medulla', 'renal pelvis',
        'ureter', 'bladder', 'filtrate', 'reabsorb', 'collecting duct', 'aldosterone', 'renin'],
      objectives: [
        ['Trace the path of blood and urine through the urinary system, in order.',
         'ترسم طريق الدم والبول في الجهاز البولي بالترتيب من غير ما تتلخبط'],
        ['Tell the six nephron segments apart and state each job in one word.',
         'تفرّق بين أجزاء النيفرون الستة ووظيفة كل جزء في كلمة واحدة'],
        ['Explain how RAAS and ADH bring blood pressure back to normal.',
         'تشرح إزاي الكلية بترجّع ضغط الدم لطبيعته بنظام RAAS وهرمون ADH']
      ],
      summaryIdx: [1, 2, 4],
      checkpointQuizIdx: [0, 2, 4],
      reviewQuizIdx: [1, 3],
      hints: {
        0: ['The pyramids are deep inside, not in the outer layer.', 'الأهرامات جوّه خالص، مش في الطبقة الخارجية.'],
        2: ['One limb lets water out; the other keeps water in and pushes ions out.',
            'جزء بيطلّع الماء، والتاني بيحتفظ بالماء وبيطلّع الأيونات.'],
        4: ['Renin makes angiotensin I first; ACE is the second step, in the lung.',
            'الرينين بيعمل أنجيوتنسين 1 الأول، وACE هي الخطوة التانية في الرئة.']
      },
      trapStations: [3, 2], /* mistakes[0] في المحطة ٤، mistakes[1] في المحطة ٣ */
      figCapAr: {
        'img/anatomy-l1-nephron.webp':
          'النيفرون هو وحدة الترشيح في الكلية: الدم بيدخل الكبيبة (glomerulus) فيترشّح، ' +
          'وبعدين الأنابيب بترجّع للدم الماء والأملاح والجلوكوز اللي الجسم محتاجهم، ' +
          'واللي يفضل بيكمّل في القناة الجامعة (collecting duct) ويبقى بول. ' +
          'تابع الأسهم في الصورة: أحمر دم داخل، وأزرق دم راجع بعد التنقية، وأصفر هو الراشح اللي هيبقى بول.'
      },
      /* مفتاح تسميات عربي تحت الصورة — التسميات جوه الرسمة إنجليزي بس */
      figLabelKeys: {
        'img/anatomy-l1-nephron.webp': [
          ['Glomerulus', 'الكبيبة'],
          ["Bowman's Capsule", 'محفظة بومان'],
          ['Afferent Arteriole', 'الشريان الصغير الوارد (الداخل)'],
          ['Efferent Arteriole', 'الشريان الصغير الصادر (الخارج)'],
          ['Proximal Convoluted Tubule (PCT)', 'الأنبوبة الملتوية القريبة'],
          ['Loop of Henle', 'عروة هنلي'],
          ['Descending Limb', 'الجزء النازل من العروة'],
          ['Ascending Limb', 'الجزء الصاعد من العروة'],
          ['Distal Convoluted Tubule (DCT)', 'الأنبوبة الملتوية البعيدة'],
          ['Collecting Tubule / Duct', 'القناة الجامعة'],
          ['Renal Artery', 'الشريان الكلوي'],
          ['Renal Vein', 'الوريد الكلوي']
        ]
      }
    },
    'math-l1': {
      minutes: 18,
      coverSvg: 'slope',
      terms: ['slope', 'y-intercept', 'x-intercept', 'intercepts', 'parallel', 'perpendicular',
        'distance', 'parameter', 'equation', 'origin'],
      objectives: [
        ['Write a line equation from its slope, its intercepts, or two points.',
         'تكتب معادلة الخط من ميله، أو من الجزئين المقطوعين، أو من نقطتين'],
        ['Use equal slopes for parallel lines and m1 × m2 = −1 for perpendicular lines.',
         'تستخدم تساوي الميل للتوازي، وحاصل ضرب الميلين = −1 للتعامد'],
        ['Find the distance between two points and the slope of the segment joining them.',
         'تجيب المسافة بين نقطتين وميل القطعة الواصلة بينهما']
      ],
      summaryIdx: [1, 2, 4],
      groups: [
        { heads: [0], svg: 'slope', titleEn: 'The forms you need', titleAr: 'الصور اللي هتحتاجها' },
        { heads: [1, 2, 3], svg: 'intercepts', titleEn: 'Building the equation', titleAr: 'بناء المعادلة' },
        { heads: [4, 5, 6, 7], svg: 'parallel', titleEn: 'Parallel, perpendicular and k', titleAr: 'التوازي والتعامد والبارامتر k' },
        { heads: [8, 9, 10, 11], svg: 'point', titleEn: 'A point and a slope', titleAr: 'نقطة وميل' },
        { heads: [12, 13, 14], svg: 'twopoints', titleEn: 'Through two points', titleAr: 'من نقطتين' },
        { heads: [15, 16], svg: 'distance', titleEn: 'Distance between two points', titleAr: 'المسافة بين نقطتين' }
      ],
      traps: {
        1: ['C is the y-intercept, not the x-intercept',
            'In y = m x + C, the constant C is where the line crosses the y-axis. The x-intercept is where y = 0.',
            'في y = m x + C الثابت C هو مكان قطع الخط لمحور y. أما الجزء المقطوع من محور x فهو المكان اللي عنده y = 0.'],
        2: ['Parallel is equal, perpendicular is product −1',
            'Parallel lines have m1 = m2. Perpendicular lines have m1 × m2 = −1. Mixing the two conditions is the classic exam trap.',
            'المتوازيين ميلهم متساوي m1 = m2. والمتعامدين حاصل ضرب ميلهم m1 × m2 = −1. الخلط بين الشرطين هو فخ الامتحان الكلاسيكي.'],
        5: ['Distance is never negative',
            'The differences are squared inside the root, so the sign of (x2 − x1) or (y2 − y1) never makes the distance negative.',
            'الفروق بتتربّع جوه الجذر، فإشارة (x2 − x1) أو (y2 − y1) عمرها ما تخلي المسافة سالبة.']
      },
      checkpoints: [
        { q: 'A line has slope 3 and y-intercept −2. Its equation is:',
          qAr: 'خط ميله 3 والجزء المقطوع من محور y فيه −2. معادلته هي:',
          opts: ['y = 3x − 2', 'y = −2x + 3', 'y = 3x + 2', 'x = 3y − 2'],
          optAr: ['y = 3x − 2', 'y = −2x + 3', 'y = 3x + 2', 'x = 3y − 2'], a: 0,
          hint: 'Use y = m x + C and put m and C in their places.',
          hintAr: 'استخدم y = m x + C وحط m وC في أماكنهم.',
          ex: 'm = 3 and C = −2, so y = 3x − 2.', exAr: 'm = 3 وC = −2، يبقى y = 3x − 2.' },
        { q: 'A line perpendicular to a line of slope 2 has slope:',
          qAr: 'ميل الخط العمودي على خط ميله 2 هو:',
          opts: ['2', '−2', '1/2', '−1/2'], optAr: ['2', '−2', '1/2', '−1/2'], a: 3,
          hint: 'Perpendicular slopes multiply to −1.',
          hintAr: 'حاصل ضرب ميلَي المتعامدين = −1.',
          ex: '2 × (−1/2) = −1, so the perpendicular slope is −1/2.',
          exAr: '2 × (−1/2) = −1، يبقى الميل العمودي هو −1/2.' },
        { q: 'The distance between (0, 0) and (3, 4) is:',
          qAr: 'المسافة بين (0, 0) و(3, 4) هي:',
          opts: ['7', '5', '25', '1'], optAr: ['7', '5', '25', '1'], a: 1,
          hint: 'Square both differences, add, then take the root.',
          hintAr: 'ربّع الفرقين، اجمعهم، وبعدين خد الجذر.',
          ex: '√(3² + 4²) = √25 = 5 units.', exAr: '√(3² + 4²) = √25 = 5 وحدات.' }
      ],
      review: [
        { q: 'The slope of the line through (1, 2) and (3, 6) is:',
          qAr: 'ميل الخط اللي بيعدي على (1, 2) و(3, 6) هو:',
          opts: ['1/2', '2', '4', '−2'], optAr: ['1/2', '2', '4', '−2'], a: 1,
          hint: 'Slope = change in y over change in x.', hintAr: 'الميل = التغير في y على التغير في x.',
          ex: '(6 − 2) / (3 − 1) = 4 / 2 = 2.', exAr: '(6 − 2) / (3 − 1) = 4 / 2 = 2.' },
        { q: 'For the line 2x + y = 5, the slope is:',
          qAr: 'ميل الخط 2x + y = 5 هو:',
          opts: ['2', '−2', '5', '1/2'], optAr: ['2', '−2', '5', '1/2'], a: 1,
          hint: 'Rewrite it as y = m x + C first.', hintAr: 'اكتبه الأول في صورة y = m x + C.',
          ex: 'y = −2x + 5, so m = −2.', exAr: 'y = −2x + 5، يبقى m = −2.' }
      ]
    },
    /* ---------- الكيمياء (General Chemistry) — تحويل للمراجعة على النسخة المعزولة ---------- */
    'chem-l1': {
      minutes: 16, coverImg: 'cl1-rings.png', coverFlat: 1,
      terms: ['carbohydrates', 'monosaccharides', 'disaccharides', 'polysaccharides',
        'pyranose', 'furanose', 'anomers', 'epimers', 'enantiomers', 'glycosidic bond',
        'reducing sugar', 'osazone', 'hemiacetal', 'glucose', 'fructose', 'galactose',
        'sucrose', 'lactose', 'maltose'],
      objectives: [
        ['Classify carbohydrates by their units and write the formula (CH2O)n from memory.',
         'تصنّف الكربوهيدرات بعدد وحداتها وتكتب الصيغة (CH2O)n من ذاكرتك'],
        ['Tell pyranose from furanose and alpha from beta at the anomeric carbon.',
         'تفرّق بين البيرانوز والفيورانوز، وبين ألفا وبيتا عند الكربون الأنوميري'],
        ['Compare sucrose, lactose and maltose: units, bond and reducing or not.',
         'تقارن بين السكروز واللاكتوز والمالتوز: الوحدات والرابطة ومختزل ولا لأ']
      ],
      summaryIdx: [0, 2, 5],
      checkpointQuizIdx: [0, 3, 5], reviewQuizIdx: [2, 4],
      hints: {
        0: ['Count the ratio: one carbon, two hydrogens, one oxygen, repeated.',
            'احسب النسبة: كربون واحد وهيدروجينين وأكسجين واحد، وبتتكرر.'],
        3: ['Alpha and beta differ at C1 only — that has its own name.',
            'ألفا وبيتا بيختلفوا عند الكربون الأول بس — وده ليه اسم لوحده.'],
        5: ['Ask whether a free anomeric carbon is left to react.',
            'اسأل نفسك: فاضل كربون أنوميري حر يتفاعل ولا لأ؟']
      },
      trapStations: [1, 3, 5], trapMistakeIdx: [4, 1, 0]
    },
    'chem-l2': {
      minutes: 14, coverImg: 'cl2-naming.png', coverFlat: 1,
      terms: ['alkanes', 'saturated', 'hydrocarbons', 'IUPAC', 'parent chain', 'substituent',
        'locants', 'alkyl', 'propyl', 'isopropyl', 'butyl', 'hydrogenation', 'tertiary'],
      objectives: [
        ['Name an alkane with IUPAC: longest chain, lowest locants, alphabetical substituents.',
         'تسمّي أي ألكان بقواعد IUPAC: أطول سلسلة، وأقل أرقام، وترتيب أبجدي للمتفرعات'],
        ['Tell the propyl and butyl groups apart by where the hydrogen was removed.',
         'تفرّق بين مجموعات البروبيل والبيوتيل من مكان شيل الهيدروجين'],
        ['Build an alkane three ways and say which starting material each one needs.',
         'تبني ألكان بثلاث طرق وتقول كل طريقة بتبدأ من إيه']
      ],
      summaryIdx: [0, 1, 3],
      checkpointQuizIdx: [0, 3, 5], reviewQuizIdx: [1, 4],
      hints: {
        0: ['Saturated means the maximum number of hydrogens on the chain.',
            'المشبع يعني أقصى عدد هيدروجين على السلسلة.'],
        3: ['The parent is the longest chain; the methyls are only substituents.',
            'السلسلة الأم هي الأطول، والميثيلات مجرد متفرعات.'],
        5: ['Hydrogenation adds H2 across the double bond.',
            'الهدرجة بتضيف H2 على الرابطة المزدوجة.']
      },
      trapStations: [1, 3, 5], trapMistakeIdx: [0, 2, 5]
    },
    'chem-l3': {
      minutes: 16, coverImg: 'cl3-mtriangle.png', coverFlat: 1,
      terms: ['solution', 'solute', 'solvent', 'homogeneous', 'polar', 'non-polar',
        'solubility', 'saturated', 'molarity', 'molality', 'concentration', 'dilution',
        'electrolyte'],
      objectives: [
        ['Use "like dissolves like" to predict whether a solute will dissolve.',
         'تستخدم قاعدة «الشبيه يذيب الشبيه» عشان تتوقع المذاب هيدوب ولا لأ'],
        ['Read solubility curves and state solubility per 100 g of solvent.',
         'تقرا منحنيات الذوبانية وتقول الذوبانية لكل 100 جرام مذيب'],
        ['Choose between molarity, molality and percent units — and never mix their denominators.',
         'تختار بين المولارية والمولالية والنسب المئوية — ومتلخبطش مقاماتهم أبدًا']
      ],
      summaryIdx: [0, 2, 3],
      checkpointQuizIdx: [0, 2, 5], reviewQuizIdx: [1, 4],
      hints: {
        0: ['Solubility is quoted per 100 g of solvent, at that temperature.',
            'الذوبانية بتتقال لكل 100 جرام مذيب، عند درجة الحرارة دي.'],
        2: ['Molarity = moles over litres of solution. Convert mL to L first.',
            'المولارية = مولات على لترات المحلول. حوّل الملليلتر للتر الأول.'],
        5: ['Boiling-point elevation needs a unit that temperature cannot change.',
            'ارتفاع درجة الغليان محتاج وحدة الحرارة متغيّرهاش.']
      },
      trapStations: [1, 3, 4], trapMistakeIdx: [0, 1, 4]
    },
    'chem-s1': {
      minutes: 12, coverImg: 'cs1-molisch.png', coverFlat: 1,
      terms: ['Molisch', 'Fehling', 'Benedict', 'Barfoed', 'Seliwanoff', 'iodine',
        'reducing', 'violet ring', 'precipitate', 'starch', 'sucrose'],
      objectives: [
        ['Run the six carbohydrate tests in order and state each positive observation.',
         'تمشي على الاختبارات الستة بالترتيب وتقول نتيجة كل واحد الإيجابية'],
        ['Separate reducing from non-reducing, and mono- from disaccharides, by test and timing.',
         'تفرّق بين المختزل وغير المختزل، والأحادي والثنائي، بالاختبار والتوقيت'],
        ['Write the practical sheet: test, reagent, observation, conclusion.',
         'تكتب ورقة العملي: الاختبار والكاشف والملاحظة والاستنتاج']
      ],
      summaryIdx: [0, 2, 3],
      checkpointQuizIdx: [1, 3, 5], reviewQuizIdx: [0, 4],
      hints: {
        1: ['One test answers "is it a carbohydrate at all?" before all the others.',
            'اختبار واحد بيجاوب «هو كربوهيدرات أصلًا؟» قبل الباقيين كلهم.'],
        3: ['No colour change means the sugar cannot reduce Benedict — which one is that?',
            'مفيش تغيير لون يعني السكر مش بيختزل بندكت — أنهي سكر ده؟'],
        5: ['Cherry-red is fructose; the faint colour belongs to the other hexose.',
            'الأحمر الكرزي فركتوز، واللون الباهت للهكسوز التاني.']
      },
      trapStations: [1, 3, 4], trapMistakeIdx: [1, 2, 3]
    },
    'chem-s2': {
      minutes: 18, coverImg: 'img/chem-s2-iodoform.webp', coverFlat: 1,
      terms: ['effervescence', 'sodium carbonate', 'permanganate', 'carboxylic acid',
        'formic acid', 'acetic acid', 'salicylic acid', 'oxalic acid', 'aldehyde',
        'ketone', 'acetone', 'iodoform', 'litmus', 'solubility'],
      objectives: [
        ['Walk an unknown through the five gates and collect the stamp at each one.',
         'تمشّي أي مجهول على البوابات الخمس وتجمع الختم عند كل بوابة'],
        ['Separate formic from acetic acid, and aldehydes from ketones, by one observation each.',
         'تفرّق بين الفورميك والأسيتيك، والألدهيدات والكيتونات، بملاحظة واحدة لكل زوج'],
        ['Confirm alcohols with iodoform without confusing acetone or ethanol.',
         'تأكّد الكحولات بالأيودوفورم من غير ما تلخبط الأسيتون والإيثانول']
      ],
      summaryIdx: [0, 2, 4],
      groups: [
        { heads: [0, 1], titleEn: 'How the gate works + Gate 0: the physical exam',
          titleAr: 'البوابة بتشتغل إزاي + البوابة 0: الفحص الأولي' },
        { heads: [2], titleEn: 'Gate 1: carboxylic acids', titleAr: 'البوابة 1: الأحماض الكربوكسيلية' },
        { heads: [3], titleEn: 'Gate 2: salts of the acids', titleAr: 'البوابة 2: أملاح الأحماض' },
        { heads: [4, 5], titleEn: 'Gate 3: aldehydes + Gate 4: ketones',
          titleAr: 'البوابة 3: الألدهيدات + البوابة 4: الكيتونات' },
        { heads: [6], titleEn: 'Gate 5: alcohols', titleAr: 'البوابة 5: الكحولات' },
        { heads: [7], titleEn: 'The whole tree on one line', titleAr: 'الشجرة كلها في سطر' }
      ],
      checkpointQuizIdx: [0, 2, 4], reviewQuizIdx: [1, 5],
      hints: {
        0: ['Bubbles of CO2 with carbonate are the acid stamp.',
            'فقاعات CO2 مع الكربونات هي ختم الحمض.'],
        2: ['A white precipitate in the cold, with calcium — think of the oxalate salt.',
            'راسب أبيض في البارد مع الكالسيوم — فكّر في ملح الأوكسالات.'],
        4: ['Yellow turbidity in iodoform: the alcohol with the CH3–CH(OH) group.',
            'عكارة صفراء في الأيودوفورم: الكحول اللي فيه مجموعة CH3–CH(OH).']
      },
      trapStations: [1, 3, 5], trapMistakeIdx: [0, 2, 5]
    },
    'chem-s3': {
      minutes: 12, coverImg: 'img/chem-s3-crystals.webp', coverFlat: 1,
      terms: ['qualitative', 'quantitative', 'analytical chemistry', 'solute', 'solvent',
        'molarity', 'molality', 'percentage concentration'],
      objectives: [
        ['Tell qualitative from quantitative analysis in one sentence each.',
         'تفرّق بين التحليل النوعي والكمي في جملة واحدة لكل واحد'],
        ['Calculate molarity and molality without swapping solution volume for solvent mass.',
         'تحسب المولارية والمولالية من غير ما تبدّل حجم المحلول بكتلة المذيب'],
        ['Use the three percentage units with the final solution in the denominator.',
         'تستخدم النسب المئوية الثلاثة والمحلول النهائي هو المقام']
      ],
      summaryIdx: [0, 2, 4],
      checkpointQuizIdx: [0, 2, 4], reviewQuizIdx: [1, 5],
      hints: {
        0: ['What is present, or how much of it? Pick the question being asked.',
            'إيه الموجود، ولا قد إيه منه؟ اختار السؤال اللي بيتسأل.'],
        2: ['Moles first: 5.85 g of NaCl is 0.1 mol. Then divide by litres.',
            'المولات الأول: 5.85 جرام ملح يعني 0.1 مول. وبعدين اقسم على اللترات.'],
        4: ['% w/v is grams per 100 mL of solution.',
            'وزن/حجم يعني جرامات لكل 100 ملليلتر محلول.']
      },
      trapStations: [1, 3, 5], trapMistakeIdx: [0, 2, 4]
    },
    'chem-s4': {
      minutes: 14, coverImg: 'img/chem-s4-ppm.webp', coverFlat: 1,
      terms: ['normality', 'equivalent weight', 'n-factor', 'gram-equivalents', 'PPM',
        'strength', 'concentrated', 'dilute'],
      objectives: [
        ['Calculate normality from equivalents, and equivalents from mass and Eq.Wt.',
         'تحسب النورمالية من المكافئات، والمكافئات من الكتلة والوزن المكافئ'],
        ['Explain why the n-factor — and therefore normality — depends on the reaction.',
         'تشرح ليه الـ n-factor، وبالتالي النورمالية، بيتحدد حسب التفاعل'],
        ['Convert between PPM and strength (g/L) without losing a factor of 1000.',
         'تحوّل بين PPM والقوة (جرام/لتر) من غير ما يضيع عامل الألف']
      ],
      summaryIdx: [0, 1, 4],
      checkpointQuizIdx: [0, 2, 5], reviewQuizIdx: [1, 3],
      hints: {
        0: ['Normality counts equivalents, not moles and not grams.',
            'النورمالية بتعد المكافئات، مش المولات ولا الجرامات.'],
        2: ['N = M × n. Put both numbers in.',
            'N = M × n. حط الرقمين.'],
        5: ['Strength in g/L is the PPM value divided by 1000.',
            'القوة بالجرام لكل لتر هي قيمة PPM مقسومة على ألف.']
      },
      trapStations: [1, 3, 5], trapMistakeIdx: [1, 3, 0]
    },
    'chem-q1': {
      minutes: 25, coverImg: 'cs1-reducing.png', coverFlat: 1,
      coverCap: 'Fehling and Benedict side by side: the reducing-sugar tests behind many of these questions.',
      coverCapAr: 'فهلنج وبندكت جنب بعض: اختبارات السكر المختزل اللي ورا أسئلة كتير من دي.',
      terms: ['Molisch', 'Fehling', 'Benedict', 'Barfoed', 'Seliwanoff', 'sucrose',
        'molarity', 'molality', 'normality', 'ppm'],
      objectives: [
        ['Answer the sheet from the observation first: colour, precipitate, timing.',
         'تجاوب الشيت من الملاحظة الأول: اللون والراسب والتوقيت'],
        ['Distinguish the pairs the sheet loves: reducing/non-reducing, mono/di, formic/acetic.',
         'تفرّق بين الأزواج اللي الشيت بيحبها: مختزل/غير مختزل، أحادي/ثنائي، فورميك/أسيتيك'],
        ['Finish the calculation questions with the right denominator every time.',
         'تخلّص مسائل الحساب بالمقام الصح كل مرة']
      ],
      groups: [
        { heads: [0, 1], titleEn: 'How this sheet works + MCQ: carbohydrates and their tests',
          titleAr: 'الشيت بيشتغل إزاي + اختيار: الكربوهيدرات واختباراتها' },
        { heads: [2], titleEn: 'MCQ: acids, salts and organic unknowns',
          titleAr: 'اختيار: أحماض وأملاح ومجاهيل عضوية' },
        { heads: [3], titleEn: 'MCQ: concentration units', titleAr: 'اختيار: وحدات التركيز' },
        { heads: [4], titleEn: 'How can you distinguish between…', titleAr: 'إزاي تفرّق بين…' },
        { heads: [5], titleEn: 'Calculation problems', titleAr: 'المسائل الحسابية' },
        { heads: [6, 7], titleEn: 'Every test in one page + laws and traps',
          titleAr: 'كل الاختبارات في صفحة واحدة + القوانين والتحذيرات' }
      ],
      summaryPts: [
        ['Read the observation first — colour, precipitate and timing name the test and the answer.',
         'اقرا الملاحظة الأول — اللون والراسب والتوقيت بيسمّوا الاختبار والإجابة.'],
        ['Sucrose is the non-reducing exception; Barfoed timing separates mono- from disaccharides.',
         'السكروز هو الاستثناء غير المختزل، وتوقيت بارفويد بيفرّق الأحادي من الثنائي.'],
        ['Molarity divides by solution volume, molality by solvent mass, normality changes with the reaction.',
         'المولارية على حجم المحلول، والمولالية على كتلة المذيب، والنورمالية بتتغير مع التفاعل.']
      ],
      checkpointQuizIdx: [0, 20, 33], reviewQuizIdx: [15, 30],
      hints: {
        0: ['Three of the four can reduce; one has both anomeric carbons tied.',
            'تلاتة من الأربعة بيختزلوا، وواحد الكربونين الأنوميريين عنده مربوطين.'],
        20: ['Acid stamp, permanganate says not formic, calcium gives the white salt.',
            'ختم الحمض موجود، والبرمنجنات بتقول مش فورميك، والكالسيوم بيدّي الملح الأبيض.'],
        33: ['1 ppm is one milligram in one litre.',
            'واحد ppm يعني ملليجرام واحد في لتر واحد.']
      },
      trapStations: [1, 3, 5], trapMistakeIdx: [0, 1, 4]
    },
    'chem-q2': {
      minutes: 35, coverImg: 'cl3-curves.png', coverFlat: 1,
      coverCap: 'The two solubility curves: solids climb with temperature, gases fall.',
      coverCapAr: 'منحنيي الذوبانية: الصلب بيطلع مع الحرارة والغاز بينزل.',
      terms: ['solution', 'solute', 'solvent', 'solubility', 'saturated', 'molarity',
        'molality', 'normality', 'n-factor', 'ppm', 'dilution', 'electrolyte'],
      objectives: [
        ['Answer the solution questions from the definitions: solute, solvent, homogeneous.',
         'تجاوب أسئلة المحلول من التعريفات: مذاب ومذيب ومتجانس'],
        ['Handle solubility and saturation, including which way temperature pushes each curve.',
         'تتعامل مع الذوبانية والتشبع، والحرارة بتدفع كل منحنى لأنهي اتجاه'],
        ['Pick the right concentration unit and convert without swapping denominators.',
         'تختار وحدة التركيز الصح وتحوّل من غير تبديل المقامات']
      ],
      groups: [
        { heads: [0, 1], titleEn: 'How the trail works + Leg 1: the solution',
          titleAr: 'الدرب بيشتغل إزاي + المرحلة 1: المحلول والمكونات' },
        { heads: [2], titleEn: 'Leg 2: electrolytes and conduction',
          titleAr: 'المرحلة 2: الإلكتروليتات والتوصيل' },
        { heads: [3], titleEn: 'Leg 3: solubility and its factors',
          titleAr: 'المرحلة 3: الذوبانية وعواملها' },
        { heads: [4], titleEn: 'Leg 4: concentration units', titleAr: 'المرحلة 4: وحدات التركيز' },
        { heads: [5], titleEn: 'Leg 5: dilution and calculations',
          titleAr: 'المرحلة 5: التخفيف والحسابات' },
        { heads: [6, 7], titleEn: 'Leg 6: choosing the right unit + formula sheet',
          titleAr: 'المرحلة 6: اختيار الوحدة المناسبة + ورقة القوانين' }
      ],
      summaryPts: [
        ['A solution is a homogeneous mixture: solute in solvent, evenly mixed.',
         'المحلول خليط متجانس: مذاب في مذيب، متوزع بالتساوي.'],
        ['Solubility is per 100 g of solvent at a stated temperature; saturation is a balance of dissolving and crystallising.',
         'الذوبانية لكل 100 جرام مذيب عند حرارة معينة، والتشبع توازن بين الذوبان والتبلور.'],
        ['Molarity uses final solution volume, molality uses solvent mass, and dilution keeps moles constant.',
         'المولارية بالحجم النهائي للمحلول، والمولالية بكتلة المذيب، والتخفيف بيحافظ على المولات.']
      ],
      checkpointQuizIdx: [0, 20, 55], reviewQuizIdx: [35, 60],
      hints: {
        0: ['Evenly mixed, and it cannot be filtered apart.',
            'متوزع بالتساوي، ومش بيترشّح وينفصل.'],
        20: ['Saturated does not mean stopped — it means the two rates match.',
            'التشبع مش معناه وقف، معناه المعدلين اتساووا.'],
        55: ['% w/v = grams per 100 mL of final solution.',
            'وزن/حجم = جرامات لكل 100 ملليلتر من المحلول النهائي.']
      },
      trapStations: [1, 3, 5], trapMistakeIdx: [0, 1, 3]
    },
    "anatomy-l2": {
     "minutes": 16,
     "coverImg": "img/anatomy-l2-tract.webp",
     "coverFlat": 1,
     "terms": [
      "Cardia",
      "Fundus",
      "Body",
      "Antrum",
      "Pylorus",
      "Mucosa",
      "Submucosa",
      "Muscularis",
      "Serosa",
      "Surface mucous cell",
      "Parietal cell",
      "Chief cell",
      "G-cell"
     ],
     "objectives": [
      [
       "The stomach is a J-shaped muscular organ in the upper left abdomen, below the diaphragm, running from the esophagus to the duodenum.",
       "المعدة عضو عضلي على شكل حرف J في أعلى يسار البطن تحت الحجاب الحاجز، من المريء للاثنا عشر."
      ],
      [
       "The wall has four layers, from inside out: mucosa, submucosa, muscularis, and serosa.",
       "الجدار فيه أربع طبقات من الداخل للخارج: المخاطية، وتحت المخاطية، والعضلية، والمصلية."
      ],
      [
       "Its functions: storage, mechanical and chemical digestion of proteins, limited absorption, and protection of its own wall from the acid.",
       "وظايفها: التخزين، والهضم الميكانيكي والكيميائي للبروتينات، وامتصاص محدود، وحماية جدارها نفسه من الحمض."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      2,
      4
     ],
     "reviewQuizIdx": [
      1,
      3
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "anatomy-l3": {
     "minutes": 18,
     "coverImg": "anatomy-l3-anatomy.jpg",
     "coverFlat": 1,
     "terms": [
      "Head",
      "Neck",
      "Body",
      "Tail",
      "Trypsin",
      "Chymotrypsin",
      "Carboxypeptidase",
      "Pancreatic lipase",
      "Pancreatic amylase",
      "Nucleases",
      "Beta cell",
      "Alpha cell",
      "Delta cell"
     ],
     "objectives": [
      [
       "The pancreas is a soft gland behind the stomach, and it belongs to both the digestive and the endocrine systems",
       "البنكرياس غدة طرية ورا المعدة، وبتنتمي للجهاز الهضمي والجهاز الصماوي في نفس الوقت. أجزاؤها: الرأس والعنق والجسم والذيل."
      ],
      [
       "Insulin from the beta cells lowers blood glucose",
       "الإنسولين من خلايا بيتا بيخفّض سكر الدم"
      ],
      [
       "The islets also make somatostatin and pancreatic polypeptide, which slow down the other hormones and digestion.",
       "الجزر بتصنع كمان السوماتوستاتين والببتيد البنكرياسي (PP)، وبيعملوا تهدئة للهرمونات التانية وللهضم."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      2,
      4
     ],
     "reviewQuizIdx": [
      1,
      3
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "anatomy-l4": {
     "minutes": 16,
     "coverImg": "anatomy-l4-liver.jpg",
     "coverFlat": 1,
     "terms": [
      "Metabolism",
      "Detoxification",
      "Storage",
      "Bile production",
      "Plasma proteins",
      "Duodenum",
      "Jejunum",
      "Ileum",
      "Cecum",
      "Ascending colon",
      "Transverse colon",
      "Descending colon",
      "Sigmoid colon",
      "Rectum and anal canal"
     ],
     "objectives": [
      [
       "The liver is the largest internal organ (about 1.5 kg), in the right upper abdomen below the diaphragm.",
       "الكبد أكبر عضو داخلي (حوالي 1.5 كجم)، في أعلى يمين البطن تحت الحجاب الحاجز."
      ],
      [
       "The small intestine is 6 to 7 meters: duodenum 25 cm, jejunum 2.5 m, ileum 3.5 m",
       "الأمعاء الدقيقة من 6 لـ 7 أمتار: الاثنا عشر 25 سم، والصائم 2.5 م، واللفائفي 3.5 م"
      ],
      [
       "The large intestine is 1.5 meters and has no villi: it absorbs water and electrolytes, forms feces, and makes vitamin K",
       "الأمعاء الغليظة 1.5 متر وبدون زغابات: بتمتص الماء والأيونات، وبتكوّن البراز، وبتصنع فيتامين K"
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      2,
      4
     ],
     "reviewQuizIdx": [
      1,
      3
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "anatomy-l7": {
     "minutes": 17,
     "coverImg": "anatomy-l7-skeleton.jpg",
     "coverFlat": 1,
     "terms": [
      "Skull to scapula",
      "Upper limb",
      "Pelvis and lower limb",
      "Skull",
      "Vertebral column",
      "Sternum",
      "Ribs",
      "Clavicle",
      "Scapula",
      "True ribs",
      "False ribs",
      "Floating ribs",
      "Humerus",
      "Radius and ulna",
      "Femur"
     ],
     "objectives": [
      [
       "Ribs: 7 true ribs attached to the sternum by cartilages, 5 false ribs that are not attached, and the last 2 are the floating ribs (numbers 11 and 12).",
       "الضلوع: 7 أضلاع حقيقية متصلة بالقص بغضاريف، و5 كاذبة مش متصلة، وآخر 2 هما الضلوع العايمة (رقم 11 و12)."
      ],
      [
       "The upper limb: the humerus is a single bone, then the radius and ulna, then the carpals, metacarpals and phalanges.",
       "الطرف العلوي: عظم العضد (humerus) عظم واحد، وبعده الكعبرة والزند، وبعدهم عظام الرسغ وراحة اليد والأصابع."
      ],
      [
       "The lower limb: tibia and fibula, then the tarsals (ankle), metatarsals (mid-foot) and phalanges (toes).",
       "الطرف السفلي: الظنبوب والشظية، وبعدهم عظام الكاحل (tarsals) ومنتصف القدم (metatarsals) وأصابع القدم."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      4,
      7
     ],
     "reviewQuizIdx": [
      1,
      6
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "anatomy-l6": {
     "minutes": 14,
     "coverImg": "anatomy-l6-parts.jpg",
     "coverFlat": 1,
     "terms": [
      "Skull",
      "Meninges",
      "Cerebrum",
      "Cerebellum",
      "Brainstem",
      "Hemispheres",
      "Corpus callosum",
      "Midbrain",
      "Pons",
      "Medulla oblongata"
     ],
     "objectives": [
      [
       "The brain is the control center of the nervous system, protected by three things: the skull, the meninges, and the cerebrospinal fluid (CSF) which surrounds it and absorbs shocks.",
       "الدماغ هو مركز التحكم بتاع الجهاز العصبي، ومحمي بتلات حاجات: الجمجمة، والسحايا (meninges)، والسائل الدماغي الشوكي (CSF) اللي بيحيط بيه وبيمتص الصدمات."
      ],
      [
       "The cerebrum is two hemispheres joined by the corpus callosum, and it has four lobes: frontal (decisions, planning, voluntary movement), parietal (touch, pain, temperature), occipital (vision), and temporal (hearing, memory, and Wernicke's area for language comprehension).",
       "المخ نصين مربوطين بالجسم الثفني (corpus callosum)، وفيه أربعة فصوص: الجبهي (قرار وتخطيط وحركة إرادية)، والجداري (لمس وألم ودرجة حرارة)، والقذالي (البصر)، والصدغي (السمع والذاكرة ومنطقة ويرنيك لفهم اللغة)."
      ],
      [
       "The medulla oblongata sits directly above the spinal cord but is not the spinal cord itself, and the cerebellum does not control voluntary movement",
       "النخاع المستطيل فوق الحبل الشوكي مباشرة بس مش هو الحبل الشوكي، والمخيخ مش هو اللي بيتحكم في الحركة الإرادية"
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "anatomy-s1": {
     "minutes": 11,
     "coverImg": "img/anatomy-s1-flow.webp",
     "coverFlat": 1,
     "terms": [
      "The three parts",
      "What blood vessels do",
      "The three types",
      "The vascular tree",
      "Artery",
      "Capillary",
      "Vein",
      "The route",
      "Veins in general",
      "Superficial veins",
      "Deep veins",
      "Perforating veins",
      "Cephalic vein",
      "Basilic vein"
     ],
     "objectives": [
      [
       "There are three types of blood vessel: artery, capillary and vein.",
       "فيه تلات أنواع من الأوعية الدموية: الشريان (artery)، والشعيرة (capillary)، والوريد (vein)."
      ],
      [
       "Veins are classified into superficial, deep and perforating veins.",
       "الأوردة بتتصنف لسطحية، وعميقة، وثاقبة (perforating)."
      ],
      [
       "The heart pumps the blood, the vessels carry it, and the whole system's job is transport: oxygen and nutrients out, waste back.",
       "القلب بيضخ الدم، والأوعية بتنقله، ووظيفة الدورة كلها النقل: أكسجين وغذاء للخارج، وفضلات راجعة."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "anatomy-s2": {
     "minutes": 16,
     "coverImg": "img/anatomy-s2-armveins.webp",
     "coverFlat": 1,
     "terms": [
      "Cephalic vein",
      "Basilic vein",
      "Median cubital vein",
      "Where the blood comes from",
      "Steps 1 to 3",
      "Steps 4 to 6",
      "Steps 7 to 10",
      "The needle angle",
      "Side of the arm",
      "Where the star vein is"
     ],
     "objectives": [
      [
       "Blood sampling (phlebotomy) needs eight tools: gloves, a syringe or vacutainer, a tourniquet, an alcohol swab, tubes, cotton, plaster, and a sharps container.",
       "سحب الدم (phlebotomy) محتاج تمن أدوات: جوانتي، وسرنجة أو vacutainer، ورباط (tourniquet)، وقطنة كحول، وأنابيب، وقطن، ولاصق، وحاوية الأدوات الحادة."
      ],
      [
       "The needle angle is 15 to 30 degrees from the skin: shallow, not steep.",
       "زاوية الإبرة من 15 لـ 30 درجة من سطح الجلد: سطحية مش حادة لتحت."
      ],
      [
       "The rule of the whole procedure: hygiene first and disposal last, and never touch the puncture site with a used cotton before the plaster.",
       "قاعدة الإجراء كله: النظافة الأول والتخلص في الآخر، ومتلمسش مكان الوخز بقطنة مستعملة قبل اللاصق."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "anatomy-s3": {
     "minutes": 10,
     "coverImg": "img/anatomy-s3-microscope.webp",
     "coverFlat": 1,
     "terms": [
      "Histology",
      "The word that matters",
      "What it looks at",
      "The definition",
      "What we study with it",
      "The four groups in order"
     ],
     "objectives": [
      [
       "Histology is the science of examining normal tissue, not diseased tissue.",
       "الهيستولوجيا هي علم فحص الأنسجة الطبيعية، مش المريضة."
      ],
      [
       "Its uses are four: biology and histology, the medical laboratory, education, and clinical diagnosis.",
       "استخداماته أربعة: الأحياء والهيستولوجيا، والمعمل الطبي، والتعليم، والتشخيص الإكليني."
      ],
      [
       "The most repeated exam question is classifying a named part into the right group, so learn the four counts by heart.",
       "أكثر سؤال بيتكرر هو تصنيف جزء معيّن في مجموعته الصح، فاحفظ الأربع أرقام دي."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "anatomy-s4": {
     "minutes": 10,
     "coverImg": "img/anatomy-s4-heart.webp?v=2",
     "coverFlat": 1,
     "terms": [
      "The aorta",
      "What it does",
      "The arch in detail",
      "The thoracic branches",
      "Coeliac artery",
      "SMA",
      "Renal arteries",
      "IMA",
      "The ending",
      "The order",
      "Thoracic branches",
      "Abdominal branches"
     ],
     "objectives": [
      [
       "The aorta is the largest artery in the body",
       "الأورطي أكبر شريان في الجسم"
      ],
      [
       "The arch gives the brachiocephalic trunk first, which splits into the right common carotid and the right subclavian, then the left common carotid and the left subclavian.",
       "القوس بيطلّع الجذع العضدي الرأسي (brachiocephalic) الأول، وهو بيتقسم للسباتي الأيمن المشترك والشريان تحت الترقوة الأيمن، وبعده السباتي الأيسر المشترك وتحت الترقوة الأيسر."
      ],
      [
       "The abdominal aorta gives the coeliac trunk, the superior mesenteric, the renal arteries, the inferior mesenteric, and then splits into the two common iliac arteries.",
       "الأورطي البطني بيطلّع الجذع السيلياك، والشريان المساريقي العلوي (SMA)، والشرايين الكلوية، والمساريقي السفلي (IMA)، وبعدين بيتقسم للشريانين الحرقفيين المشتركين."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "anatomy-q1": {
     "minutes": 45,
     "coverImg": "img/anatomy-l1-excretory.webp",
     "coverFlat": 1,
     "coverCap": "The excretory system: kidneys, ureters, bladder, urethra.",
     "coverCapAr": "الجهاز الإخراجي: الكلى والحالبين والمثانة ومجرى البول.",
     "terms": [
      "The five stations",
      "How to use it",
      "Note on numbering"
     ],
     "objectives": [
      [
       "This is the practical revision: 52 solved questions on the vessels, the arm veins, histology, the aorta and venipuncture, plus one microscope label exercise and a one-slide cheat sheet.",
       "دي مراجعة العملي: 52 سؤال محلول في الأوعية وأوردة الذراع والهيستولوجيا والأورطي وسحب الدم، بالإضافة لتمرين تسمية أجزاء الميكروسكوب وملخص في شريحة واحدة."
      ],
      [
       "The four sections of the aorta and what each one supplies carry a lot of questions (about 15), and in the arch the brachiocephalic trunk always comes first.",
       "أقسام الأورطي الأربعة وكل قسم بيغذّي إيه عليهم أسئلة كتير (حوالي 15)، وفي القوس الجذع العضدي الرأسي دايمًا الأول."
      ],
      [
       "Note that the question sheet jumps from 11 to 13, so there is no question 12, and a few questions repeat (4 = 33, 10 = 39, 48 = 51).",
       "خد بالك إن ورقة الأسئلة بتنط من 11 لـ 13، يعني مفيش سؤال 12، وفيه أسئلة مكررة (4 = 33، 10 = 39، 48 = 51)."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      26,
      51
     ],
     "reviewQuizIdx": [
      1,
      50
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "anatomy-q2": {
     "minutes": 45,
     "coverImg": "img/anatomy-l1-excretory.webp",
     "coverFlat": 1,
     "coverCap": "The excretory system: kidneys, ureters, bladder, urethra.",
     "coverCapAr": "الجهاز الإخراجي: الكلى والحالبين والمثانة ومجرى البول.",
     "terms": [
      "What is inside",
      "How to use it",
      "The order"
     ],
     "objectives": [
      [
       "The final revision is 138 solved questions: 79 multiple choice and 59 true or false, plus 12 figures, four tables from your own file, and a ten-question mock exam.",
       "مراجعة الفاينال 138 سؤال محلول: 79 اختيار من متعدد و59 صح وغلط، بالإضافة لـ 12 شكل، وأربع جداول من ملفك، وامتحان تجريبي من 10 أسئلة."
      ],
      [
       "Each question opens on its own and one tap reveals the answer, so answer before you tap.",
       "كل سؤال بيفتح لوحده ودوسة واحدة بتظهر الإجابة، فجاوب قبل ما تدوس."
      ],
      [
       "Use it system by system: finish one system's questions, then take the ten-question mock exam at the end.",
       "استخدمه نظام بنظام: خلّص أسئلة نظام واحد، وفي الآخر اعمل الامتحان التجريبي بتاع العشر أسئلة."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      69,
      137
     ],
     "reviewQuizIdx": [
      1,
      136
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "quality-l1": {
     "minutes": 19,
     "coverImg": "img/q1-service-scale.webp",
     "coverFlat": 1,
     "objectives": [
      [
       "الجودة: الصفات والخصائص اللي تخلي المنتج أو الخدمة يؤدي وظيفته ويرضي المستهلك — والوفاء بمتطلبات المستفيد وتجاوزها.",
       "الجودة: الصفات والخصائص اللي تخلي المنتج أو الخدمة يؤدي وظيفته ويرضي المستهلك — والوفاء بمتطلبات المستفيد وتجاوزها."
      ],
      [
       "ثلاثية جوران: تخطيط الجودة، وضبط الجودة، وتحسين الجودة.",
       "ثلاثية جوران: تخطيط الجودة، وضبط الجودة، وتحسين الجودة."
      ],
      [
       "أسباب الاهتمام بالجودة: تعليمية، واقتصادية، وخارجية، وبشرية.",
       "أسباب الاهتمام بالجودة: تعليمية، واقتصادية، وخارجية، وبشرية."
      ]
     ],
     "summaryIdx": [
      0,
      3,
      5
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "quality-l2": {
     "minutes": 18,
     "coverImg": "img/q2-timeline.webp",
     "coverFlat": 1,
     "objectives": [
      [
       "ضمان الجودة: إجراءات منظمة في الإدارة والتقييم تضمن مستوى معين من الجودة أو الارتقاء به، واسمه التاني الفاعلية المؤسسية.",
       "ضمان الجودة: إجراءات منظمة في الإدارة والتقييم تضمن مستوى معين من الجودة أو الارتقاء به، واسمه التاني الفاعلية المؤسسية."
      ],
      [
       "فيجنبوم: صاحب القرار الحقيقي هو المستهلك، واحتياجاته بتتغير فلازم نواكبها.",
       "فيجنبوم: صاحب القرار الحقيقي هو المستهلك، واحتياجاته بتتغير فلازم نواكبها."
      ],
      [
       "إيشيكاوا: خريطة السبب والنتيجة (هيكل السمكة)، والأدوات السبعة للتحسين المستمر.",
       "إيشيكاوا: خريطة السبب والنتيجة (هيكل السمكة)، والأدوات السبعة للتحسين المستمر."
      ]
     ],
     "summaryIdx": [
      0,
      4,
      7
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "quality-l3": {
     "minutes": 17,
     "coverImg": "img/q3-pioneers.webp",
     "coverFlat": 1,
     "objectives": [
      [
       "الجودة = تلبية احتياجات العميل وتوقعاته المعقولة، والحكم من ناحية العميل مش من ناحية المصنع.",
       "الجودة = تلبية احتياجات العميل وتوقعاته المعقولة، والحكم من ناحية العميل مش من ناحية المصنع."
      ],
      [
       "المبادئ الستة: عملية تراكمية، وعمل جماعي، وتشمل كل نواحي المؤسسة، والمستفيدون بيقرّروا الفاعلية، وتمكين العاملين، والإدارة الجماعية قاطرة الجودة.",
       "المبادئ الستة: عملية تراكمية، وعمل جماعي، وتشمل كل نواحي المؤسسة، والمستفيدون بيقرّروا الفاعلية، وتمكين العاملين، والإدارة الجماعية قاطرة الجودة."
      ],
      [
       "الالتزام بالمواصفات القياسية بيحقق متطلبات المستهلك قبل طرح المنتج، وإدارة الجودة الشاملة بتقلل التكاليف وتزيد الربحية.",
       "الالتزام بالمواصفات القياسية بيحقق متطلبات المستهلك قبل طرح المنتج، وإدارة الجودة الشاملة بتقلل التكاليف وتزيد الربحية."
      ]
     ],
     "summaryIdx": [
      0,
      3,
      5
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "quality-l4": {
     "minutes": 16,
     "coverImg": "img/q4-pathway.webp",
     "coverFlat": 1,
     "objectives": [
      [
       "التقويم الذاتي: المؤسسة بتقوّم أداءها بنفسها لتحدد نقاط القوة والضعف في قدرتها المؤسسية وفاعليتها التعليمية.",
       "التقويم الذاتي: المؤسسة بتقوّم أداءها بنفسها لتحدد نقاط القوة والضعف في قدرتها المؤسسية وفاعليتها التعليمية."
      ],
      [
       "SWOT: الداخل نقاط القوة والضعف، والخارج الفرص والمخاطر، ونتايجها بتغذي الخطة الاستراتيجية والرسالة والرؤية.",
       "SWOT: الداخل نقاط القوة والضعف، والخارج الفرص والمخاطر، ونتايجها بتغذي الخطة الاستراتيجية والرسالة والرؤية."
      ],
      [
       "وحدة ضمان الجودة هي اللي بتعرض المسودة النهائية على المستفيدين وتجمع انطباعاتهم.",
       "وحدة ضمان الجودة هي اللي بتعرض المسودة النهائية على المستفيدين وتجمع انطباعاتهم."
      ]
     ],
     "summaryIdx": [
      0,
      3,
      6
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "quality-l5": {
     "minutes": 17,
     "coverImg": "img/q5-path.webp",
     "coverFlat": 1,
     "objectives": [
      [
       "الدراسة الذاتية أداة لتوصيف وتشخيص الوضع الحالي: قوة وضعف وخطة مستقبلية، والتقويم الذاتي المؤسسة بتقوّم نفسها.",
       "الدراسة الذاتية أداة لتوصيف وتشخيص الوضع الحالي: قوة وضعف وخطة مستقبلية، والتقويم الذاتي المؤسسة بتقوّم نفسها."
      ],
      [
       "نموذج الهيئة قسمان: بيانات وصفية عن المؤسسة، ثم عملية التقويم الذاتي وفق معايير الاعتماد.",
       "نموذج الهيئة قسمان: بيانات وصفية عن المؤسسة، ثم عملية التقويم الذاتي وفق معايير الاعتماد."
      ],
      [
       "المعايير: ستة للقدرة المؤسسية، وأربعة للفاعلية التعليمية.",
       "المعايير: ستة للقدرة المؤسسية، وأربعة للفاعلية التعليمية."
      ]
     ],
     "summaryIdx": [
      0,
      3,
      6
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "quality-l6": {
     "minutes": 16,
     "coverImg": "img/q6-capacity.webp",
     "coverFlat": 1,
     "objectives": [
      [
       "عشرة معايير: ستة للقدرة المؤسسية، وأربعة للفاعلية التعليمية.",
       "عشرة معايير: ستة للقدرة المؤسسية، وأربعة للفاعلية التعليمية."
      ],
      [
       "تحديد الأولويات: ترتيب الأنشطة لتخصيص الموارد لبرامج مختارة، ومرتبط بالموارد المالية والمادية.",
       "تحديد الأولويات: ترتيب الأنشطة لتخصيص الموارد لبرامج مختارة، ومرتبط بالموارد المالية والمادية."
      ],
      [
       "جدول الشواهد: لكل ممارسة رمز وشاهد وجهة مسؤولة، والحكم بيشوف الدليل.",
       "جدول الشواهد: لكل ممارسة رمز وشاهد وجهة مسؤولة، والحكم بيشوف الدليل."
      ]
     ],
     "summaryIdx": [
      0,
      3,
      6
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "quality-l7": {
     "minutes": 14,
     "coverImg": "img/q7-chain.webp",
     "coverFlat": 1,
     "objectives": [
      [
       "ما لا تستطيع وصفه لا تستطيع قياسه، وما لا تقيسه لا تديره، وما لا تديره لا تحسّنه.",
       "ما لا تستطيع وصفه لا تستطيع قياسه، وما لا تقيسه لا تديره، وما لا تديره لا تحسّنه."
      ],
      [
       "التخطيط كنظام: مدخلات، وعمليات، ومخرجات — والعمليات بتشخّص وتحلّل وتختار وتخصص.",
       "التخطيط كنظام: مدخلات، وعمليات، ومخرجات — والعمليات بتشخّص وتحلّل وتختار وتخصص."
      ],
      [
       "التخطيط الاستراتيجي خمس سنوات أو أكتر، والتشغيلي سنة واحدة، والخطة هي الجسر فوق الفجوة.",
       "التخطيط الاستراتيجي خمس سنوات أو أكتر، والتشغيلي سنة واحدة، والخطة هي الجسر فوق الفجوة."
      ]
     ],
     "summaryIdx": [
      0,
      3,
      6
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "quality-l8": {
     "minutes": 14,
     "coverImg": "img/q8-cycle.webp",
     "coverFlat": 1,
     "objectives": [
      [
       "التخطيط الاستراتيجي خمس سنوات أو أكتر، والتشغيلي سنة واحدة، والمستويات: الوزارة أو الجامعة، فالكلية، فالأقسام، فالوحدات.",
       "التخطيط الاستراتيجي خمس سنوات أو أكتر، والتشغيلي سنة واحدة، والمستويات: الوزارة أو الجامعة، فالكلية، فالأقسام، فالوحدات."
      ],
      [
       "البيئة الداخلية ثمانية عناصر، أولها الهيكل التنظيمي، وآخرها نظم الجودة الداخلية.",
       "البيئة الداخلية ثمانية عناصر، أولها الهيكل التنظيمي، وآخرها نظم الجودة الداخلية."
      ],
      [
       "تحليل الفجوة بيقارن الوضع الحالي بالوضع المستهدف، والمحوران: القدرة المؤسسية بستة معايير، والفاعلية التعليمية بأربعة.",
       "تحليل الفجوة بيقارن الوضع الحالي بالوضع المستهدف، والمحوران: القدرة المؤسسية بستة معايير، والفاعلية التعليمية بأربعة."
      ]
     ],
     "summaryIdx": [
      0,
      3,
      6
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "rights-l1": {
     "minutes": 12,
     "coverImg": "img/r1-core.webp",
     "coverFlat": 1,
     "objectives": [
      [
       "حقوق الإنسان: المعايير الأساسية اللي بتحمي كرامة كل إنسان لمجرد إنه إنسان.",
       "حقوق الإنسان: المعايير الأساسية اللي بتحمي كرامة كل إنسان لمجرد إنه إنسان."
      ],
      [
       "الخصائص الأربع: العالمية، وغير قابلة للتصرف، والترابط وعدم التجزئة، والمساواة وعدم التمييز.",
       "الخصائص الأربع: العالمية، وغير قابلة للتصرف، والترابط وعدم التجزئة، والمساواة وعدم التمييز."
      ],
      [
       "الأجيال: الأول مدني وسياسي، والثاني اقتصادي واجتماعي وثقافي.",
       "الأجيال: الأول مدني وسياسي، والثاني اقتصادي واجتماعي وثقافي."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "rights-l2": {
     "minutes": 11,
     "coverImg": "img/r2-tower.webp",
     "coverFlat": 1,
     "objectives": [
      [
       "الإعلان العالمي لحقوق الإنسان اعتمدته الجمعية العامة للأمم المتحدة في ١٠ ديسمبر ١٩٤٨ في باريس.",
       "الإعلان العالمي لحقوق الإنسان اعتمدته الجمعية العامة للأمم المتحدة في ١٠ ديسمبر ١٩٤٨ في باريس."
      ],
      [
       "الشرعة الدولية لحقوق الإنسان: الإعلان العالمي + العهد الدولي المدني والسياسي + العهد الدولي الاقتصادي والاجتماعي والثقافي.",
       "الشرعة الدولية لحقوق الإنسان: الإعلان العالمي + العهد الدولي المدني والسياسي + العهد الدولي الاقتصادي والاجتماعي والثقافي."
      ],
      [
       "المحطات: ١٩٤٨ اعتماد الإعلان، و١٩٦٦ اعتماد العهدين، و١٩٧٦ بدء النفاذ.",
       "المحطات: ١٩٤٨ اعتماد الإعلان، و١٩٦٦ اعتماد العهدين، و١٩٧٦ بدء النفاذ."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "rights-l3": {
     "minutes": 11,
     "coverImg": "img/r3-dates.webp",
     "coverFlat": 1,
     "objectives": [
      [
       "العهد الدولي الاقتصادي والاجتماعي والثقافي اعتمدته الجمعية العامة في ١٦ ديسمبر ١٩٦٦، ونفذ ١٩٧٦.",
       "العهد الدولي الاقتصادي والاجتماعي والثقافي اعتمدته الجمعية العامة في ١٦ ديسمبر ١٩٦٦، ونفذ ١٩٧٦."
      ],
      [
       "الحقوق الستة: العمل وشروطه العادلة، والضمان الاجتماعي وحماية الأسرة، ومستوى المعيشة اللائق، والصحة، والتعليم، والحياة الثقافية.",
       "الحقوق الستة: العمل وشروطه العادلة، والضمان الاجتماعي وحماية الأسرة، ومستوى المعيشة اللائق، والصحة، والتعليم، والحياة الثقافية."
      ],
      [
       "الاتفاقيات المتخصصة: CEDAW للقضاء على التمييز ضد المرأة، وCRC لحقوق الطفل، وCAT لمناهضة التعذيب.",
       "الاتفاقيات المتخصصة: CEDAW للقضاء على التمييز ضد المرأة، وCRC لحقوق الطفل، وCAT لمناهضة التعذيب."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "rights-l4": {
     "minutes": 12,
     "coverImg": "img/r4-detainee.webp",
     "coverFlat": 1,
     "objectives": [
      [
       "الحق في الحياة، والكرامة الإنسانية اللي مبتوقفش عند باب السجن.",
       "الحق في الحياة، والكرامة الإنسانية اللي مبتوقفش عند باب السجن."
      ],
      [
       "حرية الرأي والتعبير ليها حدود قانونية، وحرية التجمع والاعتقاد.",
       "حرية الرأي والتعبير ليها حدود قانونية، وحرية التجمع والاعتقاد."
      ],
      [
       "الحقوق الاقتصادية والاجتماعية، والحقوق كلها مترابطة مش منفصلة.",
       "الحقوق الاقتصادية والاجتماعية، والحقوق كلها مترابطة مش منفصلة."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "rights-l6": {
     "minutes": 12,
     "coverImg": "img/r6-council.webp",
     "coverFlat": 1,
     "objectives": [
      [
       "مجلس حقوق الإنسان: هيئة حكومية دولية جوه منظومة الأمم المتحدة، أعضاؤه ٤٧ دولة تنتخبهم الجمعية العامة.",
       "مجلس حقوق الإنسان: هيئة حكومية دولية جوه منظومة الأمم المتحدة، أعضاؤه ٤٧ دولة تنتخبهم الجمعية العامة."
      ],
      [
       "هيئات المعاهدات: لجان خبراء بتراجع التزام الدول بالعهود والاتفاقيات.",
       "هيئات المعاهدات: لجان خبراء بتراجع التزام الدول بالعهود والاتفاقيات."
      ],
      [
       "البعثات الميدانية ولجان التقصي، ودور القضاء الدولي.",
       "البعثات الميدانية ولجان التقصي، ودور القضاء الدولي."
      ]
     ],
     "summaryIdx": [
      0,
      3,
      5
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "rights-l7": {
     "minutes": 10,
     "coverImg": "img/r7-types.webp",
     "coverFlat": 1,
     "objectives": [
      [
       "انتهاك حقوق الإنسان: فعل أو امتناع بيخالف المعايير، سواء الدولة عملت أو سكتت.",
       "انتهاك حقوق الإنسان: فعل أو امتناع بيخالف المعايير، سواء الدولة عملت أو سكتت."
      ],
      [
       "الانتهاكات بتحصل لأسباب سياسية واقتصادية واجتماعية، وأحياناً بغياب المساءلة.",
       "الانتهاكات بتحصل لأسباب سياسية واقتصادية واجتماعية، وأحياناً بغياب المساءلة."
      ],
      [
       "المواجهة على تلات مستويات: وطني، ودولي، وفردي — ومفيش مستوى لوحده بيكفي.",
       "المواجهة على تلات مستويات: وطني، ودولي، وفردي — ومفيش مستوى لوحده بيكفي."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      3
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "rights-l8": {
     "minutes": 11,
     "coverImg": "img/r8-ai.webp",
     "coverFlat": 1,
     "objectives": [
      [
       "التكنولوجيا بتفتح أسئلة جديدة: الخصوصية، والذكاء الاصطناعي والخوارزميات، وخطاب الكراهية مقابل حرية التعبير.",
       "التكنولوجيا بتفتح أسئلة جديدة: الخصوصية، والذكاء الاصطناعي والخوارزميات، وخطاب الكراهية مقابل حرية التعبير."
      ],
      [
       "النزاعات المسلحة والإرهاب: المعضلة بين الأمن والحرية، وحقوق الإنسان في أوقات الطوارئ.",
       "النزاعات المسلحة والإرهاب: المعضلة بين الأمن والحرية، وحقوق الإنسان في أوقات الطوارئ."
      ],
      [
       "الفصل الأخير: الوعي والتثقيف والواجبات — الحقوق معاها مسؤوليات.",
       "الفصل الأخير: الوعي والتثقيف والواجبات — الحقوق معاها مسؤوليات."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "infection-l1": {
     "minutes": 16,
     "coverImg": "img/infection-l1-microbes.webp",
     "coverFlat": 1,
     "terms": [
      "IPC",
      "Infection",
      "Where it enters",
      "The course",
      "Why it matters",
      "The basic measures",
      "Who is susceptible",
      "The malaria cycle"
     ],
     "objectives": [
      [
       "Infection prevention and control (IPC) is the organised approach to preventing and reducing the transmission of infectious microorganisms.",
       "مكافحة العدوى (IPC) هي النهج المنظم لمنع وتقليل انتقال الميكروبات المعدية."
      ],
      [
       "Basic measures: hand hygiene, personal protective equipment, cleaning, disinfection and sterilisation, and safe handling of sharps.",
       "الإجراءات الأساسية: نظافة اليدين، ومعدات الوقاية الشخصية، والتنظيف والتطهير والتعقيم، والتعامل الآمن مع الأدوات الحادة."
      ],
      [
       "Susceptibility is affected by age, immunity, chronic disease, nutrition and vaccination status.",
       "القابلية للعدوى بتتأثر بالعمر والمناعة والأمراض المزمنة والتغذية وحالة التطعيم."
      ]
     ],
     "summaryIdx": [
      0,
      3,
      5
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "infection-l2": {
     "minutes": 17,
     "coverImg": "img/infection-l2-6-4.webp",
     "coverFlat": 1,
     "terms": [
      "Standard precautions",
      "The four pillars",
      "The main components",
      "Hand hygiene",
      "Alcohol-based hand rub",
      "Soap and water",
      "PPE",
      "Gloves and masks",
      "Eye and face protection",
      "The full kit",
      "Respiratory hygiene",
      "Cleaning",
      "Sanitisation",
      "Disinfection",
      "The rule"
     ],
     "objectives": [
      [
       "Standard precautions apply to every patient, whether the infection is known, suspected or neither.",
       "الاحتياطات القياسية بتتطبق على كل مريض، سواء العدوى معروفة أو مشتبه فيها أو لا."
      ],
      [
       "Respiratory hygiene: cover the mouth and nose with a tissue or the elbow, discard the tissue, then clean your hands.",
       "نظافة التنفس: غطّ الفم والأنف بمنديل أو بثنية الكوع، وارمِ المنديل، وبعدها نظّف يديك."
      ],
      [
       "Rule: treat blood and body fluids as potentially infectious, and put on your PPE before handling them.",
       "القاعدة: تعامل مع الدم وسوائل الجسم كأنها معدية محتملة، وارتدِ معداتك قبل التعامل."
      ]
     ],
     "summaryIdx": [
      0,
      4,
      7
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "infection-l3": {
     "minutes": 14,
     "coverImg": "img/infection-l3-11-4.webp",
     "coverFlat": 1,
     "terms": [
      "Transmission-based precautions",
      "The three types",
      "What it stops",
      "The gear",
      "Example",
      "The four steps on the poster",
      "The room",
      "Examples"
     ],
     "objectives": [
      [
       "Transmission-based precautions are extra precautions added on top of standard precautions for patients known or suspected to carry specific organisms.",
       "احتياطات الانتقال بتتضاف فوق القياسية لمريض معروف أو مشتبه فيه بميكروب معين."
      ],
      [
       "Droplet precautions: surgical mask plus eye protection, six feet distance, a mask on the patient, and a private room when needed",
       "الرذاذ: كمامة جراحية وحماية للعين، ومسافة ستة أقدام، وكمامة للمريض، وغرفة خاصة عند الحاجة"
      ],
      [
       "They never replace standard precautions: they are added on top, and hand hygiene still comes first.",
       "مش بديل للقياسية: بتنضاف عليها، ونظافة اليدين لسه الأول."
      ]
     ],
     "summaryIdx": [
      0,
      3,
      5
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "infection-l5": {
     "minutes": 14,
     "coverImg": "img/infection-l5-6-4.webp",
     "coverFlat": 1,
     "terms": [
      "HAI",
      "The four common ones",
      "The others on the chart",
      "What it is",
      "Symptoms",
      "Prevention",
      "The four sites",
      "Evaluation",
      "Treatment",
      "Superficial incisional",
      "Deep incisional",
      "Organ or space",
      "HAP",
      "VAP"
     ],
     "objectives": [
      [
       "A healthcare-associated infection (HAI) is acquired by patients during or as a result of healthcare.",
       "العدوى المكتسبة من الرعاية الصحية بيكتسبها المريض أثناء الرعاية أو بسببها."
      ],
      [
       "CLABSI: organisms enter through a central line (internal jugular, subclavian, PICC, femoral)",
       "الخط المركزي: ميكروبات تدخل من الخط (وداجي داخلي، وتحت الترقوة، وPICC، وفخذي)"
      ],
      [
       "Two habits carry most of the prevention: insert a device only when necessary, and remove it as early as possible.",
       "أهم عادتين: متحطش جهاز إلا للضرورة، وشيله بأسرع ما يمكن."
      ]
     ],
     "summaryIdx": [
      0,
      4,
      7
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "infection-l6": {
     "minutes": 19,
     "coverImg": "img/infection-l6-8-4.webp",
     "coverFlat": 1,
     "terms": [
      "Laboratory biosafety",
      "Biological hazards",
      "The five agents",
      "What a prion is",
      "How it works",
      "Where they are found",
      "Inhalation",
      "Digestion",
      "Skin contact",
      "Needlestick and sharps",
      "Mucous membranes",
      "Prevention and control",
      "Lab coat",
      "Gloves",
      "Never in the lab",
      "Opening tubes and loops"
     ],
     "objectives": [
      [
       "Laboratory biosafety is the practices and procedures that protect laboratory workers, the environment and the community from biological hazards.",
       "السلامة الحيوية هي الممارسات اللي بتحمي العاملين بالمعمل والبيئة والمجتمع من المخاطر البيولوجية."
      ],
      [
       "Lab rules: a fastened lab coat inside the lab only, gloves removed before leaving, eye and face protection when splashes are likely, and closed-toe shoes.",
       "قواعد المعمل: بالطو مقفول جوه المعمل بس، وقفازات تتخلع قبل الخروج، وحماية للعين والوجه عند الرذاذ، وحذاء مقفول."
      ],
      [
       "There are ten types of biological hazards, including blood and body fluids, microbiological and pathological waste, sharps, moulds and yeasts, and stinging insects.",
       "أنواع المخاطر البيولوجية عشرة، منها الدم وسوائل الجسم، والمخلفات الميكروبية والمرَضية، والأدوات الحادة، والعفن والخمائر، والحشرات اللاسعة."
      ]
     ],
     "summaryIdx": [
      0,
      4,
      7
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "infection-l7": {
     "minutes": 16,
     "coverImg": "img/infection-l7-amr-selection.webp",
     "coverFlat": 1,
     "terms": [
      "AMR",
      "The consequence",
      "How it happens",
      "Beta-lactam resistance",
      "Why that matters",
      "The main causes",
      "The five in the chart",
      "What the WHO poster says",
      "If you stop early",
      "Take as prescribed",
      "Finish the course",
      "Never share",
      "Never self-medicate",
      "The chain in six steps",
      "Environmental impact",
      "Beta-lactams"
     ],
     "objectives": [
      [
       "Antimicrobial resistance (AMR): microorganisms gain the ability to resist drugs designed to kill them, so they survive, multiply and spread, and the infection becomes harder to treat.",
       "مقاومة المضادات: الميكروبات بتكتسب القدرة على مقاومة الأدوية المصممة لقتلها، فبتنجو وتتكاثر وتنتشر، والعدوى تصعب معالجتها."
      ],
      [
       "Rules: take antibiotics exactly as prescribed, finish the course, never share them, and never self-medicate.",
       "القواعد: خد المضاد زي ما اتوصف، وكمّل الكورس، وماتشاركش المضاد، وماتعالجش نفسك."
      ],
      [
       "Beta-lactams kill bacteria by blocking cell wall synthesis (penicillins and cephalosporins), while infection control prevents spread, reduces HAIs and keeps antibiotics working.",
       "البيتا لاكتام بتقتل البكتيريا بمنع تكوين الجدار الخلوي، ومكافحة العدوى بتمنع الانتشار وبتقلل العدوى المكتسبة وبتخلي المضادات تفضل شغالة."
      ]
     ],
     "summaryIdx": [
      0,
      4,
      7
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "infection-l8": {
     "minutes": 13,
     "coverImg": "img/infection-l8-safety.webp",
     "coverFlat": 1,
     "terms": [
      "Occupational health",
      "The main objectives",
      "The goals",
      "The proof",
      "Recommended vaccines",
      "Injectable hepatitis B vaccine",
      "Nasal mucosal vaccine",
      "Intestinal mucosal vaccine",
      "COVID-19 side effects",
      "What it is",
      "Risk factors",
      "When to seek care",
      "Not immunized or unknown",
      "Who gets the flu vaccine",
      "Eight ways to prevent hepatitis A"
     ],
     "objectives": [
      [
       "Occupational health protects healthcare workers from work-related injuries, infections and health hazards.",
       "الصحة المهنية بتحمي العاملين الصحيين من الإصابات والعدوى والمخاطر المرتبطة بالشغل."
      ],
      [
       "Physical: radiation, noise, heat, slips and falls, poor lighting",
       "الفيزيائية: إشعاع وضجيج وحرارة وانزلاق وسقوط وإضاءة ضعيفة"
      ],
      [
       "Recommended vaccines for healthcare workers: hepatitis B, tetanus, influenza and COVID-19 per national guidance.",
       "اللقاحات الموصى بها للعاملين: التهاب الكبد B، والتيتانوس، والإنفلونزا، وكوفيد حسب التوصيات الوطنية."
      ]
     ],
     "summaryIdx": [
      0,
      4,
      7
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "physics-l1": {
     "minutes": 19,
     "coverImg": "phys-l1-dims.jpg",
     "coverFlat": 1,
     "terms": [
      "Length",
      "Mass",
      "Time",
      "Area",
      "Volume",
      "Speed",
      "Acceleration"
     ],
     "objectives": [
      [
       "Three fundamental dimensions: length L (metre), mass M (kilogram) and time T (second).",
       "الأبعاد الأساسية التلاتة: الطول L (المتر)، والكتلة M (الكيلوجرام)، والزمن T (الثانية)."
      ],
      [
       "Dimensional analysis: area is L², volume L³, speed L/T and acceleration L/T².",
       "تحليل الأبعاد: المساحة L تربيع، والحجم L تكعيب، والسرعة طول على زمن، والعجلة طول على زمن تربيع."
      ],
      [
       "Significant figures carry the precision of a measurement, and prefixes such as kilo, milli and micro scale a unit by powers of ten.",
       "الأرقام المعنوية بتحمل دقة القياس، والبادئات زي الكيلو والملي والميكرو بتغيّر الوحدة بقوى العشرة."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      5,
      9
     ],
     "reviewQuizIdx": [
      1,
      8
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "physics-l2-cf": {
     "minutes": 16,
     "coverImg": "phys-l2-system.jpg",
     "coverFlat": 1,
     "terms": [
      "System",
      "Surroundings",
      "Boundary",
      "Thermodynamics",
      "Entropy",
      "Equilibrium",
      "Zeroth law",
      "First law",
      "Second law",
      "Third law",
      "Property",
      "Intensive property",
      "Extensive property",
      "Density"
     ],
     "objectives": [
      [
       "A system is a region of energy and/or matter separated from its surroundings by a boundary, which may be real or imaginary, fixed or movable.",
       "النظام منطقة فيها طاقة أو مادة، مفصولة عن محيطها بحدود حقيقية أو وهمية، ثابتة أو متحركة."
      ],
      [
       "The first law is conservation of energy",
       "القانون الأول حفظ الطاقة، والتاني إن الإنتروبيا بتزيد في النظام المعزول، والتالت إن الإنتروبيا بتقرب من قيمة ثابتة عند الصفر المطلق."
      ],
      [
       "Density is mass per unit volume, specific volume is its reciprocal, and specific gravity is the ratio of a substance's density to a standard, usually water at 4 °C.",
       "الكثافة كتلة على حجم، والحجم النوعي مقلوبها، والكثافة النسبية نسبة كثافة المادة لكثافة الماء عند ٤ درجات."
      ]
     ],
     "summaryIdx": [
      0,
      3,
      5
     ],
     "checkpointQuizIdx": [
      0,
      4,
      7
     ],
     "reviewQuizIdx": [
      1,
      6
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "physics-l3": {
     "minutes": 19,
     "coverImg": "l3-s5-heat-flow.jpg",
     "coverFlat": 1,
     "terms": [
      "Heat",
      "Temperature",
      "Conduction",
      "Convection",
      "Radiation",
      "Internal energy",
      "Thermal system",
      "Mechanical equivalent of heat",
      "Specific heat",
      "Heat capacity",
      "Calorimetry",
      "Celsius",
      "Kelvin",
      "Fahrenheit",
      "Linear expansion"
     ],
     "objectives": [
      [
       "Heat is energy in transit between a system and its surroundings caused only by a temperature difference",
       "الحرارة طاقة في حالة انتقال بين النظام ومحيطه بسبب فرق الحرارة، ودايمًا بتنتقل من الأعلى للأقل."
      ],
      [
       "Specific heat c = Q/(m ΔT) is the heat per unit mass per degree, heat capacity C = m c belongs to the whole body, and Q = m c ΔT gives the heat exchanged.",
       "الحرارة النوعية c = Q/(m ΔT)، والسعة الحرارية C = m c للجسم كله، و Q = m c ΔT بتحسب الحرارة المتبادلة."
      ],
      [
       "Phase changes happen at constant temperature with latent heat Q = mL: melting and freezing, evaporation and condensation.",
       "تغيّر الطور بيحصل عند درجة حرارة ثابتة بحرارة كامنة Q = mL: الانصهار والتجمد، والتبخر والتكاثف."
      ]
     ],
     "summaryIdx": [
      0,
      4,
      7
     ],
     "checkpointQuizIdx": [
      0,
      4,
      7
     ],
     "reviewQuizIdx": [
      1,
      6
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "physics-l4": {
     "minutes": 25,
     "coverImg": "l4-lens-types.jpg",
     "coverFlat": 1,
     "terms": [
      "Lens",
      "Focal point",
      "Focal length",
      "Optical axis",
      "Light ray",
      "Oscilloscope",
      "Attenuator",
      "Amplifier",
      "Filter",
      "ADC",
      "Trigger system",
      "ECG",
      "EMG",
      "EEG"
     ],
     "objectives": [
      [
       "A lens is a piece of transparent material shaped so light bends: a convex lens is thicker in the middle and converges parallel rays to a focal point, while a concave lens is thinner in the middle and diverges them.",
       "العدسة مادة شفافة بتخلي الضوء ينحني: المحدبة أتخن في النص وبتجمّع الأشعة المتوازية في بؤرة، والمقعرة أرفع في النص وبتفرّقها."
      ],
      [
       "Lateral magnification M = hi/ho = −di/do",
       "التكبير الجانبي M = hi/ho = −di/do، والإشارة السالبة معناها صورة مقلوبة."
      ],
      [
       "Uses include reading signals and medical recordings such as ECG, EMG and EEG.",
       "الاستخدامات: قراءة الإشارات والتسجيلات الطبية زي رسم القلب والعضلات والمخ."
      ]
     ],
     "summaryIdx": [
      0,
      3,
      6
     ],
     "checkpointQuizIdx": [
      0,
      4,
      7
     ],
     "reviewQuizIdx": [
      1,
      6
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "physics-s1": {
     "minutes": 20,
     "coverImg": "s1-calorimeter.jpg",
     "coverFlat": 1,
     "terms": [
      "Thermal energy transfer",
      "Thermal equilibrium",
      "Calorimeter",
      "Mixture temperature",
      "C water",
      "m water",
      "m metal",
      "T water",
      "T mixture",
      "T metal",
      "Calorimeter assembly",
      "Metal bodies set",
      "Heating system",
      "Measuring tools"
     ],
     "objectives": [
      [
       "Aim: measure the specific heat capacity of three metals (aluminium, iron and brass) using a calorimeter and a Cobra SMARTsense temperature sensor.",
       "الهدف: قياس السعة الحرارية النوعية لتلات معادن (ألومنيوم وحديد ونحاس أصفر) باستخدام مسعر ومجس حرارة كوبرا سمارت سنس."
      ],
      [
       "Heat balance: the heat released by the hot metal equals the heat absorbed by the cold water, Q metal = Q water.",
       "اتزان الحرارة: الحرارة اللي المعدن السخن بيطلّعها بتساوي اللي المية الباردة بتمتصها، Q(metal) = Q(water)."
      ],
      [
       "Aluminium has the highest specific heat, so it raises the water temperature the most, and brass has the lowest.",
       "الألومنيوم أعلى سعة حرارية نوعية فبيرفع حرارة المية أكتر، والنحاس الأصفر أقلهم."
      ]
     ],
     "summaryIdx": [
      0,
      3,
      6
     ],
     "checkpointQuizIdx": [
      0,
      4,
      7
     ],
     "reviewQuizIdx": [
      1,
      6
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "physics-s2": {
     "minutes": 18,
     "coverImg": "s2-energy.jpg",
     "coverFlat": 1,
     "terms": [
      "Mechanical equivalent of heat",
      "Friction",
      "Thermal energy Q",
      "The apparatus",
      "The load",
      "The spring balance",
      "Cylinder",
      "Specific heat",
      "Forces",
      "One turn"
     ],
     "objectives": [
      [
       "The mechanical equivalent of heat is the ratio of mechanical work done to the heat generated, W/Q, and in SI units it equals 1.",
       "المكافئ الميكانيكي للحرارة هو نسبة الشغل الميكانيكي للحرارة المتولدة، W/Q، وفي الوحدات الدولية بيساوي 1."
      ],
      [
       "Heat generated: Q = c m (T2 − T1) — specific heat × cylinder mass × temperature rise.",
       "الحرارة المتولدة: Q = c·m·(T2 − T1)، الحرارة النوعية في كتلة الأسطوانة في فرق الحرارة."
      ],
      [
       "Results: work and heat come out equal in every run, so W/Q = 1.00, the theoretical value",
       "النتايج: الشغل والحرارة بيطلعوا متساويين في كل تجربة، فـ W/Q = 1.00 وهي القيمة النظرية"
      ]
     ],
     "summaryIdx": [
      0,
      3,
      6
     ],
     "checkpointQuizIdx": [
      0,
      4,
      7
     ],
     "reviewQuizIdx": [
      1,
      6
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "mechanics-l1": {
     "minutes": 27,
     "coverImg": "m1-path.jpg",
     "coverFlat": 1,
     "terms": [
      "Distance d",
      "Displacement s",
      "Speed v",
      "Velocity v",
      "Acceleration a",
      "The symbols",
      "Force F",
      "Base units",
      "Derived units",
      "Conversion factors",
      "Distance",
      "Displacement",
      "Speed",
      "Velocity"
     ],
     "objectives": [
      [
       "Mechanics 1 runs through five gates: distance and displacement, speed and velocity, acceleration, force with Newton's second law, then units and conversion.",
       "ميكانيكا ١ ماشية في خمس بوابات: المسافة والإزاحة، والسرعة والسرعة المتجهة، والعجلة، والقوة وقانون نيوتن التاني، وبعدين الوحدات والتحويل."
      ],
      [
       "Speed is distance over time (scalar)",
       "السرعة (speed) = المسافة ÷ الزمن وهي قياسية"
      ],
      [
       "Units and conversion: convert every quantity to SI before substituting, and remember that 1 km = 1000 m and 1 hour = 3600 s.",
       "الوحدات والتحويل: حوّل كل كمية للنظام الدولي قبل ما تعوّض، وافتكر إن ١ كم = ١٠٠٠ م، والساعة = ٣٦٠٠ ثانية."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      5,
      9
     ],
     "reviewQuizIdx": [
      1,
      8
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "mechanics-l2": {
     "minutes": 22,
     "coverImg": "m2-four-forces.jpg",
     "coverFlat": 1,
     "terms": [
      "Force F",
      "Weight W",
      "Normal force N",
      "Friction f",
      "Tension T",
      "Horizontal component Fx",
      "Vertical component Fy",
      "The two together",
      "Force",
      "Weight",
      "Normal force",
      "Friction",
      "Tension",
      "Component"
     ],
     "objectives": [
      [
       "Lecture 2 is about forces: what a force is, the four common forces, resolving a force into components, the free-body diagram, then two solved problems.",
       "المحاضرة ٢ عن القوى: إيه هي القوة، والقوى الأربعة الشائعة، وتحليل القوة لمركبتين، ومخطط الجسم الحر، وبعدين مسألتين محلولتين."
      ],
      [
       "The four common forces: weight (downwards, W = m g), the normal reaction (perpendicular to the surface), tension in a string, and friction along the surface opposing motion.",
       "القوى الأربعة الشائعة: الوزن (لتحت، W = m g)، ورد الفعل العمودي (عمودي على السطح)، وقوة الشد في الحبل، والاحتكاك على السطح ضد الحركة."
      ],
      [
       "The free-body diagram is the heart of the solution: draw the body alone, then every force acting on it, then resolve along two perpendicular axes and apply F = m a.",
       "مخطط الجسم الحر هو قلب الحل: ارسم الجسم لوحده، وبعدين كل قوة مؤثرة عليه، وحلّل على محورين متعامدين وطبّق F = m a."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      5,
      9
     ],
     "reviewQuizIdx": [
      1,
      8
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "mechanics-l3": {
     "minutes": 24,
     "coverImg": "m3-units.jpg",
     "coverFlat": 1,
     "terms": [
      "Mechanics",
      "Statics",
      "Dynamics",
      "Mass m",
      "Weight W",
      "Scalar",
      "Vector",
      "Signs on the axes",
      "The sign is the direction",
      "From the horizontal",
      "From the vertical",
      "The triangle tools",
      "Base unit",
      "Derived unit"
     ],
     "objectives": [
      [
       "Lecture 3 lays the base: what mechanics is, units and conversion, mass versus weight, scalars versus vectors, and the components of a force.",
       "المحاضرة ٣ بتحط الأساس: إيه هي الميكانيكا، والوحدات والتحويل، والكتلة والوزن، والقياسي والمتجه، ومركبات القوة."
      ],
      [
       "Mass is the amount of matter in the body and stays the same everywhere (kg)",
       "الكتلة هي مقدار المادة في الجسم وثابتة في أي مكان (كجم)"
      ],
      [
       "A force at an angle is replaced by two perpendicular components, F cos θ and F sin θ",
       "القوة المايلة بتتحول لمركبتين متعامدتين: F cos θ و F sin θ"
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      5,
      9
     ],
     "reviewQuizIdx": [
      1,
      8
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "mechanics-l4": {
     "minutes": 28,
     "coverImg": "m4-equilibrium.jpg",
     "coverFlat": 1,
     "terms": [
      "Translational equilibrium",
      "Constant velocity",
      "Weight W",
      "Normal contact N",
      "Tension T",
      "Applied force P or F",
      "Friction f",
      "Resultant R",
      "Equilibrant E",
      "Concurrent forces",
      "Equilibrant",
      "Normal contact force",
      "Friction"
     ],
     "objectives": [
      [
       "Lecture 4 moves to equilibrium and resultants: equilibrium and motion, the five common forces, free-body diagrams, resultants on one line, perpendicular forces, then an angled pull against an opposing force.",
       "المحاضرة ٤ عن الاتزان والمحصلة: الاتزان والحركة، والقوى الخمسة الشائعة، ومخطط الجسم الحر، والمحصلة على خط واحد، والقوى المتعامدة، وبعدين قوة مايلة ضد قوة معاكسة."
      ],
      [
       "Forces on one line: add them if they point the same way and subtract them if they oppose, then the sign of the resultant tells you the direction of motion.",
       "قوى على خط واحد: اجمعها لو في نفس الاتجاه واطرحها لو متعاكسة، وإشارة المحصلة بتقولك اتجاه الحركة."
      ],
      [
       "An angled pull against an opposing force: resolve the pull first, subtract the opposition from the horizontal component, then divide the remainder by the mass to get the acceleration.",
       "قوة مايلة ضد قوة معاكسة: حلّل القوة المايلة الأول، واطرح القوة المعاكسة من المركبة الأفقية، وبعدين اقسم الباقي على الكتلة تجيب العجلة."
      ]
     ],
     "summaryIdx": [
      0,
      3,
      5
     ],
     "checkpointQuizIdx": [
      0,
      5,
      9
     ],
     "reviewQuizIdx": [
      1,
      8
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "physics-q1": {
     "minutes": 35,
     "coverImg": "phys-l1-dims.jpg",
     "coverFlat": 1,
     "coverCap": "Length, mass and time: every measurement is built from them.",
     "coverCapAr": "الطول والكتلة والزمن: أي قياس مبني منهم.",
     "terms": [
      "Water",
      "Metals",
      "Section 2 rig",
      "Spherometer",
      "Specific heat capacity",
      "Thermal equilibrium",
      "Mechanical equivalent of heat",
      "Sagitta"
     ],
     "objectives": [
      [
       "What matters most for the exam",
       "الأهم للامتحان"
      ],
      [
       "Carriage 1: Section 1, specific heat of metals",
       "العربة 1: السكشن 1، السعة الحرارية للمعادن"
      ],
      [
       "Carriage 2: Section 2, mechanical equivalent of heat",
       "العربة 2: السكشن 2، المكافئ الميكانيكي للحرارة"
      ]
     ],
     "checkpointQuizIdx": [
      0,
      12,
      24
     ],
     "reviewQuizIdx": [
      1,
      23
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "physics-q2": {
     "minutes": 23,
     "coverImg": "phys-l1-dims.jpg",
     "coverFlat": 1,
     "coverCap": "Length, mass and time: every measurement is built from them.",
     "coverCapAr": "الطول والكتلة والزمن: أي قياس مبني منهم.",
     "objectives": [
      [
       "Five moves that solve the whole sheet",
       "خمس حركات بيحلوا الشيت كله"
      ],
      [
       "What adds and what inverts",
       "اللي بيجمع واللي بيقلب"
      ],
      [
       "Problems 1 to 6: resistors",
       "المسائل 1 لـ6: المقاومات"
      ]
     ],
     "checkpointQuizIdx": [
      0,
      7,
      13
     ],
     "reviewQuizIdx": [
      1,
      12
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "physics-q3": {
     "minutes": 45,
     "coverImg": "q3-calorimeter.jpg",
     "coverFlat": 1,
     "terms": [
      "cwater",
      "The masses",
      "The temperatures",
      "The working form",
      "Expected c",
      "The heat law",
      "Same currency",
      "The ratio",
      "The bench numbers",
      "Four runs",
      "The sagitta",
      "The base circle",
      "The chord relation",
      "The law",
      "mmetal"
     ],
     "objectives": [
      [
       "Six stops on one bench",
       "ست محطات على نفس الطاولة"
      ],
      [
       "What the exam keeps asking",
       "اللي الامتحان بيسأل عليه"
      ],
      [
       "Station 1: the heat balance",
       "المحطة 1: اتزان الحرارة"
      ]
     ],
     "checkpointQuizIdx": [
      0,
      12,
      24
     ],
     "reviewQuizIdx": [
      1,
      23
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "mechanics-l5": {
     "minutes": 21,
     "coverImg": "m5-moment.jpg",
     "coverFlat": 1,
     "terms": [
      "Moment M",
      "Sign convention",
      "Couple C",
      "Rotational equilibrium"
     ],
     "objectives": [
      [
       "Lecture 5 is moments: what a moment is, the perpendicular distance, finding a force from a moment, the couple, the pivot and the lever, then the exam room.",
       "المحاضرة ٥ عن العزم: إيه هو العزم، والمسافة العمودية، وإيجاد القوة من العزم، والزوجان، والارتكاز والعتلة، وبعدين غرفة الامتحان."
      ],
      [
       "Use the perpendicular distance, not the distance along the force: if the force is at an angle, take the perpendicular component or the perpendicular distance.",
       "استخدم المسافة العمودية مش المسافة على امتداد القوة: لو القوة مايلة، خد المركبة العمودية أو المسافة العمودية."
      ],
      [
       "The lever: equilibrium of moments means the sum of clockwise moments equals the sum of anticlockwise moments about the pivot.",
       "العتلة: اتزان العزوم معناه مجموع العزوم في اتجاه عقارب الساعة = مجموع العزوم في الاتجاه المضاد حول نقطة الارتكاز."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "mechanics-l6": {
     "minutes": 21,
     "coverImg": "m6-normal.jpg",
     "coverFlat": 1,
     "terms": [
      "Normal force N",
      "Friction f",
      "Reaction R",
      "Range of static friction",
      "Impending slip"
     ],
     "objectives": [
      [
       "Lecture 6 is friction: contact forces, static friction and its limit, the direction of friction, an angled pull against a push, weight on a ramp, then the exam room.",
       "المحاضرة ٦ عن الاحتكاك: قوى التلامس، والاحتكاك السكوني وحدوده، واتجاه الاحتكاك، والسحب المائل مقابل الدفع، والوزن على منحدر، وبعدين غرفة الامتحان."
      ],
      [
       "Static friction grows to match the applied force up to a maximum f(max) = μ N",
       "الاحتكاك السكوني بيكبر مع القوة المؤثرة لحد أقصى f(max) = μ N"
      ],
      [
       "On a ramp, the weight resolves into a component along the slope (m g sin θ) and one perpendicular to it (m g cos θ), and the normal reaction equals the perpendicular component.",
       "على المنحدر، الوزن بيتحلل لمركبة على امتداد السطح (m g sin θ) ومركبة عمودية عليه (m g cos θ)، ورد الفعل العمودي = المركبة العمودية."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      3,
      5
     ],
     "reviewQuizIdx": [
      1,
      4
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "mechanics-l7": {
     "minutes": 21,
     "coverImg": "m7-circle.jpg",
     "coverFlat": 1,
     "terms": [
      "Axis",
      "Radius r",
      "One revolution",
      "Period T",
      "Frequency f",
      "Hertz",
      "Centripetal acceleration",
      "Passenger feeling pushed outward",
      "Centripetal force Fc",
      "The real interaction"
     ],
     "objectives": [
      [
       "Lecture 7 is circular motion: the circle, period and frequency, speed on the path, the changing velocity, and the inward force, then the exam room.",
       "المحاضرة ٧ عن الحركة الدائرية: الدايرة، والدورة والتردد، وسرعة المسار، والسرعة المتجهة المتغيرة، والقوة للداخل، وبعدين غرفة الامتحان."
      ],
      [
       "The speed on the path is v = 2 π r / T, so the same period gives a bigger speed on a bigger radius.",
       "سرعة المسار v = 2 π r / T، فنفس الدورة بتدي سرعة أكبر على نصف قطر أكبر."
      ],
      [
       "The centripetal force is always directed towards the centre, F = m v² / r, and it is the net inward force (tension, friction or gravity) — not a new kind of force.",
       "القوة المركزية دايمًا ناحية المركز، F = m v² / r، وهي المحصلة للداخل (شد أو احتكاك أو جاذبية) — مش نوع جديد من القوى."
      ]
     ],
     "summaryIdx": [
      0,
      2,
      4
     ],
     "checkpointQuizIdx": [
      0,
      2,
      4
     ],
     "reviewQuizIdx": [
      1,
      3
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "mechanics-q1": {
     "minutes": 25,
     "coverImg": "m1-path.jpg",
     "coverFlat": 1,
     "coverCap": "The dashed path is the distance; the straight arrow from start to end is the displacement.",
     "coverCapAr": "المسار المتقطّع هو المسافة، والسهم المستقيم من البداية للنهاية هو الإزاحة.",
     "objectives": [
      [
       "How to work through the sheet",
       "إزاي تشتغل على الورقة"
      ],
      [
       "The three stages",
       "المراحل الثلاث"
      ],
      [
       "Stage 1 · Load Deck: Q1 to Q5",
       "المرحلة 1 · سطح الحمل: من س1 لس5"
      ]
     ],
     "checkpointQuizIdx": [
      0,
      2,
      4
     ],
     "reviewQuizIdx": [
      1,
      3
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "mechanics-q2": {
     "minutes": 42,
     "coverImg": "m1-path.jpg",
     "coverFlat": 1,
     "coverCap": "The dashed path is the distance; the straight arrow from start to end is the displacement.",
     "coverCapAr": "المسار المتقطّع هو المسافة، والسهم المستقيم من البداية للنهاية هو الإزاحة.",
     "objectives": [
      [
       "How the deck is arranged",
       "الديك متقسم إزاي"
      ],
      [
       "C1 · Motion and vectors",
       "القسم 1 · الحركة والمتجهات"
      ],
      [
       "C2 · Forces and equilibrium",
       "القسم 2 · القوى والاتزان"
      ]
     ],
     "checkpointQuizIdx": [
      0,
      2,
      4
     ],
     "reviewQuizIdx": [
      1,
      3
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
    "mechanics-q3": {
     "minutes": 30,
     "coverImg": "m1-path.jpg",
     "coverFlat": 1,
     "coverCap": "The dashed path is the distance; the straight arrow from start to end is the displacement.",
     "coverCapAr": "المسار المتقطّع هو المسافة، والسهم المستقيم من البداية للنهاية هو الإزاحة.",
     "terms": [
      "rpm"
     ],
     "objectives": [
      [
       "How to use the bank",
       "إزاي تستخدم بنك الأسئلة"
      ],
      [
       "The four sections",
       "الأقسام الأربعة"
      ],
      [
       "Section 1 · Geometry and kinematics",
       "القسم 1 · الهندسة والحركة"
      ]
     ],
     "checkpointQuizIdx": [
      0,
      2,
      4
     ],
     "reviewQuizIdx": [
      1,
      3
     ],
     "trapStations": [
      1,
      3,
      5
     ]
    },
  };

  var ARD = '0123456789';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }
  function stripTags(s) { return String(s == null ? '' : s).replace(/<[^>]+>/g, ''); }
  function qs(k) { return new URLSearchParams(location.search).get(k) || ''; }

  /* تمييز المصطلحات الإنجليزية المهمة بالأصفر — برّه وسوم HTML بس */
  function highlight(html, terms) {
    if (!terms || !terms.length) return html;
    var sorted = terms.slice().sort(function (a, b) { return b.length - a.length; });
    var re = new RegExp('\\b(' + sorted.map(function (t) {
      return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }).join('|') + ')\\b', 'gi');
    return String(html).split(/(<[^>]+>)/g).map(function (part) {
      if (part.charAt(0) === '<') return part;
      return part.replace(re, '<mark class="j-term">$1</mark>');
    }).join('');
  }

  /* ---------- رسوم SVG للرياضة: مستوى إحداثي لكل محطة ---------- */
  function svgMath(kind) {
    var W = 520, H = 360, S = 34, OX = 260, OY = 190;
    function X(x) { return OX + x * S; } function Y(y) { return OY - y * S; }
    var g = '';
    for (var i = -7; i <= 7; i++) g += '<line x1="' + X(i) + '" y1="10" x2="' + X(i) + '" y2="' + (H - 10) + '" stroke="#E7E2F5" stroke-width="1"/>';
    for (var j = -5; j <= 5; j++) g += '<line x1="10" y1="' + Y(j) + '" x2="' + (W - 10) + '" y2="' + Y(j) + '" stroke="#E7E2F5" stroke-width="1"/>';
    g += '<line x1="10" y1="' + OY + '" x2="' + (W - 10) + '" y2="' + OY + '" stroke="#37305E" stroke-width="2.2"/>'
      + '<line x1="' + OX + '" y1="10" x2="' + OX + '" y2="' + (H - 10) + '" stroke="#37305E" stroke-width="2.2"/>'
      + '<path d="M' + (W - 10) + ' ' + OY + ' l-11 -5 v10 Z" fill="#37305E"/>'
      + '<path d="M' + OX + ' 10 l-5 11 h10 Z" fill="#37305E"/>'
      + '<text x="' + (W - 26) + '" y="' + (OY - 10) + '" font-size="17" font-weight="700" fill="#37305E">x</text>'
      + '<text x="' + (OX + 10) + '" y="26" font-size="17" font-weight="700" fill="#37305E">y</text>'
      + '<text x="' + (OX - 16) + '" y="' + (OY + 20) + '" font-size="14" fill="#5F5982">O</text>';
    function line(x1, y1, x2, y2, color, dash, w) {
      return '<line x1="' + X(x1) + '" y1="' + Y(y1) + '" x2="' + X(x2) + '" y2="' + Y(y2) +
        '" stroke="' + color + '" stroke-width="' + (w || 3.4) + '" stroke-linecap="round"' +
        (dash ? ' stroke-dasharray="7 6"' : '') + '/>';
    }
    function pt(x, y, label, dx, dy, color) {
      return '<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="6" fill="' + (color || '#C0267A') +
        '" stroke="#fff" stroke-width="2.4"/><text x="' + (X(x) + (dx || 10)) + '" y="' + (Y(y) + (dy || -10)) +
        '" font-size="16" font-weight="700" fill="#171233">' + label + '</text>';
    }
    function txt(x, y, s, color, size) {
      return '<text x="' + X(x) + '" y="' + Y(y) + '" font-size="' + (size || 16) +
        '" font-weight="700" fill="' + (color || '#2B2E8F') + '">' + s + '</text>';
    }
    var body = '', capEn = '', capAr = '';
    if (kind === 'slope') {
      body = line(-6, -2, 6, 4, '#6D28D9') + line(0, 1, 2, 1, '#0F766E', true, 3) + line(2, 1, 2, 2, '#B45309', true, 3)
        + pt(0, 1, '(0, C)', -64, -8) + pt(2, 2, '', 0, 0)
        + txt(0.55, 0.55, 'run = 2', '#0F766E') + txt(2.25, 1.35, 'rise = 1', '#B45309')
        + txt(-5.6, 3.4, 'y = m x + C', '#6D28D9', 19) + txt(-5.6, 2.75, 'm = rise / run = 1/2', '#37305E', 15);
      capEn = 'Slope is rise over run: climb 1 for every 2 to the right, so m = 1/2.';
      capAr = 'الميل هو الصعود على المشي: اطلع 1 لكل خطوتين لليمين، يبقى m = 1/2.';
    } else if (kind === 'intercepts') {
      body = line(-2, 4.5, 6.5, -1.9, '#6D28D9') + pt(4, 0, '(4, 0)', 6, 24) + pt(0, 3, '(0, 3)', 10, -8)
        + txt(-5.8, 4.2, 'x/4 + y/3 = 1', '#6D28D9', 19)
        + txt(-5.8, 3.55, 'x-intercept a = 4, y-intercept b = 3', '#37305E', 14.5);
      capEn = 'The intercept form x/a + y/b = 1 reads both intercepts straight off the axes.';
      capAr = 'صورة الجزئين x/a + y/b = 1 بتقرا الجزئين المقطوعين من المحورين على طول.';
    } else if (kind === 'parallel') {
      body = line(-6, -3.5, 5, 2, '#6D28D9') + line(-6, -1.5, 5, 4, '#0F766E')
        + line(-4, 4.4, 3, -2.6, '#B45309', true)
        + txt(3.4, 2.5, 'm1', '#6D28D9', 18) + txt(3.4, 4.5, 'm2 = m1', '#0F766E', 16)
        + txt(1.6, -3.4, 'm1 × m2 = −1', '#B45309', 16);
      capEn = 'Parallel lines share one slope; a perpendicular line turns it into m1 × m2 = −1.';
      capAr = 'المتوازيين ليهم نفس الميل، والعمودي عليهم بيخلي حاصل ضرب الميلين = −1.';
    } else if (kind === 'point') {
      body = line(-5, -3.5, 6, 4.8, '#6D28D9') + pt(1, 1, '(x1, y1)', 12, -10)
        + txt(-6.2, 4.3, 'y − y1 = m (x − x1)', '#6D28D9', 18)
        + txt(3.6, 4.1, 'slope m', '#37305E', 15);
      capEn = 'One known point and the slope fix the whole line: y − y1 = m (x − x1).';
      capAr = 'نقطة معلومة والميل بيحددوا الخط كله: y − y1 = m (x − x1).';
    } else if (kind === 'twopoints') {
      body = line(-6, -3.2, 6, 3.6, '#6D28D9') + pt(-3, -1.4, 'A (x1, y1)', -96, 26) + pt(4, 2.6, 'B (x2, y2)', -6, -14)
        + line(-3, -1.4, 4, -1.4, '#0F766E', true, 3) + line(4, -1.4, 4, 2.6, '#B45309', true, 3)
        + txt(-0.4, -2.05, 'x2 − x1', '#0F766E', 15) + txt(4.25, 0.5, 'y2 − y1', '#B45309', 15);
      capEn = 'Two points give the slope: m = (y2 − y1) / (x2 − x1).';
      capAr = 'نقطتين بيدّوك الميل: m = (y2 − y1) / (x2 − x1).';
    } else if (kind === 'distance') {
      body = line(-3, -2, 3, -2, '#0F766E', true, 3) + line(3, -2, 3, 2, '#B45309', true, 3)
        + line(-3, -2, 3, 2, '#6D28D9', false, 4)
        + pt(-3, -2, 'A', -24, 22) + pt(3, 2, 'B', 10, -10)
        + txt(-0.9, -2.65, 'x2 − x1', '#0F766E', 15) + txt(3.25, -0.1, 'y2 − y1', '#B45309', 15)
        + txt(-1.5, 1.15, 'd', '#6D28D9', 20);
      capEn = 'Distance is the hypotenuse: d = √((x2 − x1)² + (y2 − y1)²).';
      capAr = 'المسافة هي الوتر: d = √((x2 − x1)² + (y2 − y1)²).';
    }
    return { svg: '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + capEn + '">' + g + body + '</svg>',
             capEn: capEn, capAr: capAr };
  }

  function build() {
    var id = qs('id');
    if (!ENABLED[id]) { document.documentElement.classList.remove('journey-pending'); return; }
    var L = (typeof LESSONS !== 'undefined' && LESSONS[id]) || null;
    var f = (typeof FILES !== 'undefined' && FILES.filter(function (x) { return x.id === id; })[0]) || null;
    var host = document.getElementById('lbody');
    if (!L || !L.blocks || !f || !host) { document.documentElement.classList.remove('journey-pending'); return; }
    var cfg = CONFIG[id] || {};
    var subj = (typeof SUBJECTS !== 'undefined' &&
      SUBJECTS.filter(function (s) { return s.id === f.subject; })[0]) || {};
    var arabicOnly = !!ARABIC_ONLY_SUBJECTS[f.subject];
    var terms = arabicOnly ? [] : (cfg.terms || []);

    /* تقسيم البلوكات لمحطات على العناوين */
    var lead = null, sections = [], cur = null;
    L.blocks.forEach(function (b) {
      if (b.t === 'lead' && !lead) { lead = b; return; }
      if (b.t === 'h') { cur = { head: b, blocks: [] }; sections.push(cur); return; }
      if (!cur) { cur = { head: null, blocks: [] }; sections.push(cur); }
      cur.blocks.push(b);
    });
    /* قسم «ملخص المحاضرة» بيتحقن من سكربتات تانية — خلاصة الرحلة بتغني عنه */
    sections = sections.filter(function (s) {
      var t = stripTags(s.head ? (s.head.ar || s.head.en || '') : '');
      return t.indexOf('ملخص المحاضرة') === -1;
    });
    var stations;
    if (cfg.groups) {
      stations = cfg.groups.map(function (g) {
        return { titleEn: g.titleEn, titleAr: g.titleAr, svg: g.svg,
                 sections: g.heads.map(function (hi) { return sections[hi]; }).filter(Boolean) };
      });
    } else {
      /* تجميع/تقسيم تلقائي لست محطات: العناوين الكتير بتتجمع بالترتيب،
         والعناوين القليلة أكبر قسم فيها بيتقسم جزئين */
      var secTitle = function (s) {
        return { en: arabicOnly ? '' : (s.head ? s.head.en : ''),
                 ar: s.head ? (arabicOnly ? s.head.en : (s.head.ar || s.head.en)) : '' };
      };
      var secs = sections.slice();
      while (secs.length < 6) {
        var bi = -1, bn = 1;
        secs.forEach(function (s, i) { if (s.blocks.length > bn) { bn = s.blocks.length; bi = i; } });
        if (bi === -1) break;
        var src = secs[bi], half = Math.ceil(src.blocks.length / 2);
        var mk = function (blocks, partEn, partAr) {
          return { head: src.head, blocks: blocks, partEn: partEn, partAr: partAr, splitPart: 1 };
        };
        secs.splice(bi, 1,
          mk(src.blocks.slice(0, half), ' — part 1', ' — الجزء الأول'),
          mk(src.blocks.slice(half), ' — part 2', ' — الجزء الثاني'));
      }
      if (secs.length <= 6) {
        var headCount = {}, headSeen = {};
        secs.forEach(function (s) { var k = s.head ? s.head.en : ''; headCount[k] = (headCount[k] || 0) + 1; });
        stations = secs.map(function (s) {
          var tt = secTitle(s), k = s.head ? s.head.en : '';
          var suffixEn = '', suffixAr = '';
          if (headCount[k] > 1) {
            headSeen[k] = (headSeen[k] || 0) + 1;
            suffixEn = ' — part ' + headSeen[k] + ' of ' + headCount[k];
            suffixAr = ' — الجزء ' + ar(headSeen[k]) + ' من ' + ar(headCount[k]);
          }
          return { titleEn: tt.en ? tt.en + suffixEn : '',
                   titleAr: tt.ar + suffixAr, sections: [s] };
        });
      } else {
        stations = [];
        var per = secs.length / 6;
        for (var gi = 0; gi < 6; gi++) {
          var part = secs.slice(Math.round(gi * per), Math.round((gi + 1) * per));
          if (!part.length) continue;
          var ft = secTitle(part[0]), lt = secTitle(part[part.length - 1]);
          stations.push({
            titleEn: part.length > 1 && lt.en && lt.en !== ft.en ? ft.en + ' + ' + lt.en : ft.en,
            titleAr: part.length > 1 && lt.ar && lt.ar !== ft.ar ? ft.ar + ' + ' + lt.ar : ft.ar,
            sections: part
          });
        }
      }
    }
    var minutes = cfg.minutes || Math.max(6, stations.length * 2);
    var perStation = Math.max(1, Math.round(minutes / stations.length));

    /* ---------- قطع عرض صغيرة ---------- */
    function trDetails(arHtml) {
      if (arabicOnly || !arHtml) return '';
      return '<details class="j-tr"><summary>الترجمة بالعربي</summary>' +
        '<div class="j-tr-body" dir="rtl" lang="ar">' + arHtml + '</div></details>';
    }
    function enBlock(en, arHtml, cls) {
      if (arabicOnly) return '<p class="' + (cls || '') + '" dir="rtl" lang="ar">' + en + '</p>';
      return '<p class="j-text-en j-en ' + (cls || '') + '" dir="ltr" lang="en">' +
        highlight(en, terms) + '</p>' + trDetails(arHtml);
    }
    function figHtml(b) {
      var capAr = (cfg.figCapAr && cfg.figCapAr[b.src]) || b.capAr;
      var cap = arabicOnly
        ? '<span dir="rtl" lang="ar">' + (capAr || b.cap || '') + '</span>'
        : '<span class="j-cap-en j-en" dir="ltr" lang="en">' + (b.cap || '') + '</span>' +
          (capAr ? '<span class="j-inline-ar" dir="rtl" lang="ar">' + capAr + '</span>' : '');
      var labelKey = cfg.figLabelKeys && cfg.figLabelKeys[b.src];
      var keyHtml = labelKey
        ? '<div class="j-label-key" dir="rtl" lang="ar"><b>مفتاح التسميات اللي في الصورة:</b><ul>' +
          labelKey.map(function (p) {
            return '<li><span class="j-en" dir="ltr" lang="en">' + p[0] + '</span>' +
              '<span class="j-key-ar">' + p[1] + '</span></li>';
          }).join('') + '</ul></div>'
        : '';
      return '<figure class="j-fig"><img src="' + b.src + '" alt="' +
        stripTags(b.cap || b.capAr || '').replace(/"/g, '') + '" loading="lazy" decoding="async">' +
        '<figcaption>' + cap + '</figcaption>' + keyHtml + '</figure>';
    }
    function svgFig(kind) {
      var d = svgMath(kind);
      return '<figure class="j-fig"><div class="j-svg" dir="ltr">' + d.svg + '</div><figcaption>' +
        '<span class="j-cap-en j-en" dir="ltr" lang="en">' + d.capEn + '</span>' +
        '<span class="j-inline-ar" dir="rtl" lang="ar">' + d.capAr + '</span></figcaption></figure>';
    }
    function defsHtml(items) {
      return '<div class="j-defs">' + items.map(function (d) {
        if (arabicOnly) {
          return '<div class="j-def j-def-arabic"><span class="j-def-tag">تعريف — احفظه زي ما هو</span>' +
            '<span class="j-term-en" dir="rtl" lang="ar">' + (d[0] || '') + '</span>' +
            (d[3] ? '<span class="j-def-ar" dir="rtl" lang="ar">' + d[3] + '</span>' : '') + '</div>';
        }
        return '<div class="j-def"><span class="j-def-tag">تعريف — احفظه زي ما هو</span>' +
          '<span class="j-term-en j-en" dir="ltr" lang="en">' + (d[0] || '') + '</span>' +
          (d[1] ? '<span class="j-term-ar j-inline-ar" dir="rtl" lang="ar">' + d[1] + '</span>' : '') +
          (d[2] ? '<span class="j-def-en j-en" dir="ltr" lang="en">' + highlight(d[2], terms) + '</span>' : '') +
          (d[3] ? trDetails(d[3]) : '') + '</div>';
      }).join('') + '</div>';
    }
    function stepsHtml(items, kind) {
      var short = items.every(function (x) {
        return stripTags(x[0]).length <= 46 && stripTags(x[1] || '').length <= 46;
      });
      if (short && !arabicOnly) {
        return '<div class="j-example"><span class="j-ex-tag">مثال وتطبيق — بيثبّت المعلومة</span>' +
          '<div class="j-route" dir="ltr">' + items.map(function (x, i) {
            return (i ? '<span class="j-arrow">→</span>' : '') +
              '<span class="j-stop"><b class="j-en" dir="ltr" lang="en">' + x[0] + '</b>' +
              (x[1] ? '<span class="j-inline-ar" dir="rtl" lang="ar">' + x[1] + '</span>' : '') + '</span>';
          }).join('') + '</div></div>';
      }
      var tag = kind === 'def' ? 'تعريف — الصور اللي هتحتاجها' : 'مثال وتطبيق — بيثبّت المعلومة';
      var cls = kind === 'def' ? 'j-example j-forms' : 'j-example';
      return '<div class="' + cls + '"><span class="j-ex-tag">' + tag + '</span><ol class="j-steps">' +
        items.map(function (x, i) {
          var body = arabicOnly
            ? '<span class="j-step-en" dir="rtl" lang="ar" style="text-align:right">' + x[0] + '</span>'
            : '<span class="j-step-en j-en" dir="ltr" lang="en">' + highlight(x[0], terms) + '</span>' +
              trDetails(x[1]);
          return '<li><span class="j-sn">' + ar(i + 1) + '</span><div class="j-step-body">' + body + '</div></li>';
        }).join('') + '</ol></div>';
    }
    function cmpHtml(b) {
      function cell(en, arHtml) {
        if (arabicOnly) return '<span dir="rtl" lang="ar">' + en + '</span>';
        return '<span class="j-cell-en j-en" dir="ltr" lang="en">' + highlight(en, terms) + '</span>' +
          (arHtml ? '<span class="j-cell-ar j-inline-ar" dir="rtl" lang="ar">' + arHtml + '</span>' : '');
      }
      var head = (b.head || []).map(function (h, i) {
        if (arabicOnly) return '<th dir="rtl" lang="ar" style="text-align:right">' + h + '</th>';
        return '<th><span class="j-th-en j-en" dir="ltr" lang="en">' + h + '</span>' +
          (b.headAr && b.headAr[i] ? '<span class="j-th-ar j-inline-ar" dir="rtl" lang="ar">' + b.headAr[i] + '</span>' : '') + '</th>';
      }).join('');
      var rows = (b.rows || []).map(function (r) {
        return '<tr><td>' + cell(r[0], r[2]) + '</td><td>' + cell(r[1], r[3]) + '</td></tr>';
      }).join('');
      return '<div class="j-cmp"><table><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
    }
    function trapHtml(trap) {
      /* trap: [titleEn, bodyEn, bodyAr] أو بصيغة mistakes العربية */
      if (arabicOnly) {
        return '<div class="j-trap"><span class="j-trap-tag">خلي بالك — فخ الامتحان</span>' +
          '<span class="j-trap-en" dir="rtl" lang="ar" style="text-align:right">' + trap[0] + '</span>' +
          (trap[2] ? '<span class="j-trap-body-en" dir="rtl" lang="ar" style="text-align:right">' + trap[2] + '</span>' : '') + '</div>';
      }
      return '<div class="j-trap"><span class="j-trap-tag">خلي بالك — فخ الامتحان</span>' +
        '<span class="j-trap-en j-en" dir="ltr" lang="en">' + highlight(trap[0], terms) + '</span>' +
        (trap[1] ? '<span class="j-trap-body-en j-en" dir="ltr" lang="en">' + highlight(trap[1], terms) + '</span>' : '') +
        trDetails(trap[2]) + '</div>';
    }
    function blockHtml(b, stationIdx) {
      if (b.t === 'fig') return figHtml(b);
      if (b.t === 'text') return '<div class="j-card">' + enBlock(b.en, b.ar) + '</div>';
      if (b.t === 'defs') return defsHtml(b.items || []);
      if (b.t === 'steps') return stepsHtml(b.items || [], stationIdx === 0 && id === 'math-l1' ? 'def' : 'example');
      if (b.t === 'cmp') return cmpHtml(b);
      if (b.t === 'warn') {
        if (arabicOnly) return '<div class="j-trap"><span class="j-trap-tag">خلي بالك — فخ الامتحان</span>' +
          '<span class="j-trap-body-en" dir="rtl" lang="ar" style="text-align:right">' + b.en + '</span></div>';
        return '<div class="j-trap"><span class="j-trap-tag">خلي بالك — فخ الامتحان</span>' +
          '<span class="j-trap-body-en j-en" dir="ltr" lang="en">' + highlight(b.en, terms) + '</span>' +
          trDetails(b.ar) + '</div>';
      }
      if (b.t === 'qa') {
        var q = { q: b.q, qAr: b.qAr, opts: (b.opts || []).map(function (o) { return o[1]; }),
                  optAr: (b.opts || []).map(function (o) { return o[2] || ''; }),
                  a: (b.opts || []).findIndex(function (o) { return o[0] === b.a; }),
                  ex: b.ex, exAr: b.exAr, hint: '', hintAr: '' };
        return checkHtml(q, 'مثال محلول — جرّب بنفسك');
      }
      return '';
    }
    function sectionHtml(sec, stationIdx, isFirst, stationTitleEn) {
      var out = '';
      if (sec.head && !sec.splitPart && (!isFirst || (stationTitleEn && sec.head.en !== stationTitleEn))) {
        var onlySteps = sec.blocks.length && sec.blocks.every(function (b) {
          return b.t === 'steps' || b.t === 'fig';
        });
        if (!onlySteps) {
          return '<h3 class="j-subhead">' + (arabicOnly
            ? '<span dir="rtl" lang="ar">' + sec.head.en + '</span>'
            : '<span class="j-en" dir="ltr" lang="en">' + highlight(sec.head.en, terms) + '</span>' +
              (sec.head.ar ? '<span class="j-h-ar j-inline-ar" dir="rtl" lang="ar">' + sec.head.ar + '</span>' : '')) +
            '</h3>' + sec.blocks.map(function (b) { return blockHtml(b, stationIdx); }).join('');
        }
        /* عنوان فرعي (سؤال) + خطواته كمثال واحد */
        var steps = sec.blocks.filter(function (b) { return b.t === 'steps'; });
        var rest = sec.blocks.filter(function (b) { return b.t !== 'steps'; });
        out += '<div class="j-example"><span class="j-ex-tag">مثال وتطبيق — بيثبّت المعلومة</span>' +
          '<h3>' + (arabicOnly
            ? '<span dir="rtl" lang="ar">' + sec.head.en + '</span>'
            : '<span class="j-en" dir="ltr" lang="en">' + highlight(sec.head.en, terms) + '</span>' +
              (sec.head.ar ? '<span class="j-h-ar j-inline-ar" dir="rtl" lang="ar">' + sec.head.ar + '</span>' : '')) +
          '</h3>' + steps.map(function (b) {
            return '<ol class="j-steps">' + (b.items || []).map(function (x, i) {
              return '<li><span class="j-sn">' + ar(i + 1) + '</span><div class="j-step-body">' +
                (arabicOnly
                  ? '<span class="j-step-en" dir="rtl" lang="ar" style="text-align:right">' + x[0] + '</span>'
                  : '<span class="j-step-en j-en" dir="ltr" lang="en">' + highlight(x[0], terms) + '</span>' + trDetails(x[1])) +
                '</div></li>';
            }).join('') + '</ol>';
          }).join('') + '</div>';
        out += rest.map(function (b) { return blockHtml(b, stationIdx); }).join('');
        return out;
      }
      return sec.blocks.map(function (b) { return blockHtml(b, stationIdx); }).join('');
    }

    /* ---------- وقفات التثبيت والمراجعة ---------- */
    function quizToCheck(q, hintPair) {
      return { q: q.q, qAr: q.qAr, opts: q.opts, optAr: q.optAr, a: q.a,
               ex: q.ex, exAr: q.exAr,
               hint: hintPair ? hintPair[0] : 'Go back to the station you just finished and look for the key word.',
               hintAr: hintPair ? hintPair[1] : 'ارجع للمحطة اللي خلصتها ودوّر على الكلمة المفتاحية.' };
    }
    var checkpoints = [], reviewQs = [];
    if (cfg.checkpoints) { checkpoints = cfg.checkpoints; reviewQs = cfg.review || []; }
    else if (L.quiz && L.quiz.length) {
      var ci = cfg.checkpointQuizIdx || [0, 1, 2].filter(function (i) { return i < L.quiz.length; });
      var ri = cfg.reviewQuizIdx || [3, 4].filter(function (i) { return i < L.quiz.length; });
      checkpoints = ci.map(function (i) { return quizToCheck(L.quiz[i], cfg.hints && cfg.hints[i]); });
      reviewQs = ri.map(function (i) { return quizToCheck(L.quiz[i], cfg.hints && cfg.hints[i]); });
    }
    function checkHtml(q, tag) {
      var opts = (q.opts || []).map(function (o, i) {
        if (arabicOnly) return '<button type="button" class="j-opt" data-ok="' + (i === q.a ? '1' : '0') +
          '" dir="rtl" lang="ar" style="text-align:right">' + o + '</button>';
        return '<button type="button" class="j-opt" data-ok="' + (i === q.a ? '1' : '0') + '">' +
          '<span class="j-en" dir="ltr" lang="en">' + o + '</span>' +
          (q.optAr && q.optAr[i] && q.optAr[i] !== o ? '<span class="j-opt-ar j-inline-ar" dir="rtl" lang="ar">' + q.optAr[i] + '</span>' : '') +
          '</button>';
      }).join('');
      var hint = arabicOnly
        ? '<span class="j-fb-ar" dir="rtl" lang="ar">تلميح: ارجع للمحطة اللي خلصتها ودوّر على الكلمة المفتاحية.</span>'
        : '<span class="j-fb-en j-en" dir="ltr" lang="en">Hint: ' + (q.hint || '') + '</span>' +
          (q.hintAr ? '<span class="j-fb-ar j-inline-ar" dir="rtl" lang="ar">تلميح: ' + q.hintAr + '</span>' : '');
      var ans = arabicOnly
        ? '<span class="j-fb-ar" dir="rtl" lang="ar"><b>صح ✓</b> ' + (q.ex || '') + '</span>'
        : '<span class="j-fb-en j-en" dir="ltr" lang="en">Correct ✓ ' + (q.ex || '') + '</span>' +
          (q.exAr ? '<span class="j-fb-ar j-inline-ar" dir="rtl" lang="ar">' + q.exAr + '</span>' : '');
      return '<div class="j-check-card" data-check><span class="j-check-tag">' + tag + '</span>' +
        '<h3 class="' + (arabicOnly ? 'j-ar-q' : '') + '">' +
        (arabicOnly ? '<span dir="rtl" lang="ar">' + q.q + '</span>'
                    : '<span class="j-en" dir="ltr" lang="en">' + highlight(q.q, terms) + '</span>') + '</h3>' +
        (!arabicOnly && q.qAr ? trDetails(q.qAr) : '') +
        '<div class="j-opts">' + opts + '</div>' +
        '<div class="j-feedback hint">' + hint + '</div>' +
        '<div class="j-feedback ans">' + ans + '</div>' +
        '<div class="j-check-actions"><button type="button" data-hint>تلميح</button>' +
        '<button type="button" data-reveal>شوف الإجابة</button></div></div>';
    }

    /* ---------- أفخاخ الامتحان ---------- */
    var trapsByStation = {};
    if (cfg.traps) {
      Object.keys(cfg.traps).forEach(function (k) { trapsByStation[k] = [cfg.traps[k]]; });
    } else if (L.mistakes && L.mistakes.length) {
      var places = cfg.trapStations || [Math.min(1, stations.length - 1), stations.length - 1];
      var pick = cfg.trapMistakeIdx || places.map(function (_, i) { return i; });
      places.forEach(function (st, i) {
        var m = L.mistakes[pick[i]];
        if (m) (trapsByStation[st] = trapsByStation[st] || []).push(m);
      });
    }

    /* ---------- الخلاصة ---------- */
    var summ = (window.MASAR_SUMM && window.MASAR_SUMM[id]) || [];
    var summaryPts = [];
    if (summ.length) {
      var idxs = cfg.summaryIdx || [0, 1, 2];
      summaryPts = idxs.filter(function (i) { return summ[i]; }).map(function (i) {
        return typeof summ[i] === 'string' ? { en: summ[i], ar: summ[i] } : summ[i];
      });
    }
    if (!summaryPts.length && cfg.summaryPts) {
      summaryPts = cfg.summaryPts.map(function (p) { return { en: p[0], ar: p[1] }; });
    }
    if (!summaryPts.length && cfg.objectives) {
      summaryPts = cfg.objectives.map(function (o) { return { en: o[0], ar: o[1] }; });
    }
    if (!summaryPts.length && lead) summaryPts = [{ en: lead.en, ar: lead.ar }];

    /* ---------- الغلاف ---------- */
    var titleAr = L.titleAr || f.title;
    var coverVisual = '';
    if (cfg.coverImg) {
      var capB = L.blocks.filter(function (b) { return b.t === 'fig' && b.src === cfg.coverImg; })[0] || {};
      coverVisual = '<figure class="j-cover-fig"><div class="j-arch' + (cfg.coverFlat ? ' j-arch-flat' : '') + '"><img src="' + cfg.coverImg +
        '" alt="' + stripTags(capB.cap || titleAr).replace(/"/g, '') + '"></div><figcaption>' +
        (arabicOnly
          ? '<span class="j-inline-ar" dir="rtl" lang="ar">' + (capB.capAr || cfg.coverCapAr || '') + '</span>'
          : '<span class="j-cap-en j-en" dir="ltr" lang="en">' + (capB.cap || cfg.coverCap || '') + '</span>' +
            '<span class="j-inline-ar" dir="rtl" lang="ar">' + (capB.capAr || cfg.coverCapAr || '') + '</span>') +
        '</figcaption></figure>';
    } else if (cfg.coverSvg) {
      var d = svgMath(cfg.coverSvg);
      coverVisual = '<figure class="j-cover-fig"><div class="j-cover-svg" dir="ltr">' + d.svg + '</div>' +
        '<figcaption><span class="j-cap-en j-en" dir="ltr" lang="en">' + d.capEn + '</span>' +
        '<span class="j-inline-ar" dir="rtl" lang="ar">' + d.capAr + '</span></figcaption></figure>';
    }
    var objectives = cfg.objectives || stations.slice(0, 3).map(function (s) {
      return [s.titleEn, stripTags(s.titleAr)];
    });
    var objHtml = objectives.map(function (o) {
      if (arabicOnly) return '<li><span class="j-obj-ar" dir="rtl" lang="ar">' + o[1] + '</span></li>';
      return '<li><span class="j-obj-en j-en" dir="ltr" lang="en">' + o[0] + '</span>' +
        '<span class="j-obj-ar j-inline-ar" dir="rtl" lang="ar">' + o[1] + '</span></li>';
    }).join('');
    var leadHtml = lead ? (arabicOnly
      ? '<p class="j-lead-ar" dir="rtl" lang="ar" style="font-size:18px;color:var(--j-ink2)">' + lead.en + '</p>'
      : '<p class="j-lead-en j-en" dir="ltr" lang="en">' + highlight(lead.en, terms) + '</p>' +
        (lead.ar ? '<p class="j-lead-ar j-inline-ar" dir="rtl" lang="ar">' + lead.ar + '</p>' : '')) : '';
    var modeChip = arabicOnly ? 'الشرح عربي بالكامل' : 'الشرح إنجليزي + ترجمة عربي';
    var cover = '<section class="j-cover"><div class="j-cover-in"' +
      (coverVisual ? '' : ' style="grid-template-columns:1fr"') + '><div>' +
      '<span class="j-kicker">رحلة الدرس · ' + (subj.name || '') + '</span>' +
      '<h1 dir="rtl" lang="ar">' + titleAr + '</h1>' +
      (!arabicOnly && f.title && f.title !== titleAr && !/[\u0600-\u06FF]/.test(f.title)
        ? '<div class="j-sub-en j-en" dir="ltr" lang="en">' + f.title + '</div>' : '') +
      leadHtml +
      '<div class="j-chips"><span class="j-chip">حوالي ' + ar(minutes) + ' دقيقة</span>' +
      '<span class="j-chip">' + ar(stations.length) + ' محطات</span>' +
      '<span class="j-chip">' + ar(checkpoints.length) + ' وقفات تثبيت في الطريق</span>' +
      '<span class="j-chip">' + modeChip + '</span></div>' +
      '<div class="j-objectives"><h2>بعد الرحلة دي هتقدر:</h2><ul>' + objHtml + '</ul></div>' +
      '<a class="j-start" href="#j-station-1">يلا نبدأ الرحلة ←</a>' +
      '</div>' + coverVisual + '</div></section>';

    var modeNote = arabicOnly
      ? '<div class="j-mode-note" style="grid-template-columns:1fr"><div class="j-mode j-mode-ar">' +
        '<b>الجودة وحقوق الإنسان</b><p>المادتين دول شرحهم عربي بالكامل — مفيش طبقة ترجمة، والمصطلحات الإنجليزية اللي جوه النص زي ما هي من المحاضرة.</p></div></div>'
      : '<div class="j-mode-note"><div class="j-mode j-mode-en"><b>معظم المواد · زي دي</b>' +
        '<p>الشرح الأساسي بالإنجليزي، والترجمة العربية تحته في طبقة أفتح تقدر تفتحها وتقفلها — وده بيشمل الشرح والأمثلة وفخ الامتحان والخلاصة وأسئلة التثبيت والأهداف.</p></div>' +
        '<div class="j-mode j-mode-ar"><b>الجودة وحقوق الإنسان</b>' +
        '<p>المادتين دول بس شرحهم عربي بالكامل من غير طبقة ترجمة.</p></div></div>';

    /* ---------- خريطة الرحلة ---------- */
    var mapItems = stations.map(function (s, i) {
      return '<li data-map="' + i + '"><a href="#j-station-' + (i + 1) + '">' +
        '<span class="j-dot">' + ar(i + 1) + '</span><span dir="rtl" lang="ar">' + stripTags(s.titleAr) + '</span>' +
        '<span class="j-min">' + ar(perStation) + (perStation === 1 ? ' دقيقة' : perStation === 2 ? ' دقيقتين' : ' دقائق') + '</span></a></li>';
    }).join('') + '<li data-map="final"><a href="#j-final"><span class="j-dot">✓</span>' +
      '<span>الخلاصة والمراجعة</span></a></li>';
    var map = '<button type="button" class="j-map-btn" id="jMapBtn" aria-expanded="false">خريطة رحلة · ' +
      ar(stations.length) + ' محطات ▾</button>' +
      '<aside class="j-map" id="jMap"><div class="j-map-head"><span>خريطة رحلة</span>' +
      '<span class="j-map-n">' + ar(stations.length) + ' محطات</span></div>' +
      '<div class="j-progress"><i id="jProgBar"></i></div>' +
      '<span class="j-pct" id="jProgPct">أنجزت ٠٪ من الرحلة</span>' +
      '<ol>' + mapItems + '</ol>' +
      '<div class="j-legend">' +
      '<div><i style="background:#2B2E8F"></i>تعريف — احفظه زي ما هو</div>' +
      '<div><i style="background:#0F766E"></i>مثال وتطبيق — بيثبّت المعلومة</div>' +
      '<div><i style="background:#D98A16"></i>خلي بالك — فخ بييجي في الامتحان</div>' +
      '<div><i style="background:#FDE68A"></i>مصطلح إنجليزي مهم — متعلّم بالأصفر</div></div>' +
      (arabicOnly ? '' :
        '<button type="button" class="j-tr-toggle" data-tr-toggle>إظهار كل الترجمات</button>' +
        '<p class="j-tr-note">الزر ده بيفتح ويقفل طبقات الترجمة العربية اللي تحت الشرح والأمثلة والأسئلة والخلاصة. عناوين المحطات العربية ثابتة دايمًا.</p>') +
      '</aside>';

    /* ---------- المحطات + الوقفات ---------- */
    var checkpointAfter = {};
    checkpoints.forEach(function (_, k) {
      var at = Math.ceil(((k + 1) * stations.length) / checkpoints.length) - 1;
      checkpointAfter[Math.min(at, stations.length - 1)] = k;
    });
    var stationsHtml = '';
    stations.forEach(function (s, i) {
      stationsHtml += '<section class="j-station" id="j-station-' + (i + 1) + '" data-station="' + i + '">' +
        '<span class="j-num">' + ar(i + 1) + '</span>' +
        '<div class="j-kick">المحطة ' + (['الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'الثامنة'][i] || ar(i + 1)) +
        (i === 2 && id === 'anatomy-l1' ? ' · قلب الدرس' : '') + '</div>' +
        '<h2 dir="rtl" lang="ar">' + s.titleAr + '</h2>' +
        (!arabicOnly && s.titleEn ? '<div class="j-h-en j-en" dir="ltr" lang="en">' + s.titleEn + '</div>' : '') +
        (s.svg ? svgFig(s.svg) : '') +
        s.sections.map(function (sec, si) { return sectionHtml(sec, i, si === 0, s.titleEn || null); }).join('') +
        (trapsByStation[i] || []).map(trapHtml).join('') +
        '</section>';
      var cpIdx = checkpointAfter[i];
      if (cpIdx !== undefined && checkpoints[cpIdx]) {
        stationsHtml += '<div class="j-check"><span class="j-check-ic">؟</span>' +
          checkHtml(checkpoints[cpIdx], 'وقفة تثبيت · بعد المحطة ' + ar(i + 1)) + '</div>';
      }
    });

    /* ---------- الخلاصة وكمّل من هنا ---------- */
    var siblings = FILES.filter(function (x) { return x.subject === f.subject && x.part === f.part; });
    var pos = siblings.findIndex(function (x) { return x.id === f.id; });
    var next = siblings[pos + 1];
    var summaryHtml = summaryPts.map(function (p, i) {
      var inner = arabicOnly
        ? '<span class="j-sum-en" dir="rtl" lang="ar" style="text-align:right">' + (p.ar || p.en) + '</span>'
        : '<span class="j-sum-en j-en" dir="ltr" lang="en">' + highlight(p.en, terms) + '</span>' + trDetails(p.ar);
      return '<li><span class="j-sn">' + ar(i + 1) + '</span><div>' + inner + '</div></li>';
    }).join('');
    var contBtns = '';
    if (next) contBtns += '<a class="j-primary" href="lesson.html?subject=' + f.subject + '&id=' + next.id +
      '">كمّل من هنا: ' + stripTags(next.title) + ' ←</a>';
    if (L.quiz && L.quiz.length) contBtns += '<a href="quiz.html?subject=' + f.subject + '&id=' + f.id +
      '">اختبر نفسك · ' + ar(L.quiz.length) + ' أسئلة</a>';
    contBtns += '<a href="flashcards.html?subject=' + f.subject + '">فلاش كاردز المادة</a>';
    contBtns += '<a href="' + f.url + '" target="_blank" rel="noopener">الملف الأصلي (PowerPoint)</a>';
    if (!next && !(L.quiz && L.quiz.length)) contBtns =
      '<a class="j-primary" href="subject.html?subject=' + f.subject + '">كمّل من هنا: صفحة المادة ←</a>' + contBtns;

    var finalHtml = '<section class="j-final" id="j-final" data-station="final">' +
      '<span class="j-num">✓</span><div class="j-kick" style="color:var(--j-teal);font-weight:900;font-size:13.5px">وصلنا</div>' +
      '<h2 style="font-size:clamp(24px,3vw,32px);margin:2px 0 0;font-weight:900">الخلاصة في ' +
      ar(summaryPts.length) + ' نقط</h2>' +
      '<ol class="j-summary">' + summaryHtml + '</ol>' +
      (reviewQs.length ? '<h3 style="margin:26px 0 4px;font-size:20px;font-weight:900">أسئلة مراجعة سريعة</h3>' +
        reviewQs.map(function (q) {
          return '<div style="margin-top:14px">' + checkHtml(q, 'سؤال مراجعة') + '</div>';
        }).join('') : '') +
      '<div class="j-continue"><h3>كمّل من هنا</h3>' +
      '<p>خلصت رحلة المحاضرة دي. الخطوة الجاية على طول من هنا، من غير ما ترجع تدوّر.</p>' +
      '<div class="j-cont-btns">' + contBtns + '</div></div>' +
      '<div class="j-tools" id="jTools"></div></section>';

    host.innerHTML = '<div class="journey' + (arabicOnly ? ' j-arabic-only' : '') + '" id="journey">' +
      cover + modeNote +
      '<div class="j-layout">' + map + '<div class="j-stations">' + stationsHtml + finalHtml + '</div></div></div>';
    document.body.classList.add('journey-on');
    document.documentElement.classList.remove('journey-pending');

    /* نقل أدوات المحاضرة الحالية لآخر الرحلة بدل ما تضيع */
    var tools = document.getElementById('jTools');
    ['doneBtn', 'printBtn', 'audioCard', 'teachCard', 'labelCard'].forEach(function (tid) {
      var el = document.getElementById(tid);
      if (el && tools) { el.style.display = ''; tools.appendChild(el); }
    });

    /* ---------- تفاعلات ---------- */
    var root = document.getElementById('journey');
    var trOpen = false;
    root.querySelectorAll('[data-tr-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        trOpen = !trOpen;
        root.querySelectorAll('details.j-tr').forEach(function (d) { d.open = trOpen; });
        root.classList.toggle('tr-off', !trOpen);
        root.querySelectorAll('[data-tr-toggle]').forEach(function (b) {
          b.textContent = trOpen ? 'إخفاء كل الترجمات' : 'إظهار كل الترجمات';
        });
      });
    });
    var mapBtn = document.getElementById('jMapBtn'), mapEl = document.getElementById('jMap');
    if (mapBtn && mapEl) mapBtn.addEventListener('click', function () {
      var open = mapEl.classList.toggle('open');
      mapBtn.setAttribute('aria-expanded', open);
    });
    if (mapEl) mapEl.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { mapEl.classList.remove('open'); });
    });
    root.querySelectorAll('[data-check]').forEach(function (box) {
      var hint = box.querySelector('.j-feedback.hint'), ans = box.querySelector('.j-feedback.ans');
      box.querySelectorAll('.j-opt').forEach(function (btn) {
        btn.addEventListener('click', function () {
          box.querySelectorAll('.j-opt').forEach(function (b) { b.classList.remove('right', 'wrong'); });
          if (btn.dataset.ok === '1') {
            btn.classList.add('right'); ans.classList.add('show'); hint.classList.remove('show');
            box.dataset.solved = '1';
          } else { btn.classList.add('wrong'); hint.classList.add('show'); }
        });
      });
      var hb = box.querySelector('[data-hint]'), rb = box.querySelector('[data-reveal]');
      if (hb) hb.addEventListener('click', function () { hint.classList.toggle('show'); });
      if (rb) rb.addEventListener('click', function () {
        ans.classList.add('show'); hint.classList.remove('show');
        box.querySelectorAll('.j-opt').forEach(function (b) {
          b.classList.toggle('right', b.dataset.ok === '1'); b.classList.remove('wrong');
        });
      });
    });

    /* تقدم الرحلة + حالة الخريطة */
    var total = stations.length + 1, reached = 0;
    var bar = document.getElementById('jProgBar'), pct = document.getElementById('jProgPct');
    function paintProgress() {
      var p = Math.round((reached / total) * 100);
      if (bar) bar.style.width = p + '%';
      if (pct) pct.textContent = 'أنجزت ' + ar(p) + '٪ من الرحلة';
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          var key = e.target.dataset.station;
          var idx = key === 'final' ? stations.length : +key;
          reached = Math.max(reached, idx + 1);
          root.querySelectorAll('[data-map]').forEach(function (li) {
            var liIdx = li.dataset.map === 'final' ? stations.length : +li.dataset.map;
            li.classList.toggle('active', liIdx === idx);
            li.classList.toggle('done', liIdx < idx);
          });
          paintProgress();
        });
      }, { rootMargin: '-30% 0px -55% 0px' });
      root.querySelectorAll('[data-station]').forEach(function (s) { io.observe(s); });
    }
    paintProgress();
    window.MASAR_JOURNEY = { id: id, arabicOnly: arabicOnly, stations: stations.length,
                             checkpoints: checkpoints.length };
  }

  function init() {
    try { build(); }
    catch (e) {
      document.documentElement.classList.remove('journey-pending');
      document.body.classList.remove('journey-on');
      if (window.console) console.error('journey:', e);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
