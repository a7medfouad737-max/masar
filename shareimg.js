/* مسار — «مشاركة الملخص كصورة»: بيرسم كارت صورة فيه عنوان المحاضرة ونقط الملخص،
   وبيشاركه من الموبايل (أو ينزّله لو المشاركة مش متاحة). */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined' || typeof MASAR_SUMM === 'undefined') return;

  var W = 1080, PAD = 72;

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }

  function wrap(ctx, text, maxW) {
    var words = String(text).split(/\s+/), lines = [], line = '';
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = words[i]; }
      else line = test;
    }
    if (line) lines.push(line);
    return lines;
  }

  function build(id) {
    var f = (typeof FILES !== 'undefined' ? FILES.filter(function (x) { return x.id === id; })[0] : null) || {};
    var s = (typeof SUBJECTS !== 'undefined' ? SUBJECTS.filter(function (x) { return x.id === f.subject; })[0] : null) || {};
    var pts = MASAR_SUMM[id] || [];
    var L = LESSONS[id] || {};
    var title = (L.titleAr || f.title || '').replace(/^شرح /, '').replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });

    var cv = document.createElement('canvas');
    var ctx = cv.getContext('2d');
    var bodyFont = '600 34px Tajawal, system-ui, sans-serif';
    var headFont = '800 52px Tajawal, system-ui, sans-serif';
    var smallFont = '500 28px Tajawal, system-ui, sans-serif';

    /* قياس الطول المطلوب */
    ctx.font = bodyFont;
    var lines = [];
    pts.forEach(function (p) {
      if (p && typeof p === 'object') {
        lines.push({ en: wrap(ctx, p.en || '', W - PAD * 2 - 46), ar: wrap(ctx, p.ar || '', W - PAD * 2 - 46) });
      } else {
        lines.push({ ar: wrap(ctx, p, W - PAD * 2 - 46) });
      }
    });
    var height = 300;
    lines.forEach(function (o) {
      height += ((o.en ? o.en.length : 0) + (o.ar ? o.ar.length : 0)) * 56 + 40;
    });
    height += 190;
    cv.width = W; cv.height = height;

    /* الخلفية */
    ctx.fillStyle = '#FFFDF8';
    ctx.fillRect(0, 0, W, height);
    ctx.fillStyle = '#23235B';
    ctx.fillRect(0, 0, W, 12);

    /* العنوان */
    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#6B655C';
    ctx.font = smallFont;
    ctx.fillText((s.name || '') + ' · ملخص المحاضرة', W - PAD, 96);

    ctx.fillStyle = '#151515';
    ctx.font = headFont;
    var tl = wrap(ctx, title, W - PAD * 2);
    var y = 172;
    tl.forEach(function (l) { ctx.fillText(l, W - PAD, y); y += 66; });

    /* خط فاصل */
    ctx.fillStyle = '#E6DFD2';
    ctx.fillRect(PAD, y - 18, W - PAD * 2, 3);
    y += 30;

    /* النقط */
    lines.forEach(function (o, i) {
      ctx.fillStyle = '#1F6F4A';
      ctx.font = '800 34px Tajawal, system-ui, sans-serif';
      ctx.textAlign = 'right';
      ctx.direction = 'rtl';
      ctx.fillText(ar(i + 1) + '.', W - PAD, y);
      ctx.fillStyle = '#1B1B1B';
      if (o.en) {
        ctx.direction = 'ltr';
        ctx.textAlign = 'left';
        ctx.font = '600 34px Tajawal, system-ui, sans-serif';
        o.en.forEach(function (l) { ctx.fillText(l, PAD, y); y += 52; });
      }
      if (o.ar) {
        ctx.direction = 'rtl';
        ctx.textAlign = 'right';
        ctx.font = '500 34px Tajawal, system-ui, sans-serif';
        ctx.fillStyle = '#4A453D';
        o.ar.forEach(function (l) { ctx.fillText(l, W - PAD - 46, y); y += 52; });
      }
      y += 40;
    });

    /* التذييل */
    ctx.fillStyle = '#23235B';
    ctx.fillRect(0, height - 118, W, 118);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 34px Tajawal, system-ui, sans-serif';
    ctx.fillText('مسار — موقع أحمد فؤاد الدراسي', W - PAD, height - 46);
    ctx.direction = 'ltr';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#C9CBE8';
    ctx.font = '500 26px Tajawal, system-ui, sans-serif';
    ctx.fillText('a7medfouad737-max.github.io/masar', PAD, height - 46);

    return cv;
  }

  function share(id, btn) {
    var old = btn.textContent;
    btn.textContent = 'بيجهّز الصورة…';
    var fonts = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    fonts.then(function () {
      var cv = build(id);
      cv.toBlob(function (blob) {
        if (!blob) { btn.textContent = old; return; }
        var name = 'masar-summary-' + id + '.png';
        var file = null;
        try { file = new File([blob], name, { type: 'image/png' }); } catch (e) { file = null; }
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: 'ملخص المحاضرة', text: 'ملخص من مسار' })
            .catch(function () {}).then(function () { btn.textContent = old; });
        } else {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = name;
          document.body.appendChild(a);
          a.click();
          setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 3000);
          btn.textContent = 'اتنزلت الصورة';
          setTimeout(function () { btn.textContent = old; }, 2500);
        }
      }, 'image/png');
    });
  }

  function mount(id) {
    if (!MASAR_SUMM[id] || !MASAR_SUMM[id].length) return;
    if (document.getElementById('shareImgBtn')) return;
    var host = document.querySelector('.reading');
    if (!host) return;
    var all = host.querySelectorAll('*');
    var target = null;
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (e.children.length) continue;
      if ((e.textContent || '').indexOf('ملخص المحاضرة') >= 0) { target = e; break; }
    }
    if (!target) return false;
    var b = document.createElement('button');
    b.id = 'shareImgBtn';
    b.className = 'sh-img';
    b.type = 'button';
    b.textContent = '📷 شارك الملخص كصورة';
    b.onclick = function () { share(id, b); };
    target.insertAdjacentElement('afterend', b);
    return true;
  }

  function mountRetry(id) {
    var tries = 0;
    (function loop() {
      if (mount(id)) return;
      if (tries++ < 25) setTimeout(loop, 200);
    })();
  }

  /* للاختبار والمراجعة: يرسم الكارت ويرجّعه */
  window.__masarShareImg = build;

  document.addEventListener('masar:lesson', function (e) {
    var id = e.detail && e.detail.id;
    if (id) mountRetry(id);
  });
})();
