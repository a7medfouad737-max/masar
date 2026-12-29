/* مسار — مراجعة الفاينل للجودة: ملف الأسئلة + الصفحة التفاعلية، جوه قسم «الأسئلة» */
(function () {
  var F = (typeof FILES !== 'undefined') ? FILES : (window.FILES || (window.FILES = []));
  function has(id) { for (var i = 0; i < F.length; i++) { if (F[i] && F[i].id === id) return true; } return false; }
  if (!has('quality-final-review')) {
    F.push({
      id: 'quality-final-review',
      subject: 'quality',
      part: 'questions',
      title: 'مراجعة الفاينل — الجودة (٨٤ سؤال)',
      detail: '100 slides: 61 MCQ + 23 true/false, definitions and differences, key numbers, common mistakes and a 30-second review / مراجعة الفاينل · الجودة',
      slides: 100,
      questions: 84,
      direct: true,
      url: 'quality-final-review.pptx',
      file: 'quality-final-review.pptx'
    });
  }
  if (!has('quality-final-quiz')) {
    F.push({
      id: 'quality-final-quiz',
      subject: 'quality',
      part: 'questions',
      title: 'مراجعة تفاعلية — الجودة (٨٤ سؤال)',
      detail: 'The same 84 final-review questions as an interactive quiz: tap an answer, instant correction, running score / نفس أسئلة المراجعة بتصحيح فوري',
      questions: 84,
      url: 'quality-final.html',
      direct: true
    });
  }
  var L = (typeof LESSONS !== 'undefined') ? LESSONS : (window.LESSONS || (window.LESSONS = {}));
  L['quality-final-review'] = L['quality-final-review'] || {};
  L['quality-final-review'].titleAr = 'مراجعة الفاينل — الجودة (٨٤ سؤال)';
  L['quality-final-review'].detail = '١٠٠ شريحة: ٦١ اختيار من متعدد + ٢٣ صح/خطأ + ملخص التعريفات والفروق والأرقام وأخطاء شائعة ومراجعة ٣٠ ثانية.';
  L['quality-final-quiz'] = L['quality-final-quiz'] || {};
  L['quality-final-quiz'].titleAr = 'مراجعة تفاعلية — الجودة (٨٤ سؤال)';
  L['quality-final-quiz'].detail = 'نفس الـ٨٤ سؤال بتصحيح فوري ودرجة، في الصفحة على طول من غير تحميل.';

  /* عنوان السطر الصغير تحت كل كارت في قسم «الأسئلة» */
  var LABELS = {
    'quality-final-review': '١٠٠ سلايد · ٨٤ سؤال',
    'quality-final-quiz': '٨٤ سؤال · تصحيح فوري',
    'quality-bank': '٥٠ سؤال · تصحيح فوري'
  };
  function fix() {
    var links = document.querySelectorAll('.lec a.body[href*="lesson.html"]');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href') || '';
      var m = href.match(/[?&]id=([^&]+)/);
      if (!m) continue;
      var id = decodeURIComponent(m[1]);
      if (!LABELS[id]) continue;
      var s = links[i].querySelector('.s');
      if (s && s.textContent.indexOf(LABELS[id]) === -1) s.textContent = LABELS[id];
    }
  }
  /* العنصرين دول مالهمش صفحة محاضرة — لازم الكارت يفتح الملف/الصفحة نفسها */
  var DIRECT = {
    'quality-final-review': 'quality-final-review.pptx',
    'quality-final-quiz': 'quality-final.html'
  };
  function fixDirect() {
    var links = document.querySelectorAll('.lec a.body[href*="lesson.html"]');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href') || '';
      var m = href.match(/[?&]id=([^&]+)/);
      if (!m) continue;
      var id = decodeURIComponent(m[1]);
      if (!DIRECT[id]) continue;
      links[i].setAttribute('href', DIRECT[id]);
    }
    /* لو حد فتح صفحة المحاضرة بالرقم القديم (لينك قديم/بوكمارك) */
    if (/lesson\.html$/.test(location.pathname)) {
      var q = location.search.match(/[?&]id=([^&]+)/);
      var lid = q ? decodeURIComponent(q[1]) : '';
      if (DIRECT[lid]) location.replace(DIRECT[lid]);
    }
  }

  function boot() {
    fix();
    fixDirect();
    try {
      var mo = new MutationObserver(function () { fix(); fixDirect(); });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    setTimeout(fix, 400); setTimeout(fix, 1200);
    setTimeout(fixDirect, 400); setTimeout(fixDirect, 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
