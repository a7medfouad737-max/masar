/* مسار — داشبورد التقدّم الأسبوعي (آخر ٧ أيام) */
(function () {
  'use strict';
  var head = document.getElementById('dhead'), body = document.getElementById('dbody'), foot = document.getElementById('dfoot');
  if (!head || !body) return;

  var num = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); };
  var clean = function (h) { return String(h || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); };
  var S = {};
  try { S = JSON.parse(localStorage.getItem('masar.v1') || '{}'); } catch (e) { S = {}; }
  var sessions = S.sessions || [], mist = S.mist || {}, done = S.done || {}, visits = S.visits || [];

  var DAY = 86400000;
  var now = new Date();
  var startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  var from = startOfToday - 6 * DAY;

  var WD = ['أحد', 'اثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'];
  var days = [];
  for (var i = 6; i >= 0; i--) {
    var d = new Date(from + i * DAY);
    days.push({ t: from + i * DAY, label: num(d.getDate()), wd: WD[d.getDay()], today: i === 6, n: 0, q: 0, ok: 0 });
  }
  var win = sessions.filter(function (s) { return s.ts >= from; });
  win.forEach(function (s) {
    var idx = Math.floor((new Date(s.ts).setHours(0, 0, 0, 0) - from) / DAY);
    if (idx >= 0 && idx < 7) { days[idx].n++; days[idx].q += (s.n || 0); days[idx].ok += (s.score || 0); }
  });

  var totQ = win.reduce(function (a, s) { return a + (s.n || 0); }, 0);
  var totOk = win.reduce(function (a, s) { return a + (s.score || 0); }, 0);
  var acc = totQ ? Math.round(totOk / totQ * 100) : 0;

  // per subject accuracy inside the window
  var bySub = {};
  win.forEach(function (s) {
    var f = (window.FILES || []).filter(function (x) { return x.id === s.id; })[0];
    var sid = f ? f.subject : '';
    if (!sid) return;
    bySub[sid] = bySub[sid] || { ok: 0, n: 0 };
    bySub[sid].n += (s.n || 0); bySub[sid].ok += (s.score || 0);
  });
  var subRows = Object.keys(bySub).map(function (sid) {
    var s = (window.SUBJECTS || []).filter(function (x) { return x.id === sid; })[0];
    return { id: sid, name: s ? s.name : sid, ok: bySub[sid].ok, n: bySub[sid].n, pct: bySub[sid].n ? Math.round(bySub[sid].ok / bySub[sid].n * 100) : 0 };
  }).sort(function (a, b) { return a.pct - b.pct; });

  // streak: consecutive days (ending today or yesterday) with a session or a visit
  var active = {};
  sessions.forEach(function (s) { active[new Date(s.ts).toDateString()] = 1; });
  visits.forEach(function (v) { var d = new Date(v + 'T12:00:00'); active[d.toDateString()] = 1; });
  var streak = 0, cur = new Date(startOfToday);
  if (!active[cur.toDateString()]) cur = new Date(startOfToday - DAY);
  while (active[cur.toDateString()]) { streak++; cur = new Date(cur.getTime() - DAY); }

  var mistWeek = Object.keys(mist).filter(function (k) { return (mist[k].ts || 0) >= from; }).length;
  var doneWeek = Object.keys(done).length;

  document.title = 'تقدّمك · مسار';
  var maxQ = Math.max(1, Math.max.apply(null, days.map(function (d) { return d.q; })));

  head.innerHTML = '<div class="lhead"><div class="kicker">آخر ٧ أيام</div><h1>تقدّمك الأسبوعي</h1>' +
    '<div class="meta"><span class="chip">' + num(win.length) + ' جلسة</span>' +
    '<span class="chip">' + num(totQ) + ' سؤال</span>' +
    '<span class="chip">' + num(acc) + '٪ دقة</span>' +
    '<span class="chip">' + num(streak) + ' يوم متواصل</span></div></div>';

  var bars = days.map(function (d) {
    var h = Math.round(d.q / maxQ * 100);
    return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px">' +
      '<b style="font-size:12px;font-weight:800;color:' + (d.q ? 'var(--ink)' : 'var(--ink-soft)') + '">' + num(d.q) + '</b>' +
      '<div style="height:90px;width:100%;display:flex;align-items:flex-end"><i style="display:block;width:100%;height:' + Math.max(3, h) + '%;border-radius:8px 8px 3px 3px;background:' + (d.q ? '#C77D2E' : 'rgba(35,35,91,.12)') + '"></i></div>' +
      '<span style="font-size:11px;font-weight:700;color:' + (d.today ? 'var(--terra)' : 'var(--ink-soft)') + '">' + d.label + '</span>' +
      '<span style="font-size:9px;color:var(--ink-soft)">' + (d.today ? 'النهاردة' : d.wd) + '</span></div>';
  }).join('');

  var rows = subRows.map(function (r) {
    return '<div style="display:flex;align-items:center;gap:9px;margin:8px 0;font-size:13px">' +
      '<span style="flex:0 0 38%;font-weight:700;color:var(--ink)">' + r.name + '</span>' +
      '<span style="flex:1;height:9px;border-radius:9px;background:rgba(35,35,91,.09);overflow:hidden"><i style="display:block;height:100%;width:' + r.pct + '%;background:' + (r.pct >= 70 ? '#3E8E5A' : r.pct >= 40 ? '#C77D2E' : '#C8533A') + '"></i></span>' +
      '<span style="flex:0 0 auto;font-weight:800;color:' + (r.pct >= 70 ? '#3E8E5A' : r.pct >= 40 ? '#C77D2E' : '#C8533A') + '">' + num(r.pct) + '٪</span></div>';
  }).join('');

  var weak = subRows.length ? subRows[0] : null;

  body.innerHTML =
    '<div class="qcard" style="margin:0 0 16px">' +
      '<div style="font-size:13px;font-weight:800;color:var(--terra);margin-bottom:10px">أسئلة كل يوم</div>' +
      '<div style="display:flex;gap:6px;align-items:flex-end">' + bars + '</div>' +
    '</div>' +
    '<div class="qcard" style="margin:0 0 16px">' +
      '<div style="font-size:13px;font-weight:800;color:var(--terra);margin-bottom:6px">الدقة لكل مادة</div>' +
      (rows || '<div style="font-size:13px;color:var(--ink-soft)">لسه مفيش كويزات في آخر ٧ أيام.</div>') +
      (weak && weak.n ? '<div style="margin-top:12px;font-size:13px;color:var(--ink-soft)">أضعف مادة: <b style="color:var(--terra)">' + weak.name + ' (' + num(weak.pct) + '٪)</b> — <a href="lastday.html?subject=' + weak.id + '" style="color:var(--terra);font-weight:800;text-decoration:none">راجع آخر يوم</a></div>' : '') +
    '</div>' +
    '<div class="qcard" style="display:flex;gap:10px;text-align:center">' +
      '<div style="flex:1"><b style="display:block;font-size:26px;color:var(--ink)">' + num(totOk) + '</b><span style="font-size:11px;color:var(--ink-soft)">إجابة صح</span></div>' +
      '<div style="flex:1"><b style="display:block;font-size:26px;color:#C8533A">' + num(mistWeek) + '</b><span style="font-size:11px;color:var(--ink-soft)">غلطة في دفترك</span></div>' +
      '<div style="flex:1"><b style="display:block;font-size:26px;color:#2F7D4F">' + num(doneWeek) + '</b><span style="font-size:11px;color:var(--ink-soft)">درس خلصته</span></div>' +
    '</div>' +
    '<div class="qcard" style="text-align:center;margin-top:16px">' +
      '<a class="btn terra" style="width:100%;margin-bottom:8px" href="exam.html">امتحان محاكاة</a>' +
      '<a class="btn ghost" style="width:100%" href="mistakes.html">دفتر الأخطاء</a>' +
    '</div>';

  if (foot) foot.innerHTML = window.footerHTML ? window.footerHTML() : '';
})();
