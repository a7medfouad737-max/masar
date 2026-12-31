/* مسار — أشكال الرياضة المصممة (الخط المستقيم)
   بتحط بلوك «شكل» بعد عنوان السؤال، مع تعليق إنجليزي وعربي.
   مبيلمسش data.js ومبيغيّرش أي نص. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;
  var FIGS = {
    'math-l1': [
      { anchor: 'Q1. Derive the equation of the line whose slope is 6', src: 'img/math-l1-q1.webp',
        cap: 'Designed diagram (not from the lecture slides): the line y = 6x + 6 crosses the y-axis at 6 and climbs 6 for every 1 to the right.',
        capAr: 'شكل مصمم — مش من ملف المحاضرة: الخط y = 6x + 6 بيقطع محور y عند 6 وبيطلع 6 لكل خطوة 1 لليمين.' },
      { anchor: 'Q2. Derive the equation of the straight line whose intercepts', src: 'img/math-l1-q2.webp',
        cap: 'Designed diagram (not from the lecture slides): the line x/7 + y/5 = 1 passes through both intercepts, (7, 0) and (0, 5).',
        capAr: 'شكل مصمم — مش من ملف المحاضرة: الخط x/7 + y/5 = 1 بيعدي على الجزئين (7, 0) و (0, 5).' },
      { anchor: 'Q4. Show that the line joining (3, -4)', src: 'img/math-l1-q4.webp',
        cap: 'Designed diagram (not from the lecture slides): both lines climb at the same rate, m = -2, so they are parallel and never meet.',
        capAr: 'شكل مصمم — مش من ملف المحاضرة: الخطين بيميلوا بنفس المعدل m = -2، فمتوازيين وعمرهم ما يتقاطعوا.' },
      { anchor: 'Q15. Find the distance between A(3, 4)', src: 'img/math-l1-q15.webp',
        cap: 'Designed diagram (not from the lecture slides): the distance is the straight segment between the two points, not the path along the axes.',
        capAr: 'شكل مصمم — مش من ملف المحاضرة: المسافة هي القطعة المستقيمة بين النقطتين، مش الطريق على المحورين.' },
      { anchor: 'Q7. If the line joining (-5, 7)', src: 'img/math-l1-q7.webp',
        cap: 'Designed diagram (not from the lecture slides): the second line is drawn at a right angle to the first, so its slope is minus the reciprocal.',
        capAr: 'شكل مصمم — مش من ملف المحاضرة: الخط التاني مرسوم عمودي على الأول، فميله سالب مقلوب ميله.' },
      { anchor: 'Q16. Find the length of PQ', src: 'img/math-l1-q16.webp',
        cap: 'Designed diagram (not from the lecture slides): PQ is the straight segment between the two points, and its slope is the drop over the run.',
        capAr: 'شكل مصمم — مش من ملف المحاضرة: PQ هي القطعة المستقيمة بين النقطتين، وميلها هو الهبوط على المسافة الأفقية.' },
    ]
  };
  var plain = function (s) { return String(s || '').replace(/<[^>]+>/g, '').trim(); };
  Object.keys(FIGS).forEach(function (id) {
    var L = LESSONS[id];
    if (!L || !L.blocks) return;
    FIGS[id].slice().reverse().forEach(function (f) {
      var at = -1;
      for (var i = 0; i < L.blocks.length; i++) {
        var b = L.blocks[i];
        if (b && b.t === 'h' && plain(b.en).indexOf(f.anchor) === 0) { at = i; break; }
      }
      if (at < 0) return;
      var dup = L.blocks.some(function (b) { return b && b.src === f.src; });
      if (dup) return;
      L.blocks.splice(at + 1, 0, { t: 'fig', src: f.src, cap: f.cap, capAr: f.capAr });
    });
  });

  /* لو الصفحة اترسمت قبل الحقن، بنحط الشكل في الـ DOM بنفسه بعد العنوان */
  function injectDom() {
    var m = (location.search.match(/[?&]id=([^&]+)/) || [])[1];
    var key = m ? decodeURIComponent(m) : '';
    var list = FIGS[key];
    if (!list) return;
    var host = document.querySelector('#lbody .reading.lv') || document.querySelector('.reading.lv');
    if (!host) return;
    list.forEach(function (f) {
      var base = String(f.src).split('/').pop();
      if (host.querySelector('img[src*="' + base + '"]')) return;
      var norm = function (t) { return String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim(); };
      var want = norm(f.anchor);
      var heads = [].slice.call(host.querySelectorAll('.bh h3, .bh'));
      var target = null;
      for (var i = 0; i < heads.length; i++) {
        if (norm(heads[i].textContent).indexOf(want) >= 0) { target = heads[i]; break; }
      }
      if (!target && f.fallback) {
        var fw = norm(f.fallback);
        var all = [].slice.call(host.querySelectorAll('*'));
        for (var k = 0; k < all.length; k++) {
          var el = all[k];
          if (norm(el.textContent).indexOf(fw) < 0) continue;
          var top = el;
          while (top.parentNode && top.parentNode !== host) { top = top.parentNode; }
          if (top.parentNode === host) { target = top; break; }
        }
      }
      if (!target) return;
      var anchorEl = target.closest ? (target.closest('.bh') || target) : target;
      var fig = document.createElement('figure');
      fig.className = 'fig reveal open';
      var im = document.createElement('img');
      im.src = f.src; im.alt = f.cap; im.loading = 'lazy'; im.decoding = 'async';
      var cap = document.createElement('figcaption');
      var c1 = document.createElement('span'); c1.className = 'cen';
      var b1 = document.createElement('bdi'); b1.setAttribute('dir', 'ltr'); b1.textContent = f.cap;
      c1.appendChild(b1);
      var c2 = document.createElement('span'); c2.className = 'car';
      var b2 = document.createElement('bdi'); b2.setAttribute('dir', 'rtl'); b2.textContent = f.capAr || '';
      c2.appendChild(b2);
      cap.appendChild(c1); cap.appendChild(c2);
      fig.appendChild(im); fig.appendChild(cap);
      anchorEl.parentNode.insertBefore(fig, anchorEl.nextSibling);
    });
  }
  var tries = 0;
  function tick() { injectDom(); tries++; if (tries < 40) setTimeout(tick, 500); }
  function later() { tick(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later);
  else later();
  window.addEventListener('load', later);
  window.addEventListener('scroll', function () { injectDom(); }, { passive: true });
})();
