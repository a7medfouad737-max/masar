/* بنفسج حريري — لمسات سلوكية صغيرة (ما تغيّرش أي وظيفة موجودة) */
(function () {
  function norm(s) { return (s || '').replace(/\s+/g, ' ').trim(); }
  function clean(s) { return norm(s).replace(/[^\u0621-\u064A0-9]/g, ''); }
  function dedupe() {
    try {
      var bar = null, t = '';
      var cands0 = document.querySelectorAll('#nbc-bar b, .nbc-bar b, header b, #nbc-bar .t, header .t, #nbc-bar span, header span');
      for (var j = 0; j < cands0.length; j++) {
        var tx = norm(cands0[j].textContent);
        if (tx && tx.length <= 30) { bar = cands0[j]; t = tx; break; }
      }
      if (!bar || !t) return;
      var cands = document.querySelectorAll('.fv-h1,.wk-h1,.pl-h1,.page-h1,.wrap h1,.bn-top .bn-k,.lhead h1,.banner h1,.sm-h1,.sm-title,.sm-h,.sm-head b,.wrap h2,.wrap h3,[class*="h1"],[class*="title"],[class*="head"] b');
      for (var i = 0; i < cands.length; i++) {
        var el = cands[i];
        if (el.getAttribute('data-silk-hidden')) continue;
        if (clean(el.textContent) === clean(t)) {
          el.style.setProperty('display', 'none', 'important');
          el.setAttribute('data-silk-hidden', '1');
        }
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', dedupe);
  setTimeout(dedupe, 300);
  setTimeout(dedupe, 900);
  setTimeout(dedupe, 1600);
  setTimeout(dedupe, 2400);
  setTimeout(dedupe, 3400);
  setTimeout(dedupe, 5000);
  window.addEventListener('load', function () { setTimeout(dedupe, 200); setTimeout(dedupe, 1200); });
})();

/* ---- أرقام لاتينية في كل الموقع: تحويل أي رقم عربي-هندي في نص الصفحة ---- */
(function () {
  var MAP = {'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9'};
  function conv(s) { return s.replace(/[\u0660-\u0669]/g, function (c) { return MAP[c]; }); }
  function walk(root) {
    var it = document.createNodeIterator(root, NodeFilter.SHOW_TEXT, null), n;
    while ((n = it.nextNode())) {
      if (n.nodeValue && /[\u0660-\u0669]/.test(n.nodeValue)) n.nodeValue = conv(n.nodeValue);
    }
  }
  function run() { try { walk(document.body); } catch (e) {} }
  [200, 600, 1200, 2000, 3200, 5000].forEach(function (t) { setTimeout(run, t); });
  window.addEventListener('load', run);
  try {
    new MutationObserver(run).observe(document.body, { childList: true, subtree: true, characterData: true });
  } catch (e) {}
})();

/* ---- شيل أي li فاضي بيسيب نقطة لوحده ---- */
(function () {
  function clean() {
    try {
      document.querySelectorAll('li').forEach(function (li) {
        if (!li.textContent.trim() && !li.querySelector('img,svg,button,a,input')) li.remove();
      });
    } catch (e) {}
  }
  [300, 900, 1800, 3000, 5000].forEach(function (t) { setTimeout(clean, t); });
  window.addEventListener('load', clean);
})();

/* ---- لون لكل مادة: كروت الصفحات + صفحة المادة ---- */
(function () {
  var P = {
    anatomy:   { bg:'#E7F1FF', bd:'#BBD3FF', ac:'#2F6BD8', re:/anatomy|أناتومي|التشريح|هيستولوج/i },
    quality:   { bg:'#E8F7EE', bd:'#BFE8D0', ac:'#1F8A54', re:/quality|الجودة/i },
    human:     { bg:'#FFF4E3', bd:'#FFDDAE', ac:'#B8781A', re:/human rights|حقوق الإنسان/i },
    infection: { bg:'#FFEDF0', bd:'#FFC9D4', ac:'#C43A55', re:/infection|مكافحة العدوى/i },
    mechanics: { bg:'#EDE9FF', bd:'#CFC4FF', ac:'#2C3790', re:/mechanics|الميكانيكا/i },
    physics:   { bg:'#E6F7FA', bd:'#BEE7EF', ac:'#1C7C8C', re:/physics|الفيزياء/i },
    chemistry: { bg:'#F3E9FF', bd:'#DCC7FF', ac:'#2C3790', re:/chemistry|الكيمياء/i },
    math:      { bg:'#FBF3E4', bd:'#EDDCBC', ac:'#8A6420', re:/mathematics|maths|\bmath\b|الرياضيات/i }
  };
  function sidFromUrl() { return (new URLSearchParams(location.search).get('subject') || '').toLowerCase(); }
  function match(t) { for (var k in P) { if (P[k].re.test(t)) return P[k]; } return null; }
  function setVars(e, c) {
    e.style.setProperty('--sk-bg', c.bg); e.style.setProperty('--sk-bd', c.bd); e.style.setProperty('--sk-ac', c.ac);
    e.classList.add('sk-subj');
  }
  function paint() {
    var sid = sidFromUrl();
    if (sid && P[sid]) document.documentElement.setAttribute('data-subject', sid);
    var els = document.querySelectorAll('div,article,section,a,li');
    for (var i = 0; i < els.length; i++) {
      var e = els[i], r = e.getBoundingClientRect();
      if (r.width < 130 || r.width > 620 || r.height < 70 || r.height > 420) continue;
      if (e.classList.contains('sk-subj')) continue;
      /* عناصر فيها قوائم/حقول ما تتلوّنش: نص الـselect فيه أسماء كل المواد فكان بياخد لون مادة غلط */
      if (e.querySelector('select,input,textarea')) continue;
      var bg = getComputedStyle(e).backgroundColor;
      var m = bg.match(/rgba?\((\d+), (\d+), (\d+)/);
      if (!m || +m[1] < 240 || +m[2] < 240 || +m[3] < 240) continue;
      var c = match((e.innerText || '').slice(0, 90));
      if (c) setVars(e, c);
    }
  }
  [400, 1000, 2000, 3200, 5000].forEach(function (t) { setTimeout(paint, t); });
  window.addEventListener('load', paint);
})();

/* ---- بيل التاب المختار بلون المادة (inline important عشان يتغلب على أي قاعدة) ---- */
(function () {
  var P = {anatomy:'#2F6BD8',quality:'#1F8A54',human:'#B8781A',infection:'#C43A55',mechanics:'#2C3790',physics:'#1C7C8C',chemistry:'#2C3790',math:'#8A6420'};
  function sid() { return (new URLSearchParams(location.search).get('subject') || '').toLowerCase(); }
  var SKIN = { med:'#176B63', atlas:'#0B6E5F', sadaf:'#2C3790' };
  function paintTab() {
    var sk = document.documentElement.getAttribute('data-skin');
    var c = (sk && SKIN[sk]) ? SKIN[sk] : P[sid()];
    if (!c) return;
    document.querySelectorAll('.tabs button.on, .tabs .on, .tabs [aria-selected="true"]').forEach(function (b) {
      b.style.setProperty('background', c, 'important');
      b.style.setProperty('border-color', c, 'important');
      b.style.setProperty('color', '#fff', 'important');
    });
  }
  [500, 1200, 2400, 4000, 6000].forEach(function (t) { setTimeout(paintTab, t); });
  document.addEventListener('click', function () { setTimeout(paintTab, 60); }, true);
  window.addEventListener('load', paintTab);
})();

/* ---- شكل كارت الرئيسية من ?hero=1/2/3 (الافتراضي زي ما هو) ---- */
(function () {
  try {
    var h = new URLSearchParams(location.search).get('hero');
    document.documentElement.setAttribute('data-hero', (h === '2' || h === '3') ? h : '1');
  } catch (e) {}
})();

/* ---- رؤى الشكل البديلة من ?look=med/atlas/sadaf (موك-أب، الافتراضي ما بيتغيّرش) ---- */
(function () {
  try {
    var k = new URLSearchParams(location.search).get('look');
    if (k === 'med' || k === 'atlas' || k === 'sadaf') document.documentElement.setAttribute('data-skin', k);
  } catch (e) {}
})();

/* ---- الرؤى: توحيد أي بنفسجي متبقي على بالِت الرؤية ---- */
(function () {
  var T = { med:{bg:'#DCEDE7',fg:'#176B63'}, atlas:{bg:'#E6F4F0',fg:'#0B6E5F'}, sadaf:{bg:'#EDE9FF',fg:'#2C3790'} };
  function parse(v){var m=v&&v.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);return m?[+m[1],+m[2],+m[3]]:null;}
  function kind(rgb){
    var r=rgb[0],g=rgb[1],b=rgb[2];
    if(b<190) return 0;
    if(b-g<12) return 0;
    if(r>g+12) return 0;
    var l=(r+g+b)/3;
    if(l>225) return 1;
    if(b-g>50 && l<180) return 2;
    return 0;
  }
  function sweep(){
    var sk=document.documentElement.getAttribute('data-skin');
    if(!sk||!T[sk]) return;
    var t=T[sk];
    var els=document.querySelectorAll('body *');
    for(var i=0;i<els.length;i++){
      var el=els[i];
      if(el===document.querySelector('.a-hero')||el.closest('.a-hero')) continue;
      var cs=getComputedStyle(el);
      var bg=parse(cs.backgroundColor);
      if(bg&&kind(bg)===1) el.style.setProperty('background',t.bg,'important');
      var col=parse(cs.color);
      if(col&&kind(col)===2) el.style.setProperty('color',t.fg,'important');
      var bd=parse(cs.borderColor);
      if(bd&&kind(bd)===1) el.style.setProperty('border-color',t.bg,'important');
    }
  }
  [600,1500,3000,5000].forEach(function (t) { setTimeout(sweep, t); });
  window.addEventListener('load', sweep);
})();

/* ---------- وصولية: lang للإنجليزي، alt للصور، تسميات لأزرار التنقل ---------- */
(function () {
  function a11y() {
    var i;
    var en = document.querySelectorAll('.en, .en-line, .pt-en, .lh-en, [data-lang="en"]');
    for (i = 0; i < en.length; i++) if (!en[i].getAttribute('lang')) { en[i].setAttribute('lang', 'en'); if (!en[i].getAttribute('dir')) en[i].setAttribute('dir', 'ltr'); }

    var imgs = document.querySelectorAll('img:not([alt])');
    for (i = 0; i < imgs.length; i++) imgs[i].setAttribute('alt', '');

    var btns = document.querySelectorAll('button:not([aria-label]), a.btn:not([aria-label])');
    for (i = 0; i < btns.length; i++) {
      var b = btns[i];
      if ((b.textContent || '').trim().length) continue;
      b.setAttribute('aria-label', b.getAttribute('title') || b.getAttribute('data-label') || 'زر');
    }

    var navs = document.querySelectorAll('#nh-dock, .dock, nav');
    for (i = 0; i < navs.length; i++) if (!navs[i].getAttribute('role')) navs[i].setAttribute('role', 'navigation');

    var fab = document.querySelector('.ask-fab');
    if (fab && !fab.getAttribute('aria-label')) fab.setAttribute('aria-label', 'اسأل مسار');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', a11y); else a11y();
  window.addEventListener('load', a11y);
  [900, 2200, 4000, 6500].forEach(function (t) { setTimeout(a11y, t); });
})();

/* زر «اسأل مسار»: بيضاوي صغير بنص ظاهر — بنفرض المقاس inline عشان مفيش قاعدة تغلبه */
(function () {
  function sizeFab() {
    var f = document.querySelector('.ask-fab');
    if (!f) return;
    f.style.setProperty('height', '48px', 'important');
    f.style.setProperty('min-height', '48px', 'important');
    f.style.setProperty('padding', '0 14px', 'important');
    f.style.setProperty('font-size', '12px', 'important');
    f.style.setProperty('line-height', '1', 'important');
    f.style.setProperty('border-radius', '999px', 'important');
    f.style.setProperty('width', 'auto', 'important');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sizeFab); else sizeFab();
  window.addEventListener('load', sizeFab);
  [700, 1800, 3500].forEach(function (t) { setTimeout(sizeFab, t); });
})();

/* ---------- الخلفية الحية: تفضيل محفوظ + صف في إعدادات الحساب ---------- */
(function () {
  var K = 'masar.bgfx';
  function isOff() { try { return localStorage.getItem(K) === '0'; } catch (e) { return false; } }
  function apply() { if (document.body) document.body.classList.toggle('bg-off', isOff()); }
  apply();
  window.addEventListener('load', apply);
  [400, 1200, 2500].forEach(function (t) { setTimeout(apply, t); });

  function row() {
    if (!/account\.html/.test(location.pathname)) return;
    var host = document.getElementById('accBody');
    if (!host || host.querySelector('#bgfxRow')) return;
    /* صف الخلفية الحية في تاب الإعدادات بس — مش في الملف الشخصي */
    if (!host.querySelector('#lookPick') && !host.querySelector('#selSubj')) return;
    var off = isOff();
    var d = document.createElement('div');
    d.id = 'bgfxRow';
    d.className = 'acc-card';
    d.innerHTML = '<h2>الخلفية الحية</h2>'
      + '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px">'
      + '<div><b style="font-size:12.5px;font-weight:600">وهج لوني خفيف في خلفية الصفحات</b>'
      + '<div style="font-size:11px;color:#6F6A8E;margin-top:2px">لو الصفحة بقت تقيلة أو مش واضحة اقفلها</div></div>'
      + '<button id="bgfxToggle" type="button" aria-pressed="' + (off ? 'false' : 'true') + '" style="min-width:66px;height:34px;min-height:34px;border-radius:999px;border:1px solid #DED3FF;background:' + (off ? '#fff' : '#2C3790') + ';color:' + (off ? '#2C3790' : '#fff') + ';font-family:inherit;font-weight:800;font-size:12px;cursor:pointer;flex:none">' + (off ? 'مقفولة' : 'مفعّلة') + '</button></div>';
    /* تتحط قبل كارت الخروج، جوه الصفحة ككارت زي باقي الإعدادات */
    var outBtn = host.querySelector('#btnOut');
    var anchor = outBtn ? outBtn.closest('.acc-card') : null;
    if (anchor && anchor.parentNode === host) host.insertBefore(d, anchor); else host.appendChild(d);
    d.querySelector('#bgfxToggle').addEventListener('click', function () {
      var nowOff = !isOff();
      try { localStorage.setItem(K, nowOff ? '0' : '1'); } catch (e) { }
      apply();
      this.textContent = nowOff ? 'مقفولة' : 'مفعّلة';
      this.setAttribute('aria-pressed', nowOff ? 'false' : 'true');
      this.style.background = nowOff ? '#fff' : '#2C3790';
      this.style.color = nowOff ? '#2C3790' : '#fff';
    });
  }
  document.addEventListener('DOMContentLoaded', row);
  window.addEventListener('load', row);
  [800, 2000, 4000].forEach(function (t) { setTimeout(row, t); });
  document.addEventListener('click', function () { setTimeout(row, 500); }, true);
})();

/* الخلفية الحية: وقف الحركة لما التاب يختفي */
(function () {
  function sync() { document.documentElement.classList.toggle('bg-paused', document.hidden); }
  document.addEventListener('visibilitychange', sync);
  sync();
})();

/* الشريطان العائمان: ستائر التدرّج + كبسولة علوية عائمة + إخفاء مع السكرول */
(function () {
  var bar = null;
  function scrims() {
    if (document.querySelector('.msk-b')) return;
    if (bar) {
      var t = document.createElement('div'); t.className = 'msk-t'; t.setAttribute('aria-hidden', 'true');
      document.documentElement.appendChild(t);
    }
    var b = document.createElement('div'); b.className = 'msk-b'; b.setAttribute('aria-hidden', 'true');
    document.documentElement.appendChild(b);
  }
  var tries = 0;
  (function wait() {
    bar = document.querySelector('.nbc-bar');
    if (!bar && tries++ < 40) { setTimeout(wait, 60); return; }
    scrims();
    if (bar) bind();
  })();
  function bind() {
    /* body عليه transform بيعمل containing block فالكبسولة كانت بتسكرول مع الصفحة — ننقلها على html */
    try { document.documentElement.appendChild(bar); } catch (e) { }
    var lastY = window.scrollY || 0, prevY = lastY, hidden = false, ticking = false, stopTimer = null;
    bar.style.transform = 'translate3d(0,0,0)';
    function apply() {
      /* ٣٠/١٢ — أحمد: «حاجات بتظهر وتختفي لما بحرك الشاشة». الكبسولة تفضل ثابتة فوق. */
      ticking = false;
      prevY = lastY;
      if (hidden) { hidden = false; bar.style.transform = 'translate3d(0,0,0)'; }
      bar.classList.remove('nbc-hide');
    }
    window.addEventListener('scroll', function () {
      lastY = window.scrollY || 0;
      document.documentElement.classList.add('bg-scrolling');
      if (stopTimer) clearTimeout(stopTimer);
      stopTimer = setTimeout(function () { document.documentElement.classList.remove('bg-scrolling'); }, 160);
      if (!ticking) { ticking = true; requestAnimationFrame(apply); }
    }, { passive: true });
  }
})();



/* ---------- شبكة أمان للعناصر اللي بتظهر بالتمرير (.reveal) ----------
   الأنيميشن بيتفعّل من app.js، بس صفحات كتير (المحاضرة والرئيسية) مش بتحمّله،
   فالعناصر كانت تفضل opacity:0 ومزحلقة 28px — يعني محتوى مش باين ومقطوع من الشمال.
   هنا بنراقبها على كل صفحة، وبعد ٤ ثواني بنضمن ظهور أي حاجة لسه مخفية. */
(function () {
  /* الفشل الآمن: العناصر ظاهرة افتراضيًا في CSS، والاختفاء للأنيميشن بس.
     بنعلّم <html> إن الجافاسكريبت شغال قبل أي حاجة. */
  /* ٣٠/١٢: مفيش js-reveal — المحتوى ظاهر من أول لحظة، مفيش أنيميشن سكرول */
  function showAll() {
    var left = document.querySelectorAll('.reveal:not(.in)');
    for (var i = 0; i < left.length; i++) left[i].classList.add('in');
  }
  function boot() {
    var els = document.querySelectorAll('.reveal:not(.in)');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) { showAll(); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
    for (var i = 0; i < els.length; i++) io.observe(els[i]);
    /* عناصر بتتضاف بعدين (الداتا بتوصل متأخر) لازم تتسجل برضه */
    if ('MutationObserver' in window) {
      var mo = new MutationObserver(function (muts) {
        muts.forEach(function (m) {
          for (var k = 0; k < m.addedNodes.length; k++) {
            var n = m.addedNodes[k];
            if (!n.querySelectorAll) continue;
            if (n.classList && n.classList.contains('reveal') && !n.classList.contains('in')) io.observe(n);
            var inner = n.querySelectorAll('.reveal:not(.in)');
            for (var j = 0; j < inner.length; j++) io.observe(inner[j]);
          }
        });
      });
      mo.observe(document.body || document.documentElement, { childList: true, subtree: true });
    }
    setTimeout(showAll, 4000);   /* احتياطي أخير لو حاجة فاتت المراقب */
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(boot, 300); });
})();
