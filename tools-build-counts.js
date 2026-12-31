/* مسار — مولّد counts.js
   بيقرا الداتا الحقيقية ويطلع الأرقام. شغّله بعد أي تعديل في data/lessons/qbank/terms:
     node tools-build-counts.js
   مفيش أرقام مكتوبة بإيد هنا. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = __dirname;
const ctx = { window: {}, console };
ctx.window = ctx;
vm.createContext(ctx);
function load(f) {
  const p = path.join(dir, f);
  if (!fs.existsSync(p)) return;
  try { vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: f }); }
  catch (e) { console.error('skip ' + f + ': ' + e.message.slice(0, 90)); }
}
/* data-core.js فيه SUBJECTS/FILES، data-lessons.js فيه LESSONS، والباقي مكمّل */
['data-core.js', 'data-lessons.js', 'suborder.js', 'qbank.js', 'mindmaps-data.js', 'glossary-data.js'].forEach(load);
const F = ctx.FILES || [], SUB = ctx.SUBJECTS || [], QB = ctx.MASAR_QBANK || {},
      MM = ctx.MASAR_MM || {}, LESS = ctx.LESSONS || {}, TERMS = ctx.MASAR_TERMS || [];
const per = {};
function slot(id) { if (!per[id]) per[id] = { files: 0, lectures: 0, sections: 0, qfiles: 0, questions: 0, cards: 0, terms: 0, maps: 0 }; return per[id]; }
SUB.forEach(s => slot(s.id));
F.forEach(f => {
  const p = slot(f.subject);
  p.files++;
  if (f.part === 'lectures') p.lectures++;
  else if (f.part === 'questions') p.qfiles++;
  else p.sections++;
  p.questions += (QB[f.id] || []).length;
  p.cards += ((LESS[f.id] && LESS[f.id].flash) || []).length;
  if (MM[f.id]) p.maps++;
});
TERMS.forEach(t => { if (t && t.s && per[t.s]) per[t.s].terms++; });
const sum = k => Object.keys(per).reduce((a, id) => a + per[id][k], 0);
const out = {
  files: F.length,
  lectures: sum('lectures'),
  sections: sum('sections'),
  qfiles: sum('qfiles'),
  questions: sum('questions'),
  cards: sum('cards'),
  terms: sum('terms'),
  maps: Object.keys(MM).length || sum('maps'),
  perSubject: per
};
let body = '/* مسار · أعداد محسوبة من الداتا — متولّدة بـ tools-build-counts.js. متعدّلهاش بإيدك. */\n'
  + 'window.MASAR_COUNTS = ' + JSON.stringify(out, null, 1) + ';\n';
body += "\n/* إعادة حساب من الداتا المحمّلة على الصفحة — كل رقم بيتغيّر من مصدره هو بس.\n   مفيش «خد الأكبر»: لو المصدر مش محمّل على الصفحة، الرقم بيفضل زي ما counts.js ولّده. */\nwindow.MASAR_RECOUNT = function () {\n  var base = window.MASAR_COUNTS || {};\n  var F = window.FILES || (function () { try { return typeof FILES !== 'undefined' ? FILES : null; } catch (e) { return null; } })() || [];\n  var SUB = window.SUBJECTS || (function () { try { return typeof SUBJECTS !== 'undefined' ? SUBJECTS : null; } catch (e) { return null; } })() || [];\n  var QB = window.MASAR_QBANK || {}, MM = window.MASAR_MM || {}, LESS = window.LESSONS || {};\n  var TERMS = window.MASAR_TERMS;\n  var hasF = F.length > 0, hasQ = Object.keys(QB).length > 0, hasM = Object.keys(MM).length > 0,\n      hasL = Object.keys(LESS).length > 0, hasT = Array.isArray(TERMS);\n  if (!hasF && !hasQ && !hasM && !hasL && !hasT) return base;\n  var per = {}, keys = ['files', 'lectures', 'sections', 'qfiles', 'questions', 'cards', 'terms', 'maps'];\n  function slot(id) { if (!per[id]) { per[id] = {}; keys.forEach(function (k) { per[id][k] = 0; }); } return per[id]; }\n  SUB.forEach(function (s) { slot(s.id); });\n  if (hasF) {\n    F.forEach(function (f) {\n      var p = slot(f.subject); p.files++;\n      if (f.part === 'lectures') p.lectures++;\n      else if (f.part === 'questions') p.qfiles++;\n      else p.sections++;\n      if (hasQ) p.questions += (QB[f.id] || []).length;\n      if (hasL) p.cards += ((LESS[f.id] && LESS[f.id].flash) || []).length;\n      if (hasM && MM[f.id]) p.maps++;\n    });\n  }\n  if (hasT) TERMS.forEach(function (t) { if (t && t.s && per[t.s]) per[t.s].terms++; });\n  /* الدمج: الرقم من مصدره لو المصدر محمّل، وإلا من counts.js */\n  var outPer = {}, basePer = base.perSubject || {};\n  Object.keys(per).forEach(function (id) {\n    var o = {}, b = basePer[id] || {}, c = per[id];\n    keys.forEach(function (k) {\n      if (k === 'files' || k === 'lectures' || k === 'sections' || k === 'qfiles') o[k] = hasF ? c[k] : (b[k] || 0);\n      else if (k === 'questions') o[k] = (hasF && hasQ) ? c[k] : (b[k] || 0);\n      else if (k === 'cards') o[k] = (hasF && hasL) ? c[k] : (b[k] || 0);\n      else if (k === 'maps') o[k] = (hasF && hasM) ? c[k] : (b[k] || 0);\n      else o[k] = hasT ? c[k] : (b[k] || 0);\n    });\n    outPer[id] = o;\n  });\n  function tot(k) {\n    if (k === 'terms') return hasT ? TERMS.length : (base.terms || 0);\n    if (k === 'maps') return hasM ? Object.keys(MM).length : (base.maps || 0);\n    if (k === 'questions') return (hasF && hasQ) ? Object.keys(QB).reduce(function (a, id) { return a + (QB[id] || []).length; }, 0) : (base.questions || 0);\n    if (k === 'cards') return (hasF && hasL) ? F.reduce(function (a, f) { return a + (((LESS[f.id] || {}).flash) || []).length; }, 0) : (base.cards || 0);\n    if (!hasF) return base[k] || 0;\n    if (k === 'files') return F.length;\n    return F.filter(function (f) { return (f.part === 'lectures' && k === 'lectures') || (f.part === 'questions' && k === 'qfiles') || (k === 'sections' && f.part !== 'lectures' && f.part !== 'questions'); }).length;\n  }\n  var out = {};\n  keys.forEach(function (k) { out[k] = tot(k); });\n  out.perSubject = Object.keys(outPer).length ? outPer : basePer;\n  window.MASAR_COUNTS = out;\n  return out;\n};\n";
fs.writeFileSync(path.join(dir, 'counts.js'), body, 'utf8');
console.log(JSON.stringify({ files: out.files, lectures: out.lectures, sections: out.sections, qfiles: out.qfiles, questions: out.questions, cards: out.cards, terms: out.terms, maps: out.maps }));
