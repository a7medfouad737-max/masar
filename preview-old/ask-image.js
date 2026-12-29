/* مسار — المدرّس بيشوف الصور (بند ٤)
   زرار صورة جوه شيت «اسأل مسار»: بيصغّر الصورة على canvas ويبعتها لـApps Script (askimg)
   اللي بيبعتها لـGemini vision مع محتوى المحاضرة. المفتاح على السيرفر ومش بيوصل للصفحة. */
(function () {
  'use strict';
  var VISION = 'https://script.google.com/macros/s/AKfycbzXZ4ng7fn3w0r4G6RmGYS26g9eiD_deYS6Fs0hBA_DLOCKnCwMjxAsgEx_oVE9JfpMTg/exec';

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  function lessonId() {
    try {
      var m = location.search.match(/[?&]id=([^&]+)/);
      if (m) return decodeURIComponent(m[1]);
      var s = location.search.match(/[?&]subject=([^&]+)/);
      if (s) return '';
    } catch (e) {}
    return '';
  }

  function ctxText() {
    var out = '';
    try {
      var id = lessonId();
      var S = window.MASAR_SUMM || {};
      var arr = id && S[id];
      if (arr && arr.length) {
        out = arr.map(function (x) {
          if (x == null) return '';
          if (typeof x === 'string') return x;
          if (typeof x === 'object') return [x.en, x.ar, x.t, x.a].filter(function (v) { return typeof v === 'string' && v; }).join('\n');
          return String(x);
        }).join('\n');
      }
      if (!out) {
        var T = (window.MASAR_TERMS || []).filter(function (t) { return id ? t.id === id : false; });
        out = T.slice(0, 80).map(function (t) {
          return (t.en || '') + (t.ar ? ' — ' + t.ar : '') + (t.def ? ': ' + t.def : '');
        }).join('\n');
      }
      /* عنوان المحاضرة بس، ومش بنستخدم h1 لأن h1 في الصفحات التانية اسم الموقع «مسار» */
      var t = document.getElementById('ltitle');
      if (t && out) out = t.textContent.trim() + '\n' + out;
    } catch (e) {}
    return out.slice(0, 12000);
  }

  /* تصغير الصورة قبل الإرسال: أقصى ضلع ١٠٢٤px، JPEG 0.82 */
  function shrink(file, cb) {
    var fr = new FileReader();
    fr.onload = function () {
      var img = new Image();
      img.onload = function () {
        var max = 1024, w = img.width, h = img.height;
        if (Math.max(w, h) > max) { var k = max / Math.max(w, h); w = Math.round(w * k); h = Math.round(h * k); }
        var c = document.createElement('canvas');
        c.width = w; c.height = h;
        var x = c.getContext('2d');
        x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
        x.drawImage(img, 0, 0, w, h);
        var url = c.toDataURL('image/jpeg', 0.82);
        cb({ b64: url.split(',')[1], url: url, w: w, h: h });
      };
      img.onerror = function () { cb(null); };
      img.src = fr.result;
    };
    fr.onerror = function () { cb(null); };
    fr.readAsDataURL(file);
  }

  function send(q, img, done) {
    var ctl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var to = setTimeout(function () { if (ctl) ctl.abort(); }, 40000);
    fetch(VISION, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'askimg', q: q, img: img.b64, mime: 'image/jpeg', ctx: ctxText() }),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) { return r.json(); })
      .then(function (d) { clearTimeout(to); done(null, d); })
      ['catch'](function () { clearTimeout(to); done('net'); });
  }

  function hook(wrap) {
    if (!wrap) return;
    var inp = wrap.querySelector('#askInput');
    var goBtn = wrap.querySelector('#askGo');
    var row = wrap.querySelector('.ask-in');
    var body = document.getElementById('askBody');
    if (!inp || !goBtn || !row || !body) return;

    var strip = wrap.querySelector('.ask-imgstrip');
    var btn = wrap.querySelector('#askImgBtn');
    var file = wrap.querySelector('#askImgFile');

    if (!btn) {
      file = document.createElement('input');
      file.type = 'file'; file.id = 'askImgFile'; file.accept = 'image/*'; file.style.display = 'none';
      btn = document.createElement('button');
      btn.id = 'askImgBtn'; btn.type = 'button'; btn.textContent = '📷';
      btn.setAttribute('aria-label', 'صوّر سؤال أو سلايد');
      btn.style.cssText = 'background:#23235B;padding:0 12px;font-size:18px;line-height:1';
      strip = document.createElement('div');
      strip.className = 'ask-imgstrip';
      row.insertBefore(btn, goBtn);
      row.parentNode.insertBefore(strip, row);
      row.parentNode.appendChild(file);

      btn.onclick = function () { file.click(); };
      file.onchange = function () {
        var f = file.files && file.files[0];
        if (!f) return;
        strip.innerHTML = '<span class="ask-imgload">بجهّز الصورة…</span>';
        shrink(f, function (im) {
          if (!im) { strip.innerHTML = '<span class="ask-imgload">مش عارف أقرا الصورة دي</span>'; return; }
          wrap.__askImg = im;
          strip.innerHTML = '<span class="ask-imgchip"><img alt="" src="' + im.url + '">'
            + '<b>صورة جاهزة</b><i>' + ar(im.w) + '×' + ar(im.h) + '</i>'
            + '<button type="button" class="ask-imgx" aria-label="شيل الصورة">✕</button></span>';
          strip.querySelector('.ask-imgx').onclick = function () { wrap.__askImg = null; strip.innerHTML = ''; file.value = ''; };
          inp.focus();
        });
      };
    }

    if (goBtn.__askH && goBtn.onclick === goBtn.__askH) return; /* متسلك بالفعل */
    var orig = goBtn.onclick;
    goBtn.__askH = function () {
      var im = wrap.__askImg;
      if (!im) { if (orig) orig.call(goBtn); return; }
      var q = (inp.value || '').trim();
      wrap.__askImg = null;
      strip.innerHTML = '';
      if (file) file.value = '';
      body.innerHTML = '<div class="ask-card ask-me"><b>سؤالك عن الصورة</b>'
        + '<img alt="" src="' + im.url + '" style="width:100%;border-radius:10px;margin:8px 0;display:block">'
        + (q ? '<span>' + esc(q) + '</span>' : '<span>اشرح اللي في الصورة دي من المحتوى.</span>')
        + '</div><div class="ask-card" id="askVisionWait"><span class="ask-dots">بص في الصورة وبجهّز الشرح…</span></div>';
      send(q, im, function (err, d) {
        var w = document.getElementById('askVisionWait');
        if (!w) return;
        if (err || !d || !d.ok || !d.text) {
          w.className = 'ask-card ask-bad';
          w.textContent = 'مش عارف أجاوب على الصورة دلوقتي. جرّب تاني، أو اكتب سؤالك بالكلام.';
          return;
        }
        w.className = 'ask-card ask-ok';
        w.textContent = d.text;
      });
    };
    goBtn.onclick = goBtn.__askH;
  }

  var CSS = '.ask-imgstrip:empty{display:none}'
    + '.ask-imgstrip{padding:8px 12px 0;background:#FFF6E9}'
    + '.ask-imgchip{display:flex;align-items:center;gap:8px;background:#fff;border:2px solid #151515;border-radius:12px;padding:6px 8px;box-shadow:3px 3px 0 #151515}'
    + '.ask-imgchip img{width:46px;height:46px;object-fit:cover;border-radius:8px;border:2px solid #151515}'
    + '.ask-imgchip b{font:800 12.5px Tajawal,sans-serif}'
    + '.ask-imgchip i{font:700 11px Tajawal,sans-serif;color:#6B6558;font-style:normal}'
    + '.ask-imgchip .ask-imgx{margin-inline-start:auto;border:2px solid #151515;background:#fff;border-radius:9px;width:28px;height:28px;font-weight:900;cursor:pointer}'
    + '.ask-imgload{font:700 12.5px Tajawal,sans-serif;color:#6B6558}'
    + '.ask-me span{display:block;font:700 13.5px Tajawal,sans-serif}'
    + '.ask-me b{display:block;font:800 12px Tajawal,sans-serif;color:#C0532B;margin-bottom:2px}'
    + '.ask-ok{background:#EAF7EF;border-color:#1F6F4A!important}'
    + '.ask-bad{background:#FDECEC;border-color:#B23A48!important}';

  function injectCSS() {
    if (document.getElementById('askImgCSS')) return;
    var s = document.createElement('style');
    s.id = 'askImgCSS'; s.textContent = CSS;
    document.documentElement.appendChild(s);
  }

  /* الشيت بيتفتح ويقفل — بنمسك الزرار كل مرة يتفتح */
  function tick() {
    var wrap = document.querySelector('.ask-sheet');
    if (wrap && wrap.classList.contains('on')) {
      injectCSS();
      hook(wrap);
    }
  }
  setInterval(tick, 400);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(tick, 600); });
  else setTimeout(tick, 600);
  window.MASAR_ASKIMG = hook;
})();
