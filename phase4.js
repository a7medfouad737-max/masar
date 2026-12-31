/* مسار — المرحلة ٤: أوفلاين · مشاركة كويز · صوت · اشرحه بكلامك · مراجعة قبل النوم */
(function () {
  const KEY = 'masar.v1';
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const qs = k => new URLSearchParams(location.search).get(k);
  const ar = n => String(n);
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const save = o => localStorage.setItem(KEY, JSON.stringify(o));
  const page = document.body.dataset.page;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const days = ts => Math.floor((Date.now() - ts) / 86400000);
  const ago = ts => { const d = days(ts); if (d <= 0) return 'النهاردة'; if (d === 1) return 'امبارح'; return 'من ' + ar(d) + ' يوم'; };

  /* ---------- ١) أوفلاين: service worker + تحديث ---------- */
  function pwa() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost') return;
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
      /* البطاقة تظهر بس لما يكون فيه worker مستني فعلاً — مش مع كل تحميل */
      if (reg.waiting && navigator.serviceWorker.controller) toastUpdate(reg);
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          /* لو الـSW الجديد بقى waiting (مش اتفحص على طول) وقتها بس نبلّغ */
          if (nw.state === 'installed' && reg.waiting && navigator.serviceWorker.controller) toastUpdate(reg);
        });
      });
    }).catch(() => {});
  }
  function toastUpdate(reg) {
    if ($('#swToast')) return;
    /* مرة واحدة في الجلسة */
    try { if (sessionStorage.getItem('masar.swToasted') === '1') return; sessionStorage.setItem('masar.swToasted', '1'); } catch (e) { }
    const d = document.createElement('div');
    d.id = 'swToast';
    d.className = 'sw-toast';
    d.innerHTML = `<span>فيه إصدار جديد من الموقع</span><button id="swGo">حدّث</button><button id="swX" aria-label="إغلاق">✕</button>`;
    document.documentElement.appendChild(d);
    const swHide = () => { try { d.remove(); } catch (e) { } };
    const swTimer = setTimeout(swHide, 7000);
    $('#swX').onclick = () => { clearTimeout(swTimer); swHide(); };
    $('#swGo').onclick = () => {
      clearTimeout(swTimer);
      try { sessionStorage.removeItem('masar.swToasted'); } catch (e) { }
      d.remove();
      if (reg.waiting) reg.waiting.postMessage('skip-waiting');
      setTimeout(() => location.reload(), 400);
    };
  }

  /* ---------- ٣) صوت ---------- */
  function voice(lid) {
    const synth = window.speechSynthesis;
    if (!synth) return;
    let queue = [], qi = 0, playing = false, rate = 1, curEl = null;

    const bar = document.createElement('div');
    bar.className = 'vbar';
    bar.innerHTML = `<button class="vplay" id="vplay"><span class="vi">▶</span><span class="vt">اسمع الدرس</span></button>
      <div class="vspd">${[0.8, 1, 1.25].map(r => `<button data-r="${r}" class="${r === 1 ? 'on' : ''}">${r === 1 ? '١×' : (r === 0.8 ? '٠.٨×' : '١.٢٥×')}</button>`).join('')}</div>
      <button class="vstop" id="vstop" title="وقف">■</button>`;
    const headHost = document.querySelector('#lhead');
    if (headHost) headHost.appendChild(bar); else document.documentElement.appendChild(bar);

    function build() {
      const arabicFirst = ['quality', 'rights'].indexOf(document.body.dataset.subject) >= 0;
      queue = []; qi = 0;
      $$('.reading.lv > .blk').forEach(el => {
        const en = $$('bdi[dir="ltr"]', el).map(x => x.textContent.trim()).filter(Boolean).join('. ');
        const arb = $$('bdi[dir="rtl"]', el).map(x => x.textContent.trim()).filter(Boolean).join('. ');
        const parts = arabicFirst ? [[arb, 'ar-EG'], [en, 'en-US']] : [[en, 'en-US'], [arb, 'ar-EG']];
        parts.forEach(([t, l]) => { if (t && t.length > 1) queue.push({ text: t.slice(0, 1200), lang: l, el }); });
      });
    }

    function mark(el) {
      if (curEl) curEl.classList.remove('vnow');
      curEl = el || null;
      if (curEl) { curEl.classList.add('vnow'); curEl.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    }

    function next() {
      if (!playing) return;
      if (qi >= queue.length) { stop(); return; }
      const item = queue[qi++];
      const u = new SpeechSynthesisUtterance(item.text);
      u.lang = item.lang;
      u.rate = rate;
      u.onstart = () => mark(item.el);
      u.onend = () => next();
      u.onerror = () => next();
      synth.speak(u);
    }

    function play() {
      if (playing) { synth.pause(); playing = false; setBtn(false); return; }
      if (synth.paused) { synth.resume(); playing = true; setBtn(true); return; }
      build();
      if (!queue.length) return;
      playing = true; setBtn(true); next();
    }
    function stop() {
      playing = false; synth.cancel(); mark(null); setBtn(false);
    }
    function setBtn(on) {
      const b = $('#vplay');
      if (!b) return;
      b.classList.toggle('on', on);
      b.querySelector('.vi').textContent = on ? '❚❚' : '▶';
      b.querySelector('.vt').textContent = on ? 'وقف مؤقت' : 'اسمع الدرس';
    }

    $('#vplay').onclick = play;
    $('#vstop').onclick = stop;
    $$('.vspd button').forEach(b => b.onclick = () => {
      rate = parseFloat(b.dataset.r);
      $$('.vspd button').forEach(x => x.classList.toggle('on', x === b));
      if (playing) { synth.cancel(); playing = true; next(); }
    });
    window.addEventListener('beforeunload', () => synth.cancel());
  }

  /* ---------- ٤) اشرحه بكلامك ---------- */
  function explainBoxes(lid) {
    const tools = $$('.reading.lv > .blk > .btools');
    const blocks = $$('.reading.lv > .blk');
    const S = load();
    const ex = S.explain || {};
    blocks.forEach((el, i) => {
      const t = tools[i];
      if (!t || t.querySelector('[data-explain]')) return;
      const key = lid + ':' + i;
      const b = document.createElement('button');
      b.className = 'bt ex' + (ex[key] ? ' has' : '');
      b.dataset.explain = i;
      b.title = 'اشرح الجزء ده بكلامك';
      b.textContent = '✍ اشرحه بكلامك';
      t.appendChild(b);
      if (ex[key]) {
        const slot = document.createElement('div');
        slot.className = 'ex-slot show';
        slot.innerHTML = `<div class="ex-head">شرحك بكلامك · ${ago(ex[key].ts)}</div><div class="ex-body">${esc(ex[key].t)}</div>`;
        el.appendChild(slot);
      }
    });
  }

  function openExplain(blk, i) {
    const lid = document.body.dataset.lid;
    const key = lid + ':' + i;
    const S = load(); S.explain = S.explain || {};
    let slot = blk.querySelector('.ex-slot');
    if (!slot) { slot = document.createElement('div'); slot.className = 'ex-slot'; blk.appendChild(slot); }
    slot.classList.add('show');
    slot.innerHTML = `<div class="ex-head">اشرح الجزء ده بأسلوبك — وهتلاقيه في «شرحي» تراجعه قبل الامتحان</div>
      <textarea class="nta ex-ta" rows="3" placeholder="اكتب الشرح بكلامك…"></textarea>
      <div class="nrow"><button class="nb save">حفظ</button><button class="nb del">مسح</button><button class="nb cancel">إلغاء</button></div>`;
    const ta = slot.querySelector('textarea');
    ta.value = (S.explain[key] || {}).t || '';
    ta.focus();
    const done = v => {
      if (v) S.explain[key] = { t: v, ts: Date.now() }; else delete S.explain[key];
      save(S);
      slot.innerHTML = v ? `<div class="ex-head">شرحك بكلامك · النهاردة</div><div class="ex-body">${esc(v)}</div>` : '';
      if (!v) { slot.classList.remove('show'); slot.remove(); }
      const bt = blk.querySelector('.bt[data-explain]');
      if (bt) bt.classList.toggle('has', !!v);
    };
    slot.querySelector('.save').onclick = () => done(ta.value.trim());
    slot.querySelector('.del').onclick = () => done('');
    slot.querySelector('.cancel').onclick = () => {
      const v = (S.explain[key] || {}).t;
      if (v) slot.innerHTML = `<div class="ex-head">شرحك بكلامك</div><div class="ex-body">${esc(v)}</div>`;
      else { slot.classList.remove('show'); slot.remove(); }
    };
  }

  document.addEventListener('click', e => {
    const t = e.target;
    if (!t || !t.closest) return;
    const b = t.closest('.bt[data-explain]');
    if (b) { const blk = b.closest('.blk'); if (blk) openExplain(blk, b.dataset.explain); }
  });

  /* ---------- ٥) صفحة اشرحه بكلامك ---------- */
  function renderExplain() {
    const head = $('#rhead'), body = $('#rbody'), foot = $('#rfoot');
    const S = load();
    const ex = S.explain || {};
    const keys = Object.keys(ex);
    head.innerHTML = `<a class="back" href="index.html">→ كل المواد</a>
      <div class="lhead"><div class="kicker">اشرحه بكلامك</div><h1>اللي كتبته بأسلوبك</h1>
      <div class="meta"><span class="chip">${ar(keys.length)} شرح</span><span class="chip">مراجعة قبل الامتحان</span></div></div>`;
    if (!keys.length) {
      body.innerHTML = `<div class="empty-state">لسه مفيش شرح.<br>افتح أي محاضرة واضغط «✍ اشرحه بكلامك» تحت أي جزء، واكتب الشرح بأسلوبك — هتلاقيه هنا تراجعه قبل الامتحان.</div>`;
    } else {
      const rows = keys.map(k => {
        const [lid, bi] = k.split(':');
        return { k, lid, bi: +bi, t: ex[k].t, ts: ex[k].ts || 0, due: days(ex[k].ts || 0) >= 7 };
      }).sort((a, b) => (b.due - a.due) || (a.ts - b.ts));
      body.innerHTML = `<div class="notelist">${rows.map(r => {
        const f = (window.FILES || []).filter(x => x.id === r.lid)[0];
        if (!f) return '';
        return `<div class="noteitem${r.due ? ' due' : ''}">
          <div class="ni-h"><span class="ni-n">${r.due ? 'جاهز للمراجعة' : ago(r.ts)}</span>
            <a class="ni-go" href="lesson.html?subject=${f.subject}&id=${f.id}">${f.title}</a></div>
          <div class="ni-b">${esc(r.t)}</div></div>`;
      }).join('')}</div>`;
    }
    foot.innerHTML = (window.footerHTML && window.footerHTML()) || '';
  }

  /* ---------- ٦) مراجعة قبل النوم ---------- */
  function renderSleep() {
    const head = $('#rhead'), body = $('#rbody'), foot = $('#rfoot');
    const S = load();
    const FILES = window.FILES || [];
    const LESSONS = window.LESSONS || {};
    const touched = FILES.filter(f => (S.opened && S.opened[f.id]) || (S.done && S.done[f.id]));
    const pool = [];
    (touched.length ? touched : FILES).forEach(f => {
      const L = LESSONS[f.id];
      if (!L || !L.flash) return;
      L.flash.forEach(c => { if (c && c[0]) pool.push({ f, c }); });
    });
    const pick = [];
    const used = {};
    while (pick.length < 5 && pool.length && Object.keys(used).length < pool.length) {
      const i = Math.floor(Math.random() * pool.length);
      if (used[i]) continue;
      used[i] = 1; pick.push(pool[i]);
    }

    head.innerHTML = `<a class="back" href="index.html">→ كل المواد</a>
      <div class="lhead"><div class="kicker">مراجعة قبل النوم</div><h1>٥ بطاقات وبس</h1>
      <div class="meta"><span class="chip">${ar(pick.length)} بطاقة</span><span class="chip">${ar(touched.length)} درس فتحته</span></div></div>`;

    if (!pick.length) {
      body.innerHTML = `<div class="empty-state">لسه مفيش بطاقات.<br>افتح أي محاضرة الأول، وبعدها هتلاقي هنا ٥ بطاقات للمراجعة.</div>`;
      foot.innerHTML = (window.footerHTML && window.footerHTML()) || '';
      return;
    }

    let i = 0, flipped = false, done = 0;
    function paint() {
      if (i >= pick.length) {
        body.innerHTML = `<div class="sleep-end"><div class="se-n">✓</div><h2>خلصت ٥ بطاقات</h2>
          <p>${ar(done)} من ${ar(pick.length)} عرفتهم من غير ما تقلب.</p>
          <div class="nrow" style="justify-content:center">
            <a class="nb save" href="sleep.html">٥ بطاقات تانيين</a>
            <a class="nb" href="review.html">مراجعة النهاردة</a>
          </div></div>`;
        foot.innerHTML = (window.footerHTML && window.footerHTML()) || '';
        return;
      }
      const p = pick[i];
      body.innerHTML = `<div class="sleep-top"><span>بطاقة <bdi dir="ltr">${ar(i + 1)} من ${ar(pick.length)}</bdi></span><span>${p.f.title}</span></div>
        <div class="sleep-card" id="sc">
          <div class="sc-q"><bdi dir="ltr">${p.c[0]}</bdi>${p.c[2] ? `<i><bdi dir="rtl">${p.c[2]}</bdi></i>` : ''}</div>
          <div class="sc-a"><bdi dir="ltr">${p.c[1]}</bdi>${p.c[3] ? `<i><bdi dir="rtl">${p.c[3]}</bdi></i>` : ''}</div>
          <div class="sc-tap">اضغط على البطاقة تشوف الإجابة</div>
        </div>
        <div class="sleep-btns">
          <button class="nb" id="sKnow">عرفتها ✓</button>
          <button class="nb save" id="sNext">البطاقة اللي بعدها</button>
        </div>`;
      flipped = false;
      const card = $('#sc');
      card.onclick = () => { flipped = true; card.classList.add('flip'); };
      $('#sKnow').onclick = () => { done++; i++; paint(); };
      $('#sNext').onclick = () => { i++; paint(); };
      foot.innerHTML = '';
    }
    paint();
  }

  /* ---------- ٢) شارك الكويز ---------- */
  function b64enc(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64dec(s) {
    const pad = s.length % 4 ? '='.repeat(4 - (s.length % 4)) : '';
    const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/') + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function shareLink(f) {
    const L = (window.LESSONS || {})[f.id];
    if (!L || !L.quiz || !L.quiz.length) return null;
    const payload = {
      t: f.title,
      s: ((window.SUBJECTS || []).filter(x => x.id === f.subject)[0] || {}).name || '',
      q: L.quiz.map(q => ({ q: q.q, qAr: q.qAr, o: q.opts, oAr: q.optAr, a: q.a, ex: q.ex, exAr: q.exAr }))
    };
    return location.origin + location.pathname.replace(/quiz\.html$/, 'share.html') + '#d=' + b64enc(JSON.stringify(payload));
  }

  function quizShareButton() {
    const id = qs('id');
    const f = (window.FILES || []).filter(x => x.id === id)[0];
    if (!f) return;
    const host = $('#qhead');
    if (!host || host.querySelector('.share-btn')) return;
    const link = shareLink(f);
    if (!link) return;
    const wrap = document.createElement('div');
    wrap.className = 'share-wrap';
    host.insertAdjacentElement('afterend', wrap);
    const b = document.createElement('button');
    b.className = 'share-btn';
    b.innerHTML = '🔗 شارك الكويز';
    wrap.appendChild(b);
    const box = document.createElement('div');
    box.className = 'share-box';
    box.innerHTML = `<div class="sb-h">لينك الكويز — فيه الأسئلة بس، من غير إجاباتك ولا ملاحظاتك ولا تقدمك:</div>
      <input class="sb-in" readonly value="${esc(link)}">
      <div class="nrow"><button class="nb save" id="sbCopy">انسخ اللينك</button><button class="nb" id="sbClose">إغلاق</button></div>`;
    wrap.appendChild(box);
    b.onclick = () => {
      box.classList.toggle('show');
      const inp = box.querySelector('.sb-in');
      inp.value = link;
      if (box.classList.contains('show')) {
        inp.select();
        if (navigator.clipboard) navigator.clipboard.writeText(link).then(() => {
          $('#sbCopy').textContent = 'اتنسخ ✓';
        }).catch(() => {});
      }
    };
    $('#sbClose').onclick = () => box.classList.remove('show');
    $('#sbCopy').onclick = () => {
      const inp = box.querySelector('.sb-in');
      inp.select();
      try { document.execCommand('copy'); $('#sbCopy').textContent = 'اتنسخ ✓'; } catch (e) {}
    };
  }

  function renderShare() {
    const head = $('#rhead'), body = $('#rbody'), foot = $('#rfoot');
    let data = null;
    const h = location.hash || '';
    const m = h.match(/d=([A-Za-z0-9\-_]+)/);
    if (m) { try { data = JSON.parse(b64dec(m[1])); } catch (e) { data = null; } }
    if (!data || !data.q || !data.q.length) {
      head.innerHTML = `<a class="back" href="index.html">→ كل المواد</a>`;
      body.innerHTML = `<div class="empty-state">اللينك مش مظبوط أو ناقص.<br>اطلب من اللي بعتهولك يبعته تاني.</div>`;
      foot.innerHTML = (window.footerHTML && window.footerHTML()) || '';
      return;
    }
    head.innerHTML = `<a class="back" href="index.html">→ كل المواد</a>
      <div class="lhead"><div class="kicker">كويز مشترك</div><h1>${esc(data.t || 'كويز')}</h1>
      <div class="meta"><span class="chip">${ar(data.q.length)} سؤال</span>${data.s ? `<span class="chip">${esc(data.s)}</span>` : ''}</div></div>`;

    let i = 0, score = 0, answered = false;
    function paint() {
      if (i >= data.q.length) {
        body.innerHTML = `<div class="sleep-end"><div class="se-n">✓</div><h2>خلصت الكويز</h2>
          <p>نتيجتك ${ar(score)} من ${ar(data.q.length)}</p>
          <div class="nrow" style="justify-content:center"><a class="nb save" href="index.html">افتح موقع مسار</a></div></div>`;
        return;
      }
      const q = data.q[i];
      body.innerHTML = `<div class="qtop"><span>سؤال <bdi dir="ltr">${ar(i + 1)} من ${ar(data.q.length)}</bdi></span><span>النتيجة ${ar(score)}</span></div>
        <div class="qbar"><i style="width:${(i / data.q.length) * 100}%"></i></div>
        <div class="qcard">
          <h2><bdi dir="ltr">${q.q}</bdi></h2>
          ${q.qAr ? `<p class="qar"><bdi dir="rtl">${q.qAr}</bdi></p>` : ''}
          <div id="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}"><span class="l">${'ABCD'[k]}</span><span class="ot"><bdi dir="ltr">${o}</bdi>${q.oAr && q.oAr[k] ? `<i><bdi dir="rtl">${q.oAr[k]}</bdi></i>` : ''}</span></button>`).join('')}</div>
          <div id="fb"></div>
          <div class="qfoot"><span>الإجابة تظهر أول ما تختار</span><span id="nxt"></span></div>
        </div>`;
      answered = false;
      $$('#opts .opt').forEach(b => b.onclick = () => pick(+b.dataset.k));
    }
    function pick(k) {
      if (answered) return;
      answered = true;
      const q = data.q[i];
      const ok = k === q.a;
      if (ok) score++;
      $$('#opts .opt').forEach((b, j) => {
        b.classList.add('dis');
        if (j === q.a) b.classList.add('ok');
        else if (j === k) b.classList.add('no');
      });
      $('#fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? 'صح ✓' : 'غلط ✕'}</b>
        ${q.ex ? `<p class="en"><bdi dir="ltr">${q.ex}</bdi></p>` : ''}
        ${q.exAr ? `<p class="ar"><bdi dir="rtl">${q.exAr}</bdi></p>` : ''}</div>`;
      $('#nxt').innerHTML = `<button class="nb save" id="go">${i + 1 >= data.q.length ? 'النتيجة' : 'اللي بعده'}</button>`;
      $('#go').onclick = () => { i++; paint(); };
    }
    paint();
    foot.innerHTML = '';
  }

  /* ---------- boot ---------- */
  pwa();
  if (page === 'lesson') {
    const lid = qs('id');
    const start = () => { voice(lid); explainBoxes(lid); };
    if (document.querySelector('.reading.lv > .blk')) start();
    else setTimeout(start, 300);
    document.addEventListener('masar:lesson', () => { const b = document.querySelector('.vbar'); if (b) b.remove(); start(); });
  }
  if (page === 'quiz') setTimeout(quizShareButton, 50);
  if (page === 'share') renderShare();
  if (page === 'explain') renderExplain();
  if (page === 'sleep') renderSleep();
})();
