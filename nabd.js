/* مسار · «نبض» — إضافات الشكل الجديد (شريط المستوى في الرئيسية)
   مفيش أي بيانات جديدة: المستوى محسوب من عدد الملفات اللي خلصها فعلًا. */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') return;
  if (document.body.getAttribute('data-page') !== 'home') return;

  var PER_LEVEL = 8;
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }

  function readDone() {
    var s = {};
    try { s = JSON.parse(localStorage.getItem('masar.v1') || '{}'); } catch (e) { s = {}; }
    return Object.keys(s.done || {}).length;
  }


  /* ترتيب شرايط المواد: اللي امتحانه خلص يتأخّر لآخر الشريط */
  function reorderStrip() {
    var strip = document.getElementById('strip');
    if (!strip || typeof window.MASAR_EXAM_END !== 'function') return;
    var kids = Array.prototype.slice.call(strip.children);
    if (!kids.length) return;
    var now = Date.now(), live = [], done = [];
    kids.forEach(function (el) {
      var m = /subject=([^&]+)/.exec(el.getAttribute('href') || '');
      var id = m ? decodeURIComponent(m[1]) : '';
      var ex = window.MASAR_EXAM_OF ? window.MASAR_EXAM_OF(id) : null;
      var end = ex ? window.MASAR_EXAM_END(ex) : Infinity;
      (end < now ? done : live).push({ el: el, t: end });
    });
    if (!done.length) return;
    live.sort(function (a, b) { return a.t - b.t; });
    done.sort(function (a, b) { return a.t - b.t; });
    live.concat(done).forEach(function (o) { strip.appendChild(o.el); });
    strip.setAttribute('data-sorted', '1');
  }

  function build() {
    if (document.querySelector('.n-level')) return;
    var hero = document.getElementById('hero');
    if (!hero || typeof FILES === 'undefined' || !FILES.length) return;

    var done = readDone();
    var total = FILES.length;
    var level = Math.floor(done / PER_LEVEL) + 1;
    var inLevel = done % PER_LEVEL;
    var pct = Math.round(inLevel / PER_LEVEL * 100);
    var left = PER_LEVEL - inLevel;

    var el = document.createElement('div');
    el.className = 'n-level';
    el.innerHTML =
      '<div class="lv">' + ar(level) + '</div>' +
      '<div class="mid">' +
        '<b>المستوى ' + ar(level) + '</b>' +
        '<span>' + (left > 0
          ? 'باقي ' + ar(left) + ' ملف للمستوى ' + ar(level + 1)
          : 'خلصت المستوى — باقي ملف واحد وتطلع') + '</span>' +
        '<div class="bar"><i style="width:' + Math.max(3, Math.min(100, pct)) + '%"></i></div>' +
      '</div>' +
      '<div class="side"><b>' + ar(done) + '</b><span>من ' + ar(total) + ' ملف</span></div>';

    hero.insertAdjacentElement('afterend', el);
    reorderStrip();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(build, 60); });
  else setTimeout(build, 60);
  window.addEventListener('load', function () { setTimeout(function () { build(); reorderStrip(); }, 300); });
})();
