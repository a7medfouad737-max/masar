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
  "title": "Lecture 1: Physics and Measurement",
  "detail": "Measurement: units and unit systems, SI base units, prefixes, dimensional analysis, conversions and significant figures",
  "slides": 109,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-phys1-v2/2-L1_Physics_Ch1_Measurement_v2-6c5df8d8.pptx",
  "file": "L1_Physics_Ch1_Measurement_v2.pptx"
 },
 {
  "id": "physics-l2-cf",
  "subject": "physics",
  "part": "lectures",
  "title": "Lecture 2: Thermodynamics",
  "detail": "Lecture I - THERMODYNAMICS: INTRODUCTION AND BASIC CONCEPTS",
  "slides": 108,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-phys2-cf-v3/3-L2_Physics_CaseFiles_v3-ffe8b499.pptx",
  "file": "L2_Physics_CaseFiles_v3.pptx"
 },
 {
  "id": "physics-l3",
  "subject": "physics",
  "part": "lectures",
  "title": "Lecture 3: Heat",
  "detail": "Heat as energy in transit; the three modes of transfer (conduction, convection, radiation); internal energy; the mechanical equivalent of heat; specific heat and Q = mcT; temperature scales; thermal expansion; phase changes and latent heat. 8 figures, 10 flashcards, 8-question quiz.",
  "slides": 93,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-phys3-v2/4-L3_Physics_HeatMuseum_v2-8f5b2524.pptx",
  "file": "L3_Physics_HeatMuseum_v2.pptx"
 },
 {
  "id": "physics-l4",
  "subject": "physics",
  "part": "lectures",
  "title": "Lecture 4: Lenses and the Oscilloscope",
  "detail": "Lenses and the Oscilloscope",
  "slides": 73,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-phys4-prism-v2/3-L4_Physics_Prism_v2-89dba469.pptx",
  "file": "L4_Physics_Prism_v2.pptx"
 },
 {
  "id": "physics-s1",
  "subject": "physics",
  "part": "section",
  "title": "Section 1: Specific Heat of Three Metals",
  "detail": "Experiment 1: Specific Heat of Three Metals",
  "slides": 87,
  "url": "https://github.com/a7medfouad737-max/ahmedfouad-library/releases/download/files-phys-s1-foundry/2-S1_Physics_Foundry_v1-9db19bfa.pptx",
  "file": "S1_Physics_Foundry_v1.pptx"
 },
 {
  "id": "physics-s2",
  "subject": "physics",
  "part": "section",
  "title": "Section 2: Mechanical Equivalent of Heat",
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
  "titleAr": "الجهاز الهيكلي: رحلة في العظام",
  "blocks": [
   {
    "t": "lead",
    "en": "206 bones, three groups, one frame. Learn it as a route: skull to scapula, the ribs, the vertebral column, then the limbs.",
    "ar": "206 عظمة، ثلاث مجموعات، وهيكل واحد. احفظها كخط سير: من الجمجمة للكتف، ثم الأضلاع، ثم العمود الفقري، ثم الأطراف."
   },
   {
    "t": "h",
    "en": "The whole picture",
    "ar": "الصورة الكاملة"
   },
   {
    "t": "fig",
    "src": "anatomy-l7-skeleton.jpg",
    "cap": "Anterior (front) and posterior (back) views of the skeleton.",
    "capAr": "الهيكل من الأمام ومن ورا."
   },
   {
    "t": "text",
    "en": "Every bone in this lecture is labelled on that picture. Skull on top, femur the longest bone, patella at the knee, tarsals, metatarsals and phalanges at the foot.",
    "ar": "كل عظمة في المحاضرة مكتوب اسمها على الصورة: الجمجمة فوق، والفخذ أطول عظمة، والرضفة عند الركبة، والرصغ والمشط والسلاميات في القدم."
   },
   {
    "t": "h",
    "en": "Three groups of bones",
    "ar": "ثلاث مجموعات من العظام"
   },
   {
    "t": "defs",
    "items": [
     ["Skull to scapula", "من الجمجمة للكتف", "Skull, vertebral column, sternum, ribs, clavicle, scapula.", "الجمجمة، العمود الفقري، القص، الأضلاع، الترقوة، لوح الكتف."],
     ["Upper limb", "الطرف العلوي", "Humerus, radius and ulna, carpals, metacarpals, phalanges.", "العضد، الكعبرة والزند، الرسغ، المشط، السلاميات."],
     ["Pelvis and lower limb", "الحوض والطرف السفلي", "Pelvic girdle, femur, patella, tibia and fibula, tarsals, metatarsals, phalanges.", "الحزام الحوضي، الفخذ، الرضفة، الظنبوب والشظية، الرصغ، المشط، السلاميات."]
    ]
   },
   {
    "t": "h",
    "en": "Skull to scapula",
    "ar": "من الجمجمة للكتف"
   },
   {
    "t": "defs",
    "items": [
     ["Skull", "الجمجمة", "The bone structure of the head.", "الهيكل العظمي للرأس."],
     ["Vertebral column", "العمود الفقري", "The central column of bones down the back.", "العمود المركزي من العظام اللي بيمتد على طول الضهر."],
     ["Sternum", "عظم القص", "The long, flat bone in the centre of the chest.", "العظم الطويل المسطح في مركز الصدر."],
     ["Ribs", "الأضلاع", "The curved bones forming the ribcage.", "العظام المنحنية اللي بتكوّن القفص الصدري."],
     ["Clavicle", "الترقوة", "Connects the sternum to the shoulder.", "بتوصل عظم القص بالكتف."],
     ["Scapula", "لوح الكتف", "The flat, triangular bone on the upper back.", "العظم المسطح المثلثي في أعلى الضهر."]
    ]
   },
   {
    "t": "h",
    "en": "The ribs",
    "ar": "الأضلاع"
   },
   {
    "t": "fig",
    "src": "anatomy-l7-ribs.jpg",
    "cap": "Ribs 1 to 7 reach the sternum; 8 to 12 do not.",
    "capAr": "الأضلاع من 1 لـ 7 بتوصل للقص، ومن 8 لـ 12 لأ."
   },
   {
    "t": "defs",
    "items": [
     ["True ribs", "الأضلاع الحقيقية", "The upper 7: attached to the sternum by cartilages.", "الـ 7 العلوية: متصلة بالقص بغضاريف."],
     ["False ribs", "الأضلاع الكاذبة", "The lower 5: not attached to the sternum.", "الـ 5 السفلية: مش متصلة بالقص."],
     ["Floating ribs", "الأضلاع العايمة", "The last 2, No. 11 and 12: not attached anteriorly.", "آخر ضلعين، 11 و12: مش متصلين من قدام."]
    ]
   },
   {
    "t": "h",
    "en": "The vertebral column",
    "ar": "العمود الفقري"
   },
   {
    "t": "fig",
    "src": "anatomy-l7-spine.jpg",
    "cap": "Cervical, thoracic, lumbar, sacrum and coccyx.",
    "capAr": "عنقية، صدرية، قطنية، العجز، والعصعص."
   },
   {
    "t": "text",
    "en": "Average adult length: about 70 cm in the male, about 65 cm in the female. Seven cervical, twelve thoracic and five lumbar vertebrae are separate; the sacrum (5) and coccyx (4) are fused.",
    "ar": "متوسط الطول عند البالغ: حوالي 70 سم للذكر و65 سم للأنثى. الفقرات المنفصلة: 7 عنقية و12 صدرية و5 قطنية، والمندمجة: العجز (5) والعصعص (4)."
   },
   {
    "t": "h",
    "en": "Upper limb",
    "ar": "الطرف العلوي"
   },
   {
    "t": "defs",
    "items": [
     ["Humerus", "عظم العضد", "The single bone of the upper arm.", "العظم الوحيد في أعلى الذراع."],
     ["Radius and ulna", "الكعبرة والزند", "The two bones of the forearm.", "عظما الساعد."],
     ["Carpals", "عظام الرسغ", "The small bones of the wrist.", "العظام الصغيرة في المعصم."],
     ["Metacarpals", "عظام المشط", "The bones of the palm.", "عظام راحة اليد."],
     ["Phalanges", "السلاميات", "The bones of the fingers.", "عظام الأصابع."]
    ]
   },
   {
    "t": "h",
    "en": "The pelvic girdle",
    "ar": "الحزام الحوضي"
   },
   {
    "t": "fig",
    "src": "anatomy-l7-pelvis.jpg",
    "cap": "Ilium, ischium and pubis, fused into one hip bone.",
    "capAr": "الحرقفي والإسكي والعانة، مندمجين في عظمة ورك واحدة."
   },
   {
    "t": "text",
    "en": "The pelvic girdle is three fused bones: ilium, ischium and pubis.",
    "ar": "الحزام الحوضي ثلاثة عظام مندمجة: الحرقفي (Ilium) والإسكي (Ischium) والعانة (Pubis)."
   },
   {
    "t": "h",
    "en": "Lower limb",
    "ar": "الطرف السفلي"
   },
   {
    "t": "defs",
    "items": [
     ["Femur", "عظم الفخذ", "The longest and strongest bone in the body.", "أطول وأقوى عظم في الجسم."],
     ["Patella", "الرضفة", "The small bone protecting the knee joint.", "العظمة الصغيرة اللي بتحمي مفصل الركبة."],
     ["Tibia and fibula", "الظنبوب والشظية", "The two bones of the lower leg.", "عظما أسفل الساق."],
     ["Tarsals", "عظام الرصغ", "The bones of the ankle.", "عظام الكاحل."],
     ["Metatarsals", "عظام المشط", "The bones of the mid-foot.", "عظام منتصف القدم."],
     ["Phalanges", "السلاميات", "The bones of the toes.", "عظام أصابع القدم."]
    ]
   },
   {
    "t": "h",
    "en": "Upper limb vs lower limb",
    "ar": "الطرف العلوي مقابل السفلي"
   },
   {
    "t": "cmp",
    "head": ["Upper limb", "Lower limb"],
    "headAr": ["الطرف العلوي", "الطرف السفلي"],
    "rows": [
     ["Humerus, one bone", "Femur, longest and strongest", "أعلى الطرف", "الفخذ، أطول وأقوى عظمة."],
     ["Radius and ulna", "Tibia and fibula", "عظمتان", "الظنبوب والشظية."],
     ["Carpals (wrist)", "Tarsals (ankle)", "العظام الصغيرة", "الرصغ، الكاحل."],
     ["Metacarpals (palm)", "Metatarsals (mid-foot)", "الوسط", "المشط، منتصف القدم."],
     ["Phalanges (fingers)", "Phalanges (toes)", "الأطراف", "سلاميات الأصابع، سلاميات القدم."],
     ["No patella", "Patella at the knee", "الركبة", "الرضفة عند الركبة."]
    ]
   },
   {
    "t": "text",
    "en": "One point the lecture notes leave open: whether ribs 11 and 12 are counted inside the lower five. Ask your doctor.",
    "ar": "نقطة سايبها الملف مفتوحة: هل الضلعين 11 و12 محسوبين جوه الـ 5 السفلية؟ اسأل الدكتور."
   }
  ],
  "mistakes": [
   ["One bone vs two", "The humerus is a single bone; the radius and ulna are two.", "العضد عظمة واحدة، والكعبرة والزند عظمتين."],
   ["Carpals vs tarsals", "Carpals = wrist, tarsals = ankle. Metacarpals = palm, metatarsals = mid-foot.", "Carpals الرسغ، Tarsals الكاحل، Metacarpals الراحة، Metatarsals منتصف القدم."],
   ["Floating ribs", "The last two, No. 11 and 12: not attached anteriorly.", "آخر ضلعين (11 و12)، ومش متصلين من قدام."],
   ["Phalanges twice", "The same word covers the finger bones and the toe bones.", "نفس الاسم لعظام الأصابع في اليد والقدم."]
  ],
  "flash": [
   ["How many true ribs?", "Seven, attached to the sternum by cartilages", "كام ضلع حقيقي؟", "سبعة، متصلة بالقص بغضاريف"],
   ["Which ribs float?", "No. 11 and 12, not attached anteriorly", "أنهي أضلاع عايمة؟", "11 و12، مش متصلين من قدام"],
   ["Vertebrae counts?", "7 cervical, 12 thoracic, 5 lumbar", "عدد الفقرات؟", "7 عنقية، 12 صدرية، 5 قطنية"],
   ["Which vertebrae are fused?", "Sacrum (5) and coccyx (4)", "أنهي فقرات مندمجة؟", "العجز (5) والعصعص (4)"],
   ["Column length in adults?", "Male about 70 cm, female about 65 cm", "طول العمود عند البالغ؟", "الذكر 70 سم والأنثى 65 سم"],
   ["Single bone of the upper arm?", "The humerus", "عظمة أعلى الذراع الوحيدة؟", "عظم العضد"],
   ["Bones of the palm?", "Metacarpals", "عظام راحة اليد؟", "المشط (Metacarpals)"],
   ["Three fused bones of the pelvis?", "Ilium, ischium, pubis", "العظام الثلاثة المندمجة في الحوض؟", "الحرقفي، الإسكي، العانة"],
   ["Longest and strongest bone?", "The femur", "أطول وأقوى عظمة؟", "عظم الفخذ"]
  ],
  "quiz": [
   {
    "q": "How many true ribs are there?",
    "qAr": "كام ضلع حقيقي؟",
    "opts": ["5", "7", "12", "2"],
    "optAr": ["5", "7", "12", "2"],
    "a": 1,
    "ex": "The upper 7 ribs are attached to the sternum by cartilages.",
    "exAr": "الـ 7 العلوية متصلة بالقص بغضاريف."
   },
   {
    "q": "Which ribs are the floating ribs?",
    "qAr": "أنهي أضلاع هي العايمة؟",
    "opts": ["No. 11 and 12", "No. 1 and 2", "No. 7 and 8", "No. 5 and 6"],
    "optAr": ["11 و12", "1 و2", "7 و8", "5 و6"],
    "a": 0,
    "ex": "The last two are not attached anteriorly.",
    "exAr": "آخر ضلعين مش متصلين من قدام."
   },
   {
    "q": "Average length of the vertebral column in an adult female?",
    "qAr": "متوسط طول العمود الفقري عند الأنثى البالغة؟",
    "opts": ["About 60 cm", "About 75 cm", "About 70 cm", "About 65 cm"],
    "optAr": ["حوالي 60 سم", "حوالي 75 سم", "حوالي 70 سم", "حوالي 65 سم"],
    "a": 3,
    "ex": "Female about 65 cm; the male is about 70 cm.",
    "exAr": "الأنثى حوالي 65 سم، والذكر حوالي 70 سم."
   },
   {
    "q": "Which vertebrae are fused?",
    "qAr": "أنهي فقرات مندمجة؟",
    "opts": ["Cervical 7 and thoracic 12", "Sacrum (5) and coccyx (4)", "Lumbar 5 and cervical 7", "Thoracic 12 and lumbar 5"],
    "optAr": ["العنقية 7 والصدرية 12", "العجز (5) والعصعص (4)", "القطنية 5 والعنقية 7", "الصدرية 12 والقطنية 5"],
    "a": 1,
    "ex": "The sacrum is 5 fused vertebrae and the coccyx 4.",
    "exAr": "العجز 5 فقرات مندمجة والعصعص 4."
   },
   {
    "q": "Which is the longest and strongest bone in the body?",
    "qAr": "أنهي أطول وأقوى عظمة في الجسم؟",
    "opts": ["Humerus", "Tibia", "Femur", "Fibula"],
    "optAr": ["العضد", "الظنبوب", "الفخذ", "الشظية"],
    "a": 2,
    "ex": "The femur.",
    "exAr": "عظم الفخذ."
   },
   {
    "q": "Which bones are the bones of the palm?",
    "qAr": "أنهي عظام راحة اليد؟",
    "opts": ["Carpals", "Metacarpals", "Phalanges", "Radius and ulna"],
    "optAr": ["الرسغ", "المشط", "السلاميات", "الكعبرة والزند"],
    "a": 1,
    "ex": "Metacarpals are the palm; carpals are the wrist.",
    "exAr": "المشط هو الراحة، والرسغ هو المعصم."
   },
   {
    "q": "Which three fused bones form the pelvic girdle?",
    "qAr": "أنهي 3 عظام مندمجة بتكوّن الحزام الحوضي؟",
    "opts": ["Femur, patella, tibia", "Ilium, ischium, pubis", "Tarsals, metatarsals, phalanges", "Humerus, radius, ulna"],
    "optAr": ["الفخذ، الرضفة، الظنبوب", "الحرقفي، الإسكي، العانة", "الرصغ، المشط، السلاميات", "العضد، الكعبرة، الزند"],
    "a": 1,
    "ex": "Ilium, ischium and pubis fuse into the hip bone.",
    "exAr": "الحرقفي والإسكي والعانة بيندمجوا في عظمة الورك."
   },
   {
    "q": "What does the patella protect?",
    "qAr": "الرضفة بتحمي إيه؟",
    "opts": ["The hip", "The ankle", "The elbow", "The knee joint"],
    "optAr": ["الورك", "الكاحل", "الكوع", "مفصل الركبة"],
    "a": 3,
    "ex": "It is the small bone protecting the knee joint.",
    "exAr": "هي العظمة الصغيرة اللي بتحمي مفصل الركبة."
   }
  ]
 },
 "anatomy-l1": {
  "titleAr": "الجهاز البولي: الكلى والنيفرون",
  "blocks": [
    {
      "t": "lead",
      "en": "The urinary system is the body's filter: two kidneys clean the blood, and the rest of the tract carries the waste out as urine.",
      "ar": "الجهاز البولي فلتر الجسم: الكليتين بتنضّف الدم، وباقي الجهاز بيوصّل الفضلات برّه في شكل بول."
    },
    {
      "t": "h",
      "en": "The tract, in order",
      "ar": "الجهاز بالترتيب"
    },
    {
      "t": "fig",
      "src": "img/anatomy-l1-excretory.jpg",
      "eager": true,
      "cap": "The excretory system: kidneys, ureters, bladder, urethra.",
      "capAr": "الجهاز الإخراجي: الكلى والحالبين والمثانة ومجرى البول."
    },
    {
      "t": "steps",
      "items": [
        [
          "Renal artery",
          "الدم داخل للكلية"
        ],
        [
          "Kidney",
          "الترشيح"
        ],
        [
          "Renal vein",
          "الدم النضيف راجع"
        ],
        [
          "Ureter",
          "البول نازل"
        ],
        [
          "Bladder",
          "التخزين"
        ],
        [
          "Urethra",
          "الخروج"
        ]
      ]
    },
    {
      "t": "h",
      "en": "Inside the kidney",
      "ar": "جوه الكلية"
    },
    {
      "t": "fig",
      "src": "img/anatomy-l1-kidney.jpg",
      "cap": "Kidney anatomy: capsule, cortex, medulla, pyramids, calyces, pelvis.",
      "capAr": "تشريح الكلية: الكبسولة، القشرة، اللب، الأهرامات، الكأسات وحوض الكلية."
    },
    {
      "t": "text",
      "en": "Two bean-shaped organs in the lumbar region, one on each side of the spine. Cut one open and the layers read from outside in.",
      "ar": "كليتين على شكل حبة الفاصوليا في المنطقة القطنية، واحدة على كل جنب من العمود الفقري."
    },
    {
      "t": "defs",
      "items": [
        [
          "Renal capsule",
          "الكبسولة",
          "A thin protective cover.",
          "غطاء رقيق بيحمي الكلية من بره."
        ],
        [
          "Renal cortex",
          "القشرة",
          "Outer layer, rich in blood vessels.",
          "الطبقة الخارجية، فيها أوعية دموية كتير."
        ],
        [
          "Renal medulla",
          "اللب",
          "Inner layer, holds the renal pyramids.",
          "الطبقة الداخلية، فيها الأهرامات الكلوية."
        ],
        [
          "Renal pelvis",
          "حوض الكلية",
          "Funnel that pours urine into the ureter.",
          "قمع بيلم البول ويصبه في الحالب."
        ]
      ]
    },
    {
      "t": "text",
      "en": "Urine leaves by one route only: pyramids → papillae → calyces → pelvis → ureter.",
      "ar": "البول بيخرج من طريق واحد: الأهرامات ← الحلمات ← الكأسات ← الحوض ← الحالب."
    },
    {
      "t": "h",
      "en": "The nephron: the working unit",
      "ar": "النيفرون: وحدة الشغل"
    },
    {
      "t": "fig",
      "src": "img/anatomy-l1-nephron.jpg",
      "cap": "The nephron with its blood supply, labelled.",
      "capAr": "النيفرون بالأوعية الدموية المغذية، بالمسميات."
    },
    {
      "t": "text",
      "en": "One kidney holds about a million nephrons. Each nephron is a filter followed by a long tube that decides what goes back into the blood.",
      "ar": "كل كلية فيها حوالي مليون نيفرون: فلتر وراه أنبوب طويل بيقرر إيه اللي يرجع للدم."
    },
    {
      "t": "defs",
      "items": [
        [
          "Glomerulus",
          "الجلوميرولس",
          "Capillary tuft where the blood is filtered.",
          "شعيرات دقيقة بيتفلتر منها الدم."
        ],
        [
          "Bowman's capsule",
          "كبسولة بومان",
          "Cup around the glomerulus that collects the filtrate.",
          "كوب حوالين الجلوميرولس بيلم الرشاحة."
        ],
        [
          "PCT",
          "الأنبوب الملتف القريب",
          "Reabsorbs water, glucose, amino acids and salts.",
          "بيرجّع الماء والجلوكوز والأملاح للدم."
        ],
        [
          "Loop of Henle",
          "حلقة هنلي",
          "Builds the salt gradient of the medulla.",
          "بتبني تدرج الملح اللي في اللب."
        ],
        [
          "DCT",
          "الأنبوب الملتف البعيد",
          "Fine-tunes salts and pH.",
          "بيظبط الأملاح وحموضة الدم."
        ],
        [
          "Collecting duct",
          "القناة الجامعة",
          "Last stop for water, under ADH.",
          "آخر محطة للماء، تحت تحكم ADH."
        ]
      ]
    },
    {
      "t": "h",
      "en": "One job per segment",
      "ar": "كل جزء ووظيفته"
    },
    {
      "t": "cmp",
      "head": [
        "Segment",
        "What it does"
      ],
      "headAr": [
        "الجزء",
        "وظيفته"
      ],
      "rows": [
        [
          "Glomerulus + Bowman's capsule",
          "Filters the blood and collects the filtrate",
          "الترشيح",
          "بيفلتر الدم ويلم الرشاحة في الكبسولة."
        ],
        [
          "PCT",
          "Takes back water, glucose, amino acids and electrolytes",
          "إعادة امتصاص",
          "بيرجّع معظم الماء والجلوكوز والأملاح."
        ],
        [
          "Descending limb",
          "Permeable to water: water leaves",
          "ماء",
          "الماء بيخرج منه للنسيج حواليه."
        ],
        [
          "Ascending limb",
          "Impermeable to water: ions leave (Na+, Cl-, K+)",
          "أيونات",
          "مش بينفّذ ماء، لكن الأيونات بتخرج منه."
        ],
        [
          "DCT",
          "Balances salts and pH under aldosterone",
          "توازن",
          "بيوازن الأملاح والحموضة تحت الألدوستيرون."
        ],
        [
          "Collecting duct",
          "Final water reabsorption, controlled by ADH",
          "الماء الأخير",
          "آخر شفط للماء، وبيتحكم فيه ADH."
        ]
      ]
    },
    {
      "t": "h",
      "en": "Under the microscope",
      "ar": "تحت الميكروسكوب"
    },
    {
      "t": "fig",
      "src": "img/anatomy-l1-histology.jpg",
      "cap": "Renal cortex: renal corpuscle, PCT and DCT.",
      "capAr": "قشرة الكلية: الكرية الكلوية والأنابيب الملتفة."
    },
    {
      "t": "cmp",
      "head": [
        "PCT",
        "DCT"
      ],
      "headAr": [
        "الأنبوب القريب",
        "الأنبوب البعيد"
      ],
      "rows": [
        [
          "Simple cuboidal with a brush border of microvilli",
          "Simple cuboidal, no brush border",
          "خلايا مكعبة + فرشاة",
          "خلايا مكعبة بدون فرشاة"
        ],
        [
          "Denser, pinker cytoplasm",
          "Clearer nuclei, paler cytoplasm",
          "سيتوبلازم غامق ووردي",
          "سيتوبلازم فاتح ونواة واضحة"
        ]
      ]
    },
    {
      "t": "h",
      "en": "Keeping blood pressure steady",
      "ar": "تثبيت ضغط الدم"
    },
    {
      "t": "fig",
      "src": "img/anatomy-l1-raas.jpg",
      "cap": "The renin–angiotensin–aldosterone system.",
      "capAr": "نظام الرينين والأنجيوتنسين والألدوستيرون."
    },
    {
      "t": "steps",
      "items": [
        [
          "Blood pressure drops",
          "الضغط بيوطى"
        ],
        [
          "Kidney releases renin",
          "الكلية بتفرز رينين"
        ],
        [
          "Angiotensin II forms",
          "يتكوّن أنجيوتنسين II"
        ],
        [
          "Vessels narrow, aldosterone rises",
          "الأوعية بتضيق، والألدوستيرون بيعلى"
        ],
        [
          "Na+ and water stay in: pressure comes back",
          "صوديوم وماء بيتحفظوا، فالضغط يرجع"
        ]
      ]
    },
    {
      "t": "text",
      "en": "ADH is the second switch. When the body is short of water, the collecting duct takes more of it back.",
      "ar": "ADH هو المفتاح التاني: لما الماء يقل، القناة الجامعة بترجّع ماء أكتر للدم."
    }
  ],
  "stops": [
   {
    "h": "The excretory system",
    "hAr": "الجهاز الإخراجي",
    "en": "The urinary system is the body's filter. The kidneys filter the blood and remove waste, and the ureter carries the urine from each kidney down to the bladder. Blood arrives through the renal artery, is filtered in the kidney, and leaves through the renal vein.",
    "ar": "الجهاز البولي هو فلتر الجسم. الكلى بترشّح الدم وتخلّصه من الفضلات، والحالب بينقل البول من الكلية للمثانة. الدم بيوصل من الشريان الكلوي، بيتنضّف جوه الكلية، وبيخرج من الوريد الكلوي.",
    "img": {
     "src": "img/anatomy-l1-excretory.jpg",
     "cap": "The excretory system: kidneys, ureters, bladder, urethra.",
     "capAr": "الجهاز الإخراجي: الكلى والحالبين والمثانة ومجرى البول."
    }
   },
   {
    "h": "The kidney",
    "hAr": "الكلية",
    "en": "The kidney is a bean-shaped organ. There are two, one on each side of the spine, in the lumbar region (the lower back). Its functional unit is the nephron: the glomerulus plus the renal tubules.",
    "ar": "الكلية عضو على شكل حبّة الفاصوليا. فيه كليتين، واحدة على كل جنب من العمود الفقري، في المنطقة القطنية (أسفل الضهر). ووحدتها الوظيفية هي النيفرون: الجلوميرولس + الأنابيب الكلوية."
   },
   {
    "h": "Kidney anatomy: outside and inside",
    "hAr": "تشريح الكلية: من برّه لجوّه",
    "en": "From the outside in: the renal capsule is a thin protective covering, the renal cortex is the outer layer and is rich in blood vessels, and the renal medulla is the inner layer that holds the renal pyramids. The pyramids end in renal papillae that drain urine into the minor and major calyces, which empty into the funnel-shaped renal pelvis and then into the ureter.",
    "ar": "من برّه لجوّه: الكبسولة الكلوية غطاء رفيع بيحمي الكلية، والقشرة الكلوية هي الطبقة الخارجية وفيها أوعية دموية كتير، واللب الكلوي هو الطبقة الداخلية اللي فيها الأهرامات الكلوية. الأهرامات بتنتهي بحلمات كلوية بتصرّف البول في الكأسات الصغيرة والكبيرة، والكأسات بتفرّغ في حوض الكلية على شكل قمع، وبعده الحالب.",
    "img": {
     "src": "img/anatomy-l1-kidney.jpg",
     "cap": "Kidney anatomy: capsule, cortex, medulla, pyramids, calyces, pelvis.",
     "capAr": "تشريح الكلية: الكبسولة، القشرة، اللب، الأهرامات، الكأسات وحوض الكلية."
    },
    "terms": [
     [
      "Renal capsule",
      "الكبسولة"
     ],
     [
      "Renal cortex",
      "القشرة"
     ],
     [
      "Renal medulla",
      "اللب"
     ],
     [
      "Renal pyramids",
      "الأهرامات"
     ],
     [
      "Renal pelvis",
      "حوض الكلية"
     ]
    ]
   },
   {
    "h": "The path of urine",
    "hAr": "طريق البول خطوة بخطوة",
    "en": "Follow the arrows: every step hands the urine to the next one, from inside the kidney out to the bladder.",
    "ar": "اتبع الأسهم: كل خطوة بتسلّم البول للخطوة اللي بعدها، من جوه الكلية لحد المثانة.",
    "steps": [
     [
      "Renal pyramids",
      "الأهرامات الكلوية"
     ],
     [
      "Renal papillae",
      "الحلمات الكلوية"
     ],
     [
      "Minor & major calyces",
      "الكأسات الصغيرة والكبيرة"
     ],
     [
      "Renal pelvis",
      "حوض الكلية"
     ],
     [
      "Ureter",
      "الحالب"
     ],
     [
      "Bladder",
      "المثانة"
     ]
    ]
   },
   {
    "h": "The nephron",
    "hAr": "النيفرون",
    "en": "The nephron begins with the glomerulus, a network of capillaries inside Bowman's capsule where the blood is filtered. Then come the proximal convoluted tubule (PCT), the loop of Henle, the distal convoluted tubule (DCT) and the collecting duct.",
    "ar": "النيفرون بيبدأ بالجلوميرولس، شبكة شعيرات دموية جوه كبسولة بومان وبيترشّح فيها الدم. وبعده الأنبوب الملتف القريب (PCT)، وحلقة هنلي، والأنبوب الملتف البعيد (DCT)، والقناة الجامعة.",
    "img": {
     "src": "img/anatomy-l1-nephron.jpg",
     "cap": "The nephron with its blood supply, labelled.",
     "capAr": "النيفرون بالاوعية الدموية المغذية، بالمسميات."
    }
   },
   {
    "h": "What each part does",
    "hAr": "كل جزء بيعمل إيه",
    "en": "Filtration happens in the glomerulus and Bowman's capsule collects the filtrate. The PCT reabsorbs water, glucose, amino acids and electrolytes. The descending limb of the loop of Henle is permeable to water and reabsorbs it; the ascending limb is impermeable to water and reabsorbs ions (Na+, Cl-, K+). The DCT balances salts and pH under hormones such as aldosterone, and the collecting duct is the last site of water reabsorption, controlled by ADH.",
    "ar": "الترشيح بيحصل في الجلوميرولس، وكبسولة بومان بتجمع الراشح. الـ PCT بيعيد امتصاص الماء والجلوكوز والأحماض الأمينية والأملاح. الجزء النازل من حلقة هنلي بيسمح بمرور الماء وبيعيد امتصاصه، والجزء الصاعد لا يسمح بمرور الماء وبيعيد امتصاص الأيونات (صوديوم وكلوريد وبوتاسيوم). الـ DCT بيوازن الأملاح والـ pH تحت تأثير هرمونات زي الألدوستيرون، والقناة الجامعة هي آخر مكان لامتصاص الماء وبيتحكم فيه ADH.",
    "steps": [
     [
      "Glomerulus",
      "ترشيح الدم"
     ],
     [
      "Bowman's capsule",
      "يجمع الراشح"
     ],
     [
      "PCT",
      "ماء وجلوكوز وأحماض أمينية وأملاح"
     ],
     [
      "Descending limb",
      "يعيد امتصاص الماء"
     ],
     [
      "Ascending limb",
      "يعيد امتصاص الأيونات"
     ],
     [
      "DCT",
      "توازن الأملاح والـ pH"
     ],
     [
      "Collecting duct",
      "آخر امتصاص للماء"
     ]
    ]
   },
   {
    "h": "Histology under the microscope",
    "hAr": "الأنسجة تحت الميكروسكوب",
    "en": "In the renal cortex you can see the renal corpuscles (the glomerulus inside Bowman's capsule) together with the proximal and distal convoluted tubules. The PCT is simple cuboidal with microvilli, and the DCT is simple cuboidal.",
    "ar": "في القشرة الكلوية بتظهر الكريّات الكلوية (الجلوميرولس جوه كبسولة بومان) مع الأنابيب الملتفة القريبة والبعيدة. الـ PCT مكعبي بسيط وله زغيبات دقيقة (microvilli)، والـ DCT مكعبي بسيط.",
    "img": {
     "src": "img/anatomy-l1-histology.jpg",
     "cap": "Renal cortex: renal corpuscle, PCT and DCT.",
     "capAr": "قشرة الكلية: الكرية الكلوية والأنابيب الملتفة القريبة والبعيدة."
    }
   },
   {
    "h": "What the kidney does",
    "hAr": "وظائف الكلية",
    "en": "The kidney filters blood and removes waste, keeps the fluid, electrolyte and acid-base balance, regulates blood pressure, produces hormones (erythropoietin and renin) and activates vitamin D for bone health. Erythropoietin stimulates the production of red blood cells in the bone marrow.",
    "ar": "الكلية بترشّح الدم وبتتخلص من الفضلات، وبتحافظ على توازن السوائل والأملاح والحمض والقاعدة، وبتنظّم ضغط الدم، وبتنتج هرمونات (إريثروبويتين ورينين)، وبتنشّط فيتامين D لصحة العظام. الإريثروبويتين بينشّط إنتاج كرات الدم الحمراء في نخاع العظم."
   },
   {
    "h": "ADH: water balance",
    "hAr": "هرمون ADH: توازن الماء",
    "en": "ADH regulates water balance in the body. It is produced by the hypothalamus and stored and released by the posterior pituitary gland. It is triggered by high blood osmolarity (dehydration), low blood volume or low blood pressure. It acts on the collecting ducts: more water is reabsorbed back into the blood, urine volume falls and the urine becomes more concentrated, which keeps the blood pressure up.",
    "ar": "ADH بينظّم توازن الماء في الجسم. بيتصنّع في الهيبوثالاموس، وبيتخزّن ويتفرز من الغدة النخامية الخلفية. بيتحفّز لما الأسمولاريتي تعلى (جفاف)، أو حجم الدم يقل، أو الضغط يقل. بيشتغل على القنوات الجامعة: ماء أكتر يرجع للدم، كمية البول تقل، والبول يبقى أكثر تركيزًا، وده بيحافظ على الضغط."
   },
   {
    "h": "RAAS: the pressure system",
    "hAr": "نظام RAAS: نظام الضغط",
    "en": "RAAS is the renin–angiotensin–aldosterone system, and the organs in the picture are the kidney, liver, lung and adrenal gland. When the pressure or the blood flow to the kidney drops, the kidney releases renin. The liver makes angiotensinogen, renin turns it into angiotensin I, and ACE from the lung turns angiotensin I into angiotensin II. Angiotensin II constricts the vessels and raises the pressure, and the adrenal gland releases aldosterone so the kidney reabsorbs more Na+ and water, which raises blood volume.",
    "ar": "RAAS اختصار Renin–Angiotensin–Aldosterone System، والأعضاء اللي في الصورة هي الكلية والكبد والرئة والغدة الكظرية. لما الضغط أو تدفق الدم للكلية يقل، الكلية بتفرز رينين. الكبد بينتج أنجيوتنسينوجين، والرينين بيحوّله لأنجيوتنسين 1، وإنزيم ACE من الرئة بيحوّله لأنجيوتنسين 2. أنجيوتنسين 2 بيقبض الأوعية ويرفع الضغط، والغدة الكظرية بتفرز ألدوستيرون فالكلية بترجّع صوديوم وماء أكتر، وحجم الدم يزيد.",
    "img": {
     "src": "img/anatomy-l1-raas.jpg",
     "cap": "RAAS: kidney, liver, lung and adrenal gland.",
     "capAr": "نظام RAAS: الكلية والكبد والرئة والغدة الكظرية."
    },
    "steps": [
     [
      "Kidney releases renin",
      "الكلية تفرز رينين"
     ],
     [
      "Liver makes angiotensinogen",
      "الكبد ينتج أنجيوتنسينوجين"
     ],
     [
      "Renin: angiotensinogen to angiotensin I",
      "الرينين يحوّله لأنجيوتنسين 1"
     ],
     [
      "Lung ACE: angiotensin I to angiotensin II",
      "إنزيم ACE يحوّله لأنجيوتنسين 2"
     ],
     [
      "Angiotensin II: vasoconstriction, pressure up",
      "انقباض الأوعية والضغط يرتفع"
     ],
     [
      "Adrenal gland releases aldosterone",
      "الغدة الكظرية تفرز ألدوستيرون"
     ],
     [
      "Kidney: more Na+ and water kept",
      "الكلية ترجّع صوديوم وماء أكتر"
     ]
    ]
   }
  ],
  "flash": [
   [
    "Kidney layers, outside in?",
    "Capsule, cortex, medulla",
    "طبقات الكلية من بره لجوه؟",
    "الكبسولة، القشرة، اللب"
   ],
   [
    "Where are the renal pyramids?",
    "In the renal medulla, the inner layer",
    "فين الأهرامات الكلوية؟",
    "في اللب الكلوي، الطبقة الداخلية"
   ],
   [
    "Site of blood filtration?",
    "The glomerulus, inside Bowman's capsule",
    "فين بيترشّح الدم؟",
    "في الجلوميرولس، جوه كبسولة بومان"
   ],
   [
    "Descending vs ascending limb?",
    "Water leaves the descending limb; ions leave the ascending limb",
    "الجزء الهابط والصاعد؟",
    "الماء بيخرج من الهابط، والأيونات بتخرج من الصاعد"
   ],
   [
    "Nephron order?",
    "Glomerulus, Bowman's, PCT, loop of Henle, DCT, collecting duct",
    "ترتيب النيفرون؟",
    "الجلوميرولس، كبسولة بومان، القريب، حلقة هنلي، البعيد، القناة الجامعة"
   ],
   [
    "ADH: source and action?",
    "Made in the hypothalamus, released by the posterior pituitary; acts on collecting ducts to reabsorb water",
    "ADH: مصدره ووظيفته؟",
    "بيتصنع في الهيبوثالامس، بيتفرز من النخامية الخلفية، وبيخلّي القنوات الجامعة ترجّع الماء"
   ],
   [
    "What does ACE do?",
    "In the lung, it turns angiotensin I into angiotensin II",
    "إنزيم ACE بيعمل إيه؟",
    "في الرئة، بيحوّل أنجيوتنسين ١ لأنجيوتنسين ٢"
   ],
   [
    "What does erythropoietin do?",
    "Stimulates red blood cell production in the bone marrow",
    "الإريثروبويتين بيعمل إيه؟",
    "بيحفّز نخاع العظم ينتج كريات حمراء"
   ],
   [
    "Path of urine?",
    "Pyramids, papillae, calyces, renal pelvis, ureter, bladder",
    "مسار البول؟",
    "الأهرامات، الحلمات، الكأسات، الحوض، الحالب، المثانة"
   ]
  ],
  "quiz": [
   {
    "q": "Which kidney layer contains the renal pyramids?",
    "qAr": "أي طبقة في الكلية فيها الأهرامات الكلوية؟",
    "opts": [
     "Renal cortex",
     "Renal medulla",
     "Renal capsule",
     "Renal pelvis"
    ],
    "optAr": [
     "قشرة الكلية",
     "اللب الكلوي",
     "كبسولة الكلية",
     "حوض الكلية"
    ],
    "a": 1,
    "ex": "The pyramids sit in the inner layer, the renal medulla.",
    "exAr": "الأهرامات في الطبقة الداخلية، اللب الكلوي."
   },
   {
    "q": "Where does blood filtration take place?",
    "qAr": "فين بيحصل ترشيح الدم؟",
    "opts": [
     "Glomerulus",
     "PCT",
     "DCT",
     "Collecting duct"
    ],
    "optAr": [
     "الجلوميرولس",
     "الأنبوب الملتف القريب",
     "الأنبوب الملتف البعيد",
     "القناة الجامعة"
    ],
    "a": 0,
    "ex": "The glomerulus is the capillary network where blood is filtered.",
    "exAr": "الجلوميرولس هو شبكة الشعيرات اللي بيترشّح فيها الدم."
   },
   {
    "q": "Which part of the loop of Henle is impermeable to water?",
    "qAr": "أي جزء من حلقة هنلي لا يسمح بمرور الماء؟",
    "opts": [
     "Descending limb",
     "Collecting duct",
     "Ascending limb",
     "Bowman's capsule"
    ],
    "optAr": [
     "الجزء الهابط",
     "القناة الجامعة",
     "الجزء الصاعد",
     "كبسولة بومان"
    ],
    "a": 2,
    "ex": "The ascending limb is impermeable to water and reabsorbs ions.",
    "exAr": "الجزء الصاعد لا يسمح بمرور الماء وبيعيد امتصاص الأيونات."
   },
   {
    "q": "Which hormone is released by the posterior pituitary and acts on the collecting ducts?",
    "qAr": "أي هرمون بتفرزه الغدة النخامية الخلفية وبيشتغل على القنوات الجامعة؟",
    "opts": [
     "Renin",
     "Aldosterone",
     "Erythropoietin",
     "ADH"
    ],
    "optAr": [
     "الرينين",
     "الألدوستيرون",
     "الإريثروبويتين",
     "الهرمون المضاد للإدرار ADH"
    ],
    "a": 3,
    "ex": "ADH is stored and released by the posterior pituitary and increases water reabsorption.",
    "exAr": "ADH بيتخزّن ويتفرز من النخامية الخلفية وبيزوّد رجوع الماء."
   },
   {
    "q": "ACE (from the lungs) converts:",
    "qAr": "إنزيم ACE (من الرئة) بيحوّل:",
    "opts": [
     "Angiotensinogen into angiotensin I",
     "Angiotensin I into angiotensin II",
     "Angiotensin II into aldosterone",
     "Renin into angiotensinogen"
    ],
    "optAr": [
     "الأنجيوتنسينوجين إلى أنجيوتنسين ١",
     "أنجيوتنسين ١ إلى أنجيوتنسين ٢",
     "أنجيوتنسين ٢ إلى ألدوستيرون",
     "الرينين إلى أنجيوتنسينوجين"
    ],
    "a": 1,
    "ex": "ACE converts angiotensin I into angiotensin II.",
    "exAr": "ACE بيحوّل أنجيوتنسين 1 لأنجيوتنسين 2."
   }
  ],
  "mistakes": [
   [
    "Water and ions leave in different limbs",
    "Water leaves in the descending limb; ions (Na+, Cl-, K+) leave in the ascending limb.",
    "الماء بيطلع من الجزء النازل، والأيونات بتطلع من الجزء الصاعد."
   ],
   [
    "Filtration vs reabsorption",
    "Only the glomerulus filters; the tubules reabsorb and secrete.",
    "الترشيح في الجلوميرولس بس، والأنابيب بتعيد الامتصاص وبتفرز."
   ]
  ]
 },
 "anatomy-l2": {
  "titleAr": "المعدة: التركيب والجدار والخلايا",
  "blocks": [
   {
    "t": "lead",
    "en": "The stomach is a J-shaped muscular bag between the esophagus and the duodenum. It stores a meal, mixes it, and starts protein digestion.",
    "ar": "المعدة كيس عضلي على شكل حرف J بين المريء والاثنا عشر: بتخزّن الوجبة، بتخلطها، وبتدي أول خطوة في هضم البروتين."
   },
   {
    "t": "h",
    "en": "Where it sits",
    "ar": "مكانها"
   },
   {
    "t": "fig",
    "src": "img/anatomy-l2-tract.jpg",
    "cap": "The gastrointestinal tract: the stomach between esophagus and duodenum.",
    "capAr": "القناة الهضمية: المعدة بين المريء والاثنا عشر."
   },
   {
    "t": "text",
    "en": "Upper left abdomen, under the diaphragm, in front of the pancreas and behind the left lobe of the liver.",
    "ar": "في الجزء العلوي الأيسر من البطن، تحت الحجاب الحاجز، قدام البنكرياس وورا الفص الشمال من الكبد."
   },
   {
    "t": "h",
    "en": "Five parts",
    "ar": "خمسة أجزاء"
   },
   {
    "t": "fig",
    "src": "img/anatomy-l2-parts.jpg",
    "cap": "Parts of the stomach: cardia, fundus, body, antrum, pylorus.",
    "capAr": "أجزاء المعدة: الفؤاد، القاع، الجسم، الأنتروم، البواب."
   },
   {
    "t": "defs",
    "items": [
     ["Cardia", "الفؤاد", "Where the esophagus enters.", "مدخل المريء للمعدة."],
     ["Fundus", "القاع", "Upper dome that stores food and gas.", "الجزء العلوي المستدير، بيخزّن الطعام والغازات."],
     ["Body", "الجسم", "Main region that secretes gastric juice.", "الجزء الأكبر، بيفرز العصارة المعدية."],
     ["Antrum", "الأنتروم", "Grinds and mixes the food.", "بيطحن الطعام ويخلطه."],
     ["Pylorus", "البواب", "Gate to the duodenum, with its sphincter.", "بوابة الاثنا عشر بعضلتها العاصرة."]
    ]
   },
   {
    "t": "h",
    "en": "The path of food",
    "ar": "طريق الطعام"
   },
   {
    "t": "steps",
    "items": [
     ["Esophagus", "المريء"],
     ["Cardia", "الفؤاد: المدخل"],
     ["Fundus", "القاع: التخزين"],
     ["Body", "الجسم: العصارة المعدية"],
     ["Antrum", "الأنتروم: الخلط والطحن"],
     ["Pylorus, then duodenum", "البواب، وبعده الاثنا عشر"]
    ]
   },
   {
    "t": "h",
    "en": "The wall in four layers",
    "ar": "الجدار أربع طبقات"
   },
   {
    "t": "fig",
    "src": "img/anatomy-l2-histology.jpg",
    "cap": "A section of the stomach wall with its layers labelled.",
    "capAr": "قطاع في جدار المعدة بطبقاته المكتوبة."
   },
   {
    "t": "defs",
    "items": [
     ["Mucosa", "المخاطية", "Folds and glands that make mucus, acid and enzymes.", "فيها الغدد، وبتفرز المخاط والحمض والإنزيمات."],
     ["Submucosa", "تحت المخاطية", "Blood vessels, lymphatics and nerves.", "أوعية دموية ولمفاوية وأعصاب."],
     ["Muscularis", "العضلية", "Three muscle layers that churn the food.", "تلات طبقات عضلية بتخلط الطعام."],
     ["Serosa", "المصلية", "The outer protective coat.", "الغلاف الخارجي الواقي."]
    ]
   },
   {
    "t": "h",
    "en": "The gastric gland",
    "ar": "الغدة المعدية"
   },
   {
    "t": "fig",
    "src": "img/anatomy-l2-glands.jpg",
    "cap": "Gastric glands: mucous, parietal, chief and G-cells.",
    "capAr": "الغدد المعدية: المخاطية والجدارية والرئيسية وخلايا G."
   },
   {
    "t": "defs",
    "items": [
     ["Surface mucous cell", "الخلية المخاطية السطحية", "Mucus that protects the lining.", "مخاط بيحمي بطانة المعدة."],
     ["Parietal cell", "الخلية الجدارية", "HCl and intrinsic factor.", "حمض الهيدروكلوريك والعامل الداخلي."],
     ["Chief cell", "الخلية الرئيسية", "Pepsinogen and gastric lipase.", "بيبسينوجين وليباز المعدة."],
     ["G-cell", "خلية G", "Gastrin, released into the blood.", "بتفرز الجاسترين في الدم."]
    ]
   },
   {
    "t": "text",
    "en": "Intrinsic factor from the parietal cells is what lets the ileum absorb vitamin B12.",
    "ar": "العامل الداخلي من الخلايا الجدارية هو اللي بيخلّي اللفائفي يمتص فيتامين B12."
   },
   {
    "t": "h",
    "en": "One job per part",
    "ar": "كل جزء ووظيفته"
   },
   {
    "t": "cmp",
    "head": ["Part", "What it does"],
    "headAr": ["الجزء", "وظيفته"],
    "rows": [
     ["Cardia", "Lets food in from the esophagus", "المدخل", "بيستقبل الطعام من المريء."],
     ["Fundus", "Stores food and gas", "المخزن", "بيخزّن الطعام والغازات."],
     ["Body", "Secretes acid, pepsinogen and mucus", "المصنع", "بيفرز الحمض والبيبسينوجين والمخاط."],
     ["Antrum", "Mixes and grinds the food into chyme", "الخلاط", "بيخلط ويطحن لحد ما يبقى كيموس."],
     ["Pylorus", "Controls emptying, one squirt at a time", "البوابة", "بيتحكم في التفريغ دفعة دفعة."],
     ["Duodenum", "Receives the chyme: first part of the small intestine", "المستقبل", "بيستقبل الكيموس، وهو أول الأمعاء الدقيقة."]
    ]
   },
   {
    "t": "h",
    "en": "What the stomach does",
    "ar": "وظائف المعدة"
   },
   {
    "t": "text",
    "en": "Stores a large meal, mixes it with acid and enzymes, starts protein digestion, kills most swallowed microbes, and absorbs only a little water, ions and some drugs such as aspirin.",
    "ar": "بتخزّن الوجبة الكبيرة، بتخلطها بالحمض والإنزيمات، بتبدأ هضم البروتين، بتقتل معظم الميكروبات المبلوعة، وبتمتص شوية ماء وأيونات وبعض الأدوية زي الأسبرين."
   },
   {
    "t": "h",
    "en": "Protein digestion, step by step",
    "ar": "هضم البروتين خطوة بخطوة"
   },
   {
    "t": "steps",
    "items": [
     ["Chief cells release pepsinogen", "الخلايا الرئيسية بتفرز بيبسينوجين"],
     ["Parietal cells release HCl", "الخلايا الجدارية بتفرز الحمض"],
     ["HCl denatures the proteins", "الحمض بيفكّك البروتينات"],
     ["HCl turns pepsinogen into pepsin", "الحمض بيحوّل البيبسينوجين لبيبسين"],
     ["Pepsin cuts proteins into peptides", "البيبسين بيقصّ البروتينات لببتيدات"]
    ]
   }
  ],
  "flash": [
   ["Parts of the stomach, in order?", "Cardia, fundus, body, antrum, pylorus", "أجزاء المعدة بالترتيب؟", "الفؤاد، القاع، الجسم، الأنتروم، البواب"],
   ["Wall layers, inside out?", "Mucosa, submucosa, muscularis, serosa", "طبقات الجدار من الداخل للخارج؟", "المخاطية، تحت المخاطية، العضلية، المصلية"],
   ["Parietal cells secrete?", "HCl and intrinsic factor", "الخلايا الجدارية بتفرز إيه؟", "الحمض والعامل الداخلي"],
   ["Chief cells secrete?", "Pepsinogen and gastric lipase", "الخلايا الرئيسية بتفرز إيه؟", "بيبسينوجين وليباز المعدة"],
   ["G-cells secrete?", "Gastrin, which stimulates acid production", "خلايا G بتفرز إيه؟", "الجاسترين، اللي بيحفّز إفراز الحمض"],
   ["Intrinsic factor is needed for?", "Vitamin B12 absorption in the ileum", "العامل الداخلي محتاجينه لإيه؟", "لامتصاص فيتامين B12 في اللفائفي"],
   ["What turns pepsinogen into pepsin?", "HCl from the parietal cells", "إيه اللي بيحوّل البيبسينوجين لبيبسين؟", "الحمض اللي بتفرزه الخلايا الجدارية"],
   ["What does the pylorus control?", "Emptying of food into the duodenum", "البواب بيتحكم في إيه؟", "مرور الطعام للاثنا عشر"],
   ["Fundus vs body?", "Fundus stores food and gas; body secretes gastric juice", "القاع والجسم؟", "القاع بيخزّن، والجسم بيفرز العصارة"]
  ],
  "quiz": [
   {
    "q": "Which part controls the emptying of food into the small intestine?",
    "qAr": "أي جزء بيتحكم في مرور الطعام للأمعاء الدقيقة؟",
    "opts": ["Cardia", "Fundus", "Pylorus", "Body"],
    "optAr": ["الفؤاد", "القاع", "البواب", "الجسم"],
    "a": 2,
    "ex": "The pylorus controls emptying through the pyloric sphincter.",
    "exAr": "البواب بيتحكم في التفريغ من خلال العضلة العاصرة البوابية."
   },
   {
    "q": "Which cells secrete HCl and intrinsic factor?",
    "qAr": "أي خلايا بتفرز الحمض والعامل الداخلي؟",
    "opts": ["Parietal cells", "Chief cells", "Mucous cells", "G-cells"],
    "optAr": ["الخلايا الجدارية", "الخلايا الرئيسية", "الخلايا المخاطية", "خلايا G"],
    "a": 0,
    "ex": "Parietal cells secrete hydrochloric acid and intrinsic factor.",
    "exAr": "الخلايا الجدارية بتفرز حمض الهيدروكلوريك والعامل الداخلي."
   },
   {
    "q": "Which cells secrete the hormone gastrin?",
    "qAr": "أي خلايا بتفرز هرمون الجاسترين؟",
    "opts": ["Mucous cells", "Parietal cells", "Chief cells", "G-cells"],
    "optAr": ["الخلايا المخاطية", "الخلايا الجدارية", "الخلايا الرئيسية", "خلايا G"],
    "a": 3,
    "ex": "G-cells secrete gastrin, which stimulates acid production.",
    "exAr": "خلايا G بتفرز الجاسترين اللي بيحفّز إنتاج الحمض."
   },
   {
    "q": "Intrinsic factor is essential for the absorption of which vitamin?",
    "qAr": "العامل الداخلي ضروري لامتصاص أي فيتامين؟",
    "opts": ["Vitamin D", "Vitamin B12", "Vitamin K", "Vitamin A"],
    "optAr": ["فيتامين D", "فيتامين B12", "فيتامين K", "فيتامين A"],
    "a": 1,
    "ex": "Intrinsic factor is needed to absorb vitamin B12 in the ileum.",
    "exAr": "العامل الداخلي ضروري لامتصاص فيتامين B12 في اللفائفي."
   },
   {
    "q": "Pepsinogen is converted into:",
    "qAr": "البيبسينوجين بيتحول إلى:",
    "opts": ["Gastrin", "Pepsin", "Mucus", "HCl"],
    "optAr": ["جاسترين", "بيبسين", "مخاط", "حمض هيدروكلوريك"],
    "a": 1,
    "ex": "HCl activates pepsinogen into pepsin.",
    "exAr": "الحمض بينشّط البيبسينوجين لبيبسين."
   }
  ],
  "mistakes": [
   [
    "Chief cells do not secrete pepsin",
    "They secrete pepsinogen, which is inactive; HCl activates it into pepsin.",
    "الخلايا الرئيسية بتفرز بيبسينوجين غير نشط، والحمض هو اللي بينشّطه لبيبسين."
   ],
   [
    "Parietal vs chief",
    "Parietal = acid + intrinsic factor. Chief = pepsinogen + gastric lipase.",
    "الجدارية = حمض وعامل داخلي. الرئيسية = بيبسينوجين وليباز."
   ]
  ]
 },
  "anatomy-l3": {
  "titleAr": "البنكرياس: مطبخ الإنزيمات وحُرّاس السكر",
  "blocks": [
   {
    "t": "lead",
    "en": "The pancreas is two organs in one: a kitchen that makes digestive enzymes, and a sugar-control system that keeps blood glucose steady.",
    "ar": "البنكرياس عضوين في عضو واحد: مطبخ بيصنع الإنزيمات الهاضمة، ونظام بيحافظ على سكر الدم ثابت."
   },
   {
    "t": "h",
    "en": "Where it sits",
    "ar": "مكانه"
   },
   {
    "t": "fig",
    "src": "anatomy-l3-anatomy.jpg",
    "cap": "The pancreas lies behind the stomach, between the duodenum and the spleen.",
    "capAr": "البنكرياس ورا المعدة، بين الاثنا عشر والطحال."
   },
   {
    "t": "text",
    "en": "A soft, elongated gland in the upper abdomen, behind the stomach: it runs from the curve of the duodenum on the right to the spleen on the left. It belongs to the digestive system and the endocrine system at the same time.",
    "ar": "غدة طرية مستطيلة في أعلى البطن ورا المعدة: بتمتد من انحناءة الاثنا عشر على اليمين للطحال على الشمال، وبتنتمي للجهاز الهضمي والجهاز الصماوي في نفس الوقت."
   },
   {
    "t": "h",
    "en": "Four parts",
    "ar": "أربعة أجزاء"
   },
   {
    "t": "fig",
    "src": "anatomy-l3-parts.jpg",
    "cap": "Head, neck, body and tail.",
    "capAr": "الرأس والعنق والجسم والذيل."
   },
   {
    "t": "defs",
    "items": [
     ["Head", "الرأس", "The widest part, fitting the curve of the duodenum.", "أعرض جزء، وبيدخل في انحناءة الاثنا عشر."],
     ["Neck", "العنق", "Short section joining the head to the body.", "الجزء القصير اللي بيوصّل الرأس بالجسم."],
     ["Body", "الجسم", "The long central part of the gland.", "الجزء الأوسط الطويل من الغدة."],
     ["Tail", "الذيل", "Narrow end, lying near the spleen.", "الطرف الضيق، وقريب من الطحال."]
    ]
   },
   {
    "t": "h",
    "en": "The duct system",
    "ar": "نظام القنوات"
   },
   {
    "t": "fig",
    "src": "anatomy-l3-ducts.jpg",
    "cap": "The main pancreatic duct joins the common bile duct at the duodenum.",
    "capAr": "القناة البنكرياسية الرئيسية بتتحد مع القناة الصفراوية المشتركة عند الاثنا عشر."
   },
   {
    "t": "text",
    "en": "The main duct runs the length of the gland, joins the common bile duct, and opens into the duodenum. A smaller accessory duct may open separately.",
    "ar": "القناة الرئيسية بتمتد على طول الغدة، وبتنضم للقناة الصفراوية المشتركة، وبتفتح في الاثنا عشر. والقناة الإضافية الأصغر ممكن تفتح لوحدها."
   },
   {
    "t": "h",
    "en": "Two jobs: 98% and 2%",
    "ar": "وظيفتان: 98% و2%"
   },
   {
    "t": "cmp",
    "head": ["Exocrine", "Endocrine"],
    "headAr": ["الجزء الخارجي", "الجزء الصماوي"],
    "rows": [
     ["About 98% of the gland", "About 2% of the gland", "النسبة", "حوالي 2% من الغدة."],
     ["Acinar cells", "Islets of Langerhans", "الخلايا", "جزر لانجرهانس."],
     ["Enzymes into the duodenum", "Hormones into the blood", "المخرَج", "هرمونات للدم مباشرة."],
     ["Digests fats, proteins and carbohydrates", "Controls blood glucose", "الوظيفة", "بيضبط سكر الدم."]
    ]
   },
   {
    "t": "h",
    "en": "The enzyme kitchen",
    "ar": "مطبخ الإنزيمات"
   },
   {
    "t": "fig",
    "src": "anatomy-l3-enzymes.jpg",
    "cap": "Six enzymes, each with its own target.",
    "capAr": "ست إنزيمات، كل واحد ليه هدفه."
   },
   {
    "t": "defs",
    "items": [
     ["Trypsin", "التربسين", "Breaks proteins into smaller peptides.", "بيكسّر البروتينات لببتيدات أصغر."],
     ["Chymotrypsin", "الكيموتربسين", "Cuts peptide bonds at aromatic amino acids.", "بيقطّع الروابط عند الأحماض الأمينية العطرية."],
     ["Carboxypeptidase", "الكاربوكسي ببتيداز", "Cuts from the carboxyl (C-terminal) end.", "بيقصّ من الطرف الكربوكسيلي."],
     ["Pancreatic lipase", "الليباز البنكرياسي", "Fats into fatty acids and glycerol.", "بيحوّل الدهون لأحماض دهنية وجلسرين."],
     ["Pancreatic amylase", "الأميليز البنكرياسي", "Starch and glycogen into simple sugars.", "بيحوّل النشا والجليكوجين لسكريات بسيطة."],
     ["Nucleases", "النيوكلييزات", "DNA and RNA into nucleotides.", "بيكسّروا DNA وRNA لنيوكليوتيدات."]
    ]
   },
   {
    "t": "h",
    "en": "The islets and their hormones",
    "ar": "الجزر وهرموناتها"
   },
   {
    "t": "fig",
    "src": "anatomy-l3-histology.jpg",
    "cap": "Islets of Langerhans inside the pancreatic tissue.",
    "capAr": "جزر لانجرهانس جوه نسيج البنكرياس."
   },
   {
    "t": "defs",
    "items": [
     ["Beta cell", "خلية بيتا", "Insulin: lowers blood glucose.", "الإنسولين: بيخفّض سكر الدم."],
     ["Alpha cell", "خلية ألفا", "Glucagon: raises blood glucose.", "الجلوكاجون: بيرفع سكر الدم."],
     ["Delta cell", "خلية دلتا", "Somatostatin: damps insulin and glucagon.", "السوماتوستاتين: بيثبّط الإنسولين والجلوكاجون."],
     ["PP (F) cell", "خلية PP", "Pancreatic polypeptide: controls enzyme and bile secretion.", "الببتيد البنكرياسي: بيتحكم في إفراز الإنزيمات والصفراء."]
    ]
   },
   {
    "t": "h",
    "en": "Insulin, step by step",
    "ar": "الإنسولين خطوة بخطوة"
   },
   {
    "t": "steps",
    "items": [
     ["Glucose enters the beta cells", "الجلوكوز بيدخل خلايا بيتا"],
     ["Insulin is released into the blood", "الإنسولين بيتطلّق في الدم"],
     ["It binds receptors on liver, muscle and fat", "بيرتبط بمستقبلاته على الكبد والعضلات والدهون"],
     ["Glucose becomes glycogen and fat", "الجلوكوز بيتحول لجليكوجين ودهون"],
     ["Blood glucose falls, secretion stops", "سكر الدم بيقل، فالإفراز بيقف"]
    ]
   },
   {
    "t": "h",
    "en": "Glucagon, step by step",
    "ar": "الجلوكاجون خطوة بخطوة"
   },
   {
    "t": "steps",
    "items": [
     ["Low glucose triggers the alpha cells", "انخفاض السكر بيحفّز خلايا ألفا"],
     ["Glucagon binds receptors on liver cells", "الجلوكاجون بيرتبط بمستقبلات خلايا الكبد"],
     ["Glycogen is broken into glucose", "الجليكوجين بيتكسّر لجلوكوز"],
     ["New glucose is made from amino acids", "بيتصنع جلوكوز جديد من الأحماض الأمينية"],
     ["Glucose leaves the liver into the blood", "الجلوكوز بيخرج من الكبد للدم"]
    ]
   },
   {
    "t": "h",
    "en": "The seesaw",
    "ar": "الميزان"
   },
   {
    "t": "fig",
    "src": "anatomy-l3-feedback.jpg",
    "cap": "The feedback loop that keeps blood glucose near 90 mg/dL.",
    "capAr": "دورة التغذية الراجعة اللي بتحافظ على سكر الدم حوالي 90."
   },
   {
    "t": "cmp",
    "head": ["After a meal", "Fasting"],
    "headAr": ["بعد الأكل", "في الصيام"],
    "rows": [
     ["Blood glucose is high", "Blood glucose is low", "السكر", "سكر الدم واطي."],
     ["Insulin up, glucagon down", "Glucagon up, insulin down", "الهرمونات", "الجلوكاجون يزيد والإنسولين يقل."],
     ["The liver stores glucose as glycogen", "The liver releases glucose", "الكبد", "الكبد بيطلّق الجلوكوز."],
     ["Glucose comes down", "Glucose comes up", "النتيجة", "السكر بيطلع."]
    ]
   },
   {
    "t": "text",
    "en": "Normal blood glucose is about 70 to 110 mg/dL. Both loops pull the level back to that set point.",
    "ar": "المعدل الطبيعي لسكر الدم من 70 لـ 110 mg/dL تقريبًا، والدورتين بيرجّعوا المستوى للنقطة دي."
   }
  ],
  "flash": [
   ["Four parts of the pancreas?", "Head, neck, body, tail", "أجزاء البنكرياس الأربعة؟", "الرأس، العنق، الجسم، الذيل"],
   ["Which part fits the duodenal curve?", "The head", "أنهي جزء بيدخل في انحناءة الاثنا عشر؟", "الرأس"],
   ["Exocrine vs endocrine share?", "Exocrine about 98%, endocrine about 2%", "نسبة الخارجي والصماوي؟", "الخارجي 98% تقريبًا والصماوي 2%"],
   ["Acinar cells make?", "Digestive enzymes for the duodenum", "الخلايا العنبية بتصنع إيه؟", "الإنزيمات الهاضمة اللي بتروح للاثنا عشر"],
   ["Beta cells make?", "Insulin, which lowers blood glucose", "خلايا بيتا بتصنع إيه؟", "الإنسولين، اللي بيخفّض سكر الدم"],
   ["Alpha cells make?", "Glucagon, which raises blood glucose", "خلايا ألفا بتصنع إيه؟", "الجلوكاجون، اللي بيرفع سكر الدم"],
   ["Insulin puts glucose where?", "Into glycogen in liver and muscle, and into fat", "الإنسولين بيودّي الجلوكوز فين؟", "جليكوجين في الكبد والعضلات، ودهون في النسيج الدهني"],
   ["Glycogenesis vs glycogenolysis?", "Making glycogen vs breaking it down", "تكوين الجليكوجين وتكسيره؟", "الإنسولين بيبني الجليكوجين، والجلوكاجون بيكسّره"],
   ["Normal blood glucose?", "About 70 to 110 mg/dL", "المعدل الطبيعي لسكر الدم؟", "من 70 لـ 110 mg/dL تقريبًا"]
  ],
  "quiz": [
   {
    "q": "Which part of the pancreas fits into the curve of the duodenum?",
    "qAr": "أي جزء من البنكرياس بيدخل في انحناءة الاثنا عشر؟",
    "opts": ["Head", "Neck", "Body", "Tail"],
    "optAr": ["الرأس", "العنق", "الجسم", "الذيل"],
    "a": 0,
    "ex": "The head is the widest part and sits in the duodenal curve.",
    "exAr": "الرأس أعرض جزء، وبيدخل في انحناءة الاثنا عشر."
   },
   {
    "q": "The exocrine part (about 98%) is made up of:",
    "qAr": "الجزء الخارجي (حوالي 98%) مكوّن من:",
    "opts": ["Beta cells", "Acinar cells", "Alpha cells", "PP cells"],
    "optAr": ["خلايا بيتا", "الخلايا العنبية", "خلايا ألفا", "خلايا PP"],
    "a": 1,
    "ex": "Acinar cells produce the digestive enzymes.",
    "exAr": "الخلايا العنبية هي اللي بتنتج الإنزيمات الهاضمة."
   },
   {
    "q": "Which cells secrete insulin?",
    "qAr": "أي خلايا بتفرز الإنسولين؟",
    "opts": ["Alpha cells", "Delta cells", "Beta cells", "PP cells"],
    "optAr": ["خلايا ألفا", "خلايا دلتا", "خلايا بيتا", "خلايا PP"],
    "a": 2,
    "ex": "Beta cells of the islets secrete insulin, which lowers blood glucose.",
    "exAr": "خلايا بيتا في الجزر بتفرز الإنسولين اللي بيخفّض سكر الدم."
   },
   {
    "q": "What does glucagon do in the liver?",
    "qAr": "إيه اللي بيعمله الجلوكاجون في الكبد؟",
    "opts": ["Forms glycogen", "Breaks glycogen down into glucose", "Makes fat", "Lowers blood glucose"],
    "optAr": ["بيكوّن جليكوجين", "بيكسّر الجليكوجين لجلوكوز", "بيصنّع دهون", "بيخفّض سكر الدم"],
    "a": 1,
    "ex": "Glycogenolysis: glucagon breaks glycogen into glucose and releases it.",
    "exAr": "تكسير الجليكوجين: الجلوكاجون بيحوّله لجلوكوز وبيطلّقه في الدم."
   },
   {
    "q": "After a meal, what happens to insulin and glucagon?",
    "qAr": "بعد الأكل، إيه اللي بيحصل للإنسولين والجلوكاجون؟",
    "opts": ["Both go up", "Both go down", "Insulin down, glucagon up", "Insulin up, glucagon down"],
    "optAr": ["الاتنين بيزيدوا", "الاتنين بيقلّوا", "الإنسولين يقل والجلوكاجون يزيد", "الإنسولين يزيد والجلوكاجون يقل"],
    "a": 3,
    "ex": "High glucose after a meal raises insulin and lowers glucagon, so glucose falls.",
    "exAr": "بعد الأكل الجلوكوز عالي، فالإنسولين يزيد والجلوكاجون يقل، والسكر ينزل."
   }
  ],
  "mistakes": [
   [
    "Insulin vs glucagon",
    "Insulin lowers glucose (beta cells). Glucagon raises it (alpha cells). Do not swap them.",
    "الإنسولين بيخفّض (بيتا)، والجلوكاجون بيرفع (ألفا). متبدّلهمش."
   ],
   [
    "Glycogenesis vs glycogenolysis",
    "Glycogenesis = building glycogen (insulin). Glycogenolysis = breaking it down (glucagon).",
    "تكوين الجليكوجين بالإنسولين، وتكسيره بالجلوكاجون."
   ],
   [
    "98% vs 2%",
    "Exocrine is about 98% (enzymes to the duodenum). Endocrine is only about 2% (hormones to the blood).",
    "الخارجي 98% (إنزيمات للاثنا عشر)، والصماوي 2% بس (هرمونات للدم)."
   ]
  ]
 },
  "anatomy-l4": {
  "titleAr": "الكبد والأمعاء: رحلة الأكل",
  "blocks": [
   {
    "t": "lead",
    "en": "One tube, six to seven metres long, where food is finished, absorbed and turned into waste. The liver sits above it, making bile and running the body's chemistry.",
    "ar": "أنبوبة واحدة طولها 6 لـ 7 أمتار، الأكل فيها بيتكمّل وبيتمتص ويتحوّل لفضلات. والكبد فوقها بيصنع الصفراء وبيشغّل كيمياء الجسم."
   },
   {
    "t": "h",
    "en": "The liver",
    "ar": "الكبد"
   },
   {
    "t": "fig",
    "src": "anatomy-l4-liver.jpg",
    "cap": "The liver, gallbladder, ducts, pancreas and stomach.",
    "capAr": "الكبد والمرارة والقنوات والبنكرياس والمعدة."
   },
   {
    "t": "text",
    "en": "A large reddish-brown organ in the right upper abdomen, just below the diaphragm and above the stomach and intestines. It is the largest internal organ: about 1.5 kg in adults.",
    "ar": "عضو كبير لونه بني محمر في أعلى يمين البطن، تحت الحجاب الحاجز مباشرةً وفوق المعدة والأمعاء. وهو أكبر عضو داخلي: حوالي 1.5 كجم عند البالغين."
   },
   {
    "t": "h",
    "en": "Five functions of the liver",
    "ar": "خمس وظائف للكبد"
   },
   {
    "t": "defs",
    "items": [
     ["Metabolism", "الأيض", "Of carbohydrates, fats and proteins.", "للكربوهيدرات والدهون والبروتينات."],
     ["Detoxification", "إزالة السموم", "Of drugs and toxins.", "من الأدوية والسموم."],
     ["Storage", "التخزين", "Of vitamins and minerals.", "للفيتامينات والمعادن."],
     ["Bile production", "إنتاج الصفراء", "Bile helps digest fats.", "الصفراء بتساعد في هضم الدهون."],
     ["Plasma proteins", "بروتينات البلازما", "Albumin and clotting factors.", "الألبومين وعوامل التجلط."]
    ]
   },
   {
    "t": "h",
    "en": "The food journey",
    "ar": "رحلة الأكل"
   },
   {
    "t": "steps",
    "items": [
     ["Stomach", "المعدة"],
     ["Duodenum: gets bile and pancreatic juice", "الاثنا عشر: بيستقبل الصفراء وعصارة البنكرياس"],
     ["Jejunum: villi absorb nutrients", "الصائم: الزغابات بتمتص العناصر الغذائية"],
     ["Ileum: absorbs vitamin B12", "اللفائفي: بيمتص فيتامين ب12"],
     ["Large intestine: absorbs water, forms feces", "الأمعاء الغليظة: بتمتص الماء وبتكوّن البراز"],
     ["Rectum then anus: waste leaves the body", "المستقيم ثم فتحة الشرج: خروج الفضلات"]
    ]
   },
   {
    "t": "h",
    "en": "The small intestine",
    "ar": "الأمعاء الدقيقة"
   },
   {
    "t": "fig",
    "src": "anatomy-l4-small-parts.jpg",
    "cap": "Duodenum, jejunum and ileum.",
    "capAr": "الاثنا عشر، الصائم، واللفائفي."
   },
   {
    "t": "text",
    "en": "About 6 to 7 metres long, in the central and lower abdomen. It runs from the pylorus of the stomach to the large intestine, and it is where digestion finishes and nutrients are absorbed.",
    "ar": "طولها حوالي 6 لـ 7 أمتار، في وسط وأسفل البطن. بتمتد من بوابة المعدة للأمعاء الغليظة، وفيها الهضم بيكتمل والعناصر الغذائية بتتمتص."
   },
   {
    "t": "h",
    "en": "Its three parts",
    "ar": "أجزاؤها الثلاثة"
   },
   {
    "t": "defs",
    "items": [
     ["Duodenum", "الاثنا عشر", "About 25 cm, shaped like a C. Gets bile and pancreatic juice; the main site of chemical digestion.", "حوالي 25 سم، وشكله زي حرف C. بيستقبل الصفراء وعصارة البنكرياس، وهو الموقع الرئيسي للهضم الكيميائي."],
     ["Jejunum", "الصائم", "About 2.5 m. The middle part, rich in blood vessels and villi.", "حوالي 2.5 متر. الجزء الأوسط، غني بالأوعية الدموية والزغابات."],
     ["Ileum", "اللفائفي", "About 3.5 m. The last part; absorbs vitamin B12 and what is left.", "حوالي 3.5 متر. الجزء الأخير، وبيمتص فيتامين ب12 والباقي."]
    ]
   },
   {
    "t": "h",
    "en": "Four layers of the wall",
    "ar": "أربع طبقات في الجدار"
   },
   {
    "t": "steps",
    "items": [
     ["Mucosa: villi and microvilli raise the absorbing surface", "المخاطية: الزغابات والزغيبات بتزوّد مساحة الامتصاص"],
     ["Submucosa: blood vessels, nerves, lymph", "تحت المخاطية: أوعية دموية وأعصاب ولمف"],
     ["Muscular layer: smooth muscle for peristalsis", "الطبقة العضلية: عضلات ملساء للحركة الدودية"],
     ["Serosa: the outer protective layer", "المصلية: الطبقة الخارجية الواقية"]
    ]
   },
   {
    "t": "h",
    "en": "The large intestine",
    "ar": "الأمعاء الغليظة"
   },
   {
    "t": "fig",
    "src": "anatomy-l4-colon.jpg",
    "cap": "Cecum, ascending, transverse, descending and sigmoid colon, then the rectum.",
    "capAr": "الأعور، ثم القولون الصاعد والمستعرض والهابط والسيني، ثم المستقيم."
   },
   {
    "t": "text",
    "en": "About 1.5 metres long. It frames the small intestine and ends at the anus. It absorbs water and electrolytes, forms and stores feces, and its bacteria make vitamin K.",
    "ar": "طولها حوالي متر ونصف. بتحيط بالأمعاء الدقيقة وبتنتهي عند فتحة الشرج. بتمتص الماء والأيونات، وبتكوّن البراز وبتخزّنه، وبكتيرياها بتصنع فيتامين ك."
   },
   {
    "t": "h",
    "en": "Its parts, in order",
    "ar": "أجزاؤها بالترتيب"
   },
   {
    "t": "defs",
    "items": [
     ["Cecum", "الأعور", "The first pouch-like section, connected to the appendix.", "أول جزء شكله كيس، ومتصل بالزائدة الدودية."],
     ["Ascending colon", "القولون الصاعد", "Runs up the right side.", "بيطلع في الناحية اليمين."],
     ["Transverse colon", "القولون المستعرض", "Crosses the abdomen.", "بيعدّي بالعرض."],
     ["Descending colon", "القولون الهابط", "Runs down the left side.", "بينزل في الناحية الشمال."],
     ["Sigmoid colon", "القولون السيني", "The S-shaped end of the colon.", "آخر جزء من القولون وشكله S."],
     ["Rectum and anal canal", "المستقيم والقناة الشرجية", "Store feces, then expel them at the anus.", "بيخزّنوا البراز وبعدين بيطردوه من فتحة الشرج."]
    ]
   },
   {
    "t": "h",
    "en": "Small vs large intestine",
    "ar": "الدقيقة مقابل الغليظة"
   },
   {
    "t": "cmp",
    "head": ["Small intestine", "Large intestine"],
    "headAr": ["الأمعاء الدقيقة", "الأمعاء الغليظة"],
    "rows": [
     ["6 to 7 metres", "1.5 metres", "الطول", "متر ونصف."],
     ["Narrow", "Wider", "القطر", "أوسع."],
     ["Villi present", "No villi", "الزغابات", "مفيش زغابات."],
     ["Digestion and absorption", "Water absorption and feces", "الوظيفة", "امتصاص ماء وتكوين براز."]
    ]
   },
  ],
  "mistakes": [
   ["Villi are only in the small intestine", "The large intestine has none.", "الزغابات في الأمعاء الدقيقة بس، والغليظة ما فيهاش زغابات."],
   ["Longer vs wider", "The small intestine is longer (6 to 7 m); the large one is wider but only 1.5 m long.", "الدقيقة أطول، والغليظة أوسع لكن طولها متر ونصف بس."],
   ["Shortest but busiest", "The duodenum is the shortest part (25 cm) yet the main site of chemical digestion.", "الاثنا عشر أقصر جزء (25 سم) لكنه أهم مكان للهضم الكيميائي."],
   ["B12 vs K", "Vitamin B12 is absorbed in the ileum; vitamin K is made by bacteria in the large intestine.", "ب12 بيتمتص في اللفائفي، وفيتامين ك بتصنعه بكتيريا الأمعاء الغليظة."]
  ],
  "flash": [
   ["Largest internal organ?", "The liver, about 1.5 kg", "أكبر عضو داخلي؟", "الكبد، حوالي 1.5 كجم"],
   ["Five liver functions?", "Metabolism, detox, storage, bile, plasma proteins", "خمس وظائف للكبد؟", "الأيض، إزالة السموم، التخزين، الصفراء، بروتينات البلازما"],
   ["Length of the small intestine?", "6 to 7 metres", "طول الأمعاء الدقيقة؟", "من 6 لـ 7 أمتار"],
   ["Three parts of the small intestine?", "Duodenum 25 cm, jejunum 2.5 m, ileum 3.5 m", "أجزاء الأمعاء الدقيقة الثلاثة؟", "اثنا عشر 25 سم، صائم 2.5 م، لفائفي 3.5 م"],
   ["Which part receives bile?", "The duodenum, the main site of chemical digestion", "أنهي جزء بيستقبل الصفراء؟", "الاثنا عشر، وهو الموقع الرئيسي للهضم الكيميائي"],
   ["Where is vitamin B12 absorbed?", "In the ileum", "فين بيتمتص فيتامين ب12؟", "في اللفائفي"],
   ["Four wall layers?", "Mucosa, submucosa, muscular, serosa", "طبقات الجدار الأربعة؟", "مخاطية، تحت مخاطية، عضلية، مصلية"],
   ["Length of the large intestine?", "About 1.5 metres", "طول الأمعاء الغليظة؟", "حوالي متر ونصف"],
   ["Colon order?", "Ascending, transverse, descending, sigmoid", "ترتيب القولون؟", "صاعد، مستعرض، هابط، سيني"]
  ],
  "quiz": [
   {
    "q": "Which part of the small intestine is about 25 cm long and receives bile?",
    "qAr": "أي جزء من الأمعاء الدقيقة طوله حوالي 25 سم وبيستقبل الصفراء؟",
    "opts": ["Ileum", "Jejunum", "Duodenum", "Cecum"],
    "optAr": ["اللفائفي", "الصائم", "الاثنا عشر", "الأعور"],
    "a": 2,
    "ex": "The duodenum is 25 cm, C-shaped, and receives bile and pancreatic juice.",
    "exAr": "الاثنا عشر 25 سم، وشكله C، وبيستقبل الصفراء وعصارة البنكرياس."
   },
   {
    "q": "Which organ is the largest internal organ in the human body?",
    "qAr": "أي عضو هو أكبر عضو داخلي في جسم الإنسان؟",
    "opts": ["Stomach", "Liver", "Small intestine", "Large intestine"],
    "optAr": ["المعدة", "الكبد", "الأمعاء الدقيقة", "الأمعاء الغليظة"],
    "a": 1,
    "ex": "The liver weighs about 1.5 kg.",
    "exAr": "الكبد وزنه حوالي 1.5 كجم."
   },
   {
    "q": "Where is vitamin B12 absorbed?",
    "qAr": "فين بيتمتص فيتامين ب12؟",
    "opts": ["Duodenum", "Cecum", "Ileum", "Rectum"],
    "optAr": ["الاثنا عشر", "الأعور", "اللفائفي", "المستقيم"],
    "a": 2,
    "ex": "The ileum, the last part of the small intestine, absorbs B12.",
    "exAr": "اللفائفي، آخر جزء من الأمعاء الدقيقة، هو اللي بيمتص ب12."
   },
   {
    "q": "Villi are present in which organ?",
    "qAr": "الزغابات موجودة في أي عضو؟",
    "opts": ["Large intestine", "Small intestine", "Rectum", "Anal canal"],
    "optAr": ["الأمعاء الغليظة", "الأمعاء الدقيقة", "المستقيم", "القناة الشرجية"],
    "a": 1,
    "ex": "Villi and microvilli are in the small intestine only; the large one has none.",
    "exAr": "الزغابات والزغيبات في الأمعاء الدقيقة بس، والغليظة ما فيهاش."
   },
   {
    "q": "Which is a function of the large intestine?",
    "qAr": "إيه وظيفة من وظائف الأمعاء الغليظة؟",
    "opts": ["Production of bile", "Chemical digestion of fats", "Absorbing water and electrolytes", "Absorbing vitamin B12"],
    "optAr": ["إنتاج الصفراء", "هضم الدهون كيميائيًا", "امتصاص الماء والأيونات", "امتصاص فيتامين ب12"],
    "a": 2,
    "ex": "It absorbs water and electrolytes and forms feces.",
    "exAr": "بتمتص الماء والأيونات وبتكوّن البراز."
   }
  ]
 },
"anatomy-l6": {
  "titleAr": "تشريح الدماغ: غرفة القيادة",
  "blocks": [
   {
    "t": "lead",
    "en": "The brain is the command centre of the nervous system: a shield around it, three parts inside it, four lobes on its surface, and a brainstem that keeps you alive without asking.",
    "ar": "الدماغ غرفة قيادة الجهاز العصبي: درع حواليه، وتلات أجزاء جواه، وأربعة فصوص على سطحه، وجذع دماغ بيحافظ على حياتك من غير ما تفكر."
   },
   {
    "t": "h",
    "en": "The shield",
    "ar": "الحماية"
   },
   {
    "t": "defs",
    "items": [
     ["Skull", "الجمجمة", "A hard bone that shields the brain from the outside.", "عظمة صلبة بتحمي الدماغ من برّه."],
     ["Meninges", "السحايا", "Layers of membranes under the skull.", "طبقات من الأغشية تحت الجمجمة."],
     ["Cerebrospinal fluid (CSF)", "السائل الدماغي الشوكي", "Fluid surrounding the brain; it absorbs shocks.", "سائل بيحيط بالدماغ وبيمتص الصدمات."]
    ]
   },
   {
    "t": "h",
    "en": "Three main parts",
    "ar": "الأجزاء الثلاثة الرئيسية"
   },
   {
    "t": "fig",
    "src": "anatomy-l6-parts.jpg",
    "cap": "The cerebrum, the cerebellum and the brainstem.",
    "capAr": "المخ والمخيخ وجذع الدماغ."
   },
   {
    "t": "defs",
    "items": [
     ["Cerebrum", "المخ", "The largest part: conscious thought, memory, emotion, voluntary movement.", "أكبر جزء: التفكير الواعي والذاكرة والمشاعر والحركة الإرادية."],
     ["Cerebellum", "المخيخ", "Under the cerebrum at the back: coordination, posture, balance.", "أسفل المخ في الخلف: تنسيق الحركة ووضعية الجسم والتوازن."],
     ["Brainstem", "جذع الدماغ", "Links the brain to the spinal cord and runs vital automatic functions.", "بيربط الدماغ بالحبل الشوكي ويدير الوظائف الحيوية اللاإرادية."]
    ]
   },
   {
    "t": "h",
    "en": "Two hemispheres, one bridge",
    "ar": "نصين وكوبري"
   },
   {
    "t": "defs",
    "items": [
     ["Hemispheres", "نصفي المخ", "The cerebrum is split into a left and a right half, each with four lobes.", "المخ مقسوم نصين، أيمن وأيسر، وكل نص فيه أربعة فصوص."],
     ["Corpus callosum", "الجسم الثفني", "A bundle of nerve fibres connecting the two hemispheres.", "حزمة من الألياف العصبية بتربط النصين مع بعض."]
    ]
   },
   {
    "t": "h",
    "en": "The four lobes",
    "ar": "الفصوص الأربعة"
   },
   {
    "t": "fig",
    "src": "anatomy-l6-lobes.jpg",
    "cap": "Frontal, parietal, occipital and temporal lobes.",
    "capAr": "الفص الجبهي والجداري والقذالي والصدغي."
   },
   {
    "t": "cmp",
    "head": ["Lobe", "What it does"],
    "headAr": ["الفص", "وظيفته"],
    "rows": [
     ["Frontal (front)", "Decisions, planning, voluntary movement", "الجبهي", "قرار وتخطيط وحركة إرادية."],
     ["Parietal (behind frontal)", "Touch, pain, temperature", "الجداري", "لمس وألم وحرارة."],
     ["Occipital (back)", "Visual processing", "القذالي", "معالجة البصر."],
     ["Temporal (by the ear)", "Hearing, memory formation, language", "الصدغي", "سمع وتكوين ذاكرة وفهم لغة."]
    ]
   },
   {
    "t": "text",
    "en": "Wernicke's area sits in the temporal lobe and handles language comprehension.",
    "ar": "منطقة ويرنيك موجودة في الفص الصدغي ومسؤولة عن فهم اللغة."
   },
   {
    "t": "h",
    "en": "The brainstem: three parts",
    "ar": "جذع الدماغ: ثلاثة أجزاء"
   },
   {
    "t": "fig",
    "src": "anatomy-l6-brainstem.jpg",
    "cap": "Midbrain, pons and medulla oblongata.",
    "capAr": "الدماغ الأوسط والجسر والنخاع المستطيل."
   },
   {
    "t": "defs",
    "items": [
     ["Midbrain", "الدماغ الأوسط", "Motor control, vision and hearing.", "تحكم في الحركة والرؤية والسمع."],
     ["Pons", "الجسر", "A bridge between brain parts; involved in sleep and respiration.", "كوبري بين أجزاء الدماغ، وله دور في النوم والتنفس."],
     ["Medulla oblongata", "النخاع المستطيل", "Directly above the spinal cord: heart rate, breathing, blood pressure.", "فوق الحبل الشوكي مباشرة: ضربات القلب والتنفس وضغط الدم."]
    ]
   },
   {
    "t": "h",
    "en": "Voluntary vs automatic",
    "ar": "الإرادي واللاإرادي"
   },
   {
    "t": "cmp",
    "head": ["Cerebrum", "Brainstem"],
    "headAr": ["المخ", "جذع الدماغ"],
    "rows": [
     ["Top of the brain, largest part", "Below, links to the spinal cord", "المكان", "تحت المخ والمخيخ، ويوصل للحبل الشوكي."],
     ["Conscious thought and memory", "Vital automatic functions", "الشغل", "وظائف حيوية لا إرادية."],
     ["Voluntary movement", "Breathing, heart rate, blood pressure", "أمثلة", "تنفس وضربات قلب وضغط دم."],
     ["You decide it", "Runs without you", "التحكم", "بيشتغل من غير ما تفكر."]
    ]
   },
   {
    "t": "h",
    "en": "In the exam",
    "ar": "في الامتحان"
   },
   {
    "t": "steps",
    "items": [
     ["The cerebrum is the largest part of the brain; it controls conscious thoughts, memory, emotion and voluntary movement.", "المخ أكبر جزء في الدماغ، وبيمسك التفكير الواعي والذاكرة والمشاعر والحركة الإرادية."],
     ["The cerebellum lies under the cerebrum at the back and coordinates muscle movements, posture and balance.", "المخيخ أسفل المخ في الخلف، وبينسّق حركات العضلات ووضعية الجسم والتوازن."],
     ["The brainstem connects the cerebrum and cerebellum to the spinal cord and controls vital automatic functions.", "جذع الدماغ بيربط المخ والمخيخ بالحبل الشوكي وبيتحكم في الوظائف الحيوية اللاإرادية."],
     ["Each hemisphere is divided into four lobes: frontal, parietal, occipital and temporal.", "كل نص مقسوم أربعة فصوص: جبهي وجداري وقذالي وصدغي."],
     ["The medulla oblongata regulates autonomic functions such as heart rate, breathing and blood pressure.", "النخاع المستطيل بينظّم الوظائف اللاإرادية زي ضربات القلب والتنفس وضغط الدم."]
    ]
   }
  ],
  "mistakes": [
   ["Meninges are not bone", "The skull is bone, the meninges are membranes, the CSF is fluid: three different things.", "الجمجمة عظم، والسحايا غشاء، والـ CSF سائل: تلاتة مختلفين."],
   ["Who moves you", "Voluntary movement belongs to the cerebrum; the cerebellum coordinates movement and balance.", "الحركة الإرادية للمخ، والمخيخ بينسّق ويحافظ على التوازن."],
   ["Where memory lives", "Memory formation is in the temporal lobe, not the frontal one.", "تكوين الذاكرة في الفص الصدغي، مش الجبهي."],
   ["Medulla is not the cord", "The medulla is part of the brainstem, sitting directly above the spinal cord.", "النخاع المستطيل جزء من جذع الدماغ، وفوق الحبل الشوكي مباشرة."]
  ],
  "flash": [
   ["What protects the brain?", "Skull, meninges and CSF", "إيه اللي بيحمي الدماغ؟", "الجمجمة والسحايا والسائل الدماغي الشوكي"],
   ["Three main parts of the brain?", "Cerebrum, cerebellum, brainstem", "الأجزاء الثلاثة الرئيسية؟", "المخ والمخيخ وجذع الدماغ"],
   ["Largest part and its job?", "The cerebrum: thought, memory, emotion, voluntary movement", "أكبر جزء ووظيفته؟", "المخ: تفكير وذاكرة ومشاعر وحركة إرادية"],
   ["What joins the two hemispheres?", "The corpus callosum", "إيه اللي بيربط نصفي المخ؟", "الجسم الثفني"],
   ["Four lobes?", "Frontal, parietal, occipital, temporal", "الفصوص الأربعة؟", "جبهي، جداري، قذالي، صدغي"],
   ["Where is Wernicke's area?", "In the temporal lobe; language comprehension", "فين منطقة ويرنيك؟", "في الفص الصدغي، ومسؤولة عن فهم اللغة"],
   ["Three parts of the brainstem?", "Midbrain, pons, medulla oblongata", "أجزاء جذع الدماغ الثلاثة؟", "الدماغ الأوسط والجسر والنخاع المستطيل"],
   ["What does the pons do?", "A bridge between brain parts; sleep and respiration", "الجسر بيعمل إيه؟", "كوبري بين أجزاء الدماغ، ونوم وتنفس"],
   ["What does the medulla regulate?", "Heart rate, breathing and blood pressure", "النخاع المستطيل بينظّم إيه؟", "ضربات القلب والتنفس وضغط الدم"]
  ],
  "quiz": [
   {
    "q": "The brain is protected by...",
    "qAr": "الدماغ محمي بـ...",
    "opts": ["The skull, the meninges and the CSF", "The spinal cord only", "The cerebellum and the corpus callosum", "Wernicke's area"],
    "optAr": ["الجمجمة والسحايا والسائل الدماغي الشوكي", "الحبل الشوكي بس", "المخيخ والجسم الثفني", "منطقة ويرنيك"],
    "a": 0,
    "ex": "Bone, membrane and fluid: three layers of protection.",
    "exAr": "عظم وغشاء وسائل: تلات طبقات حماية."
   },
   {
    "q": "The largest part of the brain is...",
    "qAr": "أكبر جزء في الدماغ هو...",
    "opts": ["The cerebellum", "The brainstem", "The cerebrum", "The medulla oblongata"],
    "optAr": ["المخيخ", "جذع الدماغ", "المخ", "النخاع المستطيل"],
    "a": 2,
    "ex": "The cerebrum: thought, memory, emotion and voluntary movement.",
    "exAr": "المخ: تفكير وذاكرة ومشاعر وحركة إرادية."
   },
   {
    "q": "The frontal lobe is responsible for...",
    "qAr": "الفص الجبهي مسؤول عن...",
    "opts": ["Decisions, planning and voluntary movement", "Hearing and forming memories", "Visual processing", "Balance and posture"],
    "optAr": ["اتخاذ القرار والتخطيط والحركة الإرادية", "السمع وتكوين الذاكرة", "معالجة البصر", "التوازن ووضعية الجسم"],
    "a": 0,
    "ex": "Front of the brain: decisions, planning, voluntary movement.",
    "exAr": "مقدمة الدماغ: قرار وتخطيط وحركة إرادية."
   },
   {
    "q": "Touch, pain and temperature are processed by...",
    "qAr": "اللمس والألم والحرارة بيعالجها...",
    "opts": ["The frontal lobe", "The parietal lobe", "The occipital lobe", "The temporal lobe"],
    "optAr": ["الفص الجبهي", "الفص الجداري", "الفص القذالي", "الفص الصدغي"],
    "a": 1,
    "ex": "The parietal lobe, behind the frontal one, handles the senses.",
    "exAr": "الفص الجداري، اللي ورا الجبهي، بيمسك الحواس."
   },
   {
    "q": "The part that regulates heart rate, breathing and blood pressure is...",
    "qAr": "الجزء اللي بينظّم ضربات القلب والتنفس وضغط الدم هو...",
    "opts": ["The midbrain", "The pons", "The medulla oblongata", "The cerebellum"],
    "optAr": ["الدماغ الأوسط", "الجسر", "النخاع المستطيل", "المخيخ"],
    "a": 2,
    "ex": "The medulla oblongata, directly above the spinal cord.",
    "exAr": "النخاع المستطيل، فوق الحبل الشوكي مباشرة."
   },
   {
    "q": "Which statement about the pons is correct?",
    "qAr": "أي جملة عن الجسر صح؟",
    "opts": ["It processes visual information", "It bridges brain parts and plays a role in sleep and breathing", "It joins the two hemispheres", "It protects the brain from the outside"],
    "optAr": ["بيعالج البصر", "بيعمل كوبري بين أجزاء الدماغ وله دور في النوم والتنفس", "بيربط نصفي المخ", "بيحمي الدماغ من برّه"],
    "a": 1,
    "ex": "Pons means bridge: it links brain parts and helps with sleep and respiration.",
    "exAr": "الجسر اسمه على وظيفته: بيربط أجزاء الدماغ وبيساعد في النوم والتنفس."
   }
  ]
 },
"physics-l1": {
  "titleAr": "الفيزياء والقياس: الوحدات والأبعاد",
  "blocks": [
   {
    "t": "lead",
    "en": "Physics measures the world. Every measurement is built from three quantities (length, mass, time), written with the right unit, checked by its dimensions, converted with factors equal to 1, and reported with only the digits that are honest.",
    "ar": "الفيزياء بتقيس العالم. وأي قياس مبني من تلات كميات: الطول والكتلة والزمن، مكتوب بالوحدة الصح، ومتراجع بأبعاده، ومتحوّل بمعاملات قيمتها واحد، ومكتوب بأمانة أرقامه بس."
   },
   {
    "t": "h",
    "en": "Three fundamental dimensions",
    "ar": "الأبعاد الأساسية التلاتة"
   },
   {
    "t": "fig",
    "src": "phys-l1-dims.jpg",
    "cap": "Length, mass and time: every measurement is built from them.",
    "capAr": "الطول والكتلة والزمن: أي قياس مبني منهم."
   },
   {
    "t": "defs",
    "items": [
     ["Length", "الطول", "The distance between two points in space. Dimension L, SI unit metre (m).", "المسافة بين نقطتين في الفراغ. رمز بُعده L، ووحدته في النظام الدولي المتر."],
     ["Mass", "الكتلة", "How much matter a body carries. Dimension M, SI unit kilogram (kg).", "قد إيه المادة اللي في الجسم. رمز بُعدها M، ووحدتها الكيلوجرام."],
     ["Time", "الزمن", "The fourth dimension of every measurement. Dimension T, SI unit second (s).", "رمز بُعده T، ووحدته الثانية."]
    ]
   },
   {
    "t": "h",
    "en": "Systems of units",
    "ar": "أنظمة الوحدات"
   },
   {
    "t": "cmp",
    "head": ["SI and MKS", "British Engineering and CGS"],
    "headAr": ["النظام الدولي", "البريطاني و CGS"],
    "rows": [
     ["Metre, kilogram, second", "Foot, pound, second", "الطول والكتلة", "قدم ورطل وثانية."],
     ["Science worldwide and engineering", "Engineering in the US", "الاستخدام", "هندسة في أمريكا."],
     ["Centimetre, gram, second in CGS", "Used in laboratory work", "CGS", "بيستخدم في المعامل."],
     ["Same three quantities everywhere", "Only the unit names change", "المشترك", "نفس التلات كميات، بس أسماء الوحدات بتختلف."]
    ]
   },
   {
    "t": "defs",
    "items": [
     ["Metre (m)", "المتر", "Length. Fixed today by the speed of light.", "الطول، ومتثبت دلوقتي بسرعة الضوء."],
     ["Kilogram (kg)", "الكيلوجرام", "Mass. Was a platinum-iridium cylinder kept as the world reference.", "الكتلة، وكان أسطوانة بلاتين-إيريديوم مرجع للعالم."],
     ["Second (s)", "الثانية", "Time. Kept today by atomic clocks counting atomic vibrations.", "الزمن، ومحفوظة دلوقتي بساعات ذرية بتعدّ اهتزازات الذرة."],
     ["Ampere (A)", "الأمبير", "Electric current.", "شدة التيار الكهربي."],
     ["Kelvin (K)", "الكلفن", "Temperature.", "درجة الحرارة."],
     ["Mole (mol)", "المول", "Amount of substance.", "كمية المادة."],
     ["Candela (cd)", "الكانديلا", "Luminous intensity.", "شدة الإضاءة."]
    ]
   },
   {
    "t": "text",
    "en": "These are the seven SI base units. This chapter works with the first three: metre, kilogram and second.",
    "ar": "دي الوحدات الأساسية السبعة في النظام الدولي. والفصل ده بيشتغل بأول تلاتة: المتر والكيلوجرام والثانية."
   },
   {
    "t": "h",
    "en": "Powers of ten and prefixes",
    "ar": "القوى العشرية والبادئات"
   },
   {
    "t": "fig",
    "src": "phys-l1-ladder.jpg",
    "cap": "One step up multiplies by ten; one step down divides by ten.",
    "capAr": "كل درجة فوق بتضرب في عشرة، وكل درجة تحت بتقسم على عشرة."
   },
   {
    "t": "text",
    "en": "A prefix is a short name for a power of ten: instead of 0.001 m we write 1 mm. Values in nature run from a proton near 10 to the minus 15 metres to a galaxy near 10 to the 21 metres.",
    "ar": "البادئة اسم مختصر لقوة عشرية: بدل ما نكتب 0.001 متر بنكتب 1 ملليمتر. والقيم في الطبيعة بتمتد من البروتون حوالي 10 أس سالب 15 متر لحد المجرة حوالي 10 أس 21 متر."
   },
   {
    "t": "cmp",
    "head": ["Growing bigger", "Getting smaller"],
    "headAr": ["بتكبر", "بتصغر"],
    "rows": [
     ["kilo (k) = 10³", "milli (m) = 10⁻³", "كيلو", "مللي."],
     ["mega (M) = 10⁶", "micro (µ) = 10⁻⁶", "ميجا", "ميكرو."],
     ["giga (G) = 10⁹", "nano (n) = 10⁻⁹", "جيجا", "نانو."],
     ["tera (T) = 10¹²", "pico (p) = 10⁻¹²", "تيرا", "بيكو."]
    ]
   },
   {
    "t": "text",
    "en": "The same steps in opposite directions: 3, 6, 9 above and 3, 6, 9 below. The full table runs from yotta (10 to the 24) down to yocto (10 to the minus 24).",
    "ar": "نفس الخطوات في اتجاهين متعاكسين: 3 و6 و9 فوق، و3 و6 و9 تحت. والجدول الكامل من يوتا (10 أس 24) لحد يوكتو (10 أس سالب 24)."
   },
   {
    "t": "h",
    "en": "Dimensional analysis",
    "ar": "التحليل البعدي"
   },
   {
    "t": "fig",
    "src": "phys-l1-decode.jpg",
    "cap": "Area, volume, speed, acceleration and mass decoded into L, M and T.",
    "capAr": "المساحة والحجم والسرعة والعجلة والكتلة مفكوكين لـ L وM وT."
   },
   {
    "t": "defs",
    "items": [
     ["Area", "المساحة", "L², measured in m².", "L تربيع، وبتتقاس بالمتر تربيع."],
     ["Volume", "الحجم", "L³, measured in m³.", "L تكعيب، وبيتقاس بالمتر تكعيب."],
     ["Speed", "السرعة", "L/T, measured in m/s.", "طول على زمن، وبتتقاس بالمتر لكل ثانية."],
     ["Acceleration", "العجلة", "L/T², measured in m/s².", "طول على زمن تربيع، وبتتقاس بالمتر لكل ثانية تربيع."]
    ]
   },
   {
    "t": "steps",
    "items": [
     ["Write the equation: x = ½ a t²", "اكتب المعادلة: الإزاحة = نصف العجلة في الزمن تربيع"],
     ["Left side: [x] = L", "الطرف الشمال: الإزاحة أبعادها طول"],
     ["Right side: ½ is a number, [a] = L/T² and [t²] = T²", "الطرف اليمين: النص رقم، والعجلة طول على زمن تربيع، والزمن تربيع تربيع"],
     ["The T² cancels, so the right side is L too", "الزمن تربيع بيتلغي، فالطرف اليمين طول برضه"],
     ["Both sides are L: the equation can be correct", "الطرفين طول: المعادلة ممكن تكون صح"]
    ]
   },
   {
    "t": "text",
    "en": "If the dimensions match, the equation can be correct. If they do not match, it is wrong for sure. One check, no numbers needed.",
    "ar": "لو الأبعاد متطابقة، المعادلة ممكن تكون صح. ولو مش متطابقة، فهي غلط أكيد. مراجعة واحدة من غير أرقام."
   },
   {
    "t": "h",
    "en": "Unit conversion",
    "ar": "تحويل الوحدات"
   },
   {
    "t": "fig",
    "src": "phys-l1-chain.jpg",
    "cap": "Every factor equals 1: metres cancel metres and seconds cancel seconds.",
    "capAr": "كل معامل بيساوي واحد: المتر بيلغي المتر والثانية بتلغي الثانية."
   },
   {
    "t": "defs",
    "items": [
     ["1 in.", "البوصة", "2.54 cm, exactly. The only exact length factor.", "2.54 سنتيمتر بالظبط، وهي التحويلة المضبوطة الوحيدة."],
     ["1 ft", "القدم", "0.3048 m, or 30.48 cm.", "0.3048 متر، أو 30.48 سنتيمتر."],
     ["1 m", "المتر", "39.37 in., or 3.281 ft.", "39.37 بوصة، أو 3.281 قدم."],
     ["1 mi", "الميل", "1609 m, or 1.609 km.", "1609 متر، أو 1.609 كيلومتر."]
    ]
   },
   {
    "t": "steps",
    "items": [
     ["A car travels at 38.0 m/s; the limit is 75.0 mi/h. Is it speeding?", "عربية ماشية 38 متر لكل ثانية، والحد الأقصى 75 ميل لكل ساعة. هل هي مسرعة؟"],
     ["Step 1: convert metres to miles: 38.0 m/s is about 0.0236 mi/s", "الخطوة 1: حوّل من متر لميل: 38 متر لكل ثانية تساوي حوالي 0.0236 ميل لكل ثانية"],
     ["Step 2: convert seconds to hours: multiply by 3600", "الخطوة 2: حوّل من ثانية لساعة: اضرب في 3600"],
     ["The result is about 85.0 mi/h", "النتيجة حوالي 85 ميل لكل ساعة"],
     ["85.0 is more than 75.0: yes, the driver is exceeding the limit", "85 أكبر من 75: أيوه السائق عدّى الحد"]
    ]
   },
   {
    "t": "h",
    "en": "Significant figures",
    "ar": "الأرقام المعنوية"
   },
   {
    "t": "fig",
    "src": "phys-l1-sigfigs.jpg",
    "cap": "Leading zeros never count; trailing zeros after the decimal point do.",
    "capAr": "الأصفار اللي في الأول مبتتحسبش، واللي بعد العلامة العشرية بتتحسب."
   },
   {
    "t": "text",
    "en": "A measurement is only as honest as its digits: 2.54 cm is not 2.5400 cm. Some zeros only park the decimal point and count for nothing, and a conversion marked exactly never limits your digits.",
    "ar": "القياس بأمانة أرقامه: 2.54 سنتيمتر مش زي 2.5400. وفي أصفار بتحجز مكان العلامة العشرية بس ومالهاش قيمة، والتحويلة المكتوب عليها «بالظبط» مش بتحدد أرقامك."
   },
   {
    "t": "h",
    "en": "The whole chapter in four lines",
    "ar": "الفصل كله في أربع سطور"
   },
   {
    "t": "steps",
    "items": [
     ["Every measurement decodes into L, M and T, measured in SI by metre, kilogram and second.", "أي قياس بيتفك للطول والكتلة والزمن، وبيتقاس بالمتر والكيلوجرام والثانية."],
     ["Prefixes name the powers of ten: kilo 10³ up to giga, milli 10⁻³ down to nano.", "البادئات بتسمي القوى العشرية: كيلو 10³ لحد جيجا، ومللي 10⁻³ لحد نانو."],
     ["Dimensional analysis checks equations: same dimensions on both sides or the equation is wrong.", "التحليل البعدي بيراجع المعادلات: نفس الأبعاد في الطرفين وإلا تبقى غلط."],
     ["Conversion factors are fractions equal to 1; significant figures are the digits that carry the measurement.", "معاملات التحويل كسور قيمتها واحد، والأرقام المعنوية هي الخانات اللي بتحمل القياس."]
    ]
   }
  ],
  "mistakes": [
   ["m is not M", "m is the metre and also the milli prefix; M is the mega prefix and the dimension of mass. Read the context.", "حرف m هو المتر وكمان بادئة المللي، وM هي بادئة الميجا ورمز بُعد الكتلة. اقرأ السياق."],
   ["Symbol slips in the file", "The file writes the kilogram as (k) and the centimetre as (c) in the systems slide; the correct symbols are kg and cm.", "الملف كاتب رمز الكيلوجرام k والسنتيمتر c في سلايد الأنظمة، والصح kg و cm."],
   ["Matching dimensions is not a proof", "Matching dimensions mean the equation can be correct, not that it is correct.", "تطابق الأبعاد معناه إن المعادلة ممكن تكون صح، مش إنها صح أكيد."],
   ["Only the inch is exact", "1 in. = 2.54 cm exactly; the other length factors are rounded.", "البوصة بس هي المضبوطة (2.54 سم)، وباقي معاملات الطول تقريبية."]
  ],
  "flash": [
   ["The three fundamental dimensions?", "Length L, mass M, time T", "الأبعاد الأساسية التلاتة؟", "الطول L والكتلة M والزمن T"],
   ["SI unit of mass?", "The kilogram (kg)", "وحدة الكتلة في النظام الدولي؟", "الكيلوجرام"],
   ["CGS is used for?", "Laboratory work", "نظام CGS بيستخدم في؟", "شغل المعامل"],
   ["What does nano mean?", "10⁻⁹", "بادئة نانو معناها؟", "10 أس سالب 9"],
   ["What does kilo mean?", "10³, a thousand", "بادئة كيلو معناها؟", "10 أس 3، ألف"],
   ["Dimensions of speed?", "L/T", "أبعاد السرعة؟", "طول على زمن"],
   ["Dimensions of acceleration?", "L/T²", "أبعاد العجلة؟", "طول على زمن تربيع"],
   ["1 in. in centimetres?", "2.54 cm exactly", "البوصة بكام سنتيمتر؟", "2.54 سم بالظبط"],
   ["1 mi in metres?", "1609 m", "الميل بكام متر؟", "1609 متر"]
  ],
  "quiz": [
   {
    "q": "The SI unit of mass is the:",
    "qAr": "وحدة الكتلة في النظام الدولي هي:",
    "opts": ["gram", "pound", "kilogram", "newton"],
    "optAr": ["الجرام", "الرطل", "الكيلوجرام", "النيوتن"],
    "a": 2,
    "ex": "The kilogram is the SI base unit of mass.",
    "exAr": "الكيلوجرام هو الوحدة الأساسية للكتلة في النظام الدولي."
   },
   {
    "q": "The fundamental dimensions are:",
    "qAr": "الأبعاد الأساسية هي:",
    "opts": ["L, M, T", "L, V, T", "M, N, T", "A, M, T"],
    "optAr": ["طول وكتلة وزمن", "طول وحجم وزمن", "كتلة وعدد وزمن", "مساحة وكتلة وزمن"],
    "a": 0,
    "ex": "Length, mass and time are the three fundamental dimensions.",
    "exAr": "الطول والكتلة والزمن هما الأبعاد الأساسية التلاتة."
   },
   {
    "q": "The dimensions of speed are:",
    "qAr": "أبعاد السرعة هي:",
    "opts": ["L", "L/T", "L/T²", "T/L"],
    "optAr": ["طول", "طول على زمن", "طول على زمن تربيع", "زمن على طول"],
    "a": 1,
    "ex": "Speed is a length over a time.",
    "exAr": "السرعة طول على زمن."
   },
   {
    "q": "The dimensions of acceleration are:",
    "qAr": "أبعاد العجلة هي:",
    "opts": ["L/T", "L/T²", "L²/T", "M/T²"],
    "optAr": ["طول على زمن", "طول على زمن تربيع", "طول تربيع على زمن", "كتلة على زمن تربيع"],
    "a": 1,
    "ex": "Acceleration is a length over a time squared.",
    "exAr": "العجلة طول على زمن تربيع."
   },
   {
    "q": "Checking x = ½at² dimensionally gives:",
    "qAr": "مراجعة معادلة الإزاحة بعديا بتدي:",
    "opts": ["L on both sides", "a mismatch", "no conclusion", "M on both sides"],
    "optAr": ["طول في الطرفين", "عدم تطابق", "لا استنتاج", "كتلة في الطرفين"],
    "a": 0,
    "ex": "Both sides come out as L, so the equation can be correct.",
    "exAr": "الطرفين طلعوا طول، فالمعادلة ممكن تكون صح."
   },
   {
    "q": "1 in. equals:",
    "qAr": "البوصة تساوي:",
    "opts": ["2.54 cm", "25.4 cm", "0.254 cm", "30.48 cm"],
    "optAr": ["2.54 سنتيمتر", "25.4 سنتيمتر", "0.254 سنتيمتر", "30.48 سنتيمتر"],
    "a": 0,
    "ex": "The inch is exactly 2.54 cm.",
    "exAr": "البوصة بالظبط 2.54 سنتيمتر."
   },
   {
    "q": "1 mi equals:",
    "qAr": "الميل يساوي:",
    "opts": ["1000 m", "1609 m", "5280 m", "3.281 m"],
    "optAr": ["1000 متر", "1609 متر", "5280 متر", "3.281 متر"],
    "a": 1,
    "ex": "One mile is 1609 m, or 1.609 km.",
    "exAr": "الميل 1609 متر، أو 1.609 كيلومتر."
   },
   {
    "q": "The CGS unit of length is the:",
    "qAr": "وحدة الطول في نظام CGS هي:",
    "opts": ["metre", "foot", "centimetre", "kilometre"],
    "optAr": ["المتر", "القدم", "السنتيمتر", "الكيلومتر"],
    "a": 2,
    "ex": "CGS stands for centimetre, gram, second.",
    "exAr": "CGS يعني سنتيمتر وجرام وثانية."
   },
   {
    "q": "38.0 m/s is about:",
    "qAr": "السرعة 38 متر لكل ثانية تساوي تقريبا:",
    "opts": ["75 mi/h", "85 mi/h", "95 mi/h", "38 mi/h"],
    "optAr": ["75 ميل لكل ساعة", "85 ميل لكل ساعة", "95 ميل لكل ساعة", "38 ميل لكل ساعة"],
    "a": 1,
    "ex": "Example 1.2 gives about 85 mi/h, so the driver is speeding.",
    "exAr": "المثال 1.2 بيطلع حوالي 85 ميل لكل ساعة، يعني السائق مسرع."
   },
   {
    "q": "The prefix kilo means:",
    "qAr": "بادئة كيلو معناها:",
    "opts": ["x10⁻³", "x10³", "x10⁶", "x10⁻⁶"],
    "optAr": ["جزء من ألف", "ألف", "مليون", "جزء من مليون"],
    "a": 1,
    "ex": "Kilo means a thousand, 10³.",
    "exAr": "كيلو معناها ألف، 10 أس 3."
   }
  ]
 },
"physics-l2-cf": {
  "titleAr": "الديناميكا الحرارية: مقدمة ومفاهيم أساسية",
  "blocks": [
   {
    "t": "lead",
    "en": "Thermodynamics studies energy and how it changes form. To study anything you first draw a boundary: what is inside is the system, what is outside is the surroundings, and the laws then describe how energy and entropy move across that line.",
    "ar": "الديناميكا الحرارية بتدرس الطاقة وإزاي بتتحول من شكل لشكل. وعشان تدرس أي حاجة، الأول ترسم حدود: اللي جوه هو النظام، واللي بره هو المحيط، وبعدها القوانين بتوصف إزاي الطاقة والإنتروبيا بيتحركوا عبر الخط ده."
   },
   {
    "t": "h",
    "en": "System, surroundings and boundary",
    "ar": "النظام والمحيط والحدود"
   },
   {
    "t": "fig",
    "src": "phys-l2-system.jpg",
    "cap": "The tape is the boundary: inside it is the system, everything outside is the surroundings.",
    "capAr": "الشريط هو الحدود: اللي جواه هو النظام، وكل اللي بره هو المحيط."
   },
   {
    "t": "defs",
    "items": [
     ["System", "النظام", "A region containing energy and/or matter, separated from its surroundings by arbitrarily imposed walls or boundaries.", "منطقة فيها طاقة و/أو مادة، منفصلة عن محيطها بجدران أو حدود مفروضة."],
     ["Surroundings", "المحيط", "The part of the universe that is not within the thermodynamic system of interest.", "الجزء من الكون اللي مش واقع جوه النظام الحراري محل الاهتمام."],
     ["Boundary", "الحدود", "The real or imaginary surface that separates the system from its surroundings. It can be fixed or movable.", "السطح الحقيقي أو الوهمي اللي بيفصل النظام عن محيطه، وممكن يكون ثابت أو متحرك."]
    ]
   },
   {
    "t": "h",
    "en": "What thermodynamics studies",
    "ar": "الديناميكا الحرارية بتدرس إيه"
   },
   {
    "t": "fig",
    "src": "phys-l2-engine.jpg",
    "cap": "A heat engine: the fire heats water, the steam pushes the piston, heat becomes work.",
    "capAr": "محرك حراري: النار بتسخّن المية، والبخار بيزق المكبس، والحرارة بقت شغل."
   },
   {
    "t": "defs",
    "items": [
     ["Thermodynamics", "الديناميكا الحرارية", "The study of the laws that govern the transformation of heat energy to and from other forms of energy, through the design and working of heat engines such as gas and steam engines.", "دراسة القوانين اللي بتحكم تحويل الطاقة الحرارية من وإلى أشكال تانية من الطاقة، من خلال تصميم وتشغيل المحركات الحرارية زي محركات الغاز والبخار."],
     ["Entropy", "الإنتروبيا", "A thermodynamic quantity that represents the unavailability of a system's thermal energy for conversion into mechanical work.", "كمية ديناميكية حرارية بتمثّل عدم توفر الطاقة الحرارية للنظام للتحويل لشغل ميكانيكي."],
     ["Equilibrium", "التوازن", "A state in which opposing forces or influences are balanced.", "حالة بتتوازن فيها القوى أو التأثيرات المتعارضة."]
    ]
   },
   {
    "t": "h",
    "en": "Types of systems",
    "ar": "أنواع الأنظمة"
   },
   {
    "t": "cmp",
    "head": ["Open system", "Closed system"],
    "headAr": ["نظام مفتوح", "نظام مغلق"],
    "rows": [
     ["Matter and energy both cross the boundary", "Only energy crosses; matter stays inside", "الحدود", "الطاقة بس بتعدي، والمادة بتفضل جوه."],
     ["A pot of water boiling with no lid", "A sealed syringe", "مثال", "حلة مية بتغلي من غير غطا، مقابل سرنجة مقفولة."],
     ["Mass can change", "Mass stays fixed: also called a control mass", "الكتلة", "الكتلة ثابتة، وبيتسمى كتلة تحكم."],
     ["Control volume in engineering", "No mass flow in or out", "الاسم", "حجم تحكم في الهندسة."]
    ]
   },
   {
    "t": "text",
    "en": "A third type closes both doors: an isolated system exchanges neither matter nor energy with its surroundings.",
    "ar": "وفي نوع تالت بيقفل البابين: النظام المعزول ما بيتبادلش مادة ولا طاقة مع محيطه."
   },
   {
    "t": "h",
    "en": "The four laws",
    "ar": "القوانين الأربعة"
   },
   {
    "t": "defs",
    "items": [
     ["Zeroth law", "القانون الصفري", "If two systems are each in thermal equilibrium with a third, all three are in thermal equilibrium with each other.", "لو نظامين كل واحد في اتزان حراري مع نظام تالت، يبقى التلاتة في اتزان حراري مع بعض."],
     ["First law", "القانون الأول", "The law of conservation of energy: no form of energy can be created or destroyed, only transformed.", "قانون حفظ الطاقة: مفيش شكل طاقة بيتخلق أو بيفنى، بس بيتحول."],
     ["Second law", "القانون الثاني", "The entropy of any isolated system not in thermal equilibrium almost always increases.", "إنتروبيا أي نظام معزول غير متوازن حراريًا بتزيد في الغالب."],
     ["Third law", "القانون الثالث", "The entropy of a system approaches a constant value as the temperature approaches zero.", "إنتروبيا النظام بتقرب من قيمة ثابتة لما درجة الحرارة تقرب من الصفر."]
    ]
   },
   {
    "t": "h",
    "en": "Classical and statistical",
    "ar": "الكلاسيكية والإحصائية"
   },
   {
    "t": "cmp",
    "head": ["Classical thermodynamics", "Statistical thermodynamics"],
    "headAr": ["الكلاسيكية", "الإحصائية"],
    "rows": [
     ["A macroscopic study", "A microscopic study", "المستوى", "دراسة ماكروسكوبية، مقابل ميكروسكوبية."],
     ["Does not need the behaviour of individual particles", "Based on the average behaviour of large groups of particles", "الجسيمات", "مش محتاجة سلوك الجسيمات الفردية، مقابل السلوك المتوسط لمجموعات كبيرة."],
     ["Look at the whole machine", "Look at the crowd of particles", "الطريقة", "بص على الماكينة كلها، مقابل بص على مجموع الجزيئات."]
    ]
   },
   {
    "t": "h",
    "en": "Properties",
    "ar": "الخصائص"
   },
   {
    "t": "fig",
    "src": "phys-l2-props.jpg",
    "cap": "Intensive properties do not depend on mass; extensive ones do.",
    "capAr": "الخصائص المكثفة مش بتعتمد على الكتلة، والشاملة بتعتمد عليها."
   },
   {
    "t": "defs",
    "items": [
     ["Property", "الخاصية", "Any characteristic of a system, such as pressure P, temperature T, volume V and mass m.", "أي صفة للنظام، زي الضغط P والحرارة T والحجم V والكتلة m."],
     ["Intensive property", "خاصية مكثفة", "Independent of the mass of the system, such as temperature, pressure and density.", "مش بتعتمد على كتلة النظام، زي الحرارة والضغط والكثافة."],
     ["Extensive property", "خاصية شاملة", "Its value depends on the size, or extent, of the system.", "قيمتها بتعتمد على حجم النظام أو مداه."]
    ]
   },
   {
    "t": "h",
    "en": "Density and specific gravity",
    "ar": "الكثافة والثقل النوعي"
   },
   {
    "t": "fig",
    "src": "phys-l2-density.jpg",
    "cap": "More mass in the same box means a higher density.",
    "capAr": "كتلة أكبر في نفس الصندوق معناها كثافة أعلى."
   },
   {
    "t": "defs",
    "items": [
     ["Density", "الكثافة", "Mass per unit volume.", "الكتلة لكل وحدة حجم."],
     ["Specific volume", "الحجم النوعي", "Volume per unit mass: the inverse of density.", "الحجم لكل وحدة كتلة، وهو مقلوب الكثافة."],
     ["Specific gravity", "الثقل النوعي", "The ratio of a substance's density to the density of a standard substance, usually water at 4 °C.", "نسبة كثافة المادة لكثافة مادة قياسية، غالبًا الماء عند 4 درجات."]
    ]
   },
   {
    "t": "h",
    "en": "State and equilibrium",
    "ar": "الحالة والتوازن"
   },
   {
    "t": "steps",
    "items": [
     ["Thermal equilibrium: the temperature is the same throughout the system, so no heat flows.", "اتزان حراري: الحرارة واحدة في النظام كله، فمفيش حرارة بتتدفق."],
     ["Mechanical equilibrium: no change in pressure at any point with time.", "اتزان ميكانيكي: مفيش تغير في الضغط عند أي نقطة مع الزمن."],
     ["Phase equilibrium: two phases, and the mass of each phase stays steady.", "اتزان طوري: طورين، وكتلة كل طور ثابتة."],
     ["Chemical equilibrium: the chemical composition does not change, so no reactions occur.", "اتزان كيميائي: التركيب الكيميائي مش بيتغير، يعني مفيش تفاعلات."]
    ]
   },
   {
    "t": "text",
    "en": "Thermodynamics deals with equilibrium states: in an equilibrium state there are no unbalanced potentials, or driving forces, inside the system.",
    "ar": "الديناميكا الحرارية بتتعامل مع حالات التوازن: في حالة التوازن مفيش قوى دافعة غير متزنة جوه النظام."
   }
  ],
  "mistakes": [
   ["Open is not closed", "An open system lets matter and energy cross; a closed one lets only energy cross.", "المفتوح بيسمح للمادة والطاقة بالمرور، والمغلق للطاقة بس."],
   ["Isolated is the third type", "An isolated system exchanges neither matter nor energy.", "النظام المعزول ما بيتبادلش مادة ولا طاقة."],
   ["Intensive is not extensive", "Temperature, pressure and density are intensive; mass and volume are extensive.", "الحرارة والضغط والكثافة مكثفة، والكتلة والحجم شاملة."],
   ["Entropy is not heat", "Entropy measures how much of the thermal energy is unavailable for work.", "الإنتروبيا بتقيس قد إيه من الطاقة الحرارية مش متاحة للشغل."]
  ],
  "flash": [
   ["What is a system?", "A region of energy and/or matter separated from its surroundings by a boundary", "إيه هو النظام؟", "منطقة فيها طاقة و/أو مادة منفصلة عن محيطها بحدود"],
   ["What is the surroundings?", "The part of the universe outside the system", "إيه هو المحيط؟", "الجزء من الكون اللي بره النظام"],
   ["First law?", "Conservation of energy: energy is not created or destroyed, only transformed", "القانون الأول؟", "حفظ الطاقة: مش بتتخلق ولا تفنى، بس بتتحول"],
   ["Second law?", "The entropy of an isolated system not in thermal equilibrium increases", "القانون الثاني؟", "إنتروبيا النظام المعزول غير المتوازن بتزيد"],
   ["Third law?", "Entropy approaches a constant as the temperature approaches zero", "القانون الثالث؟", "الإنتروبيا بتقرب من ثابت لما الحرارة تقرب من الصفر"],
   ["Open vs closed system?", "Open: matter and energy cross; closed: only energy crosses", "المفتوح والمغلق؟", "المفتوح: مادة وطاقة بيعدوا. المغلق: الطاقة بس"],
   ["Intensive property?", "Independent of mass, such as temperature and pressure", "الخاصية المكثفة؟", "مش بتعتمد على الكتلة، زي الحرارة والضغط"],
   ["Specific gravity?", "Density of the substance divided by the density of water at 4 °C", "الثقل النوعي؟", "كثافة المادة مقسومة على كثافة الماء عند 4 درجات"],
   ["Classical vs statistical?", "Classical is macroscopic; statistical uses the average behaviour of many particles", "الكلاسيكية والإحصائية؟", "الكلاسيكية ماكروسكوبية، والإحصائية بالسلوك المتوسط لجزيئات كتير"]
  ],
  "quiz": [
   {
    "q": "Which system exchanges neither matter nor energy with its surroundings?",
    "qAr": "أنهي نظام لا يتبادل مادة ولا طاقة مع محيطه؟",
    "opts": ["Open system", "Closed system", "Isolated system", "Control volume"],
    "optAr": ["نظام مفتوح", "نظام مغلق", "نظام معزول", "حجم تحكم"],
    "a": 2,
    "ex": "An isolated system is closed to both matter and energy.",
    "exAr": "النظام المعزول مقفول على المادة والطاقة الاتنين."
   },
   {
    "q": "The first law of thermodynamics is the law of conservation of...",
    "qAr": "القانون الأول للديناميكا الحرارية هو قانون حفظ...",
    "opts": ["mass", "energy", "momentum", "entropy"],
    "optAr": ["الكتلة", "الطاقة", "الزخم", "الإنتروبيا"],
    "a": 1,
    "ex": "Energy is not created or destroyed, only transformed.",
    "exAr": "الطاقة مش بتتخلق ولا تفنى، بس بتتحول."
   },
   {
    "q": "By the second law, the entropy of an isolated system not in thermal equilibrium...",
    "qAr": "حسب القانون الثاني، إنتروبيا نظام معزول غير متوازن حراريًا...",
    "opts": ["increases", "decreases", "stays constant", "becomes zero"],
    "optAr": ["بتزيد", "بتقل", "بتفضل ثابتة", "بتبقى صفر"],
    "a": 0,
    "ex": "It almost always increases.",
    "exAr": "بتزيد في الغالب."
   },
   {
    "q": "By the third law, entropy approaches a constant value as temperature approaches...",
    "qAr": "حسب القانون الثالث، الإنتروبيا بتقرب من قيمة ثابتة لما الحرارة تقرب من...",
    "opts": ["100 °C", "zero kelvin", "room temperature", "infinity"],
    "optAr": ["100 درجة مئوية", "الصفر المطلق", "درجة حرارة الغرفة", "اللانهاية"],
    "a": 1,
    "ex": "As T approaches zero, S approaches a constant.",
    "exAr": "لما الحرارة تقرب من الصفر، الإنتروبيا تقرب من ثابت."
   },
   {
    "q": "A gas has m = 3 kg in V = 12 m³. Its density is...",
    "qAr": "غاز كتلته 3 كجم في حجم 12 متر مكعب. كثافته...",
    "opts": ["0.25 kg/m³", "4 kg/m³", "36 kg/m³", "12 kg/m³"],
    "optAr": ["0.25 كجم لكل متر مكعب", "4 كجم لكل متر مكعب", "36 كجم لكل متر مكعب", "12 كجم لكل متر مكعب"],
    "a": 0,
    "ex": "Density is mass over volume: 3 ÷ 12 = 0.25 kg/m³.",
    "exAr": "الكثافة كتلة على حجم: 3 ÷ 12 = 0.25."
   },
   {
    "q": "A pot of water boils on a stove with no lid. Which type of system is it?",
    "qAr": "حلة مية بتغلي على البوتجاز من غير غطا. نوع النظام إيه؟",
    "opts": ["Closed system", "Isolated system", "Open system", "Control mass"],
    "optAr": ["نظام مغلق", "نظام معزول", "نظام مفتوح", "كتلة تحكم"],
    "a": 2,
    "ex": "Matter (steam) and energy (heat) both cross the boundary.",
    "exAr": "المادة (البخار) والطاقة (الحرارة) الاتنين بيعدوا الحدود."
   },
   {
    "q": "A 2 kg block at 90 °C is cut in half. Which property stays the same?",
    "qAr": "قطعة 2 كجم على 90 درجة اتقسمت نصين. أنهي خاصية بتفضل زي ما هي؟",
    "opts": ["Mass", "Temperature", "Volume", "Weight"],
    "optAr": ["الكتلة", "درجة الحرارة", "الحجم", "الوزن"],
    "a": 1,
    "ex": "Temperature is intensive: it does not depend on the size of the system.",
    "exAr": "درجة الحرارة خاصية مكثفة: مش بتعتمد على حجم النظام."
   },
   {
    "q": "Which branch uses the average behaviour of large groups of particles?",
    "qAr": "أنهي فرع بيستخدم السلوك المتوسط لمجموعات كبيرة من الجزيئات؟",
    "opts": ["Classical thermodynamics", "Statistical thermodynamics", "Heat engine design", "Dimensional analysis"],
    "optAr": ["الكلاسيكية", "الإحصائية", "تصميم المحركات الحرارية", "التحليل البعدي"],
    "a": 1,
    "ex": "Statistical thermodynamics is microscopic and works on averages.",
    "exAr": "الإحصائية ميكروسكوبية وبتشتغل على المتوسطات."
   }
  ]
 },
"physics-l3": {
  "titleAr": "الحرارة: متحف الحرارة",
  "blocks": [
   {
    "t": "lead",
    "en": "Heat is energy in transit, and it only moves when there is a temperature difference. This lecture follows it through three modes of transfer, into the internal energy of a system, through the equation Q = mcΔT, and across the temperature scales, thermal expansion and phase changes.",
    "ar": "الحرارة طاقة في حالة انتقال، ومش بتتحرك إلا لما يكون فيه فرق في درجة الحرارة. المحاضرة دي بتتبعها في التلات أنماط للانتقال، وجوه الطاقة الداخلية للنظام، وعبر معادلة Q = mcΔT، وبين مقاييس الحرارة والتمدد الحراري وتغيرات الطور."
   },
   {
    "t": "h",
    "en": "What heat is",
    "ar": "إيه هي الحرارة"
   },
   {
    "t": "defs",
    "items": [
     ["Heat", "الحرارة", "The interaction between a system and its surroundings, arising solely from a temperature difference between them. Heat is energy in transit.", "التفاعل بين النظام والبيئة المحيطة، والناتج فقط عن فرق في درجة الحرارة بينهم. الحرارة طاقة في حالة انتقال."],
     ["Temperature", "درجة الحرارة", "The quantity that decides the direction of heat flow: heat always passes from the higher temperature to the lower.", "الكمية اللي بتحدد اتجاه انتقال الحرارة: الحرارة دايمًا بتنتقل من الأعلى للأقل."]
    ]
   },
   {
    "t": "fig",
    "src": "l3-s5-heat-flow.jpg",
    "cap": "Heat flows from the hot end to the cold end until the temperatures are equal.",
    "capAr": "الحرارة بتنتقل من الطرف الساخن للطرف البارد لحد ما درجتي الحرارة يتساووا."
   },
   {
    "t": "h",
    "en": "The three modes of heat transfer",
    "ar": "الأنماط الثلاثة لانتقال الحرارة"
   },
   {
    "t": "defs",
    "items": [
     ["Conduction", "التوصيل", "The transfer of heat between two bodies in direct contact.", "انتقال الحرارة بين جسمين متلامسين مباشرةً."],
     ["Convection", "الحمل الحراري", "The transfer of heat between a wall and a fluid system in motion.", "انتقال الحرارة بين جدار ونظام مائع متحرك."],
     ["Radiation", "الإشعاع", "The transfer of heat between two bodies separated by empty space or gases, through electromagnetic waves.", "انتقال الحرارة بين جسمين يفصل بينهما فراغ أو غازات، عن طريق موجات كهرومغناطيسية."]
    ]
   },
   {
    "t": "fig",
    "src": "l3-s14-three-modes.jpg",
    "cap": "The same fireplace shows all three: conduction through the wall, convection in the rising air, radiation to the sofa.",
    "capAr": "نفس المدفأة بتوضّح التلاتة: توصيل في الجدار، وحمل في الهوا الصاعد، وإشعاع للكنبة."
   },
   {
    "t": "h",
    "en": "Internal energy",
    "ar": "الطاقة الداخلية"
   },
   {
    "t": "defs",
    "items": [
     ["Internal energy", "الطاقة الداخلية", "Also called thermal energy: the sum of the mechanical energies of all the molecules of the system.", "وتُسمى أيضًا الطاقة الحرارية: مجموع الطاقات الميكانيكية لكل جزيئات النظام."],
     ["Thermal system", "النظام الحراري", "Any system whose behaviour is described by its internal energy and its temperature.", "أي نظام بيوصفه سلوكه من خلال طاقته الداخلية ودرجة حرارته."]
    ]
   },
   {
    "t": "fig",
    "src": "l3-s17-internal-energy.jpg",
    "cap": "The internal energy of a system is the total of the mechanical energies of its molecules.",
    "capAr": "الطاقة الداخلية للنظام هي مجموع الطاقات الميكانيكية لجزيئاته."
   },
   {
    "t": "h",
    "en": "The mechanical equivalent of heat",
    "ar": "المكافئ الميكانيكي للحرارة"
   },
   {
    "t": "defs",
    "items": [
     ["Mechanical equivalent of heat", "المكافئ الميكانيكي للحرارة", "The fixed relation between mechanical work and the heat it produces: 1 cal = 4.186 J, so heat and work are two forms of the same energy.", "العلاقة الثابتة بين الشغل الميكانيكي والحرارة الناتجة عنه: 1 كالوري = 4.186 جول، يعني الحرارة والشغل صورتين لنفس الطاقة."]
    ]
   },
   {
    "t": "fig",
    "src": "l3-s21-mech-equiv.jpg",
    "cap": "Work done by the falling weight turns into heat in the water, and the two are measured against each other.",
    "capAr": "الشغل اللي بيعمله الثقل الساقط بيتحول لحرارة في المية، والاتنين بيتقاسوا بالنسبة لبعض."
   },
   {
    "t": "h",
    "en": "Specific heat and Q = mcΔT",
    "ar": "الحرارة النوعية و Q = mcΔT"
   },
   {
    "t": "defs",
    "items": [
     ["Specific heat", "الحرارة النوعية", "The heat needed to raise the temperature of unit mass of a substance by one degree: c = Q / (mΔT).", "الحرارة اللازمة لرفع درجة حرارة وحدة كتلة من مادة درجة واحدة: c = Q / (mΔT)."],
     ["Heat capacity", "السعة الحرارية", "The heat needed to raise the temperature of a whole body by one degree: C = mc.", "الحرارة اللازمة لرفع درجة حرارة الجسم كله درجة واحدة: C = mc."],
     ["Calorimetry", "المسعر", "The measurement of heat exchange, usually by mixing bodies in an insulated container and equating the heat lost to the heat gained.", "قياس تبادل الحرارة، عادةً بخلط أجسام في وعاء معزول ومساواة الحرارة المفقودة بالمكتسبة."]
    ]
   },
   {
    "t": "text",
    "en": "The heat added or removed is Q = mcΔT: it grows with the mass, with the specific heat of the material, and with the temperature change.",
    "ar": "الحرارة المضافة أو المطروحة هي Q = mcΔT: بتزيد مع الكتلة، ومع الحرارة النوعية للمادة، ومع مقدار التغير في درجة الحرارة."
   },
   {
    "t": "fig",
    "src": "l3-s24-specific-heat.jpg",
    "cap": "Doubling the mass doubles Q; doubling the temperature change doubles it again.",
    "capAr": "لو ضاعفت الكتلة، Q بتتضاعف، ولو ضاعفت التغير في الحرارة بتتضاعف تاني."
   },
   {
    "t": "h",
    "en": "Temperature scales",
    "ar": "مقاييس درجة الحرارة"
   },
   {
    "t": "defs",
    "items": [
     ["Celsius", "المئوية", "Water freezes at 0 °C and boils at 100 °C at normal pressure.", "المية بتتجمد عند 0 درجة وبتغلي عند 100 درجة عند الضغط العادي."],
     ["Kelvin", "الكلفن", "The absolute scale: T(K) = T(°C) + 273.15, and 0 K is absolute zero.", "المقياس المطلق: T(K) = T(°C) + 273.15، والصفر المطلق هو 0 كلفن."],
     ["Fahrenheit", "الفهرنهايت", "T(°F) = 1.8 T(°C) + 32.", "T(°F) = 1.8 × T(°C) + 32."]
    ]
   },
   {
    "t": "fig",
    "src": "l3-s35-scales.jpg",
    "cap": "The same temperature written on three scales.",
    "capAr": "نفس درجة الحرارة مكتوبة على تلات مقاييس."
   },
   {
    "t": "h",
    "en": "Thermal expansion",
    "ar": "التمدد الحراري"
   },
   {
    "t": "defs",
    "items": [
     ["Linear expansion", "التمدد الطولي", "A rod lengthens by ΔL = α L ΔT, where α is the coefficient of linear expansion of the material.", "القضيب بيطول بمقدار ΔL = α L ΔT، حيث α معامل التمدد الطولي للمادة."],
     ["Volume expansion", "التمدد الحجمي", "A solid or liquid expands in volume by ΔV = β V ΔT, with β about 3α for a solid.", "الجسم الصلب أو السائل بيتمدد حجميًا بمقدار ΔV = β V ΔT، و β تقريبًا 3α للصلب."],
     ["Bimetallic strip", "الشريط الثنائي المعدن", "Two metals with different α bonded together bend when heated, because one side expands more than the other.", "معدنين مختلفين في α ملتحمين مع بعض بيتقوسوا لما يسخنوا، لأن ناحية بتتمدد أكتر من التانية."]
    ]
   },
   {
    "t": "fig",
    "src": "l3-s43-bimetallic.jpg",
    "cap": "Different expansion on the two sides bends the strip, which is how a simple thermostat switches.",
    "capAr": "التمدد المختلف على الناحيتين بيقوّس الشريط، وبكده بيشتغل الثرموستات البسيط."
   },
   {
    "t": "h",
    "en": "Phase changes",
    "ar": "تغيرات الطور"
   },
   {
    "t": "defs",
    "items": [
     ["Melting (fusion)", "الانصهار", "A solid turns into a liquid; the opposite process is freezing.", "الصلب بيتحول لسائل، والعملية العكسية هي التجمد."],
     ["Evaporation", "التبخر", "A liquid turns into a gas; the opposite process is condensation.", "السائل بيتحول لغاز، والعملية العكسية هي التكاثف."],
     ["Latent heat", "الحرارة الكامنة", "The heat absorbed or released during a phase change at constant temperature: Q = mL, where L is the latent heat of fusion or of vaporisation.", "الحرارة الممتصة أو المنبعثة أثناء تغير الطور عند درجة حرارة ثابتة: Q = mL، حيث L الحرارة الكامنة للانصهار أو للتبخر."]
    ]
   },
   {
    "t": "fig",
    "src": "l3-s47-phase.jpg",
    "cap": "During a phase change the temperature stays flat: the heat goes into breaking the bonds, not into raising the reading.",
    "capAr": "أثناء تغير الطور درجة الحرارة بتفضل ثابتة: الحرارة بتتستهلك في كسر الروابط، مش في رفع القراءة."
   },
   {
    "t": "text",
    "en": "Melting and boiling both need heat without any change in temperature, which is why a graph of temperature against heat added has flat steps at the melting and boiling points.",
    "ar": "الانصهار والغليان كلاهما محتاج حرارة من غير أي تغير في درجة الحرارة، وعشان كده الرسم البياني للحرارة مع كمية الحرارة المضافة فيه خطوات أفقية عند نقطة الانصهار ونقطة الغليان."
   }
  ],
  "mistakes": [
   ["Heat is not temperature", "Heat is energy in transit; temperature decides only its direction.", "الحرارة طاقة في حالة انتقال، ودرجة الحرارة بتحدد اتجاهها بس."],
   ["Radiation needs no medium", "It travels through empty space as electromagnetic waves; the other two modes need matter.", "الإشعاع بيمشي في الفراغ كموجات كهرومغناطيسية، أما التوصيل والحمل فمحتاجين مادة."],
   ["Convection needs motion", "If the fluid is not moving it is not convection, it is conduction through the fluid.", "لو المائع مش متحرك فمش حمل حراري، ده توصيل في المائع."],
   ["Latent heat does not change temperature", "During melting or boiling Q = mL and the temperature stays constant.", "أثناء الانصهار أو الغليان Q = mL ودرجة الحرارة بتفضل ثابتة."]
  ],
  "flash": [
   ["What is heat?", "The interaction between a system and its surroundings caused by a temperature difference: energy in transit", "إيه هي الحرارة؟", "التفاعل بين النظام والبيئة المحيطة بسبب فرق في درجة الحرارة: طاقة في حالة انتقال"],
   ["Three modes of transfer?", "Conduction, convection and radiation", "الأنماط التلاتة للانتقال؟", "التوصيل، والحمل الحراري، والإشعاع"],
   ["Conduction?", "Heat between two bodies in direct contact", "التوصيل؟", "حرارة بين جسمين متلامسين مباشرةً"],
   ["Convection?", "Heat between a wall and a fluid system in motion", "الحمل الحراري؟", "حرارة بين جدار ونظام مائع متحرك"],
   ["Radiation?", "Heat across empty space or gas as electromagnetic waves", "الإشعاع؟", "حرارة عبر فراغ أو غاز في صورة موجات كهرومغناطيسية"],
   ["Internal energy?", "The sum of the mechanical energies of the molecules of the system", "الطاقة الداخلية؟", "مجموع الطاقات الميكانيكية لجزيئات النظام"],
   ["Q = mcΔT?", "The heat needed to change the temperature of mass m by ΔT", "Q = mcΔT؟", "الحرارة اللازمة لتغيير درجة حرارة كتلة m بمقدار ΔT"],
   ["Mechanical equivalent of heat?", "1 cal = 4.186 J", "المكافئ الميكانيكي للحرارة؟", "1 كالوري = 4.186 جول"],
   ["Kelvin from Celsius?", "T(K) = T(°C) + 273.15", "الكلفن من المئوية؟", "T(K) = T(°C) + 273.15"],
   ["Latent heat?", "Q = mL, absorbed or released at constant temperature during a phase change", "الحرارة الكامنة؟", "Q = mL، بتُمتص أو بتُنبعث عند درجة حرارة ثابتة أثناء تغير الطور"]
  ],
  "quiz": [
   {
    "q": "Block A is at 80 °C and block B is at 30 °C. They touch. Which way does heat flow?",
    "qAr": "قطعة A على 80 درجة وقطعة B على 30 درجة وبيلمسوا بعض. الحرارة بتمشي إزاي؟",
    "opts": ["From A to B", "From B to A", "No flow at all", "Both ways forever"],
    "optAr": ["من القطعة A للقطعة B", "من القطعة B للقطعة A", "مفيش انتقال", "الاتنين على طول"],
    "a": 0,
    "ex": "Heat flows from the higher temperature (A) to the lower (B).",
    "exAr": "الحرارة بتمشي من الأعلى (A) للأقل (B)."
   },
   {
    "q": "A spoon in hot soup gets hot along its handle. Which mode of heat transfer is this?",
    "qAr": "معلقة في شوربة سخنة بيسخن مقبضها. ده أنهي نمط انتقال؟",
    "opts": ["Conduction", "Convection", "Radiation", "Evaporation"],
    "optAr": ["التوصيل", "الحمل الحراري", "الإشعاع", "التبخر"],
    "a": 0,
    "ex": "The heat passes through the spoon by direct contact: conduction.",
    "exAr": "الحرارة بتعدي في المعلقة بالتلامس: توصيل."
   },
   {
    "q": "Which mode transfers heat between two bodies separated by empty space?",
    "qAr": "أنهي نمط بينقل الحرارة بين جسمين يفصل بينهما فراغ؟",
    "opts": ["Conduction", "Convection", "Radiation", "All three need a medium"],
    "optAr": ["التوصيل", "الحمل الحراري", "الإشعاع", "التلاتة محتاجين وسط"],
    "a": 2,
    "ex": "Radiation travels as electromagnetic waves, so it needs no medium.",
    "exAr": "الإشعاع بيمشي كموجات كهرومغناطيسية، فمش محتاج وسط."
   },
   {
    "q": "Internal energy of a thermal system is the sum of the...",
    "qAr": "الطاقة الداخلية للنظام الحراري هي مجموع...",
    "opts": ["mechanical energies of its molecules", "latent heats of its phases", "temperature and pressure", "work done on it"],
    "optAr": ["الطاقات الميكانيكية لجزيئاته", "الحرارة الكامنة لأطواره", "درجة الحرارة والضغط", "الشغل المبذول عليه"],
    "a": 0,
    "ex": "Internal (thermal) energy is the total of the mechanical energies of the molecules.",
    "exAr": "الطاقة الداخلية (الحرارية) هي مجموع الطاقات الميكانيكية للجزيئات."
   },
   {
    "q": "Specific heat of water is 4186 J/(kg·°C). Heat needed for 2 kg warmed by 5 °C?",
    "qAr": "الحرارة النوعية للمية 4186 جول/(كجم·درجة). كام حرارة لتسخين 2 كجم بمقدار 5 درجات؟",
    "opts": ["4.19 × 10³ J", "2.09 × 10⁴ J", "4.19 × 10⁴ J", "8.37 × 10⁴ J"],
    "optAr": ["4.19 × 10³ جول", "2.09 × 10⁴ جول", "4.19 × 10⁴ جول", "8.37 × 10⁴ جول"],
    "a": 2,
    "ex": "Q = mcΔT = 2 × 4186 × 5 = 41 860 J, about 4.19 × 10⁴ J.",
    "exAr": "Q = mcΔT = 2 × 4186 × 5 = 41860 جول، يعني حوالي 4.19 × 10⁴ جول."
   },
   {
    "q": "During melting, the heat added to a solid at its melting point...",
    "qAr": "أثناء الانصهار، الحرارة المضافة للصلب عند نقطة انصهاره...",
    "opts": ["raises its temperature steadily", "breaks the bonds and leaves the temperature constant", "is lost completely", "turns into work"],
    "optAr": ["بترفع درجة حرارته باستمرار", "بتكسر الروابط وبتسيب درجة الحرارة ثابتة", "بتضيع بالكامل", "بتتحول لشغل"],
    "a": 1,
    "ex": "The latent heat goes into the phase change, so the temperature stays flat.",
    "exAr": "الحرارة الكامنة بتتستهلك في تغير الطور، فدرجة الحرارة بتفضل ثابتة."
   },
   {
    "q": "A metal rod of length L is heated by ΔT. Its change in length is...",
    "qAr": "قضيب معدني طوله L اتسخّن بمقدار ΔT. التغير في طوله...",
    "opts": ["α L ΔT", "α L / ΔT", "α ΔT / L", "mcΔT"],
    "optAr": ["α L ΔT", "α L ÷ ΔT", "α ΔT ÷ L", "mcΔT"],
    "a": 0,
    "ex": "Linear expansion is ΔL = α L ΔT.",
    "exAr": "التمدد الطولي ΔL = α L ΔT."
   },
   {
    "q": "1 cal is equivalent to...",
    "qAr": "1 كالوري يساوي...",
    "opts": ["4.186 J", "1 J", "4186 J", "273.15 J"],
    "optAr": ["4.186 جول", "1 جول", "4186 جول", "273.15 جول"],
    "a": 0,
    "ex": "The mechanical equivalent of heat is 1 cal = 4.186 J.",
    "exAr": "المكافئ الميكانيكي للحرارة هو 1 كالوري = 4.186 جول."
   }
  ]
 },
"physics-l4": {
  "titleAr": "العدسات والأوسيلوسكوب",
  "detail": "Convex vs concave lenses, focal point and focal length, image formation, thin lens equation, magnification, oscilloscope and ECG/EMG/EEG",
  "blocks": [
   {
    "t": "lead",
    "en": "A lens is a piece of transparent material shaped so that light rays bend in a specific way: either they converge to one point or they diverge as if they came from one point. This lecture takes the two types of lens, the four key terms, the thin lens equation and the magnification, then moves to the oscilloscope and the three medical traces it draws: ECG, EMG and EEG.",
    "ar": "العدسة قطعة من مادة شفافة متشكّلة بشكل يخلّي أشعة الضوء تنحني بطريقة معينة: إما تتجمّع في نقطة واحدة، أو تتباعد كأنها جاية من نقطة واحدة. المحاضرة دي بتاخد نوعين العدسات، والمصطلحات الأربعة، ومعادلة العدسة الرقيقة والتكبير، وبعدها تنتقل للأوسيلوسكوب والتلات رسومات الطبية اللي بيرسمها: ECG وEMG وEEG."
   },
   {
    "t": "h",
    "en": "What a lens is",
    "ar": "إيه هي العدسة"
   },
   {
    "t": "defs",
    "items": [
     ["Lens", "العدسة", "A piece of transparent material shaped so as to cause light rays to bend in a specific way as they pass through it, either making them converge to a point or diverge as if from a point.", "قطعة من مادة شفافة متشكّلة بحيث تجعل أشعة الضوء تنحني بطريقة معينة أثناء مرورها منها، إما بتجمّعها في نقطة أو بتباعدها كأنها من نقطة."],
     ["Convex (converging) lens", "العدسة المحدبة (المجمّعة)", "Thicker in the middle: rays parallel to the optical axis converge after passing through it and meet at a single point.", "أتخن في النص: الأشعة الموازية للمحور البصري بتتجمّع بعد ما تعدي منها وبتتقابل في نقطة واحدة."],
     ["Concave (diverging) lens", "العدسة المقعرة (المفرّقة)", "Thinner in the middle: rays parallel to the optical axis diverge after passing through it, as if they came from a point on the same side.", "أرفع في النص: الأشعة الموازية للمحور البصري بتتباعد بعد ما تعدي منها، كأنها جاية من نقطة في نفس الناحية."]
    ]
   },
   {
    "t": "h",
    "en": "Types of lenses",
    "ar": "أنواع العدسات"
   },
   {
    "t": "fig",
    "src": "l4-lens-types.jpg",
    "cap": "The biconvex and plano-convex lenses converge light; the biconcave lens diverges it.",
    "capAr": "العدسة المحدبة الوجهين والمحدبة المستوية بيجمّعوا الضوء، والمقعرة الوجهين بتفرّقه."
   },
   {
    "t": "h",
    "en": "Convex lens: parallel rays converge",
    "ar": "العدسة المحدبة: الأشعة المتوازية بتتجمّع"
   },
   {
    "t": "fig",
    "src": "l4-convex.jpg",
    "cap": "Parallel rays leave the convex lens and meet at the focal point F, a distance f from the centre.",
    "capAr": "الأشعة المتوازية بتخرج من العدسة المحدبة وبتتقابل عند البؤرة F، على بعد f من مركز العدسة."
   },
   {
    "t": "text",
    "en": "Every ray that enters parallel to the optical axis leaves the convex lens through the same point, the focal point, so the lens is also called converging.",
    "ar": "كل شعاع بيدخل موازي للمحور البصري بيخرج من العدسة المحدبة من نفس النقطة، وهي البؤرة، وعشان كده العدسة بتتسمى كمان مُجمّعة."
   },
   {
    "t": "h",
    "en": "Concave lens: parallel rays diverge",
    "ar": "العدسة المقعرة: الأشعة المتوازية بتتباعد"
   },
   {
    "t": "fig",
    "src": "l4-concave.jpg",
    "cap": "Parallel rays spread out after the concave lens; extended backwards they meet at the focal point on the same side.",
    "capAr": "الأشعة المتوازية بتتباعد بعد العدسة المقعرة، ولو مدّيناها لورا بتتقابل عند البؤرة في نفس الناحية."
   },
   {
    "t": "text",
    "en": "The concave lens is called diverging because the rays never actually meet: their backward extensions meet at the focal point, so the image it makes is always virtual.",
    "ar": "العدسة المقعرة بتتسمى مُفرّقة لأن الأشعة مش بتتقابل فعليًا: امتدادها لورا هو اللي بيتقابل عند البؤرة، وعشان كده الصورة اللي بتعملها دايمًا تقديرية."
   },
   {
    "t": "h",
    "en": "The four key terms",
    "ar": "المصطلحات الأربعة"
   },
   {
    "t": "defs",
    "items": [
     ["Focal point", "البؤرة", "The point where parallel rays converge after passing through the lens.", "النقطة اللي الأشعة المتوازية بتتقابل فيها بعد مرورها من العدسة."],
     ["Focal length", "البعد البؤري", "The distance from the centre of the lens to the focal point; it defines the bending power of the lens.", "المسافة من مركز العدسة للبؤرة، وهي اللي بتحدد قوة انحناء العدسة."],
     ["Optical axis", "المحور البصري", "The line of symmetry of the lens.", "خط تماثل العدسة."],
     ["Light ray", "شعاع الضوء", "An approximation of the path of light, drawn as a straight line to represent the motion of light waves or photons.", "تقريب لمسار الضوء، بيترسم خط مستقيم لتمثيل حركة موجات الضوء أو الفوتونات."]
    ]
   },
   {
    "t": "h",
    "en": "Forming an image",
    "ar": "تكوين الصورة"
   },
   {
    "t": "fig",
    "src": "l4-image.jpg",
    "cap": "Object beyond 2F: the ray parallel to the axis passes through F, the ray through the centre goes straight, and they cross between F and 2F.",
    "capAr": "الجسم أبعد من 2F: الشعاع الموازي للمحور بيعدي من البؤرة F، والشعاع اللي بيعدي من المركز بيمشي مستقيم، والاتنين بيتقاطعوا بين F و 2F."
   },
   {
    "t": "text",
    "en": "With the object beyond 2F the image is real, inverted and smaller than the object, and it forms between F and 2F on the other side of the lens.",
    "ar": "لما الجسم يكون أبعد من 2F، الصورة بتكون حقيقية ومقلوبة وأصغر من الجسم، وبتتكوّن بين F و 2F على الناحية التانية من العدسة."
   },
   {
    "t": "h",
    "en": "The thin lens equation",
    "ar": "معادلة العدسة الرقيقة"
   },
   {
    "t": "text",
    "en": "The equation that relates the object distance, the image distance and the focal length is 1/f = 1/do + 1/di, the same equation used for spherical mirrors.",
    "ar": "المعادلة اللي بتربط بعد الجسم وبعد الصورة والبعد البؤري هي 1/f = 1/do + 1/di، وهي نفس معادلة المرايا الكروية."
   },
   {
    "t": "defs",
    "items": [
     ["do", "do", "Object distance: from the lens to the object.", "بعد الجسم: من العدسة للجسم."],
     ["di", "di", "Image distance: from the lens to the image.", "بعد الصورة: من العدسة للصورة."],
     ["f", "f", "Focal length of the lens.", "البعد البؤري للعدسة."]
    ]
   },
   {
    "t": "h",
    "en": "Lateral magnification",
    "ar": "التكبير الجانبي"
   },
   {
    "t": "text",
    "en": "Lateral magnification is M = hi/ho = -di/do, found the same way as for mirrors. A minus sign means the image is inverted.",
    "ar": "التكبير الجانبي M = hi/ho = -di/do، وبيتحسب بنفس طريقة المرايا. الإشارة السالبة معناها إن الصورة مقلوبة."
   },
   {
    "t": "defs",
    "items": [
     ["ho", "ho", "Object height.", "ارتفاع الجسم."],
     ["hi", "hi", "Image height.", "ارتفاع الصورة."],
     ["M", "M", "Lateral magnification: minus means an inverted image.", "التكبير الجانبي: الإشارة السالبة معناها صورة مقلوبة."]
    ]
   },
   {
    "t": "h",
    "en": "Worked example",
    "ar": "مثال محلول"
   },
   {
    "t": "steps",
    "items": [
     ["An object 4 cm tall is 30 cm from a thin lens with f = 10 cm. Write the equation: 1/f = 1/do + 1/di.", "جسم ارتفاعه 4 سم على بعد 30 سم من عدسة رقيقة بعدها البؤري 10 سم. اكتب المعادلة: 1/f = 1/do + 1/di."],
     ["Put in the numbers: 1/10 = 1/30 + 1/di.", "عوّض بالأرقام: 1/10 = 1/30 + 1/di."],
     ["Move 1/30 across: 1/di = 1/10 - 1/30 = 2/30.", "انقل 1/30 للناحية التانية: 1/di = 1/10 - 1/30 = 2/30."],
     ["Flip it: di = 15 cm, so the image is real and on the other side.", "اقلب الكسر: di = 15 سم، يعني الصورة حقيقية وعلى الناحية التانية."],
     ["Magnification: M = -di/do = -15/30 = -0.5, so the image is inverted and half size.", "التكبير: M = -di/do = -15/30 = -0.5، يعني الصورة مقلوبة ونص الحجم."]
    ]
   },
   {
    "t": "h",
    "en": "What an oscilloscope is",
    "ar": "إيه هو الأوسيلوسكوب"
   },
   {
    "t": "defs",
    "items": [
     ["Oscilloscope", "الأوسيلوسكوب", "A diagnostic instrument that draws a graph of an electrical signal on a screen. Informally called a scope or O-scope.", "أداة تشخيصية بترسم رسم بياني لإشارة كهربية على شاشة. وبتتسمى بشكل غير رسمي scope أو O-scope."]
    ]
   },
   {
    "t": "fig",
    "src": "l4-scope.jpg",
    "cap": "The screen plots the signal: the height is the voltage and the width is the time.",
    "capAr": "الشاشة بترسم الإشارة: الارتفاع هو الجهد والعرض هو الزمن."
   },
   {
    "t": "h",
    "en": "The vertical system",
    "ar": "النظام الرأسي"
   },
   {
    "t": "fig",
    "src": "l4-vsystem.jpg",
    "cap": "The vertical system shapes the signal before it reaches the screen.",
    "capAr": "النظام الرأسي بيظبط الإشارة قبل ما توصل للشاشة."
   },
   {
    "t": "defs",
    "items": [
     ["Attenuator", "المُخفِّض", "Makes a big signal smaller.", "بيصغّر الإشارة الكبيرة."],
     ["Amplifier", "المُكبِّر", "Makes a small signal bigger.", "بيكبّر الإشارة الصغيرة."],
     ["Filter", "الفلتر", "Removes the unwanted parts of the signal.", "بيشيل الأجزاء غير المطلوبة من الإشارة."],
     ["ADC", "محوّل تناظري رقمي", "Converts the analog signal into digital numbers the display can draw.", "بيحوّل الإشارة التناظرية لأرقام رقمية الشاشة تقدر ترسمها."],
     ["Trigger system", "نظام الزناد", "Starts the drawing at the same point of the signal every time, so the trace stands still on the screen.", "بيبدأ الرسم من نفس نقطة الإشارة كل مرة، فالخط بيفضل ثابت على الشاشة."]
    ]
   },
   {
    "t": "h",
    "en": "Uses of the oscilloscope",
    "ar": "استخدامات الأوسيلوسكوب"
   },
   {
    "t": "steps",
    "items": [
     ["It converts electrical signals into visible graphs displayed on the screen.", "بيحوّل الإشارات الكهربية لرسومات بيانية ظاهرة على الشاشة."],
     ["Engineers use it to test and fix problems in electronic devices.", "المهندسين بيستخدموه لاختبار وإصلاح أعطال الأجهزة الإلكترونية."],
     ["It is used in the medical field to record the body's electrical activity.", "بيتستخدم في المجال الطبي لتسجيل النشاط الكهربي للجسم."],
     ["It is a primary instrument in physics labs and student experiments.", "وهو أداة أساسية في معامل الفيزياء وتجارب الطلبة."]
    ]
   },
   {
    "t": "h",
    "en": "ECG, EMG and EEG",
    "ar": "ECG وEMG وEEG"
   },
   {
    "t": "fig",
    "src": "l4-ecg.jpg",
    "cap": "Three different traces: the heart, the muscles and the brain.",
    "capAr": "تلات رسومات مختلفة: القلب والعضلات والمخ."
   },
   {
    "t": "defs",
    "items": [
     ["ECG", "تخطيط القلب", "Records the electrical activity of the heart: C for cardio.", "بيسجّل النشاط الكهربي للقلب: حرف C من كارديو."],
     ["EMG", "تخطيط العضلات", "Records the electrical activity of muscles: M for muscle.", "بيسجّل النشاط الكهربي للعضلات: حرف M من muscle."],
     ["EEG", "تخطيط المخ", "Records the electrical activity of the brain: the two E look like two eyes thinking.", "بيسجّل النشاط الكهربي للمخ: حرفين E زي عينين بتفكر."]
    ]
   },
   {
    "t": "text",
    "en": "The three names differ by one letter, and that letter names the organ: C for the heart, M for the muscles, and the double E for the brain.",
    "ar": "التلات أسماء بيختلفوا في حرف واحد، والحرف ده هو اسم العضو: C للقلب، وM للعضلات، والـ E المكررة للمخ."
   }
  ],
  "mistakes": [
   ["Convex and concave are not the same", "Convex converges the rays; concave diverges them.", "المحدبة بتجمّع الأشعة، والمقعرة بتفرّقها."],
   ["Swapping do and di", "do is the distance to the object and di is the distance to the image.", "do بعد الجسم و di بعد الصورة."],
   ["Stopping at 1/di", "You have to flip the fraction at the end to get di itself.", "لازم تقلب الكسر في الآخر عشان تطلع di نفسها."],
   ["Dropping the minus in M", "A negative magnification means the image is inverted.", "التكبير السالب معناه إن الصورة مقلوبة."],
   ["A scope does not measure light", "It draws a graph of an electrical signal, not light.", "الأوسيلوسكوب بيرسم إشارة كهربية مش ضوء."],
   ["Mixing ECG, EMG and EEG", "Heart, muscle, brain: C, M, and the double E.", "قلب وعضلة ومخ: C و M و E المكررة."]
  ],
  "flash": [
   ["What is a lens?", "Transparent material shaped to bend light rays in a specific way", "إيه هي العدسة؟", "مادة شفافة متشكّلة عشان تحني أشعة الضوء بطريقة معينة"],
   ["Convex lens?", "Converging: parallel rays meet at the focal point", "العدسة المحدبة؟", "مجمّعة: الأشعة المتوازية بتتقابل عند البؤرة"],
   ["Concave lens?", "Diverging: parallel rays spread out, as if from a point on the same side", "العدسة المقعرة؟", "مفرّقة: الأشعة المتوازية بتتباعد كأنها من نقطة في نفس الناحية"],
   ["Focal point?", "Where parallel rays converge after passing through the lens", "البؤرة؟", "النقطة اللي الأشعة المتوازية بتتقابل فيها بعد مرورها من العدسة"],
   ["Focal length?", "Distance from the centre of the lens to the focal point", "البعد البؤري؟", "المسافة من مركز العدسة للبؤرة"],
   ["Optical axis?", "The line of symmetry of the lens", "المحور البصري؟", "خط تماثل العدسة"],
   ["Thin lens equation?", "1/f = 1/do + 1/di", "معادلة العدسة الرقيقة؟", "1/f = 1/do + 1/di"],
   ["Magnification?", "M = hi/ho = -di/do, and a minus sign means inverted", "التكبير؟", "M = hi/ho = -di/do، والإشارة السالبة معناها مقلوبة"],
   ["What does an oscilloscope draw?", "A graph of an electrical signal", "الأوسيلوسكوب بيرسم إيه؟", "رسم بياني لإشارة كهربية"],
   ["Vertical system blocks?", "Attenuator, amplifier, filter, then the ADC", "بلوكات النظام الرأسي؟", "المخفّض والمكبّر والفلتر وبعدهم محوّل تناظري رقمي"],
   ["ECG, EMG, EEG?", "Heart, muscle, brain", "ECG وEMG وEEG؟", "القلب والعضلة والمخ"]
  ],
  "quiz": [
   {
    "q": "What does a convex lens do to rays that arrive parallel to the optical axis?",
    "qAr": "العدسة المحدبة بتعمل إيه في الأشعة اللي بتيجي موازية للمحور البصري؟",
    "opts": ["It converges them at one point", "It spreads them apart", "It reflects them back", "It stops them completely"],
    "optAr": ["بتجمّعها في نقطة واحدة", "بتفرّقها", "بتردّها لورا", "بتمنعها تمامًا"],
    "a": 0,
    "ex": "A convex (converging) lens brings parallel rays to the focal point.",
    "exAr": "العدسة المحدبة (المجمّعة) بتجيب الأشعة المتوازية للبؤرة."
   },
   {
    "q": "After a concave lens, the parallel rays spread out. Extended backwards they meet at...",
    "qAr": "بعد العدسة المقعرة الأشعة المتوازية بتتباعد. ولو مدّيناها لورا بتتقابل عند...",
    "opts": ["the focal point on the same side", "the focal point on the other side", "the centre of the lens", "no point at all"],
    "optAr": ["البؤرة في نفس الناحية", "البؤرة في الناحية التانية", "مركز العدسة", "مفيش نقطة خالص"],
    "a": 0,
    "ex": "A diverging lens makes the rays appear to come from its focal point on the incoming side.",
    "exAr": "العدسة المفرّقة بتخلّي الأشعة كأنها جاية من بؤرتها اللي في ناحية السقوط."
   },
   {
    "q": "An object is 30 cm from a lens with f = 10 cm. Find di.",
    "qAr": "جسم على بعد 30 سم من عدسة بعدها البؤري 10 سم. احسب di.",
    "opts": ["10 cm", "15 cm", "20 cm", "40 cm"],
    "optAr": ["10 سم", "15 سم", "20 سم", "40 سم"],
    "a": 1,
    "ex": "1/di = 1/10 - 1/30 = 2/30, so di = 15 cm.",
    "exAr": "1/di = 1/10 - 1/30 = 2/30، يعني di = 15 سم."
   },
   {
    "q": "With do = 30 cm and di = 15 cm, the magnification M is...",
    "qAr": "لما do = 30 سم و di = 15 سم، التكبير M يساوي...",
    "opts": ["+0.5", "-0.5", "-2", "+2"],
    "optAr": ["+0.5", "-0.5", "-2", "+2"],
    "a": 1,
    "ex": "M = -di/do = -15/30 = -0.5: inverted and half size.",
    "exAr": "M = -di/do = -15/30 = -0.5: مقلوبة ونص الحجم."
   },
   {
    "q": "For an object beyond 2F of a convex lens, the image is...",
    "qAr": "لجسم أبعد من 2F من عدسة محدبة، الصورة بتكون...",
    "opts": ["real, inverted and smaller", "virtual, upright and bigger", "real, upright and bigger", "at the focal point exactly"],
    "optAr": ["حقيقية ومقلوبة وأصغر", "تقديرية ومعدولة وأكبر", "حقيقية ومعدولة وأكبر", "عند البؤرة بالظبط"],
    "a": 0,
    "ex": "It forms between F and 2F on the other side, real, inverted and diminished.",
    "exAr": "بتتكوّن بين F و 2F على الناحية التانية، حقيقية ومقلوبة وأصغر."
   },
   {
    "q": "Which part of the vertical system makes a big signal smaller?",
    "qAr": "أنهي جزء في النظام الرأسي بيصغّر الإشارة الكبيرة؟",
    "opts": ["Attenuator", "Amplifier", "Filter", "Trigger"],
    "optAr": ["المُخفِّض", "المُكبِّر", "الفلتر", "الزناد"],
    "a": 0,
    "ex": "The attenuator reduces the signal; the amplifier does the opposite.",
    "exAr": "المخفّض بيقلّل الإشارة، والمكبّر بيعمل العكس."
   },
   {
    "q": "Which test records the electrical activity of the muscles?",
    "qAr": "أنهي فحص بيسجّل النشاط الكهربي للعضلات؟",
    "opts": ["ECG", "EMG", "EEG", "ADC"],
    "optAr": ["ECG", "EMG", "EEG", "ADC"],
    "a": 1,
    "ex": "M stands for muscle: EMG. ECG is the heart and EEG is the brain.",
    "exAr": "حرف M من muscle: يعني EMG. وECG للقلب وEEG للمخ."
   },
   {
    "q": "An oscilloscope draws a graph of...",
    "qAr": "الأوسيلوسكوب بيرسم رسم بياني لـ...",
    "opts": ["an electrical signal", "the temperature", "the light intensity", "the pressure"],
    "optAr": ["إشارة كهربية", "درجة الحرارة", "شدة الضوء", "الضغط"],
    "a": 0,
    "ex": "It is a diagnostic instrument that graphs an electrical signal on a screen.",
    "exAr": "هو أداة تشخيصية بترسم إشارة كهربية على شاشة."
   }
  ]
 },
"physics-s1": {
  "titleAr": "السعة الحرارية النوعية لتلات معادن",
  "detail": "Experiment 1: specific heat of aluminum, iron and brass with a calorimeter and the Cobra SMARTsense sensor",
  "blocks": [
   {
    "t": "lead",
    "en": "Three metal blocks, one calorimeter, one hot water bath. Heat each block, drop it in cold water, and read the final mixture temperature: from that single number you get the specific heat capacity of the metal. This is Experiment 1 of the Foundry: aim, theory, equipment, the six steps, then the results.",
    "ar": "تلات قطع معدن، ومسعر واحد، وحمام مية مغلية. سخّن كل قطعة، غطّسها في مية باردة، واقرا درجة حرارة الخليط النهائية: من الرقم الواحد ده بتطلع السعة الحرارية النوعية للمعدن. دي تجربة 1 في المسبك: الهدف والنظرية والأدوات والست خطوات وبعدين النتائج."
   },
   {
    "t": "h",
    "en": "The aim of the experiment",
    "ar": "هدف التجربة"
   },
   {
    "t": "text",
    "en": "To measure the specific heat capacity of three metals, aluminum, iron and brass, using a calorimeter and the Cobra SMARTsense temperature sensor.",
    "ar": "قياس السعة الحرارية النوعية لتلات معادن: الألومنيوم والحديد والنحاس الأصفر، باستخدام مسعر حراري ومجس حرارة كوبرا سمارت سنس."
   },
   {
    "t": "h",
    "en": "The principle: heat flow and equilibrium",
    "ar": "المبدأ: انتقال الحرارة والاتزان"
   },
   {
    "t": "defs",
    "items": [
     ["Thermal energy transfer", "انتقال الطاقة الحرارية", "Heat moves from the hotter body to the colder one on its own.", "الحرارة بتمشي من الجسم الأسخن للأبرد لوحدها."],
     ["Thermal equilibrium", "الاتزان الحراري", "The state both bodies reach when they have one shared temperature and heat stops flowing.", "الحالة اللي الجسمين بيوصلوا لها لما تبقى درجة حرارتهم واحدة والحرارة تبطّل تمشي."],
     ["Calorimeter", "المسعر الحراري", "An insulated container that keeps the heat exchange inside it, so almost nothing is lost to the room.", "إناء معزول بيحفظ تبادل الحرارة جواه، فتقريبًا مفيش حرارة بتضيع للأوضة."],
     ["Mixture temperature", "درجة حرارة الخليط", "The final shared temperature of the metal and the water, written T mixture.", "درجة الحرارة النهائية المشتركة للمعدن والمية، وبتتكتب T mixture."]
    ]
   },
   {
    "t": "h",
    "en": "The heat balance equation",
    "ar": "معادلة اتزان الحرارة"
   },
   {
    "t": "text",
    "en": "Assuming no heat is lost to the room or to the calorimeter walls, the heat released by the hot metal equals the heat absorbed by the cold water: Q metal = Q water.",
    "ar": "بافتراض إن مفيش حرارة بتضيع للأوضة ولا لجسم المسعر، الحرارة اللي المعدن السخن بيطلّعها بتساوي الحرارة اللي المية الباردة بتاخدها: Q metal = Q water."
   },
   {
    "t": "steps",
    "items": [
     ["Each side is mass × specific heat × temperature change: m × c × ΔT.", "كل ناحية هي الكتلة × السعة الحرارية × التغير في الحرارة: m × c × ΔT."],
     ["Metal side: it cools, so its change is T metal minus T mixture.", "ناحية المعدن: هو بيبرد، فالتغير بتاعه T metal ناقص T mixture."],
     ["Water side: it warms, so its change is T mixture minus T water.", "ناحية المية: هي بتسخن، فالتغير بتاعها T mixture ناقص T water."],
     ["So: m metal × C metal × (T metal − T mixture) = m water × C water × (T mixture − T water).", "يعني: m metal × C metal × (T metal − T mixture) = m water × C water × (T mixture − T water)."]
    ]
   },
   {
    "t": "h",
    "en": "Solving for C metal",
    "ar": "حل المعادلة لإيجاد C metal"
   },
   {
    "t": "text",
    "en": "Rearranged, the specific heat of the metal is C metal = (m water × C water × (T mixture − T water)) ÷ (m metal × (T metal − T mixture)). Three temperatures and two masses are all you need.",
    "ar": "بعد الترتيب، السعة الحرارية للمعدن هي C metal = (m water × C water × (T mixture − T water)) ÷ (m metal × (T metal − T mixture)). تلات درجات حرارة وكتلتين وخلاص."
   },
   {
    "t": "h",
    "en": "The parameters",
    "ar": "المعطيات"
   },
   {
    "t": "defs",
    "items": [
     ["C water", "C water", "Specific heat capacity of water = 4.2 J per (g·°C).", "السعة الحرارية النوعية للمية = 4.2 جول لكل (جم·°C)."],
     ["m water", "m water", "Mass of water inside the calorimeter = 150 g.", "كتلة المية جوه المسعر = 150 جم."],
     ["m metal", "m metal", "Mass of each metal block = 60 g.", "كتلة كل قطعة معدن = 60 جم."],
     ["T water", "T water", "Initial temperature of the water in the calorimeter.", "درجة حرارة المية الأولية في المسعر."],
     ["T mixture", "T mixture", "The final peak mixture temperature at thermal equilibrium.", "أعلى درجة حرارة نهائية للخليط عند الاتزان الحراري."],
     ["T metal", "T metal", "Initial temperature of the heated metal = the boiling water temperature, about 100 °C.", "درجة حرارة المعدن الأولية = درجة حرارة المية المغلية، حوالي 100 °C."]
    ]
   },
   {
    "t": "h",
    "en": "Memory trick: give, take, fair",
    "ar": "حيلة للحفظ: بيدّي، بياخد، عدل"
   },
   {
    "t": "steps",
    "items": [
     ["GIVE: hot metal gives heat, and Q metal is what it gives.", "بيدّي: المعدن السخن بيدّي حرارة، وQ metal هي اللي بيدّيها."],
     ["TAKE: cold water takes heat, and Q water is what it takes.", "بياخد: المية الباردة بتاخد حرارة، وQ water هي اللي بتاخدها."],
     ["FAIR: give equals take, a fair swap, so Q metal = Q water.", "عدل: اللي اتدّى يساوي اللي اتاخد، تبادل عادل، فـ Q metal = Q water."]
    ]
   },
   {
    "t": "h",
    "en": "Worked solution 1: iron",
    "ar": "حل خطوة بخطوة 1: الحديد"
   },
   {
    "t": "steps",
    "items": [
     ["Iron block: T water = 20.0 °C, T mixture = 23.3 °C, T metal = 100 °C. Write the formula for C metal.", "قطعة حديد: T water = 20.0 °C و T mixture = 23.3 °C و T metal = 100 °C. اكتب قانون C metal."],
     ["Put in the numbers: water warmed by 3.3 degrees, the metal cooled by 76.7 degrees.", "عوّض بالأرقام: المية سخنت 3.3 درجة، والمعدن برد 76.7 درجة."],
     ["150 over 60 is 2.5, times 4.2 is 10.5.", "150 على 60 تساوي 2.5، وفي 4.2 تساوي 10.5."],
     ["10.5 times 3.3 divided by 76.7 gives about 0.45 J per (g·°C). That is iron.", "10.5 في 3.3 على 76.7 بيدّي حوالي 0.45 جول لكل (جم·°C). ده الحديد."]
    ]
   },
   {
    "t": "h",
    "en": "Worked solution 2: aluminum",
    "ar": "حل خطوة بخطوة 2: الألومنيوم"
   },
   {
    "t": "steps",
    "items": [
     ["Aluminum block: T water = 20.0 °C, T mixture = 26.3 °C, T metal = 100 °C.", "قطعة ألومنيوم: T water = 20.0 °C و T mixture = 26.3 °C و T metal = 100 °C."],
     ["Water warms by 6.3 degrees.", "المية سخنت 6.3 درجة."],
     ["The metal cools by 73.7 degrees, and the factor 10.5 is the same as before.", "المعدن برد 73.7 درجة، ومعامل 10.5 هو نفسه زي المرة اللي فاتت."],
     ["10.5 times 6.3 divided by 73.7 gives about 0.90 J per (g·°C). That is aluminum.", "10.5 في 6.3 على 73.7 بيدّي حوالي 0.90 جول لكل (جم·°C). ده الألومنيوم."]
    ]
   },
   {
    "t": "h",
    "en": "The equipment",
    "ar": "الأدوات"
   },
   {
    "t": "fig",
    "src": "s1-calorimeter.jpg",
    "cap": "The calorimeter: lid, sensor, thermometer and the insulated body that keeps the heat in.",
    "capAr": "المسعر: الغطا والمجس والترمومتر والجسم المعزول اللي بيحفظ الحرارة."
   },
   {
    "t": "fig",
    "src": "s1-burner.jpg",
    "cap": "The gas burner that keeps the water bath boiling.",
    "capAr": "موقد الغاز اللي بيخلّي حمام المية مغلي."
   },
   {
    "t": "fig",
    "src": "s1-cylinder.jpg",
    "cap": "The graduated cylinder measures the 150 ml of water.",
    "capAr": "المخبار المدرّج بيقيس الـ 150 مل مية."
   },
   {
    "t": "defs",
    "items": [
     ["Temperature sensor & software", "المجس والبرنامج", "Cobra SMARTsense temperature sensor connected by Bluetooth and paired with the measureApp software.", "مجس حرارة كوبرا سمارت سنس متوصل بلوتوث ومتظبط مع برنامج measureApp."],
     ["Calorimeter assembly", "تجميعة المسعر", "Two borosilicate glass beakers (250 ml inner, 400 ml outer), two felt sheets for insulation, a lid and an agitator rod.", "كوبايتين إزاز بوروسيليكات (250 مل جوه و400 مل بره)، ورقتي لباد للعزل، وغطا وقضيب تقليب."],
     ["Metal bodies set", "مجموعة الأجسام المعدنية", "Brass, iron and aluminum blocks, 60 g each.", "قطع نحاس أصفر وحديد وألومنيوم، 60 جم لكل واحدة."],
     ["Heating system", "نظام التسخين", "250 ml Erlenmeyer flask, boiling beads, butane burner with stand, wire gauze with ceramic centre and a universal clamp.", "دورق إرلنماير 250 مل، وخرز غليان، وموقد بوتاجاز بقاعدة، وشبكة سلك بمنتصف سيراميك، ومشبك عام."],
     ["Measuring tools", "أدوات القياس", "100 ml graduated cylinder, pipette with rubber bulb, and fishing line to hang the metal blocks.", "مخبار مدرّج 100 مل، وماصة ببصلة مطاط، وخيط صنارة لتعليق قطع المعدن."]
    ]
   },
   {
    "t": "h",
    "en": "The six steps",
    "ar": "الست خطوات"
   },
   {
    "t": "steps",
    "items": [
     ["Water bath setup: tie fishing line to each block, hang them in the flask with 250 ml water and boiling beads, keep them off the bottom and walls, and heat to boiling.", "تجهيز حمام المية: اربط خيط صنارة في كل قطعة، علّقهم في الدورق مع 250 مل مية وخرز غليان، خلّيهم مش لامسين القاع ولا الجوانب، وسخّن لحد الغليان."],
     ["Calorimeter preparation: assemble the two beakers with the felt insulation, measure 150 ml (150 g) of room-temperature water, pour it in the inner beaker and seal the lid.", "تجهيز المسعر: ركّب الكوبايتين مع لباد العزل، قيس 150 مل (150 جم) مية بحرارة الأوضة، صبّها في الكوباية الجوانية واقفل الغطا."],
     ["Baseline temperature: put the sensor in the water, run measureApp at 1 Hz, and record until T water stays constant for at least 100 seconds.", "قياس الحرارة الأساسية: حط المجس في المية، شغّل measureApp على 1 هرتز، وسجّل لحد ما T water تثبت 100 ثانية على الأقل."],
     ["Thermal transfer: quickly move one hot block from the boiling bath into the calorimeter and close the lid immediately.", "نقل الحرارة: انقل بسرعة قطعة سخنة من حمام الغليان للمسعر واقفل الغطا فورًا."],
     ["Equilibrium recording: stir gently with the agitator rod and watch the temperature until it peaks at T mixture, then save the graph.", "تسجيل الاتزان: حرّك بهدوء بقضيب التقليب وراقب الحرارة لحد ما توصل لأعلى قيمة T mixture، وبعدين احفظ الرسم."],
     ["Repetition: repeat the same steps for the other two metals.", "التكرار: كرّر نفس الخطوات مع المعدنين التانيين."]
    ]
   },
   {
    "t": "h",
    "en": "Expected results",
    "ar": "النتائج المتوقعة"
   },
   {
    "t": "cmp",
    "head": ["Aluminum", "Iron", "Brass"],
    "headAr": ["ألومنيوم", "حديد", "نحاس أصفر"],
    "rows": [
     ["Expected c: 0.89 - 0.90", "Expected c: 0.45 - 0.46", "Expected c: 0.38 - 0.39", "المتوقعة: 0.89 لـ 0.90", "المتوقعة: 0.45 لـ 0.46", "المتوقعة: 0.38 لـ 0.39"],
     ["Highest heat capacity", "Moderate heat capacity", "Lowest heat capacity", "أعلى سعة حرارية", "سعة حرارية متوسطة", "أقل سعة حرارية"],
     ["Largest temperature rise in the water", "Intermediate temperature rise", "Smallest temperature rise", "أكبر ارتفاع حرارة في المية", "ارتفاع متوسط", "أصغر ارتفاع حرارة"]
    ]
   },
   {
    "t": "text",
    "en": "The order is easy to flip: aluminum has the highest specific heat, so it is the one that pushes the water temperature up the most, and brass has the lowest.",
    "ar": "الترتيب سهل تخلط فيه: الألومنيوم أعلى سعة حرارية، فهو اللي بيرفع حرارة المية أكتر، والنحاس الأصفر أقلهم."
   }
  ],
  "mistakes": [
   ["Aluminum is not the smallest", "People expect aluminum to have the lowest specific heat. It has the highest of the three.", "الناس بتتوقع الألومنيوم أقلهم، وهو في الحقيقة أعلى التلاتة."],
   ["Give and take are the same heat", "Q metal = Q water, because there is no loss to the room.", "Q metal = Q water، لأن مفيش فقد للأوضة."],
   ["Which temperature change", "The metal cools (T metal − T mixture); the water warms (T mixture − T water).", "المعدن بيبرد (T metal − T mixture) والمية بتسخن (T mixture − T water)."],
   ["Reading the peak too early", "T mixture is the highest value the graph reaches, after the water is stirred.", "T mixture هي أعلى قيمة على الرسم، وبعد التقليب."],
   ["The blocks must not touch the flask", "They hang in the water by the fishing line, clear of the bottom and walls.", "القطع بتتعلق في المية بالخيط، بعيد عن القاع والجوانب."]
  ],
  "flash": [
   ["What does the experiment measure?", "The specific heat capacity of three metals", "التجربة بتقيس إيه؟", "السعة الحرارية النوعية لتلات معادن"],
   ["Which three metals?", "Aluminum, iron and brass", "أنهي تلات معادن؟", "ألومنيوم وحديد ونحاس أصفر"],
   ["C water?", "4.2 J per (g·°C)", "C water؟", "4.2 جول لكل (جم·°C)"],
   ["m water?", "150 g", "m water؟", "150 جم"],
   ["m metal?", "60 g", "m metal؟", "60 جم"],
   ["T metal?", "About 100 °C, the boiling water", "T metal؟", "حوالي 100 °C، مية مغلية"],
   ["Heat balance?", "Q metal = Q water", "اتزان الحرارة؟", "Q metal = Q water"],
   ["Expected c of iron?", "0.45 - 0.46 J per (g·°C)", "c المتوقعة للحديد؟", "0.45 لـ 0.46 جول لكل (جم·°C)"],
   ["Expected c of aluminum?", "0.89 - 0.90 J per (g·°C)", "c المتوقعة للألومنيوم؟", "0.89 لـ 0.90 جول لكل (جم·°C)"],
   ["Expected c of brass?", "0.38 - 0.39 J per (g·°C)", "c المتوقعة للنحاس الأصفر؟", "0.38 لـ 0.39 جول لكل (جم·°C)"],
   ["Which metal raises the water most?", "Aluminum, the highest specific heat", "أنهي معدن بيرفع حرارة المية أكتر؟", "الألومنيوم، أعلى سعة حرارية"]
  ],
  "quiz": [
   {
    "q": "What is the principle the experiment relies on?",
    "qAr": "التجربة مبنية على أنهي مبدأ؟",
    "opts": ["Heat transfer and thermal equilibrium", "Light reflection", "Electric resistance", "Pressure change"],
    "optAr": ["انتقال الحرارة والاتزان الحراري", "انعكاس الضوء", "المقاومة الكهربية", "تغير الضغط"],
    "a": 0,
    "ex": "Heat flows from the hot metal to the cold water until both reach one temperature.",
    "exAr": "الحرارة بتمشي من المعدن السخن للمية الباردة لحد ما الاتنين يوصلوا لدرجة واحدة."
   },
   {
    "q": "In the heat balance, the heat released by the metal equals...",
    "qAr": "في اتزان الحرارة، الحرارة اللي المعدن بيطلّعها بتساوي...",
    "opts": ["the heat absorbed by the water", "the mass of the metal", "the boiling point", "the volume of the calorimeter"],
    "optAr": ["الحرارة اللي المية بتاخدها", "كتلة المعدن", "درجة الغليان", "حجم المسعر"],
    "a": 0,
    "ex": "No heat is lost to the surroundings, so Q metal = Q water.",
    "exAr": "مفيش حرارة بتضيع للمحيط، فـ Q metal = Q water."
   },
   {
    "q": "Which temperature change belongs to the metal side?",
    "qAr": "أنهي تغير في الحرارة بيخص ناحية المعدن؟",
    "opts": ["T metal − T mixture", "T mixture − T water", "T water − T mixture", "T metal + T water"],
    "optAr": ["T metal − T mixture", "T mixture − T water", "T water − T mixture", "T metal + T water"],
    "a": 0,
    "ex": "The metal cools from its starting temperature down to the mixture temperature.",
    "exAr": "المعدن بيبرد من درجة حرارته الأولية لحد درجة حرارة الخليط."
   },
   {
    "q": "The specific heat capacity of water used here is...",
    "qAr": "السعة الحرارية النوعية للمية المستخدمة هنا هي...",
    "opts": ["4.2 J per (g·°C)", "0.45 J per (g·°C)", "1.0 J per (g·°C)", "9.8 J per (g·°C)"],
    "optAr": ["4.2 جول لكل (جم·°C)", "0.45 جول لكل (جم·°C)", "1.0 جول لكل (جم·°C)", "9.8 جول لكل (جم·°C)"],
    "a": 0,
    "ex": "C water = 4.2 J per (g·°C), and the mass inside the calorimeter is 150 g.",
    "exAr": "C water = 4.2 جول لكل (جم·°C)، والكتلة جوه المسعر 150 جم."
   },
   {
    "q": "The iron block gives about 0.45 J per (g·°C). What is the aluminum result?",
    "qAr": "الحديد بيدّي حوالي 0.45 جول لكل (جم·°C). نتيجة الألومنيوم قد إيه؟",
    "opts": ["About 0.90", "About 0.38", "About 0.45", "About 4.2"],
    "optAr": ["حوالي 0.90", "حوالي 0.38", "حوالي 0.45", "حوالي 4.2"],
    "a": 0,
    "ex": "Aluminum is about 0.90, the highest of the three.",
    "exAr": "الألومنيوم حوالي 0.90، وهو أعلى التلاتة."
   },
   {
    "q": "Why is the water stirred in step 5?",
    "qAr": "ليه بنحرّك المية في الخطوة 5؟",
    "opts": ["To spread the heat evenly through the water", "To heat the water faster", "To cool the metal", "To clean the beaker"],
    "optAr": ["عشان الحرارة تتوزع بالتساوي في المية", "عشان المية تسخن أسرع", "عشان المعدن يبرد", "عشان الكوباية تتنضف"],
    "a": 0,
    "ex": "Stirring gives one even temperature, so the peak T mixture is a true reading.",
    "exAr": "التقليب بيخلّي درجة الحرارة واحدة ومتساوية، فأعلى T mixture تبقى قراية حقيقية."
   },
   {
    "q": "How long must T water stay constant in step 3?",
    "qAr": "T water لازم تثبت قد إيه في الخطوة 3؟",
    "opts": ["At least 100 seconds", "10 seconds", "5 minutes exactly", "No time at all"],
    "optAr": ["100 ثانية على الأقل", "10 ثواني", "5 دقايق بالظبط", "مش مهم خالص"],
    "a": 0,
    "ex": "Recording until it is steady for at least 100 seconds fixes the baseline temperature.",
    "exAr": "التسجيل لحد ما تثبت 100 ثانية على الأقل هو اللي بيثبّت درجة الحرارة الأساسية."
   },
   {
    "q": "Which metal raises the water temperature the most?",
    "qAr": "أنهي معدن بيرفع حرارة المية أكتر؟",
    "opts": ["Aluminum", "Iron", "Brass", "All the same"],
    "optAr": ["الألومنيوم", "الحديد", "النحاس الأصفر", "كلهم زي بعض"],
    "a": 0,
    "ex": "Aluminum has the highest specific heat, so it gives the largest rise.",
    "exAr": "الألومنيوم أعلى سعة حرارية، فبيدّي أكبر ارتفاع."
   }
  ]
 },
"physics-s2": {
  "titleAr": "المكافئ الميكانيكي للحرارة",
  "detail": "Experiment 2: work turns into heat in a brass cylinder rubbed by a plastic band, and W over Q comes out 1",
  "blocks": [
   {
    "t": "lead",
    "en": "A weight pulls the tape, the crank turns the brass cylinder, the plastic band rubs it, and the cylinder warms up. Work goes in at the crank and heat comes out in the metal, and this experiment proves the two numbers are the same: the mechanical equivalent of heat, W over Q = 1.",
    "ar": "ثقل بيشد الشريط، والذراع بيلف أسطوانة نحاس، والشريط البلاستيك بيحتك فيها، فالأسطوانة بتسخن. الشغل بيدخل من الذراع والحرارة بتطلع في المعدن، والتجربة دي بتثبت إن الرقمين متساويين: المكافئ الميكانيكي للحرارة، W على Q = 1."
   },
   {
    "t": "h",
    "en": "The three objectives",
    "ar": "التلات أهداف"
   },
   {
    "t": "steps",
    "items": [
     ["Demonstrate and verify that mechanical work W generated by friction converts into thermal energy Q.", "نوضح ونتأكد إن الشغل الميكانيكي W الناتج من الاحتكاك بيتحول لطاقة حرارية Q."],
     ["Determine the mechanical equivalent of heat, the ratio W over Q.", "نحدد المكافئ الميكانيكي للحرارة، يعني نسبة W على Q."],
     ["Measure the specific heat capacity c of a solid body, such as a brass or aluminum cylinder, using thermal friction.", "نقيس السعة الحرارية النوعية c لجسم صلب، زي أسطوانة نحاس أو ألومنيوم، باستخدام الاحتكاك الحراري."]
    ]
   },
   {
    "t": "h",
    "en": "Theory: friction makes heat",
    "ar": "النظرية: الاحتكاك بيعمل حرارة"
   },
   {
    "t": "defs",
    "items": [
     ["Mechanical equivalent of heat", "المكافئ الميكانيكي للحرارة", "The ratio of the mechanical work done to the heat produced, W over Q. In SI units it equals 1.", "نسبة الشغل الميكانيكي المبذول للحرارة المتولدة، W على Q. وفي الوحدات الدولية بتساوي 1."],
     ["Friction", "الاحتكاك", "The rubbing between the rotating cylinder and the tensioned plastic band, which turns work into heat.", "الاحتكاك بين الأسطوانة اللي بتلف والشريط البلاستيك المشدود، وهو اللي بيحوّل الشغل لحرارة."],
     ["Thermal energy Q", "الطاقة الحرارية Q", "The heat the cylinder gains, measured in joules.", "الحرارة اللي الأسطوانة بتكسبها، وبتتقاس بالجول."]
    ]
   },
   {
    "t": "text",
    "en": "When a metal cylinder rotates against a tensioned plastic friction band, mechanical friction generates heat energy and raises the temperature of the cylinder from T1 to T2.",
    "ar": "لما الأسطوانة المعدنية بتلف ضد شريط بلاستيك مشدود، الاحتكاك الميكانيكي بيولّد طاقة حرارية ويرفع درجة حرارة الأسطوانة من T1 لـ T2."
   },
   {
    "t": "h",
    "en": "Work in, heat out",
    "ar": "شغل داخل، حرارة خارجة"
   },
   {
    "t": "fig",
    "src": "s2-energy.jpg",
    "cap": "Work enters at the crank, the cylinder turns it into heat, and both are measured in joules.",
    "capAr": "الشغل بيدخل من الذراع، والأسطوانة بتحوّله حرارة، والاتنين بيتقاسوا بالجول."
   },
   {
    "t": "h",
    "en": "Formula 1: the mechanical work",
    "ar": "قانون 1: الشغل الميكانيكي"
   },
   {
    "t": "text",
    "en": "Work = 2·π·r·n·(F2 − F1): the path of the band around the cylinder, times the number of turns, times the net force.",
    "ar": "الشغل = 2·π·r·n·(F2 − F1): مسار الشريط حوالين الأسطوانة، في عدد اللفات، في القوة الصافية."
   },
   {
    "t": "defs",
    "items": [
     ["r", "r", "Radius of the friction cylinder, in metres.", "نصف قطر أسطوانة الاحتكاك بالمتر."],
     ["n", "n", "Number of crank rotations.", "عدد لفات الذراع."],
     ["F2", "F2", "Load force from the hanging weight, in newtons.", "قوة الحمل من الثقل المعلّق بالنيوتن."],
     ["F1", "F1", "Opposing force read on the spring balance, in newtons.", "القوة المعاكسة اللي بيقراها الميزان الزنبركي بالنيوتن."]
    ]
   },
   {
    "t": "text",
    "en": "Why 2·π·r: in one turn the band slides once around the rim, a path of 2·π·r. Multiply that path by the number of turns and by the net force F2 − F1.",
    "ar": "ليه فيه 2·π·r: في اللفة الواحدة الشريط بيعدي مرة كاملة على محيط الأسطوانة، ومسافة المحيط دي 2·π·r. اضرب المسافة دي في عدد اللفات وفي القوة الصافية F2 − F1."
   },
   {
    "t": "h",
    "en": "Formula 2: the heat generated",
    "ar": "قانون 2: الحرارة المتولدة"
   },
   {
    "t": "text",
    "en": "Q = c·m·(T2 − T1): the specific heat of the material, times the mass of the cylinder, times the rise in temperature.",
    "ar": "Q = c·m·(T2 − T1): السعة الحرارية للمادة، في كتلة الأسطوانة، في ارتفاع درجة الحرارة."
   },
   {
    "t": "defs",
    "items": [
     ["m", "m", "Mass of the friction cylinder, in kilograms.", "كتلة أسطوانة الاحتكاك بالكيلوجرام."],
     ["c", "c", "Specific heat capacity of the cylinder material.", "السعة الحرارية النوعية لمادة الأسطوانة."],
     ["T1", "T1", "Initial temperature before the rotation starts.", "درجة الحرارة الأولية قبل بداية اللف."],
     ["T2", "T2", "Final temperature after n rotations.", "درجة الحرارة النهائية بعد n لفة."]
    ]
   },
   {
    "t": "h",
    "en": "The apparatus",
    "ar": "الجهاز"
   },
   {
    "t": "fig",
    "src": "s2-apparatus.jpg",
    "cap": "The brass cylinder on its axle, the plastic band, the crank, the 5 kg weight and the spring balance.",
    "capAr": "أسطوانة النحاس على محورها، والشريط البلاستيك، والذراع، وثقل 5 كجم، والميزان الزنبركي."
   },
   {
    "t": "defs",
    "items": [
     ["The apparatus", "الجهاز", "PHYWE 04440-00: a brass cylinder rotated by a crank, rubbed by a tensioned plastic band.", "جهاز فيفيه 04440-00: أسطوانة نحاس بيلفها ذراع، وبيحتك فيها شريط بلاستيك مشدود."],
     ["The load", "الحمل", "A 5000 g weight hangs on the tape and gives the force F2.", "ثقل 5000 جم معلّق في الشريط وبيّدي القوة F2."],
     ["The spring balance", "الميزان الزنبركي", "Reads the opposing force F1, so the net force on the band is F2 − F1.", "بيقرا القوة المعاكسة F1، فالقوة الصافية على الشريط تبقى F2 − F1."]
    ]
   },
   {
    "t": "h",
    "en": "The parameters of the run",
    "ar": "ثوابت التجربة"
   },
   {
    "t": "defs",
    "items": [
     ["Cylinder", "الأسطوانة", "Brass (CuZn), mass m = 0.64 kg, radius r = 0.0225 m.", "نحاس أصفر (CuZn)، الكتلة 0.64 كجم، نصف القطر 0.0225 م."],
     ["Specific heat", "السعة الحرارية", "c = 0.385 J per (g·K) = 385 J per (kg·K).", "c = 0.385 جول لكل (جم·كلفن) = 385 جول لكل (كجم·كلفن)."],
     ["Forces", "القوى", "F2 = 50 N and F1 = 3 N, so the net force is 47 N.", "F2 = 50 نيوتن و F1 = 3 نيوتن، فالقوة الصافية 47 نيوتن."],
     ["One turn", "اللفة الواحدة", "W = 2·π·0.0225·47, so every turn adds about 6.6 J.", "W = 2·π·0.0225·47، فكل لفة بتزوّد حوالي 6.6 جول."]
    ]
   },
   {
    "t": "h",
    "en": "The seven steps",
    "ar": "السبع خطوات"
   },
   {
    "t": "steps",
    "items": [
     ["Weigh the brass cylinder and record its mass m.", "زِن أسطوانة النحاس وسجّل كتلتها m."],
     ["Wrap the plastic band around the cylinder and hang the 5000 g weight on one end.", "لُف الشريط البلاستيك حوالين الأسطوانة وعلّق ثقل 5000 جم في طرف."],
     ["Attach the spring balance to the other end and read F1.", "وصّل الميزان الزنبركي في الطرف التاني واقرا F1."],
     ["Record the initial temperature T1 of the cylinder.", "سجّل درجة الحرارة الأولية T1 للأسطوانة."],
     ["Turn the crank steadily for n rotations, counting them.", "لُف الذراع بسرعة ثابتة لـ n لفة واعدّهم."],
     ["Stop and read the highest temperature T2 on the thermometer.", "قِف واقرا أعلى درجة حرارة T2 على الترمومتر."],
     ["Repeat for 50, 100, 150 and 200 rotations and fill the table.", "كرّر لـ 50 و100 و150 و200 لفة واملا الجدول."]
    ]
   },
   {
    "t": "h",
    "en": "The results table",
    "ar": "جدول النتائج"
   },
   {
    "t": "cmp",
    "head": ["Rotations n", "Temp rise (°C)", "Work W (J)", "Heat Q (J)"],
    "headAr": ["عدد اللفات", "ارتفاع الحرارة (°C)", "الشغل W (جول)", "الحرارة Q (جول)"],
    "rows": [
     ["50", "1.35", "332", "332", "50 لفة", "1.35 درجة ← 332 جول شغل و332 جول حرارة"],
     ["100", "2.70", "664", "664", "100 لفة", "2.70 درجة ← 664 جول شغل و664 جول حرارة"],
     ["150", "4.05", "997", "997", "150 لفة", "4.05 درجة ← 997 جول شغل و997 جول حرارة"],
     ["200", "5.39", "1329", "1329", "200 لفة", "5.39 درجة ← 1329 جول شغل و1329 جول حرارة"]
    ]
   },
   {
    "t": "text",
    "en": "Work and heat come out equal in every run, so W over Q = 1.00: the mechanical equivalent of heat is 1, exactly the theoretical value.",
    "ar": "الشغل والحرارة بيطلعوا متساويين في كل لفة، فـ W على Q = 1.00: المكافئ الميكانيكي للحرارة بيساوي 1، وهي بالظبط القيمة النظرية."
   },
   {
    "t": "text",
    "en": "Doubling the turns doubles the work, and the heat follows: T2 − T1 = W ÷ (c·m), and c·m = 385 × 0.64 = 246.4 J per °C.",
    "ar": "لو ضاعفنا اللفات الشغل بيتضاعف، والحرارة بتتبعه: T2 − T1 = W ÷ (c·m)، و c·m = 385 × 0.64 = 246.4 جول لكل درجة."
   }
  ],
  "mistakes": [
   ["Forgetting F1", "The net force is F2 − F1, not F2 alone: the spring balance pulls back.", "القوة الصافية هي F2 − F1 مش F2 لوحدها، لأن الميزان بيشد في الاتجاه التاني."],
   ["Using the diameter", "The path per turn is 2·π·r with the radius, not the diameter.", "مسار اللفة 2·π·r بنصف القطر مش بالقطر."],
   ["Mixing the units", "r in metres, m in kilograms, so W and Q both come out in joules.", "r بالمتر و m بالكيلوجرام، عشان W و Q يطلعوا بالجول."],
   ["Reading T2 too early", "T2 is the highest temperature, read after the last turn, before the cylinder cools.", "T2 هي أعلى درجة حرارة، تتقرا بعد آخر لفة وقبل ما الأسطوانة تبرد."],
   ["Expecting a ratio far from 1", "In SI units the theoretical ratio is exactly 1; a good run gives about 1.00.", "في الوحدات الدولية النسبة النظرية 1 بالظبط، والتجربة الكويسة بتدّي حوالي 1.00."]
  ],
  "flash": [
   ["What does the experiment prove?", "That mechanical work turns into heat, W over Q = 1", "التجربة بتثبت إيه؟", "إن الشغل الميكانيكي بيتحول حرارة، W على Q = 1"],
   ["Work formula?", "W = 2·π·r·n·(F2 − F1)", "قانون الشغل؟", "W = 2·π·r·n·(F2 − F1)"],
   ["Heat formula?", "Q = c·m·(T2 − T1)", "قانون الحرارة؟", "Q = c·m·(T2 − T1)"],
   ["What is n?", "The number of crank rotations", "إيه هو n؟", "عدد لفات الذراع"],
   ["What is F1?", "The opposing force on the spring balance", "إيه هو F1؟", "القوة المعاكسة على الميزان الزنبركي"],
   ["Cylinder material and mass?", "Brass, m = 0.64 kg", "مادة الأسطوانة وكتلتها؟", "نحاس أصفر، الكتلة 0.64 كجم"],
   ["Radius of the cylinder?", "r = 0.0225 m", "نصف قطر الأسطوانة؟", "r = 0.0225 م"],
   ["Specific heat of brass?", "385 J per (kg·K)", "السعة الحرارية للنحاس الأصفر؟", "385 جول لكل (كجم·كلفن)"],
   ["Net force?", "F2 − F1 = 50 − 3 = 47 N", "القوة الصافية؟", "F2 − F1 = 50 − 3 = 47 نيوتن"],
   ["Work for 200 turns?", "About 1329 J", "الشغل في 200 لفة؟", "حوالي 1329 جول"],
   ["The ratio W over Q?", "1.00, the theoretical value", "نسبة W على Q؟", "1.00، وهي القيمة النظرية"]
  ],
  "quiz": [
   {
    "q": "The mechanical equivalent of heat is the ratio of...",
    "qAr": "المكافئ الميكانيكي للحرارة هو نسبة...",
    "opts": ["work to heat, W over Q", "mass to volume", "force to area", "temperature to time"],
    "optAr": ["الشغل للحرارة، W على Q", "الكتلة للحجم", "القوة للمساحة", "الحرارة للزمن"],
    "a": 0,
    "ex": "It compares the mechanical work done with the heat produced.",
    "exAr": "بيقارن الشغل الميكانيكي المبذول بالحرارة المتولدة."
   },
   {
    "q": "In SI units the theoretical value of W over Q is...",
    "qAr": "في الوحدات الدولية القيمة النظرية لـ W على Q هي...",
    "opts": ["1", "4.2", "9.8", "0"],
    "optAr": ["1", "4.2", "9.8", "0"],
    "a": 0,
    "ex": "Because 1 J = 1 N·m, the two sides are in the same unit, so the ratio is exactly 1.",
    "exAr": "لأن 1 جول = 1 نيوتن·متر، الناحيتين بنفس الوحدة، فالنسبة 1 بالظبط."
   },
   {
    "q": "The net force on the band is...",
    "qAr": "القوة الصافية على الشريط هي...",
    "opts": ["F2 − F1", "F2 + F1", "F1 − F2", "F2 only"],
    "optAr": ["F2 − F1", "F2 + F1", "F1 − F2", "F2 لوحدها"],
    "a": 0,
    "ex": "The weight pulls with F2 and the spring balance opposes with F1, so the net is 47 N here.",
    "exAr": "الثقل بيشد بـ F2 والميزان بيعارض بـ F1، فالصافي هنا 47 نيوتن."
   },
   {
    "q": "For 100 rotations the work is about...",
    "qAr": "في 100 لفة الشغل تقريبًا...",
    "opts": ["664 J", "332 J", "1329 J", "47 J"],
    "optAr": ["664 جول", "332 جول", "1329 جول", "47 جول"],
    "a": 0,
    "ex": "Every turn adds about 6.6 J, so 100 turns give about 664 J.",
    "exAr": "كل لفة بتزوّد حوالي 6.6 جول، فـ 100 لفة بتدّي حوالي 664 جول."
   },
   {
    "q": "The temperature rise for 200 rotations is about...",
    "qAr": "ارتفاع الحرارة في 200 لفة تقريبًا...",
    "opts": ["5.39 °C", "1.35 °C", "2.70 °C", "10.8 °C"],
    "optAr": ["5.39 درجة", "1.35 درجة", "2.70 درجة", "10.8 درجة"],
    "a": 0,
    "ex": "T2 − T1 = W ÷ (c·m) with c·m = 246.4 J per °C.",
    "exAr": "T2 − T1 = W ÷ (c·m) و c·m = 246.4 جول لكل درجة."
   },
   {
    "q": "What does the plastic band do?",
    "qAr": "الشريط البلاستيك بيعمل إيه؟",
    "opts": ["It rubs the cylinder and generates heat", "It cools the cylinder", "It measures the temperature", "It holds the weight still"],
    "optAr": ["بيحتك بالأسطوانة وبيولّد حرارة", "بيبرّد الأسطوانة", "بيقس درجة الحرارة", "بيثبّت الثقل"],
    "a": 0,
    "ex": "The friction between the band and the rotating cylinder is what turns work into heat.",
    "exAr": "الاحتكاك بين الشريط والأسطوانة اللي بتلف هو اللي بيحوّل الشغل لحرارة."
   },
   {
    "q": "Which quantity is measured with the spring balance?",
    "qAr": "أنهي كمية بتتقاس بالميزان الزنبركي؟",
    "opts": ["F1", "F2", "T2", "m"],
    "optAr": ["F1", "F2", "T2", "m"],
    "a": 0,
    "ex": "The spring balance reads the opposing force F1; F2 comes from the hanging weight.",
    "exAr": "الميزان بيقرا القوة المعاكسة F1، و F2 جاية من الثقل المعلّق."
   },
   {
    "q": "If the number of rotations doubles, the work...",
    "qAr": "لو عدد اللفات اتضاعف، الشغل...",
    "opts": ["doubles too", "stays the same", "becomes half", "becomes zero"],
    "optAr": ["بيتضاعف برضه", "بيفضل زي ما هو", "يبقى نص", "يبقى صفر"],
    "a": 0,
    "ex": "W is proportional to n, so 50 to 100 turns takes 332 J to 664 J.",
    "exAr": "الشغل بيتناسب مع عدد اللفات، فمن 50 لـ 100 لفة الشغل بيروح من 332 لـ 664 جول."
   }
  ]
 },
"physics-q1": {
 "titleAr": "قطار الفيزياء — حل ورقة الأسئلة",
 "detail": "Physics Express: 25 solved MCQs on both sections and the spherometer, a formula bank, a numbers bank, and a 10-question quick exam",
 "blocks": [
  {
   "t": "lead",
   "en": "Physics Express: the whole answer sheet in one place. 25 solved MCQs across the two sections plus a spherometer sheet, then a 10-question quick exam. Each question shows the four options, the correct one in green, and the reason in English and Arabic.",
   "ar": "قطار الفيزياء: ورقة الأسئلة كلها في مكان واحد. 25 سؤال محلول على السكشنين + ورقة السبيروميتر، وفي الآخر امتحان سريع 10 أسئلة. كل سؤال بيعرض الاختيارات الأربعة، والصح بإطار أخضر، وسبب الحل بالإنجليزي والعربي."
  },
  {
   "t": "h",
   "en": "What matters most for the exam",
   "ar": "الأهم للامتحان"
  },
  {
   "t": "defs",
   "items": [
    [
     "★★★★★ Heat balance and solving for c",
     "اتزان الحرارة وحل c",
     "Section 1, Q2 and Q3: heat released = heat absorbed, then isolate c of the metal.",
     "السكشن 1، س2 و3: الحرارة المنطلقة = الممتصة، وبعدها تفضل c المعدن لوحدها."
    ],
    [
     "★★★★★ Work, heat and the ratio W/Q = 1",
     "الشغل والحرارة ونسبة W/Q = 1",
     "Section 2, Q11 to Q13: W = 2πr·n·(F2 − F1), Q = c·m·(T2 − T1), ratio 1.00.",
     "السكشن 2، س11 لحد 13: الشغل والحرارة والنسبة 1.00."
    ],
    [
     "★★★★ Spherometer law R = a²/2h + h/2",
     "قانون السبيروميتر R = a²/2h + h/2",
     "Part 3, Q19: the sagitta h gives the radius of curvature.",
     "الجزء 3، س19: السهم h بيدي نصف قطر التقوس."
    ],
    [
     "★★★ The c values",
     "قيم c",
     "Aluminium 0.90 > iron 0.45 > brass 0.385, and water 4.2 J/(g·°C).",
     "ألومنيوم 0.90 > حديد 0.45 > نحاس 0.385، والمية 4.2."
    ],
    [
     "★★ Least count of the spherometer",
     "أقل قراية للسبيروميتر",
     "1 mm ÷ 100 divisions = 0.01 mm.",
     "1 مم ÷ 100 قسمة = 0.01 مم."
    ]
   ]
  },
  {
   "t": "h",
   "en": "Carriage 1: Section 1, specific heat of metals",
   "ar": "العربة 1: السكشن 1، السعة الحرارية للمعادن"
  },
  {
   "t": "text",
   "en": "Nine questions on thermal equilibrium, the balance equation, solving for c, the definition and unit of specific heat, and the order aluminium then iron then brass.",
   "ar": "تسع أسئلة عن الاتزان الحراري، ومعادلة الاتزان، وحل c، وتعريف السعة الحرارية ووحدتها، والترتيب ألومنيوم ثم حديد ثم نحاس."
  },
  {
   "t": "qa",
   "n": 1,
   "q": "When a hot metal body is immersed in cold water inside an insulated calorimeter, what is the fundamental theoretical condition for thermal equilibrium?",
   "qAr": "لما جسم معدن سخن يتغطس في مية باردة جوه مسعر معزول، إيه الشرط النظري الأساسي للاتزان الحراري؟",
   "opts": [
    [
     "A",
     "Both materials reach a common final mixture temperature (T_mixture) where Heat Released = Heat Absorbed",
     "الاتنين يوصلوا لدرجة حرارة نهائية واحدة (حرارة الخليط) والحرارة المنطلقة = الحرارة الممتصة"
    ],
    [
     "B",
     "Heat released equals the mechanical work done on the container",
     "الحرارة المنطلقة تساوي الشغل الميكانيكي المبذول على الوعاء"
    ],
    [
     "C",
     "Water temperature drops until it reaches freezing point",
     "حرارة المية تنزل لحد ما توصل نقطة التجمد"
    ],
    [
     "D",
     "Thermal energy is completely converted into chemical potential energy",
     "الطاقة الحرارية تتحول بالكامل لطاقة كيميائية كامنة"
    ]
   ],
   "a": "A",
   "ex": "Heat flows from the hotter metal to the colder water until both share one mixture temperature, and heat released = heat absorbed.",
   "exAr": "الحرارة بتمشي من المعدن الأسخن للمية الأبرد لحد حرارة خليط واحدة، واللي المعدن بيدّيه = اللي المية بتاخده."
  },
  {
   "t": "qa",
   "n": 2,
   "q": "Assuming zero heat loss to the environment or calorimeter body, which mathematical expression represents thermal equilibrium?",
   "qAr": "بافتراض مفيش حرارة بتضيع للمحيط ولا لجسم المسعر، أنهي تعبير رياضي يمثل الاتزان الحراري؟",
   "opts": [
    [
     "A",
     "m_metal × c_metal × (T_metal − T_mixture) = m_water × c_water × (T_mixture − T_water)",
     "حرارة المعدن = حرارة المية: كتلة × c × فرق الحرارة في كل ناحية"
    ],
    [
     "B",
     "m_metal × c_metal × T_metal = m_water × c_water × T_water",
     "كتلة المعدن × c × حرارته = كتلة المية × c × حرارتها"
    ],
    [
     "C",
     "c_metal × (T_metal − T_water) = c_water × (T_mixture − T_metal)",
     "c المعدن × (حرارة المعدن − حرارة المية) = c المية × (حرارة الخليط − حرارة المعدن)"
    ],
    [
     "D",
     "m_metal × m_water = c_metal × c_water × T_mixture",
     "كتلة المعدن × كتلة المية = c المعدن × c المية × حرارة الخليط"
    ]
   ],
   "a": "A",
   "ex": "Metal side is m·c·(T_metal − T_mix) and water side is m·c·(T_mix − T_water): give equals take.",
   "exAr": "ناحية المعدن: كتلة × c × (حرارة المعدن − حرارة الخليط)، وناحية المية: كتلة × c × (حرارة الخليط − حرارة المية)."
  },
  {
   "t": "qa",
   "n": 3,
   "q": "Which derived formula correctly calculates the specific heat capacity of the metal (c_metal)?",
   "qAr": "أنهي قانون مشتق بيحسب السعة الحرارية النوعية للمعدن (c_metal) صح؟",
   "opts": [
    [
     "A",
     "c_metal = c_water × (m_water / m_metal) × [(T_mixture − T_water) / (T_metal − T_mixture)]",
     "c المعدن = c المية × (كتلة المية ÷ كتلة المعدن) × (ارتفاع حرارة المية ÷ انخفاض حرارة المعدن)"
    ],
    [
     "B",
     "c_metal = c_water × (m_metal / m_water) × [(T_metal − T_water) / T_mixture]",
     "c المعدن = c المية × (كتلة المعدن ÷ كتلة المية) × (حرارة المعدن − حرارة المية) ÷ حرارة الخليط"
    ],
    [
     "C",
     "c_metal = (m_water / m_metal) × (T_mixture / T_water)",
     "c المعدن = (كتلة المية ÷ كتلة المعدن) × (حرارة الخليط ÷ حرارة المية)"
    ],
    [
     "D",
     "c_metal = c_water × (T_metal − T_water) / (T_mixture − T_water)",
     "c المعدن = c المية × (حرارة المعدن − حرارة المية) ÷ (حرارة الخليط − حرارة المية)"
    ]
   ],
   "a": "A",
   "ex": "Divide the heat balance by m_metal × (T_metal − T_mix): the metal's own c is alone on the left.",
   "exAr": "اقسم معادلة الاتزان على كتلة المعدن × انخفاض حرارته، تفضل c المعدن لوحدها في ناحية."
  },
  {
   "t": "qa",
   "n": 4,
   "q": "How is specific heat capacity defined, and what is its standard unit?",
   "qAr": "إزاي بتتعرف السعة الحرارية النوعية، وإيه وحدتها القياسية؟",
   "opts": [
    [
     "A",
     "Heat energy required to raise the temperature of 1 unit mass of a substance by 1 °C, measured in J/(g·°C) or J/(kg·K)",
     "الحرارة اللازمة لرفع حرارة وحدة كتلة من المادة درجة واحدة، وتقاس بـ J/(g·°C) أو J/(kg·K)"
    ],
    [
     "B",
     "Temperature at which a solid melts, measured in Kelvin (K)",
     "درجة الحرارة اللي ينصهر عندها الجسم الصلب، وتقاس بالكلفن"
    ],
    [
     "C",
     "Mechanical work produced by thermal expansion, measured in Newtons (N)",
     "الشغل الميكانيكي الناتج عن التمدد الحراري، ويقاس بالنيوتن"
    ],
    [
     "D",
     "Rate of thermal conduction per unit area, measured in Watts (W)",
     "معدل التوصيل الحراري لكل وحدة مساحة، ويقاس بالوات"
    ]
   ],
   "a": "A",
   "ex": "Heat needed to change 1 g by 1 °C: that is the deck's flashcard, in J/(g·°C) or J/(kg·K).",
   "exAr": "الحرارة اللازمة لتغيير حرارة 1 جم درجة واحدة، ووحدتها J/(g·°C) أو J/(kg·K)."
  },
  {
   "t": "qa",
   "n": 5,
   "q": "What is the standard theoretical specific heat capacity of liquid water (c_water)?",
   "qAr": "إيه القيمة النظرية القياسية للسعة الحرارية النوعية للمية (c_water)؟",
   "opts": [
    [
     "A",
     "4.2 J/(g·°C)",
     "4.2 جول لكل (جم·°C)"
    ],
    [
     "B",
     "1.0 J/(g·°C)",
     "1.0 جول لكل (جم·°C)"
    ],
    [
     "C",
     "0.385 J/(g·°C)",
     "0.385 جول لكل (جم·°C)"
    ],
    [
     "D",
     "9.81 J/(g·°C)",
     "9.81 جول لكل (جم·°C)"
    ]
   ],
   "a": "A",
   "ex": "c_water = 4.2 J/(g·°C) = 4184 J/(kg·K); 0.385 is brass and 9.81 is g.",
   "exAr": "السعة الحرارية للمية = 4.2 جول/(جم·°C) يعني 4184 جول/(كجم·كلفن). و0.385 دي بتاعة النحاس و9.81 دي عجلة الجاذبية."
  },
  {
   "t": "qa",
   "n": 6,
   "q": "When equal masses of Aluminum, Iron, and Brass are heated to the same high temperature, which metal has the highest theoretical specific heat capacity?",
   "qAr": "لما كتل متساوية من الألومنيوم والحديد والنحاس الأصفر تتسخن لنفس الحرارة العالية، أنهي معدن ليه أعلى سعة حرارية نوعية؟",
   "opts": [
    [
     "A",
     "Aluminum (Al)",
     "الألومنيوم"
    ],
    [
     "B",
     "Iron (Fe)",
     "الحديد"
    ],
    [
     "C",
     "Brass (Cu-Zn)",
     "النحاس الأصفر"
    ],
    [
     "D",
     "All three metals have identical specific heat capacities",
     "التلاتة ليهم نفس السعة الحرارية بالظبط"
    ]
   ],
   "a": "A",
   "ex": "Aluminum 0.89–0.90 is the highest, iron 0.45–0.46 in the middle, brass 0.38–0.39 the lowest.",
   "exAr": "الألومنيوم 0.89–0.90 الأعلى، الحديد 0.45–0.46 في النص، والنحاس الأصفر 0.38–0.39 الأقل."
  },
  {
   "t": "qa",
   "n": 7,
   "q": "What is the theoretical relationship between a metal's specific heat capacity and the resulting temperature rise in water (T_mixture − T_water)?",
   "qAr": "إيه العلاقة النظرية بين السعة الحرارية للمعدن وارتفاع حرارة المية الناتج (حرارة الخليط − حرارة المية)؟",
   "opts": [
    [
     "A",
     "Directly proportional; higher heat capacity metal stores more energy and causes a larger water temperature rise",
     "طردية؛ المعدن اللي سعته الحرارية أعلى بيشيل طاقة أكتر فبيرفع حرارة المية أكتر"
    ],
    [
     "B",
     "Inversely proportional; higher heat capacity metal causes a smaller temperature rise",
     "عكسية؛ المعدن اللي سعته الحرارية أعلى بيسبب ارتفاع أقل في حرارة المية"
    ],
    [
     "C",
     "No relationship exists between specific heat capacity and water temperature rise",
     "مفيش أي علاقة بين السعة الحرارية وارتفاع حرارة المية"
    ],
    [
     "D",
     "Temperature rise depends strictly on the color of the metal block",
     "الارتفاع بيعتمد على لون القطعة المعدن بس"
    ]
   ],
   "a": "A",
   "ex": "Higher c gives more heat out for the same temperature fall, so the water rises more: aluminum gives the biggest rise, brass the smallest.",
   "exAr": "المعدن اللي سعته الحرارية أعلى بيطلّع حرارة أكتر لنفس انخفاض الحرارة، فالمية ترتفع أكتر: الألومنيوم أكبر ارتفاع والنحاس الأصفر أقل ارتفاع."
  },
  {
   "t": "qa",
   "n": 8,
   "q": "What is the correct descending order of the three metals by theoretical specific heat capacity?",
   "qAr": "إيه الترتيب التنازلي الصح للتلات معادن حسب السعة الحرارية النوعية النظرية؟",
   "opts": [
    [
     "A",
     "Aluminum (0.90) > Iron (0.45) > Brass (0.38)",
     "ألومنيوم (0.90) ثم حديد (0.45) ثم نحاس أصفر (0.38)"
    ],
    [
     "B",
     "Brass > Iron > Aluminum",
     "نحاس أصفر ثم حديد ثم ألومنيوم"
    ],
    [
     "C",
     "Iron > Aluminum > Brass",
     "حديد ثم ألومنيوم ثم نحاس أصفر"
    ],
    [
     "D",
     "Aluminum > Brass > Iron",
     "ألومنيوم ثم نحاس أصفر ثم حديد"
    ]
   ],
   "a": "A",
   "ex": "0.90 aluminum, 0.45 iron, 0.38 brass: the same order as the biggest to smallest water rise.",
   "exAr": "0.90 ألومنيوم، 0.45 حديد، 0.38 نحاس أصفر: نفس ترتيب ارتفاع حرارة المية من الأكبر للأصغر."
  },
  {
   "t": "qa",
   "n": 9,
   "q": "If water mass (m_water) inside the calorimeter is doubled while keeping metal mass and initial temperatures constant, the water temperature rise (T_mixture − T_water) will:",
   "qAr": "لو ضاعفنا كتلة المية في المسعر مع تثبيت كتلة المعدن ودرجات الحرارة الأولية، ارتفاع حرارة المية هيبقى:",
   "opts": [
    [
     "A",
     "Decrease to approximately half its original value",
     "يقل لحوالي نص قيمته الأصلية"
    ],
    [
     "B",
     "Double in magnitude",
     "يتضاعف"
    ],
    [
     "C",
     "Remain unchanged",
     "يفضل زي ما هو"
    ],
    [
     "D",
     "Increase by a factor of four",
     "يزيد أربع مرات"
    ]
   ],
   "a": "A",
   "ex": "The same heat now warms twice the water, so the rise halves (heat absorbed = m_water × c_water × rise).",
   "exAr": "نفس الحرارة بتسخّن ضعف كمية المية، فالارتفاع يبقى النص، لأن الممتص = كتلة المية × c × الارتفاع."
  },
  {
   "t": "h",
   "en": "Carriage 2: Section 2, mechanical equivalent of heat",
   "ar": "العربة 2: السكشن 2، المكافئ الميكانيكي للحرارة"
  },
  {
   "t": "text",
   "en": "Eight questions on the experiment: the friction cylinder, the work formula with its symbols, the heat formula, the units, and why the ratio comes out 1.",
   "ar": "تمانية أسئلة عن التجربة: أسطوانة الاحتكاك، وقانون الشغل ورموزه، وقانون الحرارة، والوحدات، وليه النسبة بتطلع 1."
  },
  {
   "t": "qa",
   "n": 10,
   "q": "What fundamental physical principle underlies the mechanical equivalent of heat experiment?",
   "qAr": "إيه المبدأ الفيزيائي الأساسي اللي قايمة عليه تجربة المكافئ الميكانيكي للحرارة؟",
   "opts": [
    [
     "A",
     "Complete conversion of mechanical work (W) done against friction into thermal energy (Q)",
     "التحول الكامل للشغل الميكانيكي (W) المبذول ضد الاحتكاك لطاقة حرارية (Q)"
    ],
    [
     "B",
     "Direct conversion of thermal energy into electrical energy",
     "تحول مباشر للطاقة الحرارية لكهربية"
    ],
    [
     "C",
     "Generation of mechanical work from thermal contraction",
     "إنتاج شغل ميكانيكي من الانكماش الحراري"
    ],
    [
     "D",
     "Conversion of gravitational potential energy into light energy",
     "تحول طاقة الوضع الجاذبية لطاقة ضوئية"
    ]
   ],
   "a": "A",
   "ex": "Friction between the band and the rotating cylinder turns the work at the crank into heat: work in = heat out.",
   "exAr": "الاحتكاك بين الشريط والأسطوانة اللي بتلف بيحوّل الشغل اللي دخل بالذراع لحرارة: الشغل الداخل = الحرارة الخارجة."
  },
  {
   "t": "qa",
   "n": 11,
   "q": "Which mathematical equation defines mechanical work (W) done during rotating cylinder friction?",
   "qAr": "أنهي معادلة بتعرّف الشغل الميكانيكي (W) في احتكاك الأسطوانة اللي بتلف؟",
   "opts": [
    [
     "A",
     "W = 2 · π · r · n · (F2 − F1)",
     "الشغل = 2 باي × نصف القطر × عدد اللفات × فرق القوتين"
    ],
    [
     "B",
     "W = m · g · h · n",
     "الشغل = الكتلة × الجاذبية × الارتفاع × اللفات"
    ],
    [
     "C",
     "W = ½ · m · v²",
     "الشغل = نص الكتلة × مربع السرعة"
    ],
    [
     "D",
     "W = 2 · π · r · (F2 + F1) / n",
     "الشغل = 2 باي × نصف القطر × مجموع القوتين ÷ اللفات"
    ]
   ],
   "a": "A",
   "ex": "One turn sweeps the rim path 2πr; multiply by n turns and by the net force F2 − F1.",
   "exAr": "اللفة الواحدة بتقطع محيط الأسطوانة 2πr، اضربها في عدد اللفات وفي القوة الصافية F2 − F1."
  },
  {
   "t": "qa",
   "n": 12,
   "q": "How is the thermal energy generated (Q) in the friction cylinder calculated?",
   "qAr": "إزاي بتتحسب الطاقة الحرارية المتولدة (Q) في أسطوانة الاحتكاك؟",
   "opts": [
    [
     "A",
     "Q = c · m · (T2 − T1)",
     "الحرارة = c × الكتلة × (الحرارة النهائية − الحرارة الأولية)"
    ],
    [
     "B",
     "Q = m · g · (T2 − T1)",
     "الحرارة = الكتلة × الجاذبية × فرق الحرارة"
    ],
    [
     "C",
     "Q = W × r × n",
     "الحرارة = الشغل × نصف القطر × اللفات"
    ],
    [
     "D",
     "Q = c · r · (F2 − F1)",
     "الحرارة = c × نصف القطر × فرق القوتين"
    ]
   ],
   "a": "A",
   "ex": "Heat = c · m · (T2 − T1), with m in kg and c in J/(kg·K); brass uses 385.",
   "exAr": "الحرارة = c × m × (T2 − T1)، والكتلة بالكجم وc بالجول/(كجم·كلفن)، وللنحاس 385."
  },
  {
   "t": "qa",
   "n": 13,
   "q": "In SI units where both work and heat are measured in Joules (1 J = 1 N·m), what is the theoretical mechanical equivalent of heat ratio (W/Q)?",
   "qAr": "في الوحدات الدولية اللي الشغل والحرارة الاتنين بيتقاسوا فيها بالجول (1 جول = 1 نيوتن·متر)، النسبة النظرية (W/Q) تساوي كام؟",
   "opts": [
    [
     "A",
     "Exactly 1.00",
     "1.00 بالظبط"
    ],
    [
     "B",
     "4.184",
     "4.184"
    ],
    [
     "C",
     "0.24",
     "0.24"
    ],
    [
     "D",
     "9.81",
     "9.81"
    ]
   ],
   "a": "A",
   "ex": "Both sides are joules, so the ratio is exactly 1.00; the deck's four runs all gave 1.00.",
   "exAr": "الناحيتين بالجول، فالنسبة = 1.00 بالظبط، ولفات العرض الأربعة طلعت 1.00 كلها."
  },
  {
   "t": "qa",
   "n": 14,
   "q": "In the work formula W = 2·π·r·n·(F2 − F1), what does the term (F2 − F1) represent?",
   "qAr": "في قانون الشغل W = 2·π·r·n·(F2 − F1)، الحد (F2 − F1) بيمثل إيه؟",
   "opts": [
    [
     "A",
     "Net tangential friction force acting on the rotating cylinder",
     "قوة الاحتكاك المماسية الصافية المؤثرة على الأسطوانة اللي بتلف"
    ],
    [
     "B",
     "Total normal force on the axis",
     "القوة العمودية الكلية على المحور"
    ],
    [
     "C",
     "Gravitational force of the hanging weight alone",
     "قوة الثقل المعلّق لوحده"
    ],
    [
     "D",
     "Change in tension due to thermal expansion",
     "تغيّر الشد بسبب التمدد الحراري"
    ]
   ],
   "a": "A",
   "ex": "F2 is the 50 N hanging weight and F1 the 3 N balance reading; the difference, 47 N, is the pull that actually rubs.",
   "exAr": "الثقل المعلّق قوته 50 نيوتن وقراية الميزان 3 نيوتن، والفرق 47 نيوتن هو اللي بيحتك فعلاً."
  },
  {
   "t": "qa",
   "n": 15,
   "q": "What is the theoretical specific heat capacity of the standard brass friction cylinder (CuZn)?",
   "qAr": "إيه السعة الحرارية النوعية النظرية لأسطوانة الاحتكاك النحاس الأصفر القياسية (CuZn)؟",
   "opts": [
    [
     "A",
     "0.385 J/(g·K) or 385 J/(kg·K)",
     "0.385 جول لكل (جم·كلفن) أو 385 جول لكل (كجم·كلفن)"
    ],
    [
     "B",
     "0.890 J/(g·K) or 890 J/(kg·K)",
     "0.890 جول لكل (جم·كلفن) أو 890 جول لكل (كجم·كلفن)"
    ],
    [
     "C",
     "4.184 J/(g·K) or 4184 J/(kg·K)",
     "4.184 جول لكل (جم·كلفن) أو 4184 جول لكل (كجم·كلفن)"
    ],
    [
     "D",
     "1.000 J/(g·K) or 1000 J/(kg·K)",
     "1.000 جول لكل (جم·كلفن) أو 1000 جول لكل (كجم·كلفن)"
    ]
   ],
   "a": "A",
   "ex": "Brass = 385 J/(kg·K) = 0.385 J/(g·K); 0.890 is aluminum and 4184 is water.",
   "exAr": "النحاس 385 جول/(كجم·كلفن) يعني 0.385 جول/(جم·كلفن). و0.890 دي ألومنيوم و4184 دي مية."
  },
  {
   "t": "qa",
   "n": 16,
   "q": "Theoretically, how do work (W) and temperature rise (ΔT) change if crank rotations (n) are doubled under constant friction load?",
   "qAr": "نظريًا، الشغل (W) وارتفاع الحرارة (ΔT) بيتغيروا إزاي لو ضاعفنا عدد اللفات (n) بنفس حمل الاحتكاك؟",
   "opts": [
    [
     "A",
     "Both work done and temperature rise double proportionally",
     "الشغل وارتفاع الحرارة الاتنين يتضاعفوا"
    ],
    [
     "B",
     "Work increases 4-fold while temperature rise decreases",
     "الشغل يزيد أربع أضعاف وارتفاع الحرارة يقل"
    ],
    [
     "C",
     "Work remains constant and heat doubles",
     "الشغل يفضل ثابت والحرارة تتضاعف"
    ],
    [
     "D",
     "Both work and heat are reduced by half",
     "الشغل والحرارة الاتنين يقلوا للنص"
    ]
   ],
   "a": "A",
   "ex": "W = 2πrn(F2−F1) doubles with n, and ΔT = W ÷ (c·m), so it doubles too: 50 → 100 turns gave 332 → 664 J.",
   "exAr": "الشغل بيتضاعف مع اللفات، والحرارة = الشغل ÷ (c × الكتلة) فبتتضاعف كمان: من 50 لـ 100 لفة طلع 332 ثم 664 جول."
  },
  {
   "t": "qa",
   "n": 17,
   "q": "Which SI unit measures mechanical work (W) when radius r is in meters and force F is in Newtons?",
   "qAr": "أنهي وحدة دولية بتقيس الشغل الميكانيكي (W) لما نصف القطر بالمتر والقوة بالنيوتن؟",
   "opts": [
    [
     "A",
     "Joule (J = N·m)",
     "الجول (1 جول = نيوتن·متر)"
    ],
    [
     "B",
     "Calorie",
     "الكالوري"
    ],
    [
     "C",
     "Watt",
     "الوات"
    ],
    [
     "D",
     "Pascal",
     "الباسكال"
    ]
   ],
   "a": "A",
   "ex": "Work in SI is the joule, J = N·m; heat in this experiment is measured in the same joule.",
   "exAr": "الشغل في الوحدات الدولية بالجول، و1 جول = نيوتن·متر، والحرارة في التجربة بتتقاس بنفس الجول."
  },
  {
   "t": "h",
   "en": "Carriage 3: the spherometer sheet (extra)",
   "ar": "العربة 3: ورقة السبيروميتر (إضافي)"
  },
  {
   "t": "text",
   "en": "Eight questions on the spherometer: what it measures, the sagitta h, the least count, and the radius law R = a²/2h + h/2.",
   "ar": "تمانية أسئلة عن السبيروميتر: بيقيس إيه، والسهم h، وأقل قراية، وقانون نصف القطر R = a²/2h + h/2."
  },
  {
   "t": "qa",
   "n": 18,
   "q": "What is the primary physical and geometric purpose of using a spherometer?",
   "qAr": "إيه الهدف الفيزيائي والهندسي الأساسي من استخدام السبيروميتر؟",
   "opts": [
    [
     "A",
     "Measure small vertical heights (sagitta h) to calculate the radius of curvature (R) of spherical surfaces",
     "قياس ارتفاعات رأسية صغيرة (السهم h) لحساب نصف قطر التقوس (R) للأسطح الكرية"
    ],
    [
     "B",
     "Measure optical focal length directly without calculation",
     "قياس البعد البؤري مباشرة بدون حساب"
    ],
    [
     "C",
     "Measure the refractive index of glass",
     "قياس معامل انكسار الزجاج"
    ],
    [
     "D",
     "Determine the angular velocity of light waves",
     "تحديد السرعة الزاوية لموجات الضوء"
    ]
   ],
   "a": "A",
   "ex": "The spherometer reads the small sagitta h, then R comes out of the geometry of the three legs.",
   "exAr": "السبيروميتر بيقيس السهم الصغير h، وبعدين R بيطلع من هندسة الرجلين التلاتة."
  },
  {
   "t": "qa",
   "n": 19,
   "q": "Which geometric formula relates radius of curvature (R), leg spacing distance (a), and sagitta (h)?",
   "qAr": "أنهي قانون هندسي بيربط نصف قطر التقوس (R) والمسافة (a) والسهم (h)؟",
   "opts": [
    [
     "A",
     "R = (a² / 2h) + (h / 2)",
     "R = (a² ÷ 2h) + (h ÷ 2)"
    ],
    [
     "B",
     "R = (a / 2h) + h²",
     "R = (a ÷ 2h) + h²"
    ],
    [
     "C",
     "R = (2a² / h) − (h / 2)",
     "R = (2a² ÷ h) − (h ÷ 2)"
    ],
    [
     "D",
     "R = a² · h / 2",
     "R = a² × h ÷ 2"
    ]
   ],
   "a": "A",
   "ex": "From a·a = h(2R − h) you get R = a²/(2h) + h/2, where a is the centre-to-leg distance.",
   "exAr": "من a × a = h (2R − h) بيطلع R = a²/(2h) + h/2، وa هي المسافة من المركز للرجل."
  },
  {
   "t": "qa",
   "n": 20,
   "q": "In the formula R = (a² / 2h) + (h / 2), what does parameter (a) represent geometrically?",
   "qAr": "في قانون R = (a² ÷ 2h) + (h ÷ 2)، المعامل (a) بيمثل إيه هندسيًا؟",
   "opts": [
    [
     "A",
     "Horizontal distance from the central probe to each of the three outer tripod feet",
     "المسافة الأفقية من المسمار المركزي لكل رجل من الرجلين التلاتة الخارجية"
    ],
    [
     "B",
     "Overall lens diameter measured with a ruler",
     "قطر العدسة الكلي بالمسطرة"
    ],
    [
     "C",
     "Edge thickness of the glass lens",
     "سُمك حرف العدسة الزجاج"
    ],
    [
     "D",
     "Radius of the dial gauge face",
     "نصف قطر وش المؤشر"
    ]
   ],
   "a": "A",
   "ex": "a is the base-circle radius, centre to one leg; the leg-to-leg side is a different length (l = a·√3).",
   "exAr": "الرمز a هو نصف قطر دايرة الرجلين: من المسمار المركزي لرجل واحدة، والمسافة بين رجلين حاجة تانية."
  },
  {
   "t": "qa",
   "n": 21,
   "q": "What does parameter (h) represent for convex and concave surfaces, respectively?",
   "qAr": "المعامل (h) بيمثل إيه في السطح المحدب والمقعر على الترتيب؟",
   "opts": [
    [
     "A",
     "Convex sagitta height above the feet plane for convex, and depression depth below the feet plane for concave",
     "للمحدب: ارتفاع السهم فوق مستوى الرجلين، وللمقعر: عمق الانخفاض تحت مستوى الرجلين"
    ],
    [
     "B",
     "Focal length of the convex lens and of the concave lens",
     "البعد البؤري للعدسة المحدبة والمقعرة"
    ],
    [
     "C",
     "Center glass thickness only for both lenses",
     "سُمك الزجاج في النص للاتنين"
    ],
    [
     "D",
     "Height of the spherometer frame above the ground",
     "ارتفاع إطار السبيروميتر عن الأرض"
    ]
   ],
   "a": "A",
   "ex": "h is the sagitta: a rise above the feet plane on a convex surface, a dip below it on a concave one.",
   "exAr": "الرمز h هو السهم: ارتفاع فوق مستوى الرجلين في السطح المحدب، وانخفاض تحته في المقعر."
  },
  {
   "t": "qa",
   "n": 22,
   "q": "Geometrically, where is the apex of a convex spherical lens located relative to the plane of the three tripod feet?",
   "qAr": "هندسيًا، قمة العدسة الكرية المحدبة فين بالنسبة لمستوى الرجلين التلاتة؟",
   "opts": [
    [
     "A",
     "Above the plane of the three outer feet (rises upward)",
     "فوق مستوى الرجلين التلاتة (طالعة لفوق)"
    ],
    [
     "B",
     "Below the plane of the three outer feet (dips downward)",
     "تحت مستوى الرجلين التلاتة (غاطسة لتحت)"
    ],
    [
     "C",
     "Exactly coplanar with the three feet",
     "في نفس مستوى الرجلين بالظبط"
    ],
    [
     "D",
     "Horizontally shifted to the side",
     "متزحلقة أفقيًا لجنب"
    ]
   ],
   "a": "A",
   "ex": "On a convex surface the middle of the lens rises above the feet plane, so the central screw goes up.",
   "exAr": "في السطح المحدب نص العدسة بيطلع فوق مستوى الرجلين، فالمسمار المركزي بيطلع لفوق."
  },
  {
   "t": "qa",
   "n": 23,
   "q": "Geometrically, where is the center of a concave spherical lens located relative to the plane of the three tripod feet?",
   "qAr": "هندسيًا، مركز العدسة الكرية المقعرة فين بالنسبة لمستوى الرجلين التلاتة؟",
   "opts": [
    [
     "A",
     "Below the plane of the three outer feet (dips downward)",
     "تحت مستوى الرجلين التلاتة (غاطس لتحت)"
    ],
    [
     "B",
     "Above the plane of the three outer feet",
     "فوق مستوى الرجلين التلاتة"
    ],
    [
     "C",
     "Exactly coplanar with the three feet",
     "في نفس مستوى الرجلين بالظبط"
    ],
    [
     "D",
     "Shifted toward one tripod leg",
     "متزحلق ناحية رجل واحدة"
    ]
   ],
   "a": "A",
   "ex": "On a concave surface the middle dips below the feet plane; the screw goes down and h is read as a depth.",
   "exAr": "في السطح المقعر النص بيغوص تحت مستوى الرجلين، فالمسمار بينزل وh بتتقري كعمق."
  },
  {
   "t": "qa",
   "n": 24,
   "q": "If one full revolution of the dial gauge pointer equals 1 mm and the circular scale has 100 divisions, what is the theoretical reading resolution?",
   "qAr": "لو اللفة الكاملة للمؤشر بتساوي 1 مم والقرص مقسوم 100 قسمة، أقل قراية نظرية كام؟",
   "opts": [
    [
     "A",
     "0.01 mm",
     "0.01 مم"
    ],
    [
     "B",
     "0.1 mm",
     "0.1 مم"
    ],
    [
     "C",
     "0.001 mm",
     "0.001 مم"
    ],
    [
     "D",
     "1.0 mm",
     "1.0 مم"
    ]
   ],
   "a": "A",
   "ex": "Least count = pitch ÷ number of divisions = 1 mm ÷ 100 = 0.01 mm.",
   "exAr": "أقل قراية = خطوة السلك ÷ عدد الأقسام = 1 مم ÷ 100 = 0.01 مم."
  },
  {
   "t": "qa",
   "n": 25,
   "q": "For a fixed leg distance (a), how does increasing surface curvature (larger height or depth h) affect the curvature radius (R)?",
   "qAr": "لو المسافة بين الرجلين (a) ثابتة، زيادة تقوس السطح (h أكبر) بتأثر على نصف قطر التقوس (R) إزاي؟",
   "opts": [
    [
     "A",
     "Curvature radius R decreases (steeper curve belongs to a smaller sphere)",
     "نصف قطر التقوس R يقل (الانحناء الأشد بيبقى لدايرة أصغر)"
    ],
    [
     "B",
     "Curvature radius R increases to infinity",
     "R يزيد لمالانهاية"
    ],
    [
     "C",
     "Curvature radius remains unchanged",
     "R يفضل ثابت"
    ],
    [
     "D",
     "Curvature radius becomes negative",
     "R يبقى سالب"
    ]
   ],
   "a": "A",
   "ex": "R = a²/(2h) + h/2: with a fixed, a bigger h makes the first term smaller, so R gets smaller.",
   "exAr": "من قانون R = a²/(2h) + h/2: لو a ثابتة، زيادة h بتصغّر الحد الأول، فـ R يقل."
  },
  {
   "t": "h",
   "en": "Formula bank",
   "ar": "بنك القوانين"
  },
  {
   "t": "cmp",
   "head": [
    "Formula",
    "When to use it"
   ],
   "headAr": [
    "القانون",
    "امتى تستخدمه"
   ],
   "rows": [
    [
     "m·c·(T_metal − T_mix) = m·c·(T_mix − T_water)",
     "Heat balance in the calorimeter",
     "اتزان الحرارة في المسعر",
     "حرارة المعدن = حرارة المية"
    ],
    [
     "c_metal = c_water × (m_water / m_metal) × [(T_mix − T_water) / (T_metal − T_mix)]",
     "Solve for the metal",
     "حل المعادلة للمعدن",
     "c المعدن لوحدها في ناحية"
    ],
    [
     "W = 2·π·r·n·(F2 − F1)",
     "Mechanical work of the crank",
     "الشغل الميكانيكي للذراع",
     "الشغل الداخل"
    ],
    [
     "Q = c·m·(T2 − T1)",
     "Heat gained by the cylinder",
     "حرارة الأسطوانة",
     "الحرارة الخارجة"
    ],
    [
     "W / Q = 1.00",
     "The ratio in SI units",
     "النسبة في الوحدات الدولية",
     "المكافئ الميكانيكي"
    ],
    [
     "R = (a² / 2h) + (h / 2)",
     "Radius of curvature",
     "نصف قطر التقوس",
     "قانون السبيروميتر"
    ],
    [
     "1 mm ÷ 100 = 0.01 mm",
     "Least count",
     "أقل قراية",
     "دقة الجهاز"
    ]
   ]
  },
  {
   "t": "h",
   "en": "The numbers that repeat",
   "ar": "الأرقام اللي بتتكرر"
  },
  {
   "t": "defs",
   "items": [
    [
     "Water",
     "المية",
     "c = 4.2 J/(g·°C) = 4184 J/(kg·K), mass 150 g.",
     "c = 4.2 جول/(جم·°C) = 4184 جول/(كجم·كلفن)، والكتلة 150 جم."
    ],
    [
     "Metals",
     "المعادن",
     "Aluminium 0.89–0.90, iron 0.45–0.46, brass 0.38–0.39 J/(g·°C), each 60 g.",
     "ألومنيوم 0.89–0.90، حديد 0.45–0.46، نحاس أصفر 0.38–0.39، وكل واحد 60 جم."
    ],
    [
     "Section 2 rig",
     "جهاز السكشن 2",
     "m = 0.64 kg, r = 0.0225 m, c = 385 J/(kg·K), F2 = 50 N, F1 = 3 N, net 47 N.",
     "الكتلة 0.64 كجم، نصف القطر 0.0225 م، c = 385، F2 = 50، F1 = 3، والصافي 47."
    ],
    [
     "Spherometer",
     "السبيروميتر",
     "1 mm per revolution ÷ 100 divisions = 0.01 mm; a is the centre-to-leg distance.",
     "1 مم للفة ÷ 100 قسمة = 0.01 مم، و a من المركز لرجل واحدة."
    ]
   ]
  },
  {
   "t": "h",
   "en": "Definitions bank",
   "ar": "بنك التعريفات"
  },
  {
   "t": "defs",
   "items": [
    [
     "Specific heat capacity",
     "السعة الحرارية النوعية",
     "Heat needed to change the temperature of 1 g of a substance by 1 °C.",
     "الحرارة اللازمة لتغيير حرارة 1 جم من المادة درجة واحدة."
    ],
    [
     "Thermal equilibrium",
     "الاتزان الحراري",
     "Hot metal and cold water reach one shared temperature inside an insulated calorimeter.",
     "المعدن السخن والمية الباردة يوصلوا لدرجة حرارة واحدة مشتركة جوه مسعر معزول."
    ],
    [
     "Mechanical equivalent of heat",
     "المكافئ الميكانيكي للحرارة",
     "The ratio W/Q; in SI units it equals exactly 1.",
     "نسبة الشغل للحرارة، وفي الوحدات الدولية بتساوي 1 بالظبط."
    ],
    [
     "Sagitta",
     "السهم",
     "The small rise or dip of the surface above the plane of the three feet.",
     "الارتفاع أو الانخفاض الصغير للسطح عن مستوى الرجلين التلاتة."
    ]
   ]
  },
  {
   "t": "warn",
   "en": "In the sheet as received, the correct option is A in all 25 questions. If your copy shuffles the options, read the text, not the letter.",
   "ar": "في الورقة اللي وصلت، الاختيار الصح في الـ25 سؤال كلهم A. لو نسختك ترتيبها مختلف، اقرا نص الاختيار مش الحرف."
  }
 ],
 "mistakes": [
  [
   "All answers are A in this sheet",
   "Do not answer by letter; the option text is what you learn.",
   "متجاوبش بالحرف، النص هو اللي بتتعلمه."
  ],
  [
   "Using the diameter in the work formula",
   "W = 2·π·r·n·(F2 − F1) takes the radius, not the diameter.",
   "قانون الشغل بياخد نصف القطر مش القطر."
  ],
  [
   "Forgetting F1",
   "The net force is F2 − F1 = 47 N, not 50 N.",
   "القوة الصافية 47 نيوتن مش 50."
  ],
  [
   "Mixing the c units",
   "0.385 J/(g·K) is the same as 385 J/(kg·K); pick one before you divide.",
   "0.385 جول/(جم·كلفن) زي 385 جول/(كجم·كلفن)، اختار واحدة قبل القسمة."
  ],
  [
   "Least count",
   "1 mm ÷ 100 divisions = 0.01 mm, not 0.1 mm.",
   "1 مم ÷ 100 = 0.01 مم، مش 0.1."
  ]
 ],
 "flash": [
  [
   "What does specific heat capacity mean?",
   "The heat needed to raise 1 g of a material by 1 °C, in J/(g·°C).",
   "إيه معنى السعة الحرارية النوعية؟",
   "الحرارة اللازمة لرفع 1 جم من المادة درجة واحدة."
  ],
  [
   "What is the mechanical equivalent of heat?",
   "The ratio W/Q; in SI units it comes out exactly 1.00.",
   "إيه المكافئ الميكانيكي للحرارة؟",
   "نسبة W/Q، وفي الوحدات الدولية بتطلع 1.00 بالظبط."
  ],
  [
   "What does the spherometer measure?",
   "The sagitta h, which gives the radius of curvature R = a²/(2h) + h/2.",
   "السبيروميتر بيقيس إيه؟",
   "السهم h، ومنه بيطلع نصف قطر التقوس."
  ],
  [
   "c of water?",
   "4.2 J/(g·°C) = 4184 J/(kg·K).",
   "c للمية؟",
   "4.2 جول/(جم·°C)."
  ],
  [
   "Least count of the spherometer?",
   "1 mm ÷ 100 divisions = 0.01 mm.",
   "أقل قراية للسبيروميتر؟",
   "1 مم ÷ 100 قسمة = 0.01 مم."
  ]
 ],
 "quiz": [
  {
   "q": "What is c of water in J/(g·°C)?",
   "qAr": "كام c للمية بالجول/(جم·°C)؟",
   "opts": [
    "1.0",
    "0.385",
    "4.2",
    "0.45"
   ],
   "optAr": [
    "1.0",
    "0.385",
    "4.2",
    "0.45"
   ],
   "a": 2,
   "ex": "c_water = 4.2 J/(g·°C) = 4184 J/(kg·K).",
   "exAr": "c للمية = 4.2 جول/(جم·°C) يعني 4184 جول/(كجم·كلفن)."
  },
  {
   "q": "Which metal has the lowest specific heat capacity?",
   "qAr": "أنهي معدن أقل سعة حرارية نوعية؟",
   "opts": [
    "Iron",
    "Aluminum",
    "All equal",
    "Brass"
   ],
   "optAr": [
    "الحديد",
    "الألومنيوم",
    "كلهم متساويين",
    "النحاس الأصفر"
   ],
   "a": 3,
   "ex": "Brass 0.38–0.39 is the lowest, so it gives the smallest rise in the water.",
   "exAr": "النحاس الأصفر 0.38–0.39 هو الأقل، فبيدي أصغر ارتفاع في المية."
  },
  {
   "q": "Why do we subtract F1 from F2 in the work formula?",
   "qAr": "ليه بنطرح F1 من F2 في قانون الشغل؟",
   "opts": [
    "F1 is the mass of the cylinder",
    "F1 is the opposing pull of the spring balance, so F2 − F1 is the net friction force",
    "F1 is the number of turns",
    "F1 is the initial temperature"
   ],
   "optAr": [
    "F1 هي كتلة الأسطوانة",
    "F1 هي القوة المعاكسة من الميزان الزنبركي، فـ F2 − F1 هي قوة الاحتكاك الصافية",
    "F1 هي عدد اللفات",
    "F1 هي درجة الحرارة الأولية"
   ],
   "a": 1,
   "ex": "The band pulls with 50 N and the balance holds back 3 N, so 47 N is what actually rubs.",
   "exAr": "الشريط بيشد 50 نيوتن والميزان بيعاكس 3 نيوتن، فاللي بيحتك فعلاً 47 نيوتن."
  },
  {
   "q": "In SI units, the ratio W/Q equals…",
   "qAr": "في الوحدات الدولية النسبة W/Q بتساوي…",
   "opts": [
    "It depends on n",
    "0.24",
    "Exactly 1",
    "4.2"
   ],
   "optAr": [
    "بتعتمد على عدد اللفات",
    "0.24",
    "1 بالظبط",
    "4.2"
   ],
   "a": 2,
   "ex": "Both work and heat are joules, so W/Q = 1.00; that is the whole point of the experiment.",
   "exAr": "الشغل والحرارة الاتنين بالجول، فالنسبة = 1.00، وده هدف التجربة كلها."
  },
  {
   "q": "What is the mass of the brass cylinder in Section 2?",
   "qAr": "كتلة أسطوانة النحاس في السكشن 2 كام؟",
   "opts": [
    "0.15 kg",
    "0.64 kg",
    "0.39 kg",
    "5 kg"
   ],
   "optAr": [
    "0.15 كجم",
    "0.64 كجم",
    "0.39 كجم",
    "5 كجم"
   ],
   "a": 1,
   "ex": "Brass cylinder m = 0.64 kg; 0.39 kg is the optional aluminum cylinder.",
   "exAr": "أسطوانة النحاس 0.64 كجم، و0.39 كجم دي أسطوانة الألومنيوم الاختيارية."
  },
  {
   "q": "The radius of the brass cylinder in metres is…",
   "qAr": "نصف قطر أسطوانة النحاس بالمتر هو…",
   "opts": [
    "0.225 m",
    "0.64 m",
    "0.0225 m",
    "2.25 m"
   ],
   "optAr": [
    "0.225 م",
    "0.64 م",
    "0.0225 م",
    "2.25 م"
   ],
   "a": 2,
   "ex": "r = 2.25 cm = 0.0225 m; the formula needs metres.",
   "exAr": "نصف القطر 2.25 سم يعني 0.0225 متر، والقانون محتاج المتر."
  },
  {
   "q": "With the leg distance a fixed, a bigger sagitta h means…",
   "qAr": "لو المسافة a ثابتة، سهم h أكبر معناه…",
   "opts": [
    "A bigger radius R",
    "R becomes zero",
    "R stays the same",
    "A smaller radius of curvature R"
   ],
   "optAr": [
    "R أكبر",
    "R يبقى صفر",
    "R يفضل زي ما هو",
    "نصف قطر تقوس R أصغر"
   ],
   "a": 3,
   "ex": "R = a²/(2h) + h/2: a steeper curve belongs to a smaller sphere.",
   "exAr": "من قانون R = a²/(2h) + h/2: الانحناء الأشد بيبقى لدايرة أصغر."
  },
  {
   "q": "Spherometer: 1 mm per revolution, 100 divisions. The least count is…",
   "qAr": "سبيروميتر: 1 مم للفة و100 قسمة. أقل قراية كام؟",
   "opts": [
    "0.001 mm",
    "0.01 mm",
    "1 mm",
    "0.1 mm"
   ],
   "optAr": [
    "0.001 مم",
    "0.01 مم",
    "1 مم",
    "0.1 مم"
   ],
   "a": 1,
   "ex": "Least count = pitch ÷ divisions = 1 ÷ 100 = 0.01 mm.",
   "exAr": "أقل قراية = الخطوة ÷ الأقسام = 1 ÷ 100 = 0.01 مم."
  },
  {
   "q": "In Section 1, the water and each metal block have masses of…",
   "qAr": "في السكشن 1، كتلة المية وكتلة كل قطعة معدن هي…",
   "opts": [
    "Water 60 g, metal 150 g",
    "Both 100 g",
    "Water 150 g, metal 60 g",
    "Water 250 g, metal 60 g"
   ],
   "optAr": [
    "المية 60 جم والمعدن 150 جم",
    "الاتنين 100 جم",
    "المية 150 جم والمعدن 60 جم",
    "المية 250 جم والمعدن 60 جم"
   ],
   "a": 2,
   "ex": "150 g of water in the calorimeter, 60 g for each metal block, and c_water = 4.2.",
   "exAr": "150 جم مية في المسعر و60 جم لكل قطعة معدن، وc للمية 4.2."
  },
  {
   "q": "Doubling the turns n at a steady load does what to W and ΔT?",
   "qAr": "مضاعفة اللفات بنفس الحمل بتعمل إيه في الشغل وارتفاع الحرارة؟",
   "opts": [
    "W doubles, ΔT halves",
    "Both stay the same",
    "W stays the same, ΔT doubles",
    "Both double"
   ],
   "optAr": [
    "الشغل يتضاعف والحرارة تقل للنص",
    "الاتنين يفضلوا زي ما هم",
    "الشغل ثابت والحرارة تتضاعف",
    "الاتنين يتضاعفوا"
   ],
   "a": 3,
   "ex": "W = 2πrn(F2−F1) doubles with n, and ΔT = W ÷ (c·m) doubles with it.",
   "exAr": "الشغل بيتضاعف مع اللفات، والحرارة = الشغل ÷ (c × الكتلة) فبتتضاعف معاه."
  }
 ]
},
"physics-q2": {
 "titleAr": "شيت 4 — الدوائر والمقاومة المكافئة",
 "detail": "Circuit Sheet 4: 15 solved problems on equivalent resistance, inductance and capacitance, with the circuit drawings, numbered steps and an answer key",
 "blocks": [
  {
   "t": "lead",
   "en": "Sheet 4, all 15 problems with their numbers unchanged: bridges, switches, ladders, coils and capacitors. Every problem shows the circuit drawing, the given values, numbered solution steps, then the right option in green with the reason.",
   "ar": "شيت 4، كل الـ15 مسألة بأرقامها زي ما هي: قنطرة، مفتاح، سلم، ملفات ومكثفات. كل مسألة بتعرض رسمة الدائرة، والقيم المعطاة، وخطوات الحل مرقّمة، وبعدها الاختيار الصح بإطار أخضر وسبب الحل."
  },
  {
   "t": "h",
   "en": "Five moves that solve the whole sheet",
   "ar": "خمس حركات بيحلوا الشيت كله"
  },
  {
   "t": "steps",
   "items": [
    [
     "Series adds: R = R1 + R2",
     "التوالي بيجمع: المقاومات بتتجمع"
    ],
    [
     "Parallel adds inverses: 1/R = 1/R1 + 1/R2, and two in parallel = a·b ÷ (a + b)",
     "التوازي بيقلب: مقلوب المكافئة = مجموع المقلوبات، واتنين توازي = حاصل الضرب ÷ المجموع"
    ],
    [
     "Bridge balance test: if R1/R3 = R2/R4 the middle resistor carries no current, so drop it",
     "اختبار القنطرة: لو النسبة متساوية المقاومة الوسطى مابيمرهاش تيار فتشيلها"
    ],
    [
     "Ladder: fold from the far shunts back towards A and B",
     "السلم: ابدأ من الفروع البعيدة واطوِي لحد A و B"
    ],
    [
     "Ideal wire wins: a zero-resistance wire shorts whatever sits beside it",
     "السلك المثالي بيكسب: سلك مقاومته صفر بيعمل قصر على اللي جنبه"
    ]
   ]
  },
  {
   "t": "h",
   "en": "What adds and what inverts",
   "ar": "اللي بيجمع واللي بيقلب"
  },
  {
   "t": "cmp",
   "head": [
    "Element",
    "Series / parallel"
   ],
   "headAr": [
    "العنصر",
    "التوالي / التوازي"
   ],
   "rows": [
    [
     "Resistors R",
     "series: R = R1 + R2 · parallel: 1/R = 1/R1 + 1/R2",
     "المقاومات",
     "توالي: بتتجمع · توازي: بتتقلب"
    ],
    [
     "Inductors L",
     "series: L = L1 + L2 · parallel: 1/L = 1/L1 + 1/L2",
     "الملفات",
     "زي المقاومات بالظبط"
    ],
    [
     "Capacitors C",
     "parallel: C = C1 + C2 · series: 1/C = 1/C1 + 1/C2",
     "المكثفات",
     "العكس: التوازي بيجمع والتوالي بيقلب"
    ],
    [
     "Two in parallel",
     "x = a·b ÷ (a + b), the product over the sum",
     "اتنين توازي",
     "حاصل الضرب ÷ المجموع"
    ],
    [
     "Balanced bridge",
     "R1/R3 = R2/R4, so the middle element is dropped",
     "قنطرة متزنة",
     "نشيل العنصر اللي في النص"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Problems 1 to 6: resistors",
   "ar": "المسائل 1 لـ6: المقاومات"
  },
  {
   "t": "text",
   "en": "Bridges, a switch, three parallel branches, a ladder, an ideal wire and a symmetric bridge. Fold the parallel part first, then add what is in series.",
   "ar": "قنطرة، ومفتاح، وتلات فروع متوازية، وسلم، وسلك مثالي، وقنطرة متماثلة. اطوي الجزء المتوازي الأول وبعدين اجمع المتوالي."
  },
  {
   "t": "qa",
   "n": 1,
   "q": "Five resistors form a bridge between terminals A and B, and one central resistor joins the upper and lower nodes. Find the equivalent resistance Req between A and B.",
   "qAr": "خمس مقاومات متوصلة على شكل قنطرة بين الطرفين A و B، ومقاومة في النص بتوصل النقطة العلوية بالنقطة السفلية. احسب المقاومة المكافئة بين A و B.",
   "opts": [
    [
     "A",
     "4.0 Ω",
     "4.0 أوم"
    ],
    [
     "B",
     "6.0 Ω",
     "6.0 أوم"
    ],
    [
     "C",
     "9.0 Ω",
     "9.0 أوم"
    ],
    [
     "D",
     "12.0 Ω",
     "12.0 أوم"
    ]
   ],
   "a": "B",
   "ex": "A balanced bridge lets you delete the middle resistor: the two sides then reduce to one parallel pair.",
   "exAr": "القنطرة المتزنة بتخليك تشيل المقاومة اللي في النص، وبعدها الجانبين بيبقوا توازي بسيط.",
   "given": "R1 = 12 Ω · R2 = 6 Ω · R5 = 10 Ω · R3 = 6 Ω · R4 = 3 Ω",
   "img": "q2c-p1.jpg",
   "steps": [
    [
     "Balance test: R1 / R3 = 12 / 6 = 2 and R2 / R4 = 6 / 3 = 2.",
     "اختبار الاتزان: 12 ÷ 6 = 2 وكمان 6 ÷ 3 = 2، يبقى القنطرة متزنة."
    ],
    [
     "Balanced bridge means no current in R5 = 10 Ω, so drop it.",
     "القنطرة المتزنة معناها مفيش تيار في R5 = 10 أوم، فبنشيلها."
    ],
    [
     "Top 12 + 6 = 18 parallel bottom 6 + 3 = 9, so 18 × 9 / 27 = 6 Ω.",
     "العلوي 12 + 6 = 18 والتحتاني 6 + 3 = 9، والتوازي 18 × 9 ÷ 27 = 6 أوم."
    ]
   ],
   "ansText": "B — 6.0 Ω"
  },
  {
   "t": "qa",
   "n": 2,
   "q": "The circuit has an ideal switch K in a parallel branch. Find Req between A and B when K is open and when K is closed.",
   "qAr": "الدائرة فيها مفتاح K مثالي في فرع موازي. احسب المقاومة المكافئة بين A و B والمفتاح مفتوح، وكمان لما يكون مقفول.",
   "opts": [
    [
     "A",
     "Open 13 Ω | Closed 11 Ω",
     "مفتوح 13 | مقفول 11"
    ],
    [
     "B",
     "Open 10 Ω | Closed 8 Ω",
     "مفتوح 10 | مقفول 8"
    ],
    [
     "C",
     "Open 15 Ω | Closed 12 Ω",
     "مفتوح 15 | مقفول 12"
    ],
    [
     "D",
     "Open 12 Ω | Closed 9 Ω",
     "مفتوح 12 | مقفول 9"
    ]
   ],
   "a": "A",
   "ex": "The switch only decides whether the lower branch conducts; everything else stays the same.",
   "exAr": "المفتاح بيحدد بس إذا كان الفرع السفلي بيوصل ولا لأ، والباقي زي ما هو.",
   "given": "R1 = 4 Ω · R2 = 6 Ω · R3 = 12 Ω · R4 = 3 Ω",
   "img": "q2c-p2.jpg",
   "steps": [
    [
     "K open: the 12 Ω branch is dead, so 4 + 6 + 3 = 13 Ω.",
     "والمفتاح مفتوح: فرع الـ12 أوم مقطوع، يبقى 4 + 6 + 3 = 13 أوم."
    ],
    [
     "K closed: 6 Ω parallel 12 Ω = 6 × 12 / 18 = 4 Ω.",
     "والمفتاح مقفول: 6 مع 12 توازي = 6 × 12 ÷ 18 = 4 أوم."
    ],
    [
     "Add the series parts: 4 + 4 + 3 = 11 Ω.",
     "نجمع الأجزاء المتوالية: 4 + 4 + 3 = 11 أوم."
    ]
   ],
   "ansText": "A — Open 13 Ω | Closed 11 Ω"
  },
  {
   "t": "qa",
   "n": 3,
   "q": "Three parallel branches sit between an input lead resistor and an output exit resistor. Find the total equivalent resistance between A and B.",
   "qAr": "تلات فروع متوازية بين مقاومة دخل ومقاومة خرج. احسب المقاومة المكافئة الكلية بين A و B.",
   "opts": [
    [
     "A",
     "10.0 Ω",
     "10.0 أوم"
    ],
    [
     "B",
     "12.0 Ω",
     "12.0 أوم"
    ],
    [
     "C",
     "14.0 Ω",
     "14.0 أوم"
    ],
    [
     "D",
     "18.0 Ω",
     "18.0 أوم"
    ]
   ],
   "a": "C",
   "ex": "Parallel first, then add what is in series: the order keeps the arithmetic clean.",
   "exAr": "التوازي الأول وبعدين نجمع المتوالي: الترتيب ده بيخلي الحساب بسيط.",
   "given": "R_in = 2 Ω · R1 = 15 Ω · R2 = 10 Ω · R3 = 30 Ω · R_out = 7 Ω",
   "img": "q2c-p3.jpg",
   "steps": [
    [
     "The three branches: 1/15 + 1/10 + 1/30 = 6/30, so 5 Ω.",
     "التلات فروع: 1/15 + 1/10 + 1/30 = 6/30، يبقى 5 أوم."
    ],
    [
     "That block sits in series with R_in and R_out.",
     "البلوك ده متوالي مع مقاومة الدخل ومقاومة الخرج."
    ],
    [
     "2 + 5 + 7 = 14 Ω.",
     "2 + 5 + 7 = 14 أوم."
    ]
   ],
   "ansText": "C — 14.0 Ω"
  },
  {
   "t": "qa",
   "n": 4,
   "q": "A two-stage ladder network has series top rails and parallel shunt cross-arms. Find the equivalent resistance Req between A and B.",
   "qAr": "شبكة سلم من مرحلتين: مقاومات متوالية في الخط العلوي وفروع متوازية نازلة. احسب المقاومة المكافئة بين A و B.",
   "opts": [
    [
     "A",
     "12.0 Ω",
     "12.0 أوم"
    ],
    [
     "B",
     "15.0 Ω",
     "15.0 أوم"
    ],
    [
     "C",
     "18.0 Ω",
     "18.0 أوم"
    ],
    [
     "D",
     "24.0 Ω",
     "24.0 أوم"
    ]
   ],
   "a": "C",
   "ex": "In a ladder you fold from the shunts inward: shunts add, then go parallel with the rail above them.",
   "exAr": "في السلم بتبدأ من الفروع النازلة: بتجمعهم وبعدين تحسبهم توازي مع الخط اللي فوقهم.",
   "given": "R1 = 8 Ω · R2 = 12 Ω · R5 = 4 Ω · R3 = 6 Ω · R4 = 6 Ω",
   "img": "q2c-p4.jpg",
   "steps": [
    [
     "The two shunts hang on one bottom rail: R3 + R4 = 6 + 6 = 12 Ω.",
     "الفرعين النازلين على نفس الخط السفلي: 6 + 6 = 12 أوم."
    ],
    [
     "That 12 Ω is parallel with R2 = 12 Ω, so 6 Ω.",
     "الـ12 أوم دي متوازية مع R2 = 12 أوم، يبقى 6 أوم."
    ],
    [
     "Series: 8 + 6 + 4 = 18 Ω.",
     "متوالي: 8 + 6 + 4 = 18 أوم."
    ]
   ],
   "ansText": "C — 18.0 Ω"
  },
  {
   "t": "qa",
   "n": 5,
   "q": "Three series resistors sit between A and B, and an ideal wire of zero resistance is placed across R2. Find the effective resistance.",
   "qAr": "تلات مقاومات متوالية بين A و B، وفي سلك مثالي مقاومته صفر متوصل على R2. احسب المقاومة الفعالة.",
   "opts": [
    [
     "A",
     "6.0 Ω",
     "6.0 أوم"
    ],
    [
     "B",
     "12.0 Ω",
     "12.0 أوم"
    ],
    [
     "C",
     "18.0 Ω",
     "18.0 أوم"
    ],
    [
     "D",
     "24.0 Ω",
     "24.0 أوم"
    ]
   ],
   "a": "B",
   "ex": "A zero-resistance path always wins: current takes the wire and the resistor beside it carries nothing.",
   "exAr": "مسار مقاومته صفر بيكسب دايمًا: التيار بيمشي في السلك والمقاومة اللي جنبه مبيعديش فيها حاجة.",
   "given": "R1 = 6 Ω · R2 = 12 Ω · R3 = 6 Ω · bypass wire R = 0",
   "img": "q2c-p5.jpg",
   "steps": [
    [
     "An ideal wire has zero resistance, so it carries all the current.",
     "السلك المثالي مقاومته صفر، فبياخد التيار كله."
    ],
    [
     "R2 = 12 Ω is shorted out and disappears from the sum.",
     "يبقى R2 = 12 أوم متقفلة وبتختفي من الجمع."
    ],
    [
     "What is left in series: 6 + 6 = 12 Ω.",
     "اللي فاضل متوالي: 6 + 6 = 12 أوم."
    ]
   ],
   "ansText": "B — 12.0 Ω"
  },
  {
   "t": "qa",
   "n": 6,
   "q": "A symmetric bridge has four identical 10 Ω outer resistors and a 5 Ω central bridge resistor. Find the equivalent resistance between A and B.",
   "qAr": "قنطرة متماثلة فيها أربع مقاومات 10 أوم زي بعض، ومقاومة وسطى 5 أوم. احسب المقاومة المكافئة بين A و B.",
   "opts": [
    [
     "A",
     "5.0 Ω",
     "5.0 أوم"
    ],
    [
     "B",
     "10.0 Ω",
     "10.0 أوم"
    ],
    [
     "C",
     "15.0 Ω",
     "15.0 أوم"
    ],
    [
     "D",
     "20.0 Ω",
     "20.0 أوم"
    ]
   ],
   "a": "B",
   "ex": "Equal arms mean equal potential at the two middle nodes, so nothing flows through the bridge.",
   "exAr": "الأذرع المتساوية معناها الجهد في النقطتين الوسطانيين متساوي، فمفيش حاجة بتعدي في القنطرة.",
   "given": "R1 = R2 = R3 = R4 = 10 Ω · R5 = 5 Ω",
   "img": "q2c-p6.jpg",
   "steps": [
    [
     "Symmetry: 10 / 10 = 10 / 10, so the bridge is balanced.",
     "التماثل: 10 ÷ 10 = 10 ÷ 10، يبقى القنطرة متزنة."
    ],
    [
     "No current in the 5 Ω bridge resistor, so drop it.",
     "مفيش تيار في مقاومة القنطرة 5 أوم، فبنشيلها."
    ],
    [
     "(10 + 10) parallel (10 + 10) = 20 × 20 / 40 = 10 Ω.",
     "(10 + 10) توازي (10 + 10) = 20 × 20 ÷ 40 = 10 أوم."
    ]
   ],
   "ansText": "B — 10.0 Ω"
  },
  {
   "t": "h",
   "en": "Problems 7 to 11: inductors",
   "ar": "المسائل 7 لـ11: الملفات"
  },
  {
   "t": "text",
   "en": "Inductors behave exactly like resistors: series adds, parallel inverts. One problem gives the total and asks for the unknown coil.",
   "ar": "الملفات زي المقاومات بالظبط: التوالي بيجمع والتوازي بيقلب. ومسألة بتديك المحاثة الكلية وتطلب الملف المجهول."
  },
  {
   "t": "qa",
   "n": 7,
   "q": "Five inductors of negligible resistance form a Wheatstone bridge between A and B. Find the total equivalent self-inductance Leq.",
   "qAr": "خمس ملفات مقاومتها مهملة متوصلة على شكل قنطرة ويتستون بين A و B. احسب المحاثة الذاتية المكافئة Leq.",
   "opts": [
    [
     "A",
     "4.5 mH",
     "4.5 mH"
    ],
    [
     "B",
     "6.0 mH",
     "6.0 mH"
    ],
    [
     "C",
     "8.0 mH",
     "8.0 mH"
    ],
    [
     "D",
     "12.0 mH",
     "12.0 mH"
    ]
   ],
   "a": "B",
   "ex": "Inductors follow the same bridge rule as resistors: the balance test uses the same ratios.",
   "exAr": "الملفات بتتبع نفس قاعدة القنطرة بتاعة المقاومات: اختبار الاتزان بنفس النسب.",
   "given": "L1 = 12 mH · L2 = 6 mH · L5 = 10 mH · L3 = 6 mH · L4 = 3 mH",
   "img": "q2c-p7.jpg",
   "steps": [
    [
     "Balance test: L1 / L3 = 12 / 6 = 2 and L2 / L4 = 6 / 3 = 2.",
     "اختبار الاتزان: 12 ÷ 6 = 2 وكمان 6 ÷ 3 = 2."
    ],
    [
     "Balanced, so L5 = 10 mH carries no current; drop it.",
     "متزنة، يبقى L5 = 10 mH مفيش تيار فيها؛ بنشيلها."
    ],
    [
     "(12 + 6) parallel (6 + 3) = 18 × 9 / 27 = 6 mH.",
     "(12 + 6) توازي (6 + 3) = 18 × 9 ÷ 27 = 6 mH."
    ]
   ],
   "ansText": "B — 6.0 mH"
  },
  {
   "t": "qa",
   "n": 8,
   "q": "Three identical induction coils are in parallel, and that group is in series with a fourth inductor. Find the total Leq.",
   "qAr": "تلات ملفات حث متطابقة متوازية، والمجموعة دي متوالية مع ملف رابع. احسب المحاثة الكلية Leq.",
   "opts": [
    [
     "A",
     "20.0 mH",
     "20.0 mH"
    ],
    [
     "B",
     "25.33 mH",
     "25.33 mH"
    ],
    [
     "C",
     "32.0 mH",
     "32.0 mH"
    ],
    [
     "D",
     "52.0 mH",
     "52.0 mH"
    ]
   ],
   "a": "B",
   "ex": "Equal inductors in parallel divide by their number, exactly like equal resistors.",
   "exAr": "الملفات المتساوية في التوازي بتتقسم على عددها، زي المقاومات المتساوية بالظبط.",
   "given": "L1 = L2 = L3 = 40 mH · L4 = 12 mH",
   "img": "q2c-p8.jpg",
   "steps": [
    [
     "Three equal coils in parallel: 40 / 3 = 13.33 mH.",
     "تلات ملفات متساوية توازي: 40 ÷ 3 = 13.33 mH."
    ],
    [
     "The group is in series with L4 = 12 mH.",
     "المجموعة متوالية مع L4 = 12 mH."
    ],
    [
     "13.33 + 12 = 25.33 mH.",
     "13.33 + 12 = 25.33 mH."
    ]
   ],
   "ansText": "B — 25.33 mH"
  },
  {
   "t": "qa",
   "n": 9,
   "q": "L1 is in series with a parallel pair of L2 and an unknown Lx, and the total measured inductance is 22 mH. Find Lx.",
   "qAr": "L1 متوالي مع توازي بين L2 وملف مجهول Lx، والمحاثة الكلية المقاسة 22 mH. احسب Lx.",
   "opts": [
    [
     "A",
     "15.0 mH",
     "15.0 mH"
    ],
    [
     "B",
     "20.0 mH",
     "20.0 mH"
    ],
    [
     "C",
     "25.0 mH",
     "25.0 mH"
    ],
    [
     "D",
     "35.0 mH",
     "35.0 mH"
    ]
   ],
   "a": "B",
   "ex": "Work backwards: subtract what you know in series, then solve the parallel formula for the unknown.",
   "exAr": "امشي بالعكس: اطرح المتوالي اللي انت عارفه، وبعدين حل معادلة التوازي للمجهول.",
   "given": "L1 = 10 mH · L2 = 30 mH · Leq = 22 mH",
   "img": "q2c-p9.jpg",
   "steps": [
    [
     "The parallel part must give 22 − 10 = 12 mH.",
     "الجزء المتوازي لازم يدّي 22 − 10 = 12 mH."
    ],
    [
     "So 30 · Lx / (30 + Lx) = 12, giving 30 Lx = 360 + 12 Lx.",
     "يبقى 30 × Lx ÷ (30 + Lx) = 12، ومنها 30 Lx = 360 + 12 Lx."
    ],
    [
     "18 Lx = 360, so Lx = 20 mH.",
     "18 Lx = 360، يبقى Lx = 20 mH."
    ]
   ],
   "ansText": "B — 20.0 mH"
  },
  {
   "t": "qa",
   "n": 10,
   "q": "A switch K sits in series with coil L3 inside a parallel section, between series coils L1 and L4. Find Leq with K open and with K closed.",
   "qAr": "المفتاح K متوالي مع الملف L3 جوه جزء متوازي، بين الملفين L1 و L4 المتواليين. احسب Leq والمفتاح مفتوح ومقفول.",
   "opts": [
    [
     "A",
     "Open 0.8 H | Closed 0.4 H",
     "مفتوح 0.8 | مقفول 0.4"
    ],
    [
     "B",
     "Open 0.6 H | Closed 0.3 H",
     "مفتوح 0.6 | مقفول 0.3"
    ],
    [
     "C",
     "Open 1.0 H | Closed 0.5 H",
     "مفتوح 1.0 | مقفول 0.5"
    ],
    [
     "D",
     "Open 0.7 H | Closed 0.35 H",
     "مفتوح 0.7 | مقفول 0.35"
    ]
   ],
   "a": "A",
   "ex": "Same switch logic as the resistor case: open kills the branch, closed makes it a parallel pair.",
   "exAr": "نفس منطق المفتاح في المقاومات: مفتوح بيقطع الفرع، ومقفول بيخليه توازي.",
   "given": "L1 = 0.1 H · L2 = 0.6 H · L3 = 0.3 H · L4 = 0.1 H",
   "img": "q2c-p10.jpg",
   "steps": [
    [
     "K open: L3 is out, so 0.1 + 0.6 + 0.1 = 0.8 H.",
     "والمفتاح مفتوح: L3 خارج الدائرة، يبقى 0.1 + 0.6 + 0.1 = 0.8 H."
    ],
    [
     "K closed: 0.6 parallel 0.3 = 0.6 × 0.3 / 0.9 = 0.2 H.",
     "والمفتاح مقفول: 0.6 مع 0.3 توازي = 0.6 × 0.3 ÷ 0.9 = 0.2 H."
    ],
    [
     "Series again: 0.1 + 0.2 + 0.1 = 0.4 H.",
     "متوالي تاني: 0.1 + 0.2 + 0.1 = 0.4 H."
    ]
   ],
   "ansText": "A — Open 0.8 H | Closed 0.4 H"
  },
  {
   "t": "qa",
   "n": 11,
   "q": "An inductive ladder has series top inductors L1, L2, L5 and parallel cross-inductors L3, L4. Find the total Leq.",
   "qAr": "سلم حثي فيه ملفات متوالية في الأعلى L1 و L2 و L5 وملفات نازلة L3 و L4. احسب Leq الكلية.",
   "opts": [
    [
     "A",
     "28.50 mH",
     "28.50 mH"
    ],
    [
     "B",
     "34.20 mH",
     "34.20 mH"
    ],
    [
     "C",
     "39.29 mH",
     "39.29 mH"
    ],
    [
     "D",
     "45.00 mH",
     "45.00 mH"
    ]
   ],
   "a": "C",
   "ex": "Ladder first folds the shunts, then adds the rails. Do not add a rail before its shunt is folded.",
   "exAr": "السلم بيطبق الفروع النازلة الأول وبعدين يجمع الخطوط. متجمعش خط قبل ما تحسب الفرع اللي تحته.",
   "given": "L1 = 15 mH · L2 = 20 mH · L5 = 10 mH · L3 = 30 mH · L4 = 20 mH",
   "img": "q2c-p11.jpg",
   "steps": [
    [
     "The two cross coils share the bottom rail: 30 + 20 = 50 mH.",
     "الملفين النازلين على نفس الخط السفلي: 30 + 20 = 50 mH."
    ],
    [
     "Parallel with L2 = 20: 50 × 20 / 70 = 14.29 mH.",
     "توازي مع L2 = 20: 50 × 20 ÷ 70 = 14.29 mH."
    ],
    [
     "Series: 15 + 14.29 + 10 = 39.29 mH.",
     "متوالي: 15 + 14.29 + 10 = 39.29 mH."
    ]
   ],
   "ansText": "C — 39.29 mH"
  },
  {
   "t": "h",
   "en": "Problems 12 to 15: capacitors",
   "ar": "المسائل 12 لـ15: المكثفات"
  },
  {
   "t": "text",
   "en": "Capacitors are the mirror image: parallel adds and series inverts. Problem 14 asks for two values, one with the switch open and one with it closed.",
   "ar": "المكثفات صورة معكوسة: التوازي بيجمع والتوالي بيقلب. والمسألة 14 بتطلب قيمتين، واحدة والمفتاح مفتوح وواحدة مقفول."
  },
  {
   "t": "qa",
   "n": 12,
   "q": "Four capacitors are in a mixed series-parallel arrangement between A and B. Find the total equivalent capacitance Ceq.",
   "qAr": "أربع مكثفات موصلة توالي وتوازي مع بعض بين A و B. احسب السعة المكافئة الكلية Ceq.",
   "opts": [
    [
     "A",
     "15.0 μF",
     "15.0 μF"
    ],
    [
     "B",
     "20.0 μF",
     "20.0 μF"
    ],
    [
     "C",
     "25.0 μF",
     "25.0 μF"
    ],
    [
     "D",
     "40.0 μF",
     "40.0 μF"
    ]
   ],
   "a": "B",
   "ex": "Capacitors are the mirror of resistors: series uses the product over sum, parallel just adds.",
   "exAr": "المكثفات عكس المقاومات: التوالي حاصل الضرب على المجموع، والتوازي جمع على طول.",
   "given": "C1 = 60 μF · C2 = 30 μF · C3 = 20 μF · C4 = 40 μF",
   "img": "q2c-p12.jpg",
   "steps": [
    [
     "C1 and C2 in series: 60 × 30 / 90 = 20 μF.",
     "C1 و C2 توالي: 60 × 30 ÷ 90 = 20 μF."
    ],
    [
     "Parallel with C3 = 20: 20 + 20 = 40 μF.",
     "توازي مع C3 = 20: 20 + 20 = 40 μF."
    ],
    [
     "Series with C4 = 40: 40 × 40 / 80 = 20 μF.",
     "توالي مع C4 = 40: 40 × 40 ÷ 80 = 20 μF."
    ]
   ],
   "ansText": "B — 20.0 μF"
  },
  {
   "t": "qa",
   "n": 13,
   "q": "Five capacitors form a bridge between A and B, with C5 bridging the upper and lower middle nodes. Find the total Ceq.",
   "qAr": "خمس مكثفات على شكل قنطرة بين A و B، والمكثف C5 بيوصل النقطة العلوية بالسفلية في النص. احسب Ceq الكلية.",
   "opts": [
    [
     "A",
     "4.0 μF",
     "4.0 μF"
    ],
    [
     "B",
     "6.0 μF",
     "6.0 μF"
    ],
    [
     "C",
     "8.0 μF",
     "8.0 μF"
    ],
    [
     "D",
     "12.0 μF",
     "12.0 μF"
    ]
   ],
   "a": "C",
   "ex": "The same balance ratios work for capacitors, so the bridge capacitor can be removed.",
   "exAr": "نفس نسب الاتزان بتنفع للمكثفات، فمكثف القنطرة بيتشال.",
   "given": "C1 = 8 μF · C2 = 16 μF · C5 = 10 μF · C3 = 4 μF · C4 = 8 μF",
   "img": "q2c-p13.jpg",
   "steps": [
    [
     "Balance test: C1 / C3 = 8 / 4 = 2 and C2 / C4 = 16 / 8 = 2.",
     "اختبار الاتزان: 8 ÷ 4 = 2 وكمان 16 ÷ 8 = 2."
    ],
    [
     "Balanced, so C5 = 10 μF holds no charge; drop it.",
     "متزنة، يبقى C5 = 10 μF مفيش شحنة عليها؛ بنشيلها."
    ],
    [
     "C1+C2 in series = 5.33, C3+C4 in series = 2.67, parallel gives 8 μF.",
     "C1 و C2 توالي = 5.33، و C3 و C4 توالي = 2.67، والتوازي بينهم 8 μF."
    ]
   ],
   "ansText": "C — 8.0 μF"
  },
  {
   "t": "qa",
   "n": 14,
   "q": "A capacitor bank has a series input C1, a parallel section with C2 and a switched C3, then a series output C4. Find Ceq with K open and with K closed.",
   "qAr": "بنك مكثفات فيه C1 على التوالي، وبعدها جزء متوازي فيه C2 ومكثف C3 بمفتاح، وبعدها C4 على التوالي. احسب Ceq والمفتاح مفتوح ومقفول.",
   "opts": [],
   "a": null,
   "ex": "K closed:  Ceq = 5.14 μF",
   "exAr": "والمفتاح مفتوح: 4.00 ميكروفاراد",
   "given": "C1 = 24 μF · C2 = 12 μF · C3 = 24 μF · C4 = 8 μF",
   "img": "q2c-p14.jpg",
   "steps": [
    [
     "K open: only C2 = 12 μF sits in the middle, so 1/24 + 1/12 + 1/8 = 6/24.",
     "والمفتاح مفتوح: C2 = 12 μF لوحدها في النص، يبقى 1/24 + 1/12 + 1/8 = 6/24."
    ],
    [
     "That gives Ceq = 4.0 μF with K open.",
     "يبقى Ceq = 4.0 μF والمفتاح مفتوح."
    ],
    [
     "K closed: C2 + C3 = 36 μF, then 1/24 + 1/36 + 1/8 = 14/72, so 5.14 μF.",
     "والمفتاح مقفول: C2 + C3 = 36 μF، وبعدها 1/24 + 1/36 + 1/8 = 14/72، يبقى 5.14 μF."
    ]
   ],
   "ansText": "K open:  Ceq = 4.00 μF"
  },
  {
   "t": "qa",
   "n": 15,
   "q": "A two-stage capacitive ladder has top rail capacitors C1, C2, C5 and shunt capacitors C3, C4. Find the total Ceq between A and B.",
   "qAr": "سلم مكثفات من مرحلتين: مكثفات في الخط العلوي C1 و C2 و C5، وفروع نازلة C3 و C4. احسب Ceq الكلية بين A و B.",
   "opts": [
    [
     "A",
     "1.85 μF",
     "1.85 μF"
    ],
    [
     "B",
     "2.44 μF",
     "2.44 μF"
    ],
    [
     "C",
     "3.20 μF",
     "3.20 μF"
    ],
    [
     "D",
     "4.10 μF",
     "4.10 μF"
    ]
   ],
   "a": "B",
   "ex": "Capacitor ladder: shunts add in series with each other, then sit parallel to the rail above them.",
   "exAr": "سلم المكثفات: الفروع النازلة بتتجمع توالي مع بعضها، وبعدين تبقى توازي مع الخط اللي فوقها.",
   "given": "C1 = 12 μF · C2 = 6 μF · C5 = 4 μF · C3 = 18 μF · C4 = 12 μF",
   "img": "q2c-p15.jpg",
   "steps": [
    [
     "The two shunts in series: 18 × 12 / 30 = 7.2 μF.",
     "الفرعين النازلين توالي: 18 × 12 ÷ 30 = 7.2 μF."
    ],
    [
     "Parallel with C2 = 6: 7.2 + 6 = 13.2 μF.",
     "توازي مع C2 = 6: 7.2 + 6 = 13.2 μF."
    ],
    [
     "Series with C1 and C5: 1/12 + 1/13.2 + 1/4 gives 2.44 μF.",
     "توالي مع C1 و C5: 1/12 + 1/13.2 + 1/4 يدّي 2.44 μF."
    ]
   ],
   "ansText": "B — 2.44 μF"
  },
  {
   "t": "warn",
   "en": "The order of operations is the whole trick: fold the parallel group first, then add the series parts. Adding first gives a wrong number that looks reasonable.",
   "ar": "ترتيب الخطوات هو الحل كله: اطوي المجموعة المتوازية الأول وبعدين اجمع المتوالي. لو جمعت الأول هتطلع رقم غلط شكله معقول."
  }
 ],
 "mistakes": [
  [
   "Adding parallel resistors directly",
   "Parallel resistors add as inverses; only series adds directly.",
   "المقاومات المتوازية بتتجمع بالمقلوب، والتوالي بس هو اللي بيجمع مباشرة."
  ],
  [
   "Forgetting that capacitors are the mirror",
   "Capacitors add in parallel and invert in series, the opposite of resistors.",
   "المكثفات بتجمع في التوازي وبتقلب في التوالي، عكس المقاومات."
  ],
  [
   "Balancing the bridge with the wrong ratio",
   "The balance test is R1/R3 = R2/R4; check it before dropping the middle element.",
   "اختبار الاتزان R1/R3 = R2/R4، اتأكد منه قبل ما تشيل العنصر الوسطي."
  ],
  [
   "Ignoring the ideal wire",
   "A zero-resistance wire shorts the element beside it, so that element leaves the circuit.",
   "السلك المثالي بيعمل قصر على اللي جنبه، فالعنصر ده بيخرج من الدائرة."
  ],
  [
   "Folding the ladder from the wrong end",
   "Start at the far end from A and B and fold back towards the terminals.",
   "ابدأ من الطرف البعيد عن A و B واطوي لحد الطرفين."
  ]
 ],
 "flash": [
  [
   "Two resistors in parallel?",
   "x = a·b ÷ (a + b), the product over the sum.",
   "اتنين مقاومة توازي؟",
   "حاصل الضرب ÷ المجموع."
  ],
  [
   "Series inductors?",
   "L = L1 + L2, exactly like resistors.",
   "ملفات على التوالي؟",
   "بتتجمع زي المقاومات."
  ],
  [
   "Capacitors in series?",
   "1/C = 1/C1 + 1/C2: series inverts for capacitors.",
   "مكثفات على التوالي؟",
   "بتتقلب، عكس المقاومات."
  ],
  [
   "When is a bridge balanced?",
   "When R1/R3 = R2/R4, and then the middle element is dropped.",
   "امتى القنطرة متزنة؟",
   "لما النسبة متساوية، وساعتها بنشيل العنصر الوسطي."
  ],
  [
   "What does an ideal wire do?",
   "Zero resistance shorts whatever sits beside it.",
   "السلك المثالي بيعمل إيه؟",
   "مقاومته صفر فبيعمل قصر على اللي جنبه."
  ]
 ],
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
    "Open 10 Ω | Closed 8 Ω",
    "Open 13 Ω | Closed 11 Ω",
    "Open 15 Ω | Closed 12 Ω",
    "Open 12 Ω | Closed 9 Ω"
   ],
   "optAr": [
    "مفتوح 10 | مقفول 8",
    "مفتوح 13 | مقفول 11",
    "مفتوح 15 | مقفول 12",
    "مفتوح 12 | مقفول 9"
   ],
   "a": 1,
   "ex": "The switch only decides whether the lower branch conducts; everything else stays the same.",
   "exAr": "المفتاح بيحدد بس إذا كان الفرع السفلي بيوصل ولا لأ، والباقي زي ما هو."
  },
  {
   "q": "Three parallel branches sit between an input lead resistor and an output exit resistor. Find the total equivalent resistance between A and B.",
   "qAr": "تلات فروع متوازية بين مقاومة دخل ومقاومة خرج. احسب المقاومة المكافئة الكلية بين A و B.",
   "opts": [
    "10.0 Ω",
    "18.0 Ω",
    "14.0 Ω",
    "12.0 Ω"
   ],
   "optAr": [
    "10.0 أوم",
    "18.0 أوم",
    "14.0 أوم",
    "12.0 أوم"
   ],
   "a": 2,
   "ex": "Parallel first, then add what is in series: the order keeps the arithmetic clean.",
   "exAr": "التوازي الأول وبعدين نجمع المتوالي: الترتيب ده بيخلي الحساب بسيط."
  },
  {
   "q": "A two-stage ladder network has series top rails and parallel shunt cross-arms. Find the equivalent resistance Req between A and B.",
   "qAr": "شبكة سلم من مرحلتين: مقاومات متوالية في الخط العلوي وفروع متوازية نازلة. احسب المقاومة المكافئة بين A و B.",
   "opts": [
    "18.0 Ω",
    "24.0 Ω",
    "12.0 Ω",
    "15.0 Ω"
   ],
   "optAr": [
    "18.0 أوم",
    "24.0 أوم",
    "12.0 أوم",
    "15.0 أوم"
   ],
   "a": 0,
   "ex": "In a ladder you fold from the shunts inward: shunts add, then go parallel with the rail above them.",
   "exAr": "في السلم بتبدأ من الفروع النازلة: بتجمعهم وبعدين تحسبهم توازي مع الخط اللي فوقهم."
  },
  {
   "q": "A symmetric bridge has four identical 10 Ω outer resistors and a 5 Ω central bridge resistor. Find the equivalent resistance between A and B.",
   "qAr": "قنطرة متماثلة فيها أربع مقاومات 10 أوم زي بعض، ومقاومة وسطى 5 أوم. احسب المقاومة المكافئة بين A و B.",
   "opts": [
    "10.0 Ω",
    "20.0 Ω",
    "5.0 Ω",
    "15.0 Ω"
   ],
   "optAr": [
    "10.0 أوم",
    "20.0 أوم",
    "5.0 أوم",
    "15.0 أوم"
   ],
   "a": 0,
   "ex": "Equal arms mean equal potential at the two middle nodes, so nothing flows through the bridge.",
   "exAr": "الأذرع المتساوية معناها الجهد في النقطتين الوسطانيين متساوي، فمفيش حاجة بتعدي في القنطرة."
  },
  {
   "q": "Five inductors of negligible resistance form a Wheatstone bridge between A and B. Find the total equivalent self-inductance Leq.",
   "qAr": "خمس ملفات مقاومتها مهملة متوصلة على شكل قنطرة ويتستون بين A و B. احسب المحاثة الذاتية المكافئة Leq.",
   "opts": [
    "12.0 mH",
    "6.0 mH",
    "8.0 mH",
    "4.5 mH"
   ],
   "optAr": [
    "12.0 mH",
    "6.0 mH",
    "8.0 mH",
    "4.5 mH"
   ],
   "a": 1,
   "ex": "Inductors follow the same bridge rule as resistors: the balance test uses the same ratios.",
   "exAr": "الملفات بتتبع نفس قاعدة القنطرة بتاعة المقاومات: اختبار الاتزان بنفس النسب."
  },
  {
   "q": "Three identical induction coils are in parallel, and that group is in series with a fourth inductor. Find the total Leq.",
   "qAr": "تلات ملفات حث متطابقة متوازية، والمجموعة دي متوالية مع ملف رابع. احسب المحاثة الكلية Leq.",
   "opts": [
    "25.33 mH",
    "20.0 mH",
    "32.0 mH",
    "52.0 mH"
   ],
   "optAr": [
    "25.33 mH",
    "20.0 mH",
    "32.0 mH",
    "52.0 mH"
   ],
   "a": 0,
   "ex": "Equal inductors in parallel divide by their number, exactly like equal resistors.",
   "exAr": "الملفات المتساوية في التوازي بتتقسم على عددها، زي المقاومات المتساوية بالظبط."
  },
  {
   "q": "Four capacitors are in a mixed series-parallel arrangement between A and B. Find the total equivalent capacitance Ceq.",
   "qAr": "أربع مكثفات موصلة توالي وتوازي مع بعض بين A و B. احسب السعة المكافئة الكلية Ceq.",
   "opts": [
    "20.0 μF",
    "40.0 μF",
    "25.0 μF",
    "15.0 μF"
   ],
   "optAr": [
    "20.0 μF",
    "40.0 μF",
    "25.0 μF",
    "15.0 μF"
   ],
   "a": 0,
   "ex": "Capacitors are the mirror of resistors: series uses the product over sum, parallel just adds.",
   "exAr": "المكثفات عكس المقاومات: التوالي حاصل الضرب على المجموع، والتوازي جمع على طول."
  }
 ]
},
"physics-q3": {
 "titleAr": "أسئلة السكاشن — الحرارة والشغل والتقوس",
 "detail": "Brass Atelier: 25 solved section questions on specific heat, the mechanical equivalent of heat and the spherometer, plus a 10-question quick exam",
 "blocks": [
  {
   "t": "lead",
   "en": "Physics sections, all 25 questions solved with the deck's own numbers, then a 10-question quick exam. Three stations on one bench: specific heat of metals, the mechanical equivalent of heat, and the spherometer. Every question shows the givens and the options first; tap the card to open the steps, the green answer and the reason.",
   "ar": "أسئلة السكاشن، الـ25 سؤال محلولين بنفس أرقام العرض، وبعدهم امتحان سريع 10 أسئلة. تلات محطات على طاولة واحدة: السعة الحرارية للمعادن، المكافئ الميكانيكي للحرارة، والسبيروميتر. كل سؤال بيعرض المعطيات والاختيارات الأول؛ اضغط على الكارت تفتح الخطوات والإجابة الخضراء وسبب الحل."
  },
  {
   "t": "h",
   "en": "Six stops on one bench",
   "ar": "ست محطات على نفس الطاولة"
  },
  {
   "t": "steps",
   "items": [
    [
     "Specific heat of metals — Q1 to Q9",
     "السعة الحرارية للمعادن — من س1 لس9"
    ],
    [
     "Mechanical equivalent of heat — Q10 to Q17",
     "المكافئ الميكانيكي للحرارة — من س10 لس17"
    ],
    [
     "The spherometer — Q18 to Q25",
     "السبيروميتر — من س18 لس25"
    ],
    [
     "Numbers and definitions bank",
     "بنك الأرقام والتعريفات"
    ],
    [
     "Laws and symbols",
     "القوانين والرموز"
    ],
    [
     "Quick exam: ten questions",
     "الامتحان السريع: عشرة أسئلة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "What the exam keeps asking",
   "ar": "اللي الامتحان بيسأل عليه"
  },
  {
   "t": "cmp",
   "head": [
    "Weight",
    "What it asks, and where"
   ],
   "headAr": [
    "الوزن",
    "بيسأل على إيه، وفين"
   ],
   "rows": [
    [
     "5/5",
     "Heat balance and solving for c of the metal · Section 1, Q1–Q3",
     "5/5",
     "اتزان الحرارة وحل c للمعدن · السكشن 1، س1–س3"
    ],
    [
     "5/5",
     "Work law, heat law, and the ratio W/Q = 1 · Section 2, Q10–Q13",
     "5/5",
     "قانون الشغل وقانون الحرارة والنسبة = 1 · السكشن 2، س10–س13"
    ],
    [
     "4/5",
     "The spherometer law R = a²/2h + h/2 · Part 3, Q19",
     "4/5",
     "قانون السبيروميتر R = a²/2h + h/2 · الجزء 3، س19"
    ],
    [
     "3/5",
     "c values: aluminum 0.90 > iron 0.45 > brass 0.385 · Q6, Q8, Q15",
     "3/5",
     "قيم c: ألومنيوم 0.90 ثم حديد 0.45 ثم نحاس 0.385 · س6، س8، س15"
    ],
    [
     "2/5",
     "Least count = 1 mm ÷ 100 = 0.01 mm · Q24",
     "2/5",
     "أقل قراية = 1 مم ÷ 100 = 0.01 مم · س24"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Station 1: the heat balance",
   "ar": "المحطة 1: اتزان الحرارة"
  },
  {
   "t": "fig",
   "src": "q3-calorimeter.jpg",
   "cap": "A heated metal block goes into 150 g of water inside an insulated calorimeter, and one thermometer follows the water.",
   "capAr": "قطعة معدن مسخّنة تتغطس في 150 جم مية جوه مسعر معزول، والترمومتر بيتابع حرارة المية."
  },
  {
   "t": "steps",
   "items": [
    [
     "Metal side: m_metal × c_metal × (T_metal − T_mix)",
     "ناحية المعدن: الكتلة × c × (حرارة المعدن − حرارة الخليط)"
    ],
    [
     "Water side: m_water × c_water × (T_mix − T_water)",
     "ناحية المية: الكتلة × c × (حرارة الخليط − حرارة المية)"
    ],
    [
     "No heat escapes, so the two sides are equal",
     "مفيش حرارة تهرب، فالناحيتين متساويتين"
    ],
    [
     "Divide by the metal mass and its drop and c_metal is alone",
     "اقسم على كتلة المعدن وانخفاض حرارته تفضل c المعدن لوحدها"
    ]
   ]
  },
  {
   "t": "fig",
   "src": "q3-curve.jpg",
   "cap": "Temperature against time: flat, a jump when the block drops in, then the peak which is the mixture temperature.",
   "capAr": "الحرارة مع الزمن: ثبات، وبعدين طلعة لما القطعة تنزل، والقمة هي حرارة الخليط."
  },
  {
   "t": "defs",
   "items": [
    [
     "c_water",
     "سعة المية",
     "4.2 J/(g·°C), the reference value",
     "4.2 جول/(جم·°C)، القيمة المرجعية"
    ],
    [
     "The masses",
     "الكتل",
     "water 150 g and metal 60 g, so 150 ÷ 60 = 2.5",
     "مية 150 جم ومعدن 60 جم، يعني 150 ÷ 60 = 2.5"
    ],
    [
     "The temperatures",
     "درجات الحرارة",
     "T_metal ≈ 100 °C, T_water is the room, T_mix is the peak",
     "حرارة المعدن حوالي 100، والمية حرارة الأوضة، والخليط هي القمة"
    ],
    [
     "The working form",
     "الصيغة العملية",
     "c_metal = 10.5 × (water rise ÷ metal drop)",
     "c المعدن = 10.5 × (ارتفاع المية ÷ انخفاض المعدن)"
    ],
    [
     "Expected c",
     "قيم c المتوقعة",
     "aluminum 0.89–0.90 > iron 0.45–0.46 > brass 0.38–0.39",
     "ألومنيوم 0.89–0.90 ثم حديد 0.45–0.46 ثم نحاس 0.38–0.39"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Hang the blocks in boiling water; they must not touch the flask",
     "علّق القطع في المية المغلية، ومتلمسش قاع الدورق"
    ],
    [
     "Pour 150 g of room-temperature water and seal the calorimeter",
     "صبّ 150 جم مية بحرارة الأوضة واقفل المسعر"
    ],
    [
     "Record T_water until it stays flat for 100 seconds",
     "سجّل حرارة المية لحد ما تثبت 100 ثانية"
    ],
    [
     "Drop the hot block in, close the lid, stir gently",
     "غطّس القطعة السخنة، اقفل الغطا، وقلّب بهدوء"
    ],
    [
     "Record T_mix at the peak, then repeat with fresh water",
     "سجّل حرارة الخليط عند القمة، وكرر بمية جديدة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Questions 1 to 9: specific heat of metals",
   "ar": "الأسئلة 1 لـ9: السعة الحرارية للمعادن"
  },
  {
   "t": "text",
   "en": "Nine questions on the same balance: the condition for equilibrium, the expression, the derived law for c, the definition and its unit, which metal wins, and what happens when the masses or the heat are doubled.",
   "ar": "تسع أسئلة على نفس الاتزان: شرط الاتزان، والتعبير الرياضي، والقانون المشتق لـ c، والتعريف ووحدته، ومين المعدن الأكسب، وإيه اللي يحصل لو الكتل أو الحرارة اتضاعفت."
  },
  {
   "t": "qa",
   "n": 1,
   "q": "When a hot metal body is immersed in cold water inside an insulated calorimeter, what is the fundamental theoretical condition for thermal equilibrium?",
   "qAr": "لما جسم معدن سخن يتغطس في مية باردة جوه مسعر معزول، إيه الشرط النظري الأساسي للاتزان الحراري؟",
   "opts": [
    [
     "A",
     "Both materials reach a common final mixture temperature (T_mixture) where Heat Released = Heat Absorbed",
     "الاتنين يوصلوا لدرجة حرارة نهائية واحدة (حرارة الخليط) والحرارة المنطلقة = الحرارة الممتصة"
    ],
    [
     "B",
     "Heat released equals the mechanical work done on the container",
     "الحرارة المنطلقة تساوي الشغل الميكانيكي المبذول على الوعاء"
    ],
    [
     "C",
     "Water temperature drops until it reaches freezing point",
     "حرارة المية تنزل لحد ما توصل نقطة التجمد"
    ],
    [
     "D",
     "Thermal energy is completely converted into chemical potential energy",
     "الطاقة الحرارية تتحول بالكامل لطاقة كيميائية كامنة"
    ]
   ],
   "a": "A",
   "ex": "Heat flows from the hotter metal to the colder water until both share one mixture temperature, and heat released = heat absorbed.",
   "exAr": "الحرارة بتمشي من المعدن الأسخن للمية الأبرد لحد حرارة خليط واحدة، واللي المعدن بيدّيه = اللي المية بتاخده.",
   "given": "insulated calorimeter",
   "steps": [
    [
     "Hot metal meets cold water inside an insulated calorimeter.",
     "معدن سخن يلتقي مية باردة جوه مسعر معزول."
    ],
    [
     "Heat leaves the metal and enters the water until both reach one temperature.",
     "الحرارة تسيب المعدن وتدخل المية لحد ما الاتنين يوصلوا لدرجة واحدة."
    ],
    [
     "That is the condition: heat released = heat absorbed.",
     "ده الشرط: الحرارة المنطلقة = الحرارة الممتصة."
    ]
   ],
   "ansText": "Both materials reach a common final mixture temperature (T_mixture) where Heat Released = Heat Absorbed"
  },
  {
   "t": "qa",
   "n": 2,
   "q": "Assuming zero heat loss to the environment or calorimeter body, which mathematical expression represents thermal equilibrium?",
   "qAr": "بافتراض مفيش حرارة بتضيع للمحيط ولا لجسم المسعر، أنهي تعبير رياضي يمثل الاتزان الحراري؟",
   "opts": [
    [
     "A",
     "m_metal × c_metal × (T_metal − T_mixture) = m_water × c_water × (T_mixture − T_water)",
     "حرارة المعدن = حرارة المية: كتلة × c × فرق الحرارة في كل ناحية"
    ],
    [
     "B",
     "m_metal × c_metal × T_metal = m_water × c_water × T_water",
     "كتلة المعدن × c × حرارته = كتلة المية × c × حرارتها"
    ],
    [
     "C",
     "c_metal × (T_metal − T_water) = c_water × (T_mixture − T_metal)",
     "c المعدن × (حرارة المعدن − حرارة المية) = c المية × (حرارة الخليط − حرارة المعدن)"
    ],
    [
     "D",
     "m_metal × m_water = c_metal × c_water × T_mixture",
     "كتلة المعدن × كتلة المية = c المعدن × c المية × حرارة الخليط"
    ]
   ],
   "a": "A",
   "ex": "Metal side is m·c·(T_metal − T_mix) and water side is m·c·(T_mix − T_water): give equals take.",
   "exAr": "ناحية المعدن: كتلة × c × (حرارة المعدن − حرارة الخليط)، وناحية المية: كتلة × c × (حرارة الخليط − حرارة المية).",
   "given": "no heat loss",
   "steps": [
    [
     "Metal side: mass × c × (T_metal − T_mix).",
     "ناحية المعدن: الكتلة × c × (حرارة المعدن − حرارة الخليط)."
    ],
    [
     "Water side: mass × c × (T_mix − T_water).",
     "ناحية المية: الكتلة × c × (حرارة الخليط − حرارة المية)."
    ],
    [
     "No loss to the room, so the two sides are equal.",
     "مفيش فقد للمحيط، فالناحيتين متساويتين."
    ]
   ],
   "ansText": "m_metal × c_metal × (T_metal − T_mixture) = m_water × c_water × (T_mixture − T_water)"
  },
  {
   "t": "qa",
   "n": 3,
   "q": "Which derived formula correctly calculates the specific heat capacity of the metal (c_metal)?",
   "qAr": "أنهي قانون مشتق بيحسب السعة الحرارية النوعية للمعدن (c_metal) صح؟",
   "opts": [
    [
     "A",
     "c_metal = c_water × (m_water / m_metal) × [(T_mixture − T_water) / (T_metal − T_mixture)]",
     "c المعدن = c المية × (كتلة المية ÷ كتلة المعدن) × (ارتفاع حرارة المية ÷ انخفاض حرارة المعدن)"
    ],
    [
     "B",
     "c_metal = c_water × (m_metal / m_water) × [(T_metal − T_water) / T_mixture]",
     "c المعدن = c المية × (كتلة المعدن ÷ كتلة المية) × (حرارة المعدن − حرارة المية) ÷ حرارة الخليط"
    ],
    [
     "C",
     "c_metal = (m_water / m_metal) × (T_mixture / T_water)",
     "c المعدن = (كتلة المية ÷ كتلة المعدن) × (حرارة الخليط ÷ حرارة المية)"
    ],
    [
     "D",
     "c_metal = c_water × (T_metal − T_water) / (T_mixture − T_water)",
     "c المعدن = c المية × (حرارة المعدن − حرارة المية) ÷ (حرارة الخليط − حرارة المية)"
    ]
   ],
   "a": "A",
   "ex": "Divide the heat balance by m_metal × (T_metal − T_mix): the metal's own c is alone on the left.",
   "exAr": "اقسم معادلة الاتزان على كتلة المعدن × انخفاض حرارته، تفضل c المعدن لوحدها في ناحية.",
   "given": "m, c, T for metal and water",
   "steps": [
    [
     "Start from the heat balance.",
     "ابدأ من معادلة اتزان الحرارة."
    ],
    [
     "Divide by the metal mass and by its temperature drop.",
     "اقسم على كتلة المعدن وعلى انخفاض حرارته."
    ],
    [
     "c_metal is left alone on one side.",
     "تفضل c المعدن لوحدها في ناحية."
    ]
   ],
   "ansText": "c_metal = c_water × (m_water / m_metal) × [(T_mixture − T_water) / (T_metal − T_mixture)]"
  },
  {
   "t": "qa",
   "n": 4,
   "q": "How is specific heat capacity defined, and what is its standard unit?",
   "qAr": "إزاي بتتعرف السعة الحرارية النوعية، وإيه وحدتها القياسية؟",
   "opts": [
    [
     "A",
     "Heat energy required to raise the temperature of 1 unit mass of a substance by 1 °C, measured in J/(g·°C) or J/(kg·K)",
     "الحرارة اللازمة لرفع حرارة وحدة كتلة من المادة درجة واحدة، وتقاس بـ J/(g·°C) أو J/(kg·K)"
    ],
    [
     "B",
     "Temperature at which a solid melts, measured in Kelvin (K)",
     "درجة الحرارة اللي ينصهر عندها الجسم الصلب، وتقاس بالكلفن"
    ],
    [
     "C",
     "Mechanical work produced by thermal expansion, measured in Newtons (N)",
     "الشغل الميكانيكي الناتج عن التمدد الحراري، ويقاس بالنيوتن"
    ],
    [
     "D",
     "Rate of thermal conduction per unit area, measured in Watts (W)",
     "معدل التوصيل الحراري لكل وحدة مساحة، ويقاس بالوات"
    ]
   ],
   "a": "A",
   "ex": "Heat needed to change 1 g by 1 °C: that is the deck's flashcard, in J/(g·°C) or J/(kg·K).",
   "exAr": "الحرارة اللازمة لتغيير حرارة 1 جم درجة واحدة، ووحدتها J/(g·°C) أو J/(kg·K).",
   "given": "1 g",
   "steps": [
    [
     "Definition: heat needed to raise 1 g of the material by 1 °C.",
     "التعريف: الحرارة اللازمة لرفع 1 جم من المادة درجة واحدة."
    ],
    [
     "Unit: J/(g·°C), which is the same as J/(kg·K).",
     "الوحدة: جول/(جم·°C)، وهي نفسها جول/(كجم·كلفن)."
    ]
   ],
   "ansText": "Heat energy required to raise the temperature of 1 unit mass of a substance by 1 °C, measured in J/(g·°C) or J/(kg·K)"
  },
  {
   "t": "qa",
   "n": 5,
   "q": "What is the standard theoretical specific heat capacity of liquid water (c_water)?",
   "qAr": "إيه القيمة النظرية القياسية للسعة الحرارية النوعية للمية (c_water)؟",
   "opts": [
    [
     "A",
     "4.2 J/(g·°C)",
     "4.2 جول لكل (جم·°C)"
    ],
    [
     "B",
     "1.0 J/(g·°C)",
     "1.0 جول لكل (جم·°C)"
    ],
    [
     "C",
     "0.385 J/(g·°C)",
     "0.385 جول لكل (جم·°C)"
    ],
    [
     "D",
     "9.81 J/(g·°C)",
     "9.81 جول لكل (جم·°C)"
    ]
   ],
   "a": "A",
   "ex": "c_water = 4.2 J/(g·°C) = 4184 J/(kg·K); 0.385 is brass and 9.81 is g.",
   "exAr": "السعة الحرارية للمية = 4.2 جول/(جم·°C) يعني 4184 جول/(كجم·كلفن). و0.385 دي بتاعة النحاس و9.81 دي عجلة الجاذبية.",
   "given": "water",
   "steps": [
    [
     "Water is the reference substance in this experiment.",
     "المية هي المادة المرجعية في التجربة دي."
    ],
    [
     "c_water = 4.2 J/(g·°C) = 4184 J/(kg·K).",
     "c للمية = 4.2 جول/(جم·°C) يعني 4184 جول/(كجم·كلفن)."
    ],
    [
     "0.385 belongs to brass and 9.81 is g, not a heat value.",
     "0.385 دي للنحاس الأصفر و9.81 دي عجلة الجاذبية مش سعة حرارية."
    ]
   ],
   "ansText": "4.2 J/(g·°C)"
  },
  {
   "t": "qa",
   "n": 6,
   "q": "When equal masses of Aluminum, Iron, and Brass are heated to the same high temperature, which metal has the highest theoretical specific heat capacity?",
   "qAr": "لما كتل متساوية من الألومنيوم والحديد والنحاس الأصفر تتسخن لنفس الحرارة العالية، أنهي معدن ليه أعلى سعة حرارية نوعية؟",
   "opts": [
    [
     "A",
     "Aluminum (Al)",
     "الألومنيوم"
    ],
    [
     "B",
     "Iron (Fe)",
     "الحديد"
    ],
    [
     "C",
     "Brass (Cu-Zn)",
     "النحاس الأصفر"
    ],
    [
     "D",
     "All three metals have identical specific heat capacities",
     "التلاتة ليهم نفس السعة الحرارية بالظبط"
    ]
   ],
   "a": "A",
   "ex": "Aluminum 0.89–0.90 is the highest, iron 0.45–0.46 in the middle, brass 0.38–0.39 the lowest.",
   "exAr": "الألومنيوم 0.89–0.90 الأعلى، الحديد 0.45–0.46 في النص، والنحاس الأصفر 0.38–0.39 الأقل.",
   "given": "equal masses",
   "steps": [
    [
     "Read the three expected values: Al 0.89–0.90, Fe 0.45–0.46, brass 0.38–0.39.",
     "اقرا القيم المتوقعة: ألومنيوم 0.89–0.90، حديد 0.45–0.46، نحاس 0.38–0.39."
    ],
    [
     "The largest number is aluminum.",
     "أكبر رقم هو الألومنيوم."
    ]
   ],
   "ansText": "Aluminum (Al)"
  },
  {
   "t": "qa",
   "n": 7,
   "q": "What is the theoretical relationship between a metal's specific heat capacity and the resulting temperature rise in water (T_mixture − T_water)?",
   "qAr": "إيه العلاقة النظرية بين السعة الحرارية للمعدن وارتفاع حرارة المية الناتج (حرارة الخليط − حرارة المية)؟",
   "opts": [
    [
     "A",
     "Directly proportional; higher heat capacity metal stores more energy and causes a larger water temperature rise",
     "طردية؛ المعدن اللي سعته الحرارية أعلى بيشيل طاقة أكتر فبيرفع حرارة المية أكتر"
    ],
    [
     "B",
     "Inversely proportional; higher heat capacity metal causes a smaller temperature rise",
     "عكسية؛ المعدن اللي سعته الحرارية أعلى بيسبب ارتفاع أقل في حرارة المية"
    ],
    [
     "C",
     "No relationship exists between specific heat capacity and water temperature rise",
     "مفيش أي علاقة بين السعة الحرارية وارتفاع حرارة المية"
    ],
    [
     "D",
     "Temperature rise depends strictly on the color of the metal block",
     "الارتفاع بيعتمد على لون القطعة المعدن بس"
    ]
   ],
   "a": "A",
   "ex": "Higher c gives more heat out for the same temperature fall, so the water rises more: aluminum gives the biggest rise, brass the smallest.",
   "exAr": "المعدن اللي سعته الحرارية أعلى بيطلّع حرارة أكتر لنفس انخفاض الحرارة، فالمية ترتفع أكتر: الألومنيوم أكبر ارتفاع والنحاس الأصفر أقل ارتفاع.",
   "given": "same heat",
   "steps": [
    [
     "For the same temperature drop, a bigger c gives out more heat.",
     "لنفس انخفاض الحرارة، المعدن اللي c بتاعته أكبر بيدّي حرارة أكتر."
    ],
    [
     "More heat into the water means a bigger rise.",
     "حرارة أكتر للمية معناها ارتفاع أكبر."
    ],
    [
     "So the relation is direct: bigger c, bigger rise.",
     "فالعلاقة طردية: c أكبر، ارتفاع أكبر."
    ]
   ],
   "ansText": "Directly proportional; higher heat capacity metal stores more energy and causes a larger water temperature rise"
  },
  {
   "t": "qa",
   "n": 8,
   "q": "What is the correct descending order of the three metals by theoretical specific heat capacity?",
   "qAr": "إيه الترتيب التنازلي الصح للتلات معادن حسب السعة الحرارية النوعية النظرية؟",
   "opts": [
    [
     "A",
     "Aluminum (0.90) > Iron (0.45) > Brass (0.38)",
     "ألومنيوم (0.90) ثم حديد (0.45) ثم نحاس أصفر (0.38)"
    ],
    [
     "B",
     "Brass > Iron > Aluminum",
     "نحاس أصفر ثم حديد ثم ألومنيوم"
    ],
    [
     "C",
     "Iron > Aluminum > Brass",
     "حديد ثم ألومنيوم ثم نحاس أصفر"
    ],
    [
     "D",
     "Aluminum > Brass > Iron",
     "ألومنيوم ثم نحاس أصفر ثم حديد"
    ]
   ],
   "a": "A",
   "ex": "0.90 aluminum, 0.45 iron, 0.38 brass: the same order as the biggest to smallest water rise.",
   "exAr": "0.90 ألومنيوم، 0.45 حديد، 0.38 نحاس أصفر: نفس ترتيب ارتفاع حرارة المية من الأكبر للأصغر.",
   "given": "three metals",
   "steps": [
    [
     "Put the three values side by side.",
     "حط القيم التلاتة جنب بعض."
    ],
    [
     "0.90 aluminum, then 0.45 iron, then 0.38 brass.",
     "0.90 ألومنيوم، بعدين 0.45 حديد، بعدين 0.38 نحاس أصفر."
    ]
   ],
   "ansText": "Aluminum (0.90) > Iron (0.45) > Brass (0.38)"
  },
  {
   "t": "qa",
   "n": 9,
   "q": "If water mass (m_water) inside the calorimeter is doubled while keeping metal mass and initial temperatures constant, the water temperature rise (T_mixture − T_water) will:",
   "qAr": "لو ضاعفنا كتلة المية في المسعر مع تثبيت كتلة المعدن ودرجات الحرارة الأولية، ارتفاع حرارة المية هيبقى:",
   "opts": [
    [
     "A",
     "Decrease to approximately half its original value",
     "يقل لحوالي نص قيمته الأصلية"
    ],
    [
     "B",
     "Double in magnitude",
     "يتضاعف"
    ],
    [
     "C",
     "Remain unchanged",
     "يفضل زي ما هو"
    ],
    [
     "D",
     "Increase by a factor of four",
     "يزيد أربع مرات"
    ]
   ],
   "a": "A",
   "ex": "The same heat now warms twice the water, so the rise halves (heat absorbed = m_water × c_water × rise).",
   "exAr": "نفس الحرارة بتسخّن ضعف كمية المية، فالارتفاع يبقى النص، لأن الممتص = كتلة المية × c × الارتفاع.",
   "given": "m_water × 2",
   "steps": [
    [
     "The metal gives the same heat either way.",
     "المعدن بيدّي نفس الحرارة في الحالتين."
    ],
    [
     "Q = m_water × c_water × rise, so the rise is Q divided by m_water.",
     "الحرارة = كتلة المية × c × الارتفاع، فالارتفاع = الحرارة مقسومة على كتلة المية."
    ],
    [
     "Double the water, half the rise.",
     "ضعف المية، نص الارتفاع."
    ]
   ],
   "ansText": "Decrease to approximately half its original value"
  },
  {
   "t": "h",
   "en": "Station 2: mechanical equivalent of heat",
   "ar": "المحطة 2: المكافئ الميكانيكي للحرارة"
  },
  {
   "t": "fig",
   "src": "q3-apparatus.jpg",
   "cap": "A 5000 g weight hangs on the friction tape around a brass cylinder; the crank turns it n times and the band warms it.",
   "capAr": "ثقل 5000 جم معلّق في شريط الاحتكاك حوالين أسطوانة نحاس؛ الذراع بيلفها n لفة والشريط بيسخّنها."
  },
  {
   "t": "steps",
   "items": [
    [
     "One turn drags the band once around the rim: that path is 2πr",
     "اللفة الواحدة بتسحب الشريط لفة على المحيط: المسافة دي 2πr"
    ],
    [
     "n turns multiply the path by n",
     "عدد n لفة بيضرب المسافة في n"
    ],
    [
     "Multiply by the net force F2 − F1, the part that really rubs",
     "اضرب في القوة الصافية F2 − F1، الجزء اللي بيحتك فعلاً"
    ],
    [
     "So W = 2π r n (F2 − F1), in joules",
     "يبقى الشغل = 2π r n (F2 − F1) بالجول"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "The heat law",
     "قانون الحرارة",
     "Q = c m (T2 − T1), the heat the cylinder gained",
     "الحرارة = c × الكتلة × (T2 − T1)، اللي الأسطوانة خدتها"
    ],
    [
     "Same currency",
     "نفس العملة",
     "In SI units 1 J = 1 N·m, so work and heat compare directly",
     "في الوحدات الدولية 1 جول = 1 نيوتن·متر، فالشغل والحرارة يتقارنوا مباشرة"
    ],
    [
     "The ratio",
     "النسبة",
     "W ÷ Q comes out exactly 1.00 in every run",
     "النسبة بتطلع 1.00 بالظبط في كل لفة"
    ],
    [
     "The bench numbers",
     "أرقام التجربة",
     "m = 0.64 kg, r = 0.0225 m, F2 = 50 N, F1 = 3 N, net 47 N",
     "الكتلة 0.64 كجم، نصف القطر 0.0225 م، القوتين 50 و3، والصافي 47 نيوتن"
    ],
    [
     "Four runs",
     "أربع لفات",
     "n = 50, 100, 150, 200 gives W from 332 J to 1329 J",
     "n = 50 و100 و150 و200 بتدي شغل من 332 لـ1329 جول"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Clamp the baseplate to the bench edge; it must not slip",
     "ثبّت القاعدة على حرف الترابيزة، ومتسيبها تزحلق"
    ],
    [
     "Weigh the cylinder (0.64 kg) and measure r = 2.25 cm",
     "وزن الأسطوانة (0.64 كجم) وقيس نصف القطر 2.25 سم"
    ],
    [
     "Fill the bore with conductive paste and insert the thermometer",
     "املا التجويف بالمعجون الموصل وحط الترمومتر"
    ],
    [
     "Wrap the tape 2.5 turns, hang the 5000 g weight, read F1 while turning",
     "لُف الشريط 2.5 لفة وعلّق ثقل 5000 جم، واقرا F1 وانت بتلف"
    ],
    [
     "Turn n = 50, 100, 150, 200 at a steady speed, then read T2 at once",
     "لُف 50 و100 و150 و200 لفة بسرعة ثابتة، واقرا T2 فورًا"
    ]
   ]
  },
  {
   "t": "text",
   "en": "Each turn adds about 6.6 J, so W grows in a straight line with n. c·m = 385 × 0.64 = 246.4 J per °C, so the rise is W ÷ 246.4, and the ratio stays at 1.00.",
   "ar": "كل لفة بتزوّد حوالي 6.6 جول، فالشغل بيكبر في خط مستقيم مع اللفات. و c × الكتلة = 385 × 0.64 = 246.4 جول لكل درجة، فالارتفاع = الشغل ÷ 246.4، والنسبة تفضل 1.00."
  },
  {
   "t": "h",
   "en": "Questions 10 to 17: the friction cylinder",
   "ar": "الأسئلة 10 لـ17: أسطوانة الاحتكاك"
  },
  {
   "t": "text",
   "en": "Eight questions on the principle behind the experiment, the reason 2πr appears, the two laws, the ratio W/Q, and what doubling the turns or the load does to the numbers.",
   "ar": "تمانية أسئلة على المبدأ اللي قايمة عليه التجربة، وليه 2πr موجودة، والقانونين، والنسبة W/Q، ومضاعفة اللفات أو الحمل بتعمل إيه في الأرقام."
  },
  {
   "t": "qa",
   "n": 10,
   "q": "What fundamental physical principle underlies the mechanical equivalent of heat experiment?",
   "qAr": "إيه المبدأ الفيزيائي الأساسي اللي قايمة عليه تجربة المكافئ الميكانيكي للحرارة؟",
   "opts": [
    [
     "A",
     "Complete conversion of mechanical work (W) done against friction into thermal energy (Q)",
     "التحول الكامل للشغل الميكانيكي (W) المبذول ضد الاحتكاك لطاقة حرارية (Q)"
    ],
    [
     "B",
     "Direct conversion of thermal energy into electrical energy",
     "تحول مباشر للطاقة الحرارية لكهربية"
    ],
    [
     "C",
     "Generation of mechanical work from thermal contraction",
     "إنتاج شغل ميكانيكي من الانكماش الحراري"
    ],
    [
     "D",
     "Conversion of gravitational potential energy into light energy",
     "تحول طاقة الوضع الجاذبية لطاقة ضوئية"
    ]
   ],
   "a": "A",
   "ex": "Friction between the band and the rotating cylinder turns the work at the crank into heat: work in = heat out.",
   "exAr": "الاحتكاك بين الشريط والأسطوانة اللي بتلف بيحوّل الشغل اللي دخل بالذراع لحرارة: الشغل الداخل = الحرارة الخارجة.",
   "given": "work → heat",
   "steps": [
    [
     "The crank does work against friction.",
     "الذراع بيعمل شغل ضد الاحتكاك."
    ],
    [
     "Friction turns that work into heat in the cylinder.",
     "الاحتكاك بيحوّل الشغل ده لحرارة في الأسطوانة."
    ],
    [
     "Work in = heat out, with no other loss.",
     "الشغل الداخل = الحرارة الخارجة، من غير أي فقد تاني."
    ]
   ],
   "ansText": "Complete conversion of mechanical work (W) done against friction into thermal energy (Q)"
  },
  {
   "t": "qa",
   "n": 11,
   "q": "Which mathematical equation defines mechanical work (W) done during rotating cylinder friction?",
   "qAr": "أنهي معادلة بتعرّف الشغل الميكانيكي (W) في احتكاك الأسطوانة اللي بتلف؟",
   "opts": [
    [
     "A",
     "W = 2 · π · r · n · (F2 − F1)",
     "الشغل = 2 باي × نصف القطر × عدد اللفات × فرق القوتين"
    ],
    [
     "B",
     "W = m · g · h · n",
     "الشغل = الكتلة × الجاذبية × الارتفاع × اللفات"
    ],
    [
     "C",
     "W = ½ · m · v²",
     "الشغل = نص الكتلة × مربع السرعة"
    ],
    [
     "D",
     "W = 2 · π · r · (F2 + F1) / n",
     "الشغل = 2 باي × نصف القطر × مجموع القوتين ÷ اللفات"
    ]
   ],
   "a": "A",
   "ex": "One turn sweeps the rim path 2πr; multiply by n turns and by the net force F2 − F1.",
   "exAr": "اللفة الواحدة بتقطع محيط الأسطوانة 2πr، اضربها في عدد اللفات وفي القوة الصافية F2 − F1.",
   "given": "2πr",
   "steps": [
    [
     "One turn drags the band once around the rim: path = 2πr.",
     "اللفة الواحدة بتسحب الشريط لفة كاملة على المحيط: المسافة = 2πr."
    ],
    [
     "n turns give n × 2πr.",
     "عدد n لفة بيدّي n × 2πr."
    ],
    [
     "Multiply by the net force F2 − F1.",
     "اضرب في القوة الصافية F2 − F1."
    ]
   ],
   "ansText": "W = 2 · π · r · n · (F2 − F1)"
  },
  {
   "t": "qa",
   "n": 12,
   "q": "How is the thermal energy generated (Q) in the friction cylinder calculated?",
   "qAr": "إزاي بتتحسب الطاقة الحرارية المتولدة (Q) في أسطوانة الاحتكاك؟",
   "opts": [
    [
     "A",
     "Q = c · m · (T2 − T1)",
     "الحرارة = c × الكتلة × (الحرارة النهائية − الحرارة الأولية)"
    ],
    [
     "B",
     "Q = m · g · (T2 − T1)",
     "الحرارة = الكتلة × الجاذبية × فرق الحرارة"
    ],
    [
     "C",
     "Q = W × r × n",
     "الحرارة = الشغل × نصف القطر × اللفات"
    ],
    [
     "D",
     "Q = c · r · (F2 − F1)",
     "الحرارة = c × نصف القطر × فرق القوتين"
    ]
   ],
   "a": "A",
   "ex": "Heat = c · m · (T2 − T1), with m in kg and c in J/(kg·K); brass uses 385.",
   "exAr": "الحرارة = c × m × (T2 − T1)، والكتلة بالكجم وc بالجول/(كجم·كلفن)، وللنحاس 385.",
   "given": "c",
   "steps": [
    [
     "Heat gained by the cylinder = mass × c × temperature rise.",
     "الحرارة اللي الأسطوانة خدتها = الكتلة × c × ارتفاع الحرارة."
    ],
    [
     "m in kg, c in J/(kg·K), T2 − T1 in °C.",
     "الكتلة بالكجم، وc بالجول/(كجم·كلفن)، والفرق T2 − T1 بالدرجة."
    ]
   ],
   "ansText": "Q = c · m · (T2 − T1)"
  },
  {
   "t": "qa",
   "n": 13,
   "q": "In SI units where both work and heat are measured in Joules (1 J = 1 N·m), what is the theoretical mechanical equivalent of heat ratio (W/Q)?",
   "qAr": "في الوحدات الدولية اللي الشغل والحرارة الاتنين بيتقاسوا فيها بالجول (1 جول = 1 نيوتن·متر)، النسبة النظرية (W/Q) تساوي كام؟",
   "opts": [
    [
     "A",
     "Exactly 1.00",
     "1.00 بالظبط"
    ],
    [
     "B",
     "4.184",
     "4.184"
    ],
    [
     "C",
     "0.24",
     "0.24"
    ],
    [
     "D",
     "9.81",
     "9.81"
    ]
   ],
   "a": "A",
   "ex": "Both sides are joules, so the ratio is exactly 1.00; the deck's four runs all gave 1.00.",
   "exAr": "الناحيتين بالجول، فالنسبة = 1.00 بالظبط، ولفات العرض الأربعة طلعت 1.00 كلها.",
   "given": "1 J = 1 N",
   "steps": [
    [
     "Work is measured in joules and heat is measured in joules.",
     "الشغل بالجول والحرارة بالجول."
    ],
    [
     "So W divided by Q is exactly 1.00.",
     "يعني الشغل مقسوم على الحرارة = 1.00 بالظبط."
    ],
    [
     "The four runs of the experiment all came out 1.00.",
     "الأربع لفات في التجربة طلعوا 1.00 كلهم."
    ]
   ],
   "ansText": "Exactly 1.00"
  },
  {
   "t": "qa",
   "n": 14,
   "q": "In the work formula W = 2·π·r·n·(F2 − F1), what does the term (F2 − F1) represent?",
   "qAr": "في قانون الشغل W = 2·π·r·n·(F2 − F1)، الحد (F2 − F1) بيمثل إيه؟",
   "opts": [
    [
     "A",
     "Net tangential friction force acting on the rotating cylinder",
     "قوة الاحتكاك المماسية الصافية المؤثرة على الأسطوانة اللي بتلف"
    ],
    [
     "B",
     "Total normal force on the axis",
     "القوة العمودية الكلية على المحور"
    ],
    [
     "C",
     "Gravitational force of the hanging weight alone",
     "قوة الثقل المعلّق لوحده"
    ],
    [
     "D",
     "Change in tension due to thermal expansion",
     "تغيّر الشد بسبب التمدد الحراري"
    ]
   ],
   "a": "A",
   "ex": "F2 is the 50 N hanging weight and F1 the 3 N balance reading; the difference, 47 N, is the pull that actually rubs.",
   "exAr": "الثقل المعلّق قوته 50 نيوتن وقراية الميزان 3 نيوتن، والفرق 47 نيوتن هو اللي بيحتك فعلاً.",
   "given": "F2 = 50 N",
   "steps": [
    [
     "F2 is the pull of the hanging weight: 50 N.",
     "F2 هي شد الثقل المعلّق: 50 نيوتن."
    ],
    [
     "F1 is what the spring balance holds back: 3 N.",
     "F1 هي اللي الميزان الزنبركي بيعاكسها: 3 نيوتن."
    ],
    [
     "The difference, 47 N, is the force that actually rubs.",
     "الفرق 47 نيوتن هو القوة اللي بتحتك فعلاً."
    ]
   ],
   "ansText": "Net tangential friction force acting on the rotating cylinder"
  },
  {
   "t": "qa",
   "n": 15,
   "q": "What is the theoretical specific heat capacity of the standard brass friction cylinder (CuZn)?",
   "qAr": "إيه السعة الحرارية النوعية النظرية لأسطوانة الاحتكاك النحاس الأصفر القياسية (CuZn)؟",
   "opts": [
    [
     "A",
     "0.385 J/(g·K) or 385 J/(kg·K)",
     "0.385 جول لكل (جم·كلفن) أو 385 جول لكل (كجم·كلفن)"
    ],
    [
     "B",
     "0.890 J/(g·K) or 890 J/(kg·K)",
     "0.890 جول لكل (جم·كلفن) أو 890 جول لكل (كجم·كلفن)"
    ],
    [
     "C",
     "4.184 J/(g·K) or 4184 J/(kg·K)",
     "4.184 جول لكل (جم·كلفن) أو 4184 جول لكل (كجم·كلفن)"
    ],
    [
     "D",
     "1.000 J/(g·K) or 1000 J/(kg·K)",
     "1.000 جول لكل (جم·كلفن) أو 1000 جول لكل (كجم·كلفن)"
    ]
   ],
   "a": "A",
   "ex": "Brass = 385 J/(kg·K) = 0.385 J/(g·K); 0.890 is aluminum and 4184 is water.",
   "exAr": "النحاس 385 جول/(كجم·كلفن) يعني 0.385 جول/(جم·كلفن). و0.890 دي ألومنيوم و4184 دي مية.",
   "given": "CuZn",
   "steps": [
    [
     "Brass is CuZn, and the standard value is 385 J/(kg·K).",
     "النحاس الأصفر مادته CuZn، وقيمته القياسية 385 جول/(كجم·كلفن)."
    ],
    [
     "Divide by 1000 to get J/(g·K): 0.385.",
     "اقسم على 1000 تطلع بالجول/(جم·كلفن): 0.385."
    ],
    [
     "0.890 is aluminum and 4184 is water.",
     "0.890 دي ألومنيوم و4184 دي مية."
    ]
   ],
   "ansText": "0.385 J/(g·K) or 385 J/(kg·K)"
  },
  {
   "t": "qa",
   "n": 16,
   "q": "Theoretically, how do work (W) and temperature rise (ΔT) change if crank rotations (n) are doubled under constant friction load?",
   "qAr": "نظريًا، الشغل (W) وارتفاع الحرارة (ΔT) بيتغيروا إزاي لو ضاعفنا عدد اللفات (n) بنفس حمل الاحتكاك؟",
   "opts": [
    [
     "A",
     "Both work done and temperature rise double proportionally",
     "الشغل وارتفاع الحرارة الاتنين يتضاعفوا"
    ],
    [
     "B",
     "Work increases 4-fold while temperature rise decreases",
     "الشغل يزيد أربع أضعاف وارتفاع الحرارة يقل"
    ],
    [
     "C",
     "Work remains constant and heat doubles",
     "الشغل يفضل ثابت والحرارة تتضاعف"
    ],
    [
     "D",
     "Both work and heat are reduced by half",
     "الشغل والحرارة الاتنين يقلوا للنص"
    ]
   ],
   "a": "A",
   "ex": "W = 2πrn(F2−F1) doubles with n, and ΔT = W ÷ (c·m), so it doubles too: 50 → 100 turns gave 332 → 664 J.",
   "exAr": "الشغل بيتضاعف مع اللفات، والحرارة = الشغل ÷ (c × الكتلة) فبتتضاعف كمان: من 50 لـ 100 لفة طلع 332 ثم 664 جول.",
   "given": "n = 50, 100, 150, 200",
   "steps": [
    [
     "W = 2πr·n·(F2 − F1) grows in a straight line with n.",
     "الشغل = 2πr × n × (F2 − F1) بيكبر في خط مستقيم مع اللفات."
    ],
    [
     "ΔT = W divided by (c·m), so it doubles too.",
     "ارتفاع الحرارة = الشغل مقسوم على (c × الكتلة)، فبيتضاعف كمان."
    ],
    [
     "50 to 100 turns took the work from 332 to 664 J.",
     "من 50 لـ 100 لفة الشغل طلع من 332 لـ 664 جول."
    ]
   ],
   "ansText": "Both work done and temperature rise double proportionally"
  },
  {
   "t": "qa",
   "n": 17,
   "q": "Which SI unit measures mechanical work (W) when radius r is in meters and force F is in Newtons?",
   "qAr": "أنهي وحدة دولية بتقيس الشغل الميكانيكي (W) لما نصف القطر بالمتر والقوة بالنيوتن؟",
   "opts": [
    [
     "A",
     "Joule (J = N·m)",
     "الجول (1 جول = نيوتن·متر)"
    ],
    [
     "B",
     "Calorie",
     "الكالوري"
    ],
    [
     "C",
     "Watt",
     "الوات"
    ],
    [
     "D",
     "Pascal",
     "الباسكال"
    ]
   ],
   "a": "A",
   "ex": "Work in SI is the joule, J = N·m; heat in this experiment is measured in the same joule.",
   "exAr": "الشغل في الوحدات الدولية بالجول، و1 جول = نيوتن·متر، والحرارة في التجربة بتتقاس بنفس الجول.",
   "given": "r in m",
   "steps": [
    [
     "Work = force × distance: newton × metre.",
     "الشغل = قوة × مسافة: نيوتن × متر."
    ],
    [
     "That product is the joule, J = N·m.",
     "الحاصل ده هو الجول، و1 جول = نيوتن·متر."
    ],
    [
     "Heat here is measured in the same joule.",
     "والحرارة هنا بتتقاس بنفس الجول."
    ]
   ],
   "ansText": "Joule (J = N·m)"
  },
  {
   "t": "h",
   "en": "Part 3: the spherometer",
   "ar": "الجزء 3: السبيروميتر"
  },
  {
   "t": "fig",
   "src": "q3-spherometer.jpg",
   "cap": "Three fixed feet sit on the surface, the central screw carries the dial, and h is how far the surface rises or dips from the feet plane.",
   "capAr": "تلات رجلين ثابتين على السطح، والمسمار المركزي شايل القرص، و h هو ارتفاع أو انخفاض السطح عن مستوى الرجلين."
  },
  {
   "t": "defs",
   "items": [
    [
     "The sagitta",
     "السهم",
     "h: the tiny rise or dip of the surface from the plane of the three feet",
     "h: ارتفاع أو انخفاض السطح الصغير عن مستوى الرجلين التلاتة"
    ],
    [
     "The base circle",
     "دايرة القاعدة",
     "a is centre to one leg; the side between two legs is longer (a√3)",
     "a من المركز لرجل واحدة، والمسافة بين رجلين أطول (a√3)"
    ],
    [
     "The chord relation",
     "علاقة الوتر",
     "a² = h(2R − h) on the sphere",
     "على الكرة: a² = h(2R − h)"
    ],
    [
     "The law",
     "القانون",
     "R = a²/2h + h/2",
     "R = a²/2h + h/2"
    ],
    [
     "Least count",
     "أقل قراية",
     "one dial turn = 1 mm over 100 divisions, so 0.01 mm",
     "لفة كاملة = 1 مم على 100 قسمة، يعني 0.01 مم"
    ],
    [
     "Convex and concave",
     "محدب ومقعر",
     "convex: h is a rise above the feet plane; concave: h is a dip below it",
     "محدبة: h ارتفاع فوق مستوى الرجلين، ومقعرة: h انخفاض تحته"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Questions 18 to 25: the spherometer",
   "ar": "الأسئلة 18 لـ25: السبيروميتر"
  },
  {
   "t": "text",
   "en": "Eight questions on what it measures, the law and its rearrangement, the least count, and how the radius of curvature moves when h changes at a fixed a.",
   "ar": "تمانية أسئلة على بيقيس إيه، والقانون وترتيبه، وأقل قراية، وإزاي نصف قطر التقوس بيتحرك لما h تتغير و a ثابتة."
  },
  {
   "t": "qa",
   "n": 18,
   "q": "What is the primary physical and geometric purpose of using a spherometer?",
   "qAr": "إيه الهدف الفيزيائي والهندسي الأساسي من استخدام السبيروميتر؟",
   "opts": [
    [
     "A",
     "Measure small vertical heights (sagitta h) to calculate the radius of curvature (R) of spherical surfaces",
     "قياس ارتفاعات رأسية صغيرة (السهم h) لحساب نصف قطر التقوس (R) للأسطح الكرية"
    ],
    [
     "B",
     "Measure optical focal length directly without calculation",
     "قياس البعد البؤري مباشرة بدون حساب"
    ],
    [
     "C",
     "Measure the refractive index of glass",
     "قياس معامل انكسار الزجاج"
    ],
    [
     "D",
     "Determine the angular velocity of light waves",
     "تحديد السرعة الزاوية لموجات الضوء"
    ]
   ],
   "a": "A",
   "ex": "The spherometer reads the small sagitta h, then R comes out of the geometry of the three legs.",
   "exAr": "السبيروميتر بيقيس السهم الصغير h، وبعدين R بيطلع من هندسة الرجلين التلاتة.",
   "given": "sagitta h",
   "steps": [
    [
     "The spherometer reads one tiny vertical height.",
     "السبيروميتر بيقيس ارتفاع رأسي صغير جدًا."
    ],
    [
     "That height is the sagitta h.",
     "الارتفاع ده هو السهم h."
    ],
    [
     "From h and the leg distance you get the radius R.",
     "من h والمسافة بين الرجلين بيطلع نصف القطر R."
    ]
   ],
   "ansText": "Measure small vertical heights (sagitta h) to calculate the radius of curvature (R) of spherical surfaces"
  },
  {
   "t": "qa",
   "n": 19,
   "q": "Which geometric formula relates radius of curvature (R), leg spacing distance (a), and sagitta (h)?",
   "qAr": "أنهي قانون هندسي بيربط نصف قطر التقوس (R) والمسافة (a) والسهم (h)؟",
   "opts": [
    [
     "A",
     "R = (a² / 2h) + (h / 2)",
     "R = (a² ÷ 2h) + (h ÷ 2)"
    ],
    [
     "B",
     "R = (a / 2h) + h²",
     "R = (a ÷ 2h) + h²"
    ],
    [
     "C",
     "R = (2a² / h) − (h / 2)",
     "R = (2a² ÷ h) − (h ÷ 2)"
    ],
    [
     "D",
     "R = a² · h / 2",
     "R = a² × h ÷ 2"
    ]
   ],
   "a": "A",
   "ex": "From a·a = h(2R − h) you get R = a²/(2h) + h/2, where a is the centre-to-leg distance.",
   "exAr": "من a × a = h (2R − h) بيطلع R = a²/(2h) + h/2، وa هي المسافة من المركز للرجل.",
   "given": "a",
   "steps": [
    [
     "Chord relation on the sphere: a² = h(2R − h).",
     "علاقة الوتر على الكرة: a² = h(2R − h)."
    ],
    [
     "Rearrange: 2R = a²/h + h.",
     "رتّبها: 2R = a²/h + h."
    ],
    [
     "Divide by 2: R = a²/2h + h/2.",
     "اقسم على 2: R = a²/2h + h/2."
    ]
   ],
   "ansText": "R = (a² / 2h) + (h / 2)"
  },
  {
   "t": "qa",
   "n": 20,
   "q": "In the formula R = (a² / 2h) + (h / 2), what does parameter (a) represent geometrically?",
   "qAr": "في قانون R = (a² ÷ 2h) + (h ÷ 2)، المعامل (a) بيمثل إيه هندسيًا؟",
   "opts": [
    [
     "A",
     "Horizontal distance from the central probe to each of the three outer tripod feet",
     "المسافة الأفقية من المسمار المركزي لكل رجل من الرجلين التلاتة الخارجية"
    ],
    [
     "B",
     "Overall lens diameter measured with a ruler",
     "قطر العدسة الكلي بالمسطرة"
    ],
    [
     "C",
     "Edge thickness of the glass lens",
     "سُمك حرف العدسة الزجاج"
    ],
    [
     "D",
     "Radius of the dial gauge face",
     "نصف قطر وش المؤشر"
    ]
   ],
   "a": "A",
   "ex": "a is the base-circle radius, centre to one leg; the leg-to-leg side is a different length (l = a·√3).",
   "exAr": "الرمز a هو نصف قطر دايرة الرجلين: من المسمار المركزي لرجل واحدة، والمسافة بين رجلين حاجة تانية.",
   "given": "base circle",
   "steps": [
    [
     "The three legs sit on a base circle.",
     "الرجلين التلاتة قاعدين على دايرة قاعدة."
    ],
    [
     "a is the distance from the central screw to one leg: the base radius.",
     "a هي المسافة من المسمار المركزي لرجل واحدة: نصف قطر القاعدة."
    ],
    [
     "The side between two legs is longer: l = a√3.",
     "المسافة بين رجلين أطول: l = a√3."
    ]
   ],
   "ansText": "Horizontal distance from the central probe to each of the three outer tripod feet"
  },
  {
   "t": "qa",
   "n": 21,
   "q": "What does parameter (h) represent for convex and concave surfaces, respectively?",
   "qAr": "المعامل (h) بيمثل إيه في السطح المحدب والمقعر على الترتيب؟",
   "opts": [
    [
     "A",
     "Convex sagitta height above the feet plane for convex, and depression depth below the feet plane for concave",
     "للمحدب: ارتفاع السهم فوق مستوى الرجلين، وللمقعر: عمق الانخفاض تحت مستوى الرجلين"
    ],
    [
     "B",
     "Focal length of the convex lens and of the concave lens",
     "البعد البؤري للعدسة المحدبة والمقعرة"
    ],
    [
     "C",
     "Center glass thickness only for both lenses",
     "سُمك الزجاج في النص للاتنين"
    ],
    [
     "D",
     "Height of the spherometer frame above the ground",
     "ارتفاع إطار السبيروميتر عن الأرض"
    ]
   ],
   "a": "A",
   "ex": "h is the sagitta: a rise above the feet plane on a convex surface, a dip below it on a concave one.",
   "exAr": "الرمز h هو السهم: ارتفاع فوق مستوى الرجلين في السطح المحدب، وانخفاض تحته في المقعر.",
   "given": "convex / concave",
   "steps": [
    [
     "Convex: the middle bulges up, so h is a rise.",
     "محدبة: النص طالع لفوق، فـ h ارتفاع."
    ],
    [
     "Concave: the middle dips down, so h is a depth.",
     "مقعرة: النص غاطس لتحت، فـ h عمق."
    ],
    [
     "Either way h is measured from the plane of the three feet.",
     "في الحالتين h بتتقاس من مستوى الرجلين التلاتة."
    ]
   ],
   "ansText": "Convex sagitta height above the feet plane for convex, and depression depth below the feet plane for concave"
  },
  {
   "t": "qa",
   "n": 22,
   "q": "Geometrically, where is the apex of a convex spherical lens located relative to the plane of the three tripod feet?",
   "qAr": "هندسيًا، قمة العدسة الكرية المحدبة فين بالنسبة لمستوى الرجلين التلاتة؟",
   "opts": [
    [
     "A",
     "Above the plane of the three outer feet (rises upward)",
     "فوق مستوى الرجلين التلاتة (طالعة لفوق)"
    ],
    [
     "B",
     "Below the plane of the three outer feet (dips downward)",
     "تحت مستوى الرجلين التلاتة (غاطسة لتحت)"
    ],
    [
     "C",
     "Exactly coplanar with the three feet",
     "في نفس مستوى الرجلين بالظبط"
    ],
    [
     "D",
     "Horizontally shifted to the side",
     "متزحلقة أفقيًا لجنب"
    ]
   ],
   "a": "A",
   "ex": "On a convex surface the middle of the lens rises above the feet plane, so the central screw goes up.",
   "exAr": "في السطح المحدب نص العدسة بيطلع فوق مستوى الرجلين، فالمسمار المركزي بيطلع لفوق.",
   "given": "convex",
   "steps": [
    [
     "The middle of a convex surface stands above the rim.",
     "نص السطح المحدب أعلى من الحرف."
    ],
    [
     "So the apex is above the plane of the three feet.",
     "فالقمة فوق مستوى الرجلين التلاتة."
    ],
    [
     "The central screw is pushed up.",
     "والمسمار المركزي بيتزق لفوق."
    ]
   ],
   "ansText": "Above the plane of the three outer feet (rises upward)"
  },
  {
   "t": "qa",
   "n": 23,
   "q": "Geometrically, where is the center of a concave spherical lens located relative to the plane of the three tripod feet?",
   "qAr": "هندسيًا، مركز العدسة الكرية المقعرة فين بالنسبة لمستوى الرجلين التلاتة؟",
   "opts": [
    [
     "A",
     "Below the plane of the three outer feet (dips downward)",
     "تحت مستوى الرجلين التلاتة (غاطس لتحت)"
    ],
    [
     "B",
     "Above the plane of the three outer feet",
     "فوق مستوى الرجلين التلاتة"
    ],
    [
     "C",
     "Exactly coplanar with the three feet",
     "في نفس مستوى الرجلين بالظبط"
    ],
    [
     "D",
     "Shifted toward one tripod leg",
     "متزحلق ناحية رجل واحدة"
    ]
   ],
   "a": "A",
   "ex": "On a concave surface the middle dips below the feet plane; the screw goes down and h is read as a depth.",
   "exAr": "في السطح المقعر النص بيغوص تحت مستوى الرجلين، فالمسمار بينزل وh بتتقري كعمق.",
   "given": "concave",
   "steps": [
    [
     "The middle of a concave surface sinks below the rim.",
     "نص السطح المقعر بيغوص تحت الحرف."
    ],
    [
     "So the center is below the plane of the three feet.",
     "فالمركز تحت مستوى الرجلين التلاتة."
    ],
    [
     "The screw goes down and h is read as a depth.",
     "المسمار بينزل وh بتتقري كعمق."
    ]
   ],
   "ansText": "Below the plane of the three outer feet (dips downward)"
  },
  {
   "t": "qa",
   "n": 24,
   "q": "If one full revolution of the dial gauge pointer equals 1 mm and the circular scale has 100 divisions, what is the theoretical reading resolution?",
   "qAr": "لو اللفة الكاملة للمؤشر بتساوي 1 مم والقرص مقسوم 100 قسمة، أقل قراية نظرية كام؟",
   "opts": [
    [
     "A",
     "0.01 mm",
     "0.01 مم"
    ],
    [
     "B",
     "0.1 mm",
     "0.1 مم"
    ],
    [
     "C",
     "0.001 mm",
     "0.001 مم"
    ],
    [
     "D",
     "1.0 mm",
     "1.0 مم"
    ]
   ],
   "a": "A",
   "ex": "Least count = pitch ÷ number of divisions = 1 mm ÷ 100 = 0.01 mm.",
   "exAr": "أقل قراية = خطوة السلك ÷ عدد الأقسام = 1 مم ÷ 100 = 0.01 مم.",
   "given": "1 mm",
   "steps": [
    [
     "One full turn of the screw moves the pointer 1 mm.",
     "اللفة الكاملة للمسمار بتحرك المؤشر 1 مم."
    ],
    [
     "The circular scale is cut into 100 divisions.",
     "القرص مقسوم 100 قسمة."
    ],
    [
     "Least count = 1 mm divided by 100 = 0.01 mm.",
     "أقل قراية = 1 مم مقسومة على 100 = 0.01 مم."
    ]
   ],
   "ansText": "0.01 mm"
  },
  {
   "t": "qa",
   "n": 25,
   "q": "For a fixed leg distance (a), how does increasing surface curvature (larger height or depth h) affect the curvature radius (R)?",
   "qAr": "لو المسافة بين الرجلين (a) ثابتة، زيادة تقوس السطح (h أكبر) بتأثر على نصف قطر التقوس (R) إزاي؟",
   "opts": [
    [
     "A",
     "Curvature radius R decreases (steeper curve belongs to a smaller sphere)",
     "نصف قطر التقوس R يقل (الانحناء الأشد بيبقى لدايرة أصغر)"
    ],
    [
     "B",
     "Curvature radius R increases to infinity",
     "R يزيد لمالانهاية"
    ],
    [
     "C",
     "Curvature radius remains unchanged",
     "R يفضل ثابت"
    ],
    [
     "D",
     "Curvature radius becomes negative",
     "R يبقى سالب"
    ]
   ],
   "a": "A",
   "ex": "R = a²/(2h) + h/2: with a fixed, a bigger h makes the first term smaller, so R gets smaller.",
   "exAr": "من قانون R = a²/(2h) + h/2: لو a ثابتة، زيادة h بتصغّر الحد الأول، فـ R يقل.",
   "given": "a fixed",
   "steps": [
    [
     "Keep a fixed and look at R = a²/2h + h/2.",
     "ثبّت a وبص على R = a²/2h + h/2."
    ],
    [
     "A bigger h makes the first term smaller.",
     "زيادة h بتصغّر الحد الأول."
    ],
    [
     "So a steeper curve means a smaller R.",
     "فالانحناء الأشد معناه R أصغر."
    ]
   ],
   "ansText": "Curvature radius R decreases (steeper curve belongs to a smaller sphere)"
  },
  {
   "t": "h",
   "en": "The numbers that repeat",
   "ar": "الأرقام اللي بتتكرر"
  },
  {
   "t": "cmp",
   "head": [
    "Station",
    "Numbers to hold"
   ],
   "headAr": [
    "المحطة",
    "الأرقام اللي تفتكرها"
   ],
   "rows": [
    [
     "Section 1",
     "c_water 4.2 · water 150 g · metal 60 g · T_metal ≈ 100 °C · Al 0.90, Fe 0.45, brass 0.385",
     "السكشن 1",
     "سعة المية 4.2 · مية 150 جم · معدن 60 جم · المعدن 100 درجة · ألومنيوم 0.90 وحديد 0.45 ونحاس 0.385"
    ],
    [
     "Section 2",
     "m 0.64 kg · r 0.0225 m · F2 50 N, F1 3 N, net 47 N · W 332 to 1329 J · W/Q = 1.00",
     "السكشن 2",
     "الكتلة 0.64 كجم · نصف القطر 0.0225 م · القوتين 50 و3 والصافي 47 · الشغل 332 لـ1329 جول · النسبة 1.00"
    ],
    [
     "Part 3",
     "1 mm ÷ 100 = 0.01 mm · a centre to one leg · bigger h at fixed a means smaller R",
     "الجزء 3",
     "1 مم ÷ 100 = 0.01 مم · a من المركز لرجل · h أكبر مع a ثابتة معناها R أصغر"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Every symbol and its unit",
   "ar": "كل رمز ووحدته"
  },
  {
   "t": "defs",
   "items": [
    [
     "m_metal",
     "كتلة المعدن",
     "mass of the metal block · g (60 g)",
     "كتلة قطعة المعدن · بالجرام (60 جم)"
    ],
    [
     "m_water",
     "كتلة المية",
     "mass of the water in the calorimeter · g (150 g)",
     "كتلة المية في المسعر · بالجرام (150 جم)"
    ],
    [
     "c",
     "السعة الحرارية",
     "specific heat capacity · J/(g·°C) or J/(kg·K)",
     "السعة الحرارية النوعية · جول/(جم·°C) أو جول/(كجم·كلفن)"
    ],
    [
     "T_metal, T_water, T_mix",
     "درجات الحرارة",
     "heated metal, initial water, final mixture · °C",
     "المعدن السخن، والمية الأولية، والخليط النهائي · بالدرجة"
    ],
    [
     "W and Q",
     "الشغل والحرارة",
     "work at the crank and heat gained · J",
     "الشغل عند الذراع والحرارة المكتسبة · بالجول"
    ],
    [
     "r and n",
     "نصف القطر واللفات",
     "radius of the brass cylinder · m, and number of crank turns · no unit",
     "نصف قطر أسطوانة النحاس · بالمتر، وعدد لفات الذراع · من غير وحدة"
    ],
    [
     "F2 and F1",
     "القوتين",
     "weight force and balance force · N (50, 3)",
     "قوة الثقل وقوة الميزان · بالنيوتن (50، 3)"
    ],
    [
     "a, h, R",
     "الرموز الثلاثة",
     "centre to one leg · mm, sagitta · mm, radius of curvature · mm",
     "من المركز لرجل · مم، والسهم · مم، ونصف قطر التقوس · مم"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "In the sheet as received the correct option is A in all 25 questions, and the deck says so itself. If your copy shuffles the options, read the text, not the letter.",
   "ar": "في الورقة اللي وصلت الاختيار الصح في الـ25 سؤال كلهم A، والعرض نفسه بيقول كده. لو نسختك الترتيب مختلف، اقرا نص الاختيار مش الحرف."
  }
 ],
 "mistakes": [
  [
   "Adding the temperatures instead of the changes",
   "The balance uses the metal's drop (T_metal − T_mix) against the water's rise (T_mix − T_water), never the raw temperatures.",
   "الاتزان بيستخدم انخفاض المعدن مقابل ارتفاع المية، مش درجات الحرارة نفسها."
  ],
  [
   "Forgetting the factor 2.5",
   "150 ÷ 60 = 2.5, so c_metal = 4.2 × 2.5 × (water rise ÷ metal drop).",
   "150 ÷ 60 = 2.5، يبقى c المعدن = 4.2 × 2.5 × (ارتفاع المية ÷ انخفاض المعدن)."
  ],
  [
   "Writing W without 2πr",
   "One turn moves the band once around the rim, so the path is 2πr and n turns multiply it by n.",
   "اللفة الواحدة بتحرك الشريط لفة على المحيط، فالمسافة 2πr و n لفة بتضربها في n."
  ],
  [
   "Using the weight alone as the force",
   "Only the net force F2 − F1 rubs, so 50 − 3 = 47 N goes into the work law.",
   "القوة الصافية بس هي اللي بتحتك، فـ 50 − 3 = 47 نيوتن تدخل في قانون الشغل."
  ],
  [
   "Measuring a from leg to leg",
   "a is the centre to one leg; the distance between two legs is longer, a√3.",
   "a من المركز لرجل واحدة، والمسافة بين رجلين أطول وبتساوي a√3."
  ],
  [
   "Reading the least count as 1 mm",
   "One turn is 1 mm over 100 divisions, so the least count is 0.01 mm.",
   "اللفة 1 مم على 100 قسمة، فأقل قراية 0.01 مم."
  ]
 ],
 "flash": [
  [
   "What does specific heat capacity mean?",
   "إيه معنى السعة الحرارية النوعية؟",
   "The heat needed to raise 1 g of a material by 1 °C, in J/(g·°C).",
   "الحرارة اللازمة لرفع 1 جم من المادة درجة واحدة، ووحدتها جول/(جم·°C)."
  ],
  [
   "What is the mechanical equivalent of heat?",
   "إيه المكافئ الميكانيكي للحرارة؟",
   "The ratio W ÷ Q; in SI units it comes out exactly 1.00.",
   "نسبة الشغل للحرارة، وفي الوحدات الدولية بتطلع 1.00 بالظبط."
  ],
  [
   "What does a spherometer measure?",
   "السبيروميتر بيقيس إيه؟",
   "The tiny sagitta h, which gives the radius of curvature R = a²/2h + h/2.",
   "السهم الصغير h، ومنه بيطلع نصف القطر R = a²/2h + h/2."
  ]
 ],
 "quiz": [
  {
   "q": "What is c of water in J/(g·°C)?",
   "qAr": "كام c للمية بالجول/(جم·°C)؟",
   "opts": [
    "0.385",
    "1.0",
    "4.2",
    "0.45"
   ],
   "optAr": [
    "0.385",
    "1.0",
    "4.2",
    "0.45"
   ],
   "a": 2,
   "ex": "c_water = 4.2 J/(g·°C) = 4184 J/(kg·K).",
   "exAr": "c للمية = 4.2 جول/(جم·°C) يعني 4184 جول/(كجم·كلفن)."
  },
  {
   "q": "Which metal has the lowest specific heat capacity?",
   "qAr": "أنهي معدن أقل سعة حرارية نوعية؟",
   "opts": [
    "Brass",
    "All equal",
    "Iron",
    "Aluminum"
   ],
   "optAr": [
    "النحاس الأصفر",
    "كلهم متساويين",
    "الحديد",
    "الألومنيوم"
   ],
   "a": 0,
   "ex": "Brass 0.38–0.39 is the lowest, so it gives the smallest rise in the water.",
   "exAr": "النحاس الأصفر 0.38–0.39 هو الأقل، فبيدي أصغر ارتفاع في المية."
  },
  {
   "q": "Why do we subtract F1 from F2 in the work formula?",
   "qAr": "ليه بنطرح F1 من F2 في قانون الشغل؟",
   "opts": [
    "F1 is the mass of the cylinder",
    "F1 is the number of turns",
    "F1 is the opposing pull of the spring balance, so F2 − F1 is the net friction force",
    "F1 is the initial temperature"
   ],
   "optAr": [
    "F1 هي كتلة الأسطوانة",
    "F1 هي عدد اللفات",
    "F1 هي القوة المعاكسة من الميزان الزنبركي، فـ F2 − F1 هي قوة الاحتكاك الصافية",
    "F1 هي درجة الحرارة الأولية"
   ],
   "a": 2,
   "ex": "The band pulls with 50 N and the balance holds back 3 N, so 47 N is what actually rubs.",
   "exAr": "الشريط بيشد 50 نيوتن والميزان بيعاكس 3 نيوتن، فاللي بيحتك فعلاً 47 نيوتن."
  },
  {
   "q": "In SI units, the ratio W/Q equals…",
   "qAr": "في الوحدات الدولية النسبة W/Q بتساوي…",
   "opts": [
    "It depends on n",
    "Exactly 1",
    "4.2",
    "0.24"
   ],
   "optAr": [
    "بتعتمد على عدد اللفات",
    "1 بالظبط",
    "4.2",
    "0.24"
   ],
   "a": 1,
   "ex": "Both work and heat are joules, so W/Q = 1.00; that is the whole point of the experiment.",
   "exAr": "الشغل والحرارة الاتنين بالجول، فالنسبة = 1.00، وده هدف التجربة كلها."
  },
  {
   "q": "What is the mass of the brass cylinder in Section 2?",
   "qAr": "كتلة أسطوانة النحاس في السكشن 2 كام؟",
   "opts": [
    "0.64 kg",
    "5 kg",
    "0.15 kg",
    "0.39 kg"
   ],
   "optAr": [
    "0.64 كجم",
    "5 كجم",
    "0.15 كجم",
    "0.39 كجم"
   ],
   "a": 0,
   "ex": "Brass cylinder m = 0.64 kg; 0.39 kg is the optional aluminum cylinder.",
   "exAr": "أسطوانة النحاس 0.64 كجم، و0.39 كجم دي أسطوانة الألومنيوم الاختيارية."
  },
  {
   "q": "The radius of the brass cylinder in metres is…",
   "qAr": "نصف قطر أسطوانة النحاس بالمتر هو…",
   "opts": [
    "2.25 m",
    "0.225 m",
    "0.64 m",
    "0.0225 m"
   ],
   "optAr": [
    "2.25 م",
    "0.225 م",
    "0.64 م",
    "0.0225 م"
   ],
   "a": 3,
   "ex": "r = 2.25 cm = 0.0225 m; the formula needs metres.",
   "exAr": "نصف القطر 2.25 سم يعني 0.0225 متر، والقانون محتاج المتر."
  },
  {
   "q": "With the leg distance a fixed, a bigger sagitta h means…",
   "qAr": "لو المسافة a ثابتة، سهم h أكبر معناه…",
   "opts": [
    "R stays the same",
    "A smaller radius of curvature R",
    "A bigger radius R",
    "R becomes zero"
   ],
   "optAr": [
    "R يفضل زي ما هو",
    "نصف قطر تقوس R أصغر",
    "R أكبر",
    "R يبقى صفر"
   ],
   "a": 1,
   "ex": "R = a²/(2h) + h/2: a steeper curve belongs to a smaller sphere.",
   "exAr": "من قانون R = a²/(2h) + h/2: الانحناء الأشد بيبقى لدايرة أصغر."
  },
  {
   "q": "Spherometer: 1 mm per revolution, 100 divisions. The least count is…",
   "qAr": "سبيروميتر: 1 مم للفة و100 قسمة. أقل قراية كام؟",
   "opts": [
    "1 mm",
    "0.01 mm",
    "0.1 mm",
    "0.001 mm"
   ],
   "optAr": [
    "1 مم",
    "0.01 مم",
    "0.1 مم",
    "0.001 مم"
   ],
   "a": 1,
   "ex": "Least count = pitch ÷ divisions = 1 ÷ 100 = 0.01 mm.",
   "exAr": "أقل قراية = الخطوة ÷ الأقسام = 1 ÷ 100 = 0.01 مم."
  },
  {
   "q": "In Section 1, the water and each metal block have masses of…",
   "qAr": "في السكشن 1، كتلة المية وكتلة كل قطعة معدن هي…",
   "opts": [
    "Both 100 g",
    "Water 250 g, metal 60 g",
    "Water 150 g, metal 60 g",
    "Water 60 g, metal 150 g"
   ],
   "optAr": [
    "الاتنين 100 جم",
    "المية 250 جم والمعدن 60 جم",
    "المية 150 جم والمعدن 60 جم",
    "المية 60 جم والمعدن 150 جم"
   ],
   "a": 2,
   "ex": "150 g of water in the calorimeter, 60 g for each metal block, and c_water = 4.2.",
   "exAr": "150 جم مية في المسعر و60 جم لكل قطعة معدن، وc للمية 4.2."
  },
  {
   "q": "Doubling the turns n at a steady load does what to W and ΔT?",
   "qAr": "مضاعفة اللفات بنفس الحمل بتعمل إيه في الشغل وارتفاع الحرارة؟",
   "opts": [
    "Both stay the same",
    "Both double",
    "W stays the same, ΔT doubles",
    "W doubles, ΔT halves"
   ],
   "optAr": [
    "الاتنين يفضلوا زي ما هم",
    "الاتنين يتضاعفوا",
    "الشغل ثابت والحرارة تتضاعف",
    "الشغل يتضاعف والحرارة تقل للنص"
   ],
   "a": 1,
   "ex": "W = 2πrn(F2−F1) doubles with n, and ΔT = W ÷ (c·m) doubles with it.",
   "exAr": "الشغل بيتضاعف مع اللفات، والحرارة = الشغل ÷ (c × الكتلة) فبتتضاعف معاه."
  }
 ]
},
"mechanics-l1": {
 "titleAr": "ميكانيكا 1 — من المسافة على المدرج لقانون نيوتن التاني",
 "detail": "Runway 01: Mechanics Lecture 1 — distance and displacement, speed and velocity, acceleration, force, units and conversion, with four solved problems and a ten-question exam",
 "blocks": [
  {
   "t": "lead",
   "en": "Mechanics 1 in five gates: distance and displacement, speed and velocity, acceleration, force, then units and conversion. Every gate has its law, a solved example and the mistake the exam waits for, and the lecture ends with four solved problems and a ten-question exam.",
   "ar": "ميكانيكا 1 في خمس بوابات: المسافة والإزاحة، السرعة والسرعة المتجهة، العجلة، القوة، وبعدين الوحدات والتحويل. كل بوابة فيها القانون، ومثال محلول، والخطأ اللي الامتحان بيستناه، والمحاضرة بتخلص بأربع مسائل محلولة وامتحان عشرة أسئلة."
  },
  {
   "t": "h",
   "en": "The route: five gates",
   "ar": "خريطة المحاضرة: خمس بوابات"
  },
  {
   "t": "steps",
   "items": [
    [
     "Gate 1 — distance and displacement",
     "البوابة 1 — المسافة والإزاحة"
    ],
    [
     "Gate 2 — speed and velocity",
     "البوابة 2 — السرعة والسرعة المتجهة"
    ],
    [
     "Gate 3 — acceleration",
     "البوابة 3 — العجلة"
    ],
    [
     "Gate 4 — force and Newton's second law",
     "البوابة 4 — القوة وقانون نيوتن التاني"
    ],
    [
     "Gate 5 — units and conversion",
     "البوابة 5 — الوحدات والتحويل"
    ],
    [
     "Four problems, then the final exam",
     "أربع مسائل، وبعدين الامتحان النهائي"
    ]
   ]
  },
  {
   "t": "h",
   "en": "What the exam asks first",
   "ar": "الأهم للامتحان"
  },
  {
   "t": "cmp",
   "head": [
    "Weight",
    "The point it tests"
   ],
   "headAr": [
    "الوزن",
    "النقطة اللي بيختبرها"
   ],
   "rows": [
    [
     "★★★",
     "Distance vs displacement: which is the scalar and which is the vector",
     "★★★",
     "المسافة والإزاحة: مين القياسية ومين المتجهة"
    ],
    [
     "★★★",
     "Speed and velocity: both divide by time, only one needs a direction",
     "★★★",
     "السرعة والسرعة المتجهة: الاتنين قسمة على الزمن، وواحد بس محتاج اتجاه"
    ],
    [
     "★★★",
     "Acceleration: the change in velocity over time",
     "★★★",
     "العجلة: التغير في السرعة على الزمن"
    ],
    [
     "★★",
     "Force: Newton's second law, F = m a",
     "★★",
     "القوة: قانون نيوتن التاني، القوة = الكتلة × العجلة"
    ],
    [
     "★★",
     "Units, and the newton written in base units",
     "★★",
     "الوحدات، والنيوتن مكتوب في الوحدات الأساسية"
    ],
    [
     "★★★",
     "km/h to m/s: divide by 3.6",
     "★★★",
     "من كم/ساعة لمتر/ثانية: نقسم على 3.6"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Gate 1: distance and displacement",
   "ar": "البوابة 1: المسافة والإزاحة"
  },
  {
   "t": "fig",
   "src": "m1-path.jpg",
   "cap": "The dashed path is the distance; the straight arrow from start to end is the displacement.",
   "capAr": "المسار المتقطّع هو المسافة، والسهم المستقيم من البداية للنهاية هو الإزاحة."
  },
  {
   "t": "defs",
   "items": [
    [
     "Distance  d",
     "المسافة",
     "Total path length travelled · scalar: magnitude only, no direction · SI unit: the meter (m)",
     "طول المسار الكامل اللي الجسم مشياه · كمية قياسية: مقدار بس من غير اتجاه · وحدة القياس: المتر (m)"
    ],
    [
     "Displacement  s",
     "الإزاحة",
     "Shortest straight line from the start to the end point · vector: magnitude and direction · SI unit: the meter (m)",
     "أقصر مسافة على خط مستقيم من البداية للنهاية · كمية متجهة: مقدار واتجاه · وحدة القياس: المتر (m)"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Aspect",
    "Distance vs displacement"
   ],
   "headAr": [
    "النقطة",
    "المسافة مقابل الإزاحة"
   ],
   "rows": [
    [
     "Quantity",
     "distance = scalar · displacement = vector",
     "الكمية",
     "المسافة قياسية · الإزاحة متجهة"
    ],
    [
     "Depends on",
     "distance = the path taken · displacement = start and end only",
     "بتعتمد على",
     "المسافة = المسار اللي مشيته · الإزاحة = البداية والنهاية بس"
    ],
    [
     "Can it be zero?",
     "distance = only if there is no motion · displacement = yes, when start = end",
     "تساوي صفر؟",
     "المسافة = لو مفيش حركة · الإزاحة = أيوه، لو رجعت لنفس النقطة"
    ],
    [
     "Does it add up?",
     "distance always adds · displacement does not, direction matters",
     "بتتجمع؟",
     "المسافة بتتجمع على طول · الإزاحة لأ، الاتجاه بيفرق"
    ],
    [
     "Unit",
     "both in the meter (m)",
     "الوحدة",
     "الاتنين بالمتر (m)"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Given: walk 3 m forward, then 3 m back",
     "المعطى: مشي 3 متر للأمام، وبعدين 3 متر للخلف"
    ],
    [
     "Distance adds the whole path: 3 + 3 = 6 m",
     "المسافة بتجمع المسار كله: 3 + 3 = 6 متر"
    ],
    [
     "Displacement is start to end: 3 − 3 = 0 m",
     "الإزاحة من البداية للنهاية: 3 − 3 = صفر"
    ],
    [
     "Same start and end point, so the displacement is zero",
     "نفس نقطة البداية والنهاية، فالإزاحة صفر"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Displacement can never be bigger than distance. The straight line between two points is only shorter than the path, or equal to it, so a full round trip gives distance above zero and displacement of zero.",
   "ar": "الإزاحة مش ممكن تكون أكبر من المسافة. الخط المستقيم بين نقطتين إما أقصر من المسار أو يساويه، فلو رجعت لنفس النقطة المسافة أكبر من صفر والإزاحة صفر."
  },
  {
   "t": "h",
   "en": "Gate 2: speed and velocity",
   "ar": "البوابة 2: السرعة والسرعة المتجهة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Speed  v",
     "السرعة",
     "How fast something moves, with no direction · scalar · unit: meter per second (m/s)",
     "بتقيس إزاي الحاجة بتتحرك بسرعة، من غير اتجاه · قياسية · الوحدة: متر/ثانية (m/s)"
    ],
    [
     "Velocity  v",
     "السرعة المتجهة",
     "How fast and in which direction · vector · unit: meter per second (m/s)",
     "إزاي بسرعة وفي أنهي اتجاه · متجهة · الوحدة: متر/ثانية (m/s)"
    ],
    [
     "Speed = distance ÷ time",
     "السرعة = المسافة ÷ الزمن",
     "The numerator is the whole path",
     "البسط هو المسار كله"
    ],
    [
     "Velocity = displacement ÷ time",
     "السرعة المتجهة = الإزاحة ÷ الزمن",
     "The numerator is the straight line, so the direction comes with it",
     "البسط هو الخط المستقيم، فالاتجاه بييجي معاه"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Aspect",
    "Speed vs velocity"
   ],
   "headAr": [
    "النقطة",
    "السرعة مقابل السرعة المتجهة"
   ],
   "rows": [
    [
     "Quantity",
     "speed = scalar · velocity = vector",
     "الكمية",
     "السرعة قياسية · السرعة المتجهة متجهة"
    ],
    [
     "Built from",
     "speed uses distance · velocity uses displacement",
     "مبنية على",
     "السرعة بتستخدم المسافة · المتجهة بتستخدم الإزاحة"
    ],
    [
     "Direction?",
     "speed = no · velocity = yes, always",
     "اتجاه؟",
     "السرعة لأ · المتجهة أيوه، دايمًا"
    ],
    [
     "Unit",
     "both in m/s",
     "الوحدة",
     "الاتنين بمتر/ثانية"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Given: a car travels 150 m in 10 s",
     "المعطى: عربية قطعت 150 متر في 10 ثواني"
    ],
    [
     "Law: speed = distance ÷ time",
     "القانون: السرعة = المسافة ÷ الزمن"
    ],
    [
     "Substitute: 150 m ÷ 10 s = 15 m/s",
     "التعويض: 150 متر ÷ 10 ثانية = 15 متر/ثانية"
    ],
    [
     "Distance in meters and time in seconds, so the answer lands in m/s",
     "المسافة بالمتر والزمن بالثواني، فالناتج بالمتر على الثانية"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "15 m/s is a speed. 15 m/s east is a velocity. Write the direction or you lose the mark, because the two quantities share the same unit and differ only in that arrow.",
   "ar": "15 م/ث دي سرعة، و15 م/ث شرق دي سرعة متجهة. اكتب الاتجاه أو تخسر الدرجة، لأن الكميتين ليهم نفس الوحدة والفرق بينهم هو السهم ده."
  },
  {
   "t": "h",
   "en": "Gate 3: acceleration",
   "ar": "البوابة 3: العجلة"
  },
  {
   "t": "fig",
   "src": "m1-runway.jpg",
   "cap": "On the takeoff roll the velocity goes from 0 to 20 m/s, so the plane has an acceleration.",
   "capAr": "في مشوار الإقلاع السرعة بتزيد من صفر لـ20 متر/ثانية، فالمدرج فيه عجلة."
  },
  {
   "t": "defs",
   "items": [
    [
     "Acceleration  a",
     "العجلة",
     "The rate of change of velocity with time · vector · unit: m/s²",
     "معدل تغير السرعة بالنسبة للزمن · متجهة · الوحدة: متر/ثانية تربيع"
    ],
    [
     "a = (v − u) ÷ t",
     "العجلة = (v − u) ÷ t",
     "Subtract first, then divide by the time",
     "نطرح الأول، وبعدين نقسم على الزمن"
    ],
    [
     "The symbols",
     "الرموز",
     "u = initial velocity · v = final velocity · t = time · a = acceleration",
     "u = السرعة الابتدائية · v = السرعة النهائية · t = الزمن · a = العجلة"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "A car starts from rest and reaches 20 m/s in 5 s: a = (20 − 0) ÷ 5 = 4 m/s²",
     "عربية تبدأ من السكون وتوصل 20 متر/ثانية في 5 ثواني: العجلة = (20 − 0) ÷ 5 = 4 متر/ثانية تربيع"
    ],
    [
     "A runner speeds up from 2 m/s to 10 m/s in 4 s: a = (10 − 2) ÷ 4 = 2 m/s²",
     "لاعب جري زوّد سرعته من 2 لـ10 متر/ثانية في 4 ثواني: العجلة = (10 − 2) ÷ 4 = 2 متر/ثانية تربيع"
    ],
    [
     "\"From rest\" means u = 0, so the first substitution starts from zero",
     "\"من السكون\" معناها إن السرعة الابتدائية = صفر، فالتعويض الأول بيبدأ من صفر"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "The sign of a",
    "What it means"
   ],
   "headAr": [
    "إشارة العجلة",
    "معناها إيه"
   ],
   "rows": [
    [
     "a > 0",
     "speeding up: the velocity grows",
     "a أكبر من صفر",
     "بيتسرع: السرعة بتزيد"
    ],
    [
     "a < 0",
     "slowing down, that is deceleration",
     "a أصغر من صفر",
     "بيبطأ، وده اسمه تباطؤ"
    ],
    [
     "The sign",
     "it says faster or slower, not big or small",
     "الإشارة",
     "بتقول أسرع ولا أبطأ، مش كبير ولا صغير"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Always write v − u, final minus initial. The other order flips the sign of your answer, so a car that speeds up looks like it is braking.",
   "ar": "اكتب دايمًا v − u، النهاية ناقص البداية. الترتيب التاني بيقلب إشارة الناتج، فالعربية اللي بتتسرع تبان كأنها بتفرمل."
  },
  {
   "t": "h",
   "en": "Gate 4: force and Newton's second law",
   "ar": "البوابة 4: القوة وقانون نيوتن التاني"
  },
  {
   "t": "fig",
   "src": "m1-forces.jpg",
   "cap": "Four forces act on the plane: normal force up, weight down, applied force forward, friction backward.",
   "capAr": "أربع قوى بتأثر على الطيارة: قوة السطح لفوق، والوزن لتحت، والقوة المؤثرة لقدام، والاحتكاك لورا."
  },
  {
   "t": "defs",
   "items": [
    [
     "Force  F",
     "القوة",
     "A push or pull that can change an object's state of motion · vector · unit: the newton (N)",
     "دفع أو سحب يقدر يغير حالة حركة الجسم · متجهة · الوحدة: النيوتن (N)"
    ],
    [
     "F = m a",
     "القوة = الكتلة × العجلة",
     "F in newtons, m in kilograms, a in m/s²",
     "القوة بالنيوتن، والكتلة بالكيلوجرام، والعجلة بالمتر/ثانية تربيع"
    ],
    [
     "1 N = 1 kg·m/s²",
     "1 نيوتن = 1 كجم·م/ث²",
     "The newton is a derived unit, built from mass, length and time",
     "النيوتن وحدة مشتقة، مبنية من الكتلة والطول والزمن"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Type of force",
    "What it is"
   ],
   "headAr": [
    "نوع القوة",
    "هي إيه"
   ],
   "rows": [
    [
     "Weight  W = m g",
     "the pull of gravity on the mass",
     "الوزن",
     "قوة الجذب لتحت"
    ],
    [
     "Friction",
     "opposes motion",
     "الاحتكاك",
     "بتقاوم الحركة"
    ],
    [
     "Applied force",
     "a push or a pull",
     "القوة المؤثرة",
     "دفع أو سحب"
    ],
    [
     "Normal force",
     "the support from a surface",
     "قوة السطح",
     "دعم السطح للجسم"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Do not add forces as bare numbers. Each force has a direction, opposite arrows work against each other, so draw the arrow first and then add.",
   "ar": "متجمعش القوى كأرقام مجردة. كل قوة ليها اتجاه، والسهمين المتعاكسين بيشتغلوا ضد بعض، فارسم السهم الأول وبعدين اجمع."
  },
  {
   "t": "h",
   "en": "Gate 5: units and conversion",
   "ar": "البوابة 5: الوحدات والتحويل"
  },
  {
   "t": "cmp",
   "head": [
    "Quantity",
    "Unit and symbol"
   ],
   "headAr": [
    "الكمية",
    "الوحدة والرمز"
   ],
   "rows": [
    [
     "Length / distance",
     "meter · m",
     "الطول / المسافة",
     "المتر · m"
    ],
    [
     "Mass",
     "kilogram · kg",
     "الكتلة",
     "الكيلوجرام · kg"
    ],
    [
     "Time",
     "second · s",
     "الزمن",
     "الثانية · s"
    ],
    [
     "Speed / velocity",
     "meter per second · m/s",
     "السرعة / السرعة المتجهة",
     "متر/ثانية · m/s"
    ],
    [
     "Acceleration",
     "meter per second squared · m/s²",
     "العجلة",
     "متر/ثانية تربيع · m/s²"
    ],
    [
     "Force",
     "newton · N",
     "القوة",
     "النيوتن · N"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Base units",
     "الوحدات الأساسية",
     "Length (m), mass (kg) and time (s): the three everything else is built from",
     "الطول (m) والكتلة (kg) والزمن (s): التلاتة اللي كل حاجة تانية مبنية عليهم"
    ],
    [
     "Derived units",
     "الوحدات المشتقة",
     "m/s, m/s² and the newton are built from the base three",
     "م/ث و م/ث² والنيوتن كلهم مبنيين من التلاتة الأساسيين"
    ],
    [
     "Conversion factors",
     "معاملات التحويل",
     "1 km = 1000 m · 1 m = 100 cm · 1 hour = 3600 s · 1 kg = 1000 g",
     "1 كم = 1000 متر · 1 متر = 100 سم · 1 ساعة = 3600 ثانية · 1 كجم = 1000 جم"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "km/h to m/s: multiply by 1000 and divide by 3600",
     "من كم/ساعة لمتر/ثانية: نضرب في 1000 ونقسم على 3600"
    ],
    [
     "That is the same as dividing by 3.6, so the trick is one division",
     "وده نفسه القسمة على 3.6، فالحيلة قسمة واحدة"
    ],
    [
     "72 km/h ÷ 3.6 = 20 m/s, which is the lecture's own example",
     "72 ÷ 3.6 = 20 متر/ثانية، وده مثال المحاضرة نفسه"
    ],
    [
     "Cancel the units like fractions: km goes with km and h with h, and m/s is what stays",
     "اختصر الوحدات زي الكسور: الكيلومتر يروح مع الكيلومتر والساعة مع الساعة، واللي يفضل هو م/ث"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Write the unit next to every number. If the unit left at the end is m/s, the answer is right, and if it is anything else the arithmetic is wrong even when the number looks reasonable.",
   "ar": "اكتب الوحدة جنب كل رقم. لو الوحدة اللي فاضلة في الآخر م/ث يبقى الإجابة صح، ولو أي حاجة تانية يبقى الحساب غلط حتى لو الرقم شكله معقول."
  },
  {
   "t": "h",
   "en": "The four practice problems, solved",
   "ar": "المسائل الأربعة محلولة"
  },
  {
   "t": "steps",
   "items": [
    [
     "Walk 8 m east, then 3 m west: distance = 8 + 3 = 11 m, displacement = 8 − 3 = 5 m east",
     "مشي 8 متر شرق وبعدين 3 متر غرب: المسافة = 8 + 3 = 11 متر، والإزاحة = 8 − 3 = 5 متر شرق"
    ],
    [
     "150 m in 10 s: speed = 150 ÷ 10 = 15 m/s",
     "150 متر في 10 ثواني: السرعة = 150 ÷ 10 = 15 متر/ثانية"
    ],
    [
     "From 2 m/s to 10 m/s in 4 s: a = (10 − 2) ÷ 4 = 2 m/s², positive so the runner was speeding up",
     "من 2 لـ10 متر/ثانية في 4 ثواني: العجلة = (10 − 2) ÷ 4 = 2 متر/ثانية تربيع، موجبة يعني اللاعب كان بيتسرع"
    ],
    [
     "90 km/h to m/s: 90 ÷ 3.6 = 25 m/s",
     "90 كم/ساعة لمتر/ثانية: 90 ÷ 3.6 = 25 متر/ثانية"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Definitions bank",
   "ar": "بنك التعريفات"
  },
  {
   "t": "defs",
   "items": [
    [
     "Distance",
     "المسافة",
     "Total path length travelled — scalar, in meters",
     "طول المسار الكامل — قياسية، بالمتر"
    ],
    [
     "Displacement",
     "الإزاحة",
     "Shortest straight line from start to end — vector, in meters",
     "أقصر خط مستقيم من البداية للنهاية — متجهة، بالمتر"
    ],
    [
     "Speed",
     "السرعة",
     "How fast, with no direction — scalar, in m/s",
     "إزاي بسرعة، من غير اتجاه — قياسية، بمتر/ثانية"
    ],
    [
     "Velocity",
     "السرعة المتجهة",
     "How fast and in which direction — vector, in m/s",
     "إزاي بسرعة وفي أنهي اتجاه — متجهة، بمتر/ثانية"
    ],
    [
     "Acceleration",
     "العجلة",
     "Rate of change of velocity with time — vector, in m/s²",
     "معدل تغير السرعة بالنسبة للزمن — متجهة، بمتر/ثانية تربيع"
    ],
    [
     "Force",
     "القوة",
     "A push or pull that changes motion — vector, in newtons",
     "دفع أو سحب بيغير الحركة — متجهة، بالنيوتن"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Formulas bank",
   "ar": "بنك القوانين"
  },
  {
   "t": "cmp",
   "head": [
    "Quantity",
    "Law"
   ],
   "headAr": [
    "الكمية",
    "القانون"
   ],
   "rows": [
    [
     "Speed",
     "v = distance ÷ time · m/s",
     "السرعة",
     "المسافة ÷ الزمن · م/ث"
    ],
    [
     "Velocity",
     "v = displacement ÷ time · m/s",
     "السرعة المتجهة",
     "الإزاحة ÷ الزمن · م/ث"
    ],
    [
     "Acceleration",
     "a = (v − u) ÷ t · m/s²",
     "العجلة",
     "(v − u) ÷ t · م/ث²"
    ],
    [
     "Force",
     "F = m a · newton",
     "القوة",
     "القوة = الكتلة × العجلة · نيوتن"
    ],
    [
     "Weight",
     "W = m g · newton",
     "الوزن",
     "الوزن = الكتلة × عجلة الجذب · نيوتن"
    ],
    [
     "km/h to m/s",
     "divide by 3.6",
     "من كم/ساعة لمتر/ثانية",
     "نقسم على 3.6"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Saying displacement can be bigger than distance",
   "The straight line between two points is at most as long as the path, so displacement is always smaller than or equal to distance.",
   "الخط المستقيم بين نقطتين أطول ما يكون بيساوي المسار، فالإزاحة دايمًا أصغر من المسافة أو تساويها."
  ],
  [
   "Giving a velocity with no direction",
   "Speed is a number only; velocity needs the direction too, and that arrow is the whole difference.",
   "السرعة عدد بس، والسرعة المتجهة محتاجة الاتجاه كمان، والسهم ده هو الفرق كله."
  ],
  [
   "Writing u − v instead of v − u",
   "Final minus initial, always in that order, or the sign of the acceleration flips.",
   "النهاية ناقص البداية، بالترتيب ده دايمًا، وإلا إشارة العجلة بتتقلب."
  ],
  [
   "Adding forces as bare numbers",
   "Each force has a direction, and opposite arrows work against each other, so draw them first.",
   "كل قوة ليها اتجاه، والسهمين المتعاكسين بيشتغلوا ضد بعض، فارسمهم الأول."
  ],
  [
   "Forgetting to divide by 3.6",
   "km/h becomes m/s by dividing by 3.6, which is the same as multiplying by 1000 and dividing by 3600.",
   "من كم/ساعة لمتر/ثانية بنقسم على 3.6، وده نفسه الضرب في 1000 والقسمة على 3600."
  ],
  [
   "Reading a negative acceleration as a small one",
   "The sign is not a size: positive means speeding up and negative means slowing down.",
   "الإشارة مش حجم: موجبة يعني بيتسرع، وسالبة يعني بيبطأ."
  ]
 ],
 "flash": [
  [
   "What is the difference between distance and displacement?",
   "إيه الفرق بين المسافة والإزاحة؟",
   "Distance is the total path length, a scalar in meters. Displacement is the shortest straight line from start to end, a vector in meters.",
   "المسافة طول المسار كله، قياسية بالمتر. والإزاحة أقصر خط مستقيم من البداية للنهاية، متجهة بالمتر."
  ],
  [
   "Which quantity needs a direction, speed or velocity?",
   "مين اللي محتاج اتجاه: السرعة ولا السرعة المتجهة؟",
   "Velocity. Speed is distance over time, velocity is displacement over time, and both are in m/s.",
   "السرعة المتجهة. السرعة مسافة على زمن، والسرعة المتجهة إزاحة على زمن، والاتنين بمتر/ثانية."
  ],
  [
   "What does a negative acceleration mean?",
   "العجلة السالبة معناها إيه؟",
   "The body is slowing down. Acceleration is the rate of change of velocity, in m/s².",
   "الجسم بيبطأ. والعجلة هي معدل تغير السرعة، ووحدتها متر/ثانية تربيع."
  ],
  [
   "What is the unit of force, and what is it made of?",
   "وحدة القوة إيه، ومبنية من إيه؟",
   "The newton, and 1 N = 1 kg·m/s²: a derived unit built from mass, length and time.",
   "النيوتن، و 1 نيوتن = 1 كجم·م/ث²: وحدة مشتقة مبنية من الكتلة والطول والزمن."
  ]
 ],
 "quiz": [
  {
   "q": "Distance is a…",
   "qAr": "المسافة هي…",
   "opts": [
    "scalar quantity",
    "unit of time",
    "force",
    "vector quantity"
   ],
   "optAr": [
    "كمية قياسية",
    "وحدة زمن",
    "قوة",
    "كمية متجهة"
   ],
   "a": 0,
   "ex": "Distance has magnitude only, so it is a scalar.",
   "exAr": "المسافة ليها مقدار بس، فهي كمية قياسية."
  },
  {
   "q": "The SI unit of displacement is…",
   "qAr": "وحدة الإزاحة في النظام الدولي هي…",
   "opts": [
    "m/s",
    "newton (N)",
    "meter (m)",
    "second (s)"
   ],
   "optAr": [
    "م/ث",
    "النيوتن (N)",
    "المتر (m)",
    "الثانية (s)"
   ],
   "a": 2,
   "ex": "Displacement and distance are both measured in meters.",
   "exAr": "الإزاحة والمسافة الاتنين بالمتر."
  },
  {
   "q": "Speed equals…",
   "qAr": "السرعة تساوي…",
   "opts": [
    "distance divided by time",
    "time divided by distance",
    "force times time",
    "displacement divided by time"
   ],
   "optAr": [
    "المسافة ÷ الزمن",
    "الزمن ÷ المسافة",
    "القوة × الزمن",
    "الإزاحة ÷ الزمن"
   ],
   "a": 0,
   "ex": "Speed uses distance; velocity is the one that uses displacement.",
   "exAr": "السرعة بتستخدم المسافة، والسرعة المتجهة هي اللي بتستخدم الإزاحة."
  },
  {
   "q": "Which one needs a direction?",
   "qAr": "مين اللي محتاج اتجاه؟",
   "opts": [
    "speed",
    "velocity",
    "mass",
    "distance"
   ],
   "optAr": [
    "السرعة",
    "السرعة المتجهة",
    "الكتلة",
    "المسافة"
   ],
   "a": 1,
   "ex": "Velocity is a vector, so it needs a direction.",
   "exAr": "السرعة المتجهة كمية متجهة، فمحتاجة اتجاه."
  },
  {
   "q": "A car goes from 0 to 20 m/s in 5 s. Its acceleration is…",
   "qAr": "عربية من صفر لـ20 م/ث في 5 ثواني. العجلة كام؟",
   "opts": [
    "100 m/s²",
    "0.25 m/s²",
    "5 m/s²",
    "4 m/s²"
   ],
   "optAr": [
    "100 م/ث²",
    "0.25 م/ث²",
    "5 م/ث²",
    "4 م/ث²"
   ],
   "a": 3,
   "ex": "(20 − 0) ÷ 5 = 4 m/s².",
   "exAr": "(20 − 0) ÷ 5 = 4 متر/ثانية تربيع."
  },
  {
   "q": "Negative acceleration means the body is…",
   "qAr": "العجلة السالبة معناها إن الجسم…",
   "opts": [
    "not moving",
    "weightless",
    "speeding up",
    "slowing down"
   ],
   "optAr": [
    "مش بيتحرك",
    "من غير وزن",
    "بيتسرع",
    "بيبطأ"
   ],
   "a": 3,
   "ex": "A negative sign means deceleration: the body is slowing down.",
   "exAr": "الإشارة السالبة معناها تباطؤ: الجسم بيبطأ."
  },
  {
   "q": "The SI unit of force is the…",
   "qAr": "وحدة القوة في النظام الدولي هي…",
   "opts": [
    "watt (W)",
    "joule (J)",
    "newton (N)",
    "kilogram (kg)"
   ],
   "optAr": [
    "الوات (W)",
    "الجول (J)",
    "النيوتن (N)",
    "الكيلوجرام (kg)"
   ],
   "a": 2,
   "ex": "Force is measured in newtons, and the newton is a derived unit.",
   "exAr": "القوة بتتقاس بالنيوتن، والنيوتن وحدة مشتقة."
  },
  {
   "q": "1 newton equals…",
   "qAr": "النيوتن الواحد يساوي…",
   "opts": [
    "1 m/s²",
    "1 kg·m/s",
    "1 kg·m/s²",
    "1 kg/m"
   ],
   "optAr": [
    "1 م/ث²",
    "1 كجم·م/ث",
    "1 كجم·م/ث²",
    "1 كجم/م"
   ],
   "a": 2,
   "ex": "A newton is a kilogram times a meter per second squared.",
   "exAr": "النيوتن = كيلوجرام × متر على الثانية تربيع."
  },
  {
   "q": "72 km/h in m/s is…",
   "qAr": "72 كم/ساعة تساوي كام متر/ثانية؟",
   "opts": [
    "72 m/s",
    "7.2 m/s",
    "20 m/s",
    "200 m/s"
   ],
   "optAr": [
    "72 م/ث",
    "7.2 م/ث",
    "20 م/ث",
    "200 م/ث"
   ],
   "a": 2,
   "ex": "72 ÷ 3.6 = 20 m/s.",
   "exAr": "72 ÷ 3.6 = 20 متر/ثانية."
  },
  {
   "q": "Weight is given by…",
   "qAr": "الوزن بيتحسب بـ…",
   "opts": [
    "W = m g",
    "W = F t",
    "W = m a",
    "W = m ÷ g"
   ],
   "optAr": [
    "W = m g",
    "W = F t",
    "W = m a",
    "W = m ÷ g"
   ],
   "a": 0,
   "ex": "Weight is the mass times the acceleration of gravity.",
   "exAr": "الوزن = الكتلة × عجلة الجذب."
  }
 ]
},
"mechanics-l2": {
 "titleAr": "ميكانيكا 2 — القوى وتحليلها",
 "detail": "Summit Line: Mechanics Lecture 2 — what a force is, the four forces, components, the free-body diagram, flat and 30° slope problems, with three solved practice problems and a ten-question exam",
 "blocks": [
  {
   "t": "lead",
   "en": "Lecture 2 in five stations: what a force is, the four common forces, splitting a tilted force into components, the free-body diagram, and the two worked problems — a box on a flat surface and a box on a 30° slope. Every station has its law, a solved example and the mistake that costs marks.",
   "ar": "المحاضرة التانية في خمس محطات: إيه هي القوة، والقوى الأربعة الشائعة، وتحليل القوة المائلة لمركبتين، ومخطط الجسم الحر، والمسألتين المحلولتين — صندوق على سطح مستوي وصندوق على منحدر 30 درجة. كل محطة فيها القانون، ومثال محلول، والخطأ اللي بيضيع درجات."
  },
  {
   "t": "h",
   "en": "The route: five stations",
   "ar": "خريطة المحاضرة: خمس محطات"
  },
  {
   "t": "steps",
   "items": [
    [
     "Station 1 — what is a force",
     "المحطة 1 — إيه هي القوة"
    ],
    [
     "Station 2 — the four common forces",
     "المحطة 2 — القوى الأربعة الشائعة"
    ],
    [
     "Station 3 — resolving a force",
     "المحطة 3 — تحليل القوة"
    ],
    [
     "Station 4 — the free-body diagram",
     "المحطة 4 — مخطط الجسم الحر"
    ],
    [
     "Station 5 — the worked problems",
     "المحطة 5 — المسائل المحلولة"
    ],
    [
     "Banks and the final exam",
     "البنوك والامتحان النهائي"
    ]
   ]
  },
  {
   "t": "h",
   "en": "What the exam asks first",
   "ar": "الأهم للامتحان"
  },
  {
   "t": "cmp",
   "head": [
    "Weight",
    "The point it tests"
   ],
   "headAr": [
    "الوزن",
    "النقطة اللي بيختبرها"
   ],
   "rows": [
    [
     "★★★",
     "What a force is, and its unit",
     "★★★",
     "إيه هي القوة، ووحدتها"
    ],
    [
     "★★★",
     "Newton's second law, ΣF = m × a",
     "★★★",
     "قانون نيوتن التاني، القوة المحصلة = الكتلة × العجلة"
    ],
    [
     "★★★",
     "The four forces: W, N, f, T",
     "★★★",
     "القوى الأربعة: الوزن والعمودية والاحتكاك والشد"
    ],
    [
     "★★★",
     "Resolving a force into Fx and Fy",
     "★★★",
     "تحليل القوة لمركبتين"
    ],
    [
     "★★",
     "The free-body diagram steps",
     "★★",
     "خطوات مخطط الجسم الحر"
    ],
    [
     "★★★",
     "Flat surface and slope problems",
     "★★★",
     "مسائل السطح المستوي والمنحدر"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Station 1: what is a force",
   "ar": "المحطة 1: إيه هي القوة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Force  F",
     "القوة",
     "A push or a pull that can change the motion or the shape of an object · a vector: magnitude and direction · unit: the newton (N)",
     "دفع أو سحب بيقدر يغير حركة الجسم أو شكله · كمية متجهة: مقدار واتجاه · الوحدة: النيوتن (N)"
    ],
    [
     "The net force  ΣF",
     "القوة المحصلة",
     "The sum of every force acting on the object, and the only thing that changes its motion",
     "مجموع كل القوى المؤثرة على الجسم، وهي الحاجة الوحيدة اللي بتغير حركته"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Newton's second law: ΣF = m × a",
     "قانون نيوتن التاني: القوة المحصلة = الكتلة × العجلة"
    ],
    [
     "Add the forces first, then divide by the mass: a = ΣF ÷ m",
     "اجمع القوى الأول، وبعدين اقسم على الكتلة: العجلة = المحصلة ÷ الكتلة"
    ],
    [
     "ΣF in newtons, m in kilograms, a in m/s²",
     "المحصلة بالنيوتن، والكتلة بالكيلوجرام، والعجلة بالمتر/ثانية تربيع"
    ],
    [
     "Bigger net force means bigger acceleration for the same mass",
     "قوة محصلة أكبر معناها عجلة أكبر لنفس الكتلة"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Force is not mass. Mass is in kilograms and force is in newtons, so a 10 kg box is not a 10 N force, and writing kg where N belongs makes the whole answer wrong.",
   "ar": "القوة مش الكتلة. الكتلة بالكيلوجرام والقوة بالنيوتن، فصندوق 10 كجم مش قوة 10 نيوتن، ولو كتبت كجم مكان نيوتن الإجابة كلها تبقى غلط."
  },
  {
   "t": "h",
   "en": "Station 2: the four common forces",
   "ar": "المحطة 2: القوى الأربعة الشائعة"
  },
  {
   "t": "fig",
   "src": "m2-four-forces.jpg",
   "cap": "One object, four arrows: the normal force up, the weight down, tension forward and friction backward.",
   "capAr": "جسم واحد وأربع أسهم: العمودية لفوق، والوزن لتحت، والشد لقدام، والاحتكاك لورا."
  },
  {
   "t": "defs",
   "items": [
    [
     "Weight  W",
     "الوزن",
     "The pull of the Earth on the object, always downward · W = m·g with g ≈ 9.8 m/s²",
     "شد الأرض للجسم، دايمًا لتحت · الوزن = الكتلة × g و g حوالي 9.8 متر/ثانية تربيع"
    ],
    [
     "Normal force  N",
     "القوة العمودية",
     "The surface pushing back on the object, perpendicular to the surface · on a flat surface it balances the weight",
     "السطح بيرد على الجسم بقوة عمودية عليه · وعلى سطح مستوي بتوازن الوزن"
    ],
    [
     "Friction  f",
     "الاحتكاك",
     "Opposes the motion between two surfaces, acting along them against the motion",
     "بيقاوم الحركة بين سطحين، وبيأثر على السطحين عكس الحركة"
    ],
    [
     "Tension  T",
     "الشد",
     "A pull along a rope or a cable, towards the rope itself",
     "سحب على طول حبل أو سلك، ناحية الحبل نفسه"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Force",
    "Direction and law"
   ],
   "headAr": [
    "القوة",
    "الاتجاه والقانون"
   ],
   "rows": [
    [
     "Weight  W",
     "downward · W = m·g",
     "الوزن",
     "لتحت · الوزن = الكتلة × g"
    ],
    [
     "Normal  N",
     "perpendicular to the surface · no formula of its own",
     "العمودية",
     "عمودية على السطح · من غير قانون خاص"
    ],
    [
     "Friction  f",
     "against the motion · between two surfaces",
     "الاحتكاك",
     "عكس الحركة · بين سطحين"
    ],
    [
     "Tension  T",
     "along the rope or cable · a pull",
     "الشد",
     "على طول الحبل أو السلك · سحب"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Station 3: resolving a force",
   "ar": "المحطة 3: تحليل القوة لمركبتين"
  },
  {
   "t": "fig",
   "src": "m2-components.jpg",
   "cap": "A 100 N force at 30° above the horizontal splits into 86.6 N across and 50 N up.",
   "capAr": "قوة 100 نيوتن بزاوية 30 درجة فوق الأفقي بتتقسم لـ86.6 نيوتن أفقي و50 نيوتن رأسي."
  },
  {
   "t": "defs",
   "items": [
    [
     "Horizontal component  Fx",
     "المركبة الأفقية",
     "Fx = F cos θ, where θ is measured from the horizontal",
     "المركبة الأفقية = القوة × جيب تمام الزاوية، والزاوية من الأفقي"
    ],
    [
     "Vertical component  Fy",
     "المركبة الرأسية",
     "Fy = F sin θ, the part of the force along the vertical",
     "المركبة الرأسية = القوة × جيب الزاوية، الجزء الرأسي من القوة"
    ],
    [
     "The two together",
     "المركبتين مع بعض",
     "They do the same job as the one tilted force, at right angles to each other",
     "بيعملوا نفس شغل القوة المائلة، ومتعامدتين على بعض"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Given F = 100 N at θ = 30° above the horizontal",
     "المعطى: قوة 100 نيوتن بزاوية 30 درجة فوق الأفقي"
    ],
    [
     "Fx = 100 × cos 30° = 100 × 0.866 = 86.6 N",
     "المركبة الأفقية = 100 × 0.866 = 86.6 نيوتن"
    ],
    [
     "Fy = 100 × sin 30° = 100 × 0.5 = 50 N",
     "المركبة الرأسية = 100 × 0.5 = 50 نيوتن"
    ],
    [
     "The two are at right angles and rebuild the same force",
     "المركبتين متعامدتين وبيرجعوا نفس القوة الأصلية"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Do not swap sin and cos. With the angle measured from the horizontal, the horizontal part takes cos and the vertical takes sin; swapping them gives 50 N instead of 86.6 N for the same force.",
   "ar": "ماتبدلش الجيب بجيب التمام. الزاوية من الأفقي، فالأفقي بياخد جيب التمام والرأسي بياخد الجيب؛ والتبديل بيدي 50 بدل 86.6 لنفس القوة."
  },
  {
   "t": "h",
   "en": "Station 4: the free-body diagram",
   "ar": "المحطة 4: مخطط الجسم الحر"
  },
  {
   "t": "steps",
   "items": [
    [
     "Draw the object as a simple box",
     "ارسم الجسم على شكل مربع بسيط"
    ],
    [
     "Draw every force acting on it as an arrow",
     "ارسم كل قوة مؤثرة عليه على شكل سهم"
    ],
    [
     "Choose the x and y axes, then resolve any tilted force",
     "اختار محورين، وحلل أي قوة مائلة"
    ],
    [
     "Apply ΣFx = m·ax and ΣFy = m·ay, one equation per axis",
     "طبق معادلة كل محور على حدة"
    ]
   ]
  },
  {
   "t": "text",
   "en": "Draw all the forces first and calculate after. If you start calculating before the arrows are on the page, a force goes missing and the answer goes with it.",
   "ar": "ارسم كل القوى الأول والحساب بعد كده. لو بدأت تحسب قبل ما الأسهم تترسم، قوة بتغيب والإجابة بتغيب معاها."
  },
  {
   "t": "h",
   "en": "Station 5: the two worked problems",
   "ar": "المحطة 5: المسألتين المحلولتين"
  },
  {
   "t": "fig",
   "src": "m2-slope.jpg",
   "cap": "On a 30° slope the weight splits into 49 N along the slope and 84.9 N into it, and the normal force equals the second part.",
   "capAr": "على منحدر 30 درجة الوزن بيتقسم لـ49 نيوتن على المنحدر و84.9 نيوتن عمودي عليه، والعمودية بتساوي الجزء التاني."
  },
  {
   "t": "steps",
   "items": [
    [
     "Flat: m = 10 kg, push 30 N, friction 10 N",
     "المستوي: الكتلة 10 كجم، دفع 30 نيوتن، احتكاك 10 نيوتن"
    ],
    [
     "N = W = 10 × 9.8 = 98 N, and the vertical forces cancel",
     "العمودية = الوزن = 98 نيوتن، والقوى الرأسية بيلغي بعضها"
    ],
    [
     "ΣFx = 30 − 10 = 20 N, so a = 20 ÷ 10 = 2 m/s²",
     "المحصلة الأفقية = 30 − 10 = 20 نيوتن، فالعجلة = 20 ÷ 10 = 2 متر/ثانية تربيع"
    ],
    [
     "Slope: on a smooth 30° slope, W sin 30° = 98 × 0.5 = 49 N pulls it down",
     "المنحدر: على منحدر أملس 30 درجة، مركبة الوزن على السطح = 98 × 0.5 = 49 نيوتن بتشده لتحت"
    ],
    [
     "N = W cos 30° ≈ 84.9 N, and a = 49 ÷ 10 = 4.9 m/s²",
     "العمودية = 84.9 نيوتن، والعجلة = 49 ÷ 10 = 4.9 متر/ثانية تربيع"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Aspect",
    "Flat surface vs 30° slope"
   ],
   "headAr": [
    "النقطة",
    "السطح المستوي مقابل منحدر 30 درجة"
   ],
   "rows": [
    [
     "Normal force",
     "flat: N = W = 98 N · slope: N = W cos θ = 84.9 N",
     "القوة العمودية",
     "مستوي: العمودية = الوزن = 98 · منحدر: العمودية = 84.9"
    ],
    [
     "Force along the motion",
     "flat: 30 − 10 = 20 N · slope: W sin θ = 49 N",
     "القوة في اتجاه الحركة",
     "مستوي: 20 نيوتن · منحدر: 49 نيوتن"
    ],
    [
     "Acceleration",
     "flat: 2 m/s² · slope: 4.9 m/s²",
     "العجلة",
     "مستوي: 2 · منحدر: 4.9"
    ],
    [
     "What drives it",
     "flat: the push minus the friction · slope: the weight part alone",
     "اللي بيحركه",
     "مستوي: الدفع ناقص الاحتكاك · منحدر: مركبة الوزن بس"
    ]
   ]
  },
  {
   "t": "h",
   "en": "The practice problems, solved",
   "ar": "مسائل التدريب محلولة"
  },
  {
   "t": "steps",
   "items": [
    [
     "m = 4 kg, push 20 N, friction 4 N: ΣF = 16 N, so a = 16 ÷ 4 = 4 m/s²",
     "كتلة 4 كجم، دفع 20 نيوتن، احتكاك 4 نيوتن: المحصلة 16، فالعجلة = 4 متر/ثانية تربيع"
    ],
    [
     "F = 80 N at 30°: Fx = 80 × 0.866 = 69.3 N, Fy = 80 × 0.5 = 40.0 N",
     "قوة 80 نيوتن بزاوية 30: الأفقية 69.3 نيوتن، والرأسية 40.0 نيوتن"
    ],
    [
     "m = 5 kg on a smooth 30° slope: W sin 30° = 49 N, so a = 49 ÷ 5 = 9.8 m/s²",
     "كتلة 5 كجم على منحدر أملس 30: مركبة الوزن 49 نيوتن، فالعجلة = 49 ÷ 5 = 9.8 متر/ثانية تربيع"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Definitions bank",
   "ar": "بنك التعريفات"
  },
  {
   "t": "defs",
   "items": [
    [
     "Force",
     "القوة",
     "A push or a pull that can change the motion or the shape of an object",
     "دفع أو سحب بيقدر يغير حركة الجسم أو شكله"
    ],
    [
     "Weight",
     "الوزن",
     "The pull of the Earth on the object, always downward, W = m·g",
     "شد الأرض للجسم، دايمًا لتحت، والوزن = الكتلة × g"
    ],
    [
     "Normal force",
     "القوة العمودية",
     "The surface pushing back, perpendicular to the surface",
     "رد السطح على الجسم، عمودي على السطح"
    ],
    [
     "Friction",
     "الاحتكاك",
     "Opposes the motion between two surfaces",
     "بيقاوم الحركة بين سطحين"
    ],
    [
     "Tension",
     "الشد",
     "A pull along a rope or a cable",
     "سحب على طول حبل أو سلك"
    ],
    [
     "Component",
     "المركبة",
     "The part of a force along one axis, Fx or Fy",
     "جزء القوة على أحد المحورين"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Formulas bank",
   "ar": "بنك القوانين"
  },
  {
   "t": "cmp",
   "head": [
    "Law",
    "What it gives"
   ],
   "headAr": [
    "القانون",
    "بيدي إيه"
   ],
   "rows": [
    [
     "ΣF = m × a",
     "the net force on the object",
     "القوة المحصلة = الكتلة × العجلة",
     "القوة المحصلة على الجسم"
    ],
    [
     "W = m·g",
     "the weight, with g ≈ 9.8 m/s²",
     "الوزن = الكتلة × g",
     "الوزن، و g حوالي 9.8"
    ],
    [
     "Fx = F cos θ",
     "the horizontal part",
     "المركبة الأفقية",
     "الجزء الأفقي"
    ],
    [
     "Fy = F sin θ",
     "the vertical part",
     "المركبة الرأسية",
     "الجزء الرأسي"
    ],
    [
     "N = W = m·g",
     "the normal force on a flat surface",
     "على سطح مستوي",
     "العمودية = الوزن"
    ],
    [
     "N = W cos θ",
     "the normal force on a slope",
     "على منحدر",
     "العمودية = مركبة الوزن العمودية"
    ],
    [
     "W sin θ",
     "the part of the weight along a slope",
     "على المنحدر",
     "مركبة الوزن على السطح"
    ],
    [
     "ΣFx = m·ax , ΣFy = m·ay",
     "one equation for each axis",
     "معادلة لكل محور",
     "معادلة لكل محور على حدة"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Writing a force in kilograms",
   "Mass is in kilograms and force is in newtons; a 10 kg box is not a 10 N force.",
   "الكتلة بالكيلوجرام والقوة بالنيوتن؛ صندوق 10 كجم مش قوة 10 نيوتن."
  ],
  [
   "Swapping sin and cos",
   "With the angle from the horizontal, Fx takes cos and Fy takes sin. Swapping them gives 50 N instead of 86.6 N.",
   "الزاوية من الأفقي، فالأفقي بياخد جيب التمام والرأسي الجيب. التبديل بيدي 50 بدل 86.6."
  ],
  [
   "Forgetting that N changes on a slope",
   "On a slope N = W cos θ, not W. For 98 N at 30° that is 84.9 N.",
   "على المنحدر العمودية = الوزن × جيب تمام الزاوية، مش الوزن. لـ98 نيوتن على 30 درجة تطلع 84.9."
  ],
  [
   "Calculating before drawing the arrows",
   "A free-body diagram comes first: box, every force, axes, then the law.",
   "مخطط الجسم الحر الأول: مربع، وكل القوى، ومحاور، وبعدين القانون."
  ],
  [
   "Cancelling the weight against nothing on a slope",
   "W sin θ has nothing to cancel it on a smooth slope, which is exactly why the box slides.",
   "مركبة الوزن على المنحدر مش معاها حاجة تلغيها على منحدر أملس، وده بالظبط سبب انزلاق الصندوق."
  ]
 ],
 "flash": [
  [
   "What is Newton's second law?",
   "إيه قانون نيوتن التاني؟",
   "ΣF = m × a: the net force equals the mass times the acceleration, with ΣF in newtons.",
   "القوة المحصلة = الكتلة × العجلة، والقوة بالنيوتن."
  ],
  [
   "What is the weight of 10 kg?",
   "وزن 10 كجم كام؟",
   "W = m·g = 10 × 9.8 = 98 N, always downward.",
   "الوزن = 10 × 9.8 = 98 نيوتن، ودايمًا لتحت."
  ],
  [
   "Which force is perpendicular to the surface?",
   "أنهي قوة عمودية على السطح؟",
   "The normal force N, and on a flat surface it equals the weight.",
   "القوة العمودية، وعلى سطح مستوي بتساوي الوزن."
  ],
  [
   "How do you split a force?",
   "إزاي تحلل قوة؟",
   "Fx = F cos θ and Fy = F sin θ, with θ measured from the horizontal.",
   "الأفقية = القوة × جيب تمام الزاوية، والرأسية بالجيب، والزاوية من الأفقي."
  ],
  [
   "What are the four steps of a free-body diagram?",
   "إيه خطوات مخطط الجسم الحر الأربعة؟",
   "Box, an arrow for every force, axes and resolution, then the law on each axis.",
   "مربع، وسهم لكل قوة، ومحاور وتحليل، وبعدين القانون على كل محور."
  ]
 ],
 "quiz": [
  {
   "q": "What is the unit of force?",
   "qAr": "وحدة قياس القوة إيه؟",
   "opts": [
    "kilogram",
    "newton",
    "meter",
    "second"
   ],
   "optAr": [
    "الكيلوجرام",
    "النيوتن",
    "المتر",
    "الثانية"
   ],
   "a": 1,
   "ex": "Force is measured in newtons.",
   "exAr": "القوة بتتقاس بالنيوتن."
  },
  {
   "q": "A force is a vector, so it has",
   "qAr": "القوة متجهة، يعني لها",
   "opts": [
    "direction only",
    "magnitude and direction",
    "magnitude only",
    "mass and weight"
   ],
   "optAr": [
    "اتجاه بس",
    "مقدار واتجاه",
    "مقدار بس",
    "كتلة ووزن"
   ],
   "a": 1,
   "ex": "A vector carries both a magnitude and a direction.",
   "exAr": "الكمية المتجهة ليها مقدار واتجاه."
  },
  {
   "q": "Which force always points downward?",
   "qAr": "أنهي قوة دايمًا لتحت؟",
   "opts": [
    "tension",
    "normal force",
    "weight",
    "friction"
   ],
   "optAr": [
    "الشد",
    "القوة العمودية",
    "الوزن",
    "الاحتكاك"
   ],
   "a": 2,
   "ex": "Weight is the pull of the Earth, so it always points down.",
   "exAr": "الوزن شد الأرض، فدايمًا لتحت."
  },
  {
   "q": "On a flat surface, the normal force equals",
   "qAr": "على سطح مستوي، العمودية بتساوي",
   "opts": [
    "zero",
    "the push",
    "friction",
    "the weight"
   ],
   "optAr": [
    "صفر",
    "الدفع",
    "الاحتكاك",
    "الوزن"
   ],
   "a": 3,
   "ex": "On a flat surface N = W = m·g.",
   "exAr": "على سطح مستوي العمودية = الوزن."
  },
  {
   "q": "F = 100 N at 30 degrees. What is Fx?",
   "qAr": "قوة 100 نيوتن بزاوية 30. المركبة الأفقية كام؟",
   "opts": [
    "86.6 N",
    "30 N",
    "50 N",
    "100 N"
   ],
   "optAr": [
    "86.6 نيوتن",
    "30 نيوتن",
    "50 نيوتن",
    "100 نيوتن"
   ],
   "a": 0,
   "ex": "Fx = 100 × cos 30 = 86.6 N.",
   "exAr": "المركبة الأفقية = 100 × 0.866 = 86.6 نيوتن."
  },
  {
   "q": "For the same force, what is Fy?",
   "qAr": "لنفس القوة، المركبة الرأسية كام؟",
   "opts": [
    "86.6 N",
    "50 N",
    "zero",
    "100 N"
   ],
   "optAr": [
    "86.6 نيوتن",
    "50 نيوتن",
    "صفر",
    "100 نيوتن"
   ],
   "a": 1,
   "ex": "Fy = 100 × sin 30 = 50 N.",
   "exAr": "المركبة الرأسية = 100 × 0.5 = 50 نيوتن."
  },
  {
   "q": "What is the first step of a free-body diagram?",
   "qAr": "أول خطوة في مخطط الجسم الحر إيه؟",
   "opts": [
    "calculate a",
    "draw the object as a box",
    "pick the answer",
    "draw the net force"
   ],
   "optAr": [
    "احسب العجلة",
    "ارسم الجسم مربع",
    "اختار الإجابة",
    "ارسم القوة المحصلة"
   ],
   "a": 1,
   "ex": "The object is drawn as a simple box before any force.",
   "exAr": "بنرسم الجسم مربع بسيط قبل أي قوة."
  },
  {
   "q": "10 kg box, push 30 N, friction 10 N. What is a?",
   "qAr": "صندوق 10 كجم، دفع 30 واحتكاك 10. العجلة كام؟",
   "opts": [
    "2 m/s²",
    "4 m/s²",
    "20 m/s²",
    "3 m/s²"
   ],
   "optAr": [
    "2 م/ث²",
    "4 م/ث²",
    "20 م/ث²",
    "3 م/ث²"
   ],
   "a": 0,
   "ex": "Net force 20 N on 10 kg gives 2 m/s².",
   "exAr": "المحصلة 20 نيوتن على 10 كجم تدي 2."
  },
  {
   "q": "On a smooth 30 degree slope, what pulls the box down?",
   "qAr": "على منحدر أملس 30، إيه اللي بيشده لتحت؟",
   "opts": [
    "N",
    "W sin θ",
    "friction",
    "W cos θ"
   ],
   "optAr": [
    "العمودية",
    "مركبة الوزن على السطح",
    "الاحتكاك",
    "مركبة الوزن العمودية"
   ],
   "a": 1,
   "ex": "The part of the weight along the slope, W sin θ.",
   "exAr": "مركبة الوزن على المنحدر."
  },
  {
   "q": "On that 30 degree slope, what is a?",
   "qAr": "على نفس المنحدر، العجلة كام؟",
   "opts": [
    "9.8 m/s²",
    "49 m/s²",
    "2 m/s²",
    "4.9 m/s²"
   ],
   "optAr": [
    "9.8 م/ث²",
    "49 م/ث²",
    "2 م/ث²",
    "4.9 م/ث²"
   ],
   "a": 3,
   "ex": "49 N on 10 kg gives 4.9 m/s².",
   "exAr": "49 نيوتن على 10 كجم تدي 4.9."
  }
 ]
},
"mechanics-l3": {
 "titleAr": "ميكانيكا 3 — القياس والمتجهات",
 "detail": "Dune Compass: Mechanics Lecture 3 — mechanics, units and conversions, mass and weight, scalars and vectors, and the components of a force, with three solved practice problems and a ten-question exam",
 "blocks": [
  {
   "t": "lead",
   "en": "Lecture 3 in five camps: what mechanics is, units and conversions, mass against weight, scalars against vectors, and the components of a force. Every camp carries its law, solved examples and the mistake that loses the mark, and the lecture closes with three practice problems and a ten-question exam.",
   "ar": "المحاضرة التالتة في خمس مخيمات: إيه هي الميكانيكا، والوحدات والتحويل، والكتلة والوزن، والقياسي والمتجه، ومركبات القوة. كل مخيم فيه القانون، وأمثلة محلولة، والخطأ اللي بيضيع الدرجة، والمحاضرة بتقفل بتلات مسائل وامتحان عشرة أسئلة."
  },
  {
   "t": "h",
   "en": "The route: five camps",
   "ar": "خريطة المحاضرة: خمس مخيمات"
  },
  {
   "t": "steps",
   "items": [
    [
     "Camp 1 — what mechanics is",
     "المخيم 1 — إيه هي الميكانيكا"
    ],
    [
     "Camp 2 — units and conversions",
     "المخيم 2 — الوحدات والتحويل"
    ],
    [
     "Camp 3 — mass and weight",
     "المخيم 3 — الكتلة والوزن"
    ],
    [
     "Camp 4 — scalars and vectors",
     "المخيم 4 — القياسي والمتجه"
    ],
    [
     "Camp 5 — components of a force",
     "المخيم 5 — مركبات القوة"
    ],
    [
     "Banks and the final exam",
     "البنوك والامتحان النهائي"
    ]
   ]
  },
  {
   "t": "h",
   "en": "What the exam asks first",
   "ar": "الأهم للامتحان"
  },
  {
   "t": "cmp",
   "head": [
    "Weight",
    "The point it tests"
   ],
   "headAr": [
    "الوزن",
    "النقطة اللي بيختبرها"
   ],
   "rows": [
    [
     "★★★",
     "SI base units and derived units",
     "★★★",
     "الوحدات الأساسية والمشتقة"
    ],
    [
     "★★★",
     "Converting length, mass, speed and area",
     "★★★",
     "تحويل الطول والكتلة والسرعة والمساحة"
    ],
    [
     "★★★",
     "Mass and weight, W = m·g",
     "★★★",
     "الكتلة والوزن"
    ],
    [
     "★★★",
     "Scalars and vectors, distance and displacement",
     "★★★",
     "القياسي والمتجه، والمسافة والإزاحة"
    ],
    [
     "★★★",
     "Components, Fx and Fy",
     "★★★",
     "المركبات الأفقية والرأسية"
    ],
    [
     "★★",
     "Magnitude and direction back from the components",
     "★★",
     "المقدار والاتجاه من المركبتين"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Camp 1: what mechanics is",
   "ar": "المخيم 1: إيه هي الميكانيكا"
  },
  {
   "t": "defs",
   "items": [
    [
     "Mechanics",
     "الميكانيكا",
     "The study of motion and the effects of forces on objects",
     "دراسة الحركة وتأثير القوى على الأجسام"
    ],
    [
     "Statics",
     "الاستاتيكا",
     "Objects that stay in equilibrium, where the forces on them cancel out",
     "أجسام بتفضل في اتزان، والقوى عليها بيلغي بعضها"
    ],
    [
     "Dynamics",
     "الديناميكا",
     "Motion and the forces related to it, where the forces do not cancel",
     "الحركة والقوى المرتبطة بيها، والقوى ما بتلاغيش"
    ]
   ]
  },
  {
   "t": "text",
   "en": "Every measurement is a value with a unit, like 2.50 m. A number without a unit is not a measurement, and one wrong unit makes the whole plan wrong.",
   "ar": "كل قياس قيمة معاها وحدة، زي 2.50 متر. رقم من غير وحدة مش قياس، ووحدة واحدة غلط بتخلي الخطة كلها غلط."
  },
  {
   "t": "h",
   "en": "Camp 2: units and conversions",
   "ar": "المخيم 2: الوحدات والتحويل"
  },
  {
   "t": "fig",
   "src": "m3-units.jpg",
   "cap": "Three base units — metre, kilogram, second — build every derived unit: area, volume, speed, acceleration and the newton.",
   "capAr": "تلات وحدات أساسية — المتر والكيلوجرام والثانية — بيبنوا كل الوحدات المشتقة: المساحة والحجم والسرعة والعجلة والنيوتن."
  },
  {
   "t": "cmp",
   "head": [
    "Quantity",
    "Unit and symbol"
   ],
   "headAr": [
    "الكمية",
    "الوحدة والرمز"
   ],
   "rows": [
    [
     "Length",
     "metre · m (base)",
     "الطول",
     "المتر · m (أساسية)"
    ],
    [
     "Mass",
     "kilogram · kg (base)",
     "الكتلة",
     "الكيلوجرام · kg (أساسية)"
    ],
    [
     "Time",
     "second · s (base)",
     "الزمن",
     "الثانية · s (أساسية)"
    ],
    [
     "Area and volume",
     "m² and m³ (derived)",
     "المساحة والحجم",
     "م² و م³ (مشتقة)"
    ],
    [
     "Speed and acceleration",
     "m/s and m/s² (derived)",
     "السرعة والعجلة",
     "م/ث و م/ث² (مشتقة)"
    ],
    [
     "Force",
     "newton · N, and 1 N = 1 kg·m/s²",
     "القوة",
     "النيوتن · N، و1 نيوتن = 1 كجم·م/ث²"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "250 cm × (1 m / 100 cm) = 2.50 m",
     "250 سم × (1 متر / 100 سم) = 2.50 متر"
    ],
    [
     "1800 g × (1 kg / 1000 g) = 1.80 kg",
     "1800 جرام × (1 كجم / 1000 جرام) = 1.80 كجم"
    ],
    [
     "72.0 km/h ÷ 3.6 = 20.0 m/s",
     "72.0 كم/ساعة ÷ 3.6 = 20.0 متر/ثانية"
    ],
    [
     "A board 30.0 cm by 10.0 cm becomes 0.300 m by 0.100 m, so A = 0.0300 m²",
     "لوح 30.0 سم × 10.0 سم بيبقى 0.300 متر × 0.100 متر، فالمساحة = 0.0300 متر مربع"
    ],
    [
     "Multiply by a ratio equal to one, so the length itself never changes — only the number and the unit",
     "بنضرب في نسبة بتساوي واحد، فالطول ما بيتغيرش، اللي بيتغير الرقم والوحدة"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Two conversions cost marks every year: cm² to m² divides by 10 000 and not by 100, because the factor is squared, and 72 km/h is 20 m/s by dividing by 3.6, never by multiplying.",
   "ar": "تحويلين بيضيعوا درجات كل سنة: من سم مربع لمتر مربع بنقسم على 10 000 مش على 100، لأن المعامل مربع، و72 كم/ساعة = 20 متر/ثانية بالقسمة على 3.6، مش بالضرب."
  },
  {
   "t": "h",
   "en": "Camp 3: mass and weight",
   "ar": "المخيم 3: الكتلة والوزن"
  },
  {
   "t": "fig",
   "src": "m3-mass-weight.jpg",
   "cap": "The same bag: 3.20 kg of mass, and a weight of 31.4 N pointing straight down.",
   "capAr": "نفس الشنطة: كتلتها 3.20 كجم، ووزنها 31.4 نيوتن رأسيًا لتحت."
  },
  {
   "t": "defs",
   "items": [
    [
     "Mass  m",
     "الكتلة",
     "The inertia of the object · a scalar: a value and a unit, no direction · measured in kilograms · never changes with place",
     "قصور الجسم · كمية قياسية: قيمة ووحدة من غير اتجاه · بتتقاس بالكيلوجرام · ما بتتغيرش بالمكان"
    ],
    [
     "Weight  W",
     "الوزن",
     "The gravitational force on the object · a vector: magnitude and direction, downward · measured in newtons",
     "قوة جذب الأرض للجسم · كمية متجهة: مقدار واتجاه، لتحت · بيتقاس بالنيوتن"
    ],
    [
     "W = m·g",
     "الوزن = الكتلة × g",
     "g = 9.81 N/kg near the Earth, and to go back divide the weight by g",
     "g = 9.81 نيوتن/كجم قرب الأرض، وللعكس اقسم الوزن على g"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "m = 3.20 kg: W = 3.20 × 9.81 = 31.392, which rounds to 31.4 N downward",
     "كتلة 3.20 كجم: الوزن = 3.20 × 9.81 = 31.392، وبنقرّبها لـ31.4 نيوتن لتحت"
    ],
    [
     "W = 147 N: m = 147 ÷ 9.81 = 14.98, which rounds to 15.0 kg",
     "وزن 147 نيوتن: الكتلة = 147 ÷ 9.81 = 14.98، وبنقرّبها لـ15.0 كجم"
    ],
    [
     "Round the final answer to three significant figures, as the lecture does",
     "قرّب الإجابة النهائية لتلات أرقام معنوية زي ما المحاضرة بتعمل"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Mass is not weight. Mass is in kilograms and weight is in newtons, so a 3.20 kg bag weighs 31.4 N and never 3.20 N, and a weight written in kilograms is a wrong answer.",
   "ar": "الكتلة مش الوزن. الكتلة بالكيلوجرام والوزن بالنيوتن، فشنطة 3.20 كجم وزنها 31.4 نيوتن ومش 3.20، والوزن المكتوب بالكيلوجرام إجابة غلط."
  },
  {
   "t": "h",
   "en": "Camp 4: scalars and vectors",
   "ar": "المخيم 4: القياسي والمتجه"
  },
  {
   "t": "defs",
   "items": [
    [
     "Scalar",
     "كمية قياسية",
     "A magnitude with no spatial direction: mass, time, distance, speed · it adds and subtracts like an ordinary number",
     "مقدار من غير اتجاه: الكتلة والزمن والمسافة والسرعة · بتتجمع وتتطرح زي الأرقام العادية"
    ],
    [
     "Vector",
     "كمية متجهة",
     "A magnitude with a direction: force, displacement, velocity, weight · the direction is part of the answer",
     "مقدار مع اتجاه: القوة والإزاحة والسرعة المتجهة والوزن · والاتجاه جزء من الإجابة"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Scalars",
    "Vectors"
   ],
   "headAr": [
    "كميات قياسية",
    "كميات متجهة"
   ],
   "rows": [
    [
     "mass 2.00 kg",
     "force 20.0 N to the right",
     "الكتلة 2.00 كجم",
     "قوة 20.0 نيوتن لليمين"
    ],
    [
     "time 5.00 s",
     "displacement 4.00 m east",
     "الزمن 5.00 ثانية",
     "إزاحة 4.00 متر شرقًا"
    ],
    [
     "distance 12.0 m",
     "velocity 3.00 m/s north",
     "المسافة 12.0 متر",
     "سرعة 3.00 متر/ثانية شمالًا"
    ],
    [
     "speed 3.00 m/s",
     "weight 19.6 N downward",
     "السرعة 3.00 متر/ثانية",
     "وزن 19.6 نيوتن لتحت"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Walk 30.0 m east, then 20.0 m west: distance = 30.0 + 20.0 = 50.0 m",
     "امشي 30.0 متر شرق وبعدين 20.0 متر غرب: المسافة = 50.0 متر"
    ],
    [
     "The same walk gives displacement = +30.0 − 20.0 = +10.0 m east",
     "نفس المشية بتدي إزاحة = +30.0 − 20.0 = +10.0 متر شرقًا"
    ],
    [
     "Walk 4.00 m east, then 3.00 m north: distance = 7.00 m, displacement = √(4² + 3²) = 5.00 m",
     "امشي 4.00 متر شرق وبعدين 3.00 متر شمال: المسافة 7.00 متر، والإزاحة = 5.00 متر بفيثاغورس"
    ],
    [
     "The two paths are perpendicular, which is why Pythagoras works here",
     "المسارين متعامدين، وعشان كده فيثاغورس بينفع هنا"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Signs on the axes",
     "الإشارات على المحاور",
     "Take +x to the right and +y upward, so 40.0 N to the left gives Fx = −40.0 N and Fy = 0",
     "خد +x يمين و +y لفوق، فقوة 40.0 نيوتن لليسار معناها المركبة الأفقية −40.0 والرأسية صفر"
    ],
    [
     "The sign is the direction",
     "الإشارة هي الاتجاه",
     "A force to the left is not a smaller force, it is a force the other way, so never drop the sign",
     "قوة لليسار مش قوة أصغر، دي قوة في الاتجاه التاني، فماتسيبهاش"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Camp 5: components of a force",
   "ar": "المخيم 5: مركبات القوة"
  },
  {
   "t": "fig",
   "src": "m3-reference.jpg",
   "cap": "The same 30° gives different components depending on the reference: 50 N at 30° from the horizontal splits as 43.3 and 25.0, while 80 N at 30° from the vertical splits as 40.0 and 69.3.",
   "capAr": "نفس الـ30 درجة بتدي مركبات مختلفة حسب المرجع: 50 نيوتن بزاوية 30 من الأفقي بتتقسم 43.3 و25.0، و80 نيوتن بزاوية 30 من الرأسي بتتقسم 40.0 و69.3."
  },
  {
   "t": "defs",
   "items": [
    [
     "From the horizontal",
     "من الزاوية الأفقية",
     "Fx = F cos θ and Fy = F sin θ, with θ measured from the positive x axis",
     "المركبة الأفقية بالقانون مع جيب التمام، والرأسية بالجيب، والزاوية من المحور الأفقي الموجب"
    ],
    [
     "From the vertical",
     "من الزاوية الرأسية",
     "The two swap: Fx = F sin α and Fy = F cos α",
     "الاتنين بيتعكسوا: الأفقية بالجيب والرأسية بجيب التمام"
    ],
    [
     "The triangle tools",
     "أدوات المثلث",
     "sin = opposite ÷ hypotenuse · cos = adjacent ÷ hypotenuse · tan = opposite ÷ adjacent",
     "الجيب = المقابل ÷ الوتر · جيب التمام = المجاور ÷ الوتر · الظل = المقابل ÷ المجاور"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "50.0 N at 30° above +x: Fx = 43.3 N and Fy = +25.0 N, both positive",
     "50.0 نيوتن بزاوية 30 فوق المحور الموجب: الأفقية 43.3 والرأسية +25.0، والاتنين موجبين"
    ],
    [
     "80.0 N at 30° from +y: Fx = 80.0 sin 30° = 40.0 N and Fy = 80.0 cos 30° = 69.3 N",
     "80.0 نيوتن بزاوية 30 من المحور الرأسي: الأفقية 40.0 والرأسية 69.3"
    ],
    [
     "60.0 N at 150°: Fx = 60.0 cos 150° = −52.0 N and Fy = 60.0 sin 150° = +30.0 N",
     "60.0 نيوتن بزاوية 150: الأفقية −52.0 والرأسية +30.0"
    ],
    [
     "Back from the components: Fx = −30.0 and Fy = +40.0 give F = √(30² + 40²) = 50.0 N",
     "والعكس: من المركبتين −30.0 و+40.0 المقدار = 50.0 نيوتن"
    ],
    [
     "And the angle: α = tan⁻¹(40.0 ÷ 30.0) = 53.1° above −x, or 126.9° from +x",
     "والزاوية = 53.1 درجة فوق المحور السالب، أو 126.9 درجة من الموجب"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Two things cost marks here: a calculator left in radian mode gives a wrong angle every time, and using sin where cos belongs swaps the two components. Say which axis the angle is measured from before you calculate.",
   "ar": "حاجتين بيضيعوا درجات هنا: الآلة على وضع الراديان بتدي زاوية غلط دايمًا، واستخدام الجيب مكان الجيب التمام بيقلب المركبتين. قول الزاوية متقاسة من أنهي محور قبل ما تحسب."
  },
  {
   "t": "h",
   "en": "The practice problems, solved",
   "ar": "مسائل التدريب محلولة"
  },
  {
   "t": "steps",
   "items": [
    [
     "450 mm to metres: 450 ÷ 1000 = 0.450 m",
     "450 مم لمتر: 450 ÷ 1000 = 0.450 متر"
    ],
    [
     "A 4.50 kg bag: W = 4.50 × 9.81 = 44.1 N, vertically downward",
     "شنطة 4.50 كجم: الوزن = 4.50 × 9.81 = 44.1 نيوتن، رأسيًا لتحت"
    ],
    [
     "20.0 N at 60° below +x: Fx = 20.0 cos 60° = 10.0 N and Fy = −20.0 sin 60° = −17.3 N",
     "20.0 نيوتن بزاوية 60 تحت الأفقي: الأفقية 10.0 والرأسية −17.3"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Definitions bank",
   "ar": "بنك التعريفات"
  },
  {
   "t": "defs",
   "items": [
    [
     "Mechanics",
     "الميكانيكا",
     "Studies motion and the effects of forces on objects",
     "بتدرس الحركة وتأثير القوى على الأجسام"
    ],
    [
     "Statics",
     "الاستاتيكا",
     "Objects in equilibrium",
     "الأجسام في حالة اتزان"
    ],
    [
     "Dynamics",
     "الديناميكا",
     "Motion and the forces related to it",
     "الحركة والقوى المرتبطة بيها"
    ],
    [
     "Base unit",
     "الوحدة الأساسية",
     "The metre, the kilogram and the second here",
     "المتر والكيلوجرام والثانية"
    ],
    [
     "Derived unit",
     "الوحدة المشتقة",
     "Built from the base units, like the newton",
     "مبنية من الأساسية، زي النيوتن"
    ],
    [
     "Mass",
     "الكتلة",
     "The inertia of the object, a scalar in kilograms",
     "قصور الجسم، كمية قياسية بالكيلوجرام"
    ],
    [
     "Weight",
     "الوزن",
     "The gravitational force, a vector in newtons",
     "قوة الجذب، كمية متجهة بالنيوتن"
    ],
    [
     "Scalar and vector",
     "القياسي والمتجه",
     "Magnitude only, or magnitude and direction",
     "مقدار بس، أو مقدار واتجاه"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Formulas bank",
   "ar": "بنك القوانين"
  },
  {
   "t": "cmp",
   "head": [
    "Law",
    "What it gives"
   ],
   "headAr": [
    "القانون",
    "بيدي إيه"
   ],
   "rows": [
    [
     "1 N = 1 kg·m/s²",
     "the newton in base units",
     "النيوتن",
     "النيوتن بالوحدات الأساسية"
    ],
    [
     "length × (1 m / 100 cm)",
     "centimetres to metres",
     "الطول",
     "من سم لمتر"
    ],
    [
     "mass × (1 kg / 1000 g)",
     "grams to kilograms",
     "الكتلة",
     "من جرام لكجم"
    ],
    [
     "km/h ÷ 3.6",
     "kilometres per hour to m/s",
     "السرعة",
     "من كم/ساعة لمتر/ثانية"
    ],
    [
     "W = m·g",
     "the weight, with g = 9.81 N/kg",
     "الوزن",
     "الوزن، و g = 9.81"
    ],
    [
     "Fx = F cos θ , Fy = F sin θ",
     "the components, θ from the horizontal",
     "المركبات",
     "المركبتين، والزاوية من الأفقي"
    ],
    [
     "F = √(Fx² + Fy²)",
     "the magnitude back from the components",
     "المقدار",
     "المقدار من المركبتين"
    ],
    [
     "α = tan⁻¹(Fy / Fx)",
     "the angle back from the components",
     "الزاوية",
     "الزاوية من المركبتين"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Answering a weight in kilograms",
   "Weight is a force in newtons: 3.20 kg weighs 31.4 N, never 3.20 N.",
   "الوزن قوة بالنيوتن: 3.20 كجم وزنها 31.4 نيوتن، مش 3.20."
  ],
  [
   "Dividing cm² by 100 to reach m²",
   "The factor is squared, so 1 m² = 10 000 cm² and you divide by 10 000.",
   "المعامل مربع، فـ1 متر مربع = 10 000 سم مربع، وبنقسم على 10 000."
  ],
  [
   "Multiplying by 60 to change km/h",
   "km/h to m/s is one division by 3.6, because 1000 ÷ 3600 = 1 ÷ 3.6.",
   "من كم/ساعة لمتر/ثانية قسمة واحدة على 3.6، لأن 1000 ÷ 3600 = 1 ÷ 3.6."
  ],
  [
   "A calculator in radian mode",
   "Every angle comes out wrong until the calculator is set to degrees.",
   "كل زاوية بتطلع غلط لحد ما الآلة تتحول لوضع الدرجات."
  ],
  [
   "Using sin where cos belongs",
   "The reference angle decides: from the horizontal the x part takes cos, from the vertical it takes sin.",
   "الزاوية المرجعية هي اللي بتحدد: من الأفقي الجزء الأفقي بياخد جيب التمام، ومن الرأسي بياخد الجيب."
  ],
  [
   "Dropping the sign of a component",
   "The sign is the direction, so a force to the left keeps Fx = −40.0 N.",
   "الإشارة هي الاتجاه، فقوة لليسار تفضل −40.0 نيوتن."
  ]
 ],
 "flash": [
  [
   "Statics or dynamics?",
   "استاتيكا ولا ديناميكا؟",
   "Statics is the object in equilibrium, dynamics is the object moving with the forces explaining it.",
   "الاستاتيكا الجسم في اتزان، والديناميكا الجسم بيتحرك والقوى بتفسر الحركة."
  ],
  [
   "How do you convert units?",
   "إزاي تحول الوحدات؟",
   "Multiply by a ratio that equals one: 250 cm = 2.50 m, 1800 g = 1.80 kg, km/h ÷ 3.6 = m/s.",
   "اضرب في نسبة بتساوي واحد: 250 سم = 2.50 متر، و1800 جرام = 1.80 كجم، وكم/ساعة ÷ 3.6 = م/ث."
  ],
  [
   "Mass or weight?",
   "كتلة ولا وزن؟",
   "Mass is the inertia, a scalar in kg. Weight is the gravitational force, a vector in N, W = m·g.",
   "الكتلة قصور، قياسية بالكيلوجرام. والوزن قوة جذب، متجهة بالنيوتن، والوزن = الكتلة × g."
  ],
  [
   "Scalar or vector?",
   "قياسي ولا متجه؟",
   "A scalar has magnitude only, a vector has magnitude and direction, and the direction is part of the answer.",
   "القياسي مقدار بس، والمتجه مقدار واتجاه، والاتجاه جزء من الإجابة."
  ],
  [
   "How do you split a force?",
   "إزاي تحلل قوة؟",
   "Fx = F cos θ and Fy = F sin θ from the horizontal; from the vertical the two swap.",
   "الأفقية بالقانون مع جيب التمام والرأسية بالجيب، ومن الزاوية الرأسية بيتعكسوا."
  ]
 ],
 "quiz": [
  {
   "q": "Which of these is an SI base unit?",
   "qAr": "أنهي واحدة من دول وحدة أساسية؟",
   "opts": [
    "metre",
    "m/s",
    "m²",
    "newton"
   ],
   "optAr": [
    "المتر",
    "م/ث",
    "م²",
    "النيوتن"
   ],
   "a": 0,
   "ex": "The metre is a base unit; the rest are derived.",
   "exAr": "المتر وحدة أساسية والباقي مشتقة."
  },
  {
   "q": "1 N is equal to",
   "qAr": "النيوتن بيساوي",
   "opts": [
    "1 kg·m²",
    "1 kg·m/s²",
    "1 kg/m²",
    "1 kg·m/s"
   ],
   "optAr": [
    "1 كجم·م²",
    "1 كجم·م/ث²",
    "1 كجم/م²",
    "1 كجم·م/ث"
   ],
   "a": 1,
   "ex": "A newton is a kilogram times a metre per second squared.",
   "exAr": "النيوتن = كجم × متر / ثانية تربيع."
  },
  {
   "q": "250 cm in metres is",
   "qAr": "250 سم تساوي كام متر؟",
   "opts": [
    "25.0 m",
    "2.50 m",
    "0.25 m",
    "2500 m"
   ],
   "optAr": [
    "25.0 متر",
    "2.50 متر",
    "0.25 متر",
    "2500 متر"
   ],
   "a": 1,
   "ex": "250 ÷ 100 = 2.50 m.",
   "exAr": "250 ÷ 100 = 2.50 متر."
  },
  {
   "q": "1800 g in kilograms is",
   "qAr": "1800 جرام تساوي كام كجم؟",
   "opts": [
    "1.80 kg",
    "0.18 kg",
    "18.0 kg",
    "180 kg"
   ],
   "optAr": [
    "1.80 كجم",
    "0.18 كجم",
    "18.0 كجم",
    "180 كجم"
   ],
   "a": 0,
   "ex": "1800 ÷ 1000 = 1.80 kg.",
   "exAr": "1800 ÷ 1000 = 1.80 كجم."
  },
  {
   "q": "The weight of a 4.50 kg bag is",
   "qAr": "وزن شنطة 4.50 كجم كام؟",
   "opts": [
    "44.1 N downward",
    "4.50 N",
    "0.46 N",
    "9.81 N"
   ],
   "optAr": [
    "44.1 نيوتن لتحت",
    "4.50 نيوتن",
    "0.46 نيوتن",
    "9.81 نيوتن"
   ],
   "a": 0,
   "ex": "W = 4.50 × 9.81 = 44.1 N, vertically downward.",
   "exAr": "الوزن = 44.1 نيوتن، رأسيًا لتحت."
  },
  {
   "q": "Which of these is a vector?",
   "qAr": "أنهي واحدة من دول كمية متجهة؟",
   "opts": [
    "speed",
    "time",
    "displacement",
    "mass"
   ],
   "optAr": [
    "السرعة",
    "الزمن",
    "الإزاحة",
    "الكتلة"
   ],
   "a": 2,
   "ex": "Displacement has a direction; mass, time and speed do not.",
   "exAr": "الإزاحة لها اتجاه، والكتلة والزمن والسرعة لأ."
  },
  {
   "q": "Walk 30.0 m east, then 20.0 m west. The displacement is",
   "qAr": "امشي 30.0 متر شرق ثم 20.0 متر غرب. الإزاحة كام؟",
   "opts": [
    "50.0 m east",
    "−10.0 m east",
    "10.0 m west",
    "+10.0 m east"
   ],
   "optAr": [
    "50.0 متر شرق",
    "−10.0 متر شرق",
    "10.0 متر غرب",
    "+10.0 متر شرق"
   ],
   "a": 3,
   "ex": "+30.0 − 20.0 = +10.0 m east.",
   "exAr": "+30.0 − 20.0 = +10.0 متر شرقًا."
  },
  {
   "q": "Walk 4.00 m east, then 3.00 m north. The displacement is",
   "qAr": "امشي 4.00 متر شرق ثم 3.00 متر شمال. الإزاحة كام؟",
   "opts": [
    "12.0 m",
    "5.00 m",
    "1.00 m",
    "7.00 m"
   ],
   "optAr": [
    "12.0 متر",
    "5.00 متر",
    "1.00 متر",
    "7.00 متر"
   ],
   "a": 1,
   "ex": "√(4.00² + 3.00²) = 5.00 m.",
   "exAr": "الجذر التربيعي لمجموع المربعين = 5.00 متر."
  },
  {
   "q": "F = 20.0 N at 60° below +x. The vertical component is",
   "qAr": "قوة 20.0 نيوتن بزاوية 60 تحت الأفقي. المركبة الرأسية كام؟",
   "opts": [
    "−17.3 N",
    "+17.3 N",
    "−10.0 N",
    "+10.0 N"
   ],
   "optAr": [
    "−17.3 نيوتن",
    "+17.3 نيوتن",
    "−10.0 نيوتن",
    "+10.0 نيوتن"
   ],
   "a": 0,
   "ex": "Fy = −20.0 sin 60° = −17.3 N, because the force points down.",
   "exAr": "المركبة الرأسية = −17.3 نيوتن، لأن القوة لتحت."
  },
  {
   "q": "Fx = −30.0 N and Fy = +40.0 N. The magnitude is",
   "qAr": "المركبة الأفقية −30.0 والرأسية +40.0. المقدار كام؟",
   "opts": [
    "70.0 N",
    "1200 N",
    "10.0 N",
    "50.0 N"
   ],
   "optAr": [
    "70.0 نيوتن",
    "1200 نيوتن",
    "10.0 نيوتن",
    "50.0 نيوتن"
   ],
   "a": 3,
   "ex": "√(30.0² + 40.0²) = 50.0 N.",
   "exAr": "الجذر التربيعي لمجموع المربعين = 50.0 نيوتن."
  }
 ]
},
"mechanics-l4": {
 "titleAr": "القوى والاتزان",
 "detail": "Dawn Lift: Mechanics Lecture 4 — equilibrium and motion, the five common forces, free-body diagrams, resultants along one line, perpendicular forces, and an angled pull against an opposing force, with three solved practice problems and a ten-question exam",
 "blocks": [
  {
   "t": "lead",
   "en": "Lecture 4 in six stations: equilibrium and motion, the five common forces, free-body diagrams, resultants along one line, perpendicular forces, and an angled pull against an opposing force. Every station carries its law, a solved example and the mistake that loses the mark, and the lecture closes with three practice problems and a ten-question exam.",
   "ar": "المحاضرة الرابعة في ست محطات: الاتزان والحركة، والقوى الخمسة الشائعة، ومخطط الجسم الحر، والمحصلة على خط واحد، والقوى المتعامدة، وقوة مايلة ضد قوة معاكسة. كل محطة فيها القانون ومثال محلول والخطأ اللي بيضيع الدرجة، والمحاضرة بتقفل بتلات مسائل وامتحان عشرة أسئلة."
  },
  {
   "t": "h",
   "en": "The route: six stations",
   "ar": "خريطة المحاضرة: ست محطات"
  },
  {
   "t": "steps",
   "items": [
    [
     "Station 1 — equilibrium and motion",
     "المحطة 1 — الاتزان والحركة"
    ],
    [
     "Station 2 — the five common forces",
     "المحطة 2 — القوى الخمسة الشائعة"
    ],
    [
     "Station 3 — free-body diagrams",
     "المحطة 3 — مخطط الجسم الحر"
    ],
    [
     "Station 4 — resultants along one line",
     "المحطة 4 — المحصلة على خط واحد"
    ],
    [
     "Station 5 — perpendicular forces",
     "المحطة 5 — القوى المتعامدة"
    ],
    [
     "Station 6 — an angled pull against opposition",
     "المحطة 6 — قوة مايلة ضد قوة معاكسة"
    ],
    [
     "Practice problems, banks and the final exam",
     "المسائل والبنوك والامتحان النهائي"
    ]
   ]
  },
  {
   "t": "h",
   "en": "What the exam asks first",
   "ar": "الأهم للامتحان"
  },
  {
   "t": "cmp",
   "head": [
    "Weight",
    "The point it tests"
   ],
   "headAr": [
    "الوزن",
    "النقطة اللي بيختبرها"
   ],
   "rows": [
    [
     "★★★",
     "Zero acceleration: ΣFx = 0 and ΣFy = 0",
     "★★★",
     "العجلة صفر: مجموع القوى الأفقي والرأسي = صفر"
    ],
    [
     "★★★",
     "The five common forces and their directions",
     "★★★",
     "القوى الخمسة الشائعة واتجاه كل واحدة"
    ],
    [
     "★★★",
     "Free-body diagrams: one object, all its forces",
     "★★★",
     "مخطط الجسم الحر: جسم واحد وكل قواه"
    ],
    [
     "★★★",
     "Resultants along one line, with signs",
     "★★★",
     "المحصلة على خط واحد بالإشارات"
    ],
    [
     "★★★",
     "Perpendicular forces: R = √(Rx² + Ry²)",
     "★★★",
     "قوى متعامدة: المحصلة من فيثاغورس"
    ],
    [
     "★★",
     "An angled pull against an opposing force",
     "★★",
     "قوة مايلة ضد قوة معاكسة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Station 1: equilibrium and motion",
   "ar": "المحطة 1: الاتزان والحركة"
  },
  {
   "t": "fig",
   "src": "m4-equilibrium.jpg",
   "cap": "Equilibrium is about the acceleration, not about standing still: at rest, and at constant velocity, a = 0.",
   "capAr": "الاتزان عن العجلة مش عن الوقوف: ساكن أو بسرعة ثابتة، في الحالتين العجلة = صفر."
  },
  {
   "t": "defs",
   "items": [
    [
     "Translational equilibrium",
     "الاتزان الانتقالي",
     "Zero acceleration: ΣFx = 0 and ΣFy = 0 on the object · it can be at rest, or moving at constant velocity",
     "عجلة صفر: مجموع القوى الأفقية والرأسية = صفر · ممكن يكون ساكن أو ماشي بسرعة ثابتة"
    ],
    [
     "Constant velocity",
     "سرعة ثابتة",
     "The speed stays the same and the direction stays the same too · changing either one means an acceleration",
     "المقدار ثابت والاتجاه كمان ثابت · أي واحد فيهم يتغير يعني عجلة"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "ΣFx = 0",
     "مجموع القوى الأفقية = صفر"
    ],
    [
     "ΣFy = 0",
     "مجموع القوى الرأسية = صفر"
    ],
    [
     "Two equations, so a problem can hide two unknowns",
     "معادلتين، فالمسألة ممكن تخبّي مجهولين"
    ],
    [
     "Both must hold at the same time — zero acceleration is the meaning of equilibrium",
     "الاتنين لازم يتحققوا مع بعض — عجلة صفر هي معنى الاتزان"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Zero velocity is not equilibrium. At the top of a throw the ball stops for an instant, so its velocity is zero, but its acceleration is g downward: the forces do not balance and it is not in equilibrium.",
   "ar": "سرعة صفر مش اتزان. في أعلى نقطة الكرة بتقف لحظة فسرعتها صفر، لكن عجلتها g لتحت: القوى مش متوازنة ومش في اتزان."
  },
  {
   "t": "text",
   "en": "Scope of this lecture: the object is treated as a particle, and all the forces act at one point (concurrent forces). Rotation is a later chapter.",
   "ar": "نطاق المحاضرة: الجسم بيتعامل كنقطة، وكل القوى بتأثر في نقطة واحدة (قوى متلاقية). الدوران في فصل تالي."
  },
  {
   "t": "h",
   "en": "Station 2: the five common forces",
   "ar": "المحطة 2: القوى الخمسة الشائعة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Weight  W",
     "الوزن",
     "The gravitational pull on the object · always vertically downward · W = m·g, with g = 9.81 N/kg",
     "قوة جذب الأرض للجسم · دايمًا رأسيًا لتحت · الوزن = الكتلة × 9.81"
    ],
    [
     "Normal contact  N",
     "قوة التلامس العمودية",
     "The surface pushes back on the object · perpendicular to the surface, pushing away · not always equal to the weight",
     "السطح بيدفع الجسم · عمودية على السطح وبدفع بعيد · مش دايمًا بتساوي الوزن"
    ],
    [
     "Tension  T",
     "الشد",
     "Along a taut rope, pulling away from the object",
     "على طول حبل مشدود، وبتشد بعيد عن الجسم"
    ],
    [
     "Applied force  P or F",
     "قوة مؤثرة",
     "A push or a pull in the stated direction",
     "دفع أو شد في الاتجاه المذكور"
    ],
    [
     "Friction  f",
     "الاحتكاك",
     "Along the surface, opposing the sliding or its tendency",
     "على السطح، وبتقاوم الانزلاق أو محاولته"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Force and symbol",
    "Direction on the object"
   ],
   "headAr": [
    "القوة ورمزها",
    "الاتجاه على الجسم"
   ],
   "rows": [
    [
     "Weight  W",
     "Vertically downward",
     "الوزن  W",
     "رأسيًا لتحت"
    ],
    [
     "Normal contact  N",
     "Perpendicular to the surface, away",
     "التلامس العمودي  N",
     "عمودية على السطح وبعيدة"
    ],
    [
     "Tension  T",
     "Along a taut rope, away",
     "الشد  T",
     "على طول الحبل وبعيدة"
    ],
    [
     "Applied  P or F",
     "In the stated direction",
     "مؤثرة  P أو F",
     "في الاتجاه المذكور"
    ],
    [
     "Friction  f",
     "Along the surface, opposing sliding",
     "الاحتكاك  f",
     "على السطح ومقاومة للانزلاق"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "A surface can only push and a flexible rope can only pull. If your diagram has a rope pushing, the diagram is wrong.",
   "ar": "السطح بيدفع بس، والحبل المرن بيشد بس. لو الرسم فيه حبل بيدفع، يبقى الرسم غلط."
  },
  {
   "t": "text",
   "en": "Use one force unit throughout: 1 kN = 1000 N, so convert before you add anything.",
   "ar": "استخدم وحدة قوة واحدة في المسألة: 1 كيلونيوتن = 1000 نيوتن، فحوّل قبل ما تجمع."
  },
  {
   "t": "h",
   "en": "Station 3: free-body diagrams",
   "ar": "المحطة 3: مخطط الجسم الحر"
  },
  {
   "t": "fig",
   "src": "m4-fbd.jpg",
   "cap": "A book on a table: one object, two forces on it, W downward and N upward, and N − W = 0 at rest.",
   "capAr": "كتاب على طاولة: جسم واحد وقوتين عليه، الوزن لتحت والعمودي لفوق، والعمودي − الوزن = صفر لأنه ساكن."
  },
  {
   "t": "steps",
   "items": [
    [
     "Choose one object and forget everything else",
     "اختار جسم واحد وسيب الباقي"
    ],
    [
     "Draw the object alone, as a dot or a simple shape",
     "ارسم الجسم لوحده، نقطة أو شكل بسيط"
    ],
    [
     "Every force on this object, and nothing else",
     "كل قوة على الجسم ده، ومفيش حاجة تانية"
    ],
    [
     "Each arrow starts on the object and points the way the force acts",
     "كل سهم يبدأ من الجسم ويشاور في اتجاه القوة"
    ],
    [
     "Label each arrow W, N, T, f or F, with the value if you know it",
     "اكتب على كل سهم W أو N أو T أو f أو F، بالقيمة لو معروفة"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "A 2.00 kg book on a table: W = 2.00 × 9.81 = 19.62 N downward",
     "كتاب 2.00 كجم على طاولة: الوزن = 19.62 نيوتن لتحت"
    ],
    [
     "ΣFy = 0: N − W = 0, so N = 19.6 N upward",
     "مجموع القوى الرأسية = صفر: العمودي − الوزن = 0، فالعمودي = 19.6 نيوتن لفوق"
    ],
    [
     "A 3.00 kg bag hanging from one light rope: W = 29.43 N, so T = 29.4 N upward",
     "شنطة 3.00 كجم معلقة من حبل خفيف: الوزن = 29.43 نيوتن، فالشد = 29.4 نيوتن لفوق"
    ],
    [
     "Round the final answer to three significant figures",
     "قرّب الإجابة النهائية لتلات أرقام معنوية"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "W and N on the same book are not an action–reaction pair. Both act on the book, which is why they can balance. An action–reaction pair acts on two different objects.",
   "ar": "الوزن والعمودي على نفس الكتاب مش زوج فعل ورد فعل. الاتنين على الكتاب وعشان كده ينفع يتوازنوا. زوج فعل ورد الفعل بيأثر على جسمين مختلفين."
  },
  {
   "t": "h",
   "en": "Station 4: resultants along one line",
   "ar": "المحطة 4: المحصلة على خط واحد"
  },
  {
   "t": "fig",
   "src": "m4-resultant.jpg",
   "cap": "One line, one positive direction: add with signs, and the equilibrant is equal and opposite to the resultant.",
   "capAr": "خط واحد واتجاه موجب واحد: اجمع بالإشارات، والموازنة متساوية ومعاكسة للمحصلة."
  },
  {
   "t": "defs",
   "items": [
    [
     "Resultant  R",
     "المحصلة",
     "A single force with the same effect as all of them · found by adding with signs along the line",
     "قوة واحدة بنفس تأثيرهم كلهم · بتتوجد بالجمع بالإشارات على الخط"
    ],
    [
     "Equilibrant  E",
     "الموازنة",
     "The force that would balance the resultant · same size, opposite direction · R + E = 0",
     "القوة اللي بتوازن المحصلة · نفس المقدار واتجاه معاكس · المحصلة + الموازنة = صفر"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Forces on a ring: 17.0 N right, 8.00 N right, 12.0 N left",
     "قوى على حلقة: 17.0 يمين، و8.00 يمين، و12.0 يسار"
    ],
    [
     "Choose right as positive",
     "خد اليمين موجب"
    ],
    [
     "Rx = +17.0 + 8.00 − 12.0 = +13.0 N",
     "المحصلة الأفقية = +17.0 + 8.00 − 12.0 = +13.0 نيوتن"
    ],
    [
     "Resultant 13.0 N right, and the equilibrant is 13.0 N left",
     "المحصلة 13.0 نيوتن لليمين، والموازنة 13.0 نيوتن لليسار"
    ],
    [
     "Check: 17.0 + 8.00 = 12.0 + 13.0 = 25.0 N — if the two sides disagree, the arithmetic is wrong",
     "التشييك: 17.0 + 8.00 = 12.0 + 13.0 = 25.0 نيوتن — لو الطرفين مش متساويين فالحساب غلط"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Two things break the sum: dropping the sign, because left is negative and not just smaller, and adding newtons to kilonewtons. Convert first, and never add forces that are not on the same line.",
   "ar": "حاجتين بيكسروا الجمع: نسيان الإشارة، لأن اليسار سالب ومش أصغر بس، وجمع نيوتن مع كيلونيوتن. حوّل الأول، وما تجمعش قوى مش على نفس الخط."
  },
  {
   "t": "h",
   "en": "Station 5: perpendicular forces",
   "ar": "المحطة 5: القوى المتعامدة"
  },
  {
   "t": "fig",
   "src": "m4-perpendicular.jpg",
   "cap": "30.0 N east with 40.0 N north: a right triangle, R = 50.0 N at 53.1° north of east.",
   "capAr": "30.0 نيوتن شرق مع 40.0 شمال: مثلث قايم، المحصلة 50.0 نيوتن بزاوية 53.1 شمال الشرق."
  },
  {
   "t": "steps",
   "items": [
    [
     "Rx = 30.0 N and Ry = 40.0 N",
     "المركبة الأفقية 30.0 والرأسية 40.0"
    ],
    [
     "R = √(30.0² + 40.0²) = √2500 = 50.0 N",
     "المحصلة = الجذر التربيعي لمجموع المربعين = 50.0 نيوتن"
    ],
    [
     "θ = tan⁻¹(40.0 / 30.0) = 53.1°, measured from the east axis towards north",
     "الزاوية = 53.1 درجة، متقاسة من محور الشرق ناحية الشمال"
    ],
    [
     "Direction: 50.0 N at 53.1° north of east",
     "الاتجاه: 50.0 نيوتن بزاوية 53.1 شمال الشرق"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Perpendicular forces never simply add: 30.0 + 40.0 is not the answer, and an angle written alone, without its reference axis, loses the mark.",
   "ar": "القوى المتعامدة ما بتتجمعش عادي: 30.0 + 40.0 مش الإجابة، والزاوية لوحدها من غير محور مرجعي بتضيع الدرجة."
  },
  {
   "t": "h",
   "en": "Station 6: an angled pull against opposition",
   "ar": "المحطة 6: قوة مايلة ضد قوة معاكسة"
  },
  {
   "t": "fig",
   "src": "m4-angled.jpg",
   "cap": "60.0 N at 30° above the right against 40.0 N to the left: split the angled force first, then add the x parts and keep y.",
   "capAr": "60.0 نيوتن بزاوية 30 فوق اليمين ضد 40.0 لليسار: حلّل القوة المايلة الأول، وبعدين اجمع الأفقي وسيب الرأسي."
  },
  {
   "t": "steps",
   "items": [
    [
     "Split the angled force from the horizontal: Fx = F cos θ and Fy = F sin θ",
     "حلّل القوة المايلة من الأفقي: الأفقية = F cos θ والرأسية = F sin θ"
    ],
    [
     "Fx = 60.0 cos 30 = 51.96 N, Fy = 60.0 sin 30 = 30.0 N",
     "الأفقية = 51.96 نيوتن، والرأسية = 30.0 نيوتن"
    ],
    [
     "Add along x with signs: Rx = 51.96 − 40.0 = 11.96 N, and Ry = 30.0 N",
     "اجمع على المحور الأفقي بالإشارات: 11.96 نيوتن، والرأسي 30.0 نيوتن"
    ],
    [
     "R = √(11.96² + 30.0²) = 32.3 N at tan⁻¹(30.0 / 11.96) = 68.3° above the right",
     "المحصلة = 32.3 نيوتن بزاوية 68.3 فوق اليمين"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "An angled force is not added as it stands. Take its components first, keep the sign of the opposing force, and never use sin for the horizontal part when the angle is measured from the horizontal.",
   "ar": "القوة المايلة ما بتتجمعش زي ما هي. هات مركباتها الأول، وحافظ على إشارة القوة المعاكسة، وما تستخدمش الجيب للجزء الأفقي والزاوية متقاسة من الأفقي."
  },
  {
   "t": "h",
   "en": "Practice problems, solved",
   "ar": "مسائل للتدريب محلولة"
  },
  {
   "t": "steps",
   "items": [
    [
     "1) A 0.750 kg book rests on a table. W = 0.750 × 9.81 = 7.36 N downward, and N = 7.36 N upward",
     "١) كتاب 0.750 كجم ساكن على طاولة: الوزن = 7.36 نيوتن لتحت، والعمودي = 7.36 نيوتن لفوق"
    ],
    [
     "2) 24.0 N east and 18.0 N north on a ring: R = √(24.0² + 18.0²) = 30.0 N at 36.9° north of east",
     "٢) 24.0 شرق و18.0 شمال على حلقة: المحصلة = 30.0 نيوتن بزاوية 36.9 شمال الشرق"
    ],
    [
     "3) A 150 N load hangs from two equal ropes at 35° above the horizontal: 2T sin 35° = 150, so each rope carries T = 131 N",
     "٣) حمل 150 نيوتن معلق من حبلين متساويين بزاوية 35 فوق الأفقي: كل حبل بيشيل 131 نيوتن"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Definitions bank",
   "ar": "بنك التعريفات"
  },
  {
   "t": "defs",
   "items": [
    [
     "Concurrent forces",
     "قوى متلاقية",
     "Forces that all act at one point",
     "قوى كلها بتأثر في نقطة واحدة"
    ],
    [
     "Equilibrant",
     "الموازنة",
     "Equal and opposite to the resultant, so adding it gives equilibrium",
     "متساوية ومعاكسة للمحصلة، فبإضافتها يحصل الاتزان"
    ],
    [
     "Normal contact force",
     "قوة التلامس العمودية",
     "Perpendicular to the surface, pushing away",
     "عمودية على السطح وبدفع بعيد"
    ],
    [
     "Friction",
     "الاحتكاك",
     "Along the surface, opposing sliding or its tendency",
     "على السطح، وبيقاوم الانزلاق أو محاولته"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Formulas bank",
   "ar": "بنك القوانين"
  },
  {
   "t": "steps",
   "items": [
    [
     "W = m·g, with g = 9.81 N/kg downward",
     "الوزن = الكتلة × 9.81، ولتحت"
    ],
    [
     "ΣFx = 0 and ΣFy = 0 — the equilibrium condition",
     "شرط الاتزان في المحورين"
    ],
    [
     "R = ΣF with signs — one line, one positive direction",
     "المحصلة بالجمع بالإشارات على خط واحد"
    ],
    [
     "E = −R — the equilibrant against the resultant",
     "الموازنة معاكسة للمحصلة"
    ],
    [
     "R = √(Rx² + Ry²) and θ = tan⁻¹(Ry / Rx) from +x",
     "المقدار من المركبتين، والزاوية من المحور الموجب"
    ],
    [
     "Fx = F cos θ and Fy = F sin θ, with θ from the horizontal",
     "المركبات من الزاوية الأفقية"
    ],
    [
     "1 kN = 1000 N",
     "الكيلونيوتن = 1000 نيوتن"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Flashcards",
   "ar": "بطاقات المراجعة"
  }
 ],
 "mistakes": [
  [
   "Treating zero velocity as equilibrium",
   "At the top of a throw the ball stops for an instant, but its acceleration is g downward, so the forces do not balance.",
   "في أعلى نقطة الكرة بتقف لحظة، لكن عجلتها g لتحت، فالقوى مش متوازنة."
  ],
  [
   "Calling W and N an action-reaction pair",
   "Both act on the same object, which is exactly why they can balance; a pair acts on two different objects.",
   "الاتنين على نفس الجسم، وعشان كده ينفع يتوازنوا؛ الزوج بيأثر على جسمين مختلفين."
  ],
  [
   "Dropping the sign on one line",
   "Left is negative, not just smaller: +17.0 + 8.00 − 12.0 = +13.0 N.",
   "اليسار سالب ومش أصغر بس: المحصلة = +13.0 نيوتن."
  ],
  [
   "Adding newtons to kilonewtons",
   "One force unit throughout: 1 kN = 1000 N, so convert before adding.",
   "وحدة قوة واحدة: الكيلونيوتن = 1000 نيوتن، فحوّل قبل الجمع."
  ],
  [
   "Adding perpendicular forces as numbers",
   "30.0 N east and 40.0 N north give 50.0 N by Pythagoras, never 70.0 N.",
   "30.0 شرق و40.0 شمال محصلتهم 50.0 بفيثاغورس، مش 70.0."
  ],
  [
   "Giving an angle with no reference axis",
   "53.1° alone says nothing: write north of east, or the angle from +x.",
   "53.1 لوحدها مش بتقول حاجة: اكتب شمال الشرق أو الزاوية من المحور الموجب."
  ]
 ],
 "flash": [
  [
   "What does equilibrium mean?",
   "يعني إيه اتزان؟",
   "Zero acceleration: ΣFx = 0 and ΣFy = 0. At rest, or at constant velocity.",
   "عجلة صفر: مجموع القوى في المحورين = صفر. ساكن أو بسرعة ثابتة."
  ],
  [
   "Name the five common forces",
   "اذكر القوى الخمسة",
   "Weight W down, normal N away from the surface, tension T along the rope away, applied P or F, friction f along the surface.",
   "الوزن لتحت، والعمودي بعيد عن السطح، والشد على الحبل بعيد، والمؤثرة، والاحتكاك على السطح."
  ],
  [
   "Why can W and N balance?",
   "ليه الوزن والعمودي بيتوازنوا؟",
   "Both act on the same object, and two forces on one object can balance. A pair acts on two objects.",
   "الاتنين على نفس الجسم، وقوتين على جسم واحد ينفع يتوازنوا. الزوج بيأثر على جسمين."
  ],
  [
   "How do you add forces on one line?",
   "إزاي تجمع قوى على خط واحد؟",
   "Pick a positive direction, add with signs: +17.0 + 8.00 − 12.0 = +13.0 N, and the equilibrant is −13.0 N.",
   "اختار اتجاه موجب واجمع بالإشارات، والموازنة معاكسة."
  ],
  [
   "How do you combine perpendicular forces?",
   "إزاي تجمع قوى متعامدة؟",
   "R = √(Rx² + Ry²), then θ = tan⁻¹(Ry/Rx) from +x: 30.0 and 40.0 give 50.0 N at 53.1° north of east.",
   "بفيثاغورس للمقدار، والزاوية من المحور الموجب."
  ],
  [
   "What do you do with an angled pull?",
   "تعمل إيه مع قوة مايلة؟",
   "Split it into F cos θ and F sin θ, add the x parts with signs, then recombine with Pythagoras.",
   "حلّلها لمركبتين، واجمع الأفقي بالإشارات، وبعدين ارجع للمحصلة بفيثاغورس."
  ]
 ],
 "quiz": [
  {
   "q": "A lamp hangs at rest. It is in equilibrium because",
   "qAr": "لمبة معلقة ساكنة. هي في اتزان لأن",
   "opts": [
    "its weight is zero",
    "the rope is light",
    "its acceleration is zero",
    "no forces act on it"
   ],
   "optAr": [
    "وزنها صفر",
    "الحبل خفيف",
    "عجلتها صفر",
    "مفيش قوى بتأثر عليها"
   ],
   "a": 2,
   "ex": "At rest with the forces balancing means a = 0.",
   "exAr": "ساكنة والقوى متوازنة يعني العجلة صفر."
  },
  {
   "q": "The force perpendicular to a surface, pushing the object away, is",
   "qAr": "القوة العمودية على السطح اللي بتدفع الجسم بعيد هي",
   "opts": [
    "tension",
    "friction",
    "the normal contact force",
    "weight"
   ],
   "optAr": [
    "الشد",
    "الاحتكاك",
    "قوة التلامس العمودية",
    "الوزن"
   ],
   "a": 2,
   "ex": "That is the normal contact force N.",
   "exAr": "دي قوة التلامس العمودية."
  },
  {
   "q": "A flexible rope can",
   "qAr": "الحبل المرن يقدر",
   "opts": [
    "neither",
    "pull only",
    "push only",
    "push and pull"
   ],
   "optAr": [
    "ولا حاجة",
    "يشد بس",
    "يدفع بس",
    "يدفع ويشد"
   ],
   "a": 1,
   "ex": "A rope pulls along its length and cannot push.",
   "exAr": "الحبل بيشد على طوله وما يقدرش يدفع."
  },
  {
   "q": "One kilonewton is",
   "qAr": "الكيلونيوتن بيساوي",
   "opts": [
    "9.81 N",
    "1000 N",
    "0.001 N",
    "100 N"
   ],
   "optAr": [
    "9.81 نيوتن",
    "1000 نيوتن",
    "0.001 نيوتن",
    "100 نيوتن"
   ],
   "a": 1,
   "ex": "1 kN = 1000 N.",
   "exAr": "الكيلونيوتن = 1000 نيوتن."
  },
  {
   "q": "The weight of a 3.00 kg bag is",
   "qAr": "وزن شنطة 3.00 كجم كام؟",
   "opts": [
    "29.4 N downward",
    "0.31 N",
    "9.81 N",
    "3.00 N"
   ],
   "optAr": [
    "29.4 نيوتن لتحت",
    "0.31 نيوتن",
    "9.81 نيوتن",
    "3.00 نيوتن"
   ],
   "a": 0,
   "ex": "W = 3.00 × 9.81 = 29.43, so 29.4 N downward.",
   "exAr": "الوزن = 29.4 نيوتن لتحت."
  },
  {
   "q": "A 2.00 kg book rests on a table. The normal force is",
   "qAr": "كتاب 2.00 كجم ساكن على طاولة. قوة العمودي كام؟",
   "opts": [
    "9.81 N upward",
    "19.6 N upward",
    "2.00 N upward",
    "19.6 N downward"
   ],
   "optAr": [
    "9.81 نيوتن لفوق",
    "19.6 نيوتن لفوق",
    "2.00 نيوتن لفوق",
    "19.6 نيوتن لتحت"
   ],
   "a": 1,
   "ex": "N = W = 19.6 N, pushing away from the table.",
   "exAr": "العمودي = الوزن = 19.6 نيوتن، وبيدفع بعيد عن الطاولة."
  },
  {
   "q": "The weight and the normal force on the same book are",
   "qAr": "الوزن وقوة العمودي على نفس الكتاب هما",
   "opts": [
    "always unequal",
    "the same force twice",
    "an action–reaction pair",
    "two forces on the same object"
   ],
   "optAr": [
    "مش متساويين دايمًا",
    "نفس القوة مرتين",
    "زوج فعل ورد فعل",
    "قوتين على نفس الجسم"
   ],
   "a": 3,
   "ex": "Both act on the book, which is why they can balance.",
   "exAr": "الاتنين على الكتاب، وعشان كده ينفع يتوازنوا."
  },
  {
   "q": "Forces 17.0 N right, 8.00 N right and 12.0 N left act on a ring. The resultant is",
   "qAr": "17.0 يمين و8.00 يمين و12.0 يسار على حلقة. المحصلة كام؟",
   "opts": [
    "37.0 N right",
    "zero",
    "13.0 N right",
    "13.0 N left"
   ],
   "optAr": [
    "37.0 نيوتن لليمين",
    "صفر",
    "13.0 نيوتن لليمين",
    "13.0 نيوتن لليسار"
   ],
   "a": 2,
   "ex": "+17.0 + 8.00 − 12.0 = +13.0 N.",
   "exAr": "المحصلة = +13.0 نيوتن لليمين."
  },
  {
   "q": "Forces of 30.0 N east and 40.0 N north act on a ring. The resultant is",
   "qAr": "30.0 شرق و40.0 شمال على حلقة. المحصلة كام؟",
   "opts": [
    "50.0 N at 36.9°",
    "10.0 N",
    "50.0 N at 53.1° north of east",
    "70.0 N"
   ],
   "optAr": [
    "50.0 نيوتن بزاوية 36.9",
    "10.0 نيوتن",
    "50.0 نيوتن بزاوية 53.1 شمال الشرق",
    "70.0 نيوتن"
   ],
   "a": 2,
   "ex": "√(30.0² + 40.0²) = 50.0 N at tan⁻¹(40.0/30.0) = 53.1° north of east.",
   "exAr": "المحصلة 50.0 نيوتن بزاوية 53.1 شمال الشرق."
  },
  {
   "q": "60.0 N at 30° above the right acts with 40.0 N left. The resultant is",
   "qAr": "60.0 بزاوية 30 فوق اليمين مع 40.0 يسار. المحصلة كام؟",
   "opts": [
    "51.9 N at 30°",
    "100 N",
    "20.0 N",
    "32.3 N at 68.3° above the right"
   ],
   "optAr": [
    "51.9 نيوتن بزاوية 30",
    "100 نيوتن",
    "20.0 نيوتن",
    "32.3 نيوتن بزاوية 68.3 فوق اليمين"
   ],
   "a": 3,
   "ex": "Rx = 51.96 − 40.0 = 11.96 N and Ry = 30.0 N, so R = 32.3 N at 68.3°.",
   "exAr": "الأفقي = 11.96 والرأسي = 30.0، فالمحصلة 32.3 نيوتن بزاوية 68.3."
  }
 ]
},
"mechanics-l5": {
 "titleAr": "العزم والاتزان الدوراني",
 "detail": "Bell Tower: Mechanics Lecture 5 — what a moment is, the perpendicular distance, the force behind a moment, the couple, and the pivot and the lever, with the formula sheet, flashcards and a six-question exam",
 "blocks": [
  {
   "t": "lead",
   "en": "Lecture 5 in six stations: what a moment is, the perpendicular distance, the force behind a moment, the couple, and the pivot and the lever, then the exam room. One formula, M = F d⊥, carries the whole lecture, and every station shows where the mark is lost before the six exam questions close it.",
   "ar": "المحاضرة الخامسة في ست محطات: إيه هو العزم، والمسافة العمودية، والقوة من العزم، والزوجان، والارتكاز والعتلة، وبعدها غرفة الامتحان. قانون واحد، العزم = القوة × المسافة العمودية، شايل المحاضرة كلها، وكل محطة بتوضح فين بتضيع الدرجة قبل ما الست أسئلة يقفلوا المحاضرة."
  },
  {
   "t": "h",
   "en": "The route: six stations",
   "ar": "خريطة المحاضرة: ست محطات"
  },
  {
   "t": "steps",
   "items": [
    [
     "Station 1 — what a moment is",
     "المحطة 1 — ما هو العزم"
    ],
    [
     "Station 2 — the perpendicular distance",
     "المحطة 2 — المسافة العمودية"
    ],
    [
     "Station 3 — force from a moment",
     "المحطة 3 — القوة من العزم"
    ],
    [
     "Station 4 — the couple",
     "المحطة 4 — الزوجان"
    ],
    [
     "Station 5 — the pivot and the lever",
     "المحطة 5 — الارتكاز والعتلة"
    ],
    [
     "Station 6 — the exam room",
     "المحطة 6 — غرفة الامتحان"
    ]
   ]
  },
  {
   "t": "h",
   "en": "What the exam asks first",
   "ar": "الأهم للامتحان"
  },
  {
   "t": "cmp",
   "head": [
    "Weight",
    "The point it tests"
   ],
   "headAr": [
    "الوزن",
    "النقطة اللي بيختبرها"
   ],
   "rows": [
    [
     "★★★",
     "M = F d⊥, with d⊥ perpendicular to the line of action",
     "★★★",
     "العزم = القوة × المسافة العمودية على خط العمل"
    ],
    [
     "★★★",
     "Counterclockwise is positive, clockwise is negative",
     "★★★",
     "عكس عقارب الساعة موجب، ومعها سالب"
    ],
    [
     "★★☆",
     "An angled force: d⊥ = r sin θ or F⊥ = F sin θ",
     "★★☆",
     "القوة المائلة: r sin θ أو F sin θ"
    ],
    [
     "★★☆",
     "A couple: C = F d with a zero resultant force",
     "★★☆",
     "الزوجان: عزم = قوة × مسافة ومحصلة صفر"
    ],
    [
     "★★★",
     "At equilibrium take moments about the pivot: ΣM = 0",
     "★★★",
     "في الاتزان خد العزوم حول الارتكاز"
    ],
    [
     "★☆☆",
     "ΣF = 0 alone is not equilibrium — the couple must vanish too",
     "★☆☆",
     "المحصلة صفر لوحدها مش اتزان، لازم العزم كمان يكون صفر"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Station 1: what a moment is",
   "ar": "المحطة 1: ما هو العزم"
  },
  {
   "t": "fig",
   "src": "m5-moment.jpg",
   "cap": "A 30.0 N force perpendicular to a 0.500 m handle: M = +(30.0)(0.500) = +15.0 N·m, counterclockwise.",
   "capAr": "قوة 30.0 نيوتن عمودية على ذراع 0.500 متر: العزم = +15.0 نيوتن·متر عكس عقارب الساعة."
  },
  {
   "t": "defs",
   "items": [
    [
     "Moment  M",
     "العزم",
     "M = F × d⊥: the force times the perpendicular distance · the unit is the newton metre, N·m · it is a moment, not work, so never write J",
     "العزم = القوة × المسافة العمودية · الوحدة نيوتن·متر · عزم مش شغل، فمينفعش نكتب جول"
    ],
    [
     "Perpendicular distance  d⊥",
     "المسافة العمودية",
     "From the pivot O to the line of action, not along the handle · it is the shortest distance, so it never exceeds r",
     "من نقطة الارتكاز O لخط عمل القوة، مش على طول الذراع · أقصر مسافة، فمش بتزيد عن r"
    ],
    [
     "Sign convention",
     "اتفاقية الإشارة",
     "Counterclockwise is positive and clockwise is negative · the sign comes from the sense of turning, not from the arrow",
     "عكس عقارب الساعة موجب ومعها سالب · الإشارة من اتجاه الدوران مش من شكل السهم"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "F = 30.0 N upward, acting 0.500 m right of O",
     "قوة 30.0 نيوتن لفوق على 0.500 متر يمين O"
    ],
    [
     "The force is perpendicular to the handle, so d⊥ is the full 0.500 m",
     "القوة عمودية على الذراع، فالمسافة العمودية = 0.500 متر كاملة"
    ],
    [
     "It turns the handle counterclockwise, so the moment is positive",
     "بتلف الذراع عكس عقارب الساعة، فالعزم موجب"
    ],
    [
     "MO = +(30.0)(0.500) = +15.0 N·m",
     "العزم = +15.0 نيوتن·متر"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Quantity",
    "Unit and conversion"
   ],
   "headAr": [
    "الكمية",
    "الوحدة والتحويل"
   ],
   "rows": [
    [
     "Distance  d",
     "metre · 200 mm = 0.200 m, 35.0 cm = 0.350 m",
     "المسافة  d",
     "متر · 200 مم = 0.200 متر، و35.0 سم = 0.350 متر"
    ],
    [
     "Force  F",
     "newton · 1.20 kN = 1200 N",
     "القوة  F",
     "نيوتن · 1.20 ك.نيوتن = 1200 نيوتن"
    ],
    [
     "Moment  M",
     "newton metre · moment = force × arm",
     "العزم  M",
     "نيوتن·متر · العزم = قوة × ذراع"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Using the slant distance instead of d⊥ is the mistake that costs the mark: only the perpendicular distance produces the moment, and the sign comes from the sense of turning.",
   "ar": "استخدام المسافة المائلة بدل العمودية هو الخطأ اللي بيضيع الدرجة: المسافة العمودية بس هي اللي بتعمل العزم، والإشارة من اتجاه الدوران."
  },
  {
   "t": "h",
   "en": "Station 2: the perpendicular distance",
   "ar": "المحطة 2: المسافة العمودية"
  },
  {
   "t": "fig",
   "src": "m5-angled.jpg",
   "cap": "80.0 N at 30° to a 0.500 m handle: d⊥ = 0.500 sin 30 = 0.250 m, so M = +(80.0)(0.250) = +20.0 N·m.",
   "capAr": "قوة 80.0 نيوتن بزاوية 30 على ذراع 0.500 متر: المسافة العمودية = 0.250 متر، فالعزم = +20.0 نيوتن·متر."
  },
  {
   "t": "steps",
   "items": [
    [
     "Drop a perpendicular from O onto the line of action: d⊥ = r sin 30° = (0.500)(0.500) = 0.250 m",
     "نزّل عمودي من O على خط عمل القوة: المسافة العمودية = 0.250 متر"
    ],
    [
     "Or take the perpendicular component F⊥ = 80.0 sin 30° = 40.0 N",
     "أو خد المركبة العمودية = 40.0 نيوتن"
    ],
    [
     "M = (80.0)(0.250) = +20.0 N·m either way",
     "العزم = +20.0 نيوتن·متر في الحالتين"
    ],
    [
     "The other component passes through O, so it makes no moment at all",
     "المركبة التانية بتعدي من O فمبتعملش عزم"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Use one route only: d⊥ = r sin θ and F⊥ = F sin θ give the same moment, and using both at once doubles the answer.",
   "ar": "استخدم طريق واحد بس: r sin θ و F sin θ بيدوا نفس العزم، واستخدام الاتنين مع بعض بيضاعف الإجابة."
  },
  {
   "t": "h",
   "en": "Station 3: force from a moment",
   "ar": "المحطة 3: القوة من العزم"
  },
  {
   "t": "steps",
   "items": [
    [
     "Rearrange the law: F = M ÷ d⊥",
     "أعد ترتيب القانون: القوة = العزم ÷ المسافة العمودية"
    ],
    [
     "Convert every length to metres first: 200 mm = 0.200 m, 35.0 cm = 0.350 m",
     "حوّل كل الأطوال للمتر الأول: 200 مم = 0.200 متر، و35.0 سم = 0.350 متر"
    ],
    [
     "Write the moment with its sign, then divide",
     "اكتب العزم بإشارته وبعدها اقسم"
    ],
    [
     "+24.0 ÷ 0.400 = 60.0 N upward at the right end, and the sign matches the counterclockwise turn",
     "24.0 ÷ 0.400 = 60.0 نيوتن لفوق عند الطرف اليمين، والإشارة مطابقة للدوران عكس عقارب الساعة"
    ]
   ]
  },
  {
   "t": "text",
   "en": "A downward force on the right of a wrench turns it clockwise, so a 75.0 N force on a 200 mm arm gives MO = −(75.0)(0.200) = −15.0 N·m, that is 15.0 N·m clockwise.",
   "ar": "قوة لتحت على يمين المفتاح بتلفه مع عقارب الساعة، فقوة 75.0 نيوتن على ذراع 200 مم بتدي عزم = −15.0 نيوتن·متر، أي 15.0 مع عقارب الساعة."
  },
  {
   "t": "warn",
   "en": "A bigger arm needs a smaller force for the same moment, so dividing by the arm is never multiplying by it, and a distance left in millimetres turns 15.0 into 15 000.",
   "ar": "الذراع الأكبر بيحتاج قوة أصغر لنفس العزم، فالقسمة على الذراع مش ضرب، والمسافة لو فضلت بالمليمتر بتحول 15.0 لـ15 000."
  },
  {
   "t": "h",
   "en": "Station 4: the couple",
   "ar": "المحطة 4: الزوجان"
  },
  {
   "t": "defs",
   "items": [
    [
     "Couple  C",
     "الزوجان",
     "Two forces equal in size, opposite in direction, on parallel lines a distance d apart · C = F × d, and its moment is the same about every point",
     "قوتين متساويتين ومتعاكستين على خطين متوازيين بينهم مسافة d · العزم = القوة × المسافة، وهو واحد حول أي نقطة"
    ],
    [
     "Rotational equilibrium",
     "الاتزان الدوراني",
     "ΣM about O = 0 as well as ΣF = 0 · a zero resultant alone is necessary, not sufficient",
     "مجموع العزوم = صفر بالإضافة للمحصلة = صفر · المحصلة الصفر شرط لازم ومش كافي"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Two 20.0 N forces, equal and opposite, 0.500 m apart",
     "قوتين 20.0 نيوتن متساويتين ومتعاكستين والمسافة بينهم 0.500 متر"
    ],
    [
     "ΣFy = +20.0 − 20.0 = 0 N, so the resultant is zero",
     "مجموع القوى الرأسية = صفر، فالمحصلة صفر"
    ],
    [
     "C = −(20.0)(0.500) = −10.0 N·m, that is 10.0 N·m clockwise",
     "عزم الزوجين = −10.0 نيوتن·متر، أي 10.0 مع عقارب الساعة"
    ],
    [
     "ΣF = 0 but ΣM ≠ 0, so the body spins in place and is not in equilibrium",
     "المحصلة صفر لكن العزوم مش صفر، فالجسم بيلف في مكانه ومش في اتزان"
    ]
   ]
  },
  {
   "t": "text",
   "en": "Couples you already use: a steering wheel with two hands, a screwdriver turned by the wrist, and a tap handle where a small force on a small distance still turns it.",
   "ar": "أزواج بتستخدمها كل يوم: طارة العربية بإيدين، والمفك اللي بيلفه رسغك، وحنفية المية اللي قوة صغيرة على مسافة صغيرة بتلفها."
  },
  {
   "t": "h",
   "en": "Station 5: the pivot and the lever",
   "ar": "المحطة 5: الارتكاز والعتلة"
  },
  {
   "t": "fig",
   "src": "m5-lever.jpg",
   "cap": "Moments about the pivot: 0.900 E = 120 × 0.300 = 36.0, so E = 40.0 N, and then ΣFy gives R = 160 N.",
   "capAr": "العزوم حول الارتكاز: 0.900 × E = 36.0، فالمجهود = 40.0 نيوتن، وبعدها مجموع القوى بيدي رد الفعل = 160 نيوتن."
  },
  {
   "t": "steps",
   "items": [
    [
     "Pick the pivot: the reaction R acts at O, so its moment arm is zero and it drops out",
     "اختار نقطة الارتكاز: رد الفعل R بيأثر عند O فذراعه صفر وبيختفي"
    ],
    [
     "ΣMO = +(0.900)E − (120)(0.300) = 0",
     "مجموع العزوم حول O = 0.900 × E − 120 × 0.300 = 0"
    ],
    [
     "0.900E = 36.0, so E = 40.0 N",
     "0.900 × E = 36.0، إذن المجهود = 40.0 نيوتن"
    ],
    [
     "Then ΣFy = 0 gives R − 120 − 40.0 = 0, so R = 160 N upward",
     "وبعدها مجموع القوى يعطي رد الفعل = 160 نيوتن لفوق"
    ],
    [
     "Moment equation first, force equation second",
     "معادلة العزم الأول، وبعدها معادلة القوى"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Four rules carry every problem: choose the point that removes the unknown reaction, hold one sign convention, list perpendicular arms and not slant lengths, and convert mm and kN before multiplying.",
   "ar": "أربع قواعد بتحل كل مسألة: اختار النقطة اللي بتشيل المجهول، وامشي على اتفاقية إشارة واحدة، واكتب المسافات العمودية مش المائلة، وحوّل المليمتر والكيلونيوتن قبل الضرب."
  },
  {
   "t": "h",
   "en": "Station 6: the exam room",
   "ar": "المحطة 6: غرفة الامتحان"
  },
  {
   "t": "defs",
   "items": [
    [
     "M = F d⊥",
     "العزم = القوة × المسافة العمودية",
     "The moment of a perpendicular force",
     "عزم قوة عمودية"
    ],
    [
     "M = F r sin θ",
     "العزم = القوة × الذراع × sin θ",
     "The moment of an angled force",
     "عزم قوة مائلة"
    ],
    [
     "F = M ÷ d⊥",
     "القوة = العزم ÷ المسافة",
     "The force needed for a stated moment",
     "القوة اللازمة لعزم معين"
    ],
    [
     "C = F d",
     "عزم الزوجين = القوة × المسافة",
     "The moment of a couple",
     "عزم الزوجين"
    ],
    [
     "ΣM about O = 0",
     "مجموع العزوم = صفر",
     "Rotational equilibrium",
     "اتزان العزوم"
    ],
    [
     "ΣF = 0 and ΣM = 0",
     "المحصلة = صفر والعزوم = صفر",
     "Full static equilibrium",
     "الاتزان الكامل"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Using the slant length instead of d⊥",
   "Only the perpendicular distance makes a moment: 0.500 m at 30° gives d⊥ = 0.250 m, not 0.500 m.",
   "المسافة العمودية بس هي اللي بتعمل عزم: 0.500 متر بزاوية 30 بتدي 0.250 متر، مش 0.500."
  ],
  [
   "Using r sin θ and F sin θ together",
   "They are two views of one product, so using both doubles the answer.",
   "الاتنين وجهين لنفس الضرب، واستخدامهم مع بعض بيضاعف الإجابة."
  ],
  [
   "Leaving the distance in millimetres",
   "Convert first: 200 mm = 0.200 m, otherwise a −15.0 N·m moment becomes 15 000.",
   "حوّل الأول: 200 مم = 0.200 متر، وإلا العزم يبقى 15 000 بدل 15.0."
  ],
  [
   "Writing the unit as J",
   "A moment is in N·m and is not work, so joule is wrong even though the dimensions match.",
   "العزم بالنيوتن·متر ومش شغل، فالجول غلط حتى لو الأبعاد متطابقة."
  ],
  [
   "Taking the sign from the arrow",
   "The sign comes from the sense of turning: counterclockwise is positive, clockwise negative.",
   "الإشارة من اتجاه الدوران: عكس عقارب الساعة موجب ومعها سالب."
  ],
  [
   "Treating ΣF = 0 as equilibrium",
   "A couple has a zero resultant and still turns the body, so ΣM = 0 is needed as well.",
   "الزوجان محصلتهم صفر وبرضه بيلفوا الجسم، فلازم العزوم كمان تكون صفر."
  ]
 ],
 "flash": [
  [
   "What is a moment?",
   "إيه هو العزم؟",
   "M = F d⊥, the force times the perpendicular distance, in N·m and never J. Counterclockwise is positive.",
   "العزم = القوة × المسافة العمودية، بالنيوتن·متر ومش جول. عكس عقارب الساعة موجب."
  ],
  [
   "What is d⊥?",
   "إيه هي المسافة العمودية؟",
   "The shortest distance from the pivot O to the line of action, so it never exceeds r.",
   "أقصر مسافة من الارتكاز O لخط عمل القوة، فمش بتزيد عن r."
  ],
  [
   "How do you handle an angled force?",
   "إزاي تتعامل مع قوة مائلة؟",
   "Use d⊥ = r sin θ or F⊥ = F sin θ, one route only: 80.0 N at 30° on 0.500 m gives +20.0 N·m.",
   "استخدم r sin θ أو F sin θ، طريق واحد بس: القوة المائلة على 0.500 متر بتدي +20.0 نيوتن·متر."
  ],
  [
   "How do you find the force from a moment?",
   "إزاي تجيب القوة من العزم؟",
   "F = M ÷ d⊥, after converting mm and cm to metres: 24.0 ÷ 0.400 = 60.0 N.",
   "القوة = العزم ÷ المسافة، بعد تحويل المليمتر والسم للمتر."
  ],
  [
   "What is a couple?",
   "إيه هو الزوجان؟",
   "Two equal, opposite, parallel forces a distance d apart: C = F d, the same about every point, with a zero resultant.",
   "قوتين متساويتين ومتعاكستين ومتوازيتين بينهم مسافة d: العزم = القوة × المسافة، ومحصلة صفر."
  ],
  [
   "How do you solve a lever?",
   "إزاي تحل العتلة؟",
   "Take moments about the pivot so the reaction drops out, solve for the effort, then use ΣFy = 0 for the reaction.",
   "خد العزوم حول الارتكاز عشان رد الفعل يختفي، وهات المجهود، وبعدها مجموع القوى لرد الفعل."
  ]
 ],
 "quiz": [
  {
   "q": "A 30.0 N upward force acts 0.500 m right of O. Its moment about O is",
   "qAr": "قوة 30.0 نيوتن لفوق على 0.500 متر يمين O. عزمها حول O",
   "opts": [
    "+15.0 N·m counterclockwise",
    "+60.0 N·m",
    "zero",
    "−15.0 N·m clockwise"
   ],
   "optAr": [
    "+15.0 نيوتن·متر عكس عقارب الساعة",
    "+60.0 نيوتن·متر",
    "صفر",
    "−15.0 نيوتن·متر مع عقارب الساعة"
   ],
   "a": 0,
   "ex": "MO = +(30.0)(0.500) = +15.0 N·m.",
   "exAr": "العزم = +15.0 نيوتن·متر عكس عقارب الساعة."
  },
  {
   "q": "A 75.0 N perpendicular force acts on a 200 mm wrench. The moment is",
   "qAr": "قوة عمودية 75.0 نيوتن على مفتاح 200 مم. العزم",
   "opts": [
    "−15.0 N·m",
    "−37.5 N·m",
    "+15.0 N·m",
    "−0.375 N·m"
   ],
   "optAr": [
    "−15.0 نيوتن·متر",
    "−37.5 نيوتن·متر",
    "+15.0 نيوتن·متر",
    "−0.375 نيوتن·متر"
   ],
   "a": 0,
   "ex": "d⊥ = 0.200 m, so MO = −(75.0)(0.200) = −15.0 N·m.",
   "exAr": "المسافة = 0.200 متر، فالعزم = −15.0 نيوتن·متر."
  },
  {
   "q": "What perpendicular force at 0.400 m gives +24.0 N·m?",
   "qAr": "إيه القوة العمودية على 0.400 متر اللي بتدي +24.0 نيوتن·متر؟",
   "opts": [
    "9.60 N",
    "60.0 N",
    "0.0167 N",
    "24.4 N"
   ],
   "optAr": [
    "9.60 نيوتن",
    "60.0 نيوتن",
    "0.0167 نيوتن",
    "24.4 نيوتن"
   ],
   "a": 1,
   "ex": "F = 24.0 ÷ 0.400 = 60.0 N.",
   "exAr": "القوة = 24.0 ÷ 0.400 = 60.0 نيوتن."
  },
  {
   "q": "Two 20.0 N forces, opposite and 0.500 m apart, give",
   "qAr": "قوتين 20.0 نيوتن متعاكستين والمسافة بينهم 0.500 متر بتدوا",
   "opts": [
    "resultant 0 N, couple 20.0 N·m",
    "resultant 0 N, couple 0",
    "resultant 40 N, couple 10.0 N·m",
    "resultant 0 N, couple 10.0 N·m"
   ],
   "optAr": [
    "محصلة صفر وعزم 20.0 نيوتن·متر",
    "محصلة صفر وعزم صفر",
    "محصلة 40 نيوتن وعزم 10.0 نيوتن·متر",
    "محصلة صفر وعزم زوجين 10.0 نيوتن·متر"
   ],
   "a": 3,
   "ex": "ΣF = 0 and C = (20.0)(0.500) = 10.0 N·m.",
   "exAr": "المحصلة صفر وعزم الزوجين = 10.0 نيوتن·متر."
  },
  {
   "q": "A 120 N load sits 0.300 m right of the pivot. The effort 0.900 m left of it is",
   "qAr": "حمل 120 نيوتن على 0.300 متر يمين الارتكاز. المجهود على 0.900 متر شماله",
   "opts": [
    "160 N",
    "360 N",
    "13.3 N",
    "40.0 N"
   ],
   "optAr": [
    "160 نيوتن",
    "360 نيوتن",
    "13.3 نيوتن",
    "40.0 نيوتن"
   ],
   "a": 3,
   "ex": "0.900E = 36.0, so E = 40.0 N.",
   "exAr": "0.900 × E = 36.0، فالمجهود = 40.0 نيوتن."
  },
  {
   "q": "An 80.0 N force at 30° to a 0.500 m handle gives a moment of",
   "qAr": "قوة 80.0 نيوتن بزاوية 30 على ذراع 0.500 متر بتدي عزم",
   "opts": [
    "+40.0 N·m",
    "+34.6 N·m",
    "+20.0 N·m",
    "+10.0 N·m"
   ],
   "optAr": [
    "+40.0 نيوتن·متر",
    "+34.6 نيوتن·متر",
    "+20.0 نيوتن·متر",
    "+10.0 نيوتن·متر"
   ],
   "a": 2,
   "ex": "M = (80.0)(0.500) sin 30° = +20.0 N·m.",
   "exAr": "العزم = 80.0 × 0.500 × sin 30 = +20.0 نيوتن·متر."
  }
 ]
},
"mechanics-l6": {
 "titleAr": "الاحتكاك والاتزان",
 "detail": "Stone Anchor: Mechanics Lecture 6 — contact forces, static friction and its limit, the direction of friction, an angled pull against a push, and weight on a ramp, with the formula sheet, flashcards and a six-question exam",
 "blocks": [
  {
   "t": "lead",
   "en": "Lecture 6 in six stations: contact forces, static friction and its limit, which way friction points, an angled pull against a push, weight on a ramp, then the exam room. One question runs through the whole lecture: is the friction the balance needs smaller than the friction the surface can give?",
   "ar": "المحاضرة السادسة في ست محطات: قوى التلامس، والاحتكاك السكوني وحدوده، واتجاه الاحتكاك، والسحب المائل مقابل الدفع، والوزن على منحدر، وبعدها غرفة الامتحان. سؤال واحد بيعدي على المحاضرة كلها: الاحتكاك اللي الاتزان محتاجه أصغر من الاحتكاك اللي السطح يقدر يديه؟"
  },
  {
   "t": "h",
   "en": "The route: six stations",
   "ar": "خريطة المحاضرة: ست محطات"
  },
  {
   "t": "steps",
   "items": [
    [
     "Station 1 — contact forces",
     "المحطة 1 — قوى التلامس"
    ],
    [
     "Station 2 — static friction and its limit",
     "المحطة 2 — الاحتكاك السكوني وحدوده"
    ],
    [
     "Station 3 — which way does friction point",
     "المحطة 3 — اتجاه الاحتكاك"
    ],
    [
     "Station 4 — an angled pull against a push",
     "المحطة 4 — السحب المائل مقابل الدفع"
    ],
    [
     "Station 5 — weight on a ramp",
     "المحطة 5 — الوزن على منحدر"
    ],
    [
     "Station 6 — the exam room",
     "المحطة 6 — غرفة الامتحان"
    ]
   ]
  },
  {
   "t": "h",
   "en": "What the exam asks first",
   "ar": "الأهم للامتحان"
  },
  {
   "t": "cmp",
   "head": [
    "Weight",
    "The point it tests"
   ],
   "headAr": [
    "الوزن",
    "النقطة اللي بيختبرها"
   ],
   "rows": [
    [
     "★★★",
     "The normal force is perpendicular to the surface, friction is parallel to it",
     "★★★",
     "العمودية على السطح والاحتكاك موازي له"
    ],
    [
     "★★★",
     "fs,max = μs R, and μs W only when N = W",
     "★★★",
     "الحد الأقصى = μs × R، وμs × الوزن لو العمودية = الوزن بس"
    ],
    [
     "★★★",
     "Actual friction is only what balance needs, never more than the limit",
     "★★★",
     "الاحتكاك الفعلي قد ما يحتاجه الاتزان بس، ومش أكتر من الحد"
    ],
    [
     "★★★",
     "Friction opposes the tendency to slip, not the bigger force",
     "★★★",
     "الاحتكاك يعاكس اتجاه الانزلاق، مش القوة الأكبر"
    ],
    [
     "★★☆",
     "On a ramp: W∥ = W sin θ, W⊥ = W cos θ, R = W cos θ",
     "★★☆",
     "على المنحدر: المركبة الموازية = W sin θ والعمودية = W cos θ"
    ],
    [
     "★★☆",
     "Compare the friction needed with the maximum available",
     "★★☆",
     "قارن الاحتكاك المطلوب بالحد الأقصى المتاح"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Station 1: contact forces",
   "ar": "المحطة 1: قوى التلامس"
  },
  {
   "t": "fig",
   "src": "m6-normal.jpg",
   "cap": "A 3.00 kg book at rest: W = 29.4 N down, N = 29.4 N up, and f = 0 N because nothing tries to slide it.",
   "capAr": "كتاب 3.00 كجم ساكن: الوزن 29.4 نيوتن لتحت، والعمودية 29.4 نيوتن لفوق، والاحتكاك صفر لأن مفيش حاجة بتحاول تزحلقه."
  },
  {
   "t": "defs",
   "items": [
    [
     "Normal force  N",
     "القوة العمودية",
     "Acts perpendicular to the contact surface · a push from the surface, never a pull · N = W on a horizontal surface with no other vertical force, and N = W cos θ on a ramp",
     "بتأثر عمودية على سطح التلامس · دفعة من السطح مش شد · تساوي الوزن على سطح أفقي بدون قوة رأسية تانية، وعلى المنحدر = W cos θ"
    ],
    [
     "Friction  f",
     "الاحتكاك",
     "Acts parallel to the surface · opposes sliding or the tendency to slide · adjusts to what balance needs, up to a limit · zero is allowed",
     "بيأثر موازي للسطح · يعاكس الانزلاق أو محاولته · بيتظبط على اللي الاتزان محتاجه لحد أقصى قيمة · والصفر مسموح"
    ],
    [
     "Reaction  R",
     "رد الفعل",
     "The normal force at the surface on a ramp, perpendicular to the slope",
     "القوة العمودية عند السطح على المنحدر، عمودية على الميل"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "W = m·g = 3.00 × 9.81 = 29.43 N downward",
     "الوزن = 3.00 × 9.81 = 29.43 نيوتن لتحت"
    ],
    [
     "ΣFy = 0 gives N − W = 0, so N = 29.4 N upward",
     "مجموع القوى الرأسية = صفر، فالعمودية = 29.4 نيوتن لفوق"
    ],
    [
     "No horizontal force tends to slide the book, so f = 0 N",
     "مفيش قوة أفقية تحاول تزحلق الكتاب، فالاحتكاك = صفر"
    ],
    [
     "A rough surface can give zero friction when none is needed",
     "السطح الخشن بيدي احتكاك صفر لما مفيش حاجة ليه"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "μs W is the maximum available, not the value in use. The actual friction is only what the balance needs, the maximum applies at impending slip, and when the normal force is not the weight the limit is μs R.",
   "ar": "μs × الوزن هو أقصى قيمة متاحة مش القيمة الشغالة. الاحتكاك الفعلي قد اللي الاتزان محتاجه، والحد الأقصى عند وشك الانزلاق، ولو العمودية مش الوزن فالحد = μs × R."
  },
  {
   "t": "h",
   "en": "Station 2: static friction and its limit",
   "ar": "المحطة 2: الاحتكاك السكوني وحدوده"
  },
  {
   "t": "fig",
   "src": "m6-limit.jpg",
   "cap": "A 20.0 kg box with μs = 0.350: the limit is 68.67 N, and the same box stays at rest under 20 N and under 40 N.",
   "capAr": "صندوق 20.0 كجم ومعامل 0.350: الحد الأقصى 68.67 نيوتن، ونفس الصندوق يفضل ساكن تحت 20 و40 نيوتن."
  },
  {
   "t": "defs",
   "items": [
    [
     "Limiting friction  fs,max",
     "الحد الأقصى للاحتكاك",
     "fs,max = μs R · the largest friction the surface can supply · reached only at impending slip",
     "أكبر احتكاك يقدر السطح يديه · بيوصل له عند وشك الانزلاق بس"
    ],
    [
     "Range of static friction",
     "مدى الاحتكاك السكوني",
     "0 ≤ |fs| ≤ fs,max · the actual value sits anywhere in that range, set by the balance",
     "القيمة الفعلية في أي مكان في المدى، والاتزان هو اللي بيحددها"
    ],
    [
     "Impending slip",
     "وشك الانزلاق",
     "At rest but about to move: here P = fs = fs,max",
     "ساكن لكن على وشك يتحرك: هنا الدفع = الاحتكاك = الحد الأقصى"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "W = 20.0 × 9.81 = 196.2 N",
     "الوزن = 20.0 × 9.81 = 196.2 نيوتن"
    ],
    [
     "fs,max = 0.350 × 196.2 = 68.67 N",
     "الحد الأقصى = 0.350 × 196.2 = 68.67 نيوتن"
    ],
    [
     "P = 20.0 N: friction returns 20.0 N, the box stays at rest",
     "دفع 20.0 نيوتن: الاحتكاك يرد 20.0 نيوتن، والصندوق ساكن"
    ],
    [
     "P = 40.0 N: friction rises to 40.0 N, still below 68.67 N",
     "دفع 40.0 نيوتن: الاحتكاك يزيد لـ40.0 نيوتن، لسه أقل من 68.67"
    ],
    [
     "P = 68.67 N: friction has reached its limit and the box is about to slip",
     "دفع 68.67 نيوتن: الاحتكاك وصل الحد، والصندوق على وشك الانزلاق"
    ]
   ]
  },
  {
   "t": "text",
   "en": "One order of work answers any friction question: find the normal force, compute the maximum, compute the friction the balance needs, then compare the two. Smaller means rest, bigger means slip.",
   "ar": "ترتيب واحد بيجاوب أي سؤال احتكاك: هات القوة العمودية، واحسب الحد الأقصى، واحسب الاحتكاك اللي الاتزان محتاجه، وقارن الاتنين. أصغر يعني ساكن، وأكبر يعني بينزلق."
  },
  {
   "t": "h",
   "en": "Station 3: which way does friction point",
   "ar": "المحطة 3: اتجاه الاحتكاك"
  },
  {
   "t": "steps",
   "items": [
    [
     "A 50.0 kg box is pushed 220 N to the left and 150 N to the right",
     "صندوق 50.0 كجم مدفوع 220 نيوتن لليسار و150 نيوتن لليمين"
    ],
    [
     "Without friction: 150 − 220 = −70 N, so the tendency is 70 N to the left",
     "بدون احتكاك: 150 − 220 = −70 نيوتن، فالانزلاق المحتمل 70 نيوتن لليسار"
    ],
    [
     "Balance: 150 + fs − 220 = 0, so fs = 70.0 N to the right",
     "الاتزان: 150 + الاحتكاك − 220 = 0، فالاحتكاك = 70.0 نيوتن لليمين"
    ],
    [
     "Limit: W = 490.5 N and fs,max = 0.200 × 490.5 = 98.1 N",
     "الحد الأقصى = 0.200 × 490.5 = 98.1 نيوتن"
    ],
    [
     "70.0 N < 98.1 N, so the box stays at rest with 70.0 N of friction",
     "70.0 أقل من 98.1، فالصندوق يظل ساكنًا باحتكاك 70.0 نيوتن"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Friction opposes the tendency to slip, not the larger force: here the bigger push is 220 N to the left, yet friction points right because that is the way the box would move.",
   "ar": "الاحتكاك يعاكس اتجاه الانزلاق مش القوة الأكبر: هنا أكبر دفعة 220 نيوتن لليسار، والاحتكاك لليمين لأن ده اتجاه حركة الصندوق المحتملة."
  },
  {
   "t": "text",
   "en": "Friction you rely on daily: walking, because the floor pushes you forward; a car brake, where static friction between tyre and road stops the car; and a box on a ramp that stays only while friction can match W sin θ.",
   "ar": "احتكاك بتعتمد عليه كل يوم: المشي لأن الأرض بتدفعك لقدام، وفرامل العربية بالاحتكاك السكوني بين الكاوتش والطريق، والصندوق على المنحدر اللي بيفضل مكانه طول ما الاحتكاك يقدر يساوي المركبة الموازية للوزن."
  },
  {
   "t": "h",
   "en": "Station 4: an angled pull against a push",
   "ar": "المحطة 4: السحب المائل مقابل الدفع"
  },
  {
   "t": "fig",
   "src": "m6-angled.jpg",
   "cap": "Same box, same 30°: pulling up needs 73.6 N with R ≈ 159 N, pushing down needs 118 N with R ≈ 255 N.",
   "capAr": "نفس الصندوق ونفس الزاوية: السحب لأعلى محتاج 73.6 نيوتن، والدفع لأسفل محتاج 118 نيوتن."
  },
  {
   "t": "steps",
   "items": [
    [
     "Resolve the angled force: P cos θ horizontal and P sin θ vertical",
     "حلّل القوة المائلة: P cos θ أفقية و P sin θ رأسية"
    ],
    [
     "Upward pull: R = 196.2 − P sin 30, so R falls and μs R falls with it",
     "سحب لأعلى: العمودية = 196.2 − P sin 30، فتقل وأقصى احتكاك يقل معاها"
    ],
    [
     "At the limit: P cos 30 = 0.400 R gives 1.066P = 78.48, so P ≈ 73.6 N and R ≈ 159 N",
     "عند الحد: المعادلة بتدي P ≈ 73.6 نيوتن و R ≈ 159 نيوتن"
    ],
    [
     "Downward push: R = 196.2 + P sin 30 gives 0.666P = 78.48, so P ≈ 118 N and R ≈ 255 N",
     "دفع لأسفل: العمودية تزيد فالمعادلة بتدي P ≈ 118 نيوتن و R ≈ 255 نيوتن"
    ],
    [
     "Pushing down costs about 60 percent more force",
     "الدفع لأسفل بياخد قوة أكبر بحوالي 60 بالمائة"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Do not add P sin θ to the weight and then use the weight as the normal force: the vertical equation gives R itself, and only that R goes into μs R.",
   "ar": "ما تجمعش P sin θ على الوزن وتستخدم الوزن كعمودية: معادلة القوى الرأسية بتدي R نفسها، وهي بس اللي بتدخل في μs × R."
  },
  {
   "t": "h",
   "en": "Station 5: weight on a ramp",
   "ar": "المحطة 5: الوزن على منحدر"
  },
  {
   "t": "fig",
   "src": "m6-ramp.jpg",
   "cap": "10.0 kg on a 30° ramp: W = 98.1 N stays vertical, W∥ = 49.1 N down the slope, and R = 85.0 N.",
   "capAr": "10.0 كجم على منحدر 30: الوزن 98.1 نيوتن يفضل رأسي، والمركبة الموازية 49.1 نيوتن لأسفل المنحدر، ورد الفعل 85.0 نيوتن."
  },
  {
   "t": "steps",
   "items": [
    [
     "W = 10.0 × 9.81 = 98.1 N, still vertical even though the surface is tilted",
     "الوزن = 98.1 نيوتن ويفضل رأسي رغم إن السطح مايل"
    ],
    [
     "Along the slope: W∥ = W sin 30 = 98.1 × 0.500 = 49.05 N",
     "موازي للمنحدر: 98.1 × 0.500 = 49.05 نيوتن"
    ],
    [
     "Into the slope: W⊥ = W cos 30 = 98.1 × 0.866 = 84.96 N",
     "عمودي على المنحدر: 98.1 × 0.866 = 84.96 نيوتن"
    ],
    [
     "R = W cos θ ≈ 85.0 N, smaller than the weight, and no perpendicular acceleration",
     "رد الفعل ≈ 85.0 نيوتن، أصغر من الوزن، ومفيش تسارع عمودي"
    ],
    [
     "The components replace W, they are never extra forces",
     "المركبتين بديلين للوزن، ومش قوى إضافية"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "A 15.0 kg box on a 20° ramp: W = 147.15 N and R = W cos 20 = 138.28 N",
     "صندوق 15.0 كجم على منحدر 20: الوزن = 147.15 نيوتن ورد الفعل = 138.28 نيوتن"
    ],
    [
     "Friction needed = W sin 20 = 50.33 N up the slope",
     "الاحتكاك المطلوب = 50.33 نيوتن لأعلى المنحدر"
    ],
    [
     "Friction available = 0.400 × 138.28 ≈ 55.31 N",
     "الاحتكاك المتاح = 0.400 × 138.28 ≈ 55.31 نيوتن"
    ],
    [
     "50.33 N < 55.31 N, so the box stays at rest with fs = 50.3 N, not 55.3 N",
     "50.33 أقل من 55.31، فالصندوق ساكن باحتكاك 50.3 نيوتن مش 55.3"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "On a ramp the normal force is W cos θ and not W, so the limit is μs W cos θ. Using the weight gives 0.400 × 147.15 = 58.9 N and the wrong answer.",
   "ar": "على المنحدر القوة العمودية = W cos θ مش الوزن، فالحد = μs × W cos θ. استخدام الوزن بيدي 58.9 نيوتن وإجابة غلط."
  },
  {
   "t": "h",
   "en": "Station 6: the exam room",
   "ar": "المحطة 6: غرفة الامتحان"
  },
  {
   "t": "defs",
   "items": [
    [
     "N = W",
     "العمودية = الوزن",
     "A horizontal surface with no other vertical force",
     "سطح أفقي بدون قوى رأسية تانية"
    ],
    [
     "fs,max = μs R",
     "الحد الأقصى = μs × R",
     "The largest friction the surface can give",
     "أكبر احتكاك يقدر السطح يديه"
    ],
    [
     "0 ≤ |fs| ≤ fs,max",
     "من صفر للحد الأقصى",
     "The actual friction lies between the limits",
     "الاحتكاك الفعلي بين الحدين"
    ],
    [
     "ΣF = 0",
     "مجموع القوى = صفر",
     "Balance, not the limit, gives the actual friction",
     "الاتزان هو اللي يحدد الاحتكاك الفعلي"
    ],
    [
     "W∥ = W sin θ",
     "المركبة الموازية = W sin θ",
     "The weight component along a ramp",
     "مركبة الوزن على المنحدر"
    ],
    [
     "R = W cos θ",
     "رد الفعل = W cos θ",
     "The normal force on a ramp",
     "القوة العمودية على المنحدر"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Using μs W as the actual friction",
   "The limit is the maximum available: a 40.0 N push on a 68.67 N limit gives fs = 40.0 N, not 68.67 N.",
   "الحد أقصى متاح: دفعة 40.0 نيوتن مع حد 68.67 بتدي احتكاك 40.0 مش 68.67."
  ],
  [
   "Using the weight as the normal force on a ramp",
   "R = W cos θ, so the friction limit is μs W cos θ and it is smaller than on flat ground.",
   "رد الفعل = W cos θ، فالحد = μs × W cos θ وأصغر من الأرض المستوية."
  ],
  [
   "Pointing friction at the bigger force",
   "Friction opposes the tendency to slip: 220 N left against 150 N right gives friction to the right.",
   "الاحتكاك يعاكس اتجاه الانزلاق: 220 لليسار مع 150 لليمين يعني احتكاك لليمين."
  ],
  [
   "Forgetting that friction can be zero",
   "A rough surface gives no friction when nothing tries to slide, as with a book at rest on a table.",
   "السطح الخشن مابيديش احتكاك لما مفيش حاجة بتحاول تنزلق، زي كتاب ساكن على ترابيزة."
  ],
  [
   "Mixing the weight and its components",
   "Use W or its two components in the equations, never both at once.",
   "استخدم الوزن أو مركبتيه في المعادلات، مش الاتنين مع بعض."
  ],
  [
   "Assuming a downward push is easier",
   "A push raises R, so it raises the limit: 118 N down against 73.6 N up for the same box and angle.",
   "الدفع بيزيد العمودية فيرفع الحد: 118 نيوتن لأسفل مقابل 73.6 لأعلى لنفس الصندوق والزاوية."
  ]
 ],
 "flash": [
  [
   "How are N and f directed?",
   "إزاي يتوجهوا العمودية والاحتكاك؟",
   "N perpendicular to the surface, a push only; f parallel to the surface, opposing sliding. On a horizontal surface with nothing else vertical, N = W.",
   "العمودية عمودية على السطح ودفع بس، والاحتكاك موازي ومعاكس للانزلاق. أفقيًا العمودية = الوزن."
  ],
  [
   "What is the friction limit?",
   "إيه هو حد الاحتكاك؟",
   "fs,max = μs R, and 0 ≤ |fs| ≤ fs,max: the actual value is whatever balance needs.",
   "الحد الأقصى = μs × R، والقيمة الفعلية قد ما يحتاجه الاتزان."
  ],
  [
   "How do you decide rest or slip?",
   "إزاي تحدد ساكن ولا بينزلق؟",
   "Find R, then μs R, then the friction balance needs: smaller means rest, bigger means slip.",
   "هات العمودية، وبعدها الحد الأقصى، وبعدها الاحتكاك المطلوب: أصغر ساكن وأكبر بينزلق."
  ],
  [
   "Which way does friction point?",
   "في أي اتجاه بيأثر الاحتكاك؟",
   "Opposite the tendency to slip, found by taking the net of the other forces without friction.",
   "عكس اتجاه الانزلاق المحتمل، وبتعرفه من محصلة القوى التانية بدون احتكاك."
  ],
  [
   "Pull up or push down?",
   "سحب لأعلى ولا دفع لأسفل؟",
   "A pull lowers R and the limit, so it needs less force: 73.6 N up against 118 N down.",
   "السحب بيقلل العمودية والحد فيحتاج قوة أقل: 73.6 لأعلى مقابل 118 لأسفل."
  ],
  [
   "What changes on a ramp?",
   "إيه اللي بيتغير على المنحدر؟",
   "W∥ = W sin θ down the slope, W⊥ = W cos θ into it, and R = W cos θ, smaller than the weight.",
   "المركبة الموازية = W sin θ والعمودية = W cos θ، ورد الفعل أصغر من الوزن."
  ]
 ],
 "quiz": [
  {
   "q": "A 3.00 kg book rests on a table. The normal force on it is",
   "qAr": "كتاب 3.00 كجم ساكن على ترابيزة. القوة العمودية عليه",
   "opts": [
    "289 N downward",
    "zero",
    "3.00 N upward",
    "29.4 N upward"
   ],
   "optAr": [
    "289 نيوتن لأسفل",
    "صفر",
    "3.00 نيوتن لأعلى",
    "29.4 نيوتن لأعلى"
   ],
   "a": 3,
   "ex": "N = W = 3.00 × 9.81 = 29.4 N upward.",
   "exAr": "العمودية = الوزن = 29.4 نيوتن لأعلى."
  },
  {
   "q": "A 20.0 kg box has μs = 0.350 on a horizontal floor. fs,max is",
   "qAr": "صندوق 20.0 كجم ومعامل 0.350 على أرض أفقية. أقصى احتكاك سكوني",
   "opts": [
    "0.350 N",
    "196.2 N",
    "68.7 N",
    "7.00 N"
   ],
   "optAr": [
    "0.350 نيوتن",
    "196.2 نيوتن",
    "68.7 نيوتن",
    "7.00 نيوتن"
   ],
   "a": 2,
   "ex": "fs,max = 0.350 × 196.2 = 68.67 N.",
   "exAr": "الحد الأقصى = 68.67 نيوتن."
  },
  {
   "q": "The same box is pushed with P = 40.0 N. The actual friction is",
   "qAr": "نفس الصندوق مدفوع بقوة 40.0 نيوتن. الاحتكاك الفعلي",
   "opts": [
    "zero",
    "40.0 N",
    "68.67 N",
    "108.7 N"
   ],
   "optAr": [
    "صفر",
    "40.0 نيوتن",
    "68.67 نيوتن",
    "108.7 نيوتن"
   ],
   "a": 1,
   "ex": "Balance needs 40.0 N, well below the 68.67 N limit.",
   "exAr": "الاتزان محتاج 40.0 نيوتن، أقل بكتير من الحد."
  },
  {
   "q": "A 50.0 kg box is pushed 220 N left and 150 N right. The friction is",
   "qAr": "صندوق 50.0 كجم مدفوع 220 نيوتن يسارًا و150 نيوتن يمينًا. الاحتكاك",
   "opts": [
    "70.0 N to the right",
    "20.0 N to the right",
    "98.1 N to the right",
    "70.0 N to the left"
   ],
   "optAr": [
    "70.0 نيوتن لليمين",
    "20.0 نيوتن لليمين",
    "98.1 نيوتن لليمين",
    "70.0 نيوتن لليسار"
   ],
   "a": 0,
   "ex": "The box tends to slip left, so friction is 70.0 N right, below the 98.1 N limit.",
   "exAr": "الانزلاق المحتمل لليسار فالاحتكاك 70.0 لليمين، أقل من 98.1."
  },
  {
   "q": "A 10.0 kg box on a 30° ramp: the component of weight along the slope is",
   "qAr": "صندوق 10.0 كجم على منحدر 30: مركبة الوزن الموازية للمنحدر",
   "opts": [
    "56.6 N",
    "98.1 N",
    "85.0 N",
    "49.1 N"
   ],
   "optAr": [
    "56.6 نيوتن",
    "98.1 نيوتن",
    "85.0 نيوتن",
    "49.1 نيوتن"
   ],
   "a": 3,
   "ex": "W∥ = 98.1 sin 30° = 49.05 N.",
   "exAr": "المركبة الموازية = 98.1 × sin 30 = 49.05 نيوتن."
  },
  {
   "q": "A 15.0 kg box on a 20° ramp has μs = 0.400. It",
   "qAr": "صندوق 15.0 كجم على منحدر 20 ومعامل 0.400. فهو",
   "opts": [
    "moves up the ramp",
    "slides down the ramp",
    "stays at rest, fs = 50.3 N",
    "stays at rest, fs = 55.3 N"
   ],
   "optAr": [
    "بيتحرك لأعلى المنحدر",
    "بينزلق لأسفل المنحدر",
    "يفضل ساكن باحتكاك 50.3 نيوتن",
    "يفضل ساكن باحتكاك 55.3 نيوتن"
   ],
   "a": 2,
   "ex": "Needs 50.33 N and has 55.31 N available, so it stays at rest.",
   "exAr": "محتاج 50.33 والمتاح 55.31، فالصندوق يظل ساكنًا."
  }
 ]
},
"mechanics-l7": {
 "titleAr": "الحركة الدائرية والقوة الجاذبة المركزية",
 "detail": "Whirl Mill: Mechanics Lecture 7 — the circle, period and frequency, the speed along the path, the turning velocity, and the inward force with the interaction that provides it, with the formula sheet, flashcards and a five-question exam",
 "blocks": [
  {
   "t": "lead",
   "en": "Lecture 7 in six stations: the circle, period and frequency, the speed along the path, the velocity that keeps turning, the inward force and the interaction that really provides it, then the exam room. One order of work runs through it all: convert rpm to hertz, then use v = 2πrf and a = 4π²rf².",
   "ar": "المحاضرة السابعة في ست محطات: الدايرة، والدورة والتردد، وسرعة المسار، والسرعة المتجهة اللي بتلف، والقوة للداخل والتفاعل الحقيقي اللي بيديها، وبعدها غرفة الامتحان. ترتيب واحد بيعدي على المحاضرة كلها: حوّل لفة كل دقيقة لهرتز، وبعدها استخدم السرعة والتسارع."
  },
  {
   "t": "h",
   "en": "The route: six stations",
   "ar": "خريطة المحاضرة: ست محطات"
  },
  {
   "t": "steps",
   "items": [
    [
     "Station 1 — the circle",
     "المحطة 1 — الدايرة"
    ],
    [
     "Station 2 — period and frequency",
     "المحطة 2 — الدورة والتردد"
    ],
    [
     "Station 3 — speed on the path",
     "المحطة 3 — سرعة المسار"
    ],
    [
     "Station 4 — turning velocity",
     "المحطة 4 — السرعة المتجهة"
    ],
    [
     "Station 5 — the inward force",
     "المحطة 5 — القوة للداخل"
    ],
    [
     "Station 6 — the exam room",
     "المحطة 6 — غرفة الامتحان"
    ]
   ]
  },
  {
   "t": "h",
   "en": "What the exam asks first",
   "ar": "الأهم للامتحان"
  },
  {
   "t": "cmp",
   "head": [
    "Weight",
    "The point it tests"
   ],
   "headAr": [
    "الوزن",
    "النقطة اللي بيختبرها"
   ],
   "rows": [
    [
     "★★★",
     "Convert rpm to hertz with f = rpm ÷ 60 before any other step",
     "★★★",
     "حوّل لفة كل دقيقة لهرتز بالقسمة على 60 قبل أي خطوة"
    ],
    [
     "★★★",
     "v = 2πrf and a = 4π²rf² are the two most used formulas",
     "★★★",
     "السرعة والتسارع هما القانونين الأكتر استخدامًا"
    ],
    [
     "★★★",
     "The centripetal force is the inward resultant, never an extra arrow",
     "★★★",
     "القوة الجاذبة المركزية هي المحصلة للداخل ومش سهم إضافي"
    ],
    [
     "★★★",
     "Name the real interaction that provides the inward force",
     "★★★",
     "سمّي التفاعل الحقيقي اللي بيدي القوة للداخل"
    ],
    [
     "★★☆",
     "At a fixed radius a ∝ v²: double the speed and a becomes four times",
     "★★☆",
     "عند نصف قطر ثابت التسارع ∝ مربع السرعة: ضعف السرعة يعطي أربع أضعاف"
    ],
    [
     "★★☆",
     "A calculation never sets a safe speed; the manual does",
     "★★☆",
     "الحساب مش بيحدد سرعة آمنة، الكتالوج هو اللي بيحدد"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Station 1: the circle",
   "ar": "المحطة 1: الدايرة"
  },
  {
   "t": "fig",
   "src": "m7-circle.jpg",
   "cap": "Seen from above, the sample keeps a fixed radius: the velocity is tangent and the acceleration points at the axis.",
   "capAr": "من فوق، العينة على نصف قطر ثابت: السرعة مماسية والتسارع نحو المحور."
  },
  {
   "t": "defs",
   "items": [
    [
     "Axis",
     "المحور",
     "The line the object turns about · from above it is a point at the centre · every distance is measured from it",
     "الخط اللي الجسم بيلف حوله · من فوق بيبقى نقطة في المركز · كل مسافة بتتقاس منه"
    ],
    [
     "Radius  r",
     "نصف القطر",
     "The distance from the axis to the object on its circular path · not to the edge of the rotor",
     "المسافة من المحور للجسم على مساره الدائري · مش لحرف الروتور"
    ],
    [
     "One revolution",
     "اللفة الكاملة",
     "One complete trip around the circle · the distance is 2πr and the time is the period T",
     "لفة كاملة حول الدايرة · المسافة 2πr والزمن هو الدورة T"
    ]
   ]
  },
  {
   "t": "text",
   "en": "Rotation is everywhere in a lab: a centrifuge separates blood or cells, a fan moves air, a peristaltic pump squeezes the tube with rollers on a circle, and a mixer stirs with a spinning blade. Each blade point travels its own circle.",
   "ar": "الدوران موجود في كل معمل: جهاز الطرد المركزي بيفصل الدم أو الخلايا، والمروحة بتحرك الهوا، ومضخة بيرستالتيك بتضغط الأنبوب ببكرات على دايرة، والخلاط بيلف ريشة. كل نقطة على الريشة بتمشي دايرة خاصة بيها."
  },
  {
   "t": "warn",
   "en": "Not every back-and-forth motion is circular: a piston only oscillates, so check the path really is a circle before you substitute anything.",
   "ar": "مش كل حركة رايحة جاية دائرية: المكبس بيتذبذب بس، فتأكد إن المسار دايرة فعلًا قبل ما تعوّض."
  },
  {
   "t": "h",
   "en": "Station 2: period and frequency",
   "ar": "المحطة 2: الدورة والتردد"
  },
  {
   "t": "fig",
   "src": "m7-rpm.jpg",
   "cap": "1,200 rpm is 20 Hz, and the period is 1 ÷ 20 = 0.050 s, which is 50 ms.",
   "capAr": "1200 لفة كل دقيقة يعني 20 هرتز، والدورة = 0.050 ثانية يعني 50 مللي ثانية."
  },
  {
   "t": "defs",
   "items": [
    [
     "Period  T",
     "الدورة",
     "The time of one complete revolution, in seconds · T = 1 ÷ f · a bigger T means slower rotation",
     "زمن اللفة الكاملة بالثواني · الدورة = 1 ÷ التردد · دورة أكبر يعني دوران أبطأ"
    ],
    [
     "Frequency  f",
     "التردد",
     "The number of revolutions each second, in hertz · f = 1 ÷ T · a bigger f means faster rotation",
     "عدد اللفات كل ثانية بالهرتز · التردد = 1 ÷ الدورة · تردد أكبر يعني دوران أسرع"
    ],
    [
     "Hertz",
     "الهرتز",
     "1 Hz is one revolution each second · it is a rate per second and never written as rpm",
     "هرتز يعني لفة كل ثانية · معدل لكل ثانية ومش بيتكتب لفة كل دقيقة"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Given 1,200 revolutions per minute",
     "المعطى 1200 لفة كل دقيقة"
    ],
    [
     "f = 1,200 ÷ 60 = 20 revolutions each second = 20 Hz",
     "التردد = 1200 ÷ 60 = 20 لفة كل ثانية = 20 هرتز"
    ],
    [
     "T = 1 ÷ 20 = 0.050 s = 50 ms",
     "الدورة = 1 ÷ 20 = 0.050 ثانية = 50 مللي ثانية"
    ],
    [
     "Divide by 60 first, because every later formula needs hertz",
     "اقسم على 60 الأول، لأن كل القوانين بعد كده محتاجة هرتز"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Hertz is never written as rpm: 1,200 rpm is 20 Hz and not 1,200 Hz, and T and f are inverses, so doubling f halves T.",
   "ar": "الهرتز مش بيتكتب لفة كل دقيقة: 1200 لفة كل دقيقة يعني 20 هرتز مش 1200، والدورة والتردد معكوسين، فمضاعفة التردد تنصّف الدورة."
  },
  {
   "t": "h",
   "en": "Station 3: speed on the path",
   "ar": "المحطة 3: سرعة المسار"
  },
  {
   "t": "steps",
   "items": [
    [
     "One trip around the circle is the circumference C = 2πr",
     "اللفة الواحدة حول الدايرة هي المحيط = 2πr"
    ],
    [
     "Distance ÷ time gives v = C ÷ T = 2πrf",
     "المسافة ÷ الزمن تعطي السرعة = 2π × نصف القطر × التردد"
    ],
    [
     "r = 0.10 m and f = 8.0 Hz: v = 2 × π × 0.10 × 8.0 = 5.0265 m/s",
     "نصف القطر 0.10 متر والتردد 8.0 هرتز: السرعة = 5.0265 متر لكل ثانية"
    ],
    [
     "v ≈ 5.0 m/s along the tangent, and a bigger r means a longer path each turn",
     "السرعة ≈ 5.0 متر لكل ثانية على المماس، ونصف قطر أكبر يعني مسار أطول كل لفة"
    ],
    [
     "Keep the digits until the last line, then round",
     "سيب الأرقام لحد السطر الأخير وبعدها قرّب"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "The speed along the path is not the rotation rate: 5.0 m/s says nothing about how many turns happen each second, and using the diameter instead of r doubles every answer.",
   "ar": "السرعة على المسار مش معدل الدوران: 5.0 متر لكل ثانية مش بتقول كام لفة كل ثانية، واستخدام القطر بدل نصف القطر بيضاعف كل إجابة."
  },
  {
   "t": "h",
   "en": "Station 4: turning velocity",
   "ar": "المحطة 4: السرعة المتجهة"
  },
  {
   "t": "steps",
   "items": [
    [
     "Speed is a scalar: a size only, and here it stays constant",
     "المقدار كمية قياسية: حجم بس وهنا بيفضل ثابت"
    ],
    [
     "Velocity is a vector: a size and a direction, tangent to the circle at every instant",
     "السرعة المتجهة متجهة: حجم واتجاه، ومماسية للدايرة في كل لحظة"
    ],
    [
     "The tangent turns, so the velocity changes, and any change of velocity is an acceleration",
     "المماس بيلف فالسرعة بتتغير، وأي تغير في السرعة المتجهة تسارع"
    ],
    [
     "The acceleration is perpendicular to the velocity, at 90°, and points at the axis",
     "التسارع عمودي على السرعة بزاوية 90 وبيشاور على المحور"
    ],
    [
     "It changes the direction only, so the object stays on the circle instead of flying off",
     "بيغير الاتجاه بس، فالجسم يفضل على الدايرة ومش يطير"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Centripetal acceleration",
     "التسارع الجاذب نحو المركز",
     "a = v² ÷ r = 4π²rf², in m/s², always toward the axis · perpendicular to the velocity",
     "التسارع = مربع السرعة ÷ نصف القطر = 4π² × نصف القطر × مربع التردد، واتجاهه نحو المحور دايمًا"
    ],
    [
     "Passenger feeling pushed outward",
     "إحساس الراكب بالدفع للخارج",
     "Inertia: the body tries to keep going straight · the door and seat push it inward, and it resists that push · no outward force acts on it",
     "قصور ذاتي: الجسم بيحاول يكمل مستقيم · الباب والكرسي بيدفعوه للداخل وهو بيقاوم · مفيش قوة للخارج بتأثر عليه"
    ]
   ]
  },
  {
   "t": "text",
   "en": "A 0.12 m radius at 10 Hz gives a = 4π² × 0.12 × 100 = 473.7 m/s² inward, almost 50 times g. Square the frequency, not the radius.",
   "ar": "نصف قطر 0.12 متر بتردد 10 هرتز بيدي تسارع = 473.7 متر لكل ثانية تربيع للداخل، حوالي 50 ضعف g. ربّع التردد مش نصف القطر."
  },
  {
   "t": "h",
   "en": "Station 5: the inward force",
   "ar": "المحطة 5: القوة للداخل"
  },
  {
   "t": "fig",
   "src": "m7-square.jpg",
   "cap": "At a fixed radius a ∝ v²: 2v gives 4a, 3v gives 9a and 4v gives 16a.",
   "capAr": "عند نصف قطر ثابت التسارع ∝ مربع السرعة: ضعف السرعة يعطي 4 أضعاف، وتلاتة 9، وأربعة 16."
  },
  {
   "t": "defs",
   "items": [
    [
     "Centripetal force  Fc",
     "القوة الجاذبة المركزية",
     "Fc = m a = m v² ÷ r = 4π²mrf², in newtons, toward the axis · it is the net inward force and not a new kind of force",
     "القوة = الكتلة × التسارع، بالنيوتن، واتجاهها نحو المحور · دي المحصلة نحو الداخل ومش نوع جديد من القوى"
    ],
    [
     "The real interaction",
     "التفاعل الحقيقي",
     "The tube holder wall pushes the sample inward (contact) · a whirling string pulls it inward (tension) · the road pushes the tyres inward (static friction)",
     "جدار حامل الأنبوب بيدفع العينة للداخل (تلامس) · الخيط بيشدها (شد) · الطريق بيدفع الكاوتش (احتكاك سكوني)"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Draw the real forces first, then find the inward resultant",
     "ارسم القوى الحقيقية الأول وبعدها أوجد المحصلة للداخل"
    ],
    [
     "m = 0.020 kg, v = 5.0 m/s, r = 0.10 m",
     "الكتلة 0.020 كجم والسرعة 5.0 متر لكل ثانية ونصف القطر 0.10 متر"
    ],
    [
     "Fc = (0.020 × 25) ÷ 0.10 = 5.0 N inward, from the tube holder contact force",
     "القوة = (0.020 × 25) ÷ 0.10 = 5.0 نيوتن للداخل من قوة تلامس حامل الأنبوب"
    ],
    [
     "1,800 rpm gives f = 30 Hz, v = 18.85 m/s, a = 3.55×10³ m/s² and Fc = 88.8 N inward",
     "1800 لفة كل دقيقة تعطي تردد 30 هرتز وسرعة 18.85 متر لكل ثانية وتسارع 3.55×10³ وقوة 88.8 نيوتن للداخل"
    ],
    [
     "Square the speed first: 5.0² = 25",
     "ربّع السرعة الأول: 5.0 تربيع = 25"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Never draw Fc as a separate arrow beside the real forces: adding it there counts the same force twice. And a classroom calculation is never a safe operating speed; the manufacturer manual and the lab procedure set that.",
   "ar": "مترسمش القوة الجاذبة المركزية سهم إضافي جنب القوى الحقيقية: إضافتها بتحسب نفس القوة مرتين. وحساب الفصل مش توصية بسرعة تشغيل آمنة؛ الكتالوج وإجراءات المعمل هما اللي بيحددوا."
  },
  {
   "t": "text",
   "en": "Rotor balancing is not cosmetic: a 25 g imbalance at 30 revolutions every second gives about 89 N unopposed, 30 times a second, and that vibration ends in bearing failure and shattered tubes.",
   "ar": "موازنة الروتور مش شكل: اختلال 25 جرام عند 30 لفة كل ثانية بيدي حوالي 89 نيوتن بدون مقاوم، 30 مرة كل ثانية، والاهتزاز ده بينتهي بتلف المحامل وتكسير الأنابيب."
  },
  {
   "t": "h",
   "en": "Station 6: the exam room",
   "ar": "المحطة 6: غرفة الامتحان"
  },
  {
   "t": "defs",
   "items": [
    [
     "f = 1 ÷ T and T = 1 ÷ f",
     "التردد = 1 ÷ الدورة والعكس",
     "The two are inverses, in hertz and seconds",
     "الاتنين معكوسين، بالهرتز والثواني"
    ],
    [
     "f = rpm ÷ 60",
     "التردد = لفة كل دقيقة ÷ 60",
     "Convert revolutions per minute first",
     "حوّل لفة كل دقيقة الأول"
    ],
    [
     "v = 2πrf",
     "السرعة = 2π × نصف القطر × التردد",
     "Path speed, with C = 2πr for one trip",
     "سرعة المسار، والمحيط = 2πr للفة واحدة"
    ],
    [
     "a = v² ÷ r = 4π²rf²",
     "التسارع = مربع السرعة ÷ نصف القطر",
     "The inward acceleration in m/s²",
     "التسارع للداخل بالمتر لكل ثانية تربيع"
    ],
    [
     "F = m a = m v² ÷ r",
     "القوة = الكتلة × التسارع",
     "The inward resultant force in newtons",
     "القوة المحصلة للداخل بالنيوتن"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Using the diameter as the radius",
   "r is measured from the axis to the object, so r = d ÷ 2 and every answer doubles otherwise.",
   "نصف القطر من المحور للجسم، فـ r = d ÷ 2، وإلا كل إجابة تتضاعف."
  ],
  [
   "Forgetting rpm ÷ 60",
   "1,200 rpm is 20 Hz: every formula after the conversion needs hertz.",
   "1200 لفة كل دقيقة يعني 20 هرتز، وكل قانون بعد التحويل محتاج هرتز."
  ],
  [
   "Drawing v along the radius",
   "The velocity is tangent: it touches the circle at one point only, and the acceleration is the one pointing inward.",
   "السرعة مماسية: بتلمس الدايرة في نقطة واحدة، والتسارع هو اللي للداخل."
  ],
  [
   "Adding Fc to the force diagram",
   "Fc is the inward resultant of the real forces, so drawing it beside them counts the same force twice.",
   "القوة الجاذبة المركزية هي المحصلة، ورسمها جنب القوى الحقيقية بيحسبها مرتين."
  ],
  [
   "Not squaring v or f",
   "a ∝ v² and a ∝ f²: doubling either gives four times the acceleration.",
   "التسارع ∝ مربع السرعة ومربع التردد: مضاعفة أي منهم بتدي أربع أضعاف."
  ],
  [
   "Treating a calculation as a safe speed",
   "Only the manufacturer manual and the lab procedure set the limits for a rotor and its tubes.",
   "الكتالوج وإجراءات المعمل بس هما اللي بيحددوا الحدود للروتور وأنابيبه."
  ]
 ],
 "flash": [
  [
   "What are r, T and one revolution?",
   "إيه هي r و T واللفة الكاملة؟",
   "r runs from the axis to the object, T is the time of one revolution, and one revolution is 2πr of path.",
   "نصف القطر من المحور للجسم، والدورة زمن اللفة، واللفة 2πr من المسار."
  ],
  [
   "How do you change rpm to hertz?",
   "إزاي تحول لفة كل دقيقة لهرتز؟",
   "f = rpm ÷ 60: 1,200 rpm is 20 Hz, and then T = 1 ÷ f = 0.050 s.",
   "التردد = لفة كل دقيقة ÷ 60: 1200 تعني 20 هرتز، والدورة 0.050 ثانية."
  ],
  [
   "What is the path speed?",
   "إيه هي سرعة المسار؟",
   "v = 2πrf, tangent to the circle: 0.10 m at 8.0 Hz gives about 5.0 m/s.",
   "السرعة = 2π × نصف القطر × التردد، ومماسية: 0.10 متر بتردد 8 هرتز بتدي حوالي 5.0 متر لكل ثانية."
  ],
  [
   "Why is there an acceleration at constant speed?",
   "ليه فيه تسارع والمقدار ثابت؟",
   "The velocity direction keeps turning, and any change of velocity is an acceleration: a = v² ÷ r, at 90° to v.",
   "اتجاه السرعة بيلف باستمرار، وأي تغير تسارع: التسارع = مربع السرعة ÷ نصف القطر، وعمودي على السرعة."
  ],
  [
   "What is the centripetal force?",
   "إيه هي القوة الجاذبة المركزية؟",
   "The inward resultant, Fc = m v² ÷ r, never an extra arrow: name the contact, tension or friction that provides it.",
   "المحصلة للداخل، ومش سهم إضافي: سمّي التلامس أو الشد أو الاحتكاك اللي بيديها."
  ],
  [
   "What sets a safe rotor speed?",
   "إيه اللي بيحدد سرعة الروتور الآمنة؟",
   "The manufacturer manual and the lab procedure, never a classroom calculation.",
   "الكتالوج وإجراءات المعمل، مش حساب في الفصل."
  ]
 ],
 "quiz": [
  {
   "q": "A rotor turns at 1,200 rpm. Its period is",
   "qAr": "روتور بيلف بـ1200 لفة كل دقيقة. الدورة كام؟",
   "opts": [
    "0.0050 s",
    "20 s",
    "0.83 s",
    "0.050 s"
   ],
   "optAr": [
    "0.0050 ثانية",
    "20 ثانية",
    "0.83 ثانية",
    "0.050 ثانية"
   ],
   "a": 3,
   "ex": "f = 20 Hz and T = 1 ÷ 20 = 0.050 s.",
   "exAr": "التردد 20 هرتز والدورة = 0.050 ثانية."
  },
  {
   "q": "A sample at r = 0.12 m turns at f = 10 Hz. The inward acceleration is about",
   "qAr": "عينة على نصف قطر 0.12 متر بتردد 10 هرتز. التسارع للداخل تقريبًا",
   "opts": [
    "47 m/s²",
    "4.7×10² m/s²",
    "4.7×10³ m/s²",
    "12 m/s²"
   ],
   "optAr": [
    "47 متر لكل ثانية تربيع",
    "4.7×10² متر لكل ثانية تربيع",
    "4.7×10³ متر لكل ثانية تربيع",
    "12 متر لكل ثانية تربيع"
   ],
   "a": 1,
   "ex": "4π² × 0.12 × 100 = 473.7 ≈ 4.7×10² m/s².",
   "exAr": "4π² × 0.12 × 100 = 473.7 يعني 4.7×10²."
  },
  {
   "q": "m = 0.020 kg, v = 5.0 m/s, r = 0.10 m. The inward force is",
   "qAr": "الكتلة 0.020 كجم والسرعة 5.0 متر لكل ثانية ونصف القطر 0.10 متر. القوة للداخل",
   "opts": [
    "1.0 N",
    "0.50 N",
    "5.0 N",
    "50 N"
   ],
   "optAr": [
    "1.0 نيوتن",
    "0.50 نيوتن",
    "5.0 نيوتن",
    "50 نيوتن"
   ],
   "a": 2,
   "ex": "Fc = (0.020 × 25) ÷ 0.10 = 5.0 N inward.",
   "exAr": "القوة = 5.0 نيوتن للداخل."
  },
  {
   "q": "The rotor speed is doubled at a fixed radius. The inward acceleration becomes",
   "qAr": "سرعة الروتور اتضاعفت عند نفس نصف القطر. التسارع للداخل يبقى",
   "opts": [
    "twice as large",
    "half as large",
    "four times larger",
    "unchanged"
   ],
   "optAr": [
    "ضعف",
    "النص",
    "أربع أضعاف",
    "زي ما هو"
   ],
   "a": 2,
   "ex": "a ∝ v², and 2² = 4.",
   "exAr": "التسارع ∝ مربع السرعة، ومربع 2 = 4."
  },
  {
   "q": "m = 0.025 kg at r = 0.10 m and 1,800 rpm. The inward force is",
   "qAr": "الكتلة 0.025 كجم على نصف قطر 0.10 متر و1800 لفة كل دقيقة. القوة للداخل",
   "opts": [
    "59.2 N",
    "88.8 N",
    "8.88 N",
    "2.96 N"
   ],
   "optAr": [
    "59.2 نيوتن",
    "88.8 نيوتن",
    "8.88 نيوتن",
    "2.96 نيوتن"
   ],
   "a": 1,
   "ex": "f = 30 Hz, a = 3.55×10³ m/s², so Fc = 0.025 × a = 88.8 N inward.",
   "exAr": "التردد 30 هرتز والتسارع 3.55×10³ فالقوة 88.8 نيوتن للداخل."
  }
 ]
},
"mechanics-q1": {
 "titleAr": "منصة القطب — 18 مسألة محلولة",
 "detail": "Polar Rig: Mechanics 1, Chapter 2 — 18 worked problems on forces and equilibrium in three stages, each with its own diagram, a hidden method, and a formula bank",
 "blocks": [
  {
   "t": "lead",
   "en": "Polar Rig: eighteen solved problems on forces and equilibrium, in three stages. Each question keeps its own diagram and givens, and the method with the answer stays hidden until you tap the card. Try it first, then compare your steps.",
   "ar": "منصة القطب: 18 مسألة محلولة في القوى والاتزان على ثلاث مراحل. كل سؤال برسمه ومعطياته، والحل والإجابة مخفيين لحد ما تضغط على الكارت. جرّب تحل الأول وبعدها قارن خطواتك."
  },
  {
   "t": "h",
   "en": "How to work through the sheet",
   "ar": "إزاي تشتغل على الورقة"
  },
  {
   "t": "steps",
   "items": [
    [
     "Read the problem and try it yourself first",
     "اقرأ المسألة وجرّب تحلها بنفسك الأول"
    ],
    [
     "Tap the white panel to reveal the method and the answer",
     "اضغط على اللوحة البيضاء ليظهر الحل والإجابة"
    ],
    [
     "Compare your steps with the method, then check the answer",
     "قارن خطواتك بالحل وبعدها راجع الإجابة"
    ],
    [
     "Do Stage 3 again without looking",
     "أعد المرحلة الثالثة من غير ما تبص"
    ]
   ]
  },
  {
   "t": "h",
   "en": "The three stages",
   "ar": "المراحل الثلاث"
  },
  {
   "t": "cmp",
   "head": [
    "Stage",
    "What it trains"
   ],
   "headAr": [
    "المرحلة",
    "بتدرّب إيه"
   ],
   "rows": [
    [
     "Stage 1 · Load Deck — Q1 to Q5",
     "Guided: weight and normal force, resultant and equilibrant on one line, two perpendicular forces",
     "المرحلة 1 · سطح الحمل — س1 لس5",
     "موجّهة: الوزن وقوة السطح، والمحصلة والموازنة، وقوتان متعامدتان"
    ],
    [
     "Stage 2 · Rig Floor — Q6 to Q13",
     "Developing: components of an inclined force, friction, slopes, angled ropes",
     "المرحلة 2 · أرضية المنصة — س6 لس13",
     "متقدمة: مركبات القوة المائلة، والاحتكاك، والسطح المائل، والحبال بزوايا"
    ],
    [
     "Stage 3 · Deep Ice — Q14 to Q18",
     "Challenge: two different angles, testing whether equilibrium is possible, tension limits, counting forces",
     "المرحلة 3 · الجليد العميق — س14 لس18",
     "تحدي: زاويتين مختلفتين، واختبار إمكانية الاتزان، وحدود الشد، وعدّ القوى"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Stage 1 · Load Deck: Q1 to Q5",
   "ar": "المرحلة 1 · سطح الحمل: من س1 لس5"
  },
  {
   "t": "qa",
   "n": 1,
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
   "ansText": "W = 7.36 N ↓ and N = 7.36 N ↑",
   "ex": "Only two forces act: weight down and the table's normal force up, equal because the book is at rest.",
   "exAr": "قوتين بس: الوزن لتحت وقوة السطح لفوق، ومتساويتين لأن الكتاب ساكن."
  },
  {
   "t": "qa",
   "n": 2,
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
   "ansText": "W = 24.5 N ↓ and T = 24.5 N ↑",
   "ex": "One rope carries the whole weight at rest, so the tension equals the weight.",
   "exAr": "حبل واحد شايل الوزن كله في السكون، فالشد بيساوي الوزن."
  },
  {
   "t": "qa",
   "n": 3,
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
   "ansText": "R = 9.00 N → and E = 9.00 N ←",
   "ex": "The equilibrant is always equal in size and opposite in direction to the resultant.",
   "exAr": "الموازنة دايمًا بنفس المقدار وعكس اتجاه المحصلة."
  },
  {
   "t": "qa",
   "n": 4,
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
   "ansText": "700 N to the right, which is 0.700 kN →",
   "ex": "Convert to one unit before adding, and 1 kN is 1000 N.",
   "exAr": "حوّل لوحدة واحدة قبل الجمع، والكيلونيوتن = 1000 نيوتن."
  },
  {
   "t": "qa",
   "n": 5,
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
     "θ = tan⁻¹(18.0 ÷ 24.0) = 36.9°",
     "الزاوية = tan⁻¹(18.0 ÷ 24.0) = 36.9 درجة"
    ]
   ],
   "ansText": "R = 30.0 N at 36.9° north of east",
   "ex": "Perpendicular forces add by Pythagoras, and the angle comes from tan θ = Ry ÷ Rx.",
   "exAr": "القوى المتعامدة بتتجمع بفيثاغورس، والزاوية من tan = الرأسي ÷ الأفقي."
  },
  {
   "t": "h",
   "en": "Stage 2 · Rig Floor: Q6 to Q13",
   "ar": "المرحلة 2 · أرضية المنصة: من س6 لس13"
  },
  {
   "t": "qa",
   "n": 6,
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
   "ansText": "R = 34.6 N ↑ with components (0, +34.6) N, so E = 34.6 N ↓",
   "ex": "The horizontal parts cancel exactly, so the whole resultant is vertical.",
   "exAr": "المركبتين الأفقيتين بيتلغوا بالظبط، فالمحصلة رأسية بالكامل."
  },
  {
   "t": "qa",
   "n": 7,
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
     "α = tan⁻¹(12.0 ÷ 16.0) = 36.9°",
     "الزاوية = 36.9 درجة"
    ]
   ],
   "ansText": "E = 20.0 N with components (−16.0, +12.0) N, at 36.9° above the leftward horizontal",
   "ex": "For equilibrium each component of the extra force cancels the matching component of the resultant.",
   "exAr": "للاتزان، كل مركبة من القوة الإضافية تلغي مركبة المحصلة اللي في نفس الاتجاه."
  },
  {
   "t": "qa",
   "n": 8,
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
   "ansText": "f = 60.0 N ← and N = 118 N ↑",
   "ex": "At rest the friction only matches the pull; it does not jump to its maximum.",
   "exAr": "في السكون الاحتكاك بيساوي قوة السحب بس، ومش بيطلع لأقصى قيمة على طول."
  },
  {
   "t": "qa",
   "n": 9,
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
   "ansText": "N = 63.1 N ↑",
   "ex": "An upward rope shares the load with the floor, so the normal force drops.",
   "exAr": "الحبل اللي لفوق بيشارك الأرض في الحمل، فقوة السطح بتقل."
  },
  {
   "t": "qa",
   "n": 10,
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
   "ansText": "f = 34.6 N ← and N = 118 N ↑",
   "ex": "A downward push adds to the floor force, the opposite of an upward pull.",
   "exAr": "الدفع لتحت بيزوّد قوة السطح، عكس الشد لفوق."
  },
  {
   "t": "qa",
   "n": 11,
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
   "ansText": "T = 33.2 N uphill and N = 71.1 N perpendicular to the slope",
   "ex": "On a slope, resolve along and perpendicular to the surface, not horizontally and vertically.",
   "exAr": "على السطح المائل حلّل في اتجاه السطح وعمودي عليه، مش أفقي ورأسي."
  },
  {
   "t": "qa",
   "n": 12,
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
     "T = 80.0 ÷ sin 40° = 124 N",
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
   "ansText": "T = 124 N in the inclined rope and H = 95.3 N in the horizontal rope",
   "ex": "Start with the vertical balance because only the inclined rope has a vertical part.",
   "exAr": "ابدأ بالاتزان الرأسي لأن الحبل المائل هو الوحيد اللي له مركبة رأسية."
  },
  {
   "t": "qa",
   "n": 13,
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
     "T = 150 ÷ (2 sin 35°) = 131 N",
     "الشد = 131 نيوتن"
    ]
   ],
   "ansText": "T = 131 N in each rope",
   "ex": "Two equal ropes each take half the load divided by sin θ, so a flatter rope carries more.",
   "exAr": "حبلين متساويين كل واحد بياخد نص الحمل على sin الزاوية، فالحبل الأفطح بيشيل أكتر."
  },
  {
   "t": "h",
   "en": "Stage 3 · Deep Ice: Q14 to Q18",
   "ar": "المرحلة 3 · الجليد العميق: من س14 لس18"
  },
  {
   "t": "qa",
   "n": 14,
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
     "TR = (cos 20° ÷ cos 50°) TL = 1.46 TL",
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
   "ansText": "TL = 137 N and TR = 200 N",
   "ex": "Eliminate one unknown by writing TR in terms of TL from the horizontal balance, then substitute.",
   "exAr": "احذف مجهول واحد بكتابة TR بدلالة TL من الاتزان الأفقي، وبعدها عوّض."
  },
  {
   "t": "qa",
   "n": 15,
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
   "ansText": "Resting contact is impossible: N = 0 and the net force is 16.3 N ↑",
   "ex": "A negative normal force is the signal that the contact assumption was wrong.",
   "exAr": "قوة السطح السالبة إشارة إن افتراض التلامس كان غلط."
  },
  {
   "t": "qa",
   "n": 16,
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
   "ansText": "No: both cannot be at rest, because 29.4 N ≠ 49.1 N",
   "ex": "One rope cannot hold two different weights at once, so the system accelerates.",
   "exAr": "حبل واحد مش بيقدر يشيل وزنيت مختلفين، فالنظام بيتسارع."
  },
  {
   "t": "qa",
   "n": 17,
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
     "mmax = 152.14 ÷ 9.81 = 15.5 kg",
     "أقصى كتلة = 15.5 كجم"
    ]
   ],
   "ansText": "Wmax = 152 N and mmax = 15.5 kg",
   "ex": "The limit sits on the tension, so put T = Tmax and solve for the weight.",
   "exAr": "الحد على الشد، فحط الشد = أقصى شد وحل للوزن."
  },
  {
   "t": "qa",
   "n": 18,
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
   "ansText": "Count only W and T; adding the components or R counts the same force twice",
   "ex": "A free-body diagram shows only real external forces, and a resultant is a sum, not an arrow of its own.",
   "exAr": "المخطط الحر بيوضح القوى الخارجية الحقيقية بس، والمحصلة مجموع مش سهم لوحده."
  },
  {
   "t": "h",
   "en": "Formula bank",
   "ar": "بنك القوانين"
  },
  {
   "t": "cmp",
   "head": [
    "Formula",
    "When it applies"
   ],
   "headAr": [
    "القانون",
    "امتى ينفع"
   ],
   "rows": [
    [
     "W = m g, g = 9.81 m/s²",
     "Every weight, and the starting line of most problems",
     "الوزن",
     "في كل مسألة تقريبًا"
    ],
    [
     "ΣF = 0",
     "Equilibrium in each direction separately",
     "الاتزان",
     "في كل اتجاه لوحده"
    ],
    [
     "R = √(Rx² + Ry²),  tan θ = Ry ÷ Rx",
     "Two perpendicular parts, magnitude and angle",
     "المحصلة",
     "مركبتين متعامدتين"
    ],
    [
     "E = −R",
     "The equilibrant is the opposite of the resultant",
     "الموازنة",
     "عكس المحصلة"
    ],
    [
     "Fx = F cos θ,  Fy = F sin θ",
     "Components of an inclined force",
     "المركبات",
     "قوة مائلة"
    ],
    [
     "Along a slope: W sin θ and W cos θ",
     "A box on an inclined plane",
     "على السطح المائل",
     "الوزن على سطح مائل"
    ],
    [
     "N = W − T sin θ  or  N = W + P sin θ",
     "Normal force with an upward pull or downward push",
     "قوة السطح",
     "مع شد لفوق أو دفع لتحت"
    ],
    [
     "2T sin θ = W",
     "A load held symmetrically by two ropes",
     "حبلين متماثلين",
     "حمل على حبلين بزاوية"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Two habits cost marks here: adding forces without converting kN to N first, and accepting a negative normal force instead of saying contact is lost.",
   "ar": "عادة بتضيّع درجات: جمع قوى من غير تحويل الكيلونيوتن للنيوتن، وقبول قوة سطح سالبة بدل ما تقول إن التلامس اتلغى."
  }
 ],
 "mistakes": [
  [
   "Adding forces in different units",
   "Convert 1.20 kN to 1200 N before adding, or the answer is wrong by a factor of 1000.",
   "حوّل 1.20 كيلونيوتن لـ1200 نيوتن قبل الجمع، وإلا الإجابة غلط بمعامل 1000."
  ],
  [
   "Using cos for the vertical part",
   "Fy = F sin θ and Fx = F cos θ when θ is measured from the horizontal.",
   "المركبة الرأسية بـsin والأفقية بـcos لو الزاوية من الأفق."
  ],
  [
   "Setting friction to its maximum at rest",
   "A body at rest takes only the friction it needs: f = the pull, not μN.",
   "الجسم الساكن بياخد الاحتكاك اللي محتاجه بس، مش أقصى احتكاك."
  ],
  [
   "Accepting a negative normal force",
   "N < 0 means the contact assumption failed and the body lifts off.",
   "قوة سطح سالبة معناها إن التلامس اتلغى والجسم طار."
  ],
  [
   "Resolving a slope problem horizontally",
   "On a slope resolve along and perpendicular to the surface.",
   "في السطح المائل حلّل في اتجاه السطح وعمودي عليه."
  ],
  [
   "Drawing the resultant as an extra force",
   "A free-body diagram holds only real external forces.",
   "المخطط الحر فيه القوى الخارجية الحقيقية بس."
  ]
 ],
 "flash": [
  [
   "What are the two forces on a book resting on a table?",
   "إيه القوتين على كتاب ساكن على منضدة؟",
   "Weight down and the normal force up, each 7.36 N for 0.750 kg.",
   "الوزن لتحت وقوة السطح لفوق، وكل واحدة 7.36 نيوتن لكتلة 0.750 كجم."
  ],
  [
   "How do you find the equilibrant?",
   "إزاي تجيب القوة الموازنة؟",
   "It is equal in size and opposite in direction to the resultant: E = −R.",
   "بنفس مقدار المحصلة وعكس اتجاهها."
  ],
  [
   "When does a box lift off the floor?",
   "امتى الصندوق يطير من الأرض؟",
   "When the upward pull makes N negative, so contact is lost and N = 0.",
   "لما الشد لفوق يخلي قوة السطح سالبة، فالتلامس يتلغى."
  ],
  [
   "Why can two different masses not rest on one pulley?",
   "ليه كتلتين مختلفتين مش يسكنوا على بكرة واحدة؟",
   "One rope gives one tension, and each mass needs a different tension to rest.",
   "الحبل بيدي شد واحد، وكل كتلة محتاجة شد مختلف عشان تسكن."
  ],
  [
   "What is the fastest route into a two-rope problem?",
   "أسرع طريق لمسألة حبلين؟",
   "Write the vertical balance first, then use the horizontal one to link the tensions.",
   "اكتب الاتزان الرأسي الأول، وبعدها استخدم الأفقي لتربط الشدين."
  ],
  [
   "Which arrows belong on a free-body diagram?",
   "أنهي أسهم تنتمي للمخطط الحر؟",
   "Only real external forces: weight and contact or rope forces.",
   "القوى الخارجية الحقيقية بس: الوزن والتلامس أو الحبل."
  ]
 ],
 "quiz": [
  {
   "q": "A 4.00 kg block rests on a level floor. Its normal force is",
   "qAr": "بلوك 4.00 كجم ساكن على أرض أفقية. قوة السطح",
   "opts": [
    "0",
    "39.2 N",
    "19.6 N",
    "4.00 N"
   ],
   "optAr": [
    "صفر",
    "39.2 نيوتن",
    "19.6 نيوتن",
    "4.00 نيوتن"
   ],
   "a": 1,
   "ex": "N = W = 4.00 × 9.81 = 39.2 N.",
   "exAr": "قوة السطح = الوزن = 39.2 نيوتن."
  },
  {
   "q": "Forces of 30.0 N right and 12.0 N left act on a ring. The equilibrant is",
   "qAr": "قوتين 30.0 نيوتن يمين و12.0 نيوتن يسار على حلقة. الموازنة",
   "opts": [
    "42.0 N right",
    "18.0 N right",
    "42.0 N left",
    "18.0 N left"
   ],
   "optAr": [
    "42.0 نيوتن يمين",
    "18.0 نيوتن يمين",
    "42.0 نيوتن يسار",
    "18.0 نيوتن يسار"
   ],
   "a": 3,
   "ex": "R = +18.0 N right, so E = 18.0 N left.",
   "exAr": "المحصلة 18.0 نيوتن يمين فالموازنة يسار."
  },
  {
   "q": "A 9.00 kg box is pulled up by a rope with 40.0 N while at rest. The normal force is",
   "qAr": "صندوق 9.00 كجم مشدود لفوق بـ40.0 نيوتن وهو ساكن. قوة السطح",
   "opts": [
    "48.3 N",
    "128 N",
    "40.0 N",
    "88.3 N"
   ],
   "optAr": [
    "48.3 نيوتن",
    "128 نيوتن",
    "40.0 نيوتن",
    "88.3 نيوتن"
   ],
   "a": 0,
   "ex": "N = 88.29 − 40.0 = 48.3 N.",
   "exAr": "قوة السطح = 88.29 − 40.0 = 48.3 نيوتن."
  },
  {
   "q": "On a 30° smooth slope a 10.0 kg box is held by a rope parallel to the slope. The tension is",
   "qAr": "على سطح مائل أملس 30 درجة صندوق 10.0 كجم ممسوك بحبل موازٍ للسطح. الشد",
   "opts": [
    "98.1 N",
    "85.0 N",
    "24.5 N",
    "49.1 N"
   ],
   "optAr": [
    "98.1 نيوتن",
    "85.0 نيوتن",
    "24.5 نيوتن",
    "49.1 نيوتن"
   ],
   "a": 3,
   "ex": "T = W sin 30° = 98.1 × 0.5 = 49.1 N.",
   "exAr": "الشد = الوزن × sin 30 = 49.1 نيوتن."
  },
  {
   "q": "A 6.00 kg box hangs from a rope that can take at most 70.0 N. Which is true?",
   "qAr": "صندوق 6.00 كجم معلّق بحبل أقصى شدة 70.0 نيوتن. الأصح",
   "opts": [
    "The rope breaks, since 58.9 N is close to the limit",
    "The box cannot hang at all",
    "The rope holds, with 11.1 N of margin",
    "The rope holds exactly at its limit"
   ],
   "optAr": [
    "الحبل ينقطع لأن 58.9 قريب من الحد",
    "الصندوق مش ممكن يتعلق أصلًا",
    "الحبل يستحمل، والفارق 11.1 نيوتن",
    "الحبل على حده بالظبط"
   ],
   "a": 2,
   "ex": "W = 58.9 N against a 70.0 N limit leaves only 11 N of margin.",
   "exAr": "الوزن 58.9 نيوتن والحد 70.0، فالفارق 11 نيوتن بس."
  }
 ]
},
"mechanics-q2": {
 "titleAr": "منارة الميناء — 35 سؤال مراجعة",
 "detail": "Harbor Lantern: Mechanics 1 final revision — 35 worked questions across motion, equilibrium, moments and friction, each with its own diagram and a hidden solution",
 "blocks": [
  {
   "t": "lead",
   "en": "Harbor Lantern: thirty-five questions from your own file, covering all four chapters in one pass. Every question keeps its diagram and givens, and the worked method with the answer stays hidden until you tap the card.",
   "ar": "منارة الميناء: 35 سؤال من ملفك نفسه، بيغطوا الفصول الأربعة في مرور واحد. كل سؤال برسمه ومعطياته، والحل والإجابة مخفيين لحد ما تضغط على الكارت."
  },
  {
   "t": "h",
   "en": "How the deck is arranged",
   "ar": "الديك متقسم إزاي"
  },
  {
   "t": "cmp",
   "head": [
    "Section",
    "What it covers"
   ],
   "headAr": [
    "القسم",
    "بيغطي إيه"
   ],
   "rows": [
    [
     "C1 · Q1–Q7 — motion and vectors",
     "Distance, displacement, speed, and the components of a tilted force",
     "القسم 1 · س1–س7 — الحركة والمتجهات",
     "المسافة والإزاحة والسرعة ومركبات القوة المايلة"
    ],
    [
     "C2 · Q8–Q18 — forces and equilibrium",
     "Free bodies, resultants, normal force, ropes and ramps",
     "القسم 2 · س8–س18 — القوى والاتزان",
     "الجسم الحر والمحصلة وقوة السطح والحبال والمنحدرات"
    ],
    [
     "C3 · Q19–Q24 — moments and couples",
     "Moment arms, signs, couples and one force replacing two",
     "القسم 3 · س19–س24 — العزوم والأزواج",
     "ذراع العزم والإشارات والأزواج وقوة واحدة بدل قوتين"
    ],
    [
     "C4 · Q25–Q31 — friction and stability",
     "Static friction, its limit, and ramps",
     "القسم 4 · س25–س31 — الاحتكاك والاتزان",
     "الاحتكاك السكوني وحده والمنحدرات"
    ],
    [
     "MIX · Q32–Q35 — final mixed set",
     "One full question from each chapter in a single pass",
     "الميكس · س32–س35 — مراجعة شاملة",
     "سؤال كامل من كل فصل في مرور واحد"
    ]
   ]
  },
  {
   "t": "h",
   "en": "C1 · Motion and vectors",
   "ar": "القسم 1 · الحركة والمتجهات"
  },
  {
   "t": "qa",
   "n": 1,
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
   "ansText": "Distance = 11.0 m · displacement = 5.00 m east",
   "ex": "Distance is a total length and never loses a metre; displacement keeps the direction as a sign.",
   "exAr": "المسافة طول كلي ومبتضيعش متر، والإزاحة بتحفظ الاتجاه بإشارة."
  },
  {
   "t": "qa",
   "n": 2,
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
     "θ = tan⁻¹(3.00 ÷ 4.00) = 36.9° north of east",
     "الزاوية = 36.9 درجة شمال الشرق"
    ]
   ],
   "ansText": "(a) 7.00 m · (b) 5.00 m at 36.9° north of east",
   "ex": "The distance is the two legs added; the displacement is the straight line between start and finish.",
   "exAr": "المسافة مجموع المشيتين، والإزاحة الخط المستقيم بين البداية والنهاية."
  },
  {
   "t": "qa",
   "n": 3,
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
     "Average speed = 6.00 ÷ 8.00 = 0.750 m/s",
     "السرعة المتوسطة = 0.750 م/ث"
    ],
    [
     "Δx = +3.00 − 3.00 = 0, so average velocity = 0",
     "الإزاحة = 0، فالسرعة المتجهة المتوسطة = 0"
    ]
   ],
   "ansText": "Average speed = 0.750 m/s · average velocity = 0 m/s",
   "ex": "A closed trip can have a speed and a zero velocity at the same time.",
   "exAr": "الرحلة المغلقة ممكن يكون ليها سرعة وسرعة متجهة صفر في نفس الوقت."
  },
  {
   "t": "qa",
   "n": 4,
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
   "ansText": "Fx = +43.3 N · Fy = +25.0 N",
   "ex": "With the angle from the horizontal, cos goes to x and sin goes to y.",
   "exAr": "لو الزاوية من الأفق، الـcos للأفقي والـsin للرأسي."
  },
  {
   "t": "qa",
   "n": 5,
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
   "ansText": "Fx = +40.0 N · Fy = +69.3 N",
   "ex": "Always check which axis the angle is measured from before choosing sin or cos.",
   "exAr": "اتأكد الزاوية متقاسة من أي محور قبل ما تختار sin أو cos."
  },
  {
   "t": "qa",
   "n": 6,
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
   "ansText": "Fx = −52.0 N · Fy = +30.0 N",
   "ex": "In the second quadrant the horizontal part is negative and the vertical part positive.",
   "exAr": "في الربع التاني المركبة الأفقية سالبة والرأسية موجبة."
  },
  {
   "t": "qa",
   "n": 7,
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
     "θ = tan⁻¹(18.0 ÷ 24.0) = 36.9° below the leftward horizontal",
     "الزاوية = 36.9 درجة تحت الأفق الأيسر"
    ]
   ],
   "ansText": "F = 30.0 N at 36.9° below the leftward horizontal",
   "ex": "The signs of the components tell you the quadrant before you touch the angle.",
   "exAr": "إشارات المركبات بتقولك الربع قبل ما تحسب الزاوية."
  },
  {
   "t": "h",
   "en": "C2 · Forces and equilibrium",
   "ar": "القسم 2 · القوى والاتزان"
  },
  {
   "t": "qa",
   "n": 8,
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
   "ansText": "W = 14.7 N down · N = 14.7 N up",
   "ex": "A free-body diagram shows the object alone with only the forces acting on it.",
   "exAr": "مخطط الجسم الحر بيوضح الجسم لوحده بالقوى المؤثرة عليه بس."
  },
  {
   "t": "qa",
   "n": 9,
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
   "ansText": "Resultant 12.0 N right · equilibrant 12.0 N left",
   "ex": "The equilibrant is always the opposite of the resultant.",
   "exAr": "الموازنة دايمًا عكس المحصلة."
  },
  {
   "t": "qa",
   "n": 10,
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
   "ansText": "1.70 × 10³ N to the left",
   "ex": "The extra force takes the opposite sign of the applied sum.",
   "exAr": "القوة الإضافية بتاخد عكس إشارة مجموع القوى المؤثرة."
  },
  {
   "t": "qa",
   "n": 11,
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
     "θ = tan⁻¹(28.0 ÷ 45.0) = 31.9° north of east",
     "الزاوية = 31.9 درجة شمال الشرق"
    ]
   ],
   "ansText": "53.0 N at 31.9° north of east",
   "ex": "Perpendicular forces add by Pythagoras, with the angle from the larger axis.",
   "exAr": "القوى المتعامدة بتتجمع بفيثاغورس، والزاوية من المحور الأكبر."
  },
  {
   "t": "qa",
   "n": 12,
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
     "R = √(10.0² + 43.30²) = 44.4 N, θ = tan⁻¹(43.30 ÷ 10.0) = 77.0°",
     "المحصلة 44.4 نيوتن والزاوية 77.0 درجة"
    ],
    [
     "Equilibrant = (−10.0, −43.30) N",
     "الموازنة = (−10.0، −43.30) نيوتن"
    ]
   ],
   "ansText": "(a) (+10.0, +43.3) N · (b) 44.4 N at 77.0° above +x · (c) 44.4 N at 77.0° below the leftward horizontal",
   "ex": "A small horizontal part with a large vertical one gives a steep angle.",
   "exAr": "مركبة أفقية صغيرة مع رأسية كبيرة بتدي زاوية شديدة الانحدار."
  },
  {
   "t": "qa",
   "n": 13,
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
   "ansText": "(Rx, Ry) = (0, +34.6) N · R = 34.6 N up · E = 34.6 N down",
   "ex": "A horizontal part can be cancelled exactly, leaving a pure vertical resultant.",
   "exAr": "المركبة الأفقية ممكن تتلغي بالظبط وتسيب محصلة رأسية بالكامل."
  },
  {
   "t": "qa",
   "n": 14,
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
   "ansText": "N = 72.7 N upward",
   "ex": "An upward rope carries part of the weight and the floor carries the rest.",
   "exAr": "الحبل بيشيل جزء من الوزن والأرض بتشيل الباقي."
  },
  {
   "t": "qa",
   "n": 15,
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
   "ansText": "fs = 60.0 N left · N = 118 N up",
   "ex": "The actual friction matches the pull; only the limit is μN.",
   "exAr": "الاحتكاك الفعلي بيساوي قوة السحب، والحد بس هو μN."
  },
  {
   "t": "qa",
   "n": 16,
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
   "ansText": "fs = 34.6 N left · N = 118 N up",
   "ex": "A downward push adds to the floor force, so the normal force rises.",
   "exAr": "الدفع لتحت بيزوّد قوة السطح."
  },
  {
   "t": "qa",
   "n": 17,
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
   "ansText": "T = 33.2 N uphill · N = 71.1 N away from the ramp",
   "ex": "On a ramp the sine part runs along the slope and the cosine part presses into it.",
   "exAr": "على المنحدر جزء الـsin على امتداد السطح والـcos بيضغط عليه."
  },
  {
   "t": "qa",
   "n": 18,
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
   "ansText": "The box lifts off, with a net force of 16.3 N upward",
   "ex": "A negative normal force is the signal that the body has left the surface.",
   "exAr": "قوة سطح سالبة معناها إن الجسم ساب السطح."
  },
  {
   "t": "h",
   "en": "C3 · Moments and couples",
   "ar": "القسم 3 · العزوم والأزواج"
  },
  {
   "t": "qa",
   "n": 19,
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
   "ansText": "M = +15.0 N·m, counterclockwise",
   "ex": "Up on the right and down on the left both turn counterclockwise.",
   "exAr": "لأعلى على اليمين ولتحت على الشمال الاتنين بيلفوا عكس عقارب الساعة."
  },
  {
   "t": "qa",
   "n": 20,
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
     "(b) F = 30.0 ÷ 0.250 = 120 N downward",
     "(ب) القوة = 120 نيوتن لتحت"
    ]
   ],
   "ansText": "(a) −20.0 N·m, clockwise · (b) 120 N downward",
   "ex": "To get a stated moment from a fixed arm, divide the moment by the arm.",
   "exAr": "لتحصل على عزم معلوم من ذراع ثابت، اقسم العزم على الذراع."
  },
  {
   "t": "qa",
   "n": 21,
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
   "ansText": "(a) 0.250 m · (b) 40.0 N upward · (c) +20.0 N·m, counterclockwise",
   "ex": "The moment arm is perpendicular to the line of action, not the handle length.",
   "exAr": "ذراع العزم عمودي على خط العمل، مش طول المقبض."
  },
  {
   "t": "qa",
   "n": 22,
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
   "ansText": "+60.0, −20.0 and +30.0 N·m · total +70.0 N·m, counterclockwise",
   "ex": "Down on the left is positive and down on the right is negative.",
   "exAr": "لتحت على الشمال موجب ولتحت على اليمين سالب."
  },
  {
   "t": "qa",
   "n": 23,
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
   "ansText": "Resultant 0 N · couple 12.0 N·m clockwise · not in equilibrium",
   "ex": "A couple spins without moving, so it breaks equilibrium on its own.",
   "exAr": "الزوجان بيلفّوا من غير ما يحركوا، فبيكسروا الاتزان لوحدهم."
  },
  {
   "t": "qa",
   "n": 24,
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
   "ansText": "One 300 N downward force at 1.50 m to the right of A",
   "ex": "Match both the resultant and the moment to replace several forces with one.",
   "exAr": "ساوي المحصلة والعزم عشان تستبدل كذا قوة بقوة واحدة."
  },
  {
   "t": "h",
   "en": "C4 · Friction and stability",
   "ar": "القسم 4 · الاحتكاك والاتزان"
  },
  {
   "t": "qa",
   "n": 25,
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
   "ansText": "W = 19.6 N down · N = 19.6 N up · f = 0 N",
   "ex": "Friction is a response: with nothing pushing, it is zero even on a rough surface.",
   "exAr": "الاحتكاك رد فعل: من غير دفع بيبقى صفر حتى على سطح خشن."
  },
  {
   "t": "qa",
   "n": 26,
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
   "ansText": "(a) 20.0 N left · (b) 40.0 N left · (c) a 68.7 N push",
   "ex": "The friction tracks the push until the limit, then stops growing.",
   "exAr": "الاحتكاك بيمشي مع الدفع لحد الحد وبعدها بيقف."
  },
  {
   "t": "qa",
   "n": 27,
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
   "ansText": "fs = 50.0 N right · the box stays at rest",
   "ex": "Compare the friction needed with the limit, not with the biggest force.",
   "exAr": "قارن الاحتكاك المطلوب بالحد، مش بأكبر قوة."
  },
  {
   "t": "qa",
   "n": 28,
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
   "ansText": "P = 48.9 N · N = 127 N up · fs = 44.3 N left · contact holds",
   "ex": "An angled pull lowers the normal force, which lowers the friction limit too.",
   "exAr": "الشد المايل بيقلل قوة السطح، وده بيقلل حد الاحتكاك كمان."
  },
  {
   "t": "qa",
   "n": 29,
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
   "ansText": "N = 138 N · fs = 50.3 N uphill · limit 55.3 N · stays at rest",
   "ex": "On a ramp the friction needed is W sin θ and the limit is μ W cos θ.",
   "exAr": "على المنحدر الاحتكاك المطلوب = W sin θ والحد = μ W cos θ."
  },
  {
   "t": "qa",
   "n": 30,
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
   "ansText": "N = 68.0 N · need 39.2 N uphill · limit 34.0 N · slips downhill",
   "ex": "When the needed friction is above the limit, the block slides down the slope.",
   "exAr": "لما الاحتكاك المطلوب يزيد عن الحد، البلوكة بتنزلق لتحت."
  },
  {
   "t": "qa",
   "n": 31,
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
   "ansText": "B: 25.0 N to the left",
   "ex": "The maximum friction is only a ceiling, never the answer by default.",
   "exAr": "أقصى احتكاك سقف بس، ومش الإجابة الافتراضية."
  },
  {
   "t": "h",
   "en": "MIX · Final mixed set",
   "ar": "الميكس · مراجعة شاملة"
  },
  {
   "t": "qa",
   "n": 32,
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
     "Average speed = 17.0 ÷ 14.0 = 1.21 m/s",
     "السرعة المتوسطة = 1.21 م/ث"
    ],
    [
     "Average velocity = 7.00 ÷ 14.0 = 0.500 m/s east",
     "السرعة المتجهة = 0.500 م/ث شرقًا"
    ]
   ],
   "ansText": "(a) 17.0 m and 7.00 m east · (b) 1.21 m/s and 0.500 m/s east",
   "ex": "Both averages divide by the same time, but only the velocity uses the displacement.",
   "exAr": "الاتنين بيقسموا على نفس الزمن، لكن السرعة المتجهة بتستخدم الإزاحة."
  },
  {
   "t": "qa",
   "n": 33,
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
     "θ = tan⁻¹(35.0 ÷ 35.62) = 44.5°",
     "الزاوية = 44.5 درجة"
    ]
   ],
   "ansText": "(a) (+60.6, +35.0) N · (b) (+35.6, +35.0) N · (c) 49.9 N at 44.5°",
   "ex": "Near-equal components give an angle near 45°, which is a useful sanity check.",
   "exAr": "مركبات متقاربة بتدي زاوية قريبة من 45، وده اختبار سريع للمعقولية."
  },
  {
   "t": "qa",
   "n": 34,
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
   "ansText": "+36.0, −14.4 and +28.8 N·m · total +50.4 N·m, counterclockwise",
   "ex": "Fix the sign rule once, then every force follows the same rule.",
   "exAr": "حدد قاعدة الإشارة مرة، وبعدها كل قوة بتمشي على نفس القاعدة."
  },
  {
   "t": "qa",
   "n": 35,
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
   "ansText": "(a) N = 177 N up, fs,max = 44.1 N · (b) fs = 35.0 N left, stays at rest",
   "ex": "The test is always: required friction against the limit.",
   "exAr": "الاختبار دايمًا: الاحتكاك المطلوب مقابل الحد."
  },
  {
   "t": "h",
   "en": "Formula bank",
   "ar": "بنك القوانين"
  },
  {
   "t": "cmp",
   "head": [
    "Formula",
    "When it applies"
   ],
   "headAr": [
    "القانون",
    "امتى ينفع"
   ],
   "rows": [
    [
     "Distance = sum of legs, displacement = Σ signed legs",
     "Any trip along a line",
     "المسافة والإزاحة",
     "أي رحلة على خط"
    ],
    [
     "Average speed = distance ÷ t, average velocity = displacement ÷ t",
     "Two averages from one trip",
     "السرعتين المتوسطتين",
     "متوسطين من رحلة واحدة"
    ],
    [
     "Fx = F cos θ, Fy = F sin θ",
     "θ measured from the horizontal",
     "المركبات",
     "الزاوية من الأفق"
    ],
    [
     "R = √(Rx² + Ry²), tan θ = Ry ÷ Rx",
     "Two perpendicular parts",
     "المحصلة",
     "مركبتين متعامدتين"
    ],
    [
     "N = W − T sin θ  or  N = W + P sin θ",
     "Rope pull up, push down",
     "قوة السطح",
     "شد لفوق أو دفع لتحت"
    ],
    [
     "M = ±F d⊥",
     "Moments, with the sign from the turning direction",
     "العزم",
     "الإشارة حسب اتجاه اللف"
    ],
    [
     "Couple = F × distance between the lines",
     "Equal and opposite pair",
     "الزوجان",
     "قوتين متساويتين ومتعاكستين"
    ],
    [
     "fs,max = μs N, and the actual fs ≤ fs,max",
     "Friction: needed against limit",
     "الاحتكاك",
     "المطلوب مقابل الحد"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "The two mistakes that repeat across all 35 questions: taking the friction as μN when the body is at rest, and forgetting that on a ramp the weight splits into W sin θ along the slope and W cos θ into it.",
   "ar": "الغلطتين اللي بيتكرروا في الـ35 سؤال: استخدام μN كاحتكاك فعلي والجسم ساكن، ونسيان إن الوزن على المنحدر بيتحلل لـ W sin θ على السطح و W cos θ داخله."
  }
 ],
 "mistakes": [
  [
   "Treating distance and displacement as the same",
   "Distance adds every leg; displacement adds them with signs.",
   "المسافة بتجمع كل مشية، والإزاحة بتجمع بالإشارات."
  ],
  [
   "Using cos for the vertical component",
   "With θ from the horizontal, x takes cos and y takes sin; from the vertical they swap.",
   "الزاوية من الأفق: x بالـcos وy بالـsin، ومن الرأسي بيتعكسوا."
  ],
  [
   "Taking fs = μs N at rest",
   "At rest the friction only matches the applied force, and the limit is the ceiling.",
   "في السكون الاحتكاك بيساوي القوة المؤثرة، والحد هو السقف."
  ],
  [
   "Accepting a negative normal force",
   "N < 0 means contact is lost and the body lifts off.",
   "قوة سطح سالبة معناها فقدان التلامس."
  ],
  [
   "Using the handle length as the moment arm",
   "d⊥ is perpendicular to the line of action: d = L sin θ for an angled force.",
   "ذراع العزم عمودي على خط العمل: d = L sin θ للقوة المايلة."
  ],
  [
   "Adding the two legs as the displacement",
   "Two perpendicular legs give d = √(a² + b²), not a + b.",
   "مشيتين متعامدتين بيدّوا √(a² + b²) مش a + b."
  ]
 ],
 "flash": [
  [
   "When is the actual friction below the limit?",
   "امتى الاحتكاك الفعلي أقل من الحد؟",
   "Whenever the body is still at rest: the friction takes only the value needed.",
   "طول ما الجسم ساكن: الاحتكاك بياخد القيمة اللي تلزم بس."
  ],
  [
   "What does the sign of a moment tell you?",
   "إشارة العزم بتقولك إيه؟",
   "The turning direction: positive counterclockwise, negative clockwise.",
   "اتجاه اللف: موجب عكس عقارب الساعة وسالب مع عقاربها."
  ],
  [
   "How do you spot a lost contact?",
   "إزاي تعرف إن التلامس ضاع؟",
   "The balance gives a negative normal force, so N becomes 0 and the body lifts.",
   "الاتزان بيدي قوة سطح سالبة، فبتصير صفر والجسم بيطير."
  ],
  [
   "What splits on a ramp?",
   "إيه اللي بيتحلل على المنحدر؟",
   "The weight: W sin θ along the slope and W cos θ into it.",
   "الوزن: W sin θ على السطح و W cos θ داخله."
  ],
  [
   "Why can a couple break equilibrium alone?",
   "ليه الزوجان يكسر الاتزان لوحده؟",
   "It gives zero resultant but a nonzero moment.",
   "بيدي محصلة صفر وعزم مش صفر."
  ],
  [
   "What is the fastest way to replace two forces with one?",
   "أسرع طريقة لاستبدال قوتين بقوة واحدة؟",
   "Match the resultant and the moment about a chosen point.",
   "ساوي المحصلة والعزم حول نقطة تختارها."
  ]
 ],
 "quiz": [
  {
   "q": "A student walks 6.00 m east then 2.00 m west. The displacement is",
   "qAr": "طالب مشي 6.00 متر شرقًا وبعدها 2.00 غربًا. الإزاحة",
   "opts": [
    "8.00 m east",
    "4.00 m east",
    "8.00 m",
    "4.00 m west"
   ],
   "optAr": [
    "8.00 متر شرقًا",
    "4.00 متر شرقًا",
    "8.00 متر",
    "4.00 متر غربًا"
   ],
   "a": 1,
   "ex": "+6.00 − 2.00 = +4.00 m.",
   "exAr": "‎+6.00 − 2.00 = +4.00 متر."
  },
  {
   "q": "A 40.0 N force acts at 30° above the horizontal. Its vertical component is",
   "qAr": "قوة 40.0 نيوتن بزاوية 30 فوق الأفق. المركبة الرأسية",
   "opts": [
    "34.6 N",
    "40.0 N",
    "20.0 N",
    "0"
   ],
   "optAr": [
    "34.6 نيوتن",
    "40.0 نيوتن",
    "20.0 نيوتن",
    "صفر"
   ],
   "a": 2,
   "ex": "Fy = 40.0 sin 30° = 20.0 N.",
   "exAr": "الرأسية = 40.0 sin 30 = 20.0 نيوتن."
  },
  {
   "q": "A 20.0 kg box at rest on a floor with μs = 0.400 is pushed with 60.0 N. The friction is",
   "qAr": "صندوق 20.0 كجم على أرض بـμs = 0.400 مدفوع بـ60.0 نيوتن. الاحتكاك",
   "opts": [
    "19.6 N",
    "78.5 N",
    "0 N",
    "60.0 N"
   ],
   "optAr": [
    "19.6 نيوتن",
    "78.5 نيوتن",
    "صفر",
    "60.0 نيوتن"
   ],
   "a": 3,
   "ex": "Limit = 0.400 × 196.2 = 78.5 N, above 60.0 N, so the actual friction is 60.0 N.",
   "exAr": "الحد 78.5 أكبر من 60 فالتعليق بيساوي 60.0 نيوتن."
  },
  {
   "q": "A 0.400 m handle is pushed with 50.0 N perpendicular to it. The moment about the pivot is",
   "qAr": "مقبض 0.400 متر مدفوع بـ50.0 نيوتن عموديًا. العزم حول الارتكاز",
   "opts": [
    "0",
    "125 N·m",
    "50.0 N·m",
    "20.0 N·m"
   ],
   "optAr": [
    "صفر",
    "125 نيوتن·متر",
    "50.0 نيوتن·متر",
    "20.0 نيوتن·متر"
   ],
   "a": 3,
   "ex": "M = 50.0 × 0.400 = 20.0 N·m.",
   "exAr": "العزم = 50.0 × 0.400 = 20.0 نيوتن·متر."
  },
  {
   "q": "An 8.00 kg box sits on a 25° rough ramp with μs = 0.300. It",
   "qAr": "صندوق 8.00 كجم على منحدر خشن 25 درجة بـμs = 0.300. هو",
   "opts": [
    "slides downhill",
    "slides uphill",
    "lifts off",
    "stays at rest"
   ],
   "optAr": [
    "ينزلق لتحت",
    "ينزلق لفوق",
    "يطير",
    "يفضل ساكن"
   ],
   "a": 3,
   "ex": "Needed = W sin 25° = 33.2 N, limit = 0.300 W cos 25° = 21.3 N, so it slides.",
   "exAr": "المطلوب 33.2 والحد 21.3 فبينزلق."
  }
 ]
},
"mechanics-q3": {
 "titleAr": "أطلس الدوّار — 22 سؤال محلول",
 "detail": "Rotor Atlas: 22 worked questions on circular motion and rotor mechanics in four sections, plus the law summary and a symbol table",
 "blocks": [
  {
   "t": "lead",
   "en": "Rotor Atlas: twenty-two worked questions on circular motion and rotor mechanics, in four sections. Each question shows its figure and givens first, and the method with the answer stays hidden until you tap the card. The law summary and the symbol table sit at the end.",
   "ar": "أطلس الدوّار: 22 سؤال محلول في الحركة الدائرية وميكانيكا الدوّار، على أربع أقسام. كل سؤال بيعرض رسمه ومعطياته الأول، والحل والإجابة مخفيين لحد ما تضغط على الكارت. وملخص القوانين وجدول الرموز في الآخر."
  },
  {
   "t": "h",
   "en": "How to use the bank",
   "ar": "إزاي تستخدم بنك الأسئلة"
  },
  {
   "t": "steps",
   "items": [
    [
     "Read the question, the figure and the givens first",
     "اقرأ السؤال والرسمة والمعطيات الأول"
    ],
    [
     "Tap once for the worked steps, one line each",
     "اضغط مرة تشوف خطوات الحل سطر سطر"
    ],
    [
     "Check the answer band under the steps",
     "راجع الإجابة تحت الخطوات"
    ],
    [
     "Convert rpm to hertz before anything else",
     "حوّل لفة كل دقيقة لهرتز قبل أي حاجة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "The four sections",
   "ar": "الأقسام الأربعة"
  },
  {
   "t": "cmp",
   "head": [
    "Section",
    "What it tests"
   ],
   "headAr": [
    "القسم",
    "بيختبر إيه"
   ],
   "rows": [
    [
     "Geometry & kinematics — Q1 to Q4",
     "Naming the parts, the directions at the rim, and period against frequency",
     "الهندسة والحركة — س1 لس4",
     "تسمية الأجزاء، والاتجاهات عند الحافة، والزمن الدوري مقابل التردد"
    ],
    [
     "Timing & speed — Q5 to Q11",
     "rpm to hertz, the path speed, the acceleration and the inward force",
     "الزمن والسرعة — س5 لس11",
     "التحويل لهرتز، وسرعة المسار، والعجلة، والقوة الداخلية"
    ],
    [
     "Centripetal force — Q12 to Q14",
     "Acceleration from speed, a centrifuge case, and a mixer setting",
     "القوة الجاذبة للمركز — س12 لس14",
     "العجلة من السرعة، وحالة جهاز الطرد، وضبط الخلاط"
    ],
    [
     "Proportional reasoning — Q15 to Q22",
     "What doubles, what quarters, and which arrow is the resultant",
     "التناسب والاستنتاج — س15 لس22",
     "إيه بيتضاعف وإيه بينزل للربع، وأنهي سهم هو المحصلة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Section 1 · Geometry and kinematics",
   "ar": "القسم 1 · الهندسة والحركة"
  },
  {
   "t": "qa",
   "n": 1,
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
   "ansText": "A: diameter · B: radius · C: axis of rotation · D: circular path",
   "ex": "The diameter passes through the centre, the radius stops at it, and the axis is the point everything turns about.",
   "exAr": "القطر بيعدّي من المركز، ونصف القطر بيقف عنده، والمحور هو النقطة اللي كل حاجة بتلف حولها."
  },
  {
   "t": "qa",
   "n": 2,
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
   "ansText": "A: instantaneous velocity · B: centripetal acceleration · C: rotation axis",
   "ex": "The velocity is always tangent, and the acceleration is always perpendicular to it, pointing inward.",
   "exAr": "السرعة دايمًا مماسية، والتسارع عمودي عليها وناحية الداخل."
  },
  {
   "t": "qa",
   "n": 3,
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
   "ansText": "A: diameter · B: radius · C: circumference · D = 2r",
   "ex": "One turn of the sample covers the whole rim, so the path length is C = 2 pi r.",
   "exAr": "اللفة الواحدة بتغطي الحافة كلها، فطول المسار = 2 ط r."
  },
  {
   "t": "qa",
   "n": 4,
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
   "ansText": "A: period (s) · B: frequency (Hz)",
   "ex": "Period and frequency are inverses, so a longer turn means a lower frequency.",
   "exAr": "الزمن الدوري والتردد معكوسين، فلفة أطول معناها تردد أقل."
  },
  {
   "t": "h",
   "en": "Section 2 · Timing and speed",
   "ar": "القسم 2 · الزمن والسرعة"
  },
  {
   "t": "qa",
   "n": 5,
   "q": "Find the frequency in hertz and the time for one complete revolution.",
   "qAr": "احسب التردد بالهرتز والزمن اللازم للفة كاملة.",
   "given": "1,200 rpm",
   "img": "q3-rotor.jpg",
   "steps": [
    [
     "f = 1,200 ÷ 60 = 20 Hz",
     "التردد = 1200 ÷ 60 = 20 هرتز"
    ],
    [
     "T = 1 ÷ 20 = 0.050 s",
     "الزمن الدوري = 1 ÷ 20 = 0.050 ثانية"
    ]
   ],
   "ansText": "f = 20 Hz · T = 0.050 s",
   "ex": "Divide by 60 first: every later formula needs hertz, not revolutions per minute.",
   "exAr": "اقسم على 60 الأول: كل القوانين بعد كده محتاجة هرتز مش لفة كل دقيقة."
  },
  {
   "t": "qa",
   "n": 6,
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
   "ansText": "v = 5.03 m/s",
   "ex": "The speed along the path is a distance divided by time: 2 pi r each turn.",
   "exAr": "سرعة المسار مسافة على زمن: 2 ط r في كل لفة."
  },
  {
   "t": "qa",
   "n": 7,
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
   "ansText": "a = 474 m/s², directed inward toward the axis",
   "ex": "The frequency is squared in this formula, so doubling it multiplies the acceleration by four.",
   "exAr": "التردد مربع في القانون، فمضاعفته بتضرب العجلة في أربعة."
  },
  {
   "t": "qa",
   "n": 8,
   "q": "Calculate the inward resultant force on the sample and mark its direction.",
   "qAr": "احسب القوة المحصلة الداخلية على العينة وحدّد اتجاهها.",
   "given": "m = 0.020 kg · v = 5.0 m/s · r = 0.10 m",
   "img": "q3-rotor.jpg",
   "steps": [
    [
     "F = m v squared ÷ r = 0.020(25) ÷ 0.10",
     "القوة = 0.020 × 25 ÷ 0.10"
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
   "ansText": "F = 5.0 N, inward toward the axis",
   "ex": "The speed is squared before multiplying by the mass.",
   "exAr": "السرعة بتتربع قبل ما تتضرب في الكتلة."
  },
  {
   "t": "qa",
   "n": 9,
   "q": "Work out the frequency, path speed, acceleration and inward force.",
   "qAr": "احسب التردد وسرعة المسار والعجلة والقوة الداخلية.",
   "given": "m = 0.025 kg · r = 0.10 m · 1,800 rpm",
   "img": "q3-rotor.jpg",
   "steps": [
    [
     "f = 1,800 ÷ 60 = 30 Hz",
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
   "ansText": "f = 30 Hz · v = 18.85 m/s · a = 3,553 m/s² · F = 88.8 N",
   "ex": "One chain of four steps, each feeding the next; round only at the end.",
   "exAr": "سلسلة من أربع خطوات كل واحدة بتغذي اللي بعدها، وقرّب في الآخر بس."
  },
  {
   "t": "qa",
   "n": 10,
   "q": "Find the number of revolutions each second and the period in milliseconds.",
   "qAr": "احسب عدد اللفات في الثانية والزمن الدوري بالمللي ثانية.",
   "given": "900 rpm",
   "img": "q3-rotor.jpg",
   "steps": [
    [
     "f = 900 ÷ 60 = 15 Hz",
     "التردد = 15 هرتز"
    ],
    [
     "T = 1 ÷ 15 s = 0.0667 s",
     "الزمن الدوري = 0.0667 ثانية"
    ],
    [
     "T = 66.7 ms",
     "الزمن الدوري = 66.7 مللي ثانية"
    ]
   ],
   "ansText": "f = 15 Hz · T = 66.7 ms",
   "ex": "One second is 1,000 ms, so a period in seconds is multiplied by 1,000.",
   "exAr": "الثانية = 1000 مللي ثانية، فالزمن بالثواني بيتضرب في 1000."
  },
  {
   "t": "qa",
   "n": 11,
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
   "ansText": "C = 0.503 m · v = 12.6 m/s",
   "ex": "Distance per turn times turns per second gives the speed, the same as v = 2 pi r f.",
   "exAr": "المسافة في اللفة × عدد اللفات في الثانية = السرعة، ونفس نتيجة القانون."
  },
  {
   "t": "h",
   "en": "Section 3 · Centripetal force",
   "ar": "القسم 3 · القوة الجاذبة للمركز"
  },
  {
   "t": "qa",
   "n": 12,
   "q": "Calculate the centripetal acceleration and draw its vector at the marked position.",
   "qAr": "احسب عجلة الجذب المركزي وارسم متجهها عند الموضع المعلّم.",
   "given": "v = 6.0 m/s · r = 0.30 m",
   "img": "q3-rotor.jpg",
   "steps": [
    [
     "a = v squared ÷ r = 36 ÷ 0.30",
     "العجلة = 36 ÷ 0.30"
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
   "ansText": "a = 120 m/s², inward toward the centre",
   "ex": "When the speed is given, no frequency is needed: use v squared over r directly.",
   "exAr": "لو السرعة معطاة مفيش داعي للتردد: استخدم مربع السرعة على نصف القطر على طول."
  },
  {
   "t": "qa",
   "n": 13,
   "q": "Find the frequency, path speed, acceleration and inward force. Name the interaction that turns the tube and one limit from the manual.",
   "qAr": "احسب التردد وسرعة المسار والعجلة والقوة. سمّي التفاعل اللي بيلف الأنبوبة وحد واحد من الدليل.",
   "given": "m = 0.020 kg · r = 0.12 m · 1,500 rpm",
   "img": "q3-rotor.jpg",
   "steps": [
    [
     "f = 1,500 ÷ 60 = 25 Hz and v = 2 pi r f = 18.85 m/s",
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
   "ansText": "f = 25 Hz · v = 18.85 m/s · a = 2,961 m/s² · F = 59.2 N · contact force from the holder, and the manual caps the rpm",
   "ex": "The centripetal force is always provided by a real interaction, and a calculation never sets a safe speed.",
   "exAr": "القوة الجاذبة دايمًا بيديها تفاعل حقيقي، والحساب مش بيحدد سرعة آمنة."
  },
  {
   "t": "qa",
   "n": 14,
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
     "ratio = (15 ÷ 10) squared = 2.25",
     "النسبة = (15 ÷ 10) تربيع = 2.25"
    ]
   ],
   "ansText": "aB ÷ aA = 2.25, so the acceleration rises by 125%",
   "ex": "A ratio of 2.25 means the value grew by 1.25, which is 125%.",
   "exAr": "نسبة 2.25 معناها إن القيمة زادت 1.25 يعني 125%."
  },
  {
   "t": "h",
   "en": "Section 4 · Proportional reasoning",
   "ar": "القسم 4 · التناسب والاستنتاج"
  },
  {
   "t": "qa",
   "n": 15,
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
   "ansText": "Both ratios are 4",
   "ex": "Square the factor on the speed before applying it to the acceleration or the force.",
   "exAr": "ربّع معامل السرعة قبل ما تطبقه على العجلة أو القوة."
  },
  {
   "t": "qa",
   "n": 16,
   "q": "Both panels have the same linear speed. How does the inward acceleration change, and why?",
   "qAr": "اللوحتين بنفس السرعة الخطية. العجلة بتتغير إزاي، وليه؟",
   "given": "A: r · B: 2r",
   "img": "q3-scaling.jpg",
   "steps": [
    [
     "a = v squared ÷ r at a fixed v",
     "العجلة = مربع السرعة ÷ نصف القطر عند سرعة ثابتة"
    ],
    [
     "Doubling r halves the acceleration",
     "مضاعفة نصف القطر بتنصّف العجلة"
    ]
   ],
   "ansText": "aB ÷ aA = 1/2: the acceleration halves when the radius doubles",
   "ex": "The radius sits under the line, so a bigger radius means a gentler turn.",
   "exAr": "نصف القطر في المقام، فنصف قطر أكبر يعني لفة أهدى."
  },
  {
   "t": "qa",
   "n": 17,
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
   "ansText": "vB ÷ vA = 2 and aB ÷ aA = 2",
   "ex": "At a fixed frequency the radius is the only thing changing, and both formulas carry it once.",
   "exAr": "عند تردد ثابت نصف القطر هو المتغير الوحيد، والقانونين فيهم نصف القطر مرة واحدة."
  },
  {
   "t": "qa",
   "n": 18,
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
   "ansText": "Speed and acceleration stay the same; the inward force doubles",
   "ex": "Mass never changes the kinematics; it only changes the force needed.",
   "exAr": "الكتلة مبتغيرش الحركة، بتغير القوة المطلوبة بس."
  },
  {
   "t": "qa",
   "n": 19,
   "q": "At the same radius one turn now takes twice as long. How do frequency, speed and acceleration change?",
   "qAr": "بنفس نصف القطر اللفة بقت بتاخد ضعف الزمن. التردد والسرعة والعجلة بيتغيروا إزاي؟",
   "given": "A: T · B: 2T",
   "img": "q3-scaling.jpg",
   "steps": [
    [
     "f = 1 ÷ T, so the frequency halves",
     "التردد = 1 ÷ الزمن، فبيقل للنص"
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
   "ansText": "Frequency and speed each halve; the acceleration falls to one quarter",
   "ex": "Doubling the period halves f, and the square of one half is one quarter.",
   "exAr": "مضاعفة الزمن بتنصّف التردد، ومربع النص = الربع."
  },
  {
   "t": "qa",
   "n": 20,
   "q": "Radius and mass fixed: find the ratio of the inward forces.",
   "qAr": "نصف القطر والكتلة ثابتين: احسب نسبة القوتين الداخليتين.",
   "given": "A: v · B: 3v",
   "img": "q3-scaling.jpg",
   "steps": [
    [
     "F = m v squared ÷ r",
     "القوة = الكتلة × مربع السرعة ÷ نصف القطر"
    ],
    [
     "v triples, so F goes up nine times",
     "السرعة بتتلات، فالقوة بتزيد تسع مرات"
    ]
   ],
   "ansText": "FB ÷ FA = 9",
   "ex": "The force follows the square of the speed, so three times the speed is nine times the force.",
   "exAr": "القوة بتتبع مربع السرعة، فتلات أضعاف السرعة = تسع أضعاف القوة."
  },
  {
   "t": "qa",
   "n": 21,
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
   "ansText": "The period doubles; the acceleration falls to one quarter",
   "ex": "Halving rpm halves f, so T doubles and a drops by two squared.",
   "exAr": "نص اللفات بينصّف التردد، فالزمن بيتضاعف والعجلة بتنزل بمربع 2."
  },
  {
   "t": "qa",
   "n": 22,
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
   "ansText": "B points inward; a second inward arrow double counts the same force",
   "ex": "Name the interaction that supplies the inward force instead of drawing a new arrow.",
   "exAr": "سمّي التفاعل اللي بيدي القوة للداخل بدل ما ترسم سهم جديد."
  },
  {
   "t": "h",
   "en": "Reference: the law summary",
   "ar": "المرجع: ملخص القوانين"
  },
  {
   "t": "cmp",
   "head": [
    "Formula",
    "What it gives"
   ],
   "headAr": [
    "القانون",
    "بيدي إيه"
   ],
   "rows": [
    [
     "f = rpm ÷ 60",
     "Frequency in hertz from revolutions per minute",
     "التردد من لفة كل دقيقة",
     "التردد بالهرتز"
    ],
    [
     "T = 1 ÷ f",
     "The time of one full turn",
     "الزمن الدوري",
     "زمن اللفة الكاملة"
    ],
    [
     "C = 2 pi r",
     "The rim distance covered in one turn",
     "مسافة الحافة",
     "المسافة في لفة واحدة"
    ],
    [
     "v = 2 pi r f",
     "The speed along the rim",
     "سرعة المسار",
     "السرعة على الحافة"
    ],
    [
     "a = v squared ÷ r = 4 pi squared r f squared",
     "The centripetal acceleration",
     "العجلة المركزية",
     "التسارع ناحية المركز"
    ],
    [
     "F = m v squared ÷ r = m a",
     "The inward resultant force",
     "القوة الداخلية",
     "المحصلة ناحية المركز"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "f",
     "التردد",
     "Frequency in hertz · turns each second",
     "التردد بالهرتز · لفات في الثانية"
    ],
    [
     "T",
     "الزمن الدوري",
     "One full turn in seconds",
     "لفة كاملة بالثواني"
    ],
    [
     "rpm",
     "لفة كل دقيقة",
     "Turns every minute, the rotor's own display unit",
     "عدد اللفات في الدقيقة، وحدة شاشة الدوّار"
    ],
    [
     "r",
     "نصف القطر",
     "Radius of the path in metres, measured from the axis",
     "نصف قطر المسار بالمتر من المحور"
    ],
    [
     "v",
     "السرعة",
     "Speed along the rim in m/s",
     "السرعة على الحافة بالمتر لكل ثانية"
    ],
    [
     "a",
     "العجلة المركزية",
     "Centripetal acceleration in m/s²",
     "العجلة ناحية المركز بالمتر لكل ثانية تربيع"
    ],
    [
     "F",
     "القوة الداخلية",
     "Inward resultant force in newtons",
     "المحصلة ناحية المركز بالنيوتن"
    ],
    [
     "m",
     "الكتلة",
     "Mass in kilograms",
     "الكتلة بالكيلوجرام"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Two traps repeat in this bank: using rpm inside a formula instead of hertz, and drawing the inward force as an extra arrow beside the contact force.",
   "ar": "فخين بيتكرروا في البنك: استخدام لفة كل دقيقة جوه القانون بدل الهرتز، ورسم القوة للداخل كسهم إضافي جنب قوة التلامس."
  }
 ],
 "mistakes": [
  [
   "Putting rpm straight into a formula",
   "Convert first: f = rpm ÷ 60, then everything else uses hertz.",
   "حوّل الأول: التردد = اللفات ÷ 60، وبعدها كل حاجة بالهرتز."
  ],
  [
   "Using the diameter as the radius",
   "r runs from the axis to the sample, so r = D ÷ 2.",
   "نصف القطر من المحور للعينة، فـ r = D ÷ 2."
  ],
  [
   "Forgetting to square v or f",
   "a goes with v squared and with f squared; doubling either gives four times.",
   "العجلة بتتناسب مع مربع السرعة ومربع التردد، فالمضاعفة بتدي 4."
  ],
  [
   "Drawing a second inward arrow",
   "The contact force already is the resultant; a second arrow counts it twice.",
   "قوة التلامس هي المحصلة، والسهم التاني بيحسبها مرتين."
  ],
  [
   "Mixing up which ratio halves",
   "At fixed v, doubling r halves a; at fixed f, doubling r doubles both v and a.",
   "عند سرعة ثابتة مضاعفة نصف القطر بتنصّف العجلة، وعند تردد ثابت بتضاعف الاتنين."
  ],
  [
   "Treating a calculation as a safe speed",
   "The manual caps the rpm; a worked answer never does.",
   "الدليل بيحدد أقصى لفات، والحل مش بيحدد سرعة آمنة."
  ]
 ],
 "flash": [
  [
   "What is the first step in any rotor question?",
   "إيه أول خطوة في أي سؤال دوّار؟",
   "Convert rpm to hertz with f = rpm ÷ 60.",
   "حوّل اللفات لهرتز بـ f = rpm ÷ 60."
  ],
  [
   "Which way does the velocity point?",
   "السرعة بتشاور على فين؟",
   "Tangent to the circle, at 90° to the radius.",
   "مماسية للدايرة وبزاوية 90 على نصف القطر."
  ],
  [
   "Which way does the acceleration point?",
   "العجلة بتشاور على فين؟",
   "Inward, toward the axis, and it only changes the direction.",
   "ناحية الداخل ناحية المحور، وبتغير الاتجاه بس."
  ],
  [
   "What doubles when v doubles?",
   "إيه اللي بيتضاعف لما السرعة تتضاعف؟",
   "The acceleration and the force become four times larger.",
   "العجلة والقوة بيبقوا أربع أضعاف."
  ],
  [
   "What happens when the radius doubles at fixed f?",
   "بيحصل إيه لو نصف القطر اتضاعف عند تردد ثابت؟",
   "Both v and a double, because each carries r once.",
   "السرعة والعجلة الاتنين بيتضاعفوا، لأن كل قانون فيهم فيه نصف القطر مرة."
  ],
  [
   "What happens when the period doubles?",
   "بيحصل إيه لو الزمن الدوري اتضاعف؟",
   "f halves, v halves, and a falls to a quarter.",
   "التردد والسرعة بيقلوا للنص، والعجلة للربع."
  ]
 ],
 "quiz": [
  {
   "q": "A rotor turns at 900 rpm. The period is",
   "qAr": "دوّار بيلف 900 لفة كل دقيقة. الزمن الدوري",
   "opts": [
    "66.7 ms",
    "0.90 s",
    "15 s",
    "9.0 ms"
   ],
   "optAr": [
    "66.7 مللي ثانية",
    "0.90 ثانية",
    "15 ثانية",
    "9.0 مللي ثانية"
   ],
   "a": 0,
   "ex": "f = 15 Hz, so T = 1/15 = 0.0667 s = 66.7 ms.",
   "exAr": "التردد 15 هرتز فالزمن 66.7 مللي ثانية."
  },
  {
   "q": "r = 0.080 m and f = 25 Hz. The path speed is",
   "qAr": "نصف القطر 0.080 والتردد 25 هرتز. سرعة المسار",
   "opts": [
    "2.0 m/s",
    "25.1 m/s",
    "12.6 m/s",
    "0.50 m/s"
   ],
   "optAr": [
    "2.0 متر لكل ثانية",
    "25.1 متر لكل ثانية",
    "12.6 متر لكل ثانية",
    "0.50 متر لكل ثانية"
   ],
   "a": 2,
   "ex": "v = 2 pi (0.080)(25) = 12.6 m/s.",
   "exAr": "السرعة = 2 ط × 0.080 × 25 = 12.6."
  },
  {
   "q": "At a fixed radius the frequency doubles. The acceleration becomes",
   "qAr": "عند نصف قطر ثابت التردد اتضاعف. العجلة تبقى",
   "opts": [
    "half as large",
    "unchanged",
    "twice as large",
    "four times larger"
   ],
   "optAr": [
    "النص",
    "زي ما هو",
    "ضعف",
    "أربع أضعاف"
   ],
   "a": 3,
   "ex": "a goes with f squared, and 2 squared is 4.",
   "exAr": "العجلة بتتناسب مع مربع التردد، ومربع 2 = 4."
  },
  {
   "q": "v = 6.0 m/s on a 0.30 m radius. The centripetal acceleration is",
   "qAr": "السرعة 6.0 على نصف قطر 0.30. العجلة المركزية",
   "opts": [
    "20 m/s²",
    "120 m/s²",
    "1.8 m/s²",
    "12 m/s²"
   ],
   "optAr": [
    "20 متر لكل ثانية تربيع",
    "120 متر لكل ثانية تربيع",
    "1.8 متر لكل ثانية تربيع",
    "12 متر لكل ثانية تربيع"
   ],
   "a": 1,
   "ex": "a = 36 ÷ 0.30 = 120 m/s².",
   "exAr": "العجلة = 36 ÷ 0.30 = 120."
  },
  {
   "q": "At fixed r and f the sample mass doubles. The inward force",
   "qAr": "عند ثبات نصف القطر والتردد الكتلة اتضاعفت. القوة الداخلية",
   "opts": [
    "doubles",
    "stays the same",
    "falls to a quarter",
    "becomes four times larger"
   ],
   "optAr": [
    "بتتضاعف",
    "زي ما هي",
    "بتنزل للربع",
    "بتبقى أربع أضعاف"
   ],
   "a": 0,
   "ex": "v and a are unchanged and F = m a, so F doubles.",
   "exAr": "السرعة والعجلة زي ما هما و F = ma فالقوة بتتضاعف."
  }
 ]
},
"chem-l1": {
 "titleAr": "الكربوهيدرات — المحاضرة الأولى",
 "detail": "General Chemistry Lecture 1: Carbohydrates — the fuel and the formula, monosaccharide rings, the isomer family, reactions and tests, and the three disaccharides, with the exam must-know list",
 "blocks": [
  {
   "t": "lead",
   "en": "Carbohydrates in five laps: the fuel and the formula, the rings of monosaccharides, the isomer family, the reactions and tests, then the three disaccharides. Every lap ends with the sentence the exam asks for.",
   "ar": "الكربوهيدرات في خمس لفات: الوقود والصيغة، وحلقات السكريات الأحادية، وعائلة المتماكبات، والتفاعلات والاختبارات، وبعدها السكريات الثنائية الثلاثة. كل لفة بتخلص بالجملة اللي بيسألها الامتحان."
  },
  {
   "t": "h",
   "en": "Lap 1: the fuel and the formula",
   "ar": "اللفة 1: الوقود والصيغة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Carbohydrate",
     "الكربوهيدرات",
     "Made of carbon, hydrogen and oxygen · general form Cn(H2O)n · the empirical formula is (CH2O)n",
     "من الكربون والهيدروجين والأكسجين · الصيغة العامة Cn(H2O)n · والصيغة الأولية (CH2O)n"
    ],
    [
     "Saccharide",
     "ساكاريد",
     "From the Latin for sugar, literally sweet sand · the word used for every sugar unit",
     "من اللاتينية بمعنى سكر أي رمل حلو · الكلمة المستخدمة لكل وحدة سكر"
    ],
    [
     "Where they come from",
     "من أين تأتي",
     "Plants build them by photosynthesis · respiration releases the energy back",
     "النباتات بتبنيها بالبناء الضوئي · والتنفس بيحرر الطاقة"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Photosynthesis: 6CO2 + 6H2O + energy gives C6H12O6 + 6O2",
     "البناء الضوئي: 6CO2 + 6H2O + طاقة تعطي C6H12O6 + 6O2"
    ],
    [
     "Count the atoms on both sides: C 6 = 6, H 12 = 12, O 18 = 18",
     "عد الذرات على الجانبين: كربون 6 = 6، هيدروجين 12 = 12، أكسجين 18 = 18"
    ],
    [
     "Respiration runs the equation backwards and releases the energy",
     "التنفس بيمشي المعادلة بالعكس ويحرر الطاقة"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Class",
    "Size"
   ],
   "headAr": [
    "القسم",
    "الحجم"
   ],
   "rows": [
    [
     "Simple: monosaccharides",
     "One sugar unit, e.g. glucose",
     "بسيطة: أحادية",
     "وحدة سكر واحدة مثل الجلوكوز"
    ],
    [
     "Complex: disaccharides",
     "Two sugar units, e.g. lactose and maltose",
     "معقدة: ثنائية",
     "وحدتين مثل اللاكتوز والمالتوز"
    ],
    [
     "Complex: oligosaccharides",
     "Up to 9 sugar units",
     "معقدة: قليلة التعدد",
     "حتى 9 وحدات"
    ],
    [
     "Complex: polysaccharides",
     "Up to 10,000 sugar units",
     "معقدة: متعددة",
     "حتى 10,000 وحدة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Lap 2: rings of monosaccharides",
   "ar": "اللفة 2: حلقات السكريات الأحادية"
  },
  {
   "t": "fig",
   "src": "cl1-rings.png",
   "cap": "Glucose closes into a six-membered pyranose ring; fructose into a five-membered furanose ring.",
   "capAr": "الجلوكوز بيقفل على حلقة سداسية بيرانوز، والفركتوز على حلقة خماسية فيورانوز."
  },
  {
   "t": "defs",
   "items": [
    [
     "Hemiacetal",
     "هيمي أسيتال",
     "An OH and an OR on the same carbon · made from an aldehyde plus an alcohol · unstable on its own",
     "هيدروكسيل وألكوكسي على نفس الكربون · من ألدهيد مع كحول · وغير ثابت لوحده"
    ],
    [
     "Hemiketal",
     "هيمي كيتال",
     "The same arrangement starting from a ketone instead of an aldehyde",
     "نفس الترتيب لكن من كيتون بدل الألدهيد"
    ],
    [
     "Cyclic hemiacetal",
     "هيمي أسيتال حلقي",
     "Forms readily when the OH and the carbonyl sit in the same molecule, as in 4-hydroxypentanal",
     "بيتكون بسهولة لما الهيدروكسيل والكربونيل في نفس الجزيء، زي 4-هيدروكسي بنتانال"
    ],
    [
     "Pyranose",
     "بيرانوز",
     "The six-membered Haworth ring, as in glucose",
     "الحلقة السداسية في تركيب هاورث، زي الجلوكوز"
    ],
    [
     "Furanose",
     "فيورانوز",
     "The five-membered Haworth ring, as in fructose",
     "الحلقة الخماسية في تركيب هاورث، زي الفركتوز"
    ],
    [
     "Anomeric carbon",
     "الكربون الأنوميري",
     "C1 in an aldose · the carbon that carries the two options alpha and beta",
     "الكربون الأول في الألدوز · الكربون اللي بيحمل الاختيارين ألفا وبيتا"
    ],
    [
     "Chair and boat",
     "الكرسي والقارب",
     "Two shapes of the same ring · the chair is the more stable one",
     "شكلين لنفس الحلقة · والكرسي هو الأكثر ثباتًا"
    ]
   ]
  },
  {
   "t": "fig",
   "src": "cl1-anomers.png",
   "cap": "Same ring, only the OH on C1 moves: down is alpha, up is beta.",
   "capAr": "نفس الحلقة، اللي بيتغير هو الهيدروكسيل على الكربون الأول: لتحت ألفا ولفوق بيتا."
  },
  {
   "t": "warn",
   "en": "Alpha and beta are not mirror images: they differ at one carbon only, the anomeric carbon, so they are anomers and not enantiomers.",
   "ar": "ألفا وبيتا مش صورتين مرآة: بيختلفوا في كربون واحد بس هو الأنوميري، فهم أنوميران ومش متناظرين مرآتيين."
  },
  {
   "t": "h",
   "en": "Lap 3: the isomer family",
   "ar": "اللفة 3: عائلة المتماكبات"
  },
  {
   "t": "steps",
   "items": [
    [
     "Structural isomers: aldose against ketose, the C=O at the end or inside",
     "متماكبات بنائية: ألدوز مقابل كيتوز، الكربونيل في الطرف أو في الداخل"
    ],
    [
     "Stereoisomers: D and L, the OH on the right or on the left",
     "متماكبات فراغية: دي وإل، الهيدروكسيل يمين أو يسار"
    ],
    [
     "Optical: d(+) turns light right, l(-) turns it left, dl is a racemic tie",
     "ضوئي: d(+) بيلف الضوء يمين، l(-) شمال، و dl مزيج راسيمي متعادل"
    ],
    [
     "Epimers: one carbon differs, galactose at C-4 and mannose at C-2",
     "متناظرات فوقية: كربون واحد مختلف، الجالاكتوز عند الرابع والمانوز عند الثاني"
    ],
    [
     "Anomers: they differ at the anomeric carbon, C-1",
     "أنوميرات: بيختلفوا عند الكربون الأنوميري الأول"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Aldose and ketose",
     "ألدوز وكيتوز",
     "Glucose carries the C=O at the end, fructose carries it inside · same formula, different arrangement",
     "الجلوكوز كربونيله في الطرف والفركتوز في الداخل · نفس الصيغة وترتيب مختلف"
    ],
    [
     "Polarimeter",
     "البولاريميتر",
     "Light passes through the sugar solution and its plane turns right or left",
     "الضوء بيعدي في محلول السكر فيلف مستواه يمين أو شمال"
    ],
    [
     "Epimer",
     "متناظر فوقي",
     "Two sugars that differ at exactly one carbon · galactose is the C-4 epimer of glucose, mannose the C-2 epimer",
     "سكرين بيختلفوا في كربون واحد بس · الجالاكتوز عند الرابع والمانوز عند الثاني"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Lap 4: reactions and tests",
   "ar": "اللفة 4: التفاعلات والاختبارات"
  },
  {
   "t": "cmp",
   "head": [
    "Test",
    "What happens"
   ],
   "headAr": [
    "الاختبار",
    "بيحصل إيه"
   ],
   "rows": [
    [
     "Molisch and Seliwanoff",
     "Strong acid removes 3 H2O and gives a furfural derivative, which colours with a phenolic compound",
     "موليش وسيليوانوف",
     "حمض قوي بينزع 3 ماء ويعطي مشتق فورفورال، وبيتلون مع مركب فينولي"
    ],
    [
     "Benedict and Fehling",
     "In alkali the sugar forms an enediol, Cu2+ is reduced and red Cu2O precipitates",
     "بنديكت وفهلنج",
     "في القلوي بيتكون إينديول، النحاس بيختزل وراسب أحمر"
    ],
    [
     "Osazone",
     "Phenylhydrazine gives yellow crystals, but only with reducing sugars",
     "الأوزازون",
     "فينيل هيدرازين بيدي بلورات صفراء، مع السكريات المختزلة بس"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Enediol switch",
     "مفتاح الإينديول",
     "In alkali glucose, fructose and mannose interconvert through an enediol · shifting hydrogen is tautomerization",
     "في القلوي الجلوكوز والفركتوز والمانوز بيتحولوا لبعض عبر إينديول · وانتقال الهيدروجين تحول توتومري"
    ],
    [
     "Oxidation products",
     "نواتج الأكسدة",
     "Aldonic acid with hydrobromous reagent (gluconic), saccharic or aldaric with HNO3 (glucosaccharic), uronic with enzymes (glucuronic)",
     "ألدونيك بالهيدروبروموس (جلوكونيك)، وساكاريك أو ألداريك بحمض النيتريك، ويورونيك بالإنزيمات (جلوكورونيك)"
    ],
    [
     "Sugar alcohols",
     "كحولات سكرية",
     "Sorbitol, mannitol, dulcitol and ribitol come from reduction",
     "السوربيتول والمانيتول والدولسيتول والريبيتول من الاختزال"
    ],
    [
     "Osazone crystals",
     "بلورات الأوزازون",
     "Glucosazone gives needles, maltosazone sunflower petals, lactosazone a cotton ball",
     "جلوكوزازون إبر، ومالتوزازون بتلات عباد الشمس، ولاكتوزازون كرة قطنية"
    ],
    [
     "Glycoside bond",
     "رابطة الجليكوسيد",
     "O- or N-glycosidic · alpha points down and beta points up",
     "أكسجينية أو نيتروجينية · ألفا لتحت وبيتا لفوق"
    ]
   ]
  },
  {
   "t": "text",
   "en": "Glucose, fructose and mannose give the same osazone because the lower four carbons are identical; sucrose gives none, because it has no free anomeric carbon.",
   "ar": "الجلوكوز والفركتوز والمانوز بيدّوا نفس الأوزازون لأن الأربع كربونات السفلية متطابقة، والسكروز مش بيدي حاجة لأنه مفيهوش كربون أنوميري حر."
  },
  {
   "t": "h",
   "en": "Lap 5: the three disaccharides",
   "ar": "اللفة 5: السكريات الثنائية الثلاثة"
  },
  {
   "t": "steps",
   "items": [
    [
     "Monosaccharide plus monosaccharide",
     "سكر أحادي مع سكر أحادي"
    ],
    [
     "Dehydration loses one H2O between two hydroxyls",
     "نزع الماء بين مجموعتي هيدروكسيل"
    ],
    [
     "A glycosidic bond forms, and hydrolysis breaks it back",
     "تتكون رابطة جليكوسيدية والتحلل المائي بيكسرها"
    ],
    [
     "The anomeric carbon carries the most reactive OH, C1 in an aldose",
     "الكربون الأنوميري فيه أنشط هيدروكسيل، وهو الأول في الألدوز"
    ]
   ]
  },
  {
   "t": "fig",
   "src": "cl1-bonds.png",
   "cap": "Four bonds side by side: maltose alpha(1-4), cellobiose beta(1-4), lactose beta(1-4), sucrose alpha,beta-1,2.",
   "capAr": "أربع روابط جنب بعض: مالتوز ألفا 1-4، وسيلوبيوز بيتا 1-4، ولاكتوز بيتا 1-4، وسكروز ألفا وبيتا 1-2."
  },
  {
   "t": "cmp",
   "head": [
    "Sugar",
    "What it is"
   ],
   "headAr": [
    "السكر",
    "إيه هو"
   ],
   "rows": [
    [
     "Maltose",
     "Malt sugar from starch breakdown · glucose + glucose · alpha(1-4) · reducing",
     "المالتوز",
     "سكر الشعير من تكسير النشا · جلوكوز + جلوكوز · ألفا 1-4 · مختزل"
    ],
    [
     "Lactose",
     "Milk sugar · glucose + galactose · beta(1-4) · reducing · hydrolysed by lactase",
     "اللاكتوز",
     "سكر الحليب · جلوكوز + جالاكتوز · بيتا 1-4 · مختزل · بيتحلل باللاكتيز"
    ],
    [
     "Sucrose",
     "Table sugar · glucose + fructose · alpha,beta-1,2 · non-reducing · hydrolysed by sucrase or invertase",
     "السكروز",
     "سكر المائدة · جلوكوز + فركتوز · ألفا وبيتا 1-2 · غير مختزل · بيتحلل بالسكراز أو الإنفرتيز"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Reducing sugar",
     "سكر مختزل",
     "Has a free anomeric carbon, so it opens, forms an enediol and gives the red Cu2O with Benedict's",
     "عنده كربون أنوميري حر، فبيفتح ويعطي إينديول وراسب أحمر مع بنديكت"
    ],
    [
     "Non-reducing sugar",
     "سكر غير مختزل",
     "Both anomeric carbons are tied in the glycosidic bond, as in sucrose, so nothing opens and no red appears",
     "الكربونين الأنوميريين مربوطين في الرابطة الجليكوسيدية زي السكروز، فمفيش فتح ومفيش أحمر"
    ],
    [
     "Sugar cane and beet",
     "قصب السكر والبنجر",
     "Table sugar comes from cane at about 20% by mass, or from beets at about 15%",
     "سكر المائدة من القصب حوالي 20% بالكتلة أو من البنجر حوالي 15%"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Exam must-know",
   "ar": "الأهم للامتحان"
  },
  {
   "t": "steps",
   "items": [
    [
     "Empirical formula (CH2O)n, made by photosynthesis",
     "الصيغة الأولية (CH2O)n، وبتتكون بالبناء الضوئي"
    ],
    [
     "Aldehyde + alcohol gives hemiacetal; ketone + alcohol gives hemiketal",
     "ألدهيد + كحول = هيمي أسيتال، وكيتون + كحول = هيمي كيتال"
    ],
    [
     "The anomeric carbon is C1 in an aldose, and alpha and beta are anomers",
     "الكربون الأنوميري هو الأول في الألدوز، وألفا وبيتا أنوميران"
    ],
    [
     "Epimers of glucose: galactose at C-4, mannose at C-2",
     "متناظرات الجلوكوز: الجالاكتوز عند الرابع والمانوز عند الثاني"
    ],
    [
     "Maltose glucose+glucose alpha(1-4) reducing · lactose glucose+galactose beta(1-4) reducing · sucrose glucose+fructose alpha,beta-1,2 non-reducing",
     "مالتوز ولاكتوز مختزلين، والسكروز غير مختزل"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "One line in the source deck is titled Aldonic but shows glucuronic acid; treat uronic acid as the enzyme-made product used in detoxification, and check that title with the doctor before the exam.",
   "ar": "في الديك سطر عنوانه ألدونيك لكن الرسم بيوضح الجلوكورونيك؛ اعتبر اليورونيك هو الناتج الإنزيمي المستخدم في إزالة السموم، وراجع العنوان ده مع الدكتور قبل الامتحان."
  }
 ],
 "mistakes": [
  [
   "Sucrose is a reducing sugar",
   "It is non-reducing: both anomeric carbons are tied in the glycosidic bond.",
   "السكروز غير مختزل لأن الكربونين الأنوميريين مربوطين."
  ],
  [
   "Alpha and beta are enantiomers",
   "They differ at C1 only, so they are anomers.",
   "بيختلفوا عند الأول بس، فهم أنوميران."
  ],
  [
   "Galactose differs from glucose at C-2",
   "Galactose is the C-4 epimer; mannose is the C-2 epimer.",
   "الجالاكتوز عند الرابع والمانوز عند الثاني."
  ],
  [
   "Sucrose gives an osazone",
   "Only reducing sugars form osazones.",
   "السكريات المختزلة بس بتكوّن أوزازون."
  ],
  [
   "Mixing up pyranose and furanose",
   "Pyranose is the six-membered ring of glucose, furanose the five-membered ring of fructose.",
   "بيرانوز حلقة الجلوكوز السداسية وفيورانوز حلقة الفركتوز الخماسية."
  ],
  [
   "Reading alpha and beta as D and L",
   "Alpha and beta are about the OH direction on C1; D and L are about the whole molecule's mirror form.",
   "ألفا وبيتا عن اتجاه الهيدروكسيل على الأول، ودي وإل عن صورة المرآة للجزيء كله."
  ]
 ],
 "flash": [
  [
   "What is the empirical formula of carbohydrates?",
   "إيه الصيغة الأولية للكربوهيدرات؟",
   "(CH2O)n, and the general form is Cn(H2O)n.",
   "‎(CH2O)n والصيغة العامة Cn(H2O)n."
  ],
  [
   "What makes a cyclic hemiacetal form so easily?",
   "إيه اللي بيخلي الهيمي أسيتال الحلقي يتكون بسهولة؟",
   "The OH and the carbonyl are in the same molecule, so they react with each other.",
   "الهيدروكسيل والكربونيل في نفس الجزيء فبيتفاعلوا مع بعض."
  ],
  [
   "Which carbon is anomeric in glucose?",
   "أنهي كربون هو الأنوميري في الجلوكوز؟",
   "C1, the one that came from the carbonyl carbon.",
   "الأول، اللي كان كربون الكربونيل."
  ],
  [
   "Why does sucrose not reduce Benedict's?",
   "ليه السكروز مش بيختزل بنديكت؟",
   "Both anomeric carbons are used in the glycosidic bond, so no free ring can open.",
   "الكربونين الأنوميريين مستخدمين في الرابطة فمفيش حلقة حرة تفتح."
  ],
  [
   "Which sugars give the same osazone?",
   "أنهي سكريات بتدي نفس الأوزازون؟",
   "Glucose, fructose and mannose, because their lower four carbons match.",
   "الجلوكوز والفركتوز والمانوز لأن الأربع كربونات السفلية متطابقة."
  ],
  [
   "What does alpha(1-4) tell you?",
   "الرمز ألفا 1-4 بيقولك إيه؟",
   "The anomeric configuration and the two carbons joined by the bond.",
   "الشكل الأنوميري والكربونين المرتبطين بالرابطة."
  ]
 ],
 "quiz": [
  {
   "q": "The empirical formula used for carbohydrates is",
   "qAr": "الصيغة الأولية المستخدمة للكربوهيدرات",
   "opts": [
    "(CH2O)n",
    "(C2H4O)n",
    "C6H12O6",
    "CnH2n"
   ],
   "optAr": [
    "‎(CH2O)n",
    "(C2H4O)n",
    "C6H12O6",
    "CnH2n"
   ],
   "a": 0,
   "ex": "The general ratio of C, H and O is (CH2O)n.",
   "exAr": "النسبة العامة للكربون والهيدروجين والأكسجين (CH2O)n."
  },
  {
   "q": "Carbohydrates form in plants mainly by",
   "qAr": "الكربوهيدرات بتتكون في النباتات أساسًا بـ",
   "opts": [
    "condensation of two sugars",
    "respiration",
    "photosynthesis",
    "hydrolysis"
   ],
   "optAr": [
    "تكثف سكرين",
    "التنفس",
    "البناء الضوئي",
    "التحلل المائي"
   ],
   "a": 2,
   "ex": "Photosynthesis uses CO2, water and energy.",
   "exAr": "البناء الضوئي بيستخدم ثاني أكسيد الكربون والماء والطاقة."
  },
  {
   "q": "A hemiacetal has",
   "qAr": "الهيمي أسيتال فيه",
   "opts": [
    "a glycosidic bond",
    "an OH and an OR on the same carbon",
    "a carboxyl and an amino group",
    "two OH on adjacent carbons"
   ],
   "optAr": [
    "رابطة جليكوسيدية",
    "هيدروكسيل وألكوكسي على نفس الكربون",
    "كربوكسيل وأمين",
    "هيدروكسيلان على كربونين متجاورين"
   ],
   "a": 1,
   "ex": "Aldehyde plus alcohol puts OH and OR on one carbon.",
   "exAr": "ألدهيد مع كحول بيحط هيدروكسيل وألكوكسي على كربون واحد."
  },
  {
   "q": "Alpha and beta forms of a cyclic sugar are",
   "qAr": "الشكلان ألفا وبيتا للسكر الحلقي هما",
   "opts": [
    "enantiomers",
    "structural isomers",
    "anomers differing at C1",
    "functional-group isomers"
   ],
   "optAr": [
    "متناظران مرآتيان",
    "متماكبان بنائيان",
    "أنوميران يختلفان عند الأول",
    "متماكبان وظيفيان"
   ],
   "a": 2,
   "ex": "They differ at the anomeric carbon only.",
   "exAr": "بيختلفوا عند الكربون الأنوميري بس."
  },
  {
   "q": "Maltose is built from",
   "qAr": "المالتوز بيتبني من",
   "opts": [
    "fructose + galactose",
    "glucose + fructose",
    "glucose + glucose",
    "glucose + galactose"
   ],
   "optAr": [
    "فركتوز + جالاكتوز",
    "جلوكوز + فركتوز",
    "جلوكوز + جلوكوز",
    "جلوكوز + جالاكتوز"
   ],
   "a": 2,
   "ex": "Two glucose rings joined alpha(1-4).",
   "exAr": "حلقتين جلوكوز برابطة ألفا 1-4."
  },
  {
   "q": "Sucrose is non-reducing because",
   "qAr": "السكروز غير مختزل لأن",
   "opts": [
    "it contains no oxygen",
    "both anomeric carbons are tied in the bond",
    "it has no hydroxyl groups",
    "it cannot be hydrolysed"
   ],
   "optAr": [
    "مفيهوش أكسجين",
    "الكربونين الأنوميريين مربوطين في الرابطة",
    "مفيهوش هيدروكسيل",
    "مش بيتحلل"
   ],
   "a": 1,
   "ex": "With no free anomeric carbon the ring cannot open.",
   "exAr": "من غير كربون أنوميري حر الحلقة مش بتفتح."
  }
 ]
},
"chem-l2": {
 "titleAr": "الألكانات — المحاضرة الثانية",
 "detail": "General Chemistry Lecture 2: Alkanes — hydrocarbons and carbon classes, the IUPAC name factory, the eight naming rules, alkyl groups, and the three preparations, with the exam must-know list",
 "blocks": [
  {
   "t": "lead",
   "en": "Chain Works: alkanes from the factory floor. Foundations and carbon classes, then the IUPAC name factory, the eight naming rules on the assembly line, the alkyl parts shop, and the three ways to build an alkane.",
   "ar": "مصنع السلاسل: الألكانات من أرض المصنع. الأساسيات وأنواع الكربون، وبعدها مصنع أسماء أيوباك، والقواعد الثمانية على خط التجميع، ومتجر مجموعات الألكيل، والطرق الثلاثة لبناء ألكان."
  },
  {
   "t": "h",
   "en": "Foundations: hydrocarbons and carbon classes",
   "ar": "الأساسيات: الهيدروكربونات وأنواع الكربون"
  },
  {
   "t": "defs",
   "items": [
    [
     "Hydrocarbon",
     "هيدروكربون",
     "A compound of carbon and hydrogen only",
     "مركب من الكربون والهيدروجين بس"
    ],
    [
     "Alkane",
     "ألكان",
     "A saturated hydrocarbon: every C—C bond is single · formula CnH2n+2 · each extra carbon adds CH2",
     "هيدروكربون مشبع كل روابط الكربون أحادية · صيغته CnH2n+2 · وكل كربون إضافي بيضيف CH2"
    ],
    [
     "Primary carbon 1°",
     "كربون أولي",
     "Touches exactly one other carbon · its hydrogens are 1° hydrogens",
     "بيلمس كربون واحد بس · وهيدروجيناته أولية"
    ],
    [
     "Secondary carbon 2°",
     "كربون ثانوي",
     "Touches two carbons",
     "بيلمس كربونين"
    ],
    [
     "Tertiary carbon 3°",
     "كربون ثالثي",
     "Touches three carbons · its one hydrogen is a 3° hydrogen",
     "بيلمس تلات كربونات · وهيدروجينه الوحيد ثالثي"
    ],
    [
     "Alkyl group",
     "مجموعة ألكيل",
     "An alkane minus one hydrogen · formula CnH2n+1 · R stands for any alkyl group",
     "ألكان ناقص هيدروجين · صيغتها CnH2n+1 · والرمز R لأي مجموعة ألكيل"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Count the carbons each carbon touches, never the hydrogens",
     "عد الكربونات اللي كل كربون بيلمسها، مش الهيدروجينات"
    ],
    [
     "One carbon attached: 1°, two: 2°, three: 3°",
     "كربون واحد متصل: أولي، واتنين: ثانوي، وتلاتة: ثالثي"
    ],
    [
     "The hydrogens take the class of the carbon they sit on",
     "الهيدروجينات بتاخد نوع الكربون اللي هي عليه"
    ],
    [
     "Alkyl name: drop -ane from the alkane and add -yl",
     "اسم الألكيل: احذف ane من الألكان وأضف yl"
    ],
    [
     "C2H6 is ethane, so C2H5 is ethyl",
     "C2H6 إيثان فـ C2H5 إيثيل"
    ]
   ]
  },
  {
   "t": "h",
   "en": "The name factory: IUPAC",
   "ar": "مصنع الأسماء: أيوباك"
  },
  {
   "t": "defs",
   "items": [
    [
     "Common name",
     "اسم شائع",
     "The older, unsystematic name · the n- prefix belongs here only",
     "الاسم القديم غير المنتظم · وبادئة n تخصه هو بس"
    ],
    [
     "IUPAC name",
     "اسم أيوباك",
     "The systematic name from the International Union of Pure and Applied Chemistry · n-butane is common, butane is IUPAC",
     "الاسم المنتظم من المنظمة الدولية للكيمياء البحتة والتطبيقية · n-butane شائع و butane أيوباك"
    ],
    [
     "Root and suffix",
     "الجذر والنهاية",
     "A Greek or Latin root for the carbon count plus -ane: hex + ane gives hexane",
     "جذر يوناني أو لاتيني لعدد الكربونات مع ane: هكس + ane = هكسان"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Carbons",
    "Name"
   ],
   "headAr": [
    "عدد الكربونات",
    "الاسم"
   ],
   "rows": [
    [
     "5",
     "pentane · CH3(CH2)3CH3",
     "5",
     "بنتان"
    ],
    [
     "6",
     "hexane · CH3(CH2)4CH3",
     "6",
     "هكسان"
    ],
    [
     "7",
     "heptane · CH3(CH2)5CH3",
     "7",
     "هبتان"
    ],
    [
     "8",
     "octane · CH3(CH2)6CH3",
     "8",
     "أوكتان"
    ],
    [
     "9",
     "nonane · CH3(CH2)7CH3",
     "9",
     "نونان"
    ],
    [
     "10",
     "decane · CH3(CH2)8CH3",
     "10",
     "ديكان"
    ]
   ]
  },
  {
   "t": "fig",
   "src": "cl2-naming.png",
   "cap": "Worked example: a methyl on carbon 3 of a six-carbon chain gives 3-methylhexane.",
   "capAr": "مثال محلول: ميثيل على الكربون الثالث لسلسلة ستة كربونات يعطي 3-ميثيل هكسان."
  },
  {
   "t": "text",
   "en": "C6H14 has more than one skeleton: the same formula can be a straight hexane chain or a branched one, and each skeleton gets its own IUPAC name.",
   "ar": "C6H14 ليه أكتر من هيكل: نفس الصيغة ممكن تكون سلسلة هكسان مستقيمة أو متفرعة، وكل هيكل له اسم أيوباك خاص."
  },
  {
   "t": "h",
   "en": "The assembly line: the eight rules",
   "ar": "خط التجميع: القواعد الثمانية"
  },
  {
   "t": "steps",
   "items": [
    [
     "1 — Find the longest continuous chain: it is the parent, and it may bend",
     "1 — أطول سلسلة متصلة هي الأصل، وممكن تكون منحنية"
    ],
    [
     "2 — Number from the end nearer the substituent",
     "2 — رقّم من الطرف الأقرب للمتفرع"
    ],
    [
     "3 — Give every substituent its number, then the parent name last",
     "3 — كل متفرع بياخد رقمه، واسم الأصل في الآخر"
    ],
    [
     "4 — List substituents alphabetically, whatever their position in the molecule",
     "4 — رتب المتفرعات أبجديًا مهما كان موقعها"
    ],
    [
     "5 — Identical groups take di-, tri-, tetra-, and these prefixes are ignored in alphabetizing",
     "5 — المتكرر بياخد ثنائي وثلاثي ورباعي، والبادئات دي بتتجاهل في الترتيب الأبجدي"
    ],
    [
     "6 — Two substituents on one carbon: repeat the number twice",
     "6 — متفرعين على كربون واحد: كرر الرقم مرتين"
    ],
    [
     "7 — Equal-length chains: take the one with more substituents",
     "7 — سلاسل متساوية الطول: خد الأكتر متفرعات"
    ],
    [
     "8 — Branching at equal distance from both ends: take the lower number at the first difference",
     "8 — تعادل المسافة من الطرفين: خد الرقم الأقل عند أول اختلاف"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Substituent names",
     "أسماء المتفرعات",
     "Cl is chloro, Br bromo, I iodo, NO2 nitro, CN cyano, NH2 amino",
     "الكلور كلورو، والبروم برومو، واليود يودو، وNO2 نيترو، وCN سيانو، وNH2 أمينو"
    ],
    [
     "Alphabetical order",
     "الترتيب الأبجدي",
     "Amino, bromo, chloro, cyano, iodo, nitro",
     "أمينو ثم برومو ثم كلورو ثم سيانو ثم يودو ثم نيترو"
    ],
    [
     "Halo plus alkyl",
     "هالوجين مع ألكيل",
     "Number from the end nearer the first substituent, then alphabetize everything",
     "رقّم من الطرف الأقرب لأول متفرع، وبعدها رتب الكل أبجديًا"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "The classic trap: dimethyl is alphabetized under m, not under d, because di- is a multiplying prefix and never counts in the alphabet.",
   "ar": "الفخ الكلاسيكي: ثنائي الميثيل بيت رتب على حرف الميم مش على الدال، لأن di بادئة تكرار ومش بتتحسب في الأبجدية."
  },
  {
   "t": "h",
   "en": "The parts shop: propyl and butyl",
   "ar": "متجر القطع: بروبيل وبيوتيل"
  },
  {
   "t": "defs",
   "items": [
    [
     "Propyl",
     "بروبيل",
     "Propane minus a terminal hydrogen · a straight three-carbon piece",
     "البروبان ناقص هيدروجين طرفي · قطعة مستقيمة من تلات كربونات"
    ],
    [
     "Isopropyl",
     "أيزوبروبيل",
     "Propane minus the central hydrogen · attached at the middle carbon · also called 1-methylethyl",
     "البروبان ناقص الهيدروجين المركزي · الاتصال بالكربون الأوسط · ويسمى ميثيل إيثيل"
    ]
   ]
  },
  {
   "t": "fig",
   "src": "cl2-butyl.png",
   "cap": "Four butyl groups: butyl and sec-butyl from n-butane, isobutyl and tert-butyl from isobutane.",
   "capAr": "أربع مجموعات بيوتيل: البيوتيل والثانوي من البيوتان العادي، والأيزو والثالثي من الأيزوبيوتان."
  },
  {
   "t": "cmp",
   "head": [
    "Group",
    "Structure"
   ],
   "headAr": [
    "المجموعة",
    "التركيب"
   ],
   "rows": [
    [
     "butyl",
     "CH3CH2CH2CH2–",
     "بيوتيل",
     "من البيوتان العادي"
    ],
    [
     "sec-butyl",
     "CH3CH(–)CH2CH3, also 1-methylpropyl",
     "بيوتيل ثانوي",
     "الاتصال عند الكربون الثاني، ويسمى ميثيل بروبيل"
    ],
    [
     "isobutyl",
     "(CH3)2CHCH2–, also 2-methylpropyl",
     "أيزوبيوتيل",
     "من الأيزوبيوتان، ويسمى ميثيل بروبيل"
    ],
    [
     "tert-butyl",
     "(CH3)3C–, also 1,1-dimethylethyl",
     "بيوتيل ثالثي",
     "من الأيزوبيوتان، ويسمى ثنائي ميثيل إيثيل"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Build an alkane: three preparations",
   "ar": "بناء ألكان: ثلاث طرق تحضير"
  },
  {
   "t": "steps",
   "items": [
    [
     "Hydrogenation over Pt: propene + H2 gives propane, and propyne + 2H2 also gives propane",
     "هدرجة على البلاتين: بروبين + هيدروجين يعطي بروبان، وبروباين + 2 هيدروجين كذلك"
    ],
    [
     "Grignard then hydrolysis: CH3CH2Br + Mg in dry ether gives CH3CH2MgBr, and H3O+ releases ethane",
     "جرينيار ثم تحلل: بروميد الإيثيل + مغنيسيوم في إيثر جاف يعطي الكاشف، و H3O+ بيحرر الإيثان"
    ],
    [
     "Cuprate coupling: (CH3CH2)2CuLi + CH3Br gives propane, so the pieces join into a longer alkane",
     "اقتران الكوبرات: كوبرات الإيثيل + بروميد الميثيل يعطي بروبان، فالقطع بتتحد في ألكان أطول"
    ],
    [
     "Keep each reagent with its own method",
     "احفظ كل كاشف مع طريقته"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Exam must-know",
   "ar": "الأهم للامتحان"
  },
  {
   "t": "defs",
   "items": [
    [
     "Alkanes are saturated",
     "الألكانات مشبعة",
     "All C—C bonds are single, formula CnH2n+2",
     "كل روابط الكربون أحادية، والصيغة CnH2n+2"
    ],
    [
     "Carbon classes",
     "أنواع الكربون",
     "1°, 2° or 3° by how many carbons they touch, and hydrogens follow the carbon",
     "أولي أو ثانوي أو ثالثي بعدد الكربونات الملموسة، والهيدروجينات بتتبع الكربون"
    ],
    [
     "Parent chain",
     "السلسلة الأصلية",
     "The longest continuous chain, even when it bends",
     "أطول سلسلة متصلة حتى لو انحنت"
    ],
    [
     "Numbering",
     "الترقيم",
     "From the end nearer the substituent, or the lower number at the first difference",
     "من الطرف الأقرب للمتفرع، أو الرقم الأقل عند أول اختلاف"
    ],
    [
     "Multiplying prefixes",
     "بادئات التكرار",
     "di-, tri-, tetra- count the groups but never count alphabetically",
     "دي وتري وتترا بتعد المجموعات ومش بتتحسب أبجديًا"
    ],
    [
     "Propane and butane groups",
     "مجموعات البروبان والبيوتان",
     "Propane gives propyl and isopropyl; butane skeletons give four butyls",
     "البروبان بيدي بروبيل وأيزوبروبيل، وهياكل البيوتان بتدي أربع بيوتيل"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Thinking the parent chain must be straight",
   "The longest continuous chain can bend through a branch.",
   "أطول سلسلة متصلة ممكن تنحني خلال المتفرع."
  ],
  [
   "Always numbering from the left",
   "Number from the end nearer the substituent.",
   "رقّم من الطرف الأقرب للمتفرع."
  ],
  [
   "Counting di- in the alphabet",
   "Multiplying prefixes are ignored: dimethyl files under m.",
   "بادئات التكرار بتتجاهل: ثنائي الميثيل على الميم."
  ],
  [
   "Giving propane only one alkyl group",
   "Two: propyl from a terminal H and isopropyl from the central H.",
   "اتنين: بروبيل من طرفي وأيزوبروبيل من المركزي."
  ],
  [
   "Counting hydrogens to class a carbon",
   "Count carbon-carbon links only, then give the hydrogens that carbon's class.",
   "عد روابط الكربون بالكربون بس، وبعدها الهيدروجينات تاخد نوع الكربون."
  ],
  [
   "Mixing the three preparations",
   "Hydrogenation over Pt, Grignard then hydrolysis, cuprate coupling: keep each reagent with its method.",
   "الهدرجة والجرينيار والكوبرات: احفظ كل كاشف مع طريقته."
  ]
 ],
 "flash": [
  [
   "What is the formula of an alkane?",
   "إيه صيغة الألكان؟",
   "CnH2n+2, and every extra carbon adds CH2.",
   "‎CnH2n+2 وكل كربون إضافي بيضيف CH2."
  ],
  [
   "How do you class a carbon?",
   "إزاي تحدد نوع الكربون؟",
   "Count the carbons it touches: one is 1°, two 2°, three 3°.",
   "عد الكربونات اللي بيلمسها: واحد أولي، واتنين ثانوي، وتلاتة ثالثي."
  ],
  [
   "How is an alkyl group named?",
   "إزاي تسمي مجموعة ألكيل؟",
   "Drop -ane and add -yl: ethane gives ethyl.",
   "احذف ane وأضف yl: إيثان يعطي إيثيل."
  ],
  [
   "What decides the parent name?",
   "إيه اللي بيحدد اسم الأصل؟",
   "The longest continuous carbon chain, even if it bends.",
   "أطول سلسلة كربونية متصلة حتى لو انحنت."
  ],
  [
   "What does rule 7 add?",
   "القاعدة 7 بتضيف إيه؟",
   "Two chains of equal length: take the one with more substituents.",
   "سلسلتين متساويتين: خد الأكتر متفرعات."
  ],
  [
   "Which groups come from butane?",
   "أنهي مجموعات من البيوتان؟",
   "Four butyls: butyl and sec-butyl from n-butane, isobutyl and tert-butyl from isobutane.",
   "أربع بيوتيل: البيوتيل والثانوي من العادي، والأيزو والثالثي من الأيزوبيوتان."
  ]
 ],
 "quiz": [
  {
   "q": "The general formula of an alkane is",
   "qAr": "الصيغة العامة للألكان",
   "opts": [
    "CnH2n",
    "CnH2n-2",
    "CnHn",
    "CnH2n+2"
   ],
   "optAr": [
    "CnH2n",
    "CnH2n-2",
    "CnHn",
    "‎CnH2n+2"
   ],
   "a": 3,
   "ex": "Every C—C bond is single, so the chain carries the maximum hydrogens.",
   "exAr": "كل الروابط أحادية فالسلسلة شايلة أقصى هيدروجين."
  },
  {
   "q": "A carbon bonded to three other carbons is",
   "qAr": "كربون متصل بتلات كربونات يكون",
   "opts": [
    "quaternary",
    "primary",
    "tertiary",
    "secondary"
   ],
   "optAr": [
    "رباعي",
    "أولي",
    "ثالثي",
    "ثانوي"
   ],
   "a": 2,
   "ex": "Class by the number of carbon-carbon links.",
   "exAr": "النوع بعدد روابط الكربون بالكربون."
  },
  {
   "q": "The IUPAC name of CH3CH2CH2CH2CH3 is",
   "qAr": "اسم أيوباك لـ CH3CH2CH2CH2CH3",
   "opts": [
    "pentane",
    "hexane",
    "heptane",
    "butane"
   ],
   "optAr": [
    "بنتان",
    "هكسان",
    "هبتان",
    "بيوتان"
   ],
   "a": 0,
   "ex": "Five carbons take the root pent- and the suffix -ane.",
   "exAr": "خمس كربونات بتاخد الجذر بنت والنهاية ane."
  },
  {
   "q": "In 3,4-dimethylhexane the parent chain has",
   "qAr": "في 3,4-ثنائي ميثيل هكسان السلسلة الأصلية فيها",
   "opts": [
    "5 carbons",
    "8 carbons",
    "6 carbons",
    "4 carbons"
   ],
   "optAr": [
    "5 كربونات",
    "8 كربونات",
    "6 كربونات",
    "4 كربونات"
   ],
   "a": 2,
   "ex": "The parent is hexane: six carbons, with two methyls on 3 and 4.",
   "exAr": "الأصل هكسان: ستة كربونات وعليها ميثيلان في 3 و4."
  },
  {
   "q": "Removing the central hydrogen of propane gives",
   "qAr": "فقد الهيدروجين المركزي في البروبان بيدي",
   "opts": [
    "ethyl",
    "propyl",
    "butyl",
    "isopropyl"
   ],
   "optAr": [
    "إيثيل",
    "بروبيل",
    "بيوتيل",
    "أيزوبروبيل"
   ],
   "a": 3,
   "ex": "The attachment moves to the middle carbon, so it is isopropyl.",
   "exAr": "الاتصال بيروح للكربون الأوسط فيبقى أيزوبروبيل."
  },
  {
   "q": "Hydrogenation of propene over Pt gives",
   "qAr": "هدرجة البروبين على البلاتين بتدي",
   "opts": [
    "propane",
    "butane",
    "propene",
    "propyl bromide"
   ],
   "optAr": [
    "بروبان",
    "بيوتان",
    "بروبين",
    "بروميد البروبيل"
   ],
   "a": 0,
   "ex": "Adding H2 across the double bond saturates it into propane.",
   "exAr": "إضافة الهيدروجين على الرابطة المزدوجة بتشبعها لبروبان."
  }
 ]
},
"chem-l3": {
 "titleAr": "المحاليل والتركيز — المحاضرة الثالثة",
 "detail": "General Chemistry Lecture 3: Solutions and concentration — what a solution is, polarity and electrolytes, solubility and its factors, the nine concentration units with worked drills, and the look-alikes, with a formula bank",
 "blocks": [
  {
   "t": "lead",
   "en": "Oasis Trek in five legs: what a solution is, the polarity match test, the fill line of solubility, the ration scale of concentration units, and the mirage alerts that catch the look-alikes. Concentration is the biggest leg, and the one the exam leans on.",
   "ar": "رحلة الواحة في خمس مراحل: إيه هو المحلول، واختبار التوافق القطبي، وخط امتلاء الذوبانية، ومقياس حصص وحدات التركيز، وإنذارات السراب اللي بتكشف المتشابهات. التركيز أكبر مرحلة وهو اللي الامتحان بيعتمد عليه."
  },
  {
   "t": "h",
   "en": "Leg 1: the vanishing",
   "ar": "المرحلة 1: الاختفاء"
  },
  {
   "t": "defs",
   "items": [
    [
     "Solution",
     "المحلول",
     "A homogeneous mixture of solute and solvent · one phase, no layers, nothing settles, and no filter splits it",
     "مخلوط متجانس من مذاب ومذيب · طور واحد، بلا طبقات ولا ترسيب، والفلتر مش بيفصله"
    ],
    [
     "Solute",
     "المذاب",
     "The substance that dissolves away · always the smaller amount",
     "المادة اللي بتذوب · دايما الكمية الأقل"
    ],
    [
     "Solvent",
     "المذيب",
     "The substance doing the dissolving · always the larger amount",
     "المادة اللي بتعمل الإذابة · دايما الكمية الأكبر"
    ],
    [
     "Aqueous solution",
     "محلول مائي",
     "A solution whose solvent is water · written (aq) in equations",
     "محلول مذيبه الماء · بيتكتب (aq) في المعادلات"
    ],
    [
     "Homogeneous",
     "متجانس",
     "The same composition in every sample, which is the word the examiner wants",
     "نفس التركيب في أي عينة، وهي الكلمة اللي الممتحن عايزها"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Water molecules pull particles off the crystal and carry them everywhere",
     "جزيئات الماء بتشد دقائق البلورة وتوزعها في كل مكان"
    ],
    [
     "The spread continues until no corner holds more than another",
     "الانتشار بيكمل لحد ما مفيش حتة فيها أكتر من غيرها"
    ],
    [
     "That even, invisible spread is dissolving",
     "الانتشار المتساوي غير المرئي هو الذوبان"
    ],
    [
     "Name the two roles and the definition is yours",
     "سمّي الدورين والتعريف يبقى معاك"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Type",
    "Example"
   ],
   "headAr": [
    "النوع",
    "مثال"
   ],
   "rows": [
    [
     "Gas in gas",
     "Air",
     "غاز في غاز",
     "الهواء"
    ],
    [
     "Gas in liquid",
     "Soda water, CO2 in water",
     "غاز في سائل",
     "الصودا"
    ],
    [
     "Liquid in liquid",
     "Vinegar",
     "سائل في سائل",
     "الخل"
    ],
    [
     "Solid in liquid",
     "Seawater",
     "صلب في سائل",
     "ماء البحر"
    ],
    [
     "Solid in solid",
     "Brass, dental amalgam",
     "صلب في صلب",
     "النحاس الأصفر والملغم"
    ],
    [
     "Solid in gas",
     "Smoke particles in air",
     "صلب في غاز",
     "دقائق الدخان"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "A solution is not always a liquid: air and brass are solutions too, because the rule is the even mix, not the liquid state.",
   "ar": "المحلول مش دايمًا سائل: الهواء والنحاس محاليل برضه، لأن القاعدة هي التجانس مش السيولة."
  },
  {
   "t": "h",
   "en": "Leg 2: the match test",
   "ar": "المرحلة 2: اختبار التوافق"
  },
  {
   "t": "defs",
   "items": [
    [
     "Like dissolves like",
     "المثل يذيب المثل",
     "Polar and ionic solutes dissolve in polar solvents · nonpolar solutes dissolve in nonpolar solvents",
     "المذاب القطبي والأيوني بيذوب في مذيب قطبي · وغير القطبي في مذيب غير قطبي"
    ],
    [
     "Polar solvent",
     "مذيب قطبي",
     "Water · its molecules carry partial charges that pull ions off the crystal",
     "الماء · جزيئاته عليها شحنات جزئية بتشد الأيونات من البلورة"
    ],
    [
     "Nonpolar solvent",
     "مذيب غير قطبي",
     "Kerosene and oils · no charges, so nothing pulls an ion free, and salt never dissolves",
     "الكيروسين والزيوت · مفيش شحنات فمفيش حاجة تحرر أيون، والملح مش بيذوب"
    ],
    [
     "Electrolyte",
     "إلكتروليت",
     "A solute whose solution holds ions and conducts electricity · the brighter the bulb, the more ions",
     "مذاب محلوله فيه أيونات فيوصل الكهرباء · ولمبة أقوى معناها أيونات أكتر"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Class",
    "Behaviour"
   ],
   "headAr": [
    "الصنف",
    "السلوك"
   ],
   "rows": [
    [
     "Strong electrolyte",
     "Complete dissociation, ions only, conducts very well · NaCl, KBr, MgCl2, NaNO3, KOH, HCl, HBr, HI, HNO3, HClO4, H2SO4",
     "إلكتروليت قوي",
     "تفكك كامل، أيونات بس، توصيل قوي"
    ],
    [
     "Weak electrolyte",
     "Partial dissociation, mostly molecules, conducts poorly · HF, H2O, NH3, acetic acid",
     "إلكتروليت ضعيف",
     "تفكك جزئي، أغلبه جزيئات، توصيل ضعيف"
    ],
    [
     "Nonelectrolyte",
     "No ions, molecules only, no conduction · CH3OH, C2H5OH, C12H22O11, CH4N2O",
     "غير إلكتروليتي",
     "مفيش أيونات، جزيئات بس، مبيوصلش"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Leg 3: the fill line",
   "ar": "المرحلة 3: خط الامتلاء"
  },
  {
   "t": "steps",
   "items": [
    [
     "Take exactly 100 g of water at 20 °C",
     "خد بالظبط 100 جرام ماء عند 20 درجة"
    ],
    [
     "Add NaCl slowly while stirring",
     "ضيف الملح بالراحة مع التقليب"
    ],
    [
     "At 36 g everything still dissolves, so the water holds it all",
     "عند 36 جرام كل حاجة لسه بتذوب، فالماء شايلها كلها"
    ],
    [
     "The 37th gram sinks and stays: the water is full",
     "الجرام الـ37 بيرسب ويفضل: الماء امتلت"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Solubility of NaCl",
     "ذوبانية الملح",
     "36 g per 100 g of water at 20 °C · memorize this number",
     "36 جرام لكل 100 جرام ماء عند 20 درجة · احفظ الرقم ده"
    ],
    [
     "The three locks",
     "التلات أقفال",
     "An amount of solute · in 100 g of solvent, never solution · at a given temperature",
     "كمية مذاب · في 100 جرام مذيب مش محلول · عند درجة حرارة معينة"
    ],
    [
     "Unsaturated",
     "غير مشبع",
     "Below the mark, so there is room for more solute",
     "تحت العلامة ففيه مكان لمزيد"
    ],
    [
     "Saturated",
     "مشبع",
     "Exactly at the mark: dissolving and crystallising run at the same speed",
     "عند العلامة بالظبط: الذوبان والتبلور بنفس السرعة"
    ],
    [
     "Supersaturated",
     "فوق مشبع",
     "Above the mark and unstable, so one shake crashes the extra out",
     "فوق العلامة وغير مستقر، فرهزة واحدة بتنزّل الزيادة"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Control",
    "Effect"
   ],
   "headAr": [
    "العامل",
    "التأثير"
   ],
   "rows": [
    [
     "Disorder",
     "Particles spread out on their own, and mixing is easier than separating",
     "الفوضى",
     "الجسيمات بتنتشر لوحدها، والامتزاج أسهل من الانفصال"
    ],
    [
     "Attraction",
     "Dissolving wins only when the solute-solvent pull beats the other two pulls",
     "التجاذب",
     "الذوبان لما تجاذب المذاب والمذيب يغلب الاتنين التانيين"
    ],
    [
     "Temperature",
     "Most solids dissolve more when heated, and gases dissolve less",
     "الحرارة",
     "معظم الصلب بيذوب أكتر بالحرارة والغازات أقل"
    ],
    [
     "Pressure",
     "Solids ignore it, and gases dissolve more under higher pressure",
     "الضغط",
     "الصلب مبتفرقش معاه والغازات بتذوب أكتر بالضغط"
    ]
   ]
  },
  {
   "t": "fig",
   "src": "cl3-curves.png",
   "cap": "The two curves: the solid curve climbs with temperature while the gas curve falls.",
   "capAr": "المنحنيان: منحنى الصلب بيطلع مع الحرارة ومنحنى الغاز بينزل."
  },
  {
   "t": "text",
   "en": "Henry's law in one line: S = Kh times P, so more pressure above the liquid pushes more gas in, and opening the cap lets it rush out as fizz.",
   "ar": "قانون هنري في سطر: الذوبانية = ثابت هنري × الضغط، فضغط أكبر بيدخل غاز أكتر، وفتح الغطا بيخلي الغاز يهرب فوران."
  },
  {
   "t": "h",
   "en": "Leg 4: the ration scale",
   "ar": "المرحلة 4: مقياس الحصص"
  },
  {
   "t": "defs",
   "items": [
    [
     "Concentration",
     "التركيز",
     "The relative amount of solute in a given amount of solution · diluted and concentrated are only words, not numbers",
     "الكمية النسبية للمذاب في كمية معينة من المحلول · مخفف ومركز كلام مش أرقام"
    ],
    [
     "% w/w",
     "النسبة الوزنية",
     "Grams of solute per 100 g of the final solution · mass-based, so temperature cannot move it",
     "جرام لكل 100 جرام من المحلول النهائي · كتلية فالحرارة مش بتحركها"
    ],
    [
     "% w/v",
     "الكتلية الحجمية",
     "Grams of solute per 100 mL of the final solution · lab and biological formulations",
     "جرام لكل 100 ملليلتر من المحلول النهائي · للمعمل والتركيبات الحيوية"
    ],
    [
     "% v/v",
     "الحجمية",
     "mL of solute per 100 mL of final solution · for mixing liquids",
     "ملليلتر لكل 100 ملليلتر محلول · لمزج السوائل"
    ],
    [
     "ppm and ppb",
     "المليوني والبليوني",
     "In dilute aqueous solutions 1 ppm is about 1 mg per liter and 1 ppb about 1 µg per liter",
     "في المحاليل المخففة: المليوني ملليجرام لكل لتر والبليوني ميكروجرام لكل لتر"
    ],
    [
     "Formality F",
     "الصيغية",
     "Formula moles of solute added over the final volume · suits ionic compounds because it counts what was added",
     "مولات الصيغة المضافة على الحجم النهائي · تناسب المركبات الأيونية لأنها بتعد المضاف"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "All three percent units put 100 parts of the FINAL solution on the bottom, never 100 parts of the solvent alone.",
   "ar": "التلات وحدات المئوية بتحط 100 جزء من المحلول النهائي في المقام، مش 100 جزء من المذيب لوحده."
  },
  {
   "t": "fig",
   "src": "cl3-mtriangle.png",
   "cap": "The molarity triangle: n over M and V, and the flask filled to the mark, not topped with a fixed litre of water.",
   "capAr": "مثلث المولارية: المولات فوق المولارية والحجم، والدورق بيكمل لحد العلامة مش بإضافة لتر ماء ثابت."
  },
  {
   "t": "steps",
   "items": [
    [
     "Molarity M = moles of solute ÷ liters of SOLUTION",
     "المولارية = مولات المذاب ÷ لترات المحلول"
    ],
    [
     "Moles n = mass W ÷ molar mass MW",
     "المولات = الكتلة ÷ الكتلة المولية"
    ],
    [
     "Drill: n in 27.4 mL of 0.08543 M NaOH: 0.0274 L times 0.08543 = 0.00234 mol",
     "تدريب: 27.4 ملليلتر من 0.08543 مولار تعطي 0.00234 مول"
    ],
    [
     "Drill: 250 mL of 0.2 M CuSO4·5H2O with MW 249.5: 0.05 mol gives 12.475 g",
     "تدريب: 250 ملليلتر من 0.2 مولار كبريتات نحاس بكتلة مولية 249.5 تعطي 12.475 جرام"
    ],
    [
     "Drill: 32.0 g NaOH in 185 mL of solution: 0.8 mol ÷ 0.185 L = 4.32 M",
     "تدريب: 32 جرام في 185 ملليلتر تعطي 4.32 مولار"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Molality m",
     "المولالية",
     "Moles of solute per KILOGRAM of solvent · mass-based, so heating never changes it · used for colligative properties",
     "مولات المذاب لكل كيلوجرام من المذيب · كتلية فالحرارة مش بتغيرها · تستخدم للخواص التجميعية"
    ],
    [
     "Normality N",
     "النورمالية",
     "Equivalents per liter · the n-factor counts reactive H+ or OH- or electrons · N = M times the hands, for the same solution",
     "مكافئات لكل لتر · عامل التكافؤ بيعد H+ أو OH- أو الإلكترونات · والنورمالية = المولارية × عدد الإيدين"
    ],
    [
     "Grams per liter to molarity",
     "من جرام لكل لتر لمولارية",
     "Divide the mass concentration by the molar mass: 5.85 g/L NaCl ÷ 58.44 gives 0.10 M",
     "اقسم التركيز الكتلي على الكتلة المولية: 5.85 ÷ 58.44 = 0.10 مولار"
    ],
    [
     "Dilution",
     "التخفيف",
     "The moles never change, so C1 V1 = C2 V2 · dilute by completing to a final volume",
     "المولات مبتتغيرش فـ C1V1 = C2V2 · وخفف بالإكمال لحجم نهائي"
    ],
    [
     "Density bridge",
     "جسر الكثافة",
     "Density turns solution volume into solvent mass, which is how you cross between M and m",
     "الكثافة بتحول حجم المحلول لكتلة المذيب، وبها تعبر بين المولارية والمولالية"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Job",
    "Unit"
   ],
   "headAr": [
    "الشغلانة",
    "الوحدة"
   ],
   "rows": [
    [
     "Prepare a reagent for a reaction",
     "Molarity, it ties moles to solution volume",
     "تحضير كاشف لتفاعل",
     "المولارية لأنها تربط المولات بالحجم"
    ],
    [
     "Boiling-point elevation or freezing-point depression",
     "Molality, mass-based and unaffected by expansion",
     "رفع الغليان أو خفض التجمد",
     "المولالية لأنها كتلية ثابتة"
    ],
    [
     "Commercial formulation by weight",
     "% w/w, convenient when ingredients are weighed",
     "تركيبة تجارية بالوزن",
     "النسبة الوزنية"
    ],
    [
     "Mixing two liquids by volume",
     "% v/v",
     "مزج سائلين بالحجم",
     "النسبة الحجمية"
    ],
    [
     "Trace contaminant in water",
     "ppm or ppb, and state the basis",
     "ملوث نزر في الماء",
     "المليوني أو البليوني مع ذكر الأساس"
    ],
    [
     "Titration",
     "Molarity, with normality to simplify equivalents",
     "معايرة",
     "المولارية وأحيانا النورمالية"
    ],
    [
     "Thermodynamic composition",
     "Mole fraction, a dimensionless variable",
     "حسابات حرارية",
     "الكسر المولي بلا وحدات"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Leg 5: mirage alerts",
   "ar": "المرحلة 5: إنذارات السراب"
  },
  {
   "t": "cmp",
   "head": [
    "Look-alike",
    "The difference"
   ],
   "headAr": [
    "المتشابه",
    "الفرق"
   ],
   "rows": [
    [
     "Solute vs solvent",
     "The solute dissolves and is the lesser amount; the solvent dissolves it and is larger",
     "المذاب والمذيب",
     "المذاب بيذوب وبكمية أقل، والمذيب بيذيب وبكمية أكبر"
    ],
    [
     "Molarity vs molality",
     "M is moles per liter of the whole solution; m is moles per kilogram of solvent only",
     "المولارية والمولالية",
     "المولارية لكل لتر محلول، والمولالية لكل كيلوجرام مذيب"
    ],
    [
     "Saturated vs supersaturated",
     "Saturated holds the maximum at that temperature; supersaturated holds more and is unstable",
     "المشبع وفوق المشبع",
     "المشبع عند الحد الأقصى، وفوق المشبع أكتر وغير مستقر"
    ],
    [
     "% w/w vs % w/v",
     "w/w is grams per 100 g of solution; w/v is grams per 100 mL of solution",
     "الوزنية والكتلية الحجمية",
     "الوزنية لكل 100 جرام، والكتلية الحجمية لكل 100 ملليلتر"
    ],
    [
     "ppm vs ppb",
     "ppm is a part in a million, about 1 mg/L; ppb is a part in a billion, about 1 µg/L",
     "المليوني والبليوني",
     "المليوني ملليجرام لكل لتر، والبليوني ميكروجرام لكل لتر"
    ],
    [
     "Normality vs molarity",
     "Normality counts equivalents and depends on the reaction; molarity counts moles",
     "النورمالية والمولارية",
     "النورمالية مكافئات وتتعتمد على التفاعل، والمولارية مولات"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "The four smudges on this trek: molarity taken from the starting solvent volume, molality written per liter, ppm and ppb quoted with no basis, and normality treated as a fixed property.",
   "ar": "أربع بقع في الرحلة: المولارية من حجم المذيب الابتدائي، والمولالية لكل لتر، والمليوني بدون أساس، والنورمالية كخاصية ثابتة."
  }
 ],
 "mistakes": [
  [
   "Molarity from the solvent volume",
   "The liter is a liter of the whole solution, filled to the mark.",
   "اللتر من المحلول كله لحد العلامة."
  ],
  [
   "Molality written per liter",
   "Molality is moles per kilogram of solvent only.",
   "المولالية لكل كيلوجرام من المذيب بس."
  ],
  [
   "ppm or ppb with no basis",
   "Always state mass/mass, mass/volume or the other basis.",
   "اذكر الأساس دايمًا."
  ],
  [
   "Normality treated as fixed",
   "It depends on the reaction, so name the basis.",
   "بتعتمد على التفاعل فاذكر الأساس."
  ],
  [
   "100 g of solvent under a percent",
   "Percent units put the final solution on the bottom.",
   "النسب المئوية مقامها المحلول النهائي."
  ],
  [
   "Forgetting to convert mL to L",
   "27.4 mL is 0.0274 L before any molarity step.",
   "27.4 ملليلتر = 0.0274 لتر قبل أي خطوة."
  ]
 ],
 "flash": [
  [
   "What are the three locks of solubility?",
   "إيه التلات أقفال في الذوبانية؟",
   "An amount of solute, in 100 g of solvent, at a given temperature.",
   "كمية مذاب، في 100 جرام مذيب، عند درجة حرارة معينة."
  ],
  [
   "Which unit never changes with heating?",
   "أنهي وحدة مبتتغيرش بالحرارة؟",
   "Molality, because it is mass-based: moles per kilogram of solvent.",
   "المولالية لأنها كتلية: مولات لكل كيلوجرام مذيب."
  ],
  [
   "What is the difference between M and m?",
   "الفرق بين المولارية والمولالية؟",
   "M divides by liters of solution, m divides by kilograms of solvent.",
   "المولارية على لتر المحلول، والمولالية على كيلوجرام المذيب."
  ],
  [
   "How do you go from grams per liter to molarity?",
   "إزاي تحول من جرام لكل لتر لمولارية؟",
   "Divide the mass concentration by the molar mass.",
   "اقسم التركيز الكتلي على الكتلة المولية."
  ],
  [
   "What does dilution keep constant?",
   "التخفيف بيحافظ على إيه؟",
   "The moles of solute, so C1 V1 = C2 V2.",
   "مولات المذاب، فـ C1V1 = C2V2."
  ],
  [
   "Why is normality reaction-dependent?",
   "ليه النورمالية بتعتمد على التفاعل؟",
   "It counts equivalents: reactive H+, OH- or electrons per formula unit.",
   "بتعد المكافئات: أيونات أو إلكترونات لكل وحدة صيغة."
  ]
 ],
 "quiz": [
  {
   "q": "Solubility of NaCl at 20 °C is",
   "qAr": "ذوبانية الملح عند 20 درجة",
   "opts": [
    "3.6 g per 100 g of solvent",
    "36 g per 100 g of water",
    "360 g per liter",
    "36 g per 100 mL of solution"
   ],
   "optAr": [
    "3.6 جرام لكل 100 جرام مذيب",
    "36 جرام لكل 100 جرام ماء",
    "360 جرام لكل لتر",
    "36 جرام لكل 100 ملليلتر محلول"
   ],
   "a": 1,
   "ex": "The number is per 100 g of solvent at that temperature.",
   "exAr": "الرقم لكل 100 جرام مذيب عند الدرجة دي."
  },
  {
   "q": "Molality is moles of solute per",
   "qAr": "المولالية هي مولات المذاب لكل",
   "opts": [
    "liter of solvent",
    "liter of solution",
    "kilogram of solution",
    "kilogram of solvent"
   ],
   "optAr": [
    "لتر مذيب",
    "لتر محلول",
    "كيلوجرام محلول",
    "كيلوجرام مذيب"
   ],
   "a": 3,
   "ex": "Mass-based, so heating cannot change it.",
   "exAr": "كتلية فالحرارة مش بتغيرها."
  },
  {
   "q": "32.0 g of NaOH (MW 40) in 185 mL of solution gives",
   "qAr": "32 جرام هيدروكسيد (40) في 185 ملليلتر محلول تعطي",
   "opts": [
    "4.32 M",
    "17.3 M",
    "0.80 M",
    "1.73 M"
   ],
   "optAr": [
    "4.32 مولار",
    "17.3 مولار",
    "0.80 مولار",
    "1.73 مولار"
   ],
   "a": 0,
   "ex": "0.8 mol ÷ 0.185 L = 4.32 M.",
   "exAr": "0.8 مول ÷ 0.185 لتر = 4.32."
  },
  {
   "q": "Which solution lights the bulb brightest?",
   "qAr": "أنهي محلول بيولّع اللمبة أقوى؟",
   "opts": [
    "ethanol",
    "sugar",
    "HF",
    "NaCl"
   ],
   "optAr": [
    "الإيثانول",
    "السكر",
    "الفلوريد",
    "الملح"
   ],
   "a": 3,
   "ex": "A strong electrolyte dissociates completely, so it carries the most ions.",
   "exAr": "الإلكتروليت القوي بيتفكك كامل فبيحمل أكتر أيونات."
  },
  {
   "q": "Diluting a solution keeps constant the",
   "qAr": "التخفيف بيحافظ على",
   "opts": [
    "mass of solvent",
    "moles of solute",
    "volume",
    "molarity"
   ],
   "optAr": [
    "كتلة المذيب",
    "مولات المذاب",
    "الحجم",
    "المولارية"
   ],
   "a": 1,
   "ex": "C1 V1 = C2 V2 because the moles never change.",
   "exAr": "المولات مبتتغيرش فـ C1V1 = C2V2."
  },
  {
   "q": "Which unit suits boiling-point elevation?",
   "qAr": "أنهي وحدة تناسب رفع درجة الغليان؟",
   "opts": [
    "normality",
    "% w/v",
    "molarity",
    "molality"
   ],
   "optAr": [
    "النورمالية",
    "الكتلية الحجمية",
    "المولارية",
    "المولالية"
   ],
   "a": 3,
   "ex": "Colligative properties use molality because it ignores volume expansion.",
   "exAr": "الخواص التجميعية بتستخدم المولالية لأنها بتتجاهل تمدد الحجم."
  }
 ]
},
"chem-s1": {
 "titleAr": "الكربوهيدرات — سكشن 1",
 "detail": "General Chemistry Section 1: carbohydrate classification, physical properties, the six chemical tests with their exact observations, and how to write the practical answer sheet",
 "blocks": [
  {
   "t": "lead",
   "en": "Section 1 in four parts: the classification of carbohydrates, their physical properties, the six chemical tests with their exact observations, and how to write the practical answer sheet. The tests are the part the exam and the lab both lean on.",
   "ar": "السكشن الأول في أربع أجزاء: تصنيف الكربوهيدرات، وخواصها الفيزيائية، والاختبارات الكيميائية الستة بملاحظاتها بالظبط، وطريقة كتابة ورقة العملي. الاختبارات هي الجزء اللي الامتحان والمعمل بيعتمدوا عليه."
  },
  {
   "t": "h",
   "en": "Part 1: classification",
   "ar": "الجزء 1: التصنيف"
  },
  {
   "t": "defs",
   "items": [
    [
     "Carbohydrate",
     "الكربوهيدرات",
     "An organic compound of carbon, hydrogen and oxygen · classified as polyhydroxy aldehydes or ketones",
     "مركب عضوي من الكربون والهيدروجين والأكسجين · بيتصنف ألدهيدات أو كيتونات عديدة الهيدروكسيل"
    ],
    [
     "Monosaccharide",
     "سكر أحادي",
     "One sugar unit · every monosaccharide is a reducing agent · glucose, fructose (fruit sugar), galactose",
     "وحدة سكر واحدة · كل الأحادية عامل مختزل · جلوكوز وفركتوز وجالاكتوز"
    ],
    [
     "Disaccharide",
     "سكر ثنائي",
     "Two sugar units · all reducing except sucrose",
     "وحدتين سكر · كلهم مختزلين ما عدا السكروز"
    ],
    [
     "Polysaccharide",
     "سكر متعدد",
     "Many monosaccharide units linked into long chains · starch is the example",
     "وحدات أحادية كتير متصلة في سلاسل طويلة · والنشا هو المثال"
    ],
    [
     "Reducing sugar",
     "سكر مختزل",
     "It gets oxidised, so Fehling and Benedict give a coloured precipitate",
     "بيحصلوه أكسدة، ففهلنج وبندكت بيدّوا راسب ملوّن"
    ],
    [
     "Non-reducing sugar",
     "سكر غير مختزل",
     "No oxidation, so the blue colour never changes · sucrose is the only one",
     "مبيتأكسدش فالأزرق مبيتغيرش · والسكروز هو الوحيد"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Sugar",
    "Built from"
   ],
   "headAr": [
    "السكر",
    "بيتبني من"
   ],
   "rows": [
    [
     "Sucrose",
     "glucose + fructose · non-reducing",
     "السكروز",
     "جلوكوز + فركتوز · غير مختزل"
    ],
    [
     "Lactose",
     "glucose + galactose · reducing",
     "اللاكتوز",
     "جلوكوز + جالاكتوز · مختزل"
    ],
    [
     "Maltose",
     "glucose + glucose · reducing",
     "المالتوز",
     "جلوكوز + جلوكوز · مختزل"
    ],
    [
     "Starch",
     "a long chain of many sugar units",
     "النشا",
     "سلسلة طويلة من وحدات كتير"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Part 2: physical properties",
   "ar": "الجزء 2: الخواص الفيزيائية"
  },
  {
   "t": "steps",
   "items": [
    [
     "Shape: crystals, powder, or pieces",
     "الشكل: بلورات أو بودرة أو قطع"
    ],
    [
     "Colour: yellow, brown, white, yellowish white",
     "اللون: أصفر أو بني أو أبيض أو أبيض مصفر"
    ],
    [
     "Solubility in cold water: mono and disaccharides dissolve",
     "الذوبان في الماء البارد: الأحادية والثنائية بتدوب"
    ],
    [
     "Starch is insoluble in cold water or only partly soluble",
     "النشا مبيدوبش في الماء البارد أو بيدوب جزئيًا"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Part 3: the six chemical tests",
   "ar": "الجزء 3: الاختبارات الكيميائية الستة"
  },
  {
   "t": "cmp",
   "head": [
    "Test",
    "It answers"
   ],
   "headAr": [
    "الاختبار",
    "بيجاوب على"
   ],
   "rows": [
    [
     "Molish",
     "Is it a carbohydrate at all?",
     "موليش",
     "هل هو كربوهيدرات أصلًا؟"
    ],
    [
     "Iodine",
     "Is it starch?",
     "اليود",
     "هل هو نشا؟"
    ],
    [
     "Fehling and Benedict",
     "Is it reducing or non-reducing?",
     "فهلنج وبندكت",
     "مختزل ولا غير مختزل؟"
    ],
    [
     "Barfoed",
     "Is it a mono or a disaccharide?",
     "بارفويد",
     "أحادي ولا ثنائي؟"
    ],
    [
     "Seliwanoff",
     "Is it fructose or glucose?",
     "سيليوانوف",
     "فركتوز ولا جلوكوز؟"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Molish: 2 mL of the unknown + 1 mL alpha naphthol, then conc. H2SO4 drop by drop on the wall of the tube",
     "موليش: 2 مل محلول + 1 مل ألفا نفثول، وبعدها حمض كبريتيك مركز قطرة قطرة على جدار الأنبوبة"
    ],
    [
     "Iodine: 2 mL of the unknown + 2 drops of I2",
     "اليود: 2 مل محلول + نقطتين يود"
    ],
    [
     "Fehling: 2 mL sugar solution + 1 mL F.A and 1 mL F.B, heat in a water bath 2 to 3 minutes",
     "فهلنج: 2 مل محلول + 1 مل F.A و1 مل F.B، وسخّن في حمام مائي 2 لـ3 دقايق"
    ],
    [
     "Benedict: 2 mL sugar solution + 1 mL Benedict's reagent, heat 2 to 3 minutes",
     "بندكت: 2 مل محلول + 1 مل كاشف بندكت، وسخّن 2 لـ3 دقايق"
    ],
    [
     "Barfoed: 2 mL Barfoed's reagent + 1 mL sample, heat 2 to 5 minutes",
     "بارفويد: 2 مل كاشف + 1 مل عينة، وسخّن 2 لـ5 دقايق"
    ],
    [
     "Seliwanoff: the solid unknown + resorcinol + 0.5 mL HCl, heat 2 to 3 minutes",
     "سيليوانوف: المجهول الصلب + ريزورسينول + 0.5 مل حمض هيدروكلوريك، وسخّن 2 لـ3 دقايق"
    ]
   ]
  },
  {
   "t": "fig",
   "src": "cs1-molisch.png",
   "cap": "Molish in real tubes: the violet ring at the junction is the positive result for a carbohydrate.",
   "capAr": "موليش في أنابيب حقيقية: الحلقة البنفسجية عند السطح الفاصل هي النتيجة الموجبة للكربوهيدرات."
  },
  {
   "t": "cmp",
   "head": [
    "Test",
    "Positive result"
   ],
   "headAr": [
    "الاختبار",
    "النتيجة الموجبة"
   ],
   "rows": [
    [
     "Molish",
     "Violet ring: carbohydrate · no ring is negative, so not a carbohydrate",
     "موليش",
     "حلقة بنفسجية: كربوهيدرات · ومفيش حلقة يعني سالب مش كربوهيدرات"
    ],
    [
     "Iodine",
     "Blue or violet: starch · yellow is negative, so mono or disaccharide",
     "اليود",
     "أزرق أو بنفسجي: نشا · وأصفر سالب يعني أحادي أو ثنائي"
    ],
    [
     "Fehling and Benedict",
     "Brown, orange, red or green precipitate: reducing sugar · blue unchanged: sucrose",
     "فهلنج وبندكت",
     "راسب بني أو برتقالي أو أحمر أو أخضر: مختزل · والأزرق زي ما هو: سكروز"
    ],
    [
     "Barfoed",
     "Red precipitate within 2 to 5 minutes: reducing monosaccharide · only after more than 5 minutes: reducing disaccharide · no change: non-reducing",
     "بارفويد",
     "راسب أحمر في 2 لـ5 دقايق: أحادي مختزل · بعد أكتر من 5: ثنائي مختزل · مفيش تغيير: غير مختزل"
    ],
    [
     "Seliwanoff",
     "Cherry-red: fructose · faint pink: glucose",
     "سيليوانوف",
     "أحمر كرزي: فركتوز · وردي باهت: جلوكوز"
    ]
   ]
  },
  {
   "t": "fig",
   "src": "cs1-reducing.png",
   "cap": "Fehling and Benedict side by side: blue stays blue for sucrose, and the red-orange precipitate means a reducing sugar.",
   "capAr": "فهلنج وبندكت جنب بعض: الأزرق يفضل أزرق مع السكروز، والراسب الأحمر البرتقالي يعني سكر مختزل."
  },
  {
   "t": "warn",
   "en": "A negative result is not a mistake: it only means nothing formed. Say which test was negative and what that means, and never call sucrose reducing.",
   "ar": "النتيجة السالبة مش غلطة: معناها إن مفيش حاجة اتكوّنت بس. قول أنهي اختبار كان سالب ومعناه إيه، ومتقولش أبدًا إن السكروز مختزل."
  },
  {
   "t": "h",
   "en": "Part 4: writing the practical sheet",
   "ar": "الجزء 4: كتابة ورقة العملي"
  },
  {
   "t": "steps",
   "items": [
    [
     "Physical properties: shape, colour, solubility",
     "الخواص الفيزيائية: الشكل واللون والذوبان"
    ],
    [
     "A table of the chemical tests: test name, observation, result",
     "جدول الاختبارات: اسم الاختبار والملاحظة والنتيجة"
    ],
    [
     "The conclusion in one line: the unknown is ...",
     "الخلاصة في سطر: المجهول هو ..."
    ],
    [
     "Write the observation as you saw it, then the conclusion it proves",
     "اكتب الملاحظة زي ما شفتها، وبعدها النتيجة اللي بتثبتها"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Unknown 1",
    "Unknown 2"
   ],
   "headAr": [
    "المجهول 1",
    "المجهول 2"
   ],
   "rows": [
    [
     "Powder, white, insoluble in cold water",
     "Powder, white, soluble in cold water",
     "بودرة بيضاء مبيدوبش في الماء البارد",
     "بودرة بيضاء بتدوب في الماء البارد"
    ],
    [
     "Molish: violet ring, a carbohydrate",
     "Molish: violet ring, a carbohydrate",
     "موليش: حلقة بنفسجية، كربوهيدرات",
     "موليش: حلقة بنفسجية، كربوهيدرات"
    ],
    [
     "Iodine: blue, so starch",
     "Iodine: negative, so mono or disaccharide",
     "اليود: أزرق، يعني نشا",
     "اليود: سالب، يعني أحادي أو ثنائي"
    ],
    [
     "Conclusion: the unknown is starch",
     "Fehling reddish brown and Benedict orange ppt: reducing · Seliwanoff cherry-red: fructose",
     "الخلاصة: المجهول نشا",
     "فهلنج بني محمر وبندكت راسب برتقالي: مختزل · سيليوانوف أحمر كرزي: فركتوز"
    ],
    [
     "",
     "Conclusion: the unknown is fructose",
     "",
     "الخلاصة: المجهول فركتوز"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Exam must-know",
   "ar": "الأهم للامتحان"
  },
  {
   "t": "defs",
   "items": [
    [
     "Molish",
     "موليش",
     "Violet ring means carbohydrate · the general test",
     "حلقة بنفسجية معناها كربوهيدرات · الاختبار العام"
    ],
    [
     "Iodine",
     "اليود",
     "Blue or violet means starch · yellow means mono or disaccharide",
     "أزرق أو بنفسجي معناه نشا · وأصفر معناه أحادي أو ثنائي"
    ],
    [
     "Sucrose",
     "السكروز",
     "The only non-reducing sugar in the file",
     "السكر الوحيد غير المختزل في الملف"
    ],
    [
     "Barfoed",
     "بارفويد",
     "2 to 5 minutes means monosaccharide, more than 5 minutes means disaccharide",
     "2 لـ5 دقايق أحادي، وأكتر من 5 ثنائي"
    ],
    [
     "Seliwanoff",
     "سيليوانوف",
     "Cherry-red is fructose, faint pink is glucose",
     "أحمر كرزي فركتوز، ووردي باهت جلوكوز"
    ],
    [
     "Starch in cold water",
     "النشا في الماء البارد",
     "Insoluble or only partially soluble",
     "مبيدوبش أو بيدوب جزئيًا"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Reading a negative result as a mistake",
   "Negative only means nothing formed: state it and say what it proves.",
   "السالب معناه مفيش حاجة اتكوّنت، اذكره وقول بيثبت إيه."
  ],
  [
   "Calling sucrose reducing",
   "Sucrose is the only non-reducing sugar in the file.",
   "السكروز هو السكر الوحيد غير المختزل."
  ],
  [
   "Mixing the Barfoed times",
   "2 to 5 minutes is a monosaccharide, more than 5 minutes is a disaccharide.",
   "2 لـ5 أحادي، وأكتر من 5 ثنائي."
  ],
  [
   "Swapping fructose and glucose in Seliwanoff",
   "Cherry-red is fructose, faint pink is glucose.",
   "الكرزي فركتوز والوردي الباهت جلوكوز."
  ],
  [
   "Writing the table without observations",
   "The observation column is what earns the mark; the conclusion follows it.",
   "عمود الملاحظة هو اللي بياخد الدرجة، والنتيجة بتتبعه."
  ],
  [
   "Forgetting the Seliwanoff acid",
   "The solid unknown needs resorcinol and 0.5 mL HCl before heating.",
   "المجهول الصلب محتاج ريزورسينول و0.5 مل حمض قبل التسخين."
  ]
 ],
 "flash": [
  [
   "What does a violet ring in Molish mean?",
   "الحلقة البنفسجية في موليش معناها إيه؟",
   "A carbohydrate; no ring is negative, so not a carbohydrate.",
   "كربوهيدرات، ومفيش حلقة يعني سالب مش كربوهيدرات."
  ],
  [
   "Blue or yellow with iodine?",
   "أزرق ولا أصفر مع اليود؟",
   "Blue or violet is starch; yellow is mono or disaccharide.",
   "أزرق أو بنفسجي نشا، وأصفر أحادي أو ثنائي."
  ],
  [
   "Which sugar never reduces?",
   "أنهي سكر مش بيختزل أبدًا؟",
   "Sucrose, the only non-reducing sugar in the file.",
   "السكروز، الوحيد غير المختزل."
  ],
  [
   "How do you tell mono from di with Barfoed?",
   "إزاي تفرق الأحادي من الثنائي ببارفويد؟",
   "Red precipitate within 2 to 5 minutes is mono; only after 5 minutes is di.",
   "راسب أحمر في 2 لـ5 دقايق أحادي، وبعد 5 ثنائي."
  ],
  [
   "Cherry-red or faint pink?",
   "أحمر كرزي ولا وردي باهت؟",
   "Cherry-red is fructose, faint pink is glucose.",
   "الكرزي فركتوز والوردي الباهت جلوكوز."
  ],
  [
   "What are the three parts of the answer sheet?",
   "إيه تلات أجزاء ورقة الإجابة؟",
   "Physical properties, the tests table, and the conclusion.",
   "الخواص الفيزيائية، وجدول الاختبارات، والخلاصة."
  ]
 ],
 "quiz": [
  {
   "q": "Carbohydrates are classified as polyhydroxy",
   "qAr": "الكربوهيدرات بتتصف بأنها عديدة الهيدروكسيل",
   "opts": [
    "acids or bases",
    "esters",
    "aldehydes or ketones",
    "ethers"
   ],
   "optAr": [
    "أحماض أو قواعد",
    "إسترات",
    "ألدهيدات أو كيتونات",
    "إيثرات"
   ],
   "a": 2,
   "ex": "The definition names aldehydes or ketones.",
   "exAr": "التعريف بيقول ألدهيدات أو كيتونات."
  },
  {
   "q": "The general test for carbohydrates is",
   "qAr": "الاختبار العام للكربوهيدرات هو",
   "opts": [
    "Molish",
    "Iodine",
    "Barfoed",
    "Seliwanoff"
   ],
   "optAr": [
    "موليش",
    "اليود",
    "بارفويد",
    "سيليوانوف"
   ],
   "a": 0,
   "ex": "Molish answers only whether it is a carbohydrate.",
   "exAr": "موليش بيجاوب بس هل هو كربوهيدرات."
  },
  {
   "q": "Starch with iodine gives",
   "qAr": "النشا مع اليود بيدي",
   "opts": [
    "cherry-red",
    "blue or violet",
    "faint pink",
    "yellow"
   ],
   "optAr": [
    "أحمر كرزي",
    "أزرق أو بنفسجي",
    "وردي باهت",
    "أصفر"
   ],
   "a": 1,
   "ex": "The blue-violet colour is the starch-iodine result.",
   "exAr": "اللون الأزرق البنفسجي هو نتيجة النشا مع اليود."
  },
  {
   "q": "Benedict with no colour change means",
   "qAr": "بندكت من غير تغير في اللون يعني",
   "opts": [
    "lactose",
    "sucrose",
    "maltose",
    "glucose"
   ],
   "optAr": [
    "لاكتوز",
    "سكروز",
    "مالتوز",
    "جلوكوز"
   ],
   "a": 1,
   "ex": "Blue stays blue only with a non-reducing sugar.",
   "exAr": "الأزرق يفضل أزرق مع السكر غير المختزل بس."
  },
  {
   "q": "Barfoed: red precipitate within 2 to 5 minutes means",
   "qAr": "بارفويد: راسب أحمر في 2 لـ5 دقايق يعني",
   "opts": [
    "starch",
    "reducing monosaccharide",
    "reducing disaccharide",
    "non-reducing sugar"
   ],
   "optAr": [
    "نشا",
    "أحادي مختزل",
    "ثنائي مختزل",
    "غير مختزل"
   ],
   "a": 1,
   "ex": "Disaccharides need more than 5 minutes.",
   "exAr": "الثنائيات محتاجة أكتر من 5 دقايق."
  },
  {
   "q": "Seliwanoff faint pink means",
   "qAr": "سيليوانوف وردي باهت يعني",
   "opts": [
    "sucrose",
    "starch",
    "glucose",
    "fructose"
   ],
   "optAr": [
    "سكروز",
    "نشا",
    "جلوكوز",
    "فركتوز"
   ],
   "a": 2,
   "ex": "Cherry-red is fructose and faint pink is glucose.",
   "exAr": "الكرزي فركتوز والوردي الباهت جلوكوز."
  }
 ]
},
"chem-s2": {
 "titleAr": "التعرف على المركبات العضوية المجهولة — سكشن 2",
 "detail": "General Chemistry Section 2: the identity gate — the physical exam, carboxylic acids, salts, aldehydes, ketones and alcohols, each gate with its test, its observation and its stamp",
 "blocks": [
  {
   "t": "lead",
   "en": "The identity gate: every unknown walks through five gates and collects a stamp. Physical properties first, then the sodium carbonate test, the ammonium and oxalate tests, nitroprusside and iodoform, and each gate narrows the name until only one compound is left.",
   "ar": "بوابة الهوية: كل مجهول بيعدي على خمس بوابات وياخد ختم. الخواص الفيزيائية الأول، وبعدها اختبار كربونات الصوديوم، واختبارات الأمونيوم والأوكسالات، والنيتروبروسيد والأيودوفورم، وكل بوابة بتضيّق الاسم لحد ما يفضل مركب واحد."
  },
  {
   "t": "h",
   "en": "How the gate works",
   "ar": "البوابة بتشتغل إزاي"
  },
  {
   "t": "steps",
   "items": [
    [
     "Physical exam: state, colour, odour, solubility, litmus",
     "الفحص الأولي: الحالة واللون والرائحة والذوبان وعباد الشمس"
    ],
    [
     "The main test proves the group: carbonate, nitroprusside, iodoform",
     "الاختبار الأساسي يثبت المجموعة: كربونات أو نيتروبروسيد أو أيودوفورم"
    ],
    [
     "The sub-tests separate the members inside the group",
     "الاختبارات الفرعية تفرّق بين أفراد نفس المجموعة"
    ],
    [
     "The final route gives the compound's name",
     "المسار النهائي يوصلك لاسم المركب"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Gate",
    "Positive stamp"
   ],
   "headAr": [
    "البوابة",
    "الختم الموجب"
   ],
   "rows": [
    [
     "1 · Carboxylic acids",
     "Effervescence with sodium carbonate",
     "1 · أحماض كربوكسيلية",
     "فوران مع كربونات الصوديوم"
    ],
    [
     "2 · Salts",
     "Ammonia with NaOH, or white ppt with CaCl2 in the cold",
     "2 · أملاح",
     "أمونيا مع الصوديوم، أو راسب أبيض بالكالسيوم على البارد"
    ],
    [
     "3 · Aldehydes",
     "Crimson-red with the formaldehyde test, or white crystals on standing",
     "3 · ألدهيدات",
     "قرمزي أحمر مع اختبار الفورمالدهيد، أو بلورات بيضاء بالتخزين"
    ],
    [
     "4 · Ketones",
     "Red with sodium nitroprusside and yellow iodoform",
     "4 · كيتونات",
     "أحمر مع النيتروبروسيد وأيودوفورم أصفر"
    ],
    [
     "5 · Alcohols",
     "Iodoform separates methanol from ethanol",
     "5 · كحولات",
     "الأيودوفورم بيفرّق الميثانول من الإيثانول"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Gate 0: the physical exam",
   "ar": "البوابة 0: الفحص الأولي"
  },
  {
   "t": "defs",
   "items": [
    [
     "State and shape",
     "الحالة والشكل",
     "Solid: powder, crystals or pieces · liquid: mobile, oily or viscous",
     "صلب: بودرة أو بلورات أو قطع · سائل: خفيف أو زيتي أو لزج"
    ],
    [
     "Colour",
     "اللون",
     "White, colourless or pale yellow · colour alone never identifies the compound",
     "أبيض أو عديم اللون أو أصفر باهت · واللون لوحده مش بيعرّف المركب"
    ],
    [
     "Odour",
     "الرائحة",
     "Odourless, vinegar, alcoholic or fruity",
     "بلا رائحة أو خل أو كحولي أو فاكهي"
    ],
    [
     "Solubility and miscibility",
     "الذوبان والامتزاج",
     "2 mL of liquid or 0.1 g of solid plus 2 mL water: clear solution, solid settles, or two phases",
     "2 مل سائل أو 0.1 جرام صلب مع 2 مل ماء: محلول رائق أو صلب مش ذايب أو طبقتين"
    ],
    [
     "Litmus",
     "عباد الشمس",
     "Acidic turns blue litmus red · alkaline turns red litmus blue · neutral changes nothing",
     "الحمضي بيحوّل الأزرق أحمر · والقلوي بيحوّل الأحمر أزرق · والمتعادل مبيغيرش حاجة"
    ]
   ]
  },
  {
   "t": "fig",
   "src": "cs2-litmus.jpg",
   "cap": "Litmus paper read in both colours: red and blue strips show which way the sample moved.",
   "capAr": "ورق عباد الشمس باللونين: الأحمر والأزرق بيوضحوا العينة مشت في أي اتجاه."
  },
  {
   "t": "text",
   "en": "Fill the unknown's data page before touching any reagent: state, colour, odour, solubility, litmus. These five lines decide which gate you walk to first.",
   "ar": "املا صفحة بيانات المجهول قبل ما تلمس أي كاشف: الحالة واللون والرائحة والذوبان وعباد الشمس. الخمس سطور دول بيحددوا هتدخل أنهي بوابة الأول."
  },
  {
   "t": "h",
   "en": "Gate 1: carboxylic acids",
   "ar": "البوابة 1: الأحماض الكربوكسيلية"
  },
  {
   "t": "steps",
   "items": [
    [
     "1 mL of the unknown liquid, or the solid unknown",
     "1 مل من السائل المجهول أو الصلب المجهول"
    ],
    [
     "Add 2 mL of water",
     "ضيف 2 مل ماء"
    ],
    [
     "Add sodium carbonate gradually",
     "ضيف كربونات الصوديوم بالتدريج"
    ],
    [
     "Effervescence means a carboxylic acid; no effervescence means it is not",
     "الفوران يعني حمض كربوكسيلي، ومفيش فوران يعني مش حمض"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Liquid acids",
     "الأحماض السائلة",
     "Formic HCOOH and acetic CH3COOH · both miscible with water · carbonate positive for both",
     "فورميك وأسيتيك · الاتنين قابلين للامتزاج · والكربونات إيجابية للاتنين"
    ],
    [
     "Solid acids",
     "الأحماض الصلبة",
     "Oxalic HOOC-COOH is soluble · salicylic is poorly soluble in cold water",
     "أوكساليك بيذوب · وساليسيليك ذوبانه ضعيف على البارد"
    ],
    [
     "Alkaline permanganate",
     "البرمنجنات القلوية",
     "1 mL unknown + 3 mL sodium carbonate, wait for the effervescence to finish, then 2 to 3 drops of KMnO4",
     "1 مل مجهول + 3 مل كربونات، استنى الفوران يخلص، وبعدها 2 لـ3 نقط برمنجنات"
    ],
    [
     "Calcium chloride",
     "كلوريد الكالسيوم",
     "A 3 mL solution plus CaCl2 in the cold: white precipitate means oxalic acid",
     "3 مل محلول مع كلوريد كالسيوم على البارد: راسب أبيض يعني أوكساليك"
    ],
    [
     "Ferric chloride",
     "كلوريد الحديديك",
     "A few drops give a violet colour with salicylic acid · colour only, no precipitate",
     "شوية نقط بتدي لون بنفسجي مع الساليسيليك · لون بس بدون راسب"
    ],
    [
     "Formaldehyde test",
     "اختبار الفورمالدهيد",
     "1 g salicylic acid + 1 mL formaldehyde reagent + 2 drops conc. H2SO4 on the wall: crimson-red confirms salicylic",
     "1 جرام ساليسيليك + 1 مل فورمالدهيد + نقطتين حمض كبريتيك: القرمزي بيأكد الساليسيليك"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Result",
    "Which acid"
   ],
   "headAr": [
    "النتيجة",
    "أنهي حمض"
   ],
   "rows": [
    [
     "KMnO4 purple fades with a brown precipitate",
     "Formic acid",
     "البنفسجي يبهت مع راسب بني",
     "حمض الفورميك"
    ],
    [
     "KMnO4 purple persists, no brown precipitate",
     "Acetic acid",
     "البنفسجي يفضل زي ما هو",
     "حمض الأسيتيك"
    ],
    [
     "CaCl2 white precipitate in the cold",
     "Oxalic acid",
     "راسب أبيض بالكالسيوم على البارد",
     "أوكساليك"
    ],
    [
     "FeCl3 violet, then crimson-red with formaldehyde",
     "Salicylic acid",
     "بنفسجي بالحديديك ثم قرمزي بالفورمالدهيد",
     "ساليسيليك"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "The violet with ferric chloride is the colour of the solution itself; it is not the permanganate violet that fades. Same colour, two different meanings.",
   "ar": "البنفسجي مع كلوريد الحديديك هو لون المحلول نفسه، مش بنفسجي البرمنجنات اللي بيختفي. نفس اللون بمعنيين مختلفين."
  },
  {
   "t": "h",
   "en": "Gate 2: salts of the acids",
   "ar": "البوابة 2: أملاح الأحماض"
  },
  {
   "t": "steps",
   "items": [
    [
     "The salt is a cation plus an anion, and each half has its own test",
     "الملح كاتيون + أنيون، وكل نصف له اختباره"
    ],
    [
     "Ammonium: warm with sodium hydroxide, and liberated ammonia is positive",
     "الأمونيوم: سخّن مع هيدروكسيد صوديوم، والأمونيا المتصاعدة إيجابية"
    ],
    [
     "Oxalate: calcium chloride in the cold gives a white precipitate",
     "الأوكسالات: كلوريد الكالسيوم على البارد بيدي راسب أبيض"
    ],
    [
     "Both positive means ammonium oxalate",
     "الاتنين موجبين يعني أوكسالات أمونيوم"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Ammonium ion",
     "أيون الأمونيوم",
     "Warming with NaOH releases ammonia, which is the positive stamp",
     "التسخين مع الصوديوم بيحرر أمونيا، وهي الختم الموجب"
    ],
    [
     "Oxalate anion",
     "أنيون الأوكسالات",
     "CaCl2 in the cold gives a white precipitate",
     "كلوريد الكالسيوم على البارد بيدي راسب أبيض"
    ],
    [
     "Ammonium oxalate",
     "أوكسالات أمونيوم",
     "NH4+ plus C2O4 2-: both tests are positive, and that pair is the proof",
     "كاتيون أمونيوم مع أنيون أوكسالات: الاختبارين موجبين والزوج ده هو الدليل"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Gate 3: aldehydes",
   "ar": "البوابة 3: الألدهيدات"
  },
  {
   "t": "defs",
   "items": [
    [
     "Formaldehyde",
     "فورمالدهيد",
     "An aqueous liquid · sodium nitroprusside is negative · the formaldehyde test gives crimson-red, and that is its identifying test",
     "سائل مائي · النيتروبروسيد سالب · واختبار الفورمالدهيد بيدي قرمزي أحمر وهو اختباره المميز"
    ],
    [
     "Benzaldehyde",
     "بنزالدهيد",
     "An oily liquid in a separate phase · left in air it autoxidises to benzoic acid, white crystals",
     "سائل زيتي في طور منفصل · لو سيبته في الهوا بيتأكسد لحمض البنزويك، بلورات بيضاء"
    ],
    [
     "Autoxidation",
     "الأوتوأكسدة",
     "2 C6H5CHO + O2 gives 2 C6H5COOH · white crystals are the stamp",
     "2 بنزالدهيد + أكسجين يعطي 2 حمض بنزويك · والبلورات البيضاء هي الختم"
    ]
   ]
  },
  {
   "t": "fig",
   "src": "cs2-benzoic.jpg",
   "cap": "White crystals of benzoic acid: what benzaldehyde leaves behind when it stands in air.",
   "capAr": "بلورات بيضاء من حمض البنزويك: اللي البنزالدهيد بيسيبه لما يقف في الهوا."
  },
  {
   "t": "h",
   "en": "Gate 4: ketones",
   "ar": "البوابة 4: الكيتونات"
  },
  {
   "t": "steps",
   "items": [
    [
     "Acetone is the ketone in this file",
     "الأسيتون هو الكيتون في الملف ده"
    ],
    [
     "Sodium nitroprusside: 1 mL of the reagent, and a red colour is positive for acetone",
     "نيتروبروسيد الصوديوم: 1 مل كاشف، واللون الأحمر موجب للأسيتون"
    ],
    [
     "Iodoform: iodine reagent plus 10% NaOH dropwise, warm gently, yellow turbidity is positive",
     "الأيودوفورم: كاشف يود مع هيدروكسيد 10% نقطة نقطة، سخّن برفق، والعكارة الصفراء موجبة"
    ],
    [
     "A red nitroprusside and a yellow iodoform together confirm acetone",
     "الأحمر مع النيتروبروسيد والأصفر مع الأيودوفورم مع بعض بيأكدوا الأسيتون"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Gate 5: alcohols",
   "ar": "البوابة 5: الكحولات"
  },
  {
   "t": "steps",
   "items": [
    [
     "Carbonate is negative, so it is not an acid",
     "الكربونات سالبة، يعني مش حمض"
    ],
    [
     "Nitroprusside is negative, so it is not acetone",
     "النيتروبروسيد سالب، يعني مش أسيتون"
    ],
    [
     "The formaldehyde test is negative, so it is not formaldehyde",
     "اختبار الفورمالدهيد سالب، يعني مش فورمالدهيد"
    ],
    [
     "Iodoform decides: no turbidity is methanol, yellow turbidity is ethanol",
     "الأيودوفورم بيحسم: مفيش عكارة ميثانول، وعكارة صفراء إيثانول"
    ],
    [
     "Ethanol oxidises to ethanal first, and ethanal is what gives the iodoform",
     "الإيثانول بيتأكسد لإيثانال الأول، والإيثانال هو اللي بيدي الأيودوفورم"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Test",
    "Methanol / Ethanol"
   ],
   "headAr": [
    "الاختبار",
    "ميثانول / إيثانول"
   ],
   "rows": [
    [
     "Sodium carbonate",
     "negative for both",
     "كربونات الصوديوم",
     "سالب للاتنين"
    ],
    [
     "Sodium nitroprusside",
     "negative for both",
     "نيتروبروسيد",
     "سالب للاتنين"
    ],
    [
     "Formaldehyde test",
     "negative for both",
     "اختبار الفورمالدهيد",
     "سالب للاتنين"
    ],
    [
     "Iodoform",
     "no turbidity for methanol, yellow turbidity for ethanol",
     "الأيودوفورم",
     "مفيش عكارة للميثانول، وعكارة صفراء للإيثانول"
    ]
   ]
  },
  {
   "t": "h",
   "en": "The whole tree on one line",
   "ar": "الشجرة كلها في سطر"
  },
  {
   "t": "steps",
   "items": [
    [
     "Effervescence with carbonate: carboxylic acid",
     "فوران مع الكربونات: حمض كربوكسيلي"
    ],
    [
     "Liquid acid: KMnO4 separates formic from acetic",
     "حمض سائل: البرمنجنات بيفرّق الفورميك من الأسيتيك"
    ],
    [
     "Solid acid: CaCl2 gives oxalic, FeCl3 and formaldehyde give salicylic",
     "حمض صلب: الكالسيوم للأوكساليك، والحديديك والفورمالدهيد للساليسيليك"
    ],
    [
     "No effervescence: salt, aldehyde, ketone or alcohol, and nitroprusside plus iodoform place it",
     "مفيش فوران: ملح أو ألدهيد أو كيتون أو كحول، والنيتروبروسيد والأيودوفورم بيحددوا"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Skipping the physical exam",
   "State, colour, odour, solubility and litmus narrow the unknown before any reagent is spent.",
   "الحالة واللون والرائحة والذوبان وعباد الشمس بيضيّقوا الاحتمالات قبل صرف أي كاشف."
  ],
  [
   "Reading the FeCl3 violet as permanganate",
   "The violet here is the solution colour, not the permanganate violet that fades.",
   "البنفسجي هنا لون المحلول مش بنفسجي البرمنجنات اللي بيختفي."
  ],
  [
   "Adding permanganate before the carbonate",
   "The carbonate neutralises the acid first, because permanganate needs an alkaline medium.",
   "الكربونات بتخلص على الحمض الأول لأن البرمنجنات محتاجة وسط قلوي."
  ],
  [
   "Calling benzaldehyde's white crystals a test result",
   "They come from autoxidation to benzoic acid when it stands in air.",
   "بنتيجة أوتوأكسدة لحمض البنزويك لما يقف في الهوا."
  ],
  [
   "Skipping the ammonium test on a salt",
   "The salt has two halves, so both the cation and the anion need their own stamp.",
   "الملح نصفين، فالكاتيون والأنيون كل واحد محتاج ختمه."
  ],
  [
   "Using iodoform before excluding acetone",
   "Iodoform is positive for acetone too, so nitroprusside must come first.",
   "الأيودوفورم موجب للأسيتون كمان، فالنيتروبروسيد لازم ييجي الأول."
  ]
 ],
 "flash": [
  [
   "Which test proves a carboxylic acid?",
   "أنهي اختبار يثبت الحمض الكربوكسيلي؟",
   "Sodium carbonate: effervescence is the entry stamp.",
   "كربونات الصوديوم: الفوران هو ختم الدخول."
  ],
  [
   "How do you separate formic from acetic?",
   "إزاي تفرّق الفورميك من الأسيتيك؟",
   "Alkaline KMnO4: purple fades with brown precipitate is formic; purple persists is acetic.",
   "برمنجنات قلوية: البنفسجي يبهت مع راسب بني فورميك، ويفضل أسيتيك."
  ],
  [
   "What confirms salicylic acid?",
   "إيه اللي يأكد الساليسيليك؟",
   "Violet with FeCl3, then crimson-red with the formaldehyde test.",
   "بنفسجي بالحديديك ثم قرمزي بالفورمالدهيد."
  ],
  [
   "What does nitroprusside red mean?",
   "الأحمر مع النيتروبروسيد معناه إيه؟",
   "Acetone; no red points to formaldehyde or an alcohol.",
   "أسيتون، ومفيش أحمر يعني فورمالدهيد أو كحول."
  ],
  [
   "What separates methanol from ethanol?",
   "إيه اللي يفرّق الميثانول من الإيثانول؟",
   "Iodoform: yellow turbidity is ethanol, none is methanol.",
   "الأيودوفورم: عكارة صفراء إيثانول، ومفيش عتامة ميثانول."
  ],
  [
   "What do white crystals on standing benzaldehyde mean?",
   "البلورات البيضاء على البنزالدهيد معناها إيه؟",
   "Autoxidation to benzoic acid.",
   "أوتوأكسدة لحمض البنزويك."
  ]
 ],
 "quiz": [
  {
   "q": "Effervescence with sodium carbonate means",
   "qAr": "الفوران مع كربونات الصوديوم يعني",
   "opts": [
    "ketone",
    "alcohol",
    "carboxylic acid",
    "aldehyde"
   ],
   "optAr": [
    "كيتون",
    "كحول",
    "حمض كربوكسيلي",
    "ألدهيد"
   ],
   "a": 2,
   "ex": "Effervescence is the gate stamp for acids.",
   "exAr": "الفوران هو ختم بوابة الأحماض."
  },
  {
   "q": "Purple KMnO4 persists with no brown precipitate. The acid is",
   "qAr": "البنفسجي بيفضل بدون راسب بني. الحمض",
   "opts": [
    "salicylic acid",
    "formic acid",
    "oxalic acid",
    "acetic acid"
   ],
   "optAr": [
    "ساليسيليك",
    "فورميك",
    "أوكساليك",
    "أسيتيك"
   ],
   "a": 3,
   "ex": "Formic acid fades the purple and gives a brown precipitate.",
   "exAr": "الفورميك بيبهت البنفسجي وبيدي راسب بني."
  },
  {
   "q": "White precipitate with CaCl2 in the cold means",
   "qAr": "راسب أبيض بالكالسيوم على البارد يعني",
   "opts": [
    "acetic acid",
    "salicylic acid",
    "oxalic acid",
    "benzoic acid"
   ],
   "optAr": [
    "أسيتيك",
    "ساليسيليك",
    "أوكساليك",
    "بنزويك"
   ],
   "a": 2,
   "ex": "Oxalate gives the white precipitate in the cold.",
   "exAr": "الأوكسالات بتدي الراسب الأبيض على البارد."
  },
  {
   "q": "Red colour with sodium nitroprusside means",
   "qAr": "اللون الأحمر مع النيتروبروسيد يعني",
   "opts": [
    "benzaldehyde",
    "acetone",
    "ethanol",
    "formaldehyde"
   ],
   "optAr": [
    "بنزالدهيد",
    "أسيتون",
    "إيثانول",
    "فورمالدهيد"
   ],
   "a": 1,
   "ex": "Red is the acetone stamp; formaldehyde and alcohols are negative.",
   "exAr": "الأحمر ختم الأسيتون، والفورمالدهيد والكحولات سالبة."
  },
  {
   "q": "Yellow turbidity in the iodoform test means",
   "qAr": "العكارة الصفراء في الأيودوفورم تعني",
   "opts": [
    "formaldehyde",
    "ethanol",
    "methanol",
    "acetone only"
   ],
   "optAr": [
    "فورمالدهيد",
    "إيثانول",
    "ميثانول",
    "أسيتون بس"
   ],
   "a": 1,
   "ex": "Ethanol oxidises to ethanal and gives the yellow iodoform.",
   "exAr": "الإيثانول بيتأكسد لإيثانال وبيدي الأيودوفورم الأصفر."
  },
  {
   "q": "Benzaldehyde standing in air gives white crystals of",
   "qAr": "البنزالدهيد في الهوا بيدي بلورات بيضاء من",
   "opts": [
    "ammonium oxalate",
    "benzyl alcohol",
    "oxalic acid",
    "benzoic acid"
   ],
   "optAr": [
    "أوكسالات أمونيوم",
    "كحول بنزيلي",
    "أوكساليك",
    "حمض البنزويك"
   ],
   "a": 3,
   "ex": "Autoxidation turns it into benzoic acid.",
   "exAr": "الأوتوأكسدة بتحوله لحمض البنزويك."
  }
 ]
},
"chem-s3": {
 "titleAr": "الكيمياء التحليلية — سكشن 1",
 "detail": "Analytical Chemistry Section 1: what analytical chemistry is, qualitative against quantitative analysis, the solution with its solute and solvent, and concentration by molarity, molality and the percentage trio, each with a worked example",
 "blocks": [
  {
   "t": "lead",
   "en": "Analytical chemistry at the Solution Café: what the branch does, the two kinds of analysis, the solution with its solute and solvent, then the three concentration units the section explains — molarity, molality and the percentage trio — each with its formula and a worked example.",
   "ar": "الكيمياء التحليلية في مقهى المحاليل: الفرع بيعمل إيه، ونوعين التحليل، والمحلول بمذابه ومذيبه، وبعدها وحدات التركيز التلاتة اللي السكشن بيشرحها — المولارية والمولالية والتركيز المئوي — كل واحدة بقانونها ومثال محلول."
  },
  {
   "t": "h",
   "en": "What analytical chemistry is",
   "ar": "يعني إيه كيمياء تحليلية"
  },
  {
   "t": "defs",
   "items": [
    [
     "Analytical chemistry",
     "الكيمياء التحليلية",
     "The branch of chemistry concerned with identifying and determining the chemical composition of substances",
     "فرع من الكيمياء بيهتم بتعرّف وتحديد التركيب الكيميائي للمواد"
    ],
    [
     "Identification",
     "التعرّف",
     "Finding out what is present in the sample",
     "معرفة إيه الموجود في العينة"
    ],
    [
     "Determination",
     "التحديد",
     "Measuring how much, or the concentration, of a substance",
     "قياس قد إيه، أو تركيز مادة معينة"
    ],
    [
     "Qualitative analysis",
     "التحليل النوعي",
     "Identifies the substances present · the question is what is there? · e.g. detecting Cl- or identifying glucose",
     "بيعرف المواد الموجودة · والسؤال إيه الموجود؟ · زي الكشف عن الكلوريد أو الجلوكوز"
    ],
    [
     "Quantitative analysis",
     "التحليل الكمي",
     "Determines the amount or concentration of a substance · the question is how much?",
     "بيحدد الكمية أو التركيز · والسؤال قد إيه؟"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Type",
    "Its question"
   ],
   "headAr": [
    "النوع",
    "سؤاله"
   ],
   "rows": [
    [
     "Qualitative",
     "What is present? Detection of Cl-, identification of glucose",
     "النوعي",
     "إيه الموجود؟ الكشف عن الكلوريد أو الجلوكوز"
    ],
    [
     "Quantitative",
     "How much is there? The concentration of a substance in a sample",
     "الكمي",
     "قد إيه؟ تركيز مادة في العينة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "The solution, solute and solvent",
   "ar": "المحلول والمذاب والمذيب"
  },
  {
   "t": "defs",
   "items": [
    [
     "Solution",
     "المحلول",
     "A homogeneous mixture of two or more substances, made of a solute and a solvent",
     "خليط متجانس من مادتين أو أكتر، مكوّن من مذاب ومذيب"
    ],
    [
     "Solute",
     "المذاب",
     "The substance that is dissolved in the solvent",
     "المادة اللي بتدوب في المذيب"
    ],
    [
     "Solvent",
     "المذيب",
     "The substance that dissolves the solute",
     "المادة اللي بتذيّب المذاب"
    ],
    [
     "Concentration",
     "التركيز",
     "The amount of solute dissolved in a specific amount of solution",
     "كمية المذاب الدايبة في كمية معينة من المحلول"
    ]
   ]
  },
  {
   "t": "fig",
   "src": "cs3-salt.jpg",
   "cap": "Table salt crystals: the solute of the file's own examples.",
   "capAr": "بلورات ملح الطعام: المذاب في أمثلة الملف نفسه."
  },
  {
   "t": "text",
   "en": "Five ways express concentration in the file: molarity, molality, percentage, ppm and normality. This section explains the first three and only names the last two.",
   "ar": "الملف بيذكر خمس طرق للتعبير عن التركيز: المولارية والمولالية والنسبة المئوية والمليوني والنورمالية. السكشن بيشرح التلاتة الأولى وبيذكر الأخيرتين بالاسم بس."
  },
  {
   "t": "h",
   "en": "Molarity",
   "ar": "المولارية"
  },
  {
   "t": "defs",
   "items": [
    [
     "Molarity M",
     "المولارية",
     "The number of moles of solute in one liter of solution · unit mol/L",
     "عدد مولات المذاب في لتر واحد من المحلول · والوحدة مول لكل لتر"
    ],
    [
     "The symbols",
     "الرموز",
     "M is molarity, n is moles of solute, V is the volume of the SOLUTION in liters, and MW is the molar mass",
     "M المولارية، وn المولات، وV حجم المحلول باللتر، وMW الكتلة المولية"
    ],
    [
     "Moles from weight",
     "المولات من الوزن",
     "n = W ÷ MW, where W is grams of solute",
     "المواد = الوزن بالجرام ÷ الكتلة المولية"
    ],
    [
     "The combined formula",
     "القانون المجمع",
     "M = W ÷ (MW × V in liters)",
     "المولارية = الوزن ÷ (الكتلة المولية × الحجم باللتر)"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Convert the volume: V in liters = mL ÷ 1000",
     "حوّل الحجم: اللتر = الملليلتر ÷ 1000"
    ],
    [
     "Find the moles: n = W ÷ MW",
     "هات المولات: n = W ÷ MW"
    ],
    [
     "Divide: M = n ÷ V in liters",
     "اقسم: المولارية = n ÷ الحجم باللتر"
    ],
    [
     "Write the unit with the answer: mol/L",
     "اكتب الوحدة مع الإجابة: مول لكل لتر"
    ],
    [
     "Example: 5.85 g NaCl in 500 mL with MW 58.5 gives 0.1 mol in 0.5 L = 0.2 M",
     "مثال: 5.85 جرام ملح في 500 مل بكتلة مولية 58.5 تعطي 0.1 مول في 0.5 لتر = 0.2 مولار"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "The volume is always the volume of the whole solution, in liters, not milliliters of water added.",
   "ar": "الحجم دايمًا حجم المحلول كله باللتر، مش ملليلترات الماء المضافة."
  },
  {
   "t": "h",
   "en": "Molality",
   "ar": "المولالية"
  },
  {
   "t": "defs",
   "items": [
    [
     "Molality m",
     "المولالية",
     "The number of moles of solute in one kilogram of SOLVENT · unit mol/kg",
     "عدد مولات المذاب في كيلوجرام واحد من المذيب · والوحدة مول لكل كيلوجرام"
    ],
    [
     "The symbols",
     "الرموز",
     "m is molality, n is moles, s is the mass of solvent in kg, W the solute weight and MW its molar mass",
     "m المولالية، وn المولات، وs كتلة المذيب بالكيلوجرام، وW وزن المذاب وMW كتلته المولية"
    ],
    [
     "The combined formula",
     "القانون المجمع",
     "m = W ÷ (MW × s in kg)",
     "المولالية = الوزن ÷ (الكتلة المولية × كتلة المذيب بالكيلوجرام)"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "18 g glucose with MW 180 gives 0.1 mol",
     "18 جرام جلوكوز بكتلة مولية 180 تعطي 0.1 مول"
    ],
    [
     "200 g of water is 200 ÷ 1000 = 0.2 kg of solvent",
     "200 جرام ماء = 0.2 كيلوجرام مذيب"
    ],
    [
     "m = 0.1 ÷ 0.2 = 0.5 mol/kg",
     "المولالية = 0.1 ÷ 0.2 = 0.5 مول لكل كيلوجرام"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Molarity M",
    "Molality m"
   ],
   "headAr": [
    "المولارية",
    "المولالية"
   ],
   "rows": [
    [
     "M = n ÷ V in liters",
     "m = n ÷ s in kilograms",
     "المولارية = n ÷ الحجم باللتر",
     "المولالية = n ÷ كتلة المذيب بالكيلوجرام"
    ],
    [
     "Divides by the volume of the whole solution",
     "Divides by the mass of the solvent alone",
     "القسمة على حجم المحلول كله",
     "القسمة على كتلة المذيب لوحده"
    ],
    [
     "Unit mol/L",
     "Unit mol/kg",
     "الوحدة مول لكل لتر",
     "الوحدة مول لكل كيلوجرام"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Percentage concentration",
   "ar": "التركيز المئوي"
  },
  {
   "t": "cmp",
   "head": [
    "Type",
    "What makes 100"
   ],
   "headAr": [
    "النوع",
    "اللي بيساوي 100"
   ],
   "rows": [
    [
     "% w/v",
     "Grams of solute per 100 mL of solution · 10 g NaCl in 100 mL gives 10%",
     "وزن/حجم",
     "جرام مذاب لكل 100 مل محلول · 10 جرام في 100 مل تعطي 10%"
    ],
    [
     "% v/v",
     "mL of solute per 100 mL of solution · 30 mL ethanol with 70 mL water gives 30%",
     "حجم/حجم",
     "مل مذاب لكل 100 مل محلول · 30 مل إيثانول مع 70 مل ماء تعطي 30%"
    ],
    [
     "% w/w",
     "Grams of solute per 100 g of solution · 5 g NaCl in 100 g gives 5%",
     "وزن/وزن",
     "جرام مذاب لكل 100 جرام محلول · 5 جرام في 100 جرام تعطي 5%"
    ]
   ]
  },
  {
   "t": "fig",
   "src": "cs3-lab.jpg",
   "cap": "Beakers of known volume: the volume in every formula is measured, not guessed.",
   "capAr": "بيشرات بحجوم معروفة: الحجم في كل قانون بيتقاس مش بيتخمّن."
  },
  {
   "t": "warn",
   "en": "For % w/v the bottom is 100 mL of solution, not 100 mL of solvent; the solvent only fills the rest.",
   "ar": "في وزن/حجم المقام 100 مل محلول مش 100 مل مذيب، والمذيب بيكمل الباقي بس."
  },
  {
   "t": "h",
   "en": "Formula bank",
   "ar": "بنك القوانين"
  },
  {
   "t": "defs",
   "items": [
    [
     "Moles from weight",
     "المولات من الوزن",
     "n = W ÷ MW",
     "المواد = الوزن ÷ الكتلة المولية"
    ],
    [
     "Molarity",
     "المولارية",
     "M = n ÷ V in liters = W ÷ (MW × V)",
     "المولارية = n ÷ الحجم باللتر"
    ],
    [
     "Molality",
     "المولالية",
     "m = n ÷ s in kg = W ÷ (MW × s)",
     "المولالية = n ÷ كتلة المذيب بالكيلوجرام"
    ],
    [
     "% w/v",
     "وزن/حجم",
     "(grams of solute ÷ mL of solution) × 100",
     "(جرام المذاب ÷ مل المحلول) × 100"
    ],
    [
     "% v/v",
     "حجم/حجم",
     "(mL of solute ÷ mL of solution) × 100",
     "(مل المذاب ÷ مل المحلول) × 100"
    ],
    [
     "% w/w",
     "وزن/وزن",
     "(grams of solute ÷ grams of solution) × 100",
     "(جرام المذاب ÷ جرام المحلول) × 100"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Mixing qualitative with quantitative",
   "Qualitative asks what is present; quantitative asks how much.",
   "النوعي بيسأل إيه الموجود، والكمي قد إيه."
  ],
  [
   "Swapping solute and solvent",
   "The solute is dissolved; the solvent does the dissolving.",
   "المذاب بيدوب والمذيب بيذيّب."
  ],
  [
   "Putting milliliters into the molarity formula",
   "V must be in liters: divide mL by 1000 first.",
   "الحجم لازم باللتر: اقسم الملليلتر على 1000 الأول."
  ],
  [
   "Dividing molality by solution volume",
   "Molality divides by the mass of solvent in kilograms.",
   "المولالية بتقسم على كتلة المذيب بالكيلوجرام."
  ],
  [
   "Using 100 mL of solvent for % w/v",
   "The bottom is 100 mL of the whole solution.",
   "المقام 100 مل من المحلول كله."
  ],
  [
   "Forgetting the times 100",
   "Every percentage multiplies the ratio by 100.",
   "كل نسبة مئوية بتضرب النسبة في 100."
  ]
 ],
 "flash": [
  [
   "What does analytical chemistry do?",
   "الكيمياء التحليلية بتعمل إيه؟",
   "It identifies and determines the chemical composition of substances.",
   "بتعرّف وتحدد التركيب الكيميائي للمواد."
  ],
  [
   "Which analysis answers how much?",
   "أنهي تحليل بيجاوب قد إيه؟",
   "Quantitative analysis.",
   "التحليل الكمي."
  ],
  [
   "What is molarity?",
   "إيه هي المولارية؟",
   "Moles of solute per liter of solution, unit mol/L.",
   "مولات المذاب لكل لتر محلول، والوحدة مول لكل لتر."
  ],
  [
   "What is molality?",
   "إيه هي المولالية؟",
   "Moles of solute per kilogram of solvent, unit mol/kg.",
   "مولات المذاب لكل كيلوجرام مذيب."
  ],
  [
   "How do you find moles from weight?",
   "إزاي تجيب المولات من الوزن؟",
   "n = W ÷ MW.",
   "المواد = الوزن ÷ الكتلة المولية."
  ],
  [
   "Which percentage uses grams for both sides?",
   "أنهي نسبة مئوية بالجرام على الجانبين؟",
   "% w/w: grams of solute per 100 g of solution.",
   "وزن/وزن: جرام مذاب لكل 100 جرام محلول."
  ]
 ],
 "quiz": [
  {
   "q": "Identification of glucose in a sample is",
   "qAr": "التعرف على الجلوكوز في عينة هو",
   "opts": [
    "molality",
    "molarity",
    "quantitative analysis",
    "qualitative analysis"
   ],
   "optAr": [
    "مولالية",
    "مولارية",
    "تحليل كمي",
    "تحليل نوعي"
   ],
   "a": 3,
   "ex": "It identifies what is present, which is qualitative.",
   "exAr": "بيعرف إيه الموجود، وده نوعي."
  },
  {
   "q": "Molarity is moles of solute per",
   "qAr": "المولارية مولات المذاب لكل",
   "opts": [
    "liter of solution",
    "100 g of solution",
    "liter of solvent",
    "kilogram of solvent"
   ],
   "optAr": [
    "لتر محلول",
    "100 جرام محلول",
    "لتر مذيب",
    "كيلوجرام مذيب"
   ],
   "a": 0,
   "ex": "The denominator is the volume of the whole solution in liters.",
   "exAr": "المقام حجم المحلول كله باللتر."
  },
  {
   "q": "5.85 g NaCl (MW 58.5) in 500 mL of solution gives",
   "qAr": "5.85 جرام ملح (58.5) في 500 مل محلول تعطي",
   "opts": [
    "2 M",
    "0.1 M",
    "0.2 M",
    "0.02 M"
   ],
   "optAr": [
    "2 مولار",
    "0.1 مولار",
    "0.2 مولار",
    "0.02 مولار"
   ],
   "a": 2,
   "ex": "0.1 mol in 0.5 L gives 0.2 M.",
   "exAr": "0.1 مول في 0.5 لتر = 0.2 مولار."
  },
  {
   "q": "18 g glucose (MW 180) in 200 g water gives molality",
   "qAr": "18 جرام جلوكوز (180) في 200 جرام ماء تعطي مولالية",
   "opts": [
    "0.5 mol/kg",
    "2 mol/kg",
    "0.1 mol/kg",
    "0.9 mol/kg"
   ],
   "optAr": [
    "0.5 مول لكل كيلوجرام",
    "2 مول لكل كيلوجرام",
    "0.1 مول لكل كيلوجرام",
    "0.9 مول لكل كيلوجرام"
   ],
   "a": 0,
   "ex": "0.1 mol over 0.2 kg of solvent gives 0.5 mol/kg.",
   "exAr": "0.1 مول على 0.2 كيلوجرام = 0.5."
  },
  {
   "q": "10 g NaCl in 100 mL of solution is",
   "qAr": "10 جرام ملح في 100 مل محلول تعني",
   "opts": [
    "10% w/w",
    "10% v/v",
    "1% w/v",
    "10% w/v"
   ],
   "optAr": [
    "10% وزن/وزن",
    "10% حجم/حجم",
    "1% وزن/حجم",
    "10% وزن/حجم"
   ],
   "a": 3,
   "ex": "Grams per 100 mL of solution is % w/v.",
   "exAr": "جرام لكل 100 مل محلول هي وزن/حجم."
  },
  {
   "q": "30 mL ethanol with 70 mL water gives",
   "qAr": "30 مل إيثانول مع 70 مل ماء تعطي",
   "opts": [
    "70% v/v",
    "30% v/v",
    "3% v/v",
    "30% w/v"
   ],
   "optAr": [
    "70% حجم/حجم",
    "30% حجم/حجم",
    "3% حجم/حجم",
    "30% وزن/حجم"
   ],
   "a": 1,
   "ex": "Volume of solute over total volume times 100.",
   "exAr": "حجم المذاب على الحجم الكلي في 100."
  }
 ]
},
"chem-s4": {
 "titleAr": "الكيمياء التحليلية — سكشن 2: رحلة التركيز",
 "detail": "Analytical Chemistry Section 2, Concentration Quest: normality with equivalent weight and n-factor, worked examples, PPM with its three laws, strength in g/L and the conversions between PPM and strength",
 "blocks": [
  {
   "t": "lead",
   "en": "Concentration Quest: the three units the file explains in detail — normality with its equivalent weight and n-factor, PPM with its three laws, and strength in grams per litre — each with its formula, its worked examples and the ladder that converts between them.",
   "ar": "رحلة التركيز: التلات وحدات اللي الملف بيشرحها بالتفصيل — النورمالية بوزنها المكافئ و n-factor، والـ PPM بقوانينه التلاتة، والقوة بالجرام لكل لتر — كل واحدة بقانونها وأمثلتها المحلولة والسلّم اللي بيحوّل بينهم."
  },
  {
   "t": "h",
   "en": "What concentration means",
   "ar": "يعني إيه تركيز"
  },
  {
   "t": "defs",
   "items": [
    [
     "Concentration",
     "التركيز",
     "The amount of solute dissolved in a specific amount of solution",
     "كمية المذاب المذابة في كمية محددة من المحلول"
    ],
    [
     "Solute and solution",
     "المذاب والمحلول",
     "The solute is what is dissolved · the solution is what it is dissolved in · solute on top, solution below, in every law today",
     "المذاب هو اللي بيتدوّب · والمحلول هو اللي بيتدوّب فيه · المذاب فوق والمحلول تحت في كل قانون النهارده"
    ],
    [
     "Six ways to say it",
     "ست طرق للتعبير",
     "Molarity M · molality · percentage · normality N · PPM · strength g/L",
     "المولارية · المولالية · النسبة المئوية · النورمالية · جزء في المليون · القوة"
    ],
    [
     "What the file explains in detail",
     "اللي الملف بيشرحه بالتفصيل",
     "Normality, PPM and strength · molarity appears inside the examples · molality and percentage are only named",
     "النورمالية والـ PPM والقوة · والمولارية بتيجي جوه الأمثلة · والمولالية والنسبة المئوية بالاسم بس"
    ]
   ]
  },
  {
   "t": "fig",
   "src": "cs4-b.jpg",
   "cap": "A volumetric flask: the volume of the solution is measured to the mark, so concentration compares the solute to a known amount.",
   "capAr": "دورق حجمي: حجم المحلول بيتقاس عند العلامة، فالتركيز بيقارن المذاب بكمية معروفة."
  },
  {
   "t": "h",
   "en": "Normality",
   "ar": "النورمالية"
  },
  {
   "t": "defs",
   "items": [
    [
     "Normality N",
     "النورمالية",
     "The number of gram-equivalents of solute in one litre of solution · unit N or eq/L",
     "عدد المكافئات الجرامية من المذاب في لتر واحد من المحلول · والوحدة N أو مكافئ/لتر"
    ],
    [
     "Equivalent weight",
     "الوزن المكافئ",
     "The mass of a substance that combines with, or reacts with, a fixed amount of another substance · unit g/eq",
     "كتلة المادة اللي بتتحد أو بتتفاعل مع كمية ثابتة من مادة تانية · والوحدة جم/مكافئ"
    ],
    [
     "n-factor",
     "معامل التكافؤ",
     "The number of replaceable H+ or OH- ions, or electrons exchanged, per molecule or formula unit in a specific reaction",
     "عدد أيونات الهيدروجين أو الهيدروكسيد القابلة للتبدل، أو الإلكترونات المتبادلة، لكل جزيء في تفاعل معين"
    ],
    [
     "Number of equivalents",
     "عدد المكافئات",
     "The weight of the solute divided by its equivalent weight · a pure number, no unit",
     "وزن المذاب مقسوم على وزنه المكافئ · رقم بس من غير وحدة"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Equivalent weight = molecular weight ÷ n-factor",
     "الوزن المكافئ = الوزن الجزيئي ÷ n-factor"
    ],
    [
     "Number of equivalents = weight ÷ equivalent weight",
     "عدد المكافئات = الوزن ÷ الوزن المكافئ"
    ],
    [
     "Convert the volume to litres: mL ÷ 1000",
     "حوّل الحجم للتر: الملليلتر ÷ 1000"
    ],
    [
     "Normality = equivalents ÷ volume in litres",
     "النورمالية = المكافئات ÷ الحجم باللتر"
    ],
    [
     "Shortcut: N = M × n-factor, when the molarity is given",
     "الطريق السريع: النورمالية = المولارية × n-factor لو المولارية معطاة"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "The n-factor depends on the reaction, so normality is reaction-dependent: the same substance can have a different n-factor, and a different N, in another reaction.",
   "ar": "الـ n-factor بيتحدد حسب التفاعل، فالنورمالية بتعتمد على التفاعل: نفس المادة ممكن يبقى ليها n-factor مختلف، ونورمالية مختلفة، في تفاعل تاني."
  },
  {
   "t": "cmp",
   "head": [
    "Equivalent weight",
    "Number of equivalents"
   ],
   "headAr": [
    "الوزن المكافئ",
    "عدد المكافئات"
   ],
   "rows": [
    [
     "Mass per one equivalent, in g/eq",
     "How many equivalents there are, a pure number",
     "كتلة المكافئ الواحد بالجرام لكل مكافئ",
     "عدد المكافئات، رقم بس من غير وحدة"
    ],
    [
     "Eq.Wt = molecular weight ÷ n-factor",
     "Equivalents = weight ÷ Eq.Wt",
     "الوزن المكافئ = الوزن الجزيئي ÷ n-factor",
     "المكافئات = الوزن ÷ الوزن المكافئ"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Worked examples",
   "ar": "الأمثلة المحلولة"
  },
  {
   "t": "steps",
   "items": [
    [
     "Example 1 · H2SO4 with H = 1, S = 32, O = 16: molecular weight = 32 + 2 + 64 = 98 g/mol",
     "مثال 1 · حمض الكبريتيك بـ H = 1 وS = 32 وO = 16: الوزن الجزيئي = 98 جم/مول"
    ],
    [
     "n-factor of H2SO4 = 2, because it gives two H+",
     "n-factor = 2 لأنه بيدّي أيونين هيدروجين"
    ],
    [
     "Eq.Wt = 98 ÷ 2 = 49 g/eq",
     "الوزن المكافئ = 98 ÷ 2 = 49 جم/مكافئ"
    ],
    [
     "Equivalents = 49 ÷ 49 = 1 equivalent",
     "عدد المكافئات = 49 ÷ 49 = 1"
    ],
    [
     "N = 1 ÷ 1 L = 1 N · the file used a volume of 1 L",
     "النورمالية = 1 ÷ 1 لتر = 1 N · والملف استخدم حجم 1 لتر"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Example 2 · 37 g of Ca(OH)2 in 500 mL, molecular weight 74, n-factor 2",
     "مثال 2 · 37 جم هيدروكسيد كالسيوم في 500 مل، الوزن الجزيئي 74 و n-factor 2"
    ],
    [
     "Eq.Wt = 74 ÷ 2 = 37 g/eq",
     "الوزن المكافئ = 74 ÷ 2 = 37 جم/مكافئ"
    ],
    [
     "Equivalents = 37 ÷ 37 = 1",
     "عدد المكافئات = 37 ÷ 37 = 1"
    ],
    [
     "Volume = 500 ÷ 1000 = 0.5 L",
     "الحجم = 500 ÷ 1000 = 0.5 لتر"
    ],
    [
     "N = 1 ÷ 0.5 = 2 N",
     "النورمالية = 1 ÷ 0.5 = 2 N"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Question · 7.4 g of Ca(OH)2 made up to 500 mL, molecular weight 74, n-factor 2: find M then N",
     "سؤال · 7.4 جم في 500 مل، الوزن الجزيئي 74 و n-factor 2: احسب المولارية ثم النورمالية"
    ],
    [
     "Moles = 7.4 ÷ 74 = 0.1 mol",
     "عدد المولات = 7.4 ÷ 74 = 0.1 مول"
    ],
    [
     "M = 0.1 ÷ 0.5 L = 0.2 mol/L",
     "المولارية = 0.1 ÷ 0.5 = 0.2 مول/لتر"
    ],
    [
     "N = M × n-factor = 0.2 × 2 = 0.4 N",
     "النورمالية = 0.2 × 2 = 0.4 N"
    ],
    [
     "Second route: Eq.Wt = 37, equivalents = 7.4 ÷ 37 = 0.2, N = 0.2 ÷ 0.5 = 0.4 N, the same answer",
     "الطريق التاني: الوزن المكافئ 37، والمكافئات 0.2، والنورمالية 0.4، نفس الإجابة"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Two gaps in the file worth asking the instructor about: example 1 gives the weight 49 with no unit, and its third step uses a volume of 1 L that the problem never states.",
   "ar": "نقطتين في الملف تستاهلوا سؤال المدرّس: مثال 1 بيقول الوزن 49 من غير وحدة، وخطوته التالتة بتستخدم حجم 1 لتر والمسألة مش ذكراه."
  },
  {
   "t": "h",
   "en": "PPM",
   "ar": "جزء في المليون"
  },
  {
   "t": "defs",
   "items": [
    [
     "PPM",
     "جزء في المليون",
     "Very small concentrations: the number of parts of solute in one million parts of solution",
     "تراكيز صغيرة جداً: عدد أجزاء المذاب في كل مليون جزء من المحلول"
    ],
    [
     "The law with masses",
     "القانون بالكتلتين",
     "PPM = (mass of solute ÷ mass of solution) × 10^6 · both masses in the same unit",
     "جزء في المليون = (كتلة المذاب ÷ كتلة المحلول) × مليون · والكتلتين بنفس الوحدة"
    ],
    [
     "The note to remember",
     "الملحوظة اللي تتحفظ",
     "1 PPM = 1 mg/L, so a PPM value also reads as milligrams of solute per litre",
     "1 PPM = 1 مللي جرام/لتر، فقيمة الـ PPM تتقرا كمان مللي جرام مذاب في اللتر"
    ],
    [
     "From molarity",
     "من المولارية",
     "PPM = M × molecular weight × 1000",
     "جزء في المليون = المولارية × الوزن الجزيئي × 1000"
    ],
    [
     "From normality",
     "من النورمالية",
     "PPM = N × equivalent weight × 1000",
     "جزء في المليون = النورمالية × الوزن المكافئ × 1000"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "If the question gives",
    "Use"
   ],
   "headAr": [
    "لو المسألة ادّتك",
    "استخدم"
   ],
   "rows": [
    [
     "Mass of solute and mass of solution",
     "PPM = (solute ÷ solution) × 10^6",
     "كتلة المذاب وكتلة المحلول",
     "اقسم الكتلتين واضرب في مليون"
    ],
    [
     "Molarity and molecular weight",
     "PPM = M × molecular weight × 1000",
     "المولارية والوزن الجزيئي",
     "اضرب في الوزن الجزيئي ثم في ألف"
    ],
    [
     "Normality and equivalent weight",
     "PPM = N × equivalent weight × 1000",
     "النورمالية والوزن المكافئ",
     "اضرب في الوزن المكافئ ثم في ألف"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Example 1 · 2 mg of salt in 1 kg of solution: 1 kg = 10^6 mg",
     "مثال 1 · 2 مللي جرام ملح في 1 كيلوجرام محلول: الكيلو = مليون مللي جرام"
    ],
    [
     "PPM = (2 ÷ 10^6) × 10^6 = 2 PPM",
     "جزء في المليون = (2 ÷ مليون) × مليون = 2"
    ],
    [
     "Example 2 · NaOH with M = 0.01 and molecular weight 40: PPM = 0.01 × 40 × 1000 = 400 PPM",
     "مثال 2 · هيدروكسيد صوديوم مولاريته 0.01 ووزنه الجزيئي 40: الناتج 400"
    ],
    [
     "Example 3 · H2SO4 with N = 0.5 and Eq.Wt 49: PPM = 0.5 × 49 × 1000 = 24500 PPM",
     "مثال 3 · حمض كبريتيك نورماليته 0.5 ووزنه المكافئ 49: الناتج 24500"
    ]
   ]
  },
  {
   "t": "fig",
   "src": "cs4-d.jpg",
   "cap": "Sodium hydroxide pellets: the solute of the PPM and strength examples.",
   "capAr": "حبيبات هيدروكسيد الصوديوم: المذاب في أمثلة الـ PPM والقوة."
  },
  {
   "t": "h",
   "en": "Strength",
   "ar": "القوة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Strength",
     "القوة",
     "The mass of solute in grams present in one litre of solution · unit g/L",
     "كتلة المذاب بالجرام الموجودة في لتر واحد من المحلول · والوحدة جم/لتر"
    ],
    [
     "The law",
     "القانون",
     "Strength = mass in grams ÷ volume in litres",
     "القوة = الكتلة بالجرام ÷ الحجم باللتر"
    ],
    [
     "Strength from PPM",
     "القوة من الـ PPM",
     "Divide the PPM by 1000",
     "اقسم الـ PPM على 1000"
    ],
    [
     "PPM from strength",
     "الـ PPM من القوة",
     "Multiply the strength by 1000",
     "اضرب القوة في 1000"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Example · 20 g of NaOH made up to a final volume of 1 L",
     "مثال · 20 جم هيدروكسيد صوديوم اتكمّلوا لحجم نهائي 1 لتر"
    ],
    [
     "Strength = 20 ÷ 1 = 20 g/L",
     "القوة = 20 ÷ 1 = 20 جم/لتر"
    ],
    [
     "Example · a solution of 500 PPM: strength = 500 ÷ 1000 = 0.5 g/L",
     "مثال · محلول 500 جزء في المليون: القوة = 500 ÷ 1000 = 0.5 جم/لتر"
    ],
    [
     "The other way: strength 2 g/L gives PPM = 2 × 1000 = 2000 PPM",
     "والعكس: قوة 2 جم/لتر تعطي 2000 جزء في المليون"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "PPM",
    "Strength"
   ],
   "headAr": [
    "جزء في المليون",
    "القوة"
   ],
   "rows": [
    [
     "Milligrams of solute per litre",
     "Grams of solute per litre",
     "مللي جرام مذاب في اللتر",
     "جرام مذاب في اللتر"
    ],
    [
     "To strength: divide by 1000",
     "To PPM: multiply by 1000",
     "للقوة: اقسم على ألف",
     "للـ PPM: اضرب في ألف"
    ],
    [
     "The larger number of the two",
     "The smaller number of the two",
     "الرقم الأكبر من الاتنين",
     "الرقم الأصغر من الاتنين"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Formula bank",
   "ar": "بنك القوانين"
  },
  {
   "t": "defs",
   "items": [
    [
     "Equivalent weight",
     "الوزن المكافئ",
     "Eq.Wt = molecular weight ÷ n-factor",
     "الوزن الجزيئي ÷ n-factor"
    ],
    [
     "Number of equivalents",
     "عدد المكافئات",
     "weight ÷ Eq.Wt",
     "الوزن ÷ الوزن المكافئ"
    ],
    [
     "Normality",
     "النورمالية",
     "N = equivalents ÷ volume in litres",
     "المكافئات ÷ الحجم باللتر"
    ],
    [
     "Normality from molarity",
     "النورمالية من المولارية",
     "N = M × n-factor",
     "المولارية × n-factor"
    ],
    [
     "PPM",
     "جزء في المليون",
     "(mass of solute ÷ mass of solution) × 10^6 · or M × molecular weight × 1000 · or N × Eq.Wt × 1000",
     "الكتلتين × مليون · أو المولارية × الوزن الجزيئي × 1000 · أو النورمالية × الوزن المكافئ × 1000"
    ],
    [
     "Strength",
     "القوة",
     "mass in grams ÷ volume in litres · g/L · strength = PPM ÷ 1000",
     "الكتلة ÷ الحجم · والقوة = الـ PPM ÷ 1000"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Most mistakes come from the units: mg/L and g/L differ by 1000, and g/eq is a mass while the number of equivalents is a plain number.",
   "ar": "أغلب الغلط بييجي من الوحدات: المللي جرام لكل لتر والجرام لكل لتر بيفرقوا ألف، والوزن المكافئ كتلة بينما عدد المكافئات رقم عادي."
  }
 ],
 "mistakes": [
  [
   "Putting milliliters into the normality law",
   "The volume must be in litres: divide mL by 1000 first.",
   "الحجم لازم باللتر: اقسم الملليلتر على 1000 الأول."
  ],
  [
   "Taking n-factor as a constant",
   "It depends on the reaction, so the same substance can give another N.",
   "بيتحدد حسب التفاعل، فنفس المادة ممكن تدّي نورمالية تانية."
  ],
  [
   "Swapping Eq.Wt with the number of equivalents",
   "Eq.Wt is a mass in g/eq; the equivalents are a count.",
   "الوزن المكافئ كتلة، والمكافئات عدد."
  ],
  [
   "Mixing mg/L with g/L",
   "Strength in g/L is the PPM divided by 1000.",
   "القوة بالجرام لكل لتر هي الـ PPM على ألف."
  ],
  [
   "Multiplying by 1000 in the wrong direction",
   "PPM to strength divides; strength to PPM multiplies.",
   "من الـ PPM للقوة نقسم، ومن القوة للـ PPM نضرب."
  ],
  [
   "Using the mass law with two different units",
   "Both masses must be in the same unit before dividing.",
   "الكتلتين لازم بنفس الوحدة قبل القسمة."
  ]
 ],
 "flash": [
  [
   "What is normality?",
   "إيه هي النورمالية؟",
   "Gram-equivalents of solute per litre of solution, unit N or eq/L.",
   "المكافئات الجرامية للمذاب في لتر محلول."
  ],
  [
   "How do you get the equivalent weight?",
   "إزاي تجيب الوزن المكافئ؟",
   "Molecular weight divided by the n-factor.",
   "الوزن الجزيئي على n-factor."
  ],
  [
   "What is the n-factor?",
   "إيه هو الـ n-factor؟",
   "The replaceable H+ or OH-, or the electrons exchanged, per unit in a reaction.",
   "أيونات الهيدروجين أو الهيدروكسيد القابلة للتبدل أو الإلكترونات في التفاعل."
  ],
  [
   "What does 1 PPM equal?",
   "واحد PPM يساوي إيه؟",
   "1 mg/L.",
   "1 مللي جرام/لتر."
  ],
  [
   "How do you get PPM from molarity?",
   "إزاي تجيب الـ PPM من المولارية؟",
   "PPM = M × molecular weight × 1000.",
   "المولارية × الوزن الجزيئي × 1000."
  ],
  [
   "How do you get strength from PPM?",
   "إزاي تجيب القوة من الـ PPM؟",
   "Strength = PPM ÷ 1000, in g/L.",
   "الـ PPM ÷ 1000، والوحدة جم/لتر."
  ]
 ],
 "quiz": [
  {
   "q": "Normality counts, per litre of solution",
   "qAr": "النورمالية بتعدّ، في لتر المحلول",
   "opts": [
    "gram-equivalents",
    "moles",
    "millilitres",
    "grams"
   ],
   "optAr": [
    "مكافئات جرامية",
    "مولات",
    "ملليلترات",
    "جرامات"
   ],
   "a": 0,
   "ex": "The definition counts gram-equivalents.",
   "exAr": "التعريف بيعد المكافئات الجرامية."
  },
  {
   "q": "Eq.Wt of Ca(OH)2 with molecular weight 74 and n-factor 2 is",
   "qAr": "الوزن المكافئ لهيدروكسيد الكالسيوم بوزن جزيئي 74 و n-factor 2",
   "opts": [
    "37 g/eq",
    "74 g/eq",
    "18.5 g/eq",
    "148 g/eq"
   ],
   "optAr": [
    "37 جم/مكافئ",
    "74 جم/مكافئ",
    "18.5 جم/مكافئ",
    "148 جم/مكافئ"
   ],
   "a": 0,
   "ex": "74 divided by 2 gives 37.",
   "exAr": "74 على 2 يساوي 37."
  },
  {
   "q": "A solution with M = 0.2 and n-factor 2 has normality",
   "qAr": "محلول مولاريته 0.2 و n-factor 2 نورماليته",
   "opts": [
    "0.4 N",
    "2 N",
    "0.1 N",
    "4 N"
   ],
   "optAr": [
    "0.4 N",
    "2 N",
    "0.1 N",
    "4 N"
   ],
   "a": 0,
   "ex": "N = M × n-factor = 0.4 N.",
   "exAr": "النورمالية = 0.2 × 2 = 0.4."
  },
  {
   "q": "1 PPM equals",
   "qAr": "واحد جزء في المليون يساوي",
   "opts": [
    "1 mol/L",
    "1 N",
    "1 g/L",
    "1 mg/L"
   ],
   "optAr": [
    "1 مول/لتر",
    "1 N",
    "1 جم/لتر",
    "1 مللي جرام/لتر"
   ],
   "a": 3,
   "ex": "1 PPM = 1 mg/L, which is the same as 0.001 g/L.",
   "exAr": "واحد PPM = واحد مللي جرام لكل لتر."
  },
  {
   "q": "NaOH with M = 0.01 and molecular weight 40 gives PPM",
   "qAr": "هيدروكسيد صوديوم مولاريته 0.01 ووزنه الجزيئي 40 يعطي",
   "opts": [
    "4000 PPM",
    "4 PPM",
    "40 PPM",
    "400 PPM"
   ],
   "optAr": [
    "4000",
    "4",
    "40",
    "400"
   ],
   "a": 3,
   "ex": "0.01 × 40 × 1000 = 400 PPM.",
   "exAr": "0.01 × 40 × 1000 = 400."
  },
  {
   "q": "A solution of 500 PPM has strength",
   "qAr": "محلول 500 جزء في المليون قوته",
   "opts": [
    "500 g/L",
    "50 g/L",
    "5 g/L",
    "0.5 g/L"
   ],
   "optAr": [
    "500 جم/لتر",
    "50 جم/لتر",
    "5 جم/لتر",
    "0.5 جم/لتر"
   ],
   "a": 3,
   "ex": "Strength = PPM ÷ 1000 = 0.5 g/L.",
   "exAr": "القوة = 500 ÷ 1000 = 0.5."
  }
 ]
},
"chem-q1": {
 "titleAr": "شعاب الحلول — بنك أسئلة الكيمياء",
 "detail": "The Answer Reef: every question of the sheet solved — 34 MCQ on carbohydrates, acids and concentration units, 9 distinguish-between pairs, 2 calculation problems, and the one-page test table",
 "blocks": [
  {
   "t": "lead",
   "en": "The Answer Reef: every question of the sheet solved from the four section decks. 34 multiple choice, 9 “how do you distinguish between” pairs and 2 calculation problems. Each card keeps its options and hides the answer until you tap it, so you can try first and compare after.",
   "ar": "شعاب الحلول: كل أسئلة الشيت محلولة من شرح الأربع سكاشن. 34 سؤال اختيار و9 أسئلة تفرقة ومسألتين حساب. كل كارت فيه اختياراته والإجابة مخفية لحد ما تضغط عليه، فجرّب الأول وقارن بعدها."
  },
  {
   "t": "h",
   "en": "How this sheet works",
   "ar": "الشيت بيشتغل إزاي"
  },
  {
   "t": "steps",
   "items": [
    [
     "Read the question and choose your answer before tapping",
     "اقرأ السؤال واختار إجابتك قبل ما تضغط"
    ],
    [
     "Tap the card to open the answer with its reason",
     "اضغط على الكارت تفتح الإجابة وسببها"
    ],
    [
     "The green option is the correct one in the source deck",
     "الاختيار الأخضر هو الصح في الملف"
    ],
    [
     "Work through the calculation problems with a pen, step by step",
     "حل المسائل بالقلم خطوة خطوة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Part 1 · MCQ: carbohydrates and their tests",
   "ar": "الجزء 1 · اختيار: الكربوهيدرات واختباراتها"
  },
  {
   "t": "qa",
   "n": 1,
   "q": "All disaccharides are reducing agents except",
   "qAr": "كل السكريات الثنائية عوامل مختزلة ما عدا",
   "given": "",
   "opts": [
    [
     "A",
     "Lactose",
     "لاكتوز"
    ],
    [
     "B",
     "Maltose",
     "مالتوز"
    ],
    [
     "C",
     "Sucrose",
     "سكروز"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · Sucrose",
   "ex": "Sucrose is the only non-reducing sugar: it is not oxidised, so no coloured precipitate.",
   "exAr": "السكروز هو السكر الوحيد غير المختزل، مبيتأكسدش فمش بيدّي راسب ملوّن."
  },
  {
   "t": "qa",
   "n": 2,
   "q": "Sucrose is made up of",
   "qAr": "السكروز بيتكوّن من",
   "given": "",
   "opts": [
    [
     "A",
     "Glucose + fructose",
     "جلوكوز + فركتوز"
    ],
    [
     "B",
     "Galactose + glucose",
     "جالاكتوز + جلوكوز"
    ],
    [
     "C",
     "Glucose + glucose",
     "جلوكوز + جلوكوز"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Glucose + fructose",
   "ex": "Sucrose = glucose + fructose.",
   "exAr": "سكروز = جلوكوز + فركتوز."
  },
  {
   "t": "qa",
   "n": 3,
   "q": "Lactose is made up of",
   "qAr": "اللاكتوز بيتكوّن من",
   "given": "",
   "opts": [
    [
     "A",
     "Glucose + fructose",
     "جلوكوز + فركتوز"
    ],
    [
     "B",
     "Galactose + glucose",
     "جالاكتوز + جلوكوز"
    ],
    [
     "C",
     "Glucose + glucose",
     "جلوكوز + جلوكوز"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Galactose + glucose",
   "ex": "Lactose = glucose + galactose.",
   "exAr": "لاكتوز = جلوكوز + جالاكتوز."
  },
  {
   "t": "qa",
   "n": 4,
   "q": "Maltose is made up of",
   "qAr": "المالتوز بيتكوّن من",
   "given": "",
   "opts": [
    [
     "A",
     "Glucose + fructose",
     "جلوكوز + فركتوز"
    ],
    [
     "B",
     "Galactose + glucose",
     "جالاكتوز + جلوكوز"
    ],
    [
     "C",
     "Glucose + glucose",
     "جلوكوز + جلوكوز"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · Glucose + glucose",
   "ex": "Maltose is two glucose units.",
   "exAr": "مالتوز = وحدتين جلوكوز."
  },
  {
   "t": "qa",
   "n": 5,
   "q": "Molish test is used as an identification test for",
   "qAr": "اختبار موليش بيستخدم كاختبار تعرّف على",
   "given": "",
   "opts": [
    [
     "A",
     "Carbohydrates",
     "كربوهيدرات"
    ],
    [
     "B",
     "Proteins",
     "بروتينات"
    ],
    [
     "C",
     "Lipids",
     "دهون"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Carbohydrates",
   "ex": "Molish is the general test for carbohydrates; a violet ring is positive.",
   "exAr": "موليش هو الاختبار العام للكربوهيدرات، والحلقة البنفسجية معناها موجب."
  },
  {
   "t": "qa",
   "n": 6,
   "q": "In Molish test a violet ring appears. This indicates the presence of",
   "qAr": "في اختبار موليش ظهرت حلقة بنفسجية. ده معناه وجود",
   "given": "",
   "opts": [
    [
     "A",
     "Carbohydrates",
     "كربوهيدرات"
    ],
    [
     "B",
     "Proteins",
     "بروتينات"
    ],
    [
     "C",
     "Lipids",
     "دهون"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Carbohydrates",
   "ex": "The violet ring is the positive stamp of Molish.",
   "exAr": "الحلقة البنفسجية علامة موجب في موليش."
  },
  {
   "t": "qa",
   "n": 7,
   "q": "In Molish test the result is negative. This indicates that the unknown is",
   "qAr": "نتيجة موليش سالبة. ده معناه إن المجهول",
   "given": "",
   "opts": [
    [
     "A",
     "Carbohydrates",
     "كربوهيدرات"
    ],
    [
     "B",
     "Proteins",
     "بروتينات"
    ],
    [
     "C",
     "Sucrose",
     "سكروز"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Proteins",
   "ex": "No violet ring = not a carbohydrate, and sucrose is a carbohydrate.",
   "exAr": "مفيش حلقة = مش كربوهيدرات، والسكروز كربوهيدرات."
  },
  {
   "t": "qa",
   "n": 8,
   "q": "If the result of the iodine test is blue, the unknown is",
   "qAr": "لو نتيجة اختبار اليود أزرق، يبقى المجهول",
   "given": "",
   "opts": [
    [
     "A",
     "Starch",
     "نشا"
    ],
    [
     "B",
     "Glucose",
     "جلوكوز"
    ],
    [
     "C",
     "Fructose",
     "فركتوز"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Starch",
   "ex": "Iodine turns blue or violet with starch only.",
   "exAr": "اليود بيبقى أزرق أو بنفسجي مع النشا بس."
  },
  {
   "t": "qa",
   "n": 9,
   "q": "Iodine test is a general test for",
   "qAr": "اختبار اليود هو اختبار عام لـ",
   "given": "",
   "opts": [
    [
     "A",
     "Starch",
     "نشا"
    ],
    [
     "B",
     "Glucose",
     "جلوكوز"
    ],
    [
     "C",
     "Fructose",
     "فركتوز"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Starch",
   "ex": "Mono and disaccharides stay yellow with iodine.",
   "exAr": "الأحادي والثنائي بيفضلوا أصفر مع اليود."
  },
  {
   "t": "qa",
   "n": 10,
   "q": "Fehling test is used for",
   "qAr": "اختبار فهلنج بيستخدم عشان",
   "given": "",
   "opts": [
    [
     "A",
     "Distinguish between reducing and non-reducing sugar",
     "تفرّق بين السكر المختزل وغير المختزل"
    ],
    [
     "B",
     "Distinguish between carbohydrates and protein",
     "تفرّق بين الكربوهيدرات والبروتين"
    ],
    [
     "C",
     "Distinguish between fructose and glucose",
     "تفرّق بين الفركتوز والجلوكوز"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Reducing against non-reducing",
   "ex": "A coloured precipitate means reducing; blue that stays blue means non-reducing.",
   "exAr": "راسب ملوّن = مختزل، والأزرق الثابت = غير مختزل."
  },
  {
   "t": "qa",
   "n": 11,
   "q": "The components of Fehling test are",
   "qAr": "مكوّنات اختبار فهلنج هي",
   "given": "",
   "opts": [
    [
     "A",
     "Unknown solution + F.A + F.B",
     "محلول المجهول + F.A + F.B"
    ],
    [
     "B",
     "Unknown solution + F.A + HCl",
     "محلول المجهول + F.A + حمض هيدروكلوريك"
    ],
    [
     "C",
     "Unknown solution + F.B + HCl",
     "محلول المجهول + F.B + حمض هيدروكلوريك"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Unknown + F.A + F.B",
   "ex": "2 mL of sugar solution + 1 mL F.A + 1 mL F.B, then heat 2 to 3 minutes.",
   "exAr": "٢ مل محلول سكر + ١ مل F.A + ١ مل F.B، وتسخين ٢ لـ٣ دقايق."
  },
  {
   "t": "qa",
   "n": 12,
   "q": "If the result is negative in Fehling test, the unknown is",
   "qAr": "لو نتيجة فهلنج سالبة، يبقى المجهول",
   "given": "",
   "opts": [
    [
     "A",
     "Glucose",
     "جلوكوز"
    ],
    [
     "B",
     "Lactose",
     "لاكتوز"
    ],
    [
     "C",
     "Sucrose",
     "سكروز"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · Sucrose",
   "ex": "No colour change means a non-reducing sugar, which is sucrose.",
   "exAr": "مفيش تغيير في اللون = سكر غير مختزل = سكروز."
  },
  {
   "t": "qa",
   "n": 13,
   "q": "If the result is reddish-brown in Benedict test, the unknown is",
   "qAr": "لو النتيجة في بندكت راسب بني محمر، يبقى المجهول",
   "given": "",
   "opts": [
    [
     "A",
     "Glucose",
     "جلوكوز"
    ],
    [
     "B",
     "Sucrose",
     "سكروز"
    ],
    [
     "C",
     "Albumin",
     "ألبومين"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Glucose",
   "ex": "A coloured precipitate means a reducing sugar such as glucose.",
   "exAr": "راسب ملوّن = سكر مختزل زي الجلوكوز."
  },
  {
   "t": "qa",
   "n": 14,
   "q": "In Barfoed's test a red precipitate appears within 2 to 5 minutes. That result is",
   "qAr": "في بارفويد ظهر راسب أحمر في ٢ لـ٥ دقايق. النتيجة دي",
   "given": "",
   "opts": [
    [
     "A",
     "Reducing monosaccharides",
     "سكريات أحادية مختزلة"
    ],
    [
     "B",
     "Reducing disaccharide",
     "سكر ثنائي مختزل"
    ],
    [
     "C",
     "Starch",
     "نشا"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Reducing monosaccharides",
   "ex": "Disaccharides need more than 5 minutes in Barfoed's test.",
   "exAr": "الثنائي محتاج أكتر من ٥ دقايق في بارفويد."
  },
  {
   "t": "qa",
   "n": 15,
   "q": "If the observation in Seliwanoff test is faint pink, the result is",
   "qAr": "لو الملاحظة في سيليوانوف وردي باهت، النتيجة",
   "given": "",
   "opts": [
    [
     "A",
     "Fructose",
     "فركتوز"
    ],
    [
     "B",
     "Glucose",
     "جلوكوز"
    ],
    [
     "C",
     "Sucrose",
     "سكروز"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Glucose",
   "ex": "Faint pink = glucose; cherry red = fructose.",
   "exAr": "وردي باهت = جلوكوز، وأحمر كرزي = فركتوز."
  },
  {
   "t": "qa",
   "n": 16,
   "q": "If the observation in Seliwanoff test is cherry red, the result is",
   "qAr": "لو الملاحظة في سيليوانوف أحمر كرزي، النتيجة",
   "given": "",
   "opts": [
    [
     "A",
     "Fructose",
     "فركتوز"
    ],
    [
     "B",
     "Glucose",
     "جلوكوز"
    ],
    [
     "C",
     "Sucrose",
     "سكروز"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Fructose",
   "ex": "Cherry red means fructose, because fructose is a ketose.",
   "exAr": "أحمر كرزي = فركتوز، لأنه كيتوز."
  },
  {
   "t": "qa",
   "n": 17,
   "q": "An unknown gives a positive Molish test and a positive iodine test. The unknown is",
   "qAr": "مجهول طلّع موليش موجب ويود موجب. المجهول ده",
   "given": "",
   "opts": [
    [
     "A",
     "Fructose",
     "فركتوز"
    ],
    [
     "B",
     "Glucose",
     "جلوكوز"
    ],
    [
     "C",
     "Starch",
     "نشا"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · Starch",
   "ex": "Molish positive means carbohydrate, iodine positive means starch, and starch is a carbohydrate.",
   "exAr": "موليش موجب = كربوهيدرات، ويود موجب = نشا، والنشا كربوهيدرات."
  },
  {
   "t": "h",
   "en": "Part 1 · MCQ: acids, salts and organic unknowns",
   "ar": "الجزء 1 · اختيار: أحماض وأملاح ومجاهيل عضوية"
  },
  {
   "t": "qa",
   "n": 18,
   "q": "The main test for identification of carboxylic acids is",
   "qAr": "الاختبار الأساسي للتعرف على الأحماض الكربوكسيلية هو",
   "given": "",
   "opts": [
    [
     "A",
     "Molish test",
     "اختبار موليش"
    ],
    [
     "B",
     "Acidity test",
     "اختبار الحموضة"
    ],
    [
     "C",
     "Sodium hydroxide test",
     "اختبار هيدروكسيد الصوديوم"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Acidity test",
   "ex": "Sodium carbonate gives effervescence, and that is the entry test for carboxylic acids.",
   "exAr": "كربونات الصوديوم بتدي فوران، وده الاختبار الأساسي للأحماض."
  },
  {
   "t": "qa",
   "n": 19,
   "q": "Acidity test gives effervescence, then potassium permanganate stays violet. The unknown is",
   "qAr": "الحموضة طلّعت فوران، والبرمنجنات فضل بنفسجي. المجهول",
   "given": "",
   "opts": [
    [
     "A",
     "Ethanol",
     "إيثانول"
    ],
    [
     "B",
     "Acetic acid",
     "حمض أسيتيك"
    ],
    [
     "C",
     "Acetone",
     "أسيتون"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Acetic acid",
   "ex": "Purple persists means acetic acid; formic acid would fade with a brown precipitate.",
   "exAr": "البنفسجي بيفضل = أسيتيك، والفورميك كان هيبهت ويطلّع راسب بني."
  },
  {
   "t": "qa",
   "n": 20,
   "q": "Acidity test gives effervescence, then potassium permanganate gives a brown precipitate. The unknown is",
   "qAr": "الحموضة طلّعت فوران، والبرمنجنات طلّعت راسب بني. المجهول",
   "given": "",
   "opts": [
    [
     "A",
     "Ethanol",
     "إيثانول"
    ],
    [
     "B",
     "Acetic acid",
     "حمض أسيتيك"
    ],
    [
     "C",
     "Formic acid",
     "حمض فورميك"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · Formic acid",
   "ex": "The purple fades and a brown precipitate forms, which is formic acid.",
   "exAr": "البنفسجي بيبهت وراسب بني بيتكوّن = فورميك."
  },
  {
   "t": "qa",
   "n": 21,
   "q": "Acidity is positive, permanganate is negative, then calcium chloride gives a white precipitate. The unknown is",
   "qAr": "الحموضة موجبة، والبرمنجنات سالبة، وكلوريد الكالسيوم طلّع راسب أبيض. المجهول",
   "given": "",
   "opts": [
    [
     "A",
     "Oxalic acid",
     "حمض أوكساليك"
    ],
    [
     "B",
     "Acetic acid",
     "حمض أسيتيك"
    ],
    [
     "C",
     "Formic acid",
     "حمض فورميك"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Oxalic acid",
   "ex": "A white precipitate with CaCl2 in the cold means oxalic acid.",
   "exAr": "راسب أبيض مع كلوريد الكالسيوم على البارد = أوكساليك."
  },
  {
   "t": "qa",
   "n": 22,
   "q": "The identification route gives positive acidity and positive ferric chloride tests. The unknown is",
   "qAr": "المسار طلع موجب في الحموضة وموجب في كلوريد الحديديك. المجهول",
   "given": "",
   "opts": [
    [
     "A",
     "Oxalic acid",
     "حمض أوكساليك"
    ],
    [
     "B",
     "Acetic acid",
     "حمض أسيتيك"
    ],
    [
     "C",
     "Salicylic acid",
     "حمض ساليسيليك"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · Salicylic acid",
   "ex": "Violet with FeCl3 means salicylic acid, confirmed by the crimson formaldehyde test.",
   "exAr": "بنفسجي مع الحديديك = ساليسيليك، ويتأكد بقرمزي الفورمالدهيد."
  },
  {
   "t": "qa",
   "n": 23,
   "q": "The identification route of ammonium oxalate is",
   "qAr": "مسار التعرف على أوكسالات الأمونيوم هو",
   "given": "",
   "opts": [
    [
     "A",
     "Sodium carbonate negative, ammonium with NaOH, calcium chloride positive",
     "كربونات سالبة، أمونيوم مع الصوديوم، كالسيوم موجب"
    ],
    [
     "B",
     "Sodium carbonate positive, ammonium with NaOH, calcium chloride positive",
     "كربونات موجبة، أمونيوم مع الصوديوم، كالسيوم موجب"
    ],
    [
     "C",
     "Sodium carbonate positive, ammonium with NaOH, calcium chloride negative",
     "كربونات موجبة، أمونيوم مع الصوديوم، كالسيوم سالب"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Carbonate negative, ammonium positive, calcium positive",
   "ex": "The carboxylate is already neutralised, so Na2CO3 is negative; NaOH releases ammonia; CaCl2 gives a white precipitate.",
   "exAr": "الكربوكسيلات متعادلة فالكربونات سالبة، والصوديوم بيطلّع أمونيا، والكالسيوم راسب أبيض."
  },
  {
   "t": "qa",
   "n": 24,
   "q": "The test for identification of benzaldehyde is",
   "qAr": "اختبار التعرف على البنزالدهيد هو",
   "given": "",
   "opts": [
    [
     "A",
     "Auto-oxidation",
     "أوتوأكسدة"
    ],
    [
     "B",
     "Formaldehyde test",
     "اختبار الفورمالدهيد"
    ],
    [
     "C",
     "Iodoform test",
     "اختبار الأيودوفورم"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Auto-oxidation",
   "ex": "A drop left in air oxidises slowly to white crystals of benzoic acid.",
   "exAr": "نقطة في الهوا بتتأكسد ببطء وتدي بلورات بيضاء من حمض البنزويك."
  },
  {
   "t": "h",
   "en": "Part 1 · MCQ: concentration units",
   "ar": "الجزء 1 · اختيار: وحدات التركيز"
  },
  {
   "t": "qa",
   "n": 25,
   "q": "What is Molarity (M)?",
   "qAr": "يعني إيه المولارية؟",
   "given": "",
   "opts": [
    [
     "A",
     "Moles of solute per kilogram of solvent",
     "مولات المذاب لكل كيلوجرام مذيب"
    ],
    [
     "B",
     "Moles of solute per litre of solution",
     "مولات المذاب لكل لتر محلول"
    ],
    [
     "C",
     "Equivalents of solute per litre of solution",
     "مكافئات المذاب لكل لتر محلول"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Moles per litre of solution",
   "ex": "Molarity counts moles of solute in one litre of solution; unit mol/L.",
   "exAr": "المولارية مولات المذاب في لتر محلول، وحدتها مول/لتر."
  },
  {
   "t": "qa",
   "n": 26,
   "q": "What is Molality (m)?",
   "qAr": "يعني إيه المولالية؟",
   "given": "",
   "opts": [
    [
     "A",
     "Moles of solute per litre of solution",
     "مولات المذاب لكل لتر محلول"
    ],
    [
     "B",
     "Equivalents of solute per litre of solution",
     "مكافئات لكل لتر محلول"
    ],
    [
     "C",
     "Moles of solute per kilogram of solvent",
     "مولات المذاب لكل كيلوجرام مذيب"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · Moles per kilogram of solvent",
   "ex": "Molality counts moles of solute per kilogram of solvent; unit mol/kg.",
   "exAr": "المولالية مولات المذاب لكل كيلوجرام مذيب."
  },
  {
   "t": "qa",
   "n": 27,
   "q": "What is Normality (N)?",
   "qAr": "يعني إيه النورمالية؟",
   "given": "",
   "opts": [
    [
     "A",
     "Moles of solute per litre of solution",
     "مولات المذاب لكل لتر محلول"
    ],
    [
     "B",
     "Equivalents of solute per litre of solution",
     "مكافئات المذاب لكل لتر محلول"
    ],
    [
     "C",
     "Moles of solute per kilogram of solvent",
     "مولات المذاب لكل كيلوجرام مذيب"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Equivalents per litre of solution",
   "ex": "Normality counts gram-equivalents per litre; unit eq/L.",
   "exAr": "النورمالية عدد المكافئات الجرامية في لتر محلول."
  },
  {
   "t": "qa",
   "n": 28,
   "q": "Which concentration unit depends on the volume of the solution?",
   "qAr": "أنهي وحدة تركيز بتعتمد على حجم المحلول؟",
   "given": "",
   "opts": [
    [
     "A",
     "Molality",
     "مولالية"
    ],
    [
     "B",
     "Molarity",
     "مولارية"
    ],
    [
     "C",
     "Both A and B",
     "الاتنين"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Molarity",
   "ex": "Molarity divides by the volume of solution, so it changes with temperature.",
   "exAr": "المولارية بتقسم على حجم المحلول، فبتتغير مع درجة الحرارة."
  },
  {
   "t": "qa",
   "n": 29,
   "q": "Which concentration unit depends on the mass of the solvent?",
   "qAr": "أنهي وحدة تركيز بتعتمد على كتلة المذيب؟",
   "given": "",
   "opts": [
    [
     "A",
     "Normality",
     "نورمالية"
    ],
    [
     "B",
     "Molarity",
     "مولارية"
    ],
    [
     "C",
     "Molality",
     "مولالية"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · Molality",
   "ex": "Molality divides by the mass of solvent, so temperature does not change it.",
   "exAr": "المولالية بتقسم على كتلة المذيب، فدرجة الحرارة مش بتغيّرها."
  },
  {
   "t": "qa",
   "n": 30,
   "q": "Which concentration unit is expressed in equivalents per litre?",
   "qAr": "أنهي وحدة بتتعبّر بالمكافئ لكل لتر؟",
   "given": "",
   "opts": [
    [
     "A",
     "Molarity",
     "مولارية"
    ],
    [
     "B",
     "Molality",
     "مولالية"
    ],
    [
     "C",
     "Normality",
     "نورمالية"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · Normality",
   "ex": "Equivalents per litre is the definition of normality.",
   "exAr": "المكافئ لكل لتر هو تعريف النورمالية."
  },
  {
   "t": "qa",
   "n": 31,
   "q": "The unit of Molarity is",
   "qAr": "وحدة المولارية هي",
   "given": "",
   "opts": [
    [
     "A",
     "mol/kg",
     "مول/كجم"
    ],
    [
     "B",
     "eq/L",
     "مكافئ/لتر"
    ],
    [
     "C",
     "mol/L",
     "مول/لتر"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · mol/L",
   "ex": "Molarity is moles per litre.",
   "exAr": "المولارية مولات على لتر."
  },
  {
   "t": "qa",
   "n": 32,
   "q": "The unit of Molality is",
   "qAr": "وحدة المولالية هي",
   "given": "",
   "opts": [
    [
     "A",
     "mol/L",
     "مول/لتر"
    ],
    [
     "B",
     "mol/kg",
     "مول/كجم"
    ],
    [
     "C",
     "eq/L",
     "مكافئ/لتر"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · mol/kg",
   "ex": "Molality is moles per kilogram of solvent. The source deck printed no options for this one; the three units were added.",
   "exAr": "المولالية مولات على كيلوجرام مذيب. الملف مفيهوش اختيارات للسؤال ده، فالاختيارات اتضافت."
  },
  {
   "t": "qa",
   "n": 33,
   "q": "The unit of Normality is",
   "qAr": "وحدة النورمالية هي",
   "given": "",
   "opts": [
    [
     "A",
     "mol/kg",
     "مول/كجم"
    ],
    [
     "B",
     "eq/L",
     "مكافئ/لتر"
    ],
    [
     "C",
     "mol/L",
     "مول/لتر"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · eq/L",
   "ex": "Normality is equivalents per litre.",
   "exAr": "النورمالية مكافئات على لتر."
  },
  {
   "t": "qa",
   "n": 34,
   "q": "1 ppm = 1 …",
   "qAr": "١ جزء في المليون = ١ …",
   "given": "",
   "opts": [
    [
     "A",
     "mg/mL",
     "مجم/مل"
    ],
    [
     "B",
     "mg/dL",
     "مجم/دسل"
    ],
    [
     "C",
     "mg/L",
     "مجم/لتر"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · mg/L",
   "ex": "1 ppm is 1 mg of solute per litre of solution.",
   "exAr": "واحد ppm = واحد مللي جرام مذاب في لتر محلول."
  },
  {
   "t": "h",
   "en": "Part 2 · How can you distinguish between…",
   "ar": "الجزء 2 · إزاي تفرّق بين…"
  },
  {
   "t": "qa",
   "n": "D1",
   "q": "Carbohydrates and the other groups",
   "qAr": "الكربوهيدرات والمجموعات التانية",
   "steps": [
    [
     "Molish test: 2 mL of the unknown + 1 mL alpha-naphthol, then conc. H2SO4 dropwise on the tube wall",
     "اختبار موليش: ٢ مل مجهول + ١ مل ألفا نفثول، ثم حمض كبريتيك مركز على حيطة الأنبوبة"
    ],
    [
     "Violet ring at the junction = carbohydrate · no ring = not a carbohydrate",
     "حلقة بنفسجية عند السطح الفاصل = كربوهيدرات · مفيش حلقة = مش كربوهيدرات"
    ]
   ],
   "ansText": "Violet ring = carbohydrate",
   "ex": "The Molish test is the general test for carbohydrates.",
   "exAr": "موليش هو الاختبار العام للكربوهيدرات."
  },
  {
   "t": "qa",
   "n": "D2",
   "q": "Starch and the simple sugars",
   "qAr": "النشا والسكريات البسيطة",
   "steps": [
    [
     "Iodine test: 2 mL of the unknown + 2 drops of iodine solution",
     "اختبار اليود: ٢ مل مجهول + نقطتين محلول يود"
    ],
    [
     "Blue or violet = starch · stays yellow = mono or disaccharide",
     "أزرق أو بنفسجي = نشا · يفضل أصفر = أحادي أو ثنائي"
    ]
   ],
   "ansText": "Blue = starch",
   "ex": "Iodine is the general test for starch.",
   "exAr": "اليود هو الاختبار العام للنشا."
  },
  {
   "t": "qa",
   "n": "D3",
   "q": "Reducing sugar and sucrose",
   "qAr": "السكر المختزل والسكروز",
   "steps": [
    [
     "Fehling (or Benedict): 2 mL sugar solution + 1 mL F.A + 1 mL F.B, heat 2 to 3 minutes",
     "فهلنج أو بندكت: ٢ مل محلول سكر + ١ مل F.A + ١ مل F.B، وتسخين ٢ لـ٣ دقايق"
    ],
    [
     "Coloured precipitate = reducing sugar · blue stays = sucrose",
     "راسب ملوّن = سكر مختزل · الأزرق بيفضل = سكروز"
    ]
   ],
   "ansText": "Coloured precipitate = reducing",
   "ex": "Sucrose is the only non-reducing sugar of the three.",
   "exAr": "السكروز هو السكر غير المختزل الوحيد بين التلاتة."
  },
  {
   "t": "qa",
   "n": "D4",
   "q": "Fructose and glucose",
   "qAr": "الفركتوز والجلوكوز",
   "steps": [
    [
     "Seliwanoff: unknown solid + resorcinol + 0.5 mL HCl, heat 2 to 3 minutes",
     "سيليوانوف: المجهول الصلب + ريزورسينول + ٠٫٥ مل حمض، وتسخين ٢ لـ٣ دقايق"
    ],
    [
     "Cherry red = fructose (ketose) · faint pink = glucose (aldose)",
     "أحمر كرزي = فركتوز (كيتوز) · وردي باهت = جلوكوز (ألدوز)"
    ]
   ],
   "ansText": "Cherry red = fructose",
   "ex": "Fructose is a ketose, so it gives the cherry red faster.",
   "exAr": "الفركتوز كيتوز فبيدي الأحمر الكرزي أسرع."
  },
  {
   "t": "qa",
   "n": "D5",
   "q": "Acetic acid and formic acid",
   "qAr": "حمض الأسيتيك والفورميك",
   "steps": [
    [
     "First sodium carbonate to prove the acid: 1 mL unknown + 3 mL sodium carbonate",
     "كربونات الصوديوم الأول لإثبات الحمض: ١ مل مجهول + ٣ مل كربونات"
    ],
    [
     "Then alkaline KMnO4 dropwise: brown precipitate = formic · purple persists = acetic",
     "بعدها برمنجنات قلوية: راسب بني = فورميك · البنفسجي بيفضل = أسيتيك"
    ]
   ],
   "ansText": "Brown precipitate = formic acid",
   "ex": "Only formic acid reduces the permanganate.",
   "exAr": "الفورميك وحده اللي بيختزل البرمنجنات."
  },
  {
   "t": "qa",
   "n": "D6",
   "q": "Oxalic acid and salicylic acid",
   "qAr": "الأوكساليك والساليسيليك",
   "steps": [
    [
     "Calcium chloride in the cold: 3 mL of the unknown solution + CaCl2",
     "كلوريد الكالسيوم على البارد: ٣ مل محلول + كالسيوم"
    ],
    [
     "White precipitate = oxalic · no precipitate = salicylic, confirmed by FeCl3 violet and the crimson formaldehyde test",
     "راسب أبيض = أوكساليك · مفيش راسب = ساليسيليك، ويتأكد ببنفسجي الحديديك وقرمزي الفورمالدهيد"
    ]
   ],
   "ansText": "White precipitate = oxalic acid",
   "ex": "Oxalate gives the white precipitate in the cold.",
   "exAr": "الأوكسالات بتدي الراسب الأبيض على البارد."
  },
  {
   "t": "qa",
   "n": "D7",
   "q": "Formaldehyde and acetone",
   "qAr": "الفورمالدهيد والأسيتون",
   "steps": [
    [
     "Sodium nitroprusside: 1 mL unknown + 1 mL nitroprusside + 10% NaOH until alkaline",
     "نيتروبروسيد: ١ مل مجهول + ١ مل نيتروبروسيد + صوديوم ١٠٪ لحد القلوية"
    ],
    [
     "Red = acetone (ketone) · no red = formaldehyde",
     "أحمر = أسيتون (كيتون) · مفيش أحمر = فورمالدهيد"
    ]
   ],
   "ansText": "Red = acetone",
   "ex": "Nitroprusside is the ketone test.",
   "exAr": "النيتروبروسيد هو اختبار الكيتونات."
  },
  {
   "t": "qa",
   "n": "D8",
   "q": "Ethanol and methanol",
   "qAr": "الإيثانول والميثانول",
   "steps": [
    [
     "Iodoform, after the first three tests are negative: 1 mL unknown + 3 mL iodine reagent + 10% NaOH dropwise, warm gently",
     "أيودوفورم بعد ما أول تلات اختبارات تطلع سالبة: ١ مل مجهول + ٣ مل كاشف يود + صوديوم نقطة نقطة، وتسخين برفق"
    ],
    [
     "Yellow turbidity then precipitate = ethanol · no turbidity = methanol",
     "عكارة صفراء ثم راسب = إيثانول · مفيش عكارة = ميثانول"
    ]
   ],
   "ansText": "Yellow turbidity = ethanol",
   "ex": "Ethanol oxidises to ethanal, and ethanal gives the iodoform.",
   "exAr": "الإيثانول بيتأكسد لإيثانال، والإيثانال بيدي الأيودوفورم."
  },
  {
   "t": "qa",
   "n": "D9",
   "q": "Aldehyde and ketone",
   "qAr": "الألدهيد والكيتون",
   "steps": [
    [
     "Sodium nitroprusside: 1 mL unknown + 1 mL nitroprusside + 10% NaOH until alkaline",
     "نيتروبروسيد: ١ مل مجهول + ١ مل نيتروبروسيد + صوديوم ١٠٪ لحد القلوية"
    ],
    [
     "Red = ketone (acetone) · no red = aldehyde (formaldehyde), and iodoform supports it",
     "أحمر = كيتون (أسيتون) · مفيش أحمر = ألدهيد (فورمالدهيد)، والأيودوفورم بيدعم"
    ]
   ],
   "ansText": "Red = ketone",
   "ex": "Nitroprusside is positive for acetone and negative for formaldehyde.",
   "exAr": "النيتروبروسيد موجب للأسيتون وسالب للفورمالدهيد."
  },
  {
   "t": "h",
   "en": "Part 3 · Calculation problems",
   "ar": "الجزء 3 · المسائل الحسابية"
  },
  {
   "t": "qa",
   "n": 35,
   "q": "Problem 1 · an H2SO4 solution: find molarity, molality, normality, PPM and strength",
   "qAr": "مسألة 1 · محلول حمض كبريتيك: احسب المولارية والمولالية والنورمالية والـ PPM والقوة",
   "given": "9.8 g H2SO4 · 500 mL solution · 490 g water · MW 98 · Eq.Wt 49 · n-factor 2",
   "opts": [],
   "a": "",
   "steps": [
    [
     "Moles = 9.8 ÷ 98 = 0.1 mol, so M = 0.1 ÷ 0.5 = 0.2 mol/L",
     "المولات = 9.8 ÷ 98 = 0.1 مول، والمولارية = 0.1 ÷ 0.5 = 0.2 مول/لتر"
    ],
    [
     "Molality = 0.1 ÷ 0.490 = 0.204 mol/kg",
     "المولالية = 0.1 ÷ 0.490 = 0.204 مول/كجم"
    ],
    [
     "Equivalents = 9.8 ÷ 49 = 0.2, so N = 0.2 ÷ 0.5 = 0.4 N, or N = M × n-factor = 0.4",
     "المكافئات = 0.2، والنورمالية = 0.4، أو المولارية × n-factor = 0.4"
    ],
    [
     "PPM = M × molecular weight × 1000 = 0.2 × 98 × 1000 = 19 600 ppm",
     "الـ PPM = 0.2 × 98 × 1000 = 19 600"
    ],
    [
     "Strength = 9.8 ÷ 0.5 = 19.6 g/L",
     "القوة = 9.8 ÷ 0.5 = 19.6 جم/لتر"
    ]
   ],
   "ansText": "M = 0.2 · m = 0.204 · N = 0.4 · 19 600 ppm · 19.6 g/L",
   "ex": "Given: 9.8 g of H2SO4, final volume 500 mL = 0.5 L, water 490 g = 0.490 kg, molecular weight 98, Eq.Wt 49, n-factor 2.",
   "exAr": "المعطيات: 9.8 جم حمض، حجم نهائي 500 مل = 0.5 لتر، ماء 490 جم = 0.490 كجم، الوزن الجزيئي 98، الوزن المكافئ 49، n-factor 2."
  },
  {
   "t": "qa",
   "n": 36,
   "q": "Problem 2 · an HCl sample titrated with NaOH: find molarity, normality, PPM and strength",
   "qAr": "مسألة 2 · معايرة عينة حمض هيدروكلوريك بهيدروكسيد الصوديوم: احسب المولارية والنورمالية والـ PPM والقوة",
   "given": "25 mL HCl · NaOH 0.1 M · 20 mL NaOH · MW 36.5 · Eq.Wt 36.5",
   "opts": [],
   "a": "",
   "steps": [
    [
     "M1V1 = M2V2, so M(HCl) = (0.1 × 20) ÷ 25 = 0.08 mol/L",
     "تركيز × حجم = تركيز × حجم، فالمولارية = (0.1 × 20) ÷ 25 = 0.08 مول/لتر"
    ],
    [
     "n-factor of HCl is 1, so N = 0.08 × 1 = 0.08 eq/L",
     "n-factor للحمض 1، فالنورمالية = 0.08"
    ],
    [
     "PPM = 0.08 × 36.5 × 1000 = 2 920 ppm",
     "الـ PPM = 0.08 × 36.5 × 1000 = 2 920"
    ],
    [
     "Strength = M × molecular weight = 0.08 × 36.5 = 2.92 g/L, which is also the PPM divided by 1000",
     "القوة = 0.08 × 36.5 = 2.92 جم/لتر، وهي كمان الـ PPM على ألف"
    ]
   ],
   "ansText": "M = 0.08 · N = 0.08 · 2 920 ppm · 2.92 g/L",
   "ex": "Given: 25 mL of HCl, NaOH 0.1 M, 20 mL of NaOH at the end point, molecular weight of HCl 36.5, Eq.Wt 36.5.",
   "exAr": "المعطيات: 25 مل حمض، صوديوم 0.1 مولار، 20 مل عند نقطة النهاية، الوزن الجزيئي 36.5، الوزن المكافئ 36.5."
  },
  {
   "t": "h",
   "en": "Every test in one page",
   "ar": "كل الاختبارات في صفحة واحدة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Molish",
     "موليش",
     "Violet ring · carbohydrate",
     "حلقة بنفسجية · كربوهيدرات"
    ],
    [
     "Iodine",
     "اليود",
     "Blue or violet · starch",
     "أزرق أو بنفسجي · نشا"
    ],
    [
     "Fehling and Benedict",
     "فهلنج وبندكت",
     "Coloured precipitate · reducing sugar · blue stays · sucrose",
     "راسب ملوّن · سكر مختزل · الأزرق ثابت · سكروز"
    ],
    [
     "Barfoed",
     "بارفويد",
     "Red precipitate in 2 to 5 min · monosaccharide · after 5 min · disaccharide",
     "راسب أحمر في ٢ لـ٥ دقايق · أحادي · بعد ٥ دقايق · ثنائي"
    ],
    [
     "Seliwanoff",
     "سيليوانوف",
     "Cherry red · fructose · faint pink · glucose",
     "أحمر كرزي · فركتوز · وردي باهت · جلوكوز"
    ],
    [
     "Sodium carbonate",
     "كربونات الصوديوم",
     "Effervescence · carboxylic acid",
     "فوران · حمض كربوكسيلي"
    ],
    [
     "Alkaline KMnO4",
     "برمنجنات قلوية",
     "Fades with brown precipitate · formic · purple persists · acetic",
     "يختفي مع راسب بني · فورميك · البنفسجي ثابت · أسيتيك"
    ],
    [
     "Calcium chloride",
     "كلوريد الكالسيوم",
     "White precipitate in the cold · oxalic acid",
     "راسب أبيض على البارد · أوكساليك"
    ],
    [
     "Ferric chloride",
     "كلوريد الحديديك",
     "Violet colour · salicylic acid",
     "لون بنفسجي · ساليسيليك"
    ],
    [
     "Formaldehyde test",
     "اختبار الفورمالدهيد",
     "Crimson red · salicylic acid",
     "قرمزي · ساليسيليك"
    ],
    [
     "Nitroprusside",
     "نيتروبروسيد",
     "Red colour · acetone",
     "لون أحمر · أسيتون"
    ],
    [
     "Iodoform",
     "أيودوفورم",
     "Yellow turbidity · acetone or ethanol",
     "عكارة صفراء · أسيتون أو إيثانول"
    ],
    [
     "NaOH with heat",
     "صوديوم مع حرارة",
     "Ammonia gas · ammonium ion",
     "غاز أمونيا · أيون الأمونيوم"
    ],
    [
     "Auto-oxidation",
     "أوتوأكسدة",
     "White crystals in air · benzaldehyde",
     "بلورات بيضاء في الهوا · بنزالدهيد"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Laws and traps",
   "ar": "القوانين والتحذيرات"
  },
  {
   "t": "defs",
   "items": [
    [
     "Moles",
     "المولات",
     "n = weight ÷ molecular weight",
     "الوزن ÷ الوزن الجزيئي"
    ],
    [
     "Molarity",
     "المولارية",
     "M = n ÷ volume in litres",
     "المولات ÷ الحجم باللتر"
    ],
    [
     "Molality",
     "المولالية",
     "m = n ÷ mass of solvent in kg",
     "المولات ÷ كتلة المذيب بالكجم"
    ],
    [
     "Normality",
     "النورمالية",
     "N = equivalents ÷ volume in litres",
     "المكافئات ÷ الحجم باللتر"
    ],
    [
     "Strength",
     "القوة",
     "S = mass in grams ÷ volume in litres",
     "الكتلة بالجرام ÷ الحجم باللتر"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Four traps that cost marks: molarity uses the volume of solution while molality uses the mass of solvent · normality changes with the reaction · 1 ppm = 1 mg/L and 1000 ppm = 1 g/L · a salt needs evidence for both ions, not one.",
   "ar": "أربع مصايد بتضيّع درجات: المولارية بحجم المحلول والمولالية بكتلة المذيب · النورمالية بتتغير بتغيّر التفاعل · ١ ppm = ١ مجم/لتر و1000 ppm = ١ جم/لتر · والملح محتاج دليل على الأيونين."
  }
 ],
 "mistakes": [
  [
   "Answering before reading the whole question",
   "The last word decides it: except, negative, not.",
   "الكلمة الأخيرة هي اللي بتحسم: ما عدا، سالبة، مش."
  ],
  [
   "Mixing Fehling with Barfoed",
   "Fehling separates reducing from non-reducing; Barfoed separates mono from di.",
   "فهلنج تفرّق مختزل من غير مختزل، وبارفويد أحادي من ثنائي."
  ],
  [
   "Calling sucrose reducing",
   "Sucrose is the only non-reducing sugar here.",
   "السكروز هو السكر غير المختزل الوحيد."
  ],
  [
   "Reading purple persisting as formic",
   "Purple that stays means acetic; fading with brown precipitate means formic.",
   "البنفسجي الثابت أسيتيك، واللي بيبهت مع راسب بني فورميك."
  ],
  [
   "Using the solution volume in molality",
   "Molality divides by the mass of solvent in kilograms.",
   "المولالية بتقسم على كتلة المذيب بالكيلوجرام."
  ],
  [
   "Stopping at one ion in a salt",
   "A salt needs evidence for its cation and its anion.",
   "الملح محتاج دليل على الكاتيون والأنيون."
  ]
 ],
 "flash": [
  [
   "Which sugar is non-reducing?",
   "أنهي سكر غير مختزل؟",
   "Sucrose.",
   "السكروز."
  ],
  [
   "What does a violet ring in Molish mean?",
   "الحلقة البنفسجية في موليش معناها إيه؟",
   "A carbohydrate.",
   "كربوهيدرات."
  ],
  [
   "What separates fructose from glucose?",
   "إيه اللي يفرّق الفركتوز من الجلوكوز؟",
   "Seliwanoff: cherry red is fructose, faint pink is glucose.",
   "سيليوانوف: أحمر كرزي فركتوز، ووردي باهت جلوكوز."
  ],
  [
   "Which unit uses the mass of solvent?",
   "أنهي وحدة بتستخدم كتلة المذيب؟",
   "Molality, in mol/kg.",
   "المولالية، بوحدة مول/كجم."
  ],
  [
   "How do you find the molarity of an HCl sample from a titration?",
   "إزاي تجيب مولارية حمض من معايرة؟",
   "M1V1 = M2V2 with the NaOH concentration and volumes.",
   "تركيز × حجم = تركيز × حجم."
  ],
  [
   "What does auto-oxidation identify?",
   "الأوتوأكسدة بتعرّف إيه؟",
   "Benzaldehyde, which gives white crystals of benzoic acid in air.",
   "البنزالدهيد، اللي بيدي بلورات بيضاء من حمض البنزويك."
  ]
 ],
 "quiz": [
  {
   "q": "Which test identifies carbohydrates in general?",
   "qAr": "أنهي اختبار بيعرّف الكربوهيدرات عموماً؟",
   "opts": [
    "Barfoed",
    "Molish",
    "Nitroprusside",
    "Iodine"
   ],
   "optAr": [
    "بارفويد",
    "موليش",
    "نيتروبروسيد",
    "اليود"
   ],
   "a": 1,
   "ex": "The violet ring of Molish is the general carbohydrate test.",
   "exAr": "حلقة موليش البنفسجية هي الاختبار العام للكربوهيدرات."
  },
  {
   "q": "A violet colour with ferric chloride means",
   "qAr": "اللون البنفسجي مع كلوريد الحديديك يعني",
   "opts": [
    "acetic acid",
    "salicylic acid",
    "formic acid",
    "oxalic acid"
   ],
   "optAr": [
    "أسيتيك",
    "ساليسيليك",
    "فورميك",
    "أوكساليك"
   ],
   "a": 1,
   "ex": "FeCl3 violet is the salicylic acid stamp.",
   "exAr": "بنفسجي الحديديك ختم الساليسيليك."
  },
  {
   "q": "Molality divides by",
   "qAr": "المولالية بتقسم على",
   "opts": [
    "the molar mass",
    "the number of equivalents",
    "the volume of solution in L",
    "the mass of solvent in kg"
   ],
   "optAr": [
    "الكتلة المولية",
    "عدد المكافئات",
    "حجم المحلول باللتر",
    "كتلة المذيب بالكجم"
   ],
   "a": 3,
   "ex": "That is why temperature does not change molality.",
   "exAr": "وعشان كده درجة الحرارة مش بتغيّرها."
  },
  {
   "q": "1 ppm equals",
   "qAr": "واحد ppm يساوي",
   "opts": [
    "1 eq/L",
    "1 mol/L",
    "1 mg/L",
    "1 g/L"
   ],
   "optAr": [
    "1 مكافئ/لتر",
    "1 مول/لتر",
    "1 مجم/لتر",
    "1 جم/لتر"
   ],
   "a": 2,
   "ex": "One milligram of solute per litre.",
   "exAr": "مللي جرام مذاب في اللتر."
  },
  {
   "q": "In a titration, M(HCl) with 0.1 M NaOH, 20 mL to 25 mL of acid gives",
   "qAr": "في معايرة، 0.1 مولار صوديوم و20 مل لـ25 مل حمض تعطي مولارية",
   "opts": [
    "0.125 mol/L",
    "0.08 mol/L",
    "0.8 mol/L",
    "0.02 mol/L"
   ],
   "optAr": [
    "0.125",
    "0.08",
    "0.8",
    "0.02"
   ],
   "a": 1,
   "ex": "M = (0.1 × 20) ÷ 25 = 0.08 mol/L.",
   "exAr": "المولارية = (0.1 × 20) ÷ 25 = 0.08."
  },
  {
   "q": "Yellow turbidity in the iodoform test means",
   "qAr": "العكارة الصفراء في الأيودوفورم تعني",
   "opts": [
    "methanol",
    "starch",
    "ethanol",
    "sucrose"
   ],
   "optAr": [
    "ميثانول",
    "نشا",
    "إيثانول",
    "سكروز"
   ],
   "a": 2,
   "ex": "Ethanol oxidises to ethanal and gives the yellow iodoform.",
   "exAr": "الإيثانول بيتأكسد لإيثانال وبيدي الأيودوفورم."
  }
 ]
},
"chem-q2": {
 "titleAr": "درب الأسئلة — 67 سؤال محلول",
 "detail": "Oasis Trek: all 67 MCQ of the chemistry quiz solved in six legs — solution and solute, electrolytes, solubility factors, concentration units, dilution and unit choice, with the formula sheet",
 "blocks": [
  {
   "t": "lead",
   "en": "Oasis Trek: all 67 multiple-choice questions of the quiz file, solved in six legs — the solution and its parts, electrolytes, solubility and its factors, concentration units, dilution and calculations, then choosing the right unit. The answer stays hidden until you tap the card.",
   "ar": "درب الأسئلة: ٦٧ سؤال اختيار من ملف الكويز، محلولين على ست مراحل — المحلول ومكوناته، والإلكتروليتات، والذوبانية وعواملها، ووحدات التركيز، والتخفيف والحسابات، وبعدها اختيار الوحدة المناسبة. الإجابة مخفية لحد ما تضغط على الكارت."
  },
  {
   "t": "h",
   "en": "How the trail works",
   "ar": "الدرب بيشتغل إزاي"
  },
  {
   "t": "steps",
   "items": [
    [
     "Answer in your head first, the key stays hidden",
     "جاوب في دماغك الأول، الإجابة مستخبية"
    ],
    [
     "Tap the card: the correct option and the reason open",
     "اضغط الكارت: الاختيار الصح والسبب يفتحوا"
    ],
    [
     "Six legs, then the formula sheet at the end",
     "ست مراحل، وفي الآخر ورقة القوانين"
    ],
    [
     "Come back tomorrow and answer without tapping",
     "ارجع بكرة وجاوب من غير ما تضغط"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Leg 1 · The solution: solute and solvent",
   "ar": "المرحلة 1 · المحلول: مذاب ومذيب"
  },
  {
   "t": "qa",
   "n": 1,
   "q": "A solution is best defined as:",
   "qAr": "أفضل تعريف للمحلول:",
   "opts": [
    [
     "A",
     "A heterogeneous mixture",
     "خليط غير متجانس"
    ],
    [
     "B",
     "A homogeneous mixture of solute and solvent",
     "خليط متجانس من مذاب ومذيب"
    ],
    [
     "C",
     "A pure substance",
     "مادة نقية"
    ],
    [
     "D",
     "A suspension",
     "معلّق"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · A homogeneous mixture of solute and solvent",
   "ex": "A solution is homogeneous: its parts are evenly mixed and cannot be separated by filtration.",
   "exAr": "المحلول خليط متجانس لأن مكوناته موزعة بانتظام، ومش بنقدر نفصلها بالترشيح."
  },
  {
   "t": "qa",
   "n": 2,
   "q": "The substance present in the lesser amount and being dissolved is the:",
   "qAr": "المادة الموجودة بكمية أقل والتي تذوب هي:",
   "opts": [
    [
     "A",
     "Solvent",
     "المذيب"
    ],
    [
     "B",
     "Solute",
     "المذاب"
    ],
    [
     "C",
     "Precipitate",
     "الراسب"
    ],
    [
     "D",
     "Catalyst",
     "الحفّاز"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Solute",
   "ex": "The solute is what dissolves, usually in the smaller amount.",
   "exAr": "المذاب هو اللي بيذوب، وبيبقى عادةً الكمية الأقل."
  },
  {
   "t": "qa",
   "n": 3,
   "q": "The substance that does the dissolving and is usually in the larger amount is the:",
   "qAr": "المادة التي تُذيب وتكون عادةً بكمية أكبر هي:",
   "opts": [
    [
     "A",
     "Solute",
     "المذاب"
    ],
    [
     "B",
     "Solvent",
     "المذيب"
    ],
    [
     "C",
     "Electrolyte",
     "الإلكتروليت"
    ],
    [
     "D",
     "Ion",
     "الأيون"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Solvent",
   "ex": "The solvent dissolves the solute and is usually the larger amount.",
   "exAr": "المذيب هو اللي بيذيب المذاب، وموجود بكمية أكبر."
  },
  {
   "t": "qa",
   "n": 4,
   "q": "In an aqueous solution, the solvent is:",
   "qAr": "في المحلول المائي يكون المذيب:",
   "opts": [
    [
     "A",
     "Ethanol",
     "الإيثانول"
    ],
    [
     "B",
     "Water",
     "الماء"
    ],
    [
     "C",
     "Oil",
     "الزيت"
    ],
    [
     "D",
     "Kerosene",
     "الكيروسين"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Water",
   "ex": "Aqueous means water, so water is the solvent.",
   "exAr": "كلمة aqueous معناها مائي، يعني الماء هو المذيب."
  },
  {
   "t": "qa",
   "n": 5,
   "q": "In soda water, the solute identified in the lecture is:",
   "qAr": "في المياه الغازية، المذاب المذكور في المحاضرة هو:",
   "opts": [
    [
     "A",
     "Oxygen",
     "الأكسجين"
    ],
    [
     "B",
     "Nitrogen",
     "النيتروجين"
    ],
    [
     "C",
     "Carbon dioxide",
     "ثاني أكسيد الكربون"
    ],
    [
     "D",
     "Sodium chloride",
     "كلوريد الصوديوم"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · Carbon dioxide",
   "ex": "The dissolved gas is CO2, trapped under high pressure.",
   "exAr": "الغاز المذاب هو ثاني أكسيد الكربون، وبيتحبس تحت ضغط عالي."
  },
  {
   "t": "qa",
   "n": 6,
   "q": "In vinegar, the solute is:",
   "qAr": "في الخل، المذاب هو:",
   "opts": [
    [
     "A",
     "Water",
     "الماء"
    ],
    [
     "B",
     "Acetic acid",
     "حمض الأسيتيك"
    ],
    [
     "C",
     "Sodium chloride",
     "كلوريد الصوديوم"
    ],
    [
     "D",
     "Isopropyl alcohol",
     "كحول الأيزوبروبيل"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Acetic acid",
   "ex": "Vinegar is an aqueous solution of acetic acid.",
   "exAr": "الخل محلول مائي فيه حمض الأسيتيك مذاب في الماء."
  },
  {
   "t": "qa",
   "n": 7,
   "q": "The principle 'like dissolves like' means that:",
   "qAr": "مبدأ «الشبيه يذيب الشبيه» معناه:",
   "opts": [
    [
     "A",
     "Polar substances tend to dissolve in polar solvents",
     "المواد القطبية تميل للذوبان في مذيبات قطبية"
    ],
    [
     "B",
     "All substances dissolve in water",
     "كل المواد تذوب في الماء"
    ],
    [
     "C",
     "Nonpolar substances dissolve only in water",
     "المواد غير القطبية تذوب في الماء فقط"
    ],
    [
     "D",
     "Solubility is independent of polarity",
     "الذوبانية لا تعتمد على القطبية"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Polar substances tend to dissolve in polar solvents",
   "ex": "Polar dissolves in polar, nonpolar in nonpolar.",
   "exAr": "القطبي يذوب في القطبي، وغير القطبي يذوب في غير القطبي."
  },
  {
   "t": "qa",
   "n": 8,
   "q": "Oil and grease are described as dissolving in:",
   "qAr": "الزيوت والشحوم تذوب في:",
   "opts": [
    [
     "A",
     "Water",
     "الماء"
    ],
    [
     "B",
     "Polar solvents only",
     "مذيبات قطبية فقط"
    ],
    [
     "C",
     "Nonpolar solvents such as kerosene",
     "مذيبات غير قطبية زي الكيروسين"
    ],
    [
     "D",
     "Aqueous salt solutions",
     "محاليل ملحية مائية"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · Nonpolar solvents such as kerosene",
   "ex": "Oils are nonpolar, so they dissolve in a nonpolar solvent such as kerosene.",
   "exAr": "الزيوت غير قطبية، فبتذوب في مذيب غير قطبي زي الكيروسين."
  },
  {
   "t": "qa",
   "n": 9,
   "q": "A solution that contains ions and can conduct electric current is a(n):",
   "qAr": "المحلول اللي فيه أيونات ويوصّل التيار الكهربي هو:",
   "opts": [
    [
     "A",
     "Nonelectrolyte",
     "غير إلكتروليت"
    ],
    [
     "B",
     "Electrolyte",
     "إلكتروليت"
    ],
    [
     "C",
     "Suspension",
     "معلّق"
    ],
    [
     "D",
     "Colloid",
     "غروي"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Electrolyte",
   "ex": "Free ions are what let the solution conduct.",
   "exAr": "وجود الأيونات الحرة هو اللي بيخلي المحلول يوصّل الكهرباء."
  },
  {
   "t": "h",
   "en": "Leg 2 · Electrolytes and conduction",
   "ar": "المرحلة 2 · الإلكتروليتات والتوصيل"
  },
  {
   "t": "qa",
   "n": 10,
   "q": "A strong electrolyte such as NaCl in water undergoes:",
   "qAr": "الإلكتروليت القوي زي NaCl في الماء بيعمل:",
   "opts": [
    [
     "A",
     "No dissociation",
     "من غير تفكك"
    ],
    [
     "B",
     "Partial dissociation only",
     "تفكك جزئي بس"
    ],
    [
     "C",
     "Complete dissociation",
     "تفكك كامل"
    ],
    [
     "D",
     "Crystallization only",
     "تبلور بس"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · Complete dissociation",
   "ex": "A strong electrolyte dissociates completely into ions, so it conducts strongly.",
   "exAr": "القوي بيتفكك كليًا لأيونات، فبيوصّل الكهرباء بقوة."
  },
  {
   "t": "qa",
   "n": 11,
   "q": "After NaCl dissolves in water, the particles shown in the lecture are:",
   "qAr": "بعد ذوبان NaCl في الماء، الجزيئات المذكورة هي:",
   "opts": [
    [
     "A",
     "NaCl molecules only",
     "جزيئات NaCl بس"
    ],
    [
     "B",
     "Na+ and Cl- ions",
     "أيونات Na+ و Cl-"
    ],
    [
     "C",
     "Electrons only",
     "إلكترونات بس"
    ],
    [
     "D",
     "Neutral sodium atoms",
     "ذرات صوديوم متعادلة"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Na+ and Cl- ions",
   "ex": "Dissociation gives separate Na+ and Cl- ions.",
   "exAr": "التفكك بيدّينا أيونات Na+ و Cl- منفصلة."
  },
  {
   "t": "qa",
   "n": 12,
   "q": "A weak electrolyte is characterized by:",
   "qAr": "الإلكتروليت الضعيف يتميز بـ:",
   "opts": [
    [
     "A",
     "Only a few ions in solution",
     "أيونات قليلة بس في المحلول"
    ],
    [
     "B",
     "Complete ionization",
     "تأين كامل"
    ],
    [
     "C",
     "No ions at all",
     "مفيش أيونات خالص"
    ],
    [
     "D",
     "Only solid particles",
     "جزيئات صلبة بس"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Only a few ions in solution",
   "ex": "It ionizes partially, so few ions and weak conduction.",
   "exAr": "بيتأين جزئيًا، فبيدّي أيونات قليلة وتوصيل ضعيف."
  },
  {
   "t": "qa",
   "n": 13,
   "q": "Which is given as an example of a weak electrolyte?",
   "qAr": "إيه المذكور كمثال على إلكتروليت ضعيف؟",
   "opts": [
    [
     "A",
     "NaCl",
     "NaCl"
    ],
    [
     "B",
     "HF",
     "HF"
    ],
    [
     "C",
     "Sucrose",
     "السكروز"
    ],
    [
     "D",
     "Brass",
     "النحاس الأصفر"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · HF",
   "ex": "HF is a weak acid and ionizes partially in water.",
   "exAr": "HF حمض ضعيف بيتأين جزئيًا في الماء."
  },
  {
   "t": "qa",
   "n": 14,
   "q": "A nonelectrolyte:",
   "qAr": "غير الإلكتروليت:",
   "opts": [
    [
     "A",
     "Forms many ions",
     "بيكوّن أيونات كتير"
    ],
    [
     "B",
     "Conducts electricity strongly",
     "بيوصّل الكهرباء بقوة"
    ],
    [
     "C",
     "Does not form ions in solution",
     "مش بيكوّن أيونات في المحلول"
    ],
    [
     "D",
     "Must be an ionic solid",
     "لازم يكون صلب أيوني"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · Does not form ions in solution",
   "ex": "No ions means no conduction.",
   "exAr": "من غير أيونات مفيش توصيل كهربي."
  },
  {
   "t": "qa",
   "n": 15,
   "q": "Which substance is listed as a nonelectrolyte?",
   "qAr": "إيه المادة المذكورة كغير إلكتروليت؟",
   "opts": [
    [
     "A",
     "HCl",
     "HCl"
    ],
    [
     "B",
     "KOH",
     "KOH"
    ],
    [
     "C",
     "Sucrose",
     "السكروز"
    ],
    [
     "D",
     "MgCl2",
     "MgCl2"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · Sucrose",
   "ex": "Sucrose dissolves as molecules, with no ions.",
   "exAr": "السكروز سكر جزيئي بيذوب كجزيئات من غير أيونات."
  },
  {
   "t": "h",
   "en": "Leg 3 · Solubility and its factors",
   "ar": "المرحلة 3 · الذوبانية وعواملها"
  },
  {
   "t": "qa",
   "n": 16,
   "q": "Solubility is defined in the lecture as the amount of substance dissolved in:",
   "qAr": "الذوبانية في المحاضرة هي كمية المادة المذابة في:",
   "opts": [
    [
     "A",
     "1 g of solvent at any temperature",
     "١ جم مذيب عند أي درجة حرارة"
    ],
    [
     "B",
     "100 g of solvent at a given temperature",
     "١٠٠ جم مذيب عند درجة حرارة معينة"
    ],
    [
     "C",
     "1 L of solution at room temperature only",
     "١ لتر محلول عند حرارة الغرفة بس"
    ],
    [
     "D",
     "100 mL of solute",
     "١٠٠ مل مذاب"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · 100 g of solvent at a given temperature",
   "ex": "Grams of solute per 100 g of solvent at a given temperature.",
   "exAr": "عدد جرامات المذاب في ١٠٠ جم مذيب عند درجة حرارة معينة."
  },
  {
   "t": "qa",
   "n": 17,
   "q": "The stated solubility of NaCl at 20 °C is:",
   "qAr": "ذوبانية NaCl عند ٢٠°م المذكورة هي:",
   "opts": [
    [
     "A",
     "18 g per 100 g water",
     "١٨ جم لكل ١٠٠ جم ماء"
    ],
    [
     "B",
     "28 g per 100 g water",
     "٢٨ جم لكل ١٠٠ جم ماء"
    ],
    [
     "C",
     "36 g per 100 g water",
     "٣٦ جم لكل ١٠٠ جم ماء"
    ],
    [
     "D",
     "50 g per 100 g water",
     "٥٠ جم لكل ١٠٠ جم ماء"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · 36 g per 100 g water",
   "ex": "36 g of NaCl per 100 g of water at 20 °C.",
   "exAr": "٣٦ جم NaCl لكل ١٠٠ جم ماء عند ٢٠°م."
  },
  {
   "t": "qa",
   "n": 18,
   "q": "A saturated solution contains:",
   "qAr": "المحلول المشبع يحتوي على:",
   "opts": [
    [
     "A",
     "No dissolved solute",
     "مفيش مذاب"
    ],
    [
     "B",
     "Less than the maximum amount of solute",
     "أقل من أقصى كمية مذاب"
    ],
    [
     "C",
     "The maximum amount of dissolved solute at a given temperature",
     "أقصى كمية مذابة عند درجة حرارة معينة"
    ],
    [
     "D",
     "More solute than any possible limit",
     "أكتر من أي حد ممكن"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · The maximum amount of dissolved solute at a given temperature",
   "ex": "A saturated solution sits at the solubility limit for that temperature.",
   "exAr": "المشبع واقف عند حد الذوبانية لدرجة الحرارة دي."
  },
  {
   "t": "qa",
   "n": 19,
   "q": "At 20 °C, 28 g NaCl in 100 g water is described as:",
   "qAr": "عند ٢٠°م، ٢٨ جم NaCl في ١٠٠ جم ماء توصف بأنها:",
   "opts": [
    [
     "A",
     "Saturated",
     "مشبع"
    ],
    [
     "B",
     "Unsaturated",
     "غير مشبع"
    ],
    [
     "C",
     "Supersaturated",
     "فوق مشبع"
    ],
    [
     "D",
     "A pure solvent",
     "مذيب نقي"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Unsaturated",
   "ex": "The limit is 36 g, so 28 g can still dissolve more.",
   "exAr": "الحد ٣٦ جم، و٢٨ أقل منه، فالمحلول لسه يقدر يذيب أكتر."
  },
  {
   "t": "qa",
   "n": 20,
   "q": "A supersaturated solution contains:",
   "qAr": "المحلول فوق المشبع يحتوي على:",
   "opts": [
    [
     "A",
     "Less solute than a saturated solution",
     "مذاب أقل من المشبع"
    ],
    [
     "B",
     "More dissolved solute than a saturated solution at a definite temperature",
     "مذاب أكتر من المشبع عند درجة حرارة محددة"
    ],
    [
     "C",
     "No solute",
     "مفيش مذاب"
    ],
    [
     "D",
     "Only undissolved crystals",
     "بلورات غير مذابة بس"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · More dissolved solute than a saturated solution at a definite temperature",
   "ex": "It holds more than the solubility limit, and any disturbance precipitates it.",
   "exAr": "فيه مذاب أكتر من حد الذوبانية، وأي اضطراب بيرسّبه."
  },
  {
   "t": "qa",
   "n": 21,
   "q": "At equilibrium in a saturated solution, the rate of dissolving is:",
   "qAr": "عند الاتزان في محلول مشبع، سرعة الذوبان:",
   "opts": [
    [
     "A",
     "Greater than the crystallization rate",
     "أكبر من التبلور"
    ],
    [
     "B",
     "Less than the crystallization rate",
     "أقل من التبلور"
    ],
    [
     "C",
     "Equal to the rate of crystallization",
     "مساوية لسرعة التبلور"
    ],
    [
     "D",
     "Always zero",
     "دايمًا صفر"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · Equal to the rate of crystallization",
   "ex": "Equilibrium means dissolving rate = crystallization rate.",
   "exAr": "الاتزان معناه معدل الذوبان = معدل التبلور."
  },
  {
   "t": "qa",
   "n": 22,
   "q": "Which tendency favors the dissolving process?",
   "qAr": "أي ميل يشجّع عملية الذوبان؟",
   "opts": [
    [
     "A",
     "Tendency toward disorder",
     "الميل للعشوائية"
    ],
    [
     "B",
     "Tendency toward crystallization only",
     "الميل للتبلور بس"
    ],
    [
     "C",
     "Decrease in solvent amount",
     "نقص كمية المذيب"
    ],
    [
     "D",
     "Increase in particle size",
     "زيادة حجم الجزيئات"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Tendency toward disorder",
   "ex": "The system tends toward greater disorder, which drives dissolving.",
   "exAr": "النظام بيميل لزيادة العشوائية، وده بيدفع عملية الذوبان."
  },
  {
   "t": "qa",
   "n": 23,
   "q": "Which interaction favors dissolving?",
   "qAr": "أي تفاعل بين الجزيئات يشجّع الذوبان؟",
   "opts": [
    [
     "A",
     "Solute-solute attraction only",
     "تجاذب مذاب-مذاب بس"
    ],
    [
     "B",
     "Solvent-solvent attraction only",
     "تجاذب مذيب-مذيب بس"
    ],
    [
     "C",
     "Attraction between solute and solvent particles",
     "التجاذب بين جزيئات المذاب والمذيب"
    ],
    [
     "D",
     "No intermolecular attraction",
     "مفيش تجاذب"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · Attraction between solute and solvent particles",
   "ex": "Solute-solvent attraction breaks the separate bonds and allows mixing.",
   "exAr": "التجاذب بين المذاب والمذيب بيكسر روابط كل منهما ويسمح بالانتشار."
  },
  {
   "t": "qa",
   "n": 24,
   "q": "The solubility of most solids in water generally:",
   "qAr": "ذوبانية معظم المواد الصلبة في الماء عمومًا:",
   "opts": [
    [
     "A",
     "Decreases as temperature increases",
     "بتقل مع زيادة الحرارة"
    ],
    [
     "B",
     "Increases as temperature increases",
     "بتزيد مع زيادة الحرارة"
    ],
    [
     "C",
     "Is always unchanged by temperature",
     "مش بتتغير بالحرارة"
    ],
    [
     "D",
     "Becomes zero at high temperature",
     "بتبقى صفر عند الحرارة العالية"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Increases as temperature increases",
   "ex": "Most solid salts dissolve more as the temperature rises.",
   "exAr": "أغلب الأملاح الصلبة ذوبانيتها بتزيد بالحرارة."
  },
  {
   "t": "qa",
   "n": 25,
   "q": "The solubility of gases in water generally:",
   "qAr": "ذوبانية الغازات في الماء عمومًا:",
   "opts": [
    [
     "A",
     "Increases as temperature increases",
     "بتزيد مع الحرارة"
    ],
    [
     "B",
     "Decreases as temperature increases",
     "بتقل مع الحرارة"
    ],
    [
     "C",
     "Is independent of temperature",
     "مستقلة عن الحرارة"
    ],
    [
     "D",
     "Always equals that of solids",
     "دايمًا زي المواد الصلبة"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Decreases as temperature increases",
   "ex": "Heat drives the dissolved gas out, which is why a cold fizzy drink holds its gas.",
   "exAr": "الحرارة بتطرد الغاز المذاب، وعشان كده المشروب الساقع بيحتفظ بالغاز."
  },
  {
   "t": "qa",
   "n": 26,
   "q": "Pressure changes have little effect on the solubility of:",
   "qAr": "تغيرات الضغط تأثيرها ضعيف على ذوبانية:",
   "opts": [
    [
     "A",
     "Gases in water",
     "الغازات في الماء"
    ],
    [
     "B",
     "Ionic substances in water",
     "المواد الأيونية في الماء"
    ],
    [
     "C",
     "All liquids",
     "كل السوائل"
    ],
    [
     "D",
     "All gases",
     "كل الغازات"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Ionic substances in water",
   "ex": "Henry's law covers gases; pressure barely affects ionic solids.",
   "exAr": "قانون هنري للغازات، والضغط مش بيأثر في ذوبانية الأملاح الأيونية."
  },
  {
   "t": "qa",
   "n": 27,
   "q": "Henry's law in the lecture is expressed as:",
   "qAr": "قانون هنري في المحاضرة مكتوب كالتالي:",
   "opts": [
    [
     "A",
     "S = KH / P",
     "S = KH ÷ P"
    ],
    [
     "B",
     "S = KH × P",
     "S = KH × P"
    ],
    [
     "C",
     "S = P / KH",
     "S = P ÷ KH"
    ],
    [
     "D",
     "S = KH + P",
     "S = KH + P"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · S = KH × P",
   "ex": "Solubility is directly proportional to the partial pressure of the gas.",
   "exAr": "الذوبانية تتناسب طرديًا مع الضغط الجزئي للغاز."
  },
  {
   "t": "qa",
   "n": 28,
   "q": "According to Henry's law, gas solubility increases when:",
   "qAr": "حسب قانون هنري، ذوبانية الغاز بتزيد لما:",
   "opts": [
    [
     "A",
     "Pressure above the liquid increases",
     "الضغط فوق السائل يزيد"
    ],
    [
     "B",
     "Pressure above the liquid decreases",
     "الضغط فوق السائل يقل"
    ],
    [
     "C",
     "Temperature always increases",
     "الحرارة تزيد دايمًا"
    ],
    [
     "D",
     "The liquid is removed",
     "السائل يتشال"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Pressure above the liquid increases",
   "ex": "More pressure means more dissolved gas.",
   "exAr": "ضغط أعلى = غاز مذاب أكتر."
  },
  {
   "t": "qa",
   "n": 29,
   "q": "Soda is carbonated at high pressure to increase the solubility of:",
   "qAr": "المياه الغازية بتتشبع بضغط عالي لزيادة ذوبانية:",
   "opts": [
    [
     "A",
     "NaCl",
     "NaCl"
    ],
    [
     "B",
     "O2",
     "O2"
    ],
    [
     "C",
     "CO2",
     "CO2"
    ],
    [
     "D",
     "N2",
     "N2"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · CO2",
   "ex": "High pressure dissolves more CO2, and it escapes when the can is opened.",
   "exAr": "الضغط العالي بيحل CO2 أكتر، ولما تفتح العلبة الضغط يقل والغاز يطلع."
  },
  {
   "t": "h",
   "en": "Leg 4 · Concentration units",
   "ar": "المرحلة 4 · وحدات التركيز"
  },
  {
   "t": "qa",
   "n": 30,
   "q": "Concentration expresses the relative amount of:",
   "qAr": "التركيز يعبّر عن الكمية النسبية لـ:",
   "opts": [
    [
     "A",
     "Solvent in the container",
     "المذيب في الإناء"
    ],
    [
     "B",
     "Solute dissolved in a given amount of solution",
     "المذاب في كمية معينة من المحلول"
    ],
    [
     "C",
     "Vessel material",
     "مادة الإناء"
    ],
    [
     "D",
     "Undissolved solid only",
     "الصلب غير المذاب بس"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Solute dissolved in a given amount of solution",
   "ex": "Concentration is the ratio of solute to solution.",
   "exAr": "التركيز = نسبة المذاب إلى المحلول."
  },
  {
   "t": "qa",
   "n": 31,
   "q": "The terms concentrated and dilute are described as:",
   "qAr": "مصطلحَي «مركّز» و«مخفف»:",
   "opts": [
    [
     "A",
     "Absolute terms",
     "مصطلحات مطلقة"
    ],
    [
     "B",
     "Relative qualitative terms",
     "مصطلحات نسبية وصفية"
    ],
    [
     "C",
     "Units of molarity",
     "وحدات مولارية"
    ],
    [
     "D",
     "Measures of density",
     "قياسات للكثافة"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Relative qualitative terms",
   "ex": "They carry no number; they compare two solutions qualitatively.",
   "exAr": "مفيش رقم محدد؛ نسبة وصفية للمقارنة بين محلولين."
  },
  {
   "t": "qa",
   "n": 32,
   "q": "Mass percentage (% w/w) is based on:",
   "qAr": "النسبة الوزنية (% w/w) مبنية على:",
   "opts": [
    [
     "A",
     "Grams of solute per 100 g of solution",
     "جرامات مذاب لكل ١٠٠ جم محلول"
    ],
    [
     "B",
     "mL of solute per 100 mL solution",
     "مل مذاب لكل ١٠٠ مل محلول"
    ],
    [
     "C",
     "Moles per litre",
     "مولات لكل لتر"
    ],
    [
     "D",
     "Moles per kg solvent",
     "مولات لكل كجم مذيب"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Grams of solute per 100 g of solution",
   "ex": "% w/w = (mass of solute ÷ mass of solution) × 100.",
   "exAr": "النسبة الوزنية = (كتلة المذاب ÷ كتلة المحلول) × ١٠٠."
  },
  {
   "t": "qa",
   "n": 33,
   "q": "Volume percentage (% v/v) is based on:",
   "qAr": "النسبة الحجمية (% v/v) مبنية على:",
   "opts": [
    [
     "A",
     "Grams of solute per 100 g solution",
     "جرامات مذاب لكل ١٠٠ جم محلول"
    ],
    [
     "B",
     "mL of solute per 100 mL final solution",
     "مل مذاب لكل ١٠٠ مل محلول نهائي"
    ],
    [
     "C",
     "Moles of solute per litre",
     "مولات مذاب لكل لتر"
    ],
    [
     "D",
     "Equivalents per litre",
     "مكافئات لكل لتر"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · mL of solute per 100 mL final solution",
   "ex": "% v/v compares the solute volume with the final solution volume.",
   "exAr": "النسبة الحجمية بين حجم المذاب والمحلول النهائي."
  },
  {
   "t": "qa",
   "n": 34,
   "q": "Mass/volume percentage (% w/v) is based on:",
   "qAr": "النسبة الوزنية/الحجمية (% w/v) مبنية على:",
   "opts": [
    [
     "A",
     "Grams of solute per 100 mL final solution",
     "جرامات مذاب لكل ١٠٠ مل محلول نهائي"
    ],
    [
     "B",
     "mL of solute per 100 g solvent",
     "مل مذاب لكل ١٠٠ جم مذيب"
    ],
    [
     "C",
     "Moles per kg solvent",
     "مولات لكل كجم مذيب"
    ],
    [
     "D",
     "Grams of solvent per litre",
     "جرامات مذيب لكل لتر"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Grams of solute per 100 mL final solution",
   "ex": "% w/v = grams of solute in 100 mL of the final solution.",
   "exAr": "وزن/حجم = جرامات المذاب في ١٠٠ مل من المحلول النهائي."
  },
  {
   "t": "qa",
   "n": 35,
   "q": "Molarity is the number of moles of solute per:",
   "qAr": "المولارية هي عدد مولات المذاب لكل:",
   "opts": [
    [
     "A",
     "Kilogram of solvent",
     "كيلوجرام مذيب"
    ],
    [
     "B",
     "Litre of solution",
     "لتر محلول"
    ],
    [
     "C",
     "100 g of solution",
     "١٠٠ جم محلول"
    ],
    [
     "D",
     "Litre of solvent only",
     "لتر مذيب بس"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Litre of solution",
   "ex": "Molarity divides by the final solution volume in litres.",
   "exAr": "المولارية بتقسم على حجم المحلول النهائي باللتر."
  },
  {
   "t": "qa",
   "n": 36,
   "q": "The unit commonly used for molarity is:",
   "qAr": "الوحدة المستخدمة للمولارية هي:",
   "opts": [
    [
     "A",
     "mol kg-1",
     "مول/كجم"
    ],
    [
     "B",
     "mol L-1",
     "مول/لتر"
    ],
    [
     "C",
     "g mol-1",
     "جم/مول"
    ],
    [
     "D",
     "eq kg-1",
     "مكافئ/كجم"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · mol L-1",
   "ex": "Moles per litre is M.",
   "exAr": "مول لكل لتر = مولارية."
  },
  {
   "t": "qa",
   "n": 37,
   "q": "Molality is the number of moles of solute per:",
   "qAr": "المولالية هي عدد مولات المذاب لكل:",
   "opts": [
    [
     "A",
     "Litre of solution",
     "لتر محلول"
    ],
    [
     "B",
     "Kilogram of solvent",
     "كيلوجرام مذيب"
    ],
    [
     "C",
     "100 mL of solution",
     "١٠٠ مل محلول"
    ],
    [
     "D",
     "Kilogram of solution",
     "كيلوجرام محلول"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Kilogram of solvent",
   "ex": "Molality divides by the mass of solvent in kilograms, not the solution volume.",
   "exAr": "المولالية بتقسم على كتلة المذيب بالكيلوجرام، مش على حجم المحلول."
  },
  {
   "t": "qa",
   "n": 38,
   "q": "Molality is useful in colligative-property studies because it is:",
   "qAr": "المولالية مفيدة في الخصائص التجميعية لأنها:",
   "opts": [
    [
     "A",
     "Dependent on solution volume expansion",
     "بتعتمد على تمدد الحجم"
    ],
    [
     "B",
     "Independent of temperature-related volume changes",
     "مستقلة عن تغيرات الحجم الناتجة عن الحرارة"
    ],
    [
     "C",
     "Always equal to molarity",
     "دايمًا مساوية للمولارية"
    ],
    [
     "D",
     "Measured in equivalents per litre",
     "بتقاس بالمكافئات لكل لتر"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Independent of temperature-related volume changes",
   "ex": "Mass does not change with temperature the way volume does.",
   "exAr": "الكتلة مش بتتغير بالحرارة زي الحجم، فالنتيجة تفضل ثابتة."
  },
  {
   "t": "qa",
   "n": 39,
   "q": "Normality is defined as:",
   "qAr": "العيارية تُعرَّف بأنها:",
   "opts": [
    [
     "A",
     "Moles per kilogram of solvent",
     "مولات لكل كجم مذيب"
    ],
    [
     "B",
     "Equivalents per litre of solution",
     "مكافئات لكل لتر محلول"
    ],
    [
     "C",
     "Grams per 100 mL solution",
     "جرامات لكل ١٠٠ مل محلول"
    ],
    [
     "D",
     "Moles of component over total moles",
     "مولات المكوّن ÷ مجموع المولات"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Equivalents per litre of solution",
   "ex": "Normality is the number of equivalents in one litre of solution.",
   "exAr": "العيارية = عدد المكافئات في لتر المحلول."
  },
  {
   "t": "qa",
   "n": 40,
   "q": "The relationship between normality and molarity in the lecture is:",
   "qAr": "العلاقة بين العيارية والمولارية في المحاضرة هي:",
   "opts": [
    [
     "A",
     "N = M / n-factor",
     "N = M ÷ n"
    ],
    [
     "B",
     "N = M × n-factor",
     "N = M × n"
    ],
    [
     "C",
     "N = M + n-factor",
     "N = M + n"
    ],
    [
     "D",
     "N = M squared",
     "N = M²"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · N = M × n-factor",
   "ex": "Multiply the molarity by the n-factor.",
   "exAr": "بتضرب المولارية في معامل التكافؤ n."
  },
  {
   "t": "qa",
   "n": 41,
   "q": "The n-factor may represent the number of reactive H+ or OH- units, or:",
   "qAr": "معامل n ممكن يمثل عدد وحدات H+ أو OH- التفاعلية، أو:",
   "opts": [
    [
     "A",
     "The number of solvent molecules",
     "عدد جزيئات المذيب"
    ],
    [
     "B",
     "The number of electrons transferred per formula unit in redox",
     "عدد الإلكترونات المنقولة لكل وحدة صيغة في الأكسدة والاختزال"
    ],
    [
     "C",
     "The solution density",
     "كثافة المحلول"
    ],
    [
     "D",
     "The molar mass",
     "الكتلة المولية"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · The number of electrons transferred per formula unit in redox",
   "ex": "In redox reactions n is the number of electrons exchanged.",
   "exAr": "في تفاعلات الأكسدة والاختزال n = عدد الإلكترونات المتبادلة."
  },
  {
   "t": "qa",
   "n": 42,
   "q": "Normality is reaction-dependent, so one should always state the:",
   "qAr": "العيارية تعتمد على التفاعل، فلازم تحدد دائمًا:",
   "opts": [
    [
     "A",
     "Colour of the solution",
     "لون المحلول"
    ],
    [
     "B",
     "Reaction or equivalence basis",
     "أساس التفاعل أو التكافؤ"
    ],
    [
     "C",
     "Container volume only",
     "حجم الإناء بس"
    ],
    [
     "D",
     "Solvent brand",
     "نوع المذيب"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Reaction or equivalence basis",
   "ex": "The same solution can have a different normality in a different reaction.",
   "exAr": "نفس المحلول ممكن تكون له عيارية مختلفة حسب التفاعل."
  },
  {
   "t": "qa",
   "n": 43,
   "q": "The normality of 0.10 M H2SO4, using n-factor 2, is:",
   "qAr": "عيارية محلول 0.10 M من H2SO4 بمعامل n = 2 هي:",
   "opts": [
    [
     "A",
     "0.05 N",
     "0.05 N"
    ],
    [
     "B",
     "0.10 N",
     "0.10 N"
    ],
    [
     "C",
     "0.20 N",
     "0.20 N"
    ],
    [
     "D",
     "2.0 N",
     "2.0 N"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · 0.20 N",
   "ex": "N = 0.10 × 2 = 0.20 N, because each mole of H2SO4 gives 2 H+.",
   "exAr": "N = 0.10 × 2 = 0.20، لأن كل مول بيدّي 2H+."
  },
  {
   "t": "qa",
   "n": 44,
   "q": "Mole fraction of component i is:",
   "qAr": "الكسر المولي للمكوّن i هو:",
   "opts": [
    [
     "A",
     "n_i divided by total moles",
     "مولات المكوّن ÷ مجموع المولات"
    ],
    [
     "B",
     "Mass of solute divided by volume",
     "كتلة المذاب ÷ الحجم"
    ],
    [
     "C",
     "Moles per litre",
     "مولات لكل لتر"
    ],
    [
     "D",
     "Equivalents per litre",
     "مكافئات لكل لتر"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · n_i divided by total moles",
   "ex": "Mole fraction = moles of the component over the total moles.",
   "exAr": "الكسر المولي = مولات المكوّن ÷ مجموع مولات كل المكونات."
  },
  {
   "t": "qa",
   "n": 45,
   "q": "The sum of mole fractions of all components in a mixture is:",
   "qAr": "مجموع الكسور المولية لكل المكونات يساوي:",
   "opts": [
    [
     "A",
     "0",
     "صفر"
    ],
    [
     "B",
     "0.5",
     "٠٫٥"
    ],
    [
     "C",
     "1",
     "١"
    ],
    [
     "D",
     "100",
     "١٠٠"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · 1",
   "ex": "Mole fractions always add up to 1.",
   "exAr": "مجموع الكسور المولية دايمًا = ١."
  },
  {
   "t": "qa",
   "n": 46,
   "q": "The mass-basis expression for ppm is:",
   "qAr": "صيغة ppm على أساس الكتلة هي:",
   "opts": [
    [
     "A",
     "(mass solute / mass mixture) × 10^3",
     "النسبة × ١٠³"
    ],
    [
     "B",
     "(mass solute / mass mixture) × 10^6",
     "النسبة × ١٠⁶"
    ],
    [
     "C",
     "(mass solute / mass mixture) × 10^9",
     "النسبة × ١٠⁹"
    ],
    [
     "D",
     "mass solute × volume",
     "كتلة المذاب × الحجم"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · (mass solute / mass mixture) × 10^6",
   "ex": "Parts per million multiplies the mass ratio by 10^6.",
   "exAr": "جزء في المليون = النسبة × ١٠⁶."
  },
  {
   "t": "qa",
   "n": 47,
   "q": "The mass-basis expression for ppb is:",
   "qAr": "صيغة ppb على أساس الكتلة هي:",
   "opts": [
    [
     "A",
     "(mass solute / mass mixture) × 10^6",
     "النسبة × ١٠⁶"
    ],
    [
     "B",
     "(mass solute / mass mixture) × 10^9",
     "النسبة × ١٠⁹"
    ],
    [
     "C",
     "moles / volume",
     "مولات ÷ حجم"
    ],
    [
     "D",
     "mass / 100 g",
     "كتلة ÷ ١٠٠ جم"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · (mass solute / mass mixture) × 10^9",
   "ex": "Parts per billion multiplies the mass ratio by 10^9.",
   "exAr": "جزء في البليون = النسبة × ١٠⁹."
  },
  {
   "t": "qa",
   "n": 48,
   "q": "For dilute aqueous solutions of density near 1.00 kg/L, 1 ppm is approximately:",
   "qAr": "في المحاليل المخففة بكثافة قريبة من ١ كجم/لتر، الـ1 ppm تساوي تقريبًا:",
   "opts": [
    [
     "A",
     "1 g/L",
     "١ جم/لتر"
    ],
    [
     "B",
     "1 mg/L",
     "١ مجم/لتر"
    ],
    [
     "C",
     "1 microgram/L",
     "١ ميكروجرام/لتر"
    ],
    [
     "D",
     "1 ng/L",
     "١ نانوجرام/لتر"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · 1 mg/L",
   "ex": "With density near 1 kg/L, 1 mg/L is about 1 ppm.",
   "exAr": "لما الكثافة ≈ ١ كجم/لتر، ١ مجم/لتر = ١ ppm تقريبًا."
  },
  {
   "t": "qa",
   "n": 49,
   "q": "For the same dilute solutions, 1 ppb is approximately:",
   "qAr": "في نفس المحاليل المخففة، الـ1 ppb تساوي تقريبًا:",
   "opts": [
    [
     "A",
     "1 mg/L",
     "١ مجم/لتر"
    ],
    [
     "B",
     "1 g/L",
     "١ جم/لتر"
    ],
    [
     "C",
     "1 microgram/L",
     "١ ميكروجرام/لتر"
    ],
    [
     "D",
     "1 mol/L",
     "١ مول/لتر"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · 1 microgram/L",
   "ex": "ppb is a thousand times smaller than ppm, so it is micrograms per litre.",
   "exAr": "ppb أصغر من ppm بألف مرة، يعني ميكروجرام لكل لتر."
  },
  {
   "t": "qa",
   "n": 50,
   "q": "Formality (F) is based on:",
   "qAr": "الفورماليتي مبنية على:",
   "opts": [
    [
     "A",
     "Formula moles of solute added per litre of final solution",
     "مولات الصيغة المضافة لكل لتر محلول نهائي"
    ],
    [
     "B",
     "Moles of ions only per kilogram of solvent",
     "مولات الأيونات بس لكل كجم مذيب"
    ],
    [
     "C",
     "Grams of solute per 100 mL",
     "جرامات مذاب لكل ١٠٠ مل"
    ],
    [
     "D",
     "Equivalents per litre",
     "مكافئات لكل لتر"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Formula moles of solute added per litre of final solution",
   "ex": "Formality counts the formula moles added, not the moles left after dissociation.",
   "exAr": "الفورماليتي بتحسب مولات الصيغة اللي اتضافت، مش المولات الفعلية بعد التفكك."
  },
  {
   "t": "qa",
   "n": 51,
   "q": "Formality is useful particularly for:",
   "qAr": "الفورماليتي مفيدة بشكل خاص مع:",
   "opts": [
    [
     "A",
     "Nonpolar gases only",
     "الغازات غير القطبية بس"
    ],
    [
     "B",
     "Ionic compounds that dissociate in solution",
     "المركبات الأيونية اللي بتتفكك"
    ],
    [
     "C",
     "Pure solvents",
     "المذيبات النقية"
    ],
    [
     "D",
     "Suspensions",
     "المعلّقات"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Ionic compounds that dissociate in solution",
   "ex": "The particle count changes after dissociation, so we count the formula added.",
   "exAr": "عدد الجزيئات بيختلف بعد التفكك، فبنحسب على الصيغة المضافة."
  },
  {
   "t": "qa",
   "n": 52,
   "q": "In the molarity formula M = n/L, L represents:",
   "qAr": "في قانون المولارية، الرمز L يعني:",
   "opts": [
    [
     "A",
     "Mass of solvent in kg",
     "كتلة المذيب بالكجم"
    ],
    [
     "B",
     "Volume of final solution in litres",
     "حجم المحلول النهائي باللتر"
    ],
    [
     "C",
     "Molar mass",
     "الكتلة المولية"
    ],
    [
     "D",
     "Number of ions",
     "عدد الأيونات"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Volume of final solution in litres",
   "ex": "Always the final solution volume, not the solvent volume.",
   "exAr": "دايمًا حجم المحلول النهائي، مش حجم المذيب."
  },
  {
   "t": "h",
   "en": "Leg 5 · Dilution and calculations",
   "ar": "المرحلة 5 · التخفيف والحسابات"
  },
  {
   "t": "qa",
   "n": 53,
   "q": "A solution contains 0.25 mol solute in 500 mL final solution. Its molarity is:",
   "qAr": "محلول فيه 0.25 مول في 500 مل محلول نهائي. المولارية:",
   "opts": [
    [
     "A",
     "0.125 M",
     "0.125"
    ],
    [
     "B",
     "0.25 M",
     "0.25"
    ],
    [
     "C",
     "0.50 M",
     "0.50"
    ],
    [
     "D",
     "2.0 M",
     "2.0"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · 0.50 M",
   "ex": "500 mL is 0.5 L, so M = 0.25 ÷ 0.5 = 0.50 M.",
   "exAr": "٥٠٠ مل = ٠٫٥ لتر، وM = 0.25 ÷ 0.5 = 0.50."
  },
  {
   "t": "qa",
   "n": 54,
   "q": "A solution contains 0.30 mol solute in 0.75 kg solvent. Its molality is:",
   "qAr": "محلول فيه 0.30 مول في 0.75 كجم مذيب. المولالية:",
   "opts": [
    [
     "A",
     "0.225 m",
     "0.225"
    ],
    [
     "B",
     "0.40 m",
     "0.40"
    ],
    [
     "C",
     "0.75 m",
     "0.75"
    ],
    [
     "D",
     "2.50 m",
     "2.50"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · 0.40 m",
   "ex": "m = 0.30 ÷ 0.75 = 0.40 mol/kg.",
   "exAr": "المولالية = 0.30 ÷ 0.75 = 0.40."
  },
  {
   "t": "qa",
   "n": 55,
   "q": "A mixture contains 12 g solute and 188 g solvent. Its mass percentage is:",
   "qAr": "خليط فيه ١٢ جم مذاب و١٨٨ جم مذيب. النسبة الوزنية:",
   "opts": [
    [
     "A",
     "4% w/w",
     "٤٪"
    ],
    [
     "B",
     "6.38% w/w",
     "٦٫٣٨٪"
    ],
    [
     "C",
     "12% w/w",
     "١٢٪"
    ],
    [
     "D",
     "18% w/w",
     "١٨٪"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · 6.38% w/w",
   "ex": "The deck's answer, 6.38%, divides by the solvent mass alone. By the definition the denominator is the solution mass (12 + 188 = 200 g), which gives 6.00% w/w. Watch this one in the exam.",
   "exAr": "إجابة الملف ٦٫٣٨٪ جاية من القسمة على كتلة المذيب لوحدها. والتعريف بيقسم على كتلة المحلول (١٢ + ١٨٨ = ٢٠٠ جم) فتطلع ٦٫٠٠٪. خد بالك منها في الامتحان."
  },
  {
   "t": "qa",
   "n": 56,
   "q": "A solution contains 3 g solute in 150 mL final solution. Its % w/v is:",
   "qAr": "محلول فيه ٣ جم مذاب في ١٥٠ مل محلول نهائي. النسبة w/v:",
   "opts": [
    [
     "A",
     "1% w/v",
     "١٪"
    ],
    [
     "B",
     "2% w/v",
     "٢٪"
    ],
    [
     "C",
     "3% w/v",
     "٣٪"
    ],
    [
     "D",
     "5% w/v",
     "٥٪"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · 2% w/v",
   "ex": "% w/v = (3 ÷ 150) × 100 = 2%.",
   "exAr": "وزن/حجم = (3 ÷ 150) × 100 = 2٪."
  },
  {
   "t": "qa",
   "n": 57,
   "q": "A mixture contains 3 mol A and 7 mol B. The mole fraction of A is:",
   "qAr": "خليط فيه ٣ مول A و٧ مول B. الكسر المولي لـ A:",
   "opts": [
    [
     "A",
     "0.30",
     "0.30"
    ],
    [
     "B",
     "0.43",
     "0.43"
    ],
    [
     "C",
     "0.70",
     "0.70"
    ],
    [
     "D",
     "3.0",
     "3.0"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · 0.30",
   "ex": "Mole fraction = 3 ÷ (3 + 7) = 0.30.",
   "exAr": "الكسر المولي = 3 ÷ (3 + 7) = 0.30."
  },
  {
   "t": "qa",
   "n": 58,
   "q": "The dilution equation given in the lecture is:",
   "qAr": "قانون التخفيف في المحاضرة هو:",
   "opts": [
    [
     "A",
     "C1 + V1 = C2 + V2",
     "C1 + V1 = C2 + V2"
    ],
    [
     "B",
     "C1V1 = C2V2",
     "C1V1 = C2V2"
    ],
    [
     "C",
     "C1/C2 = V1V2",
     "C1 ÷ C2 = V1V2"
    ],
    [
     "D",
     "C1V2 = C2V1 squared",
     "C1V2 = C2V1²"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · C1V1 = C2V2",
   "ex": "The moles stay the same before and after dilution, so concentration times volume is constant.",
   "exAr": "عدد المولات ثابت قبل وبعد التخفيف، فالتركيز × الحجم ثابت."
  },
  {
   "t": "qa",
   "n": 59,
   "q": "To prepare 100 mL of 0.10 M from a 1.0 M stock, the required stock volume is:",
   "qAr": "لتحضير ١٠٠ مل 0.10 M من مخزون 1.0 M، حجم المخزون المطلوب:",
   "opts": [
    [
     "A",
     "1 mL",
     "١ مل"
    ],
    [
     "B",
     "5 mL",
     "٥ مل"
    ],
    [
     "C",
     "10 mL",
     "١٠ مل"
    ],
    [
     "D",
     "100 mL",
     "١٠٠ مل"
    ]
   ],
   "a": "C",
   "steps": [],
   "ansText": "C · 10 mL",
   "ex": "V1 = (0.10 × 100) ÷ 1.0 = 10 mL, then make up to 100 mL with water.",
   "exAr": "الحجم = (0.10 × 100) ÷ 1.0 = ١٠ مل، وبعدين نكمّل بالماء لـ١٠٠ مل."
  },
  {
   "t": "qa",
   "n": 60,
   "q": "When preparing a solution to a specified final volume, the correct procedure is to:",
   "qAr": "عند تحضير محلول بحجم نهائي محدد، الخطوات الصح:",
   "opts": [
    [
     "A",
     "Measure the solvent volume first and add solute without adjustment",
     "نقيس حجم المذيب ونضيف المذاب من غير تعديل"
    ],
    [
     "B",
     "Dissolve the solute first, then make up to the calibration mark",
     "نذيب المذاب الأول وبعدين نكمّل لحد علامة المعايرة"
    ],
    [
     "C",
     "Add solute after reaching the final mark",
     "نضيف المذاب بعد العلامة"
    ],
    [
     "D",
     "Use the initial solvent volume as the final solution volume",
     "نعتبر حجم المذيب هو الحجم النهائي"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Dissolve the solute first, then make up to the calibration mark",
   "ex": "The volume changes on dissolving, so dissolve in less water and then make up to the mark.",
   "exAr": "الحجم بيتغير بعد الذوبان، فبنذيب في ماء أقل وبعدين نكمّل للعلامة."
  },
  {
   "t": "qa",
   "n": 61,
   "q": "Molarity can be calculated from mass concentration using:",
   "qAr": "المولارية تتحسب من التركيز الكتلي بـ:",
   "opts": [
    [
     "A",
     "M = molar mass / concentration",
     "M = الكتلة المولية ÷ التركيز"
    ],
    [
     "B",
     "M = concentration (g/L) / molar mass (g/mol)",
     "M = التركيز (جم/لتر) ÷ الكتلة المولية"
    ],
    [
     "C",
     "M = concentration × molar mass",
     "M = التركيز × الكتلة المولية"
    ],
    [
     "D",
     "M = density / molar mass",
     "M = الكثافة ÷ الكتلة المولية"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · M = concentration (g/L) / molar mass (g/mol)",
   "ex": "Divide the mass concentration by the molar mass.",
   "exAr": "اقسم التركيز الكتلي على الكتلة المولية تطلع المولارية."
  },
  {
   "t": "qa",
   "n": 62,
   "q": "A NaCl solution has mass concentration 5.85 g/L and molar mass 58.44 g/mol. Its molarity is about:",
   "qAr": "محلول NaCl تركيزه 5.85 جم/لتر وكتلته المولية 58.44. المولارية تقريبًا:",
   "opts": [
    [
     "A",
     "0.0100 M",
     "0.0100"
    ],
    [
     "B",
     "0.100 M",
     "0.100"
    ],
    [
     "C",
     "1.00 M",
     "1.00"
    ],
    [
     "D",
     "10.0 M",
     "10.0"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · 0.100 M",
   "ex": "M = 5.85 ÷ 58.44 ≈ 0.100 M.",
   "exAr": "المولارية = 5.85 ÷ 58.44 ≈ 0.100."
  },
  {
   "t": "h",
   "en": "Leg 6 · Choosing the right unit",
   "ar": "المرحلة 6 · اختيار الوحدة المناسبة"
  },
  {
   "t": "qa",
   "n": 63,
   "q": "Which volume should be used when calculating molarity?",
   "qAr": "أي حجم نستخدمه في حساب المولارية؟",
   "opts": [
    [
     "A",
     "Initial volume of solvent",
     "حجم المذيب الابتدائي"
    ],
    [
     "B",
     "Final volume of solution",
     "الحجم النهائي للمحلول"
    ],
    [
     "C",
     "Volume of solute before mixing only",
     "حجم المذاب قبل الخلط بس"
    ],
    [
     "D",
     "Volume of the container",
     "حجم الإناء"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Final volume of solution",
   "ex": "Molarity divides by the final volume after mixing and making up.",
   "exAr": "المولارية بتقسم على الحجم النهائي بعد الخلط والتكميل."
  },
  {
   "t": "qa",
   "n": 64,
   "q": "For molality calculations, the mass of solvent should be in:",
   "qAr": "في حساب المولالية، كتلة المذيب لازم تكون بـ:",
   "opts": [
    [
     "A",
     "Grams only",
     "جرامات بس"
    ],
    [
     "B",
     "Kilograms",
     "كيلوجرامات"
    ],
    [
     "C",
     "Milligrams",
     "مليجرامات"
    ],
    [
     "D",
     "Litres",
     "لترات"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Kilograms",
   "ex": "Molality = moles ÷ kg of solvent, so a volume will not do.",
   "exAr": "المولالية = مول ÷ كجم مذيب، فالحجم مش مناسب."
  },
  {
   "t": "qa",
   "n": 65,
   "q": "Which concentration unit is most directly suited to preparing a reagent for a reaction?",
   "qAr": "أي وحدة تركيز أنسب لتحضير كاشف لتفاعل كيميائي؟",
   "opts": [
    [
     "A",
     "Molarity",
     "المولارية"
    ],
    [
     "B",
     "Mole fraction",
     "الكسر المولي"
    ],
    [
     "C",
     "% v/v",
     "حجم/حجم"
    ],
    [
     "D",
     "ppb",
     "جزء في البليون"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · Molarity",
   "ex": "Reactions need moles per litre of solution, which is molarity.",
   "exAr": "في التفاعلات بنحتاج مولات لكل لتر محلول، وده المولارية."
  },
  {
   "t": "qa",
   "n": 66,
   "q": "Which unit is suggested for mass-based commercial formulations?",
   "qAr": "أي وحدة مقترحة للتركيبات التجارية على أساس الكتلة؟",
   "opts": [
    [
     "A",
     "% w/w",
     "وزن/وزن"
    ],
    [
     "B",
     "Molarity",
     "المولارية"
    ],
    [
     "C",
     "Normality",
     "العيارية"
    ],
    [
     "D",
     "Mole fraction",
     "الكسر المولي"
    ]
   ],
   "a": "A",
   "steps": [],
   "ansText": "A · % w/w",
   "ex": "Commercial formulations are written by mass, so % w/w fits.",
   "exAr": "التركيبات التجارية بتتكتب بالكتلة، فوزن/وزن هي المناسبة."
  },
  {
   "t": "qa",
   "n": 67,
   "q": "Which quantity is described as a dimensionless composition variable for thermodynamics?",
   "qAr": "أي كمية توصف كمتغير تركيب بلا وحدة للديناميكا الحرارية؟",
   "opts": [
    [
     "A",
     "Normality",
     "العيارية"
    ],
    [
     "B",
     "Mole fraction",
     "الكسر المولي"
    ],
    [
     "C",
     "Molality",
     "المولالية"
    ],
    [
     "D",
     "Formality",
     "الفورماليتي"
    ]
   ],
   "a": "B",
   "steps": [],
   "ansText": "B · Mole fraction",
   "ex": "The mole fraction is a pure number, which suits thermodynamics.",
   "exAr": "الكسر المولي عدد بلا وحدة، وده اللي بيناسب الديناميكا الحرارية."
  },
  {
   "t": "h",
   "en": "Formula sheet",
   "ar": "ورقة القوانين"
  },
  {
   "t": "defs",
   "items": [
    [
     "Molarity",
     "المولارية",
     "M = n ÷ V in litres · mol/L",
     "مول ÷ لتر محلول"
    ],
    [
     "Molality",
     "المولالية",
     "m = n ÷ kg of solvent · mol/kg",
     "مول ÷ كجم مذيب"
    ],
    [
     "Normality",
     "العيارية",
     "N = M × n-factor · eq/L",
     "المولارية × معامل n"
    ],
    [
     "Percentages",
     "النسب",
     "% w/w = g ÷ 100 g solution · % w/v = g ÷ 100 mL · % v/v = mL ÷ 100 mL",
     "الوزنية على كتلة المحلول، والحجمية والوزنية الحجمية على الحجم النهائي"
    ],
    [
     "ppm and ppb",
     "المليوني والبليوني",
     "1 ppm ≈ 1 mg/L · 1 ppb ≈ 1 microgram/L",
     "١ مجم/لتر و١ ميكروجرام/لتر"
    ],
    [
     "Mole fraction",
     "الكسر المولي",
     "moles of a component ÷ total moles · the fractions add up to 1",
     "مولات المكوّن ÷ مجموع المولات، والمجموع = ١"
    ],
    [
     "Dilution",
     "التخفيف",
     "C1V1 = C2V2",
     "التركيز × الحجم ثابت"
    ],
    [
     "Henry's law",
     "قانون هنري",
     "S = KH × P",
     "الذوبانية تتناسب طرديًا مع الضغط"
    ],
    [
     "Solubility of NaCl",
     "ذوبانية ملح الطعام",
     "36 g per 100 g water at 20 °C",
     "٣٦ جم لكل ١٠٠ جم ماء عند ٢٠°م"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Q55 is the one to watch: the deck's 6.38% divides by the solvent mass, while the definition divides by the solution mass (200 g), which gives 6.00% w/w.",
   "ar": "سؤال 55 هو اللي يستاهل تركيز: إجابة الملف ٦٫٣٨٪ بتقسم على كتلة المذيب، والتعريف بيقسم على كتلة المحلول (٢٠٠ جم) فتطلع ٦٫٠٠٪."
  }
 ],
 "mistakes": [
  [
   "Dividing molality by the solution volume",
   "Molality uses the mass of solvent in kilograms.",
   "المولالية بكتلة المذيب بالكيلوجرام."
  ],
  [
   "Using the solvent volume for molarity",
   "Molarity uses the final solution volume.",
   "المولارية بالحجم النهائي للمحلول."
  ],
  [
   "Treating concentrated and dilute as numbers",
   "They are relative qualitative terms.",
   "مصطلحات نسبية وصفية."
  ],
  [
   "Forgetting that normality is reaction-dependent",
   "The n-factor can change with the reaction.",
   "الـ n-factor بيتغير حسب التفاعل."
  ],
  [
   "Mixing ppm with ppb",
   "ppm is 10^6 and ppb is 10^9, so 1 ppm ≈ 1000 ppb.",
   "المليوني ١٠⁶ والبليوني ١٠⁹، فـ١ ppm ≈ ١٠٠٠ ppb."
  ],
  [
   "Making up to the mark before dissolving",
   "Dissolve first, then complete to the calibration mark.",
   "نذيب الأول وبعدين نكمّل للعلامة."
  ]
 ],
 "flash": [
  [
   "What defines a solution?",
   "إيه اللي يعرّف المحلول؟",
   "A homogeneous mixture of solute and solvent.",
   "خليط متجانس من مذاب ومذيب."
  ],
  [
   "What does a strong electrolyte do?",
   "الإلكتروليت القوي بيعمل إيه؟",
   "It dissociates completely into ions.",
   "بيتفكك كليًا لأيونات."
  ],
  [
   "How does temperature affect gas solubility?",
   "الحرارة بتأثر على ذوبانية الغاز إزاي؟",
   "Gas solubility falls as temperature rises.",
   "بتقل ذوبانية الغاز مع زيادة الحرارة."
  ],
  [
   "Which unit is temperature-independent?",
   "أنهي وحدة مش بتتأثر بالحرارة؟",
   "Molality, because it uses the mass of solvent.",
   "المولالية، لأنها بكتلة المذيب."
  ],
  [
   "What is the dilution law?",
   "إيه قانون التخفيف؟",
   "C1V1 = C2V2.",
   "التركيز × الحجم ثابت."
  ],
  [
   "What is 1 ppb in dilute aqueous solution?",
   "الـ1 ppb في محلول مخفف تساوي؟",
   "About 1 microgram per litre.",
   "حوالي ١ ميكروجرام/لتر."
  ]
 ],
 "quiz": [
  {
   "q": "A solution is",
   "qAr": "المحلول هو",
   "opts": [
    "an element",
    "a pure substance",
    "a homogeneous mixture of solute and solvent",
    "a suspension"
   ],
   "optAr": [
    "عنصر",
    "مادة نقية",
    "خليط متجانس من مذاب ومذيب",
    "معلّق"
   ],
   "a": 2,
   "ex": "Homogeneous mixing is the definition.",
   "exAr": "الخلط المتجانس هو التعريف."
  },
  {
   "q": "Solubility is grams of solute per",
   "qAr": "الذوبانية جرامات مذاب لكل",
   "opts": [
    "1 kg of solution",
    "100 g of solvent at a given temperature",
    "100 mL of solute",
    "1 L of solvent"
   ],
   "optAr": [
    "١ كجم محلول",
    "١٠٠ جم مذيب عند حرارة معينة",
    "١٠٠ مل مذاب",
    "١ لتر مذيب"
   ],
   "a": 1,
   "ex": "That is the lecture's definition of solubility.",
   "exAr": "ده تعريف المحاضرة للذوبانية."
  },
  {
   "q": "NaCl dissolves 36 g per 100 g water at 20 °C. 28 g in 100 g water is",
   "qAr": "الحد ٣٦ جم. ٢٨ جم في ١٠٠ جم ماء تكون",
   "opts": [
    "unsaturated",
    "pure",
    "supersaturated",
    "saturated"
   ],
   "optAr": [
    "غير مشبع",
    "نقي",
    "فوق مشبع",
    "مشبع"
   ],
   "a": 0,
   "ex": "28 g is below the limit, so more can dissolve.",
   "exAr": "٢٨ أقل من الحد، فالمحلول يقدر يذيب أكتر."
  },
  {
   "q": "0.25 mol in 500 mL of solution gives molarity",
   "qAr": "0.25 مول في 500 مل محلول تعطي مولارية",
   "opts": [
    "0.25 M",
    "0.50 M",
    "0.125 M",
    "2.0 M"
   ],
   "optAr": [
    "0.25",
    "0.50",
    "0.125",
    "2.0"
   ],
   "a": 1,
   "ex": "0.25 ÷ 0.5 = 0.50 M.",
   "exAr": "0.25 ÷ 0.5 = 0.50."
  },
  {
   "q": "To make 100 mL of 0.10 M from a 1.0 M stock you take",
   "qAr": "لتحضير ١٠٠ مل 0.10 M من مخزون 1.0 M تأخذ",
   "opts": [
    "5 mL of stock",
    "1 mL of stock",
    "10 mL of stock",
    "100 mL of stock"
   ],
   "optAr": [
    "٥ مل مخزون",
    "١ مل مخزون",
    "١٠ مل مخزون",
    "١٠٠ مل مخزون"
   ],
   "a": 2,
   "ex": "C1V1 = C2V2 gives V1 = 10 mL.",
   "exAr": "من قانون التخفيف الحجم = ١٠ مل."
  },
  {
   "q": "Mole fractions of all components in a mixture add up to",
   "qAr": "الكسور المولية لكل المكونات بتساوي",
   "opts": [
    "100",
    "1",
    "0.5",
    "0"
   ],
   "optAr": [
    "١٠٠",
    "١",
    "٠٫٥",
    "صفر"
   ],
   "a": 1,
   "ex": "They are fractions of the whole.",
   "exAr": "هي كسور من الكل."
  }
 ]
},
"quality-l1": {
 "titleAr": "مدخل إلى علم الجودة — المحاضرة 1",
 "detail": "Introduction to Quality, Lecture 1, the Quality Studio: the course card and its outcomes, what quality means, service quality and the customer rules, the human element, the four pioneers with Juran's trilogy, and the PDCA circle",
 "blocks": [
  {
   "t": "lead",
   "en": "The Quality Studio: the course card and its intended learning outcomes, then what quality actually means, the customer rules, the human element, the four pioneers with Juran's trilogy, and the Plan-Do-Check-Act circle that never stops.",
   "ar": "ستوديو الجودة: بطاقة المقرر ومخرجات التعلم، وبعدها معنى الجودة الحقيقي، وقواعد العميل، والعنصر البشري، والرواد الأربعة مع ثلاثية جوران، ودائرة خطط-نفذ-افحص-اتخذ إجراءً اللي مبتقفش."
  },
  {
   "t": "h",
   "en": "The course card",
   "ar": "بطاقة المقرر"
  },
  {
   "t": "defs",
   "items": [
    [
     "Course title",
     "عنوان المقرر",
     "Introduction to Quality · 2 credit hours, 2 theoretical and 0 practical",
     "مدخل إلى علم الجودة · ساعتان معتمدتان، 2 نظري و0 عملي"
    ],
    [
     "Who takes it",
     "لمين المقرر",
     "A university requirement, and a core component of the programme",
     "متطلب جامعة، ومكوّن أساسي في البرنامج"
    ],
    [
     "Where and when",
     "فين وامتى",
     "East Port Said National University · the academic year 2025/2026",
     "جامعة شرق بورسعيد الأهلية · العام الدراسي 2025/2026"
    ],
    [
     "The show's shape",
     "شكل الحلقة",
     "Five levels, guests from the giants of quality, and experience points towards the gold badge",
     "خمس مستويات، وضيوف من عمالقة الجودة، ونقاط خبرة توصل للشارة الذهبية"
    ]
   ]
  },
  {
   "t": "h",
   "en": "General objectives",
   "ar": "الأهداف العامة"
  },
  {
   "t": "defs",
   "items": [
    [
     "The vocabulary",
     "المصطلحات",
     "The definition of quality, its dimensions, its principles and its terms",
     "تعريف الجودة وأبعادها ومبادئها ومصطلحاتها"
    ],
    [
     "Assurance and accreditation",
     "الضمان والاعتماد",
     "The difference between quality assurance and accreditation",
     "الفرق بين ضمان الجودة والاعتماد"
    ],
    [
     "Planning and self-study",
     "التخطيط والدراسة الذاتية",
     "Strategic planning, and how to prepare the self-study",
     "التخطيط الاستراتيجي، وإعداد الدراسة الذاتية"
    ],
    [
     "Evaluation and structure",
     "التقييم والهيكل",
     "Self-evaluation of the programme, and the organisational structure of quality assurance",
     "التقييم الذاتي للبرنامج، والهيكل التنظيمي لضمان الجودة"
    ],
    [
     "Quality in the market",
     "الجودة في السوق",
     "The economics of quality, standard criteria, and the skills the job market needs from graduates",
     "اقتصاديات الجودة، والمعايير القياسية، والمهارات اللي سوق العمل محتاجها"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Intended learning outcomes",
   "ar": "مخرجات التعلم المستهدفة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Knowledge and understanding",
     "المعرفة والفهم",
     "Definitions of quality and accreditation, the difference between them, strategic planning, the principles and how to apply them in education",
     "تعريفات الجودة والاعتماد والفرق بينهما، والتخطيط الاستراتيجي، والمبادئ وتطبيقها في التعليم"
    ],
    [
     "Intellectual skills",
     "المهارات الذهنية",
     "How to apply the foundations in the educational process, the importance of strategic planning and the organisational structure, quality criteria",
     "تطبيق الأسس في العملية التعليمية، وأهمية التخطيط الاستراتيجي والهيكل التنظيمي، ومعايير الجودة"
    ],
    [
     "Professional and practical skills",
     "المهارات المهنية والعملية",
     "Applying the foundations in teaching and training, judging the economic feasibility of standards, writing a strategic plan and a structure, analysing problems",
     "تطبيق الأسس في التعليم والتدريب، وتقييم الجدوى الاقتصادية، وكتابة خطة استراتيجية وهيكل، وتحليل المشكلات"
    ],
    [
     "General and transferable skills",
     "المهارات العامة والمنقولة",
     "Communication, teamwork, and self-learning",
     "التواصل، والعمل الجماعي، والتعلم الذاتي"
    ]
   ]
  },
  {
   "t": "h",
   "en": "What quality means",
   "ar": "يعني إيه جودة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Quality",
     "الجودة",
     "The set of characteristics that must be present in a product or a service so that it performs its function completely and satisfies the consumer",
     "مجموعة الصفات والخصائص اللي لازم تكون في المنتج أو الخدمة عشان تؤدي وظيفتها بشكل كامل وترضي المستهلك"
    ],
    [
     "Quality as a measure",
     "الجودة كمقياس",
     "A measure of excellence: freedom from defects, shortage and wide gaps from what is expected, reached by committed measurable standards",
     "مقياس للتميز: خلو من العيوب والنقص والفروق الكبيرة عن المتوقع، بالالتزام بمعايير قابلة للقياس"
    ],
    [
     "The definition in one line",
     "التعريف في سطر",
     "Meeting the beneficiary's requirements, and going beyond them",
     "الوفاء بمتطلبات المستفيد وتجاوزها"
    ],
    [
     "The word itself",
     "أصل الكلمة",
     "From the verb to be good: bringing the good into what you say and what you do",
     "من الفعل جود: تأتي بالجيد في قولك وعملك"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Develop: raise the level of performance and offer new services",
     "نطوّر: نرفع مستوى الأداء ونقدم خدمات جديدة"
    ],
    [
     "Simplify: lighter procedures, fewer defects, lower cost, less supervision",
     "نبسّط: إجراءات أخف، عيوب أقل، تكاليف أقل، ومراقبة أقل"
    ],
    [
     "Protect: detect the problem and prevent it before it happens, so complaints fall",
     "نحمي: نكتشف المشكلة ونمنعها قبل ما تحصل، فتقل الشكاوى"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Quality is not something added to the work. It is the foundation the work stands on, and it cannot be imposed on people; it comes out of them.",
   "ar": "الجودة مش حاجة بتتضاف للشغل، هي الأساس اللي الشغل بيرتكز عليه، ومبتتفرضش على الناس، هي بتنبع منهم."
  },
  {
   "t": "h",
   "en": "Service quality and the customer",
   "ar": "جودة الخدمة والعميل"
  },
  {
   "t": "defs",
   "items": [
    [
     "Service quality",
     "جودة الخدمة",
     "A balance: the level the beneficiary expects equals the level actually received",
     "ميزان: مستوى ما يتوقعه المستفيد يساوي مستوى الخدمة اللي تلقّاه فعلاً"
    ],
    [
     "The first customer rule",
     "قاعدة العميل الأولى",
     "The customer's word is the judge: the customer is always right",
     "كلمة العميل هي الحكم: العميل دائماً على حق"
    ],
    [
     "The second customer rule",
     "قاعدة العميل الثانية",
     "If you doubt the first rule, read it again: the customer is always right",
     "لو شككت في القاعدة الأولى اقرأها تاني: العميل دائماً على حق"
    ],
    [
     "The human element",
     "العنصر البشري",
     "The strongest element in any quality system: quality is every person's responsibility, a principle and a job requirement",
     "أقوى عنصر في أي نظام جودة: الجودة مسؤولية كل فرد، ومبدأ ومطلب وظيفي"
    ],
    [
     "The quality certificate",
     "شهادة الجودة",
     "It needs a new organisational culture, a prepared work environment and a long-term commitment",
     "محتاجة ثقافة تنظيمية جديدة، وتهيئة بيئة العمل، والتزام طويل الأجل"
    ]
   ]
  },
  {
   "t": "h",
   "en": "The four pioneers",
   "ar": "الرواد الأربعة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Deming",
     "ديمنج",
     "Quality means meeting the consumer's desires at a high level, and the degree of quality is not the same in every case because it depends on the consumer's requirements",
     "الجودة تعني تلبية رغبات المستهلك بجودة عالية، ودرجة الجودة مش متساوية في كل الحالات لأنها بتعتمد على متطلبات المستهلك"
    ],
    [
     "Crosby",
     "كروسبي",
     "Quality is making it without defects: zero defects in the product or the service",
     "الجودة هي صناعة بلا عيوب: صفر أخطاء في المنتج أو الخدمة"
    ],
    [
     "Feigenbaum",
     "فيجنبوم",
     "Quality must be defined by the consumer's requirements, and it has multiple dimensions, so it must be defined in a general way",
     "لازم تُعرَّف الجودة بدلالة متطلبات المستهلك، ولها أبعاد متعددة فلازم تعريف عام"
    ],
    [
     "Juran",
     "جوران",
     "Quality is fitness for use, or fitness for purpose, and he adds the trilogy of planning, improvement and control",
     "الجودة هي ملاءمة الاستعمال أو الهدف، ومعاها ثلاثية التخطيط والتحسين والضبط"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Crosby",
    "Juran"
   ],
   "headAr": [
    "كروسبي",
    "جوران"
   ],
   "rows": [
    [
     "Quality is making it without defects",
     "Quality is fitness for use",
     "الجودة صناعة بلا عيوب",
     "الجودة ملاءمة الاستعمال"
    ],
    [
     "The target is zero defects",
     "The tool is the trilogy: planning, improvement, control",
     "الهدف صفر أخطاء",
     "الأداة الثلاثية: تخطيط وتحسين وضبط"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Juran's trilogy and the PDCA circle",
   "ar": "ثلاثية جوران ودائرة PDCA"
  },
  {
   "t": "steps",
   "items": [
    [
     "Quality planning: set the objectives and identify the customer's requirements",
     "تخطيط الجودة: نحدد الأهداف ومتطلبات العملاء"
    ],
    [
     "Quality improvement: continuous development and learning from experience",
     "تحسين الجودة: تطوير مستمر وتعلم من الخبرات"
    ],
    [
     "Quality control: monitor the operations and control performance",
     "ضبط الجودة: مراقبة العمليات والتحكم في الأداء"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Plan: define the problem and write the plan",
     "خطط: حدد المشكلة وضع الخطة"
    ],
    [
     "Do: apply the plan",
     "نفذ: طبق الخطة الموضوعة"
    ],
    [
     "Check: review the results and evaluate them",
     "افحص: راجع النتائج وقيّمها"
    ],
    [
     "Act: apply the improvements, then the circle starts again",
     "اتخذ إجراءً: طبق التحسينات، وبعدها الدائرة تبدأ من جديد"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Shewhart cycle",
     "دائرة شوهارت",
     "Walter Shewhart developed the model of continuous improvement that became the Shewhart-Deming circle",
     "والتر شوهارت طوّر نموذج التحسين المستمر اللي بقى دائرة شوهارت-ديمنج"
    ],
    [
     "PDSA",
     "دائرة PDSA",
     "The same circle with Check renamed Study: you study the results and understand them",
     "نفس الدائرة لكن خطوة الفحص بقت Study: بتدرس النتائج وتفهمها"
    ],
    [
     "The point of the circle",
     "مغزى الدائرة",
     "Improvement is not a station you arrive at, it is continuous rotation",
     "التحسين مش محطة بنوصلها، هو دوران مستمر"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Why quality",
   "ar": "ليه الجودة"
  },
  {
   "t": "defs",
   "items": [
    [
     "The classroom reasons",
     "أسباب تعليمية",
     "Raising the level of outcomes, and the efficiency and effectiveness of education",
     "الارتقاء بمستوى المخرجات، وكفاءة وفعالية التعليم"
    ],
    [
     "The money reasons",
     "أسباب اقتصادية",
     "Cutting waste, and better investment of resources",
     "تقليص الهدر، وحسن استثمار الموارد"
    ],
    [
     "The outside reasons",
     "أسباب خارجية",
     "Competition and world ranking, globalisation, and the internationalisation of education",
     "المنافسة والتصنيف العالمي، والعولمة، وتدويل التعليم"
    ],
    [
     "The people reasons",
     "أسباب بشرية",
     "Developing and qualifying human cadres, and matching the job market and development needs",
     "تطوير وتأهيل الكوادر البشرية، والمواءمة مع سوق العمل ومتطلبات التنمية"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Treating quality as an add-on",
   "Quality is the foundation the work stands on, not something added to it.",
   "الجودة هي الأساس اللي الشغل بيرتكز عليه، مش حاجة بتتضاف."
  ],
  [
   "Imposing quality on people",
   "Quality is not imposed on a person; it comes out of them.",
   "الجودة مبتتفرضش على الإنسان، هي بتنبع منه."
  ],
  [
   "Assuming one degree of quality fits all",
   "Deming: the degree depends on the consumer's requirements.",
   "ديمنج: الدرجة بتختلف حسب متطلبات المستهلك."
  ],
  [
   "Saying Crosby accepts few errors",
   "Crosby's target is zero defects.",
   "كروسبي هدفه صفر أخطاء."
  ],
  [
   "Mixing Juran with Crosby",
   "Juran is fitness for use; Crosby is making it without defects.",
   "جوران ملاءمة الاستعمال، وكروسبي صناعة بلا عيوب."
  ],
  [
   "Starting the circle at Do",
   "The first stage is Plan, then Do, Check, Act.",
   "أول مرحلة خطط، وبعدها نفذ وافحص واتخذ إجراءً."
  ]
 ],
 "flash": [
  [
   "What is quality?",
   "إيه هي الجودة؟",
   "The characteristics that let a product do its job and satisfy the consumer.",
   "الصفات والخصائص اللي تخلي المنتج يؤدي وظيفته ويرضي المستهلك."
  ],
  [
   "What are the two customer rules?",
   "إيه قاعدتي العميل؟",
   "The customer is always right, and if you doubt it, read the first rule.",
   "العميل دائماً على حق، ولو شككت اقرأ القاعدة الأولى."
  ],
  [
   "Who said making it without defects?",
   "مين قال صناعة بلا عيوب؟",
   "Crosby, with a target of zero defects.",
   "كروسبي، وهدفه صفر أخطاء."
  ],
  [
   "What is Juran's trilogy?",
   "إيه ثلاثية جوران؟",
   "Quality planning, quality improvement, quality control.",
   "تخطيط الجودة، وتحسين الجودة، وضبط الجودة."
  ],
  [
   "What does PDCA stand for?",
   "مراحل PDCA إيه؟",
   "Plan, Do, Check, Act.",
   "خطط، نفذ، افحص، اتخذ إجراءً."
  ],
  [
   "What is service quality?",
   "إيه جودة الخدمة؟",
   "The expected level of service equals the level actually received.",
   "المستوى المتوقع يساوي المستوى اللي اتلقّى فعلاً."
  ]
 ],
 "quiz": [
  {
   "q": "Quality is making it without defects is the definition of",
   "qAr": "الجودة صناعة بلا عيوب هي تعريف",
   "opts": [
    "Crosby",
    "Deming",
    "Feigenbaum",
    "Juran"
   ],
   "optAr": [
    "كروسبي",
    "ديمنج",
    "فيجنبوم",
    "جوران"
   ],
   "a": 0,
   "ex": "Crosby's slogan is zero defects.",
   "exAr": "شعار كروسبي صفر أخطاء."
  },
  {
   "q": "Fitness for use is the definition of",
   "qAr": "ملاءمة الاستعمال هي تعريف",
   "opts": [
    "Deming",
    "Juran",
    "Shewhart",
    "Crosby"
   ],
   "optAr": [
    "ديمنج",
    "جوران",
    "شوهارت",
    "كروسبي"
   ],
   "a": 1,
   "ex": "Juran: quality is fitness for use or purpose.",
   "exAr": "جوران: الجودة ملاءمة الاستعمال أو الهدف."
  },
  {
   "q": "The first stage of PDCA is",
   "qAr": "أول مرحلة في دائرة PDCA",
   "opts": [
    "Act",
    "Check",
    "Do",
    "Plan"
   ],
   "optAr": [
    "اتخذ إجراءً",
    "افحص",
    "نفذ",
    "خطط"
   ],
   "a": 3,
   "ex": "You plan the problem and the route first.",
   "exAr": "بتخطط المشكلة والطريق الأول."
  },
  {
   "q": "The third element of Juran's trilogy is",
   "qAr": "العنصر التالت في ثلاثية جوران",
   "opts": [
    "quality planning",
    "quality control",
    "quality improvement",
    "quality assurance"
   ],
   "optAr": [
    "تخطيط الجودة",
    "ضبط الجودة",
    "تحسين الجودة",
    "ضمان الجودة"
   ],
   "a": 1,
   "ex": "Planning, improvement, then control.",
   "exAr": "تخطيط، ثم تحسين، ثم ضبط."
  },
  {
   "q": "According to the customer rules, the customer is always",
   "qAr": "حسب قواعد العميل، العميل دائماً",
   "opts": [
    "in need of inspection",
    "wrong",
    "right",
    "unimportant"
   ],
   "optAr": [
    "محتاج تفتيش",
    "مخطئ",
    "على حق",
    "غير مهم"
   ],
   "a": 2,
   "ex": "The first rule, and the second repeats it.",
   "exAr": "القاعدة الأولى، والتانية بتعيدها."
  },
  {
   "q": "The credit hours of the course are",
   "qAr": "الساعات المعتمدة للمقرر",
   "opts": [
    "3",
    "4",
    "2",
    "1"
   ],
   "optAr": [
    "٣",
    "٤",
    "٢",
    "١"
   ],
   "a": 2,
   "ex": "Two theoretical hours and no practical.",
   "exAr": "ساعتان نظري وبدون عملي."
  }
 ]
},
"quality-l2": {
 "titleAr": "مدخل إلى علم الجودة — المحاضرة 2",
 "detail": "Introduction to Quality, Lecture 2, the Pioneers Museum: why quality assurance appeared, the price myth, Shewhart and Deming with PDCA, Feigenbaum, Juran's trilogy and seven steps, Crosby's zero defects, and Ishikawa's fishbone",
 "blocks": [
  {
   "t": "lead",
   "en": "The Pioneers Museum: seven halls, one board per idea. Why quality assurance appeared, the myth that price means quality, then Shewhart and Deming, Feigenbaum, Juran, Crosby and Ishikawa, with the PDCA wheel and the fishbone that came out of it.",
   "ar": "متحف رواد الجودة: سبع قاعات، لوحة لكل فكرة. ليه ظهر ضمان الجودة، وأسطورة السعر والجودة، وبعدها شوهارت وديمنج، وفيجنبوم، وجوران، وكروسبي، وإيشيكاوا، ومعاهم عجلة PDCA وهيكل السمكة."
  },
  {
   "t": "h",
   "en": "Hall 1: why quality assurance appeared",
   "ar": "القاعة 1: ليه ظهر ضمان الجودة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Quality assurance",
     "ضمان الجودة",
     "Organised procedures in management and evaluation that guarantee reaching a certain level of quality, or raising it, and increase the stakeholders' confidence in the system and its outcomes",
     "إجراءات منظمة في الإدارة والتقييم تضمن الوصول لمستوى معين من الجودة أو الارتقاء به، وتزيد ثقة المعنيين في النظام ومخرجاته"
    ],
    [
     "The procedural definition",
     "التعريف الإجرائي",
     "All the activities needed to guarantee commitment to standards and procedures, so the outcomes meet them",
     "كل الأنشطة اللازمة لضمان الالتزام بالمعايير والإجراءات حتى تحققها المخرجات"
    ],
    [
     "The other name",
     "الاسم التاني",
     "Institutional effectiveness, the term many American universities prefer",
     "الفاعلية المؤسسية، المصطلح اللي تفضله جامعات أمريكية كتير"
    ],
    [
     "Why it appeared",
     "ليه ظهر",
     "International competition, changing market needs, growing student numbers, and shrinking funding",
     "المنافسة الدولية، واحتياجات السوق المتغيرة، وتضخم أعداد الطلبة، وتراجع التمويل"
    ],
    [
     "What it does",
     "بيعمل إيه",
     "Raises professional practice, gets the most out of resources, and produces high-quality outcomes",
     "بيرتقي بالممارسات المهنية، وبيستفيد بأقصى قدر من الموارد، وبيطلع مخرجات عالية الجودة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Hall 2: the price myth",
   "ar": "القاعة 2: أسطورة السعر"
  },
  {
   "t": "defs",
   "items": [
    [
     "The belief",
     "الاعتقاد الشائع",
     "An expensive product must be a high-quality product",
     "السلعة الغالية يبقى جودتها عالية"
    ],
    [
     "The truth",
     "الحقيقة",
     "A high price is not evidence of quality: quality is one thing and price is another",
     "ارتفاع السعر مش دليل على الجودة، فالجودة شيء والسعر شيء تاني"
    ],
    [
     "What competition does",
     "المنافسة بتعمل إيه",
     "The consumer chooses with awareness, companies compete, and quality rises while prices fall",
     "المستهلك بيختار بوعي، والشركات بتتنافس، فالجودة ترتفع والأسعار تنخفض"
    ],
    [
     "The hall's slogan",
     "شعار القاعة",
     "High quality, low price",
     "جودة عالية بأسعار منخفضة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Hall 3: Shewhart and Deming",
   "ar": "القاعة 3: شوهارت وديمنج"
  },
  {
   "t": "steps",
   "items": [
    [
     "Plan: prepare the changes and the data, define the customer and their needs, set clear objectives",
     "خطط: جهّز التغييرات والبيانات، وحدد الزبائن واحتياجاتهم، وضع أهدافاً محددة"
    ],
    [
     "Do: the team sets a schedule, estimates the resources and trains the people for the move",
     "نفذ: الفريق يعدّ جدولاً زمنياً، ويقدّر الموارد، ويدرّب العاملين"
    ],
    [
     "Check: collect the data after applying the solutions and compare the old state with the new",
     "افحص: اجمع البيانات بعد الحلول وقارن القديم بالجديد"
    ],
    [
     "Act: adopt the improvements as the future standard and apply them to other processes",
     "اتخذ إجراءً: اعتمد التحسينات كمعيار للمستقبل وطبقها على عمليات تانية"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Deming on quality",
     "ديمنج عن الجودة",
     "Achieving high quality while meeting the consumer's desires; another wording: meeting the customer's requirements as they wish, 1986",
     "الحصول على جودة عالية مع تحقيق رغبات المستهلك؛ وبتعريف تاني: تحقيق متطلبات العميل لما يرغب ويريد، 1986"
    ],
    [
     "Deming's three points",
     "نقاط ديمنج",
     "Quality is defined within the customer's requirements · it has several dimensions, so one property cannot define it · the degree of quality is not the same in every case",
     "الجودة تُعرّف في حدود متطلبات الزبون · ولها أبعاد كتير فخاصية واحدة مش كفاية · ودرجتها مش متساوية في كل الأحوال"
    ],
    [
     "Deming's cycle",
     "دورة ديمنج",
     "Design the product, make it, check it, sell it, then a field study of the market feeds the plan for the next cycle",
     "تصميم المنتج، وتصنيه، وفحصه، وبيعه، وبعدها دراسة ميدانية للسوق تغذي تخطيط الدورة الجديدة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Hall 4: Feigenbaum",
   "ar": "القاعة 4: فيجنبوم"
  },
  {
   "t": "defs",
   "items": [
    [
     "Who decides",
     "مين صاحب القرار",
     "The real decision maker is the consumer, not the factory manager",
     "صاحب القرار الحقيقي هو المستهلك، مش مدير المصنع"
    ],
    [
     "His definition",
     "تعريفه",
     "Quality is defining the consumer's needs and requirements as they want them, not as management decides",
     "الجودة هي تحديد احتياجات ومتطلبات المستهلك لما يريد، مش ما تحدده الإدارة"
    ],
    [
     "His warning",
     "تحذيره",
     "Consumer needs change over time, so quality engineers must keep their plans in step with those changes",
     "احتياجات المستهلك بتتغير، فلازم مهندسي الجودة يواكبوا التغيرات دي"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Hall 5: Juran",
   "ar": "القاعة 5: جوران"
  },
  {
   "t": "defs",
   "items": [
    [
     "Juran on quality",
     "جوران عن الجودة",
     "Quality covers every aspect of the product that meets the consumer's needs, and it is the absence of defect: fitness for use",
     "الجودة تشمل كل مظاهر المنتج اللي تحقق احتياجات المستهلك، وهي غياب الخلل: الملاءمة في الاستخدام"
    ],
    [
     "The customer",
     "الزبون",
     "Anything or anyone affected by the product's procedures: goods, services or software",
     "أي شيء أو شخص يتأثر بإجراءات المنتج: بضائع أو خدمات أو برامج"
    ],
    [
     "The customer's two requirements",
     "متطلبا الزبون",
     "The appearance of the product, and freedom from defects",
     "مظهر المنتج، وخلوّه من العيوب"
    ],
    [
     "The famous quote",
     "المقولة الشهيرة",
     "Quality does not happen by chance; it must be planned",
     "الجودة لا تحدث بالصدفة، بل يجب أن تكون مخططاً لها"
    ],
    [
     "The message",
     "الرسالة",
     "Quality is top management's responsibility, improvement never ends, improvement aims at lower cost, and projects come one after another",
     "الجودة مسؤولية الإدارة العليا، والتحسين هدف مستمر، ويستهدف تخفيض التكلفة، والمشروعات خطوة بعد خطوة"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Create awareness of the need to improve, and give people the chance",
     "اخلق الوعي بالحاجة للتحسين وأتح الفرصة للعاملين"
    ],
    [
     "Set the objectives of the improvement process",
     "ضع أهدافاً لعملية التحسين"
    ],
    [
     "Design the organisation that reaches those objectives",
     "صمم التنظيم المناسب للوصول للأهداف"
    ],
    [
     "Develop the training capacity",
     "طوّر إمكانات التدريب"
    ],
    [
     "Carry out problem-solving projects inside the organisation",
     "أنجز مشاريع حل المشاكل داخل المنظمة"
    ],
    [
     "Record progress reports and document what was achieved",
     "سجل تقارير التقدم ووثق ما تحقق"
    ],
    [
     "Honour and encourage the distinguished",
     "كرّم المتميزين وشجّعهم"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Hall 6: Crosby",
   "ar": "القاعة 6: كروسبي"
  },
  {
   "t": "defs",
   "items": [
    [
     "Crosby on quality",
     "كروسبي عن الجودة",
     "Conformance to requirements, 1979, with a target of zero defects",
     "التطابق مع الاحتياجات أو المواصفات، 1979، وهدفها صفر عيوب"
    ],
    [
     "His call",
     "دعوته",
     "He was the first to call for making it without defects, and urged institutions to keep fighting for zero errors",
     "أول من نادى بفكرة صناعة بلا عيوب، وحثّ المؤسسات على الكفاح المستمر لصفر أخطاء"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Crosby",
    "Juran"
   ],
   "headAr": [
    "كروسبي",
    "جوران"
   ],
   "rows": [
    [
     "Conformance to requirements",
     "Fitness for use",
     "التطابق مع الاحتياجات أو المواصفات",
     "الملاءمة في الاستخدام"
    ],
    [
     "Zero defects is the goal",
     "The customer's view is the measure",
     "صفر عيوب هو الهدف",
     "نظرة المستفيد هي المقياس"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Hall 7: Ishikawa",
   "ar": "القاعة 7: إيشيكاوا"
  },
  {
   "t": "defs",
   "items": [
    [
     "Ishikawa",
     "إيشيكاوا",
     "A Japanese professor known in North America for the cause-and-effect map, also called the fishbone diagram, used to analyse industrial processes",
     "أستاذ جامعي ياباني معروف بخريطة السبب والنتيجة، وتسمى هيكل السمكة، وتُستخدم في تحليل العملية الصناعية"
    ],
    [
     "His contributions",
     "إسهاماته",
     "Continuous quality improvement across the whole institution (CQI), and the seven tools that help workers improve the process",
     "التحسين المستمر للجودة في كل المؤسسة، والأدوات السبعة اللي بتساعد العاملين على تحسين العملية"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Write the main problem in the head of the fish",
     "سجّل المشكلة الرئيسية في رأس السمكة"
    ],
    [
     "Write the main causes on the slanted bones",
     "سجّل الأسباب الرئيسية على العظام المائلة"
    ],
    [
     "Write the secondary causes on the branching horizontal bones",
     "سجّل الأسباب الثانوية على العظام الأفقية المتفرعة"
    ],
    [
     "Collect evidence and data to support the sub-causes",
     "اجمع الأدلة والبيانات لتدعيم الأسباب الفرعية"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "The fishbone's six causes",
     "أسباب هيكل السمكة",
     "Workers, materials, machines and equipment, environment, methods and procedures, information",
     "العمال، المواد، الماكينات والمعدات، البيئة، الطرق والإجراءات، المعلومات"
    ],
    [
     "The wall of definitions",
     "جدار التعريفات",
     "Feigenbaum 1956 total customer satisfaction · Crosby 1979 conformance to requirements · Juran 1989 fitness for use as the beneficiary sees it · Deming 1986 meeting the customer's requirements",
     "فيجنبوم 1956 الرضا التام · كروسبي 1979 المطابقة · جوران 1989 دقة الاستخدام · ديمنج 1986 تحقيق المتطلبات"
    ],
    [
     "The everyday view",
     "النظرة اليومية",
     "Many people take quality to mean good grade or original material, the how against the how many",
     "كتير بيفهموا الجودة على أنها النوعية الجيدة أو الخامة الأصلية، أي الكيف مقابل الكم"
    ],
    [
     "Total quality",
     "الجودة الشاملة",
     "A management style that guarantees value for the internal and external customer through continuous improvement of the processes, from the first time and every time",
     "أسلوب إداري يضمن تقديم قيمة للعميل الداخلي والخارجي بتحسين وتطوير مستمرين للعمليات من أول مرة وفي كل مرة"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Assuming a high price means high quality",
   "Price is not evidence of quality; competition brings quality up and prices down.",
   "السعر مش دليل جودة، والمنافسة بترفع الجودة وتنزل السعر."
  ],
  [
   "Letting management decide what quality is",
   "Feigenbaum and Deming: the consumer's requirements decide.",
   "فيجنبوم وديمنج: متطلبات المستهلك هي اللي تحدد."
  ],
  [
   "Mixing Juran's trilogy with PDCA",
   "The trilogy is planning, control and improvement, not plan-do-check.",
   "الثلاثية تخطيط وضبط وتحسين، مش خطط نفذ افحص."
  ],
  [
   "Saying Crosby wanted fewer errors",
   "His target is zero defects.",
   "هدفه صفر أخطاء."
  ],
  [
   "Mixing Juran with Crosby",
   "Juran is fitness for use; Crosby is conformance to requirements.",
   "جوران ملاءمة الاستخدام، وكروسبي المطابقة مع المواصفات."
  ],
  [
   "Reading the fishbone as a timeline",
   "It is a cause-and-effect map: problem in the head, causes on the bones.",
   "خريطة سبب ونتيجة: المشكلة في الرأس والأسباب على العظام."
  ]
 ],
 "flash": [
  [
   "What is quality assurance?",
   "إيه هو ضمان الجودة؟",
   "Organised procedures that guarantee reaching a level of quality or raising it.",
   "إجراءات منظمة تضمن الوصول لمستوى جودة أو الارتقاء به."
  ],
  [
   "Is a high price proof of quality?",
   "السعر العالي دليل جودة؟",
   "No: quality and price are two different things.",
   "لا، الجودة والسعر حاجتين مختلفتين."
  ],
  [
   "What are the PDCA stages?",
   "مراحل PDCA إيه؟",
   "Plan, Do, Check, Act.",
   "خطط، نفذ، افحص، اتخذ إجراءً."
  ],
  [
   "What is Juran's trilogy?",
   "إيه ثلاثية جوران؟",
   "Quality planning, quality control, quality improvement.",
   "تخطيط الجودة، وضبط الجودة، وتحسين الجودة."
  ],
  [
   "How does Crosby define quality?",
   "كروسبي بيعرّف الجودة إزاي؟",
   "Conformance to requirements, with zero defects.",
   "التطابق مع الاحتياجات أو المواصفات، بصفر عيوب."
  ],
  [
   "What did Ishikawa invent?",
   "إيشيكاوا ابتكر إيه؟",
   "The cause-and-effect map, the fishbone diagram.",
   "خريطة السبب والنتيجة، هيكل السمكة."
  ]
 ],
 "quiz": [
  {
   "q": "Quality does not happen by chance is the quote of",
   "qAr": "الجودة لا تحدث بالصدفة مقولة",
   "opts": [
    "Feigenbaum",
    "Crosby",
    "Ishikawa",
    "Juran"
   ],
   "optAr": [
    "فيجنبوم",
    "كروسبي",
    "إيشيكاوا",
    "جوران"
   ],
   "a": 3,
   "ex": "That is Juran's famous line.",
   "exAr": "دي مقولة جوران الشهيرة."
  },
  {
   "q": "Who created the fishbone diagram?",
   "qAr": "مين ابتكر هيكل السمكة؟",
   "opts": [
    "Juran",
    "Ishikawa",
    "Shewhart",
    "Deming"
   ],
   "optAr": [
    "جوران",
    "إيشيكاوا",
    "شوهارت",
    "ديمنج"
   ],
   "a": 1,
   "ex": "Ishikawa's cause-and-effect map.",
   "exAr": "خريطة السبب والنتيجة لإيشيكاوا."
  },
  {
   "q": "Which is not part of Juran's trilogy?",
   "qAr": "أنهي واحد مش من ثلاثية جوران؟",
   "opts": [
    "quality improvement",
    "quality pricing",
    "quality control",
    "quality planning"
   ],
   "optAr": [
    "تحسين الجودة",
    "تسعير الجودة",
    "ضبط الجودة",
    "تخطيط الجودة"
   ],
   "a": 1,
   "ex": "The trilogy is planning, control and improvement.",
   "exAr": "الثلاثية تخطيط وضبط وتحسين."
  },
  {
   "q": "The quality-and-price slogan is",
   "qAr": "شعار الجودة والسعر هو",
   "opts": [
    "low quality at low prices",
    "a high price proves quality",
    "one price for all qualities",
    "high quality at low prices"
   ],
   "optAr": [
    "جودة منخفضة بسعر منخفض",
    "السعر العالي دليل الجودة",
    "سعر واحد لكل الجودات",
    "جودة عالية بأسعار منخفضة"
   ],
   "a": 3,
   "ex": "That is what the consumer looks for and the companies race towards.",
   "exAr": "ده اللي المستهلك بيدور عليه والشركات بتتسابق عليه."
  },
  {
   "q": "Crosby defined quality as",
   "qAr": "كروسبي عرّف الجودة بأنها",
   "opts": [
    "conformance to requirements",
    "total customer satisfaction",
    "fitness for use",
    "luxury grade"
   ],
   "optAr": [
    "التطابق مع الاحتياجات أو المواصفات",
    "الرضا التام للعميل",
    "ملاءمة الاستعمال",
    "النوعية الفاخرة"
   ],
   "a": 0,
   "ex": "Conformance to requirements, with zero defects.",
   "exAr": "التطابق مع المواصفات، بصفر عيوب."
  },
  {
   "q": "According to Deming, the degree of quality depends on",
   "qAr": "عند ديمنج، درجة الجودة بتتحدد حسب",
   "opts": [
    "the factory manager's decision",
    "the consumer's requirements",
    "the product's price",
    "the production volume"
   ],
   "optAr": [
    "قرار مدير المصنع",
    "متطلبات المستهلك",
    "سعر المنتج",
    "حجم الإنتاج"
   ],
   "a": 1,
   "ex": "That is why it is not the same in every case.",
   "exAr": "وعشان كده مش متساوية في كل الأحوال."
  }
 ]
},
"quality-l3": {
 "titleAr": "مدخل إلى علم الجودة — المحاضرة 3",
 "detail": "Introduction to Quality, Lecture 3, Mission Planet Quality: the meaning of quality and the four pioneer definitions, the seven dimensions of PRDSAFQ, the six principles and the quality policy, the university glossary, the maps from plan to vision and the accreditation journey",
 "blocks": [
  {
   "t": "lead",
   "en": "Mission Planet Quality: six planets, one idea each. What quality means and the four pioneer definitions, the seven dimensions behind PRDSAFQ, the six principles and the quality policy, the university's glossary of terms, the maps from plan to vision, and the accreditation journey.",
   "ar": "مهمة كوكب الجودة: ستة كواكب، فكرة في كل واحد. معنى الجودة وتعريفات الرواد الأربعة، والأبعاد السبعة في كلمة PRDSAFQ، والمبادئ الستة وسياسة الجودة، وقاموس مصطلحات الجامعة، والخرائط من الخطة للرؤية، ورحلة الاعتماد."
  },
  {
   "t": "h",
   "en": "Planet 1: what quality means",
   "ar": "الكوكب 1: يعني إيه جودة"
  },
  {
   "t": "defs",
   "items": [
    [
     "The everyday view",
     "النظرة الشائعة",
     "Many people take quality to mean good grade or original material: the how, not the how many",
     "كتير بيفهموا الجودة على أنها النوعية الجيدة أو الخامة الأصلية: الكيف مش الكم"
    ],
    [
     "Feigenbaum 1956",
     "فيجنبوم 1956",
     "Total customer satisfaction",
     "الرضا التام للعميل"
    ],
    [
     "Crosby 1979",
     "كروسبي 1979",
     "Conformance with requirements",
     "المطابقة مع المتطلبات"
    ],
    [
     "Juran 1989",
     "جوران 1989",
     "Accuracy of use as the beneficiary sees it",
     "دقة الاستخدام كما يراها المستفيد"
    ],
    [
     "Deming 1986",
     "ديمنج 1986",
     "Meeting the customer's requirements as they wish and want",
     "تحقيق متطلبات العميل لما يرغب ويريد"
    ],
    [
     "The combined definition",
     "التعريف الجامع",
     "Quality is meeting the customer's needs and reasonable expectations",
     "الجودة هي تلبية احتياجات العميل وتوقعاته المعقولة"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "The customer expects a certain performance",
     "العميل بيتوقع أداءً معيناً"
    ],
    [
     "The product delivers an actual performance",
     "المنتج بيقدّم أداءً فعلياً"
    ],
    [
     "Compare the two and judge: quality or poor quality",
     "قارن الاتنين واحكم: جودة أو رداءة"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "The judgement comes from the customer's side, not the factory's. Juran looks at use, Deming looks at desire, and both put the customer's eye on the product.",
   "ar": "الحكم بيطلع من ناحية العميل مش من ناحية المصنع. جوران بينظر للاستخدام وديمنج للرغبة، والاتنين بيحطوا عين العميل على المنتج."
  },
  {
   "t": "h",
   "en": "Planet 2: the seven dimensions",
   "ar": "الكوكب 2: الأبعاد السبعة"
  },
  {
   "t": "defs",
   "items": [
    [
     "P · Performance",
     "الأداء",
     "How well the product does the functions required of it",
     "مدى قدرة المنتج على القيام بالوظائف المطلوبة"
    ],
    [
     "R · Reliability",
     "الصلاحية",
     "The longest time the product stays fit for use",
     "أقصى مدة يظل فيها المنتج صالحاً للاستخدام"
    ],
    [
     "D · Durability",
     "الصمود",
     "The longest life the product can live",
     "أقصى مدة يمكن أن يعيشها المنتج"
    ],
    [
     "S · Serviceability",
     "خدمة المنتج",
     "How easily the product is repaired and brought back to work",
     "مدى سهولة إصلاح المنتج وإعادته لحالته"
    ],
    [
     "A · Aesthetics",
     "المظهر",
     "How elegant and attractive the product is",
     "مدى أناقة المنتج وجاذبيته"
    ],
    [
     "F · Features",
     "المزايا",
     "The ability to add new functions that update and develop the product",
     "إمكانية إضافة وظائف جديدة لتحديث المنتج وتطويره"
    ],
    [
     "Q · Perceived quality",
     "السمعة",
     "The reputation of the company that made the product",
     "سمعة الشركة المصنّعة للمنتج"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Conformance to standards",
     "الالتزام بالمواصفات",
     "The factory commits to the standard specifications, so the consumer's requirements are met before the product is launched",
     "المصنع بيلتزم بالمواصفات القياسية، فتتحقق متطلبات المستهلك قبل طرح المنتج"
    ],
    [
     "Total quality management",
     "إدارة الجودة الشاملة",
     "Applying quality to every employee in the institution, which lowers expected costs and raises profitability",
     "تطبيق الجودة على كل موظفي المؤسسة، وده بيقلل التكاليف المتوقعة ويزيد الربحية"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Planet 3: the six principles and the policy",
   "ar": "الكوكب 3: المبادئ الستة والسياسة"
  },
  {
   "t": "steps",
   "items": [
    [
     "Quality is a cumulative, continuous process",
     "الجودة عملية تراكمية متواصلة"
    ],
    [
     "Quality is teamwork that every employee takes part in",
     "الجودة عمل جماعي يشارك فيه كل العاملين"
    ],
    [
     "Quality covers every aspect of the institution",
     "الجودة تشمل جميع نواحي المؤسسة"
    ],
    [
     "The beneficiaries decide whether quality is effective",
     "المستفيدون هم من يقرّرون فاعلية الجودة"
    ],
    [
     "Quality improves when employees are given the authority to find and solve problems",
     "الجودة بتتحسن لما نمنح العاملين صلاحيات لتحديد المشكلات وحلها"
    ],
    [
     "Collective management at every level is the engine of total quality",
     "الإدارة الجماعية بكل مستوياتها هي قاطرة الجودة الشاملة"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Quality policy",
     "سياسة الجودة",
     "A declaration of the institution's intentions towards quality, announced formally by top management · it frames the quality objectives and their review",
     "إعلان نوايا المؤسسة تجاه الجودة تعلنه الإدارة العليا رسمياً · وبيكوّن إطاراً لأهداف الجودة ومراجعتها"
    ],
    [
     "Why it matters",
     "أهميتها",
     "The institution uses its resources within that frame, and the results written into the policy are the ones that must be achieved",
     "المؤسسة بتستغل مواردها في الإطار ده، والنتائج المكتوبة في السياسة هي اللي لازم تتحقق"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Planet 4: the glossary",
   "ar": "الكوكب 4: قاموس المصطلحات"
  },
  {
   "t": "defs",
   "items": [
    [
     "Quality",
     "الجودة",
     "The degree to which the customer's expectations are met, or what was agreed with them",
     "درجة تحقيق ما يتوقعه العميل، أو ما اتفقنا عليه معه"
    ],
    [
     "Quality management system",
     "نظام إدارة الجودة",
     "Setting a quality policy and objectives, then achieving them, to lead the institution",
     "نضع سياسة وأهدافاً للجودة ثم نحققها لنقود المؤسسة"
    ],
    [
     "Quality control",
     "ضبط الجودة",
     "Part of quality management: meeting the quality standards",
     "جزء من إدارة الجودة همه تلبية معايير الجودة"
    ],
    [
     "Quality improvement",
     "تحسين الجودة",
     "Part of quality management: increasing and raising our ability to reach the standards continuously",
     "جزء من إدارة الجودة همه زيادة قدرتنا على بلوغ المعايير والارتقاء بها"
    ],
    [
     "Quality planning",
     "تخطيط الجودة",
     "Part of quality management: setting the quality objectives and describing the means to reach them",
     "جزء من إدارة الجودة همه وضع أهداف الجودة ووصف وسائل بلوغها"
    ],
    [
     "Quality assurance",
     "ضمان الجودة",
     "The means by which we confirm that the academic standards derived from the mission are set and met, and that learning, research and community opportunities are suitable",
     "وسيلة نتأكد بها أن المعايير الأكاديمية المشتقة من الرسالة حُددت وتحققت، وأن فرص التعلم والبحث والمشاركة ملائمة"
    ],
    [
     "Accreditation",
     "الاعتماد",
     "The body's acknowledgement that the institution or programme has reached a defined standard level, and has effective systems for assuring and improving quality",
     "إقرار الهيئة بأن المؤسسة أو البرنامج بلغ مستوى معيارياً محدداً، وعنده نظم فعالة لضمان الجودة وتحسينها"
    ],
    [
     "Subject and academic accreditation",
     "الاعتماد التخصصي والأكاديمي",
     "Subject accreditation looks at each specialised academic programme on its own; academic accreditation confirms the programmes reached the required level of efficiency and quality",
     "التخصصي بيهتم بكل برنامج أكاديمي لوحده، والأكاديمي بيعترف بأن البرامج وصلت للحد المطلوب"
    ],
    [
     "Mission and vision",
     "الرسالة والرؤية",
     "The mission is the institution's declared constitution, its task and targeted outcomes; the vision is its image, ambitions and long-term goals",
     "الرسالة دستور المؤسسة المعلن ومهمتها ومخرجاتها، والرؤية صورتها وطموحاتها وأهدافها البعيدة"
    ],
    [
     "Credibility and criterion",
     "المصداقية والمعيار",
     "Credibility is the institution's ability to honour its obligations to its students; a criterion is the basis something is measured against",
     "المصداقية قدرة المؤسسة على الوفاء بالتزاماتها، والمعيار الأساس اللي بيقاس عليه"
    ],
    [
     "NARS and ARS",
     "المعايير القومية والمرجعية",
     "NARS are the national academic reference standards with the minimum knowledge and skills a graduate should gain; ARS are the reference points a programme's quality is measured against",
     "القومية فيها الحد الأدنى من المعرفة والمهارات للخريج، والمرجعية نقاط نقارن بها جودة البرنامج"
    ],
    [
     "Site visit",
     "الزيارة الميدانية",
     "A visit by outside reviewers to confirm the self-study the institution submitted is accurate",
     "زيارة من مراجعين خارجيين للتأكد من صحة الدراسة الذاتية"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Programme and ILOs",
     "البرنامج والمخرجات",
     "An educational programme is the set of courses a student studies for a degree; the ILOs are the knowledge, understanding and skills the institution wants students to gain, written as outcomes not as a syllabus",
     "البرنامج مجموعة مقررات لنيل درجة، والمخرجات هي المعرفة والمهارات المطلوب اكتسابها، وتُصاغ كنتائج مش كمنهج"
    ],
    [
     "Course file",
     "ملف المقرر",
     "The file the teacher keeps to follow the course: description, term activities, student survey, exam results, pass or withdrawal",
     "ملف بيعده القائم بالتدريس: التوصيف وأنشطة الفصل والاستطلاع ونتائج الامتحانات"
    ],
    [
     "Graduate attributes and work environment",
     "مواصفات الخريج وبيئة العمل",
     "The attributes a graduate must carry: knowledge, concepts and professional and ethical skills; the work environment is the place and conditions around the job",
     "صفات لازم تتوافر في الخريج: معلومات ومفاهيم ومهارات مهنية وأخلاقية، وبيئة العمل هي المكان والظروف المحيطة"
    ],
    [
     "Process capability and peer reviewer",
     "قدرة العملية والمراجع النظير",
     "Process capability is a statistical measure of how well a process meets its requirements; a peer reviewer is someone from the same profession but outside the institution",
     "قدرة العملية مقياس إحصائي للوفاء بالمتطلبات، والمراجع النظير من نفس المهنة لكن من خارج المؤسسة"
    ],
    [
     "Plan and strategy",
     "الخطة والاستراتيجية",
     "A plan is a sequence of activities with a time ceiling that serves the mission then the vision; strategy is the art of using the means to reach the goals; strategic planning is the systematic process that adopts them",
     "الخطة أنشطة بسقف زمني تخدم الرسالة ثم الرؤية، والاستراتيجية فن استخدام الوسائل، والتخطيط الاستراتيجي العملية المنهجية"
    ],
    [
     "Assessment and evaluation",
     "التقييم والتقويم",
     "Assessment is a qualitative judgement on the quality of performance, aimed at future improvement; evaluation collects and analyses data, then issues the ruling: continue and develop, or stop",
     "التقييم حكم كيفي هدفه التحسين، والتقويم تجميع بيانات وتحليلها ثم إصدار الحكم"
    ],
    [
     "Stakeholders and strategic objectives",
     "المستفيدون والأهداف الاستراتيجية",
     "Stakeholders are the parties with a legitimate interest: students, graduates, staff, boards, employers, sponsors; strategic objectives come out of the mission and set the medium-term direction",
     "المستفيدون: طلبة وخريجون وهيئة تدريس ومجالس وجهات توظيف ورعاة، والأهداف الاستراتيجية تخرج من الرسالة وتحدد الاتجاه المتوسط"
    ],
    [
     "Benchmarking",
     "المقارنة المرجعية",
     "Comparing performance with high-performing organisations",
     "مقارنة الأداء بمنظمات عالية الأداء"
    ],
    [
     "TQM and the annual report",
     "الجودة الشاملة والتقرير السنوي",
     "TQM is a continuous means that includes every component and every person; the annual report is the college's yearly self-assessment report built on its programmes' reports",
     "الجودة الشاملة وسيلة مستمرة تضم كل مكون وكل فرد، والتقرير السنوي تقرير التقييم الذاتي السنوي"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Planet 5: the maps",
   "ar": "الكوكب 5: الخرائط"
  },
  {
   "t": "steps",
   "items": [
    [
     "The plan and its successive activities",
     "الخطة وأنشطتها المتتالية"
    ],
    [
     "The defined objectives are achieved",
     "تتحقق الأهداف المحددة"
    ],
    [
     "The mission is achieved",
     "فتتحقق الرسالة"
    ],
    [
     "And in the end the vision is achieved",
     "وفي النهاية تتحقق الرؤية"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "The institution runs a self-study: strengths, weaknesses, improvement",
     "المؤسسة بتجري دراسة ذاتية: قوة وضعف وتحسين"
    ],
    [
     "It applies for accreditation and submits the study",
     "بتتقدم للاعتماد وتقدم دراستها"
    ],
    [
     "Outside reviewers visit the site to confirm it",
     "مراجعون خارجيون بيزوروا الموقع للتأكد"
    ],
    [
     "The body rules that the requirements are met",
     "الهيئة بتقرّ استيفاء المتطلبات"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Assessment",
    "Evaluation"
   ],
   "headAr": [
    "التقييم",
    "التقويم"
   ],
   "rows": [
    [
     "A qualitative judgement on the quality of performance across the institution",
     "Collecting and analysing the data, then issuing the ruling",
     "حكم كيفي على جودة الأداء في كل الأنشطة",
     "تجميع البيانات وتحليلها ثم إصدار الحكم"
    ],
    [
     "Its aim is continuous future improvement",
     "Its outcome is continue and develop, or stop",
     "هدفه التحسين المستمر مستقبلاً",
     "نتيجته الاستمرار والتطوير أو الإيقاف"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Taking quality to mean expensive material only",
   "The customer and their expectations are the judge, and quality has seven dimensions.",
   "العميل وتوقعاته هم الحكم، وللجودة سبعة أبعاد."
  ],
  [
   "Giving Juran's definition to Crosby",
   "Crosby is conformance to requirements; accuracy of use is Juran.",
   "كروسبي المطابقة مع المتطلبات، ودقة الاستخدام لجوران."
  ],
  [
   "Mixing assessment with evaluation",
   "Assessment judges performance; evaluation collects and analyses, then rules.",
   "التقييم يحكم على الأداء، والتقويم يجمع ويحلل ثم يحكم."
  ],
  [
   "Saying quality is one department's job",
   "Quality is collective and covers every part of the institution.",
   "الجودة جماعية وتشمل كل نواحي المؤسسة."
  ],
  [
   "Treating the mission as a plan",
   "The mission is the declared constitution; the plan is the activities that serve it.",
   "الرسالة دستور معلن، والخطة أنشطة تخدمها."
  ],
  [
   "Reading accreditation as a price tag",
   "Accreditation is the body's acknowledgement of a defined standard level.",
   "الاعتماد إقرار الهيئة ببلوغ مستوى معياري محدد."
  ]
 ],
 "flash": [
  [
   "What is the combined definition of quality?",
   "إيه التعريف الجامع للجودة؟",
   "Meeting the customer's needs and reasonable expectations.",
   "تلبية احتياجات العميل وتوقعاته المعقولة."
  ],
  [
   "What does PRDSAFQ stand for?",
   "كلمة PRDSAFQ معناها إيه؟",
   "Performance, reliability, durability, serviceability, aesthetics, features, perceived quality.",
   "الأداء والصلاحية والصمود وخدمة المنتج والمظهر والمزايا والسمعة."
  ],
  [
   "How many quality principles are there?",
   "كام مبدأ للجودة؟",
   "Six, and the first is that quality is cumulative and continuous.",
   "ستة، وأولها أن الجودة عملية تراكمية متواصلة."
  ],
  [
   "Who announces the quality policy?",
   "مين بيعلن سياسة الجودة؟",
   "Top management, formally.",
   "الإدارة العليا رسمياً."
  ],
  [
   "What happens in a site visit?",
   "بيحصل إيه في الزيارة الميدانية؟",
   "Outside reviewers confirm the self-study is accurate.",
   "مراجعون خارجيون بيتأكدوا من صحة الدراسة الذاتية."
  ],
  [
   "What is the ambition ladder?",
   "إيه سلّم الطموح؟",
   "Plan, then objectives, then mission, then vision.",
   "خطة ثم أهداف ثم رسالة ثم رؤية."
  ]
 ],
 "quiz": [
  {
   "q": "Conformance with requirements is the definition of",
   "qAr": "المطابقة مع المتطلبات تعريف",
   "opts": [
    "Deming",
    "Crosby",
    "Feigenbaum",
    "Juran"
   ],
   "optAr": [
    "ديمنج",
    "كروسبي",
    "فيجنبوم",
    "جوران"
   ],
   "a": 1,
   "ex": "Crosby 1979.",
   "exAr": "كروسبي 1979."
  },
  {
   "q": "Which dimension is the longest time the product stays fit for use?",
   "qAr": "أنهي بُعد هو أقصى مدة يظل المنتج صالحاً للاستخدام؟",
   "opts": [
    "aesthetics",
    "features",
    "reliability",
    "durability"
   ],
   "optAr": [
    "المظهر",
    "المزايا",
    "الصلاحية",
    "الصمود"
   ],
   "a": 2,
   "ex": "Reliability is fitness for use over time.",
   "exAr": "الصلاحية هي صلاحية الاستخدام عبر الزمن."
  },
  {
   "q": "The letter A in PRDSAFQ means",
   "qAr": "حرف A في PRDSAFQ يعني",
   "opts": [
    "durability",
    "perceived quality",
    "performance",
    "aesthetics"
   ],
   "optAr": [
    "الصمود",
    "السمعة",
    "الأداء",
    "المظهر"
   ],
   "a": 3,
   "ex": "A is aesthetics, the elegance and attraction of the product.",
   "exAr": "A هي المظهر، أناقة المنتج وجاذبيته."
  },
  {
   "q": "Which is not one of the six quality principles?",
   "qAr": "أنهي واحد مش من المبادئ الستة؟",
   "opts": [
    "quality is one department's responsibility",
    "beneficiaries decide whether it is effective",
    "quality is teamwork",
    "quality is a cumulative continuous process"
   ],
   "optAr": [
    "الجودة مسؤولية قسم واحد",
    "المستفيدون يقررون الفاعلية",
    "الجودة عمل جماعي",
    "الجودة عملية تراكمية"
   ],
   "a": 0,
   "ex": "Quality covers every part of the institution.",
   "exAr": "الجودة تشمل كل نواحي المؤسسة."
  },
  {
   "q": "Who carries out the site visit?",
   "qAr": "مين بيجري الزيارة الميدانية؟",
   "opts": [
    "the exam committee",
    "outside reviewers",
    "the programme's students",
    "the institution's own management"
   ],
   "optAr": [
    "لجنة الامتحانات",
    "مراجعون خارجيون",
    "طلاب البرنامج",
    "إدارة المؤسسة"
   ],
   "a": 1,
   "ex": "Outside reviewers confirm the self-study.",
   "exAr": "مراجعون خارجيون بيتأكدوا من الدراسة الذاتية."
  },
  {
   "q": "Benchmarking means",
   "qAr": "المقارنة المرجعية تعني",
   "opts": [
    "choosing the team leader",
    "preparing the exam",
    "comparing performance with high-performing organisations",
    "writing the annual report"
   ],
   "optAr": [
    "اختيار قائد الفريق",
    "إعداد الامتحان",
    "مقارنة الأداء بمنظمات عالية الأداء",
    "كتابة التقرير السنوي"
   ],
   "a": 2,
   "ex": "It is a comparison against the best performers.",
   "exAr": "مقارنة مع الأفضل أداءً."
  }
 ]
},
"quality-l4": {
 "titleAr": "مدخل إلى علم الجودة — المحاضرة 4",
 "detail": "Introduction to Quality, Lecture 4, the Self-Study Clinic: self-evaluation and the self-study, the five goals, the two-part model, SWOT and the gap, documentary and field data with five tools, and the six-step methodology",
 "blocks": [
  {
   "t": "lead",
   "en": "The Self-Study Clinic: a full check-up of the institution in six files. What self-evaluation and the self-study are, the five goals, the two-part authority model, the SWOT matrix and the gap, the documentary and field data with their five tools, and the methodology that ends in a reviewed final draft.",
   "ar": "عيادة الدراسة الذاتية: فحص شامل للمؤسسة في ست ملفات. يعني إيه تقويم ذاتي ودراسة ذاتية، والأهداف الخمسة، ونموذج الهيئة بقسميه، ومصفوفة SWOT والفجوة، والبيانات الوثائقية والميدانية وأدواتها الخمسة، والمنهجية اللي بتنتهي بمسودة نهائية مراجعة."
  },
  {
   "t": "h",
   "en": "File 1: what the self-study is",
   "ar": "الملف 1: يعني إيه دراسة ذاتية"
  },
  {
   "t": "defs",
   "items": [
    [
     "Self-evaluation",
     "التقويم الذاتي",
     "The institution evaluates its own performance to identify the strengths and weaknesses in its institutional capacity and its educational effectiveness, so it can achieve its mission",
     "المؤسسة بتقوّم أداءها بنفسها لتحدد نقاط القوة والضعف في قدراتها المؤسسية وفاعليتها التعليمية، عشان تحقق رسالتها"
    ],
    [
     "Self-study",
     "الدراسة الذاتية",
     "A tool that describes and diagnoses the institution's current state: its strengths, the weaknesses that harm its performance, then a future plan of possible activities to treat the weakness",
     "أداة بتصف وتشخّص الوضع الحالي: عناصر القوة، ومجالات الضعف اللي بتضر الأداء، وبعدها خطة مستقبلية بأنشطة ممكنة للعلاج"
    ],
    [
     "Its place in the journey",
     "موقعها في الرحلة",
     "Preparing it is the first and most important step in evaluation and accreditation",
     "إعدادها الخطوة الأولى والأكثر أهمية في التقويم والاعتماد"
    ],
    [
     "The care pathway",
     "مسار العلاج",
     "Describe the current state with its strengths and weaknesses, write the future plan, then evaluate and follow up the improvement",
     "وصف الوضع الراهن بقوته وضعفه، ثم الخطة المستقبلية، ثم التقييم والمتابعة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "File 2: the five goals",
   "ar": "الملف 2: الأهداف الخمسة"
  },
  {
   "t": "steps",
   "items": [
    [
     "An essential step in strategic planning for quality assurance and continuous improvement",
     "خطوة أساسية في التخطيط الاستراتيجي لضمان الجودة والتحسين المستمر"
    ],
    [
     "Identify the priorities to focus the improvement on",
     "تحديد الأولويات اللي نركز عليها في التحسين"
    ],
    [
     "Confirm accuracy, objectivity, and the principle of using evidence and proof",
     "التأكيد على الدقة والموضوعية ومبدأ استخدام الأدلة والبراهين"
    ],
    [
     "Spread the quality culture in practice by applying the quality standards",
     "نشر ثقافة الجودة عملياً بتطبيق معايير الجودة"
    ],
    [
     "Give every unit of the institution the chance to take part in the evaluation",
     "إتاحة الفرصة لكل وحدات المؤسسة للمشاركة في التقويم"
    ]
   ]
  },
  {
   "t": "h",
   "en": "File 3: the authority's model",
   "ar": "الملف 3: نموذج الهيئة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Section 1",
     "القسم الأول",
     "Descriptive data about the institution: its type, nature and size, with its quantitative indicators · like the patient's ID card before the examination",
     "بيانات وصفية عن المؤسسة: نوعها وطبيعتها وحجمها، مع مؤشراتها الكمية · زي بطاقة المريض قبل الكشف"
    ],
    [
     "Section 2",
     "القسم الثاني",
     "The institution's self-evaluation report against the accreditation standards set by the national authority for quality assurance and accreditation",
     "تقرير التقويم الذاتي وفق معايير الاعتماد اللي وضعتها الهيئة القومية لضمان جودة التعليم والاعتماد"
    ],
    [
     "The team's duty",
     "واجب الفريق",
     "The self-study team follows the applied practices of the standards and indicators of evaluation and accreditation",
     "فريق الدراسة بيسترشد بالممارسات التطبيقية لمعايير ومؤشرات التقويم والاعتماد"
    ]
   ]
  },
  {
   "t": "h",
   "en": "File 4: SWOT and the gap",
   "ar": "الملف 4: SWOT والفجوة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Environmental scan",
     "مسح البيئة",
     "The frame that reads the inside and the outside together before any plan",
     "الإطار اللي بيقرأ الداخل والخارج مع بعض قبل أي خطة"
    ],
    [
     "The inside",
     "الداخل",
     "Strengths and weaknesses",
     "نقاط القوة ونقاط الضعف"
    ],
    [
     "The outside",
     "الخارج",
     "Opportunities available and threats",
     "الفرص المتاحة والمخاطر أو التهديدات"
    ],
    [
     "Where the results go",
     "النتائج بتروح فين",
     "SWOT feeds the strategic plan, the mission and the vision; it is not filed away",
     "نتائج التحليل بتغذي الخطة الاستراتيجية والرسالة والرؤية، مش بتتحط في درج"
    ],
    [
     "The gap",
     "الفجوة",
     "The distance between what was trained on and the actual reality: the clinic's most dangerous disease",
     "المسافة بين اللي اتدربنا عليه والواقع الفعلي: أخطر مرض في العيادة"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Inside the institution",
    "Outside the institution"
   ],
   "headAr": [
    "جوه المؤسسة",
    "برّه المؤسسة"
   ],
   "rows": [
    [
     "Strengths and weaknesses",
     "Opportunities and threats",
     "نقاط القوة والضعف",
     "الفرص والمخاطر"
    ]
   ]
  },
  {
   "t": "h",
   "en": "File 5: the data and its tools",
   "ar": "الملف 5: البيانات وأدواتها"
  },
  {
   "t": "defs",
   "items": [
    [
     "Documentary data",
     "البيانات الوثائقية",
     "Decisions on establishing the institution, the regulations organising the work, internal and external audit reports, and the authority's external review visit report if any · published or not",
     "قرارات إنشاء المؤسسة واللوائح والقوانين المنظمة، وتقارير المراجعة الداخلية والخارجية، وتقرير زيارة المراجعة الخارجية إن وجد · منشورة أو لا"
    ],
    [
     "Field data",
     "البيانات الميدانية",
     "Collected from people and from reality, not from papers",
     "بتتجمع من الناس والواقع، مش من الورق"
    ],
    [
     "The five field tools",
     "الأدوات الميدانية الخمسة",
     "Brainstorming sessions · in-depth interviews and group meetings · questionnaires · the peer reviewers' report · the national authority's standards",
     "جلسات العصف الذهني · المقابلات واللقاءات الجماعية · الاستبيانات · تقرير المراجعين النظراء · معايير الهيئة القومية"
    ]
   ]
  },
  {
   "t": "h",
   "en": "File 6: the methodology",
   "ar": "الملف 6: المنهجية"
  },
  {
   "t": "steps",
   "items": [
    [
     "The objectives and the target sectors",
     "الأهداف والقطاعات المستهدفة"
    ],
    [
     "Design the study structure",
     "تصميم هيكل الدراسة"
    ],
    [
     "The types and methods of collecting data",
     "أنواع وطرق جمع البيانات"
    ],
    [
     "The beneficiaries' opinion survey",
     "استطلاع رأي المستفيدين"
    ],
    [
     "Review and audit",
     "المراجعة والتدقيق"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "The approach",
     "المنهج",
     "A quantitative and descriptive approach covering institutional capacity and educational effectiveness, to apply for accreditation and to improve the quality",
     "أسلوب كمي ووصفي شامل للقدرة المؤسسية والفاعلية التعليمية، للتقدم للاعتماد وتحسين الجودة"
    ],
    [
     "Brainstorming",
     "العصف الذهني",
     "Used heavily to develop the indicators, elements and characteristics of each standard, the quantitative and qualitative weights, and the requirement lists, with leaders taking part",
     "استُخدم بكثافة لتنمية المؤشرات والعناصر والخصائص والمقاييس والأوزان وقوائم المتطلبات، بمشاركة قيادات"
    ],
    [
     "Group interviews",
     "المقابلات الجماعية",
     "Used to develop more characteristics to measure, with the appropriate edits and additions",
     "استُخدمت لتنمية خصائص أكتر للقياس مع التعديلات والإضافات"
    ],
    [
     "Official visits",
     "الزيارات الرسمية",
     "Peer reviewers and civil-society parties were invited to review the developed standards, and their reports fed the edits",
     "دعوة رسمية لمراجعين نظراء وأطراف مجتمع مدني لمراجعة المعايير، وتقاريرهم أفادت في التعديل"
    ],
    [
     "The beneficiaries' survey",
     "استطلاع المستفيدين",
     "The final draft is shown to the beneficiaries by the quality assurance unit, and their impressions are collected",
     "وحدة ضمان الجودة بتعرض المسودة النهائية على المستفيدين وتجمع انطباعاتهم"
    ],
    [
     "Review and audit",
     "المراجعة والتدقيق",
     "Every part of the study is reviewed at its stages by the study team and the internal review committee",
     "كل محتوى الدراسة بيتراجع في مراحله من فريق الدراسة ولجنة المراجعة الداخلية"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "The self-study is done by the institution itself, states weaknesses as well as strengths, and rests on evidence, not personal opinion.",
   "ar": "الدراسة الذاتية بتعملها المؤسسة بنفسها، وبتذكر الضعف زي القوة، وبتعتمد على الأدلة مش على الرأي الشخصي."
  }
 ],
 "mistakes": [
  [
   "Letting an outside party write the self-study",
   "The institution evaluates its own performance.",
   "المؤسسة نفسها هي اللي بتقوّم أداءها."
  ],
  [
   "Listing only the strengths",
   "Strengths and weaknesses both, with a future plan to treat the weakness.",
   "القوة والضعف مع خطة مستقبلية لعلاج الضعف."
  ],
  [
   "Relying on personal opinion",
   "The study rests on evidence and proof.",
   "الدراسة بتعتمد على الأدلة والبراهين."
  ],
  [
   "Mixing documentary with field data",
   "Documents and regulations are documentary; brainstorming, interviews and questionnaires are field.",
   "الوثائق واللوائح وثائقية، والعصف والمقابلات والاستبيانات ميدانية."
  ],
  [
   "Filing the SWOT results away",
   "They feed the strategic plan, the mission and the vision.",
   "بينتقلوا للخطة الاستراتيجية والرسالة والرؤية."
  ],
  [
   "Treating the self-study as the last step",
   "It is the first and most important step in evaluation and accreditation.",
   "هي الخطوة الأولى والأكثر أهمية في التقويم والاعتماد."
  ]
 ],
 "flash": [
  [
   "Who evaluates the institution in self-evaluation?",
   "مين بيقوّم المؤسسة في التقويم الذاتي؟",
   "The institution itself.",
   "المؤسسة نفسها."
  ],
  [
   "How many sections does the authority's model have?",
   "كام قسم في نموذج الهيئة؟",
   "Two: descriptive data, then the self-evaluation report.",
   "قسمان: بيانات وصفية ثم تقرير التقويم الذاتي."
  ],
  [
   "What does SWOT stand for?",
   "SWOT معناه إيه؟",
   "Strengths, weaknesses, opportunities, threats.",
   "القوة والضعف والفرص والمخاطر."
  ],
  [
   "What is the gap?",
   "إيه هي الفجوة؟",
   "The distance between what was trained on and the actual reality.",
   "المسافة بين التدريب والواقع الفعلي."
  ],
  [
   "Name the five field tools.",
   "اذكر الأدوات الميدانية الخمسة.",
   "Brainstorming, interviews, questionnaires, peer reviewers, the authority's standards.",
   "العصف والمقابلات والاستبيانات والمراجعون النظراء ومعايير الهيئة."
  ],
  [
   "Who shows the final draft to the beneficiaries?",
   "مين بيعرض المسودة النهائية على المستفيدين؟",
   "The quality assurance unit.",
   "وحدة ضمان الجودة."
  ]
 ],
 "quiz": [
  {
   "q": "In self-evaluation, the performance is assessed by",
   "qAr": "في التقويم الذاتي، مين بيقيّم الأداء؟",
   "opts": [
    "an outside party only",
    "the institution itself",
    "the students only",
    "another ministry"
   ],
   "optAr": [
    "جهة خارجية فقط",
    "المؤسسة نفسها",
    "الطلاب فقط",
    "وزارة أخرى"
   ],
   "a": 1,
   "ex": "Self-evaluation means the institution measures itself.",
   "exAr": "التقويم الذاتي معناه إن المؤسسة بتقيس نفسها."
  },
  {
   "q": "The self-study is, in evaluation and accreditation",
   "qAr": "الدراسة الذاتية في التقويم والاعتماد هي",
   "opts": [
    "the last step",
    "a step of no value",
    "an optional step",
    "the first and most important step"
   ],
   "optAr": [
    "الخطوة الأخيرة",
    "خطوة بلا قيمة",
    "خطوة اختيارية",
    "الخطوة الأولى والأكثر أهمية"
   ],
   "a": 3,
   "ex": "It starts the whole journey.",
   "exAr": "هي بداية الرحلة كلها."
  },
  {
   "q": "The authority's model has",
   "qAr": "نموذج الهيئة فيه",
   "opts": [
    "one section",
    "two sections",
    "four sections",
    "three sections"
   ],
   "optAr": [
    "قسم واحد",
    "قسمان",
    "أربعة أقسام",
    "ثلاثة أقسام"
   ],
   "a": 1,
   "ex": "Descriptive data, then the self-evaluation report.",
   "exAr": "بيانات وصفية ثم تقرير التقويم."
  },
  {
   "q": "The first letter of SWOT means",
   "qAr": "أول حرف في SWOT يعني",
   "opts": [
    "strengths",
    "students",
    "standards",
    "services"
   ],
   "optAr": [
    "نقاط القوة",
    "الطلاب",
    "المعايير",
    "الخدمات"
   ],
   "a": 0,
   "ex": "S is strengths, the internal positives.",
   "exAr": "S هي القوة، الإيجابيات الداخلية."
  },
  {
   "q": "Which is a field data tool?",
   "qAr": "أنهي واحد أداة ميدانية؟",
   "opts": [
    "the regulations of work",
    "questionnaires",
    "external audit reports",
    "the decision establishing the institution"
   ],
   "optAr": [
    "اللوائح المنظمة للعمل",
    "الاستبيانات",
    "تقارير المراجعة الخارجية",
    "قرار إنشاء المؤسسة"
   ],
   "a": 1,
   "ex": "Questionnaires are collected from people and reality.",
   "exAr": "الاستبيانات بتتجمع من الناس والواقع."
  },
  {
   "q": "The inside of the SWOT matrix is",
   "qAr": "الداخل في مصفوفة SWOT هو",
   "opts": [
    "opportunities and threats",
    "mission and vision",
    "strengths and weaknesses",
    "prices and costs"
   ],
   "optAr": [
    "الفرص والمخاطر",
    "الرسالة والرؤية",
    "القوة والضعف",
    "الأسعار والتكاليف"
   ],
   "a": 2,
   "ex": "The outside holds the opportunities and threats.",
   "exAr": "الخارج فيه الفرص والمخاطر."
  }
 ]
},
"quality-l5": {
 "titleAr": "مدخل إلى علم الجودة — المحاضرة 5",
 "detail": "Introduction to Quality, Lecture 5, the Self-Study Construction Site: the definition and self-evaluation, the purpose and path, the five goals, the two sections, SWOT with its benefits, the two data kinds and five field tools, and the ten accreditation standards",
 "blocks": [
  {
   "t": "lead",
   "en": "The Self-Study Construction Site: eight floors, one building. The definition and self-evaluation, the general purpose and the path, the five goals as bricks, the two sections and the study team, SWOT with its three levels of benefit, the two kinds of data and the five field tools, and the ten accreditation standards.",
   "ar": "ورشة بناء الدراسة الذاتية: تمانية طوابير ومبنى واحد. التعريف والتقويم الذاتي، والغرض العام والمسار، والأهداف الخمسة كقراميد، والقسمين وفريق الدراسة، وSWOT بفوائده التلاتة، ونوعي البيانات والأدوات الميدانية الخمسة، والمعايير العشرة للاعتماد."
  },
  {
   "t": "h",
   "en": "Floor 1: what the self-study is",
   "ar": "الطابق 1: يعني إيه دراسة ذاتية"
  },
  {
   "t": "defs",
   "items": [
    [
     "Self-study",
     "الدراسة الذاتية",
     "A tool for describing and diagnosing the institution's current state, revealing its strengths and the weaknesses that affect its performance, then setting a future plan",
     "أداة لتوصيف وتشخيص الوضع الحالي، فتكشف عناصر القوة ومجالات الضعف اللي بتأثر على الأداء، ثم تضع خطة مستقبلية"
    ],
    [
     "Self-evaluation",
     "التقويم الذاتي",
     "The institution evaluating its own performance to define the strengths and weaknesses of its institutional capacity and its educational effectiveness",
     "المؤسسة بتقوّم أدائها بنفسها لتحدد نقاط القوة والضعف في قدرتها المؤسسية وفاعليتها التعليمية"
    ],
    [
     "Its weight",
     "وزنها",
     "The first and most important step in evaluation and accreditation",
     "الخطوة الأولى والأهم في التقويم والاعتماد"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Floor 2: the purpose and the path",
   "ar": "الطابق 2: الغرض والمسار"
  },
  {
   "t": "defs",
   "items": [
    [
     "The general purpose",
     "الغرض العام",
     "Helping prepare the institution's future plan and improve its quality, by analysing the current state against the evaluation and accreditation standards of the national authority",
     "مساعدة المؤسسة في إعداد خطتها المستقبلية وتحسين جودتها، بتحليل الوضع الراهن وفق معايير التقويم والاعتماد"
    ],
    [
     "The path",
     "المسار",
     "Strengths and weaknesses, then the future plan for continuous development, then evaluation and follow-up, then improved and reinforced quality",
     "نقاط القوة والضعف، ثم الخطة المستقبلية للتطوير المستمر، ثم التقويم والمتابعة، ثم تحسين الجودة وتعزيزها"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Floor 3: the five goals",
   "ar": "الطابق 3: الأهداف الخمسة"
  },
  {
   "t": "defs",
   "items": [
    [
     "The foundation",
     "الأساس",
     "An essential step in strategic planning for quality assurance and continuous improvement",
     "خطوة أساسية في التخطيط الاستراتيجي لضمان الجودة والتحسين المستمر"
    ],
    [
     "The priority",
     "الأولوية",
     "Deciding what to treat first in the improvement",
     "تحديد الأولويات اللي لازم نركز عليها في التحسين"
    ],
    [
     "The honesty",
     "الأمانة",
     "Accuracy, objectivity, and the principle of evidence and proof: no claim without evidence",
     "الدقة والموضوعية ومبدأ الأدلة والبراهين: مفيش كلام بدون دليل"
    ],
    [
     "The culture",
     "الثقافة",
     "Spreading the quality culture by applying the quality standards",
     "نشر ثقافة الجودة بتطبيق معايير الجودة"
    ],
    [
     "The participation",
     "المشاركة",
     "Giving every unit of the institution the chance to take part",
     "إتاحة الفرصة لكل وحدات المؤسسة للمشاركة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Floor 4: the two sections and the team",
   "ar": "الطابق 4: القسمان والفريق"
  },
  {
   "t": "defs",
   "items": [
    [
     "Section 1",
     "القسم الأول",
     "Descriptive data about the institution: its type, nature and size, with its quantitative indicators",
     "بيانات وصفية عن المؤسسة: نوعها وطبيعتها وحجمها ومؤشراتها الكمية"
    ],
    [
     "Section 2",
     "القسم الثاني",
     "The self-evaluation process against the authority's rules and the accreditation standards",
     "عملية التقويم الذاتي وفق قواعد الهيئة ومعايير الاعتماد"
    ],
    [
     "The structure and the team",
     "الهيكل والفريق",
     "The study structure is designed to achieve its goals according to the authority's model, and the team follows the applied practices of the standards and indicators",
     "هيكل الدراسة بيتصمم لتحقيق أهدافها حسب نموذج الهيئة، والفريق بيسترشد بالممارسات التطبيقية للمعايير والمؤشرات"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Floor 5: SWOT",
   "ar": "الطابق 5: تحليل SWOT"
  },
  {
   "t": "defs",
   "items": [
    [
     "What it is",
     "إيه هو",
     "Part of the self-study: the analysis of the environment that brings the inside and the outside together, a simple but effective strategic planning tool",
     "جزء من الدراسة الذاتية: تحليل البيئة اللي بيجمع الداخل والخارج، أداة تخطيط استراتيجي بسيطة وفعالة"
    ],
    [
     "The inside",
     "الداخل",
     "Strengths and weaknesses",
     "نقاط القوة ونقاط الضعف"
    ],
    [
     "The outside",
     "الخارج",
     "Opportunities available and the threats",
     "الفرص المتاحة والمخاطر والتهديدات"
    ],
    [
     "The gap",
     "الفجوة",
     "What is trained on against the actual reality",
     "اللي بيتم التدريب عليه مقابل الواقع الفعلي"
    ],
    [
     "Where it goes",
     "بيروح فين",
     "It feeds the strategic plan, the mission and the vision; the matrix is not for hanging on the wall",
     "بيغذي الخطة الاستراتيجية والرسالة والرؤية، والمصفوفة مش للتعليق على الحيطة"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "On planning and decisions: a clear vision, decisions built on reality, defined priorities, fewer risks",
     "على مستوى التخطيط والقرار: رؤية واضحة، وقرارات مبنية على الواقع، وتحديد أولويات، وتقليل المخاطر"
    ],
    [
     "On the team and the institution: cooperative work with all management taking part, and easier use of resources",
     "على مستوى الفريق والمؤسسة: عمل تعاوني بمشاركة كل الإدارة، وسهولة استخدام الموارد"
    ],
    [
     "On the practical level: fast, simple and inexpensive",
     "على المستوى العملي: سريع وبسيط وغير مكلف"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Floor 6 and 7: the data and the tools",
   "ar": "الطابق 6 و7: البيانات والأدوات"
  },
  {
   "t": "defs",
   "items": [
    [
     "Documentary data",
     "البيانات الوثائقية",
     "Documents available, published or not, all about quality assurance: the decisions establishing the institution, the regulations organising the work, internal and external audit reports, and the authority's external review visit report",
     "وثائق متاحة منشورة أو لا وكلها عن ضمان الجودة: قرارات الإنشاء واللوائح وتقارير المراجعة الداخلية والخارجية وتقرير زيارة الهيئة"
    ],
    [
     "Field data",
     "البيانات الميدانية",
     "Brainstorming, interviews, questionnaires, the peer reviewers' report, and the national authority's standards",
     "عصف ذهني، ومقابلات، واستبيانات، وتقرير المراجعين النظراء، ومعايير الهيئة"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Brainstorming: used heavily to develop the indicators, elements and characteristics of each standard, with the quantitative and qualitative weights and the requirement lists",
     "العصف الذهني: استُخدم بكثافة لتنمية المؤشرات والعناصر والخصائص والمقاييس والأوزان وقوائم المتطلبات"
    ],
    [
     "Group interviews: to develop more characteristics to measure, with the suitable edits and additions",
     "المقابلات الجماعية: لتنمية خصائص أكتر للقياس مع التعديلات والإضافات"
    ],
    [
     "Official and field visits: peer reviewers and civil-society parties invited to review the standards, and their reports used in the edits",
     "الزيارات الرسمية والميدانية: دعوة مراجعين نظراء وأطراف مجتمع مدني لمراجعة المعايير والاستفادة من تقاريرهم"
    ],
    [
     "The beneficiaries' survey: the quality assurance unit shows the final draft to the beneficiaries and collects their impressions",
     "استطلاع المستفيدين: وحدة ضمان الجودة بتعرض المسودة النهائية عليهم وتجمع انطباعاتهم"
    ],
    [
     "Review and audit: every part is checked at its stages before the final picture",
     "المراجعة والتدقيق: كل جزء بيتراجع في مراحله قبل الصورة النهائية"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Floor 8: the ten accreditation standards",
   "ar": "الطابق 8: معايير الاعتماد العشرة"
  },
  {
   "t": "defs",
   "items": [
    [
     "1 · Strategic planning",
     "1 · التخطيط الاستراتيجي",
     "Institutional capacity",
     "القدرة المؤسسية"
    ],
    [
     "2 · Leadership, governance and self-management",
     "2 · القيادة والحوكمة والإدارة الذاتية",
     "Institutional capacity",
     "القدرة المؤسسية"
    ],
    [
     "3 · The administrative apparatus",
     "3 · الجهاز الإداري",
     "Institutional capacity",
     "القدرة المؤسسية"
    ],
    [
     "4 · Financial, material and technological resources",
     "4 · الموارد المالية والمادية والبنية التكنولوجية",
     "Institutional capacity",
     "القدرة المؤسسية"
    ],
    [
     "5 · Community responsibility",
     "5 · المسؤولية المجتمعية",
     "Institutional capacity",
     "القدرة المؤسسية"
    ],
    [
     "6 · Quality assurance and evaluation",
     "6 · ضمان الجودة والتقويم",
     "Institutional capacity",
     "القدرة المؤسسية"
    ],
    [
     "7 · Faculty and the supporting staff",
     "7 · أعضاء هيئة التدريس والهيئة المعاونة",
     "Educational effectiveness",
     "الفاعلية التعليمية"
    ],
    [
     "8 · Students and graduates",
     "8 · الطلاب والخريجون",
     "Educational effectiveness",
     "الفاعلية التعليمية"
    ],
    [
     "9 · Teaching and learning",
     "9 · التعليم والتعلم",
     "Educational effectiveness",
     "الفاعلية التعليمية"
    ],
    [
     "10 · Scientific research and community service",
     "10 · البحث العلمي وخدمة المجتمع",
     "Educational effectiveness",
     "الفاعلية التعليمية"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Six standards for institutional capacity and four for educational effectiveness: ten in all, and both halves are needed before accreditation.",
   "ar": "ستة معايير للقدرة المؤسسية وأربعة للفاعلية التعليمية: عشرة في الإجمالي، والنصين مطلوبين قبل الاعتماد."
  }
 ],
 "mistakes": [
  [
   "Letting an outside party run the self-study",
   "The institution evaluates its own performance.",
   "المؤسسة نفسها بتقوّم أداءها."
  ],
  [
   "Writing only the strengths",
   "Strengths and weaknesses together, then a future improvement plan.",
   "القوة والضعف معاً، ثم خطة مستقبلية للتحسين."
  ],
  [
   "Writing by personal opinion",
   "Accuracy, objectivity and evidence.",
   "الدقة والموضوعية والأدلة."
  ],
  [
   "Hanging SWOT on the wall",
   "It feeds the strategic plan, the mission and the vision.",
   "بيغذي الخطة الاستراتيجية والرسالة والرؤية."
  ],
  [
   "Counting the standards wrong",
   "Six for institutional capacity and four for educational effectiveness.",
   "ستة للقدرة المؤسسية وأربعة للفاعلية التعليمية."
  ],
  [
   "Mixing the two data kinds",
   "Documents and regulations are documentary; brainstorming, interviews and questionnaires are field.",
   "الوثائق واللوائح وثائقية، والعصف والمقابلات والاستبيانات ميدانية."
  ]
 ],
 "flash": [
  [
   "What is the self-study?",
   "إيه هي الدراسة الذاتية؟",
   "A tool that describes and diagnoses the current state: strengths, weaknesses, and a future plan.",
   "أداة توصيف وتشخيص للوضع الحالي: قوة وضعف وخطة مستقبلية."
  ],
  [
   "What are the five goals?",
   "إيه الأهداف الخمسة؟",
   "Strategic planning, priorities, accuracy and evidence, spreading the quality culture, and participation.",
   "التخطيط الاستراتيجي، والأولويات، والدقة والأدلة، ونشر الثقافة، والمشاركة."
  ],
  [
   "What is the gap in SWOT?",
   "إيه الفجوة في SWOT؟",
   "The distance between what is trained on and the actual reality.",
   "المسافة بين التدريب والواقع الفعلي."
  ],
  [
   "How many field tools are there?",
   "كام أداة ميدانية؟",
   "Five: brainstorming, interviews, questionnaires, peer reviewers, the authority's standards.",
   "خمسة: عصف ومقابلات واستبيانات ونظراء ومعايير الهيئة."
  ],
  [
   "How many institutional-capacity standards?",
   "كام معيار للقدرة المؤسسية؟",
   "Six.",
   "ستة."
  ],
  [
   "How many educational-effectiveness standards?",
   "كام معيار للفاعلية التعليمية؟",
   "Four.",
   "أربعة."
  ]
 ],
 "quiz": [
  {
   "q": "In self-evaluation the performance is assessed by",
   "qAr": "في التقويم الذاتي مين بيقيّم؟",
   "opts": [
    "the students only",
    "the institution itself",
    "another ministry",
    "an outside party only"
   ],
   "optAr": [
    "الطلاب فقط",
    "المؤسسة نفسها",
    "وزارة أخرى",
    "جهة خارجية فقط"
   ],
   "a": 1,
   "ex": "The institution measures itself.",
   "exAr": "المؤسسة بتقيس نفسها."
  },
  {
   "q": "The external environment in SWOT is",
   "qAr": "البيئة الخارجية في SWOT هي",
   "opts": [
    "weaknesses",
    "strengths",
    "opportunities and threats",
    "internal regulations"
   ],
   "optAr": [
    "نقاط الضعف",
    "نقاط القوة",
    "الفرص والمخاطر",
    "اللوائح الداخلية"
   ],
   "a": 2,
   "ex": "The inside holds strengths and weaknesses.",
   "exAr": "الداخل فيه القوة والضعف."
  },
  {
   "q": "A SWOT benefit on the practical level is that it is",
   "qAr": "من فوائد SWOT عملياً إنه",
   "opts": [
    "prevents participation",
    "fast, simple and inexpensive",
    "slow",
    "complex and costly"
   ],
   "optAr": [
    "بيمنع المشاركة",
    "سريع وبسيط وغير مكلف",
    "بطيء",
    "معقد ومكلف"
   ],
   "a": 1,
   "ex": "Simplicity is why it is used widely.",
   "exAr": "البساطة هي سبب انتشاره."
  },
  {
   "q": "The accreditation standards are divided into",
   "qAr": "معايير الاعتماد بتتقسم لـ",
   "opts": [
    "ten capacity only",
    "six capacity and four effectiveness",
    "four capacity and six effectiveness",
    "five and five"
   ],
   "optAr": [
    "عشرة قدرة فقط",
    "ستة قدرة وأربعة فاعلية",
    "أربعة قدرة وستة فاعلية",
    "خمسة وخمسة"
   ],
   "a": 1,
   "ex": "Six institutional capacity, four educational effectiveness.",
   "exAr": "ستة للقدرة المؤسسية وأربعة للفاعلية التعليمية."
  },
  {
   "q": "Who shows the final draft to the beneficiaries?",
   "qAr": "مين بيعرض المسودة النهائية على المستفيدين؟",
   "opts": [
    "the national authority",
    "the exam committee",
    "the quality assurance unit",
    "the students"
   ],
   "optAr": [
    "الهيئة القومية",
    "لجنة الامتحانات",
    "وحدة ضمان الجودة",
    "الطلاب"
   ],
   "a": 2,
   "ex": "The unit collects their impressions before the final picture.",
   "exAr": "الوحدة بتجمع انطباعاتهم قبل الصورة النهائية."
  },
  {
   "q": "Which goal stresses evidence and proof?",
   "qAr": "أنهي هدف بيؤكد على الأدلة والبراهين؟",
   "opts": [
    "pricing",
    "participation for all",
    "accuracy and objectivity",
    "spreading the quality culture"
   ],
   "optAr": [
    "التسعير",
    "المشاركة للجميع",
    "الدقة والموضوعية",
    "نشر ثقافة الجودة"
   ],
   "a": 2,
   "ex": "Accuracy and objectivity is the evidence goal.",
   "exAr": "الدقة والموضوعية هو هدف الأدلة."
  }
 ]
},
"quality-l6": {
 "titleAr": "مدخل إلى علم الجودة — المحاضرة 6",
 "detail": "Introduction to Quality, Lecture 6, the Standards Cup Final: the ten accreditation standards split six and four, standard 1 in detail with mission, vision and plans, priorities, the file's SWOT examples, standards 2 to 10, the documents pyramid and the evidence table",
 "blocks": [
  {
   "t": "lead",
   "en": "The Standards Cup Final: ten players and one referee. Six standards of institutional capacity, four of educational effectiveness, then the first standard in detail — mission, vision, the strategic plan and the executive plans with performance indicators — with priorities, SWOT examples, the six-level documents pyramid and the evidence table.",
   "ar": "نهائي كأس المعايير: عشرة لاعبين وحكم واحد. ستة معايير للقدرة المؤسسية وأربعة للفاعلية التعليمية، وبعدها المعيار الأول بالتفصيل — الرسالة والرؤية والخطة الاستراتيجية والخطط التنفيذية بمؤشرات أداء — مع الأولويات وأمثلة التحليل الرباعي وهرم الوثائق بستة مستويات وجدول الشواهد."
  },
  {
   "t": "h",
   "en": "The line-up: ten standards",
   "ar": "التشكيلة: عشرة معايير"
  },
  {
   "t": "defs",
   "items": [
    [
     "1 · Strategic planning",
     "1 · التخطيط الاستراتيجي",
     "Institutional capacity",
     "القدرة المؤسسية"
    ],
    [
     "2 · Leadership, governance and self-management",
     "2 · القيادة والحوكمة والإدارة الذاتية",
     "Institutional capacity",
     "القدرة المؤسسية"
    ],
    [
     "3 · The administrative apparatus",
     "3 · الجهاز الإداري",
     "Institutional capacity",
     "القدرة المؤسسية"
    ],
    [
     "4 · Financial, material and technological resources",
     "4 · الموارد المالية والمادية والبنية التكنولوجية",
     "Institutional capacity",
     "القدرة المؤسسية"
    ],
    [
     "5 · Community responsibility and sustainability",
     "5 · المسؤولية المجتمعية والاستدامة",
     "Institutional capacity",
     "القدرة المؤسسية"
    ],
    [
     "6 · Quality management and development",
     "6 · إدارة الجودة والتطوير",
     "Institutional capacity",
     "القدرة المؤسسية"
    ],
    [
     "7 · Faculty members and the supporting staff",
     "7 · أعضاء هيئة التدريس والهيئة المعاونة",
     "Educational effectiveness",
     "الفاعلية التعليمية"
    ],
    [
     "8 · Students and graduates",
     "8 · الطلاب والخريجون",
     "Educational effectiveness",
     "الفاعلية التعليمية"
    ],
    [
     "9 · Teaching and training",
     "9 · التعليم والتدريب",
     "Educational effectiveness",
     "الفاعلية التعليمية"
    ],
    [
     "10 · Scientific research and activities",
     "10 · البحث العلمي والأنشطة",
     "Educational effectiveness",
     "الفاعلية التعليمية"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Standard 1: mission, vision and plans",
   "ar": "المعيار 1: الرسالة والرؤية والخطط"
  },
  {
   "t": "defs",
   "items": [
    [
     "Mission and vision",
     "الرسالة والرؤية",
     "The institution has a clear, announced mission and vision, drawn up with the stakeholders, and the mission expresses its role in its field",
     "للمؤسسة رسالة ورؤية واضحتان ومعلنتان شارك في وضعهما الأطراف المعنية، والرسالة بتعبّر عن دورها في مجالها"
    ],
    [
     "The strategic plan",
     "الخطة الاستراتيجية",
     "A realistic, implementable plan with specific objectives, consistent with the state's strategy, approved by the board of directors",
     "خطة واقعية قابلة للتنفيذ بأهداف محددة، ومتسقة مع استراتيجية الدولة، ومعتمدة من مجلس الإدارة"
    ],
    [
     "The executive plans",
     "الخطط التنفيذية",
     "Detailed plans whose implementation is followed up against defined performance indicators, with continuous improvement",
     "خطط مفصلة بتُتابع بمؤشرات أداء محددة، مع تحسين مستمر"
    ],
    [
     "The seven indicators of the self-assessment sheet",
     "مؤشرات وثيقة التقييم الذاتي السبعة",
     "An approved announced mission and vision with stakeholder participation · a clear mission reflecting the educational role and community responsibility · a complete approved strategic plan · an internal and external environmental analysis by multiple means",
     "رسالة ورؤية معتمدتان بمشاركة الأطراف · رسالة واضحة تعكس الدور التعليمي والمسؤولية المجتمعية · خطة استراتيجية معتمدة ومكتملة · تحليل بيئي داخلي وخارجي بوسائل متعددة"
    ],
    [
     "Priorities",
     "الأولويات",
     "Prioritising is ordering the activities, which leads to allocating resources to selected programmes and activities, and it is tied to the financial and material resources",
     "تحديد الأولويات ترتيب للأنشطة، بيؤدي لتخصيص الموارد لبرامج مختارة، ومرتبط بالموارد المالية والمادية"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "The mission of the Egypt branch matches the mission of the institution abroad, because education changes people's lives",
     "رسالة الفرع في مصر تتطابق مع رسالة المؤسسة بالخارج، لأن التعليم بيغيّر حياة الشعوب"
    ],
    [
     "Strategic goals: high-quality educational and training services in a safe environment, marketing the competitive advantages, and a paperless institution through digital transformation within three years",
     "أهداف استراتيجية: خدمات تعليمية وتدريبية عالية الجودة في بيئة آمنة، وتسويق المميزات التنافسية، ومؤسسة خالية من الأوراق بالتحول الرقمي خلال ثلاث سنين"
    ],
    [
     "College example: leadership and governance provides resources and training for the board, an ethics charter and a staff discipline regulation",
     "مثال كلية: القيادة والحوكمة بتوفر الموارد والتدريب للمجلس، وميثاق أخلاقيات ولائحة انضباط"
    ]
   ]
  },
  {
   "t": "h",
   "en": "The file's SWOT examples",
   "ar": "أمثلة التحليل الرباعي من الملف"
  },
  {
   "t": "defs",
   "items": [
    [
     "Strengths",
     "نقاط القوة",
     "A first strategic plan for 2021 to 2023, electronic databases, mechanisms to grow self-resources, internal review and continuous evaluation, and a leadership training plan",
     "خطة استراتيجية أولى 2021 لـ2023، وقواعد بيانات إلكترونية، وآليات لتنمية الموارد الذاتية، ومراجعة داخلية وتقييم مستمر، وخطة لتدريب القيادات"
    ],
    [
     "Weaknesses",
     "نقاط الضعف",
     "The weak points recorded in the same analysis and treated in the improvement plan",
     "نقاط الضعف المسجلة في نفس التحليل والمعالجة في خطة التحسين"
    ],
    [
     "Opportunities",
     "الفرص",
     "The state treating education as a national strategic project, material support to improve services, and multiple sources of external contracts",
     "اهتمام الدولة بالتعليم مشروعاً قومياً، ودعم مادي لتحسين الخدمات، ومصادر متعددة للتعاقدات الخارجية"
    ],
    [
     "Threats",
     "التهديدات",
     "Crises or disasters such as epidemics, and some parties delaying the payment of dues",
     "أزمات أو كوارث زي الأوبئة، وتأخر بعض الجهات عن دفع المستحقات"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Standards 2 to 6: the defence",
   "ar": "المعايير 2 لـ6: الدفاع"
  },
  {
   "t": "defs",
   "items": [
    [
     "2 · Leadership and governance",
     "2 · القيادة والحوكمة",
     "An organisational structure and governing boards committed to transparency, credibility, integrity and accountability, to professional values, and to organisational, administrative and financial independence",
     "هيكل تنظيمي ومجالس حاكمة ملتزمة بالشفافية والمصداقية والنزاهة والمساءلة، وبالقيم المهنية، وباستقلالية تنظيمية وإدارية ومالية"
    ],
    [
     "3 · The administrative apparatus",
     "3 · الجهاز الإداري",
     "Appropriate to the size and nature of the institution, efficient, and supporting the mission, the objectives and staff development",
     "ملائم لحجم وطبيعة المؤسسة وكفء، ويدعم الرسالة والأهداف وتطوير العاملين"
    ],
    [
     "4 · Resources and technology",
     "4 · الموارد والبنية التكنولوجية",
     "Financial, material and technological resources suited to the activity and size, used efficiently and developed",
     "موارد مالية ومادية وبنية تكنولوجية ملائمة للنشاط والحجم، بكفاءة استخدام وتنمية"
    ],
    [
     "5 · Community responsibility",
     "5 · المسؤولية المجتمعية",
     "The institution sets its community's priorities, meets its needs, activates community participation in decision-making, and has policies for sustainable development",
     "بتحدد أولويات مجتمعها وتلبي احتياجاته وتفعّل المشاركة في صنع القرار، ولها سياسات للتنمية المستدامة"
    ],
    [
     "6 · Quality management",
     "6 · إدارة الجودة",
     "A supported quality management system, a comprehensive continuous self-evaluation, internal and external reviews, and results used for improvement",
     "نظام إدارة جودة مدعوم، وتقويم ذاتي شامل ومستمر، ومراجعات داخلية وخارجية، ونتائج بتُستخدم في التحسين"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Standards 7 to 10: the attack",
   "ar": "المعايير 7 لـ10: الهجوم"
  },
  {
   "t": "defs",
   "items": [
    [
     "7 · Faculty",
     "7 · هيئة التدريس",
     "Enough qualified faculty and supporting staff for the programmes, with attention to hierarchy, capacity development and performance evaluation",
     "عدد كافٍ ومؤهل من هيئة التدريس والمعاونين بما يناسب البرامج، مع التدرج وتنمية القدرات وتقييم الأداء"
    ],
    [
     "8 · Students and graduates",
     "8 · الطلاب والخريجون",
     "Fair announced admission rules reviewed periodically, support and student activities, participation in decision-making, and continued contact with graduates",
     "قواعد قبول عادلة ومعلنة تُراجع دورياً، ودعم وأنشطة طلابية، ومشاركة في القرار، وتواصل مستمر مع الخريجين"
    ],
    [
     "9 · Teaching and training",
     "9 · التعليم والتدريب",
     "Varied programmes consistent with the mission and objectives, meeting community and job-market needs, with declared policies",
     "برامج متنوعة متفقة مع الرسالة والأهداف وتلبي احتياجات المجتمع وسوق العمل، بسياسات معلنة"
    ],
    [
     "10 · Research and activities",
     "10 · البحث والأنشطة",
     "An approved research plan serving national directions and community needs, with the resources provided, interdisciplinary cooperation encouraged, and research ethics and intellectual property respected",
     "خطة بحثية معتمدة تخدم التوجهات القومية واحتياجات المجتمع، بموارد متاحة وتعاون بين التخصصات، مع أخلاقيات البحث وحماية الملكية الفكرية"
    ]
   ]
  },
  {
   "t": "h",
   "en": "The documents pyramid and the evidence table",
   "ar": "هرم الوثائق وجدول الشواهد"
  },
  {
   "t": "steps",
   "items": [
    [
     "Level 1: vision, mission and values — strategic planning",
     "المستوى 1: الرؤية والرسالة والقيم — التخطيط الاستراتيجي"
    ],
    [
     "Level 2: the quality policy — management directions",
     "المستوى 2: سياسة الجودة — توجهات الإدارة"
    ],
    [
     "Level 3: the quality manual, describing the general policies",
     "المستوى 3: دليل الجودة اللي بيصف السياسات العامة"
    ],
    [
     "Level 4: quality procedures, describing the work",
     "المستوى 4: إجراءات الجودة اللي بتصف العمل"
    ],
    [
     "Level 5 and 6: records and evidence that prove the practice was applied",
     "المستوى 5 و6: السجلات والأدلة اللي بتثبت التطبيق"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "The evidence table",
     "جدول الشواهد",
     "Every practice has a code, a witness and a responsible party, and the judgement looks at the evidence",
     "لكل ممارسة رمز وشاهد وجهة مسؤولة، والحكم بيشوف الدليل"
    ],
    [
     "The three indicator grades",
     "درجات المؤشر",
     "Fully met, partially met, not met: like green, yellow and red",
     "مستوفى وجزئياً وغير مستوفى: زي أخضر وأصفر وأحمر"
    ],
    [
     "The file's three priorities",
     "أولويات الملف الثلاث",
     "Invest, develop, increase",
     "استثمر، طوّر، زِد"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Six standards of institutional capacity and four of educational effectiveness: the four are effectiveness, not capacity, and the strategic plan must be approved by the board with a known date.",
   "ar": "ستة معايير للقدرة المؤسسية وأربعة للفاعلية التعليمية: الأربعة للفاعلية مش للقدرة، والخطة الاستراتيجية لازم تكون معتمدة من المجلس بتاريخ معلوم."
  }
 ],
 "mistakes": [
  [
   "Saying institutional capacity has four standards",
   "It has six; the four are educational effectiveness.",
   "القدرة ستة، والأربعة هي الفاعلية التعليمية."
  ],
  [
   "Leaving the strategic plan unapproved",
   "It is approved by the board of directors on a known date.",
   "معتمدة من مجلس الإدارة بتاريخ معلوم."
  ],
  [
   "Treating prioritising as deleting activities",
   "It orders the activities so resources go to selected programmes.",
   "بترتب الأنشطة لتخصيص الموارد لبرامج مختارة."
  ],
  [
   "Giving the indicator two grades",
   "Three: fully met, partially met, not met.",
   "ثلاث: مستوفى وجزئياً وغير مستوفى."
  ],
  [
   "Starting the documents pyramid at the procedures",
   "Level 1 is the vision, mission and values.",
   "المستوى الأول هو الرؤية والرسالة والقيم."
  ],
  [
   "Reading records as policies",
   "Records are the evidence that the practice was applied.",
   "السجلات دليل على إن التطبيق حصل."
  ]
 ],
 "flash": [
  [
   "How many institutional-capacity standards?",
   "كام معيار للقدرة المؤسسية؟",
   "Six.",
   "ستة."
  ],
  [
   "Which standard holds the mission and the strategic plan?",
   "أنهي معيار فيه الرسالة والخطة الاستراتيجية؟",
   "Strategic planning, the first.",
   "التخطيط الاستراتيجي، الأول."
  ],
  [
   "Who approves the strategic plan?",
   "مين بيعتمد الخطة الاستراتيجية؟",
   "The institution's board of directors.",
   "مجلس إدارة المؤسسة."
  ],
  [
   "What are the three indicator grades?",
   "إيه درجات المؤشر التلاتة؟",
   "Fully met, partially met, not met.",
   "مستوفى وجزئياً وغير مستوفى."
  ],
  [
   "What is prioritising?",
   "إيه تحديد الأولويات؟",
   "Ordering activities to allocate resources to selected programmes.",
   "ترتيب الأنشطة لتخصيص الموارد لبرامج مختارة."
  ],
  [
   "What is level 1 of the documents pyramid?",
   "إيه المستوى الأول في هرم الوثائق؟",
   "Vision, mission and values.",
   "الرؤية والرسالة والقيم."
  ]
 ],
 "quiz": [
  {
   "q": "Institutional capacity has",
   "qAr": "القدرة المؤسسية فيها",
   "opts": [
    "three standards",
    "six standards",
    "ten standards",
    "four standards"
   ],
   "optAr": [
    "ثلاثة معايير",
    "ستة معايير",
    "عشرة معايير",
    "أربعة معايير"
   ],
   "a": 1,
   "ex": "Six capacity and four effectiveness.",
   "exAr": "ستة للقدرة وأربعة للفاعلية."
  },
  {
   "q": "Which standard includes the mission, vision and strategic plan?",
   "qAr": "أنهي معيار فيه الرسالة والرؤية والخطة؟",
   "opts": [
    "the administrative apparatus",
    "strategic planning",
    "scientific research",
    "teaching"
   ],
   "optAr": [
    "الجهاز الإداري",
    "التخطيط الاستراتيجي",
    "البحث العلمي",
    "التعليم"
   ],
   "a": 1,
   "ex": "Planning comes first.",
   "exAr": "التخطيط هو الأول."
  },
  {
   "q": "The strategic plan is approved by",
   "qAr": "الخطة الاستراتيجية بيعتمدها",
   "opts": [
    "the exam committee",
    "the board of directors",
    "the students",
    "the graduates"
   ],
   "optAr": [
    "لجنة الامتحانات",
    "مجلس الإدارة",
    "الطلاب",
    "الخريجون"
   ],
   "a": 1,
   "ex": "Board approval with a known date.",
   "exAr": "اعتماد المجلس بتاريخ معلوم."
  },
  {
   "q": "The indicator grades are",
   "qAr": "درجات المؤشر",
   "opts": [
    "two",
    "five",
    "none",
    "three"
   ],
   "optAr": [
    "اثنتان",
    "خمس",
    "مفيش",
    "ثلاث"
   ],
   "a": 3,
   "ex": "Fully met, partially, not met.",
   "exAr": "مستوفى وجزئياً وغير مستوفى."
  },
  {
   "q": "Prioritising means",
   "qAr": "تحديد الأولويات يعني",
   "opts": [
    "changing the mission",
    "raising fees",
    "deleting activities",
    "ordering activities to allocate resources"
   ],
   "optAr": [
    "تغيير الرسالة",
    "زيادة الرسوم",
    "حذف الأنشطة",
    "ترتيب الأنشطة لتخصيص الموارد"
   ],
   "a": 3,
   "ex": "Order, then allocate.",
   "exAr": "ترتيب ثم تخصيص."
  },
  {
   "q": "Which belongs to educational effectiveness?",
   "qAr": "أنهي واحد من الفاعلية التعليمية؟",
   "opts": [
    "financial resources",
    "strategic planning",
    "the administrative apparatus",
    "students and graduates"
   ],
   "optAr": [
    "الموارد المالية",
    "التخطيط الاستراتيجي",
    "الجهاز الإداري",
    "الطلاب والخريجون"
   ],
   "a": 3,
   "ex": "Students and graduates is standard 8.",
   "exAr": "الطلاب والخريجون هو المعيار الثامن."
  }
 ]
},
"quality-l7": {
 "titleAr": "مدخل إلى علم الجودة — المحاضرة 7",
 "detail": "Introduction to Quality, Lecture 7, Strategic Planning Quest: the describe-measure-manage chain, ideas against innovation, what a plan is, planning as a system of inputs, processes and outputs, the five questions, why we plan with the internal and external variables, and strategic against operational planning",
 "blocks": [
  {
   "t": "lead",
   "en": "Strategic Planning Quest: six stages and a final boss. The chain from describing to improving, ideas against innovation, change as a necessity, what a plan is, planning as a system of inputs, processes and outputs, the five planning questions, why we plan and what forces us to, then strategic against operational planning.",
   "ar": "مغامرة الخطة: ست مراحل وزعيم أخير. سلسلة الوصف والقياس والتحسين، والأفكار مقابل الابتكار، والتغيير كضرورة، وإيه هي الخطة، والتخطيط كنظام من مدخلات وعمليات ومخرجات، وأسئلة التخطيط الخمسة، وليه بنخطط وإيه اللي بيفرض علينا، وبعدها الاستراتيجي مقابل التشغيلي."
  },
  {
   "t": "h",
   "en": "Stage 1: the chain",
   "ar": "المرحلة 1: السلسلة"
  },
  {
   "t": "steps",
   "items": [
    [
     "What you cannot describe, you cannot measure",
     "ما لا تستطيع وصفه، لا تستطيع قياسه"
    ],
    [
     "What you cannot measure, you cannot manage",
     "وما لا تستطيع قياسه، لا تستطيع إدارته"
    ],
    [
     "What you cannot manage, you cannot improve",
     "وما لا تستطيع إدارته، لا تستطيع تحسينه"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Ideas and innovation",
     "الأفكار والابتكار",
     "Creative ideas come from individuals, but innovation usually comes through institutions and organisations",
     "الأفكار الإبداعية بتصدر من الأفراد، لكن الابتكار غالباً بييجي من خلال المؤسسات والمنظمات"
    ],
    [
     "Change is a must",
     "التغيير ضرورة",
     "Change is inevitable: whoever does not advance falls behind, and management needs a clear vision to reach the goals",
     "التغيير حتمي: من لم يتقدم يتقادم، والإدارة محتاجة رؤية واضحة تحقق بها الأهداف"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Stage 2: what a plan is",
   "ar": "المرحلة 2: إيه هي الخطة"
  },
  {
   "t": "defs",
   "items": [
    [
     "The plan",
     "الخطة",
     "The main output of planning activity: a statement of the objectives to be achieved, with the mechanisms, alternatives, resources, priorities and timings",
     "المخرج الرئيسي للنشاط التخطيطي: بيان بالأهداف المطلوب تحقيقها وآليات تحقيقها، مع البدائل والموارد والأولويات والتوقيتات"
    ],
    [
     "Planning as a system",
     "التخطيط كنظام",
     "Inputs, then processes, then outputs: like a game where you enter the commands, the game runs, and the score comes out",
     "مدخلات ثم عمليات ثم مخرجات: زي لعبة بتدخل الأوامر، اللعبة تشتغل، والنتيجة تطلع"
    ],
    [
     "The inputs",
     "المدخلات",
     "Objectives, policies, data, human resources, material capabilities, the organisation's values, and expectations",
     "أهداف وسياسات وبيانات وموارد بشرية وإمكانيات مادية وقيم المنظمة وتوقعات"
    ],
    [
     "The processes",
     "العمليات",
     "Diagnose the current state, analyse the data, analyse the objectives, think of alternatives, evaluate them, choose the best, allocate resources, programme the activities, then feed back",
     "تشخيص الوضع الحالي، وتحليل البيانات، وتحليل الأهداف، والتفكير في البدائل، وتقييمها، واختيار الأمثل، وتخصيص الموارد، وبرمجة الأنشطة، وتغذية مرتدة"
    ],
    [
     "The outputs",
     "المخرجات",
     "Work plans, standard criteria for implementation, indicators for follow-up and control, and planning information",
     "خطط عمل، ومعايير قياسية للتنفيذ، ومؤشرات للمتابعة والرقابة، ومعلومات تخطيطية"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Nobody plans to fail, but there are those who fail to plan. That difference is the whole lecture.",
   "ar": "لا أحد يخطط للفشل، ولكن هناك من يفشل في التخطيط. الفرق ده هو المحاضرة كلها."
  },
  {
   "t": "h",
   "en": "Stage 3: the concept of planning",
   "ar": "المرحلة 3: مفهوم التخطيط"
  },
  {
   "t": "defs",
   "items": [
    [
     "Planning",
     "التخطيط",
     "Defining the work to be done in the future, in the right way and at the right time, to achieve certain accomplishments or objectives",
     "تحديد الأعمال اللي هتتنفذ في المستقبل، بالكيفية والوقت المناسبين، لتحقيق إنجازات أو أهداف معينة"
    ],
    [
     "A smart process",
     "عملية ذكية",
     "Thinking before acting, and working within the facts instead of guessing",
     "التفكير قبل العمل، والعمل ضمن الحقائق بدل التخمين"
    ],
    [
     "Decision-making",
     "اتخاذ قرارات",
     "Planning is a decision process that sets the future direction: where are we now, where do we want to reach, and how do we get there",
     "التخطيط عملية اتخاذ قرارات لتحديد اتجاه المستقبل: أين نحن الآن، وأين نريد الوصول، وكيف نصل"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "What? · لماذا نخطط: ماذا نعمل",
     "ماذا؟"
    ],
    [
     "Why? · لماذا نخطط",
     "لماذا؟"
    ],
    [
     "How? · كيف نعمل",
     "كيف؟"
    ],
    [
     "Who? · من ينفذ",
     "من؟"
    ],
    [
     "When? · متى ننفذ",
     "متى؟"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Stage 4: why we plan",
   "ar": "المرحلة 4: ليه بنخطط"
  },
  {
   "t": "defs",
   "items": [
    [
     "The reason",
     "السبب",
     "Planning is tied to the future, and the future is not clear because of the many variables",
     "التخطيط متعلق بالمستقبل، والمستقبل غير واضح بسبب كثرة المتغيرات"
    ],
    [
     "Internal variables",
     "المتغيرات الداخلية",
     "Wider business, the need to manage processes effectively, the need for monitoring and measuring, new products or services, growing staff numbers, and a nature of work that keeps changing",
     "اتساع الأعمال، والحاجة لإدارة العمليات بفعالية، والحاجة للمراقبة والقياس، ومنتجات جديدة، وزيادة الموظفين، وطبيعة عمل متغيرة"
    ],
    [
     "External variables",
     "المتغيرات الخارجية",
     "Technological change, changes in government policies and legislation, changes in competition, changes in human, financial and natural resources, and economic changes such as prices and unemployment",
     "التغير التكنولوجي، وتغير السياسات والقوانين، وتغير المنافسة، وتغير الموارد البشرية والمالية والطبيعية، وتغيرات اقتصادية زي الأسعار والبطالة"
    ],
    [
     "Institutional innovation",
     "الابتكار المؤسسي",
     "A complete system of policies, strategies, processes and tools that lets managers and staff cooperate: the team's secret weapon, not a single move",
     "منظومة متكاملة من السياسات والاستراتيجيات والعمليات والأدوات بتسمح للمديرين والعاملين بالتعاون: سلاح الفريق السري مش حركة واحدة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "The final boss: strategic planning",
   "ar": "الزعيم الأخير: التخطيط الاستراتيجي"
  },
  {
   "t": "defs",
   "items": [
    [
     "Mission and vision",
     "الرسالة والرؤية",
     "The institution has a clear announced mission and vision, drawn up with the stakeholders, expressing its educational, research and community role",
     "للمؤسسة رسالة ورؤية واضحتان ومعلنتان بمشاركة الأطراف، بتعبّران عن دورها التعليمي والبحثي والمجتمعي"
    ],
    [
     "The strategic plan",
     "الخطة الاستراتيجية",
     "Consistent with the sustainable development goals, and it is the bridge over the gap between the starting point and the ending point",
     "متوافقة مع أهداف التنمية المستدامة، وهي الجسر فوق الفجوة بين نقطة البداية ونقطة النهاية"
    ],
    [
     "The gap",
     "الفجوة",
     "The distance between the current state with its history and the state we want to be in",
     "المسافة بين الوضع الحالي بتاريخه والوضع اللي عايزين نكون فيه"
    ],
    [
     "Strategic planning",
     "التخطيط الاستراتيجي",
     "A long-range plan: five years or more",
     "خطة بعيدة المدى: خمس سنوات أو أكتر"
    ],
    [
     "Operational planning",
     "التخطيط التشغيلي",
     "A short-range plan: one year",
     "خطة قصيرة المدى: سنة واحدة"
    ],
    [
     "The levels",
     "المستويات",
     "The ministry or university strategy, then the college strategy, then the scientific departments' plans, then the administrative units' plans",
     "استراتيجية الوزارة أو الجامعة، ثم استراتيجية الكلية، ثم خطط الأقسام العلمية، ثم خطط الوحدات الإدارية"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Taking the plan to be the objectives only",
   "A plan is objectives, mechanisms, alternatives, resources, priorities and timings.",
   "الخطة أهداف وآليات وبدائل وموارد وأولويات وتوقيتات."
  ],
  [
   "Making planning a two-stage system",
   "It is inputs, processes and outputs.",
   "مدخلات وعمليات ومخرجات."
  ],
  [
   "Planning on guesswork",
   "Planning works within the facts.",
   "التخطيط بيمشي بالحقائق مش بالتخمين."
  ],
  [
   "Mixing individual ideas with innovation",
   "Ideas come from individuals; innovation usually comes through institutions.",
   "الأفكار من الأفراد والابتكار من المؤسسات."
  ],
  [
   "Giving strategic planning one year",
   "Strategic is five years or more; operational is one year.",
   "الاستراتيجي خمس سنوات أو أكتر، والتشغيلي سنة."
  ],
  [
   "Counting staff growth as an external variable",
   "Growing staff is internal; technology and legislation are external.",
   "زيادة الموظفين داخلية، والتكنولوجيا والتشريعات خارجية."
  ]
 ],
 "flash": [
  [
   "What is the main output of planning?",
   "إيه المخرج الرئيسي للتخطيط؟",
   "The plan.",
   "الخطة."
  ],
  [
   "What are the three parts of the planning system?",
   "إيه أجزاء النظام التخطيطي؟",
   "Inputs, processes, outputs.",
   "مدخلات وعمليات ومخرجات."
  ],
  [
   "What are the five planning questions?",
   "إيه أسئلة التخطيط الخمسة؟",
   "What, why, how, who, when.",
   "ماذا ولماذا وكيف ومن ومتى."
  ],
  [
   "Where do creative ideas come from?",
   "الأفكار الإبداعية بتيجي منين؟",
   "From individuals; innovation comes through institutions.",
   "من الأفراد، والابتكار من المؤسسات."
  ],
  [
   "How long is strategic planning?",
   "مدة التخطيط الاستراتيجي؟",
   "Five years or more.",
   "خمس سنوات أو أكتر."
  ],
  [
   "What is the gap?",
   "إيه الفجوة؟",
   "The distance between the start point and the end point, and the plan is the bridge.",
   "المسافة بين البداية والنهاية، والخطة هي الجسر."
  ]
 ],
 "quiz": [
  {
   "q": "The main output of planning activity is",
   "qAr": "المخرج الرئيسي للنشاط التخطيطي هو",
   "opts": [
    "the report",
    "the plan",
    "the budget",
    "the regulation"
   ],
   "optAr": [
    "التقرير",
    "الخطة",
    "الميزانية",
    "اللائحة"
   ],
   "a": 1,
   "ex": "The plan carries the objectives, mechanisms and timings.",
   "exAr": "الخطة فيها الأهداف والآليات والتوقيتات."
  },
  {
   "q": "Planning as a system is made of",
   "qAr": "التخطيط كنظام بيتكوّن من",
   "opts": [
    "processes only",
    "outputs only",
    "inputs only",
    "inputs, processes, outputs"
   ],
   "optAr": [
    "عمليات فقط",
    "مخرجات فقط",
    "مدخلات فقط",
    "مدخلات وعمليات ومخرجات"
   ],
   "a": 3,
   "ex": "Three boxes, like a game.",
   "exAr": "ثلاث خانات زي اللعبة."
  },
  {
   "q": "Which is an output of the planning system?",
   "qAr": "أنهي واحد من مخرجات النظام؟",
   "opts": [
    "the organisation's values",
    "work plans",
    "data analysis",
    "resource allocation"
   ],
   "optAr": [
    "قيم المنظمة",
    "خطط العمل",
    "تحليل البيانات",
    "تخصيص الموارد"
   ],
   "a": 1,
   "ex": "The outputs are plans, criteria, indicators and information.",
   "exAr": "المخرجات خطط ومعايير ومؤشرات ومعلومات."
  },
  {
   "q": "Which is an input of the planning system?",
   "qAr": "أنهي واحد من المدخلات؟",
   "opts": [
    "work plans",
    "feedback",
    "follow-up indicators",
    "objectives, policies and data"
   ],
   "optAr": [
    "خطط العمل",
    "التغذية المرتدة",
    "مؤشرات المتابعة",
    "الأهداف والسياسات والبيانات"
   ],
   "a": 3,
   "ex": "Inputs come before the processes.",
   "exAr": "المدخلات بتيجي قبل العمليات."
  },
  {
   "q": "Strategic planning lasts",
   "qAr": "التخطيط الاستراتيجي مدته",
   "opts": [
    "one month",
    "one week",
    "five years or more",
    "one year"
   ],
   "optAr": [
    "شهر",
    "أسبوع",
    "خمس سنوات أو أكتر",
    "سنة واحدة"
   ],
   "a": 2,
   "ex": "Operational planning is the one-year plan.",
   "exAr": "التشغيلي هو خطة السنة."
  },
  {
   "q": "Which is an external variable that forces planning?",
   "qAr": "أنهي واحد متغير خارجي؟",
   "opts": [
    "technological change",
    "a new service the institution adds",
    "the institution's finances",
    "growing staff numbers"
   ],
   "optAr": [
    "التغير التكنولوجي",
    "خدمة جديدة تضيفها المؤسسة",
    "مالية المؤسسة",
    "زيادة أعداد الموظفين"
   ],
   "a": 0,
   "ex": "Technology and legislation come from outside.",
   "exAr": "التكنولوجيا والتشريعات بتيجي من برّه."
  }
 ]
},
"quality-l8": {
 "titleAr": "مدخل إلى علم الجودة — المحاضرة 8",
 "detail": "Introduction to Quality, Lecture 8, the Case File: planning levels and the ten-step cycle, the business model and the indicator chain, the four boxes of SWOT, the eight internal elements, PEST and the specific forces, then building the plan with the gap analysis and the two axes",
 "blocks": [
  {
   "t": "lead",
   "en": "The Case File: today's case is the university's plan, and four evidence files close it. Planning levels and the ten-step strategic cycle, the business model and the critical success indicators, SWOT with its four boxes, the eight elements of the internal environment, the general and specific forces outside, then building the plan with the gap analysis and the two axes of the standards.",
   "ar": "ملف القضية: قضية اليوم خطة الجامعة، وأربع ملفات أدلة بتقفلها. مستويات التخطيط ودورة الإدارة الاستراتيجية بعشر خطوات، والنموذج الاستراتيجي ومؤشرات النجاح الحاسمة، والتحليل الرباعي بخاناته الأربع، وعناصر البيئة الداخلية التمانية، والقوى العامة والنوعية في الخارج، وبعدها بناء الخطة بتحليل الفجوة ومحوري المعايير."
  },
  {
   "t": "h",
   "en": "File 1: the map and the cycle",
   "ar": "الملف 1: الخريطة والدورة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Strategic planning",
     "التخطيط الاستراتيجي",
     "A long-range plan: five years or more",
     "خطة بعيدة المدى: خمس سنوات أو أكتر"
    ],
    [
     "Operational planning",
     "التخطيط التشغيلي",
     "A short-range plan: one year",
     "خطة قصيرة المدى: سنة واحدة"
    ],
    [
     "The levels",
     "المستويات",
     "The ministry or university strategy, then the college strategy, then the scientific departments, then the administrative units",
     "استراتيجية الوزارة أو الجامعة، ثم الكلية، ثم الأقسام العلمية، ثم الوحدات الإدارية"
    ],
    [
     "The cycle",
     "الدورة",
     "Ten steps in order: planning for planning, monitoring the environment, reviewing the values, the mission, the vision, the business model, the critical success indicators, the strategic objectives, the strategic plan, then implementation and evaluation",
     "عشر خطوات بالترتيب: التخطيط للتخطيط، ومراقبة البيئة، واستعراض القيم، والرسالة، والرؤية، ونموذج العمل، ومؤشرات النجاح الحاسمة، والأهداف الاستراتيجية، والخطة، ثم التنفيذ والتقويم"
    ],
    [
     "The business model",
     "النموذج الاستراتيجي",
     "From the vision down to a SWOT study for each field: vision, fields of work, strategic business units, critical success indicators, then SWOT per field",
     "من الرؤية لحد دراسة SWOT لكل مجال: الرؤية، ومجالات العمل، ووحدات العمل الاستراتيجية، ومؤشرات النجاح الحاسمة، ثم SWOT لكل مجال"
    ],
    [
     "The indicator chain",
     "سلسلة المؤشرات",
     "Vision and mission, strategic plans, annual plans, objectives, then indicators · with four scorecard sides: financial, customers, internal processes, learning and growth",
     "الرؤية والرسالة، والخطط الاستراتيجية، والخطط السنوية، والأهداف، ثم المؤشرات · بأربعة أوجه: المالية والعملاء والعمليات الداخلية والتعلم والنمو"
    ]
   ]
  },
  {
   "t": "h",
   "en": "File 2: the four boxes of SWOT",
   "ar": "الملف 2: خانات التحليل الرباعي"
  },
  {
   "t": "defs",
   "items": [
    [
     "Diagnosis",
     "التشخيص",
     "Studying and analysing the internal and external environmental variables and the factors that affect the institution's performance or its competitiveness",
     "دراسة وتحليل المتغيرات البيئية الداخلية والخارجية والعوامل اللي بتأثر على أداء المؤسسة أو قدرتها التنافسية"
    ],
    [
     "Strengths",
     "نقاط القوة",
     "Permanent internal capabilities that help exploit the available opportunities and resist the threats: what are we good at, what are our resources, why do we exist, how do competitors see us",
     "إمكانيات داخلية دائمة تساعد على استغلال الفرص ومقاومة التهديدات: في إيه بنجيده، وإيه مصادرنا، وليه إحنا موجودين، والمنافسون بيشوفونا إزاي"
    ],
    [
     "Weaknesses",
     "نقاط الضعف",
     "Any internal conditions that hinder or reduce the institution's ability to exploit opportunities: where are the shortfalls",
     "أي ظروف داخلية بتعيق أو بتقلل قدرة المؤسسة على استغلال الفرص: فين مواطن القصور"
    ],
    [
     "Opportunities",
     "الفرص",
     "External conditions or trends with a positive effect: what outside changes will help us improve the college's reality",
     "ظروف أو اتجاهات خارجية تأثيرها إيجابي: إيه التغيرات الخارجية اللي هتساعدنا نحسن واقع الكلية"
    ],
    [
     "Threats",
     "التهديدات",
     "External conditions or trends with a negative effect: what future factors and changes affect the college",
     "ظروف أو اتجاهات خارجية تأثيرها سلبي: إيه العوامل والتغيرات المستقبلية اللي بتأثر على الكلية"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Weakness is inside and threat is outside; opportunities are external conditions the institution catches, not something it manufactures.",
   "ar": "الضعف جوّه والتهديد برّه، والفرص ظروف خارجية المؤسسة بتلتقطها مش بتصنعها."
  },
  {
   "t": "h",
   "en": "File 3: the eight internal elements",
   "ar": "الملف 3: عناصر البيئة الداخلية التمانية"
  },
  {
   "t": "steps",
   "items": [
    [
     "The organisational structure: how management distributes work, responsibilities and authority, defines relations and sets coordination and communication tools",
     "الهيكل التنظيمي: إزاي الإدارة بتوزع الأعمال والمسؤوليات والسلطات وتحدد العلاقات وأدوات التنسيق والاتصال"
    ],
    [
     "Human resources: the workforce structure, selection and appointment, training and development",
     "الموارد البشرية: هيكل القوى العاملة، ونظم الاختيار والتعيين، والتدريب والتطوير"
    ],
    [
     "Philosophy and management style: the binding direction, where top management sets a strategic vision binding on everyone, or the adaptive one that reacts to problems",
     "الفلسفة والأسلوب الإداري: الاتجاه الملزم بوضع الإدارة العليا رؤية ملزمة للجميع، أو التكيفي اللي بيتفاعل مع المشكلات"
    ],
    [
     "Administrative and information systems: rules and regulations, documentation and data retrieval, and communication and reporting systems",
     "النظم الإدارية والمعلوماتية: اللوائح والنماذج، والتوثيق واسترجاع البيانات، ونظم الاتصالات والتقارير"
    ],
    [
     "Service delivery tools and methods: buildings and laboratories, and the teaching, learning and training methods with academic standards and programmes",
     "أدوات وأساليب تقديم الخدمة: المباني والمعامل، وأساليب التعليم والتعلم والتدريب بمعايير وبرامج"
    ],
    [
     "Financial resources: adequacy for the size of activity, good use of resources, and the appropriate cost",
     "الموارد المالية: كفاية الموارد لحجم النشاط، وحسن استغلالها، والتكلفة المناسبة"
    ],
    [
     "Shared values: what is acceptable and what is rejected, and what is ethical and what is not",
     "القيم المشتركة: إيه المقبول وإيه المرفوض، وإيه أخلاقي وإيه غير أخلاقي"
    ],
    [
     "Internal quality systems: is there an integrated quality system, continuous self-evaluation, indicators, and comparison of results across periods",
     "نظم الجودة الداخلية: هل فيه نظام متكامل، وتقويم ذاتي مستمر، ومؤشرات، ومقارنة نتائج عبر فترات"
    ]
   ]
  },
  {
   "t": "h",
   "en": "File 3 continued: the outside",
   "ar": "الملف 3 تكملة: الخارج"
  },
  {
   "t": "defs",
   "items": [
    [
     "The external environment",
     "البيئة الخارجية",
     "The forces and conditions around the institution: general forces affecting every institution, and specific forces for its field",
     "القوى والظروف المحيطة بالمؤسسة: قوى عامة بتأثر على كل المؤسسات، وقوى نوعية لمجال عملها"
    ],
    [
     "The general forces",
     "القوى العامة",
     "Four, known as PEST: political and legal, economic, social, and technological",
     "أربعة معروفة بـPEST: سياسية وقانونية، واقتصادية، واجتماعية، وتكنولوجية"
    ],
    [
     "The specific forces",
     "القوى النوعية",
     "Parents, the university education system, partners, unions and alliances, national and international accreditation bodies, and the community",
     "أولياء الأمور، ونظام التعليم الجامعي، والشركاء، والنقابات والتحالفات، وهيئات الاعتماد، والمجتمع"
    ],
    [
     "The purpose",
     "الغرض",
     "Knowing the available opportunities to exploit them and anticipating the threats",
     "معرفة الفرص المتاحة لاستغلالها واستباق التهديدات"
    ]
   ]
  },
  {
   "t": "h",
   "en": "File 4: building the plan",
   "ar": "الملف 4: بناء الخطة"
  },
  {
   "t": "steps",
   "items": [
    [
     "Form a team to prepare the plan",
     "تشكيل فريق لإعداد الخطة"
    ],
    [
     "Analyse the internal and external environment",
     "تحليل البيئة الداخلية والخارجية"
    ],
    [
     "Set a clear future vision, then translate it into a mission",
     "وضع رؤية واضحة ومستقبلية، ثم ترجمتها لرسالة"
    ],
    [
     "Define the institutional objectives and the strategic objectives",
     "تحديد الأهداف المؤسسية والأهداف الاستراتيجية"
    ],
    [
     "Then the gap analysis and the future plan for continuous development",
     "وبعدها تحليل الفجوة والخطة المستقبلية للتطوير المستمر"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "The plan's elements",
     "عناصر الخطة",
     "An introduction to the institution, the internal analysis, the external analysis, its distinguishing features, the relative weight of the environmental factors, the gap analysis, and the strategic objectives",
     "مقدمة عن المؤسسة، وتحليل داخلي، وتحليل خارجي، والسمات المميزة، والوزن النسبي لعوامل البيئة، وتحليل الفجوة، والأهداف الاستراتيجية"
    ],
    [
     "Gap analysis",
     "تحليل الفجوة",
     "Identifying the differences between the current state and the target state, the negative effects of each gap, the activities needed to cross it, and the solutions and mechanisms",
     "تحديد الفروق بين الوضع الحالي والمستهدف، والآثار السلبية لكل فجوة، والأنشطة اللازمة لتجاوزها، والحلول والآليات"
    ],
    [
     "The design system",
     "منظومة التصميم",
     "SWOT of the environment, then vision, mission, objectives and values, then the gap analysis, then the future plan for continuous development",
     "SWOT للبيئة، ثم الرؤية والرسالة والأهداف والقيم، ثم تحليل الفجوة، ثم الخطة المستقبلية للتطوير"
    ],
    [
     "The two axes",
     "المحوران",
     "Institutional capacity with six standards, and educational effectiveness with four",
     "القدرة المؤسسية بستة معايير، والفاعلية التعليمية بأربعة"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Calling a weakness a threat",
   "Weakness is internal and threat is external.",
   "الضعف داخلي والتهديد خارجي."
  ],
  [
   "Saying the institution creates opportunities",
   "Opportunities are external conditions the institution catches.",
   "الفرص ظروف خارجية المؤسسة بتلتقطها."
  ],
  [
   "Taking SWOT for the four general forces",
   "The general forces are PEST: political, economic, social, technological.",
   "القوى العامة هي PEST مش SWOT."
  ],
  [
   "Counting the internal elements wrong",
   "There are eight, and the first is the organisational structure.",
   "تمانينة، وأولهم الهيكل التنظيمي."
  ],
  [
   "Mixing the two planning durations",
   "Strategic is five years or more; operational is one year.",
   "الاستراتيجي خمس سنوات أو أكتر والتشغيلي سنة."
  ],
  [
   "Reading gap analysis as a competitor comparison",
   "It compares the current state with the target state.",
   "بيتقارن الوضع الحالي بالمستهدف."
  ]
 ],
 "flash": [
  [
   "How long is strategic planning?",
   "مدة التخطيط الاستراتيجي؟",
   "Five years or more, against one year for operational.",
   "خمس سنوات أو أكتر، مقابل سنة للتشغيلي."
  ],
  [
   "What is PEST?",
   "إيه هي PEST؟",
   "The four general forces: political, economic, social, technological.",
   "القوى العامة الأربع: سياسية واقتصادية واجتماعية وتكنولوجية."
  ],
  [
   "How many internal environment elements?",
   "كام عنصر للبيئة الداخلية؟",
   "Eight, starting with the organisational structure.",
   "تمانينة، وأولهم الهيكل التنظيمي."
  ],
  [
   "What are the critical success indicators abbreviated to?",
   "مؤشرات النجاح الحاسمة اختصارها إيه؟",
   "CSI.",
   "CSI."
  ],
  [
   "What does gap analysis compare?",
   "تحليل الفجوة بيقارن إيه؟",
   "The current state with the target state.",
   "الوضع الحالي بالوضع المستهدف."
  ],
  [
   "What are the two axes of the standards?",
   "إيه محوري المعايير؟",
   "Institutional capacity with six, educational effectiveness with four.",
   "القدرة المؤسسية بستة، والفاعلية التعليمية بأربعة."
  ]
 ],
 "quiz": [
  {
   "q": "Strategic planning lasts",
   "qAr": "التخطيط الاستراتيجي مدته",
   "opts": [
    "three months",
    "five years or more",
    "ten years",
    "one year"
   ],
   "optAr": [
    "ثلاثة أشهر",
    "خمس سنوات أو أكتر",
    "عشر سنوات",
    "سنة"
   ],
   "a": 1,
   "ex": "Operational is the one-year plan.",
   "exAr": "التشغيلي خطة سنة."
  },
  {
   "q": "Which belongs to the internal environment?",
   "qAr": "أنهي واحد من البيئة الداخلية؟",
   "opts": [
    "threats",
    "opportunities",
    "weaknesses",
    "political forces"
   ],
   "optAr": [
    "التهديدات",
    "الفرص",
    "نقاط الضعف",
    "القوى السياسية"
   ],
   "a": 2,
   "ex": "Weakness is inside, the rest are outside.",
   "exAr": "الضعف جوّه، والباقي برّه."
  },
  {
   "q": "The general forces are known as",
   "qAr": "القوى العامة تُعرف باسم",
   "opts": [
    "SWOT",
    "PEST",
    "CSI",
    "LOB"
   ],
   "optAr": [
    "SWOT",
    "PEST",
    "CSI",
    "LOB"
   ],
   "a": 1,
   "ex": "Political, economic, social, technological.",
   "exAr": "سياسية واقتصادية واجتماعية وتكنولوجية."
  },
  {
   "q": "The number of internal environment elements is",
   "qAr": "عدد عناصر البيئة الداخلية",
   "opts": [
    "seven",
    "six",
    "eight",
    "ten"
   ],
   "optAr": [
    "سبعة",
    "ستة",
    "ثمانية",
    "عشرة"
   ],
   "a": 2,
   "ex": "Structure first, then resources, philosophy and the rest.",
   "exAr": "الهيكل الأول، وبعده الموارد والفلسفة والباقي."
  },
  {
   "q": "The first internal element analysed is",
   "qAr": "أول عنصر بيتحلل في البيئة الداخلية",
   "opts": [
    "the organisational structure",
    "quality systems",
    "financial resources",
    "shared values"
   ],
   "optAr": [
    "الهيكل التنظيمي",
    "نظم الجودة",
    "الموارد المالية",
    "القيم المشتركة"
   ],
   "a": 0,
   "ex": "Structure comes first.",
   "exAr": "الهيكل بييجي الأول."
  },
  {
   "q": "Gap analysis compares",
   "qAr": "تحليل الفجوة بيقارن",
   "opts": [
    "the inside with the outside",
    "the institution with its competitor",
    "the current state with the target state",
    "the past with the present"
   ],
   "optAr": [
    "الداخل بالخارج",
    "المؤسسة بالمنافس",
    "الوضع الحالي بالمستهدف",
    "الماضي بالحاضر"
   ],
   "a": 2,
   "ex": "The target state is the destination.",
   "exAr": "الوضع المستهدف هو الوجهة."
  }
 ]
},
"rights-l1": {
 "titleAr": "حقوق الإنسان — المحاضرة 1",
 "detail": "Human Rights, Lecture 1, the Dignity Passport: the concept of human rights and its three words, the four characteristics, the timeline from the Cyrus cylinder to the United Nations, and the two generations of rights",
 "blocks": [
  {
   "t": "lead",
   "en": "The Dignity Passport: four stops, one stamp each. What human rights are and the three words that carry the concept, the four characteristics, the long road from Cyrus to the United Nations, and the two generations of rights with what each asks of the state.",
   "ar": "جواز سفر الكرامة: أربع محطات وختم في كل واحدة. يعني إيه حقوق إنسان والكلمات التلاتة اللي بتحمل المفهوم، والخصائص الأربع، والطريق الطويل من قورش لحد الأمم المتحدة، والجيلين بطلبات كل جيل من الدولة."
  },
  {
   "t": "h",
   "en": "Stop 1: the concept",
   "ar": "المحطة 1: المفهوم"
  },
  {
   "t": "defs",
   "items": [
    [
     "Human rights",
     "حقوق الإنسان",
     "The basic standards without which people cannot live in dignity, as human beings",
     "المعايير الأساسية اللي من غيرها مفيش حياة بكرامة للإنسان كإنسان"
    ],
    [
     "Inherent, not granted",
     "أصيلة مش هبة",
     "They are inherent in the person, not grants or gifts from the state or anyone else",
     "أصيلة في الإنسان، ومش منحاً أو هبات من الدولة أو أي جهة"
    ],
    [
     "Universal scope",
     "شاملة للجميع",
     "Not tied to nationality, residence, sex, origin, colour, religion or language",
     "مش مرتبطة بالجنسية أو الإقامة أو الجنس أو الأصل أو اللون أو الدين أو اللغة"
    ],
    [
     "Protecting dignity",
     "حماية الكرامة",
     "Legal guarantees protect individuals and groups from violations of basic freedoms and human dignity",
     "ضمانات قانونية بتحمي الأفراد والجماعات من انتهاك الحريات الأساسية والكرامة الإنسانية"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "If a right were a gift, it could be taken back. Human rights are not: they are yours from the start.",
   "ar": "لو الحق هدية ممكن تتسحب. حقوق الإنسان لأ، هي حقك من أصله."
  },
  {
   "t": "h",
   "en": "Stop 2: the four characteristics",
   "ar": "المحطة 2: الخصائص الأربع"
  },
  {
   "t": "defs",
   "items": [
    [
     "Universality",
     "العالمية",
     "Human rights belong to every person, everywhere",
     "حقوق الإنسان لكل إنسان، في كل مكان"
    ],
    [
     "Inalienability",
     "عدم القابلية للتصرف",
     "They cannot be taken away and cannot be given up",
     "لا يجوز سلبها ولا يجوز التخلي عنها"
    ],
    [
     "Interdependence and indivisibility",
     "الترابط وعدم التجزئة",
     "The rights are connected, and each affects the others",
     "الحقوق مترابطة، وبيأثر بعضها في بعض"
    ],
    [
     "Equality and non-discrimination",
     "المساواة وعدم التمييز",
     "Everyone is equal in dignity and in rights",
     "الجميع متساوون في الكرامة والحقوق"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Stop 3: how the idea grew",
   "ar": "المحطة 3: النشأة والتطور"
  },
  {
   "t": "steps",
   "items": [
    [
     "539 BC: the Cyrus cylinder",
     "539 ق.م: أسطوانة قورش"
    ],
    [
     "1215: Magna Carta",
     "1215: ماجنا كارتا"
    ],
    [
     "The 17th and 18th centuries: the Enlightenment",
     "القرنان 17 و18: عصر التنوير"
    ],
    [
     "1776: American independence",
     "1776: الاستقلال الأمريكي"
    ],
    [
     "1789: the declaration of human rights",
     "1789: إعلان حقوق الإنسان"
    ],
    [
     "1945 to 1948: the United Nations and the universal declaration",
     "1945 لـ1948: الأمم المتحدة والإعلان العالمي"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "The long road",
     "الطريق الطويل",
     "The idea is not new: principles of justice and rights ran through many ancient civilisations, then after the Second World War came a comprehensive international recognition of rights",
     "الفكرة مش وليدة النهارده: مبادئ العدالة والحقوق عدّت على حضارات كتير، وبعد الحرب العالمية التانية جه اعتراف دولي شامل بالحقوق"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Stop 4: the two generations",
   "ar": "المحطة 4: الجيلان"
  },
  {
   "t": "defs",
   "items": [
    [
     "First generation",
     "الجيل الأول",
     "Civil and political rights: the aim is protecting the individual from arbitrariness, and the state's duty is mostly to refrain from interference",
     "حقوق مدنية وسياسية: الهدف حماية الفرد من التعسف، والتزام الدولة غالباً الامتناع عن التدخل"
    ],
    [
     "First generation examples",
     "أمثلة الجيل الأول",
     "Life and safety, fair trial, expression, assembly, election and candidacy",
     "الحياة والأمان، والمحاكمة العادلة، والتعبير، والتجمع، والانتخاب والترشح"
    ],
    [
     "Second generation",
     "الجيل الثاني",
     "Economic, social and cultural rights: the aim is dignity, welfare and social justice, and the state's duty is positive intervention with policies and resources",
     "حقوق اقتصادية واجتماعية وثقافية: الهدف الكرامة والرفاه والعدالة الاجتماعية، والتزام الدولة تدخل إيجابي بسياسات وموارد"
    ],
    [
     "Second generation examples",
     "أمثلة الجيل الثاني",
     "Adequate housing, health, education, fair work, and cultural participation",
     "السكن الملائم، والصحة، والتعليم، والعمل العادل، والمشاركة الثقافية"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "First generation",
    "Second generation"
   ],
   "headAr": [
    "الجيل الأول",
    "الجيل الثاني"
   ],
   "rows": [
    [
     "Civil and political",
     "Economic, social and cultural",
     "مدنية وسياسية",
     "اقتصادية واجتماعية وثقافية"
    ],
    [
     "Protecting the individual from arbitrariness",
     "Dignity, welfare and social justice",
     "حماية الفرد من التعسف",
     "الكرامة والرفاه والعدالة الاجتماعية"
    ],
    [
     "The state refrains from interference",
     "The state intervenes with policies and resources",
     "الدولة تمتنع عن التدخل",
     "الدولة تتدخل بسياسات وموارد"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Saying rights are gifts from the state",
   "They are inherent in the person.",
   "أصيلة في الإنسان."
  ],
  [
   "Tying rights to nationality or religion",
   "They are universal, for everyone.",
   "شاملة للجميع."
  ],
  [
   "Thinking a right can be waived",
   "They cannot be taken away or given up.",
   "لا تُسلب ولا يُتخلى عنها."
  ],
  [
   "Treating the rights as separate",
   "They are interdependent, and each affects the others.",
   "مترابطة وبيأثر بعضها في بعض."
  ],
  [
   "Expecting the state to abstain in the second generation",
   "The second generation needs positive intervention and resources.",
   "الجيل الثاني محتاج تدخل إيجابي وموارد."
  ],
  [
   "Putting 1776 before the Enlightenment",
   "Cyrus, then Magna Carta, then the Enlightenment, then 1776, then 1789.",
   "قورش ثم ماجنا ثم تنوير ثم 1776 ثم 1789."
  ]
 ],
 "flash": [
  [
   "What are human rights?",
   "إيه هي حقوق الإنسان؟",
   "The basic standards without which people cannot live in dignity.",
   "المعايير الأساسية اللي من غيرها مفيش حياة بكرامة."
  ],
  [
   "What are the four characteristics?",
   "إيه الخصائص الأربع؟",
   "Universality, inalienability, interdependence, equality and non-discrimination.",
   "العالمية وعدم التصرف والترابط والمساواة."
  ],
  [
   "When was the Cyrus cylinder?",
   "أسطوانة قورش من سنة؟",
   "539 BC.",
   "539 ق.م."
  ],
  [
   "What happened in 1789?",
   "إيه اللي حصل في 1789؟",
   "The declaration of human rights.",
   "إعلان حقوق الإنسان."
  ],
  [
   "What is the first generation?",
   "إيه الجيل الأول؟",
   "Civil and political rights, with the state refraining from interference.",
   "حقوق مدنية وسياسية، والدولة تمتنع عن التدخل."
  ],
  [
   "What is the second generation?",
   "إيه الجيل الثاني؟",
   "Economic, social and cultural rights, needing positive intervention.",
   "حقوق اقتصادية واجتماعية وثقافية، ومحتاجة تدخل إيجابي."
  ]
 ],
 "quiz": [
  {
   "q": "Human rights are inherent, which means they are",
   "qAr": "حقوق الإنسان أصيلة، يعني هي",
   "opts": [
    "for citizens only",
    "not grants or gifts",
    "tied to nationality",
    "a gift from the state"
   ],
   "optAr": [
    "للمواطنين فقط",
    "مش منح أو هبات",
    "مرتبطة بالجنسية",
    "هبة من الدولة"
   ],
   "a": 1,
   "ex": "Inherent means they are yours from the start.",
   "exAr": "أصيلة يعني حقك من أصله."
  },
  {
   "q": "Which characteristic means for every person everywhere?",
   "qAr": "أنهي خاصية تعني لكل إنسان في كل مكان؟",
   "opts": [
    "equality",
    "inalienability",
    "universality",
    "interdependence"
   ],
   "optAr": [
    "المساواة",
    "عدم التصرف",
    "العالمية",
    "الترابط"
   ],
   "a": 2,
   "ex": "Universality is the scope.",
   "exAr": "العالمية هي النطاق."
  },
  {
   "q": "Inalienable means",
   "qAr": "غير قابلة للتصرف يعني",
   "opts": [
    "it cannot be taken away or given up",
    "the state can change it",
    "it can be sold",
    "it belongs to one group"
   ],
   "optAr": [
    "لا يجوز سلبها أو التخلي عنها",
    "الدولة تغيّرها",
    "يجوز بيعها",
    "تخص فئة معينة"
   ],
   "a": 0,
   "ex": "Neither taken nor waived.",
   "exAr": "لا تُسلب ولا يُتخلى عنها."
  },
  {
   "q": "The Cyrus cylinder dates to",
   "qAr": "أسطوانة قورش ترجع لسنة",
   "opts": [
    "1215",
    "1945",
    "1776",
    "539 BC"
   ],
   "optAr": [
    "1215",
    "1945",
    "1776",
    "539 ق.م"
   ],
   "a": 3,
   "ex": "The oldest stop on the timeline.",
   "exAr": "أقدم محطة في الخط الزمني."
  },
  {
   "q": "Which came in 1789?",
   "qAr": "إيه اللي جه في 1789؟",
   "opts": [
    "Magna Carta",
    "American independence",
    "the declaration of human rights",
    "the Enlightenment"
   ],
   "optAr": [
    "ماجنا كارتا",
    "الاستقلال الأمريكي",
    "إعلان حقوق الإنسان",
    "عصر التنوير"
   ],
   "a": 2,
   "ex": "France, 1789.",
   "exAr": "فرنسا 1789."
  },
  {
   "q": "Education is an example of",
   "qAr": "التعليم مثال على",
   "opts": [
    "first generation rights",
    "a state gift",
    "a waived right",
    "second generation rights"
   ],
   "optAr": [
    "الجيل الأول",
    "هبة من الدولة",
    "حق متنازل عنه",
    "الجيل الثاني"
   ],
   "a": 3,
   "ex": "Economic, social and cultural rights.",
   "exAr": "حقوق اقتصادية واجتماعية وثقافية."
  }
 ]
},
"rights-l2": {
 "titleAr": "حقوق الإنسان — المحاضرة 2",
 "detail": "Human Rights, Lecture 2, the Declaration Tower: the Universal Declaration with its adoption date, place and legal value, its thirty articles in six blocks, the International Bill of Rights, and the International Covenant on Civil and Political Rights",
 "blocks": [
  {
   "t": "lead",
   "en": "The Declaration Tower: four floors. The Universal Declaration — who adopted it, when, where and with what legal force — then its thirty articles across six blocks, the International Bill of Rights with its three pillars, and the International Covenant on Civil and Political Rights that turned principles into binding obligations.",
   "ar": "برج الإعلان: أربع أدوار. الإعلان العالمي — مين اعتمده وامتى وفين وقيمته القانونية — وبعدها المواد التلاتين على ست خانات، والشرعة الدولية بركائزها التلاتة، والعهد الدولي المدني والسياسي اللي حوّل المبادئ لالتزامات ملزمة."
  },
  {
   "t": "h",
   "en": "Floor 1: the Universal Declaration",
   "ar": "الدور 1: الإعلان العالمي"
  },
  {
   "t": "defs",
   "items": [
    [
     "What it is",
     "إيه هو",
     "The cornerstone of the whole tower, covering both civil and political rights and economic, social and cultural rights",
     "حجر الأساس في البرج كله، وبيغطي الحقوق المدنية والسياسية والاقتصادية والاجتماعية والثقافية"
    ],
    [
     "Who, when, where",
     "مين وامتى وفين",
     "The United Nations General Assembly · 10 December 1948 · Paris",
     "الجمعية العامة للأمم المتحدة · 10 ديسمبر 1948 · باريس"
    ],
    [
     "Its legal value",
     "قيمته القانونية",
     "It was issued as a resolution, not a treaty, so it was not binding as a treaty when issued · its principles gained moral, political and legal weight over time",
     "صدر في صورة قرار مش معاهدة، فكان غير ملزم كمعاهدة عند صدوره · ومبادئه اكتسبت أهمية أخلاقية وسياسية وقانونية مع الوقت"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Floor 2: the thirty articles",
   "ar": "الدور 2: المواد التلاتين"
  },
  {
   "t": "defs",
   "items": [
    [
     "Articles 1 and 2",
     "المادتان 1 و2",
     "The founding principles: all people are born free and equal in dignity and rights, with reason and conscience, and everyone is entitled to the rights without distinction",
     "المبادئ التأسيسية: كل الناس يولدون أحراراً ومتساوين في الكرامة والحقوق، بالعقل والضمير، ولكل إنسان الحقوق بدون تمييز"
    ],
    [
     "Articles 3 to 5",
     "المواد 3 لـ5",
     "Safety: life, liberty and personal security · the prohibition of slavery and the slave trade · the prohibition of torture and cruel, inhuman or degrading treatment",
     "السلامة: الحياة والحرية والأمان · حظر الرق وتجارة الرقيق · حظر التعذيب والمعاملة القاسية أو المهينة"
    ],
    [
     "Articles 6 to 11",
     "المواد 6 لـ11",
     "Justice: legal personality, equality before the law, access to the courts, the prohibition of arbitrary arrest, and a fair trial",
     "العدالة: الشخصية القانونية، والمساواة أمام القانون، واللجوء للمحاكم، وحظر الاعتقال التعسفي، والمحاكمة العادلة"
    ],
    [
     "Articles 12 to 17",
     "المواد 12 لـ17",
     "The individual and society: privacy, family, home and correspondence · freedom of movement and leaving and returning to any country · asylum · nationality · marriage and property",
     "الفرد والمجتمع: الخصوصية والأسرة والمسكن والمراسلات · حرية التنقل ومغادرة البلد والعودة · الملجأ · الجنسية · الزواج والملكية"
    ],
    [
     "Articles 18 to 21",
     "المواد 18 لـ21",
     "Freedoms: thought, religion and worship · opinion and expression and receiving and imparting information · peaceful assembly and association · participation and elections",
     "الحريات: الفكر والدين والشعائر · الرأي والتعبير وتلقي المعلومات ونقلها · التجمع السلمي وتكوين الجمعيات · المشاركة والانتخابات"
    ],
    [
     "Articles 22 to 27",
     "المواد 22 لـ27",
     "Economic, social and cultural: social security, work and fair conditions and equal pay, rest and leisure, an adequate standard of living, education, and cultural life",
     "الاقتصادية والاجتماعية والثقافية: الضمان الاجتماعي، والعمل وشروطه العادلة والأجر المتساوي، والراحة، ومستوى معيشة ملائم، والتعليم، والحياة الثقافية"
    ],
    [
     "Articles 28 to 30",
     "المواد 28 لـ30",
     "The closing provisions: a social and international order in which the rights are realised · duties to the community · no interpretation that destroys the rights",
     "الأحكام الختامية: نظام اجتماعي ودولي تتحقق فيه الحقوق · واجبات الفرد نحو المجتمع · لا تفسير يهدم الحقوق"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Floor 3: the International Bill of Rights",
   "ar": "الدور 3: الشرعة الدولية"
  },
  {
   "t": "defs",
   "items": [
    [
     "The charter",
     "الشرعة",
     "The complete set, made of three pillars: the Universal Declaration, the covenant on civil and political rights, and the covenant on economic, social and cultural rights",
     "المجموعة الكاملة من تلات ركائز: الإعلان العالمي، والعهد المدني والسياسي، والعهد الاقتصادي والاجتماعي والثقافي"
    ],
    [
     "Why covenants came",
     "ليه جاءت العهود",
     "The declaration is principles; the covenants turn many of those principles into treaty obligations for the states party to them",
     "الإعلان مبادئ، والعهود بتحوّل كثير منها لالتزامات تعاهدية على الدول الأطراف"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Floor 4: the ICCPR",
   "ar": "الدور 4: العهد المدني والسياسي"
  },
  {
   "t": "defs",
   "items": [
    [
     "Adoption",
     "الاعتماد",
     "Adopted by the UN General Assembly on 16 December 1966",
     "اعتمده الجمعية العامة للأمم المتحدة في 16 ديسمبر 1966"
    ],
    [
     "Entry into force",
     "بدء التنفيذ",
     "It entered into force in 1976",
     "دخل حيز التنفيذ عام 1976"
    ],
    [
     "Its nature",
     "طبيعته",
     "A binding international treaty for the states that join it, converting a number of the declaration's principles into legal obligations",
     "معاهدة دولية ملزمة للدول اللي بتنضم إليها، وبتحوّل عدد من مبادئ الإعلان لالتزامات قانونية"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "The declaration",
    "The covenant"
   ],
   "headAr": [
    "الإعلان",
    "العهد"
   ],
   "rows": [
    [
     "A resolution of the General Assembly",
     "An international treaty",
     "قرار عن الجمعية العامة",
     "معاهدة دولية"
    ],
    [
     "Not binding as a treaty when issued",
     "Binding on the states that join",
     "غير ملزم كمعاهدة عند صدوره",
     "ملزم للدول المنضمة"
    ],
    [
     "10 December 1948",
     "16 December 1966, in force 1976",
     "10 ديسمبر 1948",
     "16 ديسمبر 1966، ونفّذ 1976"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Eighteen years between the declaration and the covenant, and ten more before the covenant entered into force: principles first, obligations later.",
   "ar": "تمانية عشر سنة بين الإعلان والعهد، وعشر سنين كمان لحد ما العهد دخل حيز التنفيذ: المبادئ الأول وبعدها الالتزامات."
  }
 ],
 "mistakes": [
  [
   "Calling the declaration a binding treaty",
   "It was issued as a resolution and was not binding as a treaty.",
   "صدر كقرار وكان غير ملزم كمعاهدة."
  ],
  [
   "Saying the Security Council adopted it",
   "The General Assembly adopted it.",
   "الجمعية العامة هي اللي اعتمدته."
  ],
  [
   "Putting the place wrong",
   "Paris, 10 December 1948.",
   "باريس، 10 ديسمبر 1948."
  ],
  [
   "Mixing the declaration with the covenant",
   "The declaration is a resolution; the covenant is a binding treaty.",
   "الإعلان قرار والعهد معاهدة ملزمة."
  ],
  [
   "Giving the charter two pillars",
   "Three: the declaration and two covenants.",
   "ثلاثة: الإعلان وعهدان."
  ],
  [
   "Putting the covenant's entry into force in 1966",
   "Adopted 1966, in force 1976.",
   "اعتُمد 1966 ودخل التنفيذ 1976."
  ]
 ],
 "flash": [
  [
   "Who adopted the Universal Declaration?",
   "مين اعتمد الإعلان العالمي؟",
   "The UN General Assembly.",
   "الجمعية العامة للأمم المتحدة."
  ],
  [
   "When and where?",
   "امتى وفين؟",
   "10 December 1948, Paris.",
   "10 ديسمبر 1948، باريس."
  ],
  [
   "How many articles?",
   "كام مادة؟",
   "Thirty.",
   "تلاتين."
  ],
  [
   "What are the three pillars of the charter?",
   "إيه ركائز الشرعة التلاتة؟",
   "The declaration and the two covenants.",
   "الإعلان والعهدان."
  ],
  [
   "When was the ICCPR adopted?",
   "امتى اعتُمد العهد المدني والسياسي؟",
   "16 December 1966, in force 1976.",
   "16 ديسمبر 1966، ونفّذ 1976."
  ],
  [
   "What does Article 5 prohibit?",
   "المادة 5 بتحظر إيه؟",
   "Torture and cruel, inhuman or degrading treatment.",
   "التعذيب والمعاملة القاسية أو المهينة."
  ]
 ],
 "quiz": [
  {
   "q": "The Universal Declaration was adopted by",
   "qAr": "الإعلان العالمي اعتمدته",
   "opts": [
    "the General Assembly",
    "the Court of Justice",
    "the Security Council",
    "the Labour Organisation"
   ],
   "optAr": [
    "الجمعية العامة",
    "محكمة العدل",
    "مجلس الأمن",
    "منظمة العمل"
   ],
   "a": 0,
   "ex": "A resolution of the General Assembly.",
   "exAr": "قرار عن الجمعية العامة."
  },
  {
   "q": "It was adopted in",
   "qAr": "اعتُمد في",
   "opts": [
    "New York",
    "Geneva",
    "London",
    "Paris"
   ],
   "optAr": [
    "نيويورك",
    "جنيف",
    "لندن",
    "باريس"
   ],
   "a": 3,
   "ex": "10 December 1948, Paris.",
   "exAr": "10 ديسمبر 1948، باريس."
  },
  {
   "q": "The declaration was issued as",
   "qAr": "الإعلان صدر في صورة",
   "opts": [
    "a binding treaty",
    "a national law",
    "a resolution of the General Assembly",
    "a court ruling"
   ],
   "optAr": [
    "معاهدة ملزمة",
    "قانون وطني",
    "قرار عن الجمعية العامة",
    "حكم قضائي"
   ],
   "a": 2,
   "ex": "Not binding as a treaty when issued.",
   "exAr": "غير ملزم كمعاهدة عند صدوره."
  },
  {
   "q": "Which article prohibits torture?",
   "qAr": "أنهي مادة بتحظر التعذيب؟",
   "opts": [
    "Article 12",
    "Article 3",
    "Article 26",
    "Article 5"
   ],
   "optAr": [
    "المادة 12",
    "المادة 3",
    "المادة 26",
    "المادة 5"
   ],
   "a": 3,
   "ex": "Article 5 covers torture and degrading treatment.",
   "exAr": "المادة 5 للتعذيب والمعاملة المهينة."
  },
  {
   "q": "The International Bill of Rights has",
   "qAr": "الشرعة الدولية فيها",
   "opts": [
    "four pillars",
    "two pillars",
    "five pillars",
    "three pillars"
   ],
   "optAr": [
    "أربع ركائز",
    "ركيزتان",
    "خمس ركائز",
    "ثلاث ركائز"
   ],
   "a": 3,
   "ex": "The declaration and the two covenants.",
   "exAr": "الإعلان والعهدان."
  },
  {
   "q": "The ICCPR entered into force in",
   "qAr": "العهد المدني والسياسي دخل التنفيذ في",
   "opts": [
    "1989",
    "1948",
    "1966",
    "1976"
   ],
   "optAr": [
    "1989",
    "1948",
    "1966",
    "1976"
   ],
   "a": 3,
   "ex": "Adopted 1966, in force 1976.",
   "exAr": "اعتُمد 1966 ونفّذ 1976."
  }
 ]
},
"rights-l3": {
 "titleAr": "حقوق الإنسان — المحاضرة 3",
 "detail": "Human Rights, Lecture 3, the Dignity Garden: the ICESCR and its dates, progressive realisation, the six core rights with their conditions, the periodic reports and the committee, and the specialised treaties on women, children and torture",
 "blocks": [
  {
   "t": "lead",
   "en": "The Dignity Garden: five beds, each watered. The covenant on economic, social and cultural rights and its dates, progressive realisation, the six core rights with their conditions, how implementation is monitored, and the three specialised treaties for women, children and against torture.",
   "ar": "حديقة الكرامة: خمس أحواض وكل واحد بيتسقى. العهد الاقتصادي والاجتماعي والثقافي وتواريخه، والإعمال التدريجي، والحقوق الستة الأساسية بشروطها، ومتابعة التنفيذ، والاتفاقيات المتخصصة التلاتة للمرأة والطفل ومناهضة التعذيب."
  },
  {
   "t": "h",
   "en": "Bed 1: the covenant",
   "ar": "الحوض 1: العهد"
  },
  {
   "t": "defs",
   "items": [
    [
     "ICESCR",
     "العهد الاقتصادي والاجتماعي والثقافي",
     "The covenant that guarantees welfare and dignity: conditions that help a person live",
     "العهد اللي بيضمن الرفاهية والكرامة: ظروف تساعد الإنسان يعيش"
    ],
    [
     "Adoption and force",
     "الاعتماد والتنفيذ",
     "Adopted 16 December 1966, entered into force in 1976",
     "اعتُمد 16 ديسمبر 1966 ودخل حيز التنفيذ 1976"
    ],
    [
     "The file's example",
     "مثال الملف",
     "A child who does not go to school because basic education is unavailable: the problem is not only education, it is the opportunities behind it",
     "طفل مش بيروح المدرسة لأن التعليم الأساسي غير متوافر: المشكلة مش في التعليم بس، بل في الفرص اللي وراه"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Bed 2: progressive realisation",
   "ar": "الحوض 2: الإعمال التدريجي"
  },
  {
   "t": "defs",
   "items": [
    [
     "Progressive realisation",
     "الإعمال التدريجي",
     "Some rights need funding, infrastructure and long plans, so they are realised step by step: continuous steps to the maximum of the available resources, which never means neglecting the right",
     "بعض الحقوق محتاجة تمويل وبنية تحتية وخطط طويلة، فبتتحقق خطوة خطوة: خطوات مستمرة بأقصى ما تسمح به الموارد، ومش معناها إهمال الحق"
    ],
    [
     "What counts",
     "إيه اللي بيتحسب",
     "Real steps and a continuing plan, not mere promises",
     "خطوات حقيقية وخطة مستمرة، مش مجرد وعود"
    ],
    [
     "An example",
     "مثال",
     "Equipping health units in the neediest areas, then widening the services gradually",
     "تجهيز وحدات صحية في المناطق الأكثر احتياجاً، ثم توسيع الخدمات تدريجياً"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Bed 3: the six core rights",
   "ar": "الحوض 3: الحقوق الستة"
  },
  {
   "t": "defs",
   "items": [
    [
     "The right to work",
     "الحق في العمل",
     "Everyone has the chance to earn a living by work they freely choose or accept, with a fair wage, suitable hours, rest, and equal pay for equal work",
     "لكل شخص فرصة يكسب رزقه من عمل يختاره بحرية، بأجر منصف وساعات مناسبة وراحة ومساواة في الأجر عند العمل المتساوي"
    ],
    [
     "Social security and the family",
     "الضمان الاجتماعي والأسرة",
     "Support at retirement or injury at work, easing conditions that stop a person earning; and protecting the family, mothers and children",
     "مساعدة عند التقاعد أو الإصابة، وتخفيف الظروف اللي بتمنع كسب الدخل، وحماية الأسرة والأطفال"
    ],
    [
     "A decent standard of living",
     "مستوى المعيشة اللائق",
     "Adequate food, clothing, suitable housing, and continuous work to improve living conditions",
     "غذاء كافٍ، وملبس، ومسكن ملائم، وعمل مستمر على تحسين ظروف المعيشة"
    ],
    [
     "The right to health",
     "الحق في الصحة",
     "Seeking the highest attainable level of physical and mental health: medical services, fighting epidemics, and improving the work environment",
     "السعي لأعلى مستوى ممكن من الصحة البدنية والعقلية: خدمات طبية، ومكافحة الأوبئة، وتحسين بيئة العمل"
    ],
    [
     "The right to education",
     "الحق في التعليم",
     "Education develops the person and their capacities; primary education is compulsory and free, and the higher stages are made available gradually",
     "التعليم بينمّي الشخصية والقدرات، والابتدائي إلزامي ومجاني، والمراحل الأعلى بتتاح تدريجياً"
    ],
    [
     "Cultural life",
     "الحياة الثقافية",
     "Taking part in cultural life and enjoying its benefits",
     "المشاركة في الحياة الثقافية والانتفاع بثمارها"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Bed 4: monitoring",
   "ar": "الحوض 4: المتابعة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Periodic reports",
     "التقارير الدورية",
     "States submit reports showing the steps they took and the progress made, and the committee on economic, social and cultural rights reviews them",
     "الدول بتقدم تقارير توضح الخطوات اللي اتخذتها والتقدم اللي حصل، ولجنة الحقوق الاقتصادية والاجتماعية والثقافية بتراجعها"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Bed 5: the specialised treaties",
   "ar": "الحوض 5: الاتفاقيات المتخصصة"
  },
  {
   "t": "defs",
   "items": [
    [
     "CEDAW",
     "اتفاقية القضاء على التمييز ضد المرأة",
     "Real equality between women and men in political, social and economic life, and confronting all forms of discrimination against women",
     "مساواة فعلية بين المرأة والرجل في الحياة السياسية والاجتماعية والاقتصادية، ومواجهة كل صور التمييز ضدها"
    ],
    [
     "CRC",
     "اتفاقية حقوق الطفل",
     "The child's survival, growth and protection, and in any decision about a child's education or care the child's safety and needs come first",
     "بقاء الطفل ونموه وحمايته، وفي أي قرار عن تعليمه أو رعايته سلامته واحتياجاته تيجي الأول"
    ],
    [
     "CAT",
     "اتفاقية مناهضة التعذيب",
     "Preventing torture and other cruel, inhuman or degrading treatment or punishment · torture cannot be justified by exceptional circumstances such as war",
     "منع التعذيب وغيره من المعاملة أو العقوبة القاسية أو المهينة · والتعذيب مبيتبررش بظروف استثنائية زي الحرب"
    ],
    [
     "Why specialised treaties",
     "ليه اتفاقيات متخصصة",
     "The general covenants are the big garden; the specialised treaties are beds for particular groups, with more precise obligations",
     "العهود العامة هي الحديقة الكبيرة، والاتفاقيات المتخصصة أحواض لفئات معينة بالتزامات أدق"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Reading progressive realisation as postponing the right",
   "It means real continuous steps with the maximum available resources.",
   "خطوات فعلية مستمرة بأقصى الموارد المتاحة."
  ],
  [
   "Making primary education gradual",
   "Primary education is compulsory and free.",
   "الابتدائي إلزامي ومجاني."
  ],
  [
   "Putting the covenant's adoption in 1948",
   "Adopted 1966, in force 1976.",
   "اعتُمد 1966 ونفّذ 1976."
  ],
  [
   "Justifying torture in war",
   "Torture is never justified by exceptional circumstances.",
   "التعذيب مبيتبررش بظروف استثنائية."
  ],
  [
   "Calling the committee the Security Council",
   "The committee on economic, social and cultural rights reviews the reports.",
   "لجنة الحقوق الاقتصادية والاجتماعية والثقافية هي اللي بتراجع."
  ],
  [
   "Treating the specialised treaties as replacements",
   "They sit beside the general covenants for particular groups.",
   "بيجوا جنب العهود العامة لفئات معينة."
  ]
 ],
 "flash": [
  [
   "When was the ICESCR adopted?",
   "امتى اعتُمد العهد الاقتصادي والاجتماعي؟",
   "16 December 1966, in force 1976.",
   "16 ديسمبر 1966، ونفّذ 1976."
  ],
  [
   "What is progressive realisation?",
   "إيه الإعمال التدريجي؟",
   "Continuous steps to the maximum of available resources, not neglect.",
   "خطوات مستمرة بأقصى الموارد، مش إهمال."
  ],
  [
   "What does the covenant say about primary education?",
   "العهد بيقول إيه عن التعليم الابتدائي؟",
   "It is compulsory and free.",
   "إلزامي ومجاني."
  ],
  [
   "Who reviews the states' reports?",
   "مين بيراجع تقارير الدول؟",
   "The committee on economic, social and cultural rights.",
   "لجنة الحقوق الاقتصادية والاجتماعية والثقافية."
  ],
  [
   "What is CEDAW about?",
   "اتفاقية المرأة عن إيه؟",
   "Real equality and confronting discrimination against women.",
   "مساواة فعلية ومواجهة التمييز ضد المرأة."
  ],
  [
   "Can war justify torture?",
   "الحرب بتبرر التعذيب؟",
   "No, never.",
   "لا، أبداً."
  ]
 ],
 "quiz": [
  {
   "q": "The ICESCR was adopted in",
   "qAr": "العهد الاقتصادي والاجتماعي اعتُمد في",
   "opts": [
    "1948",
    "1989",
    "1966",
    "1976"
   ],
   "optAr": [
    "1948",
    "1989",
    "1966",
    "1976"
   ],
   "a": 2,
   "ex": "16 December 1966, in force 1976.",
   "exAr": "16 ديسمبر 1966، ونفّذ 1976."
  },
  {
   "q": "Progressive realisation means",
   "qAr": "الإعمال التدريجي يعني",
   "opts": [
    "continuous steps with the maximum available resources",
    "neglecting the right",
    "promises only",
    "postponing without a plan"
   ],
   "optAr": [
    "خطوات مستمرة بأقصى الموارد المتاحة",
    "إهمال الحق",
    "وعود فقط",
    "تأجيل بلا خطة"
   ],
   "a": 0,
   "ex": "Real steps and a continuing plan.",
   "exAr": "خطوات حقيقية وخطة مستمرة."
  },
  {
   "q": "Primary education in the covenant is",
   "qAr": "التعليم الابتدائي في العهد",
   "opts": [
    "not mentioned",
    "optional and paid",
    "compulsory and free",
    "gradual"
   ],
   "optAr": [
    "غير مذكور",
    "اختياري ومدفوع",
    "إلزامي ومجاني",
    "تدريجي"
   ],
   "a": 2,
   "ex": "The covenant states it clearly.",
   "exAr": "العهد بينص على كده."
  },
  {
   "q": "Social security helps a person",
   "qAr": "الضمان الاجتماعي بيساعد الشخص",
   "opts": [
    "in organising competition",
    "at retirement or injury",
    "in appointing judges",
    "in raising taxes"
   ],
   "optAr": [
    "في تنظيم المنافسة",
    "عند التقاعد أو الإصابة",
    "في تعيين القضاة",
    "في رفع الضرائب"
   ],
   "a": 1,
   "ex": "It eases conditions that stop earning.",
   "exAr": "بيخفف الظروف اللي بتمنع كسب الدخل."
  },
  {
   "q": "The right to health means seeking",
   "qAr": "الحق في الصحة يعني السعي لـ",
   "opts": [
    "physical health only",
    "private treatment only",
    "the lowest level",
    "the highest attainable level of physical and mental health"
   ],
   "optAr": [
    "الصحة البدنية فقط",
    "العلاج الخاص فقط",
    "أدنى مستوى",
    "أعلى مستوى ممكن من الصحة البدنية والعقلية"
   ],
   "a": 3,
   "ex": "Physical and mental, to the highest attainable level.",
   "exAr": "بدنية وعقلية لأعلى مستوى ممكن."
  },
  {
   "q": "Torture in exceptional circumstances is",
   "qAr": "التعذيب في الظروف الاستثنائية",
   "opts": [
    "sometimes justified",
    "up to the state",
    "always justified",
    "never justified"
   ],
   "optAr": [
    "مبرر أحياناً",
    "حسب الدولة",
    "مبرر دائماً",
    "مبيتبررش أبداً"
   ],
   "a": 3,
   "ex": "CAT forbids any justification, even war.",
   "exAr": "اتفاقية مناهضة التعذيب بتمنع أي تبرير حتى الحرب."
  }
 ]
},
"rights-l4": {
 "titleAr": "حقوق الإنسان — المحاضرة 4",
 "detail": "Human Rights, Lecture 4, Captain Dignity issue four: life and human dignity, liberty and personal security with the three detainee guarantees, expression and its limits, assembly and belief, justice and equality with the fair trial, and the economic and social rights",
 "blocks": [
  {
   "t": "lead",
   "en": "Captain Dignity, issue four: five episodes, one right each. Life and human dignity, liberty and personal security with the three detainee guarantees, expression and assembly and belief with their limits, justice and equality with the elements of a fair trial, then the economic and social rights and how they all connect.",
   "ar": "الكابتن كرامة، العدد الرابع: خمس حلقات، حق في كل واحدة. الحياة والكرامة الإنسانية، والحرية والأمان الشخصي بضمانات المحتجز التلاتة، والتعبير والتجمع والاعتقاد بحدودها، والعدالة والمساواة بعناصر المحاكمة العادلة، وبعدها الحقوق الاقتصادية والاجتماعية وترابطها."
  },
  {
   "t": "h",
   "en": "Episode 1: life and dignity",
   "ar": "الحلقة 1: الحياة والكرامة"
  },
  {
   "t": "defs",
   "items": [
    [
     "The right to life",
     "الحق في الحياة",
     "An inherent, fundamental right protected by the state and society through the law: it includes preventing killing and protecting people from violence",
     "حق أصيل وأساسي بتحميه الدولة والمجتمع بالقانون: ويشمل منع القتل وحماية الأفراد من العنف"
    ],
    [
     "Human dignity",
     "الكرامة الإنسانية",
     "Every person has value in themselves, not as a tool for someone else's end, and must be respected and never degraded",
     "لكل إنسان قيمة في ذاته، مش أداة لغاية حد تاني، ولازم يُحترم وميتذلش"
    ],
    [
     "Dignity behind bars",
     "الكرامة حتى مع المحتجز",
     "No insult, no humiliation, and no physical or psychological torture, even for a detained person",
     "لا إهانة ولا إذلال ولا تعذيب جسدي أو نفسي، حتى لو الشخص محتجز"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Episode 2: liberty and security",
   "ar": "الحلقة 2: الحرية والأمان"
  },
  {
   "t": "defs",
   "items": [
    [
     "No arbitrary arrest",
     "حظر القبض التعسفي",
     "No person may be arrested, imprisoned or exiled arbitrarily: arrest and detention procedures must follow the law",
     "لا يجوز القبض على أي إنسان أو حبسه أو نفيه تعسفياً: وإجراءات القبض والاحتجاز لازم تكون وفق القانون"
    ],
    [
     "The three guarantees",
     "ضمانات المحتجز التلاتة",
     "Knowing the reasons for detention, appearing before an independent and impartial judge, and contacting a lawyer",
     "معرفة أسباب التوقيف، والمثول أمام قاضٍ مستقل ومحايد، والتواصل مع محامٍ"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Episode 3: expression, assembly, belief",
   "ar": "الحلقة 3: التعبير والتجمع والاعتقاد"
  },
  {
   "t": "defs",
   "items": [
    [
     "Freedom of expression",
     "حرية الرأي والتعبير",
     "Seeking, receiving and imparting information and opinions by any means: oral, written or electronic",
     "طلب المعلومات وتلقيها ونقلها بأي وسيلة: شفوية أو كتابية أو إلكترونية"
    ],
    [
     "Its limits",
     "حدودها",
     "It is not absolute: it is exercised with respect for the rights and reputations of others and within the legal limits related to national security",
     "مش مطلقة: بتُمارَس مع احترام حقوق الآخرين وسمعتهم، وفي الحدود القانونية المتعلقة بالأمن القومي"
    ],
    [
     "Assembly and belief",
     "التجمع والاعتقاد",
     "Peaceful assembly and participation in meetings and demonstrations, and freedom of thought, religion and conscience, held and shown individually or collectively",
     "التجمع السلمي والمشاركة في الاجتماعات والتظاهرات، وحرية الفكر والدين والوجدان، فردياً أو جماعياً"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Episode 4: justice and equality",
   "ar": "الحلقة 4: العدالة والمساواة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Equality",
     "المساواة",
     "Legal protection for everyone equally, with no discrimination by race, sex, language or religion",
     "حماية قانونية للكل بالتساوي، بدون تمييز بالعرق أو الجنس أو اللغة أو الدين"
    ],
    [
     "The presumption of innocence",
     "قرينة البراءة",
     "The accused is innocent until proven guilty, and is not treated as convicted before the ruling",
     "المتهم بريء حتى تثبت إدانته، ومش بيتعامل كمدان قبل الحكم"
    ],
    [
     "The fair trial",
     "المحاكمة العادلة",
     "The presumption of innocence, defending oneself, a public trial, and the right to appeal",
     "قرينة البراءة، والدفاع عن النفس، والمحاكمة العلنية، والاستئناف"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Episode 5: the economic and social rights",
   "ar": "الحلقة 5: الحقوق الاقتصادية والاجتماعية"
  },
  {
   "t": "defs",
   "items": [
    [
     "Education",
     "التعليم",
     "Free and compulsory education in the basic stages",
     "تعليم مجاني وإلزامي في المراحل الأساسية"
    ],
    [
     "Health",
     "الصحة",
     "Enjoying the highest attainable level of physical and mental health",
     "التمتع بأعلى مستوى ممكن من الصحة البدنية والعقلية"
    ],
    [
     "Connected rights",
     "الحقوق مترابطة",
     "Life and dignity are the base, and the rest of the rights move with them, integrated and interdependent",
     "الحياة والكرامة هما الأساس، وباقي الحقوق ماشية معاهم متكاملة ومترابطة"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Expression is not absolute, and dignity does not stop at the prison door: a detained person keeps their value and their protection from torture.",
   "ar": "التعبير مش مطلق، والكرامة مبتوقفش عند باب السجن: المحتجز محتفظ بقيمته وحمايته من التعذيب."
  }
 ],
 "mistakes": [
  [
   "Treating expression as absolute",
   "It is exercised with respect for others' rights and the legal limits.",
   "بتُمارَس مع احترام حقوق الآخرين والحدود القانونية."
  ],
  [
   "Allowing torture of a suspect",
   "No insult or torture, even for a detained person.",
   "لا إهانة ولا تعذيب حتى للمحتجز."
  ],
  [
   "Holding someone without a reason",
   "Detention follows the law, with reasons, a judge and a lawyer.",
   "الاحتجاز وفق القانون، بسبب وقاضٍ ومحامٍ."
  ],
  [
   "Treating the accused as convicted",
   "The presumption of innocence protects them until the ruling.",
   "قرينة البراءة بتحميه لحد الحكم."
  ],
  [
   "Thinking dignity belongs only to the innocent",
   "Every person has value in themselves.",
   "لكل إنسان قيمة في ذاته."
  ],
  [
   "Separating the rights from each other",
   "They are integrated and interdependent, with life and dignity as the base.",
   "متكاملة ومترابطة، والحياة والكرامة الأساس."
  ]
 ],
 "flash": [
  [
   "What does human dignity mean?",
   "الكرامة الإنسانية معناها إيه؟",
   "Every person has value in themselves, not as a means to an end.",
   "لكل إنسان قيمة في ذاته، مش وسيلة لغاية."
  ],
  [
   "What are the three detainee guarantees?",
   "إيه ضمانات المحتجز التلاتة؟",
   "Knowing the reasons, appearing before a judge, and contacting a lawyer.",
   "معرفة السبب، والمثول أمام قاضٍ، والتواصل مع محامٍ."
  ],
  [
   "What are the limits of expression?",
   "إيه حدود التعبير؟",
   "Respecting others' rights and reputation, and the legal limits of national security.",
   "احترام حقوق الآخرين والحدود القانونية للأمن القومي."
  ],
  [
   "What is the presumption of innocence?",
   "إيه قرينة البراءة؟",
   "The accused is innocent until proven guilty.",
   "المتهم بريء حتى تثبت إدانته."
  ],
  [
   "What are the fair trial elements?",
   "إيه عناصر المحاكمة العادلة؟",
   "Innocence, defence, a public trial, and appeal.",
   "البراءة، والدفاع، والعلنية، والاستئناف."
  ],
  [
   "What is the base of the connected rights?",
   "إيه أساس الحقوق المترابطة؟",
   "Life and dignity.",
   "الحياة والكرامة."
  ]
 ],
 "quiz": [
  {
   "q": "Which right is inherent and fundamental?",
   "qAr": "أنهي حق أصيل وأساسي؟",
   "opts": [
    "the right to life",
    "the right to housing",
    "the right to education",
    "the right to work"
   ],
   "optAr": [
    "الحق في الحياة",
    "الحق في السكن",
    "الحق في التعليم",
    "الحق في العمل"
   ],
   "a": 0,
   "ex": "Life comes before the rest.",
   "exAr": "الحياة قبل الباقي."
  },
  {
   "q": "Human dignity means",
   "qAr": "الكرامة الإنسانية معناها",
   "opts": [
    "everyone must agree",
    "every person has value in themselves",
    "a detainee may be humiliated",
    "rights belong to the innocent only"
   ],
   "optAr": [
    "لازم الكل يوافق",
    "لكل إنسان قيمة في ذاته",
    "يجوز إهانة المحتجز",
    "الحقوق للأبرياء فقط"
   ],
   "a": 1,
   "ex": "Value in oneself, not as a tool.",
   "exAr": "قيمة في الذات مش أداة."
  },
  {
   "q": "Which practice contradicts human dignity?",
   "qAr": "أنهي ممارسة تتعارض مع الكرامة؟",
   "opts": [
    "legal defence",
    "peaceful assembly",
    "torture and degrading treatment",
    "education"
   ],
   "optAr": [
    "الدفاع القانوني",
    "التجمع السلمي",
    "التعذيب والمعاملة المهينة",
    "التعليم"
   ],
   "a": 2,
   "ex": "Torture attacks dignity itself.",
   "exAr": "التعذيب بيمس الكرامة نفسها."
  },
  {
   "q": "Arrest and detention must be",
   "qAr": "القبض والاحتجاز لازم يكونوا",
   "opts": [
    "by opinion only",
    "in accordance with the law",
    "without stating a reason",
    "arbitrary"
   ],
   "optAr": [
    "بالرأي فقط",
    "وفق القانون",
    "بدون ذكر سبب",
    "تعسفياً"
   ],
   "a": 1,
   "ex": "Arbitrary detention is forbidden.",
   "exAr": "الاحتجاز التعسفي ممنوع."
  },
  {
   "q": "Which is a guarantee for a detainee?",
   "qAr": "أنهي واحد من ضمانات المحتجز؟",
   "opts": [
    "secret punishment",
    "automatic conviction",
    "being denied a judge",
    "contacting a lawyer"
   ],
   "optAr": [
    "العقاب السري",
    "الإدانة التلقائية",
    "الحرمان من المثول أمام قاضٍ",
    "التواصل مع محامٍ"
   ],
   "a": 3,
   "ex": "Reason, judge, lawyer.",
   "exAr": "سبب وقاضٍ ومحامٍ."
  },
  {
   "q": "Freedom of expression is",
   "qAr": "حرية التعبير",
   "opts": [
    "absolute in every case",
    "exercised with respect for others' rights and legal limits",
    "forbidden electronically",
    "for officials only"
   ],
   "optAr": [
    "مطلقة في كل الظروف",
    "بتُمارَس مع احترام حقوق الآخرين والحدود القانونية",
    "ممنوعة إلكترونياً",
    "للمسؤولين فقط"
   ],
   "a": 1,
   "ex": "Not absolute, but protected within limits.",
   "exAr": "مش مطلقة لكن محمية داخل الحدود."
  }
 ]
},
"rights-l6": {
 "titleAr": "حقوق الإنسان — المحاضرة 6",
 "detail": "Human Rights, Lecture 6, the Protection Board Game: the Human Rights Council and the universal periodic review, the High Commissioner's office, the treaty bodies and their four steps, the special rapporteurs and individual complaints, and fact-finding with international justice",
 "blocks": [
  {
   "t": "lead",
   "en": "The Protection Board Game: five stops, one mechanism each. The Human Rights Council with 47 states and its universal periodic review, the High Commissioner's office as the executive arm, the treaty bodies and their four steps, the special rapporteurs and individual complaints, and fact-finding missions ending in international justice.",
   "ar": "لعبة لوحة الحماية: خمس محطات، آلية في كل واحدة. مجلس حقوق الإنسان بـ47 دولة والاستعراض الدوري الشامل، والمفوضية السامية كذراع تنفيذي، وهيئات المعاهدات بخطواتها الأربع، والمقررون الخواص والشكاوى الفردية، ولجان التقصي اللي بتوصل للقضاء الدولي."
  },
  {
   "t": "h",
   "en": "Stop 1: the Council and the review",
   "ar": "المحطة 1: المجلس والاستعراض"
  },
  {
   "t": "defs",
   "items": [
    [
     "Human Rights Council",
     "مجلس حقوق الإنسان",
     "An intergovernmental body inside the UN system, made of 47 states elected by the General Assembly",
     "هيئة حكومية دولية داخل منظومة الأمم المتحدة، من 47 دولة تنتخبها الجمعية العامة"
    ],
    [
     "Universal periodic review",
     "الاستعراض الدوري الشامل",
     "The mechanism by which the Council reviews the human rights record of UN member states: all 193 members, once every four and a half years",
     "الآلية اللي بيراجع بها المجلس سجل حقوق الإنسان للدول الأعضاء: كل الـ193 دولة، مرة كل أربع سنين ونص"
    ],
    [
     "What it is not",
     "إيه اللي مش هو",
     "The Council is not the High Commissioner's office: it discusses and reviews, while the office works on the ground",
     "المجلس مش المفوضية: المجلس بيناقش ويراجع، والمفوضية بتشتغل على الأرض"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Stop 2: the High Commissioner",
   "ar": "المحطة 2: المفوضية السامية"
  },
  {
   "t": "defs",
   "items": [
    [
     "OHCHR",
     "المفوضية السامية لحقوق الإنسان",
     "The UN's executive arm for human rights: technical support to states, monitoring violations in the field, and publishing reports",
     "الذراع التنفيذي للأمم المتحدة في حقوق الإنسان: دعم فني للدول، ورصد الانتهاكات ميدانياً، ونشر التقارير"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "The Council",
    "The High Commissioner"
   ],
   "headAr": [
    "المجلس",
    "المفوضية"
   ],
   "rows": [
    [
     "Discusses issues and runs the periodic review",
     "Gives technical support and monitors violations",
     "بيناقش القضايا وبيجري الاستعراض الدوري",
     "بتقدم الدعم الفني وترصد الانتهاكات"
    ],
    [
     "47 states elected by the General Assembly",
     "The UN's executive arm",
     "47 دولة تنتخبها الجمعية العامة",
     "الذراع التنفيذي للأمم المتحدة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Stop 3: the treaty bodies",
   "ar": "المحطة 3: هيئات المعاهدات"
  },
  {
   "t": "defs",
   "items": [
    [
     "Treaty bodies",
     "هيئات المعاهدات",
     "Committees of independent experts that monitor a treaty once a state ratifies it",
     "لجان خبراء مستقلين بتراقب الاتفاقية أول ما دولة تصدّق عليها"
    ],
    [
     "The four steps",
     "الخطوات الأربع",
     "Ratification, then the state's report, then the committee's assessment, then the concluding observations with strengths, weaknesses and reform",
     "التصديق، ثم تقرير الدولة، ثم تقييم اللجنة، ثم الملاحظات الختامية بالقوة والضعف والإصلاح"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Stop 4: rapporteurs and complaints",
   "ar": "المحطة 4: المقررون والشكاوى"
  },
  {
   "t": "defs",
   "items": [
    [
     "Special rapporteurs",
     "المقررون الخواص",
     "Independent experts working in a voluntary capacity, appointed by the Human Rights Council to examine specific issues",
     "خبراء مستقلون بيشتغلوا بصفة طوعية، بيعيّنهم مجلس حقوق الإنسان لبحث قضايا معينة"
    ],
    [
     "Thematic mandate",
     "ولاية موضوعية",
     "Focused on one issue or right, such as the right to education or the fight against torture",
     "بتركز على قضية أو حق محدد، زي الحق في التعليم أو مناهضة التعذيب"
    ],
    [
     "Country mandate",
     "ولاية قطرية",
     "Follows the human rights situation in a particular state going through a sharp crisis",
     "بتتابع حالة حقوق الإنسان في دولة معينة بتعاني من أزمة حادة"
    ],
    [
     "Individual complaints",
     "الشكاوى الفردية",
     "Some treaties let an individual complain directly to the competent committee, after exhausting the national remedies first",
     "بعض المعاهدات بتسمح للفرد بشكوى مباشرة للجنة المختصة، بعد استنفاد سبل التقاضي الوطنية الأول"
    ],
    [
     "Exhausting local remedies",
     "استنفاد سبل التقاضي",
     "Start with the national path, then, if no fairness is found locally, the international mechanism under the treaty's conditions",
     "ابدأ بالمسار الوطني، ولو مفيش إنصاف محلياً تروح للآلية الدولية بشروط المعاهدة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Stop 5: fact-finding and justice",
   "ar": "المحطة 5: التقصي والقضاء"
  },
  {
   "t": "defs",
   "items": [
    [
     "Fact-finding",
     "لجان التقصي",
     "Used in conflicts or grave violations: the Council may send missions to collect evidence and document what happened",
     "بتُستخدم في النزاعات أو الانتهاكات الجسيمة: المجلس ممكن يبعت بعثات تجمع الأدلة وتوثق"
    ],
    [
     "International justice",
     "القضاء الدولي",
     "In extreme cases the International Criminal Court may intervene and try the individuals responsible, for example for war crimes and crimes against humanity",
     "في الحالات القصوى المحكمة الجنائية الدولية ممكن تتدخل وتحاكم الأفراد المسؤولين، زي جرائم الحرب والجرائم ضد الإنسانية"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Keep the numbers apart: the Council has 47 states, the United Nations has 193 members, and the review covers all 193 every four and a half years.",
   "ar": "افصل الأرقام: المجلس 47 دولة، والأمم المتحدة 193 عضو، والاستعراض بيغطي الـ193 كلهم كل أربع سنين ونص."
  }
 ],
 "mistakes": [
  [
   "Treating the Council as the High Commissioner's office",
   "The Council discusses and reviews; the office is the executive arm.",
   "المجلس بيناقش ويراجع، والمفوضية الذراع التنفيذي."
  ],
  [
   "Saying the Council has 193 states",
   "It has 47, while the UN has 193 members.",
   "المجلس 47، والأمم المتحدة 193."
  ],
  [
   "Giving individual complaints no condition",
   "National remedies must be exhausted first.",
   "لازم استنفاد سبل التقاضي الوطنية الأول."
  ],
  [
   "Mixing thematic with country mandates",
   "Thematic is an issue, country is a state in crisis.",
   "الموضوعية قضية، والقطرية دولة في أزمة."
  ],
  [
   "Skipping the concluding observations",
   "They carry the strengths, weaknesses and reform recommendations.",
   "فيها القوة والضعف وتوصيات الإصلاح."
  ],
  [
   "Sending every case to the criminal court",
   "It is for extreme cases such as war crimes and crimes against humanity.",
   "بتتدخل في الحالات القصوى زي جرائم الحرب."
  ]
 ],
 "flash": [
  [
   "How many states are in the Council?",
   "كام دولة في المجلس؟",
   "47, elected by the General Assembly.",
   "47، تنتخبهم الجمعية العامة."
  ],
  [
   "What is the UPR?",
   "إيه هو الاستعراض الدوري الشامل؟",
   "The review of every UN member's human rights record, all 193, every four and a half years.",
   "مراجعة سجل كل الدول الأعضاء الـ193 كل أربع سنين ونص."
  ],
  [
   "What is the High Commissioner's role?",
   "دور المفوضية إيه؟",
   "Technical support, field monitoring, and reports.",
   "دعم فني ورصد ميداني وتقارير."
  ],
  [
   "What are the four treaty-body steps?",
   "إيه خطوات هيئات المعاهدات الأربع؟",
   "Ratify, report, assess, observe.",
   "صدّق، قدّم تقرير، قيّم، لاحظ."
  ],
  [
   "What must precede an individual complaint?",
   "إيه اللي لازم يسبق الشكوى الفردية؟",
   "Exhausting national remedies.",
   "استنفاد سبل التقاضي الوطنية."
  ],
  [
   "What are the two mandate types?",
   "إيه نوعا الولايات؟",
   "Thematic for an issue, country for a state.",
   "موضوعية لقضية، وقطرية لدولة."
  ]
 ],
 "quiz": [
  {
   "q": "The Human Rights Council is made of",
   "qAr": "مجلس حقوق الإنسان بيتكوّن من",
   "opts": [
    "47 states",
    "53 states",
    "193 states",
    "30 states"
   ],
   "optAr": [
    "47 دولة",
    "53 دولة",
    "193 دولة",
    "30 دولة"
   ],
   "a": 0,
   "ex": "47, elected by the General Assembly.",
   "exAr": "47، تنتخبهم الجمعية العامة."
  },
  {
   "q": "The UPR abbreviation stands for",
   "qAr": "اختصار UPR معناه",
   "opts": [
    "UN protection report",
    "universal periodic review",
    "universal protection regime",
    "united periodic review"
   ],
   "optAr": [
    "تقرير حماية الأمم",
    "الاستعراض الدوري الشامل",
    "نظام حماية شامل",
    "استعراض دوري موحد"
   ],
   "a": 1,
   "ex": "The Council's review tool.",
   "exAr": "أداة المراجعة بتاعة المجلس."
  },
  {
   "q": "UN member states number",
   "qAr": "عدد الدول الأعضاء في الأمم المتحدة",
   "opts": [
    "30",
    "47",
    "193",
    "100"
   ],
   "optAr": [
    "30",
    "47",
    "193",
    "100"
   ],
   "a": 2,
   "ex": "The review covers all of them.",
   "exAr": "الاستعراض بيغطيهم كلهم."
  },
  {
   "q": "The executive arm of the UN for human rights is",
   "qAr": "الذراع التنفيذي للأمم المتحدة في حقوق الإنسان هو",
   "opts": [
    "the General Assembly",
    "the Security Council",
    "the High Commissioner's office",
    "the treaty bodies"
   ],
   "optAr": [
    "الجمعية العامة",
    "مجلس الأمن",
    "المفوضية السامية",
    "هيئات المعاهدات"
   ],
   "a": 2,
   "ex": "It works on the ground and publishes reports.",
   "exAr": "بتشتغل على الأرض وبتنشر تقارير."
  },
  {
   "q": "A mandate focused on the right to education is",
   "qAr": "ولاية تركز على الحق في التعليم هي",
   "opts": [
    "country",
    "electoral",
    "thematic",
    "financial"
   ],
   "optAr": [
    "قطرية",
    "انتخابية",
    "موضوعية",
    "مالية"
   ],
   "a": 2,
   "ex": "Thematic mandates take an issue or a right.",
   "exAr": "الموضوعية بتاخد قضية أو حق."
  },
  {
   "q": "Before an individual complaint, the person must",
   "qAr": "قبل الشكوى الفردية لازم الشخص",
   "opts": [
    "exhaust national remedies",
    "obtain a government approval",
    "pay a fee",
    "avoid any court"
   ],
   "optAr": [
    "يستنفد سبل التقاضي الوطنية",
    "يحصل على موافقة حكومية",
    "يدفع رسماً",
    "يتجنب أي محكمة"
   ],
   "a": 0,
   "ex": "Local first, then international.",
   "exAr": "المحلي الأول وبعده الدولي."
  }
 ]
},
"rights-l7": {
 "titleAr": "حقوق الإنسان — المحاضرة 7",
 "detail": "Human Rights, Lecture 7, the Rescue Lighthouse: the violation as an act or an omission, the four types (physical safety, public freedoms, economic and social, collective), the reasons behind violations, and the three levels of response",
 "blocks": [
  {
   "t": "lead",
   "en": "The Rescue Lighthouse: four ports in a storm. What a violation is — an act or an omission by the state or its bodies — then its four types, why it happens, and the three levels of rescue: national, international, and the individual's own legal awareness.",
   "ar": "منارة الإنقاذ: أربعة موانئ في عاصفة. يعني إيه انتهاك — فعل أو امتناع عن فعل من الدولة أو جهاتها — وبعدها أنواعه الأربعة، وليه بيحصل، ومستويات الإنقاذ التلاتة: الوطني والدولي والوعي القانوني للفرد."
  },
  {
   "t": "h",
   "en": "Port 1: what a violation is",
   "ar": "الميناء 1: يعني إيه انتهاك"
  },
  {
   "t": "defs",
   "items": [
    [
     "A violation",
     "الانتهاك",
     "Any act or omission by the state or the bodies affiliated to it that touches the rights and freedoms the law protects",
     "أي فعل أو امتناع عن فعل من الدولة أو الجهات التابعة لها، ويمس الحقوق والحريات اللي بيحميها القانون"
    ],
    [
     "An act",
     "الفعل",
     "The state does something that touches the right",
     "الدولة بتعمل حاجة بتمس الحق"
    ],
    [
     "An omission",
     "الامتناع",
     "The state does not take a required measure, for example not acting to protect a person",
     "الدولة مش بتتخذ إجراءً مطلوب، زي إنها متحميش شخص"
    ],
    [
     "The result",
     "النتيجة",
     "A violation in both cases",
     "انتهاك في الحالتين"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Port 2: the four types",
   "ar": "الميناء 2: الأنواع الأربعة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Physical safety",
     "السلامة الجسدية",
     "Extrajudicial killing, torture, arbitrary detention, and enforced disappearance",
     "القتل خارج القضاء، والتعذيب، والاحتجاز التعسفي، والاختفاء القسري"
    ],
    [
     "Public freedoms",
     "الحريات العامة",
     "Suppressing peaceful demonstrations, censoring or restricting the press, closing civil-society institutions, and restricting religious practice",
     "قمع المظاهرات السلمية، والرقابة على الصحافة، وإغلاق مؤسسات المجتمع المدني، وتقييد ممارسة الشعائر"
    ],
    [
     "Economic and social",
     "الاقتصادية والاجتماعية",
     "Discrimination in job opportunities, denial of basic health care, forced eviction without compensation, and not providing compulsory education",
     "التمييز في فرص العمل، والحرمان من الرعاية الصحية الأساسية، والإخلاء القسري بدون تعويض، وعدم توفير التعليم الإلزامي"
    ],
    [
     "Collective",
     "الجماعية",
     "Ethnic cleansing, genocide, and systematic discrimination against minorities: they target groups and communities, not one individual",
     "التطهير العرقي، والإبادة الجماعية، والتمييز المنهجي ضد الأقليات: بتستهدف جماعات ومجتمعات مش فرد واحد"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Port 3: why violations happen",
   "ar": "الميناء 3: ليه بتحصل"
  },
  {
   "t": "defs",
   "items": [
    [
     "No rule of law",
     "غياب سيادة القانون",
     "The authorities act as if above the law, with no independent judicial oversight",
     "السلطات بتتصرف كأنها فوق القانون، مع غياب رقابة قضائية مستقلة"
    ],
    [
     "Impunity",
     "الإفلات من العقاب",
     "No accountability for those responsible, so the practice repeats",
     "مفيش محاسبة للمسؤولين، فالممارسة بتتكرر"
    ],
    [
     "Crisis",
     "الأزمة",
     "Conflict and emergency conditions that push the state past the limits",
     "النزاعات والظروف الاستثنائية اللي بتدفع الدولة لتجاوز الحدود"
    ],
    [
     "Poverty",
     "الفقر",
     "Scarcity that leaves the economic and social rights unmet",
     "الشح اللي بيسيب الحقوق الاقتصادية والاجتماعية من غير تلبية"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Port 4: how to respond",
   "ar": "الميناء 4: كيف نواجه"
  },
  {
   "t": "steps",
   "items": [
    [
     "National level: an independent judiciary that gives victims justice and remedies, and national institutions such as the national council for human rights",
     "المستوى الوطني: قضاء مستقل بيوصل الضحايا للعدالة وسبل الانتصاف، ومؤسسات وطنية زي المجلس القومي لحقوق الإنسان"
    ],
    [
     "International level: documenting violations and reporting to international organisations, and using the complaint mechanisms of the treaty bodies",
     "المستوى الدولي: توثيق الانتهاكات والتقرير للمنظمات الدولية، واستخدام آليات الشكاوى في هيئات المعاهدات"
    ],
    [
     "Individual level: legal awareness and knowing the available remedies and the bodies to turn to",
     "المستوى الفردي: الوعي القانوني ومعرفة سبل الانتصاف المتاحة والجهات اللي نلجأ لها"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "No single boat is enough: the national, the international and the individual level work together, and awareness is the first weapon.",
   "ar": "مفيش قارب واحد بيكفي: الوطني والدولي والفردي بيشتغلوا مع بعض، والوعي هو السلاح الأول."
  }
 ],
 "mistakes": [
  [
   "Saying a violation is only an act",
   "An omission counts too.",
   "الامتناع كمان انتهاك."
  ],
  [
   "Filing torture under public freedoms",
   "Torture is a violation of physical safety.",
   "التعذيب من انتهاكات السلامة الجسدية."
  ],
  [
   "Treating forced eviction as collective",
   "It sits with the economic and social violations.",
   "الإخلاء القسري من الاقتصادية والاجتماعية."
  ],
  [
   "Expecting one level to fix it alone",
   "National, international and individual levels work together.",
   "التلات مستويات بيشتغلوا مع بعض."
  ],
  [
   "Limiting violations to individuals",
   "Collective violations target groups and communities.",
   "الجماعية بتستهدف جماعات ومجتمعات."
  ],
  [
   "Assuming the law alone prevents violations",
   "Impunity and the absence of independent oversight let them repeat.",
   "الإفلات من العقاب وغياب الرقابة بيخلواها تتكرر."
  ]
 ],
 "flash": [
  [
   "What is a human rights violation?",
   "إيه هو انتهاك حقوق الإنسان؟",
   "An act or an omission by the state or its bodies that touches protected rights.",
   "فعل أو امتناع من الدولة أو جهاتها بيمس الحقوق المحمية."
  ],
  [
   "What are the four types?",
   "إيه الأنواع الأربعة؟",
   "Physical safety, public freedoms, economic and social, collective.",
   "السلامة الجسدية، والحريات العامة، والاقتصادية والاجتماعية، والجماعية."
  ],
  [
   "What is extrajudicial killing?",
   "إيه القتل خارج القضاء؟",
   "Taking a life outside the legal judicial procedures.",
   "إزهاق روح خارج الإجراءات القضائية القانونية."
  ],
  [
   "What are the reasons behind violations?",
   "إيه أسباب الانتهاكات؟",
   "No rule of law, impunity, crisis, and poverty.",
   "غياب سيادة القانون، والإفلات من العقاب، والأزمة، والفقر."
  ],
  [
   "What are the three levels of response?",
   "إيه مستويات المواجهة التلاتة؟",
   "National, international, individual.",
   "وطني، ودولي، وفردي."
  ],
  [
   "What is the individual's first weapon?",
   "إيه سلاح الفرد الأول؟",
   "Legal awareness.",
   "الوعي القانوني."
  ]
 ],
 "quiz": [
  {
   "q": "A violation can be",
   "qAr": "الانتهاك ممكن يكون",
   "opts": [
    "an omission only",
    "an act or an omission",
    "an act only",
    "a personal opinion"
   ],
   "optAr": [
    "امتناع فقط",
    "فعل أو امتناع",
    "فعل فقط",
    "رأي شخصي"
   ],
   "a": 1,
   "ex": "Both count as violations.",
   "exAr": "الاتنين انتهاك."
  },
  {
   "q": "Torture is a violation of",
   "qAr": "التعذيب انتهاك لـ",
   "opts": [
    "economic rights",
    "physical safety",
    "collective rights",
    "public freedoms"
   ],
   "optAr": [
    "الحقوق الاقتصادية",
    "السلامة الجسدية",
    "الحقوق الجماعية",
    "الحريات العامة"
   ],
   "a": 1,
   "ex": "It attacks the body and the person.",
   "exAr": "بيمس الجسد والشخص."
  },
  {
   "q": "Enforced disappearance relates to",
   "qAr": "الاختفاء القسري مرتبط بـ",
   "opts": [
    "hiding the fate or place of a detained person",
    "forced eviction",
    "compulsory education",
    "press freedom"
   ],
   "optAr": [
    "إخفاء مصير أو مكان محتجز",
    "الإخلاء التعسفي",
    "التعليم الإلزامي",
    "حرية الصحافة"
   ],
   "a": 0,
   "ex": "It is a physical safety violation.",
   "exAr": "من انتهاكات السلامة الجسدية."
  },
  {
   "q": "Censoring the press is a violation of",
   "qAr": "الرقابة على الصحافة انتهاك لـ",
   "opts": [
    "economic rights",
    "physical safety",
    "public freedoms",
    "collective rights"
   ],
   "optAr": [
    "الحقوق الاقتصادية",
    "السلامة الجسدية",
    "الحريات العامة",
    "الحقوق الجماعية"
   ],
   "a": 2,
   "ex": "Expression belongs to public freedoms.",
   "exAr": "التعبير من الحريات العامة."
  },
  {
   "q": "Genocide is a",
   "qAr": "الإبادة الجماعية",
   "opts": [
    "collective violation",
    "economic violation",
    "physical safety violation only",
    "public freedom"
   ],
   "optAr": [
    "انتهاك جماعي",
    "انتهاك اقتصادي",
    "انتهاك للسلامة الجسدية فقط",
    "حرية عامة"
   ],
   "a": 0,
   "ex": "It targets groups and communities.",
   "exAr": "بتستهدف جماعات ومجتمعات."
  },
  {
   "q": "Which is a national-level response?",
   "qAr": "أنهي واحد مواجهة على المستوى الوطني؟",
   "opts": [
    "an independent judiciary and national institutions",
    "reporting to treaty bodies",
    "legal awareness only",
    "the International Criminal Court"
   ],
   "optAr": [
    "قضاء مستقل ومؤسسات وطنية",
    "التقرير لهيئات المعاهدات",
    "الوعي القانوني فقط",
    "المحكمة الجنائية الدولية"
   ],
   "a": 0,
   "ex": "Courts and national councils first.",
   "exAr": "المحاكم والمجالس الوطنية الأول."
  }
 ]
},
"rights-l8": {
 "titleAr": "حقوق الإنسان — المحاضرة 8",
 "detail": "Human Rights, Lecture 8, the Rights App: technology, privacy, algorithmic bias and hate speech, refugees and non-refoulement, conflict and the security-freedom balance, globalisation and the right to a clean environment, then awareness, institutions, active citizenship and duties",
 "blocks": [
  {
   "t": "lead",
   "en": "The Rights App: six windows, one notification each. Technology and privacy with algorithmic bias and hate speech, refugees and the non-refoulement principle, conflict and the security-freedom balance, globalisation with the right to a clean environment, then the seventh chapter on awareness, institutions and the duties that come with every right.",
   "ar": "تطبيق الحقوق: ست نوافذ وإشعار في كل واحدة. التكنولوجيا والخصوصية مع التحيز الخوارزمي وخطاب الكراهية، واللاجئون ومبدأ عدم الرد القسري، والنزاعات وميزان الأمن والحرية، والعولمة والحق في بيئة نظيفة، وبعدها الفصل السابع عن الوعي والمؤسسات والواجبات اللي مع كل حق."
  },
  {
   "t": "h",
   "en": "Window 1: technology and privacy",
   "ar": "النافذة 1: التكنولوجيا والخصوصية"
  },
  {
   "t": "defs",
   "items": [
    [
     "The digital shift",
     "الطفرة الرقمية",
     "It brought a leap in communication but created unprecedented threats, including digital surveillance and data breaches",
     "عملت طفرة في التواصل لكنها خلقت مهددات غير مسبوقة، منها التجسس الرقمي واختراق البيانات"
    ],
    [
     "The right to privacy",
     "الحق في الخصوصية",
     "Under big data, digital surveillance and the breach of personal data became a direct threat to privacy",
     "في ظل البيانات الضخمة، التجسس الرقمي واختراق البيانات الشخصية بقوا تهديداً مباشراً للخصوصية"
    ],
    [
     "Algorithmic bias",
     "التحيز الخوارزمي",
     "An algorithm is not always neutral: its decisions can carry bias and discriminate against particular groups, in hiring or in justice",
     "الخوارزمية مش دايماً محايدة: قراراتها ممكن تبقى فيها تحيز وتمييز ضد فئات معينة، في التوظيف أو العدالة"
    ],
    [
     "Expression against hate speech",
     "التعبير مقابل خطاب الكراهية",
     "The challenge is drawing the line between freedom of opinion and spreading rumours or incitement to violence on social platforms",
     "التحدي وضع حد فاصل بين حرية الرأي ونشر الشائعات أو التحريض على العنف على منصات التواصل"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Window 2: refugees and the displaced",
   "ar": "النافذة 2: اللاجئون والنازحون"
  },
  {
   "t": "defs",
   "items": [
    [
     "Why people flee",
     "ليه الناس بتهرب",
     "Armed conflict and climate change have produced the largest waves of displacement the world has seen",
     "النزاعات المسلحة والتغير المناخي عملوا أكبر موجات نزوح في العالم"
    ],
    [
     "Non-refoulement",
     "عدم الرد القسري",
     "An international obligation that prevents returning a refugee to a country where their life may be at risk",
     "التزام دولي بيمنع إعادة اللاجئ لبلد ممكن تتعرض فيه حياته للخطر"
    ],
    [
     "Rights in the camps",
     "الحقوق في المخيمات",
     "Education, health, work and social security are needed by millions in a temporary situation that lasts for years",
     "التعليم والصحة والعمل والضمان محتاجهم ملايين في وضع مؤقت بيمتد سنين"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Window 3: conflict and terrorism",
   "ar": "النافذة 3: النزاعات والإرهاب"
  },
  {
   "t": "defs",
   "items": [
    [
     "Counter-terrorism laws",
     "قوانين مكافحة الإرهاب",
     "Exceptional legislation some states resort to, which can press on rights and freedoms",
     "تشريعات استثنائية بتلجأ لها بعض الدول، وممكن تضغط على الحقوق والحريات"
    ],
    [
     "The dilemma",
     "المعضلة",
     "Finding a balance between security and freedom: neither side can simply cancel the other",
     "إيجاد توازن بين الأمن والحرية: مفيش طرف يلغي التاني"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Window 4: globalisation and the environment",
   "ar": "النافذة 4: العولمة والبيئة"
  },
  {
   "t": "defs",
   "items": [
    [
     "Transnational companies",
     "الشركات عابرة القارات",
     "The world became one village and the big companies cross borders, so the question is how they are held accountable when they violate a right",
     "العالم بقى قرية واحدة والشركات الكبيرة بتعدي الحدود، فالسؤال إزاي بتُحاسَب لما تنتهك حق"
    ],
    [
     "The right to the environment",
     "الحق في البيئة",
     "A clean, sustainable environment is a condition for the right to life and for the right to health, and its importance grows with the climate crisis",
     "بيئة نظيفة ومستدامة شرط للحق في الحياة وشرط للحق في الصحة، وأهميتها بتزيد مع أزمة التغير المناخي"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Chapter 7: awareness and duties",
   "ar": "الفصل 7: الوعي والواجبات"
  },
  {
   "t": "defs",
   "items": [
    [
     "Awareness",
     "الوعي",
     "Spreading the culture of human rights is no less important than the laws: whoever does not know their right cannot defend it",
     "نشر ثقافة حقوق الإنسان مش أقل أهمية من القوانين: اللي مايعرفش حقه ما يقدرش يدافع عنه"
    ],
    [
     "Governments",
     "الحكومات",
     "The first and last party responsible for enforcement",
     "المسؤول الأول والأخير عن الإنفاذ"
    ],
    [
     "Civil society",
     "المجتمع المدني",
     "The watcher: it monitors and documents, and presses for change",
     "الرقيب: بيرصد ويوثق، وبيضغط من أجل التغيير"
    ],
    [
     "Active citizenship",
     "المواطنة الفاعلة",
     "Respecting others' rights, not practising discrimination, and taking part positively in public life",
     "احترام حقوق الآخرين، وعدم التمييز، والمشاركة الإيجابية في الشأن العام"
    ],
    [
     "Rights and duties",
     "الحقوق والواجبات",
     "Every right has a duty facing it: the right to expression carries the duty to respect others' privacy, and the right to security the duty to respect the law",
     "لكل حق واجب مقابله: حقك في التعبير واجبه احترام خصوصية الآخرين، وحقك في الأمن واجبه احترام القانون"
    ]
   ]
  }
 ],
 "mistakes": [
  [
   "Believing algorithms are always neutral",
   "They can carry bias and discriminate against groups.",
   "ممكن تتحيز وتميز ضد فئات."
  ],
  [
   "Reading non-refoulement as allowing return",
   "It forbids returning a refugee to a country where their life is at risk.",
   "بيمنع إعادة اللاجئ لبلد خطر."
  ],
  [
   "Treating counter-terrorism as above rights",
   "Exceptional laws still meet the security-freedom balance.",
   "القوانين الاستثنائية برضه بتقابل ميزان الأمن والحرية."
  ],
  [
   "Seeing awareness as optional",
   "Whoever does not know their right cannot defend it.",
   "اللي مايعرفش حقه ما يقدرش يدافع عنه."
  ],
  [
   "Forgetting that rights carry duties",
   "Every right has a facing duty.",
   "لكل حق واجب مقابله."
  ],
  [
   "Leaving enforcement to civil society",
   "The government is the first and last responsible for enforcement.",
   "الحكومة المسؤول الأول والأخير عن الإنفاذ."
  ]
 ],
 "flash": [
  [
   "What threatens privacy in the digital age?",
   "إيه اللي بيهدد الخصوصية في العصر الرقمي؟",
   "Digital surveillance and data breaches.",
   "التجسس الرقمي واختراق البيانات."
  ],
  [
   "What is algorithmic bias?",
   "إيه هو التحيز الخوارزمي؟",
   "Discrimination against particular groups by automated decisions.",
   "تمييز ضد فئات معينة بقرارات آلية."
  ],
  [
   "What does non-refoulement forbid?",
   "عدم الرد القسري بيمنع إيه؟",
   "Returning a refugee to a country where their life is at risk.",
   "إعادة اللاجئ لبلد حياته فيه في خطر."
  ],
  [
   "What is the security dilemma?",
   "إيه معضلة الأمن؟",
   "Balancing security against freedom.",
   "التوازن بين الأمن والحرية."
  ],
  [
   "What is the right to the environment?",
   "إيه الحق في البيئة؟",
   "A clean sustainable environment as a condition for life and health.",
   "بيئة نظيفة مستدامة كشرط للحياة والصحة."
  ],
  [
   "Who is responsible for enforcement?",
   "مين المسؤول عن الإنفاذ؟",
   "Governments first and last, with civil society watching.",
   "الحكومات أولاً وأخيراً، والمجتمع المدني بيراقب."
  ]
 ],
 "quiz": [
  {
   "q": "The main threat to privacy in the digital age is",
   "qAr": "أكبر تهديد للخصوصية في العصر الرقمي هو",
   "opts": [
    "digital surveillance and data breaches",
    "too much information",
    "slow networks",
    "the lack of technology"
   ],
   "optAr": [
    "التجسس الرقمي واختراق البيانات",
    "كثرة المعلومات",
    "بطء الشبكات",
    "نقص التكنولوجيا"
   ],
   "a": 0,
   "ex": "Big data made both a direct threat.",
   "exAr": "البيانات الضخمة خلّت الاتنين تهديداً مباشراً."
  },
  {
   "q": "Algorithmic bias means",
   "qAr": "التحيز الخوارزمي يعني",
   "opts": [
    "discrimination against particular groups",
    "the accuracy of algorithms",
    "the cost of data",
    "the speed of processing"
   ],
   "optAr": [
    "تمييز ضد فئات معينة",
    "دقة الخوارزميات",
    "تكلفة البيانات",
    "سرعة المعالجة"
   ],
   "a": 0,
   "ex": "It appears in hiring and in justice.",
   "exAr": "بيظهر في التوظيف وفي العدالة."
  },
  {
   "q": "Non-refoulement means",
   "qAr": "عدم الرد القسري يعني",
   "opts": [
    "refusing education",
    "preventing the return of a refugee to a dangerous country",
    "returning the refugee by force",
    "closing the camps"
   ],
   "optAr": [
    "منع التعليم",
    "منع إعادة اللاجئ لبلد خطر",
    "إعادة اللاجئ قسرياً",
    "إغلاق المخيمات"
   ],
   "a": 1,
   "ex": "An international obligation.",
   "exAr": "التزام دولي."
  },
  {
   "q": "The conflict dilemma is balancing",
   "qAr": "معضلة النزاعات هي التوازن بين",
   "opts": [
    "prices and wages",
    "cities and villages",
    "security and freedom",
    "schools and hospitals"
   ],
   "optAr": [
    "الأسعار والأجور",
    "المدن والقرى",
    "الأمن والحرية",
    "المدارس والمستشفيات"
   ],
   "a": 2,
   "ex": "Neither side cancels the other.",
   "exAr": "مفيش طرف يلغي التاني."
  },
  {
   "q": "The right to the environment is a condition for",
   "qAr": "الحق في البيئة شرط لـ",
   "opts": [
    "the right to vote",
    "the right to own property",
    "the right to travel",
    "the right to life and health"
   ],
   "optAr": [
    "الحق في الانتخاب",
    "الحق في الملكية",
    "الحق في السفر",
    "الحق في الحياة والصحة"
   ],
   "a": 3,
   "ex": "A clean environment protects life and health.",
   "exAr": "البيئة النظيفة بتحمي الحياة والصحة."
  },
  {
   "q": "Enforcement of rights is the responsibility of",
   "qAr": "إنفاذ الحقوق مسؤولية",
   "opts": [
    "international companies",
    "governments first and last",
    "civil society alone",
    "individuals alone"
   ],
   "optAr": [
    "الشركات الدولية",
    "الحكومات أولاً وأخيراً",
    "المجتمع المدني وحده",
    "الأفراد وحدهم"
   ],
   "a": 1,
   "ex": "Civil society watches and presses, but the state enforces.",
   "exAr": "المجتمع المدني بيراقب، والدولة بتنفذ."
  }
 ]
},
"infection-l1": {
 "titleAr": "مكافحة العدوى — المحاضرة 1",
 "detail": "Infection Control, Lecture 1, Defend the Castle: IPC and infection defined, the aims and why it matters, the basic measures, the six links of the chain of infection with direct and indirect transmission, the susceptible host and the malaria cycle",
 "blocks": [
  {
   "t": "lead",
   "en": "Defend the Castle: six gates stand between the germ and the host, and locking one gate stops the attack. What infection prevention and control is, what an infection is, why IPC matters, the basic measures, then the six links of the chain of infection and the malaria cycle that runs through them.",
   "ar": "دافع عن القلعة: ست بوابات بين الجرثومة والعائل، وقفل بوابة واحدة بيوقف الهجوم. يعني إيه منع العدوى ومكافحتها، وإيه هي العدوى، وليه IPC مهم، والإجراءات الأساسية، وبعدها حلقات سلسلة العدوى الستة ودورة الملاريا اللي بتعدي عليها."
  },
  {
   "t": "h",
   "en": "Gate 1: the basics",
   "ar": "البوابة 1: الأساسيات"
  },
  {
   "t": "defs",
   "items": [
    [
     "IPC",
     "منع العدوى ومكافحتها",
     "The systematic approach used to prevent and reduce the transmission of infectious microorganisms",
     "النهج المنظم لمنع وتقليل انتقال الميكروبات المعدية"
    ],
    [
     "Infection",
     "العدوى",
     "A microorganism enters the body, multiplies, and may cause disease",
     "ميكروب بيدخل الجسم ويتكاثر وقد يسبب مرضاً"
    ],
    [
     "Where it enters",
     "منافذ الدخول",
     "The nose, the mouth, the eye, the skin, the blood and the genital tract",
     "الأنف والفم والعين والجلد والدم والجهاز التناسلي"
    ],
    [
     "The course",
     "المقرر",
     "Ten chapters: this introduction and the chain, standard precautions, transmission-based precautions, preventing hospital-acquired infections, and the rest",
     "عشرة فصول: المقدمة والسلسلة، والاحتياطات القياسية، واحتياطات الانتقال، ومنع عدوى المستشفيات، والباقي"
    ]
   ]
  },
  {
   "t": "h",
   "en": "What IPC measures aim to do",
   "ar": "إجراءات منع العدوى بتعمل إيه"
  },
  {
   "t": "steps",
   "items": [
    [
     "Prevent infections before they occur",
     "منع العدوى قبل حدوثها"
    ],
    [
     "Break the chain of infection",
     "كسر سلسلة العدوى"
    ],
    [
     "Reduce the spread of infectious diseases",
     "تقليل انتشار الأمراض المعدية"
    ],
    [
     "Protect healthcare and laboratory personnel",
     "حماية العاملين بالرعاية والمختبرات"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Why it matters",
     "ليه مهم",
     "It reduces morbidity and mortality, prevents outbreaks, lowers healthcare costs, and protects staff",
     "بيقلل المرض والوفيات، وبيمنع الفاشيات، وبيقلل التكاليف، وبيحمي العاملين"
    ],
    [
     "The basic measures",
     "الإجراءات الأساسية",
     "Hand hygiene · personal protective equipment · cleaning, disinfection and sterilisation · safe handling of sharps",
     "نظافة اليدين · معدات الوقاية الشخصية · التنظيف والتطهير والتعقيم · التعامل الآمن مع الأدوات الحادة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Gate 2: the six links",
   "ar": "البوابة 2: الحلقات الستة"
  },
  {
   "t": "steps",
   "items": [
    [
     "Infectious agent: the microorganism that causes the infection, such as bacteria, viruses, fungi or parasites",
     "العامل المعدي: الميكروب المسبب، زي البكتيريا والفيروسات والفطريات والطفيليات"
    ],
    [
     "Reservoir: where the germ normally lives and multiplies, such as humans, animals, water, soil, food, plants and surfaces",
     "المستودع: مكان معيشة الجرثومة وتكاثرها، زي الإنسان والحيوان والماء والتربة والغذاء والنبات والأسطح"
    ],
    [
     "Portal of exit: how it leaves the reservoir, such as respiratory secretions, blood, saliva, urine and skin",
     "منفذ الخروج: خروجها من المستودع، زي إفرازات الجهاز التنفسي والدم واللعاب والبول والجلد"
    ],
    [
     "Mode of transmission: how it moves from the source to another person, directly or indirectly",
     "طريقة الانتقال: من المصدر لشخص تاني، مباشرة أو غير مباشرة"
    ],
    [
     "Portal of entry: how it enters a new host, such as the respiratory tract, mouth, nose, eyes, broken skin and the genitourinary tract",
     "منفذ الدخول: دخولها لعائل جديد، زي الجهاز التنفسي والفم والأنف والعين والجلد المتشقق والجهاز البولي التناسلي"
    ],
    [
     "Susceptible host: the person at risk of infection",
     "العائل القابل للعدوى: الشخص المعرض للإصابة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Transmission, direct and indirect",
   "ar": "الانتقال المباشر وغير المباشر"
  },
  {
   "t": "cmp",
   "head": [
    "Direct",
    "Indirect"
   ],
   "headAr": [
    "مباشر",
    "غير مباشر"
   ],
   "rows": [
    [
     "Skin contact, kissing, sexual intercourse",
     "Airborne, vehicle-borne and vector-borne",
     "ملامسة الجلد والتقبيل والجماع",
     "محمول بالهواء أو بوسيط أو بناقل"
    ],
    [
     "Droplets over a short distance from talking, coughing or sneezing: influenza, pneumonia",
     "Through contaminated objects, water, food or insects",
     "رشاشات لمسافة قصيرة من الكلام أو الكحة أو العطس: الإنفلونزا والالتهاب الرئوي",
     "عن طريق أشياء ملوثة أو ماء أو غذاء أو حشرات"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Who is susceptible",
     "مين القابل للعدوى",
     "Susceptibility is affected by age, immunity, underlying conditions, nutrition and vaccination status",
     "القابلية بتتأثر بالعمر والمناعة والأمراض المزمنة والتغذية وحالة التطعيم"
    ],
    [
     "The malaria cycle",
     "دورة الملاريا",
     "An infected mosquito bites, an infected person, infected liver cells, infected red blood cells, then a second mosquito takes it on",
     "بعوضة مصابة تلسع، وشخص مصاب، وخلايا كبد مصابة، وخلايا دم حمراء مصابة، ثم بعوضة تانية تاخدها"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "You do not need to break every link: one locked gate is enough to stop the chain, and that is why hand hygiene alone prevents so much.",
   "ar": "مش محتاج تكسر كل حلقة: بوابة واحدة مقفولة كفاية لإيقاف السلسلة، وعشان كده نظافة اليدين لوحدها بتمنع كتير."
  }
 ],
 "mistakes": [
  [
   "Mixing the reservoir with the host",
   "The reservoir is where the germ lives; the host is who it infects.",
   "المستودع مكان معيشة الجرثومة، والعائل هو اللي بتصيبه."
  ],
  [
   "Calling droplets airborne",
   "Droplets travel a short distance; airborne is indirect.",
   "الرشاشات لمسافة قصيرة، والمحمول بالهواء غير مباشر."
  ],
  [
   "Forgetting the portal of exit",
   "The chain has six links, and exit is the third.",
   "السلسلة ست حلقات، والخروج التالتة."
  ],
  [
   "Thinking every link must be broken",
   "One broken link stops the chain.",
   "حلقة واحدة مكسورة بتوقف السلسلة."
  ],
  [
   "Treating infection as exposure only",
   "Infection needs entry, multiplication, and may cause disease.",
   "العدوى دخول وتكاثر وقد تسبب مرضاً."
  ],
  [
   "Assuming everyone is equally susceptible",
   "Age, immunity, chronic disease, nutrition and vaccination change it.",
   "العمر والمناعة والأمراض والتغذية والتطعيم بتغيّرها."
  ]
 ],
 "flash": [
  [
   "What is IPC?",
   "إيه هو منع العدوى ومكافحتها؟",
   "A systematic approach to prevent and reduce the transmission of infectious microorganisms.",
   "نهج منظم لمنع وتقليل انتقال الميكروبات المعدية."
  ],
  [
   "What are the six links?",
   "إيه الحلقات الستة؟",
   "Agent, reservoir, exit, transmission, entry, susceptible host.",
   "العامل، والمستودع، والخروج، والانتقال، والدخول، والعائل القابل."
  ],
  [
   "What are the basic IPC measures?",
   "إيه الإجراءات الأساسية؟",
   "Hand hygiene, PPE, cleaning and sterilisation, safe sharps.",
   "نظافة اليدين، والوقاية الشخصية، والتعقيم، والأدوات الحادة."
  ],
  [
   "What is a reservoir?",
   "إيه هو المستودع؟",
   "Where the germ lives and multiplies: humans, animals, water, soil, food.",
   "مكان معيشة الجرثومة: إنسان وحيوان وماء وتربة وغذاء."
  ],
  [
   "Direct or indirect: droplets?",
   "الرشاشات مباشر ولا غير مباشر؟",
   "Direct, over a short distance.",
   "مباشر، لمسافة قصيرة."
  ],
  [
   "What drives susceptibility?",
   "إيه اللي بيحدد القابلية؟",
   "Age, immunity, chronic disease, nutrition and vaccination.",
   "العمر والمناعة والأمراض المزمنة والتغذية والتطعيم."
  ]
 ],
 "quiz": [
  {
   "q": "The chain of infection has",
   "qAr": "سلسلة العدوى فيها",
   "opts": [
    "five links",
    "eight links",
    "six links",
    "four links"
   ],
   "optAr": [
    "خمس حلقات",
    "تمان حلقات",
    "ست حلقات",
    "أربع حلقات"
   ],
   "a": 2,
   "ex": "Agent, reservoir, exit, transmission, entry, host.",
   "exAr": "العامل والمستودع والخروج والانتقال والدخول والعائل."
  },
  {
   "q": "Where the germ lives and multiplies is the",
   "qAr": "مكان معيشة الجرثومة وتكاثرها هو",
   "opts": [
    "susceptible host",
    "mode of transmission",
    "portal of entry",
    "reservoir"
   ],
   "optAr": [
    "العائل القابل",
    "طريقة الانتقال",
    "منفذ الدخول",
    "المستودع"
   ],
   "a": 3,
   "ex": "The second link.",
   "exAr": "الحلقة التانية."
  },
  {
   "q": "Droplets from a cough travel",
   "qAr": "الرشاشات من الكحة بتنتقل",
   "opts": [
    "through the air indirectly",
    "by insects",
    "by food",
    "a short distance, directly"
   ],
   "optAr": [
    "بالهواء غير مباشرة",
    "بالحشرات",
    "بالغذاء",
    "مسافة قصيرة، مباشرة"
   ],
   "a": 3,
   "ex": "Droplet spread is a direct mode.",
   "exAr": "الرشاشات طريقة مباشرة."
  },
  {
   "q": "Which is a basic IPC measure?",
   "qAr": "أنهي واحد إجراء أساسي؟",
   "opts": [
    "hand hygiene",
    "surgery",
    "prescribing antibiotics",
    "radiography"
   ],
   "optAr": [
    "نظافة اليدين",
    "الجراحة",
    "وصف المضادات",
    "الأشعة"
   ],
   "a": 0,
   "ex": "Hands are the first defence.",
   "exAr": "اليدين أول دفاع."
  },
  {
   "q": "IPC reduces",
   "qAr": "منع العدوى بيقلل",
   "opts": [
    "staff numbers",
    "morbidity, mortality, outbreaks and costs",
    "laboratory tests only",
    "hospital beds"
   ],
   "optAr": [
    "عدد العاملين",
    "المرض والوفيات والفاشيات والتكاليف",
    "تحاليل المختبر فقط",
    "الأسرّة"
   ],
   "a": 1,
   "ex": "Illness, death, outbreaks and cost.",
   "exAr": "المرض والوفاة والفاشيات والتكلفة."
  },
  {
   "q": "Susceptibility is affected by",
   "qAr": "القابلية للعدوى بتتأثر بـ",
   "opts": [
    "the hospital name",
    "the colour of the room",
    "the day of the week",
    "age, immunity, chronic disease, nutrition and vaccination"
   ],
   "optAr": [
    "اسم المستشفى",
    "لون الغرفة",
    "يوم الأسبوع",
    "العمر والمناعة والأمراض المزمنة والتغذية والتطعيم"
   ],
   "a": 3,
   "ex": "Those five factors decide the host.",
   "exAr": "الخمس عوامل بيحددوا العائل."
  }
 ]
},
"infection-l2": {
 "titleAr": "مكافحة العدوى — المحاضرة 2",
 "detail": "Infection Control, Lecture 2, the deep dive into standard precautions: hand hygiene and its moments, PPE and its principles, respiratory hygiene and safe injections, cleaning, disinfection and sterilisation with the sterilisation chart, and blood, body fluids and waste",
 "blocks": [
  {
   "t": "lead",
   "en": "Deep dive into standard precautions: the measures that apply to every patient whether or not infection is known. Hand hygiene and its moments, PPE and its principles, respiratory hygiene and safe injections, the cleaning-disinfection-sterilisation ladder with its sterilisation chart, and blood, body fluids and waste.",
   "ar": "غوص في الاحتياطات القياسية: الإجراءات اللي بتتطبق على كل مريض سواء العدوى معروفة أو مش معروفة. نظافة اليدين ولحظاتها، ومعدات الوقاية ومبادئها، ونظافة التنفس والحقن الآمن، وسلّم التنظيف والتطهير والتعقيم بجدول التعقيم، والدم وسوائل الجسم والمخلفات."
  },
  {
   "t": "h",
   "en": "Stop 1: standard precautions and hand hygiene",
   "ar": "المحطة 1: الاحتياطات القياسية ونظافة اليدين"
  },
  {
   "t": "defs",
   "items": [
    [
     "Standard precautions",
     "الاحتياطات القياسية",
     "The basic infection prevention measures that apply to ALL patients, whether or not infection is known or suspected",
     "إجراءات منع العدوى الأساسية اللي بتتطبق على كل المرضى، سواء العدوى معروفة أو مشتبه بها أو لا"
    ],
    [
     "The four pillars",
     "الأعمدة الأربعة",
     "Hand hygiene · PPE · safe handling of medical equipment · environmental cleaning",
     "نظافة اليدين · معدات الوقاية · التعامل الآمن مع الأدوات · نظافة البيئة"
    ],
    [
     "The main components",
     "المكونات الرئيسية",
     "Hand hygiene, PPE, respiratory hygiene, safe injection practices and sharps safety, cleaning and disinfection, and waste management",
     "نظافة اليدين، ومعدات الوقاية، ونظافة التنفس، والحقن الآمن والأدوات الحادة، والتنظيف والتطهير، وإدارة المخلفات"
    ],
    [
     "Hand hygiene",
     "نظافة اليدين",
     "Cleaning the hands to remove or kill microorganisms: one of the most important measures against spread",
     "تنظيف اليدين لإزالة أو قتل الميكروبات: من أهم الإجراءات ضد الانتشار"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Before and after contact with a patient",
     "قبل وبعد ملامسة المريض"
    ],
    [
     "Before a clean or aseptic procedure",
     "قبل إجراء نظيف أو معقم"
    ],
    [
     "After contact with blood or body fluids",
     "بعد ملامسة الدم أو سوائل الجسم"
    ],
    [
     "After contact with the patient's surroundings",
     "بعد ملامسة محيط المريض"
    ]
   ]
  },
  {
   "t": "defs",
   "items": [
    [
     "Alcohol-based hand rub",
     "معقم اليدين الكحولي",
     "Preferred when the hands are not visibly dirty",
     "الأفضل لما اليدين مش متسختين بشكل واضح"
    ],
    [
     "Soap and water",
     "الماء والصابون",
     "Wet, soap, rub palms, backs, between fingers and under nails, then rinse and dry",
     "بلل، وصابون، وافرك الراحتين والظهر وبين الأصابع وتحت الأظافر، ثم اشطف وجفف"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Stop 2: PPE",
   "ar": "المحطة 2: معدات الوقاية"
  },
  {
   "t": "defs",
   "items": [
    [
     "PPE",
     "معدات الوقاية الشخصية",
     "Clothing or equipment worn to protect healthcare workers, laboratory staff and patients from exposure",
     "ملابس أو معدات بتُلبس لحماية العاملين بالرعاية والمختبرات والمرضى من التعرض"
    ],
    [
     "Gloves and masks",
     "القفازات والكمامات",
     "Gloves protect the hands from blood, body fluids, microorganisms and contaminated material; masks protect the mouth and nose",
     "القفازات بتحمي اليدين من الدم والسوائل والميكروبات والمواد الملوثة، والكمامة بتحمي الفم والأنف"
    ],
    [
     "Eye and face protection",
     "حماية العين والوجه",
     "Safety glasses or goggles protect the eyes from splashes and droplets; face shields protect the face and eyes together",
     "النظارات الواقية بتحمي العين من التناثر والرذاذ، وواقي الوجه بيحمي الوجه والعينين مع بعض"
    ],
    [
     "The full kit",
     "الطقم الكامل",
     "Cap, eye protection, mask or respirator, gown or apron, gloves, and boots or shoe covers",
     "غطاء رأس، وحماية عين، وكمامة أو كمامة تنفسية، ومعطف أو مريلة، وقفازات، وحذاء أو أغطية حذاء"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Select the PPE according to the risk of exposure",
     "اختر المعدات حسب خطر التعرض"
    ],
    [
     "Put it on correctly before exposure",
     "ارتدها بشكل صحيح قبل التعرض"
    ],
    [
     "Avoid touching the outer surface while removing it",
     "تجنب لمس السطح الخارجي أثناء الخلع"
    ],
    [
     "Remove it carefully and perform hand hygiene after",
     "اخلعها بعناية ونظّف يديك بعدها"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Stop 3: respiratory hygiene and safe injections",
   "ar": "المحطة 3: نظافة التنفس والحقن الآمن"
  },
  {
   "t": "defs",
   "items": [
    [
     "Respiratory hygiene",
     "نظافة الجهاز التنفسي",
     "Cover the mouth and nose when coughing or sneezing, with a tissue or the bent elbow, put the tissue in the bin, then decontaminate the hands",
     "غطِّ الفم والأنف عند الكحة أو العطس بمنديل أو بثنية الكوع، وارمِ المنديل في السلة، ثم نظّف يديك"
    ],
    [
     "Safe injection: do",
     "الحقن الآمن: افعل",
     "Prepare each injection in a clean dedicated area, and use a new sterile syringe and needle for every injection",
     "جهّز كل حقنة في منطقة نظيفة مخصصة، واستخدم سرنجة وإبرة معقمتين جديدتين لكل حقنة"
    ],
    [
     "Safe injection: do not",
     "الحقن الآمن: لا تفعل",
     "Do not give an injection when the oral route is appropriate, and never re-use syringes or needles",
     "متعطيش حقنة لما الفموي مناسب، ومتعد استخدام السرنجات أو الإبر"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Stop 4: cleaning, disinfection, sterilisation",
   "ar": "المحطة 4: التنظيف والتطهير والتعقيم"
  },
  {
   "t": "defs",
   "items": [
    [
     "Cleaning",
     "التنظيف",
     "Removes dirt and organic matter from equipment and surfaces",
     "بيزيل الأوساخ والمواد العضوية من الأدوات والأسطح"
    ],
    [
     "Sanitisation",
     "التطهير الصحي",
     "Reduces the number of bacteria in a specific period of time",
     "بيقلل عدد البكتيريا في مدة محددة"
    ],
    [
     "Disinfection",
     "التطهير",
     "Kills many or most pathogenic microorganisms, but not always all of them and not the spores",
     "بيقتل معظم الميكروبات الممرضة، لكن مش دايماً كلها ولا الجراثيم المتبوغة"
    ],
    [
     "Sterilisation",
     "التعقيم",
     "Destroys or eliminates ALL forms of microbial life, including bacterial spores: the deepest clean",
     "بيدمّر أو بيزيل كل أشكال الحياة الميكروبية، بما فيها الجراثيم المتبوغة: أعمق نظافة"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Method",
    "Conditions"
   ],
   "headAr": [
    "الطريقة",
    "الشروط"
   ],
   "rows": [
    [
     "Moist heat (autoclave)",
     "121 °C for 15 minutes, kills spores",
     "حرارة رطبة (أوتوكلاف)",
     "121 درجة لمدة 15 دقيقة، بتقتل الجراثيم المتبوغة"
    ],
    [
     "Dry heat (hot air oven)",
     "160 to 170 °C for 2 hours",
     "حرارة جافة (فرن هوائي)",
     "160 لـ170 درجة لمدة ساعتين"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Stop 5: blood, body fluids and waste",
   "ar": "المحطة 5: الدم والسوائل والمخلفات"
  },
  {
   "t": "defs",
   "items": [
    [
     "The rule",
     "القاعدة",
     "Treat blood and certain body fluids as potentially infectious, and gear up before contact",
     "تعامل مع الدم وسوائل معينة كأنها معدية محتملة، وارتدِ معداتك قبل التعامل"
    ],
    [
     "Body fluids",
     "سوائل الجسم",
     "Blood, saliva, sweat, tears, urine, stool and others",
     "الدم واللعاب والعرق والدموع والبول والبراز وغيرها"
    ],
    [
     "Waste management",
     "إدارة المخلفات",
     "Healthcare and laboratory waste must be segregated, handled, transported, treated and disposed of properly to prevent infection and environmental contamination",
     "مخلفات الرعاية والمعامل لازم تتفرز وتُتعامل وتُنقل وتُعالج وتُتخلص منها بشكل صحيح لمنع العدوى والتلوث البيئي"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Standard precautions are not for suspected cases only: they apply to every patient, every time, because the risk is assumed before it is known.",
   "ar": "الاحتياطات القياسية مش للحالات المشتبه بها بس: بتتطبق على كل مريض وكل مرة، لأن الخطر بيتفترض قبل ما يتعرف."
  }
 ],
 "mistakes": [
  [
   "Applying standard precautions only to known cases",
   "They apply to all patients, every time.",
   "بتتطبق على كل المرضى وكل مرة."
  ],
  [
   "Using alcohol rub on visibly dirty hands",
   "Soap and water is for visibly soiled hands.",
   "الماء والصابون لليدين المتسختين بشكل واضح."
  ],
  [
   "Re-using a needle or syringe",
   "A new sterile syringe and needle for every injection.",
   "سرنجة وإبرة معقمتين جديدتين لكل حقنة."
  ],
  [
   "Calling disinfection sterilisation",
   "Disinfection kills most germs; sterilisation kills all, including spores.",
   "التطهير بيقتل معظم، والتعقيم بيقتل الكل حتى الجراثيم المتبوغة."
  ],
  [
   "Skipping hand hygiene after removing PPE",
   "Remove carefully, then clean the hands.",
   "اخلع بعناية ثم نظّف يديك."
  ],
  [
   "Treating body fluids as harmless",
   "Treat blood and certain fluids as potentially infectious.",
   "الدم وسوائل معينة معدية محتملة."
  ]
 ],
 "flash": [
  [
   "To whom do standard precautions apply?",
   "الاحتياطات القياسية بتتطبق على مين؟",
   "All patients, whether infection is known or not.",
   "كل المرضى، سواء العدوى معروفة أو لا."
  ],
  [
   "When is alcohol rub preferred?",
   "امتى المعقم الكحولي أفضل؟",
   "When the hands are not visibly dirty.",
   "لما اليدين مش متسختين بشكل واضح."
  ],
  [
   "What are the four PPE principles?",
   "إيه مبادئ الوقاية الأربعة؟",
   "Choose by risk, wear before exposure, avoid the outer surface, remove and clean hands.",
   "اختر حسب الخطر، والبس قبل التعرض، وتجنب السطح الخارجي، واخلع ونظّف يديك."
  ],
  [
   "What does sterilisation kill?",
   "التعقيم بيقتل إيه؟",
   "All microbial life, including bacterial spores.",
   "كل الحياة الميكروبية، حتى الجراثيم المتبوغة."
  ],
  [
   "Autoclave conditions?",
   "شروط الأوتوكلاف؟",
   "121 °C for 15 minutes.",
   "121 درجة لمدة 15 دقيقة."
  ],
  [
   "What is the blood rule?",
   "إيه قاعدة الدم؟",
   "Treat it as potentially infectious and gear up first.",
   "اعتبره معدي محتمل وارتدِ معداتك الأول."
  ]
 ],
 "quiz": [
  {
   "q": "Standard precautions apply to",
   "qAr": "الاحتياطات القياسية بتتطبق على",
   "opts": [
    "all patients",
    "suspected cases only",
    "staff only",
    "known infections only"
   ],
   "optAr": [
    "كل المرضى",
    "الحالات المشتبه بها فقط",
    "العاملين فقط",
    "العدوى المعروفة فقط"
   ],
   "a": 0,
   "ex": "Every patient, every time.",
   "exAr": "كل مريض وكل مرة."
  },
  {
   "q": "Hand hygiene is needed",
   "qAr": "نظافة اليدين مطلوبة",
   "opts": [
    "after shifts only",
    "before and after patient contact",
    "once a day",
    "when hands look dirty only"
   ],
   "optAr": [
    "بعد الوردية فقط",
    "قبل وبعد ملامسة المريض",
    "مرة في اليوم",
    "لما اليدين يبانوا متسختين بس"
   ],
   "a": 1,
   "ex": "Before and after contact, before aseptic work, after fluids.",
   "exAr": "قبل وبعد الملامسة، وقبل الإجراء المعقم، وبعد السوائل."
  },
  {
   "q": "Alcohol-based hand rub is preferred when",
   "qAr": "المعقم الكحولي أفضل لما",
   "opts": [
    "hands are not visibly dirty",
    "hands are soiled with blood",
    "there is no soap",
    "gloves are worn"
   ],
   "optAr": [
    "اليدين مش متسختين بشكل واضح",
    "اليدين فيها دم",
    "مفيش صابون",
    "فيه قفازات"
   ],
   "a": 0,
   "ex": "Visible dirt needs soap and water.",
   "exAr": "الوسخ الواضح محتاج ماء وصابون."
  },
  {
   "q": "Sterilisation destroys",
   "qAr": "التعقيم بيدمّر",
   "opts": [
    "most germs only",
    "all microbial life including spores",
    "bacteria only",
    "dirt only"
   ],
   "optAr": [
    "معظم الجراثيم فقط",
    "كل الحياة الميكروبية حتى الجراثيم المتبوغة",
    "البكتيريا فقط",
    "الأوساخ فقط"
   ],
   "a": 1,
   "ex": "Nothing survives sterilisation.",
   "exAr": "مفيش حاجة بتنجو من التعقيم."
  },
  {
   "q": "The autoclave works at",
   "qAr": "الأوتوكلاف بيشتغل على",
   "opts": [
    "100 °C for 5 minutes",
    "60 °C for an hour",
    "160 °C for 2 hours",
    "121 °C for 15 minutes"
   ],
   "optAr": [
    "100 درجة لمدة 5 دقايق",
    "60 درجة لمدة ساعة",
    "160 درجة لمدة ساعتين",
    "121 درجة لمدة 15 دقيقة"
   ],
   "a": 3,
   "ex": "Moist heat, 121 for 15 minutes.",
   "exAr": "حرارة رطبة 121 لمدة 15 دقيقة."
  },
  {
   "q": "For every injection you must use",
   "qAr": "لكل حقنة لازم تستخدم",
   "opts": [
    "a disinfected needle",
    "whichever is available",
    "the same syringe",
    "a new sterile needle and syringe"
   ],
   "optAr": [
    "إبرة مطهرة",
    "اللي متاح",
    "نفس السرنجة",
    "إبرة وسرنجة معقمتين جديدتين"
   ],
   "a": 3,
   "ex": "Never reuse.",
   "exAr": "ممنوع إعادة الاستخدام."
  }
 ]
},
"infection-l3": {
 "titleAr": "مكافحة العدوى — المحاضرة 3",
 "detail": "Infection Control, Lecture 3, Isolation Airport: transmission-based precautions as extra measures, contact precautions for touch with scabies as the example, droplet precautions for coughs with influenza, and airborne precautions with N95 for tuberculosis and measles",
 "blocks": [
  {
   "t": "lead",
   "en": "Isolation Airport: three gates, each with its own gear. Transmission-based precautions are the extra measures for patients known or suspected to carry specific microorganisms, added on top of standard precautions: contact for touch, droplet for coughs and sneezes, and airborne for what floats.",
   "ar": "مطار العزل: ثلاث بوابات ولكل واحدة معداتها. احتياطات الانتقال هي إجراءات إضافية للمرضى المعروف أو المشتبه في إصابتهم بميكروبات معينة، وتتضاف فوق الاحتياطات القياسية: تلامس للمس، ورذاذ للكحة والعطس، وهواء لللي بيفضل معلق."
  },
  {
   "t": "h",
   "en": "Boarding: the basics",
   "ar": "الصعود: الأساسيات"
  },
  {
   "t": "defs",
   "items": [
    [
     "Transmission-based precautions",
     "احتياطات الانتقال",
     "Extra measures for patients known or suspected to be infected with specific microorganisms, used in addition to standard precautions",
     "إجراءات إضافية للمرضى المعروف أو المشتبه في إصابتهم بميكروبات معينة، وتُستخدم بالإضافة للاحتياطات القياسية"
    ],
    [
     "The three types",
     "الأنواع التلاتة",
     "Contact, droplet and airborne",
     "تلامس، ورذاذ، وهواء"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Gate 1: contact precautions",
   "ar": "البوابة 1: احتياطات التلامس"
  },
  {
   "t": "defs",
   "items": [
    [
     "What it stops",
     "بتمنع إيه",
     "Germs that travel by touch",
     "الجراثيم اللي بتنتقل باللمس"
    ],
    [
     "The gear",
     "المعدات",
     "Gown and gloves, with hand hygiene before and after contact",
     "معطف وقفازات، مع نظافة اليدين قبل وبعد الملامسة"
    ],
    [
     "Example",
     "مثال",
     "Scabies",
     "الجرب"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Gate 2: droplet precautions",
   "ar": "البوابة 2: احتياطات الرذاذ"
  },
  {
   "t": "defs",
   "items": [
    [
     "What it stops",
     "بتمنع إيه",
     "The droplets produced by coughing and sneezing",
     "الرذاذ الناتج عن الكحة والعطس"
    ],
    [
     "The gear",
     "المعدات",
     "A surgical mask plus eye protection, then gown and gloves if needed",
     "كمامة جراحية مع حماية للعين، ثم معطف وقفازات عند الحاجة"
    ],
    [
     "The four steps on the poster",
     "الخطوات الأربع على الملصق",
     "Wear a mask and eye protection · keep a distance of six feet · give the patient a mask · use a private room",
     "ارتدِ كمامة وحماية عين · حافظ على مسافة ستة أقدام · ادي المريض كمامة · استخدم غرفة خاصة"
    ],
    [
     "Example",
     "مثال",
     "Influenza",
     "الإنفلونزا"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Gate 3: airborne precautions",
   "ar": "البوابة 3: احتياطات الهواء"
  },
  {
   "t": "defs",
   "items": [
    [
     "What it stops",
     "بتمنع إيه",
     "Microorganisms that can stay suspended in the air",
     "الميكروبات اللي ممكن تفضل معلقة في الهوا"
    ],
    [
     "The gear",
     "المعدات",
     "A fit-tested N95 respirator first, then eye protection, gown and gloves as needed",
     "كمامة N95 مختبرة المقاس الأول، ثم حماية العين ومعطف وقفازات حسب الحاجة"
    ],
    [
     "The room",
     "الغرفة",
     "The door stays closed, and hand hygiene always comes first",
     "الباب يفضل مقفول، ونظافة اليدين دايمًا الأول"
    ],
    [
     "Examples",
     "أمثلة",
     "Tuberculosis and measles",
     "الدرن والحصبة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Compare the three gates",
   "ar": "قارن بين البوابات التلاتة"
  },
  {
   "t": "cmp",
   "head": [
    "Contact and droplet",
    "Airborne"
   ],
   "headAr": [
    "التلامس والرذاذ",
    "الهواء"
   ],
   "rows": [
    [
     "Gown and gloves · surgical mask with eye protection",
     "Fit-tested N95 respirator, door closed",
     "معطف وقفازات · كمامة جراحية مع حماية عين",
     "كمامة N95 مختبرة، وباب مقفول"
    ],
    [
     "Scabies · influenza",
     "Tuberculosis · measles",
     "الجرب · الإنفلونزا",
     "الدرن · الحصبة"
    ]
   ]
  },
  {
   "t": "steps",
   "items": [
    [
     "Contact: gown and gloves",
     "التلامس: معطف وقفازات"
    ],
    [
     "Droplet: mask and eye protection, plus the contact gear",
     "الرذاذ: كمامة وحماية عين، مع معدات التلامس"
    ],
    [
     "Airborne: N95 first, then eye protection, gown and gloves",
     "الهواء: N95 أولاً، ثم حماية العين والمعطف والقفازات"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Transmission-based precautions never replace standard precautions: they are added on top, and hand hygiene still comes first at every gate.",
   "ar": "احتياطات الانتقال مبتلغي الاحتياطات القياسية: بتتضاف فوقها، ونظافة اليدين برضه الأول في كل بوابة."
  }
 ],
 "mistakes": [
  [
   "Using transmission precautions instead of standard ones",
   "They are added on top of standard precautions.",
   "بتتضاف فوق الاحتياطات القياسية."
  ],
  [
   "Wearing a surgical mask for tuberculosis",
   "Airborne needs a fit-tested N95.",
   "الهواء محتاج N95 مختبرة المقاس."
  ],
  [
   "Keeping the door open in airborne isolation",
   "The door stays closed.",
   "الباب يفضل مقفول."
  ],
  [
   "Treating scabies as droplet",
   "Scabies is contact: gown and gloves.",
   "الجرب تلامس: معطف وقفازات."
  ],
  [
   "Forgetting the patient's own mask",
   "In droplet precautions the patient gets a mask too.",
   "في الرذاذ المريض بياخد كمامة كمان."
  ],
  [
   "Skipping hand hygiene when gloved",
   "Hand hygiene before and after contact, gloves or not.",
   "نظافة اليدين قبل وبعد الملامسة، بالقفاز أو بدونه."
  ]
 ],
 "flash": [
  [
   "When are transmission-based precautions used?",
   "امتى تُستخدم احتياطات الانتقال؟",
   "For patients known or suspected to carry specific microorganisms, in addition to standard precautions.",
   "للمرضى المعروف أو المشتبه فيهم، بالإضافة للقياسات."
  ],
  [
   "What gear for contact?",
   "إيه معدات التلامس؟",
   "Gown and gloves.",
   "معطف وقفازات."
  ],
  [
   "What gear for droplet?",
   "إيه معدات الرذاذ؟",
   "Surgical mask and eye protection.",
   "كمامة جراحية وحماية عين."
  ],
  [
   "What gear for airborne?",
   "إيه معدات الهواء؟",
   "A fit-tested N95 respirator.",
   "كمامة N95 مختبرة المقاس."
  ],
  [
   "What is the droplet distance?",
   "مسافة الرذاذ كام؟",
   "Six feet.",
   "ستة أقدام."
  ],
  [
   "Which diseases are airborne?",
   "أنهي أمراض هوائية؟",
   "Tuberculosis and measles.",
   "الدرن والحصبة."
  ]
 ],
 "quiz": [
  {
   "q": "Transmission-based precautions are",
   "qAr": "احتياطات الانتقال",
   "opts": [
    "extra measures on top of standard precautions",
    "only for staff",
    "a replacement for standard precautions",
    "for all patients always"
   ],
   "optAr": [
    "إجراءات إضافية فوق القياسية",
    "للعاملين فقط",
    "بديل للقياسات القياسية",
    "لكل المرضى دايماً"
   ],
   "a": 0,
   "ex": "Extra, not instead.",
   "exAr": "إضافية مش بديل."
  },
  {
   "q": "Contact precautions use",
   "qAr": "احتياطات التلامس بتستخدم",
   "opts": [
    "a face shield only",
    "no PPE",
    "N95 respirator",
    "gown and gloves"
   ],
   "optAr": [
    "واقي وجه فقط",
    "مفيش معدات",
    "كمامة N95",
    "معطف وقفازات"
   ],
   "a": 3,
   "ex": "Touch spread needs gown and gloves.",
   "exAr": "الانتقال باللمس محتاج معطف وقفازات."
  },
  {
   "q": "Scabies requires",
   "qAr": "الجرب محتاج",
   "opts": [
    "contact precautions",
    "droplet precautions",
    "airborne precautions",
    "no precautions"
   ],
   "optAr": [
    "احتياطات تلامس",
    "احتياطات رذاذ",
    "احتياطات هواء",
    "مفيش احتياطات"
   ],
   "a": 0,
   "ex": "It spreads by touch.",
   "exAr": "بينتقل باللمس."
  },
  {
   "q": "Droplet precautions include",
   "qAr": "احتياطات الرذاذ فيها",
   "opts": [
    "N95 only",
    "gown only",
    "closed door only",
    "surgical mask and eye protection"
   ],
   "optAr": [
    "N95 بس",
    "معطف بس",
    "باب مقفول بس",
    "كمامة جراحية وحماية عين"
   ],
   "a": 3,
   "ex": "Mask and eyes, plus contact gear if needed.",
   "exAr": "كمامة وعين، ومعدات التلامس عند الحاجة."
  },
  {
   "q": "Tuberculosis requires",
   "qAr": "الدرن محتاج",
   "opts": [
    "contact precautions only",
    "droplet precautions only",
    "airborne precautions with a fit-tested N95",
    "standard precautions only"
   ],
   "optAr": [
    "تلامس فقط",
    "رذاذ فقط",
    "احتياطات هواء بكمامة N95 مختبرة",
    "قياسية فقط"
   ],
   "a": 2,
   "ex": "It stays suspended in the air.",
   "exAr": "بيفضل معلق في الهوا."
  },
  {
   "q": "In droplet precautions the patient",
   "qAr": "في احتياطات الرذاذ المريض",
   "opts": [
    "leaves the door open",
    "is given a mask too",
    "needs no mask",
    "shares a room"
   ],
   "optAr": [
    "يسيب الباب مفتوح",
    "بياخد كمامة كمان",
    "مش محتاج كمامة",
    "بيشارك الغرفة"
   ],
   "a": 1,
   "ex": "The patient's mask cuts the source.",
   "exAr": "كمامة المريض بتقلل المصدر."
  }
 ]
},
"infection-l5": {
 "titleAr": "مكافحة العدوى — المحاضرة 5",
 "detail": "Infection Control, Lecture 5, the summit climb: healthcare-associated infections defined, CAUTI with symptoms and prevention, CLABSI with its four sites, evaluation and mandatory removal, the three layers of surgical site infection, and hospital-acquired pneumonia with VAP",
 "blocks": [
  {
   "t": "lead",
   "en": "Summit climb: four peaks of healthcare-associated infections. What an HAI is, then CAUTI with its symptoms and prevention, CLABSI with its four insertion sites, evaluation and the rule that the line comes out, the three layers of surgical site infection, and hospital-acquired pneumonia with its ventilator subtype.",
   "ar": "صعود القمة: أربع قمم للعدوى المكتسبة من الرعاية الصحية. يعني إيه HAI، وبعدها عدوى القسطرة البولية بأعراضها ووقايتها، وعدوى الخط المركزي بمواضعه الأربعة وتقييمها وقاعدة سحب الخط، وطبقات عدوى الجرح الجراحي التلاتة، والالتهاب الرئوي المكتسب بنوعه المرتبط بالتنفس الصناعي."
  },
  {
   "t": "h",
   "en": "Base camp: what an HAI is",
   "ar": "المعسكر: يعني إيه عدوى مكتسبة"
  },
  {
   "t": "defs",
   "items": [
    [
     "HAI",
     "العدوى المكتسبة من الرعاية الصحية",
     "An infection that patients acquire during or as a result of healthcare",
     "عدوى بيكتسبها المرضى أثناء الرعاية الصحية أو نتيجة لها"
    ],
    [
     "The four common ones",
     "الأربعة الشائعة",
     "CAUTI, CLABSI, SSI and HAP",
     "عدوى القسطرة البولية، والخط المركزي، والجرح الجراحي، والالتهاب الرئوي"
    ],
    [
     "The others on the chart",
     "الباقي على الجدول",
     "Ventilator-associated pneumonia and C. difficile",
     "الالتهاب الرئوي المرتبط بالتنفس الصناعي، والمطثية العسيرة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Peak 1: CAUTI",
   "ar": "القمة 1: عدوى القسطرة البولية"
  },
  {
   "t": "defs",
   "items": [
    [
     "What it is",
     "إيه هي",
     "A urinary tract infection in a patient who has, or recently had, an indwelling urinary catheter",
     "عدوى في المسالك البولية لمريض عنده قسطرة بولية دائمة أو كان عنده حديثاً"
    ],
    [
     "Symptoms",
     "الأعراض",
     "Fever or chills · lower abdominal, pelvic or flank pain · cloudy, foul-smelling or bloody urine",
     "حمى أو قشعريرة · ألم أسفل البطن أو الحوض أو الخاصرة · بول عكر أو كريه الرائحة أو دموي"
    ],
    [
     "Prevention",
     "الوقاية",
     "Insert only when necessary · aseptic technique · closed drainage · bag below the bladder · remove early",
     "لا تدخلها إلا للضرورة · تقنية معقمة · نظام تصريف مغلق · الكيس تحت المثانة · إزالة مبكرة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Peak 2: CLABSI",
   "ar": "القمة 2: عدوى الخط المركزي"
  },
  {
   "t": "defs",
   "items": [
    [
     "What it is",
     "إيه هي",
     "A serious bloodstream infection that occurs when microorganisms enter through a central line",
     "عدوى خطيرة في مجرى الدم بتحصل لما الميكروبات تدخل من الخط المركزي"
    ],
    [
     "The four sites",
     "المواضع الأربعة",
     "Internal jugular in the neck · subclavian · PICC from the arm for weeks or months · femoral",
     "الوداجي الداخلي في الرقبة · تحت الترقوة · PICC من الذراع لأسابيع أو شهور · الفخذي"
    ],
    [
     "Symptoms",
     "الأعراض",
     "Local: redness, swelling and warmth, pain, drainage · systemic: fever and chills, low blood pressure",
     "موضعية: احمرار وتورم ودفء وألم وإفرازات · عامة: حمى وقشعريرة وانخفاض ضغط"
    ],
    [
     "Evaluation",
     "التقييم",
     "Examine the insertion site for local signs, and take blood cultures from the catheter and from a peripheral vein",
     "فحص موضع الإدخال للعلامات الموضعية، ومزارع دم من القسطرة ومن وريد طرفي"
    ],
    [
     "Treatment",
     "العلاج",
     "Antibiotics or antifungals, and removing the catheter immediately, which is mandatory",
     "مضادات حيوية أو مضادات فطرية، وسحب القسطرة فوراً، وده إلزامي"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Peak 3: surgical site infection",
   "ar": "القمة 3: عدوى الجرح الجراحي"
  },
  {
   "t": "defs",
   "items": [
    [
     "Superficial incisional",
     "سطحية في الجرح",
     "Only the skin and subcutaneous tissue of the incision: local redness, warmth, pain or drainage",
     "الجلد والنسيج تحت الجلد في موضع الشق فقط: احمرار ودفء وألم أو إفرازات"
    ],
    [
     "Deep incisional",
     "عميقة في الجرح",
     "Beneath the incision in the deep soft tissues such as the fascia and muscle layers",
     "تحت الشق في الأنسجة الرخوة العميقة زي اللفافة وطبقات العضل"
    ],
    [
     "Organ or space",
     "العضو أو التجويف",
     "Any part other than the incision, opened or manipulated during the operation: peritonitis after colon surgery, or septic arthritis",
     "أي جزء غير الشق، اتفتح أو اتلامس في العملية: التهاب الصفاق بعد جراحة القولون، أو التهاب المفصل الإنتاني"
    ],
    [
     "Prevention",
     "الوقاية",
     "Hand hygiene before surgery, aseptic surgical technique, and cleaning and disinfecting the surgical site",
     "نظافة اليدين قبل الجراحة، وتقنية جراحية معقمة، وتنظيف وتطهير موضع الجراحة"
    ]
   ]
  },
  {
   "t": "h",
   "en": "Peak 4: hospital-acquired pneumonia",
   "ar": "القمة 4: الالتهاب الرئوي المكتسب"
  },
  {
   "t": "defs",
   "items": [
    [
     "HAP",
     "الالتهاب الرئوي المكتسب",
     "A lung infection that develops 48 hours or more after admission to hospital",
     "عدوى رئوية بتظهر بعد 48 ساعة أو أكتر من الدخول للمستشفى"
    ],
    [
     "VAP",
     "المرتبط بالتنفس الصناعي",
     "A very common subtype that occurs in patients on mechanical ventilation",
     "نوع فرعي شائع جداً بيحصل في المرضى على التنفس الصناعي"
    ],
    [
     "Prevention",
     "الوقاية",
     "Hand hygiene before and after patient contact, and appropriate PPE",
     "نظافة اليدين قبل وبعد ملامسة المريض، ومعدات الوقاية المناسبة"
    ]
   ]
  },
  {
   "t": "cmp",
   "head": [
    "Device-related",
    "Procedure-related"
   ],
   "headAr": [
    "مرتبطة بجهاز",
    "مرتبطة بإجراء"
   ],
   "rows": [
    [
     "CAUTI: catheter closed, bag below the bladder, remove early",
     "SSI: aseptic technique, site cleaned and disinfected",
     "القسطرة: نظام مغلق وكيس تحت المثانة وإزالة مبكرة",
     "الجرح: تقنية معقمة وتطهير الموضع"
    ],
    [
     "CLABSI: remove the line immediately",
     "HAP and VAP: hand hygiene and appropriate PPE",
     "الخط المركزي: سحب الخط فوراً",
     "الرئة: نظافة اليدين ومعدات الوقاية"
    ]
   ]
  },
  {
   "t": "warn",
   "en": "Two habits carry most of the prevention: insert a device only when it is necessary, and take it out as early as possible.",
   "ar": "عاداتين بيحملوا معظم الوقاية: متدخلش جهاز غير لما يبقى ضروري، واشيله في أقرب وقت."
  }
 ],
 "mistakes": [
  [
   "Keeping a urinary catheter just in case",
   "Insert only when necessary and remove early.",
   "لا تدخلها إلا للضرورة وأزلها مبكراً."
  ],
  [
   "Leaving the drainage bag above the bladder",
   "The bag stays below the bladder with closed drainage.",
   "الكيس تحت المثانة بنظام مغلق."
  ],
  [
   "Keeping an infected central line",
   "Removal is mandatory in CLABSI.",
   "السحب إلزامي في عدوى الخط المركزي."
  ],
  [
   "Calling every SSI superficial",
   "There are three layers: superficial, deep, and organ or space.",
   "تلات طبقات: سطحية وعميقة وعضو أو تجويف."
  ],
  [
   "Diagnosing HAP on day one",
   "It develops 48 hours or more after admission.",
   "بتظهر بعد 48 ساعة أو أكتر من الدخول."
  ],
  [
   "Treating VAP as a separate disease",
   "It is a common subtype of HAP in ventilated patients.",
   "نوع فرعي من الالتهاب المكتسب في المرضى على التنفس الصناعي."
  ]
 ],
 "flash": [
  [
   "What is an HAI?",
   "إيه هي العدوى المكتسبة؟",
   "An infection acquired during or as a result of healthcare.",
   "عدوى بتُكتسب أثناء الرعاية أو بسببها."
  ],
  [
   "What are the four common HAIs?",
   "إيه الأربعة الشائعة؟",
   "CAUTI, CLABSI, SSI and HAP.",
   "القسطرة والخط المركزي والجرح والالتهاب الرئوي."
  ],
  [
   "How is CAUTI prevented?",
   "إزاي نمنع عدوى القسطرة؟",
   "Insert only when necessary, aseptic technique, closed drainage, bag below the bladder, remove early.",
   "للضرورة فقط، وتقنية معقمة، ونظام مغلق، وكيس تحت المثانة، وإزالة مبكرة."
  ],
  [
   "What are the central line sites?",
   "إيه مواضع الخط المركزي؟",
   "Jugular, subclavian, PICC and femoral.",
   "الوداجي وتحت الترقوة وPICC والفخذي."
  ],
  [
   "What is mandatory in CLABSI?",
   "إيه الإلزامي في عدوى الخط المركزي؟",
   "Removing the catheter immediately.",
   "سحب القسطرة فوراً."
  ],
  [
   "When does HAP appear?",
   "امتى بيظهر الالتهاب الرئوي المكتسب؟",
   "48 hours or more after admission.",
   "بعد 48 ساعة أو أكتر من الدخول."
  ]
 ],
 "quiz": [
  {
   "q": "HAIs are infections acquired",
   "qAr": "العدوى المكتسبة بتُكتسب",
   "opts": [
    "during or as a result of healthcare",
    "at home only",
    "before admission",
    "after discharge only"
   ],
   "optAr": [
    "أثناء الرعاية أو بسببها",
    "في البيت فقط",
    "قبل الدخول",
    "بعد الخروج فقط"
   ],
   "a": 0,
   "ex": "Care is the source.",
   "exAr": "الرعاية هي المصدر."
  },
  {
   "q": "CAUTI relates to",
   "qAr": "عدوى القسطرة البولية مرتبطة بـ",
   "opts": [
    "a surgical incision",
    "a central line",
    "a ventilator",
    "a urinary catheter"
   ],
   "optAr": [
    "شق جراحي",
    "خط مركزي",
    "تنفس صناعي",
    "قسطرة بولية"
   ],
   "a": 3,
   "ex": "The catheter is the device.",
   "exAr": "القسطرة هي الجهاز."
  },
  {
   "q": "In CLABSI, the catheter",
   "qAr": "في عدوى الخط المركزي، القسطرة",
   "opts": [
    "is kept for a week",
    "is flushed only",
    "must be removed immediately",
    "is replaced monthly"
   ],
   "optAr": [
    "تتساب أسبوع",
    "تتشطف بس",
    "لازم تتسحب فوراً",
    "تتغير شهرياً"
   ],
   "a": 2,
   "ex": "Removal is mandatory.",
   "exAr": "السحب إلزامي."
  },
  {
   "q": "Deep incisional SSI involves",
   "qAr": "العدوى العميقة في الجرح بتشمل",
   "opts": [
    "the body cavity",
    "the skin only",
    "the bloodstream",
    "the fascia and muscle layers"
   ],
   "optAr": [
    "تجويف الجسم",
    "الجلد فقط",
    "مجرى الدم",
    "اللفافة وطبقات العضل"
   ],
   "a": 3,
   "ex": "Beneath the incision in deep soft tissue.",
   "exAr": "تحت الشق في الأنسجة الرخوة العميقة."
  },
  {
   "q": "HAP develops after admission by",
   "qAr": "الالتهاب الرئوي المكتسب بيظهر بعد الدخول بـ",
   "opts": [
    "one week exactly",
    "one hour",
    "a month",
    "48 hours or more"
   ],
   "optAr": [
    "أسبوع بالظبط",
    "ساعة",
    "شهر",
    "48 ساعة أو أكتر"
   ],
   "a": 3,
   "ex": "48 hours is the cut-off.",
   "exAr": "48 ساعة هي الحد."
  },
  {
   "q": "VAP occurs in patients",
   "qAr": "المرتبط بالتنفس الصناعي بيحصل في المرضى",
   "opts": [
    "with a central line",
    "with a urinary catheter",
    "after surgery",
    "on mechanical ventilation"
   ],
   "optAr": [
    "بخط مركزي",
    "بقسطرة بولية",
    "بعد الجراحة",
    "على التنفس الصناعي"
   ],
   "a": 3,
   "ex": "Ventilation is the device.",
   "exAr": "التنفس الصناعي هو الجهاز."
  }
 ]
}
};
