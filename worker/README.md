# وسيط «اسأل مسار» — Cloudflare Worker

## ليه
المفتاح ما ينفعش يبقى في كود الصفحة: أي حد يفتح Inspect ياخده ويحرق رصيد أحمد.
الـWorker بيشيل المفتاح في سرّ عند Cloudflare، والصفحة بتكلم الـWorker بس.

## خطوات النشر (مرة واحدة)
1. `npm i -g wrangler`
2. `wrangler login`
3. من الفولدر ده: `wrangler deploy`
4. حطّ المفتاح كسرّ: `wrangler secret put GEMINI_API_KEY` والصق مفتاح Gemini.
5. لو عايز موديل تاني: عدّل `MODEL` في `wrangler.toml` وانشر تاني.

## بعد النشر
الرابط اللي هيطلع شكله: `https://masar-ask.<account>.workers.dev`
حدّثه في `app-c.js` عند `PROXY.url` (أو حطّه في `window.MASAR_ASK_URL` قبل تحميل `app-c.js`).

## الحماية
- CORS مقفول على `https://a7medfouad737-max.github.io` و`localhost:8123`.
- ١٢ سؤال في الدقيقة كحد أقصى لنفس الـIP.
- مفيش أي مفتاح في الردود، والأخطاء بترجع كود بس مش تفاصيل المفتاح.
