# ds/ — أساس البناء الجديد (قاعدة كل صفحة في مسار)

القاعدة: **صفحة = هيد + محتوى + استدعاء واحد للتخطيط**. مفيش كروم مكتوب جوّه الصفحة، ومفيش ألوان أو مقاسات هارد-كود.

## ملفات الأساس
| ملف | وظيفته | يُحمَّل |
|---|---|---|
| `tokens.css` | كل الألوان والخطوط والمسافات والحواف والظلال والحركة والطبقات في `:root` واحد | **أول ملف** |
| `fonts.css` | الخطوط محلية بالكامل (Alexandria + IBM Plex) من `fonts/` — ممنوع أي `fonts.googleapis` | بعد التوكنز |
| `base.css` | reset + عرض سائل + أمان الحواف (safe-area) + `[dir=ltr]{direction:ltr}` + `.num` + تقليل الحركة | بعد الخطوط |
| `layout.css` | شكل الهيدر والدرج والشريط السفلي والستائر (الشكل الخارجي الوحيد) | بعد الأساس |
| `nav.js` | كل صفحات الموقع (72) في مصدر واحد — بيتولّد من الملفات | قبل layout.js |
| `icons.js` | كل الأيقونات SVG في مكان واحد — `MasarIcons.get('home', 22)` | قبل layout.js |
| `layout.js` | يبني الهيدر + الدرج + الشريط + الستائر + سلوك السكرول مرة واحدة | آخر حاجة |

## شكل أي صفحة جديدة
```html
<link rel="stylesheet" href="ds/tokens.css">
<link rel="stylesheet" href="ds/fonts.css">
<link rel="stylesheet" href="ds/base.css">
<link rel="stylesheet" href="ds/layout.css">
...
<main class="wrap"> ... المحتوى بس ... </main>
<script src="ds/nav.js"></script>
<script src="ds/icons.js"></script>
<script src="ds/layout.js" data-title="اسم الصفحة"></script>
```

## ممنوعات (اتسببت في مشاكل البناء القديم)
- أي `width` ثابت بالبكسل (`width:390px`) أو `width=390` في الـ viewport — العرض سائل بـ `--max-w` و`--gutter`.
- أي `@import` من Google Fonts أو أي CDN — الخطوط محلية.
- أي كروم إضافي: هيدر/درج/دوك/سكربت تنقّل تاني. التخطيط واحد.
- أي أيقونة SVG مكتوبة جوّه الصفحة — من `icons.js`.
- أي رقم إحصائي مكتوب بالنص — يُحسب من البيانات.
- لون هارد-كود — من `tokens.css` بس.
- `box-shadow` أو أي تصريح بدون `;` (كان بيسقط سطر كامل في shell.css).

## نقاط أساسية متضمّنة
- `body` فيه `padding-top: var(--shell-top)` و`padding-bottom: var(--shell-bottom)` = ارتفاع الشريط + الأمان، فمفيش محتوى تحت أي شريط.
- الهيدر والدرج والدوك على `document.documentElement` (مش جوه body) عشان أي `transform` على body ميكسرش الـ fixed.
- السكرول: `passive` + `requestAnimationFrame` واحد + `translate3d` بس.
- الاتجاه: `[dir=ltr]{direction:ltr}`, والأرقام `.num{unicode-bidi:isolate;tabular-nums}`.
