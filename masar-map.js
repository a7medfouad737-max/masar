/* مسار — خريطة الجزر لكل مادة (فوق صفحة المادة، بديل عرض الليستة) */
(function () {
  if (!document.body || document.body.dataset.page !== 'subject') return;

  var AR = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); };
  var LBL = { lectures: 'المحاضرات', section: 'السكاشن', questions: 'الأسئلة' };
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
  function isLatin(t) { return !/[\u0600-\u06FF]/.test(String(t || '')); }
  function subject() {
    var id = qs('subject'), ss = window.SUBJECTS || [];
    for (var i = 0; i < ss.length; i++) if (ss[i].id === id) return ss[i];
    return ss[0];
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

    var H = 78, W = 46, ISLH = 62, PAD = 4;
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

    var islands = rows.map(function (f, k) {
      var isDone = !!done[f.id], isNow = (k === nowIdx);
      var stat = isDone ? 'خلصتها' : (opened[f.id] ? 'بدأتها' : 'لسه');
      return '<div class="im-row">' +
        '<a class="isle' + (isDone ? ' done' : '') + (isNow ? ' now' : '') + '"' +
        ' style="top:' + PAD + 'px;' + (k % 2 === 0 ? 'right:2%' : 'left:2%') +
        ';--c:' + s.color + ';--tint:' + tint(s.color, .12) + '"' +
        ' href="lesson.html?subject=' + encodeURIComponent(f.subject) + '&id=' + encodeURIComponent(f.id) + '">' +
        '<span class="n">' + AR(all.indexOf(f) + 1) + '</span>' +
        '<span class="tx"><span class="t' + (isLatin(f.title) ? ' ltr' : '') + '">' + esc(f.title) + '</span>' +
        '<span class="s' + (isNow ? ' now' : '') + '">' + (isNow ? 'كمّل من هنا' : stat + ' · ' + AR(f.slides) + ' سلايد') + '</span></span>' +
        '</a></div>';
    }).join('');

    var chips = groups.length > 1 ? '<div class="im-chips">' + groups.map(function (x) {
      var dn = x.rows.filter(function (f) { return done[f.id]; }).length;
      return '<button class="im-chip' + (x.k === cur ? ' on' : '') + '" data-g="' + x.k + '">' +
        x.label + ' ' + AR(x.rows.length) + '</button>';
    }).join('') + '</div>' : '';

    return '<div class="islemap" style="--c:' + s.color + '">' +
      '<div class="im-head"><b>خريطة المادة</b><span>' + AR(doneAll) + ' من ' + AR(all.length) + ' خلصتها</span></div>' +
      '<div class="im-bar"><i style="width:' + pct + '%"></i></div>' +
      chips +
      '<div class="im-canvas" style="height:' + (rows.length * H + 8) + 'px">' +
        '<svg viewBox="0 0 100 ' + (rows.length * H + 8) + '" preserveAspectRatio="none" aria-hidden="true">' +
          '<path d="' + dAll + '" fill="none" stroke="#C6BAA6" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10" vector-effect="non-scaling-stroke"/>' +
          (dDone ? '<path d="' + dDone + '" fill="none" stroke="' + s.color + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10" vector-effect="non-scaling-stroke"/>' : '') +
        '</svg>' + islands +
      '</div></div>';
  }

  function paint() {
    var list = document.getElementById('list');
    if (!list) return;
    list.innerHTML = build();
    var chips = list.querySelectorAll('.im-chip');
    Array.prototype.forEach.call(chips, function (b) {
      b.onclick = function () { cur = b.getAttribute('data-g'); paint(); };
    });
  }

  function mount() {
    var list = document.getElementById('list');
    if (!list || !list.classList.contains('mapwrap')) return;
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

  function start() {
    var list = document.getElementById('list');
    if (!list) return;
    var n = 0, iv = setInterval(function () { ensureDefault(); if (autoDone || ++n > 40) clearInterval(iv); }, 120);
    mount();
    new MutationObserver(function () { requestAnimationFrame(mount); })
      .observe(list, { childList: true, attributes: true, attributeFilter: ['class'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
