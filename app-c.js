/* مسار — منطق الموقع */
(function () {
  const ar = n => String(n).replace(/[0-9]/g, d => '0123456789'[+d]);
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const qs = k => new URLSearchParams(location.search).get(k);
  /* حروف الاختيارات: كل درس يقدر يحدد حروفه (مثلاً أ ب ج د) وإلا الافتراضي A B C D */
  const LETTERS = id => ((typeof LESSONS !== 'undefined' && LESSONS[id] && LESSONS[id].letters) || 'ABCD');
  window.MASAR_LETTERS = LETTERS;

  /* ---------- نسخة PDF من كل عرض ---------- */
  /* كل ملف ليه نسخة PDF جنبه في pdf/<id>.pdf، والإجابة معلّمة على طول في ملفات الأسئلة */
  const PDF_IDS = new Set(["rights-l1","rights-l2","rights-l3","rights-l4","rights-l6","rights-l7","rights-l8","rights-final-review","quality-l1","quality-l2","quality-l3","quality-l4","quality-l5","quality-l6","quality-l7","quality-l8","quality-final-review","anatomy-l1","anatomy-l2","anatomy-l3","anatomy-l4","anatomy-l7","anatomy-s1","anatomy-s2","anatomy-l6","anatomy-s3","anatomy-s4","anatomy-q1","anatomy-q2","math-l1","physics-l1","physics-l2-cf","physics-l3","physics-l4","physics-s1","physics-s2","physics-q1","physics-q2","physics-q3","mechanics-l1","mechanics-l2","mechanics-l3","mechanics-l4","mechanics-l5","mechanics-l6","mechanics-l7","mechanics-q1","mechanics-q2","mechanics-q3","infection-l1","infection-l2","infection-l3","infection-l5","infection-l6","infection-l7","infection-l8","chem-l1","chem-l2","chem-l3","chem-s1","chem-s2","chem-s3","chem-s4","chem-q1","chem-q2"]);
  const PDF_PAGES = {"quality-l1": 17, "quality-l2": 21, "quality-l3": 24, "quality-l4": 15, "quality-l5": 16, "quality-l6": 16, "quality-l7": 17, "quality-l8": 23, "anatomy-l1": 19, "rights-l1": 12, "rights-l2": 14, "rights-l3": 7, "rights-l4": 8, "rights-l6": 9, "rights-l7": 9, "rights-l8": 7, "anatomy-l2": 7, "anatomy-l3": 8, "anatomy-l4": 7, "anatomy-l7": 9, "anatomy-s1": 14, "anatomy-s2": 13, "anatomy-l6": 22, "anatomy-s3": 13, "anatomy-s4": 16, "anatomy-q1": 51, "anatomy-q2": 30, "math-l1": 22, "physics-l1": 37, "physics-l2-cf": 32, "physics-l3": 34, "physics-l4": 24, "physics-s1": 32, "physics-s2": 28, "physics-q1": 28, "physics-q2": 11, "physics-q3": 38, "mechanics-l1": 26, "mechanics-l2": 21, "mechanics-l3": 24, "mechanics-l4": 24, "mechanics-l5": 18, "mechanics-l6": 20, "mechanics-l7": 29, "mechanics-q1": 19, "mechanics-q2": 36, "mechanics-q3": 23, "infection-l1": 13, "infection-l2": 16, "infection-l3": 11, "infection-l5": 13, "infection-l6": 19, "infection-l7": 15, "infection-l8": 20, "chem-l1": 21, "chem-l2": 18, "chem-l3": 37, "chem-s1": 20, "chem-s2": 37, "chem-s3": 25, "chem-s4": 29, "chem-q1": 21, "chem-q2": 21};
  const PDF_NOTE = {"quality-l1": "شرح كامل ومخططات", "quality-l2": "شرح كامل ومخططات", "quality-l3": "شرح كامل ومخططات", "quality-l4": "شرح كامل ومخططات", "quality-l5": "شرح كامل ومخططات", "quality-l6": "شرح كامل ومخططات", "quality-l7": "شرح كامل ومخططات", "quality-l8": "شرح كامل ومخططات", "anatomy-l1": "شرح كامل ومخططات", "rights-l1": "شرح كامل ومخططات", "rights-l2": "شرح كامل ومخططات", "rights-l3": "شرح كامل ومخططات", "rights-l4": "شرح كامل ومخططات", "rights-l6": "شرح كامل ومخططات", "rights-l7": "شرح كامل ومخططات", "rights-l8": "شرح كامل ومخططات", "anatomy-l2": "شرح كامل ومخططات", "anatomy-l3": "شرح كامل ومخططات", "anatomy-l4": "شرح كامل ومخططات", "anatomy-l7": "شرح كامل ومخططات", "anatomy-s1": "شرح كامل ومخططات", "anatomy-s2": "شرح كامل ومخططات", "anatomy-l6": "شرح كامل ومخططات", "anatomy-s3": "شرح كامل ومخططات", "anatomy-s4": "شرح كامل ومخططات", "anatomy-q1": "شرح كامل ومخططات", "anatomy-q2": "شرح كامل ومخططات", "math-l1": "شرح كامل ومخططات", "physics-l1": "شرح كامل ومخططات", "physics-l2-cf": "شرح كامل ومخططات", "physics-l3": "شرح كامل ومخططات", "physics-l4": "شرح كامل ومخططات", "physics-s1": "شرح كامل ومخططات", "physics-s2": "شرح كامل ومخططات", "physics-q1": "شرح كامل ومخططات", "physics-q2": "شرح كامل ومخططات", "physics-q3": "شرح كامل ومخططات", "mechanics-l1": "شرح كامل ومخططات", "mechanics-l2": "شرح كامل ومخططات", "mechanics-l3": "شرح كامل ومخططات", "mechanics-l4": "شرح كامل ومخططات", "mechanics-l5": "شرح كامل ومخططات", "mechanics-l6": "شرح كامل ومخططات", "mechanics-l7": "شرح كامل ومخططات", "mechanics-q1": "شرح كامل ومخططات", "mechanics-q2": "شرح كامل ومخططات", "mechanics-q3": "شرح كامل ومخططات", "infection-l1": "شرح كامل ومخططات", "infection-l2": "شرح كامل ومخططات", "infection-l3": "شرح كامل ومخططات", "infection-l5": "شرح كامل ومخططات", "infection-l6": "شرح كامل ومخططات", "infection-l7": "شرح كامل ومخططات", "infection-l8": "شرح كامل ومخططات", "chem-l1": "شرح كامل ومخططات", "chem-l2": "شرح كامل ومخططات", "chem-l3": "شرح كامل ومخططات", "chem-s1": "شرح كامل ومخططات", "chem-s2": "شرح كامل ومخططات", "chem-s3": "شرح كامل ومخططات", "chem-s4": "شرح كامل ومخططات", "chem-q1": "شرح كامل ومخططات", "chem-q2": "شرح كامل ومخططات"};
  const hasPdf = f => !!(f && f.id && PDF_IDS.has(f.id));
  const pdfHref = f => 'pdf/' + encodeURIComponent(f.id) + '.pdf';
  const pdfBtnHTML = f => hasPdf(f)
    ? `<a class="dl pdf" href="${pdfHref(f)}" target="_blank" rel="noopener" title="نسخة PDF" style="font-size:9.5px;font-weight:800;letter-spacing:.02em">PDF</a>`
    : '';

  /* ---------------- store ---------------- */
  const KEY = 'masar.v1';
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function load() {
    let s = {};
    try { s = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { s = {}; }
    s.done = s.done || {}; s.quiz = s.quiz || {}; s.cards = s.cards || {}; s.visits = s.visits || [];
    s.unsure = s.unsure || {}; s.badges = s.badges || {}; s.timer = s.timer || null; s.fs = s.fs || 1;
    s.sessions = s.sessions || []; s.pre = s.pre || {};
    s.rev = s.rev || {}; s.mist = s.mist || {}; s.got = s.got || {}; s.opened = s.opened || {};
    s.notes = s.notes || {}; s.hl = s.hl || {}; s.wk = s.wk || {};
    if (!s.visits.includes(today())) { s.visits.push(today()); }
    return s;
  }
  let S = load();
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));

  /* ---------- سجل الأسبوع (لمسابقة الأسبوع) ---------- */
  /* الأسبوع يبدأ السبت، وبنحفظ المحاضرات وأفضل كويز لكل أسبوع عشان الترتيب يتحسب من نشاط حقيقي */
  const wkStamp = ts => {
    const d = new Date(ts || Date.now());
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - ((d.getDay() + 1) % 7));
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  function wkRec() {
    S.wk = S.wk || {};
    const k = wkStamp();
    const r = S.wk[k] || (S.wk[k] = { d: {}, q: {} });
    const keys = Object.keys(S.wk).sort();
    while (keys.length > 10) delete S.wk[keys.shift()];
    return r;
  }
  function wkDone(id, on) { const r = wkRec(); if (on) r.d[id] = 1; else delete r.d[id]; }
  function wkQuiz(id, p) { const r = wkRec(); r.q[id] = Math.max(r.q[id] || 0, p || 0); }

  const subj = id => SUBJECTS.find(s => s.id === id) || SUBJECTS[0];
  /* المادة الافتراضية لما مفيش ?subject= — مصدر واحد للهيرو والقايمة */
  const defaultSubject = () => {
    const withFiles = sortByExam(SUBJECTS.filter(s => filesOf(s.id).length));
    return (withFiles[0] || SUBJECTS[0] || {}).id;
  };
  window.MASAR_DEFAULT_SUBJECT = defaultSubject;
  const filesOf = id => FILES.filter(f => f.subject === id);
  const fileById = id => FILES.find(f => f.id === id);
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;

  function subjPct(id) {
    const fs = filesOf(id);
    return pct(fs.filter(f => S.done[f.id]).length, fs.length);
  }
  /* التقدّم بيتحسب بالمحاضرات بس — 64 ملف فيها سكاشن وملفات أسئلة، مش محاضرات */
  const LECF = FILES.filter(f => f.part === 'lectures');
  function lecDone() { return LECF.filter(f => S.done && S.done[f.id]).length; }
  function termPct() { return pct(lecDone(), LECF.length); }
  function quizCount() { return Object.keys(S.quiz || {}).length; }
  function cardTotal() {
    let t = 0; Object.keys(LESSONS).forEach(id => { t += (LESSONS[id].flash || []).length; }); return t;
  }
  function quizAvg() {
    const vals = Object.values(S.quiz).map(q => q.best || 0);
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
  }
  function dueCards() {
    let total = 0, seen = 0;
    Object.keys(LESSONS).forEach(id => {
      const n = (LESSONS[id].flash || []).length;
      total += n; seen += Object.keys(S.cards[id] || {}).length;
    });
    return Math.max(0, total - seen);
  }
  function streak() {
    const days = S.visits.slice().sort();
    let run = 0;
    let d = new Date(today());
    for (;;) {
      const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      if (days.includes(k)) { run++; d.setDate(d.getDate() - 1); } else break;
    }
    return run;
  }

  /* ---------------- shared bits ---------------- */
  const ICON = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 4v11m0 0 4-4m-4 4-4-4"/><path d="M5 19h14"/></svg>'
  };

  const GLYPH = { anatomy:'\u25CD', chem:'\u2697', physics:'\u2301', mechanics:'\u2699', quality:'\u25CE', rights:'\u00A7', infection:'\u2623', math:'\u2211' };
  function firstTerm(id) {
    const L = LESSONS[id];
    if (!L) return '';
    const d = (L.blocks || []).find(b => b.t === 'defs' && b.items && b.items.length);
    if (d) {
      const it = d.items[0];
      const t = (it[0] || it[1] || '').replace(/<[^>]+>/g, '');
      if (t) return t.slice(0, 26);
    }
    return '';
  }
  function thumbHTML(f, i) {
    const s = subj(f.subject);
    return `<span class="thumb" style="--c:${s.color}"><span class="tg">${GLYPH[s.id] || '\u25CF'}</span><span class="tn">${ar(i + 1)}</span><span class="tl">${firstTerm(f.id)}</span></span>`;
  }

  function ringHTML(value, size) {
    const r = 34, c = 2 * Math.PI * r;
    const off = c - (value / 100) * c;
    return `<div class="ring" style="width:${size}px;height:${size}px">
      <svg width="${size}" height="${size}" viewBox="0 0 84 84">
        <circle cx="42" cy="42" r="${r}" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="7"/>
        <circle cx="42" cy="42" r="${r}" fill="none" stroke="#EFB53A" stroke-width="7" stroke-linecap="round"
          stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>
      </svg>
      <div class="val">${ar(value)}%<small>الترم</small></div>
    </div>`;
  }

  function footerHTML() {
    return `<footer>
      <div class="made">CREATED BY AHMED FOUAD</div>
      <div class="links"><a href="about.html">عن الموقع</a><a href="index.html">الرئيسية</a></div>
    </footer>`;
  }


  /* ---------------- الهيدر والقائمة الجانبية (مرحلة ب٢) ---------------- */
  /* أرقام عربية-هندية (زي باقي الموقع في العناوين) */
  function arNum(n) { return String(n); }
  /* صيغة العدد الصح بالعربي: ١ سؤال، ٢ سؤالان، ٣–١٠ أسئلة */
  function qWord(n) { n = +n || 0; if (n === 1) return 'سؤال'; if (n === 2) return 'سؤالان'; return 'أسئلة'; }
  function mWord(n) { n = +n || 0; if (n === 1) return 'دقيقة'; if (n === 2) return 'دقيقتين'; return 'دقائق'; }
  /* عدد الأسئلة المعروض على الكارت: عدد الملف نفسه لو متسجّل، وإلا عدد أسئلة الكويز في الموقع */
  /* ملفات بلا سلايدات (بنك أسئلة الجودة) تعرض عدد أسئلتها بدل «undefined سلايد» */
  function slidesTxt(f) {
    if (f && f.slides != null) return ar(f.slides) + ' سلايد';
    var n = qCount(f);
    return n ? ar(n) + ' ' + qWord(n) : 'بنك أسئلة';
  }
  function qCount(f) {
    const L = (LESSONS[f.id] || {});
    if (L.review) return L.review.length;
    if (f && f.questions != null) return f.questions;
    return ((L.quiz) || []).length;
  }
  /* ترتيب المواد على حسب أقرب امتحان: اللي امتحانه أقرب يجي الأول،
     والمواد اللي ملهاش امتحان في الجدول تيجي في الآخر. */
  function examOfSubject(id) {
    if (typeof window.MASAR_EXAM_OF_SUBJECT === 'function') {
      var e = window.MASAR_EXAM_OF_SUBJECT(id);
      if (e) return e;
    }
    return (typeof window.MASAR_EXAM_OF === 'function') ? window.MASAR_EXAM_OF(id) : null;
  }
  function sortByExam(list) {
    if (typeof window.MASAR_SORT_SUBJECTS === 'function') return window.MASAR_SORT_SUBJECTS(list);
    return list.slice();
  }
  /* سطر «الامتحان الجاي» في الرئيسية */
  function examStripHTML() {
    if (typeof window.MASAR_NEXT_EXAM !== 'function') return '';
    var e = window.MASAR_NEXT_EXAM();
    if (!e) return '';
    var st = new Date(e.start).getTime(), p = window.MASAR_SPLIT(st - Date.now());
    var num = function (n) { return String(n); };
    var left = p.d > 1 ? ('باقي ' + num(p.d) + ' أيام') : (p.d === 1 ? 'باقي يوم' :
      (p.h > 0 ? ('باقي ' + num(p.h) + ' ساعة') : ('باقي ' + num(p.m) + ' دقيقة')));
    return '<a class="x-strip" href="exams.html"><span class="xs-t">الامتحان الجاي</span>' +
      '<span class="xs-n">' + e.name + '</span><span class="xs-c">' + left + '</span></a>';
  }

  /* زرار الإدارة — بيظهر بس لحساب أحمد، ومش بيتضاف خالص لغيره */
  function adminItemHTML() {
    try {
      const s = JSON.parse(localStorage.getItem('masar.session') || 'null');
      const admin = !!s && (String(s.email || '').toLowerCase() === 'ahmedfouad@masar-students.web.app'
        || (!s.email && String(s.username || '').toLowerCase() === 'ahmedfouad'));
      if (admin) {
        return '<a class="ditem" id="ditemAdmin" href="who2.html"><span class="di">\u2605</span><span>\u0645\u064a\u0646 \u0633\u062c\u0644</span></a>';
      }
    } catch (e) { }
    return '';
  }

  function drawerHTML() {
    const subs = sortByExam(SUBJECTS.filter(s => filesOf(s.id).length));
    return `<div class="scrim" id="scrim"></div>
    <aside class="drawer" id="drawer" aria-hidden="true">
      <div class="dhead"><span class="dlogo">مسار</span><button class="dclose" id="dclose">✕</button></div>
      <nav class="dnav">
        <a class="ditem" href="index.html"><span class="di">⌂</span><span>الرئيسية</span></a>
        <a class="ditem" href="new.html"><span class="di">✦</span><span>الجديد</span></a>
        <a class="ditem" href="features.html"><span class="di">★</span><span>المزايا</span></a>
        <a class="ditem" href="start.html"><span class="di">➜</span><span>ابدأ من هنا</span></a>
        <a class="ditem" href="index.html#stats"><span class="di">▤</span><span>إحصائياتي</span></a>
        <a class="ditem" href="account.html"><span class="di">☺</span><span>حسابي</span></a>
        <a class="ditem" href="daily.html"><span class="di">▶</span><span>مراجعة يومية</span></a>
        <a class="ditem" href="exam.html"><span class="di">⏳</span><span>امتحان محاكاة</span></a>
        <a class="ditem" href="lastday.html"><span class="di">⚡</span><span>مراجعة آخر يوم</span></a>
        <a class="ditem" href="dash.html"><span class="di">▦</span><span>تقدّمك الأسبوعي</span></a>
        <a class="ditem" href="review.html"><span class="di">⏱</span><span>مراجعة النهاردة</span></a>
        <a class="ditem" href="mistakes.html"><span class="di">✗</span><span>دفتر الأخطاء</span></a>
        <a class="ditem" href="notes.html"><span class="di">✎</span><span>ملاحظاتي</span></a>
        <a class="ditem" href="find.html"><span class="di">⌕</span><span>البحث</span></a>
        <a class="ditem" href="examsoon.html"><span class="di">⚑</span><span>الامتحان قرّب</span></a>
        <a class="ditem" href="exams.html"><span class="di">▤</span><span>جدول الامتحانات</span></a>
        <a class="ditem" href="alerts.html"><span class="di">⚙</span><span>التنبيهات</span></a>
        <a class="ditem" href="explain.html"><span class="di">✍</span><span>اشرحه بكلامك</span></a>
        <a class="ditem" href="sleep.html"><span class="di">☾</span><span>مراجعة قبل النوم</span></a>
        <a class="ditem" href="quickreview.html"><span class="di">↻</span><span>مراجعة سريعة</span></a>
        ${adminItemHTML()}
      </nav>
      <div class="dsep">المواد</div>
      <nav class="dnav">
        ${subs.map(s => `<a class="ditem" href="subject.html?subject=${s.id}">
          <span class="di" style="background:${s.color}">${GLYPH[s.id] || '●'}</span>
          <span>${s.name}</span>
          <span class="dp">${ar(subjPct(s.id))}%</span></a>`).join('')}
      </nav>
      <div class="dfoot">CREATED BY AHMED FOUAD</div>
    </aside>`;
  }

  function buildChrome() {
    if (document.getElementById('chrome')) return;   /* القائمة بتترسم مرة واحدة بس */
    const host = document.createElement('div');
    host.id = 'chrome';
    host.innerHTML = `<header class="hdr">
      <button class="burger" id="burger" aria-label="القائمة">☰</button>
      <a class="hlogo" href="index.html">مسار</a>
      <a class="hall" href="index.html">كل المواد</a>
    </header>` + drawerHTML();
    document.documentElement.appendChild(host);

    const drawer = $('#drawer'), scrim = $('#scrim');
    const open = () => { document.body.classList.add('nav-open'); drawer.classList.add('open'); scrim.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); };
    const close = () => { document.body.classList.remove('nav-open'); drawer.classList.remove('open'); scrim.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); };
    $('#burger').onclick = open;
    $('#dclose').onclick = close;
    scrim.onclick = close;
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  /* ---------------- الرئيسية (مرحلة ب٢) ---------------- */
  /* تاريخ الامتحان في شارة المادة: «٣ يناير · فاضل ٥ أيام» — اسم الشهر وكام يوم فاضل */
  var AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  /* مصدر واحد لعدّاد الأيام في الموقع كله. Math.ceil على الأيام التقويمية:
     العداد ما يقلّلش الوقت المتبقي أبدًا، والنهاردة = 0 مش 1. */
  if (!window.masarDaysLeft) window.masarDaysLeft = function (dateStr) {
    var d = new Date(dateStr);
    if (!dateStr || isNaN(d.getTime())) return 0;
    var a = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    var n = new Date();
    var b = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
    return Math.ceil((a - b) / 86400000);
  };
  function examDateShort(e) {
    var d = new Date(e.start);
    var num = function (n) { return String(n).replace(/[0-9]/g, function (x) { return '0123456789'[+x]; }); };
    var day = num(d.getDate()) + ' ' + AR_MONTHS[d.getMonth()];
    var left = window.masarDaysLeft(e.start);
    var tail = left < 0 ? 'خلص' : left === 0 ? 'النهاردة' : left === 1 ? 'بكرة' : (left === 2 ? 'فاضل يومين' : 'فاضل ' + num(left) + ' أيام');
    return day + ' · ' + tail;
  }
  function stripHTML() {
    return sortByExam(SUBJECTS.filter(s => filesOf(s.id).length)).map(s => {
      const p = subjPct(s.id);
      const ex = examOfSubject(s.id);
      const fin = (typeof window.MASAR_SUBJECT_DONE === 'function') && window.MASAR_SUBJECT_DONE(s.id);
      const tag = fin ? `<span class="cp cp-done">خلص</span>`
        : ex ? `<span class="cp cp-ex">${examDateShort(ex)}</span>` : `<span class="cp">${ar(p)}%</span>`;
      return `<a class="chip-sub" href="subject.html?subject=${s.id}" style="--c:${s.color}">
        <span class="ci">${GLYPH[s.id] || '●'}</span>
        <span class="cn">${s.name}</span>
        ${tag}
      </a>`;
    }).join('');
  }

  function latestHTML(n) {
    const list = FILES.slice(0, n);
    return list.map((f, i) => {
      const s = subj(f.subject);
      return `<a class="lec${S.done[f.id] ? ' done' : ''}" style="--c:${s.color}" href="lesson.html?subject=${f.subject}&id=${f.id}">
        ${thumbHTML(f, i)}
        <span class="body">
          <span class="t">${f.title}${newBadge(f)}</span>
          <span class="s">${slidesTxt(f)}${f.slides != null && qCount(f) ? ' · ' + ar(qCount(f)) + ' ' + qWord(qCount(f)) : ''}</span>
        </span>
      </a>`;
    }).join('');
  }


  /* ---------------- آخر الإضافات ---------------- */
  var NEW_DAYS = (typeof MASAR_NEW_DAYS !== 'undefined') ? MASAR_NEW_DAYS : 7;
  function addedOf(f) { return (typeof MASAR_ADDED !== 'undefined' && MASAR_ADDED[f.id]) || null; }
  function isNew(f) {
    var d = addedOf(f); if (!d) return false;
    var t = new Date(d + 'T00:00:00').getTime();
    return (Date.now() - t) <= NEW_DAYS * 86400000;
  }
  function newBadge(f) { return isNew(f) ? '<span class="newbadge">جديد</span>' : ''; }
  function arDate(d) {
    return new Date(d + 'T00:00:00').toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'long' });
  }
  function kindOf(f) {
    if (f.part === 'questions') return 'بنك أسئلة';
    if (f.part === 'section') return 'سكشن';
    return 'محاضرة';
  }
  function additionsHTML(n) {
    var list = FILES.filter(addedOf).slice().sort(function (a, b) { return addedOf(b).localeCompare(addedOf(a)); }).slice(0, n);
    if (!list.length) return emptyHTML('لسه مفيش إضافات مسجلة.');
    return list.map(function (f) {
      var s = subj(f.subject);
      return '<a class="addrow' + (isNew(f) ? ' fresh' : '') + '" style="--c:' + s.color + '" href="lesson.html?subject=' + f.subject + '&id=' + f.id + '">' +
        '<span class="ad"><b>' + arDate(addedOf(f)) + '</b><i>' + ar(kindOf(f)) + '</i></span>' +
        '<span class="at"><b>' + f.title + '</b><i>' + s.name + '</i></span>' +
        newBadge(f) + '</a>';
    }).join('');
  }

  /* ---------------- home ---------------- */
  function renderHome() {
    const term = termPct();
    const hero = $('#hero');
    if (hero) {
      hero.innerHTML = `<div class="hero-card">
        <div class="hc-top">
          <div class="hc-hi">
            <p class="kicker">أهلًا أحمد</p>
            <div class="hc-date">${new Date().toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' })}</div>
          </div>
          ${ringHTML(term, 84)}
        </div>
        <div class="tbar"><i style="width:${term}%"></i></div>
        <div class="tmeta">خلصت <b>${ar(lecDone())}</b> من <b>${ar(LECF.length)}</b> محاضرة · ${ar(term)}%</div>
        ${examStripHTML()}
        <a class="resume" href="${resumeHref()}">تابع من حيث وقفت ←</a>
      </div>`;
    }

    const st = $('#stats');
    if (st) {
      st.innerHTML = [
        stat('نسبة الترم', ar(term) + '%', term, 'var(--terra)'),
        stat('متوسط الكويزات', quizCount() ? ar(quizAvg()) + '%' : '—', quizCount() ? quizAvg() : 0, 'var(--green)'),
        stat('بطاقات للمراجعة', cardTotal() ? ar(dueCards()) : '—', cardTotal() ? Math.round(dueCards() / cardTotal() * 100) : 0, 'var(--mustard)'),
        stat('سلسلة الأيام', ar(streak()) + '<small>يوم</small>', Math.min(100, streak() * 14), 'var(--ink)')
      ].join('');
    }

    const dueHost = document.getElementById('duecard');
    if (dueHost) dueHost.innerHTML = dueCardHTML();

    const tr = $('#stations');
    if (tr) tr.innerHTML = stationsHTML();

    const idx = $('#index');
    if (idx) idx.style.display = 'none';
    const heroEl = $('#hero');
    if (heroEl && !document.getElementById('strip')) {
      const strip = document.createElement('div');
      strip.id = 'strip';
      strip.className = 'strip';
      strip.innerHTML = stripHTML();
      heroEl.insertAdjacentElement('afterend', strip);
    }

    const host = $('.wrap');
    if (host && !document.getElementById('latest')) {
      const sec = document.createElement('section');
      sec.id = 'latest';
      sec.innerHTML = `<div class="section-head v3"><h2>أحدث الدروس</h2><span>آخر ما نزل</span></div>
        <div class="latest">${latestHTML(3)}</div>`;
      const foot = host.querySelector('footer');
      host.insertBefore(sec, foot || null);
    }
    if (host && !document.getElementById('additions')) {
      const add = document.createElement('section');
      add.id = 'additions';
      add.innerHTML = `<div class="section-head v3"><h2>آخر الإضافات</h2><span>آخر ١٠ إضافات على الموقع</span></div>
        <div class="addlist">${additionsHTML(10)}</div>`;
      const foot2 = host.querySelector('footer');
      const latestSec = document.getElementById('latest');
      host.insertBefore(add, latestSec || foot2 || null);
    }
    wireSearch();
    homeExtras();
  }

  function stat(k, v, barPct, color) {
    return `<div class="stat"><div class="k">${k}</div><div class="v">${v}</div>
      <div class="bar"><i style="width:${Math.max(3, Math.min(100, barPct))}%;background:${color}"></i></div></div>`;
  }

  function resumeHref() {
    const id = S.last && fileById(S.last) ? S.last : null;
    if (id) { const f = fileById(id); return `lesson.html?subject=${f.subject}&id=${f.id}`; }
    const first = FILES.find(x => filesOf(x.subject).length);
    return first ? `subject.html?subject=${first.subject}` : 'index.html';
  }
  function lastSubjectName() {
    const doneIds = Object.keys(S.done);
    if (!doneIds.length) return 'لسه بدأت';
    const f = fileById(doneIds[doneIds.length - 1]);
    return f ? subj(f.subject).name : 'لسه بدأت';
  }

  function stationsHTML() {
    const pick = ['anatomy-l7', 'mechanics-l3', 'quality-l2', 'physics-l1'].map(fileById).filter(Boolean);
    return pick.map((f, i) => {
      const s = subj(f.subject), done = !!S.done[f.id];
      const cls = done ? 'done' : (i === 0 ? 'now' : '');
      return `<a class="station ${cls}" href="lesson.html?subject=${f.subject}&id=${f.id}">
        <span class="node">${ar(i + 1)}</span>
        <span class="txt">
          <span class="t">${f.title}</span>
          <span class="s">${s.name} · ${slidesTxt(f)}</span>
        </span>
        ${done || i === 0 ? `<span class="tag">${done ? 'خلصتها' : 'دلوقتي'}</span>` : ''}
      </a>`;
    }).join('');
  }

  function wireSearch() {
    const input = $('#q'), out = $('#results');
    if (!input || !out) return;
    const run = () => {
      const v = norm(input.value);
      if (v.length < 2) { out.innerHTML = ''; return; }
      const hits = FILES.filter(f =>
        norm(f.title).includes(v) ||
        norm(subj(f.subject).name).includes(v) ||
        norm(f.detail).includes(v)
      ).slice(0, 6);
      out.innerHTML = hits.length
        ? hits.map(f => `<a href="lesson.html?subject=${f.subject}&id=${f.id}">
            <span>${f.title}</span><span class="meta">${subj(f.subject).name}</span></a>`).join('')
        : `<div class="empty">مفيش نتيجة بالاسم ده</div>`;
    };
    input.addEventListener('input', run);
  }

  /* ---------------- subject ---------------- */
  function renderSubject() {
    const s = subj(qs('subject') || defaultSubject());
    const fs = filesOf(s.id);
    document.title = s.name + ' · مسار';
    document.body.dataset.subject = s.id;
    const p = subjPct(s.id);
    const parts = [
      ['lectures', 'المحاضرات'], ['section', 'السكاشن'], ['questions', 'الأسئلة']
    ].filter(([k]) => fs.some(f => f.part === k));

    const head = $('#shead');
    head.innerHTML = `<a class="back" href="index.html">→ كل المواد</a>
      <div class="banner">
        <div style="flex:1">
          <div class="code">${s.code}</div>
          <h1>${s.name}</h1>
          <div class="counts">
            <span>${ar(fs.filter(f => f.part === 'lectures').length)} محاضرة</span>
            <span>${ar(fs.filter(f => f.part === 'section').length)} سكشن</span>
            <span>${ar(fs.filter(f => f.part === 'questions').length)} ملف أسئلة</span>
          </div>
        </div>
        ${ringHTML(p, 74)}
      </div>`;

    if (s.id === 'mechanics') {
      const rv = document.createElement('a');
      rv.className = 'summ-link rv-link';
      rv.href = 'pdf/mechanics-review.pdf';
      rv.target = '_blank';
      rv.rel = 'noopener';
      rv.innerHTML = '<b>ورقة مراجعة الميكانيكا</b><span>' + ar(18) + ' صفحة · PDF</span>';
      head.appendChild(rv);
    }
    if (typeof MASAR_SUMM !== 'undefined') {
      const sms = fs.filter(f => MASAR_SUMM[f.id] && MASAR_SUMM[f.id].length);
      if (sms.length) {
        const a = document.createElement('a');
        a.className = 'summ-link';
        a.href = 'summaries.html?subject=' + s.id;
        a.innerHTML = '<b>ملخصات المادة</b><span>' + (sms.length===1?'ملخص واحد':sms.length===2?'ملخصين':ar(sms.length)+' ملخصات') + '</span>';
        head.appendChild(a);
      }
    }
    if (typeof MASAR_TERMS !== 'undefined') {
      const terms = MASAR_TERMS.filter(t => t.s === s.id);
      if (terms.length) {
        const g = document.createElement('a');
        g.className = 'summ-link gl-link';
        g.href = 'glossary.html?subject=' + s.id;
        g.innerHTML = '<b>قاموس المصطلحات</b><span>' + ar(terms.length) + ' مصطلح</span>';
        head.appendChild(g);
      }
    }

    const tabs = $('#tabs');
    const list = $('#list');
    const pbHost = document.getElementById('pboard');
    if (pbHost) {
      /* لوحة تقدم المادة بالمحاضرات بس — نفس رقم كارت المادة */
      const lecs = fs.filter(f => f.part === 'lectures');
      pbHost.innerHTML = progressBoard(lecs.length ? lecs : fs);
    }
    let active = parts.length ? parts[0][0] : 'lectures';
    let mapMode = false;

    function paint() {
      tabs.innerHTML = parts.map(([k, label]) =>
        `<button class="${k === active && !mapMode ? 'on' : ''}" data-k="${k}">${label}</button>`).join('')
        + `<button class="${mapMode ? 'on' : ''}" data-map="1">خريطة</button>`;
      $$('#tabs button').forEach(b => b.onclick = () => {
        if (b.dataset.map) { mapMode = !mapMode; } else { mapMode = false; active = b.dataset.k; }
        paint();
      });

      const rows = fs.filter(f => f.part === active);
      if (mapMode) {
        list.className = 'mapwrap';
        const doneN = fs.filter(f => S.done[f.id]).length;
        const pct = fs.length ? Math.round(doneN / fs.length * 100) : 0;
        const groups = parts.map(([k, label]) => ({ k, label, rows: fs.filter(f => f.part === k) })).filter(g => g.rows.length);
        list.innerHTML = `<div class="maphead">
            <div class="mh-t"><b>خريطة المادة</b><span>${ar(doneN)} من ${ar(fs.length)} خلصتها</span></div>
            <div class="mh-bar"><i style="width:${pct}%;--c:${s.color}"></i></div>
          </div>` + groups.map(g => `<div class="mgroup">
            <div class="mgt"><span>${g.label}</span><i><bdi dir="ltr">${ar(g.rows.filter(f => S.done[f.id]).length)} من ${ar(g.rows.length)}</bdi></i></div>
            <div class="map">${g.rows.map(f => {
              const st = S.done[f.id] ? 'done' : (S.opened[f.id] ? 'open' : '');
              const lbl = st === 'done' ? '✓ خلصتها' : st === 'open' ? 'بدأتها' : 'لسه';
              return `<a class="mtile${st ? ' ' + st : ''}" style="--c:${s.color}" href="lesson.html?subject=${f.subject}&id=${f.id}">
                <span class="mn">${ar(fs.indexOf(f) + 1)}</span><span class="mt">${f.title}</span><span class="ms">${lbl}</span></a>`;
            }).join('')}</div></div>`).join('');
        return;
      }
      list.className = '';
      list.innerHTML = rows.length ? rows.map((f, i) => `
        <div class="lec ${S.done[f.id] ? 'done' : ''}" style="--c:${s.color}">
          ${thumbHTML(f, i)}
          <a class="body" href="lesson.html?subject=${f.subject}&id=${f.id}">
            <span class="t">${f.title}${newBadge(f)}</span>
            <span class="s">${slidesTxt(f)}${f.slides != null && qCount(f) ? ' · ' + ar(qCount(f)) + ' ' + qWord(qCount(f)) : ''}${S.done[f.id] ? ' · خلصتها' : ''}</span>
          </a>
          <a class="dl" href="${f.url}" target="_blank" rel="noopener" title="حمّل الملف">${ICON.dl}</a>
          ${pdfBtnHTML(f)}
        </div>`).join('')
        : emptyHTML('لسه مفيش حاجة في القسم ده.<br>أول ما ينزل جديد، هيتضاف هنا.');
    }
    paint();
    const _on = tabs.querySelector('.on');
    if (_on && tabs.scrollWidth > tabs.clientWidth + 4) {
      tabs.scrollLeft = _on.offsetLeft - (tabs.clientWidth - _on.offsetWidth) / 2;
    }
    $('#sfoot').innerHTML = footerHTML();
  }


  /* ---------------- designed lesson blocks (v2) ---------------- */
  var AR_ONLY = {};   /* اتشالت: شرح حقوق الإنسان والجودة محتواه عربي أصلاً جوه بلوكات en، والإخفاء كان بيفضّي الكروت ويخفي المصطلحات الإنجليزية */
  function renderBlocks(L) {
    let n = 0;
    try {
      var _sid = (L && (L.subject || L.subj)) || new URLSearchParams(location.search).get('subject') || '';
      document.body.classList.toggle('arabic-only', !!AR_ONLY[_sid]);
    } catch (e) {}
    return `<div class="reading lv">${L.blocks.map(b => {
      if (b.t === 'lead') return `<div class="lead a1 reveal"><p class="en"><bdi dir="ltr">${b.en}</bdi></p>${b.ar ? `<p class="ar"><bdi dir="rtl">${b.ar}</bdi></p>` : ''}</div>`;
      if (b.t === 'h') { n++; return `<div class="bh a${(n % 5) + 1} reveal"><span class="bn">${ar(n)}</span><h3><bdi dir="ltr">${b.en}</bdi><small><bdi dir="rtl">${b.ar || ''}</bdi></small></h3></div>`; }
      if (b.t === 'fig') return `<figure class="fig reveal">
        <img src="${b.src}" alt="${b.cap || ''}" ${b.eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async">
        <figcaption><span class="cen"><bdi dir="ltr">${b.cap}</bdi></span><span class="car"><bdi dir="rtl">${b.capAr || ''}</bdi></span></figcaption>
      </figure>`;
      if (b.t === 'text') return `<div class="tx reveal"><p class="en"><bdi dir="ltr">${b.en}</bdi></p>${b.ar ? `<p class="ar"><bdi dir="rtl">${b.ar}</bdi></p>` : ''}</div>`;
      if (b.t === 'defs') return `<div class="defs a2 reveal">${b.items.map(d => `<div class="def"><span class="dh"><b><bdi dir="ltr">${d[0]}</bdi></b>${d[1] ? `<i><bdi dir="rtl">${d[1]}</bdi></i>` : ''}</span>${d[2] ? `<span class="en"><bdi dir="ltr">${d[2]}</bdi></span>` : ''}${d[3] ? `<span class="ar"><bdi dir="rtl">${d[3]}</bdi></span>` : ''}</div>`).join('')}</div>`;
      if (b.t === 'steps') { const sh = b.items.every(x => (x[0] || '').length <= 46 && (x[1] || '').length <= 46);
        return `<ol class="dsteps${sh ? ' dsteps-short' : ''} a4 reveal">${b.items.map((s, i) => `<li><span class="sn">${ar(i + 1)}</span><div><b><bdi dir="ltr">${s[0]}</bdi></b>${s[1] ? `<i style="display:block;margin-top:6px"><bdi dir="rtl">${s[1]}</bdi></i>` : ''}</div></li>`).join('')}</ol>`; }
      if (b.t === 'qa') return `<div class="qa a3 reveal">
        <div class="qah"><span class="qn">Q${b.n}</span><div><b><bdi dir="ltr">${b.q}</bdi></b>${b.qAr ? `<i><bdi dir="rtl">${b.qAr}</bdi></i>` : ''}</div></div>
        ${b.given ? `<div class="qgv"><bdi dir="ltr">${b.given}</bdi></div>` : ''}
        ${b.img ? `<figure class="qfig"><img src="${b.img}" alt="circuit for problem ${b.n}" loading="lazy" decoding="async"></figure>` : ''}
        ${b.opts && b.opts.length ? `<div class="qol${b.opts.every(o => (o[1] || '').length <= 22) ? ' qol-short' : ''}">${b.opts.map(o => `<div class="qo${o[0] === b.a ? ' ok' : ''}"><span class="ol">${o[0]}</span><span class="ot"><b><bdi dir="ltr">${o[1]}</bdi></b><i><bdi dir="rtl">${o[2] || ''}</bdi></i></span></div>`).join('')}</div>` : ''}
        <div class="qtap">اضغط لعرض الحل</div><div class="qrev">${b.steps && b.steps.length ? `<ol class="qst">${b.steps.map((st, k) => `<li><span class="sn">${ar(k + 1)}</span><div><b><bdi dir="ltr">${st[0]}</bdi></b><i><bdi dir="rtl">${st[1] || ''}</bdi></i></div></li>`).join('')}</ol>` : ''}
        <div class="qan"><span class="tk">✓</span><div>${b.a ? `<span class="ansb">Answer ${b.a} · الإجابة ${b.a}</span>` : `<span class="ansb">Answer · الإجابة</span>`}${b.ansText ? `<p class="en"><bdi dir="ltr">${b.ansText}</bdi></p>` : ''}<p class="en"><bdi dir="ltr">${b.ex || ''}</bdi></p><p class="ar"><bdi dir="rtl">${b.exAr || ''}</bdi></p></div></div>
      </div></div>`;
      if (b.t === 'cmp') return `<div class="cmp a3 reveal"><div class="cmp-h"><span><bdi dir="ltr">${b.head[0]}</bdi>${b.headAr ? `<i><bdi dir="rtl">${b.headAr[0]}</bdi></i>` : ''}</span><span><bdi dir="ltr">${b.head[1]}</bdi>${b.headAr ? `<i><bdi dir="rtl">${b.headAr[1]}</bdi></i>` : ''}</span></div>${b.rows.map(r => `<div class="cmp-r"><span class="k"><bdi dir="ltr">${r[0]}</bdi>${r[2] ? `<i><bdi dir="rtl">${r[2]}</bdi></i>` : ''}</span><span class="v"><bdi dir="ltr">${r[1]}</bdi>${r[3] ? `<i><bdi dir="rtl">${r[3]}</bdi></i>` : ''}</span></div>`).join('')}</div>`;
      return '';
    }).join('')}</div>`;
  }


  /* شاشة فاضية بزر — الزر بيرجّع المستخدم لخطوة مفيدة بدل ما يقف */
  function emptyHTML(msg, actions) {
    const acts = actions || [
      { href: 'index.html', label: 'ارجع للرئيسية' },
      { href: 'catalog.html', label: 'شوف كل المواد' }
    ];
    return `<div class="empty-state">${msg}<div class="empty-acts">` +
      acts.map(a => `<a class="empty-btn" href="${a.href}">${a.label}</a>`).join('') + `</div></div>`;
  }

  /* ---------------- lesson ---------------- */
  function renderLesson() {
    const id = qs('id');
    const f = fileById(id) || FILES[0];
    const s = subj(f.subject);
    const L = LESSONS[f.id];
    document.title = f.title + ' · مسار';
    S.last = f.id; touchLesson(f.id); save();
    document.body.dataset.subject = f.subject;

    const siblings = filesOf(f.subject).filter(x => x.part === f.part);
    const pos = siblings.findIndex(x => x.id === f.id);
    const prev = siblings[pos - 1], next = siblings[pos + 1];

    $('#lhead').innerHTML = `
      <a class="back" href="subject.html?subject=${f.subject}">→ ${s.name}</a>
      <div class="lhead">
        <div class="kicker">${f.part === 'questions' ? 'أسئلة' : f.part === 'section' ? 'سكشن' : 'محاضرة'} <bdi dir="rtl">${ar(pos + 1)} من ${ar(siblings.length)}</bdi> ${newBadge(f)}</div>
        <h1>${f.title}</h1>
        <div class="meta">
          <span class="chip">${s.name}</span>
          <span class="chip">${slidesTxt(f)}</span>
          ${L ? `<span class="chip">${ar(qCount(f))} ${L.review ? 'مسألة' : qWord(qCount(f))}</span>` : ''}
        </div>
      </div>
      <button class="done-btn ${S.done[f.id] ? 'on' : ''}" id="doneBtn">
        ${S.done[f.id] ? (f.part === 'questions' ? '✓ خلصت الأسئلة دي' : '✓ خلصت المحاضرة دي') : (f.part === 'questions' ? 'علّم إنك خلصت الأسئلة دي' : 'علّم إنك خلصت المحاضرة')}
      </button>
      ${L && (L.blocks || L.stops)
        ? `<button class="prt-btn" id="printBtn">🖨 اطبع / PDF</button>`
        : `<a class="prt-btn" id="dlBtn" href="${f.url}" target="_blank" rel="noopener">⬇ حمل العرض (PowerPoint)</a>`}`;
    document.body.dataset.lid = f.id;
    const pbtn = $('#printBtn');
    if (pbtn) pbtn.onclick = () => window.print();

    const btn = $('#doneBtn');
    btn.onclick = () => {
      if (S.done[f.id]) { delete S.done[f.id]; wkDone(f.id, false); }
      else { S.done[f.id] = 1; wkDone(f.id, true); }
      save(); renderLesson();
    };

    const body = $('#lbody');
    if (L && (L.blocks || L.stops)) {
      body.innerHTML = `
        ${L.blocks ? renderBlocks(L) : `<div class="reading">
          ${L.stops.map((st, i) => `
            <section class="stop-block">
              <div class="stop-head reveal">
                <span class="n">${ar(i + 1)}</span>
                <h3>${st.h}<small>${st.hAr}</small></h3>
              </div>
              ${st.img ? `<figure class="fig reveal">
                <img src="${st.img.src}" alt="${st.h}" ${i === 0 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async">
                <figcaption><span class="cen">${st.img.cap}</span><span class="car">${st.img.capAr}</span></figcaption>
              </figure>` : ''}
              <p class="en reveal">${st.en}</p>
              <p class="ar reveal">${st.ar}</p>
              ${st.steps ? `<ol class="steps reveal">${st.steps.map(([e, a]) => `<li><b>${e}</b><span style="display:block;margin-top:6px">${a}</span></li>`).join('')}</ol>` : ''}
              ${st.terms ? `<div class="terms reveal">${st.terms.map(t => `<span><b>${t[0]}</b> · ${t[1]}</span>`).join('')}</div>` : ''}
            </section>`).join('')}
        </div>`}

        ${(L.flash && L.flash.length) ? `<div class="section-head reveal"><h2>فلاش كاردز</h2><span>${ar(L.flash.length)} بطاقة · اضغط على أي كارت تشوف إجابته</span></div>
        <div class="cards reveal" id="cards">
          ${L.flash.map((c, i) => `<div class="card a${(i % 5) + 1}" data-i="${i}">
            <div class="q"><bdi dir="ltr">${c[0]}</bdi>${c[2] ? `<i><bdi dir="rtl">${c[2]}</bdi></i>` : ''}</div>
            <div class="a"><bdi dir="ltr">${c[1]}</bdi>${c[3] ? `<i><bdi dir="rtl">${c[3]}</bdi></i>` : ''}</div>
          </div>`).join('')}
        </div>` : ''}

        ${(L.mistakes && L.mistakes.length) ? `<div class="section-head reveal"><h2>غلط شائع</h2></div>
        <div class="reading mistakes reveal">
          ${L.mistakes.map(m => `<div class="warn"><p class="en"><b><bdi dir="ltr">${m[0]}</bdi></b> — <bdi dir="ltr">${m[1]}</bdi></p>
            <p class="ar"><bdi dir="rtl">${m[2]}</bdi></p></div>`).join('')}
        </div>` : ''}

        ${L.review
          ? `<div class="section-head reveal"><h2>راجع حلك</h2><span>${ar(L.review.length)} مسألة</span></div>
             <a class="btn terra reveal" style="width:100%" href="quiz.html?subject=${f.subject}&id=${f.id}">ابدأ المراجعة · ${ar(L.review.length)} مسألة</a>
             <p class="ar reveal" style="text-align:center">المسألة بصورتها ومعطياتها، وبضغطة تشوف الحل كامل خطوة بخطوة.</p>`
          : `<div class="section-head reveal"><h2>اختبر نفسك</h2><span>${ar((L.quiz || []).length)} أسئلة</span></div>
             <a class="btn terra reveal" style="width:100%" href="quiz.html?subject=${f.subject}&id=${f.id}">ابدأ الكويز</a>`}

        <div class="section-head reveal"><h2>الملف الأصلي</h2></div>
        <a class="lec reveal" href="${f.url}" target="_blank" rel="noopener">
          <span class="idx">${ICON.dl}</span>
          <span class="body"><span class="t">${f.title}.pptx</span><span class="s">${slidesTxt(f)} · حمّل من المكتبة</span></span>
          <span class="go">↧</span>
        </a>
        ${hasPdf(f) ? `<a class="lec reveal" href="${pdfHref(f)}" target="_blank" rel="noopener">
          <span class="idx" style="font-size:9.5px;font-weight:800">PDF</span>
          <span class="body"><span class="t">نسخة PDF${f.part === 'questions' ? ' — الإجابة معلّمة على طول' : ''}</span><span class="s">${ar(PDF_PAGES[f.id] || f.slides)} صفحة · ${PDF_NOTE[f.id] || 'نفس التصميم'}</span></span>
          <span class="go">↧</span>
        </a>` : ''}`;
      $$('#cards .card').forEach(c => c.onclick = () => {
        c.classList.toggle('flip');
        const i = c.dataset.i;
        S.cards[f.id] = S.cards[f.id] || {};
        if (c.classList.contains('flip')) S.cards[f.id][i] = 1;
        save();
      });
    } else {
      body.innerHTML = `
        <div class="reading">
          <div class="stop"><h3>${f.title}<small>${s.name}</small></h3></div>
          <p class="en">${f.detail || 'ملف المحاضرة كامل على المكتبة.'}</p>
          <p class="ar">${f.part === 'questions'
            ? `الأسئلة كلها جوه الملف نفسه (${f.slides != null ? arNum(f.slides) + ' سلايد' + (qCount(f) ? ' · ' + arNum(qCount(f)) + ' سؤال' : '') : arNum(qCount(f)) + ' سؤال بتصحيح فوري'}) — ابدأ الاختبار من فوق.`
            : `الشرح الكامل والمخططات جوه ملف المحاضرة (${slidesTxt(f)}). الكويز والفلاش كاردز بيتضافوا للمحاضرة دي أول ما محتواها يتظبّط، زي محاضرات الجهاز البولي والمعدة والجهاز الهيكلي.`}</p>
        </div>
        ${L && L.quiz && L.quiz.length ? `<div class="section-head"><h2>اختبر نفسك</h2><span>${ar(L.quiz.length)} سؤال</span></div>
        <a class="btn terra" style="width:100%;margin-bottom:6px" href="quiz.html?subject=${f.subject}&id=${f.id}">ابدأ الاختبار · ${ar(L.quiz.length)} سؤال</a>
        <p class="ar" style="text-align:center">تصحيح فوري بعد كل سؤال، ودرجتك في الآخر، وأعلى نتيجة بتتحفظ.</p>` : ''}
        <div class="section-head"><h2>الملف الأصلي</h2></div>
        <a class="lec" href="${f.url}" target="_blank" rel="noopener">
          <span class="idx">${ICON.dl}</span>
          <span class="body"><span class="t">${f.file || (f.title + '.pptx')}</span><span class="s">${slidesTxt(f)} · حمّل من المكتبة</span></span>
          <span class="go">↧</span>
        </a>
        ${hasPdf(f) ? `<a class="lec" href="${pdfHref(f)}" target="_blank" rel="noopener">
          <span class="idx" style="font-size:9.5px;font-weight:800">PDF</span>
          <span class="body"><span class="t">نسخة PDF${f.part === 'questions' ? ' — الإجابة معلّمة على طول' : ''}</span><span class="s">${ar(PDF_PAGES[f.id] || f.slides)} صفحة · ${PDF_NOTE[f.id] || 'نفس التصميم'}</span></span>
          <span class="go">↧</span>
        </a>` : ''}`;
    }

    buildSideIndex(f);
    const nav = $('#lnav');
    nav.innerHTML = `${prev ? `<a class="btn ghost" href="lesson.html?subject=${f.subject}&id=${prev.id}">→ السابق</a>` : '<span></span>'}
      ${next ? `<a class="btn" href="lesson.html?subject=${f.subject}&id=${next.id}">التالي ←</a>` : '<span></span>'}`;
    decorateReading(f);
    document.dispatchEvent(new CustomEvent('masar:lesson', { detail: { id: f.id } }));
    $('#lfoot').innerHTML = footerHTML();
  }


  function decorateReading(f) {
    const host = document.querySelector('.reading.lv');
    if (!host) return;
    const lid = f.id;
    Array.from(host.children).forEach((el, i) => {
      const key = lid + ':' + i;
      el.classList.add('blk');
      el.dataset.bi = i;
      if (S.hl[key]) el.classList.add('hl');
      const t = document.createElement('div');
      t.className = 'btools';
      t.innerHTML = `<button class="bt${S.notes[key] ? ' has' : ''}" data-note="${i}" title="ملاحظة على الجزء ده">✎ ملاحظة</button>`
        + `<button class="bt${S.hl[key] ? ' on' : ''}" data-hl="${i}" title="علّم الجزء ده">🖍 علّم</button>`;
      el.prepend(t);
      if (S.notes[key]) {
        const n = document.createElement('div');
        n.className = 'note-slot show';
        n.innerHTML = `<div class="note-body">${esc(S.notes[key])}</div>`;
        el.appendChild(n);
      }
    });
  }

  function esc(t) { return String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  function openNoteEditor(blk, i) {
    const lid = document.body.dataset.lid;
    const key = lid + ':' + i;
    let slot = blk.querySelector('.note-slot');
    if (!slot) { slot = document.createElement('div'); slot.className = 'note-slot'; blk.appendChild(slot); }
    slot.classList.add('show');
    slot.innerHTML = `<textarea class="nta" rows="3" placeholder="اكتب ملاحظتك على الجزء ده…"></textarea>
      <div class="nrow"><button class="nb save">حفظ</button><button class="nb del">مسح</button><button class="nb cancel">إلغاء</button></div>`;
    const ta = slot.querySelector('textarea');
    ta.value = S.notes[key] || '';
    ta.focus();
    const done = v => {
      if (v) S.notes[key] = v; else delete S.notes[key];
      save();
      slot.innerHTML = v ? `<div class="note-body">${esc(v)}</div>` : '';
      if (!v) { slot.classList.remove('show'); slot.remove(); }
      const bt = blk.querySelector('.bt[data-note]');
      if (bt) bt.classList.toggle('has', !!v);
    };
    slot.querySelector('.save').onclick = () => done(ta.value.trim());
    slot.querySelector('.del').onclick = () => done('');
    slot.querySelector('.cancel').onclick = () => {
      const v = S.notes[key];
      if (v) { slot.innerHTML = `<div class="note-body">${esc(v)}</div>`; }
      else { slot.classList.remove('show'); slot.remove(); }
    };
  }

  /* block tools: note + mark (inside the closure so it can use S/save/openNoteEditor) */
  document.addEventListener('click', function (e) {
    const t = e.target;
    if (!t || !t.closest) return;
    const nb = t.closest('.bt[data-note]');
    if (nb) { const blk = nb.closest('.blk'); if (blk) openNoteEditor(blk, nb.dataset.note); return; }
    const hb = t.closest('.bt[data-hl]');
    if (hb) {
      const blk = hb.closest('.blk'); if (!blk) return;
      const key = (document.body.dataset.lid || '') + ':' + hb.dataset.hl;
      if (S.hl[key]) { delete S.hl[key]; blk.classList.remove('hl'); hb.classList.remove('on'); }
      else { S.hl[key] = 1; blk.classList.add('hl'); hb.classList.add('on'); }
      save();
    }
  });

  function buildSideIndex(f) {
    const old = document.getElementById('lside');
    if (old) old.remove();
    const heads = Array.from(document.querySelectorAll('.reading .bh h3'));
    if (heads.length < 3) return;
    const side = document.createElement('nav');
    side.id = 'lside';
    side.className = 'lside';
    side.innerHTML = '<div class="lh"><span>فهرس المحاضرة</span>'
      + '<button type="button" class="lside-x" id="lsideX" aria-label="إغلاق الفهرس" title="إغلاق الفهرس">×</button></div>'
      + heads.map((h, i) => {
      const en = h.querySelector('bdi[dir="ltr"]');
      const arEl = h.querySelector('small bdi');
      const label = ((arEl && arEl.textContent) || (en && en.textContent) || '').trim().slice(0, 34);
      return `<a href="#s${i}" data-i="${i}">${label}</a>`;
    }).join('');
    /* العمود بيتحط جوه حاوية الصفحة (مش على body) عشان يبقى عمود حقيقي
       في الـgrid على الديسكتوب، مش overlay فوق المحتوى. */
    var host = document.querySelector('.wrap') || document.body;
    host.appendChild(side);

    /* فتح/قفل الفهرس — الحالة محفوظة */
    var isClosed = false;
    try { isClosed = localStorage.getItem('masar.lside') === 'off'; } catch (e) {}
    document.body.classList.toggle('lside-off', isClosed);
    var openBtn = document.getElementById('lsideOpen');
    if (!openBtn) {
      openBtn = document.createElement('button');
      openBtn.id = 'lsideOpen';
      openBtn.type = 'button';
      openBtn.setAttribute('aria-label', 'افتح فهرس المحاضرة');
      openBtn.textContent = 'فهرس';
      document.body.appendChild(openBtn);
    }
    openBtn.onclick = function () {
      document.body.classList.remove('lside-off');
      try { localStorage.setItem('masar.lside', 'on'); } catch (e) {}
    };
    var xBtn = side.querySelector('#lsideX');
    if (xBtn) xBtn.onclick = function () {
      document.body.classList.add('lside-off');
      try { localStorage.setItem('masar.lside', 'off'); } catch (e) {}
    };

    side.querySelectorAll('a').forEach(a => a.onclick = ev => {
      ev.preventDefault();
      const h = heads[+a.dataset.i];
      if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---------------- review mode (راجع حلك): مسائل بحلول، من غير اختيارات ولا درجة ---------------- */
  function renderSelfCheck(f, L, host, s) {
    const R = L.review;
    const N = R.length;
    let idx = [], i = 0, okCount = 0;

    function shuffled(a) { for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); const t = a[k]; a[k] = a[j]; a[j] = t; } return a; }

    function startScreen() {
      host.innerHTML = `<div class="qcard">
        <div class="qnum">${s.name}</div>
        <h2>${f.title}</h2>
        <p class="qar" style="margin:8px 0 18px">${ar(N)} مسألة — اقرأ المسألة ومعطياتها، جرّب تحلها بنفسك، وبعدين اضغط تشوف الحل كامل وتقول حليتها صح ولا غلط.</p>
        <button class="btn terra" style="width:100%;margin-bottom:10px" data-m="all">كل المسائل · ${ar(N)}</button>
        ${N > 10 ? `<button class="btn" style="width:100%;margin-bottom:10px" data-m="ten">${ar(10)} مسائل عشوائية</button>` : ''}
        <p class="qar" style="text-align:center;margin:10px 0 0">مفيش درجة هنا — ده وضع مراجعة، والحكم فيه لنفسك.</p>
      </div>`;
      $$('[data-m]').forEach(b => b.onclick = () => start(b.getAttribute('data-m')));
    }

    function start(m) {
      const all = R.map((q, k) => k);
      idx = m === 'ten' ? shuffled(all).slice(0, Math.min(10, N)) : all;
      i = 0; okCount = 0; paint();
    }

    function paint() {
      if (i >= idx.length) return finish();
      const q = R[idx[i]];
      host.innerHTML = `
        <div class="qtop"><span>مسألة <bdi dir="ltr">${ar(i + 1)} من ${ar(idx.length)}</bdi></span><span>حليتها صح ${ar(okCount)}</span></div>
        <div class="qbar"><i style="width:${(i / idx.length) * 100}%"></i></div>
        <div class="qcard">
          <div class="qnum">${s.name}</div>
          <h2><bdi dir="ltr">${q.q}</bdi></h2>
          <p class="qar"><bdi dir="rtl">${q.qAr || ''}</bdi></p>
          ${q.given ? `<div class="qgv"><bdi dir="ltr">${q.given}</bdi></div>` : ''}
          ${q.img ? `<figure class="qfig"><img src="${q.img}" alt="" loading="lazy" decoding="async"></figure>` : ''}
          <button class="btn terra" id="revealBtn" style="width:100%;margin-top:8px">شوف الحل</button>
          <div id="rev"></div>
        </div>`;
      document.getElementById('revealBtn').onclick = () => reveal(q);
    }

    function reveal(q) {
      const btn = document.getElementById('revealBtn');
      if (btn) btn.remove();
      const rev = document.getElementById('rev');
      if (!rev) return;
      rev.innerHTML = `${(q.steps || []).length ? `<ol class="qst">${q.steps.map((st, k) => `<li><span class="sn">${ar(k + 1)}</span><div><b><bdi dir="ltr">${st[0]}</bdi></b><i><bdi dir="rtl">${st[1] || ''}</bdi></i></div></li>`).join('')}</ol>` : ''}
        <div class="qan"><span class="tk">✓</span><div><span class="ansb">الإجابة النهائية</span>${q.ans ? `<p class="en"><bdi dir="ltr">${q.ans}</bdi></p>` : ''}${q.ex ? `<p class="en"><bdi dir="ltr">${q.ex}</bdi></p>` : ''}${q.exAr ? `<p class="ar"><bdi dir="rtl">${q.exAr}</bdi></p>` : ''}</div></div>
        <div style="display:flex;gap:10px;margin-top:14px">
          <button class="btn" style="flex:1;background:#2F7D4F;border-color:#2F7D4F;color:#fff" id="okBtn">حليتها صح ✓</button>
          <button class="btn" style="flex:1;background:#fff;border:2px solid #C8533A;color:#B23F27" id="noBtn">حليتها غلط ✗</button>
        </div>`;
      document.getElementById('okBtn').onclick = () => { okCount++; i++; paint(); };
      document.getElementById('noBtn').onclick = () => { i++; paint(); };
    }

    function finish() {
      S.review = S.review || {};
      S.review[f.id] = { ok: okCount, n: idx.length, ts: Date.now() };
      save();
      host.innerHTML = `<div class="qcard scorecard">
        <div class="big">${ar(okCount)} من ${ar(idx.length)}</div>
        <div class="lbl">ده تقييمك لنفسك — راجع المسائل اللي قلت إنك غلطت فيها قبل الامتحان.</div>
        <div style="display:flex;gap:10px;margin-top:18px">
          <a class="btn ghost" style="flex:1" href="lesson.html?subject=${f.subject}&id=${f.id}">راجع الملف</a>
          <button class="btn" style="flex:1" id="again">مراجعة تانية</button>
        </div>
      </div>`;
      document.getElementById('again').onclick = () => startScreen();
    }

    startScreen();
  }

  /* ---------------- quiz ---------------- */
  function renderQuiz() {
    const id = qs('id');
    const f = fileById(id) || fileById('anatomy-l7');
    const L = LESSONS[f.id];
    const LET = LETTERS(f.id);
    const LST = LET === 'ABCD' ? '' : ' style="font-size:14px"';
    const s = subj(f.subject);
    document.title = 'كويز · ' + f.title;
    $('#qhead').innerHTML = `<a class="back" href="lesson.html?subject=${f.subject}&id=${f.id}">→ ${f.title}</a>`;

    const host = $('#qbody');
    if (L && L.review) { renderSelfCheck(f, L, host, s); $('#qfoot').innerHTML = footerHTML(); return; }
    if (!L || !L.quiz) {
      host.innerHTML = emptyHTML('الكويز بيتضاف للمحاضرة دي أول ما محتواها يتظبّط.', [{ href: 'subject.html?subject=' + f.subject, label: 'ارجع للمحاضرة' }]);
      $('#qfoot').innerHTML = footerHTML(); return;
    }
    const Q = L.quiz;
    const N = Q.length;
    let idx = [], i = 0, score = 0, answered = false, tick = null, left = 0, mode = 'all', res = [];

    function clearTick() { if (tick) { clearInterval(tick); tick = null; } }
    function fmtT(sec) { const m = Math.floor(sec / 60), r = sec % 60; return ar(m) + ':' + (r < 10 ? '0' + ar(r) : ar(r)); }
    function shuffled(a) { for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); const t = a[k]; a[k] = a[j]; a[j] = t; } return a; }

    /* شاشة البداية: اختبار كامل، أو ١٠ أسئلة عشوائية، وبمؤقت أو من غيره */
    function startScreen() {
      clearTick();
      const ten = Math.min(10, N);
      host.innerHTML = `<div class="qcard">
        <div class="qnum">${s.name}</div>
        <h2>${f.title}</h2>
        <p class="qar" style="margin:8px 0 18px">${ar(N)} ${qWord(N)} في الملف ده — اختار طريقة الاختبار</p>
        <button class="btn terra" style="width:100%;margin-bottom:10px" data-m="all">اختبار ${ar(N)} أسئلة</button>
        ${N > 10
          ? `<button class="btn" style="width:100%;margin-bottom:10px" data-m="ten">${ar(ten)} أسئلة عشوائية · ${ar(10)} ${mWord(10)}</button>
             <button class="btn ghost" style="width:100%;margin-bottom:10px" data-m="tenfree">${ar(ten)} أسئلة عشوائية · من غير وقت</button>`
          : `<button class="btn ghost" style="width:100%;margin-bottom:10px" data-m="alltimed">اختبار ${ar(N)} ${mWord(N)}</button>`}
        <p class="qar" style="text-align:center;margin:10px 0 0">تصحيح فوري بعد كل سؤال، ودرجتك في الآخر، وأعلى نتيجة بتتحفظ.</p>
      </div>`;
      $$('[data-m]').forEach(b => b.onclick = () => start(b.getAttribute('data-m')));
    }

    function start(m) {
      mode = m;
      clearTick();
      const all = Q.map((q, k) => k);
      idx = (m === 'ten' || m === 'tenfree') ? shuffled(all).slice(0, Math.min(10, N)) : all;
      i = 0; score = 0; left = 0; res = [];
      if (m === 'ten') left = 10 * 60;
      if (m === 'alltimed') left = N * 60;
      if (left) {
        tick = setInterval(() => {
          left--;
          const el = document.getElementById('rqT');
          if (el) el.textContent = fmtT(Math.max(0, left));
          if (left <= 0) { clearTick(); finish(true); }
        }, 1000);
      }
      paint();
    }

    function paint() {
      if (i >= idx.length) return finish(false);
      const q = Q[idx[i]];
      host.innerHTML = `
        <div class="qtop"><span>سؤال <bdi dir="ltr">${ar(i + 1)} من ${ar(idx.length)}</bdi></span><span>النتيجة ${ar(score)}</span>${tick ? `<span class="rq-t" id="rqT">${fmtT(left)}</span>` : ''}</div>
        <div class="qbar"><i style="width:${(i / idx.length) * 100}%"></i></div>
        <div class="qcard">
          <div class="qnum">${s.name}</div>
          <h2><bdi dir="ltr">${q.q}</bdi></h2>
          <p class="qar"><bdi dir="rtl">${q.qAr || ''}</bdi></p>
          <div id="opts">${q.opts.map((o, k) =>
            `<button class="opt" data-k="${k}"><span class="l"${LST}>${LET[k]}</span><span class="ot"><bdi dir="ltr">${o}</bdi>${q.optAr && q.optAr[k] ? `<i><bdi dir="rtl">${q.optAr[k]}</bdi></i>` : ''}</span></button>`).join('')}</div>
          <div id="fb"></div>
          <div class="qfoot"><span>الإجابة تظهر أول ما تختار</span><span id="nxt"></span></div>
        </div>`;
      answered = false;
      $$('#opts .opt').forEach(b => b.onclick = () => pick(+b.dataset.k));
    }

    function pick(k) {
      if (answered) return;
      answered = true;
      const qi = idx[i], q = Q[qi];
      const ok = k === q.a;
      if (ok) score++;
      res.push({ qi: qi, ok: ok });
      const mk = f.id + '#' + qi;
      if (!ok) {
        const prevHits = (S.mist[mk] && S.mist[mk].hits) || 0;
        S.mist[mk] = { k: mk, id: f.id, qi: qi, ts: Date.now(), hits: prevHits + 1,
          q: q.qAr || q.q,
          chose: (q.optAr && q.optAr[k]) || q.opts[k],
          correct: (q.optAr && q.optAr[q.a]) || q.opts[q.a] };
      } else if (S.mist[mk]) { delete S.mist[mk]; }
      save();
      $$('#opts .opt').forEach((b, kk) => {
        b.disabled = true;
        if (kk === q.a) b.classList.add('correct');
        else if (kk === k) b.classList.add('wrong');
      });
      $('#fb').innerHTML = `<div class="explain ${ok ? 'ok' : 'bad'}">
        <b>${ok ? 'إجابة صحيحة' : 'الإجابة الصح: ' + LET[q.a]}</b>
        <div class="exen"><bdi dir="ltr">${q.ex || ''}</bdi></div><div class="ar"><bdi dir="rtl">${q.exAr || ''}</bdi></div></div>`;
      $('#nxt').innerHTML = `<button class="btn" id="nextBtn">${i + 1 < idx.length ? 'السؤال اللي بعده' : 'شوف النتيجة'}</button>`;
      $('#nextBtn').onclick = () => { i++; paint(); };
    }

    function finish(byTime) {
      clearTick();
      const total = idx.length;
      const p = total ? Math.round(score / total * 100) : 0;
      const rec = S.quiz[f.id] || { best: 0, last: 0, n: 0 };
      if (mode !== 'drill') {
        if (mode === 'all') rec.best = Math.max(rec.best || 0, p);
        else rec.best10 = Math.max(rec.best10 || 0, p);
        rec.last = p; rec.n = (rec.n || 0) + 1;
        S.quiz[f.id] = rec; wkQuiz(f.id, rec.best || rec.quick || 0); save();
      }
      const fullLine = rec.best ? `<div class="lbl">أعلى نتيجة في الاختبار الكامل: ${ar(rec.best)}%</div>` : '';
      const tenLine = rec.best10 ? `<div class="lbl">أعلى نتيجة في العشرة أسئلة: ${ar(rec.best10)}%</div>` : '';

      /* ---------- تحليل نقاط الضعف ---------- */
      const isTFq = qq => (qq.opts || []).length === 2 && /^(صح|خطأ)/.test(String(qq.opts[0] || '').trim());
      const mcqR = res.filter(r => !isTFq(Q[r.qi]));
      const tfR = res.filter(r => isTFq(Q[r.qi]));
      const okPct = arr => arr.length ? Math.round(arr.filter(r => r.ok).length / arr.length * 100) : 0;
      const wrong = res.filter(r => !r.ok).map(r => {
        const mk2 = f.id + '#' + r.qi;
        return { qi: r.qi, hits: (S.mist[mk2] && S.mist[mk2].hits) || 1 };
      }).sort((a, b) => b.hits - a.hits);
      const rep = wrong.filter(w => w.hits > 1);
      const rowS = 'display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:700;padding:7px 0;border-bottom:1px solid var(--line)';
      let wk = '';
      if (!res.length) {
        wk = '';
      } else if (!wrong.length) {
        wk = `<div class="wkbox" style="margin-top:16px;border:1.5px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--paper)">
          <div style="font-size:13.5px;font-weight:800;color:var(--ink);margin-bottom:4px">تحليل نقاط الضعف</div>
          <div style="font-size:12.5px;font-weight:600;color:var(--ink-soft);line-height:1.8">كل الأسئلة صح في الاختبار ده. مفيش حاجة محتاجة مراجعة من الملف ده.</div>
        </div>`;
      } else {
        const lines = [];
        if (mcqR.length) lines.push(`<div style="${rowS}"><span>اختيار من متعدد</span><b><bdi dir="ltr">${ar(mcqR.filter(r => r.ok).length)}</bdi> من <bdi dir="ltr">${ar(mcqR.length)}</bdi> · <bdi dir="ltr">${ar(okPct(mcqR))}%</bdi></b></div>`);
        if (tfR.length) lines.push(`<div style="${rowS}"><span>صح / خطأ</span><b><bdi dir="ltr">${ar(tfR.filter(r => r.ok).length)}</bdi> من <bdi dir="ltr">${ar(tfR.length)}</bdi> · <bdi dir="ltr">${ar(okPct(tfR))}%</bdi></b></div>`);
        const repHtml = rep.length
          ? `<div style="margin-top:10px;font-size:12.5px;font-weight:800;color:var(--terra)">أخطاء متكررة (${ar(rep.length)})</div>` +
            rep.slice(0, 3).map(w => {
              const qq = Q[w.qi];
              return `<div style="font-size:12px;font-weight:600;color:var(--ink);line-height:1.8;margin-top:4px">• <bdi dir="rtl">${(qq.qAr || qq.q || '').slice(0, 90)}</bdi> — غلطتها ${w.hits === 2 ? 'مرتين' : ar(w.hits) + (w.hits >= 3 && w.hits <= 10 ? ' مرات' : ' مرة')}</div>`;
            }).join('')
          : '';
        const weakList = wrong.slice(0, 5).map(w => {
          const qq = Q[w.qi];
          return `<div style="font-size:12px;font-weight:600;color:var(--ink-soft);line-height:1.8;margin-top:4px">• <bdi dir="rtl">${(qq.qAr || qq.q || '').slice(0, 90)}</bdi></div>`;
        }).join('');
        wk = `<div class="wkbox" style="margin-top:16px;border:1.5px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--paper)">
          <div style="font-size:13.5px;font-weight:800;color:var(--ink);margin-bottom:6px">تحليل نقاط الضعف</div>
          ${lines.join('')}
          ${repHtml}
          <div style="margin-top:10px;font-size:12.5px;font-weight:800;color:var(--ink)">اللي غلطت فيه (${ar(wrong.length)})</div>
          ${weakList}
          <button class="btn terra" id="weakDrill" style="width:100%;margin-top:12px">امتحن نفسك في الغلط (${ar(wrong.length)})</button>
          <a class="btn ghost" style="width:100%;margin-top:8px;display:block;text-align:center" href="mistakes.html">افتح دفتر الأخطاء</a>
        </div>`;
      }
      host.innerHTML = `<div class="qcard scorecard">
        <div class="big">${ar(score)} من ${ar(total)}</div>
        <div class="lbl">${byTime ? 'خلص الوقت — دي درجتك لحد هنا' : p >= 80 ? 'ممتاز، المراجعة دي تمام' : p >= 50 ? 'كويس، راجع الأخطاء وارجع تاني' : 'راجع الأسئلة وبعدها أعِد الاختبار'}</div>
        <div class="qbar" style="margin:16px 0 4px"><i style="width:${p}%"></i></div>
        ${fullLine}${tenLine}
        ${wk}
        <div style="display:flex;gap:10px;margin-top:18px">
          <a class="btn ghost" style="flex:1" href="lesson.html?subject=${f.subject}&id=${f.id}">راجع الملف</a>
          <button class="btn" style="flex:1" id="again">اختبار تاني</button>
        </div>
      </div>`;
      const drill = document.getElementById('weakDrill');
      if (drill) drill.onclick = () => {
        clearTick();
        mode = 'drill';
        idx = wrong.map(w => w.qi);
        i = 0; score = 0; left = 0; res = [];
        paint();
      };
      $('#again').onclick = () => startScreen();
    }

    startScreen();
    $('#qfoot').innerHTML = footerHTML();
  }

  /* ---------------- motion ---------------- */
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function wireReveal() {
    if (reduceMotion()) { $$('.reveal').forEach(e => e.classList.add('in')); return; }
    /* كل عنصر بيدخل لوحده بتأثير مختلف وبطء وبالتناوب — مش كله بنفس الحركة.
       بنعيد القراءة كل مرة لأن المحتوى بيتولد بعد التحميل (المحاضرة بتتبني بالجافاسكربت). */
    const FX = ['mv-up', 'mv-side', 'mv-zoom', 'mv-soft'];
    let idx = 0, last = 0;
    function pass() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const els = $$('.reveal');
      for (let i = 0; i < els.length; i++) {
        const e = els[i];
        if (e.classList.contains('in')) continue;
        if (!e.dataset.mv) { e.classList.add(FX[idx++ % FX.length]); e.dataset.mv = '1'; }
        const r = e.getBoundingClientRect();
        if (r.top < vh - 24 && r.bottom > 40) {
          const sibs = e.parentElement ? Array.from(e.parentElement.children).filter(x => x.classList.contains('reveal')) : [];
          const k = Math.max(0, sibs.indexOf(e));
          e.style.transitionDelay = Math.min(6, k) * 110 + 'ms';
          e.classList.add('in');
        }
      }
    }
    function onScroll() { const t = Date.now(); if (t - last < 60) return; last = t; pass(); }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    pass(); [200, 600, 1200, 2200, 3500].forEach(d => setTimeout(pass, d));
  }

  function wirePageTransition() {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || a.target === '_blank' || /^(https?:|mailto:|tel:|#)/.test(href)) return;
      if (reduceMotion()) return;
      e.preventDefault();
      document.body.classList.add('leaving');
      setTimeout(() => { location.href = href; }, 170);
    });
  }

  function wireReadingProgress() {
    const bar = document.createElement('div');
    bar.className = 'rprog';
    bar.innerHTML = '<i></i>';
    document.body.appendChild(bar);
    const fill = bar.firstChild;
    const upd = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      fill.style.width = (max > 0 ? Math.min(100, h.scrollTop / max * 100) : 0) + '%';
    };
    window.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    upd();
  }


  /* ================= المرحلة ج: المذاكرة (١٩–٢٧) ================= */
  const unsureList = () => Object.keys(S.unsure).map(k => S.unsure[k]);

  function badgeDefs() {
    const doneN = Object.keys(S.done).length;
    const anySubj = SUBJECTS.some(sb => { const fs = filesOf(sb.id); return fs.length && fs.every(f => S.done[f.id]); });
    const perfect = Object.keys(S.quiz).some(k => (S.quiz[k].best || 0) >= 100);
    return [
      { id: 'subj', name: 'خلصت مادة كاملة', got: anySubj, icon: '🏆' },
      { id: 'ten', name: 'خلصت ١٠ دروس', got: doneN >= 10, icon: '🔟' },
      { id: 'perfect', name: 'جبت ١٠/١٠ في كويز', got: perfect, icon: '🎯' }
    ];
  }
  function badgesHTML() {
    return badgeDefs().map(b => `<div class="badge${b.got ? ' got' : ''}"><span class="bi">${b.icon}</span><span class="bn">${b.name}</span><span class="bs">${b.got ? 'واخدها' : 'لسه'}</span></div>`).join('');
  }

  /* مش فاهم */
  function unsureBtn(key, label) {
    const on = !!S.unsure[key];
    return `<button class="ubtn${on ? ' on' : ''}" data-key="${key}" data-label="${label.replace(/"/g, '&quot;')}">${on ? '✓ علّمتها مش فاهم' : 'مش فاهم'}</button>`;
  }
  function wireUnsure(host) {
    host.querySelectorAll('.ubtn').forEach(b => b.onclick = ev => {
      ev.stopPropagation();
      const k = b.dataset.key;
      if (S.unsure[k]) delete S.unsure[k];
      else S.unsure[k] = { key: k, label: b.dataset.label, id: qs('id') || '', ts: Date.now() };
      save();
      b.classList.toggle('on');
      b.textContent = b.classList.contains('on') ? '✓ علّمتها مش فاهم' : 'مش فاهم';
      updateDock();
    });
  }

  /* كويز سريع في آخر الدرس */
  function quickQuizHTML(f, L) {
    if (L.review) return '';            /* الميكانيكا وضع مراجعة بالحل، مفيش اختيارات */
    const Q = L.quiz || [];
    if (Q.length < 2) return '';
    const n = Q.length;
    const idxs = n >= 3 ? [0, Math.floor(n / 2), n - 1] : [0, 1];
    const pick = [...new Set(idxs)];
    const rec = (S.quiz[f.id] || {}).quick || null;
    return `<div class="qk reveal" id="qk">
      <div class="section-head v4"><h2>كويز سريع</h2><span>${ar(pick.length)} أسئلة · النتيجة فورًا</span></div>
      <div class="qk-body" id="qkBody" data-q='${JSON.stringify(pick)}'></div>
      ${rec ? `<div class="qk-prev">أعلى نتيجة في الكويز السريع: <b>${ar(rec)}%</b></div>` : ''}
    </div>`;
  }
  function wireQuickQuiz(f, L) {
    const LET = LETTERS(f.id);
    const LST = LET === 'ABCD' ? '' : ' style="font-size:14px"';
    const host = document.getElementById('qkBody');
    if (!host) return;
    const pick = JSON.parse(host.dataset.q);
    const Q = pick.map(i => L.quiz[i]);
    let i = 0, score = 0, answered = false;
    function paint() {
      if (i >= Q.length) {
        const p = Math.round(score / Q.length * 100);
        const rec = S.quiz[f.id] || { best: 0, last: 0, n: 0 };
        rec.quick = Math.max(rec.quick || 0, p);
        S.quiz[f.id] = rec; wkQuiz(f.id, rec.best || rec.quick || 0); save();
        host.innerHTML = `<div class="qk-score"><b><bdi dir="ltr">${ar(score)} من ${ar(Q.length)}</bdi></b><span>${p === 100 ? 'كلهم صح — تمام' : p >= 50 ? 'حلو، راجع الغلط' : 'راجع الدرس تاني'}</span></div>
          <button class="btn ghost" id="qkAgain" style="width:100%;margin-top:10px">أعِد الكويز السريع</button>`;
        document.getElementById('qkAgain').onclick = () => { i = 0; score = 0; paint(); };
        return;
      }
      const q = Q[i];
      host.innerHTML = `<div class="qk-q"><span class="qk-n"><bdi dir="ltr">${ar(i + 1)} من ${ar(Q.length)}</bdi></span>
        <b><bdi dir="ltr">${q.q}</bdi></b><i><bdi dir="rtl">${q.qAr || ''}</bdi></i></div>
        <div class="qk-opts">${q.opts.map((o, k) => `<button class="qk-opt" data-k="${k}"><span class="l"${LST}>${LET[k]}</span><bdi dir="ltr">${o}</bdi></button>`).join('')}</div>`;
      host.querySelectorAll('.qk-opt').forEach(b => b.onclick = () => {
        if (answered) return; answered = true;
        const k = +b.dataset.k, ok = k === q.a;
        if (ok) score++;
        host.querySelectorAll('.qk-opt').forEach((x, j) => { x.disabled = true; if (j === q.a) x.classList.add('correct'); else if (j === k) x.classList.add('wrong'); });
        const nxq = document.createElement('button');
        nxq.className = 'btn'; nxq.style.cssText = 'width:100%;margin-top:10px';
        nxq.textContent = (i + 1 < Q.length ? 'السؤال اللي بعده' : 'شوف النتيجة');
        nxq.onclick = () => { answered = false; i++; paint(); };
        host.appendChild(nxq);
      });
    }
    paint();
  }

  /* وقفة ٣٠ ثانية */
  function wirePause(f, L) {
    const btn = document.getElementById('pauseBtn');
    if (!btn) return;
    btn.onclick = () => {
      const items = (L.flash || []).slice(0, 3);
      const ov = document.createElement('div');
      ov.className = 'pause-ov';
      ov.innerHTML = `<div class="pause-card">
        <div class="pause-t">وقفة ٣٠ ثانية · <b id="psec">30</b> ث</div>
        <div class="pause-list">${items.map(c => `<div class="pause-i"><b><bdi dir="ltr">${c[0]}</bdi></b><span><bdi dir="ltr">${c[1]}</bdi></span>${c[3] ? `<i><bdi dir="rtl">${c[3]}</bdi></i>` : ''}</div>`).join('')}</div>
        <button class="btn" id="pclose" style="width:100%">رجعت أذاكر</button>
      </div>`;
      document.documentElement.appendChild(ov);
      let t = 30;
      const tick = setInterval(() => {
        t--; const el = document.getElementById('psec'); if (el) el.textContent = ar(t);
        if (t <= 0) { clearInterval(tick); }
      }, 1000);
      document.getElementById('pclose').onclick = () => { clearInterval(tick); ov.remove(); };
      ov.onclick = e => { if (e.target === ov) { clearInterval(tick); ov.remove(); } };
    };
  }

  /* مؤقت ٢٥ / ٥ */
  function updateDock() {
    const c = document.getElementById('unsureCount');
    if (c) c.textContent = ar(unsureList().length);
  }
  function buildDock() {
    if (document.getElementById('dock')) return;
    const d = document.createElement('div');
    d.id = 'dock';
    d.className = 'dock';
    d.innerHTML = `
      <button class="dock-b" id="timerBtn" title="مؤقت مذاكرة ٢٥/٥"><span>⏱</span><i id="timerTxt" dir="ltr">25:00</i><b class="dl">مؤقت</b></button>
      <a class="dock-b" href="quickreview.html" title="مراجعة سريعة"><span>👎</span><i id="unsureCount">0</i><b class="dl">مش فاهم</b></a>
      <button class="dock-b" id="badgeBtn" title="شارات"><span>🏅</span><i></i><b class="dl">شارات</b></button>`;
    document.documentElement.appendChild(d);
    const panel = document.createElement('div');
    panel.className = 'timer-panel';
    panel.id = 'timerPanel';
    panel.innerHTML = `<div class="tp-h">مؤقت مذاكرة <b id="tpMode">شغل ٢٥ دقيقة</b></div>
      <div class="tp-t" id="tpTime">25:00</div>
      <div class="tp-b"><button class="btn" id="tpStart">ابدأ</button><button class="btn ghost" id="tpReset">صفّر</button></div>
      <div class="tp-n">٢٥ شغل · ٥ راحة · بيتحفظ لو قفلت الصفحة</div>`;
    document.documentElement.appendChild(panel);
    document.getElementById('timerBtn').onclick = () => panel.classList.toggle('open');
    document.getElementById('badgeBtn').onclick = () => {
      let b = document.getElementById('badgePanel');
      /* لو البانل مفتوح وأغلقتها بالزرار نفسه، الـlistener القديم لازم يتشال
         وإلا كل فتحة بتسيب listener على document ومش بيتشال أبدًا */
      if (badgeOff) { document.removeEventListener('click', badgeOff); badgeOff = null; }
      if (b) { b.remove(); return; }
      b = document.createElement('div');
      b.id = 'badgePanel'; b.className = 'badge-panel';
      b.innerHTML = `<div class="bp-h">شاراتك</div><div class="badge-list">${badgesHTML()}</div>`;
      document.documentElement.appendChild(b);
      setTimeout(() => {
        badgeOff = function (e) {
          if (!e.target.closest('#badgePanel') && !e.target.closest('#badgeBtn')) {
            b.remove(); document.removeEventListener('click', badgeOff); badgeOff = null;
          }
        };
        document.addEventListener('click', badgeOff);
      }, 0);
    };
    updateDock();
    timerTick(); setInterval(timerTick, 1000);
    document.getElementById('tpStart').onclick = () => {
      if (S.timer && S.timer.run) { S.timer.run = false; } else {
        if (!S.timer) S.timer = { phase: 'work', left: 25 * 60, run: true };
        else S.timer.run = true;
      }
      save(); timerTick();
    };
    document.getElementById('tpReset').onclick = () => { S.timer = { phase: 'work', left: 25 * 60, run: false }; save(); timerTick(); };
  }
  let lastTick = 0;
  let tickSave = 0;
  let badgeOff = null;
  function timerTick() {
    const t = document.getElementById('timerTxt'); if (!t) return;
    const now = Date.now();
    if (S.timer && S.timer.run && lastTick) {
      const d = Math.round((now - lastTick) / 1000);
      if (d > 0) {
        S.timer.left -= d;
        let flipped = false;
        if (S.timer.left <= 0) {
          S.timer.phase = S.timer.phase === 'work' ? 'rest' : 'work';
          S.timer.left = (S.timer.phase === 'work' ? 25 : 5) * 60;
          flipped = true;
        }
        /* الحفظ بيرفع للسحابة بعد ١.٨ ثانية من آخر كتابة. لو حفظنا كل ثانية
           الـpush عمره ما بيوصل والمؤقت مش بيتزامن. بنحفظ كل ١٥ ثانية وعند تبديل المرحلة. */
        tickSave += d;
        if (flipped || tickSave >= 15) { tickSave = 0; save(); }
      }
    }
    lastTick = now;
    const T = S.timer;
    if (!T) { t.textContent = ar('25:00'); return; }
    const m = Math.floor(Math.max(0, T.left) / 60), sec = Math.max(0, T.left) % 60;
    const str = ar(String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0'));
    t.textContent = str;
    const tt = document.getElementById('tpTime'), tm = document.getElementById('tpMode'), st = document.getElementById('tpStart');
    if (tt) tt.textContent = str;
    if (tm) tm.textContent = T.phase === 'work' ? 'شغل' : 'راحة';
    if (st) st.textContent = T.run ? 'وقّف' : 'ابدأ';
  }

  /* صفحة المراجعة السريعة */
  function renderReview() {
    const head = $('#rhead'), body = $('#rbody'), foot = $('#rfoot');
    const items = unsureList();
    document.title = 'مراجعة سريعة · مسار';
    if (head) head.innerHTML = `<div class="lhead"><div class="kicker">مراجعة سريعة</div><h1>اللي علّمته «مش فاهم»</h1>
      <div class="meta"><span class="chip">${ar(items.length)} عنصر</span></div></div>`;
    if (!body) return;
    if (!items.length) {
      body.innerHTML = emptyHTML('لسه مفيش حاجة معلّمة. افتح أي محاضرة واضغط «مش فاهم» على البلوك اللي وقفت عنده، وهتلاقيه هنا.');
    } else {
      const byId = {};
      items.forEach(it => { const k = it.id || 'other'; (byId[k] = byId[k] || []).push(it); });
      body.innerHTML = Object.keys(byId).map(id => {
        const f = fileById(id);
        const name = f ? f.title : 'بدون درس';
        const href = f ? `lesson.html?subject=${f.subject}&id=${f.id}` : '#';
        return `<div class="rev-g"><a class="rev-h" href="${href}">${name} ←</a>
          <div class="rev-l">${byId[id].map(it => `<button class="rev-i" data-key="${it.key}">${it.label}<span>✓ شيلها</span></button>`).join('')}</div></div>`;
      }).join('');
      body.querySelectorAll('.rev-i').forEach(b => b.onclick = () => { delete S.unsure[b.dataset.key]; save(); renderReview(); updateDock(); });
    }
    if (foot) foot.innerHTML = footerHTML();
  }

  /* ربط المرحلة ج بصفحة الدرس */
  function lessonExtras(f, L) {
    const body = $('#lbody');
    if (!body || !L) return;
    // أزرار «مش فاهم» على البلوكات
    const blocks = Array.from(body.querySelectorAll('.reading.lv > *'));
    blocks.forEach((el, i) => {
      if (el.classList.contains('section-head')) return;
      const h = el.querySelector('h3, .en, b');
      let label = (h ? h.textContent : el.textContent).replace(/\s+/g, ' ').trim().slice(0, 70);
      if (!label) label = 'بلوك ' + ar(i + 1);
      const key = f.id + '#' + i;
      const wrap = document.createElement('div');
      wrap.className = 'ubar';
      wrap.innerHTML = `<button class="gbtn${S.got[key] ? ' on' : ''}" data-key="${key}">${S.got[key] ? '✓ فهمتها' : 'فهمت'}</button>` + unsureBtn(key, label);
      el.appendChild(wrap);
    });
    wireUnsure(body);
    wireGot(body);

    // شريط أدوات الدرس: حجم الخط + مشاركة (٢٩ و٣٠)
    if (!document.getElementById('ltools')) {
      const bar = document.createElement('div');
      bar.id = 'ltools'; bar.className = 'ltools';
      bar.innerHTML = `<span class="lt-l">حجم الخط</span>
        <button class="lt-b" data-d="-1">A−</button>
        <button class="lt-b" data-d="1">A+</button>
        <button class="lt-b share" id="shareBtn">🔗 مشاركة الدرس</button>`;
      const head = $('#lhead');
      if (head) head.insertAdjacentElement('afterend', bar);
      const applyFs = () => { document.querySelector('.wrap').style.zoom = S.fs; };
      applyFs();
      bar.querySelectorAll('.lt-b[data-d]').forEach(b => b.onclick = () => {
        S.fs = Math.min(1.3, Math.max(0.85, Math.round((S.fs + 0.05 * (+b.dataset.d)) * 100) / 100));
        save(); applyFs();
      });
      const sb = document.getElementById('shareBtn');
      sb.onclick = async () => {
        const url = location.href.split('&v=')[0];
        const data = { title: f.title + ' · مسار', text: f.title, url };
        if (navigator.share) { try { await navigator.share(data); return; } catch (e) {} }
        try { await navigator.clipboard.writeText(url); sb.textContent = '✓ اتنسخ الرابط'; setTimeout(() => sb.textContent = '🔗 مشاركة الدرس', 1600); }
        catch (e) { window.prompt('انسخ الرابط:', url); }
      };
    }

    // كويز سريع + وقفة ٣٠ ثانية
    const qk = quickQuizHTML(f, L);
    if (qk) {
      const holder = document.createElement('div');
      holder.innerHTML = qk;
      const fileSec = Array.from(body.querySelectorAll('.section-head')).find(x => x.textContent.includes('الملف الأصلي'));
      if (fileSec) body.insertBefore(holder.firstChild, fileSec);
      else body.appendChild(holder.firstChild);
      wireQuickQuiz(f, L);
    }
    const pre = document.createElement('button');
    pre.className = 'pause-btn pre';
    pre.id = 'preBtn';
    pre.innerHTML = '📝 اختبر نفسك قبل ما تذاكر';
    const firstHead2 = body.querySelector('.reading.lv');
    if (firstHead2) firstHead2.parentNode.insertBefore(pre, firstHead2);
    pretest(f, L);

    const pause = document.createElement('button');
    pause.className = 'pause-btn';
    pause.id = 'pauseBtn';
    pause.innerHTML = '⏸ وقفة ٣٠ ثانية مراجعة';
    const firstHead = body.querySelector('.reading.lv');
    if (firstHead) firstHead.parentNode.insertBefore(pause, firstHead);
    wirePause(f, L);
  }

  function homeExtras() {
    const hero = document.querySelector('.hero-card');
    if (hero && !document.getElementById('lastLec')) {
      const f = S.last && fileById(S.last);
      const box = document.createElement('div');
      box.id = 'lastLec';
      box.className = 'lastlec';
      box.innerHTML = `<span class="ll-k">آخر درس فتحته</span>
        <a class="ll-v" href="${resumeHref()}">${f ? f.title : 'لسه مفتحتش حاجة'}</a>`;
      hero.appendChild(box);
    }
    const st = document.getElementById('stats');
    if (st && !document.getElementById('extraStats')) {
      const box = document.createElement('div');
      box.id = 'extraStats';
      box.className = 'xstats';
      box.innerHTML = `<div class="xs"><b>${ar(lecDone())}</b><span>محاضرة خلصتها من ${ar(LECF.length)}</span></div>
        <div class="xs"><b>${ar(quizCount())}</b><span>كويز حليته</span></div>`;
      st.insertAdjacentElement('afterend', box);
    }
    const heroWrap = document.querySelector('.hero-card');
    if (heroWrap && !document.getElementById('badgeRow')) {
      const row = document.createElement('div');
      row.id = 'badgeRow';
      row.className = 'badge-row';
      row.innerHTML = badgesHTML();
      const target = document.getElementById('extraStats') || document.getElementById('strip');
      if (target) target.insertAdjacentElement('afterend', row);
    }
  }


  /* ================= المرحلة ١: التكرار المتباعد · دفتر الأخطاء · لوحة التقدم ================= */
  const STAGES = [1, 3, 7, 30];
  const DAY = 864e5;

  function revDue(id) {
    const r = S.rev[id];
    if (!r) return null;
    const st = r.stage || 0;
    if (st >= STAGES.length) return null;
    return (r.last || r.first) + STAGES[st] * DAY;
  }
  function dueLessons() {
    const now = Date.now();
    return FILES.filter(f => { const d = revDue(f.id); return d && d <= now; })
      .map(f => ({ f, due: revDue(f.id) }))
      .sort((a, b) => a.due - b.due);
  }
  function gotCount(id) {
    const n = Object.keys(S.got).filter(k => k.indexOf(id + '#') === 0).length;
    const L = LESSONS[id];
    const total = L && L.blocks ? L.blocks.length : 0;
    return { n, total };
  }
  function mistOf(id) { return Object.values(S.mist).filter(m => m.id === id); }
  function cardsDone(id) {
    const L = LESSONS[id];
    const total = L ? (L.flash || []).length : 0;
    return { n: Object.keys(S.cards[id] || {}).length, total };
  }
  function agoText(ts) {
    if (!ts) return '—';
    const d = Math.floor((Date.now() - ts) / DAY);
    if (d <= 0) return 'النهاردة';
    if (d === 1) return 'إمبارح';
    return 'من ' + ar(d) + ' أيام';
  }
  function dueText(ts) {
    const d = Math.ceil((ts - Date.now()) / DAY);
    if (d <= 0) return 'مستحق دلوقتي';
    return 'بعد ' + ar(d) + ' يوم';
  }

  /* تسجيل فتح الدرس + تقدّم المراجعة */
  function touchLesson(id) {
    const now = Date.now();
    S.opened[id] = now;
    const r = S.rev[id];
    if (!r) S.rev[id] = { first: now, last: now, stage: 0 };
    else {
      const d = revDue(id);
      if (d && d <= now) {
        r.stage = Math.min(STAGES.length, (r.stage || 0) + 1);
        r.last = now;
      }
    }
    save();
  }

  function dueCardHTML() {
    const due = dueLessons();
    const opened = Object.keys(S.rev).length;
    if (!opened) {
      return `<a class="due-card empty" href="review.html"><span class="dc-k">مراجعة النهاردة</span><b>—</b><span class="dc-s">افتح أول درس وهتبدأ مواعيد المراجعة</span></a>`;
    }
    if (!due.length) {
      return `<a class="due-card" href="review.html"><span class="dc-k">مراجعة النهاردة</span><b>0</b><span class="dc-s">مفيش حاجة مستحقة — تمام</span></a>`;
    }
    return `<a class="due-card hot" href="review.html"><span class="dc-k">مراجعة النهاردة</span><b>${ar(due.length)}</b><span class="dc-s">درس مستحق للمراجعة</span></a>`;
  }

  function renderReviewPage() {
    const head = $('#rhead'), body = $('#rbody'), foot = $('#rfoot');
    document.title = 'مراجعة النهاردة · مسار';
    const due = dueLessons();
    const all = Object.keys(S.rev).length;
    if (head) head.innerHTML = `<div class="lhead"><div class="kicker">تكرار متباعد</div><h1>مراجعة النهاردة</h1>
      <div class="meta"><span class="chip">${ar(due.length)} مستحق</span><span class="chip">${ar(all)} درس بدأته</span></div></div>`;
    if (!body) return;
    if (!all) {
      body.innerHTML = emptyHTML('لسه مفتحتش أي درس. أول ما تفتح درس، هيتحسب له موعد مراجعة بعد يوم، وبعدها ٣ أيام، وبعدها أسبوع، وبعدها شهر.');
    } else if (!due.length) {
      body.innerHTML = emptyHTML('مفيش دروس مستحقة النهاردة. مواعيد المراجعة بتظهر لوحدها لما يحين وقتها.');
    } else {
      body.innerHTML = due.map(({ f, due: d }) => {
        const s = subj(f.subject);
        const st = (S.rev[f.id].stage || 0);
        return `<div class="rev-row">
          <div class="rr-main">
            <a class="rr-t" href="lesson.html?subject=${f.subject}&id=${f.id}">${f.title}</a>
            <div class="rr-m"><span class="chip">${s.name}</span><span>${dueText(d)}</span><span>مرحلة ${ar(st + 1)} من ${ar(STAGES.length)}</span></div>
          </div>
          <button class="btn ghost rr-b" data-id="${f.id}">راجعتها ✓</button>
        </div>`;
      }).join('');
      body.querySelectorAll('.rr-b').forEach(b => b.onclick = () => {
        const r = S.rev[b.dataset.id] || { first: Date.now(), stage: 0 };
        r.stage = Math.min(STAGES.length, (r.stage || 0) + 1);
        r.last = Date.now();
        S.rev[b.dataset.id] = r; save(); renderReviewPage();
      });
    }
    if (body && S.sessions.length) {
      const box = document.createElement('div');
      box.innerHTML = sessionsHTML();
      while (box.firstChild) body.appendChild(box.firstChild);
    }
    if (foot) foot.innerHTML = footerHTML();
  }

  function renderMistakesPage() {
    const head = $('#rhead'), body = $('#rbody'), foot = $('#rfoot');
    document.title = 'دفتر الأخطاء · مسار';
    const list = Object.values(S.mist).sort((a, b) => b.ts - a.ts);
    if (head) head.innerHTML = `<div class="lhead"><div class="kicker">دفتر الأخطاء</div><h1>الأسئلة اللي غلطت فيها</h1>
      <div class="meta"><span class="chip">${ar(list.length)} سؤال</span></div></div>`;
    if (!body) return;
    if (!list.length) {
      body.innerHTML = emptyHTML('لسه مغلطتش في أي سؤال. أي غلط في أي كويز هيتجمع هنا لوحده عشان تراجعه قبل الامتحان.');
    } else {
      const byLesson = {};
      list.forEach(m => { byLesson[m.id] = (byLesson[m.id] || 0) + 1; });
      const ranked = Object.keys(byLesson).map(id => ({ id: id, n: byLesson[id] }))
        .sort((a, b) => b.n - a.n || String(a.id).localeCompare(String(b.id))).slice(0, 5);
      const mcount = n => n === 1 ? 'غلطة واحدة' : n === 2 ? 'غلطتين' : (n >= 3 && n <= 10 ? ar(n) + ' غلطات' : ar(n) + ' غلطة');
      const rankHTML = ranked.length >= 2 ? `<div class="mst-rank" style="margin:0 0 18px">
        <div class="lbl" style="font-size:13px;font-weight:800;color:var(--ink-soft);margin:0 0 6px">أكتر ٥ دروس بتغلط فيها — من ${mcount(list.length)}</div>
        ${ranked.map((r, i) => {
          const f = fileById(r.id); const s = f ? subj(f.subject) : null;
          return `<a class="mst-rank-row" href="lesson.html?subject=${f ? f.subject : ''}&id=${r.id}" style="display:block;padding:11px 12px;border-top:1px solid var(--line);text-decoration:none;color:inherit">
            <div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap">
              <span style="font-weight:800;color:var(--ink-soft)">${ar(i + 1)}</span>
              <span style="flex:1 1 55%;min-width:0;font-weight:700;line-height:1.4">${f ? f.title : r.id}</span>
              <span style="font-size:12px;font-weight:700;color:var(--terra,#c1543a);white-space:nowrap;margin-inline-start:auto">${mcount(r.n)}</span>
            </div>
            ${s ? `<div style="margin:5px 0 0 20px"><span class="chip">${s.name}</span></div>` : ''}
          </a>`;
        }).join('')}
      </div>` : '';
      body.innerHTML = rankHTML + list.map(m => {
        const f = fileById(m.id);
        const s = f ? subj(f.subject) : null;
        return `<div class="mst">
          <div class="mst-q">${m.q || ''}</div>
          <div class="mst-a"><span class="bad">اخترت: ${m.chose || '—'}</span><span class="good">الصح: ${m.correct || '—'}</span></div>
          <div class="mst-f"><a href="lesson.html?subject=${f ? f.subject : ''}&id=${m.id}">${f ? f.title : m.id}</a>
            ${s ? `<span class="chip">${s.name}</span>` : ''}
            <button class="mst-x" data-k="${m.k}">شيله بعد ما فهمته</button></div>
        </div>`;
      }).join('');
      body.querySelectorAll('.mst-x').forEach(b => b.onclick = () => { delete S.mist[b.dataset.k]; save(); renderMistakesPage(); });
    }
    if (foot) foot.innerHTML = footerHTML();
  }

  /* لوحة تقدم المادة */
  function progressBoard(fs) {
    const rows = fs.map(f => {
      const g = gotCount(f.id), c = cardsDone(f.id), m = mistOf(f.id).length;
      const pct = g.total ? Math.round(g.n / g.total * 100) : 0;
      return `<div class="pb-row">
        <a class="pb-t" href="lesson.html?subject=${f.subject}&id=${f.id}">${f.title}</a>
        <div class="pb-cells">
          <span class="pb-c"><b><bdi dir="ltr">${ar(pct)}%</bdi></b><i>فهمت</i></span>
          <span class="pb-c"><b><bdi dir="ltr">${ar(c.n)} من ${ar(c.total)}</bdi></b><i>بطاقات</i></span>
          <span class="pb-c"><b>${ar(m)}</b><i>أخطاء</i></span>
          <span class="pb-c"><b>${S.opened[f.id] ? agoText(S.opened[f.id]) : 'لسه'}</b><i>آخر فتح</i></span>
        </div>
        <div class="pb-bar"><i style="width:${pct}%"></i></div>
      </div>`;
    }).join('');
    const totGot = fs.reduce((a, f) => a + gotCount(f.id).n, 0);
    const totBlocks = fs.reduce((a, f) => a + gotCount(f.id).total, 0);
    const totMist = fs.reduce((a, f) => a + mistOf(f.id).length, 0);
    const openedN = fs.filter(f => S.opened[f.id]).length;
    return `<div class="section-head v4"><h2>لوحة التقدم</h2><span>${ar(fs.length)} محاضرة</span></div>
      <div class="pb-total">
        <div><b><bdi dir="ltr">${ar(totBlocks ? Math.round(totGot / totBlocks * 100) : 0)}%</bdi></b><span>بلوكات فهمتها</span></div>
        <div><b><bdi dir="ltr">${ar(openedN)} من ${ar(fs.length)}</bdi></b><span>محاضرة فتحتها</span></div>
        <div><b>${ar(totMist)}</b><span>أخطاء في الدفتر</span></div>
      </div>
      <div class="pb">${rows}</div>`;
  }

  function wireGot(host, id) {
    host.querySelectorAll('.gbtn').forEach(b => b.onclick = ev => {
      ev.stopPropagation();
      const k = b.dataset.key;
      if (S.got[k]) delete S.got[k]; else S.got[k] = 1;
      save();
      b.classList.toggle('on');
      b.textContent = b.classList.contains('on') ? '✓ فهمتها' : 'فهمت';
    });
  }


  /* ================= المرحلة ٢: تمرين ================= */
  function allQuestions() {
    const out = [];
    FILES.forEach(f => {
      const L = LESSONS[f.id];
      if (!L || !L.quiz) return;
      L.quiz.forEach((q, i) => out.push({ id: f.id, qi: i, q }));
    });
    return out;
  }
  function shuffle(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
  function questionsOf(id) {
    const L = LESSONS[id];
    if (!L || !L.quiz) return [];
    return L.quiz.map((q, i) => ({ id, qi: i, q }));
  }
  function logSession(kind, id, n, score) {
    S.sessions.unshift({ ts: Date.now(), kind, id: id || '', n, score });
    S.sessions = S.sessions.slice(0, 60);
    save();
  }
  const KIND_AR = { daily: 'مراجعة يومية', exam: 'امتحان محاكاة', pre: 'قبل الدرس', quiz: 'كويز' };

  function quizRunner(host, items, opts) {
    let i = 0, score = 0, answered = false, tick = null, left = opts.timer || 0;
    const Q = items, res = [];
    function stopTimer() { if (tick) { clearInterval(tick); tick = null; } }
    function paint() {
      if (i >= Q.length) return finish();
      const it = Q[i], q = it.q, LET = LETTERS(it.id);
      host.innerHTML = `<div class="qcard run">
        <div class="qtop"><span>سؤال <bdi dir="ltr">${ar(i + 1)} من ${ar(Q.length)}</bdi></span>
          <span>النتيجة ${ar(score)}</span>
          ${opts.timer ? `<span class="rq-t" id="rqT">${fmtTime(left)}</span>` : ''}</div>
        <div class="qbar"><i style="width:${(i / Q.length) * 100}%"></i></div>
        <div class="rq-src">${fileById(it.id) ? fileById(it.id).title : ''}</div>
        <h2><bdi dir="ltr">${q.q}</bdi></h2>
        <p class="qar"><bdi dir="rtl">${q.qAr || ''}</bdi></p>
        <div id="opts">${q.opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="l">${LET[k]}</span><span class="ot"><bdi dir="ltr">${o}</bdi>${q.optAr && q.optAr[k] ? `<i><bdi dir="rtl">${q.optAr[k]}</bdi></i>` : ''}</span></button>`).join('')}</div>
        <div id="fb"></div>`;
      answered = false;
      host.querySelectorAll('.opt').forEach(b => b.onclick = () => pick(+b.dataset.k));
    }
    function pick(k) {
      if (answered) return; answered = true;
      const it = Q[i], q = it.q, ok = k === q.a;
      res.push({ id: it.id, ok: ok });
      if (ok) score++;
      const mk = it.id + '#' + it.qi;
      if (!ok) {
        S.mist[mk] = { k: mk, id: it.id, qi: it.qi, ts: Date.now(), q: q.qAr || q.q,
          chose: (q.optAr && q.optAr[k]) || q.opts[k], correct: (q.optAr && q.optAr[q.a]) || q.opts[q.a] };
      } else if (S.mist[mk]) { delete S.mist[mk]; }
      save();
      host.querySelectorAll('.opt').forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('correct'); else if (j === k) b.classList.add('wrong'); });
      const fb = host.querySelector('#fb');
      if (fb) fb.innerHTML = `<div class="explain ${ok ? 'ok' : 'bad'}"><b>${ok ? 'صح' : 'الصح: ' + LETTERS(it.id)[q.a]}</b><div class="ar"><bdi dir="rtl">${q.exAr || q.ex || ''}</bdi></div></div>` +
        `<button class="btn terra" id="nxQ" style="width:100%;margin-top:10px">${i + 1 < Q.length ? 'السؤال اللي بعده' : 'شوف النتيجة'}</button>`;
      const nx = host.querySelector('#nxQ');
      if (nx) nx.onclick = () => { i++; paint(); };
    }
    function finish() {
      stopTimer();
      const pctv = Q.length ? Math.round(score / Q.length * 100) : 0;
      if (opts.onDone) opts.onDone(score, Q.length);
      let analysis = '';
      if (opts.analysis && res.length) {
        const bySub = {}, byFile = {};
        res.forEach(r => {
          const f = fileById(r.id) || {};
          const sid = f.subject || 'other';
          bySub[sid] = bySub[sid] || { ok: 0, n: 0 }; bySub[sid].n++; if (r.ok) bySub[sid].ok++;
          byFile[r.id] = byFile[r.id] || { ok: 0, n: 0 }; byFile[r.id].n++; if (r.ok) byFile[r.id].ok++;
        });
        const rows = Object.keys(bySub).map(sid => ({ sid: sid, ok: bySub[sid].ok, n: bySub[sid].n, pct: Math.round(bySub[sid].ok / bySub[sid].n * 100) })).sort((a, b) => a.pct - b.pct);
        const weak = rows[0];
        const weakFiles = Object.keys(byFile).filter(id => (fileById(id) || {}).subject === weak.sid)
          .map(id => ({ id: id, pct: Math.round(byFile[id].ok / byFile[id].n * 100) }))
          .sort((a, b) => a.pct - b.pct).slice(0, 2);
        analysis = '<div style="margin-top:22px;text-align:start">' +
          '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:0 0 12px;border-top:1px dashed var(--line);padding-top:14px"><b style="font-size:15px;color:var(--ink)">تحليل نتيجتك</b><span style="font-size:12px;font-weight:700;color:var(--ink-soft)">أضعف نقطة: ' + subj(weak.sid).name + ' — ' + '<bdi dir="ltr">' + ar(weak.ok) + '</bdi> من <bdi dir="ltr">' + ar(weak.n) + '</bdi></span></div>' +
          rows.map(r => '<div style="display:flex;align-items:center;gap:9px;margin:7px 0;font-size:13px">' +
            '<span style="flex:0 0 34%;font-weight:700;color:var(--ink)">' + subj(r.sid).name + '</span>' +
            '<span style="flex:1;height:9px;border-radius:9px;background:rgba(35,35,91,.09);overflow:hidden"><i style="display:block;height:100%;width:' + r.pct + '%;background:' + (r.pct >= 70 ? '#3E8E5A' : r.pct >= 40 ? '#C77D2E' : '#C8533A') + '"></i></span>' +
            '<span style="flex:0 0 auto;font-weight:800;color:var(--ink-soft)">' + ar(r.ok) + ' من ' + ar(r.n) + '</span></div>').join('') +
          (weakFiles.length ? '<div style="margin-top:12px;font-size:13px;line-height:1.9;color:var(--ink-soft)">ارجع لـ: ' +
            weakFiles.map(w => '<a style="color:var(--terra);font-weight:800;text-decoration:none" href="lesson.html?subject=' + (fileById(w.id) || {}).subject + '&id=' + w.id + '">' + (fileById(w.id) || {}).title + ' (<bdi dir="ltr">' + ar(byFile[w.id].ok) + '</bdi> من <bdi dir="ltr">' + ar(byFile[w.id].n) + '</bdi>)</a>').join(' · ') + '</div>' : '') +
          '</div>';
      }
      host.innerHTML = `<div class="qcard scorecard">
        <div class="big">${ar(score)} من ${ar(Q.length)}</div>
        <div class="lbl">${pctv >= 80 ? 'تمام، مستواك حلو' : pctv >= 50 ? 'كويس، راجع الأخطاء' : 'راجع الدروس وبعدها أعِد'}</div>
        <div class="qbar" style="margin:16px 0 4px"><i style="width:${pctv}%"></i></div>
        ${analysis}
        <button class="btn terra" id="shBtn" style="width:100%;margin-top:14px">شارك نتيجتك</button>
        <a class="btn ghost" style="width:100%;margin-top:8px" href="mistakes.html">افتح دفتر الأخطاء</a>
      </div>`;
      const sb = host.querySelector('#shBtn');
      if (sb) sb.onclick = () => {
        const rows2 = (opts.analysis && res.length) ? (function () {
          const bySub = {};
          res.forEach(r => { const f = fileById(r.id) || {}; const sid = f.subject || 'other'; bySub[sid] = bySub[sid] || { ok: 0, n: 0 }; bySub[sid].n++; if (r.ok) bySub[sid].ok++; });
          return Object.keys(bySub).map(sid => ({ name: subj(sid).name, ok: bySub[sid].ok, n: bySub[sid].n, pct: Math.round(bySub[sid].ok / bySub[sid].n * 100) })).sort((a, b) => a.pct - b.pct);
        })() : [];
        const weakName = rows2.length ? { name: rows2[0].name, ok: rows2[0].ok, n: rows2[0].n } : null;
        openShare(host, score, Q.length, rows2, weakName);
      };
    }
    paint();
    if (opts.timer) {
      tick = setInterval(() => {
        left--;
        const el = host.querySelector('#rqT');
        if (el) el.textContent = fmtTime(Math.max(0, left));
        if (left <= 0) { stopTimer(); finish(); }
      }, 1000);
    }
  }

  /* ---------- صورة النتيجة للمشاركة ---------- */
  function shareCard(score, total, rows, weak) {
    const W = 1080, H = 1350;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d');
    const rr = (a, b, w, h, r) => { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); };
    x.textBaseline = 'alphabetic';
    // draws tokens strictly left-to-right so Arabic-Indic numbers never reorder
    const tokens = (parts, leftX, y, font, color) => {
      x.font = font; x.fillStyle = color; x.direction = 'ltr'; x.textAlign = 'left';
      let px = leftX;
      parts.forEach(p => { x.fillText(p, px, y); px += x.measureText(p).width; });
      return px;
    };
    const tokensW = (parts, font) => { x.font = font; x.direction = 'ltr'; return parts.reduce((a, p) => a + x.measureText(p).width, 0); };
    x.fillStyle = '#FFF6EA'; x.fillRect(0, 0, W, H);

    // header
    x.fillStyle = '#23235B'; rr(60, 70, W - 120, 250, 44); x.fill();
    x.textAlign = 'center'; x.direction = 'rtl';
    x.fillStyle = '#FFF6EA'; x.font = '700 96px Amiri, Tajawal, serif';
    x.fillText('مسار', W / 2, 200);
    x.fillStyle = '#F3C98B'; x.font = '700 34px Tajawal, sans-serif';
    x.fillText('امتحان محاكاة للفايل', W / 2, 262);

    // score: the number alone, then "من N" on its own line (no bidi mixing)
    const pct = total ? Math.round(score / total * 100) : 0;
    x.fillStyle = '#23235B'; x.font = '800 200px Tajawal, sans-serif';
    x.fillText(ar(score), W / 2, 545);
    x.fillStyle = '#6B6B8A'; x.font = '700 52px Tajawal, sans-serif';
    x.fillText('من ' + ar(total) + ' سؤال', W / 2, 615);
    x.font = '700 36px Tajawal, sans-serif'; x.fillStyle = '#23235B';
    x.fillText(pct >= 80 ? 'تمام، مستواك حلو' : pct >= 50 ? 'كويس، راجع الأخطاء' : 'راجع الدروس وبعدها أعِد', W / 2, 668);

    // overall bar
    x.fillStyle = 'rgba(35,35,91,.10)'; rr(120, 742, W - 240, 26, 13); x.fill();
    x.fillStyle = pct >= 70 ? '#3E8E5A' : pct >= 40 ? '#C77D2E' : '#C8533A';
    rr(120, 742, Math.max(26, (W - 240) * pct / 100), 26, 13); x.fill();

    // per-subject rows: fixed columns (name right, bar middle, count left)
    let y = 790;
    const NAME_X = W - 110, BAR_X = 430, BAR_W = 300, CNT_X = 330;
    (rows || []).slice(0, 5).forEach(r => {
      x.textAlign = 'right'; x.direction = 'rtl';
      x.fillStyle = '#23235B'; x.font = '700 36px Tajawal, sans-serif';
      // الاسم يبان كامل: ينزل سطرين لو طويل بدل ما يتقص
      const MAXW = 300;
      let lines = [r.name];
      if (x.measureText(r.name).width > MAXW) {
        const w = r.name.split(' ');
        let l1 = '', l2 = '';
        w.forEach(t => {
          if (!l1) { l1 = t; return; }
          if (x.measureText(l1 + ' ' + t).width <= MAXW) l1 += ' ' + t;
          else l2 += (l2 ? ' ' : '') + t;
        });
        lines = l2 ? [l1, l2] : [l1];
      }
      const two = lines.length > 1;
      const nameY = two ? y + 18 : y + 26;
      lines.forEach((ln, li) => x.fillText(ln, NAME_X, nameY + li * 40));
      const barY = two ? y + 14 : y + 6;
      x.fillStyle = 'rgba(35,35,91,.10)'; rr(BAR_X, barY, BAR_W, 24, 12); x.fill();
      if (r.pct > 0) {
        x.fillStyle = r.pct >= 70 ? '#3E8E5A' : r.pct >= 40 ? '#C77D2E' : '#C8533A';
        rr(BAR_X, barY, Math.max(24, BAR_W * r.pct / 100), 24, 12); x.fill();
      }
      tokens([ar(r.ok), ' من ', ar(r.n)], 110, two ? y + 40 : y + 32, '800 38px Tajawal, sans-serif', '#23235B');
      y += two ? 96 : 74;
    });

    // weakest point (same numbers, same format as the row)
    x.direction = 'rtl'; x.textAlign = 'center';
    if (weak) {
      const parts = ['أضعف نقطة: ' + weak.name + '  ', ar(weak.ok), ' من ', ar(weak.n)];
      const fnt = '800 38px Tajawal, sans-serif';
      tokens(parts, (W - tokensW(parts, fnt)) / 2, y + 44, fnt, '#C8533A');
    }

    // footer
    const d = new Date();
    const MON = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    x.fillStyle = '#23235B'; x.font = '700 30px Tajawal, sans-serif';
    x.fillText('a7medfouad737-max.github.io/masar', W / 2, H - 84);
    x.fillStyle = '#9A9AB0'; x.font = '700 28px Tajawal, sans-serif';
    x.fillText(ar(d.getDate()) + ' ' + MON[d.getMonth()] + ' ' + ar(d.getFullYear()), W / 2, H - 40);
    return c;
  }

  function openShare(host, score, total, rows, weak) {
    const c = shareCard(score, total, rows, weak);
    const url = c.toDataURL('image/png');
    const old = document.getElementById('shOv'); if (old) old.remove();
    const ov = document.createElement('div');
    ov.id = 'shOv';
    ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(20,20,40,.92);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:64px 14px 22px;gap:10px;overflow:auto;-webkit-overflow-scrolling:touch';
    ov.innerHTML = '<img src="' + url + '" style="width:100%;max-width:380px;max-height:50vh;object-fit:contain;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.4)">' +
      '<div style="display:flex;gap:8px;width:100%;max-width:420px">' +
      '<button class="btn terra" id="shGo" style="flex:1">شارك</button>' +
      '<a class="btn ghost" id="shSave" download="masar-score.png" href="' + url + '" style="flex:1;text-align:center">احفظ الصورة</a>' +
      '</div><button class="btn ghost" id="shX" style="width:100%;max-width:420px">اقفل</button>';
    document.body.appendChild(ov);
    ov.querySelector('#shX').onclick = () => ov.remove();
    ov.querySelector('#shGo').onclick = async () => {
      try {
        const blob = await new Promise(r => c.toBlob(r, 'image/png'));
        const file = new File([blob], 'masar-score.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: 'نتيجتي في مسار' });
        } else { ov.querySelector('#shSave').click(); }
      } catch (e) { /* المستخدم قفل المشاركة */ }
    };
  }

  function fmtTime(s) { const m = Math.floor(s / 60), r = s % 60; return ar(m) + ':' + ar(String(r).padStart(2, '0')); }

  function buildDaily() {
    const last = S.last && LESSONS[S.last] ? S.last : null;
    const near = last ? shuffle(questionsOf(last)).slice(0, 5) : [];
    const rest = shuffle(allQuestions().filter(x => !last || x.id !== last)).slice(0, 10 - near.length);
    return shuffle(near.concat(rest)).slice(0, 10);
  }

  function renderDaily() {
    const head = $('#rhead'), body = $('#rbody'), foot = $('#rfoot');
    document.title = 'مراجعة يومية · مسار';
    const qs = buildDaily();
    if (head) head.innerHTML = `<div class="lhead"><div class="kicker">١٠ دقايق</div><h1>مراجعة يومية</h1>
      <div class="meta"><span class="chip">${ar(qs.length)} سؤال</span>${S.last && fileById(S.last) ? `<span class="chip">آخر درس: ${fileById(S.last).title}</span>` : ''}</div></div>`;
    if (!body) return;
    if (!qs.length) { body.innerHTML = emptyHTML('لسه مفيش أسئلة كفاية. افتح درس فيه كويز الأول.'); }
    else {
      const host = document.createElement('div');
      body.appendChild(host);
      quizRunner(host, qs, { onDone: (sc, n) => logSession('daily', S.last || '', n, sc) });
    }
    if (foot) foot.innerHTML = footerHTML();
  }

  function renderExam() {
    const head = $('#rhead'), body = $('#rbody'), foot = $('#rfoot');
    document.title = 'امتحان محاكاة · مسار';
    const subs = SUBJECTS.filter(sb => filesOf(sb.id).some(f => LESSONS[f.id] && LESSONS[f.id].quiz));
    if (head) head.innerHTML = `<div class="lhead"><div class="kicker">امتحان محاكاة</div><h1>امتحان محاكاة للفاينل</h1>
      <div class="meta"><span class="chip">٢٠ سؤال</span><span class="chip">٢٠ دقيقة</span><span class="chip">تحليل في الآخر</span></div>
      <p class="ar" style="margin:6px 0 0;color:var(--ink-soft);font-size:13px">اختار مادة أو امتحن مختلط من كل المواد. الأسئلة عشوائية كل مرة، والمؤقت بيقف لوحده، وفي الآخر تشوف أضعف نقطة عندك.</p></div>`;
    if (!body) return;
    body.innerHTML = `<div class="ex-pick">
      <button class="ex-b" data-s="all">كل المواد</button>
      ${subs.map(sb => `<button class="ex-b" data-s="${sb.id}">${sb.name}</button>`).join('')}
    </div><div id="exHost"></div>`;
    body.querySelectorAll('.ex-b').forEach(b => b.onclick = () => {
      const sid = b.dataset.s;
      const pool = allQuestions().filter(x => sid === 'all' || (fileById(x.id) || {}).subject === sid);
      const qs = shuffle(pool).slice(0, 20);
      body.querySelector('.ex-pick').style.display = 'none';
      const host = document.getElementById('exHost');
      if (!qs.length) { host.innerHTML = emptyHTML('مفيش أسئلة في القسم ده.'); return; }
      quizRunner(host, qs, { timer: 20 * 60, analysis: true, onDone: (sc, n) => logSession('exam', sid, n, sc) });
    });
    if (foot) foot.innerHTML = footerHTML();
  }

  function pretest(f, L) {
    if (!L || !(L.quiz || []).length) return;
    const btn = document.getElementById('preBtn');
    if (!btn) return;
    btn.onclick = () => {
      const qs = shuffle(questionsOf(f.id)).slice(0, 5);
      const ov = document.createElement('div');
      ov.className = 'pause-ov';
      ov.innerHTML = `<div class="pause-card wide"><div class="pause-t">اختبر نفسك قبل ما تذاكر · ${ar(qs.length)} أسئلة</div><div id="preHost"></div>
        <button class="btn ghost" id="preClose" style="width:100%;margin-top:10px">اقفل</button></div>`;
      document.documentElement.appendChild(ov);
      document.getElementById('preClose').onclick = () => ov.remove();
      quizRunner(document.getElementById('preHost'), qs, {
        onDone: (sc, n) => { logSession('pre', f.id, n, sc); S.pre[f.id] = { score: sc, n, ts: Date.now() }; save(); }
      });
    };
  }

  function sessionsHTML() {
    if (!S.sessions.length) return '';
    return `<div class="section-head v2"><h2>سجل المذاكرة</h2><span>${ar(S.sessions.length)} جلسة</span></div>
      <div class="sess">${S.sessions.slice(0, 12).map(x => {
        const f = x.id && fileById(x.id);
        const pctv = x.n ? Math.round(x.score / x.n * 100) : 0;
        return `<div class="sess-r"><span class="sess-k">${KIND_AR[x.kind] || 'جلسة'}</span>
          <span class="sess-t">${f ? f.title : (x.id === 'all' ? 'كل المواد' : '')}</span>
          <span class="sess-s"><bdi dir="ltr">${ar(x.score)} من ${ar(x.n)}</bdi> · ${ar(pctv)}%</span>
          <span class="sess-d">${agoText(x.ts)}</span></div>`;
      }).join('')}</div>`;
  }


  /* ---------------- notes page ---------------- */
  function renderNotesPage() {
    const head = $('#rhead'), body = $('#rbody'), foot = $('#rfoot');
    const keys = Object.keys(S.notes);
    head.innerHTML = `<a class="back" href="index.html">→ كل المواد</a>
      <div class="lhead"><div class="kicker">ملاحظاتي</div><h1>ملاحظاتي على المحتوى</h1>
      <div class="meta"><span class="chip">${ar(keys.length)} ملاحظة</span></div></div>`;
    if (!keys.length) {
      body.innerHTML = emptyHTML('لسه مفيش ملاحظات.<br>افتح أي محاضرة واضغط «✎ ملاحظة» على الجزء اللي عايز تعلّق عليه، وهتلاقيها هنا كلها.');
    } else {
      const byL = {};
      keys.forEach(k => { const [lid, bi] = k.split(':'); (byL[lid] = byL[lid] || []).push([+bi, S.notes[k], k]); });
      body.innerHTML = Object.keys(byL).map(lid => {
        const f = fileById(lid); if (!f) return '';
        const sb = subj(f.subject);
        return `<div class="section-head v2"><h2>${f.title}</h2><span>${sb.name}</span></div>
          <div class="notelist">${byL[lid].sort((a, b) => a[0] - b[0]).map(([bi, txt, k]) => `
            <div class="noteitem">
              <div class="ni-h"><span class="ni-n">جزء ${ar(bi + 1)}</span>
                <a class="ni-go" href="lesson.html?subject=${f.subject}&id=${f.id}">افتح الدرس</a>
                <button class="ni-x" data-delnote="${k}">✕</button></div>
              <div class="ni-b">${esc(txt)}</div>
            </div>`).join('')}</div>`;
      }).join('');
      $$('[data-delnote]').forEach(b => b.onclick = () => {
        delete S.notes[b.dataset.delnote]; save(); renderNotesPage();
      });
    }
    foot.innerHTML = footerHTML();
  }

  /* ---------------- content search ---------------- */
  const SKIP_KEYS = { src: 1, img: 1, t: 1, url: 1, eager: 1 };
  function collectStrings(v, out, skip) {
    if (typeof v === 'string') out.push(v);
    else if (Array.isArray(v)) v.forEach(x => collectStrings(x, out, skip));
    else if (v && typeof v === 'object') Object.keys(v).forEach(k => { if (!(skip && SKIP_KEYS[k])) collectStrings(v[k], out, skip); });
  }
  function plain(t) { return String(t).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); }

  function renderSearchPage() {
    const head = $('#rhead'), body = $('#rbody'), foot = $('#rfoot');
    head.innerHTML = `<a class="back" href="index.html">→ كل المواد</a>
      <div class="lhead"><div class="kicker">بحث</div><h1>دوّر جوه المحتوى كله</h1>
      <div class="meta"><span class="chip">${ar(FILES.length)} ملف في البحث</span><span class="chip">شرح · بطاقات · أسئلة</span></div></div>
      <div class="sbox"><input id="sq" class="sinput" type="search" placeholder="اكتب كلمة… مثال: nephron" autocomplete="off"></div>`;
    const run = q => {
      const query = (q || '').trim().toLowerCase();
      if (query.length < 2) { body.innerHTML = `<div class="empty-state">اكتب حرفين على الأقل.</div>`; return; }
      const hits = [];
      FILES.forEach(f => {
        const L = LESSONS[f.id]; if (!L) return;
        const parts = [];
        if (L.blocks) L.blocks.forEach((b, i) => { const a = []; collectStrings(b, a, 1); parts.push(['شرح', plain(a.join(' ')), 'b' + i]); });
        (L.flash || []).forEach((c, i) => { const a = []; collectStrings(c, a); parts.push(['بطاقة', plain(a.join(' ')), 'f' + i]); });
        (L.quiz || []).forEach((qq, i) => { const a = []; collectStrings(qq, a); parts.push(['سؤال', plain(a.join(' ')), 'q' + i]); });
        parts.forEach(([kind, txt, anchor]) => {
          const at = txt.toLowerCase().indexOf(query);
          if (at < 0) return;
          const from = Math.max(0, at - 45);
          hits.push({ f, kind, snip: (from ? '…' : '') + txt.slice(from, at + query.length + 65) + '…', anchor });
        });
      });
      if (!hits.length) { body.innerHTML = `<div class="empty-state">مفيش نتيجة لـ«${esc(q)}».<br>جرّب كلمة تانية أو بالإنجليزي.</div>`; return; }
      const byF = {};
      hits.forEach(h => { (byF[h.f.id] = byF[h.f.id] || []).push(h); });
      body.innerHTML = `<div class="section-head v2"><h2>النتايج</h2><span>${ar(hits.length)} نتيجة في ${ar(Object.keys(byF).length)} ملف</span></div>`
        + Object.keys(byF).map(fid => {
          const f = fileById(fid), sb = subj(f.subject);
          return `<div class="sres"><div class="sr-h"><a href="lesson.html?subject=${f.subject}&id=${f.id}">${f.title}</a><span>${sb.name}</span></div>`
            + byF[fid].slice(0, 6).map(h => `<a class="sr-r" href="lesson.html?subject=${f.subject}&id=${f.id}"><span class="sr-k">${h.kind}</span><span class="sr-t">${esc(h.snip)}</span></a>`).join('')
            + `</div>`;
        }).join('');
    };
    const inp = $('#sq');
    const q0 = qs('q') || '';
    inp.value = q0;
    if (q0) run(q0);
    else body.innerHTML = `<div class="empty-state">دوّر على أي كلمة في الـ٦٣ ملف — الشرح والبطاقات والأسئلة.</div>`;
    let tmr = null;
    inp.oninput = () => { clearTimeout(tmr); tmr = setTimeout(() => run(inp.value), 220); };
    foot.innerHTML = footerHTML();
  }

  /* ---------------- exam soon ---------------- */
  function renderSoonPage() {
    const head = $('#rhead'), body = $('#rbody'), foot = $('#rfoot');
    head.innerHTML = `<a class="back" href="index.html">→ كل المواد</a>
      <div class="lhead"><div class="kicker">مراجعة الامتحان</div><h1>الامتحان قرّب</h1>
      <div class="meta"><span class="chip">أهم المصطلحات</span><span class="chip">أكتر الأخطاء</span></div></div>`;
    const cards = sortByExam(SUBJECTS.filter(s => filesOf(s.id).length)).map(s => {
      const fs = filesOf(s.id);
      const terms = [], warns = [];
      fs.forEach(f => {
        const L = LESSONS[f.id]; if (!L) return;
        (L.blocks || []).forEach(b => {
          if (b.t === 'defs') (b.items || []).forEach(d => { if (d[0]) terms.push([d[0], d[1] || '', f.id]); });
        });
        (L.mistakes || []).forEach(m => warns.push([m[0], m[1], m[2], f.subject, f.id]));
      });
      const seen = new Set();
      const uniqT = terms.filter(t => { const k = t[0].toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
      return `<div class="soon" style="--c:${s.color}">
        <div class="soon-h"><span class="so-n">${s.name}</span><span class="so-c">${ar(fs.length)} ملف</span></div>
        <div class="so-sec">أهم المصطلحات</div>
        <div class="so-t">${uniqT.slice(0, 12).map(t => `<a class="term" href="lesson.html?subject=${s.id}&id=${t[2]}"><b><bdi dir="ltr">${t[0]}</bdi></b>${t[1] ? `<i><bdi dir="rtl">${t[1]}</bdi></i>` : ''}</a>`).join('') || '<span class="so-none">—</span>'}</div>
        <div class="so-sec">أكتر الأخطاء</div>
        <div class="so-w">${warns.slice(0, 6).map(w => mistRow(w)).join('') || '<span class="so-none">—</span>'}</div>
        <a class="btn ghost so-btn" href="subject.html?subject=${s.id}">كل محاضرات ${s.name}</a>
      </div>`;
    }).join('');
    body.innerHTML = (typeof window.MASAR_EXAMS_BLOCK === 'function' ? window.MASAR_EXAMS_BLOCK() : '') + `<div class="soonwrap">${cards}</div>`;
    foot.innerHTML = footerHTML();
  }


  function mistRow(w) {
    const a = (w[0] || '').trim(), b = (w[1] || '').trim(), c = (w[2] || '').trim();
    const href = `lesson.html?subject=${w[3]}&id=${w[4]}`;
    if (b) {
      return `<a class="warn-r" href="${href}">
        <span class="wr-k">${a}</span>
        <span class="wr-s"><bdi dir="ltr">${b}</bdi></span>
        ${c ? `<span class="wr-a"><bdi dir="rtl">${c}</bdi></span>` : ''}</a>`;
    }
    return `<a class="warn-r" href="${href}">
      <span class="wr-x">${a}</span>
      ${c ? `<span class="wr-c">${c}</span>` : ''}</a>`;
  }

  /* الشرح لازم يبان دايمًا حتى لو أنيميشن الظهور متوقف (شاشات بتوقف الأنيميشن) */
  try {
    const st = document.createElement('style');
    st.textContent = '.explain{animation:none!important;opacity:1!important}'+'.fr{vertical-align:middle!important}'+'.eqline{display:inline-flex;align-items:center;flex-wrap:wrap;gap:.3em;vertical-align:middle;max-width:100%}'+'.eqline>*{vertical-align:middle}';
    document.head.appendChild(st);
  } catch (e) { }

  /* ---------------- الكسور: سطر المعادلة متوسّط ---------------- */
  function fixFormulas(root) {
    try {
      (root || document).querySelectorAll('.fr').forEach(fr => {
        const p = fr.parentElement;
        if (!p || p.dataset.feq) return;
        if (p.textContent.trim().length > 90) return;
        const w = document.createElement('span'); w.className = 'eqline';
        while (p.firstChild) w.appendChild(p.firstChild);
        p.appendChild(w); p.dataset.feq = '1';
      });
    } catch (e) { }
  }
  window.MASAR_FIXFR = fixFormulas;
  [300, 900, 2000, 3500].forEach(t => setTimeout(() => fixFormulas(document), t));
  document.addEventListener('hashchange', () => setTimeout(() => fixFormulas(document), 600));
  window.addEventListener('load', () => setTimeout(() => fixFormulas(document), 400));

  /* ---------------- boot ---------------- */
  window.FILES = FILES; window.LESSONS = LESSONS; window.SUBJECTS = SUBJECTS;
  window.footerHTML = footerHTML; window.ICON = ICON;
  const page = document.body.dataset.page;
  /* أول دخول بعد إنشاء الحساب: ودّيه على «ابدأ من هنا» مرة واحدة */
  try {
    if (page === 'home') {
      const _ss = JSON.parse(localStorage.getItem('masar.session') || 'null');
      if (_ss && !localStorage.getItem('masar.start.seen')) location.replace('start.html');
    }
  } catch (e) { }
  buildChrome();
  buildDock();
  if (page === 'home') renderHome();
  if (page === 'subject') renderSubject();
  if (page === 'lesson') { renderLesson(); const _f = fileById(qs('id')); if (_f && LESSONS[_f.id]) lessonExtras(_f, LESSONS[_f.id]); }
  if (page === 'quiz') renderQuiz();
  if (page === 'review') renderReview();
  if (page === 'due') renderReviewPage();
  if (page === 'mist') renderMistakesPage();
  if (page === 'daily') renderDaily();
  if (page === 'exam') renderExam();
  if (page === 'notes') renderNotesPage();
  if (page === 'search') renderSearchPage();
  if (page === 'soon') renderSoonPage();
  if (page === 'about') { const el = $('#afoot'); if (el) el.innerHTML = footerHTML(); }
  wireReveal();
  wirePageTransition();
  if (page === 'lesson') wireReadingProgress();
})();

/* tap to reveal the answer inside a solved-question block */
document.addEventListener('click', function (e) {
  var q = e.target && e.target.closest ? e.target.closest('.qa') : null;
  if (q && !q.classList.contains('revealed')) q.classList.add('revealed');
});

/* ================= مساعد مسار — إجابات من الشرح الموجود بس ================= */
(function () {
  if (window.MASAR_ASK) return;

  var DIAC = /[\u064B-\u0652\u0670\u0640]/g;

  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().replace(DIAC, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/[^\u0621-\u064A0-9a-z]+/g, ' ')
      .replace(/[\u0660-\u0669]/g, function (d) { return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'.indexOf(d); })
      .replace(/\s+/g, ' ').trim()
      .replace(/isation/g, 'ization')
      .replace(/ise\b/g, 'ize').replace(/ised\b/g, 'ized').replace(/ising\b/g, 'izing')
      .replace(/yse\b/g, 'yze').replace(/ysed\b/g, 'yzed')
      .replace(/colour/g, 'color').replace(/centre/g, 'center').replace(/metre/g, 'meter')
      .replace(/litre/g, 'liter').replace(/fibre/g, 'fiber').replace(/oedema/g, 'edema')
      .replace(/paediatric/g, 'pediatric').replace(/haemo/g, 'hemo').replace(/aemia/g, 'emia')
      .replace(/oesophagus/g, 'esophagus').replace(/tumour/g, 'tumor');
  }

  /* ---------- خرايط المرادفات (عربي ⇄ إنجليزي) ---------- */
  var SYN = {
    'ضغط': 'pressure', 'كليه': 'kidney renal', 'كلي': 'kidney renal', 'قلب': 'heart cardiac',
    'دم': 'blood', 'تنفس': 'respiration breathing respiratory', 'جهاز': 'system',
    'خليه': 'cell', 'خلايا': 'cell', 'نسيج': 'tissue', 'عضو': 'organ',
    'ميل': 'slope gradient', 'خط': 'line', 'مسافه': 'distance', 'ازاحه': 'displacement',
    'سرعه': 'speed velocity', 'تعجيل': 'acceleration', 'عجله': 'acceleration', 'تسارع': 'acceleration',
    'قوه': 'force', 'طاقه': 'energy', 'شغل': 'work', 'كتله': 'mass', 'وزن': 'weight',
    'كثافه': 'density', 'حجم': 'volume', 'حراره': 'heat temperature', 'درجه': 'degree temperature',
    'كهربا': 'electric electricity', 'تيار': 'current', 'جهد': 'voltage potential', 'مقاومه': 'resistance',
    'ذره': 'atom', 'جزيء': 'molecule', 'تفاعل': 'reaction', 'حمض': 'acid', 'قاعده': 'base',
    'محلول': 'solution', 'مول': 'mole', 'تركيز': 'concentration', 'ايون': 'ion', 'رابطه': 'bond',
    'جوده': 'quality', 'شوهارت': 'shewhart', 'ديمنج': 'deming', 'باريتو': 'pareto',
    'تحسين': 'improvement', 'قياس': 'measurement', 'مواصفه': 'specification standard',
    'حقوق': 'rights', 'انسان': 'human', 'قانون': 'law', 'معاهده': 'treaty convention',
    'امم': 'nations', 'متحد': 'united', 'دستور': 'constitution', 'حريه': 'freedom liberty',
    'عدوي': 'infection', 'ميكروب': 'microbe bacteria', 'مناعه': 'immunity immune',
    'تعقيم': 'sterilization', 'تطهير': 'disinfection', 'نظافه': 'hygiene', 'قفاز': 'glove',
    'عظم': 'bone skeletal', 'عضله': 'muscle muscular', 'عصب': 'nerve nervous', 'مخ': 'brain',
    'هضم': 'digestion digestive', 'كبد': 'liver hepatic', 'معده': 'stomach gastric',
    'امعاء': 'intestine bowel', 'بنكرياس': 'pancreas', 'رئه': 'lung pulmonary',
    'نيفرون': 'nephron', 'بول': 'urine urinary', 'كبدي': 'hepatic',
    'فرق': 'difference', 'تعريف': 'definition', 'مثال': 'example', 'سبب': 'cause',
    'نتيجه': 'result', 'اهميه': 'importance', 'وظيفه': 'function role', 'انواع': 'types',
    'خصائص': 'properties characteristics', 'مكونات': 'components parts',
    'كسر': 'fraction', 'معادله': 'equation', 'مساحه': 'area', 'محيط': 'perimeter circumference',
    'داله': 'function', 'مشتقه': 'derivative', 'تكامل': 'integral', 'زاويه': 'angle',
    'مثلث': 'triangle', 'دائره': 'circle', 'متجه': 'vector', 'محور': 'axis',
    'تقاطع': 'intercept intersection', 'توازي': 'parallel', 'عمودي': 'perpendicular',
    'نيوتن': 'newton', 'جذب': 'gravity gravitational', 'احتكاك': 'friction',
    'شغل مبذول': 'work done', 'قدره': 'power', 'زخم': 'momentum',
    'خطوات': 'steps procedure', 'مراحل': 'steps stages', 'اجراءات': 'procedure measures',
    'طريقه': 'method way', 'اسلوب': 'method', 'قواعد': 'rules principles',
    'اسباب': 'causes reasons', 'عوامل': 'factors', 'شروط': 'conditions requirements',
    'مزايا': 'advantages benefits', 'عيوب': 'disadvantages drawbacks',
    'تطبيق': 'application', 'مقارنه': 'comparison', 'جدول': 'table',
    'رسم': 'graph figure', 'معطيات': 'given data', 'مطلوب': 'required',
    'مسافه بين نقطتين': 'distance between two points', 'نقطه': 'point', 'منتصف': 'midpoint',
    'صيغه': 'formula', 'قيمه': 'value', 'تقاطع مع المحور': 'intercept',
    'ضمان الجوده': 'quality assurance', 'ضبط الجوده': 'quality control', 'اداره الجوده': 'quality management',
    'تحسين مستمر': 'continuous improvement', 'مواصفات': 'standards specifications',
    'ايزو': 'iso', 'فريق': 'team', 'عميل': 'customer', 'عملاء': 'customer',
    'سبب ونتيجه': 'cause and effect', 'هيكل عظمي': 'fishbone', 'خريطه': 'chart',
    'خريطه ضبط': 'control chart', 'مدرج تكراري': 'histogram',
    'اعلان عالمي': 'universal declaration', 'اعلان': 'declaration', 'عهد': 'covenant',
    'تصديق': 'ratification', 'لجنه': 'committee', 'مجلس': 'council', 'محكمه': 'court',
    'عقوبه': 'punishment penalty', 'تمييز': 'discrimination', 'عبوديه': 'slavery',
    'تعذيب': 'torture', 'طفل': 'child', 'مراه': 'adolescent', 'امراه': 'woman',
    'تعليم': 'education', 'صحه': 'health', 'سكن': 'housing',
    'تلوث': 'contamination', 'غسل الايدي': 'hand hygiene',
    'كمامه': 'mask', 'واقي': 'ppe protective', 'حقن': 'injection needle', 'مخلفات': 'waste',
    'جهاز بولي': 'urinary system', 'مثانه': 'bladder', 'حالب': 'ureter',
    'ترشيح': 'filtration', 'ارتشاف': 'reabsorption', 'اخراج': 'secretion excretion',
    'انزيم': 'enzyme', 'امتصاص': 'absorption',
    'حراره نوعيه': 'specific heat', 'مسعر': 'calorimeter', 'اتزان حراري': 'thermal equilibrium',
    'حراره كامنه': 'latent heat', 'انصهار': 'melting fusion', 'تبخر': 'vaporization',
    'مولاريه': 'molarity', 'معايره': 'titration',
    'اتزان': 'equilibrium', 'اكسده': 'oxidation', 'اختزال': 'reduction',
    'حركه دائريه': 'circular motion', 'تردد': 'frequency', 'زمن دوري': 'period',
    'مقذوف': 'projectile', 'سقوط حر': 'free fall',
    'يد': 'hand hygiene', 'ايدي': 'hand hygiene', 'ايدينا': 'hand hygiene',
    'غسل': 'hand hygiene wash', 'بنغسل': 'hand hygiene', 'نغسل': 'hand hygiene',
    'ميكانيكا': 'mechanics', 'ميكانيك': 'mechanics', 'فيزيا': 'physics', 'فيزياء': 'physics',
    'كيميا': 'chemistry', 'كيمياء': 'chemistry', 'رياضه': 'mathematics math',
    'احياء': 'anatomy', 'اناتومي': 'anatomy', 'فسيولوجي': 'physiology',
    'تاني': 'second', 'الثاني': 'second', 'اول': 'first', 'تالت': 'third',
    'فصيل': 'detail', 'تفصيل': 'detail', 'استخدم': 'use', 'استخدام': 'use',
    'سؤال': 'question', 'مساله': 'problem', 'تمرين': 'exercise', 'امتحان': 'exam',
    'ضرر': 'harm', 'فايده': 'benefit', 'نظافه اليدين': 'hand hygiene',
    'ميكروب': 'microbe bacteria', 'فيروس': 'virus', 'عدوي': 'infection'
  };
  var SYNREV = {};
  Object.keys(SYN).forEach(function (k) {
    SYN[k].split(' ').forEach(function (e) { if (e && e !== k) (SYNREV[e] = SYNREV[e] || []).push(k); });
  });

  var STOP = {};
  ('ايه اي هو هي هم ال في من علي على عن ما ماذا يعني ازاي ليه لماذا اشرح اشرحلي قولي عايز اعرف اذكر وضح كده ده دي ' +
   'بين الفرق فرق ممكن لو سمحت يا مع او و ثم كل بس دا عرف عرفني يعني ايه-دي كام ايه؟ ازاى عرفني بردو كمان تاني ' +
   'احسب احسبلي اوجد حل احلها اذكر اشرحلي وضح قارن اكتب اشتق برهن عدد صنف استنتج ناقش عرفلي فيه فين امتي ' +
   'امتى قد محتاج عاوز بشكل بالتفصيل تفصيل مختصر باختصار سريع بسرعه مهم واحده واحد كمان برضه تاني ' +
   'the a an is are was were be been what how why of to in on and for it that this these those do does did can could ' +
   'please tell me explain about which when where who whom whose with from by as at or if not ' +
   'define describe mention list state give show find calculate compute determine solve discuss compare name write ' +
   'meaning means summary summarize').split(/\s+/)
    .forEach(function (w) { if (w) STOP[w] = 1; });

  function stemAr(w) {
    if (w.length > 4) w = w.replace(/^(وال|بال|كال|فال|ولل|لل|ال)/, '');
    if (w.length > 5) w = w.replace(/(ها|هم|هما|كم|نا|ات|ين|ون)$/, '');
    return w;
  }
  function stemEn(w) {
    if (w.length > 4 && /ies$/.test(w)) return w.slice(0, -3) + 'y';
    if (w.length > 5 && /(sses|shes|ches|xes)$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && /s$/.test(w) && !/(ss|us|is)$/.test(w)) return w.slice(0, -1);
    if (w.length > 5 && /ing$/.test(w)) return w.slice(0, -3);
    if (w.length > 4 && /ed$/.test(w) && !/eed$/.test(w)) return w.slice(0, -2);
    return w;
  }
  function stem(w) { return /^[a-z0-9]+$/.test(w) ? stemEn(w) : stemAr(w); }

  function tokens(s) {
    return norm(s).split(' ').filter(Boolean).map(stem).filter(function (t) { return t.length > 1; });
  }

  /* ---------- ليفنشتاين سريع ---------- */
  function lev(a, b, max) {
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > max) return max + 1;
    var prev = new Array(lb + 1), cur = new Array(lb + 1), i, j;
    for (j = 0; j <= lb; j++) prev[j] = j;
    for (i = 1; i <= la; i++) {
      cur[0] = i;
      var best = cur[0];
      for (j = 1; j <= lb; j++) {
        var cost = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (cur[j] < best) best = cur[j];
      }
      if (best > max) return max + 1;
      var t = prev; prev = cur; cur = t;
    }
    return prev[lb];
  }

  /* ---------- بناء الفهرس ---------- */
  var TYPE = {
    lead: 'مقدمة', h: 'عنوان', text: 'شرح', defs: 'تعريفات', steps: 'خطوات',
    cmp: 'مقارنة', warn: 'تحذير مهم', qa: 'سؤال محلول', fig: 'شكل'
  };

  function stripHtml(t) { return String(t).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); }

  function collect(v, en, ar) {
    if (v == null) return;
    if (typeof v === 'string') { en.push(v); return; }
    if (Array.isArray(v)) { v.forEach(function (x) { collect(x, en, ar); }); return; }
    if (typeof v === 'object') {
      Object.keys(v).forEach(function (k) {
        if (k === 'src' || k === 't' || k === 'eager') return;
        var isAr = /^(ar|capAr|qAr|exAr|headAr)$/.test(k) || k === 'ansTextAr';
        if (isAr) collect(v[k], ar, ar); else collect(v[k], en, en);
      });
    }
  }

  var IDX = null, INDEX = null;

  function build() {
    if (IDX) return IDX;
    var F = (FILES || []), L = (LESSONS || {}), S = (SUBJECTS || []);
    var subjName = {};
    S.forEach(function (s) { subjName[s.id] = s.name; });
    var entries = [], post = {}, df = {}, i = 0;

    function add(o) {
      var text = norm(o.en + ' ' + o.ar);
      if (text.length < 12) return;
      var tks = tokens(text), tf = {}, seen = {};
      for (var k = 0; k < tks.length; k++) {
        var t = tks[k];
        tf[t] = (tf[t] || 0) + 1;
        if (!seen[t]) { seen[t] = 1; df[t] = (df[t] || 0) + 1; (post[t] = post[t] || []).push(i); }
      }
      o.text = text; o.tf = tf; o.idx = i; o.toks = tks;
      entries.push(o); i++;
    }

    F.forEach(function (f) {
      var les = L[f.id]; if (!les) return;
      (les.blocks || []).forEach(function (b, bi) {
        var en = [], ar = []; collect(b, en, ar);
        add({
          fid: f.id, subj: f.subject, sname: subjName[f.subject] || f.subject,
          title: f.title, type: b.t || 'text', tlabel: TYPE[b.t] || 'شرح',
          en: stripHtml(en.join(' ')), ar: stripHtml(ar.join(' ')), i: bi
        });
      });
      (les.quiz || []).forEach(function (q, qi) {
        var en = [], ar = []; collect(q, en, ar);
        add({
          fid: f.id, subj: f.subject, sname: subjName[f.subject] || f.subject,
          title: f.title, type: 'quiz', tlabel: 'سؤال في الكويز',
          en: stripHtml(en.join(' ')), ar: stripHtml(ar.join(' ')), i: 'q' + qi
        });
      });
    });

    var N = entries.length, idf = {};
    Object.keys(df).forEach(function (t) { idf[t] = Math.log(1 + N / df[t]); });
    IDX = { entries: entries, post: post, idf: idf, N: N, vocab: Object.keys(post) };
    INDEX = entries;
    return IDX;
  }

  function idfOf(t) {
    var x = IDX.idf[t];
    if (x != null) return x;
    if (IDX.defIdf == null) IDX.defIdf = Math.log(1 + IDX.N / 12);
    return IDX.defIdf;
  }

  /* ---------- توسيع توكن الاستعلام ---------- */
  function expand(t) {
    var out = [{ t: t, w: 1 }];
    (SYN[t] || '').split(' ').forEach(function (e) { if (e) out.push({ t: stem(e), w: 0.7 }); });
    (SYNREV[t] || []).forEach(function (a) { out.push({ t: stem(a), w: 0.7 }); });
    return out;
  }

  function fuzzy(t) {
    if (IDX.post[t]) return null;
    var maxd = t.length >= 8 ? 2 : (t.length >= 3 ? 1 : 0);
    if (!maxd) return null;
    var best = null, bestd = maxd + 1, c0 = t.charAt(0);
    var V = IDX.vocab;
    for (var k = 0; k < V.length; k++) {
      var v = V[k];
      if (Math.abs(v.length - t.length) > maxd) continue;
      if (v.charAt(0) !== c0) continue;
      if (t.length < 5 && v.length !== t.length) continue;
      var d = lev(t, v, maxd);
      if (d < bestd) { bestd = d; best = v; if (d === 0) break; }
    }
    return bestd <= maxd ? best : null;
  }

  function hasPrefix(t) {
    var V = IDX.vocab;
    for (var k = 0; k < V.length; k++) { if (V[k].length > t.length + 1 && V[k].indexOf(t) === 0) return true; }
    return false;
  }

  /* ---------- البحث ---------- */
  var CACHE = {}, CACHE_KEYS = [];

  function search(q, limit) {
    build();
    var lim = limit || 3;
    var key = norm(q) + '|' + lim;
    if (CACHE[key]) return CACHE[key];

    var raw = norm(q).split(' ').filter(Boolean);
    var qs = raw.filter(function (w) { return w.length > 1 && !STOP[w]; });
    if (!qs.length) qs = raw.filter(function (w) { return w.length > 1; });
    if (!qs.length) return [];

    // كل كلمة في السؤال: أصلها + بدائلها (مرادفات + الشكل الخام)
    var words = [], totalW = 0, seen = {}, unknown = 0;
    qs.forEach(function (w) {
      var st = stem(w);
      if (seen[st]) return;
      seen[st] = 1;
      var vs = [{ t: st, w: 1 }], seenV = {};
      seenV[st] = 1;
      function push(t, wt) { if (t && !seenV[t]) { seenV[t] = 1; vs.push({ t: t, w: wt }); } }
      (SYN[st] || '').split(' ').forEach(function (e) { push(stem(e), 0.75); });
      (SYNREV[st] || []).forEach(function (a) { push(stem(a), 0.75); });
      if (st !== w) push(w, 0.9);
      var known = false;
      for (var vv = 0; vv < vs.length && !known; vv++) {
        var t0 = vs[vv].t;
        if (IDX.post[t0] || fuzzy(t0) || (t0.length >= 5 && hasPrefix(t0))) known = true;
      }
      if (!known && !/^[0-9]+$/.test(st)) { unknown++; return; }
      var idf = idfOf(st);
      words.push({ st: st, idf: idf, variants: vs });
      totalW += idf;
    });
    if (!words.length) return [];
    if (unknown > 0 && words.length === 1) {
      // كلمة واحدة معروفة + كلام كتير مش من المنهج: لازم الكلمة تكون محددة
      var onlyIdf = words[0].idf;
      if (onlyIdf < 4.2) return [];
    }

    var scores = {}, covered = {};
    words.forEach(function (wd, wi) {
      wd.variants.forEach(function (v) {
        var tok = IDX.post[v.t] ? v.t : fuzzy(v.t);
        var factor = v.w;
        if (!tok && v.t.length >= 4) {
          // بادئة: nephro → nephron
          var V = IDX.vocab, cands = [];
          for (var k = 0; k < V.length && cands.length < 8; k++) {
            if (V[k].length > v.t.length + 1 && V[k].indexOf(v.t) === 0) cands.push(V[k]);
          }
          cands.forEach(function (c) { addPost(c, factor * 0.6); });
          return;
        }
        if (tok) addPost(tok, factor);
      });
      function addPost(tok, factor) {
        var list = IDX.post[tok]; if (!list) return;
        var widf = idfOf(tok);
        for (var j = 0; j < list.length; j++) {
          var id = list[j], e = IDX.entries[id];
          var tf = e.tf[tok] || 1;
          var s = widf * factor * (1 + 0.35 * Math.log(1 + tf));
          scores[id] = (scores[id] || 0) + s;
          var c = covered[id] || (covered[id] = {});
          var prev = c[wi] || 0;
          var got = wd.idf * Math.min(1, factor);
          if (got > prev) c[wi] = got;
        }
      }
    });

    if (!Object.keys(scores).length) return [];

    var qn = ' ' + norm(q) + ' ';
    var wantSteps = /(خطوات|مراحل|ازاي|كيف|طريقه|steps|how|procedure)/.test(qn);
    var phrase = qs.join(' ');
    var res = [];
    Object.keys(scores).forEach(function (id) {
      var e = IDX.entries[+id], c = covered[id] || {};
      var covW = 0, hits = 0;
      Object.keys(c).forEach(function (wi) { covW += c[wi]; hits++; });
      var coverage = totalW ? Math.min(1, covW / totalW) : 1;
      var sc = scores[id] * (0.5 + 0.9 * coverage);
      if (hits > 1) sc *= (1 + 0.12 * (hits - 1));
      if (e.type === 'h') sc *= 1.4;
      if (e.type === 'defs' || e.type === 'qa') sc *= 1.1;
      if (wantSteps && (e.type === 'steps' || e.type === 'h')) sc *= 1.3;
      if (coverage > 0.95 && e.text.length < 140) sc *= 1.2;
      if (words.length > 1 && e.text.indexOf(phrase) >= 0) sc *= 1.8;
      if (e.text.length > 1200) sc *= 0.92;
      res.push({ e: e, sc: sc, coverage: coverage, hits: hits });
    });

    res.sort(function (a, b) { return b.sc - a.sc; });

    // شرط القبول: تغطية كافية للكلمات المهمة، أو كلمة واحدة نادرة
    var need = words.length >= 3 ? 0.5 : (words.length === 2 ? 0.6 : 0.85);
    var out = [];
    for (var k = 0; k < res.length && out.length < lim; k++) {
      var r = res[k];
      if (words.length > 1 && r.coverage < need) continue;
      if (words.length === 1 && r.e.text.indexOf(words[0].st) < 0 && r.hits < 1) continue;
      if (!out.length && r.sc < (unknown ? 3.2 : 2.2)) break;
      out.push(r);
    }

    CACHE[key] = out;
    CACHE_KEYS.push(key);
    if (CACHE_KEYS.length > 40) delete CACHE[CACHE_KEYS.shift()];
    return out;
  }
  function ard(n) { return String(n); }
  function esc2(t) { return String(t).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function cut(t, n) { t = String(t || ''); return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, '') + '…' : t; }

  /* ---------- الشرح المبسّط (عن طريق وسيط Apps Script) ---------- */
  var PROXY = {
    /* الوسيط الجديد على Cloudflare Worker (المفتاح جوه الـWorker مش في الصفحة).
       بدّل الرابط بعد النشر، أو حط window.MASAR_ASK_URL قبل تحميل الملف. */
    url: window.MASAR_ASK_URL || 'https://script.google.com/macros/s/AKfycbxtZSJJxowTtJ25uBcHwn-OFAFOShdoNFh8WbLK3KQ8CgxUVrE1Q9dPRKiuDBmndmLQZA/exec',
    token: window.MASAR_ASK_URL ? '' : 'masar_tEGTxplfg3dw',
    timeout: 18000
  };
  function deviceId() {
    try {
      var v = localStorage.getItem('masar_dev');
      if (!v) { v = 'd' + Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('masar_dev', v); }
      return v;
    } catch (e) { return 'anon'; }
  }
  function simplify(q, res, mount) {
    if (!PROXY.url || !res || !res.length) return;
    var box = document.createElement('div');
    box.className = 'ask-sim';
    box.innerHTML = '<div class="ask-sim-h"><b>شرح مبسّط</b><span>من نفس المحتوى</span></div>'
      + '<div class="ask-sim-b"><span class="ask-dots">بجهّزلك شرح مبسّط…</span></div>';
    mount.appendChild(box);

    var passages = res.map(function (r) {
      return { t: r.e.title, s: r.e.sname, ty: r.e.tlabel, en: cut(r.e.en, 900), ar: cut(r.e.ar, 900) };
    });
    var ctl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var to = setTimeout(function () { if (ctl) ctl.abort(); }, PROXY.timeout);
    var lang = (/^(rights|quality)$/.test(res[0].e.subj) ? 'ar' : 'en');

    /* المفتاح المقيّد بالـreferrer: نداء مباشر لـGemini من غير أي وسيط */
    if (window.MASAR_GEMINI_KEY) {
      var txt = 'أنت «مسار»، مساعد مذاكرة لطالب تمريض. جاوب بس من المقاطع اللي تحت، ومتألّفش حاجة مش موجودة فيها.\n'
        + 'لو الإجابة مش في المقاطع، اكتب: «مش لاقي ده في الشرح» وبس.\n'
        + 'اكتب الإجابة بال' + (lang === 'ar' ? 'عربية' : 'إنجليزية') + '، في ٣ سطور أو أقل، وبعدين سطر يبدأ بـ«إضافي:» لو فيه تفصيلة تستاهل.\n'
        + 'متحطش مقدمات ولا تعرّف بنفسك.\n\nالسؤال: ' + q + '\n\nالمقاطع:\n'
        + passages.map(function (p, i) { return '[' + (i + 1) + '] ' + (p.s || '') + ' — ' + (p.t || '') + ' (' + (p.ty || '') + ')\nEN: ' + (p.en || '') + '\nAR: ' + (p.ar || ''); }).join('\n\n');
      var model = window.MASAR_GEMINI_MODEL || 'gemini-2.5-flash';
      fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': window.MASAR_GEMINI_KEY },
        body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: txt }] }], generationConfig: { temperature: 0.3, maxOutputTokens: 500 } }),
        signal: ctl ? ctl.signal : undefined
      }).then(function (r) { return r.json(); })
        .then(function (d) {
          clearTimeout(to);
          var parts = (d && d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts) || [];
          var answer = parts.map(function (p) { return p.text || ''; }).join('').trim();
          if (!answer) { drop(); return; }
          render(answer);
        })['catch'](function () { clearTimeout(to); drop(); });
      return;
    }

    fetch(PROXY.url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ token: PROXY.token || undefined, device: deviceId(), q: q, lang: lang, passages: passages }),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) { return r.json(); })
      .then(function (d) {
        clearTimeout(to);
        if (!d || !d.ok || !d.answer) { drop(); return; }
        render(d.answer);
      })['catch'](function () { clearTimeout(to); drop(); });

    function drop() { if (box.parentNode) box.parentNode.removeChild(box); }
    function clean(t) {
      t = String(t || '').trim();
      var m = t.match(/^(أنا\s*«?مسار»?[^\n.]{0,60}[.\n])/);
      if (m) t = t.slice(m[0].length).trim();
      return t;
    }
    function render(txt) {
      var b = box.querySelector('.ask-sim-b'); if (!b) return;
      var main = [], extra = [];
      clean(txt).split('\n').forEach(function (l) {
        if (/^\s*(إضافي|اضافي)\s*:/.test(l)) extra.push(l.replace(/^\s*(إضافي|اضافي)\s*:\s*/, ''));
        else main.push(l.replace(/^\s*(EN|AR)\s*:\s*/, ''));
      });
      var text = main.join('\n').replace(/\n{3,}/g, '\n\n').trim();
      if (!text && !extra.length) { drop(); return; }
      b.textContent = text;
      if (extra.length) {
        var ex = document.createElement('div');
        ex.className = 'ask-extra';
        ex.innerHTML = '<b>إضافي</b>' + esc2(extra.join('\n'));
        box.appendChild(ex);
      }
    }
  }

  var CSS = '.ask-fab{position:fixed;inset-inline-start:14px;bottom:86px;z-index:60;display:flex;align-items:center;gap:7px;'
    + 'background:#23235B;color:#fff;border:3px solid #151515;border-radius:99px;padding:9px 15px;font:800 13px Tajawal,sans-serif;'
    + 'box-shadow:4px 4px 0 #151515;cursor:pointer}'
    + '.ask-fab b{font-size:15px;line-height:1}'
    + '.ask-fab.in-dock{position:static!important;inset:auto!important;bottom:auto!important;left:auto!important;right:auto!important;'
    + 'background:transparent!important;color:#9A95BC!important;border:0!important;box-shadow:none!important;padding:0!important;'
    + 'border-radius:0!important;font:inherit!important;flex:1 1 0!important;min-width:0!important;display:flex!important;'
    + 'flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:3px!important;'
    + 'min-height:48px!important;font-size:11px!important;font-weight:800!important;line-height:1.1!important;color:var(--v2-muted,#9A95BC)!important;padding:7px 2px!important;border-radius:16px!important}'
    + '.ask-fab.in-dock b{font-size:18px!important;line-height:1!important}'
    + '.ask-sheet{position:fixed;inset:0;z-index:300;display:none;background:rgba(21,21,21,.45)}'
    + '.ask-sheet.on{display:block}'
    + '.ask-panel{position:absolute;inset-inline:0;bottom:0;max-height:86vh;padding-bottom:78px;box-sizing:border-box;background:#FFFDF8;border-top:4px solid #151515;'
    + 'border-radius:20px 20px 0 0;display:flex;flex-direction:column;font-family:Tajawal,sans-serif}'
    + '.ask-h{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:2px dashed #E4DCCB}'
    + '.ask-h h3{margin:0;font:900 17px Tajawal,sans-serif;color:#151515}'
    + '.ask-h span{font-size:11.5px;color:#6B6558}'
    + '.ask-x{margin-inline-start:auto;border:2px solid #151515;background:#fff;border-radius:10px;width:30px;height:30px;font-weight:900;cursor:pointer}'
    + '.ask-b{overflow:auto;padding:12px 14px 18px;display:flex;flex-direction:column;gap:10px}'
    + '.ask-in{display:flex;gap:8px;padding:10px 12px;border-top:2px solid #E4DCCB;background:#FFF6E9}'
    + '.ask-in input{flex:1;border:2.5px solid #151515;border-radius:12px;padding:10px 12px;font:600 14px Tajawal,sans-serif;background:#fff}'
    + '.ask-in button{border:2.5px solid #151515;border-radius:12px;background:#D9553A;color:#fff;font:800 13px Tajawal,sans-serif;padding:0 14px;cursor:pointer;box-shadow:3px 3px 0 #151515}'
    + '.ask-card{background:#fff;border:2.5px solid #151515;border-radius:14px;padding:10px 12px;box-shadow:3px 3px 0 #151515}'
    + '.ask-src{display:flex;gap:6px;align-items:center;font:800 11.5px Tajawal,sans-serif;color:#6B6558;margin-bottom:6px;flex-wrap:wrap}'
    + '.ask-src i{font-style:normal;background:#FFF8D8;border:2px solid #151515;border-radius:8px;padding:1px 7px;color:#151515}'
    + '.ask-card p{margin:0 0 6px;font-size:14px;line-height:1.75;color:#151515}'
    + '.ask-card p.ar{color:#3A3730}'
    + '.ask-card a{display:inline-block;margin-top:2px;font:800 12.5px Tajawal,sans-serif;color:#23235B;text-decoration:underline}'
    + '.ask-q{font:800 14px Tajawal,sans-serif;color:#151515;margin:2px 0 4px}'
    + '.ask-none{background:#FFF8D8;border:2.5px dashed #151515;border-radius:14px;padding:12px;font:700 13.5px Tajawal,sans-serif;color:#151515}'
    + '.ask-chips{display:flex;gap:6px;flex-wrap:wrap;margin:2px 0 4px}'
    + '.ask-chip{border:2px solid #151515;background:#fff;border-radius:99px;padding:4px 10px;font:700 12px Tajawal,sans-serif;cursor:pointer}'
    + '.ask-sim{margin-top:2px;background:#EFF4FF;border:2.5px solid #151515;border-radius:14px;padding:10px 12px;box-shadow:3px 3px 0 #151515}'
    + '.ask-sim.muted{background:#FFF8D8;box-shadow:none;border-style:dashed}'
    + '.ask-sim-h{display:flex;gap:6px;align-items:center;font:800 11.5px Tajawal,sans-serif;color:#6B6558;margin-bottom:6px;flex-wrap:wrap}'
    + '.ask-sim-h b{background:#23235B;color:#fff;border:2px solid #151515;border-radius:8px;padding:1px 7px;font-size:11px}'
    + '.ask-sim-b{font:600 14px Tajawal,sans-serif;line-height:1.85;color:#151515;white-space:pre-wrap}'
    + '.ask-extra{margin-top:8px;background:#FFF8D8;border:2px dashed #151515;border-radius:10px;padding:8px 10px;font:600 13px Tajawal,sans-serif;line-height:1.7;white-space:pre-wrap}'
    + '.ask-extra b{display:inline-block;background:#D9553A;color:#fff;border-radius:6px;padding:0 6px;font-size:10.5px;margin-inline-end:6px}';

  function inject() {
    if (document.getElementById('askCss')) return;
    var st = document.createElement('style'); st.id = 'askCss'; st.textContent = CSS;
    document.head.appendChild(st);
  }

  function nextOf(e) {
    if (typeof e.i !== 'number' || !INDEX) return null;
    for (var k = 0; k < INDEX.length; k++) {
      var x = INDEX[k];
      if (x.fid === e.fid && x.i === e.i + 1) return x;
    }
    return null;
  }

  function cardHTML(r) {
    var e = r.e;
    var en = cut(e.en, 420), ar = cut(e.ar, 420);
    var extra = '';
    if (e.type === 'h') {
      var nx = nextOf(e);
      if (nx) extra = (nx.en ? '<p dir="ltr">' + esc2(cut(nx.en, 340)) + '</p>' : '')
        + (nx.ar ? '<p class="ar" dir="rtl">' + esc2(cut(nx.ar, 340)) + '</p>' : '');
    }
    var q = e.type === 'quiz' ? '<div class="ask-q">' + esc2(cut(e.en.split(' ?')[0], 140)) + '</div>' : '';
    return '<div class="ask-card">'
      + '<div class="ask-src"><i>' + esc2(e.tlabel) + '</i><b>' + esc2(e.sname) + '</b> · ' + esc2(e.title) + '</div>'
      + q
      + (en ? '<p dir="ltr">' + esc2(en) + '</p>' : '')
      + (ar ? '<p class="ar" dir="rtl">' + esc2(ar) + '</p>' : '')
      + extra
      + '<a href="lesson.html?subject=' + encodeURIComponent(e.subj) + '&id=' + encodeURIComponent(e.fid) + '">افتح الدرس كامل ←</a>'
      + '</div>';
  }

  var lessonsLoading = null;
  function ensureLessons() {
    var L = (typeof LESSONS !== 'undefined' && LESSONS) || {};
    if (Object.keys(L).length > 3) return Promise.resolve();
    if (lessonsLoading) return lessonsLoading;
    lessonsLoading = new Promise(function (res) {
      var s = document.createElement('script');
      s.src = 'data-lessons.js?v=3'; s.onload = res; s.onerror = res;
      document.head.appendChild(s);
    }).then(function () { IDX = null; INDEX = null; CACHE = {}; CACHE_KEYS = []; });
    return lessonsLoading;
  }

  function open() {
    inject();
    ensureLessons();
    if (!document.querySelector('.ask-sheet')) {
      var wrap = document.createElement('div');
      wrap.className = 'ask-sheet';
      wrap.innerHTML = '<div class="ask-panel">'
        + '<div class="ask-h"><h3>اسأل مسار</h3><span>إجابات من الشرح الموجود بس</span>'
        + '<button class="ask-x" aria-label="اقفل">✕</button></div>'
        + '<div class="ask-b" id="askBody">'
        + '<div class="ask-none">اكتب سؤالك بالعربي أو بالإنجليزي، وأنا أجبلك المقطع من الشرح نفسه مع اسم المادة والمحاضرة.</div>'
        + '<div class="ask-chips">'
        + '<button class="ask-chip">الفرق بين المسافة والإزاحة</button>'
        + '<button class="ask-chip">ايه هو ال nephron</button>'
        + '<button class="ask-chip">ميل الخط المستقيم</button>'
        + '<button class="ask-chip">شوهارت وديمنج</button>'
        + '</div></div>'
        + '<div class="ask-in"><input id="askInput" placeholder="اكتب سؤالك…" autocomplete="off"><button id="askGo">اسأل</button></div>'
        + '</div>';
      document.documentElement.appendChild(wrap);
      wrap.querySelector('.ask-x').onclick = function () { wrap.classList.remove('on'); };
      wrap.onclick = function (ev) { if (ev.target === wrap) wrap.classList.remove('on'); };
      var go = function (q) {
        var body = document.getElementById('askBody');
        var L = (typeof LESSONS !== 'undefined' && LESSONS) || {};
        if (Object.keys(L).length <= 3) {
          body.innerHTML = '<div class="ask-none">ثانية واحدة، بجهّز الشرح…</div>';
          ensureLessons().then(function () { go(q); });
          return;
        }
        var res = search(q, 3);
        if (!res.length) {
          body.innerHTML = '<div class="ask-none">مفيش في الشرح المكتوب على مسار حاجة عن «' + esc2(q) + '».<br>جرّب كلمة تانية أو صيغة إنجليزي.</div>';
          return;
        }
        body.innerHTML = '<div class="ask-none" style="background:#DFF6EE">لقيت ' + ard(res.length) + (res.length === 1 ? ' مقطع' : ' مقاطع') + ' في الشرح:</div>'
          + res.map(cardHTML).join('');
        simplify(q, res, body);
        simplify(q, res, body);
      };
      wrap.querySelector('#askGo').onclick = function () {
        var v = wrap.querySelector('#askInput').value.trim();
        if (v) go(v);
      };
      wrap.querySelector('#askInput').onkeydown = function (ev) { if (ev.key === 'Enter') wrap.querySelector('#askGo').click(); };
      if (window.MASAR_ASKIMG) window.MASAR_ASKIMG(wrap);
      else { var tries = 0; (function waitHook() { if (window.MASAR_ASKIMG) window.MASAR_ASKIMG(wrap); else if (tries++ < 40) setTimeout(waitHook, 150); })(); }
      wrap.querySelectorAll('.ask-chip').forEach(function (c) {
        c.onclick = function () { wrap.querySelector('#askInput').value = c.textContent; go(c.textContent); };
      });
    }
    document.querySelector('.ask-sheet').classList.add('on');
    setTimeout(function () { var i = document.getElementById('askInput'); if (i) i.focus(); }, 60);
  }

  // الزر «اسأل مسار» جوه البار السفلي — صفر تغطية للمحتوى
  function dockEl() {
    var list = ['#nh-dock', '.v2-dock', '#dock'];
    for (var i = 0; i < list.length; i++) {
      var e = document.querySelector(list[i]);
      if (e && getComputedStyle(e).display !== 'none') return e;
    }
    return null;
  }

  function placeInDock() {
    var b = document.querySelector('.ask-fab');
    var d = dockEl();
    if (!b || !d) return false;
    if (b.parentNode === d) return true;
    var sp = document.getElementById('askSpacer'); if (sp) sp.remove();
    b.classList.add('in-dock');
    d.appendChild(b);
    return true;
  }

  // البار السفلي بيتبني بعد الزر في كل الصفحات — نستناه وننقل الزر جواه
  function watchDock() {
    if (placeInDock()) return;
    var tries = 0;
    var iv = setInterval(function () { if (placeInDock() || ++tries > 40) clearInterval(iv); }, 200);
    if (window.MutationObserver) {
      var mo = new MutationObserver(function () { if (placeInDock()) mo.disconnect(); });
      mo.observe(document.documentElement, { childList: true, subtree: true });
      setTimeout(function () { mo.disconnect(); }, 12000);
    }
    window.addEventListener('load', function () { placeInDock(); });
  }

  function mount() {
    if (!document.getElementById('askImgScript')) {
      var ai = document.createElement('script');
      ai.id = 'askImgScript'; ai.src = 'ask-image.js?v=2';
      document.documentElement.appendChild(ai);
    }
    if (document.querySelector('.ask-fab')) { watchDock(); return; }
    inject();
    var b = document.createElement('button');
    b.className = 'ask-fab'; b.type = 'button';
    b.innerHTML = '<b aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14a3 3 0 0 1-3 3H8l-4 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3Z"/></svg></b> اسأل مسار';
    b.onclick = open;
    document.documentElement.appendChild(b);
    if (!placeInDock()) {
      if (!document.getElementById('askSpacer')) {
        var sp = document.createElement('div');
        sp.id = 'askSpacer';
        sp.setAttribute('aria-hidden', 'true');
        sp.style.cssText = 'height:58px;width:100%;pointer-events:none';
        (document.body || document.documentElement).appendChild(sp);
      }
      watchDock();
    }
  }

  window.MASAR_ASK = { search: search, open: open, build: function () { return build().entries; } };
  if (location.hash === '#ask') setTimeout(open, 600);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else setTimeout(mount, 400);
})();
