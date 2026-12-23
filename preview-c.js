const THUMB = {"anatomy": "◍", "chem": "⚗", "physics": "⌁", "mechanics": "⚙", "quality": "◎", "rights": "§", "infection": "☣", "math": "∑"};

const S = JSON.parse(localStorage.getItem('masar.preview.done') || 'null') || {};
function isDone(id) { return !!S[id]; }
function arNum(n) { return String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]); }
function subjectOf(f) { return SUBJECTS.find(s => s.id === f.subject); }
function pct(subjectId) {
  const all = FILES.filter(f => f.subject === subjectId);
  const d = all.filter(f => isDone(f.id)).length;
  return all.length ? Math.round(d / all.length * 100) : 0;
}
function filesOf(subjectId) { return FILES.filter(f => f.subject === subjectId); }
function thumb(f) { return THUMB[f.subject] || ''; }

const DEMO_DONE = ['quality-l1','quality-l2','quality-l3','chem-l1','chem-l2','infection-l1','infection-l2','mechanics-l1','anatomy-l1','anatomy-l2','physics-l1','rights-l1'];
DEMO_DONE.forEach(id => { if (!S[id]) S[id] = 1; });

const page = document.body.dataset.page;
const app = document.getElementById('app');

function cardHTML(f) {
  const s = subjectOf(f);
  const done = isDone(f.id);
  return `<a class="card${done ? ' done' : ''}" href="preview-c-subject.html#${f.subject}">
    <span class="th" aria-hidden="true"><span class="gl">${thumb(f)}</span><span class="no">${arNum(f.slides)}</span></span>
    <span class="bd">
      <span class="sub">${s.name}</span>
      <span class="tt">${f.title}</span>
      <span class="mt">${arNum(f.slides)} سلايد</span>
    </span>
    ${done ? '<span class="mark">خلصته</span>' : ''}
  </a>`;
}

function heroHTML() {
  const total = FILES.length;
  const done = FILES.filter(f => isDone(f.id)).length;
  const p = Math.round(done / total * 100);
  return `<header class="hero">
    <div class="brand">مسار</div>
    <h1>كل محاضراتك في مكان واحد</h1>
    <p class="lede">سبع مواد، ${arNum(total)} ملف، وشرح مبسّط لكل محاضرة.</p>
    <div class="prog"><span style="width:${p}%"></span></div>
    <div class="pmeta">خلصت ${arNum(done)} من ${arNum(total)} · ${arNum(p)}٪</div>
  </header>`;
}

function subjectsHTML() {
  return `<section class="subs">${SUBJECTS.filter(s => filesOf(s.id).length).map(s => `
    <a class="subj" href="preview-c-subject.html?s=${s.id}">
      <span class="sn">${s.name}</span>
      <span class="sc">${arNum(filesOf(s.id).length)} ملف</span>
      <span class="sp"><i style="width:${pct(s.id)}%"></i></span>
    </a>`).join('')}</section>`;
}

if (page === 'home') {
  app.innerHTML = `<div class="wrap">${heroHTML()}${subjectsHTML()}
    <h2 class="sh">أحدث الدروس</h2>
    <div class="grid">${[...FILES.slice(0,5), ...FILES.slice(-4)].reverse().map(cardHTML).join('')}</div>
    <footer class="foot">صنعه أحمد فؤاد · Created By Ahmed Fouad</footer></div>`;
}

if (page === 'subject') {
  const q = new URLSearchParams(location.search).get('s') || 'quality';
  const s = SUBJECTS.find(x => x.id === q) || SUBJECTS[0];
  const fs = filesOf(s.id);
  app.innerHTML = `<div class="wrap">
    <a class="back" href="preview-c-home.html">→ كل المواد</a>
    <header class="banner">
      <div><div class="code">${s.code || ''}</div><h1>${s.name}</h1>
      <p class="lede">${arNum(fs.length)} ملف · خلصت ${arNum(fs.filter(f => isDone(f.id)).length)}</p></div>
      <div class="ring" style="--p:${pct(s.id)}"><span>${arNum(pct(s.id))}٪</span></div>
    </header>
    <div class="grid">${fs.map(cardHTML).join('')}</div>
    <footer class="foot">صنعه أحمد فؤاد · Created By Ahmed Fouad</footer></div>`;
}

if (page === 'lesson') {
  const id = new URLSearchParams(location.search).get('id') || 'quality-l1';
  const f = FILES.find(x => x.id === id) || FILES[0];
  const L = LESSONS[f.id] || { blocks: [], quiz: [], flash: [] };
  const lead = (L.blocks.find(b => b.t === 'lead') || {});
  const leadText = (lead.en ? `<span class="en"><bdi dir="ltr">${lead.en}</bdi></span>` : '') + (lead.ar ? `<span class="ar"><bdi dir="rtl">${lead.ar}</bdi></span>` : '');
  const defs = L.blocks.filter(b => b.t === 'defs').slice(0, 2);
  app.innerHTML = `<div class="wrap">
    <a class="back" href="preview-c-subject.html?s=${f.subject}">→ ${subjectOf(f).name}</a>
    <header class="lhead">
      <div class="kick">${subjectOf(f).name} · ${arNum(f.slides)} سلايد</div>
      <h1>${f.title}</h1>
      <div class="meta"><span class="pill">${isDone(f.id) ? 'خلصته' : 'لسه'}</span>
      <span class="pill">${arNum((L.quiz || []).length)} سؤال</span></div>
    </header>
    <article class="lead">${leadText}</article>
    ${defs.map(d => `<section class="blk"><h2>${(d.items[0] || [''])[1] || (d.items[0] || [''])[0] || ''}</h2>
      <ul>${d.items.map(it => `<li><b>${(it[0] ? `<bdi dir="ltr">${it[0]}</bdi>` : '')}${it[1] ? `<i><bdi dir="rtl">${it[1]}</bdi></i>` : ''}</b><span>${(it[2] ? `<em><bdi dir="ltr">${it[2]}</bdi></em>` : '')}${it[3] ? `<u><bdi dir="rtl">${it[3]}</bdi></u>` : ''}</span></li>`).join('')}</ul></section>`).join('')}
    <div class="cta"><a class="btn" href="preview-c-subject.html?s=${f.subject}">ارجع للمادة</a></div>
    <footer class="foot">صنعه أحمد فؤاد · Created By Ahmed Fouad</footer></div>`;
}
