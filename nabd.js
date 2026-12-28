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
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(build, 60); });
  else setTimeout(build, 60);
  window.addEventListener('load', function () { setTimeout(build, 300); });
})();
