/* مسار — ميزة «خرايط تفاعلية»: خريطة SVG بعقد بتتضغط، تحريك وتكبير باللمس */
(function () {
  'use strict';
  var head = document.getElementById('mxhead'), body = document.getElementById('mxbody'), sheet = document.getElementById('mxSheet');
  if (!head || !body || !sheet) return;

  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function plain(s) { var d = document.createElement('div'); d.innerHTML = String(s == null ? '' : s); return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  function cut(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  (function () {
    var kill = function () { var f = document.querySelector('.ask-fab'); if (f) f.style.setProperty('display', 'none', 'important'); };
    kill(); document.addEventListener('DOMContentLoaded', kill);
    setTimeout(kill, 600); setTimeout(kill, 1800); setTimeout(kill, 3500);
  })();

  var FILES = window.FILES || [], SUBJ = window.SUBJECTS || [], MM = window.MASAR_MM || {}, LES = window.LESSONS || {};
  function fileOf(id) { return FILES.filter(function (f) { return f.id === id; })[0] || null; }
  function subjName(id) { var s = SUBJ.filter(function (x) { return x.id === id; })[0]; return s ? s.name : ''; }
  function hasMap(id) { return !!(MM[id] && MM[id].branches && MM[id].branches.length); }

  var mapIds = Object.keys(MM).filter(function (id) { return hasMap(id) && fileOf(id); });
  var subjects = [];
  mapIds.forEach(function (id) {
    var f = fileOf(id);
    if (subjects.indexOf(f.subject) < 0) subjects.push(f.subject);
  });

  var curSub = subjects[0] || '';
  var curId = mapIds.filter(function (id) { return fileOf(id).subject === curSub; })[0] || '';

  /* --- حالة العرض --- */
  var tx = 0, ty = 0, sc = 1;

  function lessonsOf(sub) { return mapIds.filter(function (id) { return fileOf(id).subject === sub; }); }

  function paintHead() {
    head.innerHTML = '<div class="mx-head">'
      + '<a class="mx-back" href="index.html">→ الرئيسية</a>'
      + '<h1 class="mx-h1">الخريطة التفاعلية</h1>'
      + '<p class="mx-sub">نفس الخرايط الذهنية بشكل تفاعلي: دوس على أي فرع تشوف شرحه. <a href="mind-map.html">شوفها قائمة</a>.</p>'
      + '<div class="mx-chips" id="mxChips">' + subjects.map(function (s) {
        return '<button class="mx-chip' + (s === curSub ? ' on' : '') + '" data-s="' + esc(s) + '">' + esc(subjName(s)) + '</button>';
      }).join('') + '</div>'
      + '<div class="mx-pick"><select id="mxSel">' + lessonsOf(curSub).map(function (id) {
        var f = fileOf(id);
        return '<option value="' + id + '"' + (id === curId ? ' selected' : '') + '>' + esc(f.title) + '</option>';
      }).join('') + '</select></div>'
      + '</div>';

    document.getElementById('mxChips').querySelectorAll('.mx-chip').forEach(function (b) {
      b.onclick = function () {
        curSub = b.getAttribute('data-s');
        curId = lessonsOf(curSub)[0] || '';
        tx = 0; ty = 0; sc = 1;
        paintHead(); paintMap();
      };
    });
    var sel = document.getElementById('mxSel');
    if (sel) sel.onchange = function () { curId = this.value; tx = 0; ty = 0; sc = 1; paintMap(); };
  }

  function paintMap() {
    var M = MM[curId];
    var f = fileOf(curId);
    if (!M || !f) { body.innerHTML = '<div class="mx-empty">مفيش خريطة للمحاضرة دي.</div>'; return; }

    var branches = M.branches;
    var n = branches.length;
    var R = Math.max(150, 96 + n * 16);
    var box = (R + 120) * 2;

    var nodes = branches.map(function (b, i) {
      var a = (-Math.PI / 2) + (i * 2 * Math.PI / n);
      var x = Math.cos(a) * R, y = Math.sin(a) * R;
      return { b: b, i: i, x: x, y: y };
    });

    var links = nodes.map(function (nd) {
      var mx = nd.x / 2, my = nd.y / 2;
      return '<path d="M0 0 Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + nd.x.toFixed(1) + ' ' + nd.y.toFixed(1) + '" fill="none" stroke="#D9D3F7" stroke-width="2"/>';
    }).join('');

    var chips = nodes.map(function (nd) {
      var w = 132, h = 46;
      var x = nd.x - w / 2, y = nd.y - h / 2;
      return '<g class="mx-node" data-i="' + nd.i + '" style="cursor:pointer">'
        + '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" stroke="#E4DFF9" stroke-width="1.4"/>'
        + '<text x="' + nd.x.toFixed(1) + '" y="' + (nd.y + 5).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1B1B33" font-family="inherit">' + esc(cut(plain(nd.b.title), 16)) + '</text>'
        + '<text x="' + nd.x.toFixed(1) + '" y="' + (nd.y + 21).toFixed(1) + '" text-anchor="middle" font-size="9.5" fill="#8C8CA8" font-family="inherit">' + (nd.b.items || []).length + ' نقطة</text>'
        + '</g>';
    }).join('');

    var centerLabel = cut(plain(f.title), 22);

    body.innerHTML = '<div class="mx-stage" id="mxStage">'
      + '<svg viewBox="' + (-box / 2) + ' ' + (-box / 2) + ' ' + box + ' ' + box + '" id="mxSvg">'
      + '<g id="mxG">' + links
      + '<g><circle r="56" cx="0" cy="0" fill="#23235B"/><text x="0" y="-4" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="inherit">' + esc(cut(subjName(f.subject), 14)) + '</text>'
      + '<text x="0" y="16" text-anchor="middle" font-size="9.5" fill="#CFC7FF" font-family="inherit">' + n + ' فرع</text></g>'
      + chips + '</g></svg>'
      + '<div class="mx-zoom"><button id="mxIn">+</button><button id="mxOut">−</button><button id="mxFit">⟲</button></div>'
      + '<div class="mx-hint">' + esc(centerLabel) + '</div>'
      + '</div>';

    applyT();

    document.getElementById('mxIn').onclick = function () { sc = Math.min(2.4, sc + 0.2); applyT(); };
    document.getElementById('mxOut').onclick = function () { sc = Math.max(0.6, sc - 0.2); applyT(); };
    document.getElementById('mxFit').onclick = function () { tx = 0; ty = 0; sc = 1; applyT(); };

    document.getElementById('mxSvg').querySelectorAll('.mx-node').forEach(function (g) {
      g.onclick = function (ev) {
        ev.stopPropagation();
        openSheet(parseInt(g.getAttribute('data-i'), 10));
      };
    });

    enableGestures();
  }

  function applyT() {
    var g = document.getElementById('mxG');
    if (g) g.setAttribute('transform', 'translate(' + tx.toFixed(1) + ' ' + ty.toFixed(1) + ') scale(' + sc.toFixed(2) + ')');
  }

  function enableGestures() {
    var st = document.getElementById('mxStage');
    if (!st) return;
    var drag = null, pinch = null;

    st.addEventListener('pointerdown', function (e) {
      if (e.target.closest && e.target.closest('.mx-zoom')) return;
      drag = { x: e.clientX, y: e.clientY, tx: tx, ty: ty };
      st.setPointerCapture && st.setPointerCapture(e.pointerId);
    });
    st.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var k = 300 / st.clientWidth;
      tx = drag.tx + (e.clientX - drag.x) * k;
      ty = drag.ty + (e.clientY - drag.y) * k;
      applyT();
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      st.addEventListener(ev, function () { drag = null; });
    });

    st.addEventListener('touchstart', function (e) {
      if (e.touches.length === 2) {
        drag = null;
        var dx = e.touches[0].clientX - e.touches[1].clientX, dy = e.touches[0].clientY - e.touches[1].clientY;
        pinch = { d: Math.sqrt(dx * dx + dy * dy), sc: sc };
      }
    }, { passive: true });
    st.addEventListener('touchmove', function (e) {
      if (e.touches.length === 2 && pinch) {
        var dx = e.touches[0].clientX - e.touches[1].clientX, dy = e.touches[0].clientY - e.touches[1].clientY;
        var d = Math.sqrt(dx * dx + dy * dy);
        sc = Math.max(0.6, Math.min(2.4, pinch.sc * (d / (pinch.d || 1))));
        applyT();
      }
    }, { passive: true });
    st.addEventListener('touchend', function (e) {
      if (!e.touches || e.touches.length < 2) pinch = null;
    }, { passive: true });
  }

  /* الشيت بيتموضع بالقياس، لأن body عليه transform من أنيميشن الصفحة
     فبقى هو الـ containing block للعناصر الثابتة، وbottom الثابت بيطلع برة الشاشة.
     بنقيس والعنصر لسه مخفي وبدون transform عشان الانتقال ميأثرش على القياس. */
  function placeSheet() {
    var s = document.getElementById('mxSheet');
    if (!s) return;
    var gap = 104;
    var pt = s.style.transition, pf = s.style.transform;
    s.style.transition = 'none';
    s.style.transform = 'none';
    s.style.maxHeight = Math.max(200, Math.min(480, window.innerHeight - gap - 40)) + 'px';
    s.style.bottom = gap + 'px';
    var r = s.getBoundingClientRect();
    var diff = r.bottom - (window.innerHeight - gap);
    if (Math.abs(diff) > 1) {
      var cur = parseFloat(getComputedStyle(s).bottom) || gap;
      s.style.bottom = (cur + diff) + 'px';
    }
    s.style.transition = pt;
    s.style.transform = pf;
  }
  window.addEventListener('resize', function () { if (sheet.classList.contains('on')) placeSheet(); });
  window.addEventListener('scroll', function () { if (sheet.classList.contains('on')) placeSheet(); }, { passive: true });

  function openSheet(i) {
    var M = MM[curId], f = fileOf(curId);
    var b = M.branches[i];
    if (!b) return;
    var items = (b.items || []).map(function (t) { return '<li>' + esc(plain(t)) + '</li>'; }).join('');
    sheet.innerHTML = '<h3>' + esc(plain(b.title)) + '</h3>'
      + '<p class="mx-src">' + esc(f.title) + ' · ' + esc(subjName(f.subject)) + ' · ' + (b.items || []).length + ' نقطة</p>'
      + '<ul>' + (items || '<li>مفيش نقط في الفرع ده.</li>') + '</ul>'
      + '<div class="mx-act"><a href="lesson.html?subject=' + f.subject + '&id=' + f.id + '">افتح الدرس</a><button id="mxClose">اقفل</button></div>';
    placeSheet();
    sheet.classList.add('on');
    document.getElementById('mxClose').onclick = function () { sheet.classList.remove('on'); };
  }

  paintHead();
  paintMap();
})();
