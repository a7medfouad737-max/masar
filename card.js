/* مسار — ميزة «كارت إنجاز»: كارت بأرقامك الحقيقية تشاركه */
(function () {
  'use strict';
  var head = document.getElementById('kchead'), body = document.getElementById('kcbody');
  if (!head || !body) return;

  function ar(n) { return String(n); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* صفحة الكارت للمشاركة: من غير زر «اسأل مسار» العايم */
  (function () {
    var kill = function () {
      var f = document.querySelector('.ask-fab');
      if (f) f.style.setProperty('display', 'none', 'important');
    };
    kill(); document.addEventListener('DOMContentLoaded', kill);
    setTimeout(kill, 600); setTimeout(kill, 1800); setTimeout(kill, 3500);
  })();

  var FILES = window.FILES || [], LESSONS = window.LESSONS || {};
  var S = {};
  try { S = JSON.parse(localStorage.getItem('masar.v1') || '{}') || {}; } catch (e) { S = {}; }
  S.done = S.done || {}; S.quiz = S.quiz || {}; S.cards = S.cards || {}; S.visits = S.visits || []; S.sessions = S.sessions || [];

  function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function streak() {
    var days = S.visits.slice().sort(), run = 0, d = new Date(today());
    for (;;) {
      var k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      if (days.indexOf(k) >= 0) { run++; d.setDate(d.getDate() - 1); } else break;
    }
    return run;
  }
  function quizAvg() {
    var v = Object.keys(S.quiz).map(function (k) { return (S.quiz[k] || {}).best || 0; });
    return v.length ? Math.round(v.reduce(function (a, b) { return a + b; }, 0) / v.length) : 0;
  }
  function cardsSeen() {
    var n = 0; Object.keys(S.cards).forEach(function (k) { n += Object.keys(S.cards[k] || {}).length; });
    return n;
  }
  function minutes() {
    var m = 0;
    S.sessions.forEach(function (x) { m += (x && (x.min || x.minutes || 25)) || 25; });
    return m;
  }

  var done = Object.keys(S.done).length;
  var total = FILES.length || 1;
  var pct = Math.round(done / total * 100);
  var quizN = Object.keys(S.quiz).length;
  var avg = quizAvg();
  var st = streak();
  var cs = cardsSeen();
  var mins = minutes();
  var name = 'طالب مسار';
  try {
    var sess = JSON.parse(localStorage.getItem('masar.session') || '{}') || {};
    if (sess.name) name = sess.name;
    if (sess.displayName) name = sess.displayName;
  } catch (e) { }
  var MON = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var now = new Date();
  var dateStr = now.getDate() + ' ' + MON[now.getMonth()] + ' ' + now.getFullYear();

  head.innerHTML = '<div class="kc-head">'
    + '<a class="kc-back" href="index.html">→ الرئيسية</a>'
    + '<h1 class="kc-h1">كارت إنجاز</h1>'
    + '<p class="kc-sub">كارت بأرقامك الحقيقية على مسار — تشاركه مع نفسك أو مع صحابك.</p>'
    + '</div>';

  body.innerHTML = '<div class="kc-card" id="kcCard">'
    + '<div class="kc-brand"><span>مسار · MASAR</span><span>من المنهج <bdi dir="rtl">' + ar(pct) + '٪</bdi></span></div>'
    + '<div class="kc-name">' + esc(name) + '</div>'
    + '<div class="kc-date">' + esc(dateStr) + '</div>'
    + '<div class="kc-big"><b>' + ar(done) + '</b><span>محاضرة خلّصتها من ' + ar(total) + '</span></div>'
    + '<div class="kc-grid">'
    + '<div class="kc-cell"><i>سلسلة الأيام</i><b>' + ar(st) + ' يوم</b></div>'
    + '<div class="kc-cell"><i>كويزات خلّصتها</i><b>' + ar(quizN) + '</b></div>'
    + '<div class="kc-cell"><i>متوسط الكويزات</i><b><bdi dir="rtl">' + ar(avg) + '٪</bdi></b></div>'
    + '<div class="kc-cell"><i>بطاقات مذاكرة</i><b>' + ar(cs) + '</b></div>'
    + '</div>'
    + '<div class="kc-foot">' + (mins ? ar(mins) + ' دقيقة تركيز · ' : '') + 'اتحسبت من نشاطك على مسار.</div>'
    + '</div>'
    + '<div class="kc-actions">'
    + '<button class="kc-btn" id="kcShare">شارك الكارت</button>'
    + '<button class="kc-btn ghost" id="kcSave">حمّل الصورة</button>'
    + '</div>'
    + '<p class="kc-note">الأرقام دي من تقدّمك الحقيقي — لو لسه مفتحتش محاضرات كتير، الكارت هيفضل فاضي شوية لحد ما تذاكر.</p>';

  function shareText() {
    return 'أنا خلّصت ' + done + ' محاضرة من ' + total + ' على مسار (' + pct + '٪)، سلسلة ' + st + ' يوم، ومتوسط كويزاتي ' + avg + '٪.';
  }

  var share = document.getElementById('kcShare');
  if (share) share.onclick = function () {
    var txt = shareText();
    if (navigator.share) { navigator.share({ title: 'كارت إنجازي على مسار', text: txt, url: location.origin + location.pathname }).catch(function () { }); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { share.textContent = 'اتنسخ ✓'; setTimeout(function () { share.textContent = 'شارك الكارت'; }, 1600); });
  };

  var save = document.getElementById('kcSave');
  if (save) save.onclick = function () {
    var W = 1080, H = 1350, c = document.createElement('canvas');
    c.width = W; c.height = H;
    var g = c.getContext('2d');
    var grad = g.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#2A2A66'); grad.addColorStop(.55, '#3B2A8C'); grad.addColorStop(1, '#2C3790');
    g.fillStyle = grad; g.fillRect(0, 0, W, H);
    g.direction = 'rtl';
    g.textAlign = 'right';
    g.fillStyle = 'rgba(255,255,255,.9)';
    g.font = '700 34px "Cairo", "Tajawal", system-ui, sans-serif';
    g.fillText('مسار · MASAR', W - 70, 110);
    g.textAlign = 'left';
    g.fillText(ar(pct) + '٪ من المنهج', 70, 110);
    g.textAlign = 'right';
    g.fillStyle = '#fff';
    g.font = '800 64px "Cairo", "Tajawal", system-ui, sans-serif';
    g.fillText(name, W - 70, 240);
    g.fillStyle = 'rgba(255,255,255,.75)';
    g.font = '400 30px "Cairo", "Tajawal", system-ui, sans-serif';
    g.fillText(dateStr, W - 70, 300);
    g.fillStyle = '#fff';
    g.font = '800 150px "Cairo", "Tajawal", system-ui, sans-serif';
    g.fillText(ar(done), W - 70, 480);
    g.fillStyle = 'rgba(255,255,255,.85)';
    g.font = '400 34px "Cairo", "Tajawal", system-ui, sans-serif';
    g.fillText('محاضرة خلّصتها من ' + ar(total), W - 70, 540);
    var rows = [['سلسلة الأيام', ar(st) + ' يوم'], ['كويزات خلّصتها', ar(quizN)], ['متوسط الكويزات', ar(avg) + '٪'], ['بطاقات مذاكرة', ar(cs)]];
    rows.forEach(function (r, i) {
      var y = 660 + i * 150;
      g.fillStyle = 'rgba(255,255,255,.12)';
      g.beginPath(); g.roundRect ? g.roundRect(W - 70 - 440, y - 70, 440, 120, 24) : g.rect(W - 70 - 440, y - 70, 440, 120); g.fill();
      g.fillStyle = 'rgba(255,255,255,.8)';
      g.font = '400 26px "Cairo", "Tajawal", system-ui, sans-serif';
      g.fillText(r[0], W - 100, y - 20);
      g.fillStyle = '#fff';
      g.font = '800 44px "Cairo", "Tajawal", system-ui, sans-serif';
      g.fillText(r[1], W - 100, y + 34);
    });
    g.fillStyle = 'rgba(255,255,255,.7)';
    g.font = '400 26px "Cairo", "Tajawal", system-ui, sans-serif';
    g.fillText('اتحسبت من نشاطي على مسار', W - 70, H - 80);
    var a = document.createElement('a');
    a.download = 'masar-card.png';
    a.href = c.toDataURL('image/png');
    a.click();
    save.textContent = 'اتحمّلت ✓';
    setTimeout(function () { save.textContent = 'حمّل الصورة'; }, 1600);
  };
})();
