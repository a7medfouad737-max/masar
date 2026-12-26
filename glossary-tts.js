/* مسار — القاموس الناطق (بند ٥)
   زرار نطق جنب كل مصطلح إنجليزي. الصوت بيتولّد من Gemini TTS عن طريق Apps Script
   (المفتاح على السيرفر). الملف بيتكاش في الذاكرة عشان ميبعتش نفس المصطلح مرتين. */
(function () {
  'use strict';
  var TTS = 'https://script.google.com/macros/s/AKfycbzXZ4ng7fn3w0r4G6RmGYS26g9eiD_deYS6Fs0hBA_DLOCKnCwMjxAsgEx_oVE9JfpMTg/exec';
  var cache = {};        /* term -> dataURL */
  var pending = {};      /* term -> true */
  var player = null;
  var currentBtn = null;

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }

  /* ملفات الصوت المتولّدة مقدماً (mp3) — بتتحمّل مرة واحدة لكل مادة */
  var bundle = null, bundleLoading = false, bundleWait = [];
  function subjId() {
    var m = location.search.match(/[?&]subject=([^&]+)/);
    if (m) return decodeURIComponent(m[1]);
    return '';
  }
  function withBundle(cb) {
    if (bundle) { cb(bundle); return; }
    bundleWait.push(cb);
    if (bundleLoading) return;
    bundleLoading = true;
    var sub = subjId();
    if (!sub) { bundle = {}; flush(); return; }
    var sc = document.createElement('script');
    sc.src = 'glossary-audio-' + sub + '.js?v=1';
    sc.onload = function () { bundle = (window.MASAR_AUDIO && window.MASAR_AUDIO[sub]) || {}; flush(); };
    sc.onerror = function () { bundle = {}; flush(); };
    document.head.appendChild(sc);
    function flush() { bundleLoading = false; var w = bundleWait; bundleWait = []; w.forEach(function (f) { f(bundle); }); }
  }

  /* صوت الجهاز — فوري ومن غير نت أو حصة */
  function deviceVoice(term) {
    try {
      if (!window.speechSynthesis) return false;
      var vs = window.speechSynthesis.getVoices() || [];
      if (!vs.length) return false;
      var u = new SpeechSynthesisUtterance(term);
      u.lang = 'en-US'; u.rate = 0.9;
      var v = vs.filter(function (x) { return /en[-_]/i.test(x.lang); })[0];
      if (v) u.voice = v;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  function say(term, btn) {
    if (cache[term]) { play(cache[term], btn); return; }
    if (pending[term]) return;
    /* ١) ملف متولّد مقدماً  ٢) صوت الجهاز  ٣) Gemini */
    withBundle(function (b) {
      if (b[term]) { cache[term] = b[term]; play(cache[term], btn); return; }
      if (deviceVoice(term)) { pulse(btn); return; }
      gemini(term, btn);
    });
  }

  function pulse(btn) {
    btn.classList.add('playing');
    btn.textContent = '❚❚';
    var t = Math.max(1200, 400 + String(btn.dataset.term || '').length * 120);
    setTimeout(function () { btn.classList.remove('playing'); btn.textContent = '▶'; }, t);
  }

  function gemini(term, btn) {
    pending[term] = true;
    btn.classList.add('busy');
    btn.textContent = '…';
    fetch(TTS, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'tts', text: term, s1: 'Host A', s2: 'Host B', v1: 'Kore', v2: 'Puck' })
    }).then(function (r) { return r.json(); })
      .then(function (d) {
        pending[term] = false;
        btn.classList.remove('busy');
        btn.textContent = '▶';
        if (!d || !d.ok || !d.audio) { fail(btn); return; }
        cache[term] = 'data:audio/wav;base64,' + d.audio;
        play(cache[term], btn);
      })['catch'](function () { pending[term] = false; btn.classList.remove('busy'); btn.textContent = '▶'; fail(btn); });
  }

  function fail(btn) {
    btn.classList.add('err');
    btn.textContent = '✕';
    btn.setAttribute('aria-label', 'الصوت مش متاح دلوقتي');
    setTimeout(function () { btn.classList.remove('err'); btn.textContent = '▶'; }, 1800);
  }

  function play(url, btn) {
    try {
      if (player) { player.pause(); player = null; }
      if (currentBtn) currentBtn.classList.remove('playing');
      player = new Audio(url);
      currentBtn = btn;
      btn.classList.add('playing');
      btn.textContent = '❚❚';
      var done = function () { btn.classList.remove('playing'); btn.textContent = '▶'; currentBtn = null; player = null; };
      player.onended = done;
      /* لو المتصفح منع التشغيل التلقائي أو الصوت مقفل، الزرار ميفضلش عالق */
      setTimeout(function () { if (currentBtn === btn && player && (player.paused || player.ended)) done(); }, 4000);
      var pr = player.play();
      if (pr && pr['catch']) pr['catch'](function () { done(); });
    } catch (e) { fail(btn); }
  }

  function decorate() {
    var cards = document.querySelectorAll('.gl-card');
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      if (c.querySelector('.gl-say')) continue;
      var head = c.querySelector('.gl-h');
      var en = c.querySelector('.gl-en');
      if (!head || !en) continue;
      var term = (en.textContent || '').trim();
      if (!term) continue;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'gl-say';
      b.textContent = '▶';
      b.setAttribute('aria-label', 'انطق ' + term);
      b.dataset.term = term;
      b.onclick = function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        say(this.dataset.term, this);
      };
      head.appendChild(b);
    }
  }

  var CSS = '.gl-say{margin-inline-start:auto;flex:0 0 auto;width:34px;height:34px;border:2px solid #151515;border-radius:50%;'
    + 'background:#F5B301;color:#151515;font:900 13px/1 Tajawal,sans-serif;cursor:pointer;box-shadow:2px 2px 0 #151515;'
    + 'display:inline-flex;align-items:center;justify-content:center;padding:0}'
    + '.gl-say.busy{background:#fff}'
    + '.gl-say.playing{background:#1F6F4A;color:#fff}'
    + '.gl-say.err{background:#FDECEC;color:#B23A48;border-color:#B23A48}'
    + '.gl-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap}'
    + '@media (max-width:400px){.gl-say{width:36px;height:36px;font-size:14px}}';

  function injectCSS() {
    if (document.getElementById('glSayCSS')) return;
    var s = document.createElement('style');
    s.id = 'glSayCSS'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function boot() {
    injectCSS();
    decorate();
    try {
      var list = document.getElementById('glList');
      if (list) new MutationObserver(decorate).observe(list, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 300); });
  else setTimeout(boot, 300);
  window.MASAR_SAY = say;
})();
