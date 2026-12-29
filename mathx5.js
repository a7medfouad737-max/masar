/* مسار — تنسيق الرموز والمعادلات: جذور طويلة، شرطة كسر حقيقية، أسس ولواحق
   بيشتغل على أي نص في الصفحة بعد ما يترندر، من غير ما يلمس ملفات البيانات. */
(function () {
  'use strict';
  if (window.__MASAR_MATHX) return;
  window.__MASAR_MATHX = 1;

  /* ---------------------------------------------------------------- CSS */
  var CSS = [
    /* الجذر: علامة √ + شريط أفقي فوق كل ما تحتها */
    '.mxr{display:inline-flex !important;align-items:flex-start;vertical-align:-.04em;white-space:nowrap !important;max-width:100%;direction:ltr;unicode-bidi:normal}',
    '.mxr>i{font-style:normal;font-weight:400;line-height:1;padding:0 .01em}',
    '.mxr>b{font-weight:inherit;display:inline-block;line-height:1;border-top:1.5px solid currentColor;margin-left:-.05em;padding:.05em .18em 0 .16em;white-space:nowrap;direction:ltr;unicode-bidi:normal}',
    /* الكسر: بسط فوق ومقام تحت وشرطة بينهم في مستوى = */
    '.mxf{display:inline-grid !important;grid-auto-rows:min-content;vertical-align:middle;position:relative;top:-.1em;text-align:center;line-height:1.24;margin:0 .18em;direction:ltr;unicode-bidi:normal;white-space:nowrap !important;max-width:100%;padding:.26em 0 .16em}',
    '.mxf>i{font-style:normal;display:block;padding:0 .24em}',
    '.mxf>i:first-child{border-bottom:1.4px solid currentColor;padding-bottom:.06em}',
    '.mxf .mxf{margin:0 .04em}',
    /* تعبير رياضي واحد: ما يتكسرش على سطرين */
    '.mxw{white-space:nowrap;display:inline-block}',
    /* معادلة جوّه كلام عربي: تتقفل في وحدة LTR عشان ترتيبها ما يتلخبطش */
    '.mxltr{direction:ltr;unicode-bidi:isolate;display:inline}',
    /* كسور قديمة مكتوبة بالـ inline: نصلّح محاذاتها بس من غير ما نغيّر شكلها */
    '.fr{vertical-align:middle !important;position:relative;top:-.1em}',
    'span[style*="flex-direction:column"][style*="vertical-align:-0.5em"]{vertical-align:middle !important;position:relative;top:-.1em}'
  ].join('\n');

  function addCss() {
    if (document.getElementById('mathxCss')) return;
    var st = document.createElement('style');
    st.id = 'mathxCss';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  /* ------------------------------------------------------------- helpers */
  var AR = /[\u0621-\u063A\u0641-\u064A\u064B-\u065F\u0670-\u06D3]/;   /* حروف عربية بس، مش أرقام/ترقيم */
  var OCH = /[A-Za-z0-9.\u00b2\u00b3\u00b9\u2070\u2074-\u2079\u207b\u207a\u2080-\u2089\u2032\uE000\u1d62-\u1d6a\u2090-\u209c\u0660-\u0669\u06f0-\u06f9]/;
  var GATE = /[=\u221a\u00f7\u00d7\u00b7\u2212\u2264\u2265\u00b1\u00b0\u00b2\u00b3\u00b9\u2070\u2074-\u2079\u207b\u207a\/]/;
  var UNITS = {};
  ('g,kg,mg,µg,ug,ng,mol,mmol,kmol,L,l,mL,ml,dL,cL,cc,m,cm,mm,km,µm,um,nm,s,ms,min,h,hr,d,' +
    'J,kJ,cal,kcal,W,kW,N,kN,Pa,kPa,MPa,V,mV,A,mA,Hz,kHz,MHz,ppm,ppb,IU,rpm,bpm,eq')
    .split(',').forEach(function (u) { UNITS[u] = 1; });
  var STOP = {};
  ('the,a,an,and,or,of,to,in,on,at,by,for,from,with,is,are,was,were,be,it,this,that,these,those,' +
    'as,if,then,so,we,you,he,she,they,his,her,its,their,our,my,your,per,than,which,who,not,no,' +
    'when,where,how,what,why,all,any,each,every,some,more,most,less,least,same,other,into,over,' +
    'under,between,about,also,just,only,very,can,will,would,should,may,might,must,have,has,had,' +
    'do,does,did,like,use,used,using,means,mean,called,one,two,three,first,second')
    .split(',').forEach(function (w) { STOP[w] = 1; });

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function trimSp(s) { return s.replace(/^[\s\u00a0]+|[\s\u00a0]+$/g, ''); }
  function firstWord(s) {
    var m = /^[A-Za-z\u00b2\u00b3\u00b9\u2070-\u2079]+/.exec(trimSp(s));
    return m ? m[0].toLowerCase() : '';
  }

  /* -------------------------------------------- fractions from plain text */
  function matchParenBack(s, close) {
    var d = 0;
    for (var i = close; i >= 0; i--) {
      if (s[i] === ')') d++;
      else if (s[i] === '(') { d--; if (!d) return i; }
    }
    return -1;
  }
  function matchParenFwd(s, open) {
    var d = 0;
    for (var i = open; i < s.length; i++) {
      if (s[i] === '(') d++;
      else if (s[i] === ')') { d--; if (!d) return i; }
    }
    return -1;
  }

  function scanLeft(s, p) {
    var i = p - 1, words = 0;
    while (i >= 0 && (s[i] === ' ' || s[i] === '\u00a0')) i--;
    if (i < 0) return null;
    if (s[i] === ')') {
      var q = matchParenBack(s, i);
      if (q < 0) return null;
      var inner = s.slice(q + 1, i);
      if (!inner || /[()]/.test(inner)) return null;
      return { start: q, text: trimSp(inner) };
    }
    var tokEnd = i;
    while (i >= 0 && OCH.test(s[i])) i--;
    var tokLen = tokEnd - i;
    if (tokLen >= 3) {
      while (i >= 0) {
        if (s[i] === ' ' || s[i] === '\u00a0') {
          var k = i - 1;
          while (k >= 0 && (s[k] === ' ' || s[k] === '\u00a0')) k--;
          if (k >= 0 && OCH.test(s[k]) && words < 1) {
            var wb = k;
            while (wb >= 0 && OCH.test(s[wb])) wb--;
            if (!STOP[s.slice(wb + 1, k + 1).toLowerCase()]) {
              words++; i = k;
              while (i >= 0 && OCH.test(s[i])) i--;
              continue;
            }
          }
        }
        break;
      }
    }
    var start = i + 1;
    /* كلمة موصولة بشرطة: n-factor */
    for (var g = 0; g < 2; g++) {
      if (start >= 2 && s[start - 1] === '-' && OCH.test(s[start - 2])) {
        var j = start - 2;
        while (j >= 0 && OCH.test(s[j])) j--;
        start = j + 1;
      } else break;
    }
    return { start: start, text: trimSp(s.slice(start, p)) };
  }

  function scanRight(s, p) {
    var i = p + 1, n = s.length, words = 0;
    while (i < n && (s[i] === ' ' || s[i] === '\u00a0')) i++;
    if (i >= n) return null;
    if (s[i] === '(') {
      var q = matchParenFwd(s, i);
      if (q < 0) return null;
      var inner = s.slice(i + 1, q);
      if (!inner || /[()]/.test(inner)) return null;
      return { end: q + 1, text: trimSp(inner) };
    }
    var tokStart = i;
    while (i < n && OCH.test(s[i])) i++;
    var tokLen = i - tokStart;
    if (tokLen >= 3) {
      while (i < n) {
        if (s[i] === ' ' || s[i] === '\u00a0') {
          var k = i + 1;
          while (k < n && (s[k] === ' ' || s[k] === '\u00a0')) k++;
          if (k < n && OCH.test(s[k]) && words < 1) {
            var we = k;
            while (we < n && OCH.test(s[we])) we++;
            if (!STOP[s.slice(k, we).toLowerCase()]) {
              words++; i = k;
              while (i < n && OCH.test(s[i])) i++;
              continue;
            }
          }
        }
        break;
      }
    }
    for (var g = 0; g < 2; g++) {
      if (i + 1 < n && s[i] === '-' && OCH.test(s[i + 1])) {
        var j = i + 1;
        while (j < n && OCH.test(s[j])) j++;
        i = j;
      } else break;
    }
    return { end: i, text: trimSp(s.slice(p + 1, i)) };
  }

  function okOperand(t) {
    if (!t || t.length > 42) return false;
    if (AR.test(t)) return false;
    if (/^[\d.]+$/.test(t)) return true;
    if (/\s/.test(t)) return !STOP[firstWord(t)];
    return true;
  }

  /* --------- قسمة عربية: "مكافئات المذاب ÷ لترات المحلول" --------- */
  var ARW = /[\u0621-\u063A\u0641-\u064A\u064B-\u065F\u0670\u0671-\u06D3\u0660-\u0669\u06F0-\u06F9]/;
  var ARBOUND = /[\u060C\u061B\u061F.,:;()\[\]"'\u00ab\u00bb=+\-\u2212\u00d7\u00b7\/]/;
  var ARCON = {};
  ('و,وهي,وهو,وهم,وهما,وهذا,وهذه,وذلك,وحدته,وبتبقى,وبقي,ويومين,وأفضل,وكذلك,ثم,أو,لكن,بينما,حيث,' +
   'لأن,لان,عشان,إذا,اذا,لما,كذلك,زي,اللي,التي,الذي,منه,منها,منهم,عليه,عليها,به,بها,مع,عند,خلال,' +
   'بعد,قبل,لكي,حتى,أي,اي,كما,إلا,الا,فقط,فهو,فهي')
    .split(',').forEach(function (w) { if (w) ARCON[w] = 1; });

  function scanLeftAr(s, p) {
    var i = p - 1, words = 0, start = p;
    while (i >= 0 && /\s/.test(s[i])) i--;
    if (i < 0 || !ARW.test(s[i])) return null;
    while (i >= 0 && words < 3) {
      if (!ARW.test(s[i])) break;
      var we = i;
      while (i >= 0 && ARW.test(s[i])) i--;
      var w = s.slice(i + 1, we + 1);
      if (words > 0 && ARCON[w]) { break; }
      start = i + 1; words++;
      var k = i;
      while (k >= 0 && /\s/.test(s[k])) k--;
      if (k < 0) break;
      if (ARBOUND.test(s[k])) break;
      i = k;
    }
    if (!words) return null;
    return { start: start, text: trimSp(s.slice(start, p)) };
  }

  function scanRightAr(s, p) {
    var i = p + 1, n = s.length, words = 0, end = p + 1;
    while (i < n && /\s/.test(s[i])) i++;
    if (i >= n || !ARW.test(s[i])) return null;
    while (i < n && words < 3) {
      if (!ARW.test(s[i])) break;
      var ws = i;
      while (i < n && ARW.test(s[i])) i++;
      var w = s.slice(ws, i);
      if (words > 0 && ARCON[w]) { break; }
      end = i; words++;
      var k = i;
      while (k < n && /\s/.test(s[k])) k++;
      if (k >= n) break;
      if (ARBOUND.test(s[k])) break;
      i = k;
    }
    if (!words) return null;
    return { end: end, text: trimSp(s.slice(p + 1, end)) };
  }

  /* تعبير وحدة: 1 g/L، 5 mg/mL، 3 m/s */
  function unitRatio(lt, rt) {
    var rb = rt.replace(/[\u00b2\u00b3\u00b9\u2070-\u2079\u207b]+$/, '');   // m/s² → m/s
    if (!UNITS[rt] && !UNITS[rb]) return false;
    if (/^[\d.\s]*$/.test(lt)) return true;                 // 1 / L
    if (UNITS[lt]) return true;                              // m / s · N / kg · km / h
    var m = /^([\d.]+)\s*(\S+)$/.exec(lt);
    if (m && (UNITS[m[2]] || UNITS[m[2].replace(/[\u00b2\u00b3\u00b9\u2070-\u2079]+$/, '')])) return true;   // 5 m / s
    return false;
  }


  function matchBracketBack(s, i) {
    var d = 0;
    for (var j = i; j >= 0; j--) { if (s[j] === ']') d++; else if (s[j] === '[') { d--; if (!d) return j; } }
    return -1;
  }
  function matchBracketFwd(s, i) {
    var d = 0;
    for (var j = i; j < s.length; j++) { if (s[j] === '[') d++; else if (s[j] === ']') { d--; if (!d) return j; } }
    return -1;
  }
  function exprLike(t) { return /[()\u00d7\u00b7\u00f7+\-\u2212=\d]/.test(t) && t.length > 5; }

  var MASK = '\uE000';
  var TAGSRC = /<\s*\/?\s*(?:sub|sup|b|i|br)\s*\/?\s*>/gi;
  function escKeepTags(t) {
    var parts = String(t).split(TAGSRC);
    var out = '';
    for (var i = 0; i < parts.length; i++) out += (i % 2 ? parts[i] : esc(parts[i]));
    return out;
  }

  function buildText(s, rtl) {
    var gate = GATE.test(s);
    var pure = /^[\s\u00a0]*[A-Za-z0-9.\u00b2\u00b3\u00b9\u2070-\u2079]{1,3}\s*[\/\u00f7]\s*[A-Za-z0-9.\u00b2\u00b3\u00b9\u2070-\u2079]{1,3}[\s\u00a0]*$/.test(s);
    if (!gate && !pure) return { html: null };
    if (/https?:|www\.|@[\w-]+\.|\.(?:js|html?|png|jpe?g|pdf|pptx|webp|gif|svg|json|css)\b/i.test(s)) return { html: null };
    if (/&lt;|&gt;|style=|class=|&amp;/.test(s)) return { html: null };
    if (RAW_TAG.test(s)) return { html: null };   /* فيها وسوم HTML نص: نسيبها للباس الوسوم */
    var TAGS = [];
    var masked = s.replace(TAGSRC, function (m0) { TAGS.push(m0); return MASK; });
    function unmaskFrom(pos, str) {
      var base = masked.slice(0, pos).split(MASK).length - 1, k = base;
      return String(str).replace(/\uE000/g, function () { return TAGS[k++] || ''; });
    }
    var dateLike = /\d{1,2}\s*\/\s*\d{1,2}\s*\/\s*\d{2,4}/;
    var re = /[\/\u00f7]/g, m, pos = 0, hits = [];
    while ((m = re.exec(s))) {
      var p = m.index;
      if (p > 0 && s[p - 1] === '/') continue;
      var l = scanLeft(s, p), r = scanRight(s, p);
      var arDiv = false;
      /* طرفين بين أقواس مربعة: [mw cw (Tmix − Tw)] ÷ [mm (Tm − T)] */
      try {
        var bi = p - 1; while (bi >= 0 && /\s/.test(s[bi])) bi--;
        var bj = p + 1; while (bj < s.length && /\s/.test(s[bj])) bj++;
        if (bi >= 0 && s[bi] === ']' && s[bj] === '[') {
          var qb = matchBracketBack(s, bi), qc = matchBracketFwd(s, bj);
          if (qb >= 0 && qc >= 0) {
            var bt1 = trimSp(s.slice(qb + 1, bi)), bt2 = trimSp(s.slice(bj + 1, qc));
            if (exprLike(bt1) && exprLike(bt2) && bt1.length <= 40 && bt2.length <= 40) {
              l = { start: qb, text: bt1 }; r = { end: qc + 1, text: bt2 };
            }
          }
        }
      } catch (e) { }
      if (m[0] === '\u00f7') {
        var la = scanLeftAr(s, p) || l, ra = scanRightAr(s, p) || r;
        var anyAr = (la && AR.test(la.text || '')) || (ra && AR.test(ra.text || ''));
        if (anyAr && la && ra && la.text && ra.text) { l = la; r = ra; arDiv = true; }
      }
      if (!l || !r) continue;
      var lt = l.text, rt = r.text;
      if (!lt || !rt) continue;
      if (l.start < pos) continue;
      if (dateLike.test(s.slice(Math.max(0, p - 6), Math.min(s.length, p + 7)))) continue;
      if (unitRatio(lt.replace(TAGSRC, ''), rt.replace(TAGSRC, ''))) continue;
      /* وحدة مركّبة بين قوسين: 150 J/(g·°C) أو 385 J/(kg·K) — تفضل وحدة مش كسر */
      if (!arDiv && s.charAt(r.end - 1) === ')' &&
          /^[\d.\s]*[A-Za-z\u00b5\u00b0][A-Za-z\u00b5\u00b0\u00b2\u00b3\u2070-\u2079\u00b7\s]*$/.test(lt.replace(TAGSRC, '')) &&
          /^[A-Za-z\u00b5\u00b0][A-Za-z\u00b5\u00b0\u00b2\u00b3\u2070-\u2079\u00b7\s]{0,12}$/.test(rt.replace(TAGSRC, ''))) continue;
      var unitish = function (t) { return /^[A-Za-z\u00b5\u00b0\u00b2\u00b3\u00b7\s]{1,8}$/.test(t); };
      if ((s.charAt(l.start - 1) === '[' || s.charAt(r.end) === ']') && unitish(lt.replace(TAGSRC, '')) && unitish(rt.replace(TAGSRC, ''))) continue;   /* وحدات بين أقواس: [L]/[T²] */
      if (arDiv) {
        lt = lt.replace(/[.\u060C\u061B\u061F\s]+$/, ''); rt = rt.replace(/[.\u060C\u061B\u061F\s]+$/, '');
        if (!lt || !rt) continue;
        if (lt.length > 30 || rt.length > 30) continue;
      } else {
        if (!okOperand(lt.replace(TAGSRC, '')) || !okOperand(rt.replace(TAGSRC, ''))) continue;
        if (lt.length > 34 || rt.length > 34) continue;
      }
      if (!gate && /^[\d.]+$/.test(lt) && /^[\d.]+$/.test(rt)) continue;   // 24/7
      hits.push({ a: l.start, b: r.end, lt: lt, rt: rt, ar: arDiv });
      pos = r.end;
      re.lastIndex = r.end;
    }
    if (!hits.length) return { html: null };

    /* حدود التعبير: بنوسّعها على العمليات والأرقام المجاورة عشان المعادلة تفضل وحدة واحدة */
    var OPCH = /[=+\-\u2212\u00d7\u00b7\u00f7()\/0-9.\u00b2\u00b3\u00b9\u2070-\u2079\s\u00a0]/;
    var segA = hits[0].a, segB = hits[hits.length - 1].b;
    /* في سطر عربي بنلفّ المعادلة كلها (مع العمليات) ونعزلها LTR عشان ترتيبها ما يقلبش */
    if (rtl) {
      while (segA > 0 && OPCH.test(s.charAt(segA - 1))) segA--;
      while (segB < s.length && OPCH.test(s.charAt(segB))) segB++;
    }
    /* بنلفّ الكسور نفسها بس: التمدّد على العمليات كان بيقطّع التعبير لعُقد
    /* ما نمدّدش التعبير لآخر عملية معلّقة (= أو /) عشان ما يتقطعش من اللي بعده */
    while (segB > segA && /[=+\-\u2212\u00d7\u00b7\/.\u060C\u061B\s]/.test(s.charAt(segB - 1))) segB--;
    while (segA < segB && /\s/.test(s.charAt(segA))) segA++;
    while (segB > segA && /\s/.test(s.charAt(segB - 1))) segB--;

    function render(from, to) {
      var out = '', cur = from;
      for (var i = 0; i < hits.length; i++) {
        var h = hits[i];
        if (h.a < from || h.b > to) continue;
        out += escKeepTags(s.slice(cur, h.a));
        if (h.ar) {
          /* قسمة عربية: التعبير كله جوّه عزل LTR عشان الجملة ما تتقلبش */
          out += '\u2066<span class="mxf" style="display:inline-grid;white-space:nowrap"><i>' + escKeepTags(h.lt) + '</i><i>' + escKeepTags(h.rt) + '</i></span>\u2069';
        } else {
          out += '<span class="mxf" style="display:inline-grid;white-space:nowrap"><i>' + escKeepTags(h.lt) + '</i><i>' + escKeepTags(h.rt) + '</i></span>\u200e';
        }
        cur = h.b;
      }
      return out + escKeepTags(s.slice(cur, to));
    }

    var wrap = (segB - segA) <= 44;
    var html = escKeepTags(s.slice(0, segA));
    if (wrap) html += (rtl ? '<span class="mxw" dir="ltr" style="unicode-bidi:isolate">' : '<span class="mxw">') + render(segA, segB) + '</span>';
    else html += render(segA, segB);
    html += escKeepTags(s.slice(segB));
    return { html: html };
  }

  /* -------------------------------------------- sub/sup from plain text */
  function esc2(s) {
    var parts = s.split(/(<\/?su[bp]>)/g), out = '';
    for (var i = 0; i < parts.length; i++) {
      if (parts[i] === '<sub>' || parts[i] === '</sub>' || parts[i] === '<sup>' || parts[i] === '</sup>') out += parts[i];
      else out += esc(parts[i]);
    }
    return out;
  }

  function buildSubSup(s) {
    var gate = GATE.test(s) || /^[A-Za-z0-9.\s\u00b2\u00b3\u2070-\u2079+=\u2212-]{2,26}$/.test(s);
    if (!gate) return { html: null };
    if (/https?:|www\.|@[\w-]+\.|\.(?:js|html?|png|jpe?g|pdf|pptx|webp|gif|svg|json|css)\b/i.test(s)) return { html: null };
    var changed = false;
    s = s.replace(/(^|[^A-Za-z0-9.\/])([A-Za-z])([_^])\{?([A-Za-z0-9+\-\u2212]{1,6})\}?/g, function (all, pre, base, op, val) {
      changed = true;
      return pre + base + (op === '_' ? '<sub>' : '<sup>') + val + (op === '_' ? '</sub>' : '</sup>');
    });
    if (!changed) {
      s = s.replace(/(^|[^A-Za-z0-9._\-\u0600-\u06FF])([A-Za-z])([0-9])(?![0-9])/g, function (all, pre, base, dig, off, str) {
        var after = str.charAt(off + all.length);
        if (after === '.' || after === ':' || after === '%') return all;
        if (base === 'Q' || base === 'L' || base === 'S') return all;
        changed = true;
        return pre + base + '<sub>' + dig + '</sub>';
      });
    }
    return changed ? { html: esc2(s) } : { html: null };
  }

  /* --------------------------------------------------------------- DOM */
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1, CODE: 1, PRE: 1, INPUT: 1, SELECT: 1, OPTION: 1, TITLE: 1 };

  function textNodes(root) {
    var list = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (SKIP[p.nodeName]) return NodeFilter.FILTER_REJECT;
        if (p.closest && p.closest('.mxr,.mxf,svg')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    }, false);
    var n;
    while ((n = w.nextNode())) list.push(n);
    return list;
  }

  function replaceNodeWithHtml(node, html) {
    var tmp = document.createElement('span');
    tmp.innerHTML = html;
    var frag = document.createDocumentFragment();
    while (tmp.firstChild) frag.appendChild(tmp.firstChild);
    var parent = node.parentNode;
    var made = [];
    for (var i = 0; i < frag.childNodes.length; i++) {
      var c = frag.childNodes[i];
      if (c.nodeType === 3) made.push(c);
      else if (c.querySelectorAll) {
        var w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT, null, false), t;
        while ((t = w.nextNode())) made.push(t);
      }
    }
    parent.replaceChild(frag, node);
    return made;
  }

  /* كلام عربي فيه معادلة: نعزل جُمل المعادلة في وحدات LTR
     عشان ترتيب الرموز ما يقلبش في السطر العربي */
  var MATHRUN = /[=+\-−×÷·√0-9\/()\u00b2\u00b3\u00b9\u2070\u2074-\u2079\u207b\u207a]/;
  function wrapArabicMath(s) {
    var parts = s.split(/([\u0600-\u06FF][\u0600-\u06FF\s\u060c\u061b\u061f\u0640]*)/);
    var out = '', changed = false;
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (!p) continue;
      if (AR.test(p)) { out += esc(p); continue; }
      if (MATHRUN.test(p) && /[A-Za-z0-9\u221a\u00f7]/.test(p)) {
        var core = p.replace(/^[\s\u00a0]+|[\s\u00a0]+$/g, '');
        if (!core) { out += esc(p); continue; }
        var lead = p.slice(0, p.indexOf(core));
        var tail = p.slice(p.indexOf(core) + core.length);
        out += esc(lead) + '<span class="mxltr" dir="ltr">' + esc(core) + '</span>' + esc(tail);
        changed = true;
        continue;
      }
      out += esc(p);
    }
    return changed ? out : null;
  }

  function applySubSup(node) {
    if (!node || !node.data) return;
    var ss = buildSubSup(node.data);
    if (ss.html) replaceNodeWithHtml(node, ss.html);
  }

  function passText(root) {
    var nodes = textNodes(root);
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i], s = n.data;
      if (!s || s.length < 3) continue;
      if (RAW_TAG.test(s)) { try { n.parentNode.setAttribute('data-raw-tags', '1'); } catch (e) { } continue; }
      var wrapped = true;
      if (false) {
        var w = wrapArabicMath(s);
        if (w) {
          var made = replaceNodeWithHtml(n, w);
          for (var m = 0; m < made.length; m++) {
            var q = made[m], t = q.data;
            if (!t || t.length < 2) continue;
            var ff = buildText(t);
            if (ff.html) {
              var m2 = replaceNodeWithHtml(q, ff.html);
              for (var z = 0; z < m2.length; z++) applySubSup(m2[z]);
            } else applySubSup(q);
          }
          continue;
        }
      }
      var rtl = false;
      try {
        var pe = n.parentNode;
        if (pe && pe.nodeType === 1) {
          var dw = pe.closest ? pe.closest('[dir="rtl"]') : null;
          rtl = dw ? true : (window.getComputedStyle(pe).direction === 'rtl');
        }
      } catch (e) { }
      var f = buildText(s, rtl);
      if (f.html) {
        /* النص الجديد (جوه الكسور) لسه محتاج اللواحق والأسس */
        var fresh = replaceNodeWithHtml(n, f.html);
        for (var j = 0; j < fresh.length; j++) applySubSup(fresh[j]);
        continue;
      }
      applySubSup(n);
    }
  }

  /* ------------------------------------------------ long roots (√ ... ) */
  function stream(root) {
    var nodes = textNodes(root), starts = [], txt = '', at = 0;
    for (var i = 0; i < nodes.length; i++) {
      starts.push(at);
      txt += nodes[i].data;
      at += nodes[i].data.length;
    }
    return { nodes: nodes, starts: starts, txt: txt };
  }
  function posOf(st, idx) {
    var lo = 0, hi = st.starts.length - 1, best = 0;
    while (lo <= hi) {
      var mid = (lo + hi) >> 1;
      if (st.starts[mid] <= idx) { best = mid; lo = mid + 1; } else hi = mid - 1;
    }
    return { node: st.nodes[best], off: idx - st.starts[best] };
  }
  function rangeOf(st, a, b) {
    var pa = posOf(st, a), pb = posOf(st, b);
    var r = document.createRange();
    try { r.setStart(pa.node, pa.off); r.setEnd(pb.node, pb.off); } catch (e) { return null; }
    return r;
  }

  function matchRadical(txt, i) {
    var j = i + 1, n = txt.length;
    while (j < n && /[\s\u00a0]/.test(txt[j])) j++;
    if (j >= n) return null;
    if (txt[j] === '(') {
      var depth = 0, k;
      for (k = j; k < n; k++) {
        if (txt[k] === '(') depth++;
        else if (txt[k] === ')') { depth--; if (!depth) break; }
      }
      if (k < n && depth === 0) return { open: j, a: j + 1, b: k };
      return null;
    }
    var m = /^[A-Za-z0-9.\u00b2\u00b3\u00b9\u2070\u2074-\u2079\u207b\u207a\u2080-\u2089]+/.exec(txt.slice(j));
    if (!m) return null;
    return { open: -1, a: j, b: j + m[0].length };
  }

  function fragTexts(frag) {
    var out = [], w = document.createTreeWalker(frag, NodeFilter.SHOW_TEXT, null, false), n;
    while ((n = w.nextNode())) out.push(n);
    return out;
  }
  function stripFirst(frag, ch) {
    var ns = fragTexts(frag);
    for (var i = 0; i < ns.length; i++) {
      var s = ns[i].data, k = s.indexOf(ch);
      if (k < 0) { if (s.replace(/[\s\u00a0]/g, '')) return false; continue; }
      if (s.slice(0, k).replace(/[\s\u00a0]/g, '')) return false;
      ns[i].data = s.slice(0, k) + s.slice(k + ch.length);
      return true;
    }
    return false;
  }
  function stripLast(frag, ch) {
    var ns = fragTexts(frag);
    for (var i = ns.length - 1; i >= 0; i--) {
      var s = ns[i].data, k = s.lastIndexOf(ch);
      if (k < 0) { if (s.replace(/[\s\u00a0]/g, '')) return false; continue; }
      if (s.slice(k + ch.length).replace(/[\s\u00a0]/g, '')) return false;
      ns[i].data = s.slice(0, k) + s.slice(k + ch.length);
      return true;
    }
    return false;
  }

  function tryRadical(root, i) {
    var st = stream(root);
    if (st.txt.charAt(i) !== '\u221a') return false;
    var m = matchRadical(st.txt, i);
    if (!m || m.b <= m.a) return false;
    var end = m.open > -1 ? m.b + 1 : m.b;      /* مع القوس القافل */
    var r = rangeOf(st, i, end);
    if (!r) return false;
    var frag;
    try { frag = r.extractContents(); } catch (e) { return false; }

    if (!stripFirst(frag, '\u221a')) return false;
    if (m.open > -1) {
      stripFirst(frag, '(');
      stripLast(frag, ')');
    }

    var span = document.createElement('span');
    span.className = 'mxr';
    span.style.display = 'inline-flex';
    span.style.alignItems = 'flex-start';
    span.style.whiteSpace = 'nowrap';
    var sign = document.createElement('i');
    sign.textContent = '\u221a';
    var body = document.createElement('b');
    body.appendChild(frag);
    span.appendChild(sign);
    span.appendChild(body);

    try {
      r.insertNode(span);
      var lrm = document.createTextNode('\u200e');
      span.parentNode.insertBefore(lrm, span.nextSibling);
    } catch (e) { return false; }
    return true;
  }

  function containerOf(n) {
    var el = n.parentNode;
    if (!el || el.nodeType !== 1) return document.body;
    return el.closest('div,p,li,td,th,dd,dt,section,article,h1,h2,h3,h4,h5,h6,blockquote,label,button,a') || document.body;
  }

  function fixIn(box) {
    for (var guard = 0; guard < 300; guard++) {
      var st = stream(box), txt = st.txt, idx = [];
      for (var k = txt.indexOf('\u221a'); k >= 0; k = txt.indexOf('\u221a', k + 1)) idx.push(k);
      if (!idx.length) return;
      var done = false;
      for (var a = idx.length - 1; a >= 0 && !done; a--) done = tryRadical(box, idx[a]);
      if (!done) return;
    }
  }

  function passRadicals(root) {
    var nodes = textNodes(root), seen = [];
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].data.indexOf('\u221a') < 0) continue;
      var box = containerOf(nodes[i]);
      if (seen.indexOf(box) >= 0) continue;
      seen.push(box);
      fixIn(box);
    }
  }

  /* ------------------------------------------- تصغير التعبير اللي أطول من السطر */
  function fitBoxes(root) {
    var els = root.querySelectorAll('.mxw');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      el.style.fontSize = '';
      var box = el.parentElement;
      while (box && box.clientWidth < 60) box = box.parentElement;
      if (!box) continue;
      var avail = box.clientWidth - 6;
      if (avail < 60) continue;
      var w = el.getBoundingClientRect().width;
      var size = 1, guard = 0;
      while (w > avail && size > 0.62 && guard++ < 10) {
        size -= 0.07;
        el.style.fontSize = Math.round(size * 100) + '%';
        w = el.getBoundingClientRect().width;
      }
    }
  }


  /* قسمة اتقسمت على أكتر من عقدة (الصفحة بتحط bdi حوالين الجُمل اللاتينية):
     (y2 − y1) ÷ (x2 − x1) بنجمع طرفيها من العناصر المجاورة ونعملها كسر */
  function firstTextNode(el) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
    return w.nextNode();
  }
  function lastTextNode(el) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false), t, last = null;
    while ((t = w.nextNode())) last = t;
    return last;
  }
  function passCrossDiv(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false), t, jobs = [];
    while ((t = w.nextNode())) {
      if (t.data.indexOf('\u00f7') < 0) continue;
      if (!/^\s*\u00f7\s*[(\[]?\s*$/.test(t.data)) continue;
      var p = t.previousSibling, n = t.nextSibling;
      if (!p || !n || p.nodeType !== 1 || n.nodeType !== 1) continue;
      var pn = p.nodeName;
      if (pn === 'SCRIPT' || pn === 'STYLE' || pn === 'I' || pn === 'B') continue;
      if (p.className && /mxf|mxr|mxw/.test(p.className)) continue;
      if (n.className && /mxf|mxr|mxw/.test(n.className)) continue;
      if (!p.textContent.replace(/\s*\)\s*$/, '').trim()) continue;
      if (!n.textContent.trim()) continue;
      jobs.push({ t: t, p: p, n: n });
    }
    for (var i = 0; i < jobs.length; i++) {
      var j = jobs[i];
      var cnum = j.p.cloneNode(true), cden = j.n.cloneNode(true);
      var fa = firstTextNode(cnum);
      if (fa && fa.data.indexOf('=') >= 0) fa.data = fa.data.slice(fa.data.lastIndexOf('=') + 1).replace(/^\s*\[/, '');
      var a = lastTextNode(cnum); if (a) a.data = a.data.replace(/\s*[)\]]\s*$/, '');
      var b = firstTextNode(cden); if (b) b.data = b.data.replace(/^[(\[]\s*/, '');
      var c = lastTextNode(cden); if (c) c.data = c.data.replace(/[.)\]\s]+$/, '');
      if (!cnum.textContent.trim() || !cden.textContent.trim()) continue;
      var sp = document.createElement('span');
      sp.className = 'mxf';
      sp.setAttribute('style', 'display:inline-grid;white-space:nowrap');
      var i1 = document.createElement('i'), i2 = document.createElement('i');
      while (cnum.firstChild) i1.appendChild(cnum.firstChild);
      while (cden.firstChild) i2.appendChild(cden.firstChild);
      sp.appendChild(i1); sp.appendChild(i2);
      var par = j.p.parentNode;
      if (!par) continue;
      par.insertBefore(document.createTextNode('\u2066'), j.p);
      par.replaceChild(sp, j.p);
      if (j.n.parentNode === par) par.removeChild(j.n);
      if (j.t.parentNode === par) par.removeChild(j.t);
      par.insertBefore(document.createTextNode('\u2069'), sp.nextSibling);
    }
  }


  /* وسوم HTML مكتوبة نص في الداتا (c<sub>m</sub>) — تترندر كخط سفلي/علوي حقيقي */
  var RAW_TAG = /(<\s*\/?\s*(sub|sup|b|i|br)\s*\/?\s*>)|(&lt;\s*\/?\s*(sub|sup|b|i|br)\s*&gt;)/i;
  function passInlineTags(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false), t, jobs = [];
    while ((t = w.nextNode())) {
      if (!RAW_TAG.test(t.data)) continue;
      if (t.data.indexOf('&lt;') >= 0 && /&lt;\s*\/?\s*(sub|sup|b|i|br)/i.test(t.data)) {
        t.data = t.data.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
      }
      var el = t.parentNode;
      if (!el || el.nodeType !== 1) continue;
      var pn = el.nodeName;
      if (pn === 'SCRIPT' || pn === 'STYLE' || pn === 'CODE' || pn === 'PRE' || pn === 'TEXTAREA') continue;
      jobs.push(t);
    }
    for (var i = 0; i < jobs.length; i++) {
      var node = jobs[i], rest = node.data;
      var re = /<\s*(\/?)\s*(sub|sup|b|i|br)\s*\/?\s*>/gi, m, last = 0, stack = [];
      var frag = document.createDocumentFragment(), cur = frag;
      while ((m = re.exec(rest))) {
        if (m.index > last) cur.appendChild(document.createTextNode(rest.slice(last, m.index)));
        var closing = !!m[1], name = m[2].toLowerCase();
        if (closing) {
          for (var k = stack.length - 1; k >= 0; k--) {
            if (stack[k].name === name) { stack.length = k; cur = stack.length ? stack[stack.length - 1].el : frag; break; }
          }
        } else if (name === 'br') {
          cur.appendChild(document.createElement('br'));
        } else {
          var e = document.createElement(name);
          cur.appendChild(e); stack.push({ name: name, el: e }); cur = e;
        }
        last = re.lastIndex;
      }
      if (last < rest.length) cur.appendChild(document.createTextNode(rest.slice(last)));
      if (frag.childNodes.length && node.parentNode) {
        try { node.parentNode.setAttribute('data-raw-tags', '1'); } catch (e) { }
        node.parentNode.replaceChild(frag, node);
      }
    }
  }


  /* لاحقة ملزوقة في كسر: 1/d + <sub>o</sub> ← تتشال جوه المقام */
  function passSubIntoFrac(root) {
    if (!root.querySelectorAll) return;
    var fr = root.querySelectorAll('.mxf');
    for (var i = 0; i < fr.length; i++) {
      var f = fr[i], cells = f.children;
      if (cells.length < 2) continue;
      var den = cells[cells.length - 1];
      var n = f.nextSibling;
      while (n && n.nodeType === 3 && !/\S/.test(n.data.replace(/[\u200e\u200f\u2066\u2069]/g, ''))) n = n.nextSibling;
      if (!n || n.nodeType !== 1) continue;
      if (!/^(SUB|SUP)$/.test(n.nodeName)) continue;
      var tail = den.textContent.replace(/\s+$/, '');
      if (!/[A-Za-z\u0600-\u06FF0-9]$/.test(tail)) continue;
      den.appendChild(n);
    }
  }


  /* لاحقة/أس حقيقي بيتحوّل لحرف يونيكود لما يكون متاح، عشان يفضل جوه الكسر
     لما التعبير متقسّم على أكتر من عقدة (1/d<sub>o</sub>) */
  var SUBMAP = { '0':'\u2080','1':'\u2081','2':'\u2082','3':'\u2083','4':'\u2084','5':'\u2085','6':'\u2086','7':'\u2087','8':'\u2088','9':'\u2089',
    'a':'\u2090','e':'\u2091','o':'\u2092','x':'\u2093','h':'\u2095','k':'\u2096','l':'\u2097','m':'\u2098','n':'\u2099','p':'\u209a','s':'\u209b','t':'\u209c',
    'i':'\u1d62','j':'\u2c7c','r':'\u1d63','u':'\u1d64','v':'\u1d65' };
  function uniSub(txt) {
    var out = '';
    for (var i = 0; i < txt.length; i++) {
      var c = txt.charAt(i).toLowerCase(), u = SUBMAP[c];
      if (!u) return null;
      out += u;
    }
    return out || null;
  }
  function passUniSubs(root) {
    if (!root.querySelectorAll) return;
    var els = root.querySelectorAll('sub');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], txt = (el.textContent || '').trim();
      if (!txt || txt.length > 4) continue;
      var u = uniSub(txt);
      if (!u) continue;
      var tn = document.createTextNode(u);
      var par = el.parentNode;
      if (par) { par.replaceChild(tn, el); try { par.normalize(); } catch (e) { } }
    }
  }

  /* ------------------------------------------------------------- runner */
  function run(root) {
    if (!root || !root.nodeType) return;
    addCss();
    passText(root);
    passRadicals(root);
    try { passCrossDiv(root); } catch (e) { }
    try { passInlineTags(root); } catch (e) { }
    try { passUniSubs(root); } catch (e) { }
    try { passSubIntoFrac(root); } catch (e) { }
    try { fitBoxes(root); } catch (e) { }
  }

  var pending = null, busy = false;
  function schedule() {
    if (pending) return;
    pending = setTimeout(function () {
      pending = null;
      if (busy) { schedule(); return; }
      busy = true;
      try { run(document.body); } catch (e) { }
      busy = false;
    }, 120);
  }

  function boot() {
    addCss();
    try { run(document.body); } catch (e) { }
    try {
      var mo = new MutationObserver(function (recs) {
        for (var i = 0; i < recs.length; i++) {
          if (recs[i].type === 'childList' && (recs[i].addedNodes.length || recs[i].removedNodes.length)) { schedule(); return; }
          if (recs[i].type === 'characterData') { schedule(); return; }
        }
      });
      mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    } catch (e) { }
    window.addEventListener('load', function () {
      setTimeout(function () { try { run(document.body); } catch (e) { } }, 400);
      setTimeout(function () { try { run(document.body); } catch (e) { } }, 1400);
      setTimeout(function () { try { run(document.body); } catch (e) { } }, 3200);
      setTimeout(function () { try { fitBoxes(document.body); } catch (e) { } }, 1200);
    });
    var rz = null;
    window.addEventListener('resize', function () {
      if (rz) clearTimeout(rz);
      rz = setTimeout(function () { try { fitBoxes(document.body); } catch (e) { } }, 250);
    });
  }

  window.MATHX = { text: buildText, subsup: buildSubSup, run: run };

  if (typeof document === 'undefined') return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
