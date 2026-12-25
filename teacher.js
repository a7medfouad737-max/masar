/* مسار — المدرّس المساعد جوه صفحة المحاضرة.
   بيسأل الـApps Script proxy (JSONP) والـproxy بيسأل Gemini بالمفتاح اللي على السيرفر.
   المفتاح عمره ما بيوصل للصفحة. */
(function () {
  'use strict';

  /* لينك النشر بتاع Apps Script — بيتحط بعد النشر */
  var PROXY = 'https://script.google.com/macros/s/AKfycbyfh5Y7a9D1uzMEmXV-1K82huOH1vsb6jPShJnQ5MtlWat2kUn5pj9Y1tM5v7x36KEGbw/exec';

  var n = 0;
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  function lessonId() {
    try {
      var m = location.search.match(/[?&]id=([^&]+)/);
      if (m) return decodeURIComponent(m[1]);
      if (window.CUR && window.CUR.id) return window.CUR.id;
    } catch (e) {}
    return '';
  }

  function ctxText(id) {
    var out = '';
    try {
      var S = window.MASAR_SUMM || {};
      var arr = S[id];
      if (arr && arr.length) {
        out = arr.map(function (x) {
          if (x == null) return '';
          if (typeof x === 'string') return x;
          if (typeof x === 'object') {
            return [x.en, x.ar, x.t, x.a].filter(function (v) { return typeof v === 'string' && v; }).join('\n');
          }
          return String(x);
        }).join('\n');
      }
    } catch (e) {}
    var t = document.getElementById('ltitle') || document.querySelector('h1');
    if (t) out = t.textContent.trim() + '\n' + out;
    return out.slice(0, 4000);
  }

  function ask(q, ctx, done) {
    var cb = '__masarT' + (++n) + '_' + Date.now();
    var s = document.createElement('script');
    var timer = setTimeout(function () { cleanup(); done('timeout'); }, 25000);
    function cleanup() {
      clearTimeout(timer);
      try { delete window[cb]; } catch (e) { window[cb] = null; }
      if (s.parentNode) s.parentNode.removeChild(s);
    }
    window[cb] = function (r) {
      cleanup();
      if (!r || !r.ok) { done('err:' + ((r && r.err) || 'x')); return; }
      done(null, r.text || '');
    };
    s.onerror = function () { cleanup(); done('net'); };
    s.src = PROXY + (PROXY.indexOf('?') < 0 ? '?' : '&') +
      'action=ask&callback=' + encodeURIComponent(cb) +
      '&q=' + encodeURIComponent(q) + '&ctx=' + encodeURIComponent(ctx);
    document.body.appendChild(s);
  }

  function mount() {
    if (!PROXY) return;
    var id = lessonId();
    if (!id) return;
    if (document.getElementById('teachCard')) return;
    var head = document.getElementById('lhead');
    if (!head) return;

    var st = document.createElement('style');
    st.textContent =
      '.tc-card{background:#0f1b2d;border:1px solid #1e3550;border-radius:16px;padding:14px;margin:16px 0;direction:rtl}' +
      '.tc-h{display:flex;align-items:center;gap:8px;margin-bottom:4px}' +
      '.tc-h b{color:#eaf2ff;font-size:15px}' +
      '.tc-s{color:#8fa6c2;font-size:12px;margin-bottom:10px}' +
      '.tc-in{width:100%;box-sizing:border-box;background:#0a1421;border:1px solid #23405e;border-radius:10px;' +
      'color:#eaf2ff;padding:10px;font:inherit;font-size:14px;min-height:44px;resize:vertical}' +
      '.tc-row{display:flex;gap:8px;margin-top:8px;align-items:center}' +
      '.tc-b{background:#2f6df6;color:#fff;border:0;border-radius:10px;padding:10px 18px;font:inherit;font-weight:700;cursor:pointer}' +
      '.tc-b:disabled{opacity:.55}' +
      '.tc-a{margin-top:12px;padding:12px;border-radius:12px;background:#0a1421;border:1px solid #23405e;' +
      'color:#dbe8f7;font-size:14px;line-height:1.85;white-space:pre-wrap;display:none}' +
      '.tc-a.on{display:block}' +
      '.tc-e{color:#ffb4a8}';
    document.head.appendChild(st);

    var card = el('div', 'tc-card');
    card.id = 'teachCard';
    var h = el('div', 'tc-h');
    h.appendChild(el('b', null, '🤖 اسأل المدرّس'));
    card.appendChild(h);
    card.appendChild(el('div', 'tc-s', 'بيجاوب من محتوى المحاضرة دي بس'));

    var inp = el('textarea', 'tc-in');
    inp.id = 'tcQ';
    inp.placeholder = 'اكتب سؤالك… مثال: يعني إيه؟ / ليه؟';
    card.appendChild(inp);

    var row = el('div', 'tc-row');
    var btn = el('button', 'tc-b', 'اسأل');
    btn.type = 'button';
    var hint = el('span', 'tc-s', '');
    row.appendChild(btn);
    row.appendChild(hint);
    card.appendChild(row);

    var ans = el('div', 'tc-a');
    ans.id = 'tcA';
    card.appendChild(ans);

    var audio = document.getElementById('audioCard');
    if (audio && audio.parentNode === head) head.insertBefore(card, audio.nextSibling);
    else head.appendChild(card);

    btn.onclick = function () {
      var q = (inp.value || '').trim();
      if (!q) { inp.focus(); return; }
      btn.disabled = true;
      hint.textContent = 'بيفكر…';
      ans.className = 'tc-a';
      ask(q, ctxText(id), function (err, text) {
        btn.disabled = false;
        hint.textContent = '';
        ans.className = 'tc-a on';
        if (err) {
          ans.innerHTML = '';
          ans.appendChild(el('span', 'tc-e', err === 'timeout'
            ? 'السؤال خد وقت طويل. جرّب تاني.'
            : 'مش قادر أوصل للمدرّس دلوقتي. جرّب تاني بعد شوية.'));
          return;
        }
        ans.textContent = text;
      });
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else setTimeout(mount, 300);
  window.addEventListener('load', function () { setTimeout(mount, 600); });
})();
