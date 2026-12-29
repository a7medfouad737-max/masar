/* مسار — المرحلة ٥: عشر أدوات مذاكرة */
(function () {
  const ymdLocal = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  'use strict';
  const KEY = 'masar.v1', P5K = 'masar.p5';
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const ar = n => String(n);
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const save = o => localStorage.setItem(KEY, JSON.stringify(o));
  const loadP5 = () => { try { return JSON.parse(localStorage.getItem(P5K) || '{}'); } catch (e) { return {}; } };
  const saveP5 = o => localStorage.setItem(P5K, JSON.stringify(o));
  const DAY = 86400000;
  const todayISO = () => ymdLocal(new Date());
  const dsince = ts => Math.floor((Date.now() - ts) / DAY);
  const subj = id => (window.SUBJECTS || []).find(s => s.id === id) || { name: id, color: '#23235B' };
  const filesOf = id => (window.FILES || []).filter(f => f.subject === id);
  const fileById = id => (window.FILES || []).find(f => f.id === id);
  const pctv = (a, b) => b ? Math.round(a / b * 100) : 0;
  const subjPct = (S, id) => { const fs = filesOf(id); return pctv(fs.filter(f => S.done && S.done[f.id]).length, fs.length); };
  const AR_DAYS = ['الأحد', 'الاتنين', 'التلاتا', 'الأربعا', 'الخميس', 'الجمعة', 'السبت'];
  const AR_SHORT = ['أحد', 'إتنين', 'تلات', 'أربع', 'خميس', 'جمعة', 'سبت'];
  const fmtDate = d => `${d.getDate()}/${d.getMonth() + 1}`;
  const cut = (t, n) => { const x = String(t || '').trim(); if (x.length <= n) return x; const p = x.slice(0, n); const sp = p.lastIndexOf(' '); return (sp > n * .6 ? p.slice(0, sp) : p).replace(/[\s,.;:—-]+$/, '') + '…'; };

  /* عدّاد الدروس المكتملة النهاردة — بيشتغل على كل الصفحات */
  (function dayCounter() {
    const S0 = load(), P = loadP5();
    const n = Object.keys(S0.done || {}).length, t = todayISO();
    if (!P.day || P.day.date !== t) P.day = { date: t, n: 0, base: n };
    if (typeof P.day.base !== 'number') P.day.base = n;
    if (n > P.day.base) P.day.n += n - P.day.base;
    P.day.base = n;
    saveP5(P);
  })();

  const TOOLS = [
    { id: 'errors', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg>', name: 'كويز من أخطائي', sub: 'الأسئلة اللي غلطت فيها بس' },
    { id: 'forgot', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>', name: 'نسيت؟', sub: 'دروس عدّى عليها ٣ أيام' },
    { id: 'plan', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/></svg>', name: 'جدول قبل الامتحان', sub: 'يوزّع اللي فاضل على الأيام' },
    { id: 'streak', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c3 4 6 6 6 10a6 6 0 0 1-12 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3 1-6 2-9z"/></svg>', name: 'سلسلة أيام وهدف', sub: 'سلسلتك وهدفك اليومي' },
    { id: 'map', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M12 7.5v4M12 11.5L7 16M12 11.5L17 16"/></svg>', name: 'خريطة ذهنية', sub: 'المحاضرة في فروع' },
    { id: 'summary', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6h14M5 12h14M5 18h9"/></svg>', name: 'ملخص في ٥ نقاط', sub: 'أهم ٥ حاجات في المحاضرة' },
    { id: 'glossary', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v18H6.5A2.5 2.5 0 0 0 4 18.5z"/><path d="M4 18.5V5.5"/></svg>', name: 'قاموس مصطلحات', sub: 'مصطلح ومعناه والنطق' },
    { id: 'analysis', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V10M12 20V4M19 20v-7"/></svg>', name: 'تحليل أخطائي', sub: 'أكتر ٣ أنواع غلط' },
    { id: 'focus', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>', name: 'وضع تركيز', sub: '٢٥ دقيقة شغل متواصل' },
    { id: 'sprint', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>', name: 'تحدّي ٦٠ ثانية', sub: '٣ أسئلة قبل ما تبدأ' }
  ];

  /* ---------- هيكل الصفحة ---------- */
  function paintHead() {
    $('#shead').innerHTML = `<div class="s5-head">
      <a class="s5-back" href="index.html">→ كل المواد</a>
      <div class="s5-kicker">أدوات مذاكرة</div>
      <h1>عشر أدوات تشتغل على بياناتك</h1>
      <p class="s5-sub">كل حاجة هنا بتتحسب من اللي إنت عملته على الموقع — مفيش أرقام مزوّقة. اللي ملهوش بيانات بيظهر «—».</p>
    </div>`;
    $('#stools').innerHTML = `<div class="s5-grid">${TOOLS.map(t => `
      <button class="s5-card" data-tool="${t.id}">
        <span class="s5-ico">${t.icon}</span>
        <span class="s5-nm">${t.name}</span>
        <span class="s5-sb">${t.sub}</span>
      </button>`).join('')}</div>`;
    $$('#stools .s5-card').forEach(b => b.onclick = () => open(b.dataset.tool));
  }

  function open(id) {
    const t = TOOLS.find(x => x.id === id);
    if (!t) return;
    $$('#stools .s5-card').forEach(b => b.classList.toggle('on', b.dataset.tool === id));
    const host = $('#spanel');
    host.innerHTML = `<div class="s5-panel"><div class="s5-ph"><h2>${t.icon} ${t.name}</h2><button class="s5-x" id="s5close">✕</button></div><div id="s5body"></div></div>`;
    $('#s5close').onclick = () => { host.innerHTML = ''; $$('#stools .s5-card').forEach(b => b.classList.remove('on')); history.replaceState(null, '', 'study.html'); };
    history.replaceState(null, '', 'study.html#' + id);
    const body = $('#s5body');
    ({ errors: tErrors, forgot: tForgot, plan: tPlan, streak: tStreak, map: tMap, summary: tSummary, glossary: tGlossary, analysis: tAnalysis, focus: tFocus, sprint: tSprint }[id] || (() => { }))(body);
    host.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- مشترك ---------- */
  function mistItems() {
    const S = load(), out = [], seen = {};
    Object.values(S.mist || {}).forEach(m => {
      const L = (window.LESSONS || {})[m.id];
      const q = L && (L.quiz || [])[m.qi];
      const k = m.id + '#' + m.qi;
      if (!q || seen[k]) return;
      seen[k] = 1;
      out.push({ id: m.id, qi: m.qi, q, ts: m.ts || 0 });
    });
    return out.sort((a, b) => b.ts - a.ts);
  }

  function runQuiz(host, items, opts) {
    opts = opts || {};
    let i = 0, score = 0, answered = false, stop = false;
    function paint() {
      if (stop) return;
      if (i >= items.length) return finish();
      const it = items[i], q = it.q;
      const LET = (window.MASAR_LETTERS ? window.MASAR_LETTERS(it.id) : 'ABCD');
      host.innerHTML = `<div class="s5-q">
        <div class="s5-qtop"><span>سؤال ${ar(i + 1)} من ${ar(items.length)}</span><span class="s5-score">صح ${ar(score)}</span>${opts.clock ? `<span class="s5-clock" id="s5clock">0:60</span>` : ''}</div>
        <div class="s5-qen"><bdi dir="ltr">${esc(q.q)}</bdi></div>
        ${q.qAr ? `<div class="s5-qar">${esc(q.qAr)}</div>` : ''}
        <div class="s5-opts" id="s5opts">${(q.opts || []).map((op, k) => `<button class="s5-opt" data-k="${k}">
          <b>${LET[k]}</b><span class="en"><bdi dir="ltr">${esc(op)}</bdi></span><span class="ar">${esc((q.optAr || [])[k] || '')}</span></button>`).join('')}</div>
        <div id="s5fb"></div></div>`;
      answered = false;
      $$('#s5opts .s5-opt').forEach(b => b.onclick = () => pick(+b.dataset.k));
    }
    function pick(k) {
      if (answered) return; answered = true;
      const it = items[i], q = it.q, ok = k === q.a;
      const LET = (window.MASAR_LETTERS ? window.MASAR_LETTERS(it.id) : 'ABCD');
      if (ok) score++;
      const S = load(); S.mist = S.mist || {};
      const mk = it.id + '#' + it.qi;
      if (!ok) {
        S.mist[mk] = { k: mk, id: it.id, qi: it.qi, ts: Date.now(), q: q.qAr || q.q,
          chose: (q.optAr && q.optAr[k]) || q.opts[k], correct: (q.optAr && q.optAr[q.a]) || q.opts[q.a] };
      } else if (S.mist[mk]) delete S.mist[mk];
      save(S);
      $$('#s5opts .s5-opt').forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('ok'); else if (j === k) b.classList.add('no'); });
      $('#s5fb').innerHTML = `<div class="s5-ex ${ok ? 'ok' : 'no'}"><b>${ok ? 'صح ✓' : 'الصح: ' + LET[q.a]}</b>
        ${q.ex ? `<div class="en"><bdi dir="ltr">${esc(q.ex)}</bdi></div>` : ''}
        ${q.exAr ? `<div class="ar">${esc(q.exAr)}</div>` : ''}</div>
        <button class="btn s5-next" id="s5next">${i + 1 < items.length ? 'التالي' : 'شوف النتيجة'}</button>`;
      $('#s5next').onclick = () => { i++; paint(); };
    }
    function finish() {
      stop = true;
      const p = items.length ? Math.round(score / items.length * 100) : 0;
      host.innerHTML = `<div class="s5-q s5-done">
        <div class="s5-big"><bdi dir="ltr">${ar(score)} / ${ar(items.length)}</bdi></div>
        <div class="s5-pct">${ar(p)}%</div>
        <div class="s5-note">${p >= 80 ? 'تمام، الأخطاء دي خلصت' : p >= 50 ? 'كويس — اللي غلطته رجع لدفتر الأخطاء' : 'راجع الدروس دي تاني وبعدها أعِد'}</div>
        <a class="btn ghost" href="mistakes.html" style="margin-top:14px">افتح دفتر الأخطاء</a>
      </div>`;
      if (opts.onDone) opts.onDone(score, items.length);
    }
    paint();
    return { stop: () => { stop = true; } };
  }

  /* ---------- ١) كويز من أخطائي ---------- */
  function tErrors(host) {
    const items = mistItems();
    if (!items.length) {
      host.innerHTML = `<div class="s5-empty">مفيش أسئلة غلطت فيها لحد دلوقتي.<br>أول ما تختبر نفسك في أي محاضرة، الأسئلة اللي تغلط فيها هتتجمّع هنا وتقدر تعيدها لوحدها.
        <div style="margin-top:14px"><a class="btn" href="index.html">روح لموادك</a></div></div>`;
      return;
    }
    host.innerHTML = `<div class="s5-row">
      <span class="s5-chip">${ar(items.length)} سؤال غلط</span>
      <button class="btn" id="s5start">ابدأ الكويز</button></div>
      <div class="s5-list">${items.slice(0, 6).map(it => `<div class="s5-li"><span class="s5-li-s">${esc(subj(fileById(it.id) ? fileById(it.id).subject : '').name)}</span><span class="s5-li-q">${esc(it.q.qAr || it.q.q)}</span></div>`).join('')}</div>
      <div id="s5quiz"></div>`;
    $('#s5start').onclick = () => { $('#s5start').disabled = true; runQuiz($('#s5quiz'), items.slice(0, 30)); };
  }

  /* ---------- ٢) نسيت؟ ---------- */
  function tForgot(host) {
    const S = load();
    const list = (window.FILES || []).filter(f => S.opened && S.opened[f.id] && !(S.done && S.done[f.id]))
      .map(f => ({ f, d: dsince(S.opened[f.id]) }))
      .filter(x => x.d >= 3).sort((a, b) => b.d - a.d);
    if (!list.length) {
      host.innerHTML = `<div class="s5-empty">مفيش دروس عدّى عليها ٣ أيام من غير ما تخلصها. تمام.</div>`;
      return;
    }
    host.innerHTML = `<p class="s5-p">فتحت الدروس دي وسبتها من أكتر من ٣ أيام:</p>
      <div class="s5-list">${list.map(({ f, d }) => `<a class="s5-li s5-link" href="lesson.html?subject=${f.subject}&id=${f.id}">
        <span class="s5-li-s" style="--c:${subj(f.subject).color}">${esc(subj(f.subject).name)}</span>
        <span class="s5-li-q">${esc(f.title)}</span>
        <span class="s5-li-d">فات ${ar(d)} يوم</span></a>`).join('')}</div>`;
  }

  /* ---------- ٣) جدول قبل الامتحان ---------- */
  function tPlan(host) {
    const P = loadP5(), S = load();
    const d = P.exam || '';
    host.innerHTML = `<p class="s5-p">حدّد يوم الامتحان، والموقع يوزّع الدروس اللي لسه ما خلصتهاش على الأيام الباقية — المواد الأضعف بتاخد وقت أكتر.</p>
      <div class="s5-form"><label>يوم الامتحان <input type="date" id="s5exam" value="${esc(d)}"></label>
      <button class="btn" id="s5plan">اعمل الجدول</button></div>
      <div id="s5planout"></div>`;
    const out = $('#s5planout');
    const draw = () => {
      const P2 = loadP5();
      if (!P2.plan) { out.innerHTML = ''; return; }
      const left = P2.plan.days.filter(x => x.items.length).length;
      out.innerHTML = left ? `<div class="s5-row"><span class="s5-chip">${ar(P2.plan.days.length)} يوم</span><span class="s5-chip">${ar(P2.plan.total)} درس فاضل</span></div>
        ${P2.plan.days.map((day, i) => `<div class="s5-day${i === 0 ? ' now' : ''}">
          <div class="s5-dh"><b>${day.label}</b><span>${day.date}</span></div>
          ${day.items.length ? day.items.map(it => `<a class="s5-di" href="lesson.html?subject=${it.subject}&id=${it.id}">
            <span class="s5-di-t">${esc(it.title)}</span><span class="s5-di-s" style="--c:${subj(it.subject).color}">${esc(subj(it.subject).name)}</span></a>`).join('') : '<div class="s5-rest">يوم راحة</div>'}
        </div>`).join('')}` : `<div class="s5-empty">خلصت كل الدروس قبل الامتحان 👌</div>`;
    };
    const gen = () => {
      const v = $('#s5exam').value;
      if (!v) return;
      const P3 = loadP5(); P3.exam = v;
      const S2 = load();
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const exam = new Date(v + 'T00:00:00');
      let days = Math.round((exam - today) / DAY);
      if (days < 1) { P3.plan = null; saveP5(P3); out.innerHTML = `<div class="s5-empty">التاريخ ده عدّى أو هو النهاردة — اختار يوم جاي.</div>`; return; }
      days = Math.min(days, 30);
      const rem = (window.FILES || []).filter(f => !(S2.done && S2.done[f.id]))
        .map(f => ({ id: f.id, subject: f.subject, title: f.title, w: 100 - subjPct(S2, f.subject) }))
        .sort((a, b) => b.w - a.w);
      const perDay = Math.max(1, Math.ceil(rem.length / days));
      const outDays = [];
      for (let i = 0; i < days; i++) {
        const dt = new Date(today.getTime() + i * DAY);
        outDays.push({ label: AR_DAYS[dt.getDay()] + (i === 0 ? ' (النهاردة)' : ''), date: fmtDate(dt), items: rem.slice(i * perDay, (i + 1) * perDay) });
      }
      P3.plan = { exam: v, days: outDays, total: rem.length };
      saveP5(P3); draw();
    };
    $('#s5plan').onclick = gen;
    draw();
    if (loadP5().exam && !(loadP5().plan)) gen();
  }

  /* ---------- ٤) سلسلة أيام وهدف ---------- */
  function tStreak(host) {
    const S = load(), P = loadP5();
    const visits = (S.visits || []).slice().sort();
    let run = 0; const d = new Date(todayISO());
    for (; ;) { const k = ymdLocal(d); if (visits.includes(k)) { run++; d.setDate(d.getDate() - 1); } else break; }
    let best = 0, cur = 0, prev = null;
    visits.forEach(v => { const t = new Date(v + 'T00:00:00').getTime(); cur = (prev && (t - prev) === DAY) ? cur + 1 : 1; best = Math.max(best, cur); prev = t; });
    const goal = P.goal || 3;
    const todayN = (P.day && P.day.date === todayISO()) ? P.day.n : 0;
    const goalPct = pctv(Math.min(todayN, goal), goal);
    const week = [];
    for (let i = 6; i >= 0; i--) { const dt = new Date(Date.now() - i * DAY); const k = ymdLocal(dt); week.push({ k, label: AR_SHORT[dt.getDay()], on: visits.includes(k) }); }
    host.innerHTML = `<div class="s5-row">
        <div class="s5-stat"><b>${run ? ar(run) : '—'}</b><span>سلسلة أيام</span></div>
        <div class="s5-stat"><b>${best ? ar(best) : '—'}</b><span>أطول سلسلة</span></div>
        <div class="s5-stat"><b>${ar(todayN)}</b><span>خلصت النهاردة</span></div>
      </div>
      <div class="s5-goal"><div class="s5-gh">هدف النهاردة: ${ar(todayN)} من ${ar(goal)} دروس</div>
        <div class="s5-bar"><i style="width:${goalPct}%"></i></div>
        <div class="s5-form"><label>الهدف اليومي <input type="number" id="s5goal" min="1" max="10" value="${goal}"></label><button class="btn ghost" id="s5gsave">حفظ</button></div>
      </div>
      <div class="s5-week">${week.map(w => `<div class="s5-wd${w.on ? ' on' : ''}"><span>${w.label}</span><b>${w.on ? '✓' : '·'}</b></div>`).join('')}</div>
      <p class="s5-hint">السلسلة بتتحسب من أيام فتحك للموقع. «خلصت النهاردة» بتتحسب من الدروس اللي علّمتها خلصت النهاردة.</p>`;
    $('#s5gsave').onclick = () => { const P2 = loadP5(); P2.goal = Math.max(1, Math.min(10, +$('#s5goal').value || 3)); saveP5(P2); tStreak(host); };
  }

  /* ---------- ٥) خريطة ذهنية ---------- */
  function tMap(host) {
    const S = load();
    const opts = (window.FILES || []).map(f => `<option value="${f.id}"${f.id === (S.opened && Object.keys(S.opened).sort((a, b) => S.opened[b] - S.opened[a])[0]) ? ' selected' : ''}>${esc(subj(f.subject).name)} — ${esc(f.title)}</option>`).join('');
    host.innerHTML = `<div class="s5-form"><label>المحاضرة <select id="s5mapf">${opts}</select></label></div><div id="s5mapout"></div>`;
    const draw = () => {
      const id = $('#s5mapf').value;
      const L = (window.LESSONS || {})[id] || {};
      const blocks = L.blocks || [];
      const heads = [];
      blocks.forEach((b, i) => { if (b.t === 'h') heads.push({ i, en: b.en, ar: b.ar }); });
      if (!heads.length) { $('#s5mapout').innerHTML = `<div class="s5-empty">المحاضرة دي مش مقسّمة بعناوين، فمفيش فروع نعملها.</div>`; return; }
      const lead = (blocks.find(b => b.t === 'lead') || {});
      const branches = heads.map((h, n) => {
        let end = blocks.length;
        for (let j = h.i + 1; j < blocks.length; j++) { if (blocks[j].t === 'h') { end = j; break; } }
        const after = blocks.slice(h.i + 1, end).find(b => b.t === 'text' || b.t === 'defs' || b.t === 'steps');
        let hint = '';
        if (after && after.t === 'text') hint = after.en || '';
        if (after && after.t === 'defs' && after.items && after.items[0]) hint = after.items[0][0] + ' — ' + (after.items[0][2] || '');
        if (after && after.t === 'steps' && after.items && after.items[0]) hint = after.items[0][0];
        return `<div class="s5-br"><span class="s5-bn">${ar(n + 1)}</span>
          <div class="s5-bb"><b><bdi dir="ltr">${esc(h.en || '')}</bdi></b>${h.ar ? `<i>${esc(h.ar)}</i>` : ''}
          ${hint ? `<span class="s5-bh"><bdi dir="ltr">${esc(cut(hint, 88))}</bdi></span>` : ''}</div></div>`;
      }).join('');
      $('#s5mapout').innerHTML = `<div class="s5-mm">
        <div class="s5-mroot"><b>${esc(L.titleAr || '')}</b>${lead.en ? `<span><bdi dir="ltr">${esc(cut(lead.en, 110))}</bdi></span>` : ''}</div>
        <div class="s5-branches">${branches}</div>
        <a class="btn ghost" href="lesson.html?id=${id}&subject=${fileById(id) ? fileById(id).subject : ''}">افتح المحاضرة</a>
      </div>`;
    };
    $('#s5mapf').onchange = draw; draw();
  }

  /* ---------- ٦) ملخص في ٥ نقاط ---------- */
  function tSummary(host) {
    const S = load();
    const opts = (window.FILES || []).map(f => `<option value="${f.id}">${esc(subj(f.subject).name)} — ${esc(f.title)}</option>`).join('');
    host.innerHTML = `<div class="s5-form"><label>المحاضرة <select id="s5sumf">${opts}</select></label></div><div id="s5sumout"></div>`;
    const draw = () => {
      const id = $('#s5sumf').value, L = (window.LESSONS || {})[id] || {}, blocks = L.blocks || [];
      const pts = [];
      const lead = blocks.find(b => b.t === 'lead');
      if (lead && (lead.ar || lead.en)) pts.push({ k: 'الفكرة الأساسية', en: lead.en, ar: lead.ar });
      blocks.filter(b => b.t === 'h').forEach(h => {
        if (pts.length >= 5) return;
        pts.push({ k: h.ar || h.en, en: h.en, ar: '' });
      });
      if (pts.length < 5) blocks.filter(b => b.t === 'warn').forEach(w => { if (pts.length < 5) pts.push({ k: 'خد بالك', en: Array.isArray(w.items) ? String(w.items[0]) : (w.en || ''), ar: Array.isArray(w.items) ? String(w.items[1] || '') : (w.ar || '') }); });
      if (!pts.length) { $('#s5sumout').innerHTML = `<div class="s5-empty">المحاضرة دي مفيهاش محتوى أقدر ألخّصه.</div>`; return; }
      const txt = pts.map((p, i) => `${i + 1}) ${p.k}${p.en ? ' — ' + p.en : ''}`).join('\n');
      $('#s5sumout').innerHTML = `<ol class="s5-sum">${pts.slice(0, 5).map(p => `<li><b>${esc(p.k)}</b>${p.en ? `<span class="en"><bdi dir="ltr">${esc(cut(p.en, 180))}</bdi></span>` : ''}${p.ar ? `<span class="ar">${esc(cut(p.ar, 180))}</span>` : ''}</li>`).join('')}</ol>
        <div class="s5-row"><button class="btn ghost" id="s5copy">انسخ الملخص</button><a class="btn ghost" href="lesson.html?id=${id}&subject=${fileById(id) ? fileById(id).subject : ''}">افتح المحاضرة</a></div>`;
      $('#s5copy').onclick = () => { navigator.clipboard && navigator.clipboard.writeText(txt).then(() => { $('#s5copy').textContent = 'اتنسخ ✓'; }).catch(() => { }); };
    };
    $('#s5sumf').onchange = draw; draw();
  }

  /* ---------- ٧) قاموس مصطلحات ---------- */
  function tGlossary(host) {
    const rows = [];
    Object.keys(window.LESSONS || {}).forEach(id => {
      const f = fileById(id); if (!f) return;
      ((window.LESSONS[id] || {}).blocks || []).forEach(b => {
        if (b.t === 'defs' && b.items) b.items.forEach(it => rows.push({ term: it[0], ar: it[1], def: it[2] || '', defAr: it[3] || '', subject: f.subject, id }));
      });
    });
    const subs = [{ id: '', name: 'كل المواد' }].concat((window.SUBJECTS || []).filter(s => rows.some(r => r.subject === s.id)));
    host.innerHTML = `<div class="s5-form"><label>المادة <select id="s5gsub">${subs.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></label>
      <label>دوّر <input type="search" id="s5gq" placeholder="مصطلح…"></label></div>
      <div class="s5-row"><span class="s5-chip" id="s5gcount"></span></div>
      <div class="s5-gloss" id="s5glist"></div>`;
    const draw = () => {
      const s = $('#s5gsub').value, q = $('#s5gq').value.trim().toLowerCase();
      const list = rows.filter(r => (!s || r.subject === s) && (!q || (r.term + ' ' + r.ar + ' ' + r.def + ' ' + r.defAr).toLowerCase().includes(q))).slice(0, 120);
      $('#s5gcount').textContent = list.length ? ar(list.length) + ' مصطلح' : '—';
      $('#s5glist').innerHTML = list.length ? list.map((r, i) => `<div class="s5-gi">
        <div class="s5-gt"><b><bdi dir="ltr">${esc(r.term)}</bdi></b>${r.ar ? `<i>${esc(r.ar)}</i>` : ''}
        <button class="s5-spk" data-i="${i}" title="انطق المصطلح">نطق</button></div>
        ${r.def ? `<div class="en"><bdi dir="ltr">${esc(r.def)}</bdi></div>` : ''}
        ${r.defAr ? `<div class="ar">${esc(r.defAr)}</div>` : ''}
        <a class="s5-gl" href="lesson.html?id=${r.id}&subject=${r.subject}">من المحاضرة →</a></div>`).join('')
        : `<div class="s5-empty">مفيش مصطلحات مطابقة.</div>`;
      $$('#s5glist .s5-spk').forEach(b => b.onclick = () => {
        const r = list[+b.dataset.i];
        if (!r || !window.speechSynthesis) return;
        const u = new SpeechSynthesisUtterance(r.term); u.lang = 'en-US'; u.rate = .9;
        speechSynthesis.cancel(); speechSynthesis.speak(u);
      });
    };
    $('#s5gsub').onchange = draw; $('#s5gq').oninput = draw; draw();
  }

  /* ---------- ٨) تحليل أخطائي ---------- */
  function tAnalysis(host) {
    const items = mistItems();
    if (!items.length) { host.innerHTML = `<div class="s5-empty">مفيش أخطاء مسجّلة لحد دلوقتي — اعمل كويز الأول.</div>`; return; }
    const bySub = {}, byLes = {}, byType = { 'أرقام ونسب': 0, 'مقارنات': 0, 'تعريفات وتسمية': 0, 'تفاصيل': 0 };
    items.forEach(it => {
      const f = fileById(it.id) || {};
      bySub[f.subject] = (bySub[f.subject] || 0) + 1;
      byLes[it.id] = (byLes[it.id] || 0) + 1;
      const t = String(it.q.q || '') + ' ' + String(it.q.qAr || '');
      if (/\d|%/.test(t)) byType['أرقام ونسب']++;
      else if (/vs|versus|difference|compared|أكتر|أقل|الفرق/i.test(t)) byType['مقارنات']++;
      else if (/which|what is|is called|بتسمى|إيه هو|أي جزء/i.test(t)) byType['تعريفات وتسمية']++;
      else byType['تفاصيل']++;
    });
    const top = Object.entries(byType).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const maxT = top[0] ? top[0][1] : 1;
    const subs = Object.entries(bySub).sort((a, b) => b[1] - a[1]);
    const maxS = subs[0] ? subs[0][1] : 1;
    const les = Object.entries(byLes).sort((a, b) => b[1] - a[1]).slice(0, 5);
    host.innerHTML = `<div class="s5-row"><span class="s5-chip">${ar(items.length)} سؤال غلط</span><span class="s5-chip">تصنيف تقريبي حسب صيغة السؤال</span></div>
      <h3 class="s5-h3">أكتر ٣ أنواع غلط</h3>
      ${top.map(([k, v]) => `<div class="s5-an"><div class="s5-anh"><b>${esc(k)}</b><span>${ar(v)}</span></div><div class="s5-bar"><i style="width:${Math.round(v / maxT * 100)}%"></i></div></div>`).join('')}
      <h3 class="s5-h3">المواد اللي بتغلط فيها</h3>
      ${subs.map(([k, v]) => `<div class="s5-an"><div class="s5-anh"><b>${esc(subj(k).name)}</b><span>${ar(v)}</span></div><div class="s5-bar" style="--c:${subj(k).color}"><i style="width:${Math.round(v / maxS * 100)}%"></i></div></div>`).join('')}
      <h3 class="s5-h3">أكتر الدروس</h3>
      <div class="s5-list">${les.map(([id, v]) => { const f = fileById(id) || { title: id, subject: '' }; return `<a class="s5-li s5-link" href="lesson.html?id=${id}&subject=${f.subject}"><span class="s5-li-s">${esc(subj(f.subject).name)}</span><span class="s5-li-q">${esc(f.title)}</span><span class="s5-li-d">${ar(v)} غلط</span></a>`; }).join('')}</div>
      <div class="s5-row" style="margin-top:14px"><button class="btn" id="s5redo">اختبرني فيهم تاني</button></div>
      <div id="s5aq"></div>`;
    $('#s5redo').onclick = () => { $('#s5redo').disabled = true; runQuiz($('#s5aq'), items.slice(0, 30)); };
  }

  /* ---------- ٩) وضع تركيز ---------- */
  function tFocus(host) {
    const P = loadP5();
    const work = P.fwork || 25, rest = P.frest || 5;
    host.innerHTML = `<div class="s5-focus" id="s5focus">
      <div class="s5-fmode" id="s5fmode">شغل</div>
      <div class="s5-fclock" id="s5fclock">${ar(work)}:00</div>
      <div class="s5-frow"><button class="btn" id="s5fstart">ابدأ</button><button class="btn ghost" id="s5freset">صفّر</button><button class="btn ghost" id="s5ffs">شاشة كاملة</button></div>
      <div class="s5-fhint">٢٥ دقيقة شغل · ٥ راحة. الشاشة الكاملة بتخفي القائمة والدوك.</div>
      <div class="s5-fdone" id="s5fdone"></div>
    </div>`;
    let left = work * 60, mode = 'work', tick = null, cycles = P.fcycles || 0;
    const clock = $('#s5fclock'), modeEl = $('#s5fmode');
    const draw = () => { clock.textContent = `${ar(Math.floor(left / 60))}:${String(left % 60).padStart(2, '0')}`; modeEl.textContent = mode === 'work' ? 'شغل' : 'راحة'; };
    const stop = () => { clearInterval(tick); tick = null; $('#s5fstart').textContent = 'ابدأ'; };
    const start = () => {
      if (tick) { stop(); return; }
      $('#s5fstart').textContent = 'وقّف';
      tick = setInterval(() => {
        left--;
        if (left <= 0) {
          if (mode === 'work') { cycles++; const P2 = loadP5(); P2.fcycles = cycles; saveP5(P2); mode = 'rest'; left = rest * 60; }
          else { mode = 'work'; left = work * 60; }
          $('#s5fdone').innerHTML = `<div class="s5-chip">خلصت ${ar(cycles)} جولة شغل</div>`;
          if (navigator.vibrate) navigator.vibrate(300);
        }
        draw();
      }, 1000);
    };
    $('#s5fstart').onclick = start;
    $('#s5freset').onclick = () => { stop(); mode = 'work'; left = work * 60; draw(); };
    $('#s5ffs').onclick = () => {
      const el = $('#s5focus');
      if (!document.fullscreenElement) { (el.requestFullscreen ? el.requestFullscreen() : Promise.reject()).catch(() => { document.documentElement.classList.add('s5-zen'); }); }
      else document.exitFullscreen().catch(() => { });
    };
    document.addEventListener('fullscreenchange', () => document.documentElement.classList.toggle('s5-zen', !!document.fullscreenElement));
    draw();
  }

  /* ---------- ١٠) تحدّي ٦٠ ثانية ---------- */
  function tSprint(host) {
    const subs = [{ id: '', name: 'عشوائي' }].concat((window.SUBJECTS || []).filter(s => (window.FILES || []).some(f => f.subject === s.id)));
    host.innerHTML = `<p class="s5-p">٣ أسئلة أو أكتر في ٦٠ ثانية — قبل ما تبدأ مذاكرة. عشان تسخّن.</p>
      <div class="s5-form"><label>المادة <select id="s5ssub">${subs.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></label>
      <button class="btn" id="s5sgo">يلا</button></div><div id="s5sq"></div>`;
    $('#s5sgo').onclick = () => {
      const s = $('#s5ssub').value;
      const pool = [];
      (window.FILES || []).forEach(f => {
        if (s && f.subject !== s) return;
        ((window.LESSONS || {})[f.id] || { quiz: [] }).quiz && ((window.LESSONS[f.id] || {}).quiz || []).forEach((q, i) => pool.push({ id: f.id, qi: i, q }));
      });
      if (!pool.length) { $('#s5sq').innerHTML = `<div class="s5-empty">مفيش أسئلة في المادة دي.</div>`; return; }
      const items = pool.sort(() => Math.random() - .5).slice(0, 40);
      let left = 60, clock = null;
      const host2 = $('#s5sq');
      $('#s5sgo').disabled = true;
      const run = runQuiz(host2, items, { clock: true });
      const el = () => document.getElementById('s5clock');
      clock = setInterval(() => {
        left--;
        const e = el(); if (e) e.textContent = `0:${String(Math.max(0, left)).padStart(2, '0')}`;
        if (left <= 0) { clearInterval(clock); run.stop(); host2.innerHTML = `<div class="s5-q s5-done"><div class="s5-big">الوقت خلص ⏱</div><div class="s5-note">الأسئلة اللي غلطت فيها اتسجلت في دفتر الأخطاء.</div><div style="margin-top:14px"><a class="btn" href="study.html#errors">كويز من أخطائي</a></div></div>`; }
      }, 1000);
    };
  }

  /* ---------- تشغيل ---------- */
  if (document.body.dataset.page !== 'study') return;
  paintHead();
  const h = (location.hash || '').replace('#', '');
  if (h && TOOLS.some(t => t.id === h)) open(h);
})();
