/* مسار — بنك أسئلة المحاضرات (الامتحان المحاكي)
   بيقرا window.MASAR_QBANK (من qbank.js) وبيعرض كويز لكل محاضرة.
   مستقل تمامًا عن باقي صفحات الكويز. */
(function () {
  'use strict';

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }

  var SUBJ = [
    ['quality', 'الجودة'], ['rights', 'حقوق الإنسان'], ['anatomy', 'التشريح'],
    ['infection', 'مكافحة العدوى'], ['physics', 'الفيزياء'], ['mechanics', 'الميكانيكا'],
    ['chem', 'الكيمياء'], ['math', 'الرياضيات']
  ];
  var NAME = {
    'l1': 'محاضرة ١', 'l2': 'محاضرة ٢', 'l3': 'محاضرة ٣', 'l4': 'محاضرة ٤',
    'l5': 'محاضرة ٥', 'l6': 'محاضرة ٦', 'l7': 'محاضرة ٧', 'l8': 'محاضرة ٨',
    's1': 'سكشن ١', 's2': 'سكشن ٢', 's3': 'سكشن ٣', 's4': 'سكشن ٤',
    'q1': 'أسئلة ١', 'q2': 'أسئلة ٢', 'l2-cf': 'محاضرة ٢'
  };

  function label(id) {
    var p = id.split('-'); var tail = p.slice(1).join('-');
    return NAME[tail] || tail;
  }

  function css() {
    if (document.getElementById('mbCss')) return;
    var s = document.createElement('style');
    s.id = 'mbCss';
    s.textContent =
      '.mb-wrap{direction:rtl;margin:14px 0 6px}' +
      '.mb-h{display:flex;align-items:baseline;gap:8px;margin-bottom:8px}' +
      '.mb-h b{font-size:16px;color:#fff}' +
      '.mb-h span{font-size:12px;color:#9fb3cc}' +
      '.mb-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}' +
      '.mb-tab{border:1px solid #2b4463;background:#101c2e;color:#cfe0f4;border-radius:999px;' +
      'padding:6px 12px;font:inherit;font-size:13px;cursor:pointer}' +
      '.mb-tab.on{background:#2f6df6;border-color:#2f6df6;color:#fff;font-weight:700}' +
      '.mb-les{display:flex;flex-wrap:wrap;gap:6px}' +
      '.mb-l{border:1px solid #24395a;background:#0d1728;color:#dbe8f7;border-radius:10px;' +
      'padding:8px 12px;font:inherit;font-size:13px;cursor:pointer}' +
      '.mb-l small{display:block;color:#8fa6c2;font-size:11px}' +
      '.mb-q{background:#0f1b2d;border:1px solid #1e3550;border-radius:14px;padding:14px;margin-top:12px}' +
      '.mb-qt{color:#eaf2ff;font-size:15px;font-weight:700;margin-bottom:2px}' +
      '.mb-qa{color:#9fb3cc;font-size:13px;margin-bottom:10px;line-height:1.8}' +
      '.mb-o{display:block;width:100%;text-align:right;background:#0a1421;border:1px solid #23405e;' +
      'border-radius:10px;color:#dbe8f7;padding:10px;font:inherit;font-size:14px;margin-bottom:8px;cursor:pointer}' +
      '.mb-o.ok{border-color:#2ecc71;background:#0e2a1c}' +
      '.mb-o.no{border-color:#e74c3c;background:#2a1010}' +
      '.mb-o small{display:block;color:#8fa6c2;font-size:12px;margin-top:3px}' +
      '.mb-f{color:#9fb3cc;font-size:13px;margin-top:6px}' +
      '.mb-b{background:#2f6df6;color:#fff;border:0;border-radius:10px;padding:9px 16px;font:inherit;' +
      'font-weight:700;cursor:pointer;margin-top:8px}';
    document.head.appendChild(s);
  }

  function mount() {
    var B = window.MASAR_QBANK;
    if (!B) return;
    if (document.getElementById('mbWrap')) return;
    var host = document.querySelector('main') || document.querySelector('.wrap') || document.body;
    css();

    var wrap = el('div', 'mb-wrap'); wrap.id = 'mbWrap';
    var head = el('div', 'mb-h');
    var total = 0; for (var k in B) total += B[k].length;
    head.appendChild(el('b', null, '🎯 بنك أسئلة المحاضرات'));
    head.appendChild(el('span', null, ar(total) + ' سؤال · من ملخصات محاضراتك'));
    wrap.appendChild(head);

    var tabs = el('div', 'mb-tabs');
    var les = el('div', 'mb-les');
    var stage = el('div', null);
    wrap.appendChild(tabs); wrap.appendChild(les); wrap.appendChild(stage);

    var cur = null;
    SUBJ.forEach(function (p) {
      var ids = Object.keys(B).filter(function (id) { return id.indexOf(p[0] + '-') === 0; });
      if (!ids.length) return;
      var b = el('button', 'mb-tab', p[1] + ' (' + ar(ids.length) + ')');
      b.type = 'button';
      b.onclick = function () {
        [].forEach.call(tabs.children, function (x) { x.className = 'mb-tab'; });
        b.className = 'mb-tab on';
        les.innerHTML = '';
        ids.forEach(function (id) {
          var q = el('button', 'mb-l');
          q.type = 'button';
          q.appendChild(document.createTextNode(p[1] + ' — ' + label(id)));
          var s = el('small', null, ar(B[id].length) + ' سؤال');
          q.appendChild(s);
          q.onclick = function () { start(id); };
          les.appendChild(q);
        });
      };
      tabs.appendChild(b);
      if (!cur) cur = b;
    });
    if (cur) cur.onclick();

    function start(id) {
      var qs = (B[id] || []).slice();
      var i = 0, score = 0;
      stage.innerHTML = '';
      next();

      function next() {
        stage.innerHTML = '';
        if (i >= qs.length) {
          var box = el('div', 'mb-q');
          box.appendChild(el('div', 'mb-qt', 'خلصت — نتيجتك ' + ar(score) + ' من ' + ar(qs.length)));
          var again = el('button', 'mb-b', 'جرّب تاني');
          again.type = 'button'; again.onclick = function () { start(id); };
          box.appendChild(again);
          stage.appendChild(box);
          return;
        }
        var it = qs[i];
        var box = el('div', 'mb-q');
        box.appendChild(el('div', 'mb-f', 'سؤال ' + ar(i + 1) + ' من ' + ar(qs.length)));
        box.appendChild(el('div', 'mb-qt', it.q));
        if (it.qAr) box.appendChild(el('div', 'mb-qa', it.qAr));
        var done = false;
        it.opts.forEach(function (o, n) {
          var b = el('button', 'mb-o');
          b.type = 'button';
          b.appendChild(document.createTextNode(o));
          if (it.optAr && it.optAr[n]) b.appendChild(el('small', null, it.optAr[n]));
          b.onclick = function () {
            if (done) return;
            done = true;
            if (n === it.a) { b.className = 'mb-o ok'; score++; }
            else {
              b.className = 'mb-o no';
              var right = box.querySelectorAll('.mb-o')[it.a];
              if (right) right.className = 'mb-o ok';
            }
            i++;
            var nx = el('button', 'mb-b', i >= qs.length ? 'شوف النتيجة' : 'السؤال اللي بعده');
            nx.type = 'button'; nx.onclick = next;
            box.appendChild(nx);
          };
          box.appendChild(b);
        });
        stage.appendChild(box);
      }
    }

    host.insertBefore(wrap, host.firstChild);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else setTimeout(mount, 400);
  window.addEventListener('load', function () { setTimeout(mount, 700); });
})();
