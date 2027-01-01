/* مسار — المرحلة ٦: عشر حاجات على الموقع */
(function () {
  const ymdLocal = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  'use strict';
  const KEY = 'masar.v1', P5K = 'masar.p5', P6K = 'masar.p6';
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const ar = n => String(n);
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const page = document.body.dataset.page;
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const save = o => localStorage.setItem(KEY, JSON.stringify(o));
  const loadP5 = () => { try { return JSON.parse(localStorage.getItem(P5K) || '{}'); } catch (e) { return {}; } };
  const saveP5 = o => localStorage.setItem(P5K, JSON.stringify(o));
  const loadP6 = () => { try { return JSON.parse(localStorage.getItem(P6K) || '{}'); } catch (e) { return {}; } };
  const saveP6 = o => localStorage.setItem(P6K, JSON.stringify(o));
  const DAY = 86400000;
  const todayISO = () => ymdLocal(new Date());
  const subj = id => (window.SUBJECTS || []).find(s => s.id === id) || { name: '—', color: '#23235B' };
  const filesOf = id => (window.FILES || []).filter(f => f.subject === id);
  const fileById = id => (window.FILES || []).find(f => f.id === id);
  const IC = {
    book: '<path d="M4 5.5A2 2 0 0 1 6 3.5h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 19.5V5.5"/>',
    hash: '<path d="M9 4 7 20M17 4l-2 16M4 9h16M3 15h16"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3"/><path d="M12 13v4M9 20h6"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
    flame: '<path d="M12 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 2 1.5 2.5 2 2 .5-2 1-5 1-7z"/>',
    pen: '<path d="M4 20h4L20 8l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    check: '<circle cx="12" cy="12" r="8"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3 11v2h6v-2a6 6 0 0 0-3-11z"/>',
    folder: '<path d="M3 7h6l2 2h10v10H3z"/>',
    stack: '<path d="M4 8l8-4 8 4-8 4z"/><path d="M4 13l8 4 8-4M4 17l8 4 8-4"/>'
  };
  const ic = k => '<svg viewBox="0 0 24 24" aria-hidden="true">' + (IC[k] || '') + '</svg>';

  const pctv = (a, b) => b ? Math.round(a / b * 100) : 0;
  const AR_DAYS = ['الأحد', 'الاتنين', 'التلاتا', 'الأربعا', 'الخميس', 'الجمعة', 'السبت'];

  function toast(msg) {
    /* شريط في تدفق الصفحة تحت الهيدر — مش عايم فوق المحتوى، وبيتقفل */
    const d = document.createElement('div');
    d.className = 's6-toast in-flow';
    const t = document.createElement('span'); t.textContent = msg;
    const x = document.createElement('button');
    x.type = 'button'; x.className = 's6-toast-x'; x.setAttribute('aria-label', 'إغلاق'); x.textContent = '×';
    x.onclick = function () { d.remove(); };
    d.appendChild(t); d.appendChild(x);
    const host = document.querySelector('.v2-main, main, .wrap') || document.body;
    host.insertBefore(d, host.firstChild);
    setTimeout(function () { if (d.parentNode) d.remove(); }, 7000);
  }

  /* ---------- ١٤) لون المادة في كل الصفحات ---------- */
  function accent() {
    const q = new URLSearchParams(location.search);
    let sid = q.get('subject');
    const id = q.get('id');
    if (!sid && id) { const f = fileById(id); if (f) sid = f.subject; }
    if (!sid) return;
    const s = (window.SUBJECTS || []).find(x => x.id === sid);
    if (!s) return;
    document.documentElement.style.setProperty('--acc', s.color);
    document.body.classList.add('s6-acc');
  }

  /* ---------- ١١) بحث صوتي ---------- */
  function voiceSearch() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    $$('input[type=search]').forEach(inp => {
      if (inp.dataset.s6mic) return;
      inp.dataset.s6mic = '1';
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 's6-mic'; btn.title = 'بحث بالصوت'; btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/></svg>';
      inp.insertAdjacentElement('afterend', btn);
      btn.onclick = () => {
        if (!SR) { toast('المتصفح ده مش بيدعم البحث بالصوت.'); return; }
        try {
          const r = new SR(); r.lang = 'ar-EG'; r.interimResults = false; r.maxAlternatives = 1;
          btn.classList.add('on');
          r.onresult = e => { const t = e.results[0][0].transcript; inp.value = t; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.focus(); };
          r.onerror = () => { btn.classList.remove('on'); };
          r.onend = () => { btn.classList.remove('on'); };
          r.start();
        } catch (e) { btn.classList.remove('on'); }
      };
    });
  }

  /* ---------- ١٨) إشعار لما ينزل درس جديد ---------- */
  function newLessonNotice() {
    const ids = (window.FILES || []).map(f => f.id).sort().join(',');
    let h = 0; for (let i = 0; i < ids.length; i++) h = (h * 31 + ids.charCodeAt(i)) | 0;
    const P = loadP6();
    if (P.seenHash === undefined) { P.seenHash = h; saveP6(P); return; }
    if (P.seenHash !== h) {
      P.seenHash = h; saveP6(P);
      if ('Notification' in window && Notification.permission === 'granted') {
        try { new Notification('مسار', { body: 'نزل درس جديد على الموقع', icon: 'icon-192.png' }); } catch (e) { }
      }
      toast('نزل درس جديد على الموقع');
    }
  }
  function askNotify(host) {
    const st = ('Notification' in window) ? Notification.permission : 'unsupported';
    const label = st === 'granted' ? 'الإشعارات مفعّلة ✓' : st === 'denied' ? 'الإشعارات مرفوضة من المتصفح' : st === 'unsupported' ? 'المتصفح مش بيدعم الإشعارات' : 'فعّل إشعار الدروس الجديدة';
    const b = document.createElement('button');
    b.className = 'btn ghost'; b.textContent = label;
    if (st === 'default') b.onclick = async () => {
      const p = await Notification.requestPermission();
      b.textContent = p === 'granted' ? 'الإشعارات مفعّلة ✓' : 'الإشعارات مرفوضة من المتصفح';
    };
    if (st !== 'default') b.disabled = true;
    host.appendChild(b);
  }

  /* ---------- ١٧) اطبع / حمّل PDF ---------- */
  function printPdf() {
    if (page !== 'lesson') return;
    const b = document.getElementById('printBtn');
    if (b) b.textContent = 'اطبع أو حمّل PDF';
  }

  /* ---------- ٢٠ + ١٢) الفهرس الكامل ---------- */
  function catalog() {
    const host = $('#cbody'); if (!host) return;
    const q = new URLSearchParams(location.search);
    const sid = q.get('subject') || '';
    const missing = q.get('missing') === '1';
    const S = load();
    const parts = { lectures: 'محاضرات', sections: 'سكاشن', questions: 'أسئلة' };
    const rows = (window.FILES || []).filter(f => (!sid || f.subject === sid) && (!missing || !(S.opened && S.opened[f.id])));
    $('#chead').innerHTML = `<div class="s5-head">
      <a class="s5-back" href="index.html">→ كل المواد</a>
      <div class="s5-kicker">فهرس كامل</div>
      <h1>${missing ? 'إيه اللي ناقصني' : 'كل اللي على الموقع'}</h1>
      <p class="s5-sub">${missing ? 'الدروس اللي لسه مفتحتهاش ولا مرة.' : 'كل مادة وكل ملف — بالحالة وعدد السلايدات والأسئلة.'}</p></div>
      <div class="s5-form"><label>المادة <select id="csub"><option value="">كل المواد</option>${(window.SUBJECTS || []).filter(s => filesOf(s.id).length).map(s => `<option value="${s.id}"${s.id === sid ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}</select></label>
      <button class="btn ghost" id="cmiss">${missing ? 'اعرض الكل' : 'الناقصني بس'}</button></div>`;
    const byPart = {};
    rows.forEach(f => { (byPart[f.part] = byPart[f.part] || []).push(f); });
    host.innerHTML = rows.length ? Object.keys(parts).filter(p => byPart[p]).map(p => `
      <h3 class="s5-h3">${parts[p]} <span class="s5-chip">${ar(byPart[p].length)}</span></h3>
      <div class="s5-list">${byPart[p].map(f => {
        const L = (window.LESSONS || {})[f.id] || {};
        const st = (S.done && S.done[f.id]) ? 'خلصتها' : (S.opened && S.opened[f.id]) ? 'فتحتها' : 'لسه';
        return `<a class="s5-li s5-link" href="lesson.html?subject=${f.subject}&id=${f.id}">
          <span class="s5-li-s" style="--c:${subj(f.subject).color}">${esc(subj(f.subject).name)}</span>
          <span class="s5-li-q">${esc(f.title)}</span>
          <span class="s5-li-d">${f.slides != null ? ar(f.slides) + ' سلايد · ' : ''}${ar(((L.quiz) || []).length)} سؤال · ${st}</span></a>`;
      }).join('')}</div>`).join('') : `<div class="s5-empty">${missing ? 'مفيش حاجة ناقصة — فتحت كل الدروس' : 'مفيش ملفات هنا.'}</div>`;
    $('#csub').onchange = e => { location.href = `catalog.html?${missing ? 'missing=1&' : ''}subject=${e.target.value}`; };
    $('#cmiss').onclick = () => { location.href = missing ? `catalog.html?subject=${sid}` : `catalog.html?missing=1&subject=${sid}`; };
  }

  /* ---------- ١٣ + ١٥) صورة التقدم والشارات ---------- */
  /* التقدّم بالمحاضرات بس — نفس الرقم اللي في الرئيسية وصفحة المادة والرسم البياني */
  function LEC() { return (window.FILES || []).filter(f => f.part === 'lectures'); }
  function LECN() { return LEC().length; }
  function lecDone(S) { return LEC().filter(f => S && S.done && S.done[f.id]).length; }

  function badgeList(S) {
    const done = lecDone(S);
    const anySubj = (window.SUBJECTS || []).some(s => { const fs = filesOf(s.id); return fs.length && fs.every(f => S.done && S.done[f.id]); });
    const perfect = Object.keys(S.quiz || {}).some(k => (S.quiz[k].best || 0) >= 100);
    const visits = (S.visits || []).slice().sort();
    let run = 0; const d = new Date(todayISO());
    for (; ;) { const k = ymdLocal(d); if (visits.includes(k)) { run++; d.setDate(d.getDate() - 1); } else break; }
    const mist = Object.keys(S.mist || {}).length;
    const notes = Object.keys(S.notes || {}).length;
    return [
      { icon: ic('book'), name: 'أول درس خلصته', got: done >= 1, now: done, need: 1 },
      { icon: ic('hash'), name: '10 دروس خلصتها', got: done >= 10, now: done, need: 10 },
      { icon: ic('trophy'), name: 'مادة كاملة خلصتها', got: anySubj, now: 0, need: 0 },
      { icon: ic('target'), name: 'جبت ١٠٠٪ في كويز', got: perfect, now: 0, need: 0 },
      { icon: ic('flame'), name: '7 أيام متتالية', got: run >= 7, now: run, need: 7 },
      { icon: ic('pen'), name: 'أول ملاحظة كتبتها', got: notes >= 1, now: notes, need: 1 },
      { icon: ic('check'), name: 'دفتر أخطاء فاضي', got: mist === 0 && done > 0, now: mist, need: 0 },
      { icon: ic('bulb'), name: 'علّمت 5 حاجات «مش فاهم»', got: Object.keys(S.unsure || {}).length >= 5, now: Object.keys(S.unsure || {}).length, need: 5 },
      { icon: ic('folder'), name: 'فتحت 20 درس', got: Object.keys(S.opened || {}).length >= 20, now: Object.keys(S.opened || {}).length, need: 20 },
      { icon: ic('stack'), name: 'كل دروس الترم', got: done >= LECN() && LECN() > 0, now: done, need: LECN() }
    ];
  }

  function drawCard(cv, S) {
    const W = 1080, H = 1350, c = cv.getContext('2d');
    cv.width = W; cv.height = H;
    const g = c.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#FFF6E9'); g.addColorStop(.55, '#FFE9C7'); g.addColorStop(1, '#FFD9D2');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.direction = 'rtl'; c.textAlign = 'center';
    c.fillStyle = '#151515';
    c.font = '900 74px Tajawal, Cairo, sans-serif';
    c.fillText('مسار', W / 2, 130);
    c.font = '500 34px Tajawal, sans-serif'; c.fillStyle = '#4A453F';
    c.fillText('CREATED BY AHMED FOUAD', W / 2, 190);
    const done = lecDone(S), total = LECN() || 0;
    const p = pctv(done, total);
    c.fillStyle = '#151515'; c.font = '900 190px Tajawal, sans-serif';
    c.fillText(ar(p) + '%', W / 2, 400);
    c.font = '500 40px Tajawal, sans-serif'; c.fillStyle = '#4A453F';
    c.fillText(`${ar(done)} من ${ar(total)} محاضرة خلصتهم`, W / 2, 460);
    let y = 560;
    (window.SUBJECTS || []).filter(s => LEC().some(f => f.subject === s.id)).forEach(s => {
      const fs = LEC().filter(f => f.subject === s.id), d2 = fs.filter(f => S.done && S.done[f.id]).length;
      const pc = pctv(d2, fs.length);
      c.textAlign = 'right'; c.fillStyle = '#151515'; c.font = '700 36px Tajawal, sans-serif';
      c.fillText(s.name, W - 110, y);
      c.textAlign = 'left'; c.fillStyle = '#4A453F'; c.font = '500 32px Tajawal, sans-serif';
      c.fillText(ar(d2) + ' من ' + ar(fs.length), 110, y);
      c.fillStyle = 'rgba(21,21,21,.12)'; c.fillRect(110, y + 18, W - 220, 18);
      c.fillStyle = s.color; c.fillRect(W - 110 - (W - 220) * pc / 100, y + 18, (W - 220) * pc / 100, 18);
      y += 78;
    });
    const visits = (S.visits || []).slice().sort();
    let run = 0; const d = new Date(todayISO());
    for (; ;) { const k = ymdLocal(d); if (visits.includes(k)) { run++; d.setDate(d.getDate() - 1); } else break; }
    c.textAlign = 'center'; c.fillStyle = '#151515'; c.font = '800 44px Tajawal, sans-serif';
    c.fillText(run ? `${ar(run)} يوم ورا بعض` : 'ابدأ سلسلتك النهاردة', W / 2, H - 150);
    c.font = '500 30px Tajawal, sans-serif'; c.fillStyle = '#4A453F';
    c.fillText('a7medfouad737-max.github.io/masar', W / 2, H - 90);
  }

  function progress() {
    const host = $('#pbody'); if (!host) return;
    const S = load();
    const done = lecDone(S), total = LECN();
    const badges = badgeList(S);
    const got = badges.filter(b => b.got).length;
    $('#phead').innerHTML = `<div class="s5-head"><a class="s5-back" href="index.html">→ كل المواد</a>
      <div class="s5-kicker">تقدّمك</div><h1>صورة تقدّمك وشاراتك</h1>
      <p class="s5-sub">الصورة بتتولد من بياناتك الحقيقية على الجهاز ده.</p></div>`;
    host.innerHTML = `<div class="s5-row"><span class="s5-chip">${ar(done)} من ${ar(total)} محاضرة</span><span class="s5-chip">${ar(got)} شارة من ${ar(badges.length)}</span></div>
      <div class="s5-share"><canvas id="pcard" width="1080" height="1350"></canvas></div>
      <div class="s5-row"><button class="btn" id="pdl">حمّل الصورة</button><button class="btn ghost" id="pshare">شاركها</button><span id="pnotify"></span></div>
      <h3 class="s5-h3">الشارات</h3>
      <div class="s5-badges">${badges.map(b => `<div class="s5-badge${b.got ? ' got' : ''}">
        <span class="s5-bi">${b.icon}</span><span class="s5-bn">${esc(b.name)}</span>
        <span class="s5-bs">${b.got ? 'واخدها ✓' : (b.need ? `<bdi dir="ltr">${ar(b.now)} من ${ar(b.need)}</bdi>` : 'لسه')}</span></div>`).join('')}</div>`;
    const cv = $('#pcard'); drawCard(cv, S);
    const name = 'masar-progress.png';
    $('#pdl').onclick = () => {
      cv.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }, 'image/png');
    };
    $('#pshare').onclick = () => {
      cv.toBlob(async b => {
        const file = new File([b], name, { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try { await navigator.share({ files: [file], title: 'تقدّمي على مسار' }); return; } catch (e) { }
        }
        cv.toBlob(b2 => { const a = document.createElement('a'); a.href = URL.createObjectURL(b2); a.download = name; a.click(); }, 'image/png');
        toast('المشاركة المباشرة مش متاحة — نزّلنا الصورة');
      }, 'image/png');
    };
    askNotify($('#pnotify'));
  }

  /* ---------- ١٦) خطة الأسبوع ---------- */
  function week() {
    const host = $('#wbody'); if (!host) return;
    $('#whead').innerHTML = `<div class="s5-head"><a class="s5-back" href="index.html">→ كل المواد</a>
      <div class="s5-kicker">خطة الأسبوع</div><h1>تذاكر إيه كل يوم</h1>
      <p class="s5-sub">٧ أيام، بتوزيع على اللي فاضل والمواد الأضعف.</p></div>`;
    const draw = () => {
      const P2 = loadP6();
      if (!P2.week) { host.innerHTML = `<div class="s5-form"><button class="btn" id="wgen">اعمل خطة الأسبوع</button></div>`; $('#wgen').onclick = gen; return; }
      const today = todayISO();
      host.innerHTML = `<div class="s5-row"><span class="s5-chip">${ar(P2.week.total)} درس فاضل</span><button class="btn ghost" id="wgen">جدّد الخطة</button></div>
        ${P2.week.days.map(d => `<div class="s5-day${d.iso === today ? ' now' : ''}">
          <div class="s5-dh"><b>${d.label}</b><span>${d.date}</span></div>
          ${d.items.length ? d.items.map(it => `<a class="s5-di" href="lesson.html?subject=${it.subject}&id=${it.id}">
            <span class="s5-di-t">${esc(it.title)}</span><span class="s5-di-s" style="--c:${subj(it.subject).color}">${esc(subj(it.subject).name)}</span></a>`).join('') : '<div class="s5-rest">يوم راحة</div>'}
        </div>`).join('')}`;
      $('#wgen').onclick = gen;
    };
    const gen = () => {
      const S2 = load(), P2 = loadP6();
      const rem = (window.FILES || []).filter(f => !(S2.done && S2.done[f.id]))
        .map(f => ({ id: f.id, subject: f.subject, title: f.title, w: 100 - pctv(filesOf(f.subject).filter(x => S2.done && S2.done[x.id]).length, filesOf(f.subject).length) }))
        .sort((a, b) => b.w - a.w);
      const days = [];
      for (let i = 0; i < 7; i++) {
        const dt = new Date(Date.now() + i * DAY);
        days.push({ iso: ymdLocal(dt), label: AR_DAYS[dt.getDay()] + (i === 0 ? ' (النهاردة)' : ''), date: `${dt.getDate()}/${dt.getMonth() + 1}`, items: [] });
      }
      rem.forEach((it, i) => days[i % 7].items.push(it));
      P2.week = { made: todayISO(), days, total: rem.length };
      saveP6(P2); draw();
    };
    draw();
  }

  /* ---------- ١٩) مزامنة بكود ---------- */
  function sync() {
    const host = $('#ybody'); if (!host) return;
    $('#yhead').innerHTML = `<div class="s5-head"><a class="s5-back" href="index.html">→ كل المواد</a>
      <div class="s5-kicker">مزامنة</div><h1>انقل تقدّمك بكود</h1>
      <p class="s5-sub">الموقع مفيهوش سيرفر، فالمزامنة بكود بتنسخه من جهاز وتحطه في التاني — تقدّمك نفسه، من غير حساب.</p></div>`;
    host.innerHTML = `<div class="s5-sync">
      <h3 class="s5-h3">١) على الجهاز اللي فيه تقدّمك</h3>
      <button class="btn" id="ygen">اعمل كود</button>
      <textarea id="ycode" readonly rows="4" placeholder="الكود هيظهر هنا"></textarea>
      <button class="btn ghost" id="ycopy">انسخ الكود</button>
      <h3 class="s5-h3">٢) على الجهاز التاني</h3>
      <textarea id="yin" rows="4" placeholder="الصق الكود هنا"></textarea>
      <button class="btn" id="yapply">طبّق الكود</button>
      <div id="yout" class="s5-hint"></div></div>`;
    const pack = () => {
      const S = load();
      const slim = { v: 1, done: S.done || {}, quiz: S.quiz || {}, visits: S.visits || [], opened: S.opened || {}, mist: S.mist || {}, notes: S.notes || {}, unsure: S.unsure || {}, cards: S.cards || {}, got: S.got || {} };
      return btoa(unescape(encodeURIComponent(JSON.stringify(slim))));
    };
    $('#ygen').onclick = () => {
      const code = pack();
      $('#ycode').value = code;
      $('#yout').textContent = `الكود جاهز — ${ar(code.length)} حرف. انسخه وابعته لنفسك (واتساب/ملاحظة) والصقه على الجهاز التاني.`;
    };
    $('#ycopy').onclick = () => { const t = $('#ycode'); if (!t.value) return; t.select(); try { document.execCommand('copy'); $('#ycopy').textContent = 'اتنسخ ✓'; } catch (e) { } };
    $('#yapply').onclick = () => {
      const raw = $('#yin').value.trim();
      if (!raw) return;
      let inc;
      try { inc = JSON.parse(decodeURIComponent(escape(atob(raw)))); } catch (e) { $('#yout').textContent = 'الكود مش صالح — اتأكد إنك نسخته كامل.'; return; }
      if (!inc || inc.v !== 1) { $('#yout').textContent = 'الكود من إصدار تاني.'; return; }
      const S = load();
      const mergeObj = (a, b, pick) => { const o = Object.assign({}, a || {}); Object.keys(b || {}).forEach(k => { o[k] = pick ? pick(o[k], b[k]) : (o[k] || b[k]); }); return o; };
      const before = Object.keys(S.done || {}).length;
      S.done = mergeObj(S.done, inc.done);
      S.opened = mergeObj(S.opened, inc.opened, (x, y) => Math.max(x || 0, y || 0));
      S.mist = mergeObj(S.mist, inc.mist, (x, y) => (!x || (y && y.ts > x.ts)) ? y : x);
      S.notes = mergeObj(S.notes, inc.notes);
      S.unsure = mergeObj(S.unsure, inc.unsure);
      S.cards = mergeObj(S.cards, inc.cards);
      S.got = mergeObj(S.got, inc.got);
      S.quiz = mergeObj(S.quiz, inc.quiz, (x, y) => (!x ? y : { best: Math.max(x.best || 0, (y || {}).best || 0), last: (y || {}).last || x.last, n: Math.max(x.n || 0, (y || {}).n || 0) }));
      S.visits = Array.from(new Set([].concat(S.visits || [], inc.visits || []))).sort();
      save(S);
      const after = Object.keys(S.done || {}).length;
      $('#yout').textContent = `تم. الدروس المكتملة: ${ar(before)} → ${ar(after)}. افتح الصفحة الرئيسية تشوف الأرقام اتحدّثت.`;
    };
  }

  /* ---------- روابط الأدوات على الرئيسية ---------- */
  function homeTools() {
    if (page !== 'home') return;
    const wrap = document.querySelector('.wrap');
    const foot = wrap ? wrap.querySelector('footer') : null;
    if (!wrap || !foot || document.getElementById('s6tools')) return;
    const S = load();
    const miss = (window.FILES || []).filter(f => !(S.opened && S.opened[f.id])).length;
    const el = document.createElement('div');
    el.id = 's6tools';
    el.innerHTML = `<div class="section-head"><h2>أدوات</h2><span>جديد</span></div>
      <div class="s6-grid">
        <a class="s6-t" href="study.html"><b>أدوات مذاكرة</b><span>١٠ أدوات على بياناتك</span></a>
        <a class="s6-t" href="week.html"><b>خطة الأسبوع</b><span>تذاكر إيه كل يوم</span></a>
        <a class="s6-t" href="catalog.html"><b>الفهرس الكامل</b><span>كل الملفات وحالتها</span></a>
        <a class="s6-t" href="catalog.html?missing=1"><b>إيه اللي ناقصني</b><span>${miss ? ar(miss) + ' درس لسه مفتحتهوش' : 'فتحت كل حاجة'}</span></a>
        <a class="s6-t" href="progress.html"><b>تقدّمك وشاراتك</b><span>صورة تشاركها</span></a>
        <a class="s6-t" href="sync.html"><b>مزامنة بكود</b><span>موبايل ↔ لابتوب</span></a>
      </div>`;
    foot.parentNode.insertBefore(el, foot);
  }

  /* ---------- تشغيل ---------- */
  accent();
  voiceSearch();
  newLessonNotice();
  printPdf();
  homeTools();
  if (page === 'catalog') catalog();
  if (page === 'progress') progress();
  if (page === 'week') week();
  if (page === 'sync') sync();
})();
