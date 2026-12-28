/* مسار — وسيط «اسأل مسار» على Cloudflare Workers
   المفتاح بيتخزن سرًّا في الـWorker (GEMINI_API_KEY) وعمره ما بيظهر في كود الصفحة.
   النشر: wrangler deploy  ثم  wrangler secret put GEMINI_API_KEY */

const ALLOWED = [
  'https://a7medfouad737-max.github.io',
  'http://localhost:8123'
];

const LIMIT = new Map();          // IP → { n, t }
const WINDOW_MS = 60 * 1000;      // دقيقة
const MAX_PER_WINDOW = 12;        // ١٢ سؤال في الدقيقة لنفس الجهاز

function cors(origin) {
  const ok = ALLOWED.indexOf(origin) >= 0;
  return {
    'Access-Control-Allow-Origin': ok ? origin : ALLOWED[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

function rateOk(ip) {
  const now = Date.now();
  const rec = LIMIT.get(ip);
  if (!rec || now - rec.t > WINDOW_MS) { LIMIT.set(ip, { n: 1, t: now }); return true; }
  rec.n++;
  return rec.n <= MAX_PER_WINDOW;
}

function prompt(body) {
  const lang = body.lang === 'ar' ? 'العربية' : 'الإنجليزية';
  const passages = (body.passages || []).slice(0, 4).map((p, i) =>
    `[${i + 1}] ${p.s || ''} — ${p.t || ''} (${p.ty || ''})\nEN: ${p.en || ''}\nAR: ${p.ar || ''}`
  ).join('\n\n');
  return `أنت «مسار»، مساعد مذاكرة لطالب تمريض. جاوب بس من المقاطع اللي تحت، ومتألّفش حاجة مش موجودة فيها.
لو الإجابة مش في المقاطع، اكتب: «مش لاقي ده في الشرح» وبس.
اكتب الإجابة بال${lang}، في ٣ لخظات أو أقل، وبعدين سطر يبدأ بـ«إضافي:» لو فيه تفصيلة واحدة تستاهل.
متحطش مقدمات ولا تعرّف بنفسك.

السؤال: ${body.q || ''}

المقاطع:
${passages}`;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: cors(origin) });

    const ip = request.headers.get('CF-Connecting-IP') || 'anon';
    if (!rateOk(ip)) return json({ ok: false, error: 'too_many' }, 429, origin);

    let body;
    try { body = await request.json(); } catch (e) { return json({ ok: false, error: 'bad_json' }, 400, origin); }
    if (!body || !body.q) return json({ ok: false, error: 'no_question' }, 400, origin);
    if (!env.GEMINI_API_KEY) return json({ ok: false, error: 'no_key' }, 500, origin);

    const model = env.MODEL || 'gemini-2.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt(body) }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 500 }
      })
    });

    if (!r.ok) {
      const t = await r.text();
      return json({ ok: false, error: 'gemini_' + r.status, detail: t.slice(0, 300) }, 502, origin);
    }
    const d = await r.json();
    const parts = (d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts) || [];
    const answer = parts.map(p => p.text || '').join('').trim();
    if (!answer) return json({ ok: false, error: 'empty' }, 502, origin);
    return json({ ok: true, answer }, 200, origin);
  }
};

function json(obj, status, origin) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: Object.assign({ 'Content-Type': 'application/json;charset=utf-8' }, cors(origin))
  });
}
