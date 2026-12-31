#!/usr/bin/env node
/* اختبار صلاحيات /board بعد نشر القواعد الجديدة.
   الاستخدام:
     node board-rules-test.mjs --project masar-students --token-student <ID_TOKEN> --token-admin <ID_TOKEN> [--uid-student <uid>] [--uid-admin <uid>]
   الـID_TOKEN بيتجاب من تسجيل دخول حقيقي (مش من عندي).
   الاختبارات:
     1) الطالب يقرا /board/<uid تاني>  → لازم يرفض (403)
     2) الطالب يقرا /board/<uid بتاعه> → لازم ينجح
     3) الأدمن يقرا /board/<uid طالب>  → لازم ينجح
     4) الأدمن يقرا /board/<uid طالب>/private/state → لازم ينجح
     5) الطالب يقرا /board/<uid تاني>/private/state → لازم يرفض
     6) المتصدرين: قراءة /board?pageSize=200&orderBy=points → لازم ترجع صفوف
*/
const args = process.argv.slice(2);
const get = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const project = get('project', 'masar-students');
const ts = get('token-student'), ta = get('token-admin');
const uidS = get('uid-student'), uidA = get('uid-admin', 'admin-uid');
if (!ts || !ta) { console.error('لازم --token-student و --token-admin'); process.exit(2); }

const BASE = `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents`;
async function hit(path, token) {
  const r = await fetch(`${BASE}/${path}`, { headers: { Authorization: 'Bearer ' + token } });
  return { status: r.status, ok: r.ok, body: r.ok ? await r.json() : await r.text() };
}
const rows = [];
function check(name, want, got) { rows.push({ name, want, got: got.status, pass: want === got.status }); }

(async () => {
  const target = uidS ? `board/${uidS}` : 'board';
  check('طالب يقرا لوحة طالب تاني', 403, await hit(`board/${uidA}`, ts));
  if (uidS) check('طالب يقرا لوحته', 200, await hit(`board/${uidS}`, ts));
  check('أدمن يقرا لوحة طالب', 200, await hit(`board/${uidA}`, ta));
  check('أدمن يقرا private', 200, await hit(`board/${uidA}/private/state`, ta));
  check('طالب يقرا private لغيره', 403, await hit(`board/${uidA}/private/state`, ts));
  const lb = await hit('board?pageSize=200&orderBy=points%20desc', ts);
  check('المتصدرين (200 صف) للطالب', 200, lb);
  if (lb.ok) rows.push({ name: 'عدد صفوف المتصدرين', want: '>0', got: (lb.body.documents || []).length, pass: (lb.body.documents || []).length > 0 });

  console.log(JSON.stringify(rows, null, 1));
  const bad = rows.filter(r => !r.pass);
  console.log(bad.length ? `FAILED ${bad.length}` : 'ALL PASS');
  process.exit(bad.length ? 1 : 0);
})();
