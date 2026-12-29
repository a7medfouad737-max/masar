/* ============================================================
   مسار · التخطيط الوحيد (Layout) — بيبني الهيدر والدرج والشريط السفلي
   والستائر مرة واحدة لكل صفحة. مفيش أي صفحة تبني الكروم بنفسها.
   الاستخدام في أي صفحة:
     <script src="ds/layout.js" data-title="اسم الصفحة" data-page="lesson"></script>
   ============================================================ */
(function () {
  var nav = window.MASAR_NAV || [];
  var ICON = window.MasarIcons;

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function currentFile() {
    var p = location.pathname.split('/').pop();
    return p || 'index.html';
  }

  function build(cfg) {
    if (document.querySelector('.msr-hdr')) return;
    cfg = cfg || {};
    var here = currentFile();

    /* ستائر التدرّج */
    document.body.appendChild(el('div', 'msr-scrim msr-scrim--top'));
    document.body.appendChild(el('div', 'msr-scrim msr-scrim--bottom'));

    /* الهيدر */
    var hdr = el('header', 'msr-hdr');
    hdr.setAttribute('role', 'banner');
    hdr.innerHTML =
      '<button class="msr-hdr__btn" id="msrMenu" type="button" aria-label="القايمة" aria-expanded="false">' + ICON.get('menu', 20) + '</button>' +
      '<h1 class="msr-hdr__title">' + (cfg.title || document.title || 'مسار') + '</h1>' +
      '<a class="msr-hdr__btn" href="index.html" aria-label="الرئيسية">' + ICON.get('home', 20) + '</a>';
    document.documentElement.appendChild(hdr);

    /* الدرج — كل صفحات الموقع من مصدر واحد */
    var veil = el('div', 'msr-veil');
    var dr = el('aside', 'msr-drawer');
    dr.id = 'msrDrawer';
    dr.setAttribute('aria-hidden', 'true');
    var body = '';
    nav.forEach(function (g) {
      body += '<div class="msr-drawer__g">' + g.group + '</div>';
      g.items.forEach(function (it) {
        body += '<a class="msr-drawer__a" href="' + it.href + '"' + (it.href === here ? ' aria-current="page"' : '') + '>' + it.title + '</a>';
      });
    });
    dr.innerHTML = '<div class="msr-drawer__head"><b>مسار</b>'
      + '<button class="msr-hdr__btn" id="msrClose" type="button" aria-label="إغلاق">' + ICON.get('close', 20) + '</button></div>' + body;
    document.documentElement.appendChild(veil);
    document.documentElement.appendChild(dr);

    /* الشريط السفلي */
    var dock = el('nav', 'msr-dock');
    dock.setAttribute('aria-label', 'التنقل السريع');
    var tabs = [
      { href: 'index.html', name: 'الرئيسية', icon: 'home' },
      { href: 'catalog.html', name: 'المواد', icon: 'book' },
      { href: 'progress.html', name: 'النشاط', icon: 'chart' },
      { href: 'competitions.html', name: 'مسابقات', icon: 'cup' },
      { href: 'account.html', name: 'حسابي', icon: 'user' }
    ];
    tabs.forEach(function (t) {
      var a = el('a', 'msr-dock__a', ICON.get(t.icon, 22) + '<span>' + t.name + '</span>');
      a.href = t.href;
      if (t.href === here) a.setAttribute('aria-current', 'page');
      dock.appendChild(a);
    });
    document.documentElement.appendChild(dock);

    /* فتح/قفل الدرج */
    var open = false;
    function setOpen(v) {
      open = v;
      dr.setAttribute('data-open', v ? 'true' : 'false');
      veil.setAttribute('data-open', v ? 'true' : 'false');
      dr.setAttribute('aria-hidden', v ? 'false' : 'true');
      document.getElementById('msrMenu').setAttribute('aria-expanded', v ? 'true' : 'false');
      document.documentElement.style.overflow = v ? 'hidden' : '';
      if (v) { var f = dr.querySelector('a,button'); if (f) f.focus(); }
    }
    document.getElementById('msrMenu').addEventListener('click', function () { setOpen(!open); });
    document.getElementById('msrClose').addEventListener('click', function () { setOpen(false); });
    veil.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) setOpen(false); });

    /* إخفاء الهيدر مع النزول وإرجاعه مع الطلوع — rAF واحد، مفيش قراءة layout */
    var lastY = window.scrollY || 0, prevY = lastY, hidden = false, ticking = false;
    window.addEventListener('scroll', function () {
      lastY = window.scrollY || 0;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var dy = lastY - prevY, next = hidden;
        if (lastY <= 24) next = false;
        else if (dy > 6) next = true;
        else if (dy < -6) next = false;
        prevY = lastY;
        if (next !== hidden) { hidden = next; hdr.setAttribute('data-hidden', hidden ? 'true' : 'false'); }
      });
    }, { passive: true });
  }

  window.MasarLayout = { mount: build };
  var me = document.currentScript;
  if (!me || me.getAttribute('data-auto') !== 'false') {
    var cfg = { title: me && me.getAttribute('data-title') };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { build(cfg); });
    else build(cfg);
  }
})();
