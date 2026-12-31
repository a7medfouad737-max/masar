/* مسار — جدول امتحانات الفاينال (Level 1)
   المواعيد بتوقيت مصر (UTC+2) ومكتوبة بالoffset صريح عشان تتحسب صح
   مهما كان توقيت الجهاز. مفيش أي حساب لتوقيت تاني. */
window.MASAR_EXAMS = [
  { id: 'epu106', subject: 'quality',   name: 'Intro to Quality',                              code: 'EPU 106',  start: '2026-12-28T10:30:00+02:00', end: '2026-12-28T12:30:00+02:00' },
  { id: 'epu107', subject: 'rights',    name: 'Human Rights',                                  code: 'EPU 107',  start: '2026-12-28T12:30:00+02:00', end: '2026-12-28T14:30:00+02:00' },
  { id: 'ahst104', subject: 'mechanics', name: 'Mechanics',                                     code: 'AHST 104', start: '2027-01-03T10:30:00+02:00', end: '2027-01-03T12:30:00+02:00' },
  { id: 'ahst102', subject: 'math',     name: 'Mathematics',                                    code: 'AHST 102', start: '2027-01-10T10:30:00+02:00', end: '2027-01-10T12:30:00+02:00' },
  { id: 'ahst116', subject: 'infection', name: 'Infection Control and Occupational Safety',     code: 'AHST 116', start: '2027-01-12T10:30:00+02:00', end: '2027-01-12T12:30:00+02:00' },
  { id: 'ahst101', subject: 'physics',  name: 'Basic Physics',                                  code: 'AHST 101', start: '2027-01-14T10:30:00+02:00', end: '2027-01-14T12:30:00+02:00' },
  { id: 'ahst111', subject: 'anatomy',  name: 'General Anatomy and Histology for Technologists', code: 'AHST 111', start: '2027-01-17T10:30:00+02:00', end: '2027-01-17T12:30:00+02:00' },
  { id: 'ahst105', subject: 'chem',     name: 'General Chemistry',                              code: 'AHST 105', start: '2027-01-20T10:30:00+02:00', end: '2027-01-20T12:30:00+02:00' }
];

(function () {
  'use strict';
  var E = window.MASAR_EXAMS || [];

  function startMs(e) { return new Date(e.start).getTime(); }
  function endMs(e) { return new Date(e.end).getTime(); }

  /* أقرب امتحان لسه ما بدأش */
  window.MASAR_NEXT_EXAM = function (now) {
    var t = (now == null ? Date.now() : now), best = null;
    for (var i = 0; i < E.length; i++) if (startMs(E[i]) > t && (!best || startMs(E[i]) < startMs(best))) best = E[i];
    return best;
  };

  /* أقرب امتحان لمادة معيّنة (لسه ما بدأش)، ولو خلص خلاص بيرجع آخر امتحان فيها */
  window.MASAR_EXAM_OF = function (subjectId, now) {
    var t = (now == null ? Date.now() : now), up = null, any = null;
    for (var i = 0; i < E.length; i++) {
      if (E[i].subject !== subjectId) continue;
      if (!any || startMs(E[i]) < startMs(any)) any = E[i];
      if (startMs(E[i]) > t && (!up || startMs(E[i]) < startMs(up))) up = E[i];
    }
    return up || any;
  };

  window.MASAR_EXAM_START = startMs;
  window.MASAR_EXAM_END = endMs;

  /* تفكيك الوقت الباقي: أيام/ساعات/دقايق/ثواني */
  window.MASAR_SPLIT = function (ms) {
    if (ms < 0) ms = 0;
    var s = Math.floor(ms / 1000);
    return {
      d: Math.floor(s / 86400),
      h: Math.floor((s % 86400) / 3600),
      m: Math.floor((s % 3600) / 60),
      s: s % 60,
      totalHours: Math.floor(s / 3600),
      totalDays: Math.floor(s / 86400)
    };
  };
})();

/* بلوك جاهز (يستخدمه «الامتحان قرّب») — سطر الامتحان الجاي + قائمة مختصرة */
window.MASAR_EXAMS_BLOCK = function (limit) {
  var E = (window.MASAR_EXAMS || []).slice().sort(function (a, b) { return new Date(a.start) - new Date(b.start); });
  if (!E.length) return '';
  var AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var ar = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '0123456789'[+d]; }); };
  var dayOf = function (iso) {
    var p = iso.slice(0, 10).split('-');
    return AR[new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay()];
  };
  var MON = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var dateOf = function (iso) {
    var p = iso.slice(0, 10).split('-');
    return dayOf(iso) + ' ' + ar(+p[2]) + ' ' + MON[+p[1] - 1];
  };
  var now = Date.now();
  var next = window.MASAR_NEXT_EXAM ? window.MASAR_NEXT_EXAM(now) : null;
  var p = next ? window.MASAR_SPLIT(new Date(next.start).getTime() - now) : null;
  var left = !next ? '' : (p.d > 0 ? 'باقي ' + ar(p.d) + ' يوم و' + ar(p.h) + ' ساعة' : 'باقي ' + ar(p.h) + ' ساعة و' + ar(p.m) + ' دقيقة');
  var rows = E.slice(0, limit || E.length).map(function (e) {
    var st = new Date(e.start).getTime(), pp = window.MASAR_SPLIT(st - now);
    var l = st <= now ? 'خلص' : (pp.d > 0 ? 'باقي ' + ar(pp.d) + ' يوم' : 'باقي ' + ar(pp.h) + ' ساعة');
    return '<div class="x-item"><span class="x-dot" style="background:#D9553A"></span><span class="x-b">' +
      '<p class="x-n">' + e.name + '<small>' + e.code + '</small></p>' +
      '<span class="x-when"><span>' + dateOf(e.start) + '</span><span class="x-time" dir="ltr">' + e.start.slice(11, 16) + ' – ' + e.end.slice(11, 16) + '</span></span>' +
      '<span class="x-left">' + l + '</span></span></div>';
  }).join('');
  return '<div class="x-wrap" style="margin-bottom:16px">' +
    '<div class="x-hero"><p class="x-kick">الامتحان الجاي</p>' +
    '<h1 class="x-h1">' + (next ? next.name : 'خلص جدول الامتحانات') + '</h1>' +
    '<p class="x-sub">' + (next ? dateOf(next.start) + ' · ' + next.start.slice(11, 16) + ' بتوقيت مصر · ' + left : '') + '</p></div>' +
    '<div class="x-list">' + rows + '</div>' +
    '<a class="n-btn ghost" style="display:block;text-align:center;text-decoration:none;margin-top:12px" href="exams.html">الجدول كامل بالعدّاد</a>' +
    '</div>';
};
