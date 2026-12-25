/* مسار — زرار «الخريطة الذهنية» في صفحة المحاضرة */
(function () {
  'use strict';
  function id() {
    var m = location.search.match(/[?&]id=([^&]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }
  function mount() {
    var key = id();
    if (!key) return;
    var M = window.MASAR_MM || {};
    if (!M[key]) return;
    if (document.getElementById('mmBtn')) return;
    var head = document.getElementById('lhead');
    if (!head) return;
    var st = document.createElement('style');
    st.textContent =
      '.mm-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;' +
      'background:var(--paper,#FFFDF9);border:1px solid var(--line,rgba(35,35,91,.10));border-radius:16px;' +
      'color:var(--ink,#23235B);font:inherit;font-size:15px;font-weight:800;padding:13px;margin:12px 0;' +
      'text-decoration:none;box-shadow:0 12px 30px -18px rgba(35,35,91,.35)}' +
      '.mm-btn span{color:var(--ink-soft,#4A4A72);font-size:12px;font-weight:700}';
    document.head.appendChild(st);
    var a = document.createElement('a');
    a.id = 'mmBtn';
    a.className = 'mm-btn';
    a.href = 'mind-map.html?id=' + encodeURIComponent(key);
    a.innerHTML = '🗺 الخريطة الذهنية <span>المحاضرة كلها في صورة</span>';
    var audio = document.getElementById('audioCard');
    if (audio && audio.parentNode === head) head.insertBefore(a, audio);
    else head.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else setTimeout(mount, 400);
  window.addEventListener('load', function () { setTimeout(mount, 700); });
})();
