/* مسار — صور الميكانيكا من عروضه الأصلية
   بيحط بلوك «شكل» بعد عنوان معيّن جوه الدرس، مع تعليق إنجليزي وعربي.
   مبيلمسش data.js ومبيغيّرش أي نص. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;
  var FIGS = {
    'mechanics-l1': [
      { anchor: 'Gate 2: speed and velocity', fallback: 'speed and velocity', src: 'img/mech-l1-speed.webp',
        cap: 'Designed diagram (not from the lecture slides): the speed is the same in both panels, but only the second one keeps turning, so only its velocity keeps changing.',
        capAr: 'شكل مصمم — مش من ملف المحاضرة: السرعة واحدة في الحالتين، بس التانية بس اللي بتفضل تلف، فالسرعة المتجهة هي اللي بتتغير.' }
    ],
    'mechanics-l2': [
      { anchor: 'Station 4: the free-body diagram', src: 'm4-fbd.jpg',
        cap: 'A free-body diagram in practice (the same figure as lecture 4): one object, and only the forces acting on it.',
        capAr: 'الـ free-body diagram على الحقيقة (نفس شكل محاضرة ٤): جسم واحد، وعليه القوى اللي بتأثر فيه بس.' }
    ],
    'mechanics-l3': [
      { anchor: 'Camp 4: scalars and vectors', fallback: 'scalars and vectors', src: 'img/mech-l3-scalars.webp',
        cap: 'Designed diagram (not from the lecture slides): a scalar is a size and a unit, a vector is that same size with a direction attached, so only a vector can point.',
        capAr: 'شكل مصمم — مش من ملف المحاضرة: الكمية القياسية حجم ووحدة، والمتجهة نفس الحجم ومعاه اتجاه، فالمتجهة بس هي اللي بتشاور.' }
    ],
    'mechanics-l5': [
      { anchor: 'Station 4: the couple', fallback: 'Couple C', src: 'img/mech-l5-couple.webp',
        cap: 'Designed diagram (not from the lecture slides): two equal, opposite forces a distance d apart turn the object, and the moment is F x d.',
        capAr: 'شكل مصمم — مش من ملف المحاضرة: قوتين متساويتين في اتجاهين متضادين بينهم مسافة d بيلفّوا الجسم، والعزم = F × d.' }
    ],
    'mechanics-l6': [
      { anchor: 'Station 3: which way does friction point', fallback: 'friction points', src: 'img/mech-l6-friction.webp',
        cap: 'Designed diagram (not from the lecture slides): friction appears only when something tries to slide, and it always points the opposite way.',
        capAr: 'شكل مصمم — مش من ملف المحاضرة: الاحتكاك بيظهر بس لما حاجة بتحاول تنزلق، ودايمًا بيشاور في الاتجاه المعاكس.' }
    ],
    'mechanics-l7': [
      { anchor: 'Station 4: turning velocity', src: 'img/mech-l7-turning.webp',
        cap: 'Designed diagram (not from the lecture slides): the speed stays the same, the direction changes, so the velocity changes towards the centre.',
        capAr: 'شكل مصمم — مش من ملف المحاضرة: السرعة ثابتة والاتجاه بيتغيّر، فالسرعة المتجهة بتتغيّر ناحية المركز.' }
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
