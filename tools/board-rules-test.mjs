#!/usr/bin/env node
/* اختبار صلاحيات /board بعد نشر القواعد الجديدة.
   الاستخدام:
     node board-rules-test.mjs --project masar-students --token-student <ID_TOKEN> --token-admin <ID_TOKEN> [--uid-student <uid>] [--uid-admin <uid>]
   الـID_TOKEN بيتجاب من تسجيل دخول حقيقي (مش من عندي).
   الاختبارات:
     1) الطالب يقرا /users/<uid تاني>  → لازم يرفض (403)  ← ده اللي فيه آخر ظهور
     2) الطالب يقرا /users/<uid بتاعه> → لازم ينجح
     3) الأدمن يقرا /users/<uid طالب>  → لازم ينجح
     4) المتصدرين: /board?pageSize=200&orderBy=points للطالب → 200 وصوف > 0
     5) الطالب يقرا /board/<uid تاني> → مسموح (الحقول العامة بس)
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
  check('طالب يقرا مستخدم تاني (فيه آخر ظهور)', 403, await hit(`users/${uidA}`, ts));
  if (uidS) check('طالب يقرا مستنده', 200, await hit(`users/${uidS}`, ts));
  check('أدمن يقرا مستخدم طالب', 200, await hit(`users/${uidA}`, ta));
  check('طالب يقرا لوحة غيره (حقول عامة)', 200, await hit(`board/${uidA}`, ts));
  const lb = await hit('board?pageSize=200&orderBy=points%20desc', ts);
  check('المتصدرين (200 صف) للطالب', 200, lb);
  if (lb.ok) rows.push({ name: 'عدد صفوف المتصدرين', want: '>0', got: (lb.body.documents || []).length, pass: (lb.body.documents || []).length > 0 });

  console.log(JSON.stringify(rows, null, 1));
  const bad = rows.filter(r => !r.pass);
  console.log(bad.length ? `FAILED ${bad.length}` : 'ALL PASS');
  process.exit(bad.length ? 1 : 0);
})();
