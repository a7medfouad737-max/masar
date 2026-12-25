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

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }

  var files = FILES.filter(function (f) { return f.subject === sid && SUMM[f.id] && SUMM[f.id].length; });

  document.title = 'ملخصات ' + subj.name + ' · مسار';
  document.getElementById('smTitle').textContent = 'ملخصات ' + subj.name;
  var back = document.getElementById('smBack');
  back.href = 'subject.html?subject=' + sid;
  back.textContent = 'رجوع لـ' + subj.name;

  var lead = document.getElementById('smLead');
  lead.textContent = files.length
    ? 'ملخصات ' + ar(files.length) + ' محاضرة في صفحة واحدة — نفس الملخص اللي في آخر كل درس.'
    : 'لسه مفيش ملخصات للمادة دي.';

  var host = document.getElementById('sumHost');
  if (!files.length) return;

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
