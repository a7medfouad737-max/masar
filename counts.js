/* مسار · أعداد موحّدة (دمج تصليحات 757 مع جولة المراجعة التالتة) — مصدر عدّ واحد.
   terms/cards (الإجمالي) = مصطلحات القاموس (كروت صفحة فلاش كاردز) ·
   flash وperSubject.cards = بطاقات مراجعة الدروس · sections = السكاشن */
window.MASAR_COUNTS = {
 "files": 65,
 "lectures": 43,
 "sections": 10,
 "qfiles": 12,
 "questions": 534,
 "maps": 54,
 "terms": 693,
 "cards": 693,
 "flash": 402,
 "perSubject": {
  "math": {
   "files": 1,
   "lectures": 1,
   "sections": 0,
   "qfiles": 0,
   "questions": 9,
   "maps": 1,
   "terms": 8,
   "flash": 8,
   "cards": 8
  },
  "infection": {
   "files": 7,
   "lectures": 7,
   "sections": 0,
   "qfiles": 0,
   "questions": 70,
   "maps": 7,
   "terms": 132,
   "flash": 42,
   "cards": 42
  },
  "quality": {
   "files": 9,
   "lectures": 8,
   "sections": 0,
   "qfiles": 1,
   "questions": 80,
   "maps": 8,
   "terms": 148,
   "flash": 48,
   "cards": 48
  },
  "chem": {
   "files": 9,
   "lectures": 3,
   "sections": 4,
   "qfiles": 2,
   "questions": 70,
   "maps": 7,
   "terms": 64,
   "flash": 54,
   "cards": 54
  },
  "anatomy": {
   "files": 12,
   "lectures": 6,
   "sections": 4,
   "qfiles": 2,
   "questions": 107,
   "maps": 11,
   "terms": 82,
   "flash": 78,
   "cards": 78
  },
  "physics": {
   "files": 9,
   "lectures": 4,
   "sections": 2,
   "qfiles": 3,
   "questions": 58,
   "maps": 6,
   "terms": 76,
   "flash": 74,
   "cards": 74
  },
  "mechanics": {
   "files": 10,
   "lectures": 7,
   "sections": 0,
   "qfiles": 3,
   "questions": 70,
   "maps": 7,
   "terms": 92,
   "flash": 56,
   "cards": 56
  },
  "rights": {
   "files": 8,
   "lectures": 7,
   "sections": 0,
   "qfiles": 1,
   "questions": 70,
   "maps": 7,
   "terms": 91,
   "flash": 42,
   "cards": 42
  }
 }
};

/* إعادة حساب من البيانات الفعلية المحمّلة في الصفحة.
   مصدر واحد للأرقام: كل رقم بيتحسب من مصدره بس، ولو المصدر مش محمّل
   في الصفحة دي بنحتفظ بالرقم المحسوب فوق (من نفس البيانات) — مفيش
   دمج «الأكبر» اللي كان بيخلي الرقم يختلف من صفحة لصفحة. */
window.MASAR_RECOUNT = function () {
  try {
    var F = window.FILES || (function () { try { return typeof FILES !== 'undefined' ? FILES : null; } catch (e) { return null; } })() || [];
    var SUB = window.SUBJECTS || (function () { try { return typeof SUBJECTS !== 'undefined' ? SUBJECTS : null; } catch (e) { return null; } })() || [];
    var LES = window.LESSONS || (function () { try { return typeof LESSONS !== 'undefined' ? LESSONS : null; } catch (e) { return null; } })() || {};
    var QB = window.MASAR_QBANK || {}, MM = window.MASAR_MM || {}, terms = window.MASAR_TERMS;
    var prev = window.MASAR_COUNTS || {}, prevPer = prev.perSubject || {};
    var hasF = F.length > 0, hasQ = Object.keys(QB).length > 0, hasM = Object.keys(MM).length > 0;
    var hasT = Array.isArray(terms) && terms.length > 0;
    var lesIds = Object.keys(LES), hasL = lesIds.length > 0;
    var per = {}, q = 0, m = 0, flash = 0;
    function slot(id) {
      if (!per[id]) {
        var p = prevPer[id] || {};
        per[id] = { files: p.files || 0, lectures: p.lectures || 0, sections: p.sections || 0, qfiles: p.qfiles || 0,
          questions: p.questions || 0, maps: p.maps || 0, terms: p.terms || 0, flash: p.flash || 0 };
      }
      return per[id];
    }
    SUB.forEach(function (s) { slot(s.id); });
    Object.keys(prevPer).forEach(slot);
    function fileOf(id) { for (var i = 0; i < F.length; i++) if (F[i].id === id) return F[i]; return null; }
    if (hasF) {
      Object.keys(per).forEach(function (k) { per[k].files = 0; per[k].lectures = 0; per[k].sections = 0; per[k].qfiles = 0; });
      F.forEach(function (f) {
        var p = slot(f.subject); p.files++;
        if (f.part === 'lectures') p.lectures++;
        else if (f.part === 'questions') p.qfiles++;
        else p.sections++;
      });
    }
    if (hasQ) {
      Object.keys(per).forEach(function (k) { per[k].questions = 0; });
      Object.keys(QB).forEach(function (id) {
        var n = (QB[id] || []).length; q += n;
        var f = fileOf(id); if (f) slot(f.subject).questions += n;
      });
    }
    if (hasM) {
      Object.keys(per).forEach(function (k) { per[k].maps = 0; });
      Object.keys(MM).forEach(function (id) {
        m++; var f = fileOf(id); if (f) slot(f.subject).maps++;
      });
    }
    if (hasT) {
      Object.keys(per).forEach(function (k) { per[k].terms = 0; });
      terms.forEach(function (t) { if (t && per[t.s]) per[t.s].terms++; });
    }
    if (hasL) {
      Object.keys(per).forEach(function (k) { per[k].flash = 0; });
      lesIds.forEach(function (id) {
        var n = (LES[id].flash || []).length; flash += n;
        var f = fileOf(id); if (f) slot(f.subject).flash += n;
      });
    }
    window.MASAR_COUNTS = {
      files: hasF ? F.length : (prev.files || 0),
      lectures: hasF ? F.filter(function (f) { return f.part === 'lectures'; }).length : (prev.lectures || 0),
      sections: hasF ? F.filter(function (f) { return f.part !== 'lectures' && f.part !== 'questions'; }).length : (prev.sections || 0),
      qfiles: hasF ? F.filter(function (f) { return f.part === 'questions'; }).length : (prev.qfiles || 0),
      questions: hasQ ? q : (prev.questions || 0),
      maps: hasM ? m : (prev.maps || 0),
      terms: hasT ? terms.length : (prev.terms || 0),
      cards: hasT ? terms.length : (prev.cards || 0),
      flash: hasL ? flash : (prev.flash || 0),
      perSubject: per
    };
    return window.MASAR_COUNTS;
  } catch (e) { return window.MASAR_COUNTS; }
};
