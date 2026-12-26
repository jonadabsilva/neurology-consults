/* The chart of the mg case, part 1. Fictional patient. Every value comes from dossiers/mg.facts.md; if they differ, the fact sheet wins.
   Nothing before phase 4 may name the diagnosis. Citations here (before phase 4) are only to papers whose titles do not give it away. */
(function () {
/* his eyes at 17:05: left eye does not turn in fully, right eye does not go up fully; lids 1 mm (right) and 3 mm (left) low */
const EYES = { name: "His eye movements", short: "His eyes", desc: "The left eye stops short turning in. The right eye stops short going up. The pupils are normal and both lids are low, the left more.",
  R: { left: { gain: 1, vel: 1 }, right: { gain: 1, vel: 1 }, rest: 0, up: 0.6, down: 1, lid: 0.1 },
  L: { left: { gain: 1, vel: 1 }, right: { gain: 0.62, vel: 0.95, pulse: 0.55 }, rest: 3, up: 1, down: 1, lid: 0.3 } };

CASEPACK({ id: "mg", rev: 5,

spoilers: ["myasthenia", "myasthenic", "gravis", "thymoma", "thymic", "thymus", "thymectomy", "acetylcholine receptor", "AChR", "cholinesterase", "pyridostigmine", "MuSK", "MG-ADL", "QMG", "mediastinal mass"],

footer: "Consult · 7 West",

row: {
  bed: "7W 14", title: "Three spells, three clear scans",
  cc: "Third visit in two months for slurred speech and double vision, likely recurrent TIAs on aspirin and clopidogrel. MRI negative again. Do we need a TEE and a loop recorder?",
  from: "Hospital Medicine", urgency: "Routine", paged: "16:20", setting: "Floor", minutes: 48,
  topic: "Generalized myasthenia gravis with thymoma, on the way into crisis",
  lesson: "A stroke does not get better every morning. Weakness that comes with use and leaves with rest is at the neuromuscular junction, and the wrong antibiotic can turn it into respiratory failure.",
  objectives: [
    "Test a diagnosis that arrives with the patient, using his story, a watch and your hands",
    "Choose each test by what it would change, beginning with the ones that cost nothing",
    "Get one man safely through one night: what to stop, where he sleeps, and the number at which you act"
  ],
  level: "Core"
},

patient: {
  name: "Harold Lindqvist", initials: "H. L.", age: "71 y", sex: "M", pronoun: "he", race: "White", hand: "right", weight: "84 kg", kg: 84, height: "180 cm", bmi: "25.9",
  allergies: "Penicillin (rash at age 6)", code: "Full", pcp: "Family medicine", job: "Retired machinist", mrn: "TC-0008", dob: "",
  portrait: "img/portrait.svg", portraitCredit: "Illustration made for this library; not a real person.", cc: "Slurred speech, double vision",
  look: { tone: 0.92, iris: "blue", hair: "white", age: 71 }
},

phases: [
  { label: "The page", sub: "Third visit in two months", location: "7 West · Bed 14", encounter: "Inpatient, day 1 of admission", attending: "Hospital Medicine", when: "Day 0 · 16:20" },
  { label: "At the bedside", sub: "Examine, measure, decide", location: "7 West · Bed 14", encounter: "Inpatient, day 1 of admission", attending: "Hospital Medicine", when: "Day 0 · 17:00", open: { tab: "exam" } },
  { label: "The night", sub: "19:00 to morning", location: "8 East · Bed 3, then Medical ICU · Bed 11", encounter: "Step-down, then intensive care", attending: "Medical ICU", when: "Day 0 · 21:40", open: { tab: "flow" } },
  { label: "The long plan", sub: "Day 2 to one year", location: "Medical ICU · Bed 11, then neurology and clinic", encounter: "Inpatient, then clinic", attending: "Neurology", when: "Day 2 · 10:00", open: { tab: "notes", note: "n-prog" } }
],

consult: {
  time: "Day 0 · 16:20", from: "Hospital Medicine, 7 West (Dr. Feld)", urgency: "Routine, within 24 hours",
  reason: "71M, third visit in two months for slurred speech and double vision, likely recurrent TIAs on aspirin and clopidogrel. NIHSS 2 this morning. MRI negative again. On levofloxacin and azithromycin for bronchitis.",
  question: "Do we need a TEE and a loop recorder?"
},

triage: {
  time: "Day 0 · 07:12", arrival: "By car, with his son", esi: "ESI 2",
  cc: "“My tongue is thick and I’m seeing two of everything. Again.”",
  note: "71M, slurred speech and double vision on waking at 06:15, last known well 22:30 yesterday. Third visit in two months for the same; told TIA. Takes aspirin and clopidogrel. Cough for 4 days, on two antibiotics. Face and speech positive on the stroke screen, arms equal. Walked in without help. Sits with his eyes closed and his chin in his hand. Glucose 110 mg/dL."
},

handoff: {
  time: "Day 0 · 16:45", from: "Tomasz Wilk, RN, 7 West, to neurology",
  note: "Stroke scale 2 at 16:15, and he has been up and down all day. On telemetry, sinus. IV in the right forearm. Cardiac diet; he coughed on his water at lunch. The MRI took longer than booked because he had to sit up twice. His son Erik is with him. Cardiology is holding a TEE slot for tomorrow at 10:00 if you agree. I am at the desk if you want to hear the rest."
},

vitals: [
  { t: "Day 0 07:12 (triage)", T: "37.6 °C", HR: "78", BP: "152/84", RR: "20", SpO2: "95% RA", pain: "0/10", more: [["Glucose", "110 mg/dL"]] },
  { t: "Day 0 09:50 (7 West)", T: "37.4 °C", HR: "74", BP: "146/80", RR: "20", SpO2: "95% RA", pain: "0/10" },
  { t: "Day 0 13:00", T: "37.3 °C", HR: "72", BP: "144/78", RR: "20", SpO2: "95% RA", pain: "0/10" },
  { t: "Day 0 16:50 (neurology)", T: "37.2 °C", HR: "70", BP: "148/82", RR: "22", SpO2: "95% RA", pain: "0/10" },
  { t: "Day 0 19:00 (step-down)", T: "37.2 °C", HR: "72", BP: "150/82", RR: "22", SpO2: "95% RA", pain: "0/10", phase: 3 },
  { t: "Day 0 21:00", T: "37.3 °C", HR: "84", BP: "156/86", RR: "24", SpO2: "94% RA", pain: "0/10", phase: 3 },
  { t: "Day 0 23:00 (ICU)", after: "p-watch", T: "37.3 °C", HR: "92", BP: "162/88", RR: "26", SpO2: "95% 2 L", pain: "0/10", phase: 3 },
  { t: "Day 1 01:20", after: "p-night", T: "37.4 °C", HR: "102", BP: "172/94", RR: "28", SpO2: "92% 2 L", pain: "0/10", phase: 3 },
  { t: "Day 1 02:45 (BiPAP)", after: "p-mask", T: "37.5 °C", HR: "108", BP: "168/92", RR: "30", SpO2: "93% FiO₂ 0.35", pain: "0/10", phase: 3 },
  { t: "Day 1 03:40 (after the tube)", after: "p-tube", T: "37.3 °C", HR: "88", BP: "104/60", RR: "14 (ventilator)", SpO2: "99% FiO₂ 0.50", phase: 3 },
  { t: "Day 3 08:00", after: "p-anti", T: "37.1 °C", HR: "76", BP: "132/74", RR: "16", SpO2: "97% FiO₂ 0.30", pain: "0/10", phase: 4 },
  { t: "Day 8 11:00 (extubated)", after: "p-course", T: "36.9 °C", HR: "82", BP: "138/78", RR: "20", SpO2: "96% high-flow, FiO₂ 0.30", pain: "1/10 (throat)", phase: 4 },
  { t: "Day 15 08:00 (going home)", after: "p-talk", T: "36.7 °C", HR: "72", BP: "134/76", RR: "16", SpO2: "97% RA", pain: "0/10", phase: 4 }
],

dxCodes: [
  { n: "Transient cerebral ischemic attack, recurrent (working diagnosis)", code: "G45.9" },
  { n: "Dysarthria", code: "R47.1" },
  { n: "Diplopia", code: "H53.2" },
  { n: "Acute bronchitis", code: "J20.9" },
  { n: "Hypertension", code: "I10" },
  { n: "Hyperlipidemia", code: "E78.5" },
  { n: "Enlarged prostate with urinary symptoms", code: "N40.1" },
  { n: "Ptosis, both eyelids", code: "H02.403", after: "ld-rest" },
  { n: "Orthopnea", code: "R06.01", after: "hx-chair" },
  { n: "Dysphagia, oropharyngeal phase", code: "R13.12", phase: 2, after: "fa-water" },
  { n: "Acute respiratory failure with hypercapnia", code: "J96.02", phase: 3, after: "p-night" },
  { n: "Myasthenia gravis with acute exacerbation", code: "G70.01", phase: 4, after: "p-anti" },
  { n: "Thymoma (malignant neoplasm of thymus)", code: "C37", phase: 4, after: "p-ct" }
],

flowsheets: [
  {
    id: "fs-neuro", title: "Neuro checks, Day 0", phase: 1,
    cols: ["Time", "NIHSS", "Gaze", "Face", "Speech", "Nurse’s comment"],
    rows: [
      ["07:35, ED", "2", "0", "1", "1", "Slurred since he woke up"],
      ["10:00, 7 West", "1", "0", "0", "1", "Settled in bed. Clearer than in the report I was given"],
      ["12:50", "2", "0", "1", "1", "Coughed on his water at lunch, sat up, fine. Says his arms are heavy"],
      ["14:05", "2", "0", "1", "1", "Back from MRI. Worn out, eyes half shut, wants the head of the bed up"],
      ["15:30", "0", "0", "0", "0", "Speech clear, making jokes"],
      ["16:15", "2", "0", "1", "1", "Slurred again"]
    ],
    chart: { kind: "line", x: ["07:35", "10:00", "12:50", "14:05", "15:30", "16:15"], series: [{ name: "NIHSS", y: [2, 1, 2, 2, 0, 2] }], yMin: 0, yMax: 4, ylab: "NIHSS, points" },
    note: "Scored by the bedside nurse. Arms, legs, sensation and language 0 at every check; pupils equal, 3 mm, brisk. The form has no line for eyelids, neck, swallowing or breathing."
  },
  {
    id: "fs-resp", title: "Breathing numbers, first day", phase: 2,
    cols: ["Time", "Place", "FVC, L", "FVC, mL/kg", "% of predicted", "NIF, cmH₂O", "MEP, cmH₂O", "One-breath count", "Rate", "SpO₂"],
    rows: [
      ["07:12", "ED", "not measured", "", "", "not measured", "", "not measured", "20", "95% RA"],
      ["09:50", "7 West", "not measured", "", "", "not measured", "", "not measured", "20", "95% RA"],
      ["17:00", "7 West", "1.90", "22.6", "42", "−38", "+46", "14", "22", "95% RA"]
    ],
    note: "17:00: sitting at 60°, face mask instead of a mouthpiece because his lips leak, best of three (1.90, 1.86, 1.74 L; each try is weaker). FVC = forced vital capacity, the largest breath he can blow out. NIF = negative inspiratory force, how hard he can suck in. MEP = maximal expiratory pressure, how hard he can push out. Predicted FVC for his age and height: 4.5 L. Arterial gas at 17:20, on room air: pH 7.41, PCO₂ 41 mmHg, PO₂ 74 mmHg, normal at a rate of 22."
  },
  {
    id: "fs-night", title: "Breathing numbers, 17:00 to 23:00", phase: 3, after: "p-watch",
    cols: ["Time", "Place", "FVC, L", "mL/kg", "Fall", "NIF", "MEP", "Count", "Rate", "SpO₂", "ETCO₂", "Suction", "Done"],
    rows: [
      ["17:00", "7 West", "1.90", "22.6", "", "−38", "+46", "14", "22", "95% RA", "", "none", "three drugs stopped at 17:55"],
      ["19:00", "8 East", "1.75", "20.8", "8%", "−35", "+42", "13", "22", "95% RA", "39", "none", "limits written on the door"],
      ["21:00", "8 East", "1.50", "17.9", "21%", "−31", "+37", "11", "24", "94% RA", "42", "once", "ICU called"],
      ["23:00", "ICU", "1.35", "16.1", "29%", "−27", "+33", "9", "26", "95% 2 L", "47", "hourly", "sat higher, suctioned"]
    ],
    chart: { kind: "line", x: ["17:00", "19:00", "21:00", "23:00"], series: [{ name: "FVC, mL/kg", y: [22.6, 20.8, 17.9, 16.1] }], bands: [{ from: 0, to: 20, label: "under 20 mL/kg" }], marks: [{ x: "21:00", label: "ICU" }], yMin: 0, yMax: 30, ylab: "FVC, mL/kg" },
    note: "Pressures in cmH₂O, end-tidal CO₂ in mmHg, fall counted from 17:00. Face mask for every measurement, best of three, same bed angle. Limits in common use: FVC 20 mL/kg, NIF −30, MEP 40 cmH₂O, or a fall of more than 30%.[@Lawn2001] The next measurement is due at 01:00."
  },
  {
    id: "fs-night-1", title: "Breathing numbers, half past one", phase: 3, after: "p-night",
    cols: ["Time", "Place", "FVC, L", "mL/kg", "Fall", "NIF", "MEP", "Count", "Rate", "SpO₂", "ETCO₂", "Suction", "Done"],
    rows: [
      ["01:20", "ICU", "1.20", "14.3", "37%", "−24", "+28", "7", "28", "92% 2 L", "51", "every 10 to 15 min", "gas and film sent"]
    ],
    chart: { kind: "line", x: ["17:00", "19:00", "21:00", "23:00", "01:20"], series: [{ name: "FVC, mL/kg", y: [22.6, 20.8, 17.9, 16.1, 14.3] }], bands: [{ from: 0, to: 20, label: "under 20 mL/kg" }], marks: [{ x: "21:00", label: "ICU" }, { x: "01:20", label: "now" }], yMin: 0, yMax: 30, ylab: "FVC, mL/kg" },
    note: "The fifth measurement of the night, and the whole line behind it. Down 37% from 17:00, which is past the 30% in common use, with a pull of −24 and a count of 7.[@Lawn2001]"
  },
  {
    id: "fs-night2", title: "Breathing numbers on the mask", phase: 3, after: "p-mask",
    cols: ["Time", "Support", "FVC, L", "Rate", "SpO₂", "Suction", "Done"],
    rows: [
      ["01:30", "BiPAP 10/5, FiO₂ 0.35", "not measured on the mask", "28", "94%", "every 10 to 15 min", "trial started, hard stop 03:00"],
      ["02:00", "BiPAP 12/5", "breaths of 280 to 320 mL", "30", "93%", "mask off 4 times", "anesthesia in the unit"],
      ["02:45", "BiPAP 12/5", "not measured", "30", "93%", "mask off 8 times in 75 min", "gas 7.30, PCO₂ 57: worse than at 01:20"]
    ],
    note: "A vital capacity cannot be measured through a mask that is held on. What was measured instead was the size of each breath, the rate, and how often the mask came off."
  },
  {
    id: "fs-gas", title: "Arterial blood gases, before the mask", phase: 3, after: "p-night",
    cols: ["Time", "Support", "pH", "PCO₂, mmHg", "PO₂, mmHg", "HCO₃, mmol/L", "Comment"],
    rows: [
      ["17:20", "room air", "7.41", "41", "74", "25", "Normal, with a rate of 22: he is working for it"],
      ["01:20", "2 L nasal", "7.33", "52", "66", "27", "CO₂ is rising although he breathes 28 times a minute"]
    ],
    chart: { kind: "line", x: ["17:20", "01:20"], series: [{ name: "PCO₂", y: [41, 52] }], bands: [{ from: 35, to: 45, label: "normal" }], yMin: 30, yMax: 60, ylab: "PCO₂, mmHg" },
    note: "Eight hours between the two samples. A carbon dioxide above 45 mmHg at the start of a mask trial is the one published predictor of its failure.[@Seneviratne2008]"
  },
  {
    id: "fs-gas-2", title: "Arterial blood gas on the mask", phase: 3, after: "p-mask",
    cols: ["Time", "Support", "pH", "PCO₂, mmHg", "PO₂, mmHg", "HCO₃, mmol/L", "Comment"],
    rows: [["02:45", "BiPAP 12/5, FiO₂ 0.35", "7.30", "57", "71", "27", "Worse after 75 minutes of support"]],
    note: "Compare it with 01:20: pH 7.33 to 7.30, carbon dioxide 52 to 57 mmHg. The oxygen is the only number that has improved, and oxygen was never the problem."
  },
  {
    id: "fs-gas-3", title: "Arterial blood gases on the ventilator", phase: 3, after: "p-tube",
    cols: ["Time", "Support", "pH", "PCO₂, mmHg", "PO₂, mmHg", "HCO₃, mmol/L", "Comment"],
    rows: [
      ["04:10", "ventilator, FiO₂ 0.50", "7.42", "39", "142", "25", "Corrected"],
      ["08:00", "ventilator, FiO₂ 0.35", "7.43", "38", "96", "25", ""]
    ],
    note: "One hour of a machine did what nothing else that night could do. That is an argument about timing, not about the treatment of the disease."
  },
  {
    id: "fs-drips", title: "Immune globulin and oxygen, first hours in intensive care", phase: 3, after: "p-night",
    cols: ["Time", "IG, mL/h", "Oxygen or ventilator", "FiO₂", "Drugs", "BP", "Urine, mL", "Note"],
    rows: [
      ["21:35", "", "nasal 2 L", "", "", "158/86", "", "From 8 East; phrases of four words"],
      ["00:20", "42", "nasal 2 L", "", "", "164/90", "60", "Dose 1 starts, 336 mL"],
      ["00:50", "84", "nasal 2 L", "", "", "166/90", "", "No chills, no headache"],
      ["01:20", "100", "nasal 2 L", "", "", "172/94", "45", "Blood gas, chest film"]
    ],
    note: "IG = immune globulin 10%, 33.6 g in 336 mL, raised in steps because of his age and his vessels. It works over days; nothing on this sheet changes a number tonight."
  },
  {
    id: "fs-drips-2", title: "Drips, boluses and ventilator, after the tube", phase: 3, after: "p-tube",
    cols: ["Time", "IG, mL/h", "Oxygen or ventilator", "FiO₂", "Drugs", "BP", "Urine, mL", "Note"],
    rows: [
      ["03:05", "paused", "BiPAP 12/5", "1.0", "fentanyl, etomidate", "164/90", "", "Tube in at 03:10, first try"],
      ["03:16", "paused", "450 mL × 14", "1.0", "phenylephrine 100 µg × 2", "92/54", "", "Pressure back in 4 minutes"],
      ["03:25", "84", "450 mL × 14", "0.50", "propofol 15", "108/62", "", "Infusion resumed"],
      ["04:35", "finished", "450 mL × 14", "0.40", "propofol 15", "118/66", "35", "Dose 1 complete"],
      ["08:00", "", "450 mL × 14", "0.35", "propofol 10", "124/70", "50", "Awake, writes “CLOCK?”"]
    ],
    note: "Propofol in µg/kg/min. PEEP 5 cmH₂O throughout; 450 mL is 6 mL per kg of predicted body weight (75 kg). Fentanyl 50 µg, etomidate 20 mg. No neuromuscular blocker."
  },
  {
    id: "fs-wean", title: "Ventilator and breathing trials, Day 1 to 9", phase: 4,
    cols: ["Day", "Support at 08:00", "FiO₂", "VC, L", "mL/kg", "NIF", "Suction", "Breathing trial"],
    rows: [
      ["1", "full", "0.35", "–", "–", "–", "every 30 to 60 min", "none"],
      ["2", "full", "0.35", "1.00", "11.9", "−22", "hourly, thick", "none"],
      ["3", "full", "0.30", "1.10", "13.1", "−25", "hourly", "none"],
      ["4", "pressure 10/5", "0.30", "1.25", "14.9", "−28", "every 1 to 2 h", "none"],
      ["5", "pressure 8/5", "0.30", "1.40", "16.7", "−32", "every 2 h", "none"],
      ["6", "pressure 8/5", "0.30", "1.55", "18.5", "−35", "every 1 to 2 h", "failed at 40 min: rate 34, throat full"],
      ["7", "pressure 5/5", "0.30", "1.70", "20.2", "−39", "hourly", "passed 60 min; cough weak, tube stays"],
      ["8", "pressure 5/5", "0.30", "1.95", "23.2", "−44", "every 4 h", "passed 120 min; tube out 10:20"],
      ["9", "high-flow 30 L", "0.28", "2.00", "23.8", "−45", "coughs it up himself", "high-flow off at 16:00"]
    ],
    chart: { kind: "line", x: ["2", "3", "4", "5", "6", "7", "8", "9"], series: [{ name: "Vital capacity", y: [11.9, 13.1, 14.9, 16.7, 18.5, 20.2, 23.2, 23.8] }], bands: [{ from: 0, to: 20, label: "under 20 mL/kg" }], marks: [{ x: "8", label: "tube out" }], yMin: 0, yMax: 30, ylab: "Vital capacity, mL/kg", xlab: "Day" },
    note: "Full support: 450 mL × 14, PEEP 5. Before the tube came out on Day 8 there was a leak around the cuff and a cough strong enough to reach the mouth. Immune globulin ran on Days 1 to 5; the gain was 0.10 to 0.15 L a day at first."
  },
  {
    id: "fs-io", title: "Intake, output and kidneys, Day 1 to 8", phase: 4,
    cols: ["Day", "Tube feeding, mL", "IV fluid and drugs, mL", "Immune globulin, mL", "Urine, mL", "Balance, mL", "Creatinine, mg/dL", "Weight, kg"],
    rows: [
      ["1", "320", "1,450", "336", "1,350", "+756", "0.96", "84.6"],
      ["2", "1,320", "620", "336", "1,700", "+576", "0.98", "85.0"],
      ["3", "1,560", "480", "336", "2,050", "+326", "1.02", "85.2"],
      ["4", "1,560", "420", "336", "2,250", "+66", "1.00", "85.1"],
      ["5", "1,560", "380", "336", "2,400", "−124", "0.98", "84.8"],
      ["6", "1,560", "360", "0", "2,150", "−230", "0.96", "84.4"],
      ["7", "1,560", "240", "0", "1,950", "−150", "0.94", "84.1"],
      ["8", "650", "300", "0", "1,500", "−550", "0.93", "83.6"]
    ],
    note: "Stool and insensible losses not counted. Immune globulin is volume, protein and a clotting risk: watch creatinine, weight, legs and headache."
  },
  {
    id: "fs-adl", title: "MG-ADL, item by item (0 to 24, lower is better)", phase: 4,
    cols: ["Item, 0 to 3 each", "Day 0", "Day 15", "Day 29", "Day 92", "Day 170", "One year"],
    rows: [
      ["Talking", "2", "1", "0", "0", "1", "0"], ["Chewing", "2", "1", "1", "0", "1", "0"], ["Swallowing", "2", "1", "0", "0", "0", "0"], ["Breathing", "2", "1", "0", "0", "0", "0"],
      ["Brushing teeth, combing hair", "2", "1", "1", "1", "1", "0"], ["Rising from a chair", "0", "0", "0", "0", "0", "0"], ["Double vision", "2", "2", "2", "1", "2", "1"], ["Drooping eyelids", "2", "1", "1", "1", "1", "1"],
      ["<b>Total</b>", "<b>14</b>", "<b>8</b>", "<b>5</b>", "<b>3</b>", "<b>6</b>", "<b>2</b>"]
    ],
    chart: { kind: "line", x: [0, 15, 29, 92, 170, 365], series: [{ name: "MG-ADL", y: [14, 8, 5, 3, 6, 2] }], marks: [{ x: 40, label: "surgery" }, { x: 170, label: "relapse after a cold" }], yMin: 0, yMax: 16, ylab: "MG-ADL, points", xlab: "Day" },
    note: "Day 0 scored afterwards from the consult note; he was on the ventilator before anyone asked the questions."
  },
  {
    id: "fs-qmg", title: "Quantitative MG score, item by item (0 to 39, lower is better)", phase: 4,
    cols: ["Item, 0 to 3 each", "Day 0", "Day 29", "One year"],
    rows: [
      ["Double vision on side gaze", "2 (8 s)", "1 (15 s)", "1 (22 s)"], ["Lids on up-gaze", "3 (at rest)", "2 (9 s)", "1 (38 s)"], ["Eye closure", "1", "1", "0"], ["Swallowing water", "2 (cough, wet voice)", "1", "0"],
      ["Counting to 50", "1 (nasal at 45)", "0", "0"], ["Right arm held out", "2 (72 s)", "1 (118 s)", "1 (175 s)"], ["Left arm held out", "2 (61 s)", "1 (104 s)", "1 (160 s)"], ["FVC, % of predicted", "3 (42%)", "1 (68%)", "0 (86%)"],
      ["Right grip", "1 (34 kg)", "1 (38 kg)", "1 (42 kg)"], ["Left grip", "1 (30 kg)", "1 (33 kg)", "0 (37 kg)"], ["Head lift", "2 (8 s)", "1 (46 s)", "0 (120 s)"], ["Right leg held up", "1 (58 s)", "1 (80 s)", "0 (100 s)"], ["Left leg held up", "1 (52 s)", "1 (74 s)", "1 (84 s)"],
      ["<b>Total</b>", "<b>22</b>", "<b>13</b>", "<b>6</b>"]
    ],
    note: "The Day 0 column is the table of timed tests from the first evening. The bedside examination was the score."
  }
],

recorded: "As recorded at the bedside between 16:50 and 18:00 on Day 0. Ask him again, and he answers for the hour you are in.",

historyIntro: "Harold answers for himself. His son Erik sits by the window. Questions marked + are the ones people forget to ask.",

history: [
  /* ---------- what happened ---------- */
  {
    id: "hx-today", g: "What happened", q: "What brought you in this morning?",
    a: "“Erik did. I came down for breakfast, said good morning, and he put his coffee down and got the car keys. My tongue was thick and I was looking at two toasters. That’s the third time. They tell me it’s another one of those little strokes.”", syn: "what brought you in why are you here today story what happened"
  },
  {
    id: "hx-double", g: "What happened", q: "Tell me about the double vision",
    a: "“Two of everything. Two center lines on the road, two newsreaders, and one was plenty. If I shut an eye, either one, I’m back to one of each. It comes and goes.”",
    ev: ["h_binocular"], syn: "double vision diplopia two images blurred seeing double"
  },
  {
    id: "hx-speech", g: "What happened", q: "What is wrong with the speech: finding the words, or getting them out?",
    a: "“I know exactly what I want to say. It comes out as if I’d been to the dentist, half of it through my nose. My grandson thought I was doing a voice.”",
    ev: ["h_dysarthria"], syn: "slurred speech dysarthria talking voice words thick"
  },
  {
    id: "hx-first", g: "What happened", q: "When did this start?",
    a: "“The hospital part, seven weeks ago, the night of my grandson’s birthday. My eyes were off before that. Twelve weeks, about. The doctors asked about that one evening, so that’s what I told them.”",
    ev: ["h_months"], syn: "when did it start onset first time how long"
  },
  {
    id: "hx-spells", g: "What happened", q: "Tell me about the two earlier emergency visits",
    a: "“The first was a Saturday. Theo turned nine, there were twenty people in the house, and around ten past seven my words went to mush. Erik called 911. The second was a Sunday night three weeks ago. Same speech, and I was seeing double. Both times they did the scans and found nothing, and they sent me home on aspirin and that other one, the clopidogrel. I haven’t missed a pill, and here I am.”",
    ev: ["h_dapt"], syn: "earlier visits emergency department previous episodes attacks"
  },
  {
    id: "hx-onset", g: "What happened", q: "Does it come on all at once, or does it build up?",
    a: "“It creeps up. An hour, two hours. My tongue gets lazy, somebody says pardon, and then somebody else says pardon. It has never hit me like a hammer. I always thought a stroke did.”",
    ev: ["h_gradual"], syn: "how does it begin sudden gradual build up come on minutes hours"
  },
  {
    id: "hx-end", g: "What happened", q: "And how does it end?",
    a: "“I go to sleep. Both times they had me lying in the half dark with my eyes shut, and around midnight a nurse came in and said, well, you sound better. I’d like to give the pills the credit, but the first time it had cleared before I swallowed one.”",
    ev: ["h_resolve"], syn: "how does it end stop get better resolve recover"
  },
  {
    id: "hx-focal", g: "What happened", q: "With the spells: weakness or numbness on one side, headache, spinning, loss of sight, trouble walking?",
    a: "“No. Both hands worked. I walked to the ambulance on my own legs. No headache, nothing spinning, nothing numb, and each eye by itself sees as well as these glasses let it. Just double, and my mouth.”",
    ev: ["h_no_focal"], syn: "one sided weakness numbness headache vertigo vision loss walking"
  },

  {
    id: "hx-now", g: "What happened", q: "How are you right now, compared with this morning?",
    syn: "how are you now worse than this morning compared change today at the moment",
    a: "“Worse. This morning my tongue was thick and that was the whole of it. Now I have the two toasters as well, and I am out of air at the end of a sentence.” He looks at the clock. “My sister rang at a quarter to four. By the time I put the phone down I could hear it myself.”",
    ev: ["h_after_use"], extra: true
  },
  {
    id: "hx-eat", g: "What happened", q: "What have you eaten and drunk today?",
    syn: "what did you eat lunch food drink today breakfast meal",
    a: "“Breakfast at seven: coffee and half a piece of toast, and I left the rest. At lunch I had the mashed potato and left the chicken, because chicken is work. I coughed on the water. The nurse wrote it down, I think.”",
    ev: ["h_chew"], extra: true
  },
  {
    id: "hx-neck", g: "Strength and breathing", q: "Does your head feel heavy?",
    syn: "head heavy neck weak holding the head up droops forward",
    a: "“By the evening it does. I put my chin on my hand, like this, and Joanna says I look like a man thinking about something. I am just holding it up.”",
    ev: ["h_arms_tire"], extra: true
  },
  {
    id: "hx-fear", g: "Strength and breathing", q: "What frightens you most right now?",
    syn: "afraid frightened scared worried fear what worries you",
    a: "He is quiet for a moment. “Last night in that chair I could not get a full breath, and there was nobody awake in the house. I am not afraid of the eyes. I am afraid of that.”",
    extra: true
  },
  {
    id: "hx-clots", g: "Past illness and drugs", q: "Any blood clots, kidney trouble, heart failure, or a bad reaction to a transfusion?",
    syn: "clots dvt pulmonary embolism kidney failure heart failure transfusion reaction thrombosis",
    a: "“No clots. The kidneys are fine, they tell me every time they take blood. No heart failure, no transfusions. I gave blood for thirty years and I never had any of it back.”",
    extra: true
  },
  {
    id: "hx-chest", g: "Past illness and drugs", q: "Chest pain, a racing heart, swollen legs?",
    syn: "chest pain palpitations racing heart swollen legs ankles cardiac symptoms",
    a: "“None of that. My heart has never given me a day's trouble, whatever that patch was looking for.”",
    ev: ["h_vasc"], extra: true
  },

  /* ---------- the pattern ---------- */
  {
    id: "hx-clock", g: "Through the day", q: "What time of day is it worst, and how are you first thing in the morning?",
    a: "“Mornings I’m a new man. I read Erik the headlines over coffee and there’s nothing wrong with me. In the afternoon the eyes start, and by supper the talking goes. Three months of that; you could set a clock by it, and I should know. This morning is the first time I woke up with it.”",
    ev: ["h_evening", "h_lost_morning"], extra: true, syn: "time of day morning evening worse when diurnal pattern better in the morning"
  },
  {
    id: "hx-notebook", g: "Through the day", q: "Have you written any of this down?",
    a: "“I’m a machinist. Of course I wrote it down.” He keeps a notebook in his shirt pocket with the time he first saw double each day. The first pages say 8:40 in the evening. A month ago it was about 6:30. Last week it was 3 in the afternoon. Two days are blank: “In bed with the cold. Hardly said a word.”",
    ev: ["h_creeping_earlier"], extra: true, syn: "diary log notebook wrote it down record times"
  },
  {
    id: "hx-trigger", g: "Through the day", q: "What had you been doing in the hours before each spell?",
    a: "“Talking. The birthday was two hours of talking and a plate of roast beef. The other time I’d been on the phone with my sister for three quarters of an hour, and that’s mostly listening.” He thinks about it. “Thursdays are bad too. Thursday is choir practice.”",
    ev: ["h_after_use"], extra: true, syn: "what were you doing before trigger brought it on provoked activity"
  },
  {
    id: "hx-cold", g: "Through the day", q: "Does heat or cold make a difference?",
    a: "“Funny you ask. After a hot shower my eyes are done for the day. The garage has no heating, and out there I see one screw at a time.”",
    ev: ["h_cold_helps"], extra: true, syn: "heat cold shower weather temperature hot bath"
  },

  /* ---------- eyes, speech, swallowing ---------- */
  {
    id: "hx-dipvar", g: "Eyes, speech and swallowing", q: "Is it always the same kind of double: side by side, or one above the other?",
    a: "“No, and that drove the glasses fellow up the wall. Some evenings they’re side by side. Some evenings one sits on top of the other. Last week they were at a slant. You can’t grind a lens for that.”",
    ev: ["h_dip_var"], extra: true, syn: "direction of the double vision side by side vertical slanted changes"
  },
  {
    id: "hx-lids", g: "Eyes, speech and swallowing", q: "Do your eyelids droop?",
    a: "“Like curtains. After supper down they come, the left one first. I do the crossword with a finger holding it open. Joanna thinks I’m nodding off at the table. I’m wide awake; I just can’t keep the shop open.”",
    ev: ["h_lids"], extra: true, syn: "eyelids droopy ptosis lids heavy hold the lid up"
  },
  {
    id: "hx-chew", g: "Eyes, speech and swallowing", q: "Is there food you have given up? Does your jaw hurt, or does it tire?",
    a: "“Steak. It does not hurt, mind, and my temples are fine. It quits. I chew on the left, and halfway through the jaw gives up. Then I sit there holding my chin as if I were thinking about something. Joanna makes meatloaf now. I’ve lost ten pounds on it.”",
    ev: ["h_chew"], extra: true, syn: "chewing jaw tired steak food jaw gives out while eating jaw pain jaw claudication scalp tenderness temples sore"
  },
  {
    id: "hx-phone", g: "Eyes, speech and swallowing", q: "What happens to your voice during a long conversation?",
    a: "“My sister says I have a cold every Sunday, starting twenty minutes in. At choir I’m fine for the warm-up. By the last hymn it’s all going out through my nose, so I’ve been moving my lips and letting the other basses do the work.”",
    ev: ["h_voice"], extra: true, syn: "voice on the telephone nasal singing choir long conversation"
  },
  {
    id: "hx-swallow", g: "Eyes, speech and swallowing", q: "Any trouble swallowing?",
    a: "“I cough some. They say that’s the bronchitis.”", syn: "swallowing dysphagia choking food goes down"
  },
  {
    id: "hx-choke", g: "Eyes, speech and swallowing", q: "Did you choke on anything in the last few days? Does a drink ever come back through your nose?",
    a: "“Yesterday at lunch, on plain water. Some of it came out of my nose, and my grandson thinks it’s the best thing I’ve ever done. Pills go down with applesauce since last week. Soup is all right if I tuck my chin in.”",
    ev: ["h_choke"], extra: true, syn: "choked on water nose drink came back aspiration pills"
  },

  /* ---------- strength and breathing ---------- */
  {
    id: "hx-arms", g: "Strength and breathing", q: "What can your arms no longer finish? Shaving, combing your hair, a shelf above your head?",
    a: "“Shaving. For the second half I put my elbow on the sink. Last week I changed a light bulb for Joanna and had to come down the ladder and rest with it half screwed in.”",
    ev: ["h_arms_tire"], syn: "arms shaving combing hair overhead tire weakness lifting"
  },
  {
    id: "hx-legs", g: "Strength and breathing", q: "And your legs: stairs, getting out of a chair, falls?",
    a: "“The legs are good. My room is up two flights and I take them. Slower at night, but I’m seventy-one. No falls.”",
    ev: ["h_legs_good"], syn: "legs stairs chair falls walking"
  },
  {
    id: "hx-breath", g: "Strength and breathing", q: "Are you short of breath?",
    a: "“A little, with this chest cold. I get to the end of a sentence and there’s no air left for the period.”",
    ev: ["h_short_breath"], syn: "short of breath breathing breathless air sentences"
  },
  {
    id: "hx-chair", g: "Strength and breathing", q: "How did you sleep last night? Can you lie flat?",
    a: "“In the recliner. Flat, it’s as if somebody were sitting on my belly, and I drown in my own spit. It was the same in that MRI tube today. They pulled me out twice to sit up and then put a wedge under me.”",
    ev: ["h_chair"], extra: true, syn: "lie flat recliner sleeping position orthopnea cannot lie down pillows"
  },
  {
    id: "hx-cough", g: "Strength and breathing", q: "When you cough, does the phlegm come up?",
    a: "“It gets halfway and stays there. I used to be able to clear a room. Now it’s like trying to blow out a candle with no wind.”",
    ev: ["h_weak_cough"], syn: "cough phlegm sputum clear secretions weak cough"
  },
  {
    id: "hx-headache", g: "Strength and breathing", q: "Do you wake up with a headache, or foggy?",
    a: "“The last two mornings, yes. A dull one, across the front. Gone after I’d been up for half an hour. I blamed the chair.”",
    ev: ["h_morning_headache"], extra: true, syn: "morning headache foggy waking up headache"
  },
  {
    id: "hx-anx", g: "Strength and breathing", q: "Are you anxious?",
    a: "“Somebody downstairs wrote that on her form. I’m not anxious. I haven’t got the air to argue with her, that’s all. If you see me fidget tonight, that’s what it is.”", syn: "anxious anxiety panic nervous restless"
  },
  {
    id: "hx-muscle", g: "Strength and breathing", q: "Muscle pain, cramps, twitching, or muscles getting thinner?",
    a: "“Cramps in my calves at night, for years. Otherwise nothing hurts. No twitching. These are the same arms I’ve always had.”",
    ev: ["h_no_myalgia", "h_no_twitch"], syn: "muscle pain cramps twitching wasting myalgia fasciculation aches sore muscles scalp tenderness tender temples"
  },

  /* ---------- this week ---------- */
  {
    id: "hx-bronch", g: "This week", q: "Tell me about the bronchitis",
    a: "“Theo brought it home from school. A cough since Wednesday, yellow stuff, a hundred point two on the thermometer. By Friday it was a hundred point six, so I went to the urgent care place next to the tire shop.”",
    ev: ["h_infect"], syn: "bronchitis cough fever infection cold illness this week"
  },
  {
    id: "hx-abx", g: "This week", q: "Who gave you the antibiotics, and how did you feel after you started them?",
    a: "“Two people, same day. Urgent care gave me the one that comes five days to a box. Then I called my own doctor’s office about the fever, and the one covering said, take this too, on account of your penicillin. Nobody said stop the first one. I took the big one Friday night. Saturday my lids were down by three in the afternoon, and Saturday is the day I choked.”",
    ev: ["h_abx"], extra: true, syn: "antibiotics new medicines started recently levofloxacin azithromycin who prescribed"
  },
  {
    id: "hx-iv", g: "This week", q: "What have they given you through the IV today, and how did you feel afterwards?",
    a: "“The antibiotic. And before lunch a small bag. The nurse said something in my blood was a touch low and the computer likes it higher. After that I felt like a wet towel. I could hardly hold the fork.”",
    ev: ["t_mg_drug"], extra: true, syn: "what did the drip contain infusion today intravenous magnesium bag"
  },

  /* ---------- past illness and drugs ---------- */
  {
    id: "hx-pmh", g: "Past illness and drugs", q: "Other illnesses and operations?",
    a: "“Blood pressure, cholesterol, and a prostate that gets me up twice a night. A hernia six years ago: I went to sleep, I woke up, no trouble. No diabetes. They stuck a patch on me for two weeks to catch my heart misbehaving, and it didn’t.”",
    ev: ["h_vasc"], syn: "past medical history operations anesthesia illnesses surgery"
  },
  {
    id: "hx-meds", g: "Past illness and drugs", q: "What do you take?",
    a: "He reads it off a card in his wallet, printed in capitals. Mornings: aspirin 81 mg, clopidogrel 75 mg, metoprolol succinate 50 mg. Nights: atorvastatin 40 mg, tamsulosin 0.4 mg. Since Friday azithromycin and levofloxacin. “That’s the prescriptions.”", syn: "medication list home drugs tablets what do you take new medicines"
  },
  {
    id: "hx-otc", g: "Past illness and drugs", q: "Anything without a prescription: supplements, sleep aids, tonic water?",
    a: "“Magnesium for the cramps, the four hundred, every night for about two months. And a glass of tonic water at bedtime, because my wife’s mother swore by it. Does that count?” It counts: tonic water contains quinine.",
    ev: ["h_otc_mg_quinine"], extra: true, syn: "over the counter supplements magnesium tonic water quinine vitamins sleep aids"
  },
  {
    id: "hx-allergy", g: "Past illness and drugs", q: "Any drug allergies? What happened?",
    a: "“Penicillin. My mother said I came out in spots when I was six. That’s all anyone knows.” Twelve years ago he opened his thumb on a lathe and took cephalexin for ten days without trouble.", syn: "allergy penicillin rash reaction"
  },
  {
    id: "hx-autoimm", g: "Past illness and drugs", q: "Thyroid disease, lupus or rheumatoid arthritis, in you or in the family?",
    a: "“Not me. My sister takes a thyroid pill. Hers attacked itself, she says.”",
    ev: ["h_fhx_autoimm"], syn: "thyroid autoimmune lupus rheumatoid family autoimmune disease"
  },
  {
    id: "hx-cancer", g: "Past illness and drugs", q: "Ever had cancer, immunotherapy, radiation, or Botox?",
    a: "“No, no, no, and look at this face.”",
    ev: ["h_no_ici"], syn: "cancer immunotherapy radiation botox checkpoint"
  },

  /* ---------- home, work, family ---------- */
  {
    id: "hx-home", g: "Home, work and family", q: "Who is at home, and what do you do with your days?",
    a: "“I live upstairs at Erik’s, with Joanna and the boy. Margit died four years ago. I fix other people’s clocks, I do the crossword, and I sing bass in the church choir. That’s two Sundays I’ve missed this year, both of them in here.”", syn: "who is at home family living situation support days"
  },
  {
    id: "hx-work", g: "Home, work and family", q: "Work, tobacco, alcohol, anything toxic?",
    a: "“Thirty-eight years in tool and die. Cutting oil to the elbows, no solvents to speak of, and they checked us for lead every year. I quit smoking thirty years ago, when Erik started hiding them; a pack a day for fifteen years before that. One beer on Fridays, and I skipped it this week.”",
    ev: ["h_no_toxin"], syn: "work smoking alcohol toxins occupation lead solvents"
  },
  {
    id: "hx-family", g: "Home, work and family", q: "Strokes, muscle disease or droopy eyelids in the family?",
    a: "“My father had a stroke at seventy-eight. One minute he was winding the clock, the next he was on the floor, and he never used that arm again. That’s what I see when you people say stroke. Eyelids, no. Muscles, no.”",
    ev: ["h_fhx_none"], syn: "family history strokes muscle disease droopy eyelids inherited"
  },
  {
    id: "hx-photo", g: "Home, work and family", q: "Do you have an old photograph, or your driver’s license?",
    a: "He hands over the license, issued four years ago. Both eyes are wide open, the lids level, the mouth even. “The face of a man who had been in line for two hours.”",
    ev: ["h_photo_normal"], extra: true, syn: "old photograph driver licence picture before comparison"
  },
  {
    id: "hx-food", g: "Home, work and family", q: "Home-canned food, a wound, injections, ticks, travel?",
    a: "“Joanna cans beans. We all eat them and nobody else is cross-eyed. No cuts, no needles but yours. The farthest I’ve been this year is the hardware store.”",
    ev: ["h_no_bot"], syn: "home canned food botulism wound injections ticks travel"
  },
  {
    id: "hx-auton", g: "Home, work and family", q: "Dry mouth, constipation, trouble with erections, dizzy when you stand up?",
    a: "“Dry? I’ve got more spit than I know what to do with. Bowels like clockwork. The other thing works as well as it does at my age, thank you for asking. Not dizzy.”",
    ev: ["h_no_auton"], syn: "dry mouth constipation erections dizzy standing autonomic saliva"
  },
  {
    id: "hx-goals", g: "Home, work and family", q: "If your breathing got worse tonight, what would you want, and who speaks for you?",
    a: "“Erik. We talked about it after Margit. If a machine gets me through a week or two and I come home, then yes, plug me in. If it means I’m not coming home, then no. Write it down the way I said it.”",
    extra: true, syn: "what would you want goals of care ventilator proxy wishes code status"
  },

  /* ---------- from other people ---------- */
  {
    id: "hx-son", g: "From other people and records", q: "Erik, what have you noticed?",
    a: "<b>Erik:</b> “The slurring. That’s what scared me. He’s lost some weight, and he’s worn out at night, but he’s seventy-one and he won’t sit down. He hates this. He’s the one in the house who fixes things.”", syn: "son says collateral family observation"
  },
  {
    id: "hx-video", g: "From other people and records", q: "Erik, do you have a video of a bad evening, and one of a morning?",
    a: "<b>Erik:</b> “The birthday. Hang on.” On the phone it is 7:05 p.m.: Harold leans his head on his fist, both lids halfway down, the left one lower, and thanks everyone through his nose. The next clip is from the Tuesday after, 7:30 a.m.: he reads the football scores to Theo, eyes wide, every word clear.",
    ev: ["h_video"], extra: true, syn: "video phone film recording of a bad evening"
  },
  {
    id: "hx-medic", g: "From other people and records", q: "What did the ambulance crew write down the first time?",
    a: "The run sheet, scanned upside down: “Speech slurred. Smile weak on both sides, slightly more on left. No arm drift. Both eyelids half closed, L lower than R. Pt kept eyes closed during transport, 21 min. On arrival lids open, speech clearer.” The emergency department note mentions the face and the speech. It does not mention the lids.",
    ev: ["h_medic_lids"], extra: true, syn: "ambulance run sheet paramedic medics first visit"
  },
  {
    id: "hx-optom", g: "From other people and records", q: "What did the optometrist find?",
    a: "He remembers him. Seen 33 days ago at 4:45 in the afternoon. The eyes drifted apart by 4, then 8, then 2 prism diopters within twenty minutes, and the left lid was 2 mm lower at the end than at the start. <b>Optometrist:</b> “I told him to come back some morning when he was rested. I’d never had a patient I couldn’t measure twice.”",
    ev: ["h_dip_var", "h_lids"], extra: true, syn: "optometrist glasses eye test prism measurement"
  },
  {
    id: "hx-pharm", g: "From other people and records", q: "Call his pharmacy: what was filled, and by whom?",
    a: "<b>Pharmacist:</b> “Friday, two antibiotics from two prescribers, six hours apart. Azithromycin at 11:40, levofloxacin at 17:55. The computer flagged the pair for his heart rhythm and the covering doctor said go ahead. The magnesium he buys off the shelf. I suggested it myself, for the cramps.”", syn: "pharmacy call what was filled prescriptions dispensed"
  },
  {
    id: "hx-nurse", g: "From other people and records", q: "Ask his nurse: how has he been through the day?",
    a: "<b>Tomasz Wilk, RN:</b> “Up and down. He coughed on his water at lunch. After the MRI he was finished, eyes half shut. Then he slept for an hour, and I went in and thought, good, he’s fixed: perfect speech, big smile. His sister called, twenty minutes, and he was back where he started. I charted zero at half past three and two at quarter past four. I’ve never seen a TIA do that.”",
    ev: ["h_nap_clears"], extra: true, syn: "nurse how has he been today ward staff"
  }
],

examIntro: "Everything here was tested between 16:50 and 18:00. Choose a maneuver to see the finding. A + marks one that an expert would add.",

exam: [
  {
    group: "First look",
    items: [
      {
        id: "ge-gen", m: "Stand at the foot of the bed for a minute: posture, face, breathing",
        f: "Propped at 60 degrees with his chin resting on his left hand. Forehead furrowed, both lids half down, lips a little apart. Clear for the first sentence, then speaks in phrases of five or six words. Alert, courteous, tired.", abn: true, ev: ["e_posture"],
        why: "He is using his hand to keep his jaw shut and his forehead to keep his eyes open, as people do when muscles tire. A brainstem stroke does not make you prop your chin.", syn: "general inspection look at him posture appearance from the foot of the bed"
      },
      {
        id: "ge-vitals", m: "Vital signs at the bedside, breaths counted for a full minute",
        f: "37.2 °C, heart rate 70 and regular, 148/82 mmHg, 22 breaths per minute, SpO₂ 95% on room air.",
        why: "Saturation is a late sign when the breathing muscles fail, because small breaths are enough for oxygen long after they stop being enough for carbon dioxide. Look at the rate and at how deep each breath is.", syn: "vital signs blood pressure pulse respiratory rate temperature saturation"
      },
      {
        id: "ge-ortho", m: "Blood pressure lying, then standing at 1 and 3 minutes",
        f: "146/80, then 140/82 and 144/82 mmHg. Heart rate 70, 76, 74. No symptoms.", ev: ["e_no_dysauton"],
        why: "The autonomic nerves work. A fall of 20 mmHg or more would suggest a disorder that reaches them too, such as botulism or Lambert-Eaton syndrome.", syn: "orthostatic blood pressure lying standing postural autonomic", is: "orthostatics"
      },
      {
        id: "ge-neck", m: "Neck from the front and the side: thyroid, lymph nodes, neck veins",
        f: "Thyroid not enlarged, no nodes in the neck or above the collarbones. Neck veins flat at 45 degrees, no swelling of the face or arms.",
        why: "No goiter to go with the eyes, and nothing blocking the big veins of the chest.", syn: "thyroid goiter lymph nodes neck veins jugular"
      },
      {
        id: "ge-skin", m: "Skin: lids, knuckles, scalp, wounds, injection sites",
        f: "No rash on the lids or knuckles. No tick. Old white scar across the left thumb. IV site in the right forearm clean.", ev: ["e_no_rash"],
        why: "A violet rash on the lids and knuckles would point to dermatomyositis; a dirty wound or an injection site to wound botulism.", syn: "skin rash heliotrope knuckles wound injection sites"
      },
      {
        id: "ge-heart", m: "Heart sounds and rhythm; listen over both carotid arteries",
        f: "Regular, no murmur. No carotid bruit.",
        why: "Nothing here suggests a source of clots. A normal exam does not exclude one, but the echo and two weeks of monitoring after the first visit agree.", syn: "heart sounds murmur carotid bruit auscultation cardiac"
      },
      {
        id: "ge-lungs", m: "Chest, front and back, sitting up",
        f: "Small breaths. Coarse rhonchi that move when he coughs. Quieter at the left base. No wheeze, no crackles, no bronchial breathing.", abn: true, ev: ["e_no_consolidation"],
        why: "Mucus he cannot bring up and a lung base that is not opening. A patch of crackles with bronchial breathing would have meant pneumonia.", syn: "chest auscultation lungs breath sounds crackles wheeze listen to the chest"
      },
      {
        id: "ge-abd", m: "Abdomen, bowel sounds, bladder",
        f: "Soft. Bowel sounds present. Bladder not palpable.",
        why: "A silent bowel or a full, painless bladder would raise botulism.", syn: "abdomen bowel sounds bladder palpation"
      }
    ]
  },
  {
    group: "Breathing",
    items: [
      {
        id: "br-pattern", m: "One minute with a hand on his neck and your eyes on his belly",
        f: "22 breaths per minute, shallow. The scalene muscles tighten with every breath. Sitting up, the belly still moves outward.", abn: true, ev: ["e_neck_breathing"],
        why: "Neck muscles that help at rest mean the diaphragm is not doing the whole job. In quiet normal breathing you feel nothing under your fingers.", syn: "breathing pattern accessory muscles paradoxical abdominal respiratory effort neck muscles"
      },
      {
        id: "br-vc", m: "Hand-held meter: vital capacity, then the pull in and the push out", is: "fvc-nif",
        syn: "vital capacity spirometer fvc nif mip mep measure the breathing bedside spirometry breathing test",
        f: "Sitting at 60 degrees, face mask, best of three: 1.90 L (1.90, 1.86, 1.74; each try weaker). That is 22.6 mL per kg and 42% of the 4.54 L a man of his age and height should move. Pull in −38, push out +46 cmH₂O.", abn: true, ev: ["t_fvc_fall"],
        why: "The first breathing measurement of the day, at 17:00, ten hours after he arrived. One value tells you where he is; two tell you where he is going, so write the next one on the order sheet."
      },
      {
        id: "br-count", m: "One-breath count: a deep breath, then count aloud, two numbers a second, until the next breath",
        f: "Reaches 14, then 14, then 12.", abn: true, ev: ["e_sbc"],
        why: "Twenty-five or more is normal, and the count falls as the vital capacity falls. It needs no machine and anyone can repeat it at 3 a.m.; today it was first done at 17:00.", syn: "single breath count count aloud counting test sbct", is: "breath-count"
      },
      {
        id: "br-flat", m: "Lower the bed flat for up to one minute, hand on the belly, saturation in view; stop if he struggles",
        f: "After 20 seconds the belly moves inward with each breath in. He asks to come up at 40 seconds. Rate 28, SpO₂ 95 → 93%.", abn: true, ev: ["e_paradox"], extra: true,
        why: "An inward belly means a weak diaphragm being sucked up into the chest. Someone with bronchitis alone may be breathless lying flat, but the belly still moves out.", syn: "lie flat supine paradoxical breathing diaphragm belly moves inward position test"
      },
      {
        id: "br-cough", m: "The strongest cough he has; then a sharp sniff",
        f: "Two soft huffs with no burst. The sniff is weak.", abn: true, ev: ["e_weak_cough"],
        why: "A cough needs a deep breath, a throat that shuts and strong belly muscles. He is short of all three, so mucus and saliva can block him while the blood gas still looks good.", syn: "cough strength sniff peak cough clear secretions"
      },
      {
        id: "br-secr", m: "Light into the mouth and throat: where is the saliva?",
        f: "A small pool under the tongue. He clears it with two swallows. No gurgle in the voice before drinking.",
        why: "Saliva that stays in the mouth is saliva not being swallowed. Look again every hour: once it bubbles in the throat, a breathing mask is no longer safe.", syn: "saliva secretions pooling mouth throat suction drooling"
      }
    ]
  },
  {
    group: "Mental status and language",
    items: [
      {
        id: "ms-loc", m: "Alertness and orientation",
        f: "Awake. Oriented to person, place, date and the reason he is here. Closes his eyes between questions and opens them at once when spoken to.", ev: ["e_alert"],
        why: "He shuts his eyes to rest them, not because he is drowsy. If he does become drowsy tonight, think of carbon dioxide first.", syn: "alertness orientation consciousness awake oriented"
      },
      {
        id: "ms-att", m: "Attention: months backward, digits forward and backward",
        f: "December to January in 14 seconds without an error. Six digits forward, four backward.", ev: ["e_alert"],
        why: "Good attention argues against delirium from the infection, the drugs or a low oxygen.", syn: "attention months backward digit span concentration"
      },
      {
        id: "ms-lang", m: "Language: naming, repetition, a three-step command, reading aloud",
        f: "Names a caliper, a chuck key and a pocket watch from pictures. Repeats a ten-word sentence. Follows a three-step command. Reads two headlines without a wrong word.", ev: ["e_lang_ok"],
        why: "Words, grammar and understanding are intact and only the sound is wrong: dysarthria, a fault of the speech muscles or their nerves. Aphasia would have put the problem in the left hemisphere.", syn: "language naming repetition comprehension reading aphasia"
      },
      {
        id: "ms-mem", m: "Three words, recalled after five minutes",
        f: "3 of 3. He adds the time you asked, to the minute.", ev: ["e_alert"],
        why: "A gap in new memory together with weak eye muscles would raise Wernicke encephalopathy.", syn: "memory recall three words"
      },
      {
        id: "ms-affect", m: "Mood; laughing or crying that comes too easily",
        f: "Dry humor. No sudden laughing or crying.", ev: ["e_umn"],
        why: "Emotion that spills over points to damage of the motor pathways above the brainstem, as in ALS or after several small strokes.", syn: "mood affect emotional lability pseudobulbar crying laughing"
      }
    ]
  },
  {
    group: "Eyelids, with a ruler",
    items: [
      {
        id: "ld-rest", m: "He looks straight ahead: measure the opening between the lids of each eye",
        f: "Right 9 mm, left 7 mm. Usual is 10, so the right lid sits 1 mm low and the left 3 mm.", abn: true, ev: ["e_ptosis"],
        anim: { kind: "eyes", opts: { lesion: "none", gaze: "still", speed: 1, lids: { R: 0.1, L: 0.3 }, target: false }, label: "Animation of his lids", title: "His lids at rest" },
        why: "Both lids are low, and not equally. One low lid with a big pupil would suggest a third nerve palsy; with a small pupil, Horner syndrome.", syn: "eyelid position measure ruler palpebral fissure ptosis at rest millimetres"
      },
      {
        id: "ld-brow", m: "Hold the forehead still with your thumb and measure again",
        f: "Right 8 mm, left 6 mm.", abn: true, extra: true,
        why: "His forehead has been doing part of the lids’ work. If you do not hold the brow you measure the forehead.", syn: "hold the brow frontalis forehead compensation measure again"
      },
      {
        id: "ld-up", m: "Look up at a target for 60 seconds, 30 degrees above eye level; then measure",
        f: "The left lid begins to sink at 5 seconds, the right at 12. After 60 seconds: right 6 mm, left 4 mm, the left almost at the pupil. “I’m not falling asleep,” he says.", abn: true, ev: ["e_fatigable"],
        why: "The muscle weakens while you watch. A lid that is low from a stretched tendon, a nerve palsy or a stroke is as low after a minute as it was at the start.", syn: "sustained upgaze one minute fatigable ptosis lid fatigue look up"
      },
      {
        id: "ld-lift", m: "Hold up the lid that hangs lower (the left) with a finger and watch the other eye",
        f: "As the left lid is held up, the right falls from 8 to 5 mm. It rises again when you let go.", abn: true, ev: ["e_curtain"], extra: true,
        why: "Both lids share one nerve signal. Holding the left one up turns the signal down, and then you see how weak the right one is without the extra push.", syn: "lift the lid curtain sign enhanced ptosis hering other eye falls"
      },
      {
        id: "ld-twitch", m: "Look down for 15 seconds, then quickly straight ahead; watch the left lid",
        f: "The lid shoots up 2 mm too far, then sinks back to 7 mm within a second. Seen in four of five tries.", abn: true, ev: ["e_cogan"], extra: true,
        why: "Fifteen seconds of rest is enough for one good pull, and then it runs down. A normal lid, or one with a stretched tendon, goes to its place and stays there.", syn: "cogan lid twitch look down then straight ahead twitch"
      },
      {
        id: "ld-close", m: "Rest test: both eyes closed for 2 minutes, nothing on the lids; measure on opening",
        f: "Left 4 → 6 mm. After 45 seconds of looking up it is back at 4.", abn: true, ev: ["e_rest"], extra: true,
        why: "Rest alone gives him 2 mm. Do this before the cold, so that you know how much of the next result is only rest.", syn: "rest test two minutes eyes closed sleep test rest"
      },
      {
        id: "ld-ice", m: "Ice test: crushed ice in a glove on the closed left lid for 2 minutes; measure before and at once after",
        f: "Left 4 → 8 mm. The right eye, without ice, goes from 6 to 7 mm. A minute later the left is at 5 mm.", abn: true, ev: ["e_ice"], extra: true, table: "lids",
        why: "A gain of 2 mm or more counts as positive; he gains 4, twice what two minutes of rest gave. A lid that hangs because of a stroke, a nerve palsy or a loose tendon does not change with cold. Why cold helps is on the slide that draws the handover.", syn: "ice pack test cold ice on the lid two minutes glove", is: "ice-pack"
      },
      {
        id: "ld-crease", m: "After rest: lid travel from far down to far up with the brow held, and the height of the lid crease",
        f: "Travel 14 mm on both sides. Crease 8 mm above the lashes on both sides.", ev: ["e_levator"], extra: true,
        why: "Rested, the muscle and its tendon are sound. A stretched tendon, the common cause of low lids at 71, gives a high crease and a lid that is equally low all day; in inherited muscle disease the travel itself is short.", syn: "levator function excursion lid crease aponeurosis travel"
      },
      {
        id: "ld-orbit", m: "Look down along the brow for bulging; then lid retraction, lid lag, red or swollen conjunctiva",
        f: "Eyes level, no bulging. No retraction, no lag. Conjunctivae white.", ev: ["e_proptosis"],
        why: "This argues against thyroid eye disease, where stiff muscles cause double vision and the lids are usually too high.", syn: "proptosis exophthalmos lid retraction lid lag thyroid eye"
      }
    ]
  },
  {
    group: "Pupils, sight and fundi",
    items: [
      {
        id: "cn2-pup", m: "Pupils in dim light, bright light and on near focus; then ten flashes in a row",
        f: "4.5 mm in dim light. 3 → 2 mm in bright light, equal and brisk, the tenth flash like the first. Near response normal. No afferent defect.", ev: ["e_pupil"],
        why: "Lids and eye muscles are weak and the pupils are untouched: the iris works through a different receptor. Large, slow pupils would point to botulism, Miller Fisher syndrome or a third nerve palsy.", syn: "pupils light reaction near response fatigue of the pupil anisocoria pupillometer"
      },
      {
        id: "cn2-va", m: "Reading card, each eye, with his glasses",
        f: "20/25 right, 20/25 left.",
        why: "The blur he describes is doubling. Each eye alone sees well.", syn: "visual acuity reading card vision each eye"
      },
      {
        id: "cn2-vf", m: "Visual fields by confrontation, each eye, with the lid held up",
        f: "Full in both eyes. With the left lid down, the top of the left field is missing.",
        why: "Hold the lid up, or you will chart a field defect that is only a curtain.", syn: "visual fields confrontation field defect"
      },
      {
        id: "cn2-fundus", m: "Discs and vessels with the ophthalmoscope",
        f: "Sharp discs, venous pulsations present, slight narrowing of the arterioles.",
        why: "No raised pressure. The vessels show his years of high blood pressure, which make a small stroke possible but do not make one.", syn: "fundus optic disc ophthalmoscope papilledema retina"
      }
    ]
  },
  {
    group: "Eye movements",
    items: [
      {
        id: "eom-align", m: "Looking straight ahead: cover one eye, then the other, with prisms",
        f: "17:05. The eyes drift apart by 8 prism diopters, and the left eye sits higher by 4.", abn: true,
        why: "Two directions at once cannot come from one weak muscle. Write down the numbers and the time; you will need both in 45 minutes.", syn: "alignment cover test prism deviation strabismus exotropia hypertropia", is: "ocular-motor"
      },
      {
        id: "eom-versions", m: "Follow a pen in nine positions, head still, lids held up",
        f: "The left eye stops short turning in (adduction −2). The right eye stops short going up (elevation −1). All other directions are full.", abn: true, ev: ["e_ophth"],
        anim: { kind: "exam", opts: { lesion: EYES, lids: { R: 0.1, L: 0.3 } }, label: "Animation of his eye movements", title: "His eye movements at 17:05" },
        why: "Two muscles in two eyes are weak. Before you name a nerve, ask what else a left third nerve palsy would stop in that eye, and whether it could touch the right one.", syn: "eye movements nine positions follow the pen gaze ductions ophthalmoplegia"
      },
      {
        id: "eom-ductions", m: "Each eye alone, the other covered",
        f: "The same limits: left adduction −2, right elevation −1. No pain on movement.", abn: true, ev: ["e_ophth"],
        why: "The muscles themselves are weak. In an old squint that has come loose, each eye moves fully when it is tested alone.", syn: "each eye alone monocular ductions cover the other eye"
      },
      {
        id: "eom-hold", m: "Hold right gaze for 60 seconds, then rest",
        f: "Single at first. Double after 8 seconds. Over the next half minute the left eye slides outward from its corner. After 20 seconds of looking straight ahead he sees one pen again.", abn: true, ev: ["e_gaze_tires"], extra: true,
        why: "Weakness that grows as you hold and goes when you rest. After a brainstem stroke the images are as far apart at the first second as at the sixtieth.", syn: "sustained gaze hold right gaze sixty seconds fatigue double after seconds"
      },
      {
        id: "eom-sacc", m: "Twenty quick looks between two fingers, left and right",
        f: "The first looks are fast and almost on target. From about the tenth, the left eye starts fast, stops a third of the way short and creeps the rest.", abn: true, ev: ["e_sacc_fast_short"], extra: true,
        why: "Fast but short: the command from the brainstem is normal and the muscle runs out. In an internuclear ophthalmoplegia the inward-turning eye is slow from the very first look.", syn: "saccades quick looks between fingers repeated saccades slowing"
      },
      {
        id: "eom-conv", m: "Follow a pen to the nose, three times",
        f: "The first time the left eye turns in and holds for 4 seconds. The third time it gives way at once.", abn: true, ev: ["e_conv_fails"], extra: true,
        why: "In an internuclear ophthalmoplegia convergence is usually kept, because the muscle is fine and only one of its orders is lost. Here the same muscle fails whatever the order.", syn: "convergence pen to the nose near"
      },
      {
        id: "eom-nyst", m: "Look for nystagmus: straight ahead, then 10 seconds in each direction",
        f: "None. In particular none in the right eye when it looks out to the right.", ev: ["e_no_nyst"],
        why: "Beating of the outward-looking eye is what a lesion of the brainstem tract between the eye muscle nuclei usually adds.", syn: "nystagmus gaze evoked beating eye"
      },
      {
        id: "eom-doll", m: "He looks at your nose while you turn his head: side to side, then up and down",
        f: "The left eye still stops short turning in, the right eye still stops short going up.", ev: ["e_infranuclear"], extra: true,
        why: "The reflex goes around the gaze centers of the brain, and the eyes still stop short, so the fault lies below them, in nerve, junction or muscle. In progressive supranuclear palsy the eyes would now move fully.", syn: "doll's eyes oculocephalic head turning vestibulo-ocular reflex"
      },
      {
        id: "eom-again", m: "Repeat the whole eye examination 45 minutes later, after a rest",
        f: "17:50. Left adduction now −1, right elevation full. After 40 seconds of right gaze the right eye lags turning out (−1), which it did not do before. Drift 4 prism diopters, no height difference.", abn: true, ev: ["h_dip_var"], extra: true, table: "eom",
        why: "Not the same muscles twice, while a nerve palsy or a stroke measures the same an hour later. Put both sets of numbers in the chart, because the change is the finding.", syn: "repeat the eye examination later again after rest second examination"
      }
    ]
  },
  {
    group: "Face, jaw and throat",
    items: [
      {
        id: "fa-sens", m: "Light touch and pinprick on forehead, cheek and chin; wisp of cotton on each cornea",
        f: "Equal on both sides. He feels both corneas at once; the blink that follows is weak on both sides.", ev: ["e_sens"],
        why: "The message arrives and the muscle answers feebly. Numbness on one side of the face would move the problem to the brainstem or the fifth nerve.", syn: "facial sensation pinprick corneal reflex trigeminal"
      },
      {
        id: "fa-jaw", m: "He bites down, you push the chin down; then he opens against your hand",
        f: "Closing 4−/5: the jaw opens with moderate pressure. Opening 4+/5.", abn: true, ev: ["e_jaw"],
        why: "This is why he holds his chin and why steak is finished. One stroke hardly ever weakens the bite, because each side of the jaw takes orders from both halves of the brain.", syn: "jaw strength bite masseter open against resistance"
      },
      {
        id: "fa-chew", m: "Bite on a folded tongue blade 30 times, then test the jaw again",
        f: "Slows at the 15th bite and stops at the 22nd. Jaw closing is then 3/5.", abn: true, ev: ["e_jaw"], extra: true,
        why: "Half a dinner, reproduced in a minute. Weakness that you can bring on by use is the pattern to look for tonight.", syn: "repeated chewing tongue blade jaw fatigue chew thirty times"
      },
      {
        id: "fa-eyes", m: "Squeeze the eyes shut while you try to open them; then keep them closed gently for 30 seconds",
        f: "Lashes not buried, and both lids can be opened against some resistance: 4−/5 right and left. After 20 seconds of gentle closing a 2 mm strip of white shows on the left.", abn: true, ev: ["e_orbic"],
        why: "Both sides, upper face as weak as lower: a stroke in one hemisphere spares eye closure, and a facial nerve palsy takes one side. Eye opening and eye closing are weak together in only a few diseases, all of nerve, junction or muscle.", syn: "eye closure orbicularis oculi squeeze the eyes shut peek sign"
      },
      {
        id: "fa-smile", m: "“Show me your teeth.” Then make him laugh",
        f: "The middle of the upper lip lifts and the corners stay flat, so the smile looks like a snarl. Same on both sides. He says he looks angry in every picture from the birthday.", abn: true, ev: ["e_smile"],
        why: "The muscles that pull the corners up and out are weak on both sides. This morning the same face was scored as a droop, one point on the stroke scale.", syn: "smile show your teeth facial weakness snarl myasthenic sneer"
      },
      {
        id: "fa-cheeks", m: "Blow out the cheeks and let me press them; then whistle",
        f: "Air leaks at the lips on both sides with light pressure. He cannot whistle. Last month he could.", abn: true, ev: ["e_orbic"],
        why: "The ring of muscle around the mouth is weak all the way round. Remember it when you measure his breathing: air will leak around a mouthpiece, so use a face mask.", syn: "blow out the cheeks whistle lips orbicularis oris air leak"
      },
      {
        id: "fa-hear", m: "Finger rub at each ear; ask about spinning when he turns his head",
        f: "Hears both sides, high notes less well. No spinning.",
        why: "Hearing loss or vertigo on one side together with double vision would point to the brainstem and its artery.", syn: "hearing finger rub vertigo"
      },
      {
        id: "fa-palate", m: "Say “ah” ten times and watch the palate; then touch each side for the gag",
        f: "Rises evenly the first three times and hardly moves by the tenth. Gag present on both sides.", abn: true, ev: ["e_palate"],
        why: "Even, and worse with use. After a stroke on one side the uvula is pulled across to the strong side, and it does that the first time.", syn: "palate say ah uvula gag soft palate elevation nasal"
      },
      {
        id: "fa-count", m: "Count aloud from 1 to 50 at normal speed, and listen",
        f: "Clear to about 30, thicker from 38, through the nose by 45. He stops for air at 14, 27 and 39.", abn: true, ev: ["e_count"],
        why: "The first sentence you hear is the best he has, so make him talk. The slur of a stroke is there from the first word.", syn: "count to fifty aloud voice fatigue nasal speech counting"
      },
      {
        id: "fa-nose", m: "“Baby buggy” with the nose open, then pinched, straight after the counting",
        f: "Clearer with the nose pinched. A cold mirror held under it fogs with every b.", abn: true, ev: ["e_palate"], extra: true,
        why: "Air escapes through a palate that no longer shuts. Yesterday’s water took the same way.", syn: "nasal air escape baby buggy mirror hypernasal"
      },
      {
        id: "fa-water", m: "Sitting upright: three teaspoons of water, then sips from a cup. Listen to the voice after each; stop at the first cough",
        f: "The teaspoons go down. On the second sip, about 20 mL in all, he coughs, and the voice stays wet. Stopped.", abn: true, ev: ["e_swallow"],
        why: "He passed the same screen this morning, rested, with three sips; his swallow changes through the day like his speech, so the pass at 08:05 tells you nothing at 18:00. Nothing by mouth, tablets included.", syn: "water swallow test teaspoons sips cup wet voice bedside swallow", is: "swallow-screen"
      },
      {
        id: "fa-scm", m: "Turn the head against your hand; shrug the shoulders",
        f: "Turning 4+/5 on both sides. Shrug 5/5.", abn: true,
        why: "Mild and equal on both sides, in keeping with the neck and the face.", syn: "sternocleidomastoid head turning shoulder shrug trapezius"
      },
      {
        id: "fa-tongue", m: "Tongue resting on the floor of the mouth for a minute; then pushed into each cheek, ten times",
        f: "Full, smooth, no flicker. Pushes 5/5, 4+/5 after ten. Quick from side to side.", ev: ["e_fasc"],
        why: "A thin tongue that flickers at rest and moves slowly would point to ALS, the other disease that starts with slurred speech at his age.", syn: "tongue bulk fasciculation protrusion push into the cheek atrophy"
      }
    ]
  },
  {
    group: "Strength, and strength after use",
    items: [
      {
        id: "mo-bulk", m: "Shoulders, back, hands and calves uncovered; watch each for a minute or two in good light",
        f: "Thick forearms, no wasting, no fasciculations.", ev: ["e_fasc"],
        why: "Weak muscles that look full and lie still. Wasting and twitching would mean the nerve cells are dying.", syn: "muscle bulk wasting atrophy fasciculations inspection of the muscles"
      },
      {
        id: "mo-tone", m: "Roll the wrists, bend the elbows, lift each knee quickly off the bed",
        f: "Normal tone, no catch, no clonus.", ev: ["e_umn"],
        why: "No sign of damage to the motor pathway above the nerve cell.", syn: "tone spasticity rigidity clonus catch"
      },
      {
        id: "mo-drift", m: "Arms out, palms up, eyes closed, 10 seconds",
        f: "No drift, no turning of the palms.", ev: ["e_no_drift"],
        why: "The standard stroke test lasts ten seconds, and he passes it. His arms fail at one minute.", syn: "pronator drift arms out ten seconds eyes closed"
      },
      {
        id: "mo-neck", m: "Chin to chest against your hand; then push the head back into your hand",
        f: "Flexion 3/5: he lifts the head but cannot hold it against any pressure. Extension 4+/5.", abn: true, ev: ["e_neck"],
        why: "The neck and the diaphragm share nerve roots and tend to weaken together. When you find a weak neck, measure the breathing before you leave the room.", syn: "neck flexion chin to chest neck extension head against resistance"
      },
      {
        id: "mo-head", m: "Lying propped: hold the head off the pillow for as long as you can, with a watch",
        f: "8 seconds.", abn: true, ev: ["e_neck"], extra: true,
        why: "A number that the night team can repeat. Two minutes is full marks.", syn: "head lift off the pillow hold the head timed"
      },
      {
        id: "mo-power", m: "Strength muscle by muscle: once, then again after use where it matters",
        f: "Almost full on the first try in every limb muscle. Face, neck and the fingers’ extensors are the exceptions.", table: "power", abn: true,
        why: "Read the columns side by side. The chart has said “5/5 strength” for seven weeks, and each time it was true for the first try.", syn: "strength testing muscle by muscle mrc power grading"
      },
      {
        id: "mo-deltoid", m: "Test the shoulders, then 30 arm lifts to the horizontal, then test at once",
        f: "5/5 before. He slows from the 18th lift. After 30: 4−/5 on both sides.", abn: true, ev: ["e_deltoid"],
        why: "The weakness appears in front of you. After a stroke or in a muscle disease the first try is as weak as the thirtieth.", syn: "shoulder abduction thirty arm lifts repeated effort deltoid fatigue"
      },
      {
        id: "mo-again", m: "Rest the arms for 2 minutes and test the shoulders once more",
        f: "Back to 5−/5 on both sides.", abn: true, ev: ["e_recovers"], extra: true,
        why: "It leaves with rest, within minutes. That is the second half of the pattern, and most people forget to test it.", syn: "test again after rest two minutes recovery repeat strength"
      },
      {
        id: "mo-arms", m: "Arms straight out at shoulder height, palms down, seated, with a watch",
        f: "Right 72 seconds, left 61. They sink together.", abn: true, ev: ["e_arms_timed"], extra: true,
        why: "Four minutes is full marks. Both arms tire alike, which a stroke on one side would not do.", syn: "arms held out timed arm hold endurance"
      },
      {
        id: "mo-grip", m: "Hand dynamometer: best of two; then ten squeezes and one more",
        f: "Right 34 kg, left 30 kg. After ten squeezes 27 and 23 kg.", abn: true, ev: ["e_arms_timed"], extra: true,
        why: "A fifth of his grip is gone after ten squeezes. In Lambert-Eaton syndrome the first few squeezes make the grip stronger, not weaker.", syn: "grip dynamometer hand strength repeated squeezes"
      },
      {
        id: "mo-fingers", m: "Hold the fingers straight while you press down on them; 20 finger lifts; again",
        f: "4+/5 on both sides, 4/5 after 20 lifts.", abn: true,
        why: "The hands take part, less than the shoulders. Wrists and small hand muscles are 5/5, so this is no single nerve or root.", syn: "finger extensors repeated finger lifts"
      },
      {
        id: "mo-hip", m: "Hip flexion against your hand; then ten rises from a chair without the arms",
        f: "5/5 on both sides. Ten rises in 27 seconds, the last three slower.", ev: ["e_hip"],
        why: "The legs are the strongest part of him. Lambert-Eaton syndrome begins there, with stairs and low chairs.", syn: "hip flexion rise from a chair proximal leg strength"
      },
      {
        id: "mo-legs", m: "Each leg held straight at 45 degrees, lying propped, with a watch",
        f: "Right 58 seconds, left 52.", abn: true, extra: true,
        why: "Full marks are 100 seconds. The legs look normal until you time them.", syn: "leg held up timed straight leg raise endurance"
      },
      {
        id: "mo-myot", m: "Squeeze my fingers and let go fast; then a tap on the thumb muscle with the hammer",
        f: "Lets go at once. No dimple, no slow opening.", ev: ["e_no_myotonia"], extra: true,
        why: "A slow release would mean myotonic dystrophy, which also gives low lids and a weak face, but over decades.", syn: "myotonia grip release percussion thumb slow relaxation"
      }
    ]
  },
  {
    group: "Reflexes",
    items: [
      {
        id: "re-dtr", m: "Biceps, brachioradialis, triceps, knee, ankle, both sides",
        f: "2+ and equal, ankles 1+.", ev: ["e_reflex"], table: "reflex",
        why: "Normal for 71. Absent reflexes would point to Miller Fisher or Lambert-Eaton syndrome, brisk ones to ALS or a lesion above.", syn: "reflexes deep tendon biceps knee ankle jerks"
      },
      {
        id: "re-effort", m: "Knee jerk; ten seconds of kicking out against your hand as hard as he can; knee jerk again at once",
        f: "2+ before, 2+ after.", ev: ["e_no_facil"], extra: true,
        why: "A reflex that is missing and comes back after ten seconds of effort is the signature of Lambert-Eaton syndrome. His was there all along.", syn: "reflexes after effort facilitation post exercise lambert eaton"
      },
      {
        id: "re-jaw", m: "Jaw jerk, mouth half open, tap your own finger on the chin",
        f: "Present, not brisk.", ev: ["e_umn"],
        why: "A brisk jaw jerk places the trouble above the pons on both sides, as in ALS or after small strokes in both hemispheres.", syn: "jaw jerk masseter reflex"
      },
      {
        id: "re-plantar", m: "Outer edge of each sole; flick of the middle fingertip; quick push up on the foot",
        f: "Both toes go down. No Hoffmann sign, no clonus.", ev: ["e_umn"],
        why: "Three quick checks of the motor pathway, all silent. A brainstem stroke that slurs speech usually leaves a mark on one of them.", syn: "plantar babinski hoffmann clonus toes"
      }
    ]
  },
  {
    group: "Sensation, coordination and gait",
    items: [
      {
        id: "se-pin", m: "Pin and light touch: hands, trunk, feet, both sides",
        f: "Normal and equal.", ev: ["e_sens"],
        why: "Motor and nothing but motor. Sensory loss would take the problem out of the junction and the muscle.", syn: "pinprick light touch sensation sensory examination"
      },
      {
        id: "se-vib", m: "128 Hz tuning fork on both big toes; toe position with eyes closed",
        f: "Felt for 6 seconds on both sides. Position 10 of 10.", ev: ["e_sens"],
        why: "A shade less than in a young man, as expected at 71.", syn: "vibration tuning fork position sense proprioception"
      },
      {
        id: "co-fnf", m: "Finger to nose ten times on each side; heel down the shin",
        f: "Accurate, no tremor. From the eighth round the arm tires but does not miss.", ev: ["e_atax"],
        why: "Tiring is not ataxia. A cerebellar stroke misses the target on the first round, and Miller Fisher syndrome would do it on both sides.", syn: "finger to nose heel shin coordination ataxia dysmetria"
      },
      {
        id: "co-gait", m: "Ten meters, turn, then heel to toe",
        f: "Steady, normal base and arm swing. One side step in ten when heel to toe.", ev: ["e_atax"],
        why: "He walks well with a disease that may stop his breathing. Gait tells you nothing about tonight.", syn: "gait walking tandem heel to toe"
      },
      {
        id: "co-romb", m: "Feet together, eyes closed, 30 seconds",
        f: "Steady.", ev: ["e_atax"],
        why: "Position sense and balance are intact.", syn: "romberg eyes closed standing balance"
      }
    ]
  },
  {
    group: "Add it up",
    items: [
      {
        id: "sc-nihss", m: "Score the NIH Stroke Scale again, item by item (17:10)",
        f: "3 points: gaze 1, face 1, dysarthria 1. This morning the emergency department counted 2.", abn: true, table: "nihss",
        why: "The scale was built for strokes. It has no item for lids, neck, swallowing or breathing, and none for getting worse with use, so a man in danger scores 3.", syn: "nih stroke scale score again nihss"
      },
      {
        id: "sc-timed", m: "Write the timed tests in one table for the next examiner",
        f: "See the table. Breath count, neck flexion and arm hold go on the order sheet, every 2 hours through the night.", abn: true, table: "timed", extra: true,
        why: "“Stable” means nothing if nobody measured. These need a watch, a ruler and three minutes.", syn: "timed tests table summary for the next examiner"
      }
    ]
  }
],

tables: {
  lids: { cols: ["Opening between the lids, mm", "Right", "Left"], rows: [
    ["Tired: after 60 s of looking up", "6", "4"],
    ["After 2 min with both eyes closed, no ice", "7", "6"],
    ["Tired again", "6", "4"],
    ["After 2 min of ice on the left lid", "7 (no ice)", "8"]
  ] },
  eom: { cols: ["0 = full, −4 = no movement past the middle", "Right 17:05", "Left 17:05", "Right 17:50", "Left 17:50"], rows: [
    ["Turning in", "0", "−2", "0", "−1"],
    ["Turning out", "0", "0", "−1 (after 40 s)", "0"],
    ["Up", "−1", "0", "0", "0"],
    ["Down", "0", "0", "0", "0"],
    ["Eyes drift apart, prism diopters", "8", "", "4", ""],
    ["Left eye higher, prism diopters", "", "4", "", "0"]
  ] },
  power: { cols: ["Muscle", "Right, first try", "Right, after use", "Left, first try", "Left, after use"], rows: [
    ["Neck flexion", "3", "–", "3", "–"],
    ["Neck extension", "4+", "–", "4+", "–"],
    ["Deltoid", "5", "4− (30 lifts)", "5", "4− (30 lifts)"],
    ["Biceps", "5", "5−", "5", "5−"],
    ["Triceps", "5−", "4 (20 pushes)", "5−", "4 (20 pushes)"],
    ["Wrist extensors", "5", "5", "5", "5"],
    ["Finger extensors", "4+", "4 (20 lifts)", "4+", "4 (20 lifts)"],
    ["First dorsal interosseous", "5", "5", "5", "5"],
    ["Hip flexors", "5", "5", "5", "5"],
    ["Quadriceps", "5", "5", "5", "5"],
    ["Hamstrings", "5", "5", "5", "5"],
    ["Tibialis anterior", "5", "5", "5", "5"],
    ["Calf (20 heel raises)", "5", "5", "5", "5"]
  ] },
  reflex: { cols: ["", "Right", "Left"], rows: [
    ["Biceps (C5–6)", "2+", "2+"], ["Brachioradialis (C5–6)", "2+", "2+"], ["Triceps (C7)", "2+", "2+"], ["Knee (L3–4)", "2+", "2+"],
    ["Knee, after 10 s of effort", "2+", "2+"], ["Ankle (S1)", "1+", "1+"], ["Sole", "down", "down"]
  ] },
  nihss: { cols: ["Item", "07:35, emergency department", "17:10, neurology"], rows: [
    ["1a to 1c Alertness, questions, commands", "0", "0"], ["2 Best gaze", "0", "1"], ["3 Visual fields", "0", "0"], ["4 Facial palsy", "1", "1"],
    ["5 to 6 Arms and legs", "0", "0"], ["7 Limb ataxia", "0", "0"], ["8 Sensory", "0", "0"], ["9 Best language", "0", "0"], ["10 Dysarthria", "1", "1"],
    ["11 Extinction and inattention", "0", "0"], ["<b>Total</b>", "<b>2</b>", "<b>3</b>"]
  ] },
  timed: { cols: ["Test", "Right", "Left", "Full marks"], rows: [
    ["Side gaze until double (to the right)", "8 s", "", "over 60 s"], ["Arm held out", "72 s", "61 s", "240 s"], ["Head off the pillow", "8 s", "", "120 s"], ["Leg held up at 45°", "58 s", "52 s", "100 s"],
    ["Grip", "34 kg", "30 kg", "45 and 35 kg"], ["Counting aloud until nasal", "45", "", "clear at 50"], ["One-breath count", "14", "", "25"]
  ] }
},

dispo: {
  phase: 2, tab: "Decision", step: "Decide where he spends the night",
  q: "18:20. Vital capacity 1.90 L (22.6 mL/kg), pull in −38 cmH₂O, breath count 14, SpO₂ 95% on room air, blood gas normal. He coughs on water and cannot lie flat. The intensive care team has looked at the numbers and says he does not meet their criteria. Where does he spend the night?",
  options: [
    { id: "ward", label: "Stay on 7 West with telemetry", detail: "Neuro checks every 4 hours, a saturation monitor, and a note to call if he gets worse.", inpatient: true,
      then: "The breathing is measured again at 23:00 by the nurse who has six other patients, or not at all. The saturation alarm stays quiet until he is exhausted, and the tube goes in wherever he happens to be." },
    { id: "stepdown", label: "Step-down unit", detail: "Saturation and end-tidal carbon dioxide all night, vital capacity and pull every 2 hours, nothing by mouth, written limits for calling the intensive care team.", inpatient: true },
    { id: "icu", label: "Intensive care now", detail: "The same measurements, with suction and the airway team in the building, before he needs them.", inpatient: true,
      then: "You have to argue for it: the numbers are above their limits and the unit is full. The argument that works is the next six hours, not the last one." },
    { id: "tube", label: "Intensive care, and put the tube in this evening", detail: "Do it while he is strong, awake and fasted, instead of waiting for the night.", inpatient: true,
      then: "He can still talk in phrases, cough a little and hold 95% on room air, and the treatment has not started. A tube now takes away the measurements that tell you whether he needs one, and buys the pneumonia and the days of weaning in advance." }
  ],
  actual: "stepdown",
  reveal: "<p><b>What happened:</b> the intensive care team declined at 18:20 and he went to <b>step-down</b> at 19:00, with a rule written on the door: call if the vital capacity falls to 1.5 L or he cannot clear his mouth. Do the arithmetic on that rule before you accept it: 1.5 L in a man of 84 kg is 17.9 mL/kg, below the 20 mL/kg the unit itself quotes, so the call was set to come after he had crossed the line. Neurology asked for 1.7 L, which is 20 mL/kg, and for a call at any fall of more than 15% between two measurements. What the rule was worth is in the next phase.</p>\n<ul><li><b>Why intensive care at once would have been better:</b> a swallow that failed at 18:00, a belly that moves inward when he lies flat, a day of drugs that weaken the handover still in his blood, and strength that changes within hours. Guidance for this kind of weakness says that the early signs should lead to admission to intensive care at once, before the numbers cross anyone’s limits. He meets the plain-language version of that: he cannot protect his own airway tonight.</li>\n<li><b>Why step-down can be defended:</b> at 17:00 every number was above the limits in common use: vital capacity 20 mL/kg, pull −30 cmH₂O, push 40 cmH₂O, or a fall of more than 30%.[@Lawn2001] Those limits come from a series of people with Guillain-Barré syndrome and are borrowed for every other cause of weak breathing. The plan works only if somebody measures every two hours and calls.</li>\n<li><b>Why the ward is wrong:</b> a nurse with six patients watches the saturation, and the saturation moves last.</li>\n<li><b>Why the tube tonight is wrong:</b> he is still moving air, and nobody intubates a number. Prepare for it, name the hour and the person, and measure.</li></ul>"

},

dx: {
  title: "Generalized myasthenia gravis with acetylcholine receptor antibodies and a thymoma. Myasthenic crisis after an infection and three drugs that weaken neuromuscular transmission",
  words: ["myasthenia", "thymoma"],
  bullets: [
    "<b>The pattern at the bedside:</b> three months of weak lids, eye muscles, jaw, palate, neck and shoulders, worse with use and by evening, gone after sleep, with normal pupils, reflexes and sensation. Ice raised the left lid from 4 to 8 mm; a gain of 2 mm or more was found in 16 of 20 people with ptosis from myasthenia and in none of 20 with other causes.[@Golnik1999]",
    "<b>Nerve stimulation:</b> at 3 Hz the trapezius lost 24% by the fourth response, repaired to 6% after ten seconds of effort and lost 27% three minutes later. The hand muscle lost 7%, which is under the usual 10% limit: test a weak, proximal muscle.[@Lamb2020 @Costa2004]",
    "<b>Antibodies:</b> binding 14.2 nmol/L (below 0.4), modulating 78%, striational 1:1,920. The binding test is positive in about 88% of people with clinical myasthenia and very specific.[@Vincent1985] It took four days; the decision to treat took ten minutes.",
    "<b>The chest:</b> a 3.1 cm thymoma, WHO type B1, Masaoka-Koga stage IIa, removed completely on Day 40. In one cohort 148 of 964 people with myasthenia (15.4%) had one,[@AlvarezVelasco2021] so everyone with the diagnosis needs a CT or MRI of the chest.[@Gilhus2024]",
    "<b>Why that night:</b> an infection, the most common trigger (38% of crises),[@Thomas1997] then levofloxacin, azithromycin and 2 g of IV magnesium within 48 hours. For one course of either antibiotic the risk of worsening is small, under 2.5%;[@Uysal2025] he had both, and IV magnesium on top.[@Petrucelli2024]",
    "<b>Why it was called TIA:</b> he is 71 with high blood pressure, he arrived late each time and was well by midnight, and the diffusion scan was normal. So is the scan of most people with a definite TIA (34.3% are positive).[@Brazzelli2014] The scan could not settle it. The time of day could.",
    "<b>One year later:</b> MG-ADL 2 on prednisone 5 mg, azathioprine 200 mg and pyridostigmine, one relapse on the way. That is a good result: with thymoma the disease is harder to control than without (odds ratio for treatment-refractory disease 2.28, 95% CI 1.43 to 3.63).[@AlvarezVelasco2021]"
  ],
  source: "Composite teaching case written for this library; not a real patient. Name, record number and portrait are fictional. Values without a citation were chosen for teaching and agree across chart, images and results."
}

});
})();
