/* مسار — تفضيلات الشكل والحجم (بتتخزن لكل مستخدم عن طريق طبقة auth.js) */
(function () {
  'use strict';
  var root = document.documentElement;
  function read(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function apply() {
    var fs = read('masar.prefs.fs', '');
    var wrap = document.querySelector('.wrap');
    if (wrap && fs && fs !== '1') wrap.style.zoom = fs;
    if (read('masar.prefs.motion', '1') === '0') root.setAttribute('data-motion', 'off');
    else root.removeAttribute('data-motion');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(apply, 30); });
  else setTimeout(apply, 30);
  window.addEventListener('load', apply);
  window.MASAR_PREFS_APPLY = apply;
})();
