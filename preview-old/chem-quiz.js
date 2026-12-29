/* مسار — اختبارات أسئلة الكيمياء
   بتضيف كويز لكل ملف أسئلة في المادة، من غير ما تلمس باقي البيانات في data.js.
   لازم تتحمّل بعد data.js وقبل app-c.js. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;
  var M = {
 "chem-q1": {
  "titleAr": "Answer Reef — أسئلة الكيمياء",
  "detail": "اختبار تفاعلي على أسئلة Answer Reef (٣٤ سؤال اختيار من متعدد) — تصحيح فوري ودرجة.",
  "quiz": [
   {
    "q": "All disaccharides are reducing agents except",
    "qAr": "كل السكريات الثنائية عوامل مختزلة ما عدا",
    "opts": [
     "Lactose",
     "Maltose",
     "Sucrose"
    ],
    "optAr": [
     "لاكتوز",
     "مالتوز",
     "سكروز"
    ],
    "a": 2,
    "ex": "Sucrose is the only non-reducing sugar: it is not oxidised, so no coloured precipitate.",
    "exAr": "السكروز هو السكر الوحيد غير المختزل، مبيتأكسدش فمش بيدّي راسب ملوّن."
   },
   {
    "q": "Sucrose is made up of",
    "qAr": "السكروز بيتكوّن من",
    "opts": [
     "Glucose + fructose",
     "Galactose + glucose",
     "Glucose + glucose"
    ],
    "optAr": [
     "جلوكوز + فركتوز",
     "جالاكتوز + جلوكوز",
     "جلوكوز + جلوكوز"
    ],
    "a": 0,
    "ex": "Sucrose = glucose + fructose.",
    "exAr": "سكروز = جلوكوز + فركتوز."
   },
   {
    "q": "Lactose is made up of",
    "qAr": "اللاكتوز بيتكوّن من",
    "opts": [
     "Glucose + fructose",
     "Galactose + glucose",
     "Glucose + glucose"
    ],
    "optAr": [
     "جلوكوز + فركتوز",
     "جالاكتوز + جلوكوز",
     "جلوكوز + جلوكوز"
    ],
    "a": 1,
    "ex": "Lactose = glucose + galactose.",
    "exAr": "لاكتوز = جلوكوز + جالاكتوز."
   },
   {
    "q": "Maltose is made up of",
    "qAr": "المالتوز بيتكوّن من",
    "opts": [
     "Glucose + fructose",
     "Galactose + glucose",
     "Glucose + glucose"
    ],
    "optAr": [
     "جلوكوز + فركتوز",
     "جالاكتوز + جلوكوز",
     "جلوكوز + جلوكوز"
    ],
    "a": 2,
    "ex": "Maltose is two glucose units.",
    "exAr": "مالتوز = وحدتين جلوكوز."
   },
   {
    "q": "Molish test is used as an identification test for",
    "qAr": "اختبار موليش بيستخدم كاختبار تعرّف على",
    "opts": [
     "Carbohydrates",
     "Proteins",
     "Lipids"
    ],
    "optAr": [
     "كربوهيدرات",
     "بروتينات",
     "دهون"
    ],
    "a": 0,
    "ex": "Molish is the general test for carbohydrates; a violet ring is positive.",
    "exAr": "موليش هو الاختبار العام للكربوهيدرات، والحلقة البنفسجية معناها موجب."
   },
   {
    "q": "In Molish test a violet ring appears. This indicates the presence of",
    "qAr": "في اختبار موليش ظهرت حلقة بنفسجية. ده معناه وجود",
    "opts": [
     "Carbohydrates",
     "Proteins",
     "Lipids"
    ],
    "optAr": [
     "كربوهيدرات",
     "بروتينات",
     "دهون"
    ],
    "a": 0,
    "ex": "The violet ring is the positive stamp of Molish.",
    "exAr": "الحلقة البنفسجية علامة موجب في موليش."
   },
   {
    "q": "In Molish test the result is negative. This indicates that the unknown is",
    "qAr": "نتيجة موليش سالبة. ده معناه إن المجهول",
    "opts": [
     "Carbohydrates",
     "Proteins",
     "Sucrose"
    ],
    "optAr": [
     "كربوهيدرات",
     "بروتينات",
     "سكروز"
    ],
    "a": 1,
    "ex": "No violet ring = not a carbohydrate, and sucrose is a carbohydrate.",
    "exAr": "مفيش حلقة = مش كربوهيدرات، والسكروز كربوهيدرات."
   },
   {
    "q": "If the result of the iodine test is blue, the unknown is",
    "qAr": "لو نتيجة اختبار اليود أزرق، يبقى المجهول",
    "opts": [
     "Starch",
     "Glucose",
     "Fructose"
    ],
    "optAr": [
     "نشا",
     "جلوكوز",
     "فركتوز"
    ],
    "a": 0,
    "ex": "Iodine turns blue or violet with starch only.",
    "exAr": "اليود بيبقى أزرق أو بنفسجي مع النشا بس."
   },
   {
    "q": "Iodine test is a general test for",
    "qAr": "اختبار اليود هو اختبار عام لـ",
    "opts": [
     "Starch",
     "Glucose",
     "Fructose"
    ],
    "optAr": [
     "نشا",
     "جلوكوز",
     "فركتوز"
    ],
    "a": 0,
    "ex": "Mono and disaccharides stay yellow with iodine.",
    "exAr": "الأحادي والثنائي بيفضلوا أصفر مع اليود."
   },
   {
    "q": "Fehling test is used for",
    "qAr": "اختبار فهلنج بيستخدم عشان",
    "opts": [
     "Distinguish between reducing and non-reducing sugar",
     "Distinguish between carbohydrates and protein",
     "Distinguish between fructose and glucose"
    ],
    "optAr": [
     "تفرّق بين السكر المختزل وغير المختزل",
     "تفرّق بين الكربوهيدرات والبروتين",
     "تفرّق بين الفركتوز والجلوكوز"
    ],
    "a": 0,
    "ex": "A coloured precipitate means reducing; blue that stays blue means non-reducing.",
    "exAr": "راسب ملوّن = مختزل، والأزرق الثابت = غير مختزل."
   },
   {
    "q": "The components of Fehling test are",
    "qAr": "مكوّنات اختبار فهلنج هي",
    "opts": [
     "Unknown solution + F.A + F.B",
     "Unknown solution + F.A + HCl",
     "Unknown solution + F.B + HCl"
    ],
    "optAr": [
     "محلول المجهول + F.A + F.B",
     "محلول المجهول + F.A + حمض هيدروكلوريك",
     "محلول المجهول + F.B + حمض هيدروكلوريك"
    ],
    "a": 0,
    "ex": "2 mL of sugar solution + 1 mL F.A + 1 mL F.B, then heat 2 to 3 minutes.",
    "exAr": "٢ مل محلول سكر + ١ مل F.A + ١ مل F.B، وتسخين ٢ لـ٣ دقايق."
   },
   {
    "q": "If the result is negative in Fehling test, the unknown is",
    "qAr": "لو نتيجة فهلنج سالبة، يبقى المجهول",
    "opts": [
     "Glucose",
     "Lactose",
     "Sucrose"
    ],
    "optAr": [
     "جلوكوز",
     "لاكتوز",
     "سكروز"
    ],
    "a": 2,
    "ex": "No colour change means a non-reducing sugar, which is sucrose.",
    "exAr": "مفيش تغيير في اللون = سكر غير مختزل = سكروز."
   },
   {
    "q": "If the result is reddish-brown in Benedict test, the unknown is",
    "qAr": "لو النتيجة في بندكت راسب بني محمر، يبقى المجهول",
    "opts": [
     "Glucose",
     "Sucrose",
     "Albumin"
    ],
    "optAr": [
     "جلوكوز",
     "سكروز",
     "ألبومين"
    ],
    "a": 0,
    "ex": "A coloured precipitate means a reducing sugar such as glucose.",
    "exAr": "راسب ملوّن = سكر مختزل زي الجلوكوز."
   },
   {
    "q": "In Barfoed's test a red precipitate appears within 2 to 5 minutes. That result is",
    "qAr": "في بارفويد ظهر راسب أحمر في ٢ لـ٥ دقايق. النتيجة دي",
    "opts": [
     "Reducing monosaccharides",
     "Reducing disaccharide",
     "Starch"
    ],
    "optAr": [
     "سكريات أحادية مختزلة",
     "سكر ثنائي مختزل",
     "نشا"
    ],
    "a": 0,
    "ex": "Disaccharides need more than 5 minutes in Barfoed's test.",
    "exAr": "الثنائي محتاج أكتر من ٥ دقايق في بارفويد."
   },
   {
    "q": "If the observation in Seliwanoff test is faint pink, the result is",
    "qAr": "لو الملاحظة في سيليوانوف وردي باهت، النتيجة",
    "opts": [
     "Fructose",
     "Glucose",
     "Sucrose"
    ],
    "optAr": [
     "فركتوز",
     "جلوكوز",
     "سكروز"
    ],
    "a": 1,
    "ex": "Faint pink = glucose; cherry red = fructose.",
    "exAr": "وردي باهت = جلوكوز، وأحمر كرزي = فركتوز."
   },
   {
    "q": "If the observation in Seliwanoff test is cherry red, the result is",
    "qAr": "لو الملاحظة في سيليوانوف أحمر كرزي، النتيجة",
    "opts": [
     "Fructose",
     "Glucose",
     "Sucrose"
    ],
    "optAr": [
     "فركتوز",
     "جلوكوز",
     "سكروز"
    ],
    "a": 0,
    "ex": "Cherry red means fructose, because fructose is a ketose.",
    "exAr": "أحمر كرزي = فركتوز، لأنه كيتوز."
   },
   {
    "q": "An unknown gives a positive Molish test and a positive iodine test. The unknown is",
    "qAr": "مجهول طلّع موليش موجب ويود موجب. المجهول ده",
    "opts": [
     "Fructose",
     "Glucose",
     "Starch"
    ],
    "optAr": [
     "فركتوز",
     "جلوكوز",
     "نشا"
    ],
    "a": 2,
    "ex": "Molish positive means carbohydrate, iodine positive means starch, and starch is a carbohydrate.",
    "exAr": "موليش موجب = كربوهيدرات، ويود موجب = نشا، والنشا كربوهيدرات."
   },
   {
    "q": "The main test for identification of carboxylic acids is",
    "qAr": "الاختبار الأساسي للتعرف على الأحماض الكربوكسيلية هو",
    "opts": [
     "Molish test",
     "Acidity test",
     "Sodium hydroxide test"
    ],
    "optAr": [
     "اختبار موليش",
     "اختبار الحموضة",
     "اختبار هيدروكسيد الصوديوم"
    ],
    "a": 1,
    "ex": "Sodium carbonate gives effervescence, and that is the entry test for carboxylic acids.",
    "exAr": "كربونات الصوديوم بتدي فوران، وده الاختبار الأساسي للأحماض."
   },
   {
    "q": "Acidity test gives effervescence, then potassium permanganate stays violet. The unknown is",
    "qAr": "الحموضة طلّعت فوران، والبرمنجنات فضل بنفسجي. المجهول",
    "opts": [
     "Ethanol",
     "Acetic acid",
     "Acetone"
    ],
    "optAr": [
     "إيثانول",
     "حمض أسيتيك",
     "أسيتون"
    ],
    "a": 1,
    "ex": "Purple persists means acetic acid; formic acid would fade with a brown precipitate.",
    "exAr": "البنفسجي بيفضل = أسيتيك، والفورميك كان هيبهت ويطلّع راسب بني."
   },
   {
    "q": "Acidity test gives effervescence, then potassium permanganate gives a brown precipitate. The unknown is",
    "qAr": "الحموضة طلّعت فوران، والبرمنجنات طلّعت راسب بني. المجهول",
    "opts": [
     "Ethanol",
     "Acetic acid",
     "Formic acid"
    ],
    "optAr": [
     "إيثانول",
     "حمض أسيتيك",
     "حمض فورميك"
    ],
    "a": 2,
    "ex": "The purple fades and a brown precipitate forms, which is formic acid.",
    "exAr": "البنفسجي بيبهت وراسب بني بيتكوّن = فورميك."
   },
   {
    "q": "Acidity is positive, permanganate is negative, then calcium chloride gives a white precipitate. The unknown is",
    "qAr": "الحموضة موجبة، والبرمنجنات سالبة، وكلوريد الكالسيوم طلّع راسب أبيض. المجهول",
    "opts": [
     "Oxalic acid",
     "Acetic acid",
     "Formic acid"
    ],
    "optAr": [
     "حمض أوكساليك",
     "حمض أسيتيك",
     "حمض فورميك"
    ],
    "a": 0,
    "ex": "A white precipitate with CaCl2 in the cold means oxalic acid.",
    "exAr": "راسب أبيض مع كلوريد الكالسيوم على البارد = أوكساليك."
   },
   {
    "q": "The identification route gives positive acidity and positive ferric chloride tests. The unknown is",
    "qAr": "المسار طلع موجب في الحموضة وموجب في كلوريد الحديديك. المجهول",
    "opts": [
     "Oxalic acid",
     "Acetic acid",
     "Salicylic acid"
    ],
    "optAr": [
     "حمض أوكساليك",
     "حمض أسيتيك",
     "حمض ساليسيليك"
    ],
    "a": 2,
    "ex": "Violet with FeCl3 means salicylic acid, confirmed by the crimson formaldehyde test.",
    "exAr": "بنفسجي مع الحديديك = ساليسيليك، ويتأكد بقرمزي الفورمالدهيد."
   },
   {
    "q": "The identification route of ammonium oxalate is",
    "qAr": "مسار التعرف على أوكسالات الأمونيوم هو",
    "opts": [
     "Sodium carbonate negative, ammonium with NaOH, calcium chloride positive",
     "Sodium carbonate positive, ammonium with NaOH, calcium chloride positive",
     "Sodium carbonate positive, ammonium with NaOH, calcium chloride negative"
    ],
    "optAr": [
     "كربونات سالبة، أمونيوم مع الصوديوم، كالسيوم موجب",
     "كربونات موجبة، أمونيوم مع الصوديوم، كالسيوم موجب",
     "كربونات موجبة، أمونيوم مع الصوديوم، كالسيوم سالب"
    ],
    "a": 0,
    "ex": "The carboxylate is already neutralised, so Na2CO3 is negative; NaOH releases ammonia; CaCl2 gives a white precipitate.",
    "exAr": "الكربوكسيلات متعادلة فالكربونات سالبة، والصوديوم بيطلّع أمونيا، والكالسيوم راسب أبيض."
   },
   {
    "q": "The test for identification of benzaldehyde is",
    "qAr": "اختبار التعرف على البنزالدهيد هو",
    "opts": [
     "Auto-oxidation",
     "Formaldehyde test",
     "Iodoform test"
    ],
    "optAr": [
     "أوتوأكسدة",
     "اختبار الفورمالدهيد",
     "اختبار الأيودوفورم"
    ],
    "a": 0,
    "ex": "A drop left in air oxidises slowly to white crystals of benzoic acid.",
    "exAr": "نقطة في الهوا بتتأكسد ببطء وتدي بلورات بيضاء من حمض البنزويك."
   },
   {
    "q": "What is Molarity (M)?",
    "qAr": "يعني إيه المولارية؟",
    "opts": [
     "Moles of solute per kilogram of solvent",
     "Moles of solute per litre of solution",
     "Equivalents of solute per litre of solution"
    ],
    "optAr": [
     "مولات المذاب لكل كيلوجرام مذيب",
     "مولات المذاب لكل لتر محلول",
     "مكافئات المذاب لكل لتر محلول"
    ],
    "a": 1,
    "ex": "Molarity counts moles of solute in one litre of solution; unit mol/L.",
    "exAr": "المولارية مولات المذاب في لتر محلول، وحدتها مول/لتر."
   },
   {
    "q": "What is Molality (m)?",
    "qAr": "يعني إيه المولالية؟",
    "opts": [
     "Moles of solute per litre of solution",
     "Equivalents of solute per litre of solution",
     "Moles of solute per kilogram of solvent"
    ],
    "optAr": [
     "مولات المذاب لكل لتر محلول",
     "مكافئات لكل لتر محلول",
     "مولات المذاب لكل كيلوجرام مذيب"
    ],
    "a": 2,
    "ex": "Molality counts moles of solute per kilogram of solvent; unit mol/kg.",
    "exAr": "المولالية مولات المذاب لكل كيلوجرام مذيب."
   },
   {
    "q": "What is Normality (N)?",
    "qAr": "يعني إيه النورمالية؟",
    "opts": [
     "Moles of solute per litre of solution",
     "Equivalents of solute per litre of solution",
     "Moles of solute per kilogram of solvent"
    ],
    "optAr": [
     "مولات المذاب لكل لتر محلول",
     "مكافئات المذاب لكل لتر محلول",
     "مولات المذاب لكل كيلوجرام مذيب"
    ],
    "a": 1,
    "ex": "Normality counts gram-equivalents per litre; unit eq/L.",
    "exAr": "النورمالية عدد المكافئات الجرامية في لتر محلول."
   },
   {
    "q": "Which concentration unit depends on the volume of the solution?",
    "qAr": "أنهي وحدة تركيز بتعتمد على حجم المحلول؟",
    "opts": [
     "Molality",
     "Molarity",
     "Both A and B"
    ],
    "optAr": [
     "مولالية",
     "مولارية",
     "الاتنين"
    ],
    "a": 1,
    "ex": "Molarity divides by the volume of solution, so it changes with temperature.",
    "exAr": "المولارية بتقسم على حجم المحلول، فبتتغير مع درجة الحرارة."
   },
   {
    "q": "Which concentration unit depends on the mass of the solvent?",
    "qAr": "أنهي وحدة تركيز بتعتمد على كتلة المذيب؟",
    "opts": [
     "Normality",
     "Molarity",
     "Molality"
    ],
    "optAr": [
     "نورمالية",
     "مولارية",
     "مولالية"
    ],
    "a": 2,
    "ex": "Molality divides by the mass of solvent, so temperature does not change it.",
    "exAr": "المولالية بتقسم على كتلة المذيب، فدرجة الحرارة مش بتغيّرها."
   },
   {
    "q": "Which concentration unit is expressed in equivalents per litre?",
    "qAr": "أنهي وحدة بتتعبّر بالمكافئ لكل لتر؟",
    "opts": [
     "Molarity",
     "Molality",
     "Normality"
    ],
    "optAr": [
     "مولارية",
     "مولالية",
     "نورمالية"
    ],
    "a": 2,
    "ex": "Equivalents per litre is the definition of normality.",
    "exAr": "المكافئ لكل لتر هو تعريف النورمالية."
   },
   {
    "q": "The unit of Molarity is",
    "qAr": "وحدة المولارية هي",
    "opts": [
     "mol/kg",
     "eq/L",
     "mol/L"
    ],
    "optAr": [
     "مول/كجم",
     "مكافئ/لتر",
     "مول/لتر"
    ],
    "a": 2,
    "ex": "Molarity is moles per litre.",
    "exAr": "المولارية مولات على لتر."
   },
   {
    "q": "The unit of Molality is",
    "qAr": "وحدة المولالية هي",
    "opts": [
     "mol/L",
     "mol/kg",
     "eq/L"
    ],
    "optAr": [
     "مول/لتر",
     "مول/كجم",
     "مكافئ/لتر"
    ],
    "a": 1,
    "ex": "Molality is moles per kilogram of solvent. The source deck printed no options for this one; the three units were added.",
    "exAr": "المولالية مولات على كيلوجرام مذيب. الملف مفيهوش اختيارات للسؤال ده، فالاختيارات اتضافت."
   },
   {
    "q": "The unit of Normality is",
    "qAr": "وحدة النورمالية هي",
    "opts": [
     "mol/kg",
     "eq/L",
     "mol/L"
    ],
    "optAr": [
     "مول/كجم",
     "مكافئ/لتر",
     "مول/لتر"
    ],
    "a": 1,
    "ex": "Normality is equivalents per litre.",
    "exAr": "النورمالية مكافئات على لتر."
   },
   {
    "q": "1 ppm = 1 …",
    "qAr": "١ جزء في المليون = ١ …",
    "opts": [
     "mg/mL",
     "mg/dL",
     "mg/L"
    ],
    "optAr": [
     "مجم/مل",
     "مجم/دسل",
     "مجم/لتر"
    ],
    "a": 2,
    "ex": "1 ppm is 1 mg of solute per litre of solution.",
    "exAr": "واحد ppm = واحد مللي جرام مذاب في لتر محلول."
   }
  ]
 },
 "chem-q2": {
  "titleAr": "Oasis Trek — أسئلة الكيمياء",
  "detail": "اختبار تفاعلي على أسئلة Oasis Trek (٦٧ سؤال اختيار من متعدد) — تصحيح فوري ودرجة.",
  "quiz": [
   {
    "q": "A solution is best defined as:",
    "qAr": "أفضل تعريف للمحلول:",
    "opts": [
     "A heterogeneous mixture",
     "A homogeneous mixture of solute and solvent",
     "A pure substance",
     "A suspension"
    ],
    "optAr": [
     "خليط غير متجانس",
     "خليط متجانس من مذاب ومذيب",
     "مادة نقية",
     "معلّق"
    ],
    "a": 1,
    "ex": "A solution is homogeneous: its parts are evenly mixed and cannot be separated by filtration.",
    "exAr": "المحلول خليط متجانس لأن مكوناته موزعة بانتظام، ومش بنقدر نفصلها بالترشيح."
   },
   {
    "q": "The substance present in the lesser amount and being dissolved is the:",
    "qAr": "المادة الموجودة بكمية أقل والتي تذوب هي:",
    "opts": [
     "Solvent",
     "Solute",
     "Precipitate",
     "Catalyst"
    ],
    "optAr": [
     "المذيب",
     "المذاب",
     "الراسب",
     "الحفّاز"
    ],
    "a": 1,
    "ex": "The solute is what dissolves, usually in the smaller amount.",
    "exAr": "المذاب هو اللي بيذوب، وبيبقى عادةً الكمية الأقل."
   },
   {
    "q": "The substance that does the dissolving and is usually in the larger amount is the:",
    "qAr": "المادة التي تُذيب وتكون عادةً بكمية أكبر هي:",
    "opts": [
     "Solute",
     "Solvent",
     "Electrolyte",
     "Ion"
    ],
    "optAr": [
     "المذاب",
     "المذيب",
     "الإلكتروليت",
     "الأيون"
    ],
    "a": 1,
    "ex": "The solvent dissolves the solute and is usually the larger amount.",
    "exAr": "المذيب هو اللي بيذيب المذاب، وموجود بكمية أكبر."
   },
   {
    "q": "In an aqueous solution, the solvent is:",
    "qAr": "في المحلول المائي يكون المذيب:",
    "opts": [
     "Ethanol",
     "Water",
     "Oil",
     "Kerosene"
    ],
    "optAr": [
     "الإيثانول",
     "الماء",
     "الزيت",
     "الكيروسين"
    ],
    "a": 1,
    "ex": "Aqueous means water, so water is the solvent.",
    "exAr": "كلمة aqueous معناها مائي، يعني الماء هو المذيب."
   },
   {
    "q": "In soda water, the solute identified in the lecture is:",
    "qAr": "في المياه الغازية، المذاب المذكور في المحاضرة هو:",
    "opts": [
     "Oxygen",
     "Nitrogen",
     "Carbon dioxide",
     "Sodium chloride"
    ],
    "optAr": [
     "الأكسجين",
     "النيتروجين",
     "ثاني أكسيد الكربون",
     "كلوريد الصوديوم"
    ],
    "a": 2,
    "ex": "The dissolved gas is CO2, trapped under high pressure.",
    "exAr": "الغاز المذاب هو ثاني أكسيد الكربون، وبيتحبس تحت ضغط عالي."
   },
   {
    "q": "In vinegar, the solute is:",
    "qAr": "في الخل، المذاب هو:",
    "opts": [
     "Water",
     "Acetic acid",
     "Sodium chloride",
     "Isopropyl alcohol"
    ],
    "optAr": [
     "الماء",
     "حمض الأسيتيك",
     "كلوريد الصوديوم",
     "كحول الأيزوبروبيل"
    ],
    "a": 1,
    "ex": "Vinegar is an aqueous solution of acetic acid.",
    "exAr": "الخل محلول مائي فيه حمض الأسيتيك مذاب في الماء."
   },
   {
    "q": "The principle 'like dissolves like' means that:",
    "qAr": "مبدأ «الشبيه يذيب الشبيه» معناه:",
    "opts": [
     "Polar substances tend to dissolve in polar solvents",
     "All substances dissolve in water",
     "Nonpolar substances dissolve only in water",
     "Solubility is independent of polarity"
    ],
    "optAr": [
     "المواد القطبية تميل للذوبان في مذيبات قطبية",
     "كل المواد تذوب في الماء",
     "المواد غير القطبية تذوب في الماء فقط",
     "الذوبانية لا تعتمد على القطبية"
    ],
    "a": 0,
    "ex": "Polar dissolves in polar, nonpolar in nonpolar.",
    "exAr": "القطبي يذوب في القطبي، وغير القطبي يذوب في غير القطبي."
   },
   {
    "q": "Oil and grease are described as dissolving in:",
    "qAr": "الزيوت والشحوم تذوب في:",
    "opts": [
     "Water",
     "Polar solvents only",
     "Nonpolar solvents such as kerosene",
     "Aqueous salt solutions"
    ],
    "optAr": [
     "الماء",
     "مذيبات قطبية فقط",
     "مذيبات غير قطبية زي الكيروسين",
     "محاليل ملحية مائية"
    ],
    "a": 2,
    "ex": "Oils are nonpolar, so they dissolve in a nonpolar solvent such as kerosene.",
    "exAr": "الزيوت غير قطبية، فبتذوب في مذيب غير قطبي زي الكيروسين."
   },
   {
    "q": "A solution that contains ions and can conduct electric current is a(n):",
    "qAr": "المحلول اللي فيه أيونات ويوصّل التيار الكهربي هو:",
    "opts": [
     "Nonelectrolyte",
     "Electrolyte",
     "Suspension",
     "Colloid"
    ],
    "optAr": [
     "غير إلكتروليت",
     "إلكتروليت",
     "معلّق",
     "غروي"
    ],
    "a": 1,
    "ex": "Free ions are what let the solution conduct.",
    "exAr": "وجود الأيونات الحرة هو اللي بيخلي المحلول يوصّل الكهرباء."
   },
   {
    "q": "A strong electrolyte such as NaCl in water undergoes:",
    "qAr": "الإلكتروليت القوي زي NaCl في الماء بيعمل:",
    "opts": [
     "No dissociation",
     "Partial dissociation only",
     "Complete dissociation",
     "Crystallization only"
    ],
    "optAr": [
     "من غير تفكك",
     "تفكك جزئي بس",
     "تفكك كامل",
     "تبلور بس"
    ],
    "a": 2,
    "ex": "A strong electrolyte dissociates completely into ions, so it conducts strongly.",
    "exAr": "القوي بيتفكك كليًا لأيونات، فبيوصّل الكهرباء بقوة."
   },
   {
    "q": "After NaCl dissolves in water, the particles shown in the lecture are:",
    "qAr": "بعد ذوبان NaCl في الماء، الجزيئات المذكورة هي:",
    "opts": [
     "NaCl molecules only",
     "Na+ and Cl- ions",
     "Electrons only",
     "Neutral sodium atoms"
    ],
    "optAr": [
     "جزيئات NaCl بس",
     "أيونات Na+ و Cl-",
     "إلكترونات بس",
     "ذرات صوديوم متعادلة"
    ],
    "a": 1,
    "ex": "Dissociation gives separate Na+ and Cl- ions.",
    "exAr": "التفكك بيدّينا أيونات Na+ و Cl- منفصلة."
   },
   {
    "q": "A weak electrolyte is characterized by:",
    "qAr": "الإلكتروليت الضعيف يتميز بـ:",
    "opts": [
     "Only a few ions in solution",
     "Complete ionization",
     "No ions at all",
     "Only solid particles"
    ],
    "optAr": [
     "أيونات قليلة بس في المحلول",
     "تأين كامل",
     "مفيش أيونات خالص",
     "جزيئات صلبة بس"
    ],
    "a": 0,
    "ex": "It ionizes partially, so few ions and weak conduction.",
    "exAr": "بيتأين جزئيًا، فبيدّي أيونات قليلة وتوصيل ضعيف."
   },
   {
    "q": "Which is given as an example of a weak electrolyte?",
    "qAr": "إيه المذكور كمثال على إلكتروليت ضعيف؟",
    "opts": [
     "NaCl",
     "HF",
     "Sucrose",
     "Brass"
    ],
    "optAr": [
     "NaCl",
     "HF",
     "السكروز",
     "النحاس الأصفر"
    ],
    "a": 1,
    "ex": "HF is a weak acid and ionizes partially in water.",
    "exAr": "HF حمض ضعيف بيتأين جزئيًا في الماء."
   },
   {
    "q": "A nonelectrolyte:",
    "qAr": "غير الإلكتروليت:",
    "opts": [
     "Forms many ions",
     "Conducts electricity strongly",
     "Does not form ions in solution",
     "Must be an ionic solid"
    ],
    "optAr": [
     "بيكوّن أيونات كتير",
     "بيوصّل الكهرباء بقوة",
     "مش بيكوّن أيونات في المحلول",
     "لازم يكون صلب أيوني"
    ],
    "a": 2,
    "ex": "No ions means no conduction.",
    "exAr": "من غير أيونات مفيش توصيل كهربي."
   },
   {
    "q": "Which substance is listed as a nonelectrolyte?",
    "qAr": "إيه المادة المذكورة كغير إلكتروليت؟",
    "opts": [
     "HCl",
     "KOH",
     "Sucrose",
     "MgCl2"
    ],
    "optAr": [
     "HCl",
     "KOH",
     "السكروز",
     "MgCl2"
    ],
    "a": 2,
    "ex": "Sucrose dissolves as molecules, with no ions.",
    "exAr": "السكروز سكر جزيئي بيذوب كجزيئات من غير أيونات."
   },
   {
    "q": "Solubility is defined in the lecture as the amount of substance dissolved in:",
    "qAr": "الذوبانية في المحاضرة هي كمية المادة المذابة في:",
    "opts": [
     "1 g of solvent at any temperature",
     "100 g of solvent at a given temperature",
     "1 L of solution at room temperature only",
     "100 mL of solute"
    ],
    "optAr": [
     "١ جم مذيب عند أي درجة حرارة",
     "١٠٠ جم مذيب عند درجة حرارة معينة",
     "١ لتر محلول عند حرارة الغرفة بس",
     "١٠٠ مل مذاب"
    ],
    "a": 1,
    "ex": "Grams of solute per 100 g of solvent at a given temperature.",
    "exAr": "عدد جرامات المذاب في ١٠٠ جم مذيب عند درجة حرارة معينة."
   },
   {
    "q": "The stated solubility of NaCl at 20 °C is:",
    "qAr": "ذوبانية NaCl عند ٢٠°م المذكورة هي:",
    "opts": [
     "18 g per 100 g water",
     "28 g per 100 g water",
     "36 g per 100 g water",
     "50 g per 100 g water"
    ],
    "optAr": [
     "١٨ جم لكل ١٠٠ جم ماء",
     "٢٨ جم لكل ١٠٠ جم ماء",
     "٣٦ جم لكل ١٠٠ جم ماء",
     "٥٠ جم لكل ١٠٠ جم ماء"
    ],
    "a": 2,
    "ex": "36 g of NaCl per 100 g of water at 20 °C.",
    "exAr": "٣٦ جم NaCl لكل ١٠٠ جم ماء عند ٢٠°م."
   },
   {
    "q": "A saturated solution contains:",
    "qAr": "المحلول المشبع يحتوي على:",
    "opts": [
     "No dissolved solute",
     "Less than the maximum amount of solute",
     "The maximum amount of dissolved solute at a given temperature",
     "More solute than any possible limit"
    ],
    "optAr": [
     "مفيش مذاب",
     "أقل من أقصى كمية مذاب",
     "أقصى كمية مذابة عند درجة حرارة معينة",
     "أكتر من أي حد ممكن"
    ],
    "a": 2,
    "ex": "A saturated solution sits at the solubility limit for that temperature.",
    "exAr": "المشبع واقف عند حد الذوبانية لدرجة الحرارة دي."
   },
   {
    "q": "At 20 °C, 28 g NaCl in 100 g water is described as:",
    "qAr": "عند ٢٠°م، ٢٨ جم NaCl في ١٠٠ جم ماء توصف بأنها:",
    "opts": [
     "Saturated",
     "Unsaturated",
     "Supersaturated",
     "A pure solvent"
    ],
    "optAr": [
     "مشبع",
     "غير مشبع",
     "فوق مشبع",
     "مذيب نقي"
    ],
    "a": 1,
    "ex": "The limit is 36 g, so 28 g can still dissolve more.",
    "exAr": "الحد ٣٦ جم، و٢٨ أقل منه، فالمحلول لسه يقدر يذيب أكتر."
   },
   {
    "q": "A supersaturated solution contains:",
    "qAr": "المحلول فوق المشبع يحتوي على:",
    "opts": [
     "Less solute than a saturated solution",
     "More dissolved solute than a saturated solution at a definite temperature",
     "No solute",
     "Only undissolved crystals"
    ],
    "optAr": [
     "مذاب أقل من المشبع",
     "مذاب أكتر من المشبع عند درجة حرارة محددة",
     "مفيش مذاب",
     "بلورات غير مذابة بس"
    ],
    "a": 1,
    "ex": "It holds more than the solubility limit, and any disturbance precipitates it.",
    "exAr": "فيه مذاب أكتر من حد الذوبانية، وأي اضطراب بيرسّبه."
   },
   {
    "q": "At equilibrium in a saturated solution, the rate of dissolving is:",
    "qAr": "عند الاتزان في محلول مشبع، سرعة الذوبان:",
    "opts": [
     "Greater than the crystallization rate",
     "Less than the crystallization rate",
     "Equal to the rate of crystallization",
     "Always zero"
    ],
    "optAr": [
     "أكبر من التبلور",
     "أقل من التبلور",
     "مساوية لسرعة التبلور",
     "دايمًا صفر"
    ],
    "a": 2,
    "ex": "Equilibrium means dissolving rate = crystallization rate.",
    "exAr": "الاتزان معناه معدل الذوبان = معدل التبلور."
   },
   {
    "q": "Which tendency favors the dissolving process?",
    "qAr": "أي ميل يشجّع عملية الذوبان؟",
    "opts": [
     "Tendency toward disorder",
     "Tendency toward crystallization only",
     "Decrease in solvent amount",
     "Increase in particle size"
    ],
    "optAr": [
     "الميل للعشوائية",
     "الميل للتبلور بس",
     "نقص كمية المذيب",
     "زيادة حجم الجزيئات"
    ],
    "a": 0,
    "ex": "The system tends toward greater disorder, which drives dissolving.",
    "exAr": "النظام بيميل لزيادة العشوائية، وده بيدفع عملية الذوبان."
   },
   {
    "q": "Which interaction favors dissolving?",
    "qAr": "أي تفاعل بين الجزيئات يشجّع الذوبان؟",
    "opts": [
     "Solute-solute attraction only",
     "Solvent-solvent attraction only",
     "Attraction between solute and solvent particles",
     "No intermolecular attraction"
    ],
    "optAr": [
     "تجاذب مذاب-مذاب بس",
     "تجاذب مذيب-مذيب بس",
     "التجاذب بين جزيئات المذاب والمذيب",
     "مفيش تجاذب"
    ],
    "a": 2,
    "ex": "Solute-solvent attraction breaks the separate bonds and allows mixing.",
    "exAr": "التجاذب بين المذاب والمذيب بيكسر روابط كل منهما ويسمح بالانتشار."
   },
   {
    "q": "The solubility of most solids in water generally:",
    "qAr": "ذوبانية معظم المواد الصلبة في الماء عمومًا:",
    "opts": [
     "Decreases as temperature increases",
     "Increases as temperature increases",
     "Is always unchanged by temperature",
     "Becomes zero at high temperature"
    ],
    "optAr": [
     "بتقل مع زيادة الحرارة",
     "بتزيد مع زيادة الحرارة",
     "مش بتتغير بالحرارة",
     "بتبقى صفر عند الحرارة العالية"
    ],
    "a": 1,
    "ex": "Most solid salts dissolve more as the temperature rises.",
    "exAr": "أغلب الأملاح الصلبة ذوبانيتها بتزيد بالحرارة."
   },
   {
    "q": "The solubility of gases in water generally:",
    "qAr": "ذوبانية الغازات في الماء عمومًا:",
    "opts": [
     "Increases as temperature increases",
     "Decreases as temperature increases",
     "Is independent of temperature",
     "Always equals that of solids"
    ],
    "optAr": [
     "بتزيد مع الحرارة",
     "بتقل مع الحرارة",
     "مستقلة عن الحرارة",
     "دايمًا زي المواد الصلبة"
    ],
    "a": 1,
    "ex": "Heat drives the dissolved gas out, which is why a cold fizzy drink holds its gas.",
    "exAr": "الحرارة بتطرد الغاز المذاب، وعشان كده المشروب الساقع بيحتفظ بالغاز."
   },
   {
    "q": "Pressure changes have little effect on the solubility of:",
    "qAr": "تغيرات الضغط تأثيرها ضعيف على ذوبانية:",
    "opts": [
     "Gases in water",
     "Ionic substances in water",
     "All liquids",
     "All gases"
    ],
    "optAr": [
     "الغازات في الماء",
     "المواد الأيونية في الماء",
     "كل السوائل",
     "كل الغازات"
    ],
    "a": 1,
    "ex": "Henry's law covers gases; pressure barely affects ionic solids.",
    "exAr": "قانون هنري للغازات، والضغط مش بيأثر في ذوبانية الأملاح الأيونية."
   },
   {
    "q": "Henry's law in the lecture is expressed as:",
    "qAr": "قانون هنري في المحاضرة مكتوب كالتالي:",
    "opts": [
     "S = KH / P",
     "S = KH × P",
     "S = P / KH",
     "S = KH + P"
    ],
    "optAr": [
     "S = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>KH</span><span style='padding:0 4px'>P</span></span>",
     "S = KH × P",
     "S = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>P</span><span style='padding:0 4px'>KH</span></span>",
     "S = KH + P"
    ],
    "a": 1,
    "ex": "Solubility is directly proportional to the partial pressure of the gas.",
    "exAr": "الذوبانية تتناسب طرديًا مع الضغط الجزئي للغاز."
   },
   {
    "q": "According to Henry's law, gas solubility increases when:",
    "qAr": "حسب قانون هنري، ذوبانية الغاز بتزيد لما:",
    "opts": [
     "Pressure above the liquid increases",
     "Pressure above the liquid decreases",
     "Temperature always increases",
     "The liquid is removed"
    ],
    "optAr": [
     "الضغط فوق السائل يزيد",
     "الضغط فوق السائل يقل",
     "الحرارة تزيد دايمًا",
     "السائل يتشال"
    ],
    "a": 0,
    "ex": "More pressure means more dissolved gas.",
    "exAr": "ضغط أعلى = غاز مذاب أكتر."
   },
   {
    "q": "Soda is carbonated at high pressure to increase the solubility of:",
    "qAr": "المياه الغازية بتتشبع بضغط عالي لزيادة ذوبانية:",
    "opts": [
     "NaCl",
     "O2",
     "CO2",
     "N2"
    ],
    "optAr": [
     "NaCl",
     "O2",
     "CO2",
     "N2"
    ],
    "a": 2,
    "ex": "High pressure dissolves more CO2, and it escapes when the can is opened.",
    "exAr": "الضغط العالي بيحل CO2 أكتر، ولما تفتح العلبة الضغط يقل والغاز يطلع."
   },
   {
    "q": "Concentration expresses the relative amount of:",
    "qAr": "التركيز يعبّر عن الكمية النسبية لـ:",
    "opts": [
     "Solvent in the container",
     "Solute dissolved in a given amount of solution",
     "Vessel material",
     "Undissolved solid only"
    ],
    "optAr": [
     "المذيب في الإناء",
     "المذاب في كمية معينة من المحلول",
     "مادة الإناء",
     "الصلب غير المذاب بس"
    ],
    "a": 1,
    "ex": "Concentration is the ratio of solute to solution.",
    "exAr": "التركيز = نسبة المذاب إلى المحلول."
   },
   {
    "q": "The terms concentrated and dilute are described as:",
    "qAr": "مصطلحَي «مركّز» و«مخفف»:",
    "opts": [
     "Absolute terms",
     "Relative qualitative terms",
     "Units of molarity",
     "Measures of density"
    ],
    "optAr": [
     "مصطلحات مطلقة",
     "مصطلحات نسبية وصفية",
     "وحدات مولارية",
     "قياسات للكثافة"
    ],
    "a": 1,
    "ex": "They carry no number; they compare two solutions qualitatively.",
    "exAr": "مفيش رقم محدد؛ نسبة وصفية للمقارنة بين محلولين."
   },
   {
    "q": "Mass percentage (% w/w) is based on:",
    "qAr": "النسبة الوزنية (% w/w) مبنية على:",
    "opts": [
     "Grams of solute per 100 g of solution",
     "mL of solute per 100 mL solution",
     "Moles per litre",
     "Moles per kg solvent"
    ],
    "optAr": [
     "جرامات مذاب لكل ١٠٠ جم محلول",
     "مل مذاب لكل ١٠٠ مل محلول",
     "مولات لكل لتر",
     "مولات لكل كجم مذيب"
    ],
    "a": 0,
    "ex": "% w/w = (mass of <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>solute</span><span style='padding:0 4px'>mass</span></span> of solution) × 100.",
    "exAr": "النسبة الوزنية = (كتلة <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>المذاب</span><span style='padding:0 4px'>كتلة</span></span> المحلول) × ١٠٠."
   },
   {
    "q": "Volume percentage (% v/v) is based on:",
    "qAr": "النسبة الحجمية (% v/v) مبنية على:",
    "opts": [
     "Grams of solute per 100 g solution",
     "mL of solute per 100 mL final solution",
     "Moles of solute per litre",
     "Equivalents per litre"
    ],
    "optAr": [
     "جرامات مذاب لكل ١٠٠ جم محلول",
     "مل مذاب لكل ١٠٠ مل محلول نهائي",
     "مولات مذاب لكل لتر",
     "مكافئات لكل لتر"
    ],
    "a": 1,
    "ex": "% v/v compares the solute volume with the final solution volume.",
    "exAr": "النسبة الحجمية بين حجم المذاب والمحلول النهائي."
   },
   {
    "q": "Mass/volume percentage (% w/v) is based on:",
    "qAr": "النسبة الوزنية/الحجمية (% w/v) مبنية على:",
    "opts": [
     "Grams of solute per 100 mL final solution",
     "mL of solute per 100 g solvent",
     "Moles per kg solvent",
     "Grams of solvent per litre"
    ],
    "optAr": [
     "جرامات مذاب لكل ١٠٠ مل محلول نهائي",
     "مل مذاب لكل ١٠٠ جم مذيب",
     "مولات لكل كجم مذيب",
     "جرامات مذيب لكل لتر"
    ],
    "a": 0,
    "ex": "% w/v = grams of solute in 100 mL of the final solution.",
    "exAr": "وزن/حجم = جرامات المذاب في ١٠٠ مل من المحلول النهائي."
   },
   {
    "q": "Molarity is the number of moles of solute per:",
    "qAr": "المولارية هي عدد مولات المذاب لكل:",
    "opts": [
     "Kilogram of solvent",
     "Litre of solution",
     "100 g of solution",
     "Litre of solvent only"
    ],
    "optAr": [
     "كيلوجرام مذيب",
     "لتر محلول",
     "١٠٠ جم محلول",
     "لتر مذيب بس"
    ],
    "a": 1,
    "ex": "Molarity divides by the final solution volume in litres.",
    "exAr": "المولارية بتقسم على حجم المحلول النهائي باللتر."
   },
   {
    "q": "The unit commonly used for molarity is:",
    "qAr": "الوحدة المستخدمة للمولارية هي:",
    "opts": [
     "mol kg-1",
     "mol L-1",
     "g mol-1",
     "eq kg-1"
    ],
    "optAr": [
     "مول/كجم",
     "مول/لتر",
     "جم/مول",
     "مكافئ/كجم"
    ],
    "a": 1,
    "ex": "Moles per litre is M.",
    "exAr": "مول لكل لتر = مولارية."
   },
   {
    "q": "Molality is the number of moles of solute per:",
    "qAr": "المولالية هي عدد مولات المذاب لكل:",
    "opts": [
     "Litre of solution",
     "Kilogram of solvent",
     "100 mL of solution",
     "Kilogram of solution"
    ],
    "optAr": [
     "لتر محلول",
     "كيلوجرام مذيب",
     "١٠٠ مل محلول",
     "كيلوجرام محلول"
    ],
    "a": 1,
    "ex": "Molality divides by the mass of solvent in kilograms, not the solution volume.",
    "exAr": "المولالية بتقسم على كتلة المذيب بالكيلوجرام، مش على حجم المحلول."
   },
   {
    "q": "Molality is useful in colligative-property studies because it is:",
    "qAr": "المولالية مفيدة في الخصائص التجميعية لأنها:",
    "opts": [
     "Dependent on solution volume expansion",
     "Independent of temperature-related volume changes",
     "Always equal to molarity",
     "Measured in equivalents per litre"
    ],
    "optAr": [
     "بتعتمد على تمدد الحجم",
     "مستقلة عن تغيرات الحجم الناتجة عن الحرارة",
     "دايمًا مساوية للمولارية",
     "بتقاس بالمكافئات لكل لتر"
    ],
    "a": 1,
    "ex": "Mass does not change with temperature the way volume does.",
    "exAr": "الكتلة مش بتتغير بالحرارة زي الحجم، فالنتيجة تفضل ثابتة."
   },
   {
    "q": "Normality is defined as:",
    "qAr": "العيارية تُعرَّف بأنها:",
    "opts": [
     "Moles per kilogram of solvent",
     "Equivalents per litre of solution",
     "Grams per 100 mL solution",
     "Moles of component over total moles"
    ],
    "optAr": [
     "مولات لكل كجم مذيب",
     "مكافئات لكل لتر محلول",
     "جرامات لكل ١٠٠ مل محلول",
     "مولات <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>المكوّن</span><span style='padding:0 4px'>مجموع</span></span> المولات"
    ],
    "a": 1,
    "ex": "Normality is the number of equivalents in one litre of solution.",
    "exAr": "العيارية = عدد المكافئات في لتر المحلول."
   },
   {
    "q": "The relationship between normality and molarity in the lecture is:",
    "qAr": "العلاقة بين العيارية والمولارية في المحاضرة هي:",
    "opts": [
     "N = M / n-factor",
     "N = M × n-factor",
     "N = M + n-factor",
     "N = M squared"
    ],
    "optAr": [
     "N = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>M</span><span style='padding:0 4px'>n</span></span>",
     "N = M × n",
     "N = M + n",
     "N = M²"
    ],
    "a": 1,
    "ex": "Multiply the molarity by the n-factor.",
    "exAr": "بتضرب المولارية في معامل التكافؤ n."
   },
   {
    "q": "The n-factor may represent the number of reactive H+ or OH- units, or:",
    "qAr": "معامل n ممكن يمثل عدد وحدات H+ أو OH- التفاعلية، أو:",
    "opts": [
     "The number of solvent molecules",
     "The number of electrons transferred per formula unit in redox",
     "The solution density",
     "The molar mass"
    ],
    "optAr": [
     "عدد جزيئات المذيب",
     "عدد الإلكترونات المنقولة لكل وحدة صيغة في الأكسدة والاختزال",
     "كثافة المحلول",
     "الكتلة المولية"
    ],
    "a": 1,
    "ex": "In redox reactions n is the number of electrons exchanged.",
    "exAr": "في تفاعلات الأكسدة والاختزال n = عدد الإلكترونات المتبادلة."
   },
   {
    "q": "Normality is reaction-dependent, so one should always state the:",
    "qAr": "العيارية تعتمد على التفاعل، فلازم تحدد دائمًا:",
    "opts": [
     "Colour of the solution",
     "Reaction or equivalence basis",
     "Container volume only",
     "Solvent brand"
    ],
    "optAr": [
     "لون المحلول",
     "أساس التفاعل أو التكافؤ",
     "حجم الإناء بس",
     "نوع المذيب"
    ],
    "a": 1,
    "ex": "The same solution can have a different normality in a different reaction.",
    "exAr": "نفس المحلول ممكن تكون له عيارية مختلفة حسب التفاعل."
   },
   {
    "q": "The normality of 0.10 M H2SO4, using n-factor 2, is:",
    "qAr": "عيارية محلول 0.10 M من H2SO4 بمعامل n = 2 هي:",
    "opts": [
     "0.05 N",
     "0.10 N",
     "0.20 N",
     "2.0 N"
    ],
    "optAr": [
     "0.05 N",
     "0.10 N",
     "0.20 N",
     "2.0 N"
    ],
    "a": 2,
    "ex": "N = 0.10 × 2 = 0.20 N, because each mole of H2SO4 gives 2 H+.",
    "exAr": "N = 0.10 × 2 = 0.20، لأن كل مول بيدّي 2H+."
   },
   {
    "q": "Mole fraction of component i is:",
    "qAr": "الكسر المولي للمكوّن i هو:",
    "opts": [
     "n<sub>i</sub> divided by total moles",
     "Mass of solute divided by volume",
     "Moles per litre",
     "Equivalents per litre"
    ],
    "optAr": [
     "مولات <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>المكوّن</span><span style='padding:0 4px'>مجموع</span></span> المولات",
     "كتلة <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>المذاب</span><span style='padding:0 4px'>الحجم</span></span>",
     "مولات لكل لتر",
     "مكافئات لكل لتر"
    ],
    "a": 0,
    "ex": "Mole fraction = moles of the component over the total moles.",
    "exAr": "الكسر المولي = مولات <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>المكوّن</span><span style='padding:0 4px'>مجموع</span></span> مولات كل المكونات."
   },
   {
    "q": "The sum of mole fractions of all components in a mixture is:",
    "qAr": "مجموع الكسور المولية لكل المكونات يساوي:",
    "opts": [
     "0",
     "0.5",
     "1",
     "100"
    ],
    "optAr": [
     "صفر",
     "٠٫٥",
     "١",
     "١٠٠"
    ],
    "a": 2,
    "ex": "Mole fractions always add up to 1.",
    "exAr": "مجموع الكسور المولية دايمًا = ١."
   },
   {
    "q": "The mass-basis expression for ppm is:",
    "qAr": "صيغة ppm على أساس الكتلة هي:",
    "opts": [
     "(mass solute / mass mixture) × 10<sup>3</sup>",
     "(mass solute / mass mixture) × 10<sup>6</sup>",
     "(mass solute / mass mixture) × 10<sup>9</sup>",
     "mass solute × volume"
    ],
    "optAr": [
     "النسبة × ١٠³",
     "النسبة × ١٠⁶",
     "النسبة × ١٠⁹",
     "كتلة المذاب × الحجم"
    ],
    "a": 1,
    "ex": "Parts per million multiplies the mass ratio by 10<sup>6</sup>.",
    "exAr": "جزء في المليون = النسبة × ١٠⁶."
   },
   {
    "q": "The mass-basis expression for ppb is:",
    "qAr": "صيغة ppb على أساس الكتلة هي:",
    "opts": [
     "(mass solute / mass mixture) × 10<sup>6</sup>",
     "(mass solute / mass mixture) × 10<sup>9</sup>",
     "moles / volume",
     "mass / 100 g"
    ],
    "optAr": [
     "النسبة × ١٠⁶",
     "النسبة × ١٠⁹",
     "<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>مولات</span><span style='padding:0 4px'>حجم</span></span>",
     "<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>كتلة</span><span style='padding:0 4px'>١٠٠</span></span> جم"
    ],
    "a": 1,
    "ex": "Parts per billion multiplies the mass ratio by 10<sup>9</sup>.",
    "exAr": "جزء في البليون = النسبة × ١٠⁹."
   },
   {
    "q": "For dilute aqueous solutions of density near 1.00 kg/L, 1 ppm is approximately:",
    "qAr": "في المحاليل المخففة بكثافة قريبة من ١ كجم/لتر، الـ1 ppm تساوي تقريبًا:",
    "opts": [
     "1 g/L",
     "1 mg/L",
     "1 microgram/L",
     "1 ng/L"
    ],
    "optAr": [
     "١ جم/لتر",
     "١ مجم/لتر",
     "١ ميكروجرام/لتر",
     "١ نانوجرام/لتر"
    ],
    "a": 1,
    "ex": "With density near 1 kg/L, 1 mg/L is about 1 ppm.",
    "exAr": "لما الكثافة ≈ ١ كجم/لتر، ١ مجم/لتر = ١ ppm تقريبًا."
   },
   {
    "q": "For the same dilute solutions, 1 ppb is approximately:",
    "qAr": "في نفس المحاليل المخففة، الـ1 ppb تساوي تقريبًا:",
    "opts": [
     "1 mg/L",
     "1 g/L",
     "1 microgram/L",
     "1 mol/L"
    ],
    "optAr": [
     "١ مجم/لتر",
     "١ جم/لتر",
     "١ ميكروجرام/لتر",
     "١ مول/لتر"
    ],
    "a": 2,
    "ex": "ppb is a thousand times smaller than ppm, so it is micrograms per litre.",
    "exAr": "ppb أصغر من ppm بألف مرة، يعني ميكروجرام لكل لتر."
   },
   {
    "q": "Formality (F) is based on:",
    "qAr": "الفورماليتي مبنية على:",
    "opts": [
     "Formula moles of solute added per litre of final solution",
     "Moles of ions only per kilogram of solvent",
     "Grams of solute per 100 mL",
     "Equivalents per litre"
    ],
    "optAr": [
     "مولات الصيغة المضافة لكل لتر محلول نهائي",
     "مولات الأيونات بس لكل كجم مذيب",
     "جرامات مذاب لكل ١٠٠ مل",
     "مكافئات لكل لتر"
    ],
    "a": 0,
    "ex": "Formality counts the formula moles added, not the moles left after dissociation.",
    "exAr": "الفورماليتي بتحسب مولات الصيغة اللي اتضافت، مش المولات الفعلية بعد التفكك."
   },
   {
    "q": "Formality is useful particularly for:",
    "qAr": "الفورماليتي مفيدة بشكل خاص مع:",
    "opts": [
     "Nonpolar gases only",
     "Ionic compounds that dissociate in solution",
     "Pure solvents",
     "Suspensions"
    ],
    "optAr": [
     "الغازات غير القطبية بس",
     "المركبات الأيونية اللي بتتفكك",
     "المذيبات النقية",
     "المعلّقات"
    ],
    "a": 1,
    "ex": "The particle count changes after dissociation, so we count the formula added.",
    "exAr": "عدد الجزيئات بيختلف بعد التفكك، فبنحسب على الصيغة المضافة."
   },
   {
    "q": "In the molarity formula M = n/L, L represents:",
    "qAr": "في قانون المولارية، الرمز L يعني:",
    "opts": [
     "Mass of solvent in kg",
     "Volume of final solution in litres",
     "Molar mass",
     "Number of ions"
    ],
    "optAr": [
     "كتلة المذيب بالكجم",
     "حجم المحلول النهائي باللتر",
     "الكتلة المولية",
     "عدد الأيونات"
    ],
    "a": 1,
    "ex": "Always the final solution volume, not the solvent volume.",
    "exAr": "دايمًا حجم المحلول النهائي، مش حجم المذيب."
   },
   {
    "q": "A solution contains 0.25 mol solute in 500 mL final solution. Its molarity is:",
    "qAr": "محلول فيه 0.25 مول في 500 مل محلول نهائي. المولارية:",
    "opts": [
     "0.125 M",
     "0.25 M",
     "0.50 M",
     "2.0 M"
    ],
    "optAr": [
     "0.125",
     "0.25",
     "0.50",
     "2.0"
    ],
    "a": 2,
    "ex": "500 mL is 0.5 L, so M = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>0.25</span><span style='padding:0 4px'>0.5</span></span> = 0.50 M.",
    "exAr": "٥٠٠ مل = ٠٫٥ لتر، وM = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>0.25</span><span style='padding:0 4px'>0.5</span></span> = 0.50."
   },
   {
    "q": "A solution contains 0.30 mol solute in 0.75 kg solvent. Its molality is:",
    "qAr": "محلول فيه 0.30 مول في 0.75 كجم مذيب. المولالية:",
    "opts": [
     "0.225 m",
     "0.40 m",
     "0.75 m",
     "2.50 m"
    ],
    "optAr": [
     "0.225",
     "0.40",
     "0.75",
     "2.50"
    ],
    "a": 1,
    "ex": "m = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>0.30</span><span style='padding:0 4px'>0.75</span></span> = 0.40 mol/kg.",
    "exAr": "المولالية = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>0.30</span><span style='padding:0 4px'>0.75</span></span> = 0.40."
   },
   {
    "q": "A mixture contains 12 g solute and 188 g solvent. Its mass percentage is:",
    "qAr": "خليط فيه ١٢ جم مذاب و١٨٨ جم مذيب. النسبة الوزنية:",
    "opts": [
     "4% w/w",
     "6.38% w/w",
     "12% w/w",
     "18% w/w"
    ],
    "optAr": [
     "٤٪",
     "٦٫٣٨٪",
     "١٢٪",
     "١٨٪"
    ],
    "a": 1,
    "ex": "The deck's answer, 6.38%, divides by the solvent mass alone. By the definition the denominator is the solution mass (12 + 188 = 200 g), which gives 6.00% w/w. Watch this one in the exam.",
    "exAr": "إجابة الملف ٦٫٣٨٪ جاية من القسمة على كتلة المذيب لوحدها. والتعريف بيقسم على كتلة المحلول (١٢ + ١٨٨ = ٢٠٠ جم) فتطلع ٦٫٠٠٪. خد بالك منها في الامتحان."
   },
   {
    "q": "A solution contains 3 g solute in 150 mL final solution. Its % w/v is:",
    "qAr": "محلول فيه ٣ جم مذاب في ١٥٠ مل محلول نهائي. النسبة w/v:",
    "opts": [
     "1% w/v",
     "2% w/v",
     "3% w/v",
     "5% w/v"
    ],
    "optAr": [
     "١٪",
     "٢٪",
     "٣٪",
     "٥٪"
    ],
    "a": 1,
    "ex": "% w/v = (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>3</span><span style='padding:0 4px'>150</span></span>) × 100 = 2%.",
    "exAr": "وزن/حجم = (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>3</span><span style='padding:0 4px'>150</span></span>) × 100 = 2٪."
   },
   {
    "q": "A mixture contains 3 mol A and 7 mol B. The mole fraction of A is:",
    "qAr": "خليط فيه ٣ مول A و٧ مول B. الكسر المولي لـ A:",
    "opts": [
     "0.30",
     "0.43",
     "0.70",
     "3.0"
    ],
    "optAr": [
     "0.30",
     "0.43",
     "0.70",
     "3.0"
    ],
    "a": 0,
    "ex": "Mole fraction = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>3</span><span style='padding:0 4px'>(3 + 7)</span></span> = 0.30.",
    "exAr": "الكسر المولي = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>3</span><span style='padding:0 4px'>(3 + 7)</span></span> = 0.30."
   },
   {
    "q": "The dilution equation given in the lecture is:",
    "qAr": "قانون التخفيف في المحاضرة هو:",
    "opts": [
     "C1 + V1 = C2 + V2",
     "C1V1 = C2V2",
     "C1/C2 = V1V2",
     "C1V2 = C2V1 squared"
    ],
    "optAr": [
     "C1 + V1 = C2 + V2",
     "C1V1 = C2V2",
     "<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>C1</span><span style='padding:0 4px'>C2</span></span> = V1V2",
     "C1V2 = C2V1²"
    ],
    "a": 1,
    "ex": "The moles stay the same before and after dilution, so concentration times volume is constant.",
    "exAr": "عدد المولات ثابت قبل وبعد التخفيف، فالتركيز × الحجم ثابت."
   },
   {
    "q": "To prepare 100 mL of 0.10 M from a 1.0 M stock, the required stock volume is:",
    "qAr": "لتحضير ١٠٠ مل 0.10 M من مخزون 1.0 M، حجم المخزون المطلوب:",
    "opts": [
     "1 mL",
     "5 mL",
     "10 mL",
     "100 mL"
    ],
    "optAr": [
     "١ مل",
     "٥ مل",
     "١٠ مل",
     "١٠٠ مل"
    ],
    "a": 2,
    "ex": "V1 = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>(0.10 × 100)</span><span style='padding:0 4px'>1.0</span></span> = 10 mL, then make up to 100 mL with water.",
    "exAr": "الحجم = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>(0.10 × 100)</span><span style='padding:0 4px'>1.0</span></span> = ١٠ مل، وبعدين نكمّل بالماء لـ١٠٠ مل."
   },
   {
    "q": "When preparing a solution to a specified final volume, the correct procedure is to:",
    "qAr": "عند تحضير محلول بحجم نهائي محدد، الخطوات الصح:",
    "opts": [
     "Measure the solvent volume first and add solute without adjustment",
     "Dissolve the solute first, then make up to the calibration mark",
     "Add solute after reaching the final mark",
     "Use the initial solvent volume as the final solution volume"
    ],
    "optAr": [
     "نقيس حجم المذيب ونضيف المذاب من غير تعديل",
     "نذيب المذاب الأول وبعدين نكمّل لحد علامة المعايرة",
     "نضيف المذاب بعد العلامة",
     "نعتبر حجم المذيب هو الحجم النهائي"
    ],
    "a": 1,
    "ex": "The volume changes on dissolving, so dissolve in less water and then make up to the mark.",
    "exAr": "الحجم بيتغير بعد الذوبان، فبنذيب في ماء أقل وبعدين نكمّل للعلامة."
   },
   {
    "q": "Molarity can be calculated from mass concentration using:",
    "qAr": "المولارية تتحسب من التركيز الكتلي بـ:",
    "opts": [
     "M = molar mass / concentration",
     "M = concentration (g/L) / molar mass (g/mol)",
     "M = concentration × molar mass",
     "M = density / molar mass"
    ],
    "optAr": [
     "M = الكتلة <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>المولية</span><span style='padding:0 4px'>التركيز</span></span>",
     "M = التركيز <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>(جم/لتر)</span><span style='padding:0 4px'>الكتلة</span></span> المولية",
     "M = التركيز × الكتلة المولية",
     "M = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>الكثافة</span><span style='padding:0 4px'>الكتلة</span></span> المولية"
    ],
    "a": 1,
    "ex": "Divide the mass concentration by the molar mass.",
    "exAr": "اقسم التركيز الكتلي على الكتلة المولية تطلع المولارية."
   },
   {
    "q": "A NaCl solution has mass concentration 5.85 g/L and molar mass 58.44 g/mol. Its molarity is about:",
    "qAr": "محلول NaCl تركيزه 5.85 جم/لتر وكتلته المولية 58.44. المولارية تقريبًا:",
    "opts": [
     "0.0100 M",
     "0.100 M",
     "1.00 M",
     "10.0 M"
    ],
    "optAr": [
     "0.0100",
     "0.100",
     "1.00",
     "10.0"
    ],
    "a": 1,
    "ex": "M = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>5.85</span><span style='padding:0 4px'>58.44</span></span> ≈ 0.100 M.",
    "exAr": "المولارية = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>5.85</span><span style='padding:0 4px'>58.44</span></span> ≈ 0.100."
   },
   {
    "q": "Which volume should be used when calculating molarity?",
    "qAr": "أي حجم نستخدمه في حساب المولارية؟",
    "opts": [
     "Initial volume of solvent",
     "Final volume of solution",
     "Volume of solute before mixing only",
     "Volume of the container"
    ],
    "optAr": [
     "حجم المذيب الابتدائي",
     "الحجم النهائي للمحلول",
     "حجم المذاب قبل الخلط بس",
     "حجم الإناء"
    ],
    "a": 1,
    "ex": "Molarity divides by the final volume after mixing and making up.",
    "exAr": "المولارية بتقسم على الحجم النهائي بعد الخلط والتكميل."
   },
   {
    "q": "For molality calculations, the mass of solvent should be in:",
    "qAr": "في حساب المولالية، كتلة المذيب لازم تكون بـ:",
    "opts": [
     "Grams only",
     "Kilograms",
     "Milligrams",
     "Litres"
    ],
    "optAr": [
     "جرامات بس",
     "كيلوجرامات",
     "مليجرامات",
     "لترات"
    ],
    "a": 1,
    "ex": "Molality = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>moles</span><span style='padding:0 4px'>kg</span></span> of solvent, so a volume will not do.",
    "exAr": "المولالية = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>مول</span><span style='padding:0 4px'>كجم</span></span> مذيب، فالحجم مش مناسب."
   },
   {
    "q": "Which concentration unit is most directly suited to preparing a reagent for a reaction?",
    "qAr": "أي وحدة تركيز أنسب لتحضير كاشف لتفاعل كيميائي؟",
    "opts": [
     "Molarity",
     "Mole fraction",
     "% v/v",
     "ppb"
    ],
    "optAr": [
     "المولارية",
     "الكسر المولي",
     "حجم/حجم",
     "جزء في البليون"
    ],
    "a": 0,
    "ex": "Reactions need moles per litre of solution, which is molarity.",
    "exAr": "في التفاعلات بنحتاج مولات لكل لتر محلول، وده المولارية."
   },
   {
    "q": "Which unit is suggested for mass-based commercial formulations?",
    "qAr": "أي وحدة مقترحة للتركيبات التجارية على أساس الكتلة؟",
    "opts": [
     "% w/w",
     "Molarity",
     "Normality",
     "Mole fraction"
    ],
    "optAr": [
     "وزن/وزن",
     "المولارية",
     "العيارية",
     "الكسر المولي"
    ],
    "a": 0,
    "ex": "Commercial formulations are written by mass, so % w/w fits.",
    "exAr": "التركيبات التجارية بتتكتب بالكتلة، فوزن/وزن هي المناسبة."
   },
   {
    "q": "Which quantity is described as a dimensionless composition variable for thermodynamics?",
    "qAr": "أي كمية توصف كمتغير تركيب بلا وحدة للديناميكا الحرارية؟",
    "opts": [
     "Normality",
     "Mole fraction",
     "Molality",
     "Formality"
    ],
    "optAr": [
     "العيارية",
     "الكسر المولي",
     "المولالية",
     "الفورماليتي"
    ],
    "a": 1,
    "ex": "The mole fraction is a pure number, which suits thermodynamics.",
    "exAr": "الكسر المولي عدد بلا وحدة، وده اللي بيناسب الديناميكا الحرارية."
   }
  ]
 }
};
  Object.keys(M).forEach(function (id) {
    var L = LESSONS[id] = LESSONS[id] || {};
    L.titleAr = M[id].titleAr;
    L.detail = M[id].detail;
    L.quiz = M[id].quiz;
  });
})();
