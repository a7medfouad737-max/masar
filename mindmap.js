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
        var txt = cut(it[0], 34);
        if (txt && cur.leaves.indexOf(txt) < 0) cur.leaves.push(txt);
      });
    });
    branches = branches.filter(function (x) { return x.leaves.length; }).slice(0, 8);
    if (branches.length < 2) return null;
    return { title: cut(L.titleAr || key, 42), branches: branches };
  }


  /* نسخة الموبايل: شجرة رأسية — المحور فوق، والفروع تحته، وكل فرع تحته أوراقه */
  function svgHTMLV(m) {
    var W = 700, padX = 16, top = 12, gap = 12;
    var y = top, parts = [];
    var rootH = 64;
    parts.push('<rect x="' + (W / 2 - 200) + '" y="' + y + '" width="400" height="' + rootH + '" rx="18" fill="#F5B301" stroke="#1F1F1F" stroke-width="3"/>');
    parts.push('<text x="' + (W / 2) + '" y="' + (y + 40) + '" text-anchor="middle" font-size="26" font-weight="800" fill="#1F1F1F">' + esc(m.title) + '</text>');
    y += rootH + gap;
    m.branches.forEach(function (b) {
      var bh = 46;
      parts.push('<path d="M' + (W / 2) + ' ' + (y - gap) + ' L' + (W / 2) + ' ' + (y - 2) + '" stroke="#C9BFA9" stroke-width="3"/>');
      parts.push('<rect x="' + padX + '" y="' + y + '" width="' + (W - padX * 2) + '" height="' + bh + '" rx="14" fill="#1F6F4A"/>');
      parts.push('<text x="' + (W - padX - 14) + '" y="' + (y + 31) + '" text-anchor="end" font-size="24" font-weight="700" fill="#fff">' + esc(b.title) + '</text>');
      y += bh + 10;
      b.leaves.forEach(function (leaf) {
        parts.push('<rect x="' + (padX + 14) + '" y="' + y + '" width="' + (W - padX * 2 - 28) + '" height="44" rx="12" fill="#F4EEE1" stroke="#D9CFBA"/>');
        parts.push('<text x="' + (W - padX - 26) + '" y="' + (y + 29) + '" text-anchor="end" font-size="21" fill="#2A2A2A">' + esc(leaf) + '</text>');
        y += 44 + 8;
      });
      y += gap;
    });
    var H = y + 8;
    return '<svg class="mm-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMin meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(m.title) + '">' +
      '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#FFFDF8"/>' + parts.join('') + '</svg>';
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function svgHTML(m) {
    if (window.innerWidth < 620) return svgHTMLV(m);
    var W = 980, pad = 22, rowGap = 22;
    var rows = m.branches.map(function (b) { return 46 + b.leaves.length * 40; });
    var H = rows.reduce(function (a, b) { return a + b + rowGap; }, 0) + pad * 2;
    var y = pad + 10;
    var rootX = 700, rootW = 230, rootY = H / 2;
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
      var bx = 470, bw = 210;
      out.push('<rect x="' + bx + '" y="' + (g.y - 22) + '" width="' + bw + '" height="44" rx="14" fill="#1F6F4A"/>');
      out.push('<text x="' + (bx + bw - 12) + '" y="' + (g.y + 6) + '" text-anchor="end" font-size="21" font-weight="700" fill="#fff">' + esc(g.b.title) + '</text>');
      var ly = g.y - ((g.b.leaves.length - 1) * 40) / 2;
      g.b.leaves.forEach(function (leaf) {
        out.push('<path d="M' + (bx - 4) + ' ' + g.y + ' C' + (bx - 26) + ' ' + g.y + ' ' + (bx - 50) + ' ' + ly + ' ' + (bx - 78) + ' ' + ly + '" fill="none" stroke="#C9BFA9" stroke-width="2.5"/>');
        out.push('<rect x="150" y="' + (ly - 18) + '" width="240" height="36" rx="18" fill="#F4EEE1" stroke="#D9CFBA"/>');
        out.push('<text x="378" y="' + (ly + 6) + '" text-anchor="end" font-size="17" fill="#2A2A2A">' + esc(leaf) + '</text>');
        ly += 40;
      });
    });
    // root
    out.push('<rect x="' + rootX + '" y="' + (rootY - 46) + '" width="' + rootW + '" height="92" rx="22" fill="#F5B301" stroke="#1F1F1F" stroke-width="3"/>');
    out.push('<text x="' + (rootX + rootW - 16) + '" y="' + (rootY - 4) + '" text-anchor="end" font-size="23" font-weight="800" fill="#1F1F1F">' + esc(m.title) + '</text>');
    out.push('<text x="' + (rootX + rootW - 16) + '" y="' + (rootY + 26) + '" text-anchor="end" font-size="15" fill="#4A453F">اضغط للتكبير</text>');
    out.push('</svg>');
    return out.join('');
  }

  function pageURL(id) { return 'mindmap.html?id=' + encodeURIComponent(id); }

  function mount(id) {
    var host = document.querySelector('.reading');
    if (!host || document.getElementById('mindmapCard')) return;
    var m = model(id);
    if (!m) return;
    var sec = document.createElement('section');
    sec.id = 'mindmapCard';
    sec.className = 'mm-card';
    sec.innerHTML = '<div class="mm-head"><b>الخريطة الذهنية</b><span>اضغط على الرسمة تكبر</span></div>' +
      '<a class="mm-thumb" href="' + pageURL(id) + '">' + svgHTML(m) + '</a>';
    host.appendChild(sec);
  }

  function renderPage() {
    var box = document.getElementById('mmHost');
    if (!box) return;
    var id = (location.search.match(/[?&]id=([^&]+)/) || [])[1];
    id = id ? decodeURIComponent(id) : '';
    var m = model(id);
    if (!m) { box.innerHTML = '<p style="padding:20px;font-size:15px">مفيش خريطة ذهنية للدرس ده.</p>'; return; }
    box.innerHTML = svgHTML(m);
    var svg = box.querySelector('svg');
    var w = (window.innerWidth < 620) ? Math.max(320, window.innerWidth - 28) : 980;
    svg.style.width = w + 'px';
    svg.style.height = 'auto';
    var btns = document.querySelectorAll('.mm-z');
    for (var i = 0; i < btns.length; i++) {
      btns[i].onclick = function () {
        w = Math.max(380, Math.min(2400, w + (this.getAttribute('data-d') === '1' ? 240 : -240)));
        svg.style.width = w + 'px';
      };
    }
  }

  if (document.getElementById('mmHost')) renderPage();
  else document.addEventListener('masar:lesson', function (e) {
    var id = e.detail && e.detail.id;
    if (id) mount(id);
  });
})();
