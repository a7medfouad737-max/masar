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

  /* قاموس مصطلحات تقنية — عشان الترجمة الحرفية ما تخربش المعنى */
  var TERMS = 'قواعد المصطلحات (استخدمها بالظبط ومتترجمهاش حرفيًا): ' +
    'compilation = كومبايل، compiler = كومبايلر، interpreter = مفسّر، runtime = وقت التشغيل، ' +
    'garbage collection = تجميع القمامة، tracing = تتبع، trace tree = شجرة تتبع، loop = لوب، ' +
    'nested loop = لوب جوه لوب، static typing = تايبينج ثابت، dynamic typing = تايبينج ديناميك، ' +
    'machine code = كود آلة، optimization = تحسين الأداء، cache = كاش، overhead = تكلفة إضافية، ' +
    'Quality = الجودة، Quality control = ضبط الجودة، Quality assurance = ضمان الجودة، ' +
    'Total quality management = إدارة الجودة الشاملة، Benchmarking = مقارنة بالمعايير، ' +
    'conformance = مطابقة، specification = مواصفة، inspection = فحص، sampling = معاينة. ';

  var SYS_SUM = 'انت مدرّس مساعد لطالب كلية. لخّص النص في ٦ لـ٨ نقاط. كل نقطة سطرين بالظبط: ' +
    'سطر يبدأ بـ EN: وفيه المعنى بالإنجليزي في جملة قصيرة (١٢ كلمة كتير)، وسطر تحته يبدأ بـ AR: وفيه نفس المعنى ' +
    'بالعامية المصرية. ممنوع أي كلمة إنجليزية جوه سطر الـAR، وممنوع تخلط اللغتين في نفس السطر. ' +
    'متجيبش حاجة من برّه النص. من غير أي مقدمات ولا ترقيم. ' + TERMS;
  var SYS_Q = 'انت مدرّس. من النص اللي جالك اعمل ٨ أسئلة اختيار من متعدد بالعامية المصرية، كل سؤال ٣ اختيارات، ' +
    'وحدد الإجابة الصح. رجّع JSON بس بالشكل ده: [{"q":"...","o":["..","..",".."],"a":0}] — من غير أي كلام تاني.';
  var SYS_M = 'انت مدرّس. من النص اعمل خريطة ذهنية. رجّع سطور بس بالشكل ده بالظبط: ' +
    '"#EN: عنوان إنجليزي قصير" ثم "#AR: العنوان بالعربي" ثم لكل فرع "-EN: فرع إنجليزي" و"-AR: الفرع بالعربي" ' +
    'ثم لكل نقطة "--EN: نقطة إنجليزية قصيرة" و"--AR: النقطة بالعربي". ' +
    '٣ لـ٥ فروع، كل فرع ٢ لـ٤ نقاط. ممنوع أي كلمة إنجليزية جوه سطر AR، وممنوع خلط اللغتين في سطر واحد. ' +
    'من غير أي كلام تاني. ' + TERMS;

  function parseJSON(txt) {
    var s = String(txt || '');
    var a = s.indexOf('['), o = s.indexOf('{');
    var start = (a >= 0 && (o < 0 || a < o)) ? a : o;
    var end = Math.max(s.lastIndexOf(']'), s.lastIndexOf('}'));
    if (start < 0 || end <= start) return null;
    try { return JSON.parse(s.slice(start, end + 1)); } catch (e) { return null; }
  }

  /* سطور ثنائية اللغة: EN: ... ثم AR: ... */
  function biPairs(txt) {
    var out = [], en = null;
    String(txt || '').split('\n').forEach(function (raw) {
      var l = raw.replace(/^\s*[-*•\d.)]+\s*/, '').trim();
      var m;
      if ((m = l.match(/^EN\s*[:：]\s*(.+)$/i))) { en = m[1].trim(); }
      else if ((m = l.match(/^AR\s*[:：]\s*(.+)$/i))) {
        if (m[1].trim()) { out.push({ en: en || '', ar: m[1].trim() }); en = null; }
      }
    });
    return out;
  }
  function biLi(en, ar) {
    return '<li class="bi">' + (en ? '<bdi dir="ltr" class="bi-en">' + esc(en) + '</bdi>' : '') +
      (ar ? '<span class="bi-ar">' + esc(ar) + '</span>' : '') + '</li>';
  }

  /* الخريطة: #EN/#AR للعنوان ، -EN/-AR للفرع ، --EN/--AR للنقطة */
  function outline(txt) {
    var title = { en: '', ar: '' }, branches = [], br = null, item = null;
    String(txt || '').split('\n').forEach(function (raw) {
      var l = raw.replace(/^\s+/, '').trim();
      if (!l) return;
      var m;
      if ((m = l.match(/^[#]+\s*(EN|AR)\s*[:：]\s*(.+)$/i))) {
        title[m[1].toLowerCase()] = m[2].trim();
      } else if ((m = l.match(/^[-\u2212\u2013]{2}\s*(EN|AR)\s*[:：]\s*(.+)$/i))) {
        if (!br) return;
        if (m[1].toUpperCase() === 'EN') { item = { en: m[2].trim(), ar: '' }; br.items.push(item); }
        else if (item) { item.ar = m[2].trim(); item = null; }
      } else if ((m = l.match(/^[-\u2212\u2013]\s*(EN|AR)\s*[:：]\s*(.+)$/i))) {
        if (m[1].toUpperCase() === 'EN') { br = { en: m[2].trim(), ar: '', items: [] }; branches.push(br); item = null; }
        else if (br) { br.ar = m[2].trim(); }
      }
    });
    branches = branches.filter(function (b) { return b.items.length; });
    if (!branches.length) return null;
    function head(en, ar, cls) {
      return '<div class="' + cls + '">' + (en ? '<bdi dir="ltr">' + esc(en) + '</bdi>' : '') +
        (ar ? '<span>' + esc(ar) + '</span>' : '') + '</div>';
    }
    return '<div class="up-mm">' + head(title.en, title.ar, 'b') + '<ul>'
      + branches.map(function (b) {
        return '<li>' + head(b.en, b.ar, 'br') + '<ul>'
          + b.items.map(function (i) { return biLi(i.en, i.ar); }).join('')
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
        var pairs = biPairs(joined);
        var ul = pairs.length
          ? '<ul>' + pairs.slice(0, 12).map(function (p) { return biLi(p.en, p.ar); }).join('') + '</ul>'
          : '<ul>' + joined.split('\n').filter(function (l) { return l.trim(); }).slice(0, 12)
              .map(function (l) { return '<li>' + esc(l.replace(/^\s*(\d+[.)]|[-*•])\s*/, '')) + '</li>'; }).join('') + '</ul>';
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
