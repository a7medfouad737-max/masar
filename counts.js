/* مسار · أعداد محسوبة من الداتا — متولّدة بـ tools-build-counts.js. متعدّلهاش بإيدك. */
window.MASAR_COUNTS = {
 "files": 64,
 "lectures": 43,
 "sections": 10,
 "qfiles": 11,
 "questions": 534,
 "cards": 394,
 "terms": 685,
 "maps": 53,
 "perSubject": {
  "math": {
   "files": 1,
   "lectures": 1,
   "sections": 0,
   "qfiles": 0,
   "questions": 9,
   "cards": 0,
   "terms": 0,
   "maps": 1
  },
  "infection": {
   "files": 7,
   "lectures": 7,
   "sections": 0,
   "qfiles": 0,
   "questions": 70,
   "cards": 42,
   "terms": 132,
   "maps": 6
  },
  "quality": {
   "files": 8,
   "lectures": 8,
   "sections": 0,
   "qfiles": 0,
   "questions": 80,
   "cards": 48,
   "terms": 148,
   "maps": 8
  },
  "chem": {
   "files": 9,
   "lectures": 3,
   "sections": 4,
   "qfiles": 2,
   "questions": 70,
   "cards": 54,
   "terms": 64,
   "maps": 7
  },
  "anatomy": {
   "files": 12,
   "lectures": 6,
   "sections": 4,
   "qfiles": 2,
   "questions": 107,
   "cards": 78,
   "terms": 82,
   "maps": 11
  },
  "physics": {
   "files": 9,
   "lectures": 4,
   "sections": 2,
   "qfiles": 3,
   "questions": 58,
   "cards": 74,
   "terms": 76,
   "maps": 6
  },
  "mechanics": {
   "files": 10,
   "lectures": 7,
   "sections": 0,
   "qfiles": 3,
   "questions": 70,
   "cards": 56,
   "terms": 92,
   "maps": 7
  },
  "rights": {
   "files": 8,
   "lectures": 7,
   "sections": 0,
   "qfiles": 1,
   "questions": 70,
   "cards": 42,
   "terms": 91,
   "maps": 7
  }
 }
};

/* إعادة حساب من الداتا المحمّلة على الصفحة — كل رقم بيتغيّر من مصدره هو بس.
   مفيش «خد الأكبر»: لو المصدر مش محمّل على الصفحة، الرقم بيفضل زي ما counts.js ولّده. */
window.MASAR_RECOUNT = function () {
  var base = window.MASAR_COUNTS || {};
  var F = window.FILES || (function () { try { return typeof FILES !== 'undefined' ? FILES : null; } catch (e) { return null; } })() || [];
  var SUB = window.SUBJECTS || (function () { try { return typeof SUBJECTS !== 'undefined' ? SUBJECTS : null; } catch (e) { return null; } })() || [];
  var QB = window.MASAR_QBANK || {}, MM = window.MASAR_MM || {}, LESS = window.LESSONS || {};
  var TERMS = window.MASAR_TERMS;
  var hasF = F.length > 0, hasQ = Object.keys(QB).length > 0, hasM = Object.keys(MM).length > 0,
      hasL = Object.keys(LESS).length > 0, hasT = Array.isArray(TERMS);
  if (!hasF && !hasQ && !hasM && !hasL && !hasT) return base;
  var per = {}, keys = ['files', 'lectures', 'sections', 'qfiles', 'questions', 'cards', 'terms', 'maps'];
  function slot(id) { if (!per[id]) { per[id] = {}; keys.forEach(function (k) { per[id][k] = 0; }); } return per[id]; }
  SUB.forEach(function (s) { slot(s.id); });
  if (hasF) {
    F.forEach(function (f) {
      var p = slot(f.subject); p.files++;
      if (f.part === 'lectures') p.lectures++;
      else if (f.part === 'questions') p.qfiles++;
      else p.sections++;
      if (hasQ) p.questions += (QB[f.id] || []).length;
      if (hasL) p.cards += ((LESS[f.id] && LESS[f.id].flash) || []).length;
      if (hasM && MM[f.id]) p.maps++;
    });
  }
  if (hasT) TERMS.forEach(function (t) { if (t && t.s && per[t.s]) per[t.s].terms++; });
  /* الدمج: الرقم من مصدره لو المصدر محمّل، وإلا من counts.js */
  var outPer = {}, basePer = base.perSubject || {};
  Object.keys(per).forEach(function (id) {
    var o = {}, b = basePer[id] || {}, c = per[id];
    keys.forEach(function (k) {
      if (k === 'files' || k === 'lectures' || k === 'sections' || k === 'qfiles') o[k] = hasF ? c[k] : (b[k] || 0);
      else if (k === 'questions') o[k] = (hasF && hasQ) ? c[k] : (b[k] || 0);
      else if (k === 'cards') o[k] = (hasF && hasL) ? c[k] : (b[k] || 0);
      else if (k === 'maps') o[k] = (hasF && hasM) ? c[k] : (b[k] || 0);
      else o[k] = hasT ? c[k] : (b[k] || 0);
    });
    outPer[id] = o;
  });
  function tot(k) {
    if (k === 'terms') return hasT ? TERMS.length : (base.terms || 0);
    if (k === 'maps') return hasM ? Object.keys(MM).length : (base.maps || 0);
    if (k === 'questions') return (hasF && hasQ) ? Object.keys(QB).reduce(function (a, id) { return a + (QB[id] || []).length; }, 0) : (base.questions || 0);
    if (k === 'cards') return (hasF && hasL) ? F.reduce(function (a, f) { return a + (((LESS[f.id] || {}).flash) || []).length; }, 0) : (base.cards || 0);
    if (!hasF) return base[k] || 0;
    if (k === 'files') return F.length;
    return F.filter(function (f) { return (f.part === 'lectures' && k === 'lectures') || (f.part === 'questions' && k === 'qfiles') || (k === 'sections' && f.part !== 'lectures' && f.part !== 'questions'); }).length;
  }
  var out = {};
  keys.forEach(function (k) { out[k] = tot(k); });
  out.perSubject = Object.keys(outPer).length ? outPer : basePer;
  window.MASAR_COUNTS = out;
  return out;
};
