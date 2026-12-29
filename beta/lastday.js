/* مسار — مراجعة آخر يوم: ملخّص من محتوى الدروس نفسه (أهم النقاط + الكويزات) */
(function () {
  'use strict';
  var S = new URLSearchParams(location.search);
  var sid = S.get('subject') || '';
  var head = document.getElementById('rhead'), body = document.getElementById('rbody'), foot = document.getElementById('rfoot');
  if (!head || !body) return;

  var clean = function (h) { return String(h || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); };
  var ADMIN = /بطاقة المقرر|الأهداف|مخرجات التعلم|المراجع|المصادر|توزيع الدرجات|التقييم|المتطلبات/;
  var words = function (h) { var t = clean(h); return t ? t.split(/\s+/).length : 0; };

  function subjName(id) {
    var s = (window.SUBJECTS || []).filter(function (x) { return x.id === id; })[0];
    return s ? s.name : id;
  }
  function filesOf(id) {
    return (window.FILES || []).filter(function (f) {
      var L = window.LESSONS[f.id];
      if (f.subject !== id || !L) return false;
      return (L.blocks && L.blocks.length) || (L.quiz && L.quiz.length);
    });
  }
  function num(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }

  /* ---- build the outline of one lecture from its own blocks ---- */
  function outline(fid) {
    var L = window.LESSONS[fid] || {};
    var blocks = L.blocks || [];
    var pts = [], steps = [], warns = [], heading = '';
    blocks.forEach(function (b) {
      if (b.t === 'h') heading = b.en || b.ar || '';
      else if (b.t === 'defs') {
        if (ADMIN.test(clean(heading))) return;
        (b.items || []).forEach(function (it) {
          var term = it[0], rest = it.slice(1).filter(function (x) { return clean(x); });
          var def = rest.length ? rest[rest.length - 1] : '';
          if (clean(term) && clean(def)) pts.push({ k: term, v: def, sec: clean(heading) });
        });
      } else if (b.t === 'steps') {
        var items = (b.items || []).map(function (x) { return x[0]; }).filter(function (x) { return clean(x); });
        if (items.length) steps.push({ sec: clean(heading), items: items });
      } else if (b.t === 'warn') {
        var w = b.ar || b.en; if (clean(w)) warns.push(w);
      } else if (b.t === 'text') {
        var tx = b.ar || b.en;
        if (clean(tx) && clean(tx).length > 40) warns.push(tx);
      }
    });
    if (pts.length > 14) pts = pts.slice(0, 14);
    return { pts: pts, steps: steps, warns: warns, quiz: (L.quiz || []) };
  }

  /* ---- render ---- */
  function card(f, o, idx) {
    var n = o.pts.length;
    var html = '<div class="qcard" style="margin:0 0 16px">' +
      '<div class="rq-src">محاضرة ' + num(idx + 1) + '</div>' +
      '<h2 style="font-size:19px;margin:2px 0 12px">' + (f.titleAr || f.title) + '</h2>';

    if (n) {
      html += '<div class="ld-sec"><span>أهم النقاط</span><i>' + num(n) + '</i></div><ul class="ld-ul">' +
        o.pts.map(function (p) {
          return '<li><b>' + p.k + '</b><span>' + p.v + '</span></li>';
        }).join('') + '</ul>';
    }
    if (o.steps.length) {
      html += o.steps.map(function (s) {
        return '<div class="ld-sec"><span>' + (s.sec || 'خطوات') + '</span><i>' + num(s.items.length) + '</i></div>' +
          '<ol class="ld-ol">' + s.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>';
      }).join('');
    }
    if (o.warns.length) {
      html += '<div class="ld-sec warn"><span>خد بالك</span></div><ul class="ld-ul warn">' +
        o.warns.slice(0, 4).map(function (w) { return '<li><span>' + w + '</span></li>'; }).join('') + '</ul>';
    }
    if (o.quiz.length) {
      html += '<div class="ld-qz" hidden><div class="ld-sec"><span>كويز المحاضرة</span><i>' + num(o.quiz.length) + ' سؤال</i></div>' +
        o.quiz.map(function (q, i) {
          var ok = q.opts && q.opts[q.a] != null ? q.opts[q.a] : '';
          return '<div class="ld-q"><div class="ld-qq">' + num(i + 1) + '. ' + q.q + '</div>' +
            '<div class="ld-qa">الإجابة: <b>' + ok + '</b>' + (q.exAr || q.ex ? '<i>' + (q.exAr || q.ex) + '</i>' : '') + '</div></div>';
        }).join('') + '</div>' +
        '<button class="btn ghost ld-toggle" style="width:100%;margin-top:12px">اعرض كويز المحاضرة (' + num(o.quiz.length) + ')</button>';
    }
    html += '</div>';
    return html;
  }

  function renderSubject(id) {
    var fs = filesOf(id);
    var outs = fs.map(function (f) { return { f: f, o: outline(f.id) }; });
    var w = 0, qn = 0;
    outs.forEach(function (x) {
      x.o.pts.forEach(function (p) { w += words(p.k) + words(p.v); });
      x.o.steps.forEach(function (s) { s.items.forEach(function (i) { w += words(i); }); });
      qn += x.o.quiz.length;
    });
    var mins = Math.max(3, Math.round(w / 200));
    document.title = 'مراجعة آخر يوم · ' + subjName(id) + ' · مسار';

    head.innerHTML = '<div class="lhead">' +
      '<div class="kicker">مراجعة آخر يوم</div>' +
      '<h1>مراجعة آخر يوم — ' + subjName(id) + '</h1>' +
      '<div class="meta"><span class="chip">' + num(fs.length) + ' محاضرة</span>' +
      '<span class="chip">~' + num(mins) + ' دقيقة قراية</span>' +
      '<span class="chip">' + num(qn) + ' سؤال جاهز</span></div>' +
      '<p class="hint" style="margin:10px 2px 0;font-size:13px;color:var(--ink-soft)">كل اللي هنا متجمّع من محتوى محاضراتك على الموقع نفسه: التعريفات والخطوات والكويزات. مفيش حاجة مضافة من برّه.</p>' +
      '</div>';

    body.innerHTML = outs.map(function (x, i) { return card(x.f, x.o, i); }).join('') +
      '<div class="qcard" style="text-align:center"><b style="display:block;margin-bottom:10px">جاهز تجرّب؟</b>' +
      '<a class="btn terra" style="width:100%;margin-bottom:8px" href="exam.html">امتحان محاكاة للفايل</a>' +
      '<a class="btn ghost" style="width:100%" href="subject.html?subject=' + id + '">كل محاضرات المادة</a></div>';

    if (foot) foot.innerHTML = window.footerHTML ? window.footerHTML() : '';

    body.querySelectorAll('.ld-toggle').forEach(function (b) {
      b.onclick = function () {
        var qz = b.previousElementSibling;
        var open = !qz.hasAttribute('hidden');
        if (open) { qz.setAttribute('hidden', ''); b.textContent = 'اعرض كويز المحاضرة'; }
        else { qz.removeAttribute('hidden'); b.textContent = 'اقفل الكويز'; }
      };
    });
  }

  function renderIndex() {
    document.title = 'مراجعة آخر يوم · مسار';
    var subs = (window.SUBJECTS || []).filter(function (s) { return filesOf(s.id).length; });
    head.innerHTML = '<div class="lhead"><div class="kicker">آخر يوم</div><h1>مراجعة آخر يوم</h1>' +
      '<p class="hint" style="margin:8px 2px 0;font-size:13px;color:var(--ink-soft)">اختار المادة، واقرا ملخّصها في دقايق: أهم النقاط + كويزات المحاضرات.</p></div>';
    body.innerHTML = '<div class="grid">' + subs.map(function (s) {
      var fs = filesOf(s.id);
      return '<a class="card" href="lastday.html?subject=' + s.id + '" style="display:block;padding:16px;text-decoration:none">' +
        '<b style="display:block;font-size:17px;color:var(--ink)">' + s.name + '</b>' +
        '<span style="font-size:12px;color:var(--ink-soft)">' + num(fs.length) + ' محاضرة</span></a>';
    }).join('') + '</div>';
    if (foot) foot.innerHTML = window.footerHTML ? window.footerHTML() : '';
  }

  if (sid) renderSubject(sid); else renderIndex();
})();
