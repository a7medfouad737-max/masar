/* مسار — ميزة «بحث واحد»: بحث واحد في المحاضرات والأسئلة والخرايط مرة واحدة */
(function () {
  'use strict';
  var head = document.getElementById('fdhead'), body = document.getElementById('fdbody');
  if (!head || !body) return;

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '0123456789'[+d]; }); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function collect(v, out) {
    if (v == null) return;
    if (typeof v === 'string') { var t = plain(v); if (t) out.push(t); return; }
    if (typeof v === 'number') return;
    if (Array.isArray(v)) { v.forEach(function (x) { collect(x, out); }); return; }
    if (typeof v === 'object') { Object.keys(v).forEach(function (k) { if (k === 't' || k === 'k') return; collect(v[k], out); }); }
  }
  function walk(v, out, lang) {
    if (v == null) return;
    if (typeof v === 'string') { var t = plainMath(v); if (t) out.push(t); return; }
    if (typeof v === 'number') return;
    if (Array.isArray(v)) {
      v.forEach(function (x) {
        if (Array.isArray(x) && x.length >= 2 && typeof x[0] === 'string' && typeof x[1] === 'string') {
          var t = plainMath(lang === 'ar' ? x[1] : x[0]); if (t) out.push(t); return;
        }
        walk(x, out, lang);
      });
      return;
    }
    if (typeof v === 'object') {
      Object.keys(v).forEach(function (k) {
        if (k === 't' || k === 'k') return;
        if (k === 'ar' || k === 'en') { if (k === lang) { var t = plainMath(v[k]); if (t) out.push(t); } return; }
        walk(v[k], out, lang);
      });
    }
  }
  function langText(v) {
    var a = [], e = [];
    walk(v, a, 'ar'); walk(v, e, 'en');
    return { ar: a.join(' ').replace(/\s+/g, ' ').trim(), en: e.join(' ').replace(/\s+/g, ' ').trim() };
  }
  function plainMath(s) {
    var d = document.createElement('div');
    d.innerHTML = String(s == null ? '' : s);
    [].slice.call(d.querySelectorAll('span.fr')).forEach(function (el) {
      var kids = [].slice.call(el.children);
      var num = kids[0] ? (kids[0].textContent || '').trim() : '';
      var den = kids[1] ? (kids[1].textContent || '').trim() : '';
      el.replaceWith(document.createTextNode(num && den ? num + '/' + den : (el.textContent || '')));
    });
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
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
      var tx = langText(L.blocks || []);
      IDX.push({ kind: 'شرح', cls: '', txtAr: tx.ar, txtEn: tx.en, f: f, href: 'lesson.html?subject=' + f.subject + '&id=' + f.id, label: f.title });
    }
    (QB[f.id] || []).forEach(function (q) {
      IDX.push({
        kind: 'سؤال', cls: 'q',
        txtAr: plain(q.qAr || '') + ' — ' + plain((q.optAr || []).join(' · ')),
        txtEn: plain(q.q || '') + ' — ' + plain((q.opts || []).join(' · ')),
        f: f, href: 'exam.html?subject=' + f.subject, label: f.title
      });
    });
    var m = MM[f.id];
    if (m) {
      (m.branches || []).forEach(function (b) {
        var tx = langText([b.title || '', b.items || []]);
        IDX.push({ kind: 'خريطة', cls: 'm', txtAr: tx.ar, txtEn: tx.en, f: f, href: 'mind-map.html?id=' + encodeURIComponent(f.id), label: f.title });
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
    var sent = txt.slice(st, en).replace(/\s+/g, ' ').trim();
    if (sent.length > 240) {
      var loc = sent.indexOf(txt.substr(at, q.length));
      if (loc < 0) loc = 0;
      var f = Math.max(0, loc - 90), t2 = Math.min(sent.length, loc + q.length + 130);
      var sp = sent.indexOf(' ', f); if (sp > 0 && sp < loc) f = sp + 1;
      var sp2 = sent.lastIndexOf(' ', t2); if (sp2 > loc) t2 = sp2;
      sent = (f ? '\u2026' : '') + sent.slice(f, t2).trim() + '\u2026';
    }
    return sent;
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
      var txt = null, lang = 'ar';
      if (it.txtAr && it.txtAr.toLowerCase().indexOf(q) >= 0) { txt = it.txtAr; lang = 'ar'; }
      else if (it.txtEn && it.txtEn.toLowerCase().indexOf(q) >= 0) { txt = it.txtEn; lang = 'en'; }
      if (!txt) continue;
      hits.push({ it: it, lang: lang, snip: mkSnip(txt, q, txt.toLowerCase().indexOf(q)) });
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
            + '<p class="fd-t" dir="' + (h.lang === 'en' ? 'ltr' : 'rtl') + '">' + esc(h.snip) + '</p>'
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
