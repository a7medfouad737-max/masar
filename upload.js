/* مسار — رفع ملف PDF → ملخص + أسئلة + خريطة ذهنية (بند ٦)
   النص بيتقرا في المتصفح بـpdf.js، وبعدين بيتبعت لوسيط Apps Script اللي بيسأل Gemini.
   المفتاح على السيرفر، والملف نفسه مبيطلعش من جهاز المستخدم. */
(function () {
  'use strict';
  var PROXY = 'https://script.google.com/macros/s/AKfycbzXZ4ng7fn3w0r4G6RmGYS26g9eiD_deYS6Fs0hBA_DLOCKnCwMjxAsgEx_oVE9JfpMTg/exec';
  var MAX_PAGES = 40;
  var CHUNK = 5500;

  var $ = function (id) { return document.getElementById(id); };
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function status(t) { var s = $('upStatus'); if (s) s.textContent = t; }
  function bar(p) { var b = $('upBar'); if (b) b.style.width = Math.max(0, Math.min(100, p)) + '%'; }

  function ask(prompt, system) {
    return fetch(PROXY, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'ask', prompt: prompt, system: system })
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.ok || !d.text) throw new Error((d && (d.err || d.error)) || 'proxy');
      return String(d.text).trim();
    });
  }

  function extract(file) {
    var pdfjs = window['pdfjsLib'];
    if (!pdfjs) throw new Error('nopdfjs');
    pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    return file.arrayBuffer().then(function (buf) { return pdfjs.getDocument({ data: buf }).promise; })
      .then(function (doc) {
        var n = Math.min(doc.numPages, MAX_PAGES);
        var out = [];
        var chain = Promise.resolve();
        for (var i = 1; i <= n; i++) {
          (function (p) {
            chain = chain.then(function () {
              return doc.getPage(p).then(function (pg) { return pg.getTextContent(); })
                .then(function (tc) {
                  var t = tc.items.map(function (x) { return x.str; }).join(' ').replace(/\s+/g, ' ').trim();
                  if (t) out.push(t);
                  status('بقرا الصفحة ' + ar(p) + ' من ' + ar(n) + '…');
                  bar(p / n * 45);
                });
            });
          })(i);
        }
        return chain.then(function () { return { text: out.join('\n'), pages: n, total: doc.numPages }; });
      });
  }

  function chunkText(t) {
    var parts = [], i = 0;
    t = t.replace(/[ \t]+/g, ' ');
    while (i < t.length && parts.length < 12) {
      var end = Math.min(t.length, i + CHUNK);
      if (end < t.length) {
        var cut = t.lastIndexOf('. ', end);
        if (cut > i + CHUNK * 0.6) end = cut + 1;
      }
      parts.push(t.slice(i, end));
      i = end;
    }
    return parts;
  }

  var SYS_SUM = 'انت مدرّس مساعد لطالب كلية. لخّص النص اللي جالك في نقاط قصيرة (٥ لـ٨ نقاط) بالعامية المصرية، ' +
    'والمصطلحات العلمية سيبها بالإنجليزي جوه الكلام. متجيبش حاجة من برّه النص. من غير مقدمات.';
  var SYS_Q = 'انت مدرّس. من النص اللي جالك اعمل ٨ أسئلة اختيار من متعدد بالعامية المصرية، كل سؤال ٣ اختيارات، ' +
    'وحدد الإجابة الصح. رجّع JSON بس بالشكل ده: [{"q":"...","o":["..","..",".."],"a":0}] — من غير أي كلام تاني.';
  var SYS_M = 'انت مدرّس. من النص اعمل خريطة ذهنية بالعامية: عنوان + ٣ لـ٥ فروع، كل فرع فيه ٢ لـ٤ نقاط قصيرة. ' +
    'رجّع سطور بس بالشكل ده بالظبط: سطر للعنوان يبدأ بـ# ، وسطور الفروع تبدأ بـ- ، ونقاط كل فرع تبدأ بـ-- . ' +
    'من غير أي كلام تاني ولا شرح.';

  function parseJSON(txt) {
    var s = String(txt || '');
    var a = s.indexOf('['), o = s.indexOf('{');
    var start = (a >= 0 && (o < 0 || a < o)) ? a : o;
    var end = Math.max(s.lastIndexOf(']'), s.lastIndexOf('}'));
    if (start < 0 || end <= start) return null;
    try { return JSON.parse(s.slice(start, end + 1)); } catch (e) { return null; }
  }

  /* الخريطة بتيجي كسطور: # عنوان ، - فرع ، -- نقطة */
  function outline(txt) {
    var lines = String(txt || '').split('\n').map(function (l) { return l.replace(/\s+$/, ''); });
    var title = '', out = [], branch = null;
    lines.forEach(function (l) {
      var t = l.replace(/^\s*[•*]\s*/, '').trim();
      if (!t) return;
      if (/^#{1,3}\s*/.test(t) || /^العنوان\s*[:：]/.test(t)) {
        title = t.replace(/^#{1,3}\s*/, '').replace(/^العنوان\s*[:：]\s*/, '');
      } else if (/^--\s*/.test(t) || /^\s{2,}[-*]\s+/.test(l)) {
        if (branch) branch.items.push(t.replace(/^--\s*/, '').replace(/^[-*]\s*/, ''));
      } else if (/^-\s*/.test(t) || /^\*\s+/.test(t)) {
        branch = { t: t.replace(/^[-*]\s*/, ''), items: [] };
        out.push(branch);
      } else if (branch) {
        branch.items.push(t);
      } else if (!title) {
        title = t;
      }
    });
    out = out.filter(function (b) { return b.items.length; });
    if (!out.length) return null;
    return '<div class="up-mm"><span class="b">' + esc(title || 'الخريطة') + '</span><ul>'
      + out.map(function (b) {
        return '<li><b>' + esc(b.t) + '</b><ul>'
          + b.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('')
          + '</ul></li>';
      }).join('') + '</ul></div>';
  }

  function card(title, inner, cls) {
    var d = document.createElement('div');
    d.className = 'up-card' + (cls ? ' ' + cls : '');
    d.innerHTML = '<h3>' + esc(title) + '</h3>' + inner;
    $('upOut').appendChild(d);
    return d;
  }

  function run(file) {
    var joined = '';
    $('upOut').innerHTML = '';
    status('بفتح الملف…'); bar(3);
    extract(file).then(function (r) {
      if (!r.text || r.text.length < 250) {
        status('الملف ده مش فيه نص مقروء (يمكن صور ممسوحة). جرّب ملف تاني.');
        bar(0);
        return;
      }
      status('قريت ' + ar(r.text.length) + ' حرف من ' + ar(r.pages) + ' صفحة. بلخّص…');
      bar(50);
      var chunks = chunkText(r.text);
      var sums = [];
      var chain = Promise.resolve();
      chunks.forEach(function (c, i) {
        chain = chain.then(function () {
          return ask('لخّص الجزء ده:\n\n' + c, SYS_SUM).then(function (t) {
            sums.push(t);
            status('بلخّص الجزء ' + ar(i + 1) + ' من ' + ar(chunks.length) + '…');
            bar(50 + (i + 1) / chunks.length * 25);
          })['catch'](function () { /* جزء فشل — نكمل بالباقي */ });
        });
      });
      return chain.then(function () {
        joined = sums.join('\n');
        if (!joined) throw new Error('nosum');
        var ul = '<ul>' + joined.split('\n').filter(function (l) { return l.trim() && !/^\s*(\d+[.)]|[-*])\s*$/.test(l); })
          .slice(0, 14).map(function (l) { return '<li>' + esc(l.replace(/^\s*(\d+[.)]|[-*•])\s*/, '')) + '</li>'; }).join('') + '</ul>';
        card('الملخص', ul);
        var copy = document.createElement('div');
        copy.className = 'up-btns';
        copy.innerHTML = '<button type="button" id="upCopy">انسخ الملخص</button>';
        $('upOut').appendChild(copy);
        $('upCopy').onclick = function () {
          var t = joined;
          if (navigator.clipboard) navigator.clipboard.writeText(t);
          $('upCopy').textContent = 'اتنسخ ✓';
        };
        status('بعمل الأسئلة والخريطة…'); bar(80);
        return ask('النص:\n\n' + joined.slice(0, 9000) + '\n\nاعمل الأسئلة.', SYS_Q)
          .then(function (q) { return { q: q }; })['catch'](function () { return { q: null }; });
      }).then(function (res) {
        var qs = parseJSON(res.q);
        if (qs && qs.length) {
          var html = qs.slice(0, 8).map(function (x, i) {
            var opts = (x.o || []).map(function (o, j) {
              return '<li class="' + (j === x.a ? 'ok' : '') + '">' + esc(o) + (j === x.a ? ' ✓' : '') + '</li>';
            }).join('');
            return '<div class="up-q"><b>' + ar(i + 1) + '. ' + esc(x.q) + '</b><ol type="A">' + opts + '</ol></div>';
          }).join('');
          card('٨ أسئلة', html);
        } else {
          card('الأسئلة', '<p>مش عارف أطلع أسئلة من الملف ده دلوقتي — جرّب تاني.</p>');
        }
        bar(92);
        return ask('النص:\n\n' + joined.slice(0, 9000) + '\n\nاعمل الخريطة الذهنية.', SYS_M)
          .then(function (m) { return { m: m }; })['catch'](function () { return { m: null }; });
      }).then(function (res) {
        var mm = outline(res.m);
        if (mm) {
          card('الخريطة الذهنية', mm);
        } else {
          card('الخريطة الذهنية', '<p>مش عارف أطلع خريطة من الملف ده دلوقتي — جرّب تاني.</p>');
        }
        bar(100);
        status('خلص ✓ الملف: ' + (file.name || '') + ' · ' + ar(r.pages) + ' صفحة');
      });
    })['catch'](function (e) {
      var m = String(e && e.message || e);
      if (m === 'nopdfjs') status('مكتبة قراءة الـPDF مش محمّلة — اتأكد من النت وجرّب تاني.');
      else status('حصلت مشكلة: ' + m);
      bar(0);
    });
  }

  var inp = $('upFile');
  if (inp) inp.onchange = function () {
    var f = inp.files && inp.files[0];
    if (f) run(f);
  };
})();
