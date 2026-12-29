/* بنفسج حريري — لمسات سلوكية صغيرة (ما تغيّرش أي وظيفة موجودة) */
(function () {
  function norm(s) { return (s || '').replace(/\s+/g, ' ').trim(); }
  function clean(s) { return norm(s).replace(/[^\u0621-\u064A0-9]/g, ''); }
  function dedupe() {
    try {
      var bar = null, t = '';
      var cands0 = document.querySelectorAll('#nbc-bar b, .nbc-bar b, header b, #nbc-bar .t, header .t, #nbc-bar span, header span');
      for (var j = 0; j < cands0.length; j++) {
        var tx = norm(cands0[j].textContent);
        if (tx && tx.length <= 30) { bar = cands0[j]; t = tx; break; }
      }
      if (!bar || !t) return;
      var cands = document.querySelectorAll('.fv-h1,.wk-h1,.pl-h1,.page-h1,.wrap h1,.bn-top .bn-k,.lhead h1,.banner h1,.sm-h1,.sm-title,.sm-h,.sm-head b,.wrap h2,.wrap h3,[class*="h1"],[class*="title"],[class*="head"] b');
      for (var i = 0; i < cands.length; i++) {
        var el = cands[i];
        if (el.getAttribute('data-silk-hidden')) continue;
        if (clean(el.textContent) === clean(t)) {
          el.style.setProperty('display', 'none', 'important');
          el.setAttribute('data-silk-hidden', '1');
        }
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', dedupe);
  setTimeout(dedupe, 300);
  setTimeout(dedupe, 900);
  setTimeout(dedupe, 1600);
  setTimeout(dedupe, 2400);
  setTimeout(dedupe, 3400);
  setTimeout(dedupe, 5000);
  window.addEventListener('load', function () { setTimeout(dedupe, 200); setTimeout(dedupe, 1200); });
})();

/* ---- أرقام لاتينية في كل الموقع: تحويل أي رقم عربي-هندي في نص الصفحة ---- */
(function () {
  var MAP = {'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9'};
  function conv(s) { return s.replace(/[\u0660-\u0669]/g, function (c) { return MAP[c]; }); }
  function walk(root) {
    var it = document.createNodeIterator(root, NodeFilter.SHOW_TEXT, null), n;
    while ((n = it.nextNode())) {
      if (n.nodeValue && /[\u0660-\u0669]/.test(n.nodeValue)) n.nodeValue = conv(n.nodeValue);
    }
  }
  function run() { try { walk(document.body); } catch (e) {} }
  [200, 600, 1200, 2000, 3200, 5000].forEach(function (t) { setTimeout(run, t); });
  window.addEventListener('load', run);
  try {
    new MutationObserver(run).observe(document.body, { childList: true, subtree: true, characterData: true });
  } catch (e) {}
})();

/* ---- شيل أي li فاضي بيسيب نقطة لوحده ---- */
(function () {
  function clean() {
    try {
      document.querySelectorAll('li').forEach(function (li) {
        if (!li.textContent.trim() && !li.querySelector('img,svg,button,a,input')) li.remove();
      });
    } catch (e) {}
  }
  [300, 900, 1800, 3000, 5000].forEach(function (t) { setTimeout(clean, t); });
  window.addEventListener('load', clean);
})();
