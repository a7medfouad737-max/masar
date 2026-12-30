/* مسار — مصدر واحد لعدد المحاضرات المخلّصة (وقاعدة الجمع العربي).
   الفكرة: كل صفحة بتسأل الدالة دي، مفيش حساب تاني في أي مكان.
   - الحساب مش مسجّل → البيانات المحلية (localStorage) فورًا.
   - الحساب مسجّل → بنعرض المحلي فورًا وبعدين بنحدّثه من مستند الـboard لما يوصل،
     عشان الصفحة ما تستناش الشبكة وما تطلعش صفر غلط. */
(function () {
  'use strict';
  var V1 = 'masar.v1';

  function readLocal() {
    try { return JSON.parse(localStorage.getItem(V1) || '{}') || {}; } catch (e) { return {}; }
  }

  /* كام محاضرة مخلّصة على الجهاز ده (كائن ids) */
  function localDone() {
    var v = readLocal();
    return v.done && typeof v.done === 'object' ? v.done : {};
  }

  function count(o) { return Object.keys(o || {}).length; }
  /* ids معروفة في المنهج بس — أي id غريب بيتجاهل في العدّ */
  function clean(ids) {
    var F = window.FILES || [];
    var keys = Array.isArray(ids) ? ids : Object.keys(ids || {});
    if (!F.length) { var raw = {}; keys.forEach(function (k) { raw[k] = 1; }); return raw; }
    var set = {}, out = {};
    F.forEach(function (f) { set[f.id] = 1; });
    keys.forEach(function (k) { if (set[k]) out[k] = 1; });
    return out;
  }
  function union(a, b) {
    var o = {};
    (Array.isArray(a) ? a : Object.keys(a || {})).forEach(function (k) { o[k] = 1; });
    (Array.isArray(b) ? b : Object.keys(b || {})).forEach(function (k) { o[k] = 1; });
    return o;
  }

  /* التقسيم لكل مادة — من FILES لو متاحة */
  function bySubject(ids) {
    var out = {}, FILES = window.FILES || [];
    Object.keys(ids || {}).forEach(function (id) {
      var f = null;
      for (var i = 0; i < FILES.length; i++) { if (FILES[i].id === id) { f = FILES[i]; break; } }
      var s = f ? f.subject : String(id).split('-')[0];
      out[s] = (out[s] || 0) + 1;
    });
    return out;
  }

  function snapshot(ids, source) {
    return { ids: ids, n: count(ids), bySubj: bySubject(ids), source: source, ready: true };
  }

  /* القراءة الفورية: محلي دايمًا */
  function done() { return snapshot(localDone(), 'local'); }

  /* تحديث من الـboard لو مسجّل دخول. cb بيتنادى مرة واحدة على الأكثر. */
  function refresh(cb, tries) {
    cb = cb || function () { };
    tries = tries || 0;
    var fb = window.firebase;
    if (!fb || !fb.apps || !fb.apps.length || !fb.auth || !fb.firestore) {
      if (tries < 25) return setTimeout(function () { refresh(cb, tries + 1); }, 200);
      return;                       /* مفيش فايربيز: نفضل على المحلي */
    }
    var user = null;
    try { user = fb.auth().currentUser; } catch (e) { }
    if (!user) {
      /* ممكن تسجيل الدخول يخلص بعد شوية */
      if (tries < 25) return setTimeout(function () { refresh(cb, tries + 1); }, 400);
      return;
    }
    var db;
    try { db = fb.firestore(); } catch (e) { return; }
    db.collection('board').doc(user.uid).get().then(function (snap) {
      var d = (snap && snap.exists) ? (snap.data() || {}) : {};
      var pub = d.pub || {};
      var boardN = typeof pub.done === 'number' ? pub.done : (typeof d.lectures === 'number' ? d.lectures : null);
      if (boardN === null) return;               /* الـboard مفيهوش رقم: نفضل على المحلي */
      var loc = localDone(), locN = count(loc);

      /* الـboard هو الحقيقة، بس مستند قديم مايمسحش محاضرة لسه معلّمة على الجهاز:
         بناخد الأكبر من الاتنين. */
      var boardIds = (pub.doneIds && (Array.isArray(pub.doneIds) || typeof pub.doneIds === 'object')) ? pub.doneIds : null;

      if (boardIds) {
        /* عندنا ids من السيرفر: العدد = اتحاد المحلي والسيرفر (بس للمحاضرات المعروفة).
           كده العدد بيتولّد من العلامات نفسها، وينزل وينزل صح. */
        var u = clean(union(loc, boardIds));
        cb({ ids: u, n: count(u), bySubj: bySubject(u), source: 'board', ready: true });
        return;
      }
      /* نسخة قديمة من غير ids: العدد الأكبر من الاتنين، والـids من المحلي */
      cb({ n: Math.max(boardN, locN), bySubj: pub.subj || bySubject(loc), ids: loc, source: 'board', ready: true, partial: true });
    })['catch'](function () { /* الشبكة وقعت: المحلي شغال */ });
  }

  /* ---------- جمع عربي: ١ مفرد، ٢ مثنى، ٣–١٠ جمع، ١١+ مفرد ---------- */
  function plural(n, one, two, few, many) {
    n = Math.abs(Number(n) || 0);
    var m = n % 100;
    if (n === 1) return one;
    if (n === 2) return two;
    if (m >= 3 && m <= 10) return few;
    return many;
  }

  /* العبارة كاملة: الرقم جزء منها، ومفيش رقم مع ١ أو ٢ */
  function countPhrase(n, w) {
    n = Math.abs(Number(n) || 0);
    var m = n % 100;
    if (n === 1) return w.one;
    if (n === 2) return w.two;
    if (m >= 3 && m <= 10) return n + ' ' + w.few;
    return n + ' ' + w.many;
  }

  window.MasarProgress = { done: done, refresh: refresh, localDone: localDone, count: count };
  window.MasarAr = window.MasarAr || {};
  window.MasarAr.plural = plural;
  window.MasarAr.count = countPhrase;
})();
