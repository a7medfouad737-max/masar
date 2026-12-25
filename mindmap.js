/* مسار — الخريطة الذهنية لكل محاضرة
   محور في النص، وتحته الفروع الكبيرة، وكل فرع بيتفتح ويورّي نقاطه.
   مبنية HTML عادي (مش SVG) عشان تتقرا صح على شاشة ٣٦٠ والنص العربي يتلف لوحده. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;

  var COLORS = ['#1F6F4A', '#B07400', '#23235B', '#8A3B1F', '#2F6E7A', '#6B4E9E'];

  function plain(s) { return String(s == null ? '' : s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
  function cut(s, n) { s = plain(s); return s.length > n ? s.slice(0, n - 1).trim() + '…' : s; }
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }

  function model(key) {
    var L = LESSONS[key];
    if (!L || !L.blocks) return null;
    var branches = [], cur = null;
    L.blocks.forEach(function (b) {
      if (!b) return;
      if (b.t === 'h') {
        var t = cut(b.en || b.ar, 110);
        if (!t) return;
        if (/^(ملخص|الملخص|الخلاصة|خلاصة|مراجعة)/.test(t)) { cur = null; return; }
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
        var txt = cut(it[0], 150);
        if (txt && cur.leaves.indexOf(txt) < 0) cur.leaves.push(txt);
      });
    });
    branches = branches.filter(function (x) { return x.leaves.length; }).slice(0, 6);
    if (branches.length < 2) return null;
    return { title: cut(L.titleAr || key, 90), branches: branches };
  }

  /* يبني الخريطة كعناصر DOM حقيقية — النص بيتلف لوحده، مفيش قص ولا مقاسات ثابتة */
  function build(m, openAll) {
    var root = document.createElement('div');
    root.className = 'mm2';

    var head = document.createElement('div');
    head.className = 'mm2-root';
    head.textContent = m.title;
    root.appendChild(head);

    var list = document.createElement('div');
    list.className = 'mm2-list';

    m.branches.forEach(function (b, i) {
      var item = document.createElement('div');
      item.className = 'mm2-b' + (openAll ? ' on' : '');
      item.style.setProperty('--c', COLORS[i % COLORS.length]);

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mm2-t';
      btn.setAttribute('aria-expanded', openAll ? 'true' : 'false');

      var num = document.createElement('span');
      num.className = 'mm2-n';
      num.textContent = ar(i + 1);

      var title = document.createElement('span');
      title.className = 'mm2-x';
      title.textContent = b.title;

      var chev = document.createElement('span');
      chev.className = 'mm2-ch';
      chev.textContent = openAll ? '−' : '+';

      btn.appendChild(num);
      btn.appendChild(title);
      btn.appendChild(chev);

      var ul = document.createElement('ul');
      ul.className = 'mm2-lv';
      b.leaves.forEach(function (leaf) {
        var li = document.createElement('li');
        li.textContent = leaf;
        ul.appendChild(li);
      });

      btn.addEventListener('click', function () {
        var open = item.classList.toggle('on');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        chev.textContent = open ? '−' : '+';
      });

      item.appendChild(btn);
      item.appendChild(ul);
      list.appendChild(item);
    });

    root.appendChild(list);
    return root;
  }

  function pageURL(id) { return 'mindmap.html?id=' + encodeURIComponent(id); }

  /* كارت جوّه صفحة الدرس */
  function mount(id) {
    var host = document.querySelector('.reading');
    if (!host || document.getElementById('mindmapCard')) return;
    var m = model(id);
    if (!m) return;
    var sec = document.createElement('section');
    sec.id = 'mindmapCard';
    sec.className = 'mm-card';
    var h = document.createElement('div');
    h.className = 'mm-head';
    h.innerHTML = '<b>الخريطة الذهنية</b><span>اضغط على أي فرع يتفتح</span>';
    sec.appendChild(h);
    sec.appendChild(build(m, false));
    var link = document.createElement('a');
    link.className = 'mm-open';
    link.href = pageURL(id);
    link.textContent = 'افتح الخريطة في صفحة كاملة';
    sec.appendChild(link);
    host.appendChild(sec);
  }

  /* الصفحة الكاملة */
  function renderPage() {
    var box = document.getElementById('mmHost');
    if (!box) return;
    var id = (location.search.match(/[?&]id=([^&]+)/) || [])[1];
    id = id ? decodeURIComponent(id) : '';
    var m = model(id);
    if (!m) { box.innerHTML = '<p style="padding:20px;font-size:15px">مفيش خريطة ذهنية للدرس ده.</p>'; return; }
    box.appendChild(build(m, false));
    var all = document.getElementById('mmAll');
    if (all) {
      all.addEventListener('click', function () {
        var items = box.querySelectorAll('.mm2-b');
        var anyClosed = false;
        for (var i = 0; i < items.length; i++) if (!items[i].classList.contains('on')) anyClosed = true;
        for (var j = 0; j < items.length; j++) {
          items[j].classList.toggle('on', anyClosed);
          var b = items[j].querySelector('.mm2-t');
          var c = items[j].querySelector('.mm2-ch');
          if (b) b.setAttribute('aria-expanded', anyClosed ? 'true' : 'false');
          if (c) c.textContent = anyClosed ? '−' : '+';
        }
        all.textContent = anyClosed ? 'اقفل الكل' : 'افتح الكل';
      });
    }
  }

  if (document.getElementById('mmHost')) renderPage();
  else document.addEventListener('masar:lesson', function (e) {
    var id = e.detail && e.detail.id;
    if (id) mount(id);
  });
})();
