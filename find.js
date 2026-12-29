/* مسار — ميزة «بحث واحد»: بحث واحد في المحاضرات والأسئلة والخرايط مرة واحدة */
(function () {
  'use strict';
  var head = document.getElementById('fdhead'), body = document.getElementById('fdbody');
  if (!head || !body) return;

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function collect(v, out) {
    if (v == null) return;
    if (typeof v === 'string') { var t = plain(v); if (t) out.push(t); return; }
    if (typeof v === 'number') return;
    if (Array.isArray(v)) { v.forEach(function (x) { collect(x, out); }); return; }
    if (typeof v === 'object') { Object.keys(v).forEach(function (k) { if (k === 't' || k === 'k') return; collect(v[k], out); }); }
  }
  function plain(s) { var d = document.createElement('div'); d.innerHTML = String(s == null ? '' : s); return (d.textContent || '').replace(/\s+/g, ' ').trim(); }

  var FILES = window.FILES || [], LES = window.LESSONS || {}, QB = window.MASAR_QBANK || {}, MM = window.MASAR_MM || {};
  var SUBJ = window.SUBJECTS || [];
  function subjName(id) { var s = SUBJ.filter(function (x) { return x.id === id; })[0]; return s ? s.name : ''; }
  function fileOf(id) { return FILES.filter(function (f) { return f.id === id; })[0] || null; }

  /* فهرس جاهز مرة واحدة */
  var IDX = [];
  FILES.forEach(function (f) {
    var L = LES[f.id];
    if (L) {
      var parts = [];
      collect(L.blocks || [], parts);
      var txt = parts.join(' ').replace(/\s+/g, ' ').trim();
      IDX.push({ kind: 'شرح', cls: '', txt: txt, f: f, href: 'lesson.html?subject=' + f.subject + '&id=' + f.id, label: f.title });
    }
    (QB[f.id] || []).forEach(function (q) {
      IDX.push({ kind: 'سؤال', cls: 'q', txt: plain(q.qAr || q.q) + ' — ' + plain((q.optAr || q.opts || []).join(' · ')), f: f, href: 'exam.html?subject=' + f.subject, label: f.title });
    });
    var m = MM[f.id];
    if (m) {
      (m.branches || []).forEach(function (b) {
        IDX.push({ kind: 'خريطة', cls: 'm', txt: plain(b.title || '') + ' — ' + plain((b.items || []).join(' · ')), f: f, href: 'mindmap.html?subject=' + f.subject, label: f.title });
      });
    }
  });

  var COUNTS = { 'الكل': IDX.length };
  IDX.forEach(function (x) { COUNTS[x.kind] = (COUNTS[x.kind] || 0) + 1; });

  head.innerHTML = '<div class="fd-head">'
    + '<a class="fd-back" href="index.html">→ الرئيسية</a>'
    + '<h1 class="fd-h1">بحث واحد</h1>'
    + '<p class="fd-sub">بيدوّر في الشرح والأسئلة والخرايط مرة واحدة — ' + ar(COUNTS['شرح'] || 0) + ' شرح، ' + ar(COUNTS['سؤال'] || 0) + ' سؤال، ' + ar(COUNTS['خريطة'] || 0) + ' فرع خريطة.</p>'
    + '</div>'
    + '<div class="fd-box"><input id="fdq" type="search" placeholder="اكتب كلمة… مثال: nephron أو الضغط" autocomplete="off"></div>'
    + '<div class="fd-tabs" id="fdTabs">'
    +   ['الكل', 'شرح', 'سؤال', 'خريطة'].map(function (k, i) {
      return '<button class="fd-tab' + (i === 0 ? ' on' : '') + '" data-k="' + k + '">' + k + (COUNTS[k] ? ' ' + ar(COUNTS[k]) : '') + '</button>';
    }).join('')
    + '</div>';

  var tab = 'الكل', tmr = null;

  function sc(ch) { return /[\u0600-\u06FF]/.test(ch) ? 'ar' : (/[A-Za-z0-9]/.test(ch) ? 'en' : 'x'); }
  function segsOf(str) {
    var out = [], cur = '', t = 'x';
    for (var i = 0; i < str.length; i++) {
      var c = sc(str[i]);
      if (c === 'x') { cur += str[i]; continue; }
      if (t !== 'x' && c !== t) { out.push({ t: t, s: cur }); cur = str[i]; t = c; }
      else { cur += str[i]; if (t === 'x') t = c; }
    }
    if (cur) out.push({ t: t, s: cur });
    return out;
  }
  function mkSnip(txt, q, at) {
    var D = '.!?\u061F\u061B\n\u2022';
    var st = at, en = at + q.length;
    while (st > 0 && D.indexOf(txt[st - 1]) < 0) st--;
    while (en < txt.length && D.indexOf(txt[en]) < 0) en++;
    if (en < txt.length) en++;
    var sent = txt.slice(st, en).trim();
    var mAt = sent.indexOf(txt.substr(at, q.length));
    if (mAt < 0) mAt = 0;
    var segs0 = segsOf(sent), offs = [], o = 0;
    segs0.forEach(function (g) { offs.push(o); o += g.s.length; });
    var merged = [], moff = [];
    segs0.forEach(function (g, i) {
      var s0 = offs[i], hasM = mAt >= s0 && mAt < s0 + g.s.length;
      var last = merged.length - 1;
      var prevHasM = last >= 0 && mAt >= moff[last] && mAt < moff[last] + merged[last].s.length;
      var n = g.s.replace(/\s/g, '').length;
      if (n < 12 && last >= 0 && !hasM && !prevHasM) { merged[last].s += g.s; return; }
      merged.push({ t: g.t, s: g.s }); moff.push(s0);
    });
    var k = 0;
    for (var i = 0; i < merged.length; i++) {
      if (mAt >= moff[i] && mAt < moff[i] + merged[i].s.length) { k = i; break; }
    }
    var want = merged[k].t;
    var startIdx = k;
    if (merged[k].s.replace(/\s/g, '').length < 25 && k > 0 && merged[k - 1].t === want) startIdx = k - 1;
    var total = 0, out = [];
    for (var z = startIdx; z < merged.length; z++) {
      total += merged[z].s.length;
      if (total > 210 && out.length) break;
      out.push(merged[z]);
    }
    var mine = [], other = [];
    out.forEach(function (g) { (g.t === want ? mine : other).push(g.s.replace(/\s+/g, ' ').trim()); });
    var grp = [];
    if (mine.length) grp.push({ t: want, s: mine.join(' ') });
    if (other.length) grp.push({ t: (want === 'ar' ? 'en' : 'ar'), s: other.join(' ') });
    if (grp.length) grp[grp.length - 1].s = grp[grp.length - 1].s.replace(/[\s.\u060C,]+$/, '') + '\u2026';
    if (grp.length && startIdx > 0) grp[0].s = '\u2026' + grp[0].s;
    return { segs: grp, lead: false, tail: false };
  }

  function run() {
    var q = (document.getElementById('fdq').value || '').trim().toLowerCase();
    if (q.length < 2) {
      body.innerHTML = '<div class="fd-empty">اكتب حرفين على الأقل. البحث بيغطي الشرح والأسئلة والخرايط مع بعض.</div>';
      return;
    }
    var hits = [];
    for (var i = 0; i < IDX.length && hits.length < 120; i++) {
      var it = IDX[i];
      if (tab !== 'الكل' && it.kind !== tab) continue;
      var at = it.txt.toLowerCase().indexOf(q);
      if (at < 0) continue;
      hits.push({ it: it, snip: mkSnip(it.txt, q, at) });
    }
    if (!hits.length) {
      body.innerHTML = '<div class="fd-empty">مفيش نتيجة لـ«' + esc(q) + '».<br>جرّب كلمة تانية أو بالإنجليزي.</div>';
      return;
    }
    var byKind = {};
    hits.forEach(function (h) { (byKind[h.it.kind] = byKind[h.it.kind] || []).push(h); });
    var order = ['شرح', 'سؤال', 'خريطة'].filter(function (k) { return byKind[k]; });
    body.innerHTML = '<div class="fd-sub" style="margin:2px 2px 10px">' + ar(hits.length) + ' نتيجة</div>'
      + order.map(function (k) {
        return '<div class="fd-g">' + byKind[k].slice(0, 12).map(function (h) {
          return '<a class="fd-r" href="' + h.it.href + '">'
            + '<span class="fd-k ' + h.it.cls + '">' + h.it.kind + '</span>'
            + '<p class="fd-t">' + (h.snip.lead ? '<span class="fd-l">…</span>' : '')
            + h.snip.segs.map(function (g) {
              var d = g.t === 'ar' ? 'rtl' : (g.t === 'en' ? 'ltr' : 'auto');
              return '<span class="fd-l ' + g.t + '" dir="' + d + '">' + esc(g.s.replace(/\s+/g, ' ').trim()) + '</span>';
            }).join('')
            + '</p>'
            + '<span class="fd-s">' + esc(h.it.label || '') + ' · ' + esc(subjName(h.it.f.subject)) + '</span>'
            + '</a>';
        }).join('') + '</div>';
      }).join('');
  }

  var inp = document.getElementById('fdq');
  inp.oninput = function () { clearTimeout(tmr); tmr = setTimeout(run, 200); };
  document.getElementById('fdTabs').querySelectorAll('.fd-tab').forEach(function (b) {
    b.onclick = function () {
      document.querySelectorAll('.fd-tab').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on'); tab = b.getAttribute('data-k'); run();
    };
  });
  var q0 = new URLSearchParams(location.search).get('q');
  if (q0) { inp.value = q0; run(); } else body.innerHTML = '<div class="fd-empty">اكتب حرفين على الأقل. البحث بيغطي الشرح والأسئلة والخرايط مع بعض.</div>';
})();
