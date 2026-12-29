// ===== مسار proxy — action جديد: tts (Gemini TTS، متحدثين اتنين، عربي مصري) =====
// يتضاف جوّه الـApps Script بتاع الـproxy (نفس المشروع اللي فيه action=ask).
// بيرجّع JSON عادي (مش JSONP) عشان الحجم كبير — اللي بيستخدمه هو السيرفر/السكربت مش المتصفح.
// المفتاح موجود أصلاً على السيرفر في Script Properties باسم GEMINI_KEY (أو الاسم اللي مستخدم في ask).

function doPost(e) {
  return handle(e);
}

function doGet(e) {
  // JSONP للحاجات القديمة (ask) زي ما هي، وtts بيرجّع JSON
  return handle(e);
}

function handle(e) {
  var p = (e && e.parameter) || {};
  var action = p.action || '';

  if (action === 'tts') {
    return tts_(p);
  }

  // ... باقي الأكشنز القديمة زي ما هي (ask وغيره)
}

function tts_(p) {
  var key = PropertiesService.getScriptProperties().getProperty('GEMINI_KEY');
  var model = 'gemini-2.5-flash-preview-tts';

  var text = p.text || '';
  if (!text) return json_({ ok: false, err: 'no text' });

  var s1 = p.s1 || 'Host A';
  var s2 = p.s2 || 'Host B';
  var v1 = p.v1 || 'Kore';
  var v2 = p.v2 || 'Puck';

  var payload = {
    contents: [{ parts: [{ text: text }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        multiSpeakerVoiceConfig: {
          speakerVoiceConfigs: [
            { speaker: s1, voiceConfig: { prebuiltVoiceConfig: { voiceName: v1 } } },
            { speaker: s2, voiceConfig: { prebuiltVoiceConfig: { voiceName: v2 } } }
          ]
        }
      }
    }
  };

  var res = UrlFetchApp.fetch(
    'https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent?key=' + key,
    {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    }
  );

  var code = res.getResponseCode();
  var body = res.getContentText();
  if (code !== 200) return json_({ ok: false, err: 'api ' + code, detail: body.slice(0, 500) });

  var j = JSON.parse(body);
  var parts = (((j.candidates || [])[0] || {}).content || {}).parts || [];
  var inl = null;
  for (var i = 0; i < parts.length; i++) {
    if (parts[i].inlineData && parts[i].inlineData.data) { inl = parts[i].inlineData; break; }
  }
  if (!inl) return json_({ ok: false, err: 'no audio', detail: body.slice(0, 500) });

  // Gemini TTS بيرجّع PCM خام: 24kHz، 16-bit، mono. بنلفّه WAV.
  var pcm = Utilities.base64Decode(inl.data);
  var wav = pcmToWav_(pcm, 24000, 1, 16);

  return json_({
    ok: true,
    mime: 'audio/wav',
    sampleRate: 24000,
    seconds: Math.round((pcm.length / 2) / 24000 * 10) / 10,
    audio: Utilities.base64Encode(wav)
  });
}

function pcmToWav_(pcm, rate, channels, bits) {
  var blockAlign = channels * bits / 8;
  var byteRate = rate * blockAlign;
  var dataLen = pcm.length;
  var buf = new Array(44 + dataLen);
  var i = 0;
  function w(s) { for (var k = 0; k < s.length; k++) buf[i++] = s.charCodeAt(k); }
  function u32(v) { buf[i++] = v & 255; buf[i++] = (v >> 8) & 255; buf[i++] = (v >> 16) & 255; buf[i++] = (v >> 24) & 255; }
  function u16(v) { buf[i++] = v & 255; buf[i++] = (v >> 8) & 255; }
  w('RIFF'); u32(36 + dataLen); w('WAVE');
  w('fmt '); u32(16); u16(1); u16(channels); u32(rate); u32(byteRate); u16(blockAlign); u16(bits);
  w('data'); u32(dataLen);
  for (var k = 0; k < dataLen; k++) buf[i++] = pcm[k] & 255;
  var out = '';
  for (var k = 0; k < buf.length; k += 8192) {
    out += String.fromCharCode.apply(null, buf.slice(k, k + 8192));
  }
  return Utilities.base64Decode(Utilities.base64Encode(out));
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// ===== طريقة الاستخدام من عندي (curl من الـworkspace، مش محتاج متصفح) =====
// POST https://script.google.com/macros/s/<DEPLOY_ID>/exec
// Content-Type: application/x-www-form-urlencoded
// action=tts&text=<النص بصيغة: "Host A: ...\nHost B: ...">&s1=Host A&s2=Host B&v1=Kore&v2=Puck
//
// ملاحظة مهمة: لازم النص يبدأ كل سطر باسم المتحدث بالظبط زي ما اتبعت في s1/s2،
// وإلا Gemini بيرجع صوت متحدث واحد.
// بعد النشر: Deploy > Manage deployments > Edit > New version (اللينك بيفضل نفسه).
