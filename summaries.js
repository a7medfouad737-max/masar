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
  var sid = q ? decodeURIComponent(q[1]) : 'quality';

  var subj = SUBJECTS.filter(function (s) { return s.id === sid; })[0] || SUBJECTS[0];
  if (!subj) return;
  sid = subj.id;

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '0123456789'[+d]; }); }

  var files = FILES.filter(function (f) { return f.subject === sid && SUMM[f.id] && SUMM[f.id].length; });

  document.title = 'ملخصات ' + subj.name + ' · مسار';
  document.getElementById('smTitle').textContent = 'ملخصات ' + subj.name;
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
