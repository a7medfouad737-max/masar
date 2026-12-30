/* مسار · «نبض» — بنك الأسئلة (exam.html): مواد → محاضرات → كويز كامل من MASAR_QBANK */
(function () {

/* عبارة العدد كاملة بالعربي: ١ و٢ من غير رقم، ٣–١٠ جمع، ١١+ مفرد */
function masarCount(n, one, two, few, many, fmt) {
  fmt = fmt || function (x) { return String(x); };
  n = Math.abs(Number(n) || 0);
  var m = n % 100;
  if (n === 1) return one;
  if (n === 2) return two;
  if (m >= 3 && m <= 10) return fmt(n) + ' ' + few;
  return fmt(n) + ' ' + many;
}

  'use strict';
  if (window.MASAR_LOOK === 'paper') return;
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }


  function dock() {
    if (document.getElementById('nh-dock')) return;
    var d = document.createElement('nav');
    d.id = 'nh-dock';
    d.innerHTML = '<a href="index.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/></svg>الرئيسية</a>'
      + '<a href="catalog.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 5h7v15H4zM13 5h7v15h-7z"/></svg>المواد</a>'
      + '<button type="button" data-soon="الشات"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20 14a3 3 0 0 1-3 3H8l-4 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3Z"/></svg>الشات</button>'
      + '<button type="button" data-soon="المسابقات"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M7 4h10v4a5 5 0 0 1-10 0Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-1M7 5H5a2 2 0 0 0 0 4h1M9 17h6M12 13v4M8 21h8"/></svg>مسابقات</button>'
      + '<a href="account.html"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>حسابي</a>';
    document.documentElement.appendChild(d);
  }

  function ready() {
    if (document.querySelector('.bn-hero')) return;
    var B = window.MASAR_QBANK, F = window.FILES || (typeof FILES !== 'undefined' ? FILES : null), S = (typeof SUBJECTS !== 'undefined') ? SUBJECTS : window.SUBJECTS;
    if (!B || !F || !S) return;
    var wrap = document.querySelector('.wrap') || document.body;

    /* اخفاء الشكل القديم */
    ['chrome', 'rhead', 'rbody', 'rfoot', 'mbWrap'].forEach(function (id) {
      var e = document.getElementById(id); if (e) e.style.display = 'none';
    });
    var hdr = document.querySelector('#chrome .hdr'); if (hdr) hdr.style.display = 'none';

    var ids = Object.keys(B);
    var totalQ = 0; ids.forEach(function (k) { totalQ += B[k].length; });
    var bySub = {};
    ids.forEach(function (id) {
      var f = F.filter(function (x) { return x.id === id; })[0];
      var s = f ? f.subject : id.split('-')[0];
      (bySub[s] = bySub[s] || []).push({ id: id, f: f, n: B[id].length });
    });

    var top = document.createElement('div');
    top.className = 'bn-top';
    top.innerHTML = '<a class="bn-back" href="index.html" aria-label="رجوع">'
      + '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3B3B60" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg></a>'
      + '<span class="bn-chip">بنك الأسئلة</span><span class="bn-sp"></span>';
    wrap.insertBefore(top, wrap.firstChild);

    var hero = document.createElement('section');
    hero.className = 'bn-hero';
    hero.innerHTML = '<div class="bn-k">كل أسئلة محاضراتك في مكان واحد</div>'
      + '<div class="bn-big">' + ar(totalQ) + '<small>سؤال</small></div>'
      + '<div class="bn-sub">' + masarCount(ids.length, 'محاضرة واحدة', 'محاضرتين', 'محاضرات', 'محاضرة', ar) + ' · ' + masarCount(Object.keys(bySub).length, 'مادة واحدة', 'مادتين', 'مواد', 'مادة', ar) + '</div>';
    wrap.insertBefore(hero, top.nextSibling);

    var foot = document.createElement('div');
    foot.className = 'bn-foot';
    foot.innerHTML = '<a class="bn-timed" href="mock-exam.html">'
      + '<b>امتحان بالوقت</b><span>اختار عدد الأسئلة والمدة، والنتيجة في الآخر</span></a>'
      + '<div class="bn-tip">الأسئلة كلها من ملخصات محاضراتك — كل سؤال ليه إجابة صح واحدة وشرح.</div>';

    var chips = document.createElement('div');
    chips.className = 'bn-chips';
    var list = document.createElement('div');
    list.className = 'bn-list';
    wrap.appendChild(chips); wrap.appendChild(list); wrap.appendChild(foot);

    /* تحت الصفحة: كل المواد — الصفحة كانت بتخلص في نص شاشة ويفضل فراغ */
    var allBox = document.createElement('div');
    allBox.className = 'bn-allsubs';
    wrap.appendChild(allBox);

    var order = S.filter(function (s) { return bySub[s.id]; });
    var cur = order[0] ? order[0].id : null;

    function paintAll() {
      allBox.innerHTML = '<div class="bn-h2"><b>كل المواد</b><span>' + ar(order.length) + ' مواد · ' + ar(totalQ) + ' سؤال</span></div>'
        + '<div class="bn-grid">' + order.map(function (s) {
          var rows = bySub[s.id] || [];
          var n = rows.reduce(function (a, x) { return a + x.n; }, 0);
          return '<button type="button" class="bn-sub-card' + (s.id === cur ? ' on' : '') + '" data-s="' + s.id + '">'
            + '<span class="bn-sd" style="background:' + esc(s.color || '#2C3790') + '"></span>'
            + '<b>' + esc(s.name) + '</b>'
            + '<span class="bn-sm">' + masarCount(rows.length, 'محاضرة واحدة', 'محاضرتين', 'محاضرات', 'محاضرة', ar) + ' · ' + masarCount(n, 'سؤال واحد', 'سؤالين', 'أسئلة', 'سؤال', ar) + '</span>'
            + '</button>';
        }).join('') + '</div>';
      [].forEach.call(allBox.querySelectorAll('.bn-sub-card'), function (b) {
        b.onclick = function () {
          cur = b.getAttribute('data-s');
          paintChips(); paintList(); paintAll();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        };
      });
    }

    function paintChips() {
      chips.innerHTML = order.map(function (s) {
        var n = bySub[s.id].reduce(function (a, x) { return a + x.n; }, 0);
        return '<button class="bn-c' + (s.id === cur ? ' on' : '') + '" data-s="' + s.id + '">'
          + esc(s.name) + '<i>' + ar(n) + '</i></button>';
      }).join('');
      [].forEach.call(chips.children, function (b) {
        b.onclick = function () { cur = b.getAttribute('data-s'); paintChips(); paintList(); paintAll(); };
      });
    }

    function paintList() {
      var rows = bySub[cur] || [];
      list.innerHTML = rows.map(function (r, i) {
        var t = r.f ? r.f.title : r.id;
        return '<button class="bn-row" data-id="' + esc(r.id) + '">'
          + '<span class="bn-n">' + ar(i + 1) + '</span>'
          + '<span class="bn-t">' + esc(t) + '<small>' + ar(r.n) + ' سؤال</small></span>'
          + '<span class="bn-go"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9A9AB4" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg></span>'
          + '</button>';
      }).join('');
      [].forEach.call(list.children, function (b) {
        b.onclick = function () { run(b.getAttribute('data-id')); };
      });
    }

    /* ---------- الكويز ---------- */
    function run(id) {
      var qs = (B[id] || []).slice();
      var f = F.filter(function (x) { return x.id === id; })[0] || {};
      var s = S.filter(function (x) { return x.id === f.subject; })[0] || { name: '' };
      var i = 0, score = 0, locked = false;

      top.querySelector('.bn-chip').textContent = s.name || 'بنك الأسئلة';
      chips.style.display = 'none'; list.style.display = 'none'; hero.style.display = 'none'; foot.style.display = 'none';
      var host = document.getElementById('bnRun');
      if (!host) { host = document.createElement('div'); host.id = 'bnRun'; wrap.appendChild(host); }
      host.style.display = '';

      function back() {
        host.style.display = 'none'; host.innerHTML = '';
        chips.style.display = ''; list.style.display = ''; hero.style.display = ''; foot.style.display = '';
        top.querySelector('.bn-chip').textContent = 'بنك الأسئلة';
      }
      function paint() {
        if (i >= qs.length) return done();
        var q = qs[i];
        host.innerHTML = '<div class="bn-run">'
          + '<div class="bn-run-top"><button class="bn-x" type="button">×</button>'
          + '<span class="bn-cnt"><bdi dir="ltr">' + ar(i + 1) + ' / ' + ar(qs.length) + '</bdi></span>'
          + '<span class="bn-sc">النتيجة ' + ar(score) + '</span></div>'
          + '<div class="bn-bar"><i style="width:' + Math.round(i / qs.length * 100) + '%"></i></div>'
          + '<div class="bn-card"><div class="bn-sub2">' + esc(f.title || '') + '</div>'
          + '<h2><bdi dir="ltr">' + esc(q.q) + '</bdi></h2>'
          + (q.qAr ? '<p class="bn-ar"><bdi dir="rtl">' + esc(q.qAr) + '</bdi></p>' : '')
          + '<div class="bn-opts">' + q.opts.map(function (o, k) {
              return '<button class="bn-opt" data-k="' + k + '" type="button">'
                + '<span class="bn-l">' + AR[k] + '</span>'
                + '<span class="bn-ot"><bdi dir="ltr">' + esc(o) + '</bdi>'
                + (q.optAr && q.optAr[k] ? '<i><bdi dir="rtl">' + esc(q.optAr[k]) + '</bdi></i>' : '')
                + '</span></button>';
            }).join('') + '</div><div class="bn-fb" id="bnFb"></div></div>';
        locked = false;
        [].forEach.call(host.querySelectorAll('.bn-opt'), function (b) {
          b.onclick = function () { pick(+b.getAttribute('data-k')); };
        });
        host.querySelector('.bn-x').onclick = back;
      }
      function pick(k) {
        if (locked) return; locked = true;
        var q = qs[i], ok = k === q.a;
        if (ok) score++;
        [].forEach.call(host.querySelectorAll('.bn-opt'), function (b) {
          var n = +b.getAttribute('data-k');
          if (n === q.a) b.classList.add('ok');
          else if (n === k) b.classList.add('no');
          b.disabled = true;
        });
        var fb = document.getElementById('bnFb');
        fb.innerHTML = '<div class="bn-msg ' + (ok ? 'ok' : 'no') + '">'
          + (ok ? 'صح ✓' : 'غلط — الصح: ' + '<bdi dir="ltr">' + esc(q.opts[q.a]) + '</bdi>')
          + (q.why ? '<span><bdi dir="rtl">' + esc(q.why) + '</bdi></span>' : '')
          + '</div><button class="bn-next" type="button">' + (i + 1 >= qs.length ? 'شوف النتيجة' : 'السؤال اللي بعده') + '</button>';
        fb.querySelector('.bn-next').onclick = function () { i++; paint(); };
      }
      function done() {
        var pct = Math.round(score / qs.length * 100);
        host.innerHTML = '<div class="bn-res"><div class="bn-res-k">' + esc(f.title || '') + '</div>'
          + '<div class="bn-ring" style="--p:' + pct + '"><b>' + ar(score) + '</b><small>من ' + ar(qs.length) + '</small></div>'
          + '<p class="bn-res-t">' + (pct >= 80 ? 'ممتاز — الملف ده معاك.' : pct >= 50 ? 'كويس، بس فيه حاجات ترجع لها.' : 'راجع المحاضرة وبعدين جرّب تاني.') + '</p>'
          + '<button class="bn-again" type="button">جرّب تاني</button>'
          + '<button class="bn-back2" type="button">ارجع للبنك</button></div>';
        host.querySelector('.bn-again').onclick = function () { i = 0; score = 0; paint(); };
        host.querySelector('.bn-back2').onclick = back;
      }
      paint();
    }

    paintChips(); paintList(); paintAll();
    dock();
    var od = document.getElementById('dock'); if (od) od.style.display = 'none';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(ready, 60); });
  else setTimeout(ready, 60);
})();
