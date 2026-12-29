/* مسار — اختبارات أسئلة الفيزياء
   بتضيف كويز لكل ملف أسئلة في المادة، من غير ما تلمس باقي البيانات في data.js.
   لازم تتحمّل بعد data.js وقبل app-c.js. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;
  var M = {
 "physics-q1": {
  "titleAr": "Physics Express — أسئلة الفيزياء",
  "detail": "اختبار تفاعلي على أسئلة Physics Express (٢٥ سؤال اختيار من متعدد) — تصحيح فوري ودرجة.",
  "quiz": [
   {
    "q": "When a hot metal body is immersed in cold water inside an insulated calorimeter, what is the fundamental theoretical condition for thermal equilibrium?",
    "qAr": "لما جسم معدن سخن يتغطس في مية باردة جوه مسعر معزول، إيه الشرط النظري الأساسي للاتزان الحراري؟",
    "opts": [
     "Both materials reach a common final mixture temperature (T<sub>mixture</sub>) where Heat Released = Heat Absorbed",
     "Heat released equals the mechanical work done on the container",
     "Water temperature drops until it reaches freezing point",
     "Thermal energy is completely converted into chemical potential energy"
    ],
    "optAr": [
     "الاتنين يوصلوا لدرجة حرارة نهائية واحدة (حرارة الخليط) والحرارة المنطلقة = الحرارة الممتصة",
     "الحرارة المنطلقة تساوي الشغل الميكانيكي المبذول على الوعاء",
     "حرارة المية تنزل لحد ما توصل نقطة التجمد",
     "الطاقة الحرارية تتحول بالكامل لطاقة كيميائية كامنة"
    ],
    "a": 0,
    "ex": "Heat flows from the hotter metal to the colder water until both share one mixture temperature, and heat released = heat absorbed.",
    "exAr": "الحرارة بتمشي من المعدن الأسخن للمية الأبرد لحد حرارة خليط واحدة، واللي المعدن بيدّيه = اللي المية بتاخده."
   },
   {
    "q": "Assuming zero heat loss to the environment or calorimeter body, which mathematical expression represents thermal equilibrium?",
    "qAr": "بافتراض مفيش حرارة بتضيع للمحيط ولا لجسم المسعر، أنهي تعبير رياضي يمثل الاتزان الحراري؟",
    "opts": [
     "m<sub>metal</sub> × c<sub>metal</sub> × (T<sub>metal</sub> − T<sub>mixture</sub>) = m<sub>water</sub> × c<sub>water</sub> × (T<sub>mixture</sub> − T<sub>water</sub>)",
     "m<sub>metal</sub> × c<sub>metal</sub> × T<sub>metal</sub> = m<sub>water</sub> × c<sub>water</sub> × T<sub>water</sub>",
     "c<sub>metal</sub> × (T<sub>metal</sub> − T<sub>water</sub>) = c<sub>water</sub> × (T<sub>mixture</sub> − T<sub>metal</sub>)",
     "m<sub>metal</sub> × m<sub>water</sub> = c<sub>metal</sub> × c<sub>water</sub> × T<sub>mixture</sub>"
    ],
    "optAr": [
     "حرارة المعدن = حرارة المية: كتلة × c × فرق الحرارة في كل ناحية",
     "كتلة المعدن × c × حرارته = كتلة المية × c × حرارتها",
     "c المعدن × (حرارة المعدن − حرارة المية) = c المية × (حرارة الخليط − حرارة المعدن)",
     "كتلة المعدن × كتلة المية = c المعدن × c المية × حرارة الخليط"
    ],
    "a": 0,
    "ex": "Metal side is m·c·(T<sub>metal</sub> − T<sub>mix</sub>) and water side is m·c·(T<sub>mix</sub> − T<sub>water</sub>): give equals take.",
    "exAr": "ناحية المعدن: كتلة × c × (حرارة المعدن − حرارة الخليط)، وناحية المية: كتلة × c × (حرارة الخليط − حرارة المية)."
   },
   {
    "q": "Which derived formula correctly calculates the specific heat capacity of the metal (c<sub>metal</sub>)?",
    "qAr": "أنهي قانون مشتق بيحسب السعة الحرارية النوعية للمعدن (c<sub>metal</sub>) صح؟",
    "opts": [
     "c<sub>metal</sub> = c<sub>water</sub> × (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>m<sub>water</sub></span><span style='padding:0 4px'>m<sub>metal</sub></span></span>) × [(T<sub>mixture</sub> − T<sub>water</sub>) / (T<sub>metal</sub> − T<sub>mixture</sub>)]",
     "c<sub>metal</sub> = c<sub>water</sub> × (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>m<sub>metal</sub></span><span style='padding:0 4px'>m<sub>water</sub></span></span>) × [(T<sub>metal</sub> − T<sub>water</sub>) / T<sub>mixture</sub>]",
     "c<sub>metal</sub> = (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>m<sub>water</sub></span><span style='padding:0 4px'>m<sub>metal</sub></span></span>) × (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>T<sub>mixture</sub></span><span style='padding:0 4px'>T<sub>water</sub></span></span>)",
     "c<sub>metal</sub> = c<sub>water</sub> × (T<sub>metal</sub> − T<sub>water</sub>) / (T<sub>mixture</sub> − T<sub>water</sub>)"
    ],
    "optAr": [
     "c المعدن = c المية × (كتلة <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>المية</span><span style='padding:0 4px'>كتلة</span></span> المعدن) × (ارتفاع حرارة <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>المية</span><span style='padding:0 4px'>انخفاض</span></span> حرارة المعدن)",
     "c المعدن = c المية × (كتلة <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>المعدن</span><span style='padding:0 4px'>كتلة</span></span> المية) × <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>(حرارة المعدن − حرارة المية)</span><span style='padding:0 4px'>حرارة</span></span> الخليط",
     "c المعدن = (كتلة <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>المية</span><span style='padding:0 4px'>كتلة</span></span> المعدن) × (حرارة <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>الخليط</span><span style='padding:0 4px'>حرارة</span></span> المية)",
     "c المعدن = c المية × <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>(حرارة المعدن − حرارة المية)</span><span style='padding:0 4px'>(حرارة الخليط − حرارة المية)</span></span>"
    ],
    "a": 0,
    "ex": "Divide the heat balance by m<sub>metal</sub> × (T<sub>metal</sub> − T<sub>mix</sub>): the metal's own c is alone on the left.",
    "exAr": "اقسم معادلة الاتزان على كتلة المعدن × انخفاض حرارته، تفضل c المعدن لوحدها في ناحية."
   },
   {
    "q": "How is specific heat capacity defined, and what is its standard unit?",
    "qAr": "إزاي بتتعرف السعة الحرارية النوعية، وإيه وحدتها القياسية؟",
    "opts": [
     "Heat energy required to raise the temperature of 1 unit mass of a substance by 1 °C, measured in J/(g·°C) or J/(kg·K)",
     "Temperature at which a solid melts, measured in Kelvin (K)",
     "Mechanical work produced by thermal expansion, measured in Newtons (N)",
     "Rate of thermal conduction per unit area, measured in Watts (W)"
    ],
    "optAr": [
     "الحرارة اللازمة لرفع حرارة وحدة كتلة من المادة درجة واحدة، وتقاس بـ J/(g·°C) أو J/(kg·K)",
     "درجة الحرارة اللي ينصهر عندها الجسم الصلب، وتقاس بالكلفن",
     "الشغل الميكانيكي الناتج عن التمدد الحراري، ويقاس بالنيوتن",
     "معدل التوصيل الحراري لكل وحدة مساحة، ويقاس بالوات"
    ],
    "a": 0,
    "ex": "Heat needed to change 1 g by 1 °C: that is the deck's flashcard, in J/(g·°C) or J/(kg·K).",
    "exAr": "الحرارة اللازمة لتغيير حرارة 1 جم درجة واحدة، ووحدتها J/(g·°C) أو J/(kg·K)."
   },
   {
    "q": "What is the standard theoretical specific heat capacity of liquid water (c<sub>water</sub>)?",
    "qAr": "إيه القيمة النظرية القياسية للسعة الحرارية النوعية للمية (c<sub>water</sub>)؟",
    "opts": [
     "4.2 J/(g·°C)",
     "1.0 J/(g·°C)",
     "0.385 J/(g·°C)",
     "9.81 J/(g·°C)"
    ],
    "optAr": [
     "4.2 جول لكل (جم·°C)",
     "1.0 جول لكل (جم·°C)",
     "0.385 جول لكل (جم·°C)",
     "9.81 جول لكل (جم·°C)"
    ],
    "a": 0,
    "ex": "c<sub>water</sub> = 4.2 J/(g·°C) = 4184 J/(kg·K); 0.385 is brass and 9.81 is g.",
    "exAr": "السعة الحرارية للمية = 4.2 جول/(جم·°C) يعني 4184 جول/(كجم·كلفن). و0.385 دي بتاعة النحاس و9.81 دي عجلة الجاذبية."
   },
   {
    "q": "When equal masses of Aluminum, Iron, and Brass are heated to the same high temperature, which metal has the highest theoretical specific heat capacity?",
    "qAr": "لما كتل متساوية من الألومنيوم والحديد والنحاس الأصفر تتسخن لنفس الحرارة العالية، أنهي معدن ليه أعلى سعة حرارية نوعية؟",
    "opts": [
     "Aluminum (Al)",
     "Iron (Fe)",
     "Brass (Cu-Zn)",
     "All three metals have identical specific heat capacities"
    ],
    "optAr": [
     "الألومنيوم",
     "الحديد",
     "النحاس الأصفر",
     "التلاتة ليهم نفس السعة الحرارية بالظبط"
    ],
    "a": 0,
    "ex": "Aluminum 0.89–0.90 is the highest, iron 0.45–0.46 in the middle, brass 0.38–0.39 the lowest.",
    "exAr": "الألومنيوم 0.89–0.90 الأعلى، الحديد 0.45–0.46 في النص، والنحاس الأصفر 0.38–0.39 الأقل."
   },
   {
    "q": "What is the theoretical relationship between a metal's specific heat capacity and the resulting temperature rise in water (T<sub>mixture</sub> − T<sub>water</sub>)?",
    "qAr": "إيه العلاقة النظرية بين السعة الحرارية للمعدن وارتفاع حرارة المية الناتج (حرارة الخليط − حرارة المية)؟",
    "opts": [
     "Directly proportional; higher heat capacity metal stores more energy and causes a larger water temperature rise",
     "Inversely proportional; higher heat capacity metal causes a smaller temperature rise",
     "No relationship exists between specific heat capacity and water temperature rise",
     "Temperature rise depends strictly on the color of the metal block"
    ],
    "optAr": [
     "طردية؛ المعدن اللي سعته الحرارية أعلى بيشيل طاقة أكتر فبيرفع حرارة المية أكتر",
     "عكسية؛ المعدن اللي سعته الحرارية أعلى بيسبب ارتفاع أقل في حرارة المية",
     "مفيش أي علاقة بين السعة الحرارية وارتفاع حرارة المية",
     "الارتفاع بيعتمد على لون القطعة المعدن بس"
    ],
    "a": 0,
    "ex": "Higher c gives more heat out for the same temperature fall, so the water rises more: aluminum gives the biggest rise, brass the smallest.",
    "exAr": "المعدن اللي سعته الحرارية أعلى بيطلّع حرارة أكتر لنفس انخفاض الحرارة، فالمية ترتفع أكتر: الألومنيوم أكبر ارتفاع والنحاس الأصفر أقل ارتفاع."
   },
   {
    "q": "What is the correct descending order of the three metals by theoretical specific heat capacity?",
    "qAr": "إيه الترتيب التنازلي الصح للتلات معادن حسب السعة الحرارية النوعية النظرية؟",
    "opts": [
     "Aluminum (0.90) > Iron (0.45) > Brass (0.38)",
     "Brass > Iron > Aluminum",
     "Iron > Aluminum > Brass",
     "Aluminum > Brass > Iron"
    ],
    "optAr": [
     "ألومنيوم (0.90) ثم حديد (0.45) ثم نحاس أصفر (0.38)",
     "نحاس أصفر ثم حديد ثم ألومنيوم",
     "حديد ثم ألومنيوم ثم نحاس أصفر",
     "ألومنيوم ثم نحاس أصفر ثم حديد"
    ],
    "a": 0,
    "ex": "0.90 aluminum, 0.45 iron, 0.38 brass: the same order as the biggest to smallest water rise.",
    "exAr": "0.90 ألومنيوم، 0.45 حديد، 0.38 نحاس أصفر: نفس ترتيب ارتفاع حرارة المية من الأكبر للأصغر."
   },
   {
    "q": "If water mass (m<sub>water</sub>) inside the calorimeter is doubled while keeping metal mass and initial temperatures constant, the water temperature rise (T<sub>mixture</sub> − T<sub>water</sub>) will:",
    "qAr": "لو ضاعفنا كتلة المية في المسعر مع تثبيت كتلة المعدن ودرجات الحرارة الأولية، ارتفاع حرارة المية هيبقى:",
    "opts": [
     "Decrease to approximately half its original value",
     "Double in magnitude",
     "Remain unchanged",
     "Increase by a factor of four"
    ],
    "optAr": [
     "يقل لحوالي نص قيمته الأصلية",
     "يتضاعف",
     "يفضل زي ما هو",
     "يزيد أربع مرات"
    ],
    "a": 0,
    "ex": "The same heat now warms twice the water, so the rise halves (heat absorbed = m<sub>water</sub> × c<sub>water</sub> × rise).",
    "exAr": "نفس الحرارة بتسخّن ضعف كمية المية، فالارتفاع يبقى النص، لأن الممتص = كتلة المية × c × الارتفاع."
   },
   {
    "q": "What fundamental physical principle underlies the mechanical equivalent of heat experiment?",
    "qAr": "إيه المبدأ الفيزيائي الأساسي اللي قايمة عليه تجربة المكافئ الميكانيكي للحرارة؟",
    "opts": [
     "Complete conversion of mechanical work (W) done against friction into thermal energy (Q)",
     "Direct conversion of thermal energy into electrical energy",
     "Generation of mechanical work from thermal contraction",
     "Conversion of gravitational potential energy into light energy"
    ],
    "optAr": [
     "التحول الكامل للشغل الميكانيكي (W) المبذول ضد الاحتكاك لطاقة حرارية (Q)",
     "تحول مباشر للطاقة الحرارية لكهربية",
     "إنتاج شغل ميكانيكي من الانكماش الحراري",
     "تحول طاقة الوضع الجاذبية لطاقة ضوئية"
    ],
    "a": 0,
    "ex": "Friction between the band and the rotating cylinder turns the work at the crank into heat: work in = heat out.",
    "exAr": "الاحتكاك بين الشريط والأسطوانة اللي بتلف بيحوّل الشغل اللي دخل بالذراع لحرارة: الشغل الداخل = الحرارة الخارجة."
   },
   {
    "q": "Which mathematical equation defines mechanical work (W) done during rotating cylinder friction?",
    "qAr": "أنهي معادلة بتعرّف الشغل الميكانيكي (W) في احتكاك الأسطوانة اللي بتلف؟",
    "opts": [
     "W = 2 · π · r · n · (F2 − F1)",
     "W = m · g · h · n",
     "W = ½ · m · v²",
     "W = 2 · π · r · (F2 + F1) / n"
    ],
    "optAr": [
     "الشغل = 2 باي × نصف القطر × عدد اللفات × فرق القوتين",
     "الشغل = الكتلة × الجاذبية × الارتفاع × اللفات",
     "الشغل = نص الكتلة × مربع السرعة",
     "الشغل = 2 باي × نصف القطر × مجموع <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>القوتين</span><span style='padding:0 4px'>اللفات</span></span>"
    ],
    "a": 0,
    "ex": "One turn sweeps the rim path 2πr; multiply by n turns and by the net force F2 − F1.",
    "exAr": "اللفة الواحدة بتقطع محيط الأسطوانة 2πr، اضربها في عدد اللفات وفي القوة الصافية F2 − F1."
   },
   {
    "q": "How is the thermal energy generated (Q) in the friction cylinder calculated?",
    "qAr": "إزاي بتتحسب الطاقة الحرارية المتولدة (Q) في أسطوانة الاحتكاك؟",
    "opts": [
     "Q = c · m · (T2 − T1)",
     "Q = m · g · (T2 − T1)",
     "Q = W × r × n",
     "Q = c · r · (F2 − F1)"
    ],
    "optAr": [
     "الحرارة = c × الكتلة × (الحرارة النهائية − الحرارة الأولية)",
     "الحرارة = الكتلة × الجاذبية × فرق الحرارة",
     "الحرارة = الشغل × نصف القطر × اللفات",
     "الحرارة = c × نصف القطر × فرق القوتين"
    ],
    "a": 0,
    "ex": "Heat = c · m · (T2 − T1), with m in kg and c in J/(kg·K); brass uses 385.",
    "exAr": "الحرارة = c × m × (T2 − T1)، والكتلة بالكجم وc بالجول/(كجم·كلفن)، وللنحاس 385."
   },
   {
    "q": "In SI units where both work and heat are measured in Joules (1 J = 1 N·m), what is the theoretical mechanical equivalent of heat ratio (W/Q)?",
    "qAr": "في الوحدات الدولية اللي الشغل والحرارة الاتنين بيتقاسوا فيها بالجول (1 جول = 1 نيوتن·متر)، النسبة النظرية (W/Q) تساوي كام؟",
    "opts": [
     "Exactly 1.00",
     "4.184",
     "0.24",
     "9.81"
    ],
    "optAr": [
     "1.00 بالظبط",
     "4.184",
     "0.24",
     "9.81"
    ],
    "a": 0,
    "ex": "Both sides are joules, so the ratio is exactly 1.00; the deck's four runs all gave 1.00.",
    "exAr": "الناحيتين بالجول، فالنسبة = 1.00 بالظبط، ولفات العرض الأربعة طلعت 1.00 كلها."
   },
   {
    "q": "In the work formula W = 2·π·r·n·(F2 − F1), what does the term (F2 − F1) represent?",
    "qAr": "في قانون الشغل W = 2·π·r·n·(F2 − F1)، الحد (F2 − F1) بيمثل إيه؟",
    "opts": [
     "Net tangential friction force acting on the rotating cylinder",
     "Total normal force on the axis",
     "Gravitational force of the hanging weight alone",
     "Change in tension due to thermal expansion"
    ],
    "optAr": [
     "قوة الاحتكاك المماسية الصافية المؤثرة على الأسطوانة اللي بتلف",
     "القوة العمودية الكلية على المحور",
     "قوة الثقل المعلّق لوحده",
     "تغيّر الشد بسبب التمدد الحراري"
    ],
    "a": 0,
    "ex": "F2 is the 50 N hanging weight and F1 the 3 N balance reading; the difference, 47 N, is the pull that actually rubs.",
    "exAr": "الثقل المعلّق قوته 50 نيوتن وقراية الميزان 3 نيوتن، والفرق 47 نيوتن هو اللي بيحتك فعلاً."
   },
   {
    "q": "What is the theoretical specific heat capacity of the standard brass friction cylinder (CuZn)?",
    "qAr": "إيه السعة الحرارية النوعية النظرية لأسطوانة الاحتكاك النحاس الأصفر القياسية (CuZn)؟",
    "opts": [
     "0.385 J/(g·K) or 385 J/(kg·K)",
     "0.890 J/(g·K) or 890 J/(kg·K)",
     "4.184 J/(g·K) or 4184 J/(kg·K)",
     "1.000 J/(g·K) or 1000 J/(kg·K)"
    ],
    "optAr": [
     "0.385 جول لكل (جم·كلفن) أو 385 جول لكل (كجم·كلفن)",
     "0.890 جول لكل (جم·كلفن) أو 890 جول لكل (كجم·كلفن)",
     "4.184 جول لكل (جم·كلفن) أو 4184 جول لكل (كجم·كلفن)",
     "1.000 جول لكل (جم·كلفن) أو 1000 جول لكل (كجم·كلفن)"
    ],
    "a": 0,
    "ex": "Brass = 385 J/(kg·K) = 0.385 J/(g·K); 0.890 is aluminum and 4184 is water.",
    "exAr": "النحاس 385 جول/(كجم·كلفن) يعني 0.385 جول/(جم·كلفن). و0.890 دي ألومنيوم و4184 دي مية."
   },
   {
    "q": "Theoretically, how do work (W) and temperature rise (ΔT) change if crank rotations (n) are doubled under constant friction load?",
    "qAr": "نظريًا، الشغل (W) وارتفاع الحرارة (ΔT) بيتغيروا إزاي لو ضاعفنا عدد اللفات (n) بنفس حمل الاحتكاك؟",
    "opts": [
     "Both work done and temperature rise double proportionally",
     "Work increases 4-fold while temperature rise decreases",
     "Work remains constant and heat doubles",
     "Both work and heat are reduced by half"
    ],
    "optAr": [
     "الشغل وارتفاع الحرارة الاتنين يتضاعفوا",
     "الشغل يزيد أربع أضعاف وارتفاع الحرارة يقل",
     "الشغل يفضل ثابت والحرارة تتضاعف",
     "الشغل والحرارة الاتنين يقلوا للنص"
    ],
    "a": 0,
    "ex": "W = 2πrn(F2−F1) doubles with n, and ΔT = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>W</span><span style='padding:0 4px'>(c·m)</span></span>, so it doubles too: 50 → 100 turns gave 332 → 664 J.",
    "exAr": "الشغل بيتضاعف مع اللفات، والحرارة = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>الشغل</span><span style='padding:0 4px'>(c × الكتلة)</span></span> فبتتضاعف كمان: من 50 لـ 100 لفة طلع 332 ثم 664 جول."
   },
   {
    "q": "Which SI unit measures mechanical work (W) when radius r is in meters and force F is in Newtons?",
    "qAr": "أنهي وحدة دولية بتقيس الشغل الميكانيكي (W) لما نصف القطر بالمتر والقوة بالنيوتن؟",
    "opts": [
     "Joule (J = N·m)",
     "Calorie",
     "Watt",
     "Pascal"
    ],
    "optAr": [
     "الجول (1 جول = نيوتن·متر)",
     "الكالوري",
     "الوات",
     "الباسكال"
    ],
    "a": 0,
    "ex": "Work in SI is the joule, J = N·m; heat in this experiment is measured in the same joule.",
    "exAr": "الشغل في الوحدات الدولية بالجول، و1 جول = نيوتن·متر، والحرارة في التجربة بتتقاس بنفس الجول."
   },
   {
    "q": "What is the primary physical and geometric purpose of using a spherometer?",
    "qAr": "إيه الهدف الفيزيائي والهندسي الأساسي من استخدام السبيروميتر؟",
    "opts": [
     "Measure small vertical heights (sagitta h) to calculate the radius of curvature (R) of spherical surfaces",
     "Measure optical focal length directly without calculation",
     "Measure the refractive index of glass",
     "Determine the angular velocity of light waves"
    ],
    "optAr": [
     "قياس ارتفاعات رأسية صغيرة (السهم h) لحساب نصف قطر التقوس (R) للأسطح الكرية",
     "قياس البعد البؤري مباشرة بدون حساب",
     "قياس معامل انكسار الزجاج",
     "تحديد السرعة الزاوية لموجات الضوء"
    ],
    "a": 0,
    "ex": "The spherometer reads the small sagitta h, then R comes out of the geometry of the three legs.",
    "exAr": "السبيروميتر بيقيس السهم الصغير h، وبعدين R بيطلع من هندسة الرجلين التلاتة."
   },
   {
    "q": "Which geometric formula relates radius of curvature (R), leg spacing distance (a), and sagitta (h)?",
    "qAr": "أنهي قانون هندسي بيربط نصف قطر التقوس (R) والمسافة (a) والسهم (h)؟",
    "opts": [
     "R = (a² / 2h) + (h / 2)",
     "R = (a / 2h) + h²",
     "R = (2a² / h) − (h / 2)",
     "R = a² · h / 2"
    ],
    "optAr": [
     "R = (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>a²</span><span style='padding:0 4px'>2h</span></span>) + (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>h</span><span style='padding:0 4px'>2</span></span>)",
     "R = (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>a</span><span style='padding:0 4px'>2h</span></span>) + h²",
     "R = (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>2a²</span><span style='padding:0 4px'>h</span></span>) − (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>h</span><span style='padding:0 4px'>2</span></span>)",
     "R = a² × <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>h</span><span style='padding:0 4px'>2</span></span>"
    ],
    "a": 0,
    "ex": "From a·a = h(2R − h) you get R = a²/(2h) + h/2, where a is the centre-to-leg distance.",
    "exAr": "من a × a = h (2R − h) بيطلع R = a²/(2h) + h/2، وa هي المسافة من المركز للرجل."
   },
   {
    "q": "In the formula R = (a² / 2h) + (h / 2), what does parameter (a) represent geometrically?",
    "qAr": "في قانون R = (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>a²</span><span style='padding:0 4px'>2h</span></span>) + (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>h</span><span style='padding:0 4px'>2</span></span>)، المعامل (a) بيمثل إيه هندسيًا؟",
    "opts": [
     "Horizontal distance from the central probe to each of the three outer tripod feet",
     "Overall lens diameter measured with a ruler",
     "Edge thickness of the glass lens",
     "Radius of the dial gauge face"
    ],
    "optAr": [
     "المسافة الأفقية من المسمار المركزي لكل رجل من الرجلين التلاتة الخارجية",
     "قطر العدسة الكلي بالمسطرة",
     "سُمك حرف العدسة الزجاج",
     "نصف قطر وش المؤشر"
    ],
    "a": 0,
    "ex": "a is the base-circle radius, centre to one leg; the leg-to-leg side is a different length (l = a·√3).",
    "exAr": "الرمز a هو نصف قطر دايرة الرجلين: من المسمار المركزي لرجل واحدة، والمسافة بين رجلين حاجة تانية."
   },
   {
    "q": "What does parameter (h) represent for convex and concave surfaces, respectively?",
    "qAr": "المعامل (h) بيمثل إيه في السطح المحدب والمقعر على الترتيب؟",
    "opts": [
     "Convex sagitta height above the feet plane for convex, and depression depth below the feet plane for concave",
     "Focal length of the convex lens and of the concave lens",
     "Center glass thickness only for both lenses",
     "Height of the spherometer frame above the ground"
    ],
    "optAr": [
     "للمحدب: ارتفاع السهم فوق مستوى الرجلين، وللمقعر: عمق الانخفاض تحت مستوى الرجلين",
     "البعد البؤري للعدسة المحدبة والمقعرة",
     "سُمك الزجاج في النص للاتنين",
     "ارتفاع إطار السبيروميتر عن الأرض"
    ],
    "a": 0,
    "ex": "h is the sagitta: a rise above the feet plane on a convex surface, a dip below it on a concave one.",
    "exAr": "الرمز h هو السهم: ارتفاع فوق مستوى الرجلين في السطح المحدب، وانخفاض تحته في المقعر."
   },
   {
    "q": "Geometrically, where is the apex of a convex spherical lens located relative to the plane of the three tripod feet?",
    "qAr": "هندسيًا، قمة العدسة الكرية المحدبة فين بالنسبة لمستوى الرجلين التلاتة؟",
    "opts": [
     "Above the plane of the three outer feet (rises upward)",
     "Below the plane of the three outer feet (dips downward)",
     "Exactly coplanar with the three feet",
     "Horizontally shifted to the side"
    ],
    "optAr": [
     "فوق مستوى الرجلين التلاتة (طالعة لفوق)",
     "تحت مستوى الرجلين التلاتة (غاطسة لتحت)",
     "في نفس مستوى الرجلين بالظبط",
     "متزحلقة أفقيًا لجنب"
    ],
    "a": 0,
    "ex": "On a convex surface the middle of the lens rises above the feet plane, so the central screw goes up.",
    "exAr": "في السطح المحدب نص العدسة بيطلع فوق مستوى الرجلين، فالمسمار المركزي بيطلع لفوق."
   },
   {
    "q": "Geometrically, where is the center of a concave spherical lens located relative to the plane of the three tripod feet?",
    "qAr": "هندسيًا، مركز العدسة الكرية المقعرة فين بالنسبة لمستوى الرجلين التلاتة؟",
    "opts": [
     "Below the plane of the three outer feet (dips downward)",
     "Above the plane of the three outer feet",
     "Exactly coplanar with the three feet",
     "Shifted toward one tripod leg"
    ],
    "optAr": [
     "تحت مستوى الرجلين التلاتة (غاطس لتحت)",
     "فوق مستوى الرجلين التلاتة",
     "في نفس مستوى الرجلين بالظبط",
     "متزحلق ناحية رجل واحدة"
    ],
    "a": 0,
    "ex": "On a concave surface the middle dips below the feet plane; the screw goes down and h is read as a depth.",
    "exAr": "في السطح المقعر النص بيغوص تحت مستوى الرجلين، فالمسمار بينزل وh بتتقري كعمق."
   },
   {
    "q": "If one full revolution of the dial gauge pointer equals 1 mm and the circular scale has 100 divisions, what is the theoretical reading resolution?",
    "qAr": "لو اللفة الكاملة للمؤشر بتساوي 1 مم والقرص مقسوم 100 قسمة، أقل قراية نظرية كام؟",
    "opts": [
     "0.01 mm",
     "0.1 mm",
     "0.001 mm",
     "1.0 mm"
    ],
    "optAr": [
     "0.01 مم",
     "0.1 مم",
     "0.001 مم",
     "1.0 مم"
    ],
    "a": 0,
    "ex": "Least count = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>pitch</span><span style='padding:0 4px'>number</span></span> of divisions = 1 <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>mm</span><span style='padding:0 4px'>100</span></span> = 0.01 mm.",
    "exAr": "أقل قراية = خطوة <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>السلك</span><span style='padding:0 4px'>عدد</span></span> الأقسام = 1 <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>مم</span><span style='padding:0 4px'>100</span></span> = 0.01 مم."
   },
   {
    "q": "For a fixed leg distance (a), how does increasing surface curvature (larger height or depth h) affect the curvature radius (R)?",
    "qAr": "لو المسافة بين الرجلين (a) ثابتة، زيادة تقوس السطح (h أكبر) بتأثر على نصف قطر التقوس (R) إزاي؟",
    "opts": [
     "Curvature radius R decreases (steeper curve belongs to a smaller sphere)",
     "Curvature radius R increases to infinity",
     "Curvature radius remains unchanged",
     "Curvature radius becomes negative"
    ],
    "optAr": [
     "نصف قطر التقوس R يقل (الانحناء الأشد بيبقى لدايرة أصغر)",
     "R يزيد لمالانهاية",
     "R يفضل ثابت",
     "R يبقى سالب"
    ],
    "a": 0,
    "ex": "R = a²/(2h) + h/2: with a fixed, a bigger h makes the first term smaller, so R gets smaller.",
    "exAr": "من قانون R = a²/(2h) + h/2: لو a ثابتة، زيادة h بتصغّر الحد الأول، فـ R يقل."
   }
  ]
 },
 "physics-q2": {
  "titleAr": "Circuit Sheet 4 — أسئلة الفيزياء",
  "detail": "اختبار تفاعلي على أسئلة Circuit Sheet 4 (١٤ سؤال اختيار من متعدد) — تصحيح فوري ودرجة.",
  "quiz": [
   {
    "q": "Five resistors form a bridge between terminals A and B, and one central resistor joins the upper and lower nodes. Find the equivalent resistance Req between A and B.",
    "qAr": "خمس مقاومات متوصلة على شكل قنطرة بين الطرفين A و B، ومقاومة في النص بتوصل النقطة العلوية بالنقطة السفلية. احسب المقاومة المكافئة بين A و B.",
    "opts": [
     "4.0 Ω",
     "6.0 Ω",
     "9.0 Ω",
     "12.0 Ω"
    ],
    "optAr": [
     "4.0 أوم",
     "6.0 أوم",
     "9.0 أوم",
     "12.0 أوم"
    ],
    "a": 1,
    "ex": "A balanced bridge lets you delete the middle resistor: the two sides then reduce to one parallel pair.",
    "exAr": "القنطرة المتزنة بتخليك تشيل المقاومة اللي في النص، وبعدها الجانبين بيبقوا توازي بسيط."
   },
   {
    "q": "The circuit has an ideal switch K in a parallel branch. Find Req between A and B when K is open and when K is closed.",
    "qAr": "الدائرة فيها مفتاح K مثالي في فرع موازي. احسب المقاومة المكافئة بين A و B والمفتاح مفتوح، وكمان لما يكون مقفول.",
    "opts": [
     "Open 13 Ω | Closed 11 Ω",
     "Open 10 Ω | Closed 8 Ω",
     "Open 15 Ω | Closed 12 Ω",
     "Open 12 Ω | Closed 9 Ω"
    ],
    "optAr": [
     "مفتوح 13 | مقفول 11",
     "مفتوح 10 | مقفول 8",
     "مفتوح 15 | مقفول 12",
     "مفتوح 12 | مقفول 9"
    ],
    "a": 0,
    "ex": "The switch only decides whether the lower branch conducts; everything else stays the same.",
    "exAr": "المفتاح بيحدد بس إذا كان الفرع السفلي بيوصل ولا لأ، والباقي زي ما هو."
   },
   {
    "q": "Three parallel branches sit between an input lead resistor and an output exit resistor. Find the total equivalent resistance between A and B.",
    "qAr": "تلات فروع متوازية بين مقاومة دخل ومقاومة خرج. احسب المقاومة المكافئة الكلية بين A و B.",
    "opts": [
     "10.0 Ω",
     "12.0 Ω",
     "14.0 Ω",
     "18.0 Ω"
    ],
    "optAr": [
     "10.0 أوم",
     "12.0 أوم",
     "14.0 أوم",
     "18.0 أوم"
    ],
    "a": 2,
    "ex": "Parallel first, then add what is in series: the order keeps the arithmetic clean.",
    "exAr": "التوازي الأول وبعدين نجمع المتوالي: الترتيب ده بيخلي الحساب بسيط."
   },
   {
    "q": "A two-stage ladder network has series top rails and parallel shunt cross-arms. Find the equivalent resistance Req between A and B.",
    "qAr": "شبكة سلم من مرحلتين: مقاومات متوالية في الخط العلوي وفروع متوازية نازلة. احسب المقاومة المكافئة بين A و B.",
    "opts": [
     "12.0 Ω",
     "15.0 Ω",
     "18.0 Ω",
     "24.0 Ω"
    ],
    "optAr": [
     "12.0 أوم",
     "15.0 أوم",
     "18.0 أوم",
     "24.0 أوم"
    ],
    "a": 2,
    "ex": "In a ladder you fold from the shunts inward: shunts add, then go parallel with the rail above them.",
    "exAr": "في السلم بتبدأ من الفروع النازلة: بتجمعهم وبعدين تحسبهم توازي مع الخط اللي فوقهم."
   },
   {
    "q": "Three series resistors sit between A and B, and an ideal wire of zero resistance is placed across R2. Find the effective resistance.",
    "qAr": "تلات مقاومات متوالية بين A و B، وفي سلك مثالي مقاومته صفر متوصل على R2. احسب المقاومة الفعالة.",
    "opts": [
     "6.0 Ω",
     "12.0 Ω",
     "18.0 Ω",
     "24.0 Ω"
    ],
    "optAr": [
     "6.0 أوم",
     "12.0 أوم",
     "18.0 أوم",
     "24.0 أوم"
    ],
    "a": 1,
    "ex": "A zero-resistance path always wins: current takes the wire and the resistor beside it carries nothing.",
    "exAr": "مسار مقاومته صفر بيكسب دايمًا: التيار بيمشي في السلك والمقاومة اللي جنبه مبيعديش فيها حاجة."
   },
   {
    "q": "A symmetric bridge has four identical 10 Ω outer resistors and a 5 Ω central bridge resistor. Find the equivalent resistance between A and B.",
    "qAr": "قنطرة متماثلة فيها أربع مقاومات 10 أوم زي بعض، ومقاومة وسطى 5 أوم. احسب المقاومة المكافئة بين A و B.",
    "opts": [
     "5.0 Ω",
     "10.0 Ω",
     "15.0 Ω",
     "20.0 Ω"
    ],
    "optAr": [
     "5.0 أوم",
     "10.0 أوم",
     "15.0 أوم",
     "20.0 أوم"
    ],
    "a": 1,
    "ex": "Equal arms mean equal potential at the two middle nodes, so nothing flows through the bridge.",
    "exAr": "الأذرع المتساوية معناها الجهد في النقطتين الوسطانيين متساوي، فمفيش حاجة بتعدي في القنطرة."
   },
   {
    "q": "Five inductors of negligible resistance form a Wheatstone bridge between A and B. Find the total equivalent self-inductance Leq.",
    "qAr": "خمس ملفات مقاومتها مهملة متوصلة على شكل قنطرة ويتستون بين A و B. احسب المحاثة الذاتية المكافئة Leq.",
    "opts": [
     "4.5 mH",
     "6.0 mH",
     "8.0 mH",
     "12.0 mH"
    ],
    "optAr": [
     "4.5 mH",
     "6.0 mH",
     "8.0 mH",
     "12.0 mH"
    ],
    "a": 1,
    "ex": "Inductors follow the same bridge rule as resistors: the balance test uses the same ratios.",
    "exAr": "الملفات بتتبع نفس قاعدة القنطرة بتاعة المقاومات: اختبار الاتزان بنفس النسب."
   },
   {
    "q": "Three identical induction coils are in parallel, and that group is in series with a fourth inductor. Find the total Leq.",
    "qAr": "تلات ملفات حث متطابقة متوازية، والمجموعة دي متوالية مع ملف رابع. احسب المحاثة الكلية Leq.",
    "opts": [
     "20.0 mH",
     "25.33 mH",
     "32.0 mH",
     "52.0 mH"
    ],
    "optAr": [
     "20.0 mH",
     "25.33 mH",
     "32.0 mH",
     "52.0 mH"
    ],
    "a": 1,
    "ex": "Equal inductors in parallel divide by their number, exactly like equal resistors.",
    "exAr": "الملفات المتساوية في التوازي بتتقسم على عددها، زي المقاومات المتساوية بالظبط."
   },
   {
    "q": "L1 is in series with a parallel pair of L2 and an unknown Lx, and the total measured inductance is 22 mH. Find Lx.",
    "qAr": "L1 متوالي مع توازي بين L2 وملف مجهول Lx، والمحاثة الكلية المقاسة 22 mH. احسب Lx.",
    "opts": [
     "15.0 mH",
     "20.0 mH",
     "25.0 mH",
     "35.0 mH"
    ],
    "optAr": [
     "15.0 mH",
     "20.0 mH",
     "25.0 mH",
     "35.0 mH"
    ],
    "a": 1,
    "ex": "Work backwards: subtract what you know in series, then solve the parallel formula for the unknown.",
    "exAr": "امشي بالعكس: اطرح المتوالي اللي انت عارفه، وبعدين حل معادلة التوازي للمجهول."
   },
   {
    "q": "A switch K sits in series with coil L3 inside a parallel section, between series coils L1 and L4. Find Leq with K open and with K closed.",
    "qAr": "المفتاح K متوالي مع الملف L3 جوه جزء متوازي، بين الملفين L1 و L4 المتواليين. احسب Leq والمفتاح مفتوح ومقفول.",
    "opts": [
     "Open 0.8 H | Closed 0.4 H",
     "Open 0.6 H | Closed 0.3 H",
     "Open 1.0 H | Closed 0.5 H",
     "Open 0.7 H | Closed 0.35 H"
    ],
    "optAr": [
     "مفتوح 0.8 | مقفول 0.4",
     "مفتوح 0.6 | مقفول 0.3",
     "مفتوح 1.0 | مقفول 0.5",
     "مفتوح 0.7 | مقفول 0.35"
    ],
    "a": 0,
    "ex": "Same switch logic as the resistor case: open kills the branch, closed makes it a parallel pair.",
    "exAr": "نفس منطق المفتاح في المقاومات: مفتوح بيقطع الفرع، ومقفول بيخليه توازي."
   },
   {
    "q": "An inductive ladder has series top inductors L1, L2, L5 and parallel cross-inductors L3, L4. Find the total Leq.",
    "qAr": "سلم حثي فيه ملفات متوالية في الأعلى L1 و L2 و L5 وملفات نازلة L3 و L4. احسب Leq الكلية.",
    "opts": [
     "28.50 mH",
     "34.20 mH",
     "39.29 mH",
     "45.00 mH"
    ],
    "optAr": [
     "28.50 mH",
     "34.20 mH",
     "39.29 mH",
     "45.00 mH"
    ],
    "a": 2,
    "ex": "Ladder first folds the shunts, then adds the rails. Do not add a rail before its shunt is folded.",
    "exAr": "السلم بيطبق الفروع النازلة الأول وبعدين يجمع الخطوط. متجمعش خط قبل ما تحسب الفرع اللي تحته."
   },
   {
    "q": "Four capacitors are in a mixed series-parallel arrangement between A and B. Find the total equivalent capacitance Ceq.",
    "qAr": "أربع مكثفات موصلة توالي وتوازي مع بعض بين A و B. احسب السعة المكافئة الكلية Ceq.",
    "opts": [
     "15.0 μF",
     "20.0 μF",
     "25.0 μF",
     "40.0 μF"
    ],
    "optAr": [
     "15.0 μF",
     "20.0 μF",
     "25.0 μF",
     "40.0 μF"
    ],
    "a": 1,
    "ex": "Capacitors are the mirror of resistors: series uses the product over sum, parallel just adds.",
    "exAr": "المكثفات عكس المقاومات: التوالي حاصل الضرب على المجموع، والتوازي جمع على طول."
   },
   {
    "q": "Five capacitors form a bridge between A and B, with C5 bridging the upper and lower middle nodes. Find the total Ceq.",
    "qAr": "خمس مكثفات على شكل قنطرة بين A و B، والمكثف C5 بيوصل النقطة العلوية بالسفلية في النص. احسب Ceq الكلية.",
    "opts": [
     "4.0 μF",
     "6.0 μF",
     "8.0 μF",
     "12.0 μF"
    ],
    "optAr": [
     "4.0 μF",
     "6.0 μF",
     "8.0 μF",
     "12.0 μF"
    ],
    "a": 2,
    "ex": "The same balance ratios work for capacitors, so the bridge capacitor can be removed.",
    "exAr": "نفس نسب الاتزان بتنفع للمكثفات، فمكثف القنطرة بيتشال."
   },
   {
    "q": "A two-stage capacitive ladder has top rail capacitors C1, C2, C5 and shunt capacitors C3, C4. Find the total Ceq between A and B.",
    "qAr": "سلم مكثفات من مرحلتين: مكثفات في الخط العلوي C1 و C2 و C5، وفروع نازلة C3 و C4. احسب Ceq الكلية بين A و B.",
    "opts": [
     "1.85 μF",
     "2.44 μF",
     "3.20 μF",
     "4.10 μF"
    ],
    "optAr": [
     "1.85 μF",
     "2.44 μF",
     "3.20 μF",
     "4.10 μF"
    ],
    "a": 1,
    "ex": "Capacitor ladder: shunts add in series with each other, then sit parallel to the rail above them.",
    "exAr": "سلم المكثفات: الفروع النازلة بتتجمع توالي مع بعضها، وبعدين تبقى توازي مع الخط اللي فوقها."
   }
  ]
 },
 "physics-q3": {
  "titleAr": "Brass Atelier — أسئلة الفيزياء",
  "detail": "اختبار تفاعلي على أسئلة Brass Atelier (٢٥ سؤال اختيار من متعدد) — تصحيح فوري ودرجة.",
  "quiz": [
   {
    "q": "When a hot metal body is immersed in cold water inside an insulated calorimeter, what is the fundamental theoretical condition for thermal equilibrium?",
    "qAr": "لما جسم معدن سخن يتغطس في مية باردة جوه مسعر معزول، إيه الشرط النظري الأساسي للاتزان الحراري؟",
    "opts": [
     "Both materials reach a common final mixture temperature (T<sub>mixture</sub>) where Heat Released = Heat Absorbed",
     "Heat released equals the mechanical work done on the container",
     "Water temperature drops until it reaches freezing point",
     "Thermal energy is completely converted into chemical potential energy"
    ],
    "optAr": [
     "الاتنين يوصلوا لدرجة حرارة نهائية واحدة (حرارة الخليط) والحرارة المنطلقة = الحرارة الممتصة",
     "الحرارة المنطلقة تساوي الشغل الميكانيكي المبذول على الوعاء",
     "حرارة المية تنزل لحد ما توصل نقطة التجمد",
     "الطاقة الحرارية تتحول بالكامل لطاقة كيميائية كامنة"
    ],
    "a": 0,
    "ex": "Heat flows from the hotter metal to the colder water until both share one mixture temperature, and heat released = heat absorbed.",
    "exAr": "الحرارة بتمشي من المعدن الأسخن للمية الأبرد لحد حرارة خليط واحدة، واللي المعدن بيدّيه = اللي المية بتاخده."
   },
   {
    "q": "Assuming zero heat loss to the environment or calorimeter body, which mathematical expression represents thermal equilibrium?",
    "qAr": "بافتراض مفيش حرارة بتضيع للمحيط ولا لجسم المسعر، أنهي تعبير رياضي يمثل الاتزان الحراري؟",
    "opts": [
     "m<sub>metal</sub> × c<sub>metal</sub> × (T<sub>metal</sub> − T<sub>mixture</sub>) = m<sub>water</sub> × c<sub>water</sub> × (T<sub>mixture</sub> − T<sub>water</sub>)",
     "m<sub>metal</sub> × c<sub>metal</sub> × T<sub>metal</sub> = m<sub>water</sub> × c<sub>water</sub> × T<sub>water</sub>",
     "c<sub>metal</sub> × (T<sub>metal</sub> − T<sub>water</sub>) = c<sub>water</sub> × (T<sub>mixture</sub> − T<sub>metal</sub>)",
     "m<sub>metal</sub> × m<sub>water</sub> = c<sub>metal</sub> × c<sub>water</sub> × T<sub>mixture</sub>"
    ],
    "optAr": [
     "حرارة المعدن = حرارة المية: كتلة × c × فرق الحرارة في كل ناحية",
     "كتلة المعدن × c × حرارته = كتلة المية × c × حرارتها",
     "c المعدن × (حرارة المعدن − حرارة المية) = c المية × (حرارة الخليط − حرارة المعدن)",
     "كتلة المعدن × كتلة المية = c المعدن × c المية × حرارة الخليط"
    ],
    "a": 0,
    "ex": "Metal side is m·c·(T<sub>metal</sub> − T<sub>mix</sub>) and water side is m·c·(T<sub>mix</sub> − T<sub>water</sub>): give equals take.",
    "exAr": "ناحية المعدن: كتلة × c × (حرارة المعدن − حرارة الخليط)، وناحية المية: كتلة × c × (حرارة الخليط − حرارة المية)."
   },
   {
    "q": "Which derived formula correctly calculates the specific heat capacity of the metal (c<sub>metal</sub>)?",
    "qAr": "أنهي قانون مشتق بيحسب السعة الحرارية النوعية للمعدن (c<sub>metal</sub>) صح؟",
    "opts": [
     "c<sub>metal</sub> = c<sub>water</sub> × (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>m<sub>water</sub></span><span style='padding:0 4px'>m<sub>metal</sub></span></span>) × [(T<sub>mixture</sub> − T<sub>water</sub>) / (T<sub>metal</sub> − T<sub>mixture</sub>)]",
     "c<sub>metal</sub> = c<sub>water</sub> × (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>m<sub>metal</sub></span><span style='padding:0 4px'>m<sub>water</sub></span></span>) × [(T<sub>metal</sub> − T<sub>water</sub>) / T<sub>mixture</sub>]",
     "c<sub>metal</sub> = (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>m<sub>water</sub></span><span style='padding:0 4px'>m<sub>metal</sub></span></span>) × (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>T<sub>mixture</sub></span><span style='padding:0 4px'>T<sub>water</sub></span></span>)",
     "c<sub>metal</sub> = c<sub>water</sub> × (T<sub>metal</sub> − T<sub>water</sub>) / (T<sub>mixture</sub> − T<sub>water</sub>)"
    ],
    "optAr": [
     "c المعدن = c المية × (كتلة <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>المية</span><span style='padding:0 4px'>كتلة</span></span> المعدن) × (ارتفاع حرارة <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>المية</span><span style='padding:0 4px'>انخفاض</span></span> حرارة المعدن)",
     "c المعدن = c المية × (كتلة <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>المعدن</span><span style='padding:0 4px'>كتلة</span></span> المية) × <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>(حرارة المعدن − حرارة المية)</span><span style='padding:0 4px'>حرارة</span></span> الخليط",
     "c المعدن = (كتلة <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>المية</span><span style='padding:0 4px'>كتلة</span></span> المعدن) × (حرارة <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>الخليط</span><span style='padding:0 4px'>حرارة</span></span> المية)",
     "c المعدن = c المية × <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>(حرارة المعدن − حرارة المية)</span><span style='padding:0 4px'>(حرارة الخليط − حرارة المية)</span></span>"
    ],
    "a": 0,
    "ex": "Divide the heat balance by m<sub>metal</sub> × (T<sub>metal</sub> − T<sub>mix</sub>): the metal's own c is alone on the left.",
    "exAr": "اقسم معادلة الاتزان على كتلة المعدن × انخفاض حرارته، تفضل c المعدن لوحدها في ناحية."
   },
   {
    "q": "How is specific heat capacity defined, and what is its standard unit?",
    "qAr": "إزاي بتتعرف السعة الحرارية النوعية، وإيه وحدتها القياسية؟",
    "opts": [
     "Heat energy required to raise the temperature of 1 unit mass of a substance by 1 °C, measured in J/(g·°C) or J/(kg·K)",
     "Temperature at which a solid melts, measured in Kelvin (K)",
     "Mechanical work produced by thermal expansion, measured in Newtons (N)",
     "Rate of thermal conduction per unit area, measured in Watts (W)"
    ],
    "optAr": [
     "الحرارة اللازمة لرفع حرارة وحدة كتلة من المادة درجة واحدة، وتقاس بـ J/(g·°C) أو J/(kg·K)",
     "درجة الحرارة اللي ينصهر عندها الجسم الصلب، وتقاس بالكلفن",
     "الشغل الميكانيكي الناتج عن التمدد الحراري، ويقاس بالنيوتن",
     "معدل التوصيل الحراري لكل وحدة مساحة، ويقاس بالوات"
    ],
    "a": 0,
    "ex": "Heat needed to change 1 g by 1 °C: that is the deck's flashcard, in J/(g·°C) or J/(kg·K).",
    "exAr": "الحرارة اللازمة لتغيير حرارة 1 جم درجة واحدة، ووحدتها J/(g·°C) أو J/(kg·K)."
   },
   {
    "q": "What is the standard theoretical specific heat capacity of liquid water (c<sub>water</sub>)?",
    "qAr": "إيه القيمة النظرية القياسية للسعة الحرارية النوعية للمية (c<sub>water</sub>)؟",
    "opts": [
     "4.2 J/(g·°C)",
     "1.0 J/(g·°C)",
     "0.385 J/(g·°C)",
     "9.81 J/(g·°C)"
    ],
    "optAr": [
     "4.2 جول لكل (جم·°C)",
     "1.0 جول لكل (جم·°C)",
     "0.385 جول لكل (جم·°C)",
     "9.81 جول لكل (جم·°C)"
    ],
    "a": 0,
    "ex": "c<sub>water</sub> = 4.2 J/(g·°C) = 4184 J/(kg·K); 0.385 is brass and 9.81 is g.",
    "exAr": "السعة الحرارية للمية = 4.2 جول/(جم·°C) يعني 4184 جول/(كجم·كلفن). و0.385 دي بتاعة النحاس و9.81 دي عجلة الجاذبية."
   },
   {
    "q": "When equal masses of Aluminum, Iron, and Brass are heated to the same high temperature, which metal has the highest theoretical specific heat capacity?",
    "qAr": "لما كتل متساوية من الألومنيوم والحديد والنحاس الأصفر تتسخن لنفس الحرارة العالية، أنهي معدن ليه أعلى سعة حرارية نوعية؟",
    "opts": [
     "Aluminum (Al)",
     "Iron (Fe)",
     "Brass (Cu-Zn)",
     "All three metals have identical specific heat capacities"
    ],
    "optAr": [
     "الألومنيوم",
     "الحديد",
     "النحاس الأصفر",
     "التلاتة ليهم نفس السعة الحرارية بالظبط"
    ],
    "a": 0,
    "ex": "Aluminum 0.89–0.90 is the highest, iron 0.45–0.46 in the middle, brass 0.38–0.39 the lowest.",
    "exAr": "الألومنيوم 0.89–0.90 الأعلى، الحديد 0.45–0.46 في النص، والنحاس الأصفر 0.38–0.39 الأقل."
   },
   {
    "q": "What is the theoretical relationship between a metal's specific heat capacity and the resulting temperature rise in water (T<sub>mixture</sub> − T<sub>water</sub>)?",
    "qAr": "إيه العلاقة النظرية بين السعة الحرارية للمعدن وارتفاع حرارة المية الناتج (حرارة الخليط − حرارة المية)؟",
    "opts": [
     "Directly proportional; higher heat capacity metal stores more energy and causes a larger water temperature rise",
     "Inversely proportional; higher heat capacity metal causes a smaller temperature rise",
     "No relationship exists between specific heat capacity and water temperature rise",
     "Temperature rise depends strictly on the color of the metal block"
    ],
    "optAr": [
     "طردية؛ المعدن اللي سعته الحرارية أعلى بيشيل طاقة أكتر فبيرفع حرارة المية أكتر",
     "عكسية؛ المعدن اللي سعته الحرارية أعلى بيسبب ارتفاع أقل في حرارة المية",
     "مفيش أي علاقة بين السعة الحرارية وارتفاع حرارة المية",
     "الارتفاع بيعتمد على لون القطعة المعدن بس"
    ],
    "a": 0,
    "ex": "Higher c gives more heat out for the same temperature fall, so the water rises more: aluminum gives the biggest rise, brass the smallest.",
    "exAr": "المعدن اللي سعته الحرارية أعلى بيطلّع حرارة أكتر لنفس انخفاض الحرارة، فالمية ترتفع أكتر: الألومنيوم أكبر ارتفاع والنحاس الأصفر أقل ارتفاع."
   },
   {
    "q": "What is the correct descending order of the three metals by theoretical specific heat capacity?",
    "qAr": "إيه الترتيب التنازلي الصح للتلات معادن حسب السعة الحرارية النوعية النظرية؟",
    "opts": [
     "Aluminum (0.90) > Iron (0.45) > Brass (0.38)",
     "Brass > Iron > Aluminum",
     "Iron > Aluminum > Brass",
     "Aluminum > Brass > Iron"
    ],
    "optAr": [
     "ألومنيوم (0.90) ثم حديد (0.45) ثم نحاس أصفر (0.38)",
     "نحاس أصفر ثم حديد ثم ألومنيوم",
     "حديد ثم ألومنيوم ثم نحاس أصفر",
     "ألومنيوم ثم نحاس أصفر ثم حديد"
    ],
    "a": 0,
    "ex": "0.90 aluminum, 0.45 iron, 0.38 brass: the same order as the biggest to smallest water rise.",
    "exAr": "0.90 ألومنيوم، 0.45 حديد، 0.38 نحاس أصفر: نفس ترتيب ارتفاع حرارة المية من الأكبر للأصغر."
   },
   {
    "q": "If water mass (m<sub>water</sub>) inside the calorimeter is doubled while keeping metal mass and initial temperatures constant, the water temperature rise (T<sub>mixture</sub> − T<sub>water</sub>) will:",
    "qAr": "لو ضاعفنا كتلة المية في المسعر مع تثبيت كتلة المعدن ودرجات الحرارة الأولية، ارتفاع حرارة المية هيبقى:",
    "opts": [
     "Decrease to approximately half its original value",
     "Double in magnitude",
     "Remain unchanged",
     "Increase by a factor of four"
    ],
    "optAr": [
     "يقل لحوالي نص قيمته الأصلية",
     "يتضاعف",
     "يفضل زي ما هو",
     "يزيد أربع مرات"
    ],
    "a": 0,
    "ex": "The same heat now warms twice the water, so the rise halves (heat absorbed = m<sub>water</sub> × c<sub>water</sub> × rise).",
    "exAr": "نفس الحرارة بتسخّن ضعف كمية المية، فالارتفاع يبقى النص، لأن الممتص = كتلة المية × c × الارتفاع."
   },
   {
    "q": "What fundamental physical principle underlies the mechanical equivalent of heat experiment?",
    "qAr": "إيه المبدأ الفيزيائي الأساسي اللي قايمة عليه تجربة المكافئ الميكانيكي للحرارة؟",
    "opts": [
     "Complete conversion of mechanical work (W) done against friction into thermal energy (Q)",
     "Direct conversion of thermal energy into electrical energy",
     "Generation of mechanical work from thermal contraction",
     "Conversion of gravitational potential energy into light energy"
    ],
    "optAr": [
     "التحول الكامل للشغل الميكانيكي (W) المبذول ضد الاحتكاك لطاقة حرارية (Q)",
     "تحول مباشر للطاقة الحرارية لكهربية",
     "إنتاج شغل ميكانيكي من الانكماش الحراري",
     "تحول طاقة الوضع الجاذبية لطاقة ضوئية"
    ],
    "a": 0,
    "ex": "Friction between the band and the rotating cylinder turns the work at the crank into heat: work in = heat out.",
    "exAr": "الاحتكاك بين الشريط والأسطوانة اللي بتلف بيحوّل الشغل اللي دخل بالذراع لحرارة: الشغل الداخل = الحرارة الخارجة."
   },
   {
    "q": "Which mathematical equation defines mechanical work (W) done during rotating cylinder friction?",
    "qAr": "أنهي معادلة بتعرّف الشغل الميكانيكي (W) في احتكاك الأسطوانة اللي بتلف؟",
    "opts": [
     "W = 2 · π · r · n · (F2 − F1)",
     "W = m · g · h · n",
     "W = ½ · m · v²",
     "W = 2 · π · r · (F2 + F1) / n"
    ],
    "optAr": [
     "الشغل = 2 باي × نصف القطر × عدد اللفات × فرق القوتين",
     "الشغل = الكتلة × الجاذبية × الارتفاع × اللفات",
     "الشغل = نص الكتلة × مربع السرعة",
     "الشغل = 2 باي × نصف القطر × مجموع <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>القوتين</span><span style='padding:0 4px'>اللفات</span></span>"
    ],
    "a": 0,
    "ex": "One turn sweeps the rim path 2πr; multiply by n turns and by the net force F2 − F1.",
    "exAr": "اللفة الواحدة بتقطع محيط الأسطوانة 2πr، اضربها في عدد اللفات وفي القوة الصافية F2 − F1."
   },
   {
    "q": "How is the thermal energy generated (Q) in the friction cylinder calculated?",
    "qAr": "إزاي بتتحسب الطاقة الحرارية المتولدة (Q) في أسطوانة الاحتكاك؟",
    "opts": [
     "Q = c · m · (T2 − T1)",
     "Q = m · g · (T2 − T1)",
     "Q = W × r × n",
     "Q = c · r · (F2 − F1)"
    ],
    "optAr": [
     "الحرارة = c × الكتلة × (الحرارة النهائية − الحرارة الأولية)",
     "الحرارة = الكتلة × الجاذبية × فرق الحرارة",
     "الحرارة = الشغل × نصف القطر × اللفات",
     "الحرارة = c × نصف القطر × فرق القوتين"
    ],
    "a": 0,
    "ex": "Heat = c · m · (T2 − T1), with m in kg and c in J/(kg·K); brass uses 385.",
    "exAr": "الحرارة = c × m × (T2 − T1)، والكتلة بالكجم وc بالجول/(كجم·كلفن)، وللنحاس 385."
   },
   {
    "q": "In SI units where both work and heat are measured in Joules (1 J = 1 N·m), what is the theoretical mechanical equivalent of heat ratio (W/Q)?",
    "qAr": "في الوحدات الدولية اللي الشغل والحرارة الاتنين بيتقاسوا فيها بالجول (1 جول = 1 نيوتن·متر)، النسبة النظرية (W/Q) تساوي كام؟",
    "opts": [
     "Exactly 1.00",
     "4.184",
     "0.24",
     "9.81"
    ],
    "optAr": [
     "1.00 بالظبط",
     "4.184",
     "0.24",
     "9.81"
    ],
    "a": 0,
    "ex": "Both sides are joules, so the ratio is exactly 1.00; the deck's four runs all gave 1.00.",
    "exAr": "الناحيتين بالجول، فالنسبة = 1.00 بالظبط، ولفات العرض الأربعة طلعت 1.00 كلها."
   },
   {
    "q": "In the work formula W = 2·π·r·n·(F2 − F1), what does the term (F2 − F1) represent?",
    "qAr": "في قانون الشغل W = 2·π·r·n·(F2 − F1)، الحد (F2 − F1) بيمثل إيه؟",
    "opts": [
     "Net tangential friction force acting on the rotating cylinder",
     "Total normal force on the axis",
     "Gravitational force of the hanging weight alone",
     "Change in tension due to thermal expansion"
    ],
    "optAr": [
     "قوة الاحتكاك المماسية الصافية المؤثرة على الأسطوانة اللي بتلف",
     "القوة العمودية الكلية على المحور",
     "قوة الثقل المعلّق لوحده",
     "تغيّر الشد بسبب التمدد الحراري"
    ],
    "a": 0,
    "ex": "F2 is the 50 N hanging weight and F1 the 3 N balance reading; the difference, 47 N, is the pull that actually rubs.",
    "exAr": "الثقل المعلّق قوته 50 نيوتن وقراية الميزان 3 نيوتن، والفرق 47 نيوتن هو اللي بيحتك فعلاً."
   },
   {
    "q": "What is the theoretical specific heat capacity of the standard brass friction cylinder (CuZn)?",
    "qAr": "إيه السعة الحرارية النوعية النظرية لأسطوانة الاحتكاك النحاس الأصفر القياسية (CuZn)؟",
    "opts": [
     "0.385 J/(g·K) or 385 J/(kg·K)",
     "0.890 J/(g·K) or 890 J/(kg·K)",
     "4.184 J/(g·K) or 4184 J/(kg·K)",
     "1.000 J/(g·K) or 1000 J/(kg·K)"
    ],
    "optAr": [
     "0.385 جول لكل (جم·كلفن) أو 385 جول لكل (كجم·كلفن)",
     "0.890 جول لكل (جم·كلفن) أو 890 جول لكل (كجم·كلفن)",
     "4.184 جول لكل (جم·كلفن) أو 4184 جول لكل (كجم·كلفن)",
     "1.000 جول لكل (جم·كلفن) أو 1000 جول لكل (كجم·كلفن)"
    ],
    "a": 0,
    "ex": "Brass = 385 J/(kg·K) = 0.385 J/(g·K); 0.890 is aluminum and 4184 is water.",
    "exAr": "النحاس 385 جول/(كجم·كلفن) يعني 0.385 جول/(جم·كلفن). و0.890 دي ألومنيوم و4184 دي مية."
   },
   {
    "q": "Theoretically, how do work (W) and temperature rise (ΔT) change if crank rotations (n) are doubled under constant friction load?",
    "qAr": "نظريًا، الشغل (W) وارتفاع الحرارة (ΔT) بيتغيروا إزاي لو ضاعفنا عدد اللفات (n) بنفس حمل الاحتكاك؟",
    "opts": [
     "Both work done and temperature rise double proportionally",
     "Work increases 4-fold while temperature rise decreases",
     "Work remains constant and heat doubles",
     "Both work and heat are reduced by half"
    ],
    "optAr": [
     "الشغل وارتفاع الحرارة الاتنين يتضاعفوا",
     "الشغل يزيد أربع أضعاف وارتفاع الحرارة يقل",
     "الشغل يفضل ثابت والحرارة تتضاعف",
     "الشغل والحرارة الاتنين يقلوا للنص"
    ],
    "a": 0,
    "ex": "W = 2πrn(F2−F1) doubles with n, and ΔT = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>W</span><span style='padding:0 4px'>(c·m)</span></span>, so it doubles too: 50 → 100 turns gave 332 → 664 J.",
    "exAr": "الشغل بيتضاعف مع اللفات، والحرارة = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>الشغل</span><span style='padding:0 4px'>(c × الكتلة)</span></span> فبتتضاعف كمان: من 50 لـ 100 لفة طلع 332 ثم 664 جول."
   },
   {
    "q": "Which SI unit measures mechanical work (W) when radius r is in meters and force F is in Newtons?",
    "qAr": "أنهي وحدة دولية بتقيس الشغل الميكانيكي (W) لما نصف القطر بالمتر والقوة بالنيوتن؟",
    "opts": [
     "Joule (J = N·m)",
     "Calorie",
     "Watt",
     "Pascal"
    ],
    "optAr": [
     "الجول (1 جول = نيوتن·متر)",
     "الكالوري",
     "الوات",
     "الباسكال"
    ],
    "a": 0,
    "ex": "Work in SI is the joule, J = N·m; heat in this experiment is measured in the same joule.",
    "exAr": "الشغل في الوحدات الدولية بالجول، و1 جول = نيوتن·متر، والحرارة في التجربة بتتقاس بنفس الجول."
   },
   {
    "q": "What is the primary physical and geometric purpose of using a spherometer?",
    "qAr": "إيه الهدف الفيزيائي والهندسي الأساسي من استخدام السبيروميتر؟",
    "opts": [
     "Measure small vertical heights (sagitta h) to calculate the radius of curvature (R) of spherical surfaces",
     "Measure optical focal length directly without calculation",
     "Measure the refractive index of glass",
     "Determine the angular velocity of light waves"
    ],
    "optAr": [
     "قياس ارتفاعات رأسية صغيرة (السهم h) لحساب نصف قطر التقوس (R) للأسطح الكرية",
     "قياس البعد البؤري مباشرة بدون حساب",
     "قياس معامل انكسار الزجاج",
     "تحديد السرعة الزاوية لموجات الضوء"
    ],
    "a": 0,
    "ex": "The spherometer reads the small sagitta h, then R comes out of the geometry of the three legs.",
    "exAr": "السبيروميتر بيقيس السهم الصغير h، وبعدين R بيطلع من هندسة الرجلين التلاتة."
   },
   {
    "q": "Which geometric formula relates radius of curvature (R), leg spacing distance (a), and sagitta (h)?",
    "qAr": "أنهي قانون هندسي بيربط نصف قطر التقوس (R) والمسافة (a) والسهم (h)؟",
    "opts": [
     "R = (a² / 2h) + (h / 2)",
     "R = (a / 2h) + h²",
     "R = (2a² / h) − (h / 2)",
     "R = a² · h / 2"
    ],
    "optAr": [
     "R = (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>a²</span><span style='padding:0 4px'>2h</span></span>) + (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>h</span><span style='padding:0 4px'>2</span></span>)",
     "R = (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>a</span><span style='padding:0 4px'>2h</span></span>) + h²",
     "R = (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>2a²</span><span style='padding:0 4px'>h</span></span>) − (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>h</span><span style='padding:0 4px'>2</span></span>)",
     "R = a² × <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>h</span><span style='padding:0 4px'>2</span></span>"
    ],
    "a": 0,
    "ex": "From a·a = h(2R − h) you get R = a²/(2h) + h/2, where a is the centre-to-leg distance.",
    "exAr": "من a × a = h (2R − h) بيطلع R = a²/(2h) + h/2، وa هي المسافة من المركز للرجل."
   },
   {
    "q": "In the formula R = (a² / 2h) + (h / 2), what does parameter (a) represent geometrically?",
    "qAr": "في قانون R = (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>a²</span><span style='padding:0 4px'>2h</span></span>) + (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>h</span><span style='padding:0 4px'>2</span></span>)، المعامل (a) بيمثل إيه هندسيًا؟",
    "opts": [
     "Horizontal distance from the central probe to each of the three outer tripod feet",
     "Overall lens diameter measured with a ruler",
     "Edge thickness of the glass lens",
     "Radius of the dial gauge face"
    ],
    "optAr": [
     "المسافة الأفقية من المسمار المركزي لكل رجل من الرجلين التلاتة الخارجية",
     "قطر العدسة الكلي بالمسطرة",
     "سُمك حرف العدسة الزجاج",
     "نصف قطر وش المؤشر"
    ],
    "a": 0,
    "ex": "a is the base-circle radius, centre to one leg; the leg-to-leg side is a different length (l = a·√3).",
    "exAr": "الرمز a هو نصف قطر دايرة الرجلين: من المسمار المركزي لرجل واحدة، والمسافة بين رجلين حاجة تانية."
   },
   {
    "q": "What does parameter (h) represent for convex and concave surfaces, respectively?",
    "qAr": "المعامل (h) بيمثل إيه في السطح المحدب والمقعر على الترتيب؟",
    "opts": [
     "Convex sagitta height above the feet plane for convex, and depression depth below the feet plane for concave",
     "Focal length of the convex lens and of the concave lens",
     "Center glass thickness only for both lenses",
     "Height of the spherometer frame above the ground"
    ],
    "optAr": [
     "للمحدب: ارتفاع السهم فوق مستوى الرجلين، وللمقعر: عمق الانخفاض تحت مستوى الرجلين",
     "البعد البؤري للعدسة المحدبة والمقعرة",
     "سُمك الزجاج في النص للاتنين",
     "ارتفاع إطار السبيروميتر عن الأرض"
    ],
    "a": 0,
    "ex": "h is the sagitta: a rise above the feet plane on a convex surface, a dip below it on a concave one.",
    "exAr": "الرمز h هو السهم: ارتفاع فوق مستوى الرجلين في السطح المحدب، وانخفاض تحته في المقعر."
   },
   {
    "q": "Geometrically, where is the apex of a convex spherical lens located relative to the plane of the three tripod feet?",
    "qAr": "هندسيًا، قمة العدسة الكرية المحدبة فين بالنسبة لمستوى الرجلين التلاتة؟",
    "opts": [
     "Above the plane of the three outer feet (rises upward)",
     "Below the plane of the three outer feet (dips downward)",
     "Exactly coplanar with the three feet",
     "Horizontally shifted to the side"
    ],
    "optAr": [
     "فوق مستوى الرجلين التلاتة (طالعة لفوق)",
     "تحت مستوى الرجلين التلاتة (غاطسة لتحت)",
     "في نفس مستوى الرجلين بالظبط",
     "متزحلقة أفقيًا لجنب"
    ],
    "a": 0,
    "ex": "On a convex surface the middle of the lens rises above the feet plane, so the central screw goes up.",
    "exAr": "في السطح المحدب نص العدسة بيطلع فوق مستوى الرجلين، فالمسمار المركزي بيطلع لفوق."
   },
   {
    "q": "Geometrically, where is the center of a concave spherical lens located relative to the plane of the three tripod feet?",
    "qAr": "هندسيًا، مركز العدسة الكرية المقعرة فين بالنسبة لمستوى الرجلين التلاتة؟",
    "opts": [
     "Below the plane of the three outer feet (dips downward)",
     "Above the plane of the three outer feet",
     "Exactly coplanar with the three feet",
     "Shifted toward one tripod leg"
    ],
    "optAr": [
     "تحت مستوى الرجلين التلاتة (غاطس لتحت)",
     "فوق مستوى الرجلين التلاتة",
     "في نفس مستوى الرجلين بالظبط",
     "متزحلق ناحية رجل واحدة"
    ],
    "a": 0,
    "ex": "On a concave surface the middle dips below the feet plane; the screw goes down and h is read as a depth.",
    "exAr": "في السطح المقعر النص بيغوص تحت مستوى الرجلين، فالمسمار بينزل وh بتتقري كعمق."
   },
   {
    "q": "If one full revolution of the dial gauge pointer equals 1 mm and the circular scale has 100 divisions, what is the theoretical reading resolution?",
    "qAr": "لو اللفة الكاملة للمؤشر بتساوي 1 مم والقرص مقسوم 100 قسمة، أقل قراية نظرية كام؟",
    "opts": [
     "0.01 mm",
     "0.1 mm",
     "0.001 mm",
     "1.0 mm"
    ],
    "optAr": [
     "0.01 مم",
     "0.1 مم",
     "0.001 مم",
     "1.0 مم"
    ],
    "a": 0,
    "ex": "Least count = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>pitch</span><span style='padding:0 4px'>number</span></span> of divisions = 1 <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>mm</span><span style='padding:0 4px'>100</span></span> = 0.01 mm.",
    "exAr": "أقل قراية = خطوة <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>السلك</span><span style='padding:0 4px'>عدد</span></span> الأقسام = 1 <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>مم</span><span style='padding:0 4px'>100</span></span> = 0.01 مم."
   },
   {
    "q": "For a fixed leg distance (a), how does increasing surface curvature (larger height or depth h) affect the curvature radius (R)?",
    "qAr": "لو المسافة بين الرجلين (a) ثابتة، زيادة تقوس السطح (h أكبر) بتأثر على نصف قطر التقوس (R) إزاي؟",
    "opts": [
     "Curvature radius R decreases (steeper curve belongs to a smaller sphere)",
     "Curvature radius R increases to infinity",
     "Curvature radius remains unchanged",
     "Curvature radius becomes negative"
    ],
    "optAr": [
     "نصف قطر التقوس R يقل (الانحناء الأشد بيبقى لدايرة أصغر)",
     "R يزيد لمالانهاية",
     "R يفضل ثابت",
     "R يبقى سالب"
    ],
    "a": 0,
    "ex": "R = a²/(2h) + h/2: with a fixed, a bigger h makes the first term smaller, so R gets smaller.",
    "exAr": "من قانون R = a²/(2h) + h/2: لو a ثابتة، زيادة h بتصغّر الحد الأول، فـ R يقل."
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
