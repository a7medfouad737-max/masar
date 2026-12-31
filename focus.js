/* مسار — ميزة «وضع التركيز»: مؤقت ٢٥ دقيقة وجلساتك على مدار الأسبوع */
(function () {
  'use strict';
  var head = document.getElementById('fchead'), body = document.getElementById('fcbody');
  if (!head || !body) return;

  var FK = 'masar.focus.v1', WORK = 25 * 60, BREAK = 5 * 60, DAY = 86400000;
  var AR_D = ['حد', 'اتنين', 'تلاتا', 'أربعا', 'خميس', 'جمعة', 'سبت'];
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '0123456789'[+d]; }); }
  function load() { try { return JSON.parse(localStorage.getItem(FK) || '{}'); } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(FK, JSON.stringify(o)); } catch (e) { } }
  function mmss(s) { var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? '0' + m : m) + ':' + (r < 10 ? '0' + r : r); }

  var F = load();
  F.sessions = F.sessions || [];
  var st = { mode: 'work', left: WORK, on: false, timer: null, started: 0, endAt: 0 };
  var TK = 'masar.focus.run.v1';
  function saveRun() { try { localStorage.setItem(TK, JSON.stringify({ mode: st.mode, left: st.left, on: st.on, endAt: st.endAt })); } catch (e) { } }
  function loadRun() { try { var r = JSON.parse(localStorage.getItem(TK) || 'null'); return r && typeof r.left === 'number' ? r : null; } catch (e) { return null; } }

  head.innerHTML = '<div class="fc-head">'
    + '<a class="fc-back" href="index.html">→ الرئيسية</a>'
    + '<h1 class="fc-h1">وضع التركيز</h1>'
    + '<p class="fc-sub">٢٥ دقيقة على محاضرة واحدة، وبعدها ٥ دقايق بريك. الجلسات اللي تخلصها بتتسجل، وتشوف أسبوعك كله تحت.</p>'
    + '</div>';

  body.innerHTML = '<div class="fc-card">'
    + '<div class="fc-clock" id="fcClock">25:00</div>'
    + '<div class="fc-state" id="fcState">جاهز — ٢٥ دقيقة تركيز</div>'
    + '<div class="fc-btns">'
    +   '<button class="fc-btn" id="fcGo" type="button">ابدأ</button>'
    +   '<button class="fc-btn ghost" id="fcReset" type="button">صفّر</button>'
    + '</div></div>'
    + '<div class="fc-h2"><b>أسبوعك</b><span id="fcTotal"></span></div>'
    + '<div class="fc-week"><div class="fc-bars" id="fcBars"></div>'
    +   '<div class="fc-stat">'
    +     '<div class="fc-s"><b id="fcCount">٠</b><span>جلسة</span></div>'
    +     '<div class="fc-s"><b id="fcMins">٠</b><span>دقيقة تركيز</span></div>'
    +     '<div class="fc-s"><b id="fcBest">٠</b><span>أطول جلسة</span></div>'
    +   '</div></div>'
    + '<p class="fc-note">الجلسة بتتسجل لوحدها لما المؤقت يخلص. لو سبت الصفحة والوقت خلص، بنسجّل اللي فات من الوقت.</p>';

  function weekBars() {
    var now = new Date(), out = [];
    for (var i = 6; i >= 0; i--) {
      var d = new Date(now.getTime() - i * DAY);
      var k = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      var mins = 0;
      F.sessions.forEach(function (s) {
        var sd = new Date(s.t);
        if (sd.getFullYear() + '-' + (sd.getMonth() + 1) + '-' + sd.getDate() === k) mins += s.m;
      });
      out.push({ label: AR_D[d.getDay()], mins: mins, today: i === 0 });
    }
    return out;
  }

  function drawWeek() {
    var w = weekBars(), max = Math.max.apply(null, w.map(function (x) { return x.mins; }).concat([25]));
    var el = document.getElementById('fcBars');
    if (!el) return;
    el.innerHTML = w.map(function (x) {
      var h = Math.max(4, Math.round(x.mins / max * 100));
      return '<div class="fc-b' + (x.today ? ' on' : '') + '"><em>' + (x.mins ? ar(x.mins) : '') + '</em>'
        + '<i style="height:' + h + '%"></i><span>' + x.label + '</span></div>';
    }).join('');
    var total = w.reduce(function (a, b) { return a + b.mins; }, 0);
    var count = F.sessions.filter(function (s) { return Date.now() - s.t < 7 * DAY; }).length;
    var best = F.sessions.reduce(function (a, s) { return Math.max(a, s.m || 0); }, 0);
    var t = document.getElementById('fcTotal'); if (t) t.textContent = ar(total) + ' دقيقة';
    document.getElementById('fcCount').textContent = ar(count);
    document.getElementById('fcMins').textContent = ar(total);
    document.getElementById('fcBest').textContent = ar(best);
  }

  function paint() {
    var c = document.getElementById('fcClock'), s = document.getElementById('fcState');
    c.textContent = mmss(Math.max(0, st.left));
    c.className = 'fc-clock' + (st.on ? (st.mode === 'work' ? ' run' : ' brk') : '');
    s.textContent = st.mode === 'work'
      ? (st.on ? 'شغال — ركّز في محاضرة واحدة' : 'جاهز — ٢٥ دقيقة تركيز')
      : (st.on ? 'بريك ٥ دقايق — قوم اتحرك' : 'بريك ٥ دقايق');
  }

  function tick() {
    /* الوقت محسوب من الساعة مش من عدّاد — فالمؤقت بيكمل صح لو الشاشة اتقفلت أو التاب اتجمّد */
    if (st.on && st.endAt) st.left = Math.max(0, Math.round((st.endAt - Date.now()) / 1000));
    else st.left--;
    if (st.left <= 0) {
      if (st.mode === 'work') {
        var mins = Math.round((WORK - Math.max(0, st.left)) / 60) || 25;
        F.sessions.push({ t: Date.now(), m: WORK / 60 });
        save(F);
        drawWeek();
        st.mode = 'break'; st.left = BREAK; st.on = false; st.endAt = 0; saveRun();
        clearInterval(st.timer);
        paint();
        return;
      }
      st.mode = 'work'; st.left = WORK; st.on = false; st.endAt = 0; saveRun(); clearInterval(st.timer); paint();
      return;
    }
    paint();
  }

  document.getElementById('fcGo').onclick = function () {
    st.on = !st.on;
    this.textContent = st.on ? 'وقّف' : 'كمّل';
    if (st.on) {
      if (!st.left) st.left = st.mode === 'work' ? WORK : BREAK;
      st.endAt = Date.now() + st.left * 1000;
      st.timer = setInterval(tick, 1000);
      tick();
    } else {
      if (st.endAt) st.left = Math.max(0, Math.round((st.endAt - Date.now()) / 1000));
      st.endAt = 0;
      clearInterval(st.timer);
    }
    saveRun();
    paint();
  };
  document.getElementById('fcReset').onclick = function () {
    clearInterval(st.timer);
    st = { mode: 'work', left: WORK, on: false, timer: null, started: 0, endAt: 0 };
    saveRun();
    document.getElementById('fcGo').textContent = 'ابدأ';
    paint();
  };

  (function restoreRun() {
    var r = loadRun();
    if (!r) { paint(); return; }
    st.mode = r.mode === 'break' ? 'break' : 'work';
    st.on = !!r.on;
    st.endAt = r.endAt || 0;
    st.left = r.on && st.endAt ? Math.max(0, Math.round((st.endAt - Date.now()) / 1000)) : (r.left || WORK);
    if (st.on && st.left > 0) {
      document.getElementById('fcGo').textContent = 'وقّف';
      st.timer = setInterval(tick, 1000);
    } else if (st.on && st.left <= 0) {
      st.on = false; st.left = st.mode === 'work' ? WORK : BREAK; st.endAt = 0;
    }
  })();

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && st.on) { tick(); }
  });

  paint();
  drawWeek();
})();
