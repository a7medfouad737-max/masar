#!/usr/bin/env node
/* مسار — فحص محتوى آلي قبل النشر.
   بيمشي على صفحات الموقع وبيطلع تحذيرات (مش بيفشل البناء إلا لو فيه خطأ حقيقي). */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';

const ROOT = process.cwd();
const AR_DIGITS = /[\u0660-\u0669]/;
const problems = [];
const warn = (file, msg) => problems.push({ file, msg });

const pages = readdirSync(ROOT).filter(f => f.endsWith('.html') && !f.startsWith('preview-') && !f.includes('.preflip'));

for (const page of pages) {
  const src = readFileSync(join(ROOT, page), 'utf8');
  const text = src.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ');

  if (!/<html[^>]+lang="ar"/.test(src)) warn(page, 'مفيش lang="ar" على <html>');
  if (!/<html[^>]+dir="rtl"/.test(src)) warn(page, 'مفيش dir="rtl" على <html>');

  for (const m of text.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt=/.test(m[0])) warn(page, 'صورة من غير alt: ' + m[0].slice(0, 70));
    if (!/\bloading=/.test(m[0])) warn(page, 'صورة من غير loading= (الأفضل lazy): ' + m[0].slice(0, 70));
  }

  for (const m of text.matchAll(/\b(href|src)="([^"#?]+)(\?[^"]*)?"/g)) {
    const target = m[2];
    if (/^(https?:|mailto:|tel:|data:|javascript:|\/\/)/.test(target)) continue;
    if (!existsSync(join(ROOT, target))) warn(page, `ملف مش موجود: ${target}`);
  }

  const body = text.replace(/<[^>]+>/g, ' ');
  if (AR_DIGITS.test(body)) {
    const sample = body.match(/.{0,25}[\u0660-\u0669].{0,25}/)[0].replace(/\s+/g, ' ').trim();
    warn(page, 'أرقام هندية في نص الصفحة: «' + sample + '»');
  }

  const ids = [...text.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  const seen = new Set(), dup = new Set();
  for (const id of ids) { if (seen.has(id)) dup.add(id); seen.add(id); }
  if (dup.size) warn(page, 'id مكرر: ' + [...dup].slice(0, 4).join(' · '));

  if (/#0{3}|#111|#000|#1[0-9a-f]{5}\b/i.test(src) && /background[^;]*#0/i.test(src)) {
    warn(page, 'خلفية غامقة محتملة (الموقع فاتح دايمًا)');
  }
}

const byFile = new Map();
for (const p of problems) {
  if (!byFile.has(p.file)) byFile.set(p.file, []);
  byFile.get(p.file).push(p.msg);
}

let total = 0;
for (const [file, msgs] of [...byFile.entries()].sort()) {
  console.log(`\n${file} — ${msgs.length}`);
  for (const m of msgs.slice(0, 12)) { console.log('  · ' + m); total++; }
  if (msgs.length > 12) { console.log(`  · … و${msgs.length - 12} كمان`); total++; }
}
console.log(`\nإجمالي: ${problems.length} ملاحظة في ${byFile.size} صفحة (${pages.length} صفحة اتفحصت).`);
process.exit(0);
