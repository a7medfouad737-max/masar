/* عدّ عربي صح: 1 «محاضرة واحدة» · 2 «محاضرتين» · 3-10 «محاضرات» · 11+ «محاضرة» */
function masarPlural(n, one, two, few, many, fmt) {
  fmt = fmt || function (x) { return String(x); };
  n = Math.abs(Number(n) || 0);
  var m = n % 100;
  if (n === 1) return one;
  if (n === 2) return two;
  if (m >= 3 && m <= 10) return fmt(n) + ' ' + few;
  return fmt(n) + ' ' + many;
}
/* مسار — صفحة «ملخصات المادة»
   بتجمع بلوك «ملخص المحاضرة» اللي في آخر كل درس في صفحة واحدة لكل مادة. */
(function () {
  'use strict';
  if (typeof FILES === 'undefined' || typeof SUBJECTS === 'undefined') return;

  var SUMM = (typeof MASAR_SUMM !== 'undefined') ? MASAR_SUMM : {};
  var q = location.search.match(/[?&]subject=([^&]+)/);
  var sid = q ? decodeURIComponent(q[1]) : '';

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '0123456789'[+d]; }); }

  /* الصفحة دي بتخدم حالتين مختلفتين:
     - من غير ?subject  → «الملخصات الصوتية» (من القائمة): قائمة صوتية لكل مادة.
     - مع ?subject=…    → «ملخصات مادة …» (من صفحة المادة): الملخصات المكتوبة. */
  if (!sid) { audioPage(); return; }

  /* ---------- صفحة «الملخصات الصوتية» (من غير مادة محددة) ---------- */
  function noAudio() {
    var p2 = document.createElement('p');
    p2.className = 'sm-noau';
    p2.textContent = 'الملخص الصوتي مش متاح للمحاضرة دي — الملخص النصي موجود في صفحة المادة.';
    return p2;
  }

  function audioPage() {
    document.title = 'الملخصات الصوتية · مسار';
    document.getElementById('smTitle').textContent = 'الملخصات الصوتية';
    var back = document.getElementById('smBack');
    back.href = 'index.html';
    back.textContent = 'الرئيسية';

    var subs = SUBJECTS.filter(function (x) {
      return FILES.some(function (f) { return f.subject === x.id && SUMM[f.id] && SUMM[f.id].length; });
    });
    var total = FILES.filter(function (f) { return SUMM[f.id] && SUMM[f.id].length; }).length;

    document.getElementById('smLead').textContent =
      'ملخص كل محاضرة تسمعه بدل ما تقرا — ' +
      masarPlural(total, 'محاضرة واحدة', 'محاضرتين', 'محاضرات', 'محاضرة', ar) + ' في ' +
      masarPlural(subs.length, 'مادة واحدة', 'مادتين', 'مواد', 'مادة', ar) + '.';

    var subsHost = document.getElementById('smSubs');
    if (subsHost) {
      subsHost.innerHTML = subs.map(function (x) {
        return '<a href="summaries.html?subject=' + encodeURIComponent(x.id) + '">' + x.name + '</a>';
      }).join('');
    }

    var host = document.getElementById('sumHost');
    host.innerHTML = '';
    subs.forEach(function (x) {
      var fs2 = FILES.filter(function (f) { return f.subject === x.id && SUMM[f.id] && SUMM[f.id].length; });
      if (!fs2.length) return;
      var sec = document.createElement('section');
      sec.className = 'sm-sec';
      var h = document.createElement('h2');
      h.className = 'sm-sech';
      h.innerHTML = '<a href="summaries.html?subject=' + encodeURIComponent(x.id) + '">' + x.name
        + '</a><span>' + ar(fs2.length) + ' محاضرة</span>';
      sec.appendChild(h);
      fs2.forEach(function (f) {
        var row = document.createElement('div');
        row.className = 'sm-row';
        var t = document.createElement('div');
        t.className = 'sm-rowt';
        t.textContent = f.title;
        var au = document.createElement('audio');
        au.controls = true; au.preload = 'metadata'; au.className = 'sm-au';
        au.src = 'audio/' + f.id + '.mp3';
        au.onerror = function () { if (au.parentNode) au.parentNode.replaceChild(noAudio(), au); };
        row.appendChild(t); row.appendChild(au);
        sec.appendChild(row);
      });
      host.appendChild(sec);
    });
  }

  var subj = SUBJECTS.filter(function (s) { return s.id === sid; })[0] || SUBJECTS[0];
  if (!subj) return;
  sid = subj.id;

  var files = FILES.filter(function (f) { return f.subject === sid && SUMM[f.id] && SUMM[f.id].length; });

  document.title = 'ملخصات مادة ' + subj.name + ' · مسار';
  document.getElementById('smTitle').textContent = 'ملخصات مادة ' + subj.name;
  /* تاب الهيدر فوق كان ثابت على «الملخصات الصوتية» في الحالتين.
     الهيدر بيتبني بعدنا (masar-redesign.js متأخر)، فبنستنى لحد ما يظهر. */
  (function chip() {
    var c = document.querySelector('.v2-top-title');
    if (c) { c.textContent = 'ملخصات المادة'; return; }
    if ((chip.n = (chip.n || 0) + 1) > 40) return;
    setTimeout(chip, 120);
  })();
  var back = document.getElementById('smBack');
  back.href = 'subject.html?subject=' + sid;
  back.textContent = 'رجوع لـ' + subj.name;

  var lead = document.getElementById('smLead');
  lead.textContent = files.length
    ? 'ملخصات ' + masarPlural(files.length, 'محاضرة واحدة', 'محاضرتين', 'محاضرات', 'محاضرة', ar) + ' في صفحة واحدة — نفس الملخص اللي في آخر كل درس.'
    : 'لسه مفيش ملخصات للمادة دي.';

  var host = document.getElementById('sumHost');

  /* شريط المواد: الطالب يختار المادة من غير ما يرجع للمواد */
  var subsHost = document.getElementById('smSubs');
  if (subsHost) {
    var withSumm = SUBJECTS.filter(function (x) {
      return FILES.some(function (f) { return f.subject === x.id && SUMM[f.id] && SUMM[f.id].length; });
    });
    /* المادة اللي إحنا فيها تيجي الأول عشان ما تحتاجش سكرول عشان تشوفها */
    withSumm.sort(function (a, b) { return (b.id === sid) - (a.id === sid); });
    subsHost.innerHTML = withSumm.map(function (x) {
      var on = x.id === sid ? ' class="on" aria-current="page"' : '';
      return '<a href="summaries.html?subject=' + encodeURIComponent(x.id) + '"' + on + '>' + x.name + '</a>';
    }).join('');
  }

  if (!files.length) {
    host.innerHTML = '<div class="sm-none"><b>لسه مفيش ملخصات للمادة دي</b>'
      + '<p>الملخصات بتتولد من بلوك «ملخص المحاضرة» اللي في آخر كل درس.</p></div>';
    return;
  }

  files.forEach(function (f, i) {
    var art = document.createElement('article');
    art.className = 'sm-card';
    art.id = 'sm-' + f.id;

    var head = document.createElement('div');
    head.className = 'sm-h';

    var num = document.createElement('span');
    num.className = 'sm-n';
    num.textContent = ar(i + 1);

    var h = document.createElement('h2');
    h.className = 'sm-t';
    h.textContent = f.title;

    head.appendChild(num);
    head.appendChild(h);
    art.appendChild(head);

    /* مشغل الصوت: الملخص الصوتي للمحاضرة لو موجود في audio/<id>.mp3 */
    var au = document.createElement('audio');
    var auLbl = document.createElement('div');
    auLbl.className = 'sm-aulbl';
    auLbl.textContent = 'اسمع الملخص';
    art.appendChild(auLbl);
    au.controls = true; au.preload = 'metadata'; au.className = 'sm-au';
    au.src = 'audio/' + f.id + '.mp3';
    au.onerror = function () {
      if (!au.parentNode) return;
      var note = document.createElement('p');
      note.className = 'sm-noau';
      note.textContent = 'الملخص الصوتي مش متاح للمحاضرة دي — الملخص النصي تحت.';
      au.parentNode.replaceChild(note, au);
    };
    art.appendChild(au);

    var ul = document.createElement('ul');
    ul.className = 'sm-l';
    SUMM[f.id].forEach(function (p) {
      var li = document.createElement('li');
      if (p && typeof p === 'object') {
        var b = document.createElement('b');
        b.dir = 'ltr';
        b.textContent = p.en || '';
        var i2 = document.createElement('i');
        i2.dir = 'rtl';
        i2.textContent = p.ar || '';
        li.appendChild(b);
        li.appendChild(i2);
      } else {
        li.textContent = p;
      }
      ul.appendChild(li);
    });
    art.appendChild(ul);

    var go = document.createElement('a');
    go.className = 'sm-go';
    go.href = 'lesson.html?subject=' + sid + '&id=' + f.id;
    go.textContent = 'افتح المحاضرة كاملة';
    art.appendChild(go);

    host.appendChild(art);

  });
})();
