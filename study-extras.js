/* مسار — أدوات مذاكرة لكل مادة: كروت التكرار المتباعد + ورقة مراجعة للطباعة */
(function () {
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function link(id, href, title, sub) {
    var a = document.createElement('a');
    a.id = id;
    a.className = 'summ-link';
    a.href = href;
    a.innerHTML = '<b>' + title + '</b><span>' + sub + '</span>';
    return a;
  }
  var tries = 0;
  function put() {
    var head = document.getElementById('shead');
    if (!head) { if (tries++ < 60) return setTimeout(put, 150); return; }
    if (document.getElementById('fcLink')) return;
    var m = location.search.match(/[?&]subject=([^&]+)/);
    var sub = m ? decodeURIComponent(m[1]) : '';
    if (!sub) return;
    var terms = (window.MASAR_TERMS || []).filter(function (t) { return t.s === sub; });
    var files = (typeof FILES !== 'undefined') ? FILES : (window.FILES || []);
    var summ = window.MASAR_SUMM || {};
    var hasSumm = files.some(function (f) {
      return f && f.subject === sub && f.part === 'lectures' && summ[f.id] && summ[f.id].length;
    });
    var anchor = document.getElementById('rv5Link') || head.lastElementChild;

    function add(a) {
      if (!a) return;
      if (anchor && anchor.parentNode) { anchor.insertAdjacentElement('afterend', a); anchor = a; }
      else head.appendChild(a);
    }
    if (terms.length) {
      add(link('fcLink', 'flashcards.html?subject=' + sub, 'كروت مراجعة',
        ar(terms.length) + ' كارت · تكرار بعد ١ و٣ و٧ يوم'));
    }
    if (terms.length || hasSumm) {
      add(link('rsLink', 'review-sheet.html?subject=' + sub, 'ورقة مراجعة',
        'ملخص ومصطلحات · حفظ PDF أو طباعة'));
    }
  }
  put();
})();
