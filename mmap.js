/* مسار — الخريطة الذهنية للمحاضرة (رسم واحد كامل + تنزيل صورة) */
(function () {
  'use strict';

  var W = 560, PAD = 20;
  var INK = '#23235B', SOFT = '#4A4A72', CREAM = '#FFF7ED', PAPER = '#FFFDF9';
  var COLORS = ['#D9553A', '#2E8B7A', '#4B5EA8', '#C08227', '#8A5A9E', '#B4571F'];
  var FONT = "'Tajawal','Noto Sans Arabic',system-ui,sans-serif";


  var SUBJ = { quality:'الجودة', rights:'حقوق الإنسان', anatomy:'التشريح', infection:'مكافحة العدوى',
    physics:'الفيزياء', mechanics:'الميكانيكا', chem:'الكيمياء', math:'الرياضيات' };
  var NUM = { l1:'محاضرة ١', l2:'محاضرة ٢', l3:'محاضرة ٣', l4:'محاضرة ٤', l5:'محاضرة ٥', l6:'محاضرة ٦',
    l7:'محاضرة ٧', l8:'محاضرة ٨', s1:'سكشن ١', s2:'سكشن ٢', s3:'سكشن ٣', s4:'سكشن ٤',
    q1:'أسئلة ١', q2:'أسئلة ٢', 'l2-cf':'محاضرة ٢' };
  function lessonLabel(key) {
    var p = String(key).split('-');
    var sub = SUBJ[p[0]] || '';
    var tail = p.slice(1).join('-');
    return sub + (NUM[tail] ? ' — ' + NUM[tail] : '');
  }

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }

  var meas = document.createElement('canvas').getContext('2d');
  function wrap(text, font, maxW) {
    meas.font = font;
    var words = String(text || '').split(/\s+/), lines = [], line = '';
    for (var i = 0; i < words.length; i++) {
      var t = line ? line + ' ' + words[i] : words[i];
      if (meas.measureText(t).width > maxW && line) { lines.push(line); line = words[i]; }
      else line = t;
    }
    if (line) lines.push(line);
    return lines.length ? lines : [''];
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function layout(m) {
    var titleFont = '700 33px ' + FONT;
    var headFont = '700 28px ' + FONT;
    var itemFont = '600 24px ' + FONT;
    var innerW = W - PAD * 2 - 40;

    var titleLines = wrap(m.center || '', titleFont, innerW - 30).slice(0, 3);
    var titleH = 40 + titleLines.length * 42;

    var branches = (m.branches || []).map(function (b) {
      var items = [];
      (b.items || []).slice(0, 6).forEach(function (t) {
        items.push(wrap(t, itemFont, innerW - 26));
      });
      return { title: b.title || '', k: b.k || '', items: items };
    });

    var y = PAD;
    var centerY = y; y += titleH + 26;
    branches.forEach(function (b) {
      b.y = y;
      var h = 50; // header
      b.items.forEach(function (ls) { h += ls.length * 34 + 10; });
      b.h = h + 16;
      y += b.h + 14;
    });
    return {
      titleLines: titleLines, titleH: titleH, titleY: centerY,
      branches: branches, height: Math.max(y + PAD, 400),
      fonts: { title: titleFont, head: headFont, item: itemFont, innerW: innerW }
    };
  }

  function draw(m, scale) {
    scale = scale || 2;
    var L = layout(m);
    var cv = document.createElement('canvas');
    cv.width = W * scale; cv.height = L.height * scale;
    var ctx = cv.getContext('2d');
    ctx.scale(scale, scale);

    // background
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, W, L.height);
    // soft top glow
    var g = ctx.createRadialGradient(W - 60, 0, 20, W - 60, 0, 520);
    g.addColorStop(0, 'rgba(253,235,221,.85)'); g.addColorStop(1, 'rgba(253,235,221,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.min(520, L.height));

    // center node
    ctx.fillStyle = INK;
    roundRect(ctx, PAD, L.titleY, W - PAD * 2, L.titleH, 26); ctx.fill();
    ctx.fillStyle = '#FFF3E2'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = L.fonts.title;
    L.titleLines.forEach(function (ln, i) {
      ctx.fillText(ln, W / 2, L.titleY + 40 + i * 42 + 4);
    });

    // connector spine
    var spineX = W - PAD - 14;
    ctx.strokeStyle = 'rgba(35,35,91,.20)'; ctx.lineWidth = 3;
    var firstY = L.titleY + L.titleH, lastB = L.branches[L.branches.length - 1];
    if (lastB) {
      ctx.beginPath();
      ctx.moveTo(spineX, firstY);
      ctx.lineTo(spineX, lastB.y + 25);
      ctx.stroke();
    }

    // branches
    L.branches.forEach(function (b, i) {
      var col = COLORS[i % COLORS.length];
      // elbow
      ctx.strokeStyle = col; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(spineX, b.y + 25);
      ctx.lineTo(W - PAD - 4, b.y + 25);
      ctx.stroke();

      // card
      ctx.fillStyle = PAPER;
      ctx.strokeStyle = 'rgba(35,35,91,.10)'; ctx.lineWidth = 1.5;
      roundRect(ctx, PAD, b.y, W - PAD * 2 - 18, b.h, 22); ctx.fill(); ctx.stroke();

      // header strip
      ctx.save();
      roundRect(ctx, PAD, b.y, W - PAD * 2 - 18, 50, 22); ctx.clip();
      ctx.fillStyle = col; ctx.globalAlpha = 0.13; ctx.fillRect(PAD, b.y, W - PAD * 2 - 18, 50);
      ctx.restore();
      ctx.fillStyle = col;
      roundRect(ctx, W - PAD - 24, b.y + 15, 7, 22, 3); ctx.fill();

      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillStyle = INK; ctx.font = L.fonts.head;
      ctx.fillText(b.title, W - PAD - 40, b.y + 26);

      // items
      var iy = b.y + 64;
      ctx.font = L.fonts.item;
      b.items.forEach(function (lines) {
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(W - PAD - 34, iy + 11, 5, 0, 7); ctx.fill();
        ctx.fillStyle = SOFT;
        lines.forEach(function (ln, k) {
          ctx.fillText(ln, W - PAD - 50, iy + 13 + k * 34);
        });
        iy += lines.length * 34 + 10;
      });
    });

    return cv;
  }

  function download(cv, name) {
    try {
      cv.toBlob(function (blob) {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = name + '.png';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      }, 'image/png');
    } catch (e) {}
  }

  function id() {
    var m = location.search.match(/[?&]id=([^&]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }

  function mount() {
    var host = document.getElementById('mmHost');
    if (!host) return;
    var M = window.MASAR_MM || {};
    var key = id() || Object.keys(M)[0];
    var m = M[key];
    if (m && /^محتوى المحاضرة|^المحاضرة$|^محاضرة$/.test(String(m.center || '').trim())) m.center = lessonLabel(key);
    if (!m) { host.innerHTML = '<p style="color:#4A4A72;font-weight:700">مفيش خريطة للمحاضرة دي لسه.</p>'; return; }

    var cv = draw(m, 2);
    cv.style.width = '100%'; cv.style.height = 'auto';
    cv.style.display = 'block'; cv.style.borderRadius = '18px';
    cv.style.boxShadow = '0 12px 30px -18px rgba(35,35,91,.35)';
    host.innerHTML = '';
    host.appendChild(cv);

    var t = document.getElementById('mmTitle');
    if (t) t.textContent = m.center || 'الخريطة الذهنية';

    var dl = document.getElementById('mmDl');
    if (dl) dl.onclick = function () { download(draw(m, 3), 'masar-mindmap-' + key); };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else setTimeout(mount, 200);
})();
