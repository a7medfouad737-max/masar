/* مسار — شكل الموقع: «نبض» (الافتراضي) أو «ورق مقصوص» (القديم)
   بيتحدد من: ?look=paper / ?look=nabd في الرابط، أو من إعدادات المستخدم.
   بيلفّ الصفحة كلها بـ data-look، وكل ستايلات الشكل الجديد محصورة فيه. */
(function () {
  'use strict';
  /* فلاج التبديل بين الأشكال: مقفول — «بنفسج حريري» هو الشكل المعتمد الوحيد.
     الكود القديم (ورق مقصوص) لسه موجود، بيتفتح بـ window.MASAR_SHOW_LOOK_SWITCH = true. */
  var SHOW_LOOK_SWITCH = false;
  window.MASAR_SHOW_LOOK_SWITCH = SHOW_LOOK_SWITCH;
  var KEY = 'masar.look', DEF = 'nabd', v = null;

  try {
    var q = new URLSearchParams(location.search).get('look');
    if (q === 'paper' || q === 'nabd') {
      v = q;
      try { localStorage.setItem(KEY, v); } catch (e) { }
    }
  } catch (e) { }

  if (!v) {
    try { v = localStorage.getItem(KEY); } catch (e) { }
    if (!v) {
      /* المفتاح بيتخزن لكل حساب باسم masar.look@<uid> — بنقراه كمان */
      try {
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (k && k.indexOf(KEY + '@') === 0) { v = localStorage.getItem(k); break; }
        }
      } catch (e) { }
    }
  }
  if (!SHOW_LOOK_SWITCH) v = DEF;
  if (v !== 'paper') v = DEF;
  document.documentElement.setAttribute('data-look', v);
  window.MASAR_LOOK = v;

  /* الشكل القديم مالوش إعدادات، فأي حد يختاره كان بيتقفل فيه. الزرار ده بيرجّعه للجديد. */
  function backChip() {
    if (v !== 'paper' || document.getElementById('lookChip')) return;
    var b = document.createElement('button');
    b.id = 'lookChip';
    b.type = 'button';
    b.textContent = '✦ الشكل الجديد';
    b.setAttribute('aria-label', 'ارجع للشكل الجديد');
    b.style.cssText = 'position:fixed;bottom:16px;right:14px;z-index:400;border:0;border-radius:999px;'
      + 'padding:11px 16px;background:linear-gradient(135deg,#2C3790,#2C3790);color:#fff;'
      + "font:800 12.5px 'Tajawal',system-ui,sans-serif;box-shadow:0 12px 26px rgba(44,55,144,.38);cursor:pointer";
    b.onclick = function () {
      try { localStorage.setItem(KEY, 'nabd'); } catch (e) { }
      try {
        var u = new URL(location.href);
        u.searchParams.set('look', 'nabd');
        location.href = u.toString();
      } catch (e) { location.reload(); }
    };
    document.body.appendChild(b);
  }
  if (v === 'paper') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', backChip);
    else backChip();
  }
})();

/* مسار — تحميل ملف تنسيق المعادلات (جذور طويلة، كسور، أسس ولواحق) */
(function () {
  if (window.__MASAR_MATHX_LOAD) return;
  window.__MASAR_MATHX_LOAD = 1;
  if (document.getElementById('mathxjs')) return;
  var s = document.createElement('script');
  s.id = 'mathxjs';
  s.src = 'mathx5.js?v=8';
  s.async = false;
  (document.head || document.documentElement).appendChild(s);
})();
