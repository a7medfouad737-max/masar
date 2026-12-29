/* مسار — مراجعة مسائل الميكانيكا بالحل («راجع حلك»)
   بتضيف وضع «راجع حلك» لكل ملف أسئلة في المادة، من غير ما تلمس باقي البيانات في data.js.
   لازم تتحمّل بعد data.js وقبل app-c.js. */
(function () {
  'use strict';
  if (typeof LESSONS === 'undefined') return;
  var M = {
 "mechanics-q1": {
  "titleAr": "Polar Rig — مراجعة بالحل",
  "detail": "مراجعة مسائل Polar Rig (١٨ مسألة) — المسألة بصورتها ومعطياتها، والحل كامل خطوة بخطوة.",
  "review": [
   {
    "q": "A book resting on a table",
    "qAr": "كتاب على منضدة",
    "given": "m = 0.750 kg · g = 9.81 m/s² · no pushes or pulls",
    "img": "mq1-01.png",
    "steps": [
     [
      "W = m g = 0.750 × 9.81 = 7.36 N downward",
      "الوزن = 0.750 × 9.81 = 7.36 نيوتن لتحت"
     ],
     [
      "ΣFy = N − W = 0",
      "مجموع القوى الرأسية = قوة السطح − الوزن = 0"
     ],
     [
      "N = W = 7.36 N upward",
      "قوة السطح = الوزن = 7.36 نيوتن لفوق"
     ]
    ],
    "ans": "W = 7.36 N ↓ and N = 7.36 N ↑",
    "ex": "Only two forces act: weight down and the table's normal force up, equal because the book is at rest.",
    "exAr": "قوتين بس: الوزن لتحت وقوة السطح لفوق، ومتساويتين لأن الكتاب ساكن."
   },
   {
    "q": "A bag hanging from a rope",
    "qAr": "كيس معلّق بحبل",
    "given": "m = 2.50 kg · g = 9.81 m/s² · one vertical rope",
    "img": "mq1-02.png",
    "steps": [
     [
      "W = m g = 2.50 × 9.81 = 24.5 N downward",
      "الوزن = 2.50 × 9.81 = 24.5 نيوتن لتحت"
     ],
     [
      "ΣFy = T − W = 0",
      "مجموع القوى الرأسية = الشد − الوزن = 0"
     ],
     [
      "T = W = 24.5 N upward",
      "الشد = الوزن = 24.5 نيوتن لفوق"
     ]
    ],
    "ans": "W = 24.5 N ↓ and T = 24.5 N ↑",
    "ex": "One rope carries the whole weight at rest, so the tension equals the weight.",
    "exAr": "حبل واحد شايل الوزن كله في السكون، فالشد بيساوي الوزن."
   },
   {
    "q": "Resultant and equilibrant on one line",
    "qAr": "المحصلة والموازنة على خط واحد",
    "given": "22.0 N → · 8.00 N ← · 5.00 N ←",
    "img": "mq1-03.png",
    "steps": [
     [
      "Take right as positive",
      "نأخذ اتجاه اليمين موجب"
     ],
     [
      "Rx = 22.0 − 8.00 − 5.00 = +9.00 N",
      "المحصلة = 22.0 − 8.00 − 5.00 = +9.00 نيوتن"
     ],
     [
      "Ex = −Rx = −9.00 N",
      "الموازنة عكس المحصلة = 9.00 نيوتن يسار"
     ]
    ],
    "ans": "R = 9.00 N → and E = 9.00 N ←",
    "ex": "The equilibrant is always equal in size and opposite in direction to the resultant.",
    "exAr": "الموازنة دايمًا بنفس المقدار وعكس اتجاه المحصلة."
   },
   {
    "q": "Balancing forces in different units",
    "qAr": "اتزان قوى بوحدات مختلفة",
    "given": "1.20 kN ← · 500 N →",
    "img": "mq1-04.png",
    "steps": [
     [
      "1.20 kN = 1200 N",
      "1.20 كيلونيوتن = 1200 نيوتن"
     ],
     [
      "Rx = −1200 + 500 = −700 N",
      "المحصلة = −1200 + 500 = −700 نيوتن"
     ],
     [
      "Ex = −Rx = +700 N = 0.700 kN",
      "الموازنة = +700 نيوتن = 0.700 كيلونيوتن"
     ]
    ],
    "ans": "700 N to the right, which is 0.700 kN →",
    "ex": "Convert to one unit before adding, and 1 kN is 1000 N.",
    "exAr": "حوّل لوحدة واحدة قبل الجمع، والكيلونيوتن = 1000 نيوتن."
   },
   {
    "q": "Combining perpendicular forces",
    "qAr": "جمع قوتين متعامدتين",
    "given": "24.0 N east · 18.0 N north",
    "img": "mq1-05.png",
    "steps": [
     [
      "Rx = 24.0 N and Ry = 18.0 N",
      "المركبة الأفقية = 24.0 نيوتن والرأسية = 18.0 نيوتن"
     ],
     [
      "R = √(24.0² + 18.0²) = 30.0 N",
      "المحصلة = √(24.0² + 18.0²) = 30.0 نيوتن"
     ],
     [
      "θ = tan⁻¹(<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>18.0</span><span style='padding:0 4px'>24.0</span></span>) = 36.9°",
      "الزاوية = tan⁻¹(<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>18.0</span><span style='padding:0 4px'>24.0</span></span>) = 36.9 درجة"
     ]
    ],
    "ans": "R = 30.0 N at 36.9° north of east",
    "ex": "Perpendicular forces add by Pythagoras, and the angle comes from tan θ = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>Ry</span><span style='padding:0 4px'>Rx.</span></span>",
    "exAr": "القوى المتعامدة بتتجمع بفيثاغورس، والزاوية من tan = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>الرأسي</span><span style='padding:0 4px'>الأفقي.</span></span>"
   },
   {
    "q": "An inclined force and a horizontal force",
    "qAr": "قوة مائلة وقوة أفقية",
    "given": "40.0 N at 60° ↗ · 20.0 N ←",
    "img": "mq1-06.png",
    "steps": [
     [
      "Fx = 40.0 cos 60° = +20.0 N",
      "المركبة الأفقية = 40.0 cos 60° = +20.0 نيوتن"
     ],
     [
      "Fy = 40.0 sin 60° = +34.6 N",
      "المركبة الرأسية = 40.0 sin 60° = +34.6 نيوتن"
     ],
     [
      "Rx = 20.0 − 20.0 = 0 and Ry = +34.6 N",
      "المحصلة = 0 أفقيًا و+34.6 نيوتن رأسيًا"
     ],
     [
      "Equilibrant = opposite of the resultant",
      "الموازنة عكس المحصلة"
     ]
    ],
    "ans": "R = 34.6 N ↑ with components (0, +34.6) N, so E = 34.6 N ↓",
    "ex": "The horizontal parts cancel exactly, so the whole resultant is vertical.",
    "exAr": "المركبتين الأفقيتين بيتلغوا بالظبط، فالمحصلة رأسية بالكامل."
   },
   {
    "q": "A balancing force from known components",
    "qAr": "قوة موازنة من مركبات معلومة",
    "given": "combined effect: 16.0 N → and 12.0 N ↓",
    "img": "mq1-07.png",
    "steps": [
     [
      "Ex + 16.0 = 0 ⇒ Ex = −16.0 N",
      "Ex + 16.0 = 0 إذن Ex = −16.0 نيوتن"
     ],
     [
      "Ey − 12.0 = 0 ⇒ Ey = +12.0 N",
      "Ey − 12.0 = 0 إذن Ey = +12.0 نيوتن"
     ],
     [
      "E = √(16.0² + 12.0²) = 20.0 N",
      "المقدار = √(16.0² + 12.0²) = 20.0 نيوتن"
     ],
     [
      "α = tan⁻¹(<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>12.0</span><span style='padding:0 4px'>16.0</span></span>) = 36.9°",
      "الزاوية = 36.9 درجة"
     ]
    ],
    "ans": "E = 20.0 N with components (−16.0, +12.0) N, at 36.9° above the leftward horizontal",
    "ex": "For equilibrium each component of the extra force cancels the matching component of the resultant.",
    "exAr": "للاتزان، كل مركبة من القوة الإضافية تلغي مركبة المحصلة اللي في نفس الاتجاه."
   },
   {
    "q": "A crate pulled across a rough floor",
    "qAr": "صندوق يُسحب على أرض خشنة",
    "given": "m = 12.0 kg · P = 60.0 N → · at rest, enough friction",
    "img": "mq1-08.png",
    "steps": [
     [
      "W = 12.0 × 9.81 = 117.7 N",
      "الوزن = 12.0 × 9.81 = 117.7 نيوتن"
     ],
     [
      "ΣFx = 60.0 − f = 0 ⇒ f = 60.0 N",
      "ΣFx = 60.0 − الاحتكاك = 0 إذن الاحتكاك = 60.0 نيوتن"
     ],
     [
      "ΣFy = N − W = 0 ⇒ N = 117.7 N",
      "ΣFy = قوة السطح − الوزن = 0 إذن قوة السطح = 117.7 نيوتن"
     ]
    ],
    "ans": "f = 60.0 N ← and N = 118 N ↑",
    "ex": "At rest the friction only matches the pull; it does not jump to its maximum.",
    "exAr": "في السكون الاحتكاك بيساوي قوة السحب بس، ومش بيطلع لأقصى قيمة على طول."
   },
   {
    "q": "An upward pull reducing contact force",
    "qAr": "شد لفوق يقلل قوة السطح",
    "given": "m = 10.0 kg · T = 35.0 N ↑ · at rest",
    "img": "mq1-09.png",
    "steps": [
     [
      "W = 10.0 × 9.81 = 98.1 N",
      "الوزن = 10.0 × 9.81 = 98.1 نيوتن"
     ],
     [
      "ΣFy = N + 35.0 − 98.1 = 0",
      "ΣFy = قوة السطح + 35.0 − 98.1 = 0"
     ],
     [
      "N = 98.1 − 35.0 = 63.1 N",
      "قوة السطح = 98.1 − 35.0 = 63.1 نيوتن"
     ]
    ],
    "ans": "N = 63.1 N ↑",
    "ex": "An upward rope shares the load with the floor, so the normal force drops.",
    "exAr": "الحبل اللي لفوق بيشارك الأرض في الحمل، فقوة السطح بتقل."
   },
   {
    "q": "A push that increases the normal force",
    "qAr": "دفع يزيد قوة السطح",
    "given": "m = 10.0 kg · P = 40.0 N at 30° below horizontal ↘ · rough floor",
    "img": "mq1-10.png",
    "steps": [
     [
      "Px = 40.0 cos 30° = +34.6 N",
      "المركبة الأفقية = 34.6 نيوتن"
     ],
     [
      "Py = −40.0 sin 30° = −20.0 N",
      "المركبة الرأسية = −20.0 نيوتن"
     ],
     [
      "ΣFx = 34.6 − f = 0 ⇒ f = 34.6 N",
      "ΣFx = 34.6 − الاحتكاك = 0 إذن الاحتكاك = 34.6 نيوتن"
     ],
     [
      "ΣFy = N − 98.1 − 20.0 = 0 ⇒ N = 118.1 N",
      "ΣFy = قوة السطح − 98.1 − 20.0 = 0 إذن 118.1 نيوتن"
     ]
    ],
    "ans": "f = 34.6 N ← and N = 118 N ↑",
    "ex": "A downward push adds to the floor force, the opposite of an upward pull.",
    "exAr": "الدفع لتحت بيزوّد قوة السطح، عكس الشد لفوق."
   },
   {
    "q": "Equilibrium on a smooth slope",
    "qAr": "اتزان على سطح مائل أملس",
    "given": "m = 8.00 kg · θ = 25° · rope parallel to the slope",
    "img": "mq1-11.png",
    "steps": [
     [
      "W = 8.00 × 9.81 = 78.5 N",
      "الوزن = 78.5 نيوتن"
     ],
     [
      "Along the slope: T − W sin 25° = 0",
      "في اتجاه السطح: الشد − الوزن sin 25° = 0"
     ],
     [
      "T = 78.48 sin 25° = 33.2 N",
      "الشد = 33.2 نيوتن"
     ],
     [
      "Perpendicular: N − W cos 25° = 0 ⇒ N = 71.1 N",
      "عموديًا: قوة السطح = 71.1 نيوتن"
     ]
    ],
    "ans": "T = 33.2 N uphill and N = 71.1 N perpendicular to the slope",
    "ex": "On a slope, resolve along and perpendicular to the surface, not horizontally and vertically.",
    "exAr": "على السطح المائل حلّل في اتجاه السطح وعمودي عليه، مش أفقي ورأسي."
   },
   {
    "q": "A horizontal rope and an inclined rope",
    "qAr": "حبل أفقي وحبل مائل",
    "given": "W = 80.0 N ↓ · inclined rope at 40° above rightward horizontal",
    "img": "mq1-12.png",
    "steps": [
     [
      "ΣFy = T sin 40° − 80.0 = 0",
      "ΣFy = الشد sin 40° − 80.0 = 0"
     ],
     [
      "T = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>80.0</span><span style='padding:0 4px'>sin</span></span> 40° = 124 N",
      "الشد = 124 نيوتن"
     ],
     [
      "ΣFx = T cos 40° − H = 0",
      "ΣFx = الشد cos 40° − القوة الأفقية = 0"
     ],
     [
      "H = 124.46 cos 40° = 95.3 N",
      "القوة الأفقية = 95.3 نيوتن"
     ]
    ],
    "ans": "T = 124 N in the inclined rope and H = 95.3 N in the horizontal rope",
    "ex": "Start with the vertical balance because only the inclined rope has a vertical part.",
    "exAr": "ابدأ بالاتزان الرأسي لأن الحبل المائل هو الوحيد اللي له مركبة رأسية."
   },
   {
    "q": "Two ropes sharing a load symmetrically",
    "qAr": "حبلان يتقاسمان الحمل بالتماثل",
    "given": "W = 150 N · two ropes, each 35° above horizontal",
    "img": "mq1-13.png",
    "steps": [
     [
      "Symmetry: the same tension T in both ropes",
      "التماثل: نفس الشد في الحبلين"
     ],
     [
      "ΣFx = 0 because the horizontal parts cancel",
      "ΣFx = 0 لأن المركبتين الأفقيتين تتلغيان"
     ],
     [
      "ΣFy = 2T sin 35° − 150 = 0",
      "ΣFy = 2 الشد sin 35° − 150 = 0"
     ],
     [
      "T = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>150</span><span style='padding:0 4px'>(2 sin 35°)</span></span> = 131 N",
      "الشد = 131 نيوتن"
     ]
    ],
    "ans": "T = 131 N in each rope",
    "ex": "Two equal ropes each take half the load divided by sin θ, so a flatter rope carries more.",
    "exAr": "حبلين متساويين كل واحد بياخد نص الحمل على sin الزاوية، فالحبل الأفطح بيشيل أكتر."
   },
   {
    "q": "Two ropes at different angles",
    "qAr": "حبلان بزاويتين مختلفتين",
    "given": "W = 200 N · left rope 20° above leftward horizontal · right rope 50° above rightward horizontal",
    "img": "mq1-14.png",
    "steps": [
     [
      "ΣFx: −TL cos 20° + TR cos 50° = 0",
      "ΣFx: −TL cos 20° + TR cos 50° = 0"
     ],
     [
      "TR = (cos <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>20°</span><span style='padding:0 4px'>cos</span></span> 50°) TL = 1.46 TL",
      "TR = 1.46 × TL"
     ],
     [
      "ΣFy: TL sin 20° + TR sin 50° − 200 = 0",
      "ΣFy: TL sin 20° + TR sin 50° − 200 = 0"
     ],
     [
      "TL(sin 20° + 1.46 sin 50°) = 200 ⇒ TL = 137 N",
      "TL(sin 20° + 1.46 sin 50°) = 200 إذن TL = 137 نيوتن"
     ],
     [
      "TR = 1.46 × 137 = 200 N",
      "TR = 1.46 × 137 = 200 نيوتن"
     ],
     [
      "Check: ΣFx = −128.6 + 128.6 = 0 ✓",
      "تحقّق: ΣFx = −128.6 + 128.6 = 0 ✓"
     ]
    ],
    "ans": "TL = 137 N and TR = 200 N",
    "ex": "Eliminate one unknown by writing TR in terms of TL from the horizontal balance, then substitute.",
    "exAr": "احذف مجهول واحد بكتابة TR بدلالة TL من الاتزان الأفقي، وبعدها عوّض."
   },
   {
    "q": "Testing whether contact can remain",
    "qAr": "اختبار بقاء التلامس",
    "given": "m = 7.00 kg · T = 85.0 N ↑ · box touches a level floor",
    "img": "mq1-15.png",
    "steps": [
     [
      "W = 7.00 × 9.81 = 68.7 N",
      "الوزن = 68.7 نيوتن"
     ],
     [
      "Assume contact: N + 85.0 − 68.7 = 0",
      "بافتراض التلامس: قوة السطح + 85.0 − 68.7 = 0"
     ],
     [
      "N = −16.3 N, negative means impossible",
      "قوة السطح = −16.3 نيوتن، والسالبة مستحيلة"
     ],
     [
      "The box lifts off, so N = 0",
      "الصندوق بيرتفع، إذن قوة السطح = 0"
     ],
     [
      "Fnet = 85.0 − 68.7 = +16.3 N",
      "المحصلة = 85.0 − 68.7 = +16.3 نيوتن"
     ]
    ],
    "ans": "Resting contact is impossible: N = 0 and the net force is 16.3 N ↑",
    "ex": "A negative normal force is the signal that the contact assumption was wrong.",
    "exAr": "قوة السطح السالبة إشارة إن افتراض التلامس كان غلط."
   },
   {
    "q": "A single rope over an ideal pulley",
    "qAr": "حبل واحد على بكرة مثالية",
    "given": "m1 = 3.00 kg · m2 = 5.00 kg · light rope, ideal pulley, nothing else supports them",
    "img": "mq1-16.png",
    "steps": [
     [
      "Same tension T on both sides of the rope",
      "نفس الشد على جانبي الحبل"
     ],
     [
      "3.00 kg at rest: T = 3.00 × 9.81 = 29.4 N",
      "3.00 كجم ساكنة: الشد = 29.4 نيوتن"
     ],
     [
      "5.00 kg at rest: T = 5.00 × 9.81 = 49.1 N",
      "5.00 كجم ساكنة: الشد = 49.1 نيوتن"
     ],
     [
      "29.4 N ≠ 49.1 N, so both cannot rest",
      "29.4 ≠ 49.1 إذن الاثنتين مش ممكن يبقوا ساكنتين"
     ]
    ],
    "ans": "No: both cannot be at rest, because 29.4 N ≠ 49.1 N",
    "ex": "One rope cannot hold two different weights at once, so the system accelerates.",
    "exAr": "حبل واحد مش بيقدر يشيل وزنيت مختلفين، فالنظام بيتسارع."
   },
   {
    "q": "The largest load for a stated tension limit",
    "qAr": "أكبر حمل لشد مسموح",
    "given": "two ropes at 25° above horizontal · Tmax = 180 N each",
    "img": "mq1-17.png",
    "steps": [
     [
      "The horizontal parts cancel by symmetry",
      "المركبتين الأفقيتين تتلغيان بالتماثل"
     ],
     [
      "W = 2T sin 25°",
      "الوزن = 2 × الشد sin 25°"
     ],
     [
      "Wmax = 2(180) sin 25° = 152 N",
      "أقصى وزن = 2 × 180 × sin 25° = 152 نيوتن"
     ],
     [
      "mmax = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>152.14</span><span style='padding:0 4px'>9.81</span></span> = 15.5 kg",
      "أقصى كتلة = 15.5 كجم"
     ]
    ],
    "ans": "Wmax = 152 N and mmax = 15.5 kg",
    "ex": "The limit sits on the tension, so put T = Tmax and solve for the weight.",
    "exAr": "الحد على الشد، فحط الشد = أقصى شد وحل للوزن."
   },
   {
    "q": "Counting forces correctly on a diagram",
    "qAr": "عدّ القوى بشكل صحيح على الرسم",
    "given": "a student draws W, both components of W, T and the resultant R on one free-body diagram",
    "img": "mq1-18.png",
    "steps": [
     [
      "Actual external forces: weight W and tension T",
      "القوى الخارجية الحقيقية: الوزن والشد"
     ],
     [
      "Components of W and the resultant R are derived, not new forces",
      "مركبتا الوزن والمحصلة كميات مشتقة ومش قوى جديدة"
     ],
     [
      "Vector form: W = Wx + Wy and R = T + W",
      "بصيغة المتجهات: W = Wx + Wy و R = T + W"
     ]
    ],
    "ans": "Count only W and T; adding the components or R counts the same force twice",
    "ex": "A free-body diagram shows only real external forces, and a resultant is a sum, not an arrow of its own.",
    "exAr": "المخطط الحر بيوضح القوى الخارجية الحقيقية بس، والمحصلة مجموع مش سهم لوحده."
   }
  ]
 },
 "mechanics-q2": {
  "titleAr": "أسئلة العملي — مراجعة بالحل",
  "detail": "مراجعة مسائل أسئلة العملي (٣٥ مسألة) — المسألة بصورتها ومعطياتها، والحل كامل خطوة بخطوة.",
  "review": [
   {
    "q": "Q1 · Distance and displacement",
    "qAr": "المسافة والإزاحة",
    "given": "d₁ = 8.00 m east · d₂ = 3.00 m west",
    "img": "mq2-01.png",
    "steps": [
     [
      "Distance adds both legs: 8.00 + 3.00 = 11.0 m",
      "المسافة بتجمع المشيتين: 8.00 + 3.00 = 11.0 متر"
     ],
     [
      "Displacement adds the signs: +8.00 − 3.00 = +5.00 m",
      "الإزاحة بالإشارات: +8.00 − 3.00 = +5.00 متر"
     ],
     [
      "The plus sign means the finish is east of the start",
      "الإشارة الموجبة معناها النهاية شرق البداية"
     ]
    ],
    "ans": "Distance = 11.0 m · displacement = 5.00 m east",
    "ex": "Distance is a total length and never loses a metre; displacement keeps the direction as a sign.",
    "exAr": "المسافة طول كلي ومبتضيعش متر، والإزاحة بتحفظ الاتجاه بإشارة."
   },
   {
    "q": "Q2 · Two legs at a right angle",
    "qAr": "مشيتان بزاوية قائمة",
    "given": "Δx = +4.00 m · Δy = +3.00 m",
    "img": "mq2-02.png",
    "steps": [
     [
      "Distance = 4.00 + 3.00 = 7.00 m",
      "المسافة = 4.00 + 3.00 = 7.00 متر"
     ],
     [
      "d = √(4.00² + 3.00²) = 5.00 m",
      "مقدار الإزاحة = √(4.00² + 3.00²) = 5.00 متر"
     ],
     [
      "θ = tan⁻¹(<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>3.00</span><span style='padding:0 4px'>4.00</span></span>) = 36.9° north of east",
      "الزاوية = 36.9 درجة شمال الشرق"
     ]
    ],
    "ans": "(a) 7.00 m · (b) 5.00 m at 36.9° north of east",
    "ex": "The distance is the two legs added; the displacement is the straight line between start and finish.",
    "exAr": "المسافة مجموع المشيتين، والإزاحة الخط المستقيم بين البداية والنهاية."
   },
   {
    "q": "Q3 · Average speed and average velocity",
    "qAr": "السرعة المتوسطة والسرعة المتجهة المتوسطة",
    "given": "3.00 m east then 3.00 m west · t = 8.00 s",
    "img": "mq2-03.png",
    "steps": [
     [
      "Distance = 3.00 + 3.00 = 6.00 m",
      "المسافة = 6.00 متر"
     ],
     [
      "Average speed = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>6.00</span><span style='padding:0 4px'>8.00</span></span> = 0.750 m/s",
      "السرعة المتوسطة = 0.750 م/ث"
     ],
     [
      "Δx = +3.00 − 3.00 = 0, so average velocity = 0",
      "الإزاحة = 0، فالسرعة المتجهة المتوسطة = 0"
     ]
    ],
    "ans": "Average speed = 0.750 m/s · average velocity = 0 m/s",
    "ex": "A closed trip can have a speed and a zero velocity at the same time.",
    "exAr": "الرحلة المغلقة ممكن يكون ليها سرعة وسرعة متجهة صفر في نفس الوقت."
   },
   {
    "q": "Q4 · Components of a rope pull",
    "qAr": "مركبات شد حبل",
    "given": "F = 50.0 N at 30° above +x",
    "img": "mq2-04.png",
    "steps": [
     [
      "Horizontal is adjacent: Fx = 50.0 cos 30° = +43.3 N",
      "الأفقية مجاورة: +43.3 نيوتن"
     ],
     [
      "Vertical is opposite: Fy = 50.0 sin 30° = +25.0 N",
      "الرأسية مقابلة: +25.0 نيوتن"
     ]
    ],
    "ans": "Fx = +43.3 N · Fy = +25.0 N",
    "ex": "With the angle from the horizontal, cos goes to x and sin goes to y.",
    "exAr": "لو الزاوية من الأفق، الـcos للأفقي والـsin للرأسي."
   },
   {
    "q": "Q5 · Force measured from the vertical",
    "qAr": "قوة مقاسة من الرأسي",
    "given": "F = 80.0 N · 30° from the upward vertical",
    "img": "mq2-05.png",
    "steps": [
     [
      "The angle is from the vertical, so the roles swap",
      "الزاوية من الرأسي، فالمركبات بتتبدل"
     ],
     [
      "Fx = 80.0 sin 30° = +40.0 N",
      "الأفقية = 80.0 sin 30 = +40.0 نيوتن"
     ],
     [
      "Fy = 80.0 cos 30° = +69.3 N",
      "الرأسية = 80.0 cos 30 = +69.3 نيوتن"
     ]
    ],
    "ans": "Fx = +40.0 N · Fy = +69.3 N",
    "ex": "Always check which axis the angle is measured from before choosing sin or cos.",
    "exAr": "اتأكد الزاوية متقاسة من أي محور قبل ما تختار sin أو cos."
   },
   {
    "q": "Q6 · Force given from the positive x-axis",
    "qAr": "قوة معطاة من المحور الموجب",
    "given": "F = 60.0 N · θ = 150° counterclockwise from +x",
    "img": "mq2-06.png",
    "steps": [
     [
      "The force points left and up, so the reference angle is 180 − 150 = 30°",
      "القوة لليسار وفوق، فالزاوية المرجعية 30 درجة"
     ],
     [
      "Fx = −60.0 cos 30° = −52.0 N",
      "الأفقية = −52.0 نيوتن"
     ],
     [
      "Fy = +60.0 sin 30° = +30.0 N",
      "الرأسية = +30.0 نيوتن"
     ]
    ],
    "ans": "Fx = −52.0 N · Fy = +30.0 N",
    "ex": "In the second quadrant the horizontal part is negative and the vertical part positive.",
    "exAr": "في الربع التاني المركبة الأفقية سالبة والرأسية موجبة."
   },
   {
    "q": "Q7 · Force back from its components",
    "qAr": "القوة من مركباتها",
    "given": "Fx = −24.0 N · Fy = −18.0 N",
    "img": "mq2-07.png",
    "steps": [
     [
      "Both signs negative, so the force points down and left",
      "الإشارتين سالبتين فالقوة لتحت ويسار"
     ],
     [
      "F = √(24.0² + 18.0²) = 30.0 N",
      "المقدار = 30.0 نيوتن"
     ],
     [
      "θ = tan⁻¹(<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>18.0</span><span style='padding:0 4px'>24.0</span></span>) = 36.9° below the leftward horizontal",
      "الزاوية = 36.9 درجة تحت الأفق الأيسر"
     ]
    ],
    "ans": "F = 30.0 N at 36.9° below the leftward horizontal",
    "ex": "The signs of the components tell you the quadrant before you touch the angle.",
    "exAr": "إشارات المركبات بتقولك الربع قبل ما تحسب الزاوية."
   },
   {
    "q": "Q8 · A book resting on a table",
    "qAr": "كتاب ساكن على منضدة",
    "given": "m = 1.50 kg · g = 9.81 m/s²",
    "img": "mq2-08.png",
    "steps": [
     [
      "Isolate the book: weight down, normal force up",
      "اعزل الكتاب: الوزن لتحت وقوة السطح لفوق"
     ],
     [
      "W = 1.50 × 9.81 = 14.7 N",
      "الوزن = 14.7 نيوتن"
     ],
     [
      "ΣFy = N − 14.7 = 0, so N = 14.7 N upward",
      "N = 14.7 نيوتن لفوق"
     ]
    ],
    "ans": "W = 14.7 N down · N = 14.7 N up",
    "ex": "A free-body diagram shows the object alone with only the forces acting on it.",
    "exAr": "مخطط الجسم الحر بيوضح الجسم لوحده بالقوى المؤثرة عليه بس."
   },
   {
    "q": "Q9 · Resultant and equilibrant on a ring",
    "qAr": "المحصلة والموازنة على حلقة",
    "given": "30.0 N → · 12.0 N ← · 6.00 N ←",
    "img": "mq2-09.png",
    "steps": [
     [
      "Take right as positive",
      "خد اليمين موجب"
     ],
     [
      "Rx = +30.0 − 12.0 − 6.00 = +12.0 N",
      "المحصلة = +12.0 نيوتن"
     ],
     [
      "Equilibrant = −Rx = 12.0 N left",
      "الموازنة = 12.0 نيوتن يسار"
     ]
    ],
    "ans": "Resultant 12.0 N right · equilibrant 12.0 N left",
    "ex": "The equilibrant is always the opposite of the resultant.",
    "exAr": "الموازنة دايمًا عكس المحصلة."
   },
   {
    "q": "Q10 · The force needed for equilibrium",
    "qAr": "القوة اللازمة للاتزان",
    "given": "2500 N → · 800 N ←",
    "img": "mq2-10.png",
    "steps": [
     [
      "Right positive: +2500 and −800",
      "اليمين موجب: +2500 و−800"
     ],
     [
      "ΣFx = 2500 − 800 + Fx = 0",
      "ΣFx = 2500 − 800 + Fx = 0"
     ],
     [
      "Fx = −1700 N = 1.70 × 10³ N to the left",
      "Fx = −1700 نيوتن يعني 1.70 × 10³ لليسار"
     ]
    ],
    "ans": "1.70 × 10³ N to the left",
    "ex": "The extra force takes the opposite sign of the applied sum.",
    "exAr": "القوة الإضافية بتاخد عكس إشارة مجموع القوى المؤثرة."
   },
   {
    "q": "Q11 · Two perpendicular forces",
    "qAr": "قوتان متعامدتان",
    "given": "45.0 N east · 28.0 N north",
    "img": "mq2-11.png",
    "steps": [
     [
      "R = √(45.0² + 28.0²) = 53.0 N",
      "المحصلة = 53.0 نيوتن"
     ],
     [
      "θ = tan⁻¹(<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>28.0</span><span style='padding:0 4px'>45.0</span></span>) = 31.9° north of east",
      "الزاوية = 31.9 درجة شمال الشرق"
     ]
    ],
    "ans": "53.0 N at 31.9° north of east",
    "ex": "Perpendicular forces add by Pythagoras, with the angle from the larger axis.",
    "exAr": "القوى المتعامدة بتتجمع بفيثاغورس، والزاوية من المحور الأكبر."
   },
   {
    "q": "Q12 · An angled force and a leftward force",
    "qAr": "قوة مايلة وقوة لليسار",
    "given": "50.0 N at 60° ↗ · 15.0 N ←",
    "img": "mq2-12.png",
    "steps": [
     [
      "Fx = 50.0 cos 60° = +25.0 N, Fy = 50.0 sin 60° = +43.30 N",
      "المركبات +25.0 و+43.30 نيوتن"
     ],
     [
      "Rx = 25.0 − 15.0 = +10.0 N, Ry = +43.30 N",
      "المحصلة +10.0 و+43.30 نيوتن"
     ],
     [
      "R = √(10.0² + 43.30²) = 44.4 N, θ = tan⁻¹(<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>43.30</span><span style='padding:0 4px'>10.0</span></span>) = 77.0°",
      "المحصلة 44.4 نيوتن والزاوية 77.0 درجة"
     ],
     [
      "Equilibrant = (−10.0, −43.30) N",
      "الموازنة = (−10.0، −43.30) نيوتن"
     ]
    ],
    "ans": "(a) (+10.0, +43.3) N · (b) 44.4 N at 77.0° above +x · (c) 44.4 N at 77.0° below the leftward horizontal",
    "ex": "A small horizontal part with a large vertical one gives a steep angle.",
    "exAr": "مركبة أفقية صغيرة مع رأسية كبيرة بتدي زاوية شديدة الانحدار."
   },
   {
    "q": "Q13 · A pull that cancels itself",
    "qAr": "قوة بتلغي نفسها",
    "given": "40.0 N at 60° ↗ · 20.0 N ←",
    "img": "mq2-13.png",
    "steps": [
     [
      "Components of the first force: +20.0 N and +34.64 N",
      "مركبات القوة الأولى +20.0 و+34.64 نيوتن"
     ],
     [
      "Rx = 20.0 − 20.0 = 0",
      "المحصلة الأفقية = 0"
     ],
     [
      "Ry = +34.64 N, so the resultant is entirely upward",
      "الرأسية = +34.64 نيوتن فالمحصلة لفوق بالكامل"
     ]
    ],
    "ans": "(Rx, Ry) = (0, +34.6) N · R = 34.6 N up · E = 34.6 N down",
    "ex": "A horizontal part can be cancelled exactly, leaving a pure vertical resultant.",
    "exAr": "المركبة الأفقية ممكن تتلغي بالظبط وتسيب محصلة رأسية بالكامل."
   },
   {
    "q": "Q14 · A rope lifting part of the weight",
    "qAr": "حبل بيشيل جزء من الوزن",
    "given": "m = 12.0 kg · T = 45.0 N up",
    "img": "mq2-14.png",
    "steps": [
     [
      "W = 12.0 × 9.81 = 117.72 N down",
      "الوزن = 117.72 نيوتن لتحت"
     ],
     [
      "N + 45.0 − 117.72 = 0",
      "N + 45.0 − 117.72 = 0"
     ],
     [
      "N = 72.72 N upward",
      "قوة السطح = 72.72 نيوتن لفوق"
     ]
    ],
    "ans": "N = 72.7 N upward",
    "ex": "An upward rope carries part of the weight and the floor carries the rest.",
    "exAr": "الحبل بيشيل جزء من الوزن والأرض بتشيل الباقي."
   },
   {
    "q": "Q15 · Static friction on a crate",
    "qAr": "الاحتكاك السكوني على صندوق",
    "given": "m = 12.0 kg · P = 60.0 N → · at rest",
    "img": "mq2-15.png",
    "steps": [
     [
      "60.0 − fs = 0, so fs = 60.0 N to the left",
      "fs = 60.0 نيوتن يسار"
     ],
     [
      "W = 117.72 N, and N − 117.72 = 0 gives N = 117.72 N",
      "الوزن 117.72 نيوتن، وقوة السطح = 117.72 نيوتن"
     ]
    ],
    "ans": "fs = 60.0 N left · N = 118 N up",
    "ex": "The actual friction matches the pull; only the limit is μN.",
    "exAr": "الاحتكاك الفعلي بيساوي قوة السحب، والحد بس هو μN."
   },
   {
    "q": "Q16 · A push directed into the floor",
    "qAr": "دفع داخل في الأرض",
    "given": "m = 10.0 kg · P = 40.0 N at 30° below horizontal",
    "img": "mq2-16.png",
    "steps": [
     [
      "Px = +34.64 N, Py = −20.0 N",
      "المركبات +34.64 و−20.0 نيوتن"
     ],
     [
      "ΣFx = 0 gives fs = 34.64 N to the left",
      "fs = 34.64 نيوتن يسار"
     ],
     [
      "W = 98.1 N, and N − 20.0 − 98.1 = 0 gives N = 118.1 N",
      "قوة السطح = 118.1 نيوتن"
     ]
    ],
    "ans": "fs = 34.6 N left · N = 118 N up",
    "ex": "A downward push adds to the floor force, so the normal force rises.",
    "exAr": "الدفع لتحت بيزوّد قوة السطح."
   },
   {
    "q": "Q17 · Box held on a smooth ramp",
    "qAr": "صندوق متمسك على منحدر أملس",
    "given": "m = 8.00 kg · θ = 25° · smooth ramp",
    "img": "mq2-17.png",
    "steps": [
     [
      "W = 78.48 N",
      "الوزن = 78.48 نيوتن"
     ],
     [
      "Along the ramp: T = W sin 25° = 33.17 N",
      "الشد = 33.17 نيوتن"
     ],
     [
      "Perpendicular: N = W cos 25° = 71.13 N",
      "قوة السطح = 71.13 نيوتن"
     ]
    ],
    "ans": "T = 33.2 N uphill · N = 71.1 N away from the ramp",
    "ex": "On a ramp the sine part runs along the slope and the cosine part presses into it.",
    "exAr": "على المنحدر جزء الـsin على امتداد السطح والـcos بيضغط عليه."
   },
   {
    "q": "Q18 · When the box leaves the floor",
    "qAr": "لما الصندوق يسيب الأرض",
    "given": "m = 7.00 kg · T = 85.0 N up",
    "img": "mq2-18.png",
    "steps": [
     [
      "W = 68.67 N down",
      "الوزن = 68.67 نيوتن لتحت"
     ],
     [
      "Try contact: N + 85.0 − 68.67 = 0 gives N = −16.33 N",
      "بافتراض التلامس: N = −16.33 نيوتن"
     ],
     [
      "The floor can only push up, so contact fails and N = 0",
      "الأرض بتدفع لفوق بس، فالتلامس بيفشل"
     ],
     [
      "Net force = 85.0 − 68.67 = +16.33 N upward",
      "المحصلة = +16.33 نيوتن لفوق"
     ]
    ],
    "ans": "The box lifts off, with a net force of 16.3 N upward",
    "ex": "A negative normal force is the signal that the body has left the surface.",
    "exAr": "قوة سطح سالبة معناها إن الجسم ساب السطح."
   },
   {
    "q": "Q19 · A moment about a pivot",
    "qAr": "عزم حول نقطة ارتكاز",
    "given": "F = 30.0 N up · d = 0.500 m right of O",
    "img": "mq2-19.png",
    "steps": [
     [
      "The force is perpendicular to the handle, so d⊥ = 0.500 m",
      "القوة عمودية على المقبض فذراع العزم 0.500 متر"
     ],
     [
      "Up on the right turns counterclockwise, so the sign is positive",
      "لأعلى على اليمين لفة عكس عقارب الساعة، فالإشارة موجبة"
     ],
     [
      "M = +(30.0)(0.500) = +15.0 N·m",
      "العزم = +15.0 نيوتن·متر"
     ]
    ],
    "ans": "M = +15.0 N·m, counterclockwise",
    "ex": "Up on the right and down on the left both turn counterclockwise.",
    "exAr": "لأعلى على اليمين ولتحت على الشمال الاتنين بيلفوا عكس عقارب الساعة."
   },
   {
    "q": "Q20 · A wrench on a bolt",
    "qAr": "مفتاح على مسمار",
    "given": "d⊥ = 0.250 m · F = 80.0 N down",
    "img": "mq2-20.png",
    "steps": [
     [
      "Down on the right is clockwise, so the moment is negative",
      "لتحت على اليمين مع عقارب الساعة، فالعزم سالب"
     ],
     [
      "(a) M = −(80.0)(0.250) = −20.0 N·m",
      "(أ) العزم = −20.0 نيوتن·متر"
     ],
     [
      "(b) F = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>30.0</span><span style='padding:0 4px'>0.250</span></span> = 120 N downward",
      "(ب) القوة = 120 نيوتن لتحت"
     ]
    ],
    "ans": "(a) −20.0 N·m, clockwise · (b) 120 N downward",
    "ex": "To get a stated moment from a fixed arm, divide the moment by the arm.",
    "exAr": "لتحصل على عزم معلوم من ذراع ثابت، اقسم العزم على الذراع."
   },
   {
    "q": "Q21 · A force at 30° on a handle",
    "qAr": "قوة بزاوية 30 درجة على مقبض",
    "given": "handle 0.500 m · F = 80.0 N at 30°",
    "img": "mq2-21.png",
    "steps": [
     [
      "d⊥ = 0.500 sin 30° = 0.250 m",
      "ذراع العزم = 0.500 sin 30 = 0.250 متر"
     ],
     [
      "Perpendicular part: 80.0 sin 30° = 40.0 N upward",
      "المركبة العمودية = 40.0 نيوتن لأعلى"
     ],
     [
      "M = +(80.0)(0.250) = +20.0 N·m, and (40.0)(0.500) agrees",
      "العزم = +20.0 نيوتن·متر، والتحقق بيدي نفس الناتج"
     ]
    ],
    "ans": "(a) 0.250 m · (b) 40.0 N upward · (c) +20.0 N·m, counterclockwise",
    "ex": "The moment arm is perpendicular to the line of action, not the handle length.",
    "exAr": "ذراع العزم عمودي على خط العمل، مش طول المقبض."
   },
   {
    "q": "Q22 · Three forces on a pivoted bar",
    "qAr": "تلات قوى على ساق مرتكزة",
    "given": "30.0 N ↓ at 2.00 m left · 20.0 N ↓ at 1.00 m right · 10.0 N ↑ at 3.00 m right",
    "img": "mq2-22.png",
    "steps": [
     [
      "Measure every arm from O: the third force is 1.00 + 2.00 = 3.00 m right",
      "كل الأبعاد من O: التالتة على 3.00 متر يمين"
     ],
     [
      "M₁ = +(30.0)(2.00) = +60.0, M₂ = −(20.0)(1.00) = −20.0",
      "العزمين +60.0 و−20.0"
     ],
     [
      "M₃ = +(10.0)(3.00) = +30.0",
      "العزم التالت = +30.0"
     ],
     [
      "ΣM = 60.0 − 20.0 + 30.0 = +70.0 N·m",
      "المجموع = +70.0 نيوتن·متر"
     ]
    ],
    "ans": "+60.0, −20.0 and +30.0 N·m · total +70.0 N·m, counterclockwise",
    "ex": "Down on the left is positive and down on the right is negative.",
    "exAr": "لتحت على الشمال موجب ولتحت على اليمين سالب."
   },
   {
    "q": "Q23 · A couple on a bar",
    "qAr": "زوجان على ساق",
    "given": "F = 40.0 N each · lines 0.300 m apart",
    "img": "mq2-23.png",
    "steps": [
     [
      "Equal and opposite forces give a zero resultant",
      "قوتين متساويتين ومتعاكستين محصلتهم صفر"
     ],
     [
      "Moments about the left line: M = −(40.0)(0.300) = −12.0 N·m",
      "العزم = −12.0 نيوتن·متر"
     ],
     [
      "Equilibrium needs zero force and zero moment, and the couple gives −12.0",
      "الاتزان محتاج قوة صفر وعزم صفر، والزوجين بيدّوا −12.0"
     ]
    ],
    "ans": "Resultant 0 N · couple 12.0 N·m clockwise · not in equilibrium",
    "ex": "A couple spins without moving, so it breaks equilibrium on its own.",
    "exAr": "الزوجان بيلفّوا من غير ما يحركوا، فبيكسروا الاتزان لوحدهم."
   },
   {
    "q": "Q24 · One force replacing two",
    "qAr": "قوة واحدة بدل قوتين",
    "given": "100 N at 0.500 m · 200 N at 2.00 m from A",
    "img": "mq2-24.png",
    "steps": [
     [
      "R = 100 + 200 = 300 N down",
      "المحصلة = 300 نيوتن لتحت"
     ],
     [
      "Moment about A = (100)(0.500) + (200)(2.00) = 450 N·m",
      "العزم حول A = 450 نيوتن·متر"
     ],
     [
      "300d = 450 gives d = 1.50 m",
      "300d = 450 إذن d = 1.50 متر"
     ]
    ],
    "ans": "One 300 N downward force at 1.50 m to the right of A",
    "ex": "Match both the resultant and the moment to replace several forces with one.",
    "exAr": "ساوي المحصلة والعزم عشان تستبدل كذا قوة بقوة واحدة."
   },
   {
    "q": "Q25 · A rough table with no push",
    "qAr": "منضدة خشنة بدون دفع",
    "given": "m = 2.00 kg · no applied force",
    "img": "mq2-25.png",
    "steps": [
     [
      "W = 19.62 N down",
      "الوزن = 19.62 نيوتن لتحت"
     ],
     [
      "N − 19.62 = 0 gives N = 19.62 N up",
      "قوة السطح = 19.62 نيوتن لفوق"
     ],
     [
      "ΣFx = fs = 0, so the rough table exerts no friction",
      "الاحتكاك = 0، فالمنضدة مش بتعمل احتكاك"
     ]
    ],
    "ans": "W = 19.6 N down · N = 19.6 N up · f = 0 N",
    "ex": "Friction is a response: with nothing pushing, it is zero even on a rough surface.",
    "exAr": "الاحتكاك رد فعل: من غير دفع بيبقى صفر حتى على سطح خشن."
   },
   {
    "q": "Q26 · Below the friction limit",
    "qAr": "تحت حد الاحتكاك",
    "given": "m = 20.0 kg · μs = 0.350 · pushes of 20.0 N and 40.0 N",
    "img": "mq2-26.png",
    "steps": [
     [
      "N = 196.2 N",
      "قوة السطح = 196.2 نيوتن"
     ],
     [
      "Limit fs,max = (0.350)(196.2) = 68.67 N",
      "الحد الأقصى = 68.67 نيوتن"
     ],
     [
      "With 20.0 N the friction is 20.0 N, with 40.0 N it is 40.0 N",
      "مع 20.0 الاحتكاك 20.0، ومع 40.0 الاحتكاك 40.0"
     ],
     [
      "Sliding starts when the push reaches 68.67 N",
      "الانزلاق يبدأ عند دفع 68.67 نيوتن"
     ]
    ],
    "ans": "(a) 20.0 N left · (b) 40.0 N left · (c) a 68.7 N push",
    "ex": "The friction tracks the push until the limit, then stops growing.",
    "exAr": "الاحتكاك بيمشي مع الدفع لحد الحد وبعدها بيقف."
   },
   {
    "q": "Q27 · Two pushes and a rough floor",
    "qAr": "دفعتين وأرض خشنة",
    "given": "m = 40.0 kg · 90.0 N → · 140 N ← · μs = 0.150",
    "img": "mq2-27.png",
    "steps": [
     [
      "Applied sum = 90.0 − 140 = −50.0 N, so the tendency is leftward",
      "المجموع = −50.0 نيوتن، فالميل لليسار"
     ],
     [
      "Friction must act right: 90.0 + fs − 140 = 0 gives fs = 50.0 N",
      "الاحتكاك لليمين = 50.0 نيوتن"
     ],
     [
      "N = 392.4 N and the limit is 58.86 N",
      "قوة السطح = 392.4 والحد = 58.86 نيوتن"
     ],
     [
      "50.0 N is below the limit, so the box stays at rest",
      "50.0 أقل من الحد فالصندوق بيفضل ساكن"
     ]
    ],
    "ans": "fs = 50.0 N right · the box stays at rest",
    "ex": "Compare the friction needed with the limit, not with the biggest force.",
    "exAr": "قارن الاحتكاك المطلوب بالحد، مش بأكبر قوة."
   },
   {
    "q": "Q28 · An angled pull at the friction limit",
    "qAr": "شد مايل عند حد الاحتكاك",
    "given": "m = 15.0 kg · μs = 0.350 · pull at 25° above horizontal",
    "img": "mq2-28.png",
    "steps": [
     [
      "W = 147.15 N and N = 147.15 − P sin 25°",
      "الوزن = 147.15 وقوة السطح = 147.15 − P sin 25"
     ],
     [
      "At the limit: P cos 25° = 0.350(147.15 − P sin 25°)",
      "عند الحد: P cos 25 = 0.350 × قوة السطح"
     ],
     [
      "P = 48.85 N",
      "الشد = 48.85 نيوتن"
     ],
     [
      "N = 126.50 N and fs = 44.28 N, and N is positive so contact holds",
      "قوة السطح = 126.50 والاحتكاك = 44.28، وقوة السطح موجبة فالتلامس مستمر"
     ]
    ],
    "ans": "P = 48.9 N · N = 127 N up · fs = 44.3 N left · contact holds",
    "ex": "An angled pull lowers the normal force, which lowers the friction limit too.",
    "exAr": "الشد المايل بيقلل قوة السطح، وده بيقلل حد الاحتكاك كمان."
   },
   {
    "q": "Q29 · A box on a 20° ramp",
    "qAr": "صندوق على منحدر 20 درجة",
    "given": "m = 15.0 kg · θ = 20.0° · μs = 0.400",
    "img": "mq2-29.png",
    "steps": [
     [
      "W = 147.15 N",
      "الوزن = 147.15 نيوتن"
     ],
     [
      "N = W cos 20° = 138.28 N",
      "قوة السطح = 138.28 نيوتن"
     ],
     [
      "Needed friction = W sin 20° = 50.33 N uphill",
      "الاحتكاك المطلوب = 50.33 نيوتن لأعلى"
     ],
     [
      "Limit = (0.400)(138.28) = 55.31 N, above 50.33 N, so it stays",
      "الحد = 55.31 أكبر من 50.33 فبيفضل ساكن"
     ]
    ],
    "ans": "N = 138 N · fs = 50.3 N uphill · limit 55.3 N · stays at rest",
    "ex": "On a ramp the friction needed is W sin θ and the limit is μ W cos θ.",
    "exAr": "على المنحدر الاحتكاك المطلوب = W sin θ والحد = μ W cos θ."
   },
   {
    "q": "Q30 · When a ramp is too steep",
    "qAr": "لما المنحدر يبقى شديد",
    "given": "m = 8.00 kg · θ = 30.0° · μs = 0.500",
    "img": "mq2-30.png",
    "steps": [
     [
      "W = 78.48 N",
      "الوزن = 78.48 نيوتن"
     ],
     [
      "N = W cos 30° = 67.97 N",
      "قوة السطح = 67.97 نيوتن"
     ],
     [
      "Rest needs W sin 30° = 39.24 N uphill",
      "الاتزان محتاج 39.24 نيوتن لأعلى"
     ],
     [
      "Limit = (0.500)(67.97) = 33.98 N, below 39.24 N, so it slips downhill",
      "الحد = 33.98 أقل من 39.24 فالبلوكة بتنزلق لتحت"
     ]
    ],
    "ans": "N = 68.0 N · need 39.2 N uphill · limit 34.0 N · slips downhill",
    "ex": "When the needed friction is above the limit, the block slides down the slope.",
    "exAr": "لما الاحتكاك المطلوب يزيد عن الحد، البلوكة بتنزلق لتحت."
   },
   {
    "q": "Q31 · The actual friction (multiple choice)",
    "qAr": "الاحتكاك الفعلي (اختيار من متعدد)",
    "given": "fs,max = 42.0 N · push = 25.0 N right",
    "img": "mq2-31.png",
    "steps": [
     [
      "The push tends to move the block right, so friction points left",
      "الدفع ناحية اليمين فالاحتكاك لليسار"
     ],
     [
      "25.0 − fs = 0 gives fs = 25.0 N",
      "fs = 25.0 نيوتن"
     ],
     [
      "Below the 42.0 N limit, so the answer is B",
      "أقل من الحد 42.0 فالإجابة (ب)"
     ]
    ],
    "ans": "B: 25.0 N to the left",
    "ex": "The maximum friction is only a ceiling, never the answer by default.",
    "exAr": "أقصى احتكاك سقف بس، ومش الإجابة الافتراضية."
   },
   {
    "q": "Q32 · A whole trip in one question",
    "qAr": "رحلة كاملة في سؤال واحد",
    "given": "12.0 m east · 5.00 m west · t = 14.0 s",
    "img": "mq2-32.png",
    "steps": [
     [
      "Distance = 12.0 + 5.00 = 17.0 m",
      "المسافة = 17.0 متر"
     ],
     [
      "Δx = +12.0 − 5.00 = +7.00 m east",
      "الإزاحة = +7.00 متر شرقًا"
     ],
     [
      "Average speed = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>17.0</span><span style='padding:0 4px'>14.0</span></span> = 1.21 m/s",
      "السرعة المتوسطة = 1.21 م/ث"
     ],
     [
      "Average velocity = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>7.00</span><span style='padding:0 4px'>14.0</span></span> = 0.500 m/s east",
      "السرعة المتجهة = 0.500 م/ث شرقًا"
     ]
    ],
    "ans": "(a) 17.0 m and 7.00 m east · (b) 1.21 m/s and 0.500 m/s east",
    "ex": "Both averages divide by the same time, but only the velocity uses the displacement.",
    "exAr": "الاتنين بيقسموا على نفس الزمن، لكن السرعة المتجهة بتستخدم الإزاحة."
   },
   {
    "q": "Q33 · Resolve, add, then find the angle",
    "qAr": "حلّل واجمع وبعدين هات الزاوية",
    "given": "70.0 N at 30° ↗ · 25.0 N ←",
    "img": "mq2-33.png",
    "steps": [
     [
      "Fx = 70.0 cos 30° = +60.62 N, Fy = +35.0 N",
      "المركبات +60.62 و+35.0 نيوتن"
     ],
     [
      "Rx = 60.62 − 25.0 = +35.62 N, Ry = +35.0 N",
      "المحصلة +35.62 و+35.0 نيوتن"
     ],
     [
      "R = √(35.62² + 35.0²) = 49.9 N",
      "المحصلة = 49.9 نيوتن"
     ],
     [
      "θ = tan⁻¹(<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>35.0</span><span style='padding:0 4px'>35.62</span></span>) = 44.5°",
      "الزاوية = 44.5 درجة"
     ]
    ],
    "ans": "(a) (+60.6, +35.0) N · (b) (+35.6, +35.0) N · (c) 49.9 N at 44.5°",
    "ex": "Near-equal components give an angle near 45°, which is a useful sanity check.",
    "exAr": "مركبات متقاربة بتدي زاوية قريبة من 45، وده اختبار سريع للمعقولية."
   },
   {
    "q": "Q34 · Moments at three points of a bar",
    "qAr": "عزوم عند تلات نقط على ساق",
    "given": "A: 24.0 N ↓ at 1.50 m left · B: 18.0 N ↓ at 0.800 m right · C: 12.0 N ↑ at 2.40 m right",
    "img": "mq2-34.png",
    "steps": [
     [
      "At A: +(24.0)(1.50) = +36.0 N·m",
      "عند A: +36.0 نيوتن·متر"
     ],
     [
      "At B: −(18.0)(0.800) = −14.4 N·m",
      "عند B: −14.4 نيوتن·متر"
     ],
     [
      "At C: +(12.0)(2.40) = +28.8 N·m",
      "عند C: +28.8 نيوتن·متر"
     ],
     [
      "Total: +36.0 − 14.4 + 28.8 = +50.4 N·m",
      "المجموع = +50.4 نيوتن·متر"
     ]
    ],
    "ans": "+36.0, −14.4 and +28.8 N·m · total +50.4 N·m, counterclockwise",
    "ex": "Fix the sign rule once, then every force follows the same rule.",
    "exAr": "حدد قاعدة الإشارة مرة، وبعدها كل قوة بتمشي على نفس القاعدة."
   },
   {
    "q": "Q35 · Does the box move?",
    "qAr": "الصندوق هيتحرك ولا لأ؟",
    "given": "m = 18.0 kg · μs = 0.250 · P = 35.0 N →",
    "img": "mq2-35.png",
    "steps": [
     [
      "N = 18.0 × 9.81 = 176.58 N",
      "قوة السطح = 176.58 نيوتن"
     ],
     [
      "fs,max = (0.250)(176.58) = 44.145 N",
      "أقصى احتكاك = 44.145 نيوتن"
     ],
     [
      "Assume rest: 35.0 − fs = 0 gives fs = 35.0 N left",
      "بافتراض السكون: fs = 35.0 نيوتن يسار"
     ],
     [
      "35.0 N is below 44.145 N, so it stays at rest",
      "35.0 أقل من 44.145 فبيفضل ساكن"
     ]
    ],
    "ans": "(a) N = 177 N up, fs,max = 44.1 N · (b) fs = 35.0 N left, stays at rest",
    "ex": "The test is always: required friction against the limit.",
    "exAr": "الاختبار دايمًا: الاحتكاك المطلوب مقابل الحد."
   }
  ]
 },
 "mechanics-q3": {
  "titleAr": "Rotor Atlas — مراجعة بالحل",
  "detail": "مراجعة مسائل Rotor Atlas (٢٢ مسألة) — المسألة بصورتها ومعطياتها، والحل كامل خطوة بخطوة.",
  "review": [
   {
    "q": "Name each marked feature A, B, C and D of the rotor.",
    "qAr": "سمّي كل جزء معلّم A و B و C و D في الدوّار.",
    "given": "Word bank: diameter · axis of rotation · radius · circular path",
    "img": "q3-geometry.jpg",
    "steps": [
     [
      "A crosses the centre from rim to rim: diameter",
      "A بيعدّي من المركز من طرف لطرف: القطر"
     ],
     [
      "B runs from the centre to the rim: radius",
      "B من المركز للطرف: نصف القطر"
     ],
     [
      "C is the line the centre turns about: axis",
      "C هو الخط اللي المركز بيلف حوله: المحور"
     ],
     [
      "D is the rim the sample follows: circular path",
      "D هي الحافة اللي العينة بتمشي عليها: المسار الدائري"
     ]
    ],
    "ans": "A: diameter · B: radius · C: axis of rotation · D: circular path",
    "ex": "The diameter passes through the centre, the radius stops at it, and the axis is the point everything turns about.",
    "exAr": "القطر بيعدّي من المركز، ونصف القطر بيقف عنده، والمحور هو النقطة اللي كل حاجة بتلف حولها."
   },
   {
    "q": "The point moves counterclockwise. Name arrows A and B and the point C.",
    "qAr": "النقطة بتتحرك عكس عقارب الساعة. سمّي السهمين A و B والنقطة C.",
    "given": "Word bank: instantaneous velocity · centripetal acceleration · rotation axis",
    "img": "q3-arrows.jpg",
    "steps": [
     [
      "A lies along the tangent: velocity",
      "A مماس للحافة: السرعة اللحظية"
     ],
     [
      "B points at the centre: centripetal acceleration",
      "B ناحية المركز: عجلة الجذب المركزي"
     ],
     [
      "C is the point it turns about: rotation axis",
      "C هي نقطة الدوران: المحور"
     ]
    ],
    "ans": "A: instantaneous velocity · B: centripetal acceleration · C: rotation axis",
    "ex": "The velocity is always tangent, and the acceleration is always perpendicular to it, pointing inward.",
    "exAr": "السرعة دايمًا مماسية، والتسارع عمودي عليها وناحية الداخل."
   },
   {
    "q": "Match each letter to a term, then write the equation that links the two straight lengths.",
    "qAr": "وصّل كل حرف بمصطلحه، وبعدها اكتب المعادلة اللي تربط الطولين المستقيمين.",
    "given": "Word bank: radius · diameter · circumference",
    "img": "q3-measure.jpg",
    "steps": [
     [
      "A passes through the centre: diameter",
      "A بيعدّي من المركز: القطر"
     ],
     [
      "B runs from the centre to the rim: radius",
      "B من المركز للطرف: نصف القطر"
     ],
     [
      "C is the whole rim: circumference",
      "C هي الحافة كلها: المحيط"
     ],
     [
      "Two radii make one diameter: D = 2r",
      "نصف قطر + نصف قطر = قطر: D = 2r"
     ]
    ],
    "ans": "A: diameter · B: radius · C: circumference · D = 2r",
    "ex": "One turn of the sample covers the whole rim, so the path length is C = 2 pi r.",
    "exAr": "اللفة الواحدة بتغطي الحافة كلها، فطول المسار = 2 ط r."
   },
   {
    "q": "Label A and B, and give the SI unit of each quantity.",
    "qAr": "سمّي A و B، واكتب وحدة القياس الدولية لكل كمية.",
    "given": "A: time for one turn · B: turns in one second",
    "img": "q3-timing.jpg",
    "steps": [
     [
      "A is the time of one turn: period, in seconds",
      "A زمن اللفة: الزمن الدوري، بالثانية"
     ],
     [
      "B counts the turns each second: frequency, in hertz",
      "B بيعد اللفات في الثانية: التردد، بالهرتز"
     ]
    ],
    "ans": "A: period (s) · B: frequency (Hz)",
    "ex": "Period and frequency are inverses, so a longer turn means a lower frequency.",
    "exAr": "الزمن الدوري والتردد معكوسين، فلفة أطول معناها تردد أقل."
   },
   {
    "q": "Find the frequency in hertz and the time for one complete revolution.",
    "qAr": "احسب التردد بالهرتز والزمن اللازم للفة كاملة.",
    "given": "1,200 rpm",
    "img": "q3-rotor.jpg",
    "steps": [
     [
      "f = 1,<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>200</span><span style='padding:0 4px'>60</span></span> = 20 Hz",
      "التردد = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>1200</span><span style='padding:0 4px'>60</span></span> = 20 هرتز"
     ],
     [
      "T = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>1</span><span style='padding:0 4px'>20</span></span> = 0.050 s",
      "الزمن الدوري = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>1</span><span style='padding:0 4px'>20</span></span> = 0.050 ثانية"
     ]
    ],
    "ans": "f = 20 Hz · T = 0.050 s",
    "ex": "Divide by 60 first: every later formula needs hertz, not revolutions per minute.",
    "exAr": "اقسم على 60 الأول: كل القوانين بعد كده محتاجة هرتز مش لفة كل دقيقة."
   },
   {
    "q": "Calculate the linear speed of the marked sample along its path.",
    "qAr": "احسب السرعة الخطية للعينة المعلّمة على مسارها.",
    "given": "r = 0.10 m · f = 8.0 Hz",
    "img": "q3-rotor.jpg",
    "steps": [
     [
      "v = 2 pi r f = 2 pi (0.10)(8.0)",
      "السرعة = 2 ط × 0.10 × 8.0"
     ],
     [
      "One circumference is covered every turn",
      "محيط واحد بيتغطى في كل لفة"
     ],
     [
      "v = 5.03 m/s",
      "السرعة = 5.03 متر لكل ثانية"
     ]
    ],
    "ans": "v = 5.03 m/s",
    "ex": "The speed along the path is a distance divided by time: 2 pi r each turn.",
    "exAr": "سرعة المسار مسافة على زمن: 2 ط r في كل لفة."
   },
   {
    "q": "Find the size of the centripetal acceleration and its direction.",
    "qAr": "احسب مقدار عجلة الجذب المركزي واتجاهها.",
    "given": "r = 0.12 m · f = 10 Hz",
    "img": "q3-rotor.jpg",
    "steps": [
     [
      "a = 4 pi squared r f squared = 4 pi squared (0.12)(100)",
      "العجلة = 4 ط تربيع × 0.12 × 100"
     ],
     [
      "a = 474 m/s²",
      "العجلة = 474 متر لكل ثانية تربيع"
     ],
     [
      "The arrow points inward, toward the axis",
      "السهم ناحية الداخل ناحية المحور"
     ]
    ],
    "ans": "a = 474 m/s², directed inward toward the axis",
    "ex": "The frequency is squared in this formula, so doubling it multiplies the acceleration by four.",
    "exAr": "التردد مربع في القانون، فمضاعفته بتضرب العجلة في أربعة."
   },
   {
    "q": "Calculate the inward resultant force on the sample and mark its direction.",
    "qAr": "احسب القوة المحصلة الداخلية على العينة وحدّد اتجاهها.",
    "given": "m = 0.020 kg · v = 5.0 m/s · r = 0.10 m",
    "img": "q3-rotor.jpg",
    "steps": [
     [
      "F = m v <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>squared</span><span style='padding:0 4px'>r</span></span> = 0.020<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>(25)</span><span style='padding:0 4px'>0.10</span></span>",
      "القوة = 0.020 × <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>25</span><span style='padding:0 4px'>0.10</span></span>"
     ],
     [
      "F = 5.0 N",
      "القوة = 5.0 نيوتن"
     ],
     [
      "Direction: inward, toward the axis",
      "الاتجاه: ناحية الداخل ناحية المحور"
     ]
    ],
    "ans": "F = 5.0 N, inward toward the axis",
    "ex": "The speed is squared before multiplying by the mass.",
    "exAr": "السرعة بتتربع قبل ما تتضرب في الكتلة."
   },
   {
    "q": "Work out the frequency, path speed, acceleration and inward force.",
    "qAr": "احسب التردد وسرعة المسار والعجلة والقوة الداخلية.",
    "given": "m = 0.025 kg · r = 0.10 m · 1,800 rpm",
    "img": "q3-rotor.jpg",
    "steps": [
     [
      "f = 1,<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>800</span><span style='padding:0 4px'>60</span></span> = 30 Hz",
      "التردد = 30 هرتز"
     ],
     [
      "v = 2 pi r f = 18.85 m/s",
      "السرعة = 18.85 متر لكل ثانية"
     ],
     [
      "a = 4 pi squared r f squared = 3,553 m/s²",
      "العجلة = 3,553 متر لكل ثانية تربيع"
     ],
     [
      "F = m a = 88.8 N",
      "القوة = 88.8 نيوتن"
     ]
    ],
    "ans": "f = 30 Hz · v = 18.85 m/s · a = 3,553 m/s² · F = 88.8 N",
    "ex": "One chain of four steps, each feeding the next; round only at the end.",
    "exAr": "سلسلة من أربع خطوات كل واحدة بتغذي اللي بعدها، وقرّب في الآخر بس."
   },
   {
    "q": "Find the number of revolutions each second and the period in milliseconds.",
    "qAr": "احسب عدد اللفات في الثانية والزمن الدوري بالمللي ثانية.",
    "given": "900 rpm",
    "img": "q3-rotor.jpg",
    "steps": [
     [
      "f = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>900</span><span style='padding:0 4px'>60</span></span> = 15 Hz",
      "التردد = 15 هرتز"
     ],
     [
      "T = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>1</span><span style='padding:0 4px'>15</span></span> s = 0.0667 s",
      "الزمن الدوري = 0.0667 ثانية"
     ],
     [
      "T = 66.7 ms",
      "الزمن الدوري = 66.7 مللي ثانية"
     ]
    ],
    "ans": "f = 15 Hz · T = 66.7 ms",
    "ex": "One second is 1,000 ms, so a period in seconds is multiplied by 1,000.",
    "exAr": "الثانية = 1000 مللي ثانية، فالزمن بالثواني بيتضرب في 1000."
   },
   {
    "q": "Find the distance covered in one turn, then use it to get the speed.",
    "qAr": "احسب المسافة المقطوعة في لفة واحدة، وبعدها استخدمها لحساب السرعة.",
    "given": "r = 0.080 m · f = 25 Hz",
    "img": "q3-rotor.jpg",
    "steps": [
     [
      "C = 2 pi r = 2 pi (0.080) = 0.503 m",
      "المحيط = 0.503 متر"
     ],
     [
      "v = C f = 0.503 × 25 = 12.6 m/s",
      "السرعة = 0.503 × 25 = 12.6 متر لكل ثانية"
     ]
    ],
    "ans": "C = 0.503 m · v = 12.6 m/s",
    "ex": "Distance per turn times turns per second gives the speed, the same as v = 2 pi r f.",
    "exAr": "المسافة في اللفة × عدد اللفات في الثانية = السرعة، ونفس نتيجة القانون."
   },
   {
    "q": "Calculate the centripetal acceleration and draw its vector at the marked position.",
    "qAr": "احسب عجلة الجذب المركزي وارسم متجهها عند الموضع المعلّم.",
    "given": "v = 6.0 m/s · r = 0.30 m",
    "img": "q3-rotor.jpg",
    "steps": [
     [
      "a = v <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>squared</span><span style='padding:0 4px'>r</span></span> = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>36</span><span style='padding:0 4px'>0.30</span></span>",
      "العجلة = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>36</span><span style='padding:0 4px'>0.30</span></span>"
     ],
     [
      "a = 120 m/s²",
      "العجلة = 120 متر لكل ثانية تربيع"
     ],
     [
      "Direction: inward, toward the centre",
      "الاتجاه: ناحية الداخل ناحية المركز"
     ]
    ],
    "ans": "a = 120 m/s², inward toward the centre",
    "ex": "When the speed is given, no frequency is needed: use v squared over r directly.",
    "exAr": "لو السرعة معطاة مفيش داعي للتردد: استخدم مربع السرعة على نصف القطر على طول."
   },
   {
    "q": "Find the frequency, path speed, acceleration and inward force. Name the interaction that turns the tube and one limit from the manual.",
    "qAr": "احسب التردد وسرعة المسار والعجلة والقوة. سمّي التفاعل اللي بيلف الأنبوبة وحد واحد من الدليل.",
    "given": "m = 0.020 kg · r = 0.12 m · 1,500 rpm",
    "img": "q3-rotor.jpg",
    "steps": [
     [
      "f = 1,<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>500</span><span style='padding:0 4px'>60</span></span> = 25 Hz and v = 2 pi r f = 18.85 m/s",
      "التردد = 25 هرتز والسرعة = 18.85"
     ],
     [
      "a = 4 pi squared r f squared = 2,961 m/s²",
      "العجلة = 2,961"
     ],
     [
      "F = m a = 59.2 N",
      "القوة = 59.2 نيوتن"
     ],
     [
      "The holder's contact force turns the tube; the manual caps the rpm",
      "قوة التلامس من الحامل بيلف الأنبوبة، والدليل بيحدد أقصى لفات"
     ]
    ],
    "ans": "f = 25 Hz · v = 18.85 m/s · a = 2,961 m/s² · F = 59.2 N · contact force from the holder, and the manual caps the rpm",
    "ex": "The centripetal force is always provided by a real interaction, and a calculation never sets a safe speed.",
    "exAr": "القوة الجاذبة دايمًا بيديها تفاعل حقيقي، والحساب مش بيحدد سرعة آمنة."
   },
   {
    "q": "With the radius fixed, does the inward acceleration rise or fall? Give the ratio of B to A.",
    "qAr": "بنصف قطر ثابت، العجلة بتزيد ولا بتقل؟ واكتب النسبة بين B و A.",
    "given": "A: 10 Hz · B: 15 Hz",
    "img": "q3-scaling.jpg",
    "steps": [
     [
      "a goes with f squared, so the ratio is the square of the frequency ratio",
      "العجلة بتتناسب مع مربع التردد، فالنسبة هي مربع نسبة الترددين"
     ],
     [
      "ratio = (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>15</span><span style='padding:0 4px'>10</span></span>) squared = 2.25",
      "النسبة = (<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>15</span><span style='padding:0 4px'>10</span></span>) تربيع = 2.25"
     ]
    ],
    "ans": "<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>aB</span><span style='padding:0 4px'>aA</span></span> = 2.25, so the acceleration rises by 125%",
    "ex": "A ratio of 2.25 means the value grew by 1.25, which is 125%.",
    "exAr": "نسبة 2.25 معناها إن القيمة زادت 1.25 يعني 125%."
   },
   {
    "q": "Mass and radius fixed: find the change in acceleration and in force as a ratio of B to A.",
    "qAr": "الكتلة ونصف القطر ثابتين: احسب التغير في العجلة والقوة كنسبة B لـ A.",
    "given": "A: v · B: 2v",
    "img": "q3-scaling.jpg",
    "steps": [
     [
      "a goes with v squared, so doubling v gives four times",
      "العجلة بتتناسب مع مربع السرعة، فمضاعفة السرعة بتدي 4"
     ],
     [
      "F = m a, so the force takes the same ratio",
      "القوة = الكتلة × العجلة، فبتاخد نفس النسبة"
     ]
    ],
    "ans": "Both ratios are 4",
    "ex": "Square the factor on the speed before applying it to the acceleration or the force.",
    "exAr": "ربّع معامل السرعة قبل ما تطبقه على العجلة أو القوة."
   },
   {
    "q": "Both panels have the same linear speed. How does the inward acceleration change, and why?",
    "qAr": "اللوحتين بنفس السرعة الخطية. العجلة بتتغير إزاي، وليه؟",
    "given": "A: r · B: 2r",
    "img": "q3-scaling.jpg",
    "steps": [
     [
      "a = v <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>squared</span><span style='padding:0 4px'>r</span></span> at a fixed v",
      "العجلة = مربع <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>السرعة</span><span style='padding:0 4px'>نصف</span></span> القطر عند سرعة ثابتة"
     ],
     [
      "Doubling r halves the acceleration",
      "مضاعفة نصف القطر بتنصّف العجلة"
     ]
    ],
    "ans": "<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>aB</span><span style='padding:0 4px'>aA</span></span> = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>1</span><span style='padding:0 4px'>2</span></span>: the acceleration halves when the radius doubles",
    "ex": "The radius sits under the line, so a bigger radius means a gentler turn.",
    "exAr": "نصف القطر في المقام، فنصف قطر أكبر يعني لفة أهدى."
   },
   {
    "q": "Both panels turn at the same frequency. Compare the path speed and the inward acceleration.",
    "qAr": "اللوحتين بيدوروا بنفس التردد. قارن سرعة المسار والعجلة.",
    "given": "A: r · B: 2r",
    "img": "q3-scaling.jpg",
    "steps": [
     [
      "v = 2 pi r f and a = 4 pi squared r f squared",
      "السرعة والعجلة قوانينهم فيها نصف القطر"
     ],
     [
      "Both go with r, so both double",
      "الاتنين بيتناسبوا مع نصف القطر، فالاتنين بيتضاعفوا"
     ]
    ],
    "ans": "<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>vB</span><span style='padding:0 4px'>vA</span></span> = 2 and <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>aB</span><span style='padding:0 4px'>aA</span></span> = 2",
    "ex": "At a fixed frequency the radius is the only thing changing, and both formulas carry it once.",
    "exAr": "عند تردد ثابت نصف القطر هو المتغير الوحيد، والقانونين فيهم نصف القطر مرة واحدة."
   },
   {
    "q": "Radius and frequency fixed. What happens to path speed, acceleration and the required force?",
    "qAr": "نصف القطر والتردد ثابتين. بيحصل إيه في سرعة المسار والعجلة والقوة؟",
    "given": "A: m · B: 2m",
    "img": "q3-scaling.jpg",
    "steps": [
     [
      "v and a depend on r and f only",
      "السرعة والعجلة بيعتمدوا على نصف القطر والتردد بس"
     ],
     [
      "F = m a, so the force doubles",
      "القوة = الكتلة × العجلة، فبتتضاعف"
     ]
    ],
    "ans": "Speed and acceleration stay the same; the inward force doubles",
    "ex": "Mass never changes the kinematics; it only changes the force needed.",
    "exAr": "الكتلة مبتغيرش الحركة، بتغير القوة المطلوبة بس."
   },
   {
    "q": "At the same radius one turn now takes twice as long. How do frequency, speed and acceleration change?",
    "qAr": "بنفس نصف القطر اللفة بقت بتاخد ضعف الزمن. التردد والسرعة والعجلة بيتغيروا إزاي؟",
    "given": "A: T · B: 2T",
    "img": "q3-scaling.jpg",
    "steps": [
     [
      "f = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>1</span><span style='padding:0 4px'>T</span></span>, so the frequency halves",
      "التردد = <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>1</span><span style='padding:0 4px'>الزمن،</span></span> فبيقل للنص"
     ],
     [
      "Speed halves with it",
      "السرعة بتقل للنص معاها"
     ],
     [
      "Acceleration goes with f squared, so it falls to a quarter",
      "العجلة بتتناسب مع مربع التردد، فبتنزل للربع"
     ]
    ],
    "ans": "Frequency and speed each halve; the acceleration falls to one quarter",
    "ex": "Doubling the period halves f, and the square of one half is one quarter.",
    "exAr": "مضاعفة الزمن بتنصّف التردد، ومربع النص = الربع."
   },
   {
    "q": "Radius and mass fixed: find the ratio of the inward forces.",
    "qAr": "نصف القطر والكتلة ثابتين: احسب نسبة القوتين الداخليتين.",
    "given": "A: v · B: 3v",
    "img": "q3-scaling.jpg",
    "steps": [
     [
      "F = m v <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>squared</span><span style='padding:0 4px'>r</span></span>",
      "القوة = الكتلة × مربع <span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>السرعة</span><span style='padding:0 4px'>نصف</span></span> القطر"
     ],
     [
      "v triples, so F goes up nine times",
      "السرعة بتتلات، فالقوة بتزيد تسع مرات"
     ]
    ],
    "ans": "<span class='fr' style='display:inline-flex;flex-direction:column;vertical-align:-0.5em;text-align:center;line-height:1.15;margin:0 2px'><span style='border-bottom:1.4px solid currentColor;padding:0 4px'>FB</span><span style='padding:0 4px'>FA</span></span> = 9",
    "ex": "The force follows the square of the speed, so three times the speed is nine times the force.",
    "exAr": "القوة بتتبع مربع السرعة، فتلات أضعاف السرعة = تسع أضعاف القوة."
   },
   {
    "q": "At a fixed radius, how do the period and the inward acceleration change? Give the ratio of B to A for each.",
    "qAr": "بنصف قطر ثابت، الزمن الدوري والعجلة بيتغيروا إزاي؟ واكتب النسبة لكل واحدة.",
    "given": "A: 1,800 rpm · B: 900 rpm",
    "img": "q3-scaling.jpg",
    "steps": [
     [
      "Half the speed means half the frequency",
      "نص السرعة يعني نص التردد"
     ],
     [
      "Half the frequency doubles the period and quarters the acceleration",
      "نص التردد بيضاعف الزمن ويربّع العجلة للربع"
     ]
    ],
    "ans": "The period doubles; the acceleration falls to one quarter",
    "ex": "Halving rpm halves f, so T doubles and a drops by two squared.",
    "exAr": "نص اللفات بينصّف التردد، فالزمن بيتضاعف والعجلة بتنزل بمربع 2."
   },
   {
    "q": "At the marked position a tube moves counterclockwise. Which arrow is the inward resultant, and why is a second inward arrow wrong?",
    "qAr": "عند الموضع المعلّم الأنبوبة بتتحرك عكس عقارب الساعة. أنهي سهم هو المحصلة الداخلية، وليه سهم تاني للداخل غلط؟",
    "given": "Counterclockwise motion · arrows A, B and the point C",
    "img": "q3-arrows.jpg",
    "steps": [
     [
      "Only B points from the sample toward the axis",
      "بس B اللي جاي من العينة ناحية المحور"
     ],
     [
      "The contact force is already the resultant",
      "قوة التلامس لوحدها هي المحصلة"
     ],
     [
      "A second inward arrow counts the same force twice",
      "سهم تاني للداخل بيحسب نفس القوة مرتين"
     ]
    ],
    "ans": "B points inward; a second inward arrow double counts the same force",
    "ex": "Name the interaction that supplies the inward force instead of drawing a new arrow.",
    "exAr": "سمّي التفاعل اللي بيدي القوة للداخل بدل ما ترسم سهم جديد."
   }
  ]
 }
};
  Object.keys(M).forEach(function (id) {
    var L = LESSONS[id] = LESSONS[id] || {};
    L.titleAr = M[id].titleAr;
    L.detail = M[id].detail;
    L.review = M[id].review;
  });
})();
