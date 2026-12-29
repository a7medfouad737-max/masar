/* بنفسج حريري — لمسات سلوكية صغيرة (ما تغيّرش أي وظيفة موجودة) */
(function () {
  function norm(s) { return (s || '').replace(/\s+/g, ' ').trim(); }
  function dedupe() {
    try {
      var bar = document.querySelector('#nbc-bar b, .nbc-bar b, header b');
      if (!bar) return;
      var t = norm(bar.textContent);
      if (!t) return;
      var cands = document.querySelectorAll('.fv-h1,.wk-h1,.pl-h1,.page-h1,.wrap h1,.bn-top .bn-k,.lhead h1,.banner h1,.sm-h1,.sm-title,.sm-h,.sm-head b,.wrap h2,.wrap h3,[class*="h1"],[class*="title"],[class*="head"] b');
      for (var i = 0; i < cands.length; i++) {
        var el = cands[i];
        if (el.getAttribute('data-silk-hidden')) continue;
        if (norm(el.textContent) === t) {
          el.style.setProperty('display', 'none', 'important');
          el.setAttribute('data-silk-hidden', '1');
        }
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', dedupe);
  setTimeout(dedupe, 300);
  setTimeout(dedupe, 900);
  window.addEventListener('load', function () { setTimeout(dedupe, 200); });
})();
