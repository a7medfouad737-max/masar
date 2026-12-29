/* مسار — بطاقة صورة المفهوم في صفحة المحاضرة */
(function () {
  'use strict';
  function id() {
    var m = location.search.match(/[?&]id=([^&]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }
  function fpath(s){ s=String(s||''); return /^(https?:|\/|img\/)/.test(s) ? s : 'img/' + s; }
  function mount() {
    var key = id();
    if (!key) return;
    var F = window.MASAR_FIGS || {};
    var f = F[key];
    if (!f) return;
    if (document.getElementById('figCard')) return;
    var head = document.getElementById('lhead');
    if (!head) return;
    var st = document.createElement('style');
    st.textContent =
      '.fig-card{background:var(--paper,#FFFDF9);border:1px solid var(--line,rgba(35,35,91,.10));' +
      'border-radius:16px;padding:10px;margin:12px 0;box-shadow:0 12px 30px -18px rgba(35,35,91,.35)}' +
      '.fig-card img,.fig-card video{display:block;width:100%;height:auto;border-radius:11px}' +
      '.fig-cap{margin:9px 4px 2px;font-size:13px;line-height:1.55;color:var(--ink,#23235B);font-weight:700}' +
      '.fig-cap .ar{display:block;margin-top:5px;direction:rtl;text-align:right;color:var(--ink-soft,#4A4A72);font-weight:600}' +
      '.fig-tag{display:inline-block;font-size:11px;font-weight:800;color:#2E8B7A;margin:2px 4px 6px}';
    document.head.appendChild(st);
    var d = document.createElement('div');
    d.id = 'figCard';
    d.className = 'fig-card';
    if (f.vid) {
      var vid = document.createElement('video');
      vid.src = fpath(f.vid); vid.poster = fpath(f.src); vid.controls = true; vid.playsInline = true;
      vid.muted = true; vid.loop = true; vid.preload = 'metadata';
      d.appendChild(vid);
    }
    var img = document.createElement('img');
    img.src = fpath(f.src); img.alt = f.en || 'concept figure'; img.loading = 'lazy';
    if (!f.vid) d.appendChild(img);
    var tag = document.createElement('div');
    tag.className = 'fig-tag'; tag.textContent = '🖼 الصورة توضّح المفهوم';
    d.appendChild(tag);
    var cap = document.createElement('div');
    cap.className = 'fig-cap';
    var en = document.createElement('span'); en.textContent = f.en || '';
    var ar = document.createElement('span'); ar.className = 'ar'; ar.textContent = f.ar || '';
    cap.appendChild(en); cap.appendChild(ar);
    d.appendChild(cap);
    var anchor = document.getElementById('mmBtn') || document.getElementById('audioCard');
    if (anchor && anchor.parentNode === head) head.insertBefore(d, anchor);
    else head.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else setTimeout(mount, 500);
  window.addEventListener('load', function () { setTimeout(mount, 900); });
})();
