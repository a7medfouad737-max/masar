/* مسار · «نبض» — صفحة المحاضرة: هيدر + تابات + بار سفلي زي الموك أب */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') return;
  if (!document.body || document.body.getAttribute('data-page') !== 'lesson') return;

  var AR = '0123456789';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k) || ''; }

  /* LESSONS بيتعرّف جوه app-c.js بعد شوية، فبنستنى لحد ما يوصل
     بدل ما نطلع تابات وعدد أسئلة صفر. */
  function lessonBank() {
    if (typeof LESSONS !== 'undefined' && LESSONS) return LESSONS;
    return window.LESSONS || {};
  }
  var waitN = 0;
  function build() {
    if (document.querySelector('.lh-top')) return;
    var wrap = document.querySelector('.wrap');
    var head = document.getElementById('lhead');
    if (!wrap || !head || typeof FILES === 'undefined') return;

    var f = FILES.filter(function (x) { return x.id === qs('id'); })[0] || FILES[0];
    var s = (window.SUBJECTS || []).filter(function (x) { return x.id === f.subject; })[0] || {};
    var L = lessonBank()[f.id] || null;
    if (!L && waitN < 60) { waitN++; return; }
    var qn = L ? ((L.review || L.quiz || []).length) : 0;

    var hdr = document.querySelector('#chrome .hdr');
    if (hdr) hdr.style.display = 'none';
    var oldDock = document.getElementById('dock');
    if (oldDock) oldDock.style.display = 'none';

    /* شريط علوي: رجوع + شيبس المادة + حفظ */
    var top = document.createElement('div');
    top.className = 'lh-top';
    top.innerHTML =
      '<a class="lh-back" href="subject.html?subject=' + encodeURIComponent(f.subject) + '" aria-label="رجوع">'
      + '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3B3B60" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg></a>'
      + '<span class="lh-chip">' + (s.name || '') + (s.code ? ' · ' + s.code : '') + '</span>'
      + '<button class="lh-back" id="lhMark" aria-label="حفظ">'
      + '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#3B3B60" stroke-width="1.9" stroke-linecap="round"><path d="M6 4h12v16l-6-4-6 4Z"/></svg></button>';
    wrap.insertBefore(top, wrap.firstChild);

    /* تابات زي الموك أب */
    var tabs = document.createElement('div');
    tabs.className = 'lh-tabs';
    tabs.innerHTML =
      '<a class="on" href="quiz.html?subject=' + encodeURIComponent(f.subject) + '&id=' + encodeURIComponent(f.id) + '">الأسئلة' + (qn ? ' · ' + ar(qn) : '') + '</a>'
      + '<a href="summaries.html?subject=' + encodeURIComponent(f.subject) + '">ملخص صوتي</a>'
      + '<a href="flashcards.html?subject=' + encodeURIComponent(f.subject) + '">فلاش كارد</a>'
      + '<a href="#lh-mm" class="mm">خريطة ذهنية</a>';
    head.parentNode.insertBefore(tabs, head.nextSibling);

    /* شريط تقدم رقيق تحت التابات (تقدم القراءة الحقيقي) */
    /* شيب «عدد الأسئلة» في الهيدر بيتولد في app-c.js بعدنا — بنصحّحه أكتر من مرة */
    function fixChips() {
      try {
        var chips = document.querySelectorAll('#lhead .chip');
        for (var ci = 0; ci < chips.length; ci++) {
          var tx = chips[ci].textContent || '';
          if (tx.indexOf('سؤال') > -1 || tx.indexOf('مسألة') > -1) {
            var want = ar(qn) + (L && L.review ? ' مسألة' : ' سؤال');
            if (tx.trim() !== want) chips[ci].textContent = want;
          }
        }
      } catch (e) { }
    }
    fixChips(); [60, 300, 900, 1800, 3200].forEach(function (d) { setTimeout(fixChips, d); });

    var prog = document.createElement('div');
    prog.className = 'lh-prog';
    prog.innerHTML = '<i></i>';
    tabs.insertAdjacentElement('afterend', prog);
    function tick() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? Math.min(100, Math.max(0, window.scrollY / h * 100)) : 0;
      prog.firstChild.style.width = pct + '%';
    }
    window.addEventListener('scroll', tick, { passive: true });
    window.addEventListener('resize', tick);
    setTimeout(tick, 800); setTimeout(tick, 2200);

    /* كارت «خلاصة المحاضرة في N نقطة» — من الملخصات الجاهزة بس، من غير أي صياغة */
    function summaryCard() {
      if (document.querySelector('.lh-sum')) return;
      var pts = (window.MASAR_SUMM || {})[f.id];
      if (!pts || !pts.length) return;
      var tb = document.querySelector('.lh-tabs');
      if (!tb) return;
      var card = document.createElement('section');
      card.className = 'lh-sum';
      function esc2(x) { return String(x == null ? '' : x).replace(/[&<>]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]; }); }
      function ptHtml(t) {
        if (t && typeof t === 'object') {
          var en = t.en != null ? String(t.en).trim() : '';
          var arb = t.ar != null ? String(t.ar).trim() : '';
          if (en && arb && en !== arb) return '<span class="pt-en" dir="ltr">' + esc2(en) + '</span><span class="pt-ar" dir="rtl">' + esc2(arb) + '</span>';
          var one = arb || en;
          return '<span class="pt-ar" dir="rtl">' + esc2(one) + '</span>';
        }
        var txt = String(t == null ? '' : t);
        var isEn = /^[\x00-\x7F\s]*$/.test(txt) && /[A-Za-z]/.test(txt);
        return '<span class="' + (isEn ? 'pt-en' : 'pt-ar') + '" dir="' + (isEn ? 'ltr' : 'rtl') + '">' + esc2(txt) + '</span>';
      }
      card.innerHTML = '<h4>خلاصة المحاضرة في <b class="lh-sum-n">' + (pts.length >= 3 && pts.length <= 10 ? ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][pts.length] : ar(pts.length)) + '</b> ' + (pts.length === 1 ? 'نقطة' : pts.length === 2 ? 'نقطتين' : 'نقاط') + '</h4><ul>'
        + pts.map(function (t) { return '<li>' + ptHtml(t) + '</li>'; }).join('')
        + '</ul>';
      tb.insertAdjacentElement('afterend', card);
      card.insertAdjacentElement('afterend', document.querySelector('.lh-prog'));
    }

    /* ---- أقسام المحاضرة: كلها مفتوحة على طول، مفيش قايمة مقفولة ---- */
    /* شال أحمد التقفيل: عايز الشرح كله متفتح زي الشكل القديم، يقرا وينزل بالصفحة */
    function sections() {
      var host = document.getElementById('lbody');
      if (!host) return;
      var blks = host.querySelectorAll('.blk');
      [].forEach.call(blks, function (b) {
        b.classList.add('open');
        var h = b.querySelector('.lh-sec-h');
        if (h && h.parentNode) h.parentNode.removeChild(h);   /* لو اتزرع من نسخة قديمة */
      });
    }
    var _sn = 0, _st = setInterval(function () { sections(); if (++_sn > 40) clearInterval(_st); }, 400);
    setTimeout(sections, 1200);

    setTimeout(summaryCard, 900);
    setTimeout(summaryCard, 2200);

    /* البار السفلي */
    var bar = document.createElement('div');
    bar.className = 'lh-bar';
    var doneLbl = function () {
      var d = document.getElementById('doneBtn');
      return (d && d.classList.contains('on')) ? '✓ خلصت المحاضرة' : 'خلصت المحاضرة';
    };
    /* زرار «خلصت المحاضرة» بقى واحد بس: #doneBtn جوه نص المحاضرة.
       البار السفلي فيه «ابدأ الكويز» بس عشان مفيش زرارين لنفس الحاجة. */
    bar.innerHTML =
      '<a class="solid" href="quiz.html?subject=' + encodeURIComponent(f.subject) + '&id=' + encodeURIComponent(f.id) + '">ابدأ الكويز'
      + (qn ? ' · ' + ar(qn) + ' ' + (qn === 1 ? 'سؤال' : qn === 2 ? 'سؤالان' : 'أسئلة') : '') + '</a>';
    document.documentElement.appendChild(bar);
    /* كمّل من حيث وقفت: نحفظ موضع القراءة لكل محاضرة ونرجعه لما يرجع */
    (function () {
      var pkey = 'masar_pos_' + f.id;
      setTimeout(function () {
        var y = 0;
        try { y = parseInt(localStorage.getItem(pkey) || '0', 10) || 0; } catch (e) { y = 0; }
        if (y > 240) window.scrollTo(0, y);
      }, 1600);
      var tmr = null;
      window.addEventListener('scroll', function () {
        if (tmr) return;
        tmr = setTimeout(function () {
          tmr = null;
          try { localStorage.setItem(pkey, String(Math.round(window.scrollY))); } catch (e) {}
        }, 400);
      }, { passive: true });
    })();

    var lhDone = bar.querySelector('#lh-done');
    if (lhDone) {
      var toggleDone = function () {
        var d = document.getElementById('doneBtn');
        if (d) d.click();
        setTimeout(function () { lhDone.textContent = doneLbl(); }, 60);
        setTimeout(function () { lhDone.textContent = doneLbl(); }, 400);
      };
      lhDone.addEventListener('click', toggleDone);
      lhDone.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleDone(); } });
      setTimeout(function () { lhDone.textContent = doneLbl(); }, 700);
    }

    /* ترتيب الشاشة زي الموك أب: العنوان ← التابات ← المحتوى ← الصوت/الخريطة */
    function reorder() {
      var h = document.getElementById('lhead');
      var tb = document.querySelector('.lh-tabs');
      if (!h || !tb) return;
      if (h.nextElementSibling !== tb) h.insertAdjacentElement('afterend', tb);
      var body = document.getElementById('lbody');
      if (!body) return;
      var host = document.querySelector('.lh-tools2');
      if (!host) { host = document.createElement('div'); host.className = 'lh-tools2'; body.insertAdjacentElement('afterend', host); }
      ['.vbar', '.mm-btn'].forEach(function (sel) {
        var el = document.querySelector(sel);
        if (!el) return;
        var mm = document.getElementById('lh-mm');
        if (!mm) {
          mm = document.createElement('section');
          mm.id = 'lh-mm';
          mm.className = 'lh-mm';
          mm.innerHTML = '<h4>خريطة المحاضرة الذهنية</h4>';
          host.appendChild(mm);
        }
        if (el.parentNode !== mm) mm.appendChild(el);
      });
      ['#audioCard', '.prt-btn'].forEach(function (sel) {
        var el = document.querySelector(sel);
        if (el && el.parentNode !== host) host.appendChild(el);
      });
    }
    setTimeout(reorder, 900);
    setTimeout(reorder, 2200);

    /* كارت «اختبر نفسك» زي الموك أب — من أسئلة المحاضرة الحقيقية */
    function quizCard() {
      if (document.querySelector('.lh-quiz')) return;
      var PV = (window.MASAR_QPREVIEW || {})[f.id];
      if (!PV || !PV.opts || !PV.opts.length) return;
      var q = { qAr: PV.q }, opts = PV.opts;
      var L = lessonBank()[f.id] || {};
      var qs = L.quiz || L.review || [];
      var total = qs.length || ((window.MASAR_QBANK || {})[f.id] || []).length || 0;
      var letters = ['أ', 'ب', 'ج', 'د', 'هـ'];
      var host = document.querySelector('.lh-tools2');
      if (!host) { host = document.createElement('div'); host.className = 'lh-tools2'; var b = document.getElementById('lbody'); if (b) b.insertAdjacentElement('afterend', host); else return; }
      var card = document.createElement('div');
      card.className = 'lh-quiz';
      card.innerHTML = '<span class="k">اختبر نفسك</span>'
        + '<h4>' + String(q.qAr || q.q || q.qText || '').replace(/</g, '&lt;') + '</h4>'
        + opts.slice(0, 4).map(function (o, i) {
          var t = typeof o === 'string' ? o : (o.t || o.text || o.txt || '');
          return '<button type="button" class="lh-opt" data-i="' + i + '"><span class="l">' + letters[i] + '</span><span>' + String(t).replace(/</g, '&lt;') + '</span></button>';
        }).join('')
        + '<a class="lh-qbtn" href="quiz.html?subject=' + encodeURIComponent(f.subject) + '&id=' + encodeURIComponent(f.id) + '">ابدأ الكويز' + (total ? ' (' + ar(total) + (total === 1 ? ' سؤال' : ' أسئلة') + ')' : '') + '</a>';
      host.appendChild(card);
      card.querySelectorAll('.lh-opt').forEach(function (b2) {
        b2.onclick = function () {
          card.querySelectorAll('.lh-opt').forEach(function (x) { x.classList.remove('sel'); });
          b2.classList.add('sel');
        };
      });
    }
    setTimeout(quizCard, 950);
    setTimeout(quizCard, 2300);

    /* بلوكات «غلط / الصح» — توسيم بالكلام نفسه، وبالدوران على الأب اللي وراه خلفية ملوّنة */
    function tagBlocks() {
      var all = document.querySelectorAll('#lbody *');
      for (var i = 0; i < all.length; i++) {
        var e = all[i];
        if (e.children.length > 4) continue;
        var t = (e.textContent || '').trim();
        var bad = /^[-–—\s]*(غلط|خطأ)\s*[:：]?/.test(t), good = /^[-–—\s]*(الصح|صح)\s*[:：]?/.test(t);
        if (!bad && !good) continue;
        if (e.classList.contains('lh-bad') || e.classList.contains('lh-good')) continue;
        if (e.parentElement && e.parentElement.closest('.lh-bad,.lh-good')) continue;
        e.classList.add(bad ? 'lh-bad' : 'lh-good');
        var st = e.style, col = bad ? ['#FFF6F6', '#F3D6D6', '#D9534F', '#8E3B38'] : ['#F5FBF6', '#D8EBDC', '#3E9B5A', '#2F6B45'];
        st.setProperty('background', col[0], 'important');
        st.setProperty('border', '1px solid ' + col[1], 'important');
        st.setProperty('border-right', '3px solid ' + col[2], 'important');
        st.setProperty('border-radius', '14px', 'important');
        st.setProperty('box-shadow', 'none', 'important');
        st.setProperty('padding', '11px 13px', 'important');
        st.setProperty('color', col[3], 'important');
        var p = e.parentElement, hop = 0;
        while (p && hop++ < 4) {
          var bg = getComputedStyle(p).backgroundColor || '';
          var m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
          var tinted = m && (Math.abs(+m[1] - 255) > 6 || Math.abs(+m[2] - 255) > 6 || Math.abs(+m[3] - 255) > 6);
          if (tinted) { p.classList.add('lh-qa-card'); break; }
          p = p.parentElement;
        }
      }
    }
    /* البلوكات بتتظبط بالـCSS على .mistakes .warn p.en / p.ar */

    var mark = document.getElementById('lhMark');
    if (mark) mark.onclick = function () {
      mark.classList.toggle('on');
      mark.style.background = mark.classList.contains('on') ? '#F2F0FF' : '';
    };
  }

  function boot() { build(); var n = 0, t = setInterval(function () { if (document.querySelector('.lh-tabs') || ++n > 70) clearInterval(t); else build(); }, 250); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else setTimeout(boot, 60);
})();
