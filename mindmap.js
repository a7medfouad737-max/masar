/* مسار — الخريطة الذهنية لكل محاضرة
   رسمة واحدة بتجمع المحاضرة كلها: المحور في النص، والفروع حواليه.
   بتتولّد من بيانات الدرس نفسها (مفيش صور)، وبتتفتح بالضغط على الشاشة كلها. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;

  function plain(s) { return String(s == null ? '' : s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
  function cut(s, n) { s = plain(s); return s.length > n ? s.slice(0, n - 1).trim() + '…' : s; }

  function model(key) {
    var L = LESSONS[key];
    if (!L || !L.blocks) return null;
    var branches = [], cur = null;
    L.blocks.forEach(function (b) {
      if (!b) return;
      if (b.t === 'h') {
        var t = cut(b.en || b.ar, 46);
        if (!t) return;
        cur = { title: t, leaves: [] };
        branches.push(cur);
        return;
      }
      if (!cur) return;
      var items = null;
      if (b.t === 'defs' || b.t === 'steps') items = b.items;
      if (!items) return;
      items.forEach(function (it) {
        if (cur.leaves.length >= 5) return;
        var txt = cut(it[0], 40);
        if (txt && cur.leaves.indexOf(txt) < 0) cur.leaves.push(txt);
      });
    });
    branches = branches.filter(function (x) { return x.leaves.length; }).slice(0, 8);
    if (branches.length < 2) return null;
    return { title: cut(L.titleAr || key, 42), branches: branches };
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function svgHTML(m) {
    var W = 1040, pad = 24, rowGap = 26;
    var rows = m.branches.map(function (b) { return 40 + b.leaves.length * 34; });
    var H = rows.reduce(function (a, b) { return a + b + rowGap; }, 0) + pad * 2;
    var y = pad + 10;
    var rootX = 760, rootW = 240, rootY = H / 2;
    var out = ['<svg class="mm-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(m.title) + '">'];
    out.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#FFFDF8"/>');
    var branchGeom = [];
    m.branches.forEach(function (b, i) {
      var bh = rows[i];
      var by = y + bh / 2;
      branchGeom.push({ y: by, h: bh, b: b });
      y += bh + rowGap;
    });
    // connectors from root to branches
    branchGeom.forEach(function (g) {
      var bx = rootX - 10;
      var midX = bx - 40;
      out.push('<path d="M' + bx + ' ' + rootY + ' C' + midX + ' ' + rootY + ' ' + (midX - 20) + ' ' + g.y + ' ' + (bx - 60) + ' ' + g.y + '" fill="none" stroke="#C9BFA9" stroke-width="3"/>');
    });
    // branches
    branchGeom.forEach(function (g, i) {
      var bx = 560, bw = 190;
      out.push('<rect x="' + bx + '" y="' + (g.y - 22) + '" width="' + bw + '" height="44" rx="14" fill="#1F6F4A"/>');
      out.push('<text x="' + (bx + bw - 12) + '" y="' + (g.y + 6) + '" text-anchor="end" font-size="17" font-weight="700" fill="#fff">' + esc(g.b.title) + '</text>');
      var ly = g.y - ((g.b.leaves.length - 1) * 34) / 2;
      g.b.leaves.forEach(function (leaf) {
        out.push('<path d="M' + (bx - 4) + ' ' + g.y + ' C' + (bx - 30) + ' ' + g.y + ' ' + (bx - 60) + ' ' + ly + ' ' + (bx - 96) + ' ' + ly + '" fill="none" stroke="#C9BFA9" stroke-width="2.5"/>');
        out.push('<rect x="250" y="' + (ly - 15) + '" width="200" height="30" rx="15" fill="#F4EEE1" stroke="#D9CFBA"/>');
        out.push('<text x="440" y="' + (ly + 5) + '" text-anchor="end" font-size="14" fill="#2A2A2A">' + esc(leaf) + '</text>');
        ly += 34;
      });
    });
    // root
    out.push('<rect x="' + rootX + '" y="' + (rootY - 46) + '" width="' + rootW + '" height="92" rx="22" fill="#F5B301" stroke="#1F1F1F" stroke-width="3"/>');
    out.push('<text x="' + (rootX + rootW - 16) + '" y="' + (rootY - 4) + '" text-anchor="end" font-size="19" font-weight="800" fill="#1F1F1F">' + esc(m.title) + '</text>');
    out.push('<text x="' + (rootX + rootW - 16) + '" y="' + (rootY + 26) + '" text-anchor="end" font-size="14" fill="#4A453F">اضغط للتكبير</text>');
    out.push('</svg>');
    return out.join('');
  }

  function openZoom(m) {
    var old = document.getElementById('mmZoom');
    if (old) old.remove();
    var wrap = document.createElement('div');
    wrap.id = 'mmZoom';
    wrap.className = 'mm-zoom';
    wrap.innerHTML = '<div class="mm-zoom-bar"><span>الخريطة الذهنية</span><button class="mm-x" type="button">إغلاق ✕</button></div><div class="mm-pan"><div class="mm-holder">' + svgHTML(m) + '</div></div>';
    document.body.appendChild(wrap);
    document.body.style.overflow = 'hidden';
    var holder = wrap.querySelector('.mm-holder');
    var pan = wrap.querySelector('.mm-pan');
    var s = 1, tx = 0, ty = 0;
    function apply() { holder.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + s + ')'; }
    function close() { wrap.remove(); document.body.style.overflow = ''; }
    wrap.querySelector('.mm-x').onclick = close;
    wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
    var pinch = null;
    pan.addEventListener('touchstart', function (e) {
      if (e.touches.length === 2) {
        pinch = { d: Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY), s: s };
      } else if (e.touches.length === 1) {
        pinch = { x: e.touches[0].clientX, y: e.touches[0].clientY, tx: tx, ty: ty, pan: true };
      }
    }, { passive: true });
    pan.addEventListener('touchmove', function (e) {
      if (!pinch) return;
      if (e.touches.length === 2 && pinch.d) {
        var d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        s = Math.min(4, Math.max(1, pinch.s * d / pinch.d));
        apply();
      } else if (pinch.pan && e.touches.length === 1) {
        tx = pinch.tx + (e.touches[0].clientX - pinch.x);
        ty = pinch.ty + (e.touches[0].clientY - pinch.y);
        apply();
      }
      e.preventDefault();
    }, { passive: false });
    pan.addEventListener('wheel', function (e) {
      s = Math.min(4, Math.max(1, s + (e.deltaY < 0 ? 0.15 : -0.15)));
      apply();
      e.preventDefault();
    }, { passive: false });
    holder.style.transformOrigin = 'center center';
    apply();
  }

  function mount(f) {
    var host = document.querySelector('.reading');
    if (!host || document.getElementById('mindmapCard')) return;
    var m = model(f.id);
    if (!m) return;
    var sec = document.createElement('section');
    sec.id = 'mindmapCard';
    sec.className = 'mm-card';
    sec.innerHTML = '<div class="mm-head"><b>الخريطة الذهنية</b><span>اضغط على الرسمة تكبر</span></div>' +
      '<button class="mm-thumb" type="button">' + svgHTML(m) + '</button>';
    host.appendChild(sec);
    sec.querySelector('.mm-thumb').onclick = function () { openZoom(m); };
  }

  document.addEventListener('masar:lesson', function (e) {
    var id = e.detail && e.detail.id;
    if (!id) return;
    var f = (typeof fileById === 'function') ? fileById(id) : null;
    if (f) mount(f);
  });
})();
