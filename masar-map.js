/* مسار — خريطة الجزر لكل مادة (فوق صفحة المادة، بديل عرض الليستة) */
(function () {
  if (!document.body || document.body.dataset.page !== 'subject') return;

  var AR = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '0123456789'[+d]; }); };
  var LBL = { lectures: 'المحاضرات', section: 'السكاشن', questions: 'الأسئلة' };
  var ARX = /[\u0600-\u06FF]/;
  var cur = 'lectures';

  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function store() { try { return JSON.parse(localStorage.getItem('masar.v1') || '{}'); } catch (e) { return {}; } }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function tint(hex, a) {
    var h = String(hex || '#2D7DD2').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var r = parseInt(h.slice(0, 2), 16) || 45, g = parseInt(h.slice(2, 4), 16) || 125, b = parseInt(h.slice(4, 6), 16) || 210;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }
  function subject() {
    var id = qs('subject'), ss = window.SUBJECTS || [];
    for (var i = 0; i < ss.length; i++) if (ss[i].id === id) return ss[i];
    return ss[0];
  }
  /* الاسم العربي: titleAr من محتوى المحاضرة، وإلا عنوان الملف لو عربي */
  function arName(f) {
    var L = (window.LESSONS || {})[f.id];
    var t = L && L.titleAr ? String(L.titleAr).trim() : '';
    if (!t || !ARX.test(t)) t = ARX.test(String(f.title || '')) ? String(f.title).trim() : '';
    if (!t) t = 'المحاضرة ' + AR((window.FILES || []).indexOf(f) + 1);
    return t;
  }
  /* الاسم الإنجليزي: عنوان الملف بدون «Lecture N:» */
  function enName(f) {
    var t = String(f.title || '').replace(/^\s*(lecture|section|sec|lec)\.?\s*\d+\s*[:\-–—]\s*/i, '').trim();
    return ARX.test(t) ? '' : t;
  }

  /* عنوان وصفي قصير لكل محاضرة (٣-٦ كلمات) من محتواها — مش اسم مُبدع */
    var TOPIC = {
    'quality-l1': 'معنى الجودة وقواعد العميل',
    'quality-l2': 'رواد الجودة ودورة التحسين',
    'quality-l3': 'تعريفات الجودة وأبعادها السبعة',
    'quality-l4': 'التقويم الذاتي وأهداف الدراسة الذاتية',
    'quality-l5': 'مسار الدراسة الذاتية ونموذج الهيئة',
    'quality-l6': 'معايير الاعتماد العشرة',
    'quality-l7': 'التخطيط الاستراتيجي وسلسلة التحسين',
    'quality-l8': 'الخطة ومؤشرات الأداء والتحليل الرباعي',
    'rights-l1': 'تعريف حقوق الإنسان وخصائصها',
    'rights-l2': 'الإعلان العالمي لحقوق الإنسان ومواده',
    'rights-l3': 'العهد الدولي الاقتصادي والاجتماعي',
    'rights-l4': 'الحق في الحياة والحرية والأمان',
    'rights-l6': 'منظمات حماية حقوق الإنسان',
    'rights-l7': 'انتهاكات حقوق الإنسان وأنواعها',
    'rights-l8': 'حقوق الإنسان والتكنولوجيا واللجوء',
    'rights-final-review': 'مراجعة الفاينل: ٥٠ سؤال محلول',
    'infection-l1': 'أساسيات مكافحة العدوى وسلسلة العدوى',
    'infection-l2': 'الاحتياطات القياسية ونظافة الأيدي',
    'infection-l3': 'احتياطات الانتقال: التلامس والرذاذ والهواء',
    'infection-l5': 'العدوى المرتبطة بالرعاية الصحية',
    'infection-l6': 'الأمان الحيوي في المختبر',
    'infection-l7': 'مقاومة المضادات الحيوية',
    'infection-l8': 'صحة العاملين والتطعيمات',
    'anatomy-l1': 'الجهاز البولي: الكلى والنيفرون',
    'anatomy-l2': 'المعدة: التركيب والجدار والخلايا',
    'anatomy-l3': 'البنكرياس: الإنزيمات وهرمونات السكر',
    'anatomy-l4': 'الكبد والأمعاء: الهضم والامتصاص',
    'anatomy-l6': 'تشريح الدماغ: أجزاؤه ووظائفه',
    'anatomy-l7': 'الجهاز الهيكلي: العظام والمفاصل',
    'anatomy-s1': 'الدورة الدموية وتشريح الأوعية',
    'anatomy-s2': 'سحب الدم من أوردة الذراع',
    'anatomy-s3': 'الأنسجة والمجهر الضوئي',
    'anatomy-s4': 'الشريان الأورطي وفروعه',
    'anatomy-q1': 'مراجعة العملي: ٥٢ سؤال محلول',
    'anatomy-q2': 'مراجعة الفاينل: ١٣٨ سؤال محلول',
    'chem-l1': 'الكربوهيدرات: أنواعها وتفاعلاتها',
    'chem-l2': 'الألكانات وقواعد التسمية',
    'chem-l3': 'المحاليل ووحدات التركيز',
    'chem-s1': 'اختبارات الكربوهيدرات العملية',
    'chem-s2': 'التعرف على المركبات العضوية المجهولة',
    'chem-s3': 'مقدمة الكيمياء التحليلية والتركيز',
    'chem-s4': 'العيارية والجزء في المليون',
    'chem-q1': 'حل أسئلة الكيمياء: ٣٤ اختياري',
    'chem-q2': 'حل ٦٧ سؤال اختياري في الكيمياء',
    'mechanics-l1': 'المسافة والسرعة والعجلة والقوة',
    'mechanics-l2': 'القوى وتحليلها ومخطط الجسم الحر',
    'mechanics-l3': 'القياس والمتجهات ومكونات القوة',
    'mechanics-l4': 'الاتزان والقوى الشائعة',
    'mechanics-l5': 'العزم والاتزان الدوراني',
    'mechanics-l6': 'الاحتكاك السكوني والشد المائل',
    'mechanics-l7': 'الحركة الدائرية والقوة المركزية',
    'mechanics-q1': 'مسائل القوى والاتزان: ١٨ مسألة',
    'mechanics-q2': 'مراجعة ميكانيكا ١: ٣٥ سؤال',
    'mechanics-q3': 'مسائل الحركة الدائرية: ٢٢ سؤال',
    'physics-l1': 'الفيزياء والقياس: الوحدات والأبعاد',
    'physics-l2-cf': 'الديناميكا الحرارية: مفاهيمها الأساسية',
    'physics-l3': 'الحرارة: مفاهيمها وتطبيقاتها',
    'physics-l4': 'العدسات وتكوين الصور والأوسيلوسكوب',
    'physics-s1': 'السعة الحرارية النوعية لتلات معادن',
    'physics-s2': 'المكافئ الميكانيكي للحرارة',
    'physics-q1': 'حل أسئلة السكاشن والسبيروميتر',
    'physics-q2': 'الدوائر والمقاومة المكافئة',
    'physics-q3': 'أسئلة الحرارة والشغل والتقوس',
    'math-l1': 'الخط المستقيم: شرح وتمارين محلولة'
  };

  /* عدد تكرار كل بادئة (الجزء قبل الشرطة) جوه المادة — لو متكررة يبقى دي اسم المادة */
  function prefixCounts(list) {
    var c = {};
    (list || []).forEach(function (x) {
      var p = arName(x).split(/\s*[—–]\s*/);
      if (p.length === 2) { var a = p[0].trim(); c[a] = (c[a] || 0) + 1; }
    });
    return c;
  }

  /* سطرين قصيرين: اسم المحاضرة + سطر تاني صغير (إنجليزي لو موجود، وإلا الموضوع) */
  function nameLines(f, pc) {
    var ar0 = arName(f);
    if (TOPIC[f.id]) {
      var mk0 = ar0.match(/(المحاضرة|السكشن|سكشن)\s*\S+$/);
      return { big: TOPIC[f.id], small: mk0 ? AR(mk0[0]) : '' };
    }

    var ar = arName(f), en = enName(f);
    var parts = ar0.split(/\s*[—–]\s*/);
    var MARK = /^(المحاضرة|محاضرة|السكشن|سكشن|سكاشن)/;
    if (parts.length === 2) {
      var a = parts[0].trim(), b = parts[1].trim();
      if (MARK.test(b)) {
        if (pc && pc[a] > 1) return { big: TOPIC[f.id] || AR(b), small: AR(b) };
        return { big: a, small: AR(b) };
      }
      if (a.length <= 22) return { big: a, small: b };
    }
    return { big: ar0, small: en || '' };
  }

  function build() {
    var s = subject();
    if (!s) return '';
    var st = store(), done = st.done || {}, opened = st.opened || {};
    var all = (window.FILES || []).filter(function (f) { return f.subject === s.id; });
    if (!all.length) return '<div class="empty-state">لسه مفيش ملفات في المادة دي.</div>';

    var groups = ['lectures', 'section', 'questions'].map(function (k) {
      return { k: k, label: LBL[k], rows: all.filter(function (f) { return f.part === k; }) };
    }).filter(function (g) { return g.rows.length; });

    var g = null, i;
    for (i = 0; i < groups.length; i++) if (groups[i].k === cur) g = groups[i];
    if (!g) { g = groups[0]; cur = g.k; }

    var rows = g.rows;
    var doneAll = all.filter(function (f) { return done[f.id]; }).length;
    var pct = all.length ? Math.round(doneAll / all.length * 100) : 0;

    var H = 116, W = 48, ISLH = 96, PAD = 4;
    var nowIdx = -1;
    for (i = 0; i < rows.length; i++) { if (!done[rows[i].id]) { nowIdx = i; break; } }

    var pts = rows.map(function (f, k) {
      var right = (k % 2 === 0);
      return { x: right ? (100 - 2 - W / 2) : (2 + W / 2), y: k * H + PAD + ISLH / 2 };
    });
    function curve(from, to) {
      var d = 'M ' + pts[from].x + ' ' + pts[from].y, k;
      for (k = from + 1; k <= to; k++) {
        var a = pts[k - 1], b = pts[k], my = (a.y + b.y) / 2;
        d += ' C ' + a.x + ' ' + my + ' ' + b.x + ' ' + my + ' ' + b.x + ' ' + b.y;
      }
      return d;
    }
    var dAll = pts.length ? curve(0, pts.length - 1) : '';
    var upTo = (nowIdx === -1 ? pts.length - 1 : nowIdx);
    var dDone = (pts.length && upTo > 0) ? curve(0, upTo) : '';

    var pc = prefixCounts(all);
    var islands = rows.map(function (f, k) {
      var isDone = !!done[f.id], isNow = (k === nowIdx);
      var stat = isDone ? 'خلصتها' : (opened[f.id] ? 'بدأتها' : 'لسه');
      var nm = nameLines(f, pc);
      var small = nm.small ? '<span class="t' + (ARX.test(nm.small) ? 'a' : 'e') + '">' + esc(nm.small) + '</span>' : '';
      return '<div class="im-row">' +
        '<a class="isle' + (isDone ? ' done' : '') + (isNow ? ' now' : '') + '"' +
        ' style="top:' + PAD + 'px;' + (k % 2 === 0 ? 'right:2%' : 'left:2%') +
        ';--c:' + s.color + ';--tint:' + tint(s.color, .12) + '"' +
        ' href="lesson.html?subject=' + encodeURIComponent(f.subject) + '&id=' + encodeURIComponent(f.id) + '">' +
        '<span class="n">' + AR(all.indexOf(f) + 1) + '</span>' +
        '<span class="tx">' +
          '<span class="t">' + esc(nm.big) + '</span>' +
          small +
          '<span class="s' + (isNow ? ' now' : '') + '">' + (isNow ? 'كمّل من هنا' : stat + ' · ' + (f.slides != null ? AR(f.slides) + ' سلايد' : (f.questions ? AR(f.questions) + ' سؤال' : 'بنك أسئلة'))) + '</span>' +
        '</span>' +
        '</a></div>';
    }).join('');

    var chips = groups.length > 1 ? '<div class="im-chips">' + groups.map(function (x) {
      return '<button class="im-chip' + (x.k === cur ? ' on' : '') + '" data-g="' + x.k + '">' +
        x.label + ' ' + AR(x.rows.length) + '</button>';
    }).join('') + '</div>' : '';

    return '<div class="islemap" style="--c:' + s.color + '">' +
      '<div class="im-head"><b>خريطة المادة</b>' +
        '<div class="im-num"><span>خلصت</span><b>' + AR(doneAll) + '</b><span>من ' + AR(all.length) + '</span></div>' +
      '</div>' +
      '<div class="im-bar"><i style="width:' + pct + '%"></i></div>' +
      chips +
      '<div class="im-canvas" style="height:' + (rows.length * H + 8) + 'px">' +
        '<svg viewBox="0 0 100 ' + (rows.length * H + 8) + '" preserveAspectRatio="none" aria-hidden="true">' +
          '<path d="' + dAll + '" fill="none" stroke="#C6BAA6" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10" vector-effect="non-scaling-stroke"/>' +
          (dDone ? '<path d="' + dDone + '" fill="none" stroke="' + s.color + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10" vector-effect="non-scaling-stroke"/>' : '') +
        '</svg>' + islands +
      '</div></div>';
  }

  /* كروت المادة (ملخصات/قاموس/كروت/مراجعة) تنزل تحت الخريطة عشان الخريطة تبقى أول حاجة */
  function moveCards(down) {
    var shead = document.getElementById('shead'), list = document.getElementById('list');
    if (!shead || !list) return;
    var cards = [].slice.call(document.querySelectorAll('.summ-link'));
    if (!cards.length) return;
    var box = document.getElementById('summAfter');
    if (down) {
      if (!box) {
        box = document.createElement('div');
        box.id = 'summAfter';
        list.insertAdjacentElement('afterend', box);
      }
      cards.forEach(function (c) { box.appendChild(c); });
    } else if (box) {
      cards.forEach(function (c) { shead.appendChild(c); });
      box.parentNode.removeChild(box);
    }
  }

  function paint() {
    var list = document.getElementById('list');
    if (!list) return;
    list.innerHTML = build();
    var chips = list.querySelectorAll('.im-chip');
    Array.prototype.forEach.call(chips, function (b) {
      b.onclick = function () { cur = b.getAttribute('data-g'); paint(); };
    });
    moveCards(true);
  }

  function mount() {
    var list = document.getElementById('list');
    if (!list) return;
    if (!list.classList.contains('mapwrap')) { moveCards(false); return; }
    if (list.querySelector('.islemap')) return;
    paint();
  }

  var PREF = 'masar.mapmode';
  function pref() { try { return localStorage.getItem(PREF); } catch (e) { return null; } }
  function setPref(v) { try { localStorage.setItem(PREF, v); } catch (e) { } }
  function mapBtn() { return document.querySelector('#tabs button[data-map]'); }
  var autoDone = false;
  function ensureDefault() {
    if (autoDone) return;
    var b = mapBtn();
    if (!b) return;
    autoDone = true;
    if (pref() === 'list') return;
    if (!b.classList.contains('on')) { b.click(); setPref('map'); }
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('#tabs button[data-map]') : null;
    if (!b) return;
    setPref(b.classList.contains('on') ? 'list' : 'map');
  }, true);

  /* الشريط السفلي يختفي مع النزول ويرجع مع الطلوع */
  function dockScroll() {
    var dock = document.querySelector('.dock');
    if (!dock) return;
    var last = window.pageYOffset, down = 0;
    window.addEventListener('scroll', function () {
      var y = window.pageYOffset, d = y - last;
      if (Math.abs(d) < 6) return;
      if (d > 0 && y > 120) { down += d; if (down > 30) dock.classList.add('dock-hide'); }
      else if (d < 0) { down = 0; dock.classList.remove('dock-hide'); }
      last = y;
    }, { passive: true });
  }

  function start() {
    var list = document.getElementById('list');
    if (!list) return;
    document.body.classList.add('s-map');
    dockScroll();
    var n = 0, iv = setInterval(function () { ensureDefault(); if (autoDone || ++n > 40) clearInterval(iv); }, 120);
    mount();
    new MutationObserver(function () { requestAnimationFrame(mount); })
      .observe(list, { childList: true, attributes: true, attributeFilter: ['class'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
