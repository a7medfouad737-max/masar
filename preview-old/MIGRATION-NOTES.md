# مسار — ملاحظات تحويل المحاضرات لنظام البلوكات

آخر تحديث: 2026-12-23

## الفكرة

كل محاضرة على الموقع بتتعرض من `LESSONS[id].blocks` في `data.js`، و`renderBlocks()` في `app.js` بيرسمها.
لو المحاضرة ملهاش `blocks`، الصفحة بتقول «الشرح الكامل جوه ملف المحاضرة» ومفيش محتوى.

نظام البلوكات بيستخدم 7 أنواع بس:

| النوع | الشكل |
| --- | --- |
| `lead` | كارت المقدمة أول المحاضرة (en + ar) |
| `h` | عنوان قسم مرقّم تلقائيًا بلون من البالِت (en + ar) |
| `fig` | صورة من ملف المحاضرة + كابشن (cap + capAr) |
| `text` | فقرة شرح (en + ar) |
| `defs` | كروت تعريفات: [English, عربي, شرح إنجليزي, شرح عربي] |
| `steps` | خطوات مرقّمة: [English, عربي] |
| `cmp` | جدول مقارنة عمودين: head/headAr + صفوف [عمود1, عمود2, عربي1, عربي2] |

وبعد الـ blocks، على مستوى المحاضرة نفسه:

- `flash`: مصفوفة كروت، كل كارت [سؤال EN, إجابة EN, سؤال AR, إجابة AR].
- `quiz`: كل سؤال `{q, qAr, opts[], optAr[], a, ex, exAr}`.
- `mistakes`: [عنوان EN, شرح EN, شرح AR].
- `titleAr`: عنوان المحاضرة بالعربي.

**قاعدة ثابتة: مفيش سطر إنجليزي من غير سطر عربي تحته** — في الشرح، الكابشن، الكروت، الاختبارات، وشرح الإجابة.

## خطوات إضافة محاضرة (بالترتيب)

1. نزّل ملف الباوربوينت من `FILES[id].url` (مكتبة أحمد على GitHub Releases).
2. استخرج النص كله بـ python-pptx، واقرا المحتوى قبل ما تكتب أي حاجة.
3. استخرج الصور المهمة (الرسومات والتشريح) بس: اتجاهل أي صورة مساحتها أكتر من 70% من السلايد (خلفيات) وأقل من 5% (أيقونات).
4. اضغط الصور لحد أقل من 190 كيلوبايت (GitHub web upload بيرفض الملفات الكبيرة أحيانًا).
5. اكتب المحاضرة في سكربت Python صغير بيستخدم `lib_lessons.py` (`replace_lesson`) عشان يحطها في `data.js`، وبعدها `node --check data.js`.
6. **مهم:** الصور المرفوعة من صفحة GitHub بتتحط في **جذر الريبو** مش في `img/`، فمسار الصورة في `data.js` يبقى `"اسم-الصورة.jpg"` من غير `img/`.
7. ارفع `data.js` + الملفات الخمسة (`index.html`, `subject.html`, `lesson.html`, `quiz.html`, `about.html`) بعد ما تزوّد رقم `?v=` في كل الملفات الخمسة.
8. استنى GitHub Pages يبني (دقيقة تقريبًا)، وبعدها اتأكد من الموقع الحي: افتح صفحة المحاضرة وشوف المحتوى، وشوف `document.images` إن `naturalWidth > 0`.
9. خد 3 سكرين شوت (أول المحاضرة، حاجة فيها صورة أو جدول، الكويز) وابعتهم.

## اللي خلص

- **Anatomy**: L1 (الجهاز البولي)، L2 (المعدة)، L3 (البنكرياس)، L4 (الكبد والأمعاء)، L5 (الجهاز الهيكلي — `anatomy-l7`)، L6 (الدماغ — `anatomy-l6`). كلهم بنظام البلوكات، بصور من ملفات المحاضرات، وعربي تحت كل سطر.
- **Physics**: L1 (Physics and Measurement — `physics-l1`) و L2 (Thermodynamics — `physics-l2-cf`) خلصوا واتنشروا.

## قرارات الشكل النهائية (23 ديسمبر)

1. **مفيش أي خلفية غامقة في الموقع.** قاعدة `.fig.dark` اتشالت من `styles.css`، ومخرّج `app.js` بقى `<figure class="fig reveal">` بدون كلاس `dark`، وكل علامات `"dark": true` اتشالت من `data.js`. ممنوع ترجّعها.
2. **أي صورة خلفيتها غامقة تتحوّل لفاتحة.** الصور اللي اتحوّلت: `phys-l1-{dims,ladder,decode,chain,sigfigs}.jpg`، `phys-l2-{engine,props,density}.jpg`، `anatomy-l7-ribs.jpg`. طريقة التحوّل: البكسلات الرمادية الغامقة بتتعكس (أسود ← أبيض)، والبكسلات الملوّنة الغامقة جدًا بتتحوّل أبيض، والألوان الفاتحة بتتغمّق شوية عشان تقرا على أبيض. النسخ الأصلية محفوظة في `_orig/` محليًا (مش مرفوعة).
3. **`phys-l1-mindmap.jpg` اترسمت من جديد** بألوان فاتحة بنفس المحتوى (كانت خلفيتها سودا بالكامل).
4. **عنوان كل محاضرة بيوصف موضوعها**، ممنوع تكرار عنوان عام زي «Lecture N: Basic Physics».
5. قبل أي نشر: شيل أي بلوك أو صورة خلفيتها غامقة، واتأكد إن `document.querySelectorAll('.fig.dark').length === 0`.
6. **صفحة رفع GitHub:** الضغط على «Commit changes» بيفتحdialog وبعدها لازم تتأكد إن الكوميت اتم (شوف `commits/main.atom`). كمان كل `upload-file` محتاج `find` جديد لـ«Choose your files» قبلها، وإلا الملف بيتوه. بعد الرفع شيل الصفوف المكررة (Remove <name>) قبل الكوميت.

## اللي فاضل

- **Physics**: `physics-q3` بس (اتعمل `physics-q1` و`physics-q2`).
- **Mechanics**: `mechanics-l1..l7` + `mechanics-q1..q3`.
- **Chemistry**: `chem-l1..l3` + `chem-s1..s4` + `chem-q1..q2`.
- **Quality**: `quality-l1..l8`.
- **Human Rights**: `rights-l1..l4`, `rights-l6..l8`.
- **Infection Control**: `infection-l1..l3`, `infection-l5..l8`.


## محاضرات اتنشرت (سجل)

| المحاضرة | البلوكات | الصور | الفلاش | الأسئلة | الحالة |
|---|---|---|---|---|---|
| `anatomy-l1..l4`, `l6`, `l7` | نظام البلوكات | صور أصلية من الـpptx | ✔ | ✔ | منشورة |
| `physics-l1` | نظام البلوكات | 6 صور + مايند ماب مرسومة | ✔ | ✔ | منشورة |
| `physics-l2-cf` | نظام البلوكات | 3 صور | ✔ | ✔ | منشورة |
| `physics-l3` | 27 | 8 | 10 | 8 | منشورة |
| `physics-l4` | 36 | 7 مرسومة (`l4-*.jpg`) | 11 | 8 | منشورة |
| `physics-s1` | 28 | 3 صور من الـpptx (`s1-*.jpg`) | 11 | 8 | منشورة |
| `physics-s2` | 26 | رسمتين مرسومتين (`s2-apparatus.jpg`, `s2-energy.jpg`) | 11 | 8 | منشورة |
| `physics-q1` | 25 سؤال محلول + بنوك | مفيش صور (بلوك `qa`) | 5 | 10 | منشورة |
| `physics-q2` | 15 مسألة محلولة + بنوك | 15 رسمة دوائر من الـpptx (`q2c-p1..15.jpg`) | 5 | 8 | منشورة |

### `physics-l4` (العدسات والأوسيلوسكوب) — تفاصيل

- سكربت البناء: `build_phys4.py`، ورسم الصور: `draw_l4.py` + `draw_l4b.py`.
- الصور المرسومة: `l4-lens-types.jpg` (محدبة/مستوية/مقعرة)، `l4-convex.jpg` (تجميع الأشعة في البؤرة)، `l4-concave.jpg` (تباعد الأشعة والبؤرة الوهمية)، `l4-image.jpg` (جسم أبعد من 2F ← صورة حقيقية مقلوبة مصغرة)، `l4-scope.jpg` (شاشة الأوسيلوسكوب)، `l4-vsystem.jpg` (النظام الرأسي: مخفّض ← مكبّر ← فلتر ← ADC)، `l4-ecg.jpg` (ECG/EMG/EEG).
- كل الصور فاتحة على خلفية بيضا، ومفيش أي صورة من الـpptx الأصلي لأن كل صورها كانت أيقونات 300×300.
- `draw_l4c.py`: إعادة رسم تلات رسومات الأشعة بمقاس 1000×760 (4:3) عشان تبان واضحة على الموبايل — ممنوع ترجّع المقاس العريض 1200×320.
- `build_s1.py`: محاضرة `physics-s1`، وصورها `s1-calorimeter.jpg` و`s1-burner.jpg` و`s1-cylinder.jpg` مستخرجة من الـpptx نفسه (خلفياتها بيضا).
- `build_s2.py` + `draw_s2.py`: محاضرة `physics-s2`. كل صور الـpptx كانت خلفيات ساعة/تروس غامقة فاترفضت، والرسمتين اتعملوا بـPillow: `s2-apparatus.jpg` (1000×720) و`s2-energy.jpg` (1000×560).
- `build_q1.py`: محاضرة `physics-q1`. بيسحب الأسئلة من `/tmp/q1.json` (اللي بيتولّد من تفريغ الـpptx) وبيبني بلوكات `qa`. نوع البلوك الجديد `qa` في `app.js` + ستايله في `styles.css`: رقم السؤال، السؤال بالإنجليزي والعربي، الاختيار الصح بإطار أخضر، وسبب الحل باللغتين. الامتحان السريع اتحوّل لكويز تفاعلي مع خلط الاختيارات.
- `build_q2.py`: محاضرة `physics-q2`. بلوك `qa` بقى بياخد `given` و`img` و`steps` و`ansText` كمان. **مهم:** صور الـpptx فيها خلفية 1920×1080 لكل سلايد — لازم تختار الصورة اللي `h<=700` وإلا هتطلع الخلفية بدل رسمة الدائرة. ولما ترفع صورة بنفس الاسم، المتصفح بيكاشيها؛ غيّر الاسم (عملت `q2c-p*`) أو زوّد `?v=`.
- `build_q3.py`: محاضرة `physics-q3` (Brass Atelier: Physics Sections). بتقرا من `/tmp/q3.json` (الـ25 سؤال) و`/tmp/q3exam.json` (الامتحان السريع 10 أسئلة). التفريغ من الـpptx لازم يكون **شكل بشكل** (shape) مش باراجرافات متلزقة، لأن السؤال سطر إنجليزي وسطر عربي جوه نفس الشكل — لو لزقتهم بـ` | ` هيتلخبط كل حاجة. سكربت التفريغ بيطلع `/tmp/q3shapes.json` (كل شكل = ليستة باراجرافات). الصور: `q3-calorimeter.jpg` (1000×600)، `q3-curve.jpg` (1000×550)، `q3-apparatus.jpg` (1000×567)، `q3-spherometer.jpg` (1000×600) — كلها مستخرجة من الـpptx بعد فلترة `h<=700` وبعدين اتصغّرت لعرض 1000.
- **الإجابة مخفية:** بلوك `qa` بقى بيلف الخطوات + الإجابة + سبب الحل في `.qrev`، وقبله شريط `.qtap` («اضغط لعرض الحل · tap to reveal the answer»). `app.js` فيه listener واحد على المستند بيضيف `.revealed` على `.qa` اللي اتضغط، و`styles.css` بيخفي `.qrev` ويظهره مع `.revealed`، والإطار الأخضر `.qo.ok` كمان مقيّد بـ`.qa.revealed`. القاعدة دي على كل أوراق الأسئلة الجاية، والكويز التفاعلي في آخر الصفحة سايبه زي ما هو.
- تحذير: `replace_lesson` بيكتب على `data.js` بنفسه — ممنوع `python build_x.py > data.js`، لأن ده بيمسح الملف. لو حصل، اسحب النسخة المنشورة: `curl -o data_live.js https://raw.githubusercontent.com/a7medfouad737-max/masar/main/data.js` وابنِ فوقها.
- `lib_lessons.py` اتظبط: بقى بيتقبل فاصلة زايدة في آخر آخر محاضرة في `data.js` وقت الإضافة.

- `build_mech1.py` + `draw_m1.py`: محاضرة `mechanics-l1` (Runway 01). الـpptx مفيهوش أي رسمة حقيقية (كل الصور أيقونات 400×400)، فالرسومات الثلاثة مرسومة بـPillow: `m1-path.jpg` (المسافة مقابل الإزاحة)، `m1-runway.jpg` (العجلة في مشوار الإقلاع)، `m1-forces.jpg` (القوى الأربعة على الطيارة) — كلها 1000×760.
- `build_mech2.py` + `draw_m2m3.py`: محاضرة `mechanics-l2` (Summit Line). صور: `m2-four-forces.jpg`، `m2-components.jpg`، `m2-slope.jpg` (منحدر 30° بالوزن ومركبتيه والعمودية). برضه مرسومة لأن الـpptx أيقونات بس.
- `build_mech3.py` (نفس سكربت الرسم): محاضرة `mechanics-l3` (Dune Compass). صور: `m3-units.jpg` (الأساسية بتبني المشتقة)، `m3-mass-weight.jpg`، `m3-reference.jpg` (الزاوية من الأفقي مقابل من الرأسي).
- **درس مهم في التفريغ:** تفريغ الـpptx لازم يكون شكل بشكل (shape) مش باراجرافات متلزقة؛ سكربت التفريغ بيطلع `<tag>shapes.json` (كل شكل = ليستة باراجرافات) و`<tag>.txt` للقراية السريعة.
- **درس في الرسم:** أي نص إنجليزي طويل في العنوان بيتقطع من اليمين — خلي العنوان قصير (٣٠px Bold كفاية)، واختبر الصورة بـ`tools read` قبل النشر.

## ملاحظات تقنية

- `styles.css`: المسافة بين عنوان القسم وأول بلوك تحته موحّدة (`.lv .bh + *{margin-top:8px}`)، وكل بلوك بياخد لون أكسنت من البالِت بالتبديل عبر `.a1`–`.a5`.
- الـ `?v=` في الملفات الخمسة لازم يزيد مع أي تعديل في `data.js` أو `app.js` أو `styles.css`، وإلا المتصفح بيعرض نسخة قديمة من الكاش.
- GitHub بيفوّت ملفات كبيرة أحيانًا في صفحة الرفع (بيرجّع HTTP 400). الحل: ارفع 4–5 ملفات في المرة، وتأكد من عدد الملفات قبل ما تدوس Commit.
- لو الرفع رجّع صفحة خطأ، الملفات اللي كانت متحضّرة بتضيع — لازم ترفعها تاني.
- قبل ما تدوس Commit في صفحة الرفع، اقرا الصفحة وعدّ الـ`Remove` buttons: لازم يساوي عدد الملفات اللي رفعتها. مرة ملف سقط من القايمة والكوميت مشي بالباقي، فاترفع لوحده في كوميت تاني.
- زرار الكوميت: استخدم `find` بـ«green Commit changes button to save the upload» وخد أول نتيجة. البحث عن «Commit changes button» بس بيرجّع أزرار تانية (زي Remove) والكوميت مابيمشيش.

## أدوات مساعدة في الريبو

- `lib_lessons.py`: بيستبدل أو يضيف محاضرة جوه `LESSONS` بأمان (بيقرا الأقواس صح).
- `build_phys1.py`: مثال كامل لسكربت بناء محاضرة.

## mechanics-l4 — Forces and Equilibrium (Dawn Lift) — published, v=42
- Lesson shape must match the others exactly: keys `titleAr`, `detail`, `blocks`, `mistakes`, `flash`, `quiz`. No `id`/`title`/`sub` keys; a lesson without `detail` renders an empty page.
- **Never use a 3-column `cmp` block.** The renderer breaks and the whole lesson body comes out empty. Keep every `cmp` at 2 columns (put the symbol inside the first cell, e.g. "Weight  W").
- Figures: `m4-equilibrium.jpg`, `m4-fbd.jpg`, `m4-resultant.jpg`, `m4-perpendicular.jpg`, `m4-angled.jpg` (drawn by `draw_m4m5.py`, all 1000x760, checked visually).
- Build script: `build_mech4.py` (6 stations, practice answers, banks, 10-question quiz).
- Deploy order that works: data.js + images first, then the 5 HTML files when the `?v=` cache-buster changes. Images land on Pages ~40-90 s after the commit.
- Next: mechanics-l5 (Bell Tower · moments). Figures already drawn and checked: `m5-moment.jpg`, `m5-angled.jpg`, `m5-lever.jpg`. Build script `build_mech5.py` still to write; content in `/downloads/masar-src/mech5/mech5.txt`.

## mechanics-l5 — Moments and Rotational Equilibrium (Bell Tower) — published, v=43
- Build script `build_mech5.py`; lesson shape same as the rest (`titleAr`, `detail`, `blocks`, `mistakes`, `flash`, `quiz`), every `cmp` at 2 columns.
- 6 stations (moment, perpendicular distance, force from a moment, the couple, pivot and lever, exam room), 3 figures (`m5-moment.jpg`, `m5-angled.jpg`, `m5-lever.jpg`), 6 flashcards, 6-question exam (the deck has six).
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=mechanics-l5&v=43
- Remaining: mechanics l6, l7, q1..q3; chem l1..l3 + s1..s4 + q1..q2; quality l1..l8; rights l1..l4, l6..l8; infection l1..l3, l5..l8.

## mechanics-l6 — Friction and Equilibrium (Stone Anchor) — published, v=44
- Build script `build_mech6.py`, figures `draw_m6.py` → `m6-normal.jpg`, `m6-limit.jpg`, `m6-angled.jpg`, `m6-ramp.jpg`.
- 6 stations (contact forces, static friction limit, friction direction, angled pull vs push, ramp, exam room), 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=mechanics-l6&v=44
- Remaining: mechanics l7, q1..q3; chem l1..l3 + s1..s4 + q1..q2; quality l1..l8; rights l1..l4, l6..l8; infection l1..l3, l5..l8.

## mechanics-l7 — Circular Motion and Centripetal Force (Whirl Mill) — published, v=45
- Build script `build_mech7.py`, figures `draw_m7.py` → `m7-circle.jpg`, `m7-rpm.jpg`, `m7-square.jpg` (1000x760, checked visually).
- 6 stations (the circle, period and frequency, speed on the path, turning velocity, inward force, exam room), 30 blocks, 3 figures, 6 flashcards, 5-question exam (the deck has five).
- The deck's own pptx has only 10 icon images, so the figures are drawn; the two "safe speed" slides are kept as `warn` blocks (a calculation is never a safe operating speed).
- Note: lesson figures use `loading="lazy"`, so a broken-image check in the browser reports the below-the-fold figure until the page is scrolled.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=mechanics-l7&v=45
- Remaining: mechanics q1..q3 (question sheets, answers hidden until tap); chem l1..l3 + s1..s4 + q1..q2; quality l1..l8; rights l1..l4, l6..l8; infection l1..l3, l5..l8.

## mechanics-q1 — Forces and Equilibrium practice (Polar Rig) — published, v=46
- Build script `build_mechq1.py`; 18 `qa` blocks (answers hidden until tap), one diagram per question taken straight from the deck: `mq1-01.png` … `mq1-18.png` (1000x800, mapped from the pptx media in slide order).
- Three stages as in the deck: Stage 1 Q1–Q5, Stage 2 Q6–Q13, Stage 3 Q14–Q18, plus a formula bank (2-column `cmp`), 6 flashcards, 6 mistakes and a 5-question exam.
- Source: `/downloads/masar-src/mechq1/q1.txt` (per-slide text, English and Arabic paired). Deck media map: slides 4–8 → image5/7/9/11/13, 10–17 → image15–22, 19–23 → image24–28.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=mechanics-q1&v=46
- Remaining: mechanics q2, q3; chem l1..l3 + s1..s4 + q1..q2; quality l1..l8; rights l1..l4, l6..l8; infection l1..l3, l5..l8; anatomy q1,q2 + s1..s4; physics s1,s2.

## mechanics-q2 — Final revision (Harbor Lantern) — published, v=47
- Build script `build_mechq2.py`; 35 `qa` blocks in the deck's five groups (C1 Q1–7, C2 Q8–18, C3 Q19–24, C4 Q25–31, MIX Q32–35), diagrams `mq2-01.png` … `mq2-35.png` taken from the pptx media in slide order.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=mechanics-q2&v=47
- Gotcha found here: `raw.githubusercontent.com` serves a stale copy for a few minutes after a commit; check the real file with the GitHub contents API (`api.github.com/repos/<owner>/<repo>/contents/data.js`) before re-uploading anything.

## mechanics-q3 — Circular motion question bank (Rotor Atlas) — published, v=48 — mechanics complete
- Build script `build_mechq3.py`; 22 `qa` blocks in the deck's four sections (geometry Q1–4, timing and speed Q5–11, centripetal force Q12–14, proportional reasoning Q15–22), plus the law summary (`cmp`) and the symbol table (`defs`).
- This deck's pptx media are decorative photos only, so the six figures are drawn: `draw_q3.py` → `q3-geometry.jpg`, `q3-arrows.jpg`, `q3-measure.jpg`, `q3-timing.jpg`, `q3-rotor.jpg`, `q3-scaling.jpg` (1000x760, each checked visually).
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=mechanics-q3&v=48
- Mechanics is now complete: l1–l7, q1–q3.
- Remaining across the site: chem l1..l3 + s1..s4 + q1..q2 (9); quality l1..l8 (8); rights l1..l4, l6..l8 (7); infection l1..l3, l5..l8 (7); anatomy q1,q2 + s1..s4 (6); physics s1,s2 (2).

## Subject pages — mechanics check (v=48)
- `subject.html?subject=mechanics` shows two tabs: المحاضرات (7 cards, l1–l7) and الأسئلة (3 cards, q1–q3) = 10 cards total. All ten lesson pages were opened and rendered with content.
- Tabs are client-side only, so a link-count check on the lectures tab alone looks like 7 cards; click «الأسئلة» before counting.

## chem-l1 — Carbohydrates (Carbo Grand Prix) — published, v=49
- Build script `build_cheml1.py`; 25 blocks in five laps (fuel and formula, rings, isomers, reactions and tests, disaccharides) plus the exam must-know list, 6 flashcards, 6 mistakes and a 6-question exam.
- Figures come from the deck itself: `cl1-rings.png` (pyranose vs furanose), `cl1-anomers.png` (alpha/beta at C1), `cl1-bonds.png` (maltose, cellobiose, lactose, sucrose). The deck's `-4` media are the drawn figure areas; the `-1.jpg` files are backgrounds and the `-2/-3` files are chrome.
- Source text: `/downloads/masar-src/cheml1/l1.txt` (91 slides). Quiz answers from slides 62–63.
- Open item to confirm with Ahmed: the source slide titled «Aldonic acid» actually shows glucuronic acid; the lesson flags it as a `warn` block rather than picking a side.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=chem-l1&v=49
- Remaining: chem l2, l3, s1..s4, q1, q2; quality l1..l8; rights l1..l4, l6..l8; infection l1..l3, l5..l8; anatomy q1,q2 + s1..s4; physics s1,s2.

## chem-l2 — Alkanes (Chain Works) — published, v=50
- Build script `build_cheml2.py`; 21 blocks (foundations and carbon classes, IUPAC name factory, the 8 naming rules, propyl/butyl parts shop, three preparations), 6 flashcards, 6 mistakes, 6-question exam.
- Figures from the deck: `cl2-naming.png` (3-methylhexane worked example), `cl2-butyl.png` (the four butyls). The deck's slide 20 figure (longest-chain rule) has overlapping text of its own, so it was left out.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=chem-l2&v=50
- Note: the GitHub contents API can report CRAWL_NOT_FOUND for a file that is already on `raw.githubusercontent.com`; check raw before re-uploading.
- Next: chem-l3 (Oasis Trek, 139 slides) — source already extracted to `/downloads/masar-src/cheml3/l3.txt`.

## chem-l3 — Solutions and concentration (Oasis Trek) — published, v=51
- Build script `build_cheml3.py`; 25 blocks across the five legs (solution basics, polarity and electrolytes, solubility and its factors, the concentration units with the four drills, the look-alikes), 6 flashcards, 6 mistakes, 6-question exam.
- Figures from the deck: `cl3-curves.png` (solid vs gas solubility curves), `cl3-mtriangle.png` (molarity triangle plus the flask filled to the mark). The M-vs-m figure was left out because the deck clips its own bottom captions.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=chem-l3&v=51
- Gotcha: a cloud browser lease can drop mid-run ("no active browser session"); acquire a fresh one and re-run the batch, the earlier failed batches made no commits.
- Remaining chemistry: s1..s4, q1, q2. Then quality l1..l8; rights l1..l4, l6..l8; infection l1..l3, l5..l8; anatomy q1,q2 + s1..s4; physics s1,s2.

## chem-s1 — Carbohydrates practical (Glucosmos, Section 1) — published, v=52
- Build script `build_chems1.py`; 18 blocks in the deck's four parts (classification, physical properties, the six chemical tests with procedures and observations, writing the practical sheet), 6 flashcards, 6 mistakes, 6-question exam.
- Real photos from the deck: `cs1-molisch.png` (Molish violet ring in tubes) and `cs1-reducing.png` (blue vs red precipitate). The deck's other media are mascot icons and background patterns.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=chem-s1&v=52
- Remaining chemistry: s2, s3, s4, q1, q2. Then quality l1..l8; rights l1..l4, l6..l8; infection l1..l3, l5..l8; anatomy q1,q2 + s1..s4; physics s1,s2.

## chem-s2 — Identifying unknown organic compounds (Identity Gate, Section 2) — published, v=53
- Build script `build_chems2.py`; 26 blocks: how the gate works, the physical exam, then gates 1–5 (carboxylic acids, salts, aldehydes, ketones, alcohols) each with its test, observation and stamp, plus the full tree; 6 flashcards, 6 mistakes, 6-question exam.
- Photos from the deck: `cs2-litmus.jpg` (litmus strips), `cs2-benzoic.jpg` (benzoic acid crystals from benzaldehyde autoxidation).
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=chem-s2&v=53
- Reminder: the renderer only supports 2-column `cmp` blocks; a 3-column comparison builds fine but empties the page, so keep the third value inside the second cell.
- Remaining chemistry: s3, s4, q1, q2. Then quality l1..l8; rights l1..l4, l6..l8; infection l1..l3, l5..l8; anatomy q1,q2 + s1..s4; physics s1,s2.

## chem-s3 — Analytical Chemistry, the Solution Café (Section 1) — published, v=54
- Build script `build_chems3.py`; 20 blocks: what analytical chemistry is (qualitative vs quantitative), solution / solute / solvent, molarity (formula, 5 steps, the 5.85 g NaCl in 500 mL example), molality (glucose 18 g in 200 g example), M vs m comparison, the percentage trio with three worked examples, and a formula bank; 6 mistakes, 6 flashcards, 6-question exam.
- Photos from the deck: `cs3-salt.jpg` (salt crystals, the solute), `cs3-lab.jpg` (six beakers, the volume in every formula).
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=chem-s3&v=54
- Remaining chemistry: s4, q1, q2. Then quality l1..l8; rights l1..l4, l6..l8; infection l1..l3, l5..l8; anatomy q1,q2 + s1..s4; physics s1,s2.

## chem-s4 — Analytical Chemistry, Concentration Quest (Section 2) — published, v=55
- Build script `build_chems4.py`; 22 blocks: concentration and the six units, normality (definition, equivalent weight, n-factor, number of equivalents, 4-step route), three worked examples (H2SO4, 37 g Ca(OH)2 in 500 mL, 7.4 g Ca(OH)2 in 500 mL solved twice), PPM (definition, three laws, 1 PPM = 1 mg/L, three examples), strength (g/L, 20 g NaOH in 1 L, 500 PPM = 0.5 g/L), the PPM/strength ladder, and the formula bank; 6 mistakes, 6 flashcards, 6-question exam.
- Photos from the deck: `cs4-b.jpg` (volumetric flask), `cs4-d.jpg` (NaOH pellets). The deck's other media are background art, not used.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=chem-s4&v=55
- Note for the parent: the deck itself flags example 1 (weight "49" with no unit, and a 1 L volume the problem never states); that is carried as a `warn` block in the lesson.
- Remaining chemistry: q1, q2. Then quality l1..l8; rights l1..l4, l6..l8; infection l1..l3, l5..l8; anatomy q1,q2 + s1..s4; physics s1,s2.

## chem-q1 — Answer Reef (chemistry question bank) — published, v=56
- Build script `build_chemq1.py`; 58 blocks: how the sheet works, 34 MCQ cards (carbohydrates Q1–17, acids and unknowns Q18–24, concentration units Q25–34), 9 "how do you distinguish between" cards (D1–D9), the 2 calculation problems (H2SO4 in 500 mL and the HCl titration), the one-page test table and the five laws with four traps; 6 mistakes, 6 flashcards, 6-question exam.
- Every `qa` card keeps the source options and hides the answer until tapped (the user's standing rule for question sheets). Cards show the source answer letter, so the letters match the deck.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=chem-q1&v=56
- Remaining chemistry: q2 only. Then quality l1..l8; rights l1..l4, l6..l8; infection l1..l3, l5..l8; anatomy q1,q2 + s1..s4; physics s1,s2.
- Deploy note: the GitHub upload page must finish "Uploading n of n files" before the commit button is clicked, otherwise the commit lands empty. Wait for that line to clear, then commit.

## chem-q2 — Oasis Trek: 67 MCQ Solutions — published, v=57
- Build script `build_chemq2.py`; 78 blocks: how the trail works, then all 67 MCQ as tap-to-reveal cards in six legs (the solution 1-9, electrolytes 10-15, solubility and its factors 16-29, concentration units 30-52, dilution and calculations 53-62, choosing the right unit 63-67), the formula sheet, and the Q55 warning; 6 mistakes, 6 flashcards, 6-question exam.
- Each card keeps the deck's four options, its answer letter and its reason; answers stay hidden until tapped.
- Q55 in the source divides by the solvent mass (6.38%); the lesson keeps the deck's answer and adds the note that the definition divides by the solution mass (6.00% w/w).
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=chem-q2&v=57
- CHEMISTRY IS COMPLETE: l1, l2, l3, s1, s2, s3, s4, q1, q2 (9 of 9).
- Next subjects: quality l1..l8; rights l1..l4, l6..l8; infection l1..l3, l5..l8; anatomy q1,q2 + s1..s4; physics s1,s2.

## quality-l1 — Introduction to Quality, Lecture 1 (The Quality Studio) — published, v=58
- Build script `build_qual1.py`; 20 blocks: the course card (title, 2 credit hours, East Port Said National University, 2025/2026), the general objectives, the four ILO categories, what quality means with the three habits (develop, simplify, protect), service quality and the two customer rules, the human element, the four pioneers, Crosby against Juran, Juran's trilogy, PDCA and PDSA, and why quality; 6 mistakes, 6 flashcards, 6-question exam.
- The source deck is Arabic-only, so every line here carries an English line above its Arabic line, as the site requires.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=quality-l1&v=58
- Remaining quality: l2..l8 (7). Then rights l1..l4, l6..l8; infection l1..l3, l5..l8; anatomy q1,q2 + s1..s4; physics s1,s2.

## quality-l2 — Introduction to Quality, Lecture 2 (The Pioneers Museum) — published, v=59
- Build script `build_qual2.py`; 23 blocks: the seven halls — why quality assurance appeared (both definitions, institutional effectiveness, the reasons), the price myth and the competition slogan, Shewhart's PDCA in detail with Deming's three points and his endless cycle, Feigenbaum on the consumer as decision maker, Juran with his definition, trilogy, quote and seven steps, Crosby against Juran, and Ishikawa with the fishbone's four drawing steps and six causes, plus the wall of definitions; 6 mistakes, 6 flashcards, 6-question exam.
- Arabic source deck, so every line carries English above Arabic.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=quality-l2&v=59
- Remaining quality: l3..l8 (6). Then rights l1..l4, l6..l8; infection l1..l3, l5..l8; anatomy q1,q2 + s1..s4; physics s1,s2.

## quality-l3 — Introduction to Quality, Lecture 3 (Mission Planet Quality) — published, v=60
- Build script `build_qual3.py`; 24 blocks: the meaning of quality with the four pioneer definitions and the combined one, the seven dimensions of PRDSAFQ one by one, conformance to standards and TQM, the six principles, the quality policy, the full glossary (QMS, QC/QI/QP, QA, accreditation and its two types, mission, vision, NARS and ARS, site visit, ILOs, course file, attributes, process capability, plan and strategy, assessment and evaluation, stakeholders, benchmarking), the ambition ladder, the accreditation journey and assessment against evaluation; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=quality-l3&v=60
- Deploy note: a commit can land while an earlier HTML upload silently drops from the list. After every commit, curl each page for its `data.js?v=` value; if it is still the old number, re-upload that page.
- Remaining quality: l4..l8 (5). Then rights l1..l4, l6..l8; infection l1..l3, l5..l8; anatomy q1,q2 + s1..s4; physics s1,s2.

## quality-l4 — Introduction to Quality, Lecture 4 (The Self-Study Clinic) — published, v=61
- Build script `build_qual4.py`; 18 blocks: self-evaluation and the self-study with the care pathway, the five goals, the two-part authority model, SWOT (inside against outside, plus the gap), documentary against field data with the five field tools, and the six-step methodology ending in review and audit; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=quality-l4&v=61
- Remaining quality: l5..l8 (4). Then rights l1..l4, l6..l8; infection l1..l3, l5..l8; anatomy q1,q2 + s1..s4; physics s1,s2.

## quality-l5 — Introduction to Quality, Lecture 5 (The Self-Study Construction Site) — published, v=62
- Build script `build_qual5.py`; 20 blocks: the definition and self-evaluation, the general purpose and the four-step path, the five goals, the two sections and the study team, SWOT with the gap and its three levels of benefit, documentary against field data with the five field tools spelled out, and the ten accreditation standards (six institutional capacity, four educational effectiveness) with a warning block on the split; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=quality-l5&v=62
- Remaining quality: l6..l8 (3). Then rights l1..l4, l6..l8; infection l1..l3, l5..l8; anatomy q1,q2 + s1..s4; physics s1,s2.

## quality-l6 — Introduction to Quality, Lecture 6 (The Standards Cup Final) — published, v=63
- Build script `build_qual6.py`; 18 blocks: the ten standards listed with their split, standard 1 in detail (mission and vision, the strategic plan and the executive plans, the seven indicators of the self-assessment sheet, prioritising), the file's SWOT examples (strengths, opportunities, threats), standards 2 to 6 and 7 to 10 one by one, the six-level documents pyramid, the evidence table with the three indicator grades and the three priorities; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=quality-l6&v=63
- Deploy note: data.js uploads of about 1 MB can sit at "Uploading 1 of 1 files" for a minute; do not click commit until that line clears, and if the commit page returns to /upload/main, check raw.githubusercontent before assuming it landed.
- Remaining quality: l7, l8 (2). Then rights l1..l4, l6..l8; infection l1..l3, l5..l8; anatomy q1,q2 + s1..s4; physics s1,s2.

## quality-l7 — Introduction to Quality, Lecture 7 (Strategic Planning Quest) — published, v=64
- Build script `build_qual7.py`; 16 blocks: the describe-measure-manage-improve chain, ideas against innovation and change as a necessity, what a plan is with planning as a system (seven inputs, nine processes, four outputs), the "nobody plans to fail" warning, the definition and the five questions, why we plan with the internal and external variables and institutional innovation, then strategic planning against operational planning with the levels and the gap; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=quality-l7&v=64
- Remaining quality: l8 (1). Then rights l1..l4, l6..l8; infection l1..l3, l5..l8; anatomy q1,q2 + s1..s4; physics s1,s2.

## quality-l8 — Introduction to Quality, Lecture 8 (The Case File) — published, v=65
- Build script `build_qual8.py`; 16 blocks: planning levels and the ten-step strategic cycle, the business model with the CSI chain and the four scorecard sides, the four SWOT boxes with the governing question of each, the eight internal environment elements one by one, PEST and the specific forces, then the plan-building steps, the plan's elements, the gap analysis and the two axes; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=quality-l8&v=65
- QUALITY IS COMPLETE: l1..l8 (8 of 8).
- Remaining site work: rights l1..l4, l6..l8 (7); infection l1..l3, l5..l8 (7); anatomy q1,q2 + s1..s4 (6); physics s1,s2 (2). Mechanics, chemistry and quality are done.

## rights-l1 — Human Rights, Lecture 1 (The Dignity Passport) — published, v=66
- Build script `build_rights1.py`; 14 blocks: the concept with its three words (inherent, universal, protecting dignity), the four characteristics one by one, the six-stop timeline from the Cyrus cylinder 539 BC to the United Nations 1945-1948, and the two generations with a comparison table of aim and state duty; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=rights-l1&v=66
- Remaining rights: l2, l3, l4, l6, l7, l8 (6). Then infection l1..l3, l5..l8 (7); anatomy q1,q2 + s1..s4 (6); physics s1,s2 (2).

## rights-l2 — Human Rights, Lecture 2 (The Declaration Tower) — published, v=67
- Build script `build_rights2.py`; 14 blocks: the Universal Declaration with its adopting body, date, place and legal value, the thirty articles in six blocks (1-2 founding, 3-5 safety, 6-11 justice, 12-17 individual and society, 18-21 freedoms, 22-27 economic and social, 28-30 closing), the International Bill of Rights with its three pillars, and the ICCPR adopted 1966 and in force 1976, plus a declaration-against-covenant table and the eighteen-year warning; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=rights-l2&v=67
- Remaining rights: l3, l4, l6, l7, l8 (5). Then infection l1..l3, l5..l8 (7); anatomy q1,q2 + s1..s4 (6); physics s1,s2 (2).

## rights-l3 — Human Rights, Lecture 3 (The Dignity Garden) — published, v=68
- Build script `build_rights3.py`; 13 blocks: the ICESCR with its dates and the file's school example, progressive realisation with what counts and a health-units example, the six core rights (work, social security and family, decent living, health, education, cultural life), the periodic reports and the committee, and the three specialised treaties (CEDAW, CRC, CAT) with why they exist; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=rights-l3&v=68
- Remaining rights: l4, l6, l7, l8 (4). Then infection l1..l3, l5..l8 (7); anatomy q1,q2 + s1..s4 (6); physics s1,s2 (2).
- Deploy note: a five-file HTML upload sometimes commits with only some files (the list shows all five, the commit keeps four). Verify every page's data.js version with curl after each commit, and re-upload the missing ones.

## rights-l4 — Human Rights, Lecture 4 (Captain Dignity, Issue #4) — published, v=69
- Build script `build_rights4.py`; 12 blocks: life and human dignity with dignity behind bars, liberty and security with the three detainee guarantees, expression with its limits, assembly and belief, justice and equality with the presumption of innocence and the fair trial elements, and the economic and social rights with the connected-rights map; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=rights-l4&v=69
- Remaining rights: l6, l7, l8 (3). Then infection l1..l3, l5..l8 (7); anatomy q1,q2 + s1..s4 (6); physics s1,s2 (2).

## rights-l6 — Human Rights, Lecture 6 (The Protection Board Game) — published, v=70
- Build script `build_rights6.py`; 12 blocks: the Human Rights Council with 47 states, the UPR covering all 193 members every four and a half years, the High Commissioner's office as executive arm with a council-against-office table, the treaty bodies and their four steps, the special rapporteurs with thematic and country mandates, individual complaints and exhausting local remedies, fact-finding and the International Criminal Court; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=rights-l6&v=70
- Remaining rights: l7, l8 (2). Then infection l1..l3, l5..l8 (7); anatomy q1,q2 + s1..s4 (6); physics s1,s2 (2).

## rights-l7 — Human Rights, Lecture 7 (The Rescue Lighthouse) — published, v=71
- Build script `build_rights7.py`; 11 blocks: the violation as an act or an omission by the state or its bodies, the four types (physical safety, public freedoms, economic and social, collective) with their examples, the four reasons (no rule of law, impunity, crisis, poverty), and the three levels of response with the warning that no single boat is enough; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=rights-l7&v=71
- Remaining rights: l8 (1). Then infection l1..l3, l5..l8 (7); anatomy q1,q2 + s1..s4 (6); physics s1,s2 (2).

## rights-l8 — Human Rights, Lecture 8 (The Rights App) — published, v=72
- Build script `build_rights8.py`; 11 blocks: the digital shift with privacy, algorithmic bias and hate speech, refugees with non-refoulement and camp rights, conflict with counter-terrorism laws and the security-freedom dilemma, globalisation with transnational companies and the right to a clean environment, then awareness, governments, civil society, active citizenship and rights facing duties; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=rights-l8&v=72
- RIGHTS IS COMPLETE: l1, l2, l3, l4, l6, l7, l8 (7 of 7 in the library; there is no l5).
- Remaining site work: infection l1..l3, l5..l8 (7); anatomy q1,q2 + s1..s4 (6); physics s1,s2 (2). Mechanics, chemistry, quality and rights are done.

## infection-l1 — Infection Control, Lecture 1 (Defend the Castle) — published, v=73
- Build script `build_inf1.py`; 10 blocks: IPC and infection defined with the portals of entry and the ten-chapter course, the four aims of IPC measures, why it matters with the four basic measures, the six links of the chain one by one, direct against indirect transmission, the susceptible host and the malaria cycle; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=infection-l1&v=73
- Remaining infection: l2, l3, l5, l6, l7, l8 (6). Then anatomy q1,q2 + s1..s4 (6); physics s1,s2 (2). Mechanics, chemistry, quality and rights are done.

## infection-l2 — Infection Control, Lecture 2 (Deep Dive: Standard Precautions) — published, v=74
- Build script `build_inf2.py`; 13 blocks: standard precautions for all patients with the four pillars, hand hygiene and its four moments with the two methods, PPE types and the full kit with its four principles, respiratory hygiene and the safe-injection do and do-not lists, the cleaning to sterilisation ladder with the autoclave and dry-heat chart, and blood, body fluids and waste; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=infection-l2&v=74
- Remaining infection: l3, l5, l6, l7, l8 (5). Then anatomy q1,q2 + s1..s4 (6); physics s1,s2 (2). Mechanics, chemistry, quality and rights are done.

## infection-l3 — Infection Control, Lecture 3 (Isolation Airport) — published, v=75
- Build script `build_inf3.py`; 8 blocks: transmission-based precautions as extra measures, contact precautions with gown and gloves and scabies, droplet precautions with the surgical mask, the six-foot distance and the patient's own mask, airborne precautions with the fit-tested N95, the closed door, tuberculosis and measles, plus a comparison table and the gear staircase; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=infection-l3&v=75
- Remaining infection: l5, l6, l7, l8 (4). Then anatomy q1,q2 + s1..s4 (6); physics s1,s2 (2). Mechanics, chemistry, quality and rights are done.

## infection-l5 — Infection Control, Lecture 5 (Summit Climb: HAIs) — published, v=76
- Build script `build_inf5.py`; 13 blocks: the HAI definition and the four common types, then one section per peak — CAUTI with symptoms and the five prevention points, CLABSI with the four insertion sites, local and systemic symptoms, evaluation and the mandatory removal, the three layers of SSI with organ/space examples, HAP and VAP with prevention — plus a device-related against procedure-related table and a warning on inserting only when needed; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=infection-l5&v=76
- Remaining infection: l6, l7, l8 (3). Then anatomy q1,q2 + s1..s4 (6); physics s1,s2 (2). Mechanics, chemistry, quality and rights are done.

## infection-l6 — Infection Control, Lecture 6 (Lab Lockdown: Basic Microbiology and Biosafety) — published, v=77
- Build script `build_inf6.py`; 19 blocks: lab biosafety defined with the five biological agents, prions as misfolded proteins with no DNA and how templated misfolding works, the four routes of exposure and the six entry points one by one, the prevention list with the lab coat, gloves, eye and footwear rules, the never-in-the-lab and hygienic practice lists with hand washing and cleanup and disposal, aerosol control for tubes, pipetting, syringes, centrifugation and breakage, and the ten types of biological hazards with examples — plus a hazard-location table and two warnings; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=infection-l6&v=77
- Remaining infection: l7, l8 (2). Then anatomy q1,q2 + s1..s4 (6); physics s1,s2 (2). Mechanics, chemistry, quality and rights are done.

## infection-l7 — Infection Control, Lecture 7 (Superbug Seas: Antimicrobial Resistance) — published, v=78
- Build script `build_inf7.py`; 18 blocks: AMR defined with how resistance happens and the four selective-pressure steps, beta-lactam resistance through an altered penicillin-binding protein, the main causes and the five from the chart with the WHO poster points and the patient advice, the six-step food chain with One Health and the 2020-to-2030 veterinary growth figures, the environmental impact with the six wastewater sources, the four treatments and the eight-step wastewater cycle, the beta-lactams with the penicillin and cephalosporin families and their uses, a penicillins-against-cephalosporins table, and the three benefits of infection control for AMR; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=infection-l7&v=78
- Remaining infection: l8 (1). Then anatomy q1,q2 + s1..s4 (6); physics s1,s2 (2). Mechanics, chemistry, quality and rights are done.

## infection-l8 — Infection Control, Lecture 8 (Immunity Fest: Occupational Health and Vaccination) — published, v=79
- Build script `build_inf8.py`; 15 blocks: occupational health defined with its objectives, a safety-against-health table, the five hazard types one by one, why vaccinate with the five goals and the before-and-after case numbers, the seven vaccination program steps and the recommended vaccine list, the three hepatitis B vaccine types with COVID-19 side effects, tetanus with its risk factors, care and the clean-ten dirty-five rule for the immunized and every-wound rule for the unvaccinated, influenza with who, when and why, and hepatitis A with typhoid plus the eight prevention ways and the two immune paths; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=infection-l8&v=79
- Infection Control is now complete (l1, l2, l3, l5, l6, l7, l8). Audit of the library against the live site (v=79): 56 of 62 published. Remaining on the site: anatomy s1, s2, s3, s4, q1, q2 (6) — their cards open but the lesson body is empty. Physics s1 and s2 are published and render. Mechanics, chemistry, quality, rights and infection are done.

## anatomy-s1 — Anatomy, Section 1 (Circulatory System & Role of Blood Vessels) — published, v=80
- Build script `build_ans1.py`; 12 blocks: the circulatory system's three parts and what blood vessels do with the artery-to-vein tree, the structure and function of the artery, capillary and vein with an artery-against-vein table and the route, the classification of veins, the superficial arm veins (cephalic, basilic, median cubital) and the deep ones (radial, ulnar, brachial in pairs), plus the mnemonics; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=anatomy-s1&v=80
- Remaining on the site: anatomy s2, s3, s4, q1, q2 (5). Everything else is published (57 of 62).

## anatomy-s3 — Anatomy, Section 3 (Histology & The Light Microscope) — published, v=82
- Build script `build_ans3.py`; 12 blocks: histology as the science of examination of normal tissue, the microscope definition with the three things studied, the four uses one by one, the parts in four groups (optical, illumination, mechanical, other helpful) with an optical-against-mechanical table and the condenser and diaphragm warnings, plus the memory tricks; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=anatomy-s3&v=82
- Remaining on the site: anatomy s4, q1, q2 (3). Everything else is published (59 of 62).

## anatomy-s4 — Anatomy, Section 4 (The Aorta) — published, v=83
- Build script `build_ans4.py`; 10 blocks: the heart's four chambers with the aorta arising from the left ventricle, the four sections in order with what each supplies and gives rise to, a section table, the arch branches and the thoracic branches with their nine intercostal pairs, the abdominal branches from coeliac to IMA and the common iliac ending, the memory tricks, and a warning on the coronary arteries not being a section; 6 mistakes, 6 flashcards, 6-question exam.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=anatomy-s4&v=83
- Remaining on the site: anatomy q1 (Practical Revision), q2 (Final Revision) — 2 left. Everything else is published (60 of 62).

## anatomy-q1 — Anatomy, Practical Revision (52 solved questions) — published, v=84
- Build script `build_anq1.py`, which parses the deck's text and emits one hidden-answer `qa` card per question; 59 blocks: the lead, a three-row guide (five stations, how to use it, the missing number 12), then five station headers with all 52 questions from Q1 to Q53, each keeping its options, its correct letter, the reason and the Arabic reason.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=anatomy-q1&v=84
- Remaining on the site: anatomy q2 (Final Revision) — 1 left. Everything else is published (61 of 62).

## anatomy-q2 — Anatomy, Final Revision (138 solved questions) — published, v=85
- Build script `build_anq2.py`, which parses the deck's text and emits one hidden-answer `qa` card per question; 145 blocks: the lead, a three-row guide (what is inside, how to use it, the per-system counts), then five system headers with all 138 questions — 79 multiple choice and 59 true or false — each keeping its options, its correct letter, the answer and the Arabic answer.
- Live: https://a7medfouad737-max.github.io/masar/lesson.html?id=anatomy-q2&v=85
- The library is complete: all 62 files are published on the site. Nothing left in the queue.

## Title fix — quality and rights lecture numbers — published, v=86
- Fix script `fix_titles.py`; 13 FILES titles corrected: quality l2, l3, l4, l5, l6, l7, l8 and rights l2, l3, l4, l6, l7, l8 all now carry their real lecture number (they read ٠ or an off-by-one number before). Content, ordering and lesson JSON untouched; only the number inside the title string changed.
- Verified visually on the live site: quality subject page shows ١ to ٨, rights shows ١ to ٨, and the quality-l6 lesson header reads «المحاضرة ٦ — الجودة» with «محاضرة ٦/٨».
- Live: https://a7medfouad737-max.github.io/masar/subject.html?subject=quality&v=86
- The library is complete at 62 of 62 published.

## Design previews — three directions — published (preview pages only, v=87 site untouched)
- Generator `gen_previews.py` writes 15 files: `preview-{a,b,c}.css`, `preview-{a,b,c}.js`, and `preview-{a,b,c}-{home,subject,lesson}.html`. They read the real `data.js`, so the cards carry the real 62 files, and they never touch index.html, subject.html or lesson.html.
- A «صحيفة الصباح»: paper background, serif, hairlines, oxblood accent, stamped «خلصته».
- B «نيون ليلي»: near-black grid, neon green and blue, mono labels, glowing progress.
- C «ورق مقصوص»: sand background, thick black borders, offset shadows, sticker badges, segmented progress ring.
- Every direction has a thumbnail tile per card, a «خلصته» mark, a per-subject progress bar, and a lesson view with lead, definition blocks and a quiz pill.
- Live: https://a7medfouad737-max.github.io/masar/preview-a-home.html · preview-b-home.html · preview-c-home.html
- The preview pages keep a demo "done" set in localStorage (`masar.preview.done`) so the badges and progress are visible; it does not touch the real site's progress key.
- Still open: the other 14 Arabic-first files (quality l2–l8, rights l1–l4, l6–l8) after quality-l1, which shipped at v=87.

## Direction C on the real site — phase A (skin) — staged, not flipped
- New files: `styles-c.css` (override layer over styles.css), `app-c.js` (copy of app.js plus per-subject glyphs and card thumbnails), and three test pages `preview-c-real-{index,subject,lesson}.html` that load the real markup, data.js and app-c.js with the new skin.
- Phase A covers items 1-8 of the 30: per-subject colour identity, per-subject background pattern, per-subject icon, card tinted by its subject, thick black borders and offset shadows everywhere, slow floating background shapes, a lesson-derived thumbnail on every card (subject glyph, lesson number, first term), and Cairo for headings with Tajawal for body.
- The live pages are untouched: index.html / subject.html / lesson.html still load styles.css + app.js. Flipping means pointing them at styles-c.css and app-c.js.
- Test pages: https://a7medfouad737-max.github.io/masar/preview-c-real-index.html · preview-c-real-subject.html?subject=anatomy · preview-c-real-lesson.html?id=anatomy-l2
- Decision recorded for item 27: no fake exam countdown; use "آخر درس فتحته" with a resume button unless real exam dates are supplied.
- Next: phase B (items 9-18), then C (19-27), then D (28-30), then the flip.

## Direction C — phase B (organisation) — staged on the parallel pages
- Items 9-18 done in `app-c.js` + `styles-c.css`: total progress bar in the hero, per-subject bar in the home index, tabs (already there, restyled), «خلصته» mark, a real resume button driven by `S.last` (written whenever a lesson opens), instant search, a fixed Arabic lesson side-index built from the block headings, prev/next, a «خريطة» toggle that turns the subject list into numbered tiles, and slide plus question counters on every card.
- Also fixed from the parent's review: «تابع من حيث وقفت», «يتحدّث تلقائيًا», honest stats (quiz average shows «—» with no data, cards renamed «بطاقات للمراجعة»), and the stray subject index number removed from the subject banner.
- Live test pages unchanged in name: preview-c-real-index.html / -subject.html / -lesson.html
- Next: phase C (items 19-27), phase D (28-30), then the flip to the real pages.

## المرحلة (ج) — المذاكرة (بنود ١٩–٢٧)
- ١٩ كويز سريع في آخر الدرس (`quickQuizHTML` + `wireQuickQuiz` في app-c.js): ٣ أسئلة من كويز الدرس، نتيجة فورية، أعلى نتيجة في `S.quiz[id].quick`.
- ٢٠ شارات (`badgeDefs`/`badgesHTML`): مادة كاملة، ١٠ دروس، ١٠٠٪ كويز. صف في الرئيسية + زرار 🏅 في الشريط العائم.
- ٢١ وقفة ٣٠ ثانية (`wirePause`): أوفرلاي فيه ٣ فلاش كاردز وعدّاد ٣٠ ثانية.
- ٢٢ الفلاش كاردز التفاعلية موجودة، التقدّم في `S.cards`.
- ٢٣ مؤقت ٢٥/٥ (`buildDock` + `timerTick`): بيتحفظ في `S.timer` ويكمّل بعد إغلاق الصفحة.
- ٢٤ زرار «مش فاهم» تحت كل بلوك (`lessonExtras`)، بيتحفظ في `S.unsure`.
- ٢٥ صفحة مراجعة سريعة: `quickreview.html` + `renderReview()`.
- ٢٦ الإحصائيات: `.xstats` — دروس خلصتها + كويزات حليتها.
- ٢٧ بدل عدّاد الامتحان: سطر «آخر درس فتحته» في كارت الترحيب (`homeExtras`).

## المرحلة (د) — اللمسات (بنود ٢٨–٣٠)
- ٢٨ حركة اللمس: `:active` على الكروت/الإحصائيات/الأوبشنز.
- ٢٩ تكبير/تصغير خط الدرس: شريط `.ltools` (A− / A+) بيزوّم `.wrap`، محفوظ في `S.fs`.
- ٣٠ زر مشاركة رابط الدرس: Web Share API وإلا نسخ للكليبورد.

## إصلاحات ب٢
- شريط المواد بقى جريد ٤+٣ جوه حدود المحتوى (مفيش سكرول).
- زرار التلت شرايط يمين والدرج من اليمين؛ «كل المواد» شمال.
- كارت الدرس: مسافة ١٨px بين الصورة والنص، والميتا سطر تحت العنوان.
- الهيدر/الدرج/الشريط العائم اتنقلوا لـ`document.documentElement` عشان `animation` على `body` بيكسر `position:fixed`.

## فاضل
- المرحلة (ج) و(د) لسه على صفحات المعاينة `preview-c-real-*` + `quickreview.html`. القلب على الصفحات الحقيقية لسه.
- ١٤ صفحة عربي-أول (quality l2–l8, rights l1–l4, l6–l8) مؤجلة بقرار من الأب.

## القلب (٢٤ ديسمبر ١٢:٢٠ ص)
- الموقع الحقيقي بقى على C: `index.html` · `subject.html` · `lesson.html` · `quiz.html` بيحمّلوا `styles-c.css` + `app-c.js` بدل `styles.css` + `app.js`.
- «مراجعة سريعة» في الدرج بقت على `quickreview.html` (كانت index.html#review).
- نسخة رجوع جوه الريبو: `index.preflip.html` · `subject.preflip.html` · `lesson.preflip.html` · `quiz.preflip.html` · `app.preflip.js` · `styles.preflip.css`. الرجوع = رفعهم بأسمائهم الأصلية.
- إصلاح بعد القلب: الدرج مكانش بيفتح لأن `body.nav-open .drawer` مبقاش ينطبق (الدرج اتنقل لـ`documentElement`) — بقى `.drawer.open` / `.scrim.open`.
- تحقق: ٦٢/٦٢ ملف فيهم محتوى (أقل ملف ١٥ بلوك / ٥١٠٩ حرف)، الهيدر والدرج في كل الصفحات، الدرج من اليمين ١٠ عناصر، البحث رجّع نتايج، الكويز مفيش شرح قبل الإجابة، و٣٩٠px مفيش خروج أفقي في الأربع صفحات.

## تصحيحات الموبايل (بعد القلب)
- الشريط العائم على ٦٤٠px وتحت: شريط سفلي أفقي (`.dock` flex-direction:row) + `body{padding-bottom:78px}`.
- الهيدر على الموبايل أصغر، و`body{padding-top:calc(var(--hdr) + 14px)}`.
- لوحات المؤقت والشارات بقت `left/right:12px` على الموبايل.
- جملة الكويز: «الإجابة تظهر أول ما تختار».
- التحقق: viewport حقيقي ٣٩٠×٨٤٤ (`cloud_browser set-viewport --preset mobile`)، scrollWidth = clientWidth = 390 في الرئيسية والدرس.

## العربي-أول للجودة والحقوق (٢٤ ديسمبر ١:٣٠ ص)
- `build_ar2.py` + `run_ar2.py`: تحويل عربي-أول بيحافظ على المصطلح الإنجليزي inline بين قوسين، وبيضيف أي اختصار إنجليزي مش موجود في العربي آخر الجملة.
- اتحوّل: quality l2–l8 (٧) + rights l1–l4, l6–l8 (٧) = ١٤ ملف. مع quality-l1 السابق = ١٥/١٥.
- «غلط شائع» بقى عربي: قايمة `AR_WRONG` في `run_ar2.py` فيها الصياغة العربية لكل ملف (٦ لكل ملف).
- الفلاش كاردز والكويز والأسئلة: العربي أساسي، والإنجليزي اتشال من السطور الكاملة.
- تصحيحات محتوى بعد المراجعة: التقرير السنوي «مبني على تقارير البرامج» · ملف المقرر «النجاح أو الانسحاب» · مخرجات التعلم «والفهم».
- ملاحظة مهمة: `lib_lessons.replace_lesson` بيكتب الملف بنفسه وبيرجع نص 'replaced' — متحطش ناتجها في `data.js` (حصل مرة وأدى لمسح الملف، واترجع من `/tmp/data_before_ar2_manual.js`).

## المرحلة ١ من العشرين فكرة (٢٤ ديسمبر ١:٤٦ ص)
- **التكرار المتباعد** — `review.html`: بيجمع كل الكروت المستحقة النهاردة من `S.rev` (كل كارت ليه `due` و`box`)، واللي مش مستحق بيتأجل. بيظهر كارت «مستحق النهاردة» في الرئيسية (`.due-card`).
- **دفتر الأخطاء** — `mistakes.html`: كل سؤال غلط في أي كويز بيتسجل في `S.mist` بمفتاح السؤال، وبيتعرض مع الإجابة الصح، وزرار «شيله» لما يتظبط.
- **لوحة تقدم المادة** — `#pboard` جوه صفحة المادة: نسبة الإنجاز، عدد الملفات اللي فتحتها (`S.opened`)، وآخر فتح لكل ملف.
- زرار «فهمت» (`.gbtn`) تحت كل بلوك شرح في الدرس بيسجل `S.got`.
- لينكات الدرج: «مراجعة النهاردة» → `review.html`، «دفتر الأخطاء» → `mistakes.html`.
- التحقق: ٣٨٥ كارت في `review.html`، الدفتر بيسجل غلطة فعلية من كويز، واللوحة بتقرا من `localStorage` الحقيقي (مفيش أرقام وهمية).

## المرحلة ٢ من العشرين فكرة (٢٤ ديسمبر ١:٥٥ ص)
- **مراجعة اليوم** — `daily.html`: ١٠ أسئلة عشوائية من كل المواد، كل سؤال بيتقيّم لوحده، وفي الآخر النتيجة بتتسجل.
- **امتحان تجريبي** — `exam.html`: ٢٠ سؤال في ٢٠ دقيقة، بتختار المادة الأول (أو كل المواد)، مؤقت بيقفل لوحده، ومراجعة بالإجابات بعد التسليم.
- **اختبر نفسك قبل ما تذاكر** — في الدرس: أوفرلاي `#preBtn` بيسأل ٥ أسئلة من نفس المحاضرة قبل القراءة، وبيحفظ نتيجته في `S.pre`.
- **سجل المذاكرة** — `sessionsHTML()` آخر صفحة المراجعة: آخر ١٢ جلسة (مراجعة يومية / امتحان / كويز) بالنتيجة والتاريخ.
- **خريطة المادة** — زرار «خريطة» في صفحة المادة بقى خريطة كاملة: شريط تقدم المادة، ومجموعة لكل قسم (محاضرات / سكشن / أسئلة)، وكل ملف عليه حالته: ✓ خلصتها · بدأتها · لسه.
- مفاتيح `localStorage` جديدة: `S.sessions`، `S.pre` (فوق `S.rev`، `S.mist`، `S.got`، `S.opened`).
- التحقق: الجلسة اليومية سجلت ١٠ أسئلة ونتيجة فعلية في `S.sessions`، الامتحان اختار المادة وشغّل المؤقت، والأوفرلاي بيظهر قبل المحتوى.

## المرحلة ٣ من العشرين فكرة (٢٤ ديسمبر ٢:٠٠ ص) — جاهزة في الكود، لسه مش منشورة
- **ملاحظاتي** — `decorateReading()` بتحط زرار «✎ ملاحظة» على كل بلوك في الدرس، الملاحظة بتتحفظ في `S.notes[lessonId:blockIndex]`، وصفحة `notes.html` بتجمعها كلها (لينك لكل درس + مسح).
- **علّم** — زرار «🖍 علّم» بيعمل تظليل على البلوك، محفوظ في `S.hl[lessonId:blockIndex]`.
- **دوّر جوه المحتوى** — `search.html`: بحث في كل الـ٦٢ ملف (شرح + بطاقات + أسئلة) بـ`collectStrings()`، وبيطلع مقتطف لكل نتيجة، مش العناوين بس.
- **طباعة / PDF** — زرار في الدرس + بلوك `@media print` في `styles-c.css` (بيشيل الهيدر/الدرج/الدوك/أزرار الأدوات ويقسّم البلوكات).
- **الامتحان قرّب** — `examsoon.html`: كارت لكل مادة فيه أهم المصطلحات (من `defs`) وأكتر الأخطاء (من `mistakes`).
- لينكات الدرج الجديدة: ملاحظاتي · دوّر جوه المحتوى · الامتحان قرّب.
- **تابات الموبايل** — على ٥٢٠px وتحت: `flex-wrap:wrap` للتابات + توسيط التاب النشط لما يكون فيه سكرول.
- مفاتيح `localStorage` جديدة: `S.notes`، `S.hl`. كلها محلية على المتصفح، مفيش أي حاجة بتتبعت للسيرفر.
- **الحاجز:** جلسة GitHub في متصفح النشر بقت مسجّلة خروج، فالمرفوع لسه نسخة المرحلة ٢. بعد الدخول: رفع `app-c.js` (v=19) + `styles-c.css` (v=21) + الصفحات الثمانية + `notes.html` + `search.html` + `examsoon.html`.

### تصحيحات المرحلة ٣ بعد التحقق (٢٤ ديسمبر ٢:٣٥ ص)
- **زرار «ملاحظة»/«علّم» مكانوا مش شغالين:** الهاندلر كان بره الـclosure فمش شايف `S`/`save`/`openNoteEditor`. اتنقل جوه الـIIFE.
- **الملاحظة كانت بتطلع عمود ضيق:** البلوك `.bh` أصله `display:flex` فالملاحظة بقت عنصر جنبه. اتصلح بـ`.blk{flex-wrap:wrap}` + `.blk > .note-slot{flex:0 0 100%}` (وكذلك `.btools`).
- **«أكتر الأخطاء» في examsoon:** كان بيلزق عنوان الخطأ بالجملة وبيطبع `f.id` مكان العربي، ولينكه `subject=undefined`. بقى `mistRow()` بيرسم: شارة الخطأ + الجملة الصح + العربي، واللينك صح (`warns.push([m[0],m[1],m[2],f.subject,f.id])`).
- **مسارات الصور في نتايج البحث:** `collectStrings(..., skip)` بيتخطى مفاتيح `src/img/t/url/eager`.
- **أرقام النسخ:** `app-c.js?v=22` و`styles-c.css?v=24` في الـ١٢ صفحة.
- التحقق: الملاحظة اتحفظت وظهرت بعرض البلوك كامل، التظليل اشتغل، ٤٢ سطر أخطاء في examsoon بجُمل كاملة وعربي سليم، وبحث «nephron» رجّع ٨ نتايج بلا مسارات صور.

## المرحلة ٤ من العشرين فكرة (٢٤ ديسمبر ٣:٠٠ ص) — جاهزة محليًا، لسه مش مرفوعة
- **أوفلاين (PWA)** — `manifest.json` + `sw.js` + `icon-192.png`/`icon-512.png`. الاستراتيجية: الصفحات network-first (التحديث بيبان على طول) مع fallback للكاش، والأصول cache-first مع تحديث في الخلفية. اسم الكاش `masar-v4-1` وبيتمسح القديم في `activate`. فيه شريط «فيه إصدار جديد من الموقع — حدّث» لما SW جديد يتثبت. التسجيل في `phase4.js` (HTTPS أو localhost بس).
- **شارك كويز** — زرار «🔗 شارك الكويز» في صفحة الكويز + `share.html`. اللينك `share.html#d=<base64url>` وجواه الأسئلة والاختيارات والإجابة الصح والشرح بس (`{t,s,q}`) — مفيش أي ملاحظات ولا شروح ولا نتايج ولا تقدم (متأكد بالاختبار: ١٩٦٨ بايت، مفيش أي مفتاح شخصي). اللي يفتحه يحل من غير حساب ومن غير أي تخزين.
- **صوت** — شريط `.vbar` تحت (فوق الدوك): تشغيل/وقف مؤقت + سرعة (٠.٨× · ١× · ١.٢٥×) + وقف. بيقرا البلوكات بالترتيب: إنجليزي `en-US` ثم عربي `ar-EG`، وبالعكس في المواد العربي-أول (quality/rights). البلوك اللي بيتقرا بيتظلل `.vnow` وبيتمرر له.
- **اشرحه بكلامك** — زرار «✍ اشرحه بكلامك» على كل بلوك، بيتحفظ في `S.explain[lessonId:blockIndex] = {t, ts}`، وصفحة `explain.html` بترجّعه، واللي عدّى عليه ٧ أيام بيطلع «جاهز للمراجعة» بلون مختلف.
- **مراجعة قبل النوم** — `sleep.html`: ٥ بطاقات عشوائية من الدروس اللي فتحها/خلّصها، كارت واحد في المرة، اضغط تقلبه، «عرفتها ✓» أو «اللي بعدها».
- **سؤال اليوم** — مش على الموقع بقرار الأب (توصيل في الشات).
- لينكات الدرج الجديدة: اشرحه بكلامك · مراجعة قبل النوم.
- **التحقق المحلي** (سيرفر محلي + Chrome headless على ٣٩٠×٨٤٤): الـ١٥ صفحة بتفتح بلا أخطاء كونسول، الملاحظة/الشرح بيتحفظوا، لينك المشاركة بيتبني ويفتح كويز شغال، وصفحة النوم بتقلب الكارت. اختبار أوفلاين: بعد تفعيل SW وقطع الشبكة، index وlesson وexamsoon وsleep فتحوا بمحتوى كامل.
- **ملفات الرفعة:** `app-c.js` (v=23) · `styles-c.css` (v=25) · `phase4.js` (v=1) · `sw.js` · `manifest.json` · `icon-192.png` · `icon-512.png` · ١٥ صفحة HTML (index · subject · lesson · quiz · review · mistakes · daily · exam · quickreview · notes · search · examsoon · share · explain · sleep) · `MIGRATION-NOTES.md`.
- **محتاج تجربة على تليفون حقيقي:** الصوت فعلًا بيطلع (headless ملهوش صوت)، وتثبيت PWA على الشاشة الرئيسية.

### تصحيحات المرحلة ٤ (٢٤ ديسمبر ٢:٥٠ ص)
- **شريط الصوت** بقى جوه `#lhead` (static مش fixed) — مش بيغطي أي بلوك خالص، وبيتعاد بناؤه مع كل إعادة رسم للدرس.
- **bidi:** `p.en` و`.cen` و`.en` بقى عليهم `direction:ltr; text-align:left; unicode-bidi:isolate` — الترقيم الإنجليزي (النقطة/الفاصلة) بقى في مكانه الصح.
- **زرار «شارك الكويز»** اتنقل في `div.share-wrap` بعد `#qhead` — مش فوق الـbreadcrumb.
- **الكويز المشترك:** الإجابة مبتظهرش غير بعد ما اللي فتح اللينك يختار (اتأكد: قبل الضغط مفيش أي `.ok/.no` ولا شرح). واتضاف تمييز واضح للأخضر/الأحمر.
- **الأيقونة المكسورة في الصورة** كانت صور الدرس مش موجودة في نسختي المحلية بس — الستة كلهم بيرجعوا 200 على الموقع الحقيقي. نزّلتهم محليًا.
