/* مسار — بند ١٠: زرار «شارك الكويز» على صفحة الأسئلة التفاعلية
   بيبني لينك فيه عدد الأسئلة وبذرة عشوائية، وبيحطه في الحافظة (أو بيوريه لو المتصفح رفض). */
(function () {
  'use strict';
  var SET = 'quality-final';
  var DEFAULT_N = 10;

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }

  function count() {
    if (window.Q && window.Q.length) return window.Q.length;
    var n = document.querySelectorAll('.q, .sq-q').length;
    return n || 0;
  }

  function linkFor(n, seed) {
    var base = location.href.replace(/[^/]*$/, '');
    return base + 'share.html?set=' + SET + '&n=' + n + '&r=' + seed;
  }

  function toast(msg) {
    var t = document.createElement('div');
    t.textContent = msg;
    t.style.cssText = 'position:fixed;inset-inline:16px;bottom:22px;z-index:9999;background:#151515;color:#fff;'
      + 'font:800 13px Tajawal,sans-serif;padding:12px 14px;border-radius:14px;text-align:center;box-shadow:4px 4px 0 rgba(0,0,0,.25)';
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2600);
  }

  function mount() {
    if (document.getElementById('sqShare')) return;
    var total = count();
    if (!total) return;
    var b = document.createElement('button');
    b.id = 'sqShare';
    b.type = 'button';
    b.textContent = '🔗 شارك الكويز';
    b.style.cssText = 'position:fixed;inset-inline-end:14px;bottom:86px;z-index:60;background:#23235B;color:#fff;'
      + 'border:3px solid #151515;border-radius:99px;padding:10px 16px;font:800 13px Tajawal,sans-serif;'
      + 'box-shadow:4px 4px 0 #151515;cursor:pointer';
    b.onclick = function () {
      var n = Math.min(total, DEFAULT_N);
      var seed = Math.random().toString(36).slice(2, 7);
      var url = linkFor(n, seed);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          toast('اتنسخ لينك ' + ar(n) + ' أسئلة — ابعته لأي حد');
        })['catch'](function () { prompt('لينك الكويز:', url); });
      } else {
        prompt('لينك الكويز:', url);
      }
    };
    document.body.appendChild(b);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(mount, 800); });
  else setTimeout(mount, 800);
})();
