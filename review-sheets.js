/* مسار — أوراق المراجعة للطباعة (الجودة + حقوق الإنسان) كعناصر في قسم «الأسئلة»
   ملفات PDF جاهزة للطباعة A4، بتنزل بضغطة من نفس كارت العنصر. */
(function () {
  var F = (typeof FILES !== 'undefined') ? FILES : (window.FILES || (window.FILES = []));
  function has(id) { for (var i = 0; i < F.length; i++) { if (F[i] && F[i].id === id) return true; } return false; }

  if (!has('quality-review-sheet')) {
    F.push({
      id: 'quality-review-sheet',
      subject: 'quality',
      part: 'questions',
      title: 'ورقة مراجعة — الجودة (٩ صفحات)',
      detail: 'Printable A4 revision sheet for Quality: definitions, differences, key numbers and the 84 review questions / ورقة مراجعة مكثفة للطباعة',
      pages: 9,
      slides: 9,
      url: 'quality-review-a4.pdf',
      file: 'quality-review-a4.pdf'
    });
  }
  if (!has('rights-review-sheet')) {
    F.push({
      id: 'rights-review-sheet',
      subject: 'rights',
      part: 'questions',
      title: 'ورقة مراجعة — حقوق الإنسان (٨ صفحات)',
      detail: 'Printable A4 revision sheet for Human Rights: the core definitions, the bodies and the key articles / ورقة مراجعة مكثفة للطباعة',
      pages: 8,
      slides: 8,
      url: 'rights-review-a4.pdf',
      file: 'rights-review-a4.pdf'
    });
  }

  var L = (typeof LESSONS !== 'undefined') ? LESSONS : (window.LESSONS || (window.LESSONS = {}));
  L['quality-review-sheet'] = L['quality-review-sheet'] || {};
  L['quality-review-sheet'].titleAr = 'ورقة مراجعة — الجودة (٩ صفحات)';
  L['quality-review-sheet'].detail = 'ورقة مراجعة مكثفة على ٩ صفحات A4: التعريفات والفروق والأرقام المهمة وأسئلة المراجعة بالإجابات.';
  L['rights-review-sheet'] = L['rights-review-sheet'] || {};
  L['rights-review-sheet'].titleAr = 'ورقة مراجعة — حقوق الإنسان (٨ صفحات)';
  L['rights-review-sheet'].detail = 'ورقة مراجعة مكثفة على ٨ صفحات A4: التعريفات والهيئات والمواد المهمة.';

  /* السطر الصغير تحت كل كارت في قسم «الأسئلة» */
  var LABELS = {
    'quality-review-sheet': '٩ صفحات A4 · تحميل PDF',
    'rights-review-sheet': '٨ صفحات A4 · تحميل PDF'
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
  function boot() {
    fix();
    try {
      var mo = new MutationObserver(function () { fix(); });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    setTimeout(fix, 400); setTimeout(fix, 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
