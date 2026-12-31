/* مسار — ميزة «اشرحها تاني»: نفس الشرح، كل مرة أبسط */
(function () {
  'use strict';
  var head = document.getElementById('aghead'), body = document.getElementById('agbody');
  if (!head || !body) return;

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '0123456789'[+d]; }); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rich(html) {
    var d = document.createElement('div');
    d.innerHTML = String(html == null ? '' : html);
    [].slice.call(d.querySelectorAll('span.fr')).forEach(function (el) {
      var kids = [].slice.call(el.children);
      var num = kids[0] ? kids[0].innerHTML.trim() : '';
      var den = kids[1] ? kids[1].innerHTML.trim() : '';
      var w = document.createElement('span');
      w.className = 'ag-fr';
      w.innerHTML = '<span class="n">' + num + '</span><span class="d">' + den + '</span>';
      el.replaceWith(w);
    });
    var keep = { 'ag-fr': 1, n: 1, d: 1 };
    [].slice.call(d.querySelectorAll('*')).reverse().forEach(function (el) {
      if (keep[el.className]) { [].slice.call(el.attributes).forEach(function (at) { if (at.name !== 'class') el.removeAttribute(at.name); }); return; }
      el.replaceWith(document.createTextNode(el.textContent || ''));
    });
    return d.innerHTML;
  }
  function plain(s) { var d = document.createElement('div'); d.innerHTML = String(s == null ? '' : s); return (d.textContent || '').replace(/\s+/g, ' ').trim(); }

  var FILES = window.FILES || [], LES = window.LESSONS || {}, SUBJ = window.SUBJECTS || [];
  function subjName(id) { var s = SUBJ.filter(function (x) { return x.id === id; })[0]; return s ? s.name : ''; }
  function fileOf(id) { return FILES.filter(function (f) { return f.id === id; })[0] || null; }

  /* نجمع العربي بس، بلوك بلوك، عشان كل نقطة تبقى جملة كاملة من الدرس */
  function walk(v, out) {
    if (v == null) return;
    if (typeof v === 'string') { var t = plain(v); if (t) out.push({ txt: t, html: v }); return; }
    if (typeof v === 'number') return;
    if (Array.isArray(v)) {
      v.forEach(function (x) {
        if (Array.isArray(x) && x.length >= 2 && typeof x[0] === 'string' && typeof x[1] === 'string') {
          var t = plain(x[1]); if (t) out.push({ txt: t, html: x[1] }); return;
        }
        walk(x, out);
      });
      return;
    }
    if (typeof v === 'object') {
      Object.keys(v).forEach(function (k) {
        if (k === 't' || k === 'k' || k === 'en') return;
        if (k === 'ar') { var t = plain(v[k]); if (t) out.push({ txt: t, html: v[k] }); return; }
        walk(v[k], out);
      });
    }
  }

  function pointsOf(id) {
    var L = LES[id]; if (!L) return [];
    var out = [];
    (L.blocks || []).forEach(function (b) {
      var a = []; walk(b, a);
      a.forEach(function (t) { if (t.txt.length > 25) out.push(t); });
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
      var dot = first.txt.indexOf('.');
      if (dot > 40) show = [{ txt: first.txt.slice(0, dot + 1), html: rich(first.txt.slice(0, dot + 1)) }];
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
        ? '<ul class="ag-list">' + show.map(function (t, i) { return '<li><b>' + ar(i + 1) + '</b><span>' + rich(t.html) + '</span></li>'; }).join('') + '</ul>'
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
