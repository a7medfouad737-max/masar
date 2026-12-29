/* ============================================================
   مسار · التخطيط الوحيد (Layout) — كبسولة علوية + درج + شريط سفلي + ستائر.
   بيتولّد مرة واحدة لكل صفحة، ومفيش أي صفحة تبني الكروم بنفسها.

   الاستخدام:
     <script src="ds/layout.js" data-title="اسم الصفحة" data-sub="سطر تحت"
             data-back="1" data-active="book" data-right="bell"></script>

   data-active: home | book | trophy | chat | user   (الشريط السفلي)
   data-back:   1  → زر رجوع بدل القايمة
   data-right:  اسم أيقونة من icons.js (افتراضي bell)
   ============================================================ */
(function () {
  var nav = window.MASAR_NAV || [];
  var ICON = window.MasarIcons || { get: function () { return ''; }, clay: function () { return ''; } };

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function here() {
    var p = location.pathname.split('/').pop();
    return p || 'index.html';
  }

  var TABS = [
    { key: 'home', href: 'index.html', name: 'الرئيسية', icon: 'home' },
    { key: 'book', href: 'catalog.html', name: 'المواد', icon: 'book' },
    { key: 'trophy', href: 'competitions.html', name: 'مسابقات', icon: 'trophy' },
    { key: 'chat', href: 'chat.html', name: 'الشات', icon: 'chat' },
    { key: 'user', href: 'account.html', name: 'حسابي', icon: 'user' }
  ];

  function build(cfg) {
    if (document.querySelector('.msr-hdr')) return;
    cfg = cfg || {};
    var file = here();
    var active = cfg.active || '';
    if (!active) {
      TABS.forEach(function (t) { if (t.href === file) active = t.key; });
    }

    /* ---------- ستائر ---------- */
    document.body.appendChild(el('div', 'msr-scrim msr-scrim--top'));
    document.body.appendChild(el('div', 'msr-scrim msr-scrim--bottom'));

    /* ---------- الكبسولة العلوية ---------- */
    var hdr = el('header', 'msr-hdr');
    hdr.setAttribute('role', 'banner');
    var left = cfg.back
      ? '<button class="msr-hdr__btn" id="msrBack" type="button" aria-label="رجوع">' + ICON.get('back', 20) + '</button>'
      : '<button class="msr-hdr__btn" id="msrMenu" type="button" aria-label="القايمة" aria-expanded="false">' + ICON.get('menu', 20) + '</button>';
    var rightIcon = cfg.right || 'bell';
    var right = rightIcon === 'home'
      ? '<a class="msr-hdr__btn" href="index.html" aria-label="الرئيسية">' + ICON.get('home', 20) + '</a>'
      : '<button class="msr-hdr__btn msr-hdr__btn--dot" type="button" aria-label="التنبيهات" onclick="location.href=\'alerts.html\'">'
        + ICON.get(rightIcon, 20) + '<i></i></button>';
    hdr.innerHTML = left
      + '<div class="msr-hdr__t"><b class="msr-hdr__title">' + (cfg.title || document.title || 'مسار') + '</b>'
      + (cfg.sub ? '<small>' + cfg.sub + '</small>' : '') + '</div>'
      + right;
    document.documentElement.appendChild(hdr);

    /* ---------- الدرج: كل صفحات الموقع من مصدر واحد ---------- */
    var veil = el('div', 'msr-veil');
    var dr = el('aside', 'msr-drawer');
    dr.id = 'msrDrawer';
    dr.setAttribute('aria-hidden', 'true');
    var body = '';
    nav.forEach(function (g) {
      body += '<div class="msr-drawer__g">' + g.group + '</div>';
      g.items.forEach(function (it) {
        body += '<a class="msr-drawer__a" href="' + it.href + '"' + (it.href === file ? ' aria-current="page"' : '') + '>' + it.title + '</a>';
      });
    });
    dr.innerHTML = '<div class="msr-drawer__head"><b>مسار</b>'
      + '<button class="msr-hdr__btn" id="msrClose" type="button" aria-label="إغلاق">' + ICON.get('close', 20) + '</button></div>' + body;
    document.documentElement.appendChild(veil);
    document.documentElement.appendChild(dr);

    /* ---------- الشريط السفلي (كلاي) ---------- */
    var dock = el('nav', 'msr-dock');
    dock.setAttribute('aria-label', 'التنقل السريع');
    TABS.forEach(function (t) {
      var on = (t.key === active) ? ' on' : '';
      var a = el('a', 'msr-dock__a' + on, ICON.clay(t.icon, 21) + '<span>' + t.name + '</span>');
      a.href = t.href;
      if (t.key === active) a.setAttribute('aria-current', 'page');
      dock.appendChild(a);
    });
    document.documentElement.appendChild(dock);

    /* ---------- فتح/قفل الدرج ---------- */
    var open = false;
    function setOpen(v) {
      open = v;
      dr.setAttribute('data-open', v ? 'true' : 'false');
      veil.setAttribute('data-open', v ? 'true' : 'false');
      dr.setAttribute('aria-hidden', v ? 'false' : 'true');
      var m = document.getElementById('msrMenu');
      if (m) m.setAttribute('aria-expanded', v ? 'true' : 'false');
      document.documentElement.style.overflow = v ? 'hidden' : '';
      if (v) { var f = dr.querySelector('a,button'); if (f) f.focus(); }
    }
    var menu = document.getElementById('msrMenu');
    if (menu) menu.addEventListener('click', function () { setOpen(!open); });
    var back = document.getElementById('msrBack');
    if (back) back.addEventListener('click', function () {
      if (history.length > 1) history.back(); else location.href = 'index.html';
    });
    document.getElementById('msrClose').addEventListener('click', function () { setOpen(false); });
    veil.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) setOpen(false); });

    /* ---------- إخفاء الكبسولة مع النزول — rAF واحد ---------- */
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
    var cfg = {
      title: me && me.getAttribute('data-title'),
      sub: me && me.getAttribute('data-sub'),
      back: !!(me && me.getAttribute('data-back')),
      active: me && me.getAttribute('data-active'),
      right: me && me.getAttribute('data-right')
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { build(cfg); });
    else build(cfg);
  }
})();
