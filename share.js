/* مسار — بند ١٠: مشاركة كويز بلينك
   اللينك بيشيل: صفحة المصدر + عدد الأسئلة + بذرة الترتيب. الصفحة بتقرا أسئلة المصدر
   من نفس الموقع (fetch) وبتعرضها زي كويز مصغّر بتصحيح فوري ودرجة. */
(function () {
  'use strict';
  var SETS = {
    'quality-final': { page: 'quality-final.html', name: 'مراجعة الفاينل — الجودة' },
    'quality-bank': { page: 'quality-final.html', name: 'بنك أسئلة الجودة' }
  };

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function qs(k) { var m = location.search.match(new RegExp('[?&]' + k + '=([^&]+)')); return m ? decodeURIComponent(m[1]) : ''; }

  /* ترتيب ثابت حسب البذرة — عشان اللينك يفتح نفس الأسئلة عند أي حد */
  function rng(seed) {
    var s = 0;
    for (var i = 0; i < String(seed).length; i++) s = (s * 31 + String(seed).charCodeAt(i)) % 2147483647;
    return function () { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  }

  function extractQ(html) {
    var i = html.indexOf('var Q=');
    if (i < 0) i = html.indexOf('var Q =');
    if (i < 0) return null;
    var start = html.indexOf('[', i);
    var end = html.indexOf('];', start);
    if (start < 0 || end < 0) return null;
    try { return JSON.parse(html.slice(start, end + 1)); } catch (e) { return null; }
  }

  function render(list, name) {
    var host = document.getElementById('sqList');
    var meta = document.getElementById('sqMeta');
    var total = list.length, done = 0, right = 0;
    if (!total) { meta.textContent = 'مفيش أسئلة في اللينك ده.'; return; }
    meta.textContent = name + ' · ' + ar(total) + ' سؤال';

    list.forEach(function (q, idx) {
      var d = document.createElement('div');
      d.className = 'sq-q';
      var opts = (q.opts || []).map(function (o, j) {
        return '<div class="sq-o" data-j="' + j + '"><span class="b">' + ['أ', 'ب', 'ج', 'د'][j] + '</span>'
          + '<span class="t">' + esc(o) + '</span></div>';
      }).join('');
      if (q.type === 'tf') {
        opts = [['صح', true], ['غلط', false]].map(function (p, j) {
          return '<div class="sq-o" data-j="' + j + '" data-v="' + p[1] + '"><span class="b">' + ['أ', 'ب'][j] + '</span>'
            + '<span class="t">' + p[0] + '</span></div>';
        }).join('');
      }
      d.innerHTML = '<span class="sq-n">سؤال ' + ar(idx + 1) + '</span>'
        + '<p class="sq-t">' + esc(q.q) + '</p>' + opts;
      host.appendChild(d);

      d.querySelectorAll('.sq-o').forEach(function (o) {
        o.onclick = function () {
          if (d.dataset.done) return;
          d.dataset.done = '1';
          done++;
          var j = +o.dataset.j;
          var ok = (q.type === 'tf') ? (String(o.dataset.v) === String(q.a)) : (j === q.a);
          if (ok) { o.classList.add('ok'); right++; }
          else {
            o.classList.add('bad');
            d.querySelectorAll('.sq-o').forEach(function (x) {
              var jj = +x.dataset.j;
              var isRight = (q.type === 'tf') ? (String(x.dataset.v) === String(q.a)) : (jj === q.a);
              if (isRight) x.classList.add('ok');
            });
          }
          if (done === total) finish();
        };
      });
    });

    function finish() {
      var box = document.createElement('div');
      box.className = 'sq-done';
      box.innerHTML = '<b>درجتك ' + ar(right) + ' من ' + ar(total) + '</b>'
        + '<span>' + ar(Math.round(right / total * 100)) + '٪ صح</span>'
        + '<button type="button" id="sqAgain">جرّب تاني</button>';
      host.appendChild(box);
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      box.querySelector('#sqAgain').onclick = function () { location.reload(); };
    }
  }

  function boot() {
    var key = qs('set') || 'quality-final';
    var set = SETS[key] || SETS['quality-final'];
    var n = parseInt(qs('n'), 10) || 10;
    var seed = qs('r') || 'masar';
    var t = document.getElementById('sqTitle');
    if (t) t.textContent = set.name;
    fetch(set.page, { cache: 'force-cache' })
      .then(function (r) { return r.text(); })
      .then(function (html) {
        var all = extractQ(html);
        if (!all || !all.length) { document.getElementById('sqMeta').textContent = 'مش لاقي أسئلة المصدر.'; return; }
        var rnd = rng(seed);
        var idx = all.map(function (_, i) { return i; });
        for (var i = idx.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var tmp = idx[i]; idx[i] = idx[j]; idx[j] = tmp; }
        var picked = idx.slice(0, Math.min(n, all.length)).map(function (i) { return all[i]; });
        render(picked, set.name);
      })['catch'](function () {
        document.getElementById('sqMeta').textContent = 'مش عارف أحمّل الأسئلة — اتأكد من النت وجرّب تاني.';
      });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
