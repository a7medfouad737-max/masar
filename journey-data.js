/* مسار — بيانات «رحلة الدرس». المحتوى إنجليزي أساسي والعربي ترجمة تحته. */
window.MASAR_JOURNEYS = window.MASAR_JOURNEYS || {};

window.MASAR_JOURNEYS['math-l1'] = {
  title: 'The Straight Line',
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
