/* مسار — مراجعة الفاينل للجودة كملف أسئلة جوه قسم «الأسئلة» */
(function () {
  var FILES = window.FILES || (window.FILES = []);
  var ID = 'quality-final-review';
  for (var i = 0; i < FILES.length; i++) { if (FILES[i] && FILES[i].id === ID) return; }
  FILES.push({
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
  var L = window.LESSONS || (window.LESSONS = {});
  L[ID] = L[ID] || {};
  L[ID].titleAr = 'مراجعة الفاينل — الجودة (٨٤ سؤال)';
  L[ID].detail = '١٠٠ شريحة: ٦١ اختيار من متعدد + ٢٣ صح/خطأ + ملخص التعريفات والفروق والأرقام وأخطاء شائعة ومراجعة ٣٠ ثانية.';
})();
