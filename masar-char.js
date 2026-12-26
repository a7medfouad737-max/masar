/* مسار — شخصية كل مادة جوه صفحة المحاضرة (SVG مرسوم، سطر واحد مفيد) */
(function () {
  if (!document.body || document.body.dataset.page !== 'lesson') return;

  var CH = {
    quality:   { name: 'الدكتور جد',   hat: 'none',    glasses: true,  item: 'pointer' },
    anatomy:   { name: 'مرشد الرحلة',  hat: 'pith',    glasses: false, item: 'map' },
    physics:   { name: 'عالم التجارب', hat: 'none',    glasses: true,  item: 'atom' },
    chem:      { name: 'باحث المعمل',  hat: 'none',    glasses: true,  item: 'flask', goggles: true },
    mechanics: { name: 'المهندس',      hat: 'hard',    glasses: false, item: 'wrench' },
    infection: { name: 'حارس الوقاية', hat: 'none',    glasses: false, item: 'shield', mask: true },
    math:      { name: 'أستاذ الحساب', hat: 'cap',     glasses: true,  item: 'ruler' },
    rights:    { name: 'المحامي',      hat: 'none',    glasses: false, item: 'scales', tie: true }
  };

  var FALLBACK = {
    quality: 'الجودة مش كلام كبير: اتفق على اللي هتعمله، اعمله صح من أول مرة، وقيسه.',
    anatomy: 'خُد المحاضرة قطعة قطعة: الشكل، الوظيفة، وبعدها الصورة اللي بتوضّح الاتنين.',
    physics: 'قبل أي قانون: حدّد المعطيات والوحدة، وبعدها طبّق — الوحدات بتقولك إجابتك صح ولا لأ.',
    chem: 'كل تفاعل له منطق: مين بيدّي إلكترون ومين بياخد، والباقي حساب.',
    mechanics: 'ارسم الجسم لوحده، حُط كل القوى عليه، وبعدها اكتب المعادلة — الرسم نص الحل.',
    infection: 'أي عدوى محتاجة سلسلة؛ اقطع حلقة واحدة منها والسلسلة كلها تقع.',
    math: 'اكتب القانون الأول، عوّض بالأرقام بعد كده، وراجع الوحدة في الآخر.',
    rights: 'كل حق وراه وثيقة وسنة؛ اربط المبدأ بالمعاهدة اللي بتحميه.'
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function strip(s) {
    return String(s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function short(s, n) {
    s = strip(s);
    if (s.length <= n) return s;
    var cut = s.slice(0, n), sp = cut.lastIndexOf(' ');
    return (sp > n * 0.6 ? cut.slice(0, sp) : cut).replace(/[،,.;:]+$/, '') + '…';
  }

  function item(kind, col) {
    var g = '<g transform="translate(3,92)" stroke="#151515" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">';
    if (kind === 'pointer') g += '<path d="M6 40L22 6" stroke-width="3.4"/><circle cx="5" cy="42" r="5" fill="#FFD9B8"/>';
    if (kind === 'map') g += '<rect x="2" y="14" width="26" height="20" rx="3" fill="#FFF6E9" transform="rotate(-8 15 24)"/><path d="M8 22h14M8 28h9" stroke-width="2.2" transform="rotate(-8 15 24)"/>';
    if (kind === 'flask') g += '<path d="M10 8h14l-4 12v10H14V20z" fill="#DFF3FF"/><path d="M9 30h18" stroke-width="3.2"/><circle cx="17" cy="24" r="2" fill="'+col+'" stroke="none"/>';
    if (kind === 'atom') g += '<circle cx="16" cy="22" r="4" fill="'+col+'"/><ellipse cx="16" cy="22" rx="14" ry="6" fill="none" transform="rotate(35 16 22)"/><ellipse cx="16" cy="22" rx="14" ry="6" fill="none" transform="rotate(-35 16 22)"/>';
    if (kind === 'wrench') g += '<path d="M8 34l12-12 4 4-12 12z" fill="#E7E2D8"/><circle cx="24" cy="14" r="7" fill="#E7E2D8"/><circle cx="24" cy="14" r="3" fill="#FFFDF5"/>';
    if (kind === 'shield') g += '<path d="M16 6l13 5v11c0 8-6 12-13 15-7-3-13-7-13-15V11z" fill="#EAFBF8"/><path d="M16 16v9M11.5 20.5h9" stroke-width="3"/>';
    if (kind === 'ruler') g += '<rect x="2" y="14" width="30" height="11" rx="2" fill="#FFF1D6"/><path d="M8 14v5M14 14v7M20 14v5M26 14v7" stroke-width="2"/>';
    if (kind === 'scales') g += '<path d="M17 8v26M7 34h20"/><path d="M6 14h22"/><path d="M6 14l-4 9h8z" fill="#FFF1D6"/><path d="M28 14l-4 9h8z" fill="#FFF1D6"/>';
    return g + '</g>';
  }

  function svg(id, col) {
    var c = CH[id] || CH.quality;
    var shirt = col || '#C98A2B';
    var s = '<svg viewBox="0 0 120 158" xmlns="http://www.w3.org/2000/svg">';
    s += '<ellipse cx="62" cy="153" rx="33" ry="5" fill="rgba(21,21,21,.12)"/>';
    s += '<path d="M36 153V110q0-16 16-20h20q16 4 16 20v43z" fill="#FFFFFF" stroke="#151515" stroke-width="4.2" stroke-linejoin="round"/>';
    s += '<path d="M54 90h16v17l-8 11-8-11z" fill="' + shirt + '" stroke="#151515" stroke-width="3.2" stroke-linejoin="round"/>';
    s += '<path d="M38 153v-40q0-12 12-16" fill="none" stroke="#151515" stroke-width="4" stroke-linecap="round"/>';
    s += '<path d="M86 153v-40q0-12-12-16" fill="none" stroke="#151515" stroke-width="4" stroke-linecap="round"/>';
    s += '<circle cx="62" cy="58" r="28" fill="#FFD9B8" stroke="#151515" stroke-width="4.2"/>';
    s += '<path d="M35 56q1-30 27-30t27 30q-4-7-8-8-6 6-19 6t-19-6q-4 1-8 8z" fill="#4A3B31" stroke="#151515" stroke-width="3.8" stroke-linejoin="round"/>';

    if (c.hat === 'pith') {
      s += '<path d="M38 42q0-20 24-20t24 20z" fill="#E7B93F" stroke="#151515" stroke-width="3.6" stroke-linejoin="round"/>';
      s += '<ellipse cx="62" cy="42" rx="32" ry="5.5" fill="#F2CE6A" stroke="#151515" stroke-width="3.6"/>';
    }
    if (c.hat === 'hard') {
      s += '<path d="M40 44q0-21 22-21t22 21z" fill="#F2762E" stroke="#151515" stroke-width="3.6" stroke-linejoin="round"/>';
      s += '<rect x="33" y="41" width="58" height="8" rx="4" fill="#F2762E" stroke="#151515" stroke-width="3.4"/>';
      s += '<path d="M56 24v18" stroke="#151515" stroke-width="3"/>';
    }
    if (c.hat === 'cap') {
      s += '<path d="M38 46q0-20 24-20t24 20z" fill="' + shirt + '" stroke="#151515" stroke-width="3.6" stroke-linejoin="round"/>';
      s += '<path d="M86 46h11a4 4 0 0 1 0 8H78" fill="' + shirt + '" stroke="#151515" stroke-width="3.4" stroke-linejoin="round"/>';
    }

    if (c.glasses || c.goggles) {
      var lens = c.goggles ? '#DFF3FF' : '#FFFFFF';
      s += '<circle cx="52" cy="60" r="8.5" fill="' + lens + '" stroke="#151515" stroke-width="3.2"/>';
      s += '<circle cx="72" cy="60" r="8.5" fill="' + lens + '" stroke="#151515" stroke-width="3.2"/>';
      s += '<path d="M60.5 60h3" stroke="#151515" stroke-width="3.2"/>';
    }
    s += '<circle cx="52" cy="60" r="3.2" fill="#151515"/><circle cx="72" cy="60" r="3.2" fill="#151515"/>';
    s += '<circle cx="53.2" cy="58.6" r="1" fill="#fff"/><circle cx="73.2" cy="58.6" r="1" fill="#fff"/>';
    if (c.mask) {
      s += '<path d="M46 66q16-5 32 0v9q-16 8-32 0z" fill="#FFFFFF" stroke="#151515" stroke-width="3.2" stroke-linejoin="round"/>';
      s += '<path d="M46 70h-6M78 70h6" stroke="#151515" stroke-width="2.6"/>';
    } else {
      s += '<path d="M54 70q8 6 16 0" fill="none" stroke="#151515" stroke-width="3.2" stroke-linecap="round"/>';
    }
    s += '<path d="M38 128q-10 4-18 0" fill="none" stroke="#151515" stroke-width="4" stroke-linecap="round"/>';
    s += '<circle cx="16" cy="126" r="6.5" fill="#FFD9B8" stroke="#151515" stroke-width="3.2"/>';
    s += item(c.item, shirt);
    return s + '</svg>';
  }

  var ARABIC = /[\u0600-\u06FF]/;
  function pick(b) {
    if (!b) return '';
    if (b.ar && ARABIC.test(b.ar)) return b.ar;
    if (b.en && ARABIC.test(b.en)) return b.en;
    return '';
  }
  function trim(s) {
    s = strip(s);
    if (!s) return '';
    var m = s.match(/^(.{24,104}?)[.\u061F!]/);
    if (m) return m[1].replace(/[\u060C,.;:\s]+$/, '');
    return short(s, 96);
  }
  function line(f) {
    var L = (window.LESSONS || {})[f.id], i, t, b;
    if (L && L.blocks) {
      for (i = 0; i < L.blocks.length; i++) {
        b = L.blocks[i];
        if (b.t === 'lead') { t = trim(pick(b)); if (t) return t; }
      }
      for (i = 0; i < L.blocks.length; i++) {
        t = trim(pick(L.blocks[i])); if (t) return t;
      }
    }
    return FALLBACK[f.subject] || 'خطوة صغيرة كل يوم، وبكرة تلاقي المنهج خلص.';
  }

  function insert() {
    var body = document.getElementById('lbody');
    var lid = document.body.dataset.lid;
    if (!body || !lid) return;
    var old = document.querySelector('.charbox');
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var f = (window.FILES || []).filter(function (x) { return x.id === lid; })[0];
    if (!f) return;
    var s = (window.SUBJECTS || []).filter(function (x) { return x.id === f.subject; })[0] || {};
    var c = CH[f.subject] || CH.quality;

    var box = document.createElement('div');
    box.className = 'charbox';
    box.style.setProperty('--c', s.color || '#C98A2B');
    box.innerHTML = '<div class="cc">' + svg(f.subject, s.color) + '</div>' +
      '<div class="bub"><span class="who">' + esc(c.name) + '</span>' +
      '<span class="say">' + esc(line(f)) + '</span></div>';
    var head = document.getElementById('lhead');
    if (head && head.parentNode) head.insertAdjacentElement('afterend', box);
    else body.parentNode.insertBefore(box, body);
  }

  window.MASAR_CHAR_SVG = svg;

  function start() {
    insert();
    var head = document.getElementById('lhead');
    if (head) new MutationObserver(function () { requestAnimationFrame(insert); })
      .observe(head, { childList: true, subtree: true });
    setTimeout(insert, 400);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
