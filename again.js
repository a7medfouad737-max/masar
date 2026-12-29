/* مسار — ميزة «اشرحها تاني»: نفس الشرح، كل مرة أبسط */
(function () {
  'use strict';
  var head = document.getElementById('aghead'), body = document.getElementById('agbody');
  if (!head || !body) return;

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function plain(s) { var d = document.createElement('div'); d.innerHTML = String(s == null ? '' : s); return (d.textContent || '').replace(/\s+/g, ' ').trim(); }

  var FILES = window.FILES || [], LES = window.LESSONS || {}, SUBJ = window.SUBJECTS || [];
  function subjName(id) { var s = SUBJ.filter(function (x) { return x.id === id; })[0]; return s ? s.name : ''; }
  function fileOf(id) { return FILES.filter(function (f) { return f.id === id; })[0] || null; }

  /* نجمع العربي بس، بلوك بلوك، عشان كل نقطة تبقى جملة كاملة من الدرس */
  function walk(v, out) {
    if (v == null) return;
    if (typeof v === 'string') { var t = plain(v); if (t) out.push(t); return; }
    if (typeof v === 'number') return;
    if (Array.isArray(v)) {
      v.forEach(function (x) {
        if (Array.isArray(x) && x.length >= 2 && typeof x[0] === 'string' && typeof x[1] === 'string') {
          var t = plain(x[1]); if (t) out.push(t); return;
        }
        walk(x, out);
      });
      return;
    }
    if (typeof v === 'object') {
      Object.keys(v).forEach(function (k) {
        if (k === 't' || k === 'k' || k === 'en') return;
        if (k === 'ar') { var t = plain(v[k]); if (t) out.push(t); return; }
        walk(v[k], out);
      });
    }
  }

  function pointsOf(id) {
    var L = LES[id]; if (!L) return [];
    var out = [];
    (L.blocks || []).forEach(function (b) {
      var a = []; walk(b, a);
      a.forEach(function (t) { if (t.length > 25) out.push(t); });
    });
    return out;
  }

  var QS = (window.location.search || '').replace(/^\?/, '');
  function qp(k) { var m = QS.match(new RegExp('[?&]' + k + '=([^&]*)')); return m ? decodeURIComponent(m[1]) : ''; }

  var ids = Object.keys(LES).filter(function (id) { return fileOf(id); });
  var cur = qp('id');
  if (!cur || ids.indexOf(cur) < 0) cur = ids[0] || '';
  var level = 1;

  function opts() {
    return ids.map(function (id) {
      var f = fileOf(id);
      return '<option value="' + id + '"' + (id === cur ? ' selected' : '') + '>' + esc(f.title) + ' — ' + esc(subjName(f.subject)) + '</option>';
    }).join('');
  }

  function render() {
    var f = fileOf(cur);
    var pts = pointsOf(cur);
    var want = level === 1 ? 4 : (level === 2 ? 2 : 1);
    var show = pts.slice(0, want);
    if (level === 3 && show.length) {
      var first = show[0];
      var dot = first.indexOf('.');
      if (dot > 40) show = [first.slice(0, dot + 1)];
    }

    head.innerHTML = '<div class="ag-head">'
      + '<a class="ag-back" href="index.html">→ الرئيسية</a>'
      + '<h1 class="ag-h1">اشرحها تاني</h1>'
      + '<p class="ag-sub">نفس الشرح، كل مرة أبسط — ٣ مرات. اختار محاضرة واضغط «اشرحها تاني».</p>'
      + '<div class="ag-pick"><select id="agSel">' + opts() + '</select></div>'
      + '</div>';

    var dots = [1, 2, 3].map(function (n) { return '<i class="' + (n <= level ? 'on' : '') + '"></i>'; }).join('');

    body.innerHTML = '<div class="ag-card">'
      + '<div class="ag-top"><span class="ag-step">مرة ' + ar(level) + ' من ٣</span><span class="ag-dots">' + dots + '</span></div>'
      + '<p class="ag-src">' + esc(f ? f.title : '') + ' · ' + esc(f ? subjName(f.subject) : '') + '</p>'
      + (show.length
        ? '<ul class="ag-list">' + show.map(function (t, i) { return '<li><b>' + ar(i + 1) + '</b>' + esc(t) + '</li>'; }).join('') + '</ul>'
        : '<div class="ag-empty">المحاضرة دي لسه ملهاش شرح عربي.</div>')
      + (level < 3
        ? '<button class="ag-btn" id="agAgain">اشرحها تاني — أبسط</button>'
        : '<button class="ag-btn" id="agOpen">افتح الدرس كامل</button><button class="ag-btn ghost" id="agReset">من الأول تاني</button>')
      + '</div>'
      + '<p class="ag-note">الشرح كله من محتوى المحاضرة نفسها — كل مرة بنعرض أقل وأهم النقط بس.</p>';

    var sel = document.getElementById('agSel');
    if (sel) sel.onchange = function () { cur = this.value; level = 1; render(); };
    var again = document.getElementById('agAgain');
    if (again) again.onclick = function () { level = Math.min(3, level + 1); render(); window.scrollTo(0, 0); };
    var open = document.getElementById('agOpen');
    if (open && f) open.onclick = function () { window.location.href = 'lesson.html?subject=' + f.subject + '&id=' + f.id; };
    var reset = document.getElementById('agReset');
    if (reset) reset.onclick = function () { level = 1; render(); };
  }

  render();
})();
