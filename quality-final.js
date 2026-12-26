/* مسار — مراجعة الفاينل للجودة كملف أسئلة جوه قسم «الأسئلة» */
(function () {
  var F = (typeof FILES !== 'undefined') ? FILES : (window.FILES || (window.FILES = []));
  var ID = 'quality-final-review';
  for (var i = 0; i < F.length; i++) { if (F[i] && F[i].id === ID) return; }
  F.push({
    id: ID,
    subject: 'quality',
    part: 'questions',
    title: 'مراجعة الفاينل — الجودة (٨٤ سؤال)',
    detail: '100 slides: 61 MCQ + 23 true/false, definitions and differences, key numbers, common mistakes and a 30-second review / مراجعة الفاينل · الجودة',
    slides: 100,
    questions: 84,
    url: 'quality-final-review.pptx',
    file: 'quality-final-review.pptx'
  });
  var L = (typeof LESSONS !== 'undefined') ? LESSONS : (window.LESSONS || (window.LESSONS = {}));
  L[ID] = L[ID] || {};
  L[ID].titleAr = 'مراجعة الفاينل — الجودة (٨٤ سؤال)';
  L[ID].detail = '١٠٠ شريحة: ٦١ اختيار من متعدد + ٢٣ صح/خطأ + ملخص التعريفات والفروق والأرقام وأخطاء شائعة ومراجعة ٣٠ ثانية.';
})();
