/* مسار · «نبض» — نظام عرض الشرح: بيحوّل بلوكات المحاضرة لأربع معالجات
   ١ كروت المفاهيم · ٢ المسار · ٣ لوحة المقارنة · ٤ سؤال وجواب في الآخر
   المحتوى كله من بلوكات المحاضرة نفسها (data.js) — مفيش حاجة مكتوبة هنا. */
(function () {
  'use strict';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; });
  }
  /* نص البلوكات جاي من data.js وفيه HTML جاهز (bdi وسبان) — بنسمح بـ bdi بس
     وبنشيل أي تاج تاني ونسيب نصه، عشان مفيش تاجات خام تظهر للطالب. */
  function rich(s) {
    var t = String(s == null ? '' : s);
    t = t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    t = t.replace(/<bdi\s+dir="(ltr|rtl)"\s*>/gi, function (_, dir) { return dir.toLowerCase() === 'ltr' ? '\u0001' : '\u0002'; });
    t = t.replace(/<\/bdi>/gi, '\u0003');
    t = t.replace(/<\/?(span|b|i|em|strong|small|br)[^>]*>/gi, ' ');
    t = t.replace(/<[^>]*>/g, '');
    t = esc(t.replace(/\s+/g, ' ').trim());
    return t.replace(/\u0001/g, '<bdi dir="ltr">').replace(/\u0002/g, '<bdi dir="rtl">').replace(/\u0003/g, '</bdi>');
  }
  function EN(s) { return '<bdi dir="ltr">' + rich(s) + '</bdi>'; }
  function RU(s) { return '<bdi dir="rtl">' + rich(s) + '</bdi>'; }

  var ICON = {
    plain: '<path d="M12 20c-4-2-6-5.5-6-9a6 6 0 0 1 12 0c0 3.5-2 7-6 9Z"/>',
    proc: '<path d="M4 5h16l-6 7v6l-4 2v-8z"/>',
    warn: '<path d="M12 4 3 19h18z"/><path d="M12 10v4M12 16.6h.01"/>',
    sig: '<path d="M12 4c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9Z"/>'
  };
  var KIND = { proc: ['Process', 'عملية'], warn: ['Warning', 'تحذير'], sig: ['Signal', 'إشارة'] };
  function icon(k) {
    return '<span class="dic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + ICON[k || 'plain'] + '</svg></span>';
  }
  function tag(k) {
    var t = KIND[k]; if (!t) return '';
    return '<span class="dtag">' + EN(t[0]) + ' <span class="ta">· ' + t[1] + '</span></span>';
  }

  /* تقطيع النص لوحدات مفيش واحدة أطول من سطرين */
  function splitUnits(text, max) {
    var parts = String(text || '').split(/(?<=[.!?])\s+/), out = [], cur = '';
    parts.forEach(function (p) {
      if (!p) return;
      if (!cur || (cur + ' ' + p).length <= max) { cur = cur ? cur + ' ' + p : p; }
      else { out.push(cur); cur = p; }
    });
    if (cur) out.push(cur);
    var fin = [];
    var BREAK = /\s(that|which|and|while|because|so|but|then|followed by|when|where|with)\s/gi;
    function hard(x) {
      x = String(x);
      var out2 = [];
      while (x.length > max) {
        var best = -1, m, re = new RegExp(BREAK.source, 'gi');
        while ((m = re.exec(x))) {
          var at = m.index;
          if (at >= max * 0.35 && at <= max * 0.98) best = at;
        }
        var cut = best;
        if (cut < 0) { cut = x.lastIndexOf(' ', max); if (cut <= 0) cut = max; }
        out2.push(x.slice(0, cut).trim());
        x = x.slice(cut).trim();
      }
      if (x) out2.push(x);
      return out2;
    }
    out.forEach(function (u) {
      if (u.length <= max) { fin.push(u); return; }
      var bits = u.split(/(?<=[,;:])\s+/), c = '';
      bits.forEach(function (b) {
        if (!c || (c + ' ' + b).length <= max) { c = c ? c + ' ' + b : b; }
        else { fin.push(c); c = b; }
      });
      if (c) fin.push(c);
    });
    var fin2 = [];
    fin.forEach(function (u) { if (u.length <= max) fin2.push(u); else hard(u).forEach(function (x) { fin2.push(x); }); });
    for (var k = 0; k < fin2.length - 1; k++) fin2[k] = fin2[k].replace(/[\s,;:\u060c]+$/, '');
    return fin2.length ? fin2 : [String(text || '')];
  }

  function kindOf(d) {
    var t = String(d[2] || '');
    if (/\b(under|controlled by|ADH|aldosterone)\b/i.test(t)) return 'sig';
    if (/^(Builds|Reabsorbs|Fine-tunes|Filters|Takes back|Balances|Collects|Pours|Stimulates|Turns)\b/i.test(t)) return 'proc';
    return '';
  }

  /* ---- ١ · كروت ---- */
  function cardHtml(d) {
    var k = kindOf(d) || '';
    return '<div class="dcard' + (k ? ' ' + k : '') + '">' + icon(k)
      + '<div class="dbd">' + tag(k)
      + '<h4 class="dh4">' + EN(d[0]) + '</h4>'
      + (d[1] ? '<div class="dar">' + RU(d[1]) + '</div>' : '')
      + splitUnits(d[2], 76).map(function (u) { return '<p class="dp" dir="ltr">' + rich(u) + '</p>'; }).join('')
      + splitUnits(d[3], 58).map(function (u) { return '<div class="dar2">' + RU(u) + '</div>'; }).join('')
      + '</div></div>';
  }
  function cardsHtml(items) {
    return '<div class="dcards">' + items.map(cardHtml).join('') + '</div>';
  }

  /* ---- ٢ · مسار ---- */
  function pathHtml(items, introEn, introAr) {
    var h = '<div class="dpath">';
    if (introEn) h += '<div class="dintro">' + EN(introEn) + (introAr ? '<span class="gar">' + RU(introAr) + '</span>' : '') + '</div>';
    items.forEach(function (s, i) {
      if (i) h += '<div class="darrow">↓</div>';
      h += '<div class="dst' + (i === 0 ? ' first' : '') + '"><span class="sdn">' + ar(i + 1) + '</span>'
        + '<div class="sdt"><b>' + EN(s[0]) + '</b>' + (s[1] ? '<span>' + RU(s[1]) + '</span>' : '') + '</div></div>';
    });
    return h + '</div>';
  }

  /* ---- ٣ · لوحة مقارنة ---- */
  function isAB(head) {
    if (!head || head.length !== 2) return false;
    if (/^(what|how|why|where|when|which)\b/i.test(String(head[1] || ''))) return false;
    return String(head[0] || '').length <= 22 && String(head[1] || '').length <= 22;
  }
  function boardHtml(b) {
    var hAr = b.headAr || [], rows = b.rows || [];
    var longAttr = rows.some(function (r) { return Math.max(String(r[0] || '').length, String(r[1] || '').length) > 34; });
    if (isAB(b.head) && longAttr) {
      var hs = '<div class="dboard"><div class="dcmp">';
      rows.forEach(function (r) {
        hs += '<div class="dcr">';
        [0, 1].forEach(function (c) {
          var en = r[c], arm = r[c + 2];
          if (!en && !arm) return;
          hs += '<span class="sd ' + (c ? 'b' : 'a') + '"><i>' + EN(b.head[c]) + '</i>'
            + splitUnits(en, 62).map(function (u) { return '<b dir="ltr">' + rich(u) + '</b>'; }).join('')
            + (arm ? '<em>' + RU(arm) + '</em>' : '') + '</span>';
        });
        hs += '</div>';
      });
      hs += '</div>';
      if (rows[0]) {
        var en1 = (b.head[0] + ': ' + rows[0][0] + ' · ' + b.head[1] + ': ' + rows[0][1]);
        var ar1 = (hAr[0] ? hAr[0] + ': ' : '') + (rows[0][2] || '') + (hAr[1] ? ' · ' + hAr[1] + ': ' : ' · ') + (rows[0][3] || '');
        hs += '<div class="ddiff"><b>' + EN(en1) + '</b><span>' + RU(ar1) + '</span></div>';
      }
      return hs + '</div>';
    }
    if (isAB(b.head)) {
      var h = '<div class="dboard"><div class="dcols">';
      [0, 1].forEach(function (c) {
        h += '<div class="dcol ' + (c ? 'b' : 'a') + '"><span class="ccn">' + EN(b.head[c]) + '</span>'
          + (hAr[c] ? '<span class="cca">' + RU(hAr[c]) + '</span>' : '');
        rows.forEach(function (r) {
          var en = r[c], arm = r[c + 2];
          if (!en && !arm) return;
          h += '<span class="ccr">' + (en ? EN(en) : '') + (arm ? '<i>' + RU(arm) + '</i>' : '') + '</span>';
        });
        h += '</div>';
      });
      h += '</div>';
      if (rows[0]) {
        var en1 = (b.head[0] + ': ' + rows[0][0] + ' · ' + b.head[1] + ': ' + rows[0][1]);
        var ar1 = (hAr[0] ? hAr[0] + ': ' : '') + (rows[0][2] || '') + (hAr[1] ? ' · ' + hAr[1] + ': ' : ' · ') + (rows[0][3] || '');
        h += '<div class="ddiff"><b>' + EN(en1) + '</b><span>' + RU(ar1) + '</span></div>';
      }
      return h + '</div>';
    }
    /* صفوف مقابلة: فئة / وصف */
    return '<div class="drows">' + rows.map(function (r) {
      return '<div class="drow"><span class="dk"><b>' + EN(r[0]) + '</b>' + (r[2] ? '<i>' + RU(r[2]) + '</i>' : '') + '</span>'
        + '<span class="dv"><b>' + EN(r[1]) + '</b>' + (r[3] ? '<i>' + RU(r[3]) + '</i>' : '') + '</span></div>';
    }).join('') + '</div>';
  }

  /* ---- وحدات نص ---- */
  function unitsHtml(en, arm, max) {
    var us = splitUnits(en, max || 84);
    return '<div class="dunits"><div class="dunit">' + us.map(function (u) { return '<p dir="ltr">' + rich(u) + '</p>'; }).join('')
      + (arm ? '<div class="gar">' + RU(arm) + '</div>' : '') + '</div></div>';
  }
  function leadHtml(en, arm) {
    return '<div class="dlead"><p dir="ltr">' + rich(en) + '</p>'
      + (arm ? '<div class="gar">' + RU(arm) + '</div>' : '') + '</div>';
  }

  /* ---- ٤ · سؤال وجواب في آخر المحاضرة ---- */
  var STOP = { renal: 1, the: 1, and: 1, of: 1, a: 1, in: 1, to: 1, with: 1 };
  function toks(s) {
    return String(s || '').toLowerCase().replace(/[^a-z0-9\u0600-\u06FF ]+/g, ' ').split(/\s+/)
      .filter(function (w) { return w.length >= 3 && !STOP[w]; });
  }
  function defsOf(L) {
    var out = [];
    (L.blocks || []).forEach(function (b) {
      if (b.t !== 'defs') return;
      (b.items || []).forEach(function (d) {
        if (d && d[0]) out.push({ term: d[0], arTerm: d[1] || '', en: d[2] || '', ar: d[3] || '' });
      });
    });
    return out;
  }
  function matchDef(defs, text) {
    var t = toks(text), best = null, bestScore = 0;
    defs.forEach(function (d) {
      var dt = toks(d.term), sc = 0;
      dt.forEach(function (w) {
        if (t.some(function (x) { return x === w || (x.length > 4 && w.length > 4 && x.slice(0, 5) === w.slice(0, 5)); })) sc += 1;
      });
      if (sc > bestScore || (sc === bestScore && sc > 0 && best && d.term.length < best.term.length)) { best = d; bestScore = sc; }
    });
    return bestScore > 0 ? best : null;
  }
  function itemsOf(s) { return String(s || '').split(/\s*[,;\u00b7\u060c]\s*/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function ansHtml(q) {
    var ae = itemsOf(q.a), aa = itemsOf(q.aAr);
    if (ae.length > 1) {
      var li = ae.map(function (x, i) {
        var a2 = aa.length === ae.length ? aa[i] : '';
        return '<li><i>' + ar(i + 1) + '</i><bdi dir="ltr">' + rich(x) + '</bdi>' + (a2 ? '<span>' + RU(a2) + '</span>' : '') + '</li>';
      }).join('');
      return '<div class="dans"><ul class="dlist">' + li + '</ul></div>';
    }
    return '<div class="dans"><b>' + EN(q.a) + '</b>' + (q.aAr ? '<span>' + RU(q.aAr) + '</span>' : '') + '</div>';
  }

  function closingHtml(L) {
    var flash = L.flash || [], mistakes = L.mistakes || [], defs = defsOf(L);
    if (!flash.length && !mistakes.length) return '';
    var picked = [], used = {};
    flash.forEach(function (f) {
      var m = matchDef(defs, (f[0] || '') + ' ' + (f[1] || ''));
      if (!m || used[m.term] || !m.en) return;
      used[m.term] = 1;
      picked.push({ q: f[0], qAr: f[2], a: f[1], aAr: f[3], why: m.en, whyAr: m.ar, term: m.term, termAr: m.arTerm });
    });
    var sel = picked;
    if (picked.length > 3) sel = [picked[0], picked[Math.floor(picked.length / 2)], picked[picked.length - 1]];
    var h = '<div class="dsec"><span class="dn2">؟</span><h3><bdi dir="ltr">Questions</bdi><small>أسئلة</small></h3></div>';
    sel.forEach(function (q, i) {
      h += '<div class="dq"><div class="dqq"><span class="qk">' + ar(i + 1) + '</span><div class="qqt">'
        + '<b>' + EN(q.q) + '</b>' + (q.qAr ? '<span class="qar">' + RU(q.qAr) + '</span>' : '') + '</div></div>'
        + ansHtml(q)
        + '<div class="dwhy"><b>ليه؟</b> ' + EN(q.why) + (q.whyAr ? '<span class="wa">' + RU(q.whyAr) + '</span>' : '') + '</div></div>';
    });
    mistakes.forEach(function (m) {
      h += '<div class="dcallout"><div class="ctt"><b>' + EN(m[0]) + '</b><span>غلط شائع</span></div>'
        + '<p dir="ltr">' + rich(m[1] || '') + '</p>' + (m[2] ? '<p class="gar">' + RU(m[2]) + '</p>' : '') + '</div>';
    });
    return h;
  }


  /* صور توضيحية — مش صور تشريح: تشبيه وشكل، والنص كله HTML فوقها. مفيش حروف جوه الصورة. */
  var FIGS = {
    'anatomy-l1': [
      { after: 3, src: 'img/dsg-l1-route.webp', en: 'Two streams in, one way out', ar: 'مجرى من الاتنين، ومخرج واحد',
        alt: 'Two soft shapes sending streams into one small reservoir, with a single tube leaving it' },
      { after: 6, src: 'img/dsg-l1-place.webp', en: 'Two kidneys, one on each side of the spine', ar: 'كليتين، واحدة على كل جنب من العمود الفقري',
        alt: 'Simplified back of a body with two soft rose shapes high on either side of the spine' },
      { after: 11, src: 'img/dsg-l1-filter.webp', en: 'A filter first, then a long tube', ar: 'فلتر الأول، وبعده أنبوب طويل',
        alt: 'A fine mesh with droplets passing through it while small solid particles stay on top' },
      { after: 14, src: 'img/dsg-l1-limbs.webp', en: 'Water leaves one limb; ions leave the other', ar: 'المية بتخرج من فرع، والأيونات من الفرع التاني',
        alt: 'Two U-shaped channels: the left wall lets water droplets out, the right wall is closed to water while small sparkles pass outward' },
      { after: 21, src: 'img/dsg-l1-water.webp', en: 'Water goes back to the blood', ar: 'المية بترجع للدم',
        alt: 'Droplets rising from a pale tube into a soft rose ribbon of flow above it' }
    ]
  };

  function insertFigs(host, id) {
    if (host.getAttribute('data-figs') === '1') return;
    var figs = FIGS[id] || [];
    if (!figs.length) return;
    figs.forEach(function (f) {
      var t = host.querySelector('.blk[data-bi="' + f.after + '"]');
      if (!t) return;
      var d = document.createElement('div');
      d.className = 'dfig';
      d.innerHTML = '<div class="fph"><img loading="lazy" decoding="async" width="720" height="405" src="' + f.src + '" alt="' + esc(f.alt || f.en) + '"></div>'
        + '<div class="fcap"><b dir="ltr">' + rich(f.en) + '</b><span dir="rtl">' + rich(f.ar) + '</span></div>';
      var im = d.querySelector('img');
      if (im) im.addEventListener('error', function () { d.remove(); });
      t.insertAdjacentElement('afterend', d);
    });
    host.setAttribute('data-figs', '1');
  }


  /* زر «اسأل مسار» العايم يختفي وهو بيتنقّل في المحتوى، ويرجع لما الوقوف */
  function fabQuiet() {
    if (document.getElementById('dsgnFab')) return;
    var tag = document.createElement('style'); tag.id = 'dsgnFab'; tag.textContent = ' '; document.head.appendChild(tag);
    var t = 0;
    window.addEventListener('scroll', function () {
      document.documentElement.classList.add('dsgn-move');
      clearTimeout(t);
      t = setTimeout(function () { document.documentElement.classList.remove('dsgn-move'); }, 1100);
    }, { passive: true });
  }

  function zoomify() {
    if (document.getElementById('dz')) return;
    var dz = document.createElement('div');
    dz.id = 'dz';
    dz.className = 'dz';
    dz.innerHTML = '<button class="dzx" aria-label="قفل">✕</button><img alt="">';
    dz.querySelector('.dzx').onclick = function () { dz.classList.remove('on'); dz.querySelector('img').src = ''; };
    document.documentElement.appendChild(dz);
    document.addEventListener('click', function (e) {
      var im = e.target.closest && e.target.closest('.reading.lv .fig img, .reading.lv .dfig img');
      if (!im) return;
      e.preventDefault();
      var big = dz.querySelector('img');
      big.src = im.currentSrc || im.src;
      big.alt = im.alt || '';
      dz.classList.add('on');
    }, true);
  }

  function setBlk(el, html) {
    var tools = null;
    for (var i = 0; i < el.children.length; i++) if (el.children[i].classList.contains('btools')) { tools = el.children[i]; break; }
    el.innerHTML = '';
    if (tools) el.appendChild(tools);
    var box = document.createElement('div');
    box.className = 'dbox';
    box.innerHTML = html;
    el.appendChild(box);
  }

  function firstSent(x) {
    var m = String(x || '').match(/^[\s\S]*?[.!?\u061f](?=\s|$)/);
    return (m ? m[0] : String(x || '')).trim();
  }
  function shortPoint(x, max) {
    var u = splitUnits(firstSent(x), max);
    if (u.length > 5) u = u.slice(0, 5);
    return u.join(' ').replace(/[\s,;:\u060c]+$/, '');
  }
  function fixSummary() {
    var lis = document.querySelectorAll('.lh-sum li');
    [].forEach.call(lis, function (li) {
      if (li.getAttribute('data-split') === '1') return;
      /* لو فيه رموز/كسور/جذور اتحوّلت، منسيبها زي ما هي: textContent بيمسح الوسوم */
      if (li.querySelector('.mxf,.mxr,.mxltr')) { li.setAttribute('data-split', '1'); return; }
      /* وسوم sub/sup (حقيقية أو نصية) — textContent بيمسحها فنسيب السطر زي ما هو */
      if (li.querySelector('sub,sup')) { li.setAttribute('data-split', '1'); return; }
      if (/<\s*\/?\s*(sub|sup|b|i|br)\b|&lt;\s*\/?\s*(sub|sup|b|i|br)\b/i.test(li.textContent || '')) { li.setAttribute('data-split', '1'); return; }
      var e = li.querySelector('.pt-en'), a = li.querySelector('.pt-ar');
      var et = e ? e.textContent.trim() : '', at = a ? a.textContent.trim() : '';
      if (!et && !at) return;
      var h = '';
      if (et) h += '<span class="pt-en" dir="ltr">' + rich(shortPoint(et, 46)) + '</span>';
      if (at) h += '<span class="pt-ar" dir="rtl">' + rich(shortPoint(at, 42)) + '</span>';
      li.innerHTML = h;
      li.setAttribute('data-split', '1');
    });
  }

  function apply() {
    if (document.body.getAttribute('data-page') !== 'lesson') return;
    var id = new URLSearchParams(location.search).get('id');
    var L = (typeof LESSONS !== 'undefined' && LESSONS) ? LESSONS[id] : null;
    if (!L || !L.blocks) return;
    var host = document.querySelector('#lbody .reading.lv');
    if (!host) return;
    if (host.getAttribute('data-dsgn') === '1') return;
    var kids = [].slice.call(host.children);
    var done = 0;
    kids.forEach(function (el) {
      var bi = el.getAttribute('data-bi');
      if (bi == null) return;
      var b = L.blocks[+bi];
      if (!b) return;
      if (b.t === 'lead') { setBlk(el, leadHtml(b.en, b.ar)); done++; return; }
      if (b.t === 'text') {
        if (/[→←]/.test(b.en || '')) {
          var parts = String(b.en).split(/\s*[→←]\s*/);
          var head = parts[0], items = parts.slice(1);
          var arParts = String(b.ar || '').split(/\s*[→←]\s*/);
          var arHead = arParts[0], arItems = arParts.slice(1);
          if (items.length > 1) {
            /* لو العنوان فيه نقطتين، آخر كلمة فيه هي أول محطة — منسحبهاش من العنوان */
            function peel(x) {
              var m = String(x).match(/^(.*?:)\s*(.+)$/);
              if (!m) return null;
              return [m[1].replace(/[:：]\s*$/, '').trim(), m[2].trim()];
            }
            var pe = peel(head);
            if (pe) { head = pe[0]; items.unshift(pe[1]); }
            var pa = peel(arHead || '');
            if (pa) { arHead = pa[0]; arItems.unshift(pa[1]); }
            var st = items.map(function (x, i) { return [x.trim().replace(/[.:]$/, ''), (arItems[i] || '').trim().replace(/[.:]$/, '')]; });
            setBlk(el, pathHtml(st, head.trim().replace(/[.:]$/, ''), (arHead || '').trim().replace(/[.:]$/, '')));
            done++; return;
          }
        }
        setBlk(el, unitsHtml(b.en, b.ar)); done++; return;
      }
      if (b.t === 'defs') { setBlk(el, cardsHtml(b.items || [])); done++; return; }
      if (b.t === 'steps') {
        var all = b.items || [];
        /* فصل الدم عن البول بيتعمل بس لو المسار مسار بول فعلاً —
           عند غير كده (زي مسار الجلوكوز) بنسيب الخطوات كلها زي ما هي. */
        var allTxt = all.map(function (x) { return (x[0] || '') + ' ' + (x[1] || ''); }).join(' ');
        var urinary = /ureter|urethra|bladder|urinary|حالب|مثانة|إحليل/i.test(allTxt);
        var blood = urinary ? all.filter(function (x) { return /artery|vein|blood/i.test(x[0] || ''); }) : [];
        var urine = urinary ? all.filter(function (x) { return !/artery|vein|blood/i.test(x[0] || ''); }) : all;
        var hh = pathHtml(urine);
        if (blood.length) {
          var outB = blood[blood.length - 1];          /* الدم خارج */
          var urineExit = urine[1] || urine[0] || ['', ''];  /* البول خارج من الكلية */
          hh += '<div class="dtwoway"><div class="dtw-h"><b dir="ltr">Two exits from the kidney</b><span>مخرجين من الكلية</span></div>'
            + '<div class="drow"><span class="dk"><b dir="ltr">' + rich(outB[0]) + '</b><i>' + RU(outB[1] || '') + '</i></span>'
            + '<span class="dv"><b dir="ltr">' + rich(urineExit[0]) + '</b><i>' + RU(urineExit[1] || '') + '</i></span></div>'
            + '<div class="drow drow-h"><span class="dk"><b dir="ltr">Blood out</b><i>الدم خارج</i></span>'
            + '<span class="dv"><b dir="ltr">Urine out</b><i>البول خارج</i></span></div></div>';
        }
        setBlk(el, hh); done++; return;
      }
      if (b.t === 'cmp') { setBlk(el, boardHtml(b)); done++; return; }
    });
    if (!done) return;
    host.setAttribute('data-dsgn', '1');
    try { insertFigs(host, id); } catch (e) { }
    try { zoomify(); } catch (e) { }
    try { fabQuiet(); } catch (e) { }
    var close = document.createElement('div');
    close.className = 'blk dclose';
    close.innerHTML = '<div class="dbox">' + closingHtml(L) + '</div>';
    if (close.innerHTML) host.appendChild(close);
  }

  var tries = 0;
  function boot() {
    try { apply(); } catch (e) { }
    try { fixSummary(); } catch (e) { }
    if (tries < 40) { tries++; setTimeout(function () { try { apply(); } catch (e) { } try { fixSummary(); } catch (e) { } }, 150); }
  }
  document.addEventListener('masar:lesson', function () { setTimeout(boot, 0); });
  try {
    var mo = new MutationObserver(function () {
      if (mo._t) return;
      mo._t = setTimeout(function () {
        mo._t = 0;
        try {
          fixSummary();
          var all = document.querySelectorAll('.lh-sum li'), sp = document.querySelectorAll('.lh-sum li[data-split="1"]');
          if (all.length && sp.length === all.length) mo.disconnect();
        } catch (e) { }
      }, 250);
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) { }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
