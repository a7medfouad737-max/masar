/* مسار — بند ٨: خريطة ذهنية تفاعلية
   بدل صورة ثابتة: فروع تتقفل وتتفتح، وكل نقطة ليها «فهمتها» بتتحفظ على الجهاز،
   وزوم. الصورة للتحميل لسه موجودة من mmap.js.
   الخريطة مصممة على قواعد أحمد: كل نقطة جملة كاملة فيها المعلومة، ٣–٥ فروع. */
(function () {
  'use strict';
  var KEY = 'masar.v1';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(S) { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function id() { var m = location.search.match(/[?&]id=([^&]+)/); return m ? decodeURIComponent(m[1]) : ''; }

  var CSS = '.mmi-zoom{display:flex;gap:8px;align-items:center;justify-content:flex-end;margin:0 2px 10px}'
    + '.mmi-zoom button{width:38px;height:38px;border-radius:12px;border:2px solid #151515;background:#fff;'
    + 'font:900 16px Tajawal,sans-serif;cursor:pointer;box-shadow:2px 2px 0 #151515}'
    + '.mmi-zoom span{font:800 12px Tajawal,sans-serif;color:#6B6558;min-width:48px;text-align:center}'
    + '.mmi-stage{overflow:hidden}'
    + '.mmi-canvas{transform-origin:top center;transition:transform .18s}'
    + '.mmi-center{background:#23235B;color:#fff;border:3px solid #151515;border-radius:16px;padding:12px 14px;'
    + 'font:900 15px/1.5 Tajawal,sans-serif;box-shadow:4px 4px 0 #151515;text-align:center;margin-bottom:12px}'
    + '.mmi-br{background:#fff;border:2.5px solid #151515;border-radius:14px;margin:10px 0;box-shadow:3px 3px 0 #151515;overflow:hidden}'
    + '.mmi-h{display:flex;align-items:center;gap:8px;padding:11px 12px;cursor:pointer;background:#FFF3D6}'
    + '.mmi-h .n{flex:0 0 24px;height:24px;border-radius:50%;background:#C0532B;color:#fff;display:inline-flex;'
    + 'align-items:center;justify-content:center;font:900 12px Tajawal,sans-serif}'
    + '.mmi-h b{flex:1;font:900 14px/1.4 Tajawal,sans-serif;color:#151515}'
    + '.mmi-h .c{font:800 11px Tajawal,sans-serif;color:#6B6558;white-space:nowrap}'
    + '.mmi-h .x{font:900 13px Tajawal,sans-serif;color:#151515}'
    + '.mmi-br.closed .mmi-h{background:#F1EADC}'
    + '.mmi-items{display:block}'
    + '.mmi-br.closed .mmi-items{display:none}'
    + '.mmi-it{display:flex;gap:9px;align-items:flex-start;padding:10px 12px;border-top:2px dashed #EFE6D5}'
    + '.mmi-t{flex:0 0 26px;height:26px;border-radius:50%;border:2px solid #151515;background:#fff;cursor:pointer;'
    + 'font:900 13px Tajawal,sans-serif;display:inline-flex;align-items:center;justify-content:center;margin-top:1px}'
    + '.mmi-it.on .mmi-t{background:#1F6F4A;color:#fff;border-color:#1F6F4A}'
    + '.mmi-it p{margin:0;font:700 13.5px/1.7 Tajawal,sans-serif;color:#23211D}'
    + '.mmi-it.on p{color:#4A453F}'
    + '.mmi-bar{display:flex;align-items:center;gap:8px;margin:10px 2px 0;font:800 12px Tajawal,sans-serif;color:#6B6558}'
    + '.mmi-bar i{flex:1;height:10px;border-radius:99px;background:#EFE6D5;border:2px solid #151515;overflow:hidden;display:block}'
    + '.mmi-bar i b{display:block;height:100%;background:#1F6F4A}';

  function injectCSS() {
    if (document.getElementById('mmiCSS')) return;
    var s = document.createElement('style'); s.id = 'mmiCSS'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function render(host, m, key) {
    var S = load(); S.mm = S.mm || {};
    var seen = S.mm[key] || {};
    var total = 0, done = 0;

    var branches = (m.branches || []).slice(0, 6).map(function (b, bi) {
      var items = (b.items || []).slice(0, 8);
      var got = items.filter(function (t, i) { return seen[bi + ':' + i]; }).length;
      total += items.length; done += got;
      return '<div class="mmi-br" data-bi="' + bi + '">'
        + '<div class="mmi-h" role="button" tabindex="0"><span class="n">' + ar(bi + 1) + '</span>'
        + '<b>' + esc(b.title || '') + '</b>'
        + '<span class="c"><bdi dir="ltr">' + ar(got) + '/' + ar(items.length) + '</bdi></span><span class="x">−</span></div>'
        + '<div class="mmi-items">' + items.map(function (t, i) {
          var on = !!seen[bi + ':' + i];
          return '<div class="mmi-it' + (on ? ' on' : '') + '" data-k="' + bi + ':' + i + '">'
            + '<span class="mmi-t" role="button" tabindex="0" aria-label="فهمتها">' + (on ? '✓' : '') + '</span>'
            + '<p>' + esc(t) + '</p></div>';
        }).join('') + '</div></div>';
    }).join('');

    host.innerHTML = '<div class="mmi-zoom"><button type="button" id="mmiOut" aria-label="تصغير">−</button>'
      + '<span id="mmiPct"><bdi dir="ltr">١٠٠٪</bdi></span><button type="button" id="mmiIn" aria-label="تكبير">+</button></div>'
      + '<div class="mmi-stage"><div class="mmi-canvas" id="mmiCanvas">'
      + '<div class="mmi-center">' + esc(m.center || 'الخريطة') + '</div>' + branches + '</div></div>'
      + '<div class="mmi-bar"><span id="mmiCount"><bdi dir="ltr">' + ar(done) + '</bdi> من <bdi dir="ltr">' + ar(total) + '</bdi></span>'
      + '<i><b id="mmiFill" style="width:' + (total ? Math.round(done / total * 100) : 0) + '%"></b></i>'
      + '<span>فهمت</span></div>';

    function recount() {
      var d = 0, t = 0;
      host.querySelectorAll('.mmi-it').forEach(function (el) { t++; if (el.classList.contains('on')) d++; });
      var c = host.querySelector('#mmiCount'), f = host.querySelector('#mmiFill');
      if (c) c.innerHTML = '<bdi dir="ltr">' + ar(d) + '</bdi> من <bdi dir="ltr">' + ar(t) + '</bdi>';
      if (f) f.style.width = (t ? Math.round(d / t * 100) : 0) + '%';
    }

    host.querySelectorAll('.mmi-h').forEach(function (h) {
      h.onclick = function () {
        var br = h.parentNode;
        br.classList.toggle('closed');
        h.querySelector('.x').textContent = br.classList.contains('closed') ? '+' : '−';
      };
      h.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); h.click(); } };
    });

    host.querySelectorAll('.mmi-it').forEach(function (row) {
      row.querySelector('.mmi-t').onclick = function (ev) {
        ev.stopPropagation();
        var k = row.dataset.k, on = !row.classList.contains('on');
        row.classList.toggle('on', on);
        row.querySelector('.mmi-t').textContent = on ? '✓' : '';
        var S2 = load(); S2.mm = S2.mm || {}; S2.mm[key] = S2.mm[key] || {};
        if (on) S2.mm[key][k] = 1; else delete S2.mm[key][k];
        save(S2);
        var bi = k.split(':')[0];
        var br = host.querySelector('.mmi-br[data-bi="' + bi + '"]');
        if (br) {
          var its = br.querySelectorAll('.mmi-it'), g = 0;
          its.forEach(function (x) { if (x.classList.contains('on')) g++; });
          br.querySelector('.c').innerHTML = '<bdi dir="ltr">' + ar(g) + '/' + ar(its.length) + '</bdi>';
        }
        recount();
      };
    });

    var scale = 1;
    function setScale(v) {
      scale = Math.max(0.7, Math.min(1.6, v));
      var c = host.querySelector('#mmiCanvas');
      if (c) c.style.transform = 'scale(' + scale + ')';
      var p = host.querySelector('#mmiPct');
      if (p) p.innerHTML = '<bdi dir="ltr">' + ar(Math.round(scale * 100)) + '٪</bdi>';
    }
    host.querySelector('#mmiIn').onclick = function () { setScale(scale + 0.15); };
    host.querySelector('#mmiOut').onclick = function () { setScale(scale - 0.15); };
  }

  function mount() {
    var host = document.getElementById('mmHost');
    if (!host || host.querySelector('.mmi-canvas')) return;
    var M = window.MASAR_MM || {};
    var key = id() || Object.keys(M)[0];
    var m = M[key];
    if (!m) return;
    if (!m.center) m.center = key;
    injectCSS();
    var t = document.getElementById('mmTitle');
    if (t && m.center) t.textContent = m.center;
    render(host, m, key);
    var hint = document.querySelector('.mm-hint');
    if (hint) hint.textContent = 'دوس على أي فرع يقفل أو يفتح، ودوس على الدايرة جنب أي نقطة لما تفهمها — بتتحفظ على جهازك.';
  }

  var tries = 0;
  (function wait() {
    var host = document.getElementById('mmHost');
    if (host && host.children.length) { mount(); return; }
    if (tries++ < 40) setTimeout(wait, 150);
  })();
})();
