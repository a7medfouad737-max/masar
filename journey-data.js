/* مسار — بيانات «رحلة الدرس». المحتوى إنجليزي أساسي والعربي ترجمة تحته. */
window.MASAR_JOURNEYS = window.MASAR_JOURNEYS || {};

window.MASAR_JOURNEYS['math-l1'] = {
  title: 'The Straight Line',
  kicker: 'رحلة درس · رياضيات ١',
  titleAr: 'الرياضيات ١ — الخط المستقيم',
  intro: 'One line, five forms. By the end of this trip you will read any straight line in the exam and switch between its forms without thinking.',
  introAr: 'خط واحد بخمس صيغ. آخر الرحلة هتقرأ أي خط مستقيم في الامتحان وتتنقل بين صيغه من غير تفكير.',
  minutes: 24,
  outcomes: [
    'Find the slope from two points, from an equation, or from a graph.',
    'Write the line in slope-intercept, point-slope and intercept form.',
    'Decide when two lines are parallel or perpendicular.',
    'Measure the distance between two points without a calculator slip.'
  ],
  outcomesAr: [
    'تجيب الميل من نقطتين، أو من المعادلة، أو من الرسم.',
    'تكتب الخط بصورة الميل والمقطع، وصورة النقطة والميل، وصورة المقاطع.',
    'تحدد إمتى الخطين متوازيين وإمتى متعامدين.',
    'تحسب المسافة بين نقطتين من غير غلطة آلة حاسبة.'
  ],
  stations: [
    {
      id: 's1', title: 'Slope', titleAr: 'الميل', min: 4, term: { en: 'Slope', ar: 'الميل' }, kind: 'slope',
      fig: 'm = (y₂ − y₁) / (x₂ − x₁)',
      body: 'The slope is how much y changes for every one step of x. Rise over run, nothing more. A positive slope climbs, a negative slope falls, and a horizontal line has m = 0.',
      bodyAr: 'الميل هو مقدار تغيّر y مع كل خطوة في x. الارتفاع على المسافة، مش أكتر. الميل الموجب بيطلع، السالب بينزل، والخط الأفقي ميله صفر.',
      example: {
        title: 'Slope from two points', titleAr: 'الميل من نقطتين',
        steps: [
          { q: 'A(1, 2) and B(4, 11). Find m.', a: 'm = (11 − 2) / (4 − 1) = 9 / 3 = 3', qAr: 'من النقطتين A(1, 2) و B(4, 11) هات الميل.', aAr: 'm = (11 − 2) / (4 − 1) = 9 / 3 = 3' },
          { q: 'A(0, 5) and B(2, 1). Find m.', a: 'm = (1 − 5) / (2 − 0) = −4 / 2 = −2', qAr: 'من النقطتين A(0, 5) و B(2, 1) هات الميل.', aAr: 'm = (1 − 5) / (2 − 0) = −4 / 2 = −2' }
        ]
      },
      check: {
        q: 'What is the slope of the line through (2, 3) and (6, 11)?', qAr: 'إيه ميل الخط المار بـ (2, 3) و (6, 11)؟',
        options: ['2', '1/2', '−2'],
        answer: 0,
        why: '(11 − 3) / (6 − 2) = 8 / 4 = 2.', whyAr: 'نطرح الصادات ونقسم على فرق السينات — الناتج 2.'
      },
      exam: 'The exam usually gives the two points in Arabic order and expects the slope, then the equation in the next part. Write the fraction, never a decimal.', examAr: 'الامتحان غالبًا بيديك النقطتين ويطلب الميل، وفي الجزء اللي بعده المعادلة. اكتب الكسر، مش العشري.'
    },
    {
      id: 's2', title: 'Slope-intercept form', titleAr: 'صورة الميل والمقطع', min: 4, term: { en: 'Slope-intercept form', ar: 'صورة الميل والمقطع' }, kind: 'intercept',
      fig: 'y = m x + c',
      body: 'Here m is the slope and c is where the line cuts the y-axis. If you can see c, you already have one point: (0, c).',
      bodyAr: 'هنا m هو الميل و c هو مكان قطع الخط لمحور y. لو شفت c يبقى معاك نقطة جاهزة: (0, c).',
      example: {
        title: 'Read the line', titleAr: 'اقرأ الخط',
        steps: [
          { q: 'y = 3x − 4. What are m and c?', a: 'm = 3, c = −4, so the line cuts y at (0, −4).', qAr: 'y = 3x − 4. إيه m و c؟', aAr: 'm = 3 و c = −4، يعني الخط بيقطع المحور الصادي عند (0, −4).' },
          { q: 'Turn 2x + y = 7 into slope-intercept form.', a: 'y = −2x + 7, so m = −2 and c = 7.', qAr: 'حوّل 2x + y = 7 لصورة الميل والمقطع.', aAr: 'y = −2x + 7، يعني m = −2 و c = 7.' }
        ]
      },
      check: {
        q: 'Which line passes through (0, 5) with slope −2?', qAr: 'أنهي خط بيعدي على (0, 5) وميله −2؟',
        options: ['y = −2x + 5', 'y = 5x − 2', 'y = 2x + 5'],
        answer: 0,
        why: 'c is the y-intercept, so c = 5 and m = −2.', whyAr: 'c هو مقطع المحور الصادي، فالمقطع 5 والميل سالب 2.'
      },
      exam: 'A classic trap: the equation arrives as 3y = 6x + 9. Divide everything by 3 first, then read m.', examAr: 'فخ كلاسيكي: المعادلة تيجي 3y = 6x + 9. اقسم كل حاجة على ٣ الأول، وبعدين اقرأ الميل.'
    },
    {
      id: 's3', title: 'Point-slope form', titleAr: 'صورة النقطة والميل', min: 4, term: { en: 'Point-slope form', ar: 'صورة النقطة والميل' }, kind: 'pointslope',
      fig: 'y − y₁ = m (x − x₁)',
      body: 'Use this when you have one point and the slope. It is the fastest route from words to an equation, and you can always tidy it into y = mx + c afterwards.',
      bodyAr: 'استخدمها لما يكون معاك نقطة وميل. أسرع طريق من الكلام لمعادلة، وبعدها ترتبها لصورة الميل والمقطع.',
      example: {
        title: 'Build the line', titleAr: 'ابني الخط',
        steps: [
          { q: 'Slope 2 through (3, 1).', a: 'y − 1 = 2(x − 3)  →  y = 2x − 5', qAr: 'ميل ٢ وبيعدي على (3, 1).', aAr: 'y − 1 = 2(x − 3)  →  y = 2x − 5' },
          { q: 'Slope −1/2 through (4, 0).', a: 'y − 0 = −1/2 (x − 4)  →  y = −x/2 + 2', qAr: 'ميل ½− وبيعدي على (4, 0).', aAr: 'y − 0 = −1/2 (x − 4)  →  y = −x/2 + 2' }
        ]
      },
      check: {
        q: 'Slope 4 through (2, 1). Which form is correct?', qAr: 'ميل 4 وبيعدي على (2, 1). أنهي صورة صح؟',
        options: ['y − 1 = 4(x − 2)', 'y + 1 = 4(x + 2)', 'y = 4x + 1'],
        answer: 0,
        why: 'Point-slope keeps the signs of the point: y − 1 and x − 2.', whyAr: 'صورة النقطة بتحافظ على إشارات النقطة نفسها.'
      },
      exam: 'Sign errors cost the whole mark. y − y₁ with a negative y₁ becomes plus.', examAr: 'غلطة الإشارة بتضيّع الدرجة كلها. y − y₁ لو y₁ سالبة بتبقى زائد.'
    },
    {
      id: 's4', title: 'Intercept form', titleAr: 'صورة المقطعین', min: 3, term: { en: 'Intercept form', ar: 'صورة المقطعين' }, kind: 'interceptform',
      fig: 'x / a + y / b = 1',
      body: 'a is where the line cuts x and b is where it cuts y. It is the quickest form when the question talks about intercepts or draws a triangle with the axes.',
      bodyAr: 'a مكان قطع الخط لمحور x و b مكان قطعه لمحور y. أسرع صيغة لما السؤال يتكلم عن المقاطع أو مثلث مع المحاور.',
      example: {
        title: 'From intercepts', titleAr: 'من المقاطع',
        steps: [
          { q: 'x-intercept 3, y-intercept 4.', a: 'x/3 + y/4 = 1  →  4x + 3y = 12', qAr: 'مقطع x = 3 ومقطع y = 4.', aAr: 'x/3 + y/4 = 1  →  4x + 3y = 12' },
          { q: 'Where does 2x + 5y = 10 cut the axes?', a: 'x-intercept a = 5, y-intercept b = 2.', qAr: '2x + 5y = 10 بيقطع المحورين فين؟', aAr: 'مقطع x هو a = 5، ومقطع y هو b = 2.' }
        ]
      },
      check: {
        q: 'The line x/2 + y/6 = 1 cuts the y-axis at:', qAr: 'الخط x/2 + y/6 = 1 بيقطع المحور الصادي عند:',
        options: ['6', '2', '3'],
        answer: 0,
        why: 'b is the y-intercept, so y = 6 when x = 0.', whyAr: 'b هو مقطع المحور الصادي، فالمطلوب 6.'
      },
      exam: 'If the question asks for the area of the triangle with the axes, it is ½ · a · b. Memorise that once.', examAr: 'لو السؤال طالب مساحة المثلث مع المحورين، فهي ½ · a · b. احفظها مرة واحدة.'
    },
    {
      id: 's5', title: 'Parallel and perpendicular', titleAr: 'المتوازي والمتعامد', min: 4, term: { en: 'Parallel / perpendicular', ar: 'المتوازي والمتعامد' }, kind: 'parallel',
      fig: 'm₁ = m₂   |   m₁ · m₂ = −1',
      body: 'Parallel lines share the slope. Perpendicular lines have slopes whose product is minus one, so the second slope is the negative reciprocal of the first.',
      bodyAr: 'المتوازي بيشارك نفس الميل. المتعامد ميله ضرب ميل الأول = سالب واحد، يعني مقلوب بإشارة معاكسة.',
      example: {
        title: 'Find the partner line', titleAr: 'هات الخط المرافق',
        steps: [
          { q: 'Parallel to y = 5x + 1 through (0, 2).', a: 'm = 5, so y = 5x + 2.', qAr: 'موازي لـ y = 5x + 1 وبيعدي على (0, 2).', aAr: 'm = 5، يعني y = 5x + 2.' },
          { q: 'Perpendicular to y = 2x + 3 through (4, 1).', a: 'm = −1/2, so y − 1 = −1/2 (x − 4).', qAr: 'عمودي على y = 2x + 3 وبيعدي على (4, 1).', aAr: 'm = −1/2، يعني y − 1 = −1/2 (x − 4).' }
        ]
      },
      check: {
        q: 'A line perpendicular to y = 3x + 1 has slope:', qAr: 'الخط العمودي على y = 3x + 1 ميله:',
        options: ['−1/3', '3', '1/3'],
        answer: 0,
        why: 'Negative reciprocal: 3 × (−1/3) = −1.', whyAr: 'المقلوب بالإشارة المعاكسة: سالب ثلث.'
      },
      exam: 'The exam loves: perpendicular to 2x − 3y = 6. Rearrange first, m = 2/3, then the answer slope is −3/2.', examAr: 'الامتحان بيحب: عمودي على 2x − 3y = 6. رتّب المعادلة الأول، m = 2/3، وبعدها الميل المطلوب −3/2.'
    },
    {
      id: 's6', title: 'Distance between two points', titleAr: 'المسافة بين نقطتين', min: 5, term: { en: 'Distance formula', ar: 'قانون المسافة' }, kind: 'distance',
      fig: 'd = √((x₂ − x₁)² + (y₂ − y₁)²)',
      body: 'It is Pythagoras wearing a coordinate costume. Square the differences, add, then take the root. Keep the square root until the last step.',
      bodyAr: 'نظرية فيثاغورس في ثوب إحداثيات. ربّع الفروق، اجمع، وخد الجذر. سيب الجذر لآخر خطوة.',
      example: {
        title: 'Distance, two ways', titleAr: 'المسافة بطريقتين',
        steps: [
          { q: 'Distance between (1, 2) and (4, 6).', a: 'd = √(3² + 4²) = √25 = 5', qAr: 'المسافة بين (1, 2) و (4, 6).', aAr: 'd = √(3² + 4²) = √25 = 5' },
          { q: 'Distance between (0, 0) and (5, 12).', a: 'd = √(25 + 144) = √169 = 13', qAr: 'المسافة بين (0, 0) و (5, 12).', aAr: 'd = √(25 + 144) = √169 = 13' }
        ]
      },
      check: {
        q: 'Distance between (2, 1) and (5, 5)?', qAr: 'المسافة بين (2, 1) و (5, 5)؟',
        options: ['5', '4', '7'],
        answer: 0,
        why: '√(3² + 4²) = 5.', whyAr: 'فرق السينات 3 وفرق الصادات 4، والوتر 5.'
      },
      exam: 'When the answer is a root that does not simplify, leave it exact. The grader wants √13, not 3.6.', examAr: 'لو الناتج جذر مش بيتبسّط، سيبه بالجذر. المصحح عايز √13 مش 3.6.'
    }
  ],
  summaryAr: [
    'الميل هو الارتفاع على المسافة: فرق الصادات على فرق السينات.',
    'صورة الميل والمقطع بتديك الميل ومقطع المحور الصادي من نظرة واحدة.',
    'صورة النقطة والميل بتبني الخط من نقطة واحدة وميل.',
    'صورة المقاطعين أسرع طريق لأسئلة المقاطعين.',
    'المتوازي: ميلين متساويين. المتعامد: حاصل ضرب الميلين يساوي سالب واحد.'
  ],

  summary: [
    'Slope is rise over run: m = (y₂ − y₁)/(x₂ − x₁).',
    'y = mx + c gives the slope and the y-intercept in one look.',
    'y − y₁ = m(x − x₁) builds a line from one point and a slope.',
    'x/a + y/b = 1 is the fastest form for intercept questions.',
    'Parallel means equal slopes, perpendicular means the product is −1.'
  ],
  quiz: [
    { q: 'Slope of the line through (1, 1) and (3, 7)?', options: ['3', '2', '6'], answer: 0, qAr: 'الميل للخط المار بـ (1, 1) و (3, 7)؟' },
    { q: 'y = −4x + 9 cuts the y-axis at:', options: ['9', '−4', '4'], answer: 0, qAr: 'الخط y = −4x + 9 بيقطع المحور الصادي عند:' },
    { q: 'Perpendicular to y = x/2 + 1 has slope:', options: ['−2', '2', '1/2'], answer: 0, qAr: 'الخط العمودي على y = x/2 + 1 ميله:' }
  ]
};

/* ===== مكافحة العدوى — المحاضرة ١ — «دافع عن القلعة» ===== */
window.MASAR_JOURNEYS['infection-l1'] = {
  title: 'Defend the Castle',
  kicker: 'رحلة درس · مكافحة العدوى',
  titleAr: 'مكافحة العدوى — المحاضرة ١',
  intro: 'Six gates stand between the germ and the host, and locking one gate stops the attack. What infection prevention and control is, what an infection is, why it matters, the basic measures, then the six links of the chain and the malaria cycle that runs through them.',
  introAr: 'ست بوابات بين الجرثومة والعائل، وقفل بوابة واحدة بيوقف الهجوم. يعني إيه منع العدوى ومكافحتها، وإيه هي العدوى، وليه مهمة، والإجراءات الأساسية، وبعدها حلقات السلسلة الستة ودورة الملاريا اللي بتعدي عليها.',
  minutes: 26,
  outcomes: [
    ['Define infection prevention and control, and say what an infection is.', 'تعريف منع العدوى ومكافحتها، وتعريف العدوى.'],
    ['Name the four aims of IPC and the four basic measures.', 'أربع أهداف لمنع العدوى وأربع إجراءات أساسية.'],
    ['List the six links of the chain of infection in order.', 'حلقات سلسلة العدوى الستة بالترتيب.'],
    ['Tell direct transmission from indirect, and say who is a susceptible host.', 'تفرّق بين الانتقال المباشر وغير المباشر، وتعرف مين العائل القابل للعدوى.'],
    ['Walk the malaria cycle through the six links.', 'تمشي دورة الملاريا على الحلقات الستة.']
  ],
  stations: [
    {
      id: 'i1', kind: 'gates', min: 5,
      title: 'The basics',
      titleAr: 'الأساسيات',
      cap: 'Six gates stand between the germ and the host. Lock one and the chain stops.',
      capAr: 'ست بوابات بين الجرثومة والعائل. اقفل واحدة والسلسلة بتقف.',
      body: 'Infection prevention and control (IPC) is the systematic approach used to prevent and reduce the transmission of infectious microorganisms. An infection happens when a microorganism enters the body, multiplies, and may cause disease. It enters through the nose, the mouth, the eye, the skin, the blood or the genital tract — and the course runs over ten chapters, starting with this introduction and the chain.',
      bodyAr: 'منع العدوى ومكافحتها (IPC) هو النهج المنظم لمنع وتقليل انتقال الميكروبات المعدية. والعدوى بتحصل لما ميكروب يدخل الجسم ويتكاثر وقد يسبب مرضاً. بيدخل من الأنف أو الفم أو العين أو الجلد أو الدم أو الجهاز التناسلي — والمقرر عشرة فصول، بيبدأ بالمقدمة والسلسلة.',
      check: {
        q: 'What is an infection?',
        qAr: 'إيه هي العدوى؟',
        options: [
          { en: 'A microorganism enters the body, multiplies, and may cause disease', ar: 'ميكروب يدخل الجسم ويتكاثر وقد يسبب مرضاً' },
          { en: 'A room that is not cleaned', ar: 'غرفة مش نضيفة' },
          { en: 'A type of antibiotic', ar: 'نوع من المضادات الحيوية' },
          { en: 'A laboratory test', ar: 'تحليل معملي' }
        ],
        answer: 0,
        hint: 'It happens inside the body, not in the room around it.',
        hintAr: 'بتحصل جوّه الجسم، مش في الغرفة اللي حواليه.',
        why: 'Entry, then multiplication, then possible disease — the three parts together.',
        whyAr: 'دخول، وبعدها تكاثر، وبعدها احتمال مرض — التلاتة مع بعض.'
      }
    },
    {
      id: 'i2', kind: 'shield', min: 4,
      title: 'What IPC measures aim to do',
      titleAr: 'إجراءات منع العدوى بتعمل إيه',
      cap: 'Four aims on the shield, and the four basic measures behind it.',
      capAr: 'أربع أهداف على الدرع، وأربع إجراءات أساسية وراها.',
      body: 'IPC measures aim to prevent infections before they occur, break the chain of infection, reduce the spread of infectious diseases, and protect healthcare and laboratory personnel. They matter because they reduce morbidity and mortality, prevent outbreaks, lower healthcare costs and protect staff. The basic measures are hand hygiene, personal protective equipment, cleaning, disinfection and sterilisation, and safe handling of sharps.',
      bodyAr: 'إجراءات منع العدوى بتهدف لمنع العدوى قبل حدوثها، وكسر سلسلة العدوى، وتقليل انتشار الأمراض المعدية، وحماية العاملين بالرعاية والمختبرات. ومهمة لأنها بتقلل المرض والوفيات، وبتمنع الفاشيات، وبتقلل التكاليف، وبتحمي العاملين. والإجراءات الأساسية هي نظافة اليدين، ومعدات الوقاية الشخصية، والتنظيف والتطهير والتعقيم، والتعامل الآمن مع الأدوات الحادة.',
      check: {
        q: 'Which of these is a basic IPC measure?',
        qAr: 'أنهي واحد إجراء أساسي لمنع العدوى؟',
        options: [
          { en: 'Hand hygiene', ar: 'نظافة اليدين' },
          { en: 'Surgery', ar: 'الجراحة' },
          { en: 'Prescribing antibiotics', ar: 'وصف المضادات الحيوية' },
          { en: 'Radiography', ar: 'الأشعة' }
        ],
        answer: 0,
        hint: 'The cheapest thing every worker does between patients.',
        hintAr: 'أرخص حاجة كل عامل بيعملها بين مريض ومريض.',
        why: 'Hands are the first defence — hygiene, PPE, cleaning and sharps safety are the four basic measures.',
        whyAr: 'اليدين أول دفاع — نظافة اليدين والمعدات والتطهير والأدوات الحادة هما الأربع إجراءات.'
      }
    },
    {
      id: 'i3', kind: 'chain', img: 'infection-l1-chain.png', min: 6,
      title: 'The six links',
      titleAr: 'الحلقات الستة',
      cap: 'Agent → reservoir → exit → transmission → entry → susceptible host.',
      capAr: 'العامل ← المستودع ← الخروج ← الانتقال ← الدخول ← العائل القابل للعدوى.',
      body: 'The chain of infection has six links: the infectious agent (bacteria, viruses, fungi or parasites), the reservoir where it lives and multiplies (humans, animals, water, soil, food, plants, surfaces), the portal of exit (respiratory secretions, blood, saliva, urine, skin), the mode of transmission, the portal of entry (respiratory tract, mouth, nose, eyes, broken skin, genitourinary tract), and the susceptible host.',
      bodyAr: 'سلسلة العدوى فيها ست حلقات: العامل المعدي (بكتيريا أو فيروسات أو فطريات أو طفيليات)، والمستودع اللي بيعيش ويتكاثر فيه (إنسان، حيوان، ماء، تربة، غذاء، نبات، أسطح)، ومنفذ الخروج (إفرازات تنفسية، دم، لعاب، بول، جلد)، وطريقة الانتقال، ومنفذ الدخول (الجهاز التنفسي، الفم، الأنف، العين، الجلد المتشقق، الجهاز البولي التناسلي)، والعائل القابل للعدوى.',
      check: {
        q: 'How many links are in the chain of infection?',
        qAr: 'كام حلقة في سلسلة العدوى؟',
        options: [
          { en: 'Five links', ar: 'خمس حلقات' },
          { en: 'Eight links', ar: 'تمان حلقات' },
          { en: 'Six links', ar: 'ست حلقات' },
          { en: 'Four links', ar: 'أربع حلقات' }
        ],
        answer: 2,
        hint: 'Count the gates in the title of the lecture.',
        hintAr: 'عدّ البوابات اللي في عنوان المحاضرة.',
        why: 'Agent, reservoir, exit, transmission, entry, host — six.',
        whyAr: 'العامل، المستودع، الخروج، الانتقال، الدخول، العائل — ستة.'
      }
    },
    {
      id: 'i4', kind: 'transmit', min: 4,
      title: 'Direct and indirect transmission',
      titleAr: 'الانتقال المباشر وغير المباشر',
      cap: 'Direct jumps person to person; indirect takes a vehicle or a vector.',
      capAr: 'المباشر بينتقل من شخص لشخص؛ وغير المباشر بيمرّ بوسيط أو ناقل.',
      body: 'Direct transmission is skin contact, kissing, sexual intercourse, or droplets travelling a short distance from talking, coughing or sneezing — influenza and pneumonia spread this way. Indirect transmission is airborne, vehicle-borne or vector-borne: through contaminated objects, water, food or insects.',
      bodyAr: 'الانتقال المباشر هو ملامسة الجلد أو التقبيل أو الجماع، أو رشاشات بتقطع مسافة قصيرة من الكلام أو الكحة أو العطس — الإنفلونزا والالتهاب الرئوي بينتقلوا كده. وغير المباشر محمول بالهواء أو بوسيط أو بناقل: عن طريق أشياء ملوثة أو ماء أو غذاء أو حشرات.',
      check: {
        q: 'Droplets from a cough travel…',
        qAr: 'الرشاشات من الكحة بتنتقل…',
        options: [
          { en: 'Through the air indirectly', ar: 'بالهواء بشكل غير مباشر' },
          { en: 'By insects', ar: 'بالحشرات' },
          { en: 'By food', ar: 'بالغذاء' },
          { en: 'A short distance, directly', ar: 'مسافة قصيرة، بشكل مباشر' }
        ],
        answer: 3,
        hint: 'Droplets are heavy — they do not float across a room.',
        hintAr: 'الرشاشات تقيلة — مش بتطفو عبر الغرفة.',
        why: 'Droplet spread is direct and short-range; airborne is the indirect one.',
        whyAr: 'انتقال الرشاشات مباشر ومسافته قصيرة؛ المحمول بالهواء هو غير المباشر.'
      }
    },
    {
      id: 'i5', kind: 'host', min: 4,
      title: 'The susceptible host',
      titleAr: 'العائل القابل للعدوى',
      cap: 'Five factors decide how easily a host gives way.',
      capAr: 'خمس عوامل بتحدد سهولة استسلام العائل.',
      body: 'The susceptible host is the person at risk of infection. Susceptibility is affected by age, immunity, underlying conditions, nutrition and vaccination status. The same germ meets a different host and ends differently.',
      bodyAr: 'العائل القابل للعدوى هو الشخص المعرض للإصابة. والقابلية بتتأثر بالعمر والمناعة والأمراض المزمنة والتغذية وحالة التطعيم. نفس الجرثومة بتقابل عائل مختلف وتنتهي نهاية مختلفة.',
      check: {
        q: 'Susceptibility is affected by…',
        qAr: 'القابلية للعدوى بتتأثر بـ…',
        options: [
          { en: 'The hospital name', ar: 'اسم المستشفى' },
          { en: 'Age, immunity, chronic disease, nutrition and vaccination', ar: 'العمر والمناعة والأمراض المزمنة والتغذية والتطعيم' },
          { en: 'The colour of the room', ar: 'لون الغرفة' },
          { en: 'The day of the week', ar: 'يوم الأسبوع' }
        ],
        answer: 1,
        hint: 'It is about the person, not the place.',
        hintAr: 'الموضوع عن الشخص، مش عن المكان.',
        why: 'Age, immunity, chronic disease, nutrition and vaccination — five host factors.',
        whyAr: 'العمر والمناعة والأمراض المزمنة والتغذية والتطعيم — خمس عوامل تخص العائل.'
      }
    },
    {
      id: 'i6', kind: 'cycle', min: 4,
      title: 'The malaria cycle',
      titleAr: 'دورة الملاريا',
      cap: 'Mosquito → person → liver → red cells → the next mosquito.',
      capAr: 'بعوضة ← شخص ← كبد ← خلايا دم حمراء ← البعوضة اللي بعدها.',
      body: 'An infected mosquito bites, an infected person, infected liver cells, infected red blood cells, then a second mosquito takes it on. The whole cycle runs on the same six links: the mosquito is the vector, the person is the reservoir, and the blood is the portal of exit and entry at once. You do not need to break every link — one locked gate is enough to stop the chain, and that is why hand hygiene alone prevents so much.',
      bodyAr: 'بعوضة مصابة بتلسع، وشخص مصاب، وخلايا كبد مصابة، وخلايا دم حمراء مصابة، وبعدها بعوضة تانية بتاخدها. الدورة كلها ماشية على نفس الحلقات الستة: البعوضة هي الناقل، والشخص هو المستودع، والدم منفذ خروج ودخول في نفس الوقت. ومش محتاج تكسر كل حلقة — بوابة واحدة مقفولة كفاية لإيقاف السلسلة، وعشان كده نظافة اليدين لوحدها بتمنع كتير.',
      check: {
        q: 'In the malaria cycle, what carries the parasite to a new person?',
        qAr: 'في دورة الملاريا، إيه اللي بينقل الطفيل لشخص جديد؟',
        options: [
          { en: 'An infected mosquito', ar: 'بعوضة مصابة' },
          { en: 'A tick', ar: 'قرادة' },
          { en: 'A house fly', ar: 'ذبابة منزلية' },
          { en: 'A louse', ar: 'قملة' }
        ],
        answer: 0,
        hint: 'The vector flies and bites at night.',
        hintAr: 'الناقل بيطير وبيلسع بالليل.',
        why: 'The mosquito is the vector: it takes the parasite from one person and gives it to the next.',
        whyAr: 'البعوضة هي الناقل: بتاخد الطفيل من شخص وتديه للتاني.'
      }
    }
  ],
  summary: [
    'IPC prevents and reduces transmission of infectious microorganisms; an infection is entry, multiplication, possible disease.',
    'Four aims: prevent, break the chain, reduce spread, protect staff. Four measures: hands, PPE, cleaning, sharps.',
    'The chain has six links: agent, reservoir, exit, transmission, entry, susceptible host.',
    'Direct is person to person and short-range droplets; indirect is airborne, vehicle or vector.',
    'One locked gate stops the chain — you do not need to break all six.'
  ],
  summaryAr: [
    'منع العدوى بيقلل انتقال الميكروبات المعدية؛ والعدوى دخول وتكاثر واحتمال مرض.',
    'أربع أهداف: منع، كسر السلسلة، تقليل الانتشار، حماية العاملين. وأربع إجراءات: اليدين، المعدات، التطهير، الأدوات الحادة.',
    'السلسلة ست حلقات: العامل، المستودع، الخروج، الانتقال، الدخول، العائل القابل للعدوى.',
    'المباشر شخص لشخص ورشاشات قصيرة المدى؛ وغير المباشر بالهواء أو بوسيط أو بناقل.',
    'بوابة واحدة مقفولة بتوقف السلسلة — مش محتاج تكسر الستة.'
  ],
  quiz: [
    { q: 'Where the germ lives and multiplies is the', qAr: 'مكان معيشة الجرثومة وتكاثرها هو',
      options: [{ en: 'Susceptible host', ar: 'العائل القابل' }, { en: 'Mode of transmission', ar: 'طريقة الانتقال' }, { en: 'Portal of entry', ar: 'منفذ الدخول' }, { en: 'Reservoir', ar: 'المستودع' }],
      answer: 3, why: 'The second link: the reservoir is where it lives and multiplies.', whyAr: 'الحلقة التانية: المستودع هو مكان المعيشة والتكاثر.' },
    { q: 'Which is a basic IPC measure?', qAr: 'أنهي واحد إجراء أساسي؟',
      options: [{ en: 'Hand hygiene', ar: 'نظافة اليدين' }, { en: 'Surgery', ar: 'الجراحة' }, { en: 'Prescribing antibiotics', ar: 'وصف المضادات' }, { en: 'Radiography', ar: 'الأشعة' }],
      answer: 0, why: 'Hands are the first defence.', whyAr: 'اليدين أول دفاع.' },
    { q: 'IPC reduces', qAr: 'منع العدوى بيقلل',
      options: [{ en: 'Staff numbers', ar: 'عدد العاملين' }, { en: 'Morbidity, mortality, outbreaks and costs', ar: 'المرض والوفيات والفاشيات والتكاليف' }, { en: 'Laboratory tests only', ar: 'تحاليل المختبر فقط' }, { en: 'Hospital beds', ar: 'الأسرّة' }],
      answer: 1, why: 'It lowers illness, deaths, outbreaks and cost.', whyAr: 'بيقلل المرض والوفيات والفاشيات والتكلفة.' },
    { q: 'Susceptibility is affected by', qAr: 'القابلية للعدوى بتتأثر بـ',
      options: [{ en: 'The hospital name', ar: 'اسم المستشفى' }, { en: 'The colour of the room', ar: 'لون الغرفة' }, { en: 'The day of the week', ar: 'يوم الأسبوع' }, { en: 'Age, immunity, chronic disease, nutrition and vaccination', ar: 'العمر والمناعة والأمراض المزمنة والتغذية والتطعيم' }],
      answer: 3, why: 'Five host factors, none of them about the place.', whyAr: 'خمس عوامل تخص العائل، ولا واحدة عن المكان.' }
  ]
};
