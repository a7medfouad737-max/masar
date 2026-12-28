/* مسار · أعداد حقيقية محسوبة من data.js + qbank.js + mindmaps-data.js — تتولّد آليًا */
window.MASAR_COUNTS = {
 "files": 64,
 "cards": 685,
 "questions": 534,
 "maps": 53,
 "perSubject": {
  "math": {
   "files": 1,
   "lectures": 1,
   "qfiles": 0,
   "questions": 9,
   "maps": 1
  },
  "infection": {
   "files": 7,
   "lectures": 7,
   "qfiles": 0,
   "questions": 70,
   "maps": 6
  },
  "quality": {
   "files": 8,
   "lectures": 8,
   "qfiles": 0,
   "questions": 80,
   "maps": 8
  },
  "chem": {
   "files": 9,
   "lectures": 3,
   "qfiles": 2,
   "questions": 70,
   "maps": 7
  },
  "anatomy": {
   "files": 12,
   "lectures": 6,
   "qfiles": 2,
   "questions": 107,
   "maps": 11
  },
  "physics": {
   "files": 9,
   "lectures": 4,
   "qfiles": 3,
   "questions": 58,
   "maps": 6
  },
  "mechanics": {
   "files": 10,
   "lectures": 7,
   "qfiles": 3,
   "questions": 70,
   "maps": 7
  },
  "rights": {
   "files": 8,
   "lectures": 7,
   "qfiles": 1,
   "questions": 70,
   "maps": 7
  }
 }
};

/* إعادة حساب من FILES الفعلي بعد ما السكربتات تضيف ملفاتها */
window.MASAR_RECOUNT = function () {
  try {
    var F = window.FILES || [], SUB = window.SUBJECTS || [], QB = window.MASAR_QBANK || {}, MM = window.MASAR_MM || {};
    var per = {}, q = 0, m = 0;
    SUB.forEach(function (s) { per[s.id] = { files: 0, lectures: 0, qfiles: 0, questions: 0, maps: 0 }; });
    F.forEach(function (f) {
      var p = per[f.subject]; if (!p) return;
      p.files++;
      if (f.part === 'lectures') p.lectures++;
      if (f.part === 'questions') p.qfiles++;
    });
    Object.keys(QB).forEach(function (id) {
      var f = null, i;
      for (i = 0; i < F.length; i++) if (F[i].id === id) { f = F[i]; break; }
      var n = (QB[id] || []).length; q += n;
      if (f && per[f.subject]) per[f.subject].questions += n;
    });
    Object.keys(MM).forEach(function (id) {
      var f = null, i; m++;
      for (i = 0; i < F.length; i++) if (F[i].id === id) { f = F[i]; break; }
      if (f && per[f.subject]) per[f.subject].maps++;
    });
    var prev = window.MASAR_COUNTS || {};
    var terms = window.MASAR_TERMS;
    /* لو ملف البيانات مش محمّل في الصفحة دي، منصفّرش الرقم — بنسيب الرقم المحسوب في counts.js */
    window.MASAR_COUNTS = {
      files: F.length || prev.files || 0,
      cards: Array.isArray(terms) && terms.length ? terms.length : (prev.cards || 0),
      questions: Object.keys(QB).length ? q : (prev.questions || 0),
      maps: Object.keys(MM).length ? m : (prev.maps || 0),
      perSubject: F.length ? per : (prev.perSubject || {})
    };
    return window.MASAR_COUNTS;
  } catch (e) { return window.MASAR_COUNTS; }
};
