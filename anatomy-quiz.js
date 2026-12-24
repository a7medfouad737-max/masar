/* مسار — اختبارات أسئلة الأناتومي (Practical + Final)
   بتضيف كويز لكل ملف أسئلة في المادة، من غير ما تلمس باقي البيانات في data.js.
   لازم تتحمّل بعد data.js وقبل app-c.js. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;
  var M = {
 "anatomy-q1": {
  "titleAr": "مراجعة العملي — أسئلة الأناتومي",
  "detail": "اختبار تفاعلي على أسئلة مراجعة العملي (٥٢ سؤال) — تصحيح فوري ودرجة.",
  "quiz": [
   {
    "q": "Which blood vessels carry blood away from the heart?",
    "qAr": "أنهي أوعية بتنقل الدم بعيدًا عن القلب؟",
    "opts": [
     "Veins",
     "Arteries",
     "Capillaries",
     "Venules"
    ],
    "optAr": [
     "أوردة",
     "شرايين",
     "شعيرات دموية",
     "أوردة صغيرة"
    ],
    "a": 1,
    "ex": "Arteries carry blood away from the heart to the whole body.",
    "exAr": "الشرايين (Arteries) بتنقل الدم من القلب للجسم كله."
   },
   {
    "q": "Which vessels have the thinnest wall?",
    "qAr": "أنهي وعاء جداره أرق؟",
    "opts": [
     "Arteries",
     "Veins",
     "Capillaries",
     "Arterioles"
    ],
    "optAr": [
     "شرايين",
     "أوردة",
     "شعيرات دموية",
     "شرايين صغيرة"
    ],
    "a": 2,
    "ex": "The capillary wall is a single endothelial layer, so exchange happens easily.",
    "exAr": "جدار الشعيرة طبقة واحدة (endothelium) عشان التبادل يحصل بسهولة."
   },
   {
    "q": "Capillaries function mainly in:",
    "qAr": "وظيفة الشعيرات الأساسية:",
    "opts": [
     "Pumping blood",
     "Carrying blood back to the heart",
     "Carrying blood away from the heart",
     "Exchange of gases and nutrients"
    ],
    "optAr": [
     "ضخ الدم",
     "إرجاع الدم للقلب",
     "نقل الدم بعيد عن القلب",
     "تبادل الغازات والمواد الغذائية"
    ],
    "a": 3,
    "ex": "Capillaries are the thinnest vessel, so gases and nutrients are exchanged between blood and tissue there.",
    "exAr": "الشعيرات أرق وعاء، فبين الدم والأنسجة بيحصل فيها تبادل الغازات والمواد الغذائية."
   },
   {
    "q": "The aorta arises from which heart chamber?",
    "qAr": "الأورطي (Aorta) بيطلع من أنهي حجرة في القلب؟",
    "opts": [
     "Right atrium",
     "Right ventricle",
     "Left atrium",
     "Left ventricle"
    ],
    "optAr": [
     "الأذين الأيمن",
     "البطين الأيمن",
     "الأذين الأيسر",
     "البطين الأيسر"
    ],
    "a": 3,
    "ex": "The aorta takes oxygenated blood from the left ventricle.",
    "exAr": "الأورطي بياخد الدم المؤكسج من البطين الأيسر (Left ventricle)."
   },
   {
    "q": "The largest artery in the human body is:",
    "qAr": "أكبر شريان في جسم الإنسان:",
    "opts": [
     "Pulmonary artery",
     "Aorta",
     "Subclavian artery",
     "Carotid artery"
    ],
    "optAr": [
     "الشريان الرئوي",
     "الأورطي",
     "الشريان تحت الترقوة",
     "الشريان السباتي"
    ],
    "a": 1,
    "ex": "The aorta is the largest artery in the body.",
    "exAr": "الأورطي (Aorta) هو أكبر شريان في الجسم."
   },
   {
    "q": "The blood in the aorta is:",
    "qAr": "الدم اللي جوه الأورطي:",
    "opts": [
     "Deoxygenated",
     "Mixed",
     "Oxygenated",
     "Has no oxygen"
    ],
    "optAr": [
     "غير مؤكسج",
     "مختلط",
     "مؤكسج",
     "مفيهوش أكسجين"
    ],
    "a": 2,
    "ex": "The aorta carries oxygenated blood that comes from the lungs through the left ventricle.",
    "exAr": "الأورطي شايل دم مؤكسج جاي من الرئتين عن طريق البطين الأيسر."
   },
   {
    "q": "The aortic arch supplies blood to:",
    "qAr": "قوس الأورطي بيغذّي:",
    "opts": [
     "Abdomen",
     "Head, neck &amp; upper limbs",
     "Kidneys",
     "Heart"
    ],
    "optAr": [
     "البطن",
     "الرأس والرقبة والأطراف العلوية",
     "الكلى",
     "القلب"
    ],
    "a": 1,
    "ex": "The arch gives branches to the head, neck and arms: brachiocephalic, common carotid and subclavian.",
    "exAr": "قوس الأورطي بيدّي فروع للرأس والرقبة والذراعين (brachiocephalic و common carotid و subclavian)."
   },
   {
    "q": "Which vessel is less muscular and more stretchy?",
    "qAr": "أنهي وعاء أقل عضلية وأكثر مطاطية؟",
    "opts": [
     "Vein",
     "Artery",
     "Capillary"
    ],
    "optAr": [
     "الوريد",
     "الشريان",
     "الشعيرة"
    ],
    "a": 0,
    "ex": "Veins have less muscle and more elastic tissue, which lets them hold the blood returning to the heart.",
    "exAr": "الأوردة جدارها أقل عضلية وأكثر مطاطية، وده بيسمح لها تستوعب الدم الراجع للقلب."
   },
   {
    "q": "The thoracic aorta supplies:",
    "qAr": "الأورطي الصدري بيغذّي:",
    "opts": [
     "Arms",
     "Chest structures",
     "Abdomen",
     "Brain"
    ],
    "optAr": [
     "الذراعين",
     "تراكيب الصدر",
     "البطن",
     "المخ"
    ],
    "a": 1,
    "ex": "The thoracic aorta supplies the structures of the chest.",
    "exAr": "الأورطي الصدري (thoracic aorta) بيمدّ تراكيب الصدر."
   },
   {
    "q": "Which artery supplies the myocardium?",
    "qAr": "أنهي شريان بيغذّي عضلة القلب (myocardium)؟",
    "opts": [
     "Carotid artery",
     "Coronary arteries",
     "Renal artery",
     "Subclavian artery"
    ],
    "optAr": [
     "الشريان السباتي",
     "الشرايين التاجية",
     "الشريان الكلوي",
     "الشريان تحت الترقوة"
    ],
    "a": 1,
    "ex": "The coronary arteries are the vessels that feed the myocardium.",
    "exAr": "الشرايين التاجية (coronary arteries) هي اللي بتغذّي myocardium."
   },
   {
    "q": "Veins carry blood generally:",
    "qAr": "الأوردة بصفة عامة بتنقل الدم:",
    "opts": [
     "Away from the heart",
     "Towards the heart",
     "Within the lungs"
    ],
    "optAr": [
     "بعيد عن القلب",
     "ناحية القلب",
     "جوه الرئتين"
    ],
    "a": 1,
    "ex": "Veins carry blood back toward the heart, and arteries carry it away.",
    "exAr": "الأوردة بترجّع الدم ناحية القلب، والشرايين هي اللي بتاخده بعيد."
   },
   {
    "q": "The superficial veins are located:",
    "qAr": "الأوردة السطحية موجودة:",
    "opts": [
     "Deep inside muscles",
     "Close to arteries",
     "Closer to the skin surface",
     "Only in the lower limb"
    ],
    "optAr": [
     "جوه العضلات",
     "جنب الشرايين",
     "قريبة من سطح الجلد",
     "في الطرف السفلي بس"
    ],
    "a": 2,
    "ex": "The name says it: superficial means close to the skin surface.",
    "exAr": "الاسم نفسه بيقول: superficial يعني قريبة من سطح الجلد."
   },
   {
    "q": "Deep veins are characterized by:",
    "qAr": "الأوردة العميقة صفتها إنها:",
    "opts": [
     "Running alone",
     "Being superficial",
     "Accompanying arteries",
     "Not having valves"
    ],
    "optAr": [
     "ماشية لوحدها",
     "سطحية",
     "ماشية مع الشرايين",
     "مفيهاش صمامات"
    ],
    "a": 2,
    "ex": "Deep veins run with the arteries (accompanying arteries).",
    "exAr": "الأوردة العميقة بتمشي مع الشرايين (accompanying arteries)."
   },
   {
    "q": "Perforating veins connect:",
    "qAr": "الأوردة الثاقبة (perforating veins) بتربط:",
    "opts": [
     "Arteries to veins",
     "Veins to capillaries",
     "Superficial veins with deep veins",
     "Two superficial veins"
    ],
    "optAr": [
     "شرايين بأوردة",
     "أوردة بشعيرات",
     "أوردة سطحية بأوردة عميقة",
     "وريدين سطحيين"
    ],
    "a": 2,
    "ex": "A perforating vein passes through the fascia and connects the superficial system with the deep one.",
    "exAr": "الوريد الثاقب بيعدّي في اللفافة (fascia) ويربط السطحي بالعميق."
   },
   {
    "q": "The vein on the lateral (thumb) side of the arm is:",
    "qAr": "الوريد اللي على الناحية الوحشية (ناحية الإبهام) في الذراع:",
    "opts": [
     "Basilic vein",
     "Cephalic vein",
     "Median cubital vein",
     "Radial vein"
    ],
    "optAr": [
     "الوريد البازيلي",
     "الوريد الرأسي (cephalic)",
     "الوريد المتوسط المرفقي",
     "الوريد الكعبري"
    ],
    "a": 1,
    "ex": "Cephalic is on the lateral side, the thumb side.",
    "exAr": "Cephalic على الناحية الوحشية lateral = ناحية الإبهام."
   },
   {
    "q": "The basilic vein is located on the:",
    "qAr": "الوريد البازيلي موجود في:",
    "opts": [
     "Thumb side of the arm",
     "Posterior arm",
     "Medial (little finger) side of the arm",
     "Back of the elbow"
    ],
    "optAr": [
     "ناحية الإبهام",
     "خلف الذراع",
     "الناحية الإنسية (ناحية الخنصر)",
     "ظهر الكوع"
    ],
    "a": 2,
    "ex": "Basilic is on the medial side, the little-finger side.",
    "exAr": "Basilic على الناحية الإنسية medial، أي ناحية الخنصر."
   },
   {
    "q": "Histology is mainly concerned with the examination of:",
    "qAr": "علم الأنسجة (Histology) بيهتم أساسًا بفحص:",
    "opts": [
     "Organs only",
     "Normal tissues",
     "Bones only",
     "Body movements"
    ],
    "optAr": [
     "الأعضاء بس",
     "الأنسجة الطبيعية",
     "العظام بس",
     "حركة الجسم"
    ],
    "a": 1,
    "ex": "Histology is the study of tissues and relies on the microscope to examine normal tissue.",
    "exAr": "Histology = علم الأنسجة، وبيعتمد على الميكروسكوب في فحص الأنسجة الطبيعية."
   },
   {
    "q": "Which of the following best describes a microscope?",
    "qAr": "أنهي وصف يناسب الميكروسكوب؟",
    "opts": [
     "An instrument used to measure body temperature",
     "An instrument used to make small objects visible by magnification",
     "An instrument used to examine blood pressure",
     "An instrument used to measure tissue weight"
    ],
    "optAr": [
     "جهاز لقياس درجة حرارة الجسم",
     "جهاز بيكبّر الأجسام الصغيرة فتبان",
     "جهاز لفحص ضغط الدم",
     "جهاز لوزن الأنسجة"
    ],
    "a": 1,
    "ex": "A microscope magnifies small objects so they can be seen and examined.",
    "exAr": "الميكروسكوب بيكبّر الأجسام الصغيرة (magnification) عشان تبان وتتفحص."
   },
   {
    "q": "A medical laboratory technician wants to identify bacteria in a sample. Which instrument is most suitable?",
    "qAr": "فني معمل عايز يتعرّف على البكتيريا في عيّنة. أنهي جهاز أنسب؟",
    "opts": [
     "Thermometer",
     "Microscope",
     "Stethoscope",
     "Centrifuge"
    ],
    "optAr": [
     "ترمومتر",
     "ميكروسكوب",
     "سماعة طبية",
     "جهاز طرد مركزي"
    ],
    "a": 1,
    "ex": "Bacteria are far too small, so they need microscope magnification to be seen.",
    "exAr": "البكتيريا صغيرة جدًا، فمحتاجة تكبير الميكروسكوب عشان تتشاف."
   },
   {
    "q": "Which of the following is NOT mentioned as a use of microscopy?",
    "qAr": "أنهي واحد مش من استخدامات الميكروسكوب؟",
    "opts": [
     "Observing cells and tissues",
     "Identifying parasites",
     "Measuring blood pressure",
     "Detecting abnormalities in tissue samples"
    ],
    "optAr": [
     "فحص الخلايا والأنسجة",
     "التعرّف على الطفيليات",
     "قياس ضغط الدم",
     "كشف الشذوذ في العينات"
    ],
    "a": 2,
    "ex": "Blood pressure is measured with a pressure cuff, not a microscope. The question says NOT, so we look for the wrong use.",
    "exAr": "ضغط الدم بيتقاس بجهاز ضغط، مش بالميكروسكوب. والسؤال NOT يعني بندوّر على الغلط."
   },
   {
    "q": "Which group contains only optical parts of a light microscope?",
    "qAr": "أنهي مجموعة كلها أجزاء بصرية (optical) في الميكروسكوب الضوئي؟",
    "opts": [
     "Eyepiece, objective lenses, condenser, diaphragm",
     "Stage, arm, base, head",
     "Lamp, base, stage, clips",
     "Fine adjustment, coarse adjustment, arm, base"
    ],
    "optAr": [
     "العينية والعدسات الشيئية والمكثّف والحجاب",
     "المسرح والذراع والقاعدة والرأس",
     "المصباح والقاعدة والمسرح والمشابك",
     "الضبط الدقيق والضبط الخشن والذراع والقاعدة"
    ],
    "a": 0,
    "ex": "The optical parts magnify and control the light: eyepiece, objectives, condenser and diaphragm.",
    "exAr": "القطع البصرية هي اللي بتكبّر وتظبط الضوء: eyepiece + objectives + condenser + diaphragm."
   },
   {
    "q": "The eyepiece is also known as the:",
    "qAr": "العينية (eyepiece) اسمها كمان:",
    "opts": [
     "Condenser lens",
     "Ocular lens",
     "Objective lens",
     "Iris"
    ],
    "optAr": [
     "عدسة المكثّف",
     "العدسة العينية (ocular)",
     "العدسة الشيئية",
     "القزحية"
    ],
    "a": 1,
    "ex": "The eyepiece is the ocular lens; it magnifies the image coming up from the objective.",
    "exAr": "Eyepiece = ocular lens، وهي اللي بتكبّر الصورة اللي جاية من objective."
   },
   {
    "q": "Which microscope part is associated with controlling light?",
    "qAr": "أنهي جزء في الميكروسكوب بيتحكم في الضوء؟",
    "opts": [
     "Stage clips",
     "Diaphragm",
     "Arm",
     "Base"
    ],
    "optAr": [
     "مشابك المسرح",
     "الحجاب (diaphragm)",
     "الذراع",
     "القاعدة"
    ],
    "a": 1,
    "ex": "The diaphragm is an adjustable opening that controls how much light enters.",
    "exAr": "الـ diaphragm فتحة متغيّرة بتظبط كمية الضوء الداخلة."
   },
   {
    "q": "Which of the following belongs to the illumination system?",
    "qAr": "أنهي واحد من نظام الإضاءة (illumination)؟",
    "opts": [
     "Objective lens",
     "Condenser lens",
     "Light source",
     "Eyepiece"
    ],
    "optAr": [
     "العدسة الشيئية",
     "عدسة المكثّف",
     "مصدر الضوء",
     "العينية"
    ],
    "a": 2,
    "ex": "The illumination system starts with the light source. The file itself lists the condenser with the optical parts in Q22, so the answer here is the light source.",
    "exAr": "نظام الإضاءة أساسه مصدر الضوء (light source). والملف نفسه بيحط الـ condenser مع القطع البصرية في سؤال ٢٢، فالإجابة هنا مصدر الضوء."
   },
   {
    "q": "Which part supports the slide during microscopic examination?",
    "qAr": "أنهي جزء بيحمل السلايد وقت الفحص؟",
    "opts": [
     "Stage",
     "Head",
     "Arm",
     "Revolving nosepiece"
    ],
    "optAr": [
     "المسرح (stage)",
     "الرأس",
     "الذراع",
     "الحامل الدوّار"
    ],
    "a": 0,
    "ex": "The stage is the flat surface the slide sits on.",
    "exAr": "الـ stage هو السطح اللي السلايد بيتحط عليه."
   },
   {
    "q": "Which pair is responsible for adjustment during focusing?",
    "qAr": "أنهي زوج مسؤول عن الضبط وقت التركيز (focusing)؟",
    "opts": [
     "Arm and base",
     "Coarse and fine adjustment knobs",
     "Eyepiece and condenser",
     "Stage and stage clips"
    ],
    "optAr": [
     "الذراع والقاعدة",
     "بكّات الضبط الخشن والدقيق",
     "العينية والمكثّف",
     "المسرح والمشابك"
    ],
    "a": 1,
    "ex": "The coarse adjustment makes the big moves, and the fine adjustment sharpens the image.",
    "exAr": "الـ coarse adjustment للحركة الكبيرة، والـ fine adjustment للضبط الدقيق للصورة."
   },
   {
    "q": "Which of the following is classified as a mechanical part?",
    "qAr": "أنهي واحد بيتصنّف جزء ميكانيكي؟",
    "opts": [
     "Diaphragm",
     "Objective lens",
     "Stage clips",
     "Eyepiece"
    ],
    "optAr": [
     "الحجاب",
     "العدسة الشيئية",
     "مشابك المسرح",
     "العينية"
    ],
    "a": 2,
    "ex": "Stage clips are a mechanical part: they hold the slide.",
    "exAr": "Stage clips من الأجزاء الميكانيكية (بتثبّت السلايد)."
   },
   {
    "q": "Which part is used to change the objective lens?",
    "qAr": "أنهي جزء بيستخدم لتغيير العدسة الشيئية؟",
    "opts": [
     "Head",
     "Revolving nosepiece",
     "Stage",
     "Arm"
    ],
    "optAr": [
     "الرأس",
     "الحامل الدوّار",
     "المسرح",
     "الذراع"
    ],
    "a": 1,
    "ex": "The revolving nosepiece turns the objectives so you can select another one.",
    "exAr": "الـ revolving nosepiece بيلف بالعدسات عشان تختار objective تانية."
   },
   {
    "q": "Which of the following pairs is incorrectly matched?",
    "qAr": "أنهي زوج متطابق غلط؟",
    "opts": [
     "Light source – Illumination",
     "Eyepiece – Optical",
     "Base – Mechanical",
     "Stage clips – Optical"
    ],
    "optAr": [
     "مصدر الضوء – إضاءة",
     "العينية – بصري",
     "القاعدة – ميكانيكي",
     "مشابك المسرح – بصري"
    ],
    "a": 3,
    "ex": "Stage clips are mechanical (they hold the slide), not optical. That is the odd pair.",
    "exAr": "Stage clips ميكانيكية (بتثبّت السلايد)، مش بصرية. ده الزوج الغلط."
   },
   {
    "q": "Microscopy can help detect abnormalities in which clinical samples?",
    "qAr": "الميكروسكوب بيساعد نكشف الشذوذ في أنهي عينات إكلينيكية؟",
    "opts": [
     "Blood smears and urine sediments",
     "Heart rate only",
     "Blood pressure only",
     "Body temperature"
    ],
    "optAr": [
     "مسحات الدم ورواسب البول",
     "معدل ضربات القلب بس",
     "ضغط الدم بس",
     "درجة حرارة الجسم"
    ],
    "a": 0,
    "ex": "Blood smears and urine sediments are samples examined under the microscope.",
    "exAr": "مسحات الدم (blood smears) ورواسب البول (urine sediments) عينات بتتفحص بالميكروسكوب."
   },
   {
    "q": "Which statement about microscope components is CORRECT?",
    "qAr": "أنهي جملة عن أجزاء الميكروسكوب صحيحة؟",
    "opts": [
     "The base is an optical part.",
     "The condenser is a mechanical part.",
     "The arm is a mechanical part.",
     "The eyepiece is a mechanical part."
    ],
    "optAr": [
     "القاعدة جزء بصري.",
     "المكثّف جزء ميكانيكي.",
     "الذراع جزء ميكانيكي.",
     "العينية جزء ميكانيكي."
    ],
    "a": 2,
    "ex": "The arm is one of the mechanical parts that support and control the microscope.",
    "exAr": "الذراع (arm) من الأجزاء الميكانيكية اللي بتحمل وتتحكم في الميكروسكوب."
   },
   {
    "q": "The aorta is considered the largest artery in the body. It arises from the:",
    "qAr": "الأورطي أكبر شريان في الجسم، وبيطلع من:",
    "opts": [
     "Right atrium",
     "Right ventricle",
     "Left atrium",
     "Left ventricle"
    ],
    "optAr": [
     "الأذين الأيمن",
     "البطين الأيمن",
     "الأذين الأيسر",
     "البطين الأيسر"
    ],
    "a": 3,
    "ex": "The aorta leaves the left ventricle.",
    "exAr": "الأورطي بيطلع من البطين الأيسر (left ventricle)."
   },
   {
    "q": "What is the main function of the aorta?",
    "qAr": "الوظيفة الأساسية للأورطي؟",
    "opts": [
     "Distributes deoxygenated blood to the lungs",
     "Distributes oxygenated blood to all parts of the body",
     "Receives blood from the vena cava",
     "Supplies blood only to the heart"
    ],
    "optAr": [
     "توزيع دم غير مؤكسج على الرئتين",
     "توزيع دم مؤكسج على الجسم كله",
     "استقبال الدم من الوريد الأجوف",
     "تغذية القلب بس"
    ],
    "a": 1,
    "ex": "The aorta distributes oxygenated blood to the whole body.",
    "exAr": "الأورطي بيوزّع الدم المؤكسج على الجسم كله."
   },
   {
    "q": "Which sequence represents the four sections of the aorta correctly?",
    "qAr": "أنهي ترتيب صحيح لأقسام الأورطي الأربعة؟",
    "opts": [
     "Aortic arch → Ascending → Abdominal → Thoracic",
     "Ascending → Aortic arch → Thoracic → Abdominal",
     "Thoracic → Ascending → Aortic arch → Abdominal",
     "Ascending → Thoracic → Abdominal → Aortic arch"
    ],
    "optAr": [
     "القوس ثم الصاعد ثم البطني ثم الصدري",
     "الصاعد ثم القوس ثم الصدري ثم البطني",
     "الصدري ثم الصاعد ثم القوس ثم البطني",
     "الصاعد ثم الصدري ثم البطني ثم القوس"
    ],
    "a": 1,
    "ex": "In order from the heart downward: ascending, aortic arch, thoracic, abdominal.",
    "exAr": "الترتيب من القلب للأسفل: ascending ← aortic arch ← thoracic ← abdominal."
   },
   {
    "q": "Which part of the aorta supplies blood to the heart?",
    "qAr": "أنهي جزء من الأورطي بيغذّي القلب؟",
    "opts": [
     "Abdominal aorta",
     "Thoracic aorta",
     "Ascending aorta",
     "Aortic arch"
    ],
    "optAr": [
     "الأورطي البطني",
     "الأورطي الصدري",
     "الأورطي الصاعد",
     "قوس الأورطي"
    ],
    "a": 2,
    "ex": "The ascending aorta gives off the coronary arteries to the heart.",
    "exAr": "الأورطي الصاعد هو اللي بيطلّع coronary arteries للقلب."
   },
   {
    "q": "Which section of the aorta supplies blood to the head, neck, and arms?",
    "qAr": "أنهي جزء من الأورطي بيغذّي الرأس والرقبة والذراعين؟",
    "opts": [
     "Ascending aorta",
     "Aortic arch",
     "Thoracic aorta",
     "Abdominal aorta"
    ],
    "optAr": [
     "الأورطي الصاعد",
     "قوس الأورطي",
     "الأورطي الصدري",
     "الأورطي البطني"
    ],
    "a": 1,
    "ex": "The arch gives the brachiocephalic, common carotid and subclavian arteries.",
    "exAr": "قوس الأورطي بيدّي brachiocephalic و common carotid و subclavian."
   },
   {
    "q": "The ascending aorta gives rise to which arteries?",
    "qAr": "الأورطي الصاعد بيطلّع أنهي شرايين؟",
    "opts": [
     "Right and left common carotid arteries",
     "Right and left subclavian arteries",
     "Right and left coronary arteries",
     "Pulmonary arteries"
    ],
    "optAr": [
     "الشريانين السباتيين الأيمن والأيسر",
     "الشريانين تحت الترقوة",
     "الشرايين التاجية اليمين والشمال",
     "الشرايين الرئوية"
    ],
    "a": 2,
    "ex": "The ascending aorta gives off the coronary arteries that feed the myocardium.",
    "exAr": "الأورطي الصاعد بيطلّع coronary arteries اللي بتغذّي myocardium."
   },
   {
    "q": "The coronary arteries supply blood to the:",
    "qAr": "الشرايين التاجية بتغذّي:",
    "opts": [
     "Myocardium",
     "Brain",
     "Lungs",
     "Abdominal organs"
    ],
    "optAr": [
     "عضلة القلب",
     "المخ",
     "الرئتين",
     "أعضاء البطن"
    ],
    "a": 0,
    "ex": "The coronary arteries supply the heart muscle (myocardium).",
    "exAr": "الشرايين التاجية بتغذّي عضلة القلب (myocardium)."
   },
   {
    "q": "Which artery arises from the aortic arch and divides into the right common carotid and right subclavian arteries?",
    "qAr": "أنهي شريان بيطلع من قوس الأورطي وينقسم للسباتي الأيمن وتحت الترقوة اليمين؟",
    "opts": [
     "Left coronary artery",
     "Brachiocephalic trunk",
     "Abdominal aorta",
     "Thoracic aorta"
    ],
    "optAr": [
     "الشريان التاجي الأيسر",
     "الجذع العضدي الرأسي",
     "الأورطي البطني",
     "الأورطي الصدري"
    ],
    "a": 1,
    "ex": "The brachiocephalic trunk leaves the arch and divides into the right common carotid and right subclavian.",
    "exAr": "الـ brachiocephalic trunk بيطلع من القوس وينقسم لـ right common carotid و right subclavian."
   },
   {
    "q": "Which branch supplies the right side of the head and neck?",
    "qAr": "أنهي فرع بيغذّي الناحية اليمين من الرأس والرقبة؟",
    "opts": [
     "Right subclavian artery",
     "Left common carotid artery",
     "Right common carotid artery",
     "Left coronary artery"
    ],
    "optAr": [
     "تحت الترقوة اليمين",
     "السباتي الأيسر",
     "السباتي الأيمن",
     "التاجي الأيسر"
    ],
    "a": 2,
    "ex": "The right common carotid goes to the right side of the head and neck.",
    "exAr": "السباتي الأيمن (right common carotid) بيروح للرأس والرقبة على اليمين."
   },
   {
    "q": "Which artery supplies the right upper limb?",
    "qAr": "أنهي شريان بيغذّي الطرف العلوي اليمين؟",
    "opts": [
     "Right common carotid artery",
     "Brachiocephalic trunk → Right subclavian artery",
     "Left coronary artery",
     "Thoracic aorta"
    ],
    "optAr": [
     "السباتي الأيمن",
     "الجذع العضدي الرأسي ثم تحت الترقوة اليمين",
     "التاجي الأيسر",
     "الأورطي الصدري"
    ],
    "a": 1,
    "ex": "The brachiocephalic gives the right subclavian, and the subclavian is what goes to the right upper limb.",
    "exAr": "الـ brachiocephalic بيدّي right subclavian، والـ subclavian هو اللي بيروح للطرف العلوي اليمين."
   },
   {
    "q": "Which of the following correctly matches the aortic section with its supplied region?",
    "qAr": "أنهي تطابق صح بين جزء الأورطي والمنطقة اللي بيغذّيها؟",
    "opts": [
     "Thoracic aorta – Abdomen",
     "Abdominal aorta – Chest",
     "Aortic arch – Head, neck and arms",
     "Ascending aorta – Lower limbs"
    ],
    "optAr": [
     "الصدري – البطن",
     "البطني – الصدر",
     "القوس – الرأس والرقبة والذراعين",
     "الصاعد – الطرف السفلي"
    ],
    "a": 2,
    "ex": "The aortic arch does supply the head, neck and arms.",
    "exAr": "قوس الأورطي فعلاً بيغذّي الرأس والرقبة والذراعين."
   },
   {
    "q": "A problem affects the blood supply to the myocardium. Which section of the aorta is most directly associated with the coronary arteries?",
    "qAr": "مشكلة أثرت على تدفق الدم لعضلة القلب. أنهي جزء من الأورطي ليه علاقة مباشرة بالشرايين التاجية؟",
    "opts": [
     "Ascending aorta",
     "Aortic arch",
     "Thoracic aorta",
     "Abdominal aorta"
    ],
    "optAr": [
     "الأورطي الصاعد",
     "قوس الأورطي",
     "الأورطي الصدري",
     "الأورطي البطني"
    ],
    "a": 0,
    "ex": "The coronary arteries arise from the ascending aorta, so a problem there affects the heart muscle.",
    "exAr": "coronary arteries بتطلع من الأورطي الصاعد، فأي مشكلة هناك بتمس عضلة القلب."
   },
   {
    "q": "Which statement about the brachiocephalic trunk is CORRECT?",
    "qAr": "أنهي جملة عن الجذع العضدي الرأسي صحيحة؟",
    "opts": [
     "It arises from the ascending aorta.",
     "It divides into the right common carotid and right subclavian arteries.",
     "It supplies the myocardium directly.",
     "It is a branch of the abdominal aorta."
    ],
    "optAr": [
     "بيطلع من الأورطي الصاعد.",
     "بينقسم للسباتي الأيمن وتحت الترقوة اليمين.",
     "بيغذّي عضلة القلب مباشرة.",
     "فرع من الأورطي البطني."
    ],
    "a": 1,
    "ex": "The brachiocephalic trunk divides into the right common carotid and right subclavian.",
    "exAr": "الـ brachiocephalic trunk بينقسم لـ right common carotid و right subclavian."
   },
   {
    "q": "Which of the following represents the correct relationship?",
    "qAr": "أنهي واحد بيمثّل العلاقة الصحيحة؟",
    "opts": [
     "Left ventricle → Aorta → Body",
     "Right ventricle → Aorta → Body",
     "Left atrium → Aorta → Lungs",
     "Right atrium → Aorta → Body"
    ],
    "optAr": [
     "البطين الأيسر ← الأورطي ← الجسم",
     "البطين الأيمن ← الأورطي ← الجسم",
     "الأذين الأيسر ← الأورطي ← الرئتين",
     "الأذين الأيمن ← الأورطي ← الجسم"
    ],
    "a": 0,
    "ex": "Oxygenated blood travels from the left ventricle into the aorta and then the body.",
    "exAr": "الدم المؤكسج بيمشي من البطين الأيسر للأورطي للجسم."
   },
   {
    "q": "Which statement about the aorta is CORRECT?",
    "qAr": "أنهي جملة عن الأورطي صحيحة؟",
    "opts": [
     "The aorta arises from the right ventricle and has three sections.",
     "The ascending aorta gives rise to coronary arteries supplying the myocardium.",
     "The abdominal aorta supplies the head and neck.",
     "The thoracic aorta gives rise to the brachiocephalic trunk."
    ],
    "optAr": [
     "بيطلع من البطين الأيمن وليه ٣ أقسام.",
     "الأورطي الصاعد بيطلّع الشرايين التاجية اللي بتغذّي عضلة القلب.",
     "الأورطي البطني بيغذّي الرأس والرقبة.",
     "الأورطي الصدري بيطلّع الجذع العضدي الرأسي."
    ],
    "a": 1,
    "ex": "The ascending aorta gives off the coronary arteries to the heart muscle, which is the correct statement.",
    "exAr": "الصاعد بيطلّع coronary arteries لعضلة القلب، وده الكلام الصح."
   },
   {
    "q": "The most commonly used vein for venipuncture is:",
    "qAr": "أكثر وريد بيستخدم في سحب الدم:",
    "opts": [
     "Cephalic vein",
     "Basilic vein",
     "Median cubital vein",
     "Ulnar vein"
    ],
    "optAr": [
     "الوريد الرأسي",
     "الوريد البازيلي",
     "الوريد المتوسط المرفقي",
     "الوريد الزندي"
    ],
    "a": 2,
    "ex": "The median cubital vein is the most common and the easiest to use.",
    "exAr": "الـ median cubital vein هو الأشهر والأسهل في السحب."
   },
   {
    "q": "The median cubital vein is preferred because it is:",
    "qAr": "الوريد المتوسط المرفقي مفضّل لأنه:",
    "opts": [
     "Small and mobile",
     "Near major nerves",
     "Large, stable, and away from major nerves and arteries",
     "Deep and hard to access"
    ],
    "optAr": [
     "صغير ومتحرك",
     "قريب من أعصاب كبيرة",
     "كبير وثابت وبعيد عن الأعصاب والشرايين الكبيرة",
     "عميق وصعب الوصول له"
    ],
    "a": 2,
    "ex": "It is large, fixed and away from nerves and big arteries, so the draw is easier and safer.",
    "exAr": "كبير وثابت وبعيد عن الأعصاب والشرايين الكبيرة، فالسحب أسهل وأأمن."
   },
   {
    "q": "Deep veins of the arm include the:",
    "qAr": "الأوردة العميقة في الذراع تشمل:",
    "opts": [
     "Cephalic and basilic veins",
     "Radial and ulnar veins",
     "Median cubital only",
     "Great saphenous vein"
    ],
    "optAr": [
     "الرأسي والبازيلي",
     "الكعبري والزندي",
     "المتوسط المرفقي بس",
     "الوريد الصافن الكبير"
    ],
    "a": 1,
    "ex": "The radial and ulnar veins are deep veins of the forearm.",
    "exAr": "الـ radial و ulnar أوردة عميقة في الذراع."
   },
   {
    "q": "The most common site for routine venipuncture is the:",
    "qAr": "أشهر مكان لسحب الدم الروتيني:",
    "opts": [
     "Dorsal hand veins",
     "Median cubital vein",
     "Cephalic vein",
     "Basilic vein"
    ],
    "optAr": [
     "أوردة ظهر اليد",
     "الوريد المتوسط المرفقي",
     "الوريد الرأسي",
     "الوريد البازيلي"
    ],
    "a": 1,
    "ex": "The usual site is the median cubital vein at the elbow.",
    "exAr": "المكان المعتاد هو median cubital vein في الكوع."
   },
   {
    "q": "The needle should be inserted at an angle of approximately:",
    "qAr": "الإبرة بتدخل بزاوية حوالي:",
    "opts": [
     "15–30 degrees",
     "45–60 degrees",
     "80 degrees",
     "5 degrees"
    ],
    "optAr": [
     "١٥–٣٠ درجة",
     "٤٥–٦٠ درجة",
     "٨٠ درجة",
     "٥ درجات"
    ],
    "a": 0,
    "ex": "The usual angle is 15 to 30 degrees, along the line of the vein.",
    "exAr": "الزاوية المعتادة 15–30 درجة مع مسار الوريد."
   },
   {
    "q": "The preferred antiseptic for routine venipuncture is:",
    "qAr": "المطهّر المفضّل لسحب الدم الروتيني:",
    "opts": [
     "Water",
     "70% alcohol",
     "Soap only",
     "Iodine alone"
    ],
    "optAr": [
     "ماء",
     "كحول ٧٠٪",
     "صابون بس",
     "يود بس"
    ],
    "a": 1,
    "ex": "70% alcohol is the standard skin antiseptic before a draw.",
    "exAr": "الكحول 70% هو المطهّر المعتاد لسطح الجلد قبل السحب."
   }
  ]
 },
 "anatomy-q2": {
  "titleAr": "مراجعة الفاينل — أسئلة الأناتومي",
  "detail": "اختبار تفاعلي على أسئلة مراجعة الفاينل (١٣٨ سؤال) — تصحيح فوري ودرجة.",
  "quiz": [
   {
    "q": "What is the shape and location of the stomach?",
    "qAr": "إيه شكل المعدة ومكانها؟",
    "opts": [
     "C-shaped, in the right upper abdomen",
     "J-shaped, in the upper left abdomen below the diaphragm",
     "Bean-shaped, in the lumbar region",
     "Elongated, behind the stomach"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "J-shaped, in the upper left abdomen below the diaphragm",
    "exAr": "على شكل حرف J، في أعلى يسار البطن تحت الحجاب الحاجز"
   },
   {
    "q": "Which part of the stomach is the entry point for food from the esophagus?",
    "qAr": "أي جزء من المعدة هو مدخل الطعام من المرئ؟",
    "opts": [
     "Fundus",
     "Body",
     "Cardia",
     "Antrum"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Cardia",
    "exAr": "القلب (Cardia) — مدخل الطعام من المرئ"
   },
   {
    "q": "What is the primary function of the fundus of the stomach?",
    "qAr": "إيه الوظيفة الأساسية لقاع المعدة (fundus)؟",
    "opts": [
     "Secretes gastric juices",
     "Stores undigested food and gases",
     "Mixes food with digestive enzymes",
     "Controls emptying into the small intestine"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Stores undigested food and gases",
    "exAr": "بيخزن الطعام غير المهضوم والغازات"
   },
   {
    "q": "Which layer of the stomach wall is responsible for mixing food?",
    "qAr": "أي طبقة في جدار المعدة مسؤولة عن خلط الطعام؟",
    "opts": [
     "Mucosa",
     "Submucosa",
     "Muscularis",
     "Serosa"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Muscularis",
    "exAr": "الطبقة العضلية (Muscularis)"
   },
   {
    "q": "What do parietal cells in the stomach secrete?",
    "qAr": "إيه اللي بتفرزه الخلايا الجدارية (parietal cells) في المعدة؟",
    "opts": [
     "Mucus",
     "Pepsinogen",
     "Hydrochloric acid (HCl) and intrinsic factor",
     "Gastrin"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Hydrochloric acid (HCl) and intrinsic factor",
    "exAr": "حمض الهيدروكلوريك (HCl) والعامل الداخلي (intrinsic factor)"
   },
   {
    "q": "Which enzyme is produced by chief cells and breaks down proteins?",
    "qAr": "أي إنزيم تنتجه الخلايا الرئيسية (chief cells) ويكسر البروتينات؟",
    "opts": [
     "Lipase",
     "Pepsin (from pepsinogen)",
     "Amylase",
     "Trypsin"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Pepsin (from pepsinogen)",
    "exAr": "الببسين (Pepsin) الناتج من الببسينوجين"
   },
   {
    "q": "What hormone do G-cells secrete to stimulate acid production?",
    "qAr": "أي هرمون تفرزه خلايا G لتحفيز إنتاج الحمض؟",
    "opts": [
     "Insulin",
     "Gastrin",
     "Glucagon",
     "ADH"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Gastrin",
    "exAr": "الجاسترين (Gastrin)"
   },
   {
    "q": "Which of the following is NOT a key function of the stomach?",
    "qAr": "أي مما يلي ليس من وظائف المعدة الأساسية؟",
    "opts": [
     "Storage of food",
     "Mechanical digestion via muscle layers",
     "Complete absorption of all nutrients",
     "Protection against pathogens via mucus and acidity"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Complete absorption of all nutrients",
    "exAr": "الامتصاص الكامل لكل العناصر الغذائية — امتصاص المعدة محدود"
   },
   {
    "q": "What is the role of intrinsic factor produced by parietal cells?",
    "qAr": "إيه دور العامل الداخلي اللي بتفرزه الخلايا الجدارية؟",
    "opts": [
     "Activates pepsinogen",
     "Essential for vitamin B12 absorption in the ileum",
     "Breaks down fats",
     "Regulates water balance"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Essential for vitamin B12 absorption in the ileum",
    "exAr": "ضروري لامتصاص فيتامين B12 في اللفائفي (ileum)"
   },
   {
    "q": "Where is the liver located?",
    "qAr": "فين مكان الكبد؟",
    "opts": [
     "Upper left abdomen",
     "Right upper abdomen, below the diaphragm",
     "Lumbar region beside the spine",
     "Behind the stomach extending to the spleen"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Right upper abdomen, below the diaphragm",
    "exAr": "أعلى يمين البطن تحت الحجاب الحاجز"
   },
   {
    "q": "What is the approximate weight of the liver in adults?",
    "qAr": "إيه الوزن التقريبي للكبد في البالغين؟",
    "opts": [
     "0.5 kg",
     "1.5 kg",
     "2.5 kg",
     "3 kg"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "1.5 kg",
    "exAr": "حوالي 1.5 كجم"
   },
   {
    "q": "Which is NOT a function of the liver?",
    "qAr": "أي مما يلي ليس من وظائف الكبد؟",
    "opts": [
     "Metabolism of carbohydrates, fats, and proteins",
     "Production of bile",
     "Filtration of blood to remove waste",
     "Synthesis of plasma proteins like albumin"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Filtration of blood to remove waste",
    "exAr": "ترشيح الدم لإزالة الفضلات — دي وظيفة الكلى"
   },
   {
    "q": "What is the length of the small intestine in adults?",
    "qAr": "إيه طول الأمعاء الدقيقة في البالغين؟",
    "opts": [
     "1.5 meters",
     "3 meters",
     "6-7 meters",
     "10 meters"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "6-7 meters",
    "exAr": "من 6 إلى 7 متر"
   },
   {
    "q": "Which part of the small intestine receives bile from the liver and is the main site for chemical digestion?",
    "qAr": "أي جزء من الأمعاء الدقيقة بيستقبل العصارة الصفراوية ومنطقة الهضم الكيميائي الأساسية؟",
    "opts": [
     "Jejunum",
     "Ileum",
     "Duodenum",
     "Cecum"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Duodenum",
    "exAr": "الاثنا عشر (Duodenum)"
   },
   {
    "q": "What structure in the small intestine increases surface area for nutrient absorption?",
    "qAr": "إيه التركيب اللي بيزود مساحة سطح الأمعاء الدقيقة لامتصاص الغذاء؟",
    "opts": [
     "Villi and microvilli",
     "Renal pyramids",
     "Islets of Langerhans",
     "Calyces"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 0,
    "ex": "Villi and microvilli",
    "exAr": "الخملات والخملات الدقيقة (villi and microvilli)"
   },
   {
    "q": "Which part of the small intestine primarily absorbs vitamin B12?",
    "qAr": "أي جزء من الأمعاء الدقيقة بيمتص فيتامين B12 أساسًا؟",
    "opts": [
     "Duodenum",
     "Jejunum",
     "Ileum",
     "Ascending colon"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Ileum",
    "exAr": "اللفائفي (Ileum)"
   },
   {
    "q": "What is the approximate length of the large intestine?",
    "qAr": "إيه الطول التقريبي للأمعاء الغليظة؟",
    "opts": [
     "6-7 meters",
     "1.5 meters",
     "25 cm",
     "2.5 meters"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "1.5 meters",
    "exAr": "حوالي 1.5 متر"
   },
   {
    "q": "Which part of the large intestine stores feces before elimination?",
    "qAr": "أي جزء من الأمعاء الغليظة بيخزن البراز قبل التخلص منه؟",
    "opts": [
     "Cecum",
     "Ascending colon",
     "Rectum",
     "Sigmoid colon"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Rectum",
    "exAr": "المستقيم (Rectum)"
   },
   {
    "q": "What is absent in the large intestine but present in the small intestine?",
    "qAr": "إيه اللي موجود في الأمعاء الدقيقة ومش موجود في الغليظة؟",
    "opts": [
     "Villi",
     "Smooth muscle",
     "Blood vessels",
     "Bacteria"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 0,
    "ex": "Villi",
    "exAr": "الخملات (Villi)"
   },
   {
    "q": "Which vitamin is produced by beneficial bacteria in the large intestine?",
    "qAr": "أي فيتامين تنتجه البكتيريا النافعة في الأمعاء الغليظة؟",
    "opts": [
     "Vitamin B12",
     "Vitamin C",
     "Vitamin K",
     "Vitamin D"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Vitamin K",
    "exAr": "فيتامين K"
   },
   {
    "q": "What is the primary role of the submucosa in the stomach wall?",
    "qAr": "إيه الدور الأساسي للطبقة تحت المخاطية (submucosa) في جدار المعدة؟",
    "opts": [
     "Secretes mucus and enzymes",
     "Contains blood vessels and nerves",
     "Mixes food mechanically",
     "Provides outer protection"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Contains blood vessels and nerves",
    "exAr": "بتحتوي على الأوعية الدموية والأعصاب"
   },
   {
    "q": "Which stomach function involves HCl denaturing proteins?",
    "qAr": "أي وظيفة للمعدة بتعتمد على تفكيك حمض HCl للبروتينات؟",
    "opts": [
     "Storage",
     "Mechanical digestion",
     "Chemical digestion",
     "Limited absorption"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Chemical digestion",
    "exAr": "الهضم الكيميائي (Chemical digestion)"
   },
   {
    "q": "What protects the stomach lining from pathogens?",
    "qAr": "إيه اللي بيحمي بطانة المعدة من الميكروبات؟",
    "opts": [
     "Pepsin",
     "Intrinsic factor",
     "Mucus and acidity",
     "Gastrin"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Mucus and acidity",
    "exAr": "المخاط والحموضة"
   },
   {
    "q": "In the liver, what is produced to aid in fat digestion?",
    "qAr": "إيه اللي بيفرزه الكبد للمساعدة في هضم الدهون؟",
    "opts": [
     "Insulin",
     "Bile",
     "Erythropoietin",
     "Pepsinogen"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Bile",
    "exAr": "العصارة الصفراوية (Bile)"
   },
   {
    "q": "Which liver function involves storing vitamins and minerals?",
    "qAr": "أي وظيفة للكبد بتشمل تخزين الفيتامينات والمعادن؟",
    "opts": [
     "Metabolism",
     "Detoxification",
     "Storage",
     "Protein synthesis"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Storage",
    "exAr": "التخزين (Storage)"
   },
   {
    "q": "The jejunum of the small intestine is primarily responsible for:",
    "qAr": "الصائم (jejunum) في الأمعاء الدقيقة مسؤول أساسًا عن إيه؟",
    "opts": [
     "Receiving bile and pancreatic juice",
     "Absorbing vitamin B12",
     "Nutrient absorption via many villi",
     "Water reabsorption"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Nutrient absorption via many villi",
    "exAr": "امتصاص الغذاء عن طريق الخملات الكتيرة"
   },
   {
    "q": "What is the shape of the duodenum?",
    "qAr": "إيه شكل الاثنا عشر (duodenum)؟",
    "opts": [
     "Straight",
     "J-shaped",
     "C-shaped",
     "Bean-shaped"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "C-shaped",
    "exAr": "على شكل حرف C"
   },
   {
    "q": "Which layer of the small intestine wall contains villi and microvilli?",
    "qAr": "أي طبقة في جدار الأمعاء الدقيقة بتحتوي على الخملات والخملات الدقيقة؟",
    "opts": [
     "Submucosa",
     "Mucosa",
     "Muscular layer",
     "Serosa"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Mucosa",
    "exAr": "الطبقة المخاطية (Mucosa)"
   },
   {
    "q": "The sigmoid colon is part of which intestine?",
    "qAr": "القولون السيني (sigmoid colon) جزء من أي أمعاء؟",
    "opts": [
     "Small intestine",
     "Large intestine (colon)",
     "Duodenum",
     "Ileum"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Large intestine (colon)",
    "exAr": "الأمعاء الغليظة (القولون)"
   },
   {
    "q": "What is a key difference between small and large intestines?",
    "qAr": "إيه الفرق الأساسي بين الأمعاء الدقيقة والغليظة؟",
    "opts": [
     "Small has wider diameter",
     "Large has villi present",
     "Small is longer (6-7 m) than large (1.5 m)",
     "Large absorbs nutrients primarily"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Small is longer (6-7 m) than large (1.5 m)",
    "exAr": "الدقيقة أطول (6-7 م) من الغليظة (1.5 م)"
   },
   {
    "q": "The appendix is connected to which part of the large intestine?",
    "qAr": "الزائدة الدودية متصلة بأي جزء من الأمعاء الغليظة؟",
    "opts": [
     "Rectum",
     "Cecum",
     "Sigmoid colon",
     "Transverse colon"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Cecum",
    "exAr": "الأعور (Cecum)"
   },
   {
    "q": "The stomach connects the esophagus to the duodenum.",
    "qAr": "المعدة بتوصل المرئ بالاثنا عشر.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "The antrum of the stomach secretes gastric juices.",
    "qAr": "غار المعدة (antrum) بيفرز العصارة المعدية.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "Mucous cells in the stomach produce hydrochloric acid.",
    "qAr": "الخلايا المخاطية في المعدة بتفرز حمض الهيدروكلوريك.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "Pepsinogen is secreted by chief cells and converts to pepsin for protein digestion.",
    "qAr": "الببسينوجين بتفرزه الخلايا الرئيسية ويتحول لببسين لهضم البروتين.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "The stomach absorbs most nutrients like in the small intestine.",
    "qAr": "المعدة بتمتص معظم العناصر الغذائية زي الأمعاء الدقيقة.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "The liver is the largest internal organ and weighs about 1.5 kg in adults.",
    "qAr": "الكبد أكبر عضو داخلي ووزنه حوالي 1.5 كجم في البالغين.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "The liver detoxifies drugs and toxins.",
    "qAr": "الكبد بيخلص الجسم من الأدوية والسموم.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "The small intestine is shorter than the large intestine.",
    "qAr": "الأمعاء الدقيقة أقصر من الغليظة.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "The duodenum is the longest part of the small intestine.",
    "qAr": "الاثنا عشر أطول جزء في الأمعاء الدقيقة.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "Villi are present in the large intestine for absorption.",
    "qAr": "الخملات موجودة في الأمعاء الغليظة للامتصاص.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "The large intestine primarily digests nutrients.",
    "qAr": "الأمعاء الغليظة هي المسؤولة أساسًا عن هضم الغذاء.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "The serosa is the innermost layer of the stomach wall.",
    "qAr": "السيروسا (serosa) هي الطبقة الداخلية في جدار المعدة.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "The liver synthesizes clotting factors as plasma proteins.",
    "qAr": "الكبد بيصنع عوامل التجلط كبروتينات بلازمية.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "The ileum is the first part of the small intestine.",
    "qAr": "اللفائفي هو أول جزء في الأمعاء الدقيقة.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "Peristalsis in the small intestine is caused by the muscular layer.",
    "qAr": "الحركة الدودية في الأمعاء الدقيقة سببها الطبقة العضلية.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "The transverse colon is part of the small intestine.",
    "qAr": "القولون المستعرض جزء من الأمعاء الدقيقة.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "Beneficial bacteria in the large intestine help produce vitamin K.",
    "qAr": "البكتيريا النافعة في الأمعاء الغليظة بتساعد في إنتاج فيتامين K.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "Intrinsic factor is necessary for iron absorption.",
    "qAr": "العامل الداخلي ضروري لامتصاص الحديد.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "The body of the stomach is responsible for storing gases.",
    "qAr": "جسم المعدة هو المسؤول عن تخزين الغازات.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "What is the shape of the kidney?",
    "qAr": "إيه شكل الكلية؟",
    "opts": [
     "J-shaped",
     "Bean-shaped",
     "C-shaped",
     "Elongated"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Bean-shaped",
    "exAr": "على شكل حبة الفاصولياء"
   },
   {
    "q": "Which part of the kidney contains renal pyramids?",
    "qAr": "أي جزء من الكلية بيحتوي على الأهرامات الكلوية (renal pyramids)؟",
    "opts": [
     "Renal cortex",
     "Renal medulla",
     "Renal capsule",
     "Ureter"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Renal medulla",
    "exAr": "اللب الكلوي (Renal medulla)"
   },
   {
    "q": "What is the functional unit of the kidney?",
    "qAr": "إيه الوحدة الوظيفية للكلية؟",
    "opts": [
     "Nephron",
     "Glomerulus",
     "Bowman's capsule",
     "Loop of Henle"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 0,
    "ex": "Nephron",
    "exAr": "النيفرون (Nephron)"
   },
   {
    "q": "Where does blood filtration occur in the nephron?",
    "qAr": "فين بيحصل ترشيح الدم في النيفرون؟",
    "opts": [
     "Proximal convoluted tubule",
     "Glomerulus",
     "Collecting duct",
     "Distal convoluted tubule"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Glomerulus",
    "exAr": "الكبيبة (Glomerulus)"
   },
   {
    "q": "What does the ascending limb of the Loop of Henle reabsorb?",
    "qAr": "إيه اللي بيعيد امتصاصه الضلع الصاعد من عروة هينلي؟",
    "opts": [
     "Water",
     "Ions (Na+, Cl-, K+)",
     "Glucose",
     "Proteins"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Ions (Na+, Cl-, K+)",
    "exAr": "الأيونات (صوديوم، كلوريد، بوتاسيوم)"
   },
   {
    "q": "Which hormone regulates water reabsorption in the collecting duct?",
    "qAr": "أي هرمون بينظم إعادة امتصاص الماء في القناة الجامعة؟",
    "opts": [
     "Insulin",
     "ADH",
     "Gastrin",
     "Aldosterone"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "ADH",
    "exAr": "الهرمون المضاد للإدرار (ADH)"
   },
   {
    "q": "What is the first step in the RAAS system when blood pressure decreases?",
    "qAr": "إيه أول خطوة في نظام RAAS لما ضغط الدم يقل؟",
    "opts": [
     "Liver releases angiotensinogen",
     "Kidney releases renin",
     "Lungs release ACE",
     "Adrenal gland releases aldosterone"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Kidney releases renin",
    "exAr": "الكلى بتفرز الرينين (renin)"
   },
   {
    "q": "What do the kidneys primarily filter from the blood?",
    "qAr": "إيه اللي بتفلتره الكلى من الدم أساسًا؟",
    "opts": [
     "Nutrients",
     "Waste products",
     "Bile",
     "Gastric juices"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Waste products",
    "exAr": "الفضلات (Waste products)"
   },
   {
    "q": "The renal pelvis in the kidney is:",
    "qAr": "حوض الكلية (renal pelvis) هو:",
    "opts": [
     "A funnel-shaped cavity that gathers urine",
     "Outer protective covering",
     "Network of capillaries",
     "Inner layer with pyramids"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 0,
    "ex": "A funnel-shaped cavity that gathers urine",
    "exAr": "تجويف على شكل قمع بيجمع البول"
   },
   {
    "q": "In the nephron, what surrounds the glomerulus to collect filtrate?",
    "qAr": "إيه اللي بيحيط بالكبيبة في النيفرون ويجمع الرشيح؟",
    "opts": [
     "Loop of Henle",
     "Bowman's capsule",
     "Distal convoluted tubule",
     "Collecting duct"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Bowman's capsule",
    "exAr": "محفظة بومان (Bowman's capsule)"
   },
   {
    "q": "The descending limb of the Loop of Henle is permeable to:",
    "qAr": "الضلع الهابط من عروة هينلي منفذ لـ:",
    "opts": [
     "Ions only",
     "Water",
     "Glucose",
     "Proteins"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Water",
    "exAr": "الماء"
   },
   {
    "q": "What regulates salt and pH balance in the distal convoluted tubule?",
    "qAr": "إيه اللي بينظم توازن الأملاح ودرجة الحموضة في النبيب الملتوي البعيد؟",
    "opts": [
     "ADH",
     "Hormones like aldosterone",
     "Insulin",
     "Gastrin"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Hormones like aldosterone",
    "exAr": "هرمونات زي الألدوستيرون"
   },
   {
    "q": "ADH is produced by the hypothalamus and released by:",
    "qAr": "ADH بيتصنع في تحت المهاد (hypothalamus) ويفرزه:",
    "opts": [
     "Anterior pituitary",
     "Posterior pituitary",
     "Adrenal gland",
     "Pancreas"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Posterior pituitary",
    "exAr": "الفص الخلفي للغدة النخامية (posterior pituitary)"
   },
   {
    "q": "In the RAAS system, what does ACE convert?",
    "qAr": "في نظام RAAS، إنزيم ACE بيحوّل إيه؟",
    "opts": [
     "Renin to angiotensinogen",
     "Angiotensin I to angiotensin II",
     "Aldosterone to renin",
     "Angiotensin II to ADH"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Angiotensin I to angiotensin II",
    "exAr": "الأنجيوتنسين I إلى أنجيوتنسين II"
   },
   {
    "q": "Angiotensin II stimulates the release of which hormone from the adrenal gland?",
    "qAr": "الأنجيوتنسين II بيحفز إفراز أي هرمون من الغدة الكظرية؟",
    "opts": [
     "Insulin",
     "Glucagon",
     "Aldosterone",
     "Gastrin"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Aldosterone",
    "exAr": "الألدوستيرون (Aldosterone)"
   },
   {
    "q": "Erythropoietin from the kidneys stimulates production of:",
    "qAr": "الإريثروبويتين اللي بتفرزه الكلى بيحفز إنتاج:",
    "opts": [
     "White blood cells",
     "Red blood cells in bone marrow",
     "Platelets",
     "Hormones"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Red blood cells in bone marrow",
    "exAr": "كرات الدم الحمراء في نخاع العظم"
   },
   {
    "q": "The kidneys are located in the lumbar region on either side of the spine.",
    "qAr": "الكلى موجودة في منطقة القطن (lumbar) على جانبي العمود الفقري.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "The renal cortex contains renal pyramids.",
    "qAr": "القشرة الكلوية بتحتوي على الأهرامات الكلوية.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "The proximal convoluted tubule reabsorbs water, glucose, and electrolytes.",
    "qAr": "النبيب الملتوي القريب بيعيد امتصاص الماء والجلوكوز والأملاح.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "ADH increases urine volume by reducing water reabsorption.",
    "qAr": "ADH بيزود كمية البول عن طريق تقليل إعادة امتصاص الماء.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "Renin is released by the liver in response to low blood pressure.",
    "qAr": "الرينين بتفرزه الكبد استجابة لانخفاض ضغط الدم.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "Angiotensin II causes vasodilation to decrease blood pressure.",
    "qAr": "الأنجيوتنسين II بيسبب توسع الأوعية لخفض ضغط الدم.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "Calyces in the kidney collect urine from renal papillae.",
    "qAr": "الكؤوس الكلوية (calyces) بتجمع البول من الحلمات الكلوية (renal papillae).",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "The glomerulus is the site of urine production in the nephron.",
    "qAr": "الكبيبة هي مكان إنتاج البول في النيفرون.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "The proximal convoluted tubule reabsorbs amino acids.",
    "qAr": "النبيب الملتوي القريب بيعيد امتصاص الأحماض الأمينية.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "The ascending limb of the Loop of Henle is permeable to water.",
    "qAr": "الضلع الصاعد من عروة هينلي منفذ للماء.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "High blood osmolarity triggers ADH release to concentrate urine.",
    "qAr": "زيادة تركيز الدم (osmolarity) بتحفز إفراز ADH لتركيز البول.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "RAAS helps decrease blood pressure by retaining water.",
    "qAr": "نظام RAAS بيساعد على خفض ضغط الدم عن طريق حجز الماء.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "The kidneys regulate acid-base balance by excreting H+ ions.",
    "qAr": "الكلى بتنظم توازن الحمض والقاعدة بإخراج أيونات الهيدروجين (H+).",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "The ureters transport urine from the bladder to the kidneys.",
    "qAr": "الحالبان بينقلان البول من المثانة إلى الكلى.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "Renin is produced by the liver in the RAAS pathway.",
    "qAr": "الرينين بتنتجه الكبد في مسار RAAS.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "The collecting duct is impermeable to water without ADH.",
    "qAr": "القناة الجامعة غير منفذة للماء في غياب ADH.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "Aldosterone increases reabsorption of sodium and water in the kidney.",
    "qAr": "الألدوستيرون بيزود إعادة امتصاص الصوديوم والماء في الكلية.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "Aldosterone acts on the proximal convoluted tubule.",
    "qAr": "الألدوستيرون بيأثر على النبيب الملتوي القريب.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "Where is the pancreas located?",
    "qAr": "فين مكان البنكرياس؟",
    "opts": [
     "Right upper abdomen",
     "Behind the stomach, from duodenum to spleen",
     "Lumbar region",
     "Upper left abdomen"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Behind the stomach, from duodenum to spleen",
    "exAr": "خلف المعدة، من الاثنا عشر إلى الطحال"
   },
   {
    "q": "Which part of the pancreas fits into the curve of the duodenum?",
    "qAr": "أي جزء من البنكرياس بيدخل في انحناء الاثنا عشر؟",
    "opts": [
     "Body",
     "Tail",
     "Head",
     "Neck"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Head",
    "exAr": "الرأس (Head)"
   },
   {
    "q": "What do beta (B) cells in the pancreas produce?",
    "qAr": "إيه اللي بتنتجه خلايا بيتا في البنكرياس؟",
    "opts": [
     "Glucagon",
     "Somatostatin",
     "Insulin",
     "Pancreatic polypeptide"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Insulin",
    "exAr": "الإنسولين (Insulin)"
   },
   {
    "q": "The pancreas extends horizontally from the:",
    "qAr": "البنكرياس بيمتد أفقيًا من:",
    "opts": [
     "Duodenum to spleen",
     "Liver to kidney",
     "Stomach to large intestine",
     "Esophagus to small intestine"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 0,
    "ex": "Duodenum to spleen",
    "exAr": "من الاثنا عشر إلى الطحال"
   },
   {
    "q": "What is the main pancreatic duct's destination?",
    "qAr": "القناة البنكرياسية الرئيسية بتصب فين؟",
    "opts": [
     "Spleen",
     "Joins the common bile duct into the duodenum",
     "Renal pelvis",
     "Fundus of the stomach"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Joins the common bile duct into the duodenum",
    "exAr": "بتتحد مع القناة الصفراوية المشتركة وتصب في الاثنا عشر"
   },
   {
    "q": "The exocrine part of the pancreas makes up approximately what percentage?",
    "qAr": "الجزء الخارجي الإفراز (exocrine) بيمثل حوالي كام في المية من البنكرياس؟",
    "opts": [
     "2%",
     "50%",
     "98%",
     "100%"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "98%",
    "exAr": "98%"
   },
   {
    "q": "Which cells in the Islets of Langerhans produce glucagon?",
    "qAr": "أي خلايا في جزر لانجرهانز بتنتج الجلوكاجون؟",
    "opts": [
     "Beta (B) cells",
     "Alpha (A) cells",
     "Delta (D) cells",
     "PP cells"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Alpha (A) cells",
    "exAr": "خلايا ألفا"
   },
   {
    "q": "Somatostatin from delta cells inhibits secretion of:",
    "qAr": "السوماتوستاتين من خلايا دلتا بيمنع إفراز:",
    "opts": [
     "Only insulin",
     "Insulin and glucagon",
     "Only glucagon",
     "Bile"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Insulin and glucagon",
    "exAr": "الإنسولين والجلوكاجون"
   },
   {
    "q": "Normal blood glucose range is:",
    "qAr": "المعدل الطبيعي لسكر الدم هو:",
    "opts": [
     "50-80 mg/dL",
     "70-110 mg/dL",
     "120-150 mg/dL",
     "200-250 mg/dL"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "70-110 mg/dL",
    "exAr": "من 70 إلى 110 مجم/دل"
   },
   {
    "q": "Insulin's action in adipose tissue promotes:",
    "qAr": "عمل الإنسولين في النسيج الدهني بيحفز:",
    "opts": [
     "Glycogenolysis",
     "Lipogenesis (fat synthesis)",
     "Gluconeogenesis",
     "Water reabsorption"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Lipogenesis (fat synthesis)",
    "exAr": "تكوين الدهون (Lipogenesis)"
   },
   {
    "q": "Glucagon stimulates which process in the liver during low blood glucose?",
    "qAr": "الجلوكاجون بيحفز أي عملية في الكبد وقت انخفاض سكر الدم؟",
    "opts": [
     "Glycogenesis",
     "Glycogenolysis",
     "Lipogenesis",
     "Protein synthesis"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Glycogenolysis",
    "exAr": "تحلل الجليكوجين (Glycogenolysis)"
   },
   {
    "q": "During fasting, which hormone increases to raise blood glucose?",
    "qAr": "وقت الصيام، أي هرمون بيزيد لرفع سكر الدم؟",
    "opts": [
     "Insulin",
     "ADH",
     "Glucagon",
     "Somatostatin"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Glucagon",
    "exAr": "الجلوكاجون (Glucagon)"
   },
   {
    "q": "The pancreas has roles in both:",
    "qAr": "البنكرياس له دور في جهازين:",
    "opts": [
     "Nervous and skeletal systems",
     "Endocrine and digestive systems",
     "Skeletal and muscular systems",
     "Nervous and endocrine systems"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Endocrine and digestive systems",
    "exAr": "الجهاز الصمّاوي والجهاز الهضمي"
   },
   {
    "q": "The pancreas is only part of the endocrine system.",
    "qAr": "البنكرياس جزء من الجهاز الصمّاوي فقط.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "Acinar cells in the pancreas produce digestive enzymes for the duodenum.",
    "qAr": "الخلايا العنبية (acinar cells) في البنكرياس بتنتج إنزيمات هاضمة للاثنا عشر.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "Glucagon lowers blood glucose levels.",
    "qAr": "الجلوكاجون بيقلل مستوى سكر الدم.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "Insulin promotes glycogenesis in the liver and muscle.",
    "qAr": "الإنسولين بيحفز تكوين الجليكوجين (glycogenesis) في الكبد والعضلات.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "After a meal, insulin secretion increases while glucagon decreases.",
    "qAr": "بعد الأكل، إفراز الإنسولين بيزيد والجلوكاجون بيقل.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "The tail of the pancreas lies near the spleen.",
    "qAr": "ذيل البنكرياس قريب من الطحال.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "High blood glucose after eating stimulates glucagon release.",
    "qAr": "ارتفاع سكر الدم بعد الأكل بيحفز إفراز الجلوكاجون.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "Gluconeogenesis is the breakdown of glycogen to glucose.",
    "qAr": "تكوين الجلوكوز الجديد (gluconeogenesis) هو تكسير الجليكوجين إلى جلوكوز.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "The neck of the pancreas connects the head to the body.",
    "qAr": "رقبة البنكرياس بتوصل الرأس بالجسم.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "Beta cells release insulin in response to low blood glucose.",
    "qAr": "خلايا بيتا بتفرز الإنسولين استجابة لانخفاض سكر الدم.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "Which part of the brain is primarily responsible for balance and coordination of movements?",
    "qAr": "أي جزء من المخ مسؤول أساسًا عن التوازن وتناسق الحركات؟",
    "opts": [
     "Cerebrum",
     "Cerebellum",
     "Brainstem",
     "Frontal lobe"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Cerebellum",
    "exAr": "المخيخ (Cerebellum)"
   },
   {
    "q": "Which of the following cerebral lobes is the primary visual processing center?",
    "qAr": "أي فص من فصوص المخ هو مركز معالجة الإبصار الأساسي؟",
    "opts": [
     "Frontal lobe",
     "Parietal lobe",
     "Occipital lobe",
     "Temporal lobe"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Occipital lobe",
    "exAr": "الفص القذالي (Occipital lobe)"
   },
   {
    "q": "Which part of the brainstem is located directly above the spinal cord and regulates autonomic functions like breathing and blood pressure?",
    "qAr": "أي جزء من جذع المخ موجود فوق الحبل الشوكي مباشرة وبينظم وظائف لا إرادية زي التنفس وضغط الدم؟",
    "opts": [
     "Midbrain",
     "Pons",
     "Medulla oblongata",
     "Cerebellum"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Medulla oblongata",
    "exAr": "النخاع المستطيل (Medulla oblongata)"
   },
   {
    "q": "Which structure connects the right and left cerebral hemispheres?",
    "qAr": "إيه التركيب اللي بيوصل نصفي المخ الأيمن والأيسر؟",
    "opts": [
     "Thalamus",
     "Hypothalamus",
     "Corpus callosum",
     "Brainstem"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Corpus callosum",
    "exAr": "الجسم الثفني (Corpus callosum)"
   },
   {
    "q": "Which of the following is NOT a function of the cerebellum?",
    "qAr": "أي مما يلي ليس من وظائف المخيخ؟",
    "opts": [
     "Coordinating fine movements",
     "Maintaining balance",
     "Processing emotions",
     "Regulating posture"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Processing emotions",
    "exAr": "معالجة المشاعر"
   },
   {
    "q": "A patient has difficulty maintaining balance and coordinating movements. Which brain structure is most likely affected?",
    "qAr": "مريض عنده صعوبة في حفظ التوازن وتناسق الحركات. أي تركيب في المخ هو الأكثر احتمالًا للتأثر؟",
    "opts": [
     "Frontal lobe",
     "Cerebellum",
     "Temporal lobe",
     "Brainstem"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Cerebellum",
    "exAr": "المخيخ (Cerebellum)"
   },
   {
    "q": "Damage to the temporal lobe might cause problems with:",
    "qAr": "تلف الفص الصدغي (temporal lobe) ممكن يسبب مشاكل في:",
    "opts": [
     "Decision making",
     "Touch sensation",
     "Understanding spoken language",
     "Visual perception"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Understanding spoken language",
    "exAr": "فهم الكلام المسموع"
   },
   {
    "q": "The medulla oblongata is to breathing as the cerebellum is to:",
    "qAr": "النخاع المستطيل بالنسبة للتنفس زي المخيخ بالنسبة لـ:",
    "opts": [
     "Thinking",
     "Coordination",
     "Seeing",
     "Hormone production"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Coordination",
    "exAr": "التناسق الحركي (Coordination)"
   },
   {
    "q": "Which pair is correctly matched?",
    "qAr": "أي زوج متطابق صح؟",
    "opts": [
     "Frontal lobe - Hearing",
     "Parietal lobe - Touch sensation",
     "Occipital lobe - Memory",
     "Temporal lobe - Decision making"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Parietal lobe - Touch sensation",
    "exAr": "الفص الجداري — الإحساس باللمس"
   },
   {
    "q": "The cerebellum is responsible for vital involuntary functions like breathing and heart rate.",
    "qAr": "المخيخ مسؤول عن الوظائف الحيوية اللاإرادية زي التنفس ونبض القلب.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "The parietal lobe is located at the front of the brain and is responsible for planning and decision-making.",
    "qAr": "الفص الجداري موجود في مقدمة المخ ومسؤول عن التخطيط واتخاذ القرار.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "Cerebrospinal fluid (CSF) acts as a shock absorber and provides protection for the brain.",
    "qAr": "السائل المخي الشوكي (CSF) بيعمل كوسادة ممتصة للصدمات وبيحمي المخ.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "The midbrain is part of the brainstem and is involved in hearing, vision, and motor control.",
    "qAr": "الدماغ المتوسط (midbrain) جزء من جذع المخ وله دور في السمع والإبصار والتحكم الحركي.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "Wernicke's area, responsible for language comprehension, is located in the frontal lobe.",
    "qAr": "منطقة فيرنيكه المسؤولة عن فهم اللغة موجودة في الفص الجبهي.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "The cerebrum is larger than the cerebellum.",
    "qAr": "المخ (cerebrum) أكبر من المخيخ.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "The frontal lobe is primarily responsible for balance.",
    "qAr": "الفص الجبهي مسؤول أساسًا عن التوازن.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "Which of the following bones is the longest and strongest in the human body?",
    "qAr": "أي عظمة من التالي هي الأطول والأقوى في جسم الإنسان؟",
    "opts": [
     "Humerus",
     "Femur",
     "Tibia",
     "Pelvic bone"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Femur",
    "exAr": "عظمة الفخذ (Femur)"
   },
   {
    "q": "How many thoracic vertebrae are in an adult human vertebral column?",
    "qAr": "كام فقرة صدرية في العمود الفقري للإنسان البالغ؟",
    "opts": [
     "5",
     "7",
     "12",
     "5 (fused)"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "12",
    "exAr": "12 فقرة"
   },
   {
    "q": "Which of the following ribs are classified as \"Floating Ribs\"?",
    "qAr": "أي ضلوع بتتصنف كأضلاع سائبة (floating ribs)؟",
    "opts": [
     "Ribs 1 &amp; 2",
     "Ribs 7 &amp; 8",
     "Ribs 11 &amp; 12",
     "Ribs 8-10"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Ribs 11 &amp; 12",
    "exAr": "الضلعان 11 و12"
   },
   {
    "q": "Which part of the vertebral column consists of 5 fused vertebrae in adults?",
    "qAr": "أي جزء من العمود الفقري بيتكون من 5 فقرات ملتحمة في البالغين؟",
    "opts": [
     "Cervical vertebrae",
     "Lumbar vertebrae",
     "Sacrum",
     "Coccyx"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Sacrum",
    "exAr": "العجز (Sacrum)"
   },
   {
    "q": "Which of the following bones is NOT part of the upper limb?",
    "qAr": "أي عظمة من التالي ليست من الطرف العلوي؟",
    "opts": [
     "Radius",
     "Ulna",
     "Fibula",
     "Carpals"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Fibula",
    "exAr": "الشظية (Fibula) — دي في الطرف السفلي"
   },
   {
    "q": "Which bone protects a major endocrine gland?",
    "qAr": "أي عظمة بتحمي غدة صمّاوية مهمة؟",
    "opts": [
     "Femur",
     "Scapula",
     "Skull",
     "Radius"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 2,
    "ex": "Skull",
    "exAr": "الجمجمة (Skull)"
   },
   {
    "q": "The average adult vertebral column has how many movable vertebrae?",
    "qAr": "العمود الفقري للبالغ فيه كام فقرة متحركة في المتوسط؟",
    "opts": [
     "33",
     "24",
     "26",
     "32"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "24",
    "exAr": "24 فقرة متحركة"
   },
   {
    "q": "How many bones are in the adult human body?",
    "qAr": "كام عظمة في جسم الإنسان البالغ؟",
    "opts": [
     "206",
     "196",
     "216",
     "226"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 0,
    "ex": "206",
    "exAr": "206 عظمة"
   },
   {
    "q": "True ribs attach directly to the sternum. How many pairs are true ribs?",
    "qAr": "الأضلاع الحقيقية بتتصل بالقص مباشرة. كام زوج؟",
    "opts": [
     "5 pairs",
     "7 pairs",
     "10 pairs",
     "12 pairs"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "7 pairs",
    "exAr": "7 أزواج"
   },
   {
    "q": "Which structure serves as a protective case for both nervous and endocrine components?",
    "qAr": "أي تركيب بيعمل كغلاف حامي للمكونات العصبية والصمّاوية مع بعض؟",
    "opts": [
     "Rib cage",
     "Skull",
     "Pelvis",
     "Vertebral column"
    ],
    "optAr": [
     "",
     "",
     "",
     ""
    ],
    "a": 1,
    "ex": "Skull",
    "exAr": "الجمجمة (Skull)"
   },
   {
    "q": "The clavicle connects the sternum to the scapula.",
    "qAr": "الترقوة (clavicle) بتوصل القص بعظم الكتف (scapula).",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "The adult vertebral column contains 33 separate vertebrae.",
    "qAr": "العمود الفقري في البالغ فيه 33 فقرة منفصلة.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
   },
   {
    "q": "The pelvic girdle is formed by three fused bones: the ilium, ischium, and pubis.",
    "qAr": "الحزام الحوضي بيتكون من ثلاث عظام ملتحمة: الحرقفة والإسك والعانة.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "Red blood cells are produced in bone marrow.",
    "qAr": "كرات الدم الحمراء بتتكون في نخاع العظم.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "ex": "True",
    "exAr": "صح"
   },
   {
    "q": "The patella is the smallest bone in the body.",
    "qAr": "الرضفة (patella) هي أصغر عظمة في الجسم.",
    "opts": [
     "True",
     "False"
    ],
    "optAr": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "ex": "False",
    "exAr": "غلط"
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
