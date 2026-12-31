/* يبني ورقة أسئلة chem-q1 بشكل mechanics-q3 (مسألة في صفحة) → HTML جاهز للطباعة */
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(process.argv[2] || '.');
const OUT = process.argv[3] || 'tools/out-chem-q1.html';

const LESSONS = {};
new Function('LESSONS', fs.readFileSync(path.join(ROOT, 'chem-quiz.js'), 'utf8'))(LESSONS);
const quiz = LESSONS['chem-q1'].quiz;

const SECTIONS = [
  { from: 1, to: 17, en: 'Carbohydrates and their tests', ar: 'الكربوهيدرات واختباراتها', noteEn: '17 multiple-choice questions on sugars, Molisch, iodine, Fehling, Barfoed and Seliwanoff', noteAr: '١٧ سؤال على السكريات وموليش واليود وفهلنج وبارفويد وسيليوانوف' },
  { from: 18, to: 24, en: 'Acids, salts and organic unknowns', ar: 'الأحماض والأملاح والمجاهيل العضوية', noteEn: '7 questions on carboxylic acids, salts and detecting organic unknowns', noteAr: '٧ أسئلة على الأحماض الكربوكسيلية والأملاح والتعرف على المجاهيل العضوية' },
  { from: 25, to: 34, en: 'Concentration units', ar: 'وحدات التركيز', noteEn: '10 questions on molarity, molality, normality and ppm', noteAr: '١٠ أسئلة على المولارية والمولالية والنورماتية والـ ppm' }
];
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const AR_LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ'];

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const sectionOf = n => SECTIONS.find(s => n >= s.from && n <= s.to) || SECTIONS[SECTIONS.length - 1];
const total = quiz.length + SECTIONS.length + 2; // cover + dividers + questions + glossary
let pageNo = 0;
const pages = [];

function shell(inner, { counter = '', crumb = '' } = {}) {
  pageNo += 1;
  return `<section class="page">
  <header class="hd"><span class="brand">MASAR</span>
    <span class="hd-r"><b>مسار</b><span class="crumb">${esc(crumb)}</span><i class="dia"></i></span>
  </header>
  ${counter ? `<div class="counter"><span class="cnum">${counter.n}</span><span class="ctxt">${esc(counter.text)}</span></div>` : ''}
  <div class="body">${inner}</div>
  <footer class="ft"><span class="fr">مسار · الكيمياء · أسئلة الكيمياء</span><a class="plat" href="https://a7medfouad737-max.github.io/masar/">اضغط هنا لفتح المنصة</a><span class="pg"><bdi dir="ltr">${pageNo} / ${total}</bdi></span></footer>
</section>`;
}

/* صفحة الغلاف */
pages.push(shell(`
  <div class="cover">
    <div class="cv-top">
      <span class="cv-k">الكيمياء · أسئلة</span>
      <h1 class="cv-h">Answer Reef</h1>
      <p class="cv-sub">كل أسئلة الشيت محلولة — سؤال في صفحة، الاختيارات إنجليزي وتحتها عربي، والإجابة والسبب على نفس الصفحة.</p>
      <p class="cv-sub ar">كل أسئلة الشيت محلولة من شرح الأربع سكاشن — سؤال في صفحة، والاختيارات إنجليزي وتحتها عربي، والإجابة والسبب على نفس الصفحة.</p>
    </div>
    <div class="cv-stats">
      <div class="st"><b>${quiz.length}</b><span>سؤال</span></div>
      <div class="st"><b>${SECTIONS.length}</b><span>أقسام</span></div>
      <div class="st"><b>${total}</b><span>صفحات</span></div>
    </div>
    <div class="cv-toc">
      ${SECTIONS.map((s, i) => `<div class="toc-r"><span class="toc-n">${i + 1}</span><span class="toc-t"><b>${esc(s.en)}</b><i>${esc(s.ar)}</i></span><span class="toc-q"><bdi dir="ltr">${s.from}–${s.to}</bdi></span></div>`).join('')}
    </div>
  </div>`, { crumb: 'أسئلة الكيمياء · Answer Reef' }));

quiz.forEach((q, i) => {
  const n = i + 1;
  const sec = sectionOf(n);
  if (n === sec.from) {
    pages.push(shell(`
      <div class="divider">
        <span class="dv-k">PART 1 · MCQ</span>
        <h2 class="dv-h">${esc(sec.en)}</h2>
        <p class="dv-ar">${esc(sec.ar)}</p>
        <p class="dv-note" dir="ltr">${esc(sec.noteEn)}</p>
        <p class="dv-note ar" dir="rtl">${esc(sec.noteAr)}</p>
        <div class="dv-count"><b><bdi dir="ltr">${sec.from}–${sec.to}</bdi></b><span>سؤال ${sec.from} إلى ${sec.to}</span></div>
      </div>`, { crumb: 'أسئلة الكيمياء · ' + sec.ar }));
  }
  const correct = LETTERS[q.a] || '?';
  const correctAr = AR_LETTERS[q.a] || '';
  const opts = q.opts.map((o, k) => `<li class="op${k === q.a ? ' ok' : ''}"><span class="ol">${LETTERS[k]}</span><span class="ot"><b dir="ltr">${esc(o)}</b><i>${esc((q.optAr || [])[k] || '')}</i></span></li>`).join('');
  pages.push(shell(`
    <div class="band q">
      <div class="lab"><span class="lb">QUESTION</span><span class="lb-ar">السؤال</span><span class="ic">?</span></div>
      <p class="en">${esc(q.q)}</p>
      <p class="ar">${esc(q.qAr)}</p>
    </div>
    <div class="band g">
      <div class="lab"><span class="lb">GIVEN</span><span class="lb-ar">الاختيارات</span><span class="ic">☰</span></div>
      <ul class="opts" dir="ltr">${opts}</ul>
    </div>
    <div class="band a">
      <div class="lab"><span class="lb">ANSWER</span><span class="lb-ar">الإجابة الصحيحة</span><span class="ic ok">✓</span></div>
      <p class="ans" dir="ltr">${correct}) ${esc(q.opts[q.a])}</p>
      <p class="ans-ar">${correctAr}) ${esc((q.optAr || [])[q.a] || '')}</p>
    </div>
    <div class="band w">
      <div class="lab"><span class="lb">WHY</span><span class="lb-ar">السبب</span><span class="ic">!</span></div>
      <p class="en why">${esc(q.ex)}</p>
      <p class="ar why">${esc(q.exAr)}</p>
    </div>
`, { counter: { n: n, text: `سؤال ${n} من ${quiz.length}` }, crumb: 'أسئلة الكيمياء · ' + sec.ar }));
});

const GLOSSARY = [
  ['Answer Reef', 'Answer Reef', 'اسم الملف الأصلي — سيبته إنجليزي زي ما هو'],
  ['Molisch test', 'اختبار موليش', 'نقل صوتي للاسم'],
  ['Barfoed test', 'اختبار بارفويد', 'نقل صوتي للاسم'],
  ['Seliwanoff test', 'اختبار سيليوانوف', 'نقل صوتي للاسم'],
  ['Fehling\'s solution', 'محلول فهلنج', 'نقل صوتي للاسم'],
  ['Molarity (M)', 'المولارية', 'مصطلح ثابت في المنهج'],
  ['Molality (m)', 'المولالية', 'مصطلح ثابت في المنهج'],
  ['Normality (N)', 'النورماتية', 'مصطلح ثابت في المنهج'],
  ['ppm', 'جزء في المليون', 'ترجمة مباشرة للمصطلح']
];
pages.push(shell(`
  <div class="gloss">
    <h2 class="gl-h">مصطلحات للمراجعة</h2>
    <p class="gl-sub" dir="ltr">Terms to double-check with Ahmed</p>
    <p class="gl-note">المصطلحات دي نقلتها باللي أعرفه؛ اللي مش متأكد منه سيبته إنجليزي جنب العربي عشان تراجعه.</p>
    <table class="gl-t">
      <thead><tr><th>English</th><th>العربي</th><th>ملاحظة</th></tr></thead>
      <tbody>${GLOSSARY.map(r => `<tr><td dir="ltr">${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody>
    </table>
  </div>`, { crumb: 'أسئلة الكيمياء · مصطلحات للمراجعة' }));

const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<link rel="stylesheet" href="silk-fonts.css">
<title>أسئلة الكيمياء — chem-q1</title>
<style>
@page{size:A4;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:#FAFAFB;font-family:'Alexandria','Tajawal',system-ui,sans-serif;color:#20202B}
.page{width:210mm;height:297mm;background:#FAFAFB;position:relative;overflow:hidden;page-break-after:always;break-after:page}
.page:last-child{page-break-after:auto}
.hd{height:17mm;background:#1B1C2F;display:flex;align-items:center;justify-content:space-between;padding:0 12mm;color:#fff}
.brand{font-size:11px;letter-spacing:3px;font-weight:700;color:#EDE7D6}
.hd-r{display:flex;align-items:center;gap:8px;font-size:11px}
.hd-r b{font-size:15px;font-weight:800}
.crumb{color:#B9B4A6;font-size:10px}
.dia{width:6px;height:6px;background:#0B8A74;transform:rotate(45deg);display:inline-block;margin-inline-start:6px}
.counter{position:absolute;top:21mm;inset-inline-start:12mm;display:flex;align-items:center;gap:7px;background:#F5F7F9;border:1px solid #E7E7EF;border-radius:999px;padding:3px 12px 3px 3px;font-size:10.5px;color:#5B5748}
.cnum{width:7mm;height:7mm;border-radius:50%;background:#DDF0EB;border:1px solid #0B8A74;display:flex;align-items:center;justify-content:center;font-weight:800;color:#0B6B59;font-size:11px}
.body{padding:24mm 12mm 6mm;height:calc(297mm - 17mm - 11mm);display:flex;flex-direction:column;justify-content:space-evenly}
.band{background:#fff;border:1px solid #E7E7EF;border-radius:3px;padding:24px 22px 26px;margin-bottom:7mm;position:relative;display:flex;flex-direction:column;justify-content:center;margin-bottom:0}

.band:before{content:"";position:absolute;top:0;bottom:0;inset-inline-end:0;width:3px;background:#0B8A74}
.band.a{background:#E9F5F2;border-color:#BFDCD5}
.band.w{background:#F4F7F7;border-color:#DCE7E4}
.band.w:before{background:#0B8A74}
.band.a:before{background:#0B8A74}
.lab{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.lb{font-size:9px;letter-spacing:1.6px;color:#9A9382;font-weight:700}
.lb-ar{font-size:10.5px;color:#6B6656;margin-inline-start:auto;font-weight:700}
.ic{width:5mm;height:5mm;border:1px solid #DCDCE7;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:8px;color:#8A8271}
.ic.ok{background:#fff;border-color:#0B8A74;color:#0B8A74}
.en{font-size:21px;line-height:1.65;margin:0;font-weight:700;color:#1F1F2B;direction:ltr;text-align:left}
.ar{font-size:16.5px;line-height:1.9;margin:9px 0 0;color:#4A4738;direction:rtl;text-align:right}
.opts{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.op{display:flex;align-items:center;gap:12px;font-size:14px;color:#3A382C;padding:11px 0}
.ol{width:8mm;height:8mm;border-radius:50%;border:1px solid #DCDCE7;display:flex;align-items:center;justify-content:center;font-size:9px;color:#7A7361;font-weight:700;flex:none}
.ot b{display:block;font-size:18px;font-weight:700}
.ot i{display:block;font-style:normal;color:#6B6656;font-size:14.5px;margin-top:3px}
.ans{font-size:24px;font-weight:800;color:#0B6B59;margin:0;direction:ltr;text-align:left}
.ans-ar{font-size:18px;font-weight:800;color:#0B6B59;margin:7px 0 0;direction:rtl;text-align:right}
.why{font-size:19px;margin-top:12px}
.why.ar{font-size:15.5px;margin-top:6px}
.cover{flex:1;display:flex;flex-direction:column;justify-content:space-between;padding:12mm 0 4mm}
.cv-k{font-size:10px;letter-spacing:2px;color:#9A9382;font-weight:700}
.cv-h{font-size:34px;margin:6px 0 10px;color:#1B1C2F;font-weight:800}
.cv-sub{font-size:11.5px;line-height:1.7;color:#4A4738;margin:0 0 4px;max-width:150mm}
.cv-stats{display:flex;gap:8px;margin:auto 0}
.st{flex:1;background:#fff;border:1px solid #E7E7EF;border-radius:4px;padding:8px 10px;text-align:center}
.st b{display:block;font-size:20px;color:#1B1C2F}
.st span{font-size:9.5px;color:#8A8271}
.cv-toc{display:grid;gap:5px}
.toc-r{display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #E7E7EF;border-radius:4px;padding:8px 11px}
.toc-n{width:6mm;height:6mm;border-radius:50%;background:#DDF0EB;border:1px solid #0B8A74;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;color:#0B6B59}
.toc-t b{display:block;font-size:11.5px;color:#1F1F2B}
.toc-t i{font-style:normal;font-size:10px;color:#6B6656}
.toc-q{margin-inline-start:auto;font-size:10px;color:#8A8271}
.divider{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding-top:0}
.dv-k{font-size:9.5px;letter-spacing:2px;color:#9A9382;font-weight:700}
.dv-h{font-size:24px;margin:8px 0 4px;color:#1B1C2F}
.dv-ar{font-size:16px;color:#4A4738;margin:0 0 14px}
.dv-note{font-size:11px;color:#5B5748;margin:0 0 3px;max-width:140mm;margin-inline:auto;line-height:1.6}
.dv-count{display:inline-flex;align-items:center;gap:8px;margin-top:12mm;background:#fff;border:1px solid #E7E7EF;border-radius:999px;padding:5px 14px;font-size:10.5px;color:#5B5748}
.gloss{flex:1;display:flex;flex-direction:column;justify-content:space-between;padding:4mm 0}
.gl-h{font-size:24px;margin:0 0 4px;color:#1B1C2F}
.gl-sub{font-size:11px;color:#9A9382;margin:0 0 10px;letter-spacing:1px}
.gl-note{font-size:11.5px;color:#4A4738;margin:0 0 10mm;line-height:1.7}
.gl-t{width:100%;border-collapse:collapse;font-size:11px}
.gl-t th{text-align:right;font-size:9.5px;letter-spacing:1px;color:#9A9382;border-bottom:1px solid #DCDCE7;padding:0 8px 6px}
.gl-t td{padding:7px 8px;border-bottom:1px solid #ECECF2;color:#3A382C;vertical-align:top}
.gl-t td[dir="ltr"]{text-align:left;font-weight:700;color:#1F1F2B}
.ft{position:absolute;bottom:0;left:0;right:0;height:11mm;display:flex;align-items:center;justify-content:space-between;padding:0 12mm;font-size:8.5px;color:#8A8271;border-top:1px solid #E7E7EF}
.pg{border:1px solid #E7E7EF;border-radius:999px;padding:2px 9px;background:#fff}
.plat{color:#0B8A74;text-decoration:none;border-bottom:1px solid #9FD3C9;padding-bottom:1px}
</style></head><body>
${pages.join('\n')}
</body></html>`;

fs.writeFileSync(path.join(ROOT, OUT), html);
console.log('wrote', OUT, 'pages', pages.length, 'questions', quiz.length);
