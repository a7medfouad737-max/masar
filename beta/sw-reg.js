/* مسار · تسجيل service worker البيتا — سكوپ /masar/beta/ بس،
   عشان البيتا متتحكمش بـSW الجذر وتظهر نسخ قديمة. */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js', { scope: './', updateViaCache: 'none' }).catch(function () {});
  });
}
