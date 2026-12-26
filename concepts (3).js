/* مسار — بند ٩: «فيديو ٥ ثواني» لكل مفهوم صعب
   مفيش ملفات فيديو: كل مفهوم كارت بيتحرك ٥ ثواني بالظبط (شريط بيتماى + تعريف بيتكشف
   على تلات خطوات). بيشتغل أوفلاين وعلى أي جهاز، وأخف من أي mp4. */
(function () {
  'use strict';
  var PER_SUBJECT = 12;

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function subjFromUrl() {
    var m = location.search.match(/[?&]subject=([^&]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }

  /* «المفهوم الصعب» = المصطلح اللي تعريفه أطول (أكتر تفاصيل) — من غير تخمين محتوى */
  function pick(terms) {
    return terms.slice().sort(function (a, b) { return (b.def || '').length - (a.def || '').length; }).slice(0, PER_SUBJECT);
  }

  /* تقسيم التعريف لتلات خطوات قصيرة */
  function steps(def) {
    var parts = String(def || '').split(/[.،؛]/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (parts.length >= 3) return parts.slice(0, 3);
    if (parts.length === 2) return [parts[0], parts[1], ''];
    var words = String(def || '').split(/\s+/);
    var n = Math.ceil(words.length / 3);
    return [words.slice(0, n).join(' '), words.slice(n, n * 2).join(' '), words.slice(n * 2).join(' ')];
  }

  function card(t, i) {
    var s = steps(t.def);
    return '<div class="cv-card" data-i="' + i + '">'
      + '<span class="cv-en">' + esc(t.en || '') + '</span>'
      + '<span class="cv-ar">' + esc(t.ar || '') + '</span>'
      + '<p class="cv-def">' + esc(t.def || '') + '</p>'
      + '<div class="cv-stepbox" data-steps="' + esc(JSON.stringify(s)) + '">' + esc(s[0] || '') + '</div>'
      + '<div class="cv-stage"><span class="cv-line"></span><span class="cv-fill"></span></div>'
      + '<button type="button" class="cv-play" aria-label="شغّل">▶</button>'
      + '<span class="cv-badge">٥ ثواني</span>'
      + '</div>';
  }

  function build() {
    var sub = subjFromUrl();
    var all = window.MASAR_TERMS || [];
    var terms = all.filter(function (t) { return !sub || t.s === sub; });
    if (!terms.length) return '<p class="cv-intro">مفيش مصطلحات للمادة دي لسه.</p>';
    var list = pick(terms);
    var title = sub ? ('مفاهيم ' + sub) : 'مفاهيم';
    return list.map(card).join('');
  }

  function mount() {
    var host = document.getElementById('cvList');
    if (!host) return;
    host.innerHTML = build();
    var back = document.getElementById('cvBack');
    var sub = subjFromUrl();
    if (back && sub) back.href = 'subject.html?subject=' + sub;

    host.querySelectorAll('.cv-play').forEach(function (b) {
      b.onclick = function () {
        var c = b.closest('.cv-card');
        var box = c.querySelector('.cv-stepbox');
        var st = [];
        try { st = JSON.parse(box.dataset.steps) || []; } catch (e) { st = []; }
        if (c.__t) clearInterval(c.__t);
        c.classList.remove('play');
        void c.offsetWidth;
        c.classList.add('play');
        b.textContent = '↻';
        var i = 0;
        box.textContent = st[0] || '';
        c.__t = setInterval(function () {
          i++;
          if (i < st.length) box.textContent = st[i] || '';
        }, 1600);
        setTimeout(function () {
          clearInterval(c.__t); c.__t = null;
          c.classList.remove('play');
          box.textContent = st.join(' — ');
          b.textContent = '▶';
        }, 5000);
      };
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(mount, 120); });
  else setTimeout(mount, 120);
})();
