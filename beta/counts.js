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
    /* بنقرا من globals بأساميها الحقيقية — data.js بيعرّف FILES و SUBJECTS بـconst،
       فمش موجودين على window غير لما app-c.js ينسخهم. لو مش محمّلين خالص منلمسهمش. */
    var F = window.FILES || (function () { try { return typeof FILES !== 'undefined' ? FILES : null; } catch (e) { return null; } })() || [];
    var SUB = window.SUBJECTS || (function () { try { return typeof SUBJECTS !== 'undefined' ? SUBJECTS : null; } catch (e) { return null; } })() || [];
    var QB = window.MASAR_QBANK || {}, MM = window.MASAR_MM || {};
    var terms = window.MASAR_TERMS;
    var prev = window.MASAR_COUNTS || {}, prevPer = prev.perSubject || {};
    /* المصادر: ملف محمّل بالكامل ولا لأ — كل رقم بيعتمد على مصدره هو بس */
    var hasF = F.length > 0;
    var hasQ = Object.keys(QB).length > 0;
    var hasM = Object.keys(MM).length > 0;
    var per = {}, q = 0, m = 0, ids = {};
    function slot(id) {
      if (!per[id]) per[id] = { files: 0, lectures: 0, qfiles: 0, questions: 0, maps: 0 };
      return per[id];
    }
    SUB.forEach(function (s) { ids[s.id] = 1; slot(s.id); });
    Object.keys(prevPer).forEach(function (k) { ids[k] = 1; slot(k); });
    if (hasF) {
      F.forEach(function (f) {
        var p = slot(f.subject);
        p.files++;
        if (f.part === 'lectures') p.lectures++;
        if (f.part === 'questions') p.qfiles++;
      });
    }
    if (hasQ) {
      Object.keys(QB).forEach(function (id) {
        var f = null, i;
        for (i = 0; i < F.length; i++) if (F[i].id === id) { f = F[i]; break; }
        var n = (QB[id] || []).length; q += n;
        if (f && per[f.subject]) per[f.subject].questions += n;
      });
    }
    if (hasM) {
      Object.keys(MM).forEach(function (id) {
        var f = null, i; m++;
        for (i = 0; i < F.length; i++) if (F[i].id === id) { f = F[i]; break; }
        if (f && per[f.subject]) per[f.subject].maps++;
      });
    }
    /* الدمج: بناخد الأكبر بين اللي اتحسب دلوقتي والرقم المحسوب في counts.js.
       السبب: مش كل صفحة بتحمّل كل مصادر البيانات (bank.html بتحمّل qbank بس،
       catalog بتحمّل ملفات زيادة)، فلو أخدنا الأصغر الأرقام كانت بتنقص من صفحة لصفحة. */
    function big(a, b) { a = +a || 0; b = +b || 0; return a > b ? a : b; }
    var outPer = {};
    Object.keys(per).forEach(function (k) {
      var c = per[k], p = prevPer[k] || {};
      outPer[k] = {
        files: big(c.files, p.files),
        lectures: big(c.lectures, p.lectures),
        qfiles: big(c.qfiles, p.qfiles),
        questions: big(c.questions, p.questions),
        maps: big(c.maps, p.maps)
      };
    });
    window.MASAR_COUNTS = {
      files: big(F.length, prev.files),
      cards: (Array.isArray(terms) && terms.length) ? big(terms.length, prev.cards) : (prev.cards || 0),
      questions: big(q, prev.questions),
      maps: big(m, prev.maps),
      perSubject: Object.keys(outPer).length ? outPer : prevPer
    };
    return window.MASAR_COUNTS;
  } catch (e) { return window.MASAR_COUNTS; }
};
