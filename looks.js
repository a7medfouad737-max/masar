/* مسار — شكل الموقع: «نبض» (الافتراضي) أو «ورق مقصوص» (القديم)
   بيتحدد من: ?look=paper / ?look=nabd في الرابط، أو من إعدادات المستخدم.
   بيلفّ الصفحة كلها بـ data-look، وكل ستايلات الشكل الجديد محصورة فيه. */
(function () {
  'use strict';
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
  if (v !== 'paper') v = DEF;
  document.documentElement.setAttribute('data-look', v);
  window.MASAR_LOOK = v;
})();
