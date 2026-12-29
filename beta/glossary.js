/* مسار — قاموس المصطلحات: إنجليزي ↔ عربي مع بحث، لكل مادة أو للموقع كله. */
(function () {
  'use strict';
  if (typeof SUBJECTS === 'undefined' || typeof MASAR_TERMS === 'undefined') return;

  var ALL = MASAR_TERMS;
  var q = location.search.match(/[?&]subject=([^&]+)/);
  var sid = q ? decodeURIComponent(q[1]) : '';

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }

  var subj = sid ? SUBJECTS.filter(function (s) { return s.id === sid; })[0] : null;
  var pool = subj ? ALL.filter(function (t) { return t.s === subj.id; }) : ALL;

  var title = document.getElementById('glTitle');
  var back = document.getElementById('glBack');
  var count = document.getElementById('glCount');
  var list = document.getElementById('glList');
  var input = document.getElementById('glQ');

  if (subj) {
    title.textContent = 'قاموس ' + subj.name;
    back.href = 'subject.html?subject=' + subj.id;
    back.textContent = 'رجوع لـ' + subj.name;
  } else {
    title.textContent = 'قاموس المصطلحات';
    back.href = 'index.html';
    back.textContent = 'الرئيسية';
  }

  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[\u064B-\u0652\u0640]/g, '').trim();
  }

  function card(t) {
    var a = document.createElement('article');
    a.className = 'gl-card';

    var head = document.createElement('div');
    head.className = 'gl-h';

    var en = document.createElement('span');
    en.className = 'gl-en';
    en.setAttribute('dir', 'ltr');
    en.textContent = t.en;

    var arT = document.createElement('span');
    arT.className = 'gl-ar';
    arT.textContent = t.ar;

    head.appendChild(en);
    head.appendChild(arT);
    a.appendChild(head);

    if (t.def) {
      var p = document.createElement('p');
      p.className = 'gl-def';
      p.textContent = t.def;
      a.appendChild(p);
    }

    var link = document.createElement('a');
    link.className = 'gl-src';
    link.href = 'lesson.html?subject=' + t.s + '&id=' + t.id;
    link.textContent = (t.lt || '') + ' · ' + (t.sn || '');
    a.appendChild(link);

    return a;
  }

  function paint() {
    var term = norm(input.value);
    var rows = term ? pool.filter(function (t) {
      return norm(t.en).indexOf(term) > -1 || norm(t.ar).indexOf(term) > -1 || norm(t.def).indexOf(term) > -1;
    }) : pool;

    count.textContent = term
      ? ar(rows.length) + ' نتيجة من ' + ar(pool.length) + ' مصطلح'
      : ar(pool.length) + ' مصطلح';

    list.innerHTML = '';
    if (!rows.length) {
      var p = document.createElement('p');
      p.className = 'gl-empty';
      p.textContent = 'مفيش مصطلح بالكلمة دي. جرّب كلمة تانية.';
      list.appendChild(p);
      return;
    }
    var frag = document.createDocumentFragment();
    rows.slice(0, 400).forEach(function (t) { frag.appendChild(card(t)); });
    list.appendChild(frag);
  }

  input.addEventListener('input', paint);
  paint();
})();
