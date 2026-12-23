// مسار — بيانات المنهج (من مكتبة أحمد فؤاد)
const SUBJECTS = [
 {
  "id": "math",
  "name": "Mathematics",
  "code": "AHST 102",
  "color": "#5B6ABF",
  "num": "01",
  "count": 0
 },
 {
  "id": "infection",
  "name": "Infection Control",
  "code": "AHST 116",
  "color": "#2E8B7A",
  "num": "02",
  "count": 7
 },
 {
  "id": "quality",
  "name": "مقدمة إلى علم الجودة",
  "code": "EPNU 106",
  "color": "#C77D2E",
  "num": "03",
  "count": 8
 },
 {
  "id": "chem",
  "name": "General Chemistry",
  "code": "AHST 105",
  "color": "#7A5BBF",
  "num": "04",
  "count": 9
 },
 {
  "id": "anatomy",
  "name": "Anatomy & Histology",
  "code": "AHST 111",
  "color": "#B23A48",
  "num": "05",
  "count": 12
 },
 {
  "id": "physics",
  "name": "Physics",
  "code": "AHST 101",
  "color": "#2C6E9B",
  "num": "06",
  "count": 9
 },
 {
  "id": "mechanics",
  "name": "Mechanics",
  "code": "AHST 104",
  "color": "#D9553A",
  "num": "07",
  "count": 10
 },
 {
  "id": "rights",
  "name": "حقوق الإنسان",
  "code": "EPNU 107",
  "color": "#3F7D4E",
  "num": "08",
  "count": 7
 }
];
const FILES = [
 {
  "id": "anatomy-l1",
  "subject": "anatomy",
  "part": "lectures",
  "title": "Lecture 1: The Urinary System (Kidneys & Nephron)",
  "detail": "Anatomy atlas-style study deck: kidney, nephron, ADH, RAAS, quiz",
  "slides": 30,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/3-Anatomy_Lecture1_Urinary_System.pptx",
  "file": "Anatomy_Lecture1_Urinary_System.pptx"
 },
 {
  "id": "anatomy-l2",
  "subject": "anatomy",
  "part": "lectures",
  "title": "Lecture 2: The Stomach",
  "detail": "Location, parts, wall layers, gastric cells and functions",
  "slides": 29,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-Anatomy_Lecture2_Stomach.pptx",
  "file": "Anatomy_Lecture2_Stomach.pptx"
 },
 {
  "id": "anatomy-l3",
  "subject": "anatomy",
  "part": "lectures",
  "title": "Lecture 3: The Pancreas",
  "detail": "Pancreas anatomy, enzymes, insulin vs glucagon, 5-question quiz, cartoon style",
  "slides": 31,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-Anatomy_Lecture3_Pancreas.pptx",
  "file": "Anatomy_Lecture3_Pancreas.pptx"
 },
 {
  "id": "anatomy-l4",
  "subject": "anatomy",
  "part": "lectures",
  "title": "Lecture 4: Liver & Intestines",
  "detail": "Liver, small and large intestine, wall layers, comparison table, 5-question quiz, cartoon style",
  "slides": 29,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-Anatomy_Lecture4_Liver_Intestines.pptx",
  "file": "Anatomy_Lecture4_Liver_Intestines.pptx"
 },
 {
  "id": "anatomy-l7",
  "subject": "anatomy",
  "part": "lectures",
  "title": "Lecture 5: Skeletal System (Bone Voyage)",
  "detail": "Skeleton, ribs, vertebral column, limbs, pelvis, 8-question quiz",
  "slides": 31,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-Anatomy_Lecture7_Skeletal_System.pptx",
  "file": "Anatomy_Lecture7_Skeletal_System.pptx"
 },
 {
  "id": "anatomy-l6",
  "subject": "anatomy",
  "part": "lectures",
  "title": "Lecture 6: Anatomy of the Brain (Mission Control)",
  "detail": "Skull, meninges, CSF, cerebrum, cerebellum, brainstem, four lobes, quizzes / تشريح الدماغ",
  "slides": 74,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-Anatomy_Lecture6_Brain_v5.pptx",
  "file": "1-Anatomy_Lecture6_Brain_v5.pptx"
 },
 {
  "id": "anatomy-s1",
  "subject": "anatomy",
  "part": "section",
  "title": "Section 1: Circulatory System & Role of Blood Vessels",
  "detail": "Heart, blood and vessels; arteries, capillaries, veins; arm veins and the median cubital vein; 3 quizzes",
  "slides": 28,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/5-Anatomy_Section1_Circulatory.pptx",
  "file": "Anatomy_Section1_Circulatory.pptx"
 },
 {
  "id": "anatomy-s2",
  "subject": "anatomy",
  "part": "section",
  "title": "Section 2: Blood Sampling (Phlebotomy) & Superficial Veins of the Arm",
  "detail": "Blood sampling tools, the 10 steps, needle angle, arm veins, quizzes",
  "slides": 34,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/6-Anatomy_Section2_Blood_Sampling.pptx",
  "file": "Anatomy_Section2_Blood_Sampling.pptx"
 },
 {
  "id": "anatomy-s3",
  "subject": "anatomy",
  "part": "section",
  "title": "Section 3: Histology & The Light Microscope",
  "detail": "Histology basics and how the light microscope works",
  "slides": 40,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/7-Anatomy_Section3_Histology_Microscope.pptx",
  "file": "Anatomy_Section3_Histology_Microscope.pptx"
 },
 {
  "id": "anatomy-s4",
  "subject": "anatomy",
  "part": "section",
  "title": "Section 4: The Aorta",
  "detail": "The aorta: parts, branches and structure",
  "slides": 52,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/8-Anatomy_Section4_Aorta.pptx",
  "file": "Anatomy_Section4_Aorta.pptx"
 },
 {
  "id": "anatomy-q1",
  "subject": "anatomy",
  "part": "questions",
  "title": "Practical Revision: Anatomy Practical Questions",
  "detail": "108 slides: 52 solved questions (vessels, arm veins, histology, aorta, venipuncture), microscope label exercise, one-slide cheat sheet / مراجعة العملي تشريح عام",
  "slides": 108,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-anatomy-practical-v7/Anatomy_Practical_Revision_v7.pptx",
  "file": "Anatomy_Practical_Revision_v7.pptx"
 },
 {
  "id": "anatomy-q2",
  "subject": "anatomy",
  "part": "questions",
  "title": "Final Revision: Anatomy Final Questions",
  "detail": "178 slides: 138 solved questions, 11 figure pages with tap-to-reveal labels, a mock exam and a one-slide cheat sheet / أسئلة الفاينال أناتومي",
  "slides": 178,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-anatomy-final-revision/Anatomy_Final_Revision.pptx",
  "file": "Anatomy_Final_Revision.pptx"
 },
 {
  "id": "quality-l1",
  "subject": "quality",
  "part": "lectures",
  "title": "المحاضرة ١ — الجودة",
  "detail": "The Quality Studio show: course specs, what quality means, pioneers (Deming, Crosby, Feigenbaum, Juran), PDCA, quizzes and review",
  "slides": 51,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/2-Quality_Lecture1_Studio.pptx",
  "file": "Quality_Lecture1_Studio.pptx"
 },
 {
  "id": "quality-l2",
  "subject": "quality",
  "part": "lectures",
  "title": "المحاضرة ٠ — الجودة",
  "detail": "The Pioneers Museum: Deming, Juran, Crosby, Feigenbaum, Shewhart, Ishikawa, PDCA, fishbone, quizzes and review",
  "slides": 53,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/4-Quality_Lecture2_Museum.pptx",
  "file": "Quality_Lecture2_Museum.pptx"
 },
 {
  "id": "quality-l3",
  "subject": "quality",
  "part": "lectures",
  "title": "المحاضرة ٢ — الجودة",
  "detail": "The Quality Planet Mission: definitions, the 7 dimensions, TQM, principles, quality policy, glossary, quizzes and review",
  "slides": 59,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-Quality_Lecture3_Space.pptx",
  "file": "Quality_Lecture3_Space.pptx"
 },
 {
  "id": "quality-l4",
  "subject": "quality",
  "part": "lectures",
  "title": "المحاضرة ٠ — الجودة",
  "detail": "The Self-Study Clinic: self-evaluation, goals, SWOT, data tools, methodology, quizzes and review",
  "slides": 46,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-Quality_Lecture4_Clinic.pptx",
  "file": "Quality_Lecture4_Clinic.pptx"
 },
 {
  "id": "quality-l5",
  "subject": "quality",
  "part": "lectures",
  "title": "المحاضرة ٣ — الجودة",
  "detail": "The Self-Study Construction Site: self-study definition, goals, SWOT, data tools, institutional and educational standards, quizzes and review",
  "slides": 41,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-Quality_Lecture5_Construction.pptx",
  "file": "Quality_Lecture5_Construction.pptx"
 },
 {
  "id": "quality-l6",
  "subject": "quality",
  "part": "lectures",
  "title": "المحاضرة ٠ — الجودة",
  "detail": "The Standards Cup Final: institutional accreditation standards, capacity and effectiveness, quizzes and review",
  "slides": 43,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-Quality_Lecture6_Football.pptx",
  "file": "Quality_Lecture6_Football.pptx"
 },
 {
  "id": "quality-l7",
  "subject": "quality",
  "part": "lectures",
  "title": "المحاضرة ٤ — الجودة",
  "detail": "The Strategic Planning Quest: planning as a system, inputs, processes, outputs, internal and external variables, quizzes and review",
  "slides": 41,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-Quality_Lecture7_Arcade.pptx",
  "file": "Quality_Lecture7_Arcade.pptx"
 },
 {
  "id": "quality-l8",
  "subject": "quality",
  "part": "lectures",
  "title": "المحاضرة ٠ — الجودة",
  "detail": "The Case File: strategic planning process, SWOT, internal and external environment analysis, quizzes and review",
  "slides": 50,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-Quality_Lecture8_CaseFile.pptx",
  "file": "Quality_Lecture8_CaseFile.pptx"
 },
 {
  "id": "rights-l1",
  "subject": "rights",
  "part": "lectures",
  "title": "المحاضرة ١ — حقوق الإنسان",
  "detail": "The Dignity Passport: concept, characteristics, origins, two generations of rights, quizzes and review",
  "slides": 41,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-HumanRights_Lecture1_Passport.pptx",
  "file": "HumanRights_Lecture1_Passport.pptx"
 },
 {
  "id": "rights-l2",
  "subject": "rights",
  "part": "lectures",
  "title": "المحاضرة ٠ — حقوق الإنسان",
  "detail": "The Declaration Tower: the Universal Declaration, the International Bill of Rights, the civil and political covenant, quizzes and review",
  "slides": 38,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-HumanRights_Lecture2_Tower.pptx",
  "file": "HumanRights_Lecture2_Tower.pptx"
 },
 {
  "id": "rights-l3",
  "subject": "rights",
  "part": "lectures",
  "title": "المحاضرة ٢ — حقوق الإنسان",
  "detail": "The Dignity Garden: economic, social and cultural rights, progressive realization, CEDAW, CRC, CAT, quizzes and review",
  "slides": 37,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-HumanRights_Lecture3_Garden.pptx",
  "file": "HumanRights_Lecture3_Garden.pptx"
 },
 {
  "id": "rights-l4",
  "subject": "rights",
  "part": "lectures",
  "title": "المحاضرة ٠ — حقوق الإنسان",
  "detail": "Captain Dignity: fundamental rights and freedoms, life, dignity, liberty, expression, equality, fair trial, economic rights, quizzes and review",
  "slides": 49,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-HumanRights_Lecture4_Comic.pptx",
  "file": "HumanRights_Lecture4_Comic.pptx"
 },
 {
  "id": "rights-l6",
  "subject": "rights",
  "part": "lectures",
  "title": "المحاضرة ٠ — حقوق الإنسان",
  "detail": "The Protection Board Game: Human Rights Council, UPR, OHCHR, treaty bodies, special rapporteurs, complaints, fact-finding, ICC, quizzes and review",
  "slides": 52,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-HumanRights_Lecture6_Board.pptx",
  "file": "HumanRights_Lecture6_Board.pptx"
 },
 {
  "id": "rights-l7",
  "subject": "rights",
  "part": "lectures",
  "title": "المحاضرة ٤ — حقوق الإنسان",
  "detail": "The Rescue Lighthouse: definition and four types of violations, causes, national, international and individual response levels, quizzes and review",
  "slides": 52,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-HumanRights_Lecture7_Lighthouse.pptx",
  "file": "HumanRights_Lecture7_Lighthouse.pptx"
 },
 {
  "id": "rights-l8",
  "subject": "rights",
  "part": "lectures",
  "title": "المحاضرة ٠ — حقوق الإنسان",
  "detail": "Rights OS: technology, privacy, AI bias, refugees, security vs freedom, corporations, awareness, governments, civil society, rights and duties, quizzes and review",
  "slides": 42,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-HumanRights_Lecture8_App.pptx",
  "file": "HumanRights_Lecture8_App.pptx"
 },
 {
  "id": "infection-l1",
  "subject": "infection",
  "part": "lectures",
  "title": "Lecture 1: Infection Control",
  "detail": "Defend the Castle: IPC definition and aims, basic measures, the six links of the chain of infection, modes of transmission, quizzes and review",
  "slides": 47,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/2-InfectionControl_Lecture1_Castle.pptx",
  "file": "InfectionControl_Lecture1_Castle.pptx"
 },
 {
  "id": "infection-l2",
  "subject": "infection",
  "part": "lectures",
  "title": "Lecture 2: Infection Control",
  "detail": "Deep Dive: standard precautions, hand hygiene, PPE, safe injections, cleaning, disinfection, sterilization, waste, quizzes and review",
  "slides": 55,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-InfectionControl_Lecture2_Dive.pptx",
  "file": "InfectionControl_Lecture2_Dive.pptx"
 },
 {
  "id": "infection-l3",
  "subject": "infection",
  "part": "lectures",
  "title": "Lecture 3: Infection Control",
  "detail": "Isolation Airport: transmission-based precautions, contact, droplet and airborne gates, PPE, quizzes and review",
  "slides": 40,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-InfectionControl_Lecture3_Flight.pptx",
  "file": "InfectionControl_Lecture3_Flight.pptx"
 },
 {
  "id": "infection-l5",
  "subject": "infection",
  "part": "lectures",
  "title": "Lecture 5: Infection Control",
  "detail": "Summit Climb: healthcare-associated infections, CAUTI, CLABSI, SSI, HAP, prevention, quizzes and review",
  "slides": 48,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-InfectionControl_Lecture5_Summit.pptx",
  "file": "InfectionControl_Lecture5_Summit.pptx"
 },
 {
  "id": "infection-l6",
  "subject": "infection",
  "part": "lectures",
  "title": "Lecture 6: Infection Control",
  "detail": "Lab Lockdown: basic microbiology, laboratory biosafety, biological hazards, prions, routes of exposure, safe lab practice, quizzes and review",
  "slides": 58,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-InfectionControl_Lecture6_Lockdown.pptx",
  "file": "InfectionControl_Lecture6_Lockdown.pptx"
 },
 {
  "id": "infection-l7",
  "subject": "infection",
  "part": "lectures",
  "title": "Lecture 7: Infection Control",
  "detail": "Superbug Seas: antimicrobial resistance, causes, food chain, environment, beta-lactams, quizzes and review",
  "slides": 54,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-ic7/InfectionControl_Lecture7_Voyage.pptx",
  "file": "InfectionControl_Lecture7_Voyage.pptx"
 },
 {
  "id": "infection-l8",
  "subject": "infection",
  "part": "lectures",
  "title": "Lecture 8: Infection Control",
  "detail": "Immunity Fest: occupational health, hazard types, vaccination programs, hepatitis B and COVID-19 vaccines, quizzes and review",
  "slides": 56,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-ic8/InfectionControl_Lecture8_Festival.pptx",
  "file": "InfectionControl_Lecture8_Festival.pptx"
 },
 {
  "id": "chem-l1",
  "subject": "chem",
  "part": "lectures",
  "title": "Lecture 1: General Chemistry",
  "detail": "Carbo Grand Prix: carbohydrates, monosaccharides, isomerism, reactions, disaccharides, quizzes and review",
  "slides": 91,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-chem1-v3/1-GeneralChemistry_Lecture1_GrandPrix.pptx",
  "file": "GeneralChemistry_Lecture1_GrandPrix.pptx"
 },
 {
  "id": "chem-l2",
  "subject": "chem",
  "part": "lectures",
  "title": "Lecture 2: General Chemistry",
  "detail": "Chain Works: alkanes, structure, naming and how to build them, quizzes and review",
  "slides": 74,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-chem2-v2/1-GeneralChemistry_Lecture2_Alkanes_ChainWorks.pptx",
  "file": "GeneralChemistry_Lecture2_Alkanes_ChainWorks.pptx"
 },
 {
  "id": "chem-l3",
  "subject": "chem",
  "part": "lectures",
  "title": "Lecture 3: General Chemistry",
  "detail": "Oasis Trek: solutions, solubility, concentration units, drills and final exam",
  "slides": 139,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-chem3-v4/1-L3_Chemistry_OasisTrek-78091371.pptx",
  "file": "L3_Chemistry_OasisTrek.pptx"
 },
 {
  "id": "chem-s1",
  "subject": "chem",
  "part": "section",
  "title": "Section 1: General Chemistry",
  "detail": "Glucosmos: carbohydrates, classification, physical properties, chemical tests and practical writing",
  "slides": 56,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-chem-s1-glucosmos-v4/1-Glucosmos_v4-9dbb0180.pptx",
  "file": "Glucosmos_Chemistry_Section1.pptx"
 },
 {
  "id": "chem-s2",
  "subject": "chem",
  "part": "section",
  "title": "Section 2: General Chemistry",
  "detail": "Identity Gate: identification of unknown organic compounds: the five initial tests, carboxylic acids and their salts, aldehydes, ketones and alcohols, quizzes and a final exam",
  "slides": 71,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-IdentityGate_Sec2_cafe_style-739eb845.pptx",
  "file": "IdentityGate_Sec2_cafe_style-739eb845.pptx"
 },
 {
  "id": "chem-s3",
  "subject": "chem",
  "part": "section",
  "title": "Section 3: Analytical Chemistry",
  "detail": "The Solution Café",
  "slides": 57,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-Analytical_Chemistry_Sec1_animated.pptx",
  "file": "Analytical_Chemistry_Sec1_animated.pptx"
 },
 {
  "id": "chem-s4",
  "subject": "chem",
  "part": "section",
  "title": "Section 4: Analytical Chemistry",
  "detail": "رحلة التركيز / Concentration Quest",
  "slides": 118,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/2-2-Concentration_Quest_Deck_animated.pptx",
  "file": "Concentration_Quest_Deck_animated.pptx"
 },
 {
  "id": "chem-q1",
  "subject": "chem",
  "part": "questions",
  "title": "Answer Reef",
  "detail": "",
  "slides": 55,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/2-Answer_Reef_Chemistry_Questions_v1-9b319d98.pptx",
  "file": "Answer_Reef_Chemistry_Questions_v1-9b319d98.pptx"
 },
 {
  "id": "chem-q2",
  "subject": "chem",
  "part": "questions",
  "title": "Oasis Trek: 67 MCQ Solutions",
  "detail": "",
  "slides": 78,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/3-Solutions_67MCQ_OasisTrek-ffea689d.pptx",
  "file": "Solutions_67MCQ_OasisTrek-ffea689d.pptx"
 },
 {
  "id": "physics-l1",
  "subject": "physics",
  "part": "lectures",
  "title": "Lecture 1: Basic Physics",
  "detail": "Measurement: units and unit systems, SI base units, prefixes, dimensional analysis, conversions and significant figures",
  "slides": 109,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-phys1-v2/2-L1_Physics_Ch1_Measurement_v2-6c5df8d8.pptx",
  "file": "L1_Physics_Ch1_Measurement_v2.pptx"
 },
 {
  "id": "physics-l2-cf",
  "subject": "physics",
  "part": "lectures",
  "title": "Lecture 2: Basic Physics",
  "detail": "Lecture I - THERMODYNAMICS: INTRODUCTION AND BASIC CONCEPTS",
  "slides": 108,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-phys2-cf-v3/3-L2_Physics_CaseFiles_v3-ffe8b499.pptx",
  "file": "L2_Physics_CaseFiles_v3.pptx"
 },
 {
  "id": "physics-l3",
  "subject": "physics",
  "part": "lectures",
  "title": "Lecture 3: Basic Physics",
  "detail": "Heat",
  "slides": 93,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-phys3-v2/4-L3_Physics_HeatMuseum_v2-8f5b2524.pptx",
  "file": "L3_Physics_HeatMuseum_v2.pptx"
 },
 {
  "id": "physics-l4",
  "subject": "physics",
  "part": "lectures",
  "title": "Lecture 4: Basic Physics",
  "detail": "Lenses and the Oscilloscope",
  "slides": 73,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-phys4-prism-v2/3-L4_Physics_Prism_v2-89dba469.pptx",
  "file": "L4_Physics_Prism_v2.pptx"
 },
 {
  "id": "physics-s1",
  "subject": "physics",
  "part": "section",
  "title": "Section 1: Basic Physics",
  "detail": "Experiment 1: Specific Heat of Three Metals",
  "slides": 87,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-phys-s1-foundry/2-S1_Physics_Foundry_v1-9db19bfa.pptx",
  "file": "S1_Physics_Foundry_v1.pptx"
 },
 {
  "id": "physics-s2",
  "subject": "physics",
  "part": "section",
  "title": "Section 2: Basic Physics",
  "detail": "Experiment 2: Mechanical Equivalent of Heat",
  "slides": 95,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-phys-s2-clocktower/1-S2_Physics_ClockTower_v1-0eb4b119.pptx",
  "file": "S2_Physics_ClockTower_v1.pptx"
 },
 {
  "id": "mechanics-l1",
  "subject": "mechanics",
  "part": "lectures",
  "title": "Lecture 1: Mechanics",
  "detail": "Runway 01 / المدرج 01",
  "slides": 81,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-Runway01_Mechanics_Lecture1-v3-28f6a3e1.pptx",
  "file": "1-Runway01_Mechanics_Lecture1-v3-28f6a3e1.pptx"
 },
 {
  "id": "mechanics-l2",
  "subject": "mechanics",
  "part": "lectures",
  "title": "Lecture 2: Mechanics",
  "detail": "Summit Line / خط القمة",
  "slides": 67,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/2-SummitLine02_Mechanics_Lecture2-d8c791db.pptx",
  "file": "2-SummitLine02_Mechanics_Lecture2-d8c791db.pptx"
 },
 {
  "id": "mechanics-l3",
  "subject": "mechanics",
  "part": "lectures",
  "title": "Lecture 3: Mechanics",
  "detail": "Dune Compass / بوصلة الرمال",
  "slides": 76,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-DuneCompass03_Mechanics_Lecture3-36a4154c.pptx",
  "file": "1-DuneCompass03_Mechanics_Lecture3-36a4154c.pptx"
 },
 {
  "id": "mechanics-l4",
  "subject": "mechanics",
  "part": "lectures",
  "title": "Lecture 4: Mechanics",
  "detail": "Dawn Lift / إقلاع الفجر",
  "slides": 74,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-DawnLift04_Mechanics_Lecture4-df7f321e.pptx",
  "file": "1-DawnLift04_Mechanics_Lecture4-df7f321e.pptx"
 },
 {
  "id": "physics-q1",
  "subject": "physics",
  "part": "questions",
  "title": "Physics Express: 25 MCQ Solutions",
  "detail": "قطار الفيزياء / Physics Express · 25 solved questions + 10-question quick exam",
  "slides": 60,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/2-Q_Physics_Express_Solutions_v1-85ee28af.pptx",
  "file": "2-Q_Physics_Express_Solutions_v1-85ee28af.pptx"
 },
 {
  "id": "physics-q2",
  "subject": "physics",
  "part": "questions",
  "title": "Circuit Sheet 4: Circuits & Equivalent Resistance",
  "detail": "15 solved problems on equivalent resistance: bridges, switches, ladders, coils and capacitors, with an answer key / فيزياء · شيت ٤ · الدوائر",
  "slides": 21,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-phys-sheet4-circuit/Circuit_Sheet4_Deck-3489892f.pptx",
  "file": "Circuit_Sheet4_Deck-3489892f.pptx"
 },
 {
  "id": "physics-q3",
  "subject": "physics",
  "part": "questions",
  "title": "Brass Atelier: Physics Sections",
  "detail": "Heat, work and curvature: 25 solved section questions, a 10-question quick exam and a law summary / مشغل النحاس",
  "slides": 75,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-phys-brass-atelier/BrassAtelier_Physics_Sections_v1-59ce36cc.pptx",
  "file": "BrassAtelier_Physics_Sections_v1-59ce36cc.pptx"
 },
 {
  "id": "mechanics-l5",
  "subject": "mechanics",
  "part": "lectures",
  "title": "Lecture 5: Mechanics",
  "detail": "Bell Tower / برج الأجراس",
  "slides": 47,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-BellTower05_Mechanics_Lecture5-83c36344.pptx",
  "file": "1-BellTower05_Mechanics_Lecture5-83c36344.pptx"
 },
 {
  "id": "mechanics-l6",
  "subject": "mechanics",
  "part": "lectures",
  "title": "Lecture 6: Mechanics",
  "detail": "Stone Anchor / مرساة الصخر · Chapter 4: friction and equilibrium, with 7 solved examples",
  "slides": 53,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-StoneAnchor06_Mechanics_Lecture6-4779da0b.pptx",
  "file": "1-StoneAnchor06_Mechanics_Lecture6-4779da0b.pptx"
 },
 {
  "id": "mechanics-l7",
  "subject": "mechanics",
  "part": "lectures",
  "title": "Lecture 7: Mechanics",
  "detail": "Whirl Mill / طاحونة الدوامة",
  "slides": 69,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/2-WhirlMill07_Mechanics_Lecture7-b34da866.pptx",
  "file": "2-WhirlMill07_Mechanics_Lecture7-b34da866.pptx"
 },
 {
  "id": "mechanics-q1",
  "subject": "mechanics",
  "part": "questions",
  "title": "Polar Rig: Mechanics Questions",
  "detail": "18 worked problems",
  "slides": 24,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/1-PolarRig02_Mechanics_Questions-419bc96b.pptx",
  "file": "1-PolarRig02_Mechanics_Questions-419bc96b.pptx"
 },
 {
  "id": "mechanics-q2",
  "subject": "mechanics",
  "part": "questions",
  "title": "أسئلة العملي",
  "detail": "35 worked questions",
  "slides": 43,
  "url": "https://a7medfouad737-max.github.io/ahmedfouad-library/2-2-HarborLantern_Mechanics_FinalQuestions-b11eb518.pptx",
  "file": "2-2-HarborLantern_Mechanics_FinalQuestions-b11eb518.pptx"
 },
 {
  "id": "mechanics-q3",
  "subject": "mechanics",
  "part": "questions",
  "title": "Rotor Atlas: Mechanics Questions",
  "detail": "Circular motion and rotor mechanics: 22 solved questions, a law summary and symbol meanings / أطلس الدوّار",
  "slides": 32,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-mech-rotor-atlas/RotorAtlas_Questions-93dcdd98.pptx",
  "file": "RotorAtlas_Questions-93dcdd98.pptx"
 }
];
const LESSONS = {
 "anatomy-l7": {
  "titleAr": "الجهاز الهيكلي",
  "stops": [
   {
    "h": "Three groups of bones",
    "hAr": "٣ مجموعات من العظام",
    "en": "The skeleton is read in three groups: the skull-to-scapula group (skull, vertebral column, sternum, ribs, clavicle, scapula), the upper limb (humerus, radius and ulna, carpals, metacarpals, phalanges), and the pelvis with the lower limb (pelvic girdle, femur, patella, tibia and fibula, tarsals, metatarsals, phalanges).",
    "ar": "الهيكل بيتقري في ٣ مجموعات: من الجمجمة للكتف (الجمجمة، العمود الفقري، القص، الأضلاع، الترقوة، لوح الكتف)، والطرف العلوي (العضد، الكعبرة والزند، الرسغ، مشط اليد، السلاميات)، والحوض مع الطرف السفلي (الحزام الحوضي، الفخذ، الرضفة، الظنبوب والشظية، الرصغ، مشط القدم، سلاميات القدم).",
    "terms": [
     [
      "Skull",
      "الجمجمة"
     ],
     [
      "Sternum",
      "القص"
     ],
     [
      "Clavicle",
      "الترقوة"
     ],
     [
      "Scapula",
      "لوح الكتف"
     ]
    ]
   },
   {
    "h": "Skull to scapula",
    "hAr": "من الجمجمة للكتف",
    "en": "The skull is the bone structure of the head. The vertebral column is the central column of bones running down the back. The sternum is the long, flat bone in the centre of the chest. The ribs are the curved bones forming the ribcage, the clavicle connects the sternum to the shoulder, and the scapula is the flat, triangular bone on the upper back.",
    "ar": "الجمجمة هي الهيكل العظمي للرأس. العمود الفقري هو العمود المركزي من العظام اللي بيمتد على طول الضهر. القص عظم طويل مسطح في مركز الصدر. الأضلاع عظام منحنية بتكوّن القفص الصدري، والترقوة بتوصل القص بالكتف، ولوح الكتف عظم مسطح مثلثي في أعلى الضهر.",
    "terms": [
     [
      "Vertebral column",
      "العمود الفقري"
     ],
     [
      "Ribs",
      "الأضلاع"
     ]
    ]
   },
   {
    "h": "The ribs",
    "hAr": "الأضلاع",
    "en": "Seven true ribs are attached to the sternum by cartilages. Five false ribs are not attached to the sternum. The last two, No. 11 and 12, are the floating ribs: they are not attached anteriorly.",
    "ar": "٧ أضلاع حقيقية متصلة بالقص بغضاريف. ٥ أضلاع كاذبة مش متصلة بالقص. آخر ضلعين (١١ و١٢) هما الأضلاع العايمة: مش متصلين من قدام.",
    "terms": [
     [
      "True ribs",
      "أضلاع حقيقية"
     ],
     [
      "False ribs",
      "أضلاع كاذبة"
     ],
     [
      "Floating ribs",
      "أضلاع عايمة"
     ]
    ]
   },
   {
    "h": "The vertebral column",
    "hAr": "العمود الفقري",
    "en": "Average adult length is about 70 cm in the male and about 65 cm in the female. Separate vertebrae: 7 cervical, 12 thoracic and 5 lumbar. Fused vertebrae: 5 (sacrum) and 4 (coccyx).",
    "ar": "متوسط الطول في البالغ حوالي ٧٠ سم للذكر و٦٥ سم للأنثى. الفقرات المنفصلة: ٧ عنقية و١٢ صدرية و٥ قطنية. المندمجة: ٥ (العجز) و٤ (العصعص).",
    "terms": [
     [
      "Cervical",
      "عنقية"
     ],
     [
      "Thoracic",
      "صدرية"
     ],
     [
      "Lumbar",
      "قطنية"
     ],
     [
      "Sacrum",
      "العجز"
     ],
     [
      "Coccyx",
      "العصعص"
     ]
    ]
   },
   {
    "h": "Upper limb",
    "hAr": "الطرف العلوي",
    "en": "The humerus is the single bone of the upper arm; the radius and ulna are the two bones of the forearm. Carpals are the small bones of the wrist, metacarpals the bones of the palm, and phalanges the bones of the fingers. Hand order: carpals, then metacarpals, then phalanges.",
    "ar": "العضد هو العظم الوحيد في أعلى الذراع، والكعبرة والزند عظما الساعد. عظام الرسغ هي عظام المعصم الصغيرة، ومشط اليد عظام الراحة، والسلاميات عظام الأصابع. ترتيب اليد: الرسغ ثم الراحة ثم الأصابع.",
    "terms": [
     [
      "Humerus",
      "العضد"
     ],
     [
      "Radius & Ulna",
      "الكعبرة والزند"
     ],
     [
      "Carpals",
      "الرسغ"
     ],
     [
      "Metacarpals",
      "مشط اليد"
     ],
     [
      "Phalanges",
      "السلاميات"
     ]
    ]
   },
   {
    "h": "Pelvis and lower limb",
    "hAr": "الحوض والطرف السفلي",
    "en": "The pelvic girdle is formed by three fused bones: ilium, ischium and pubis. The femur is the longest and strongest bone in the body, the patella protects the knee joint, and the tibia and fibula are the two bones of the lower leg. Tarsals are the bones of the ankle, metatarsals of the mid-foot, phalanges of the toes.",
    "ar": "الحزام الحوضي مكوّن من ٣ عظام مندمجة: الحرقفي والإسكي والعانة. الفخذ أطول وأقوى عظم في الجسم، والرضفة بتحمي مفصل الركبة، والظنبوب والشظية عظما أسفل الساق. الرصغ عظام الكاحل، ومشط القدم منتصف القدم، والسلاميات أصابع القدم.",
    "terms": [
     [
      "Pelvic girdle",
      "الحزام الحوضي"
     ],
     [
      "Ilium",
      "الحرقفي"
     ],
     [
      "Ischium",
      "الإسكي"
     ],
     [
      "Pubis",
      "العانة"
     ],
     [
      "Femur",
      "الفخذ"
     ],
     [
      "Patella",
      "الرضفة"
     ]
    ]
   }
  ],
  "flash": [
   [
    "How many true ribs?",
    "7 — attached to the sternum by cartilages"
   ],
   [
    "Floating ribs?",
    "The last 2 — No. 11 and 12, not attached anteriorly"
   ],
   [
    "Vertebrae count?",
    "7 cervical · 12 thoracic · 5 lumbar, then sacrum 5 and coccyx 4 fused"
   ],
   [
    "Column length?",
    "Male about 70 cm · female about 65 cm"
   ],
   [
    "Longest and strongest bone?",
    "The femur"
   ],
   [
    "Pelvic girdle bones?",
    "Ilium, ischium, pubis — I·I·P"
   ],
   [
    "Single bone of the upper arm?",
    "The humerus (radius and ulna are two)"
   ],
   [
    "Hand order?",
    "Carpals → metacarpals → phalanges"
   ]
  ],
  "quiz": [
   {
    "q": "How many true ribs are there?",
    "qAr": "كام ضلع حقيقي؟",
    "opts": [
     "5",
     "7",
     "12",
     "2"
    ],
    "a": 1,
    "ex": "The upper 7 ribs are attached to the sternum by cartilages.",
    "exAr": "٧ الأضلاع العلوية متصلة بالقص بغضاريف."
   },
   {
    "q": "Which ribs are the floating ribs?",
    "qAr": "أنهي أضلاع هي الأضلاع العايمة؟",
    "opts": [
     "No. 11 and 12",
     "No. 1 and 2",
     "No. 7 and 8",
     "No. 5 and 6"
    ],
    "a": 0,
    "ex": "The last 2 ribs, No. 11 and 12, are not attached anteriorly.",
    "exAr": "آخر ضلعين (١١ و١٢) مش متصلين من قدام."
   },
   {
    "q": "Average length of the vertebral column in an adult female?",
    "qAr": "متوسط طول العمود الفقري للأنثى البالغة؟",
    "opts": [
     "About 60 cm",
     "About 75 cm",
     "About 70 cm",
     "About 65 cm"
    ],
    "a": 3,
    "ex": "Female about 65 cm; the male is about 70 cm.",
    "exAr": "الأنثى حوالي ٦٥ سم، والذكر حوالي ٧٠ سم."
   },
   {
    "q": "Which vertebrae are fused?",
    "qAr": "أنهي فقرات مندمجة؟",
    "opts": [
     "Cervical 7 and thoracic 12",
     "Sacrum (5) and coccyx (4)",
     "Lumbar 5 and cervical 7",
     "Thoracic 12 and lumbar 5"
    ],
    "a": 1,
    "ex": "5 sacral and 4 coccygeal vertebrae are fused.",
    "exAr": "٥ فقرات عجزية و٤ عصعصية مندمجة."
   },
   {
    "q": "Which is the longest and strongest bone in the body?",
    "qAr": "أنهي أطول وأقوى عظمة في الجسم؟",
    "opts": [
     "Humerus",
     "Tibia",
     "Femur",
     "Fibula"
    ],
    "a": 2,
    "ex": "The femur is the longest and strongest bone.",
    "exAr": "الفخذ أطول وأقوى عظم."
   },
   {
    "q": "Which bones are the bones of the palm?",
    "qAr": "أنهي عظام راحة اليد؟",
    "opts": [
     "Carpals",
     "Metacarpals",
     "Phalanges",
     "Radius & Ulna"
    ],
    "a": 1,
    "ex": "Metacarpals are the bones of the palm.",
    "exAr": "Metacarpals هي عظام راحة اليد."
   },
   {
    "q": "Which three fused bones form the pelvic girdle?",
    "qAr": "أنهي ٣ عظام مندمجة بتكوّن الحزام الحوضي؟",
    "opts": [
     "Femur, Patella, Tibia",
     "Ilium, Ischium, Pubis",
     "Tarsals, Metatarsals, Phalanges",
     "Humerus, Radius, Ulna"
    ],
    "a": 1,
    "ex": "Ilium, ischium and pubis — remember I·I·P.",
    "exAr": "الحرقفي والإسكي والعانة — افتكرها I·I·P."
   },
   {
    "q": "What does the patella protect?",
    "qAr": "الرضفة بتحمي إيه؟",
    "opts": [
     "The hip",
     "The ankle",
     "The elbow",
     "The knee joint"
    ],
    "a": 3,
    "ex": "The patella is the small bone protecting the knee joint.",
    "exAr": "الرضفة عظمة صغيرة بتحمي مفصل الركبة."
   }
  ],
  "mistakes": [
   [
    "Radius & Ulna are TWO bones",
    "The humerus is the single bone of the upper arm.",
    "العضد عظمة واحدة، والكعبرة والزند عظمتين."
   ],
   [
    "Carpals vs Tarsals",
    "Carpals = wrist · Tarsals = ankle · Metacarpals = palm · Metatarsals = mid-foot.",
    "الرسغ Carpals، الكاحل Tarsals، الراحة Metacarpals، منتصف القدم Metatarsals."
   ]
  ]
 }
};
