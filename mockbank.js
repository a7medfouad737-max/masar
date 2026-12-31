/* masarPlural ممكن تكون معرّفة في صفحة تانية — دي نسخة احتياطية عشان الصفحة ما تقعش */
if (typeof window.masarPlural !== 'function') {
  window.masarPlural = function (n, one, two, few, many, fmt) {
    var f = fmt || function (x) { return String(x); };
    if (n === 1) return one;
    if (n === 2) return two;
    if (n >= 3 && n <= 10) return f(n) + ' ' + few;
    return f(n) + ' ' + many;
  };
  var masarPlural = window.masarPlural;
}
/* مسار — بنك أسئلة المحاضرات (الامتحان المحاكي)
   بيقرا window.MASAR_QBANK (من qbank.js) وبيعرض كويز لكل محاضرة.
   مستقل تمامًا عن باقي صفحات الكويز. */
(function () {
  'use strict';

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '0123456789'[+d]; }); }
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
      '.mb-h{display:flex;align-items:baseline;gap:8px;margin-bottom:10px;flex-wrap:wrap}' +
      '.mb-h b{font-size:17px;font-weight:800;color:var(--ink,#23235B)}' +
      '.mb-h span{font-size:12px;font-weight:700;color:var(--ink-soft,#4A4A72)}' +
      '.mb-tabs{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:10px}' +
      '.mb-tab{background:var(--paper,#FFFDF9);border:1px solid var(--line,rgba(35,35,91,.10));' +
      'color:var(--ink-soft,#4A4A72);border-radius:999px;padding:7px 13px;font:inherit;font-size:13px;' +
      'font-weight:700;cursor:pointer;box-shadow:0 6px 14px -12px rgba(35,35,91,.5)}' +
      '.mb-tab.on{background:var(--ink,#23235B);border-color:var(--ink,#23235B);color:#FFF3E2}' +
      '.mb-les{display:flex;flex-wrap:wrap;gap:8px}' +
      '.mb-l{background:var(--paper,#FFFDF9);border:1px solid var(--line,rgba(35,35,91,.10));' +
      'color:var(--ink,#23235B);border-radius:14px;padding:9px 13px;font:inherit;font-size:13px;' +
      'font-weight:700;cursor:pointer;text-align:right;box-shadow:0 10px 22px -18px rgba(35,35,91,.35)}' +
      '.mb-l small{display:block;color:var(--ink-soft,#4A4A72);font-size:11px;font-weight:600;margin-top:2px}' +
      '.mb-q{background:var(--paper,#FFFDF9);border:1px solid var(--line,rgba(35,35,91,.10));border-radius:20px;' +
      'padding:15px;margin-top:12px;box-shadow:0 12px 30px -18px rgba(35,35,91,.35)}' +
      '.mb-qt{color:var(--ink,#23235B);font-size:15px;font-weight:800;line-height:1.55;margin-bottom:3px}' +
      '.mb-qa{color:var(--ink-soft,#4A4A72);font-size:13.5px;font-weight:600;margin-bottom:11px;line-height:1.85}' +
      '.mb-o{display:block;width:100%;text-align:right;background:var(--cream,#FFF7ED);' +
      'border:1px solid var(--line,rgba(35,35,91,.10));border-radius:14px;color:var(--ink,#23235B);' +
      'padding:11px 12px;font:inherit;font-size:14px;font-weight:600;margin-bottom:8px;cursor:pointer;line-height:1.6}' +
      '.mb-o small{display:block;color:var(--ink-soft,#4A4A72);font-size:12px;font-weight:600;margin-top:3px}' +
      '.mb-o.ok{border-color:#2E8B7A;background:#E6F3EF}' +
      '.mb-o.no{border-color:#D9553A;background:#FBEAE3}' +
      '.mb-f{color:var(--ink-soft,#4A4A72);font-size:12.5px;font-weight:700;margin-bottom:6px}' +
      '.mb-b{background:var(--terra,#D9553A);color:#fff;border:0;border-radius:12px;padding:10px 18px;' +
      'font:inherit;font-size:14px;font-weight:800;cursor:pointer;margin-top:10px;' +
      'box-shadow:0 12px 24px -16px rgba(217,85,58,.9)}';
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
    var mx = document.createElement('a');
    mx.href = 'mock-exam.html';
    mx.textContent = '⏱ امتحان بالوقت — اختار عدد الأسئلة والمدة';
    mx.style.cssText = 'display:block;text-align:center;text-decoration:none;background:#23235B;color:#FFF3E2;' +
      'font-weight:800;font-size:14.5px;border-radius:16px;padding:13px;margin:0 0 12px';
    wrap.appendChild(head);
    wrap.appendChild(mx);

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
          var s = el('small', null, masarPlural(B[id].length, 'سؤال واحد', 'سؤالين', 'أسئلة', 'سؤال', ar));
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
