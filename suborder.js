/* مسار — ترتيب المواد من تاريخ الامتحان المخزّن في SUBJECTS (مصدر واحد) */
(function () {
  'use strict';
  function subs() { return window.SUBJECTS || (typeof SUBJECTS !== 'undefined' ? SUBJECTS : []); }
  function of(id) {
    var S = subs();
    for (var i = 0; i < S.length; i++) if (S[i].id === id) return S[i];
    return null;
  }
  function examOf(id) {
    var s = of(id);
    if (!s || !s.exam) return null;
    return { start: s.exam, end: s.examEnd || s.exam };
  }
  function startMs(id) { var e = examOf(id); return e ? new Date(e.start).getTime() : Infinity; }
  function isDone(id, now) {
    var e = examOf(id);
    if (!e) return false;
    var t = (now == null ? Date.now() : now);
    return new Date(e.end).getTime() < t;
  }
  /* اللي امتحانه جاي الأول، واللي خلص آخر القايمة */
  function sort(list, now) {
    var t = (now == null ? Date.now() : now);
    return list.slice().sort(function (a, b) {
      var da = isDone(a.id, t), db = isDone(b.id, t);
      if (da !== db) return da ? 1 : -1;
      var x = startMs(a.id), y = startMs(b.id);
      if (x !== y) return x - y;
      return 0;
    });
  }
  window.MASAR_SUBJECT = of;
  window.MASAR_EXAM_OF_SUBJECT = examOf;
  window.MASAR_SUBJECT_DONE = isDone;
  window.MASAR_SORT_SUBJECTS = sort;
})();
