/* مسار · «نبض» — صفحة المحاضرة: هيدر + تابات + بار سفلي زي الموك أب */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') return;
  if (!document.body || document.body.getAttribute('data-page') !== 'lesson') return;

  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k) || ''; }

  function build() {
    if (document.querySelector('.lh-top')) return;
    var wrap = document.querySelector('.wrap');
    var head = document.getElementById('lhead');
    if (!wrap || !head || typeof FILES === 'undefined') return;

    var f = FILES.filter(function (x) { return x.id === qs('id'); })[0] || FILES[0];
    var s = (window.SUBJECTS || []).filter(function (x) { return x.id === f.subject; })[0] || {};
    var L = (window.LESSONS || {})[f.id] || null;
    var qn = L ? ((L.review || L.quiz || []).length) : 0;

    var hdr = document.querySelector('#chrome .hdr');
    if (hdr) hdr.style.display = 'none';
    var oldDock = document.getElementById('dock');
    if (oldDock) oldDock.style.display = 'none';

    /* شريط علوي: رجوع + شيبس المادة + حفظ */
    var top = document.createElement('div');
    top.className = 'lh-top';
    top.innerHTML =
      '<a class="lh-back" href="subject.html?subject=' + encodeURIComponent(f.subject) + '" aria-label="رجوع">'
      + '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3B3B60" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg></a>'
      + '<span class="lh-chip">' + (s.name || '') + (s.code ? ' · ' + s.code : '') + '</span>'
      + '<button class="lh-back" id="lhMark" aria-label="حفظ">'
      + '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#3B3B60" stroke-width="1.9" stroke-linecap="round"><path d="M6 4h12v16l-6-4-6 4Z"/></svg></button>';
    wrap.insertBefore(top, wrap.firstChild);

    /* تابات زي الموك أب */
    var tabs = document.createElement('div');
    tabs.className = 'lh-tabs';
    tabs.innerHTML =
      '<a class="on" href="quiz.html?subject=' + encodeURIComponent(f.subject) + '&id=' + encodeURIComponent(f.id) + '">الأسئلة' + (qn ? ' · ' + ar(qn) : '') + '</a>'
      + '<a href="summaries.html?subject=' + encodeURIComponent(f.subject) + '">ملخص صوتي</a>'
      + '<a href="flashcards.html?subject=' + encodeURIComponent(f.subject) + '">فلاش كارد</a>';
    head.parentNode.insertBefore(tabs, head.nextSibling);

    /* البار السفلي */
    var bar = document.createElement('div');
    bar.className = 'lh-bar';
    bar.innerHTML =
      '<a class="ghost" href="summaries.html?subject=' + encodeURIComponent(f.subject) + '">الملخص الصوتي</a>'
      + '<a class="solid" href="quiz.html?subject=' + encodeURIComponent(f.subject) + '&id=' + encodeURIComponent(f.id) + '">ابدأ الكويز'
      + (qn ? ' · ' + ar(qn) + ' سؤال' : '') + '</a>';
    document.documentElement.appendChild(bar);

    /* ترتيب الشاشة زي الموك أب: العنوان ← التابات ← المحتوى ← الصوت/الخريطة */
    function reorder() {
      var h = document.getElementById('lhead');
      var tb = document.querySelector('.lh-tabs');
      if (!h || !tb) return;
      if (h.nextElementSibling !== tb) h.insertAdjacentElement('afterend', tb);
      var body = document.getElementById('lbody');
      if (!body) return;
      var host = document.querySelector('.lh-tools2');
      if (!host) { host = document.createElement('div'); host.className = 'lh-tools2'; body.insertAdjacentElement('afterend', host); }
      ['.vbar', '.mm-btn', '#audioCard', '.prt-btn'].forEach(function (sel) {
        var el = document.querySelector(sel);
        if (el && el.parentNode !== host) host.appendChild(el);
      });
    }
    setTimeout(reorder, 900);
    setTimeout(reorder, 2200);

    var mark = document.getElementById('lhMark');
    if (mark) mark.onclick = function () {
      mark.classList.toggle('on');
      mark.style.background = mark.classList.contains('on') ? '#F2F0FF' : '';
    };
  }

  function boot() { build(); var n = 0, t = setInterval(function () { if (document.querySelector('.lh-top') || ++n > 12) clearInterval(t); else build(); }, 250); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else setTimeout(boot, 60);
})();
