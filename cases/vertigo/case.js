/* vertigo: patient, phases, history, examination, tables, vital signs, flowsheets, decision, diagnosis.
   Every value comes from dossiers/vertigo.facts.md. Imaging sizes sit in SIZE, the same names as in notes.js: change both. */
(function () {
"use strict";
const SIZE = { v47: "28 mL", v60: "37 mL" };
/* cells of a flowsheet never wrap in the app: break long entries after about n characters */
const br = (t, n) => t.split(" ").reduce((o, w) => { const l = o[o.length - 1]; if (l && (l + " " + w).replace(/<[^>]+>/g, "").length > (n || 46)) o.push(w); else o[o.length - 1] = l ? l + " " + w : w; return o; }, [""]).join("<br>");

CASEPACK({ id: "vertigo", rev: 5,

  row: {
    bed: "ED 11", title: "The room won’t stop spinning",
    cc: "61M, vertigo and vomiting since this morning. CT head normal, labs fine, exam nonfocal except he is too dizzy to walk. Vestibular neuritis. OK to go with meclizine and ENT follow-up?",
    from: "Emergency Medicine", urgency: "Urgent", paged: "18:20", setting: "ED", minutes: 48,
    topic: "Cerebellar infarct (left PICA) that looked like vestibular neuritis, then swelled",
    lesson: "In a person who has been dizzy for hours and has nystagmus, three eye movements at the bedside find a stroke that CT cannot see and early MRI can miss; and a cerebellar stroke is most dangerous after the first day, not on it.",
    objectives: [
      "Sort dizziness by timing and trigger before anything else",
      "Do and read the head impulse, nystagmus and skew tests plus sitting and gait, and know when they do not apply",
      "Watch a swelling lesion in the back of the skull and act before the brainstem fails"
    ],
    level: "Core"
  },

  spoilers: ["PICA", "posterior inferior cerebellar", "cerebellar infarct", "cerebellar infarction", "cerebellar stroke", "infarct", "infarction", "craniectomy", "decompression", "hydrocephalus", "herniation"],

  patient: {
    name: "Daniel Park", initials: "D. P.", age: "61 y", sex: "M", pronoun: "he", race: "Asian (Korean American)", hand: "right",
    weight: "78 kg", kg: 78, height: "174 cm", bmi: "25.8", allergies: "None known", code: "Full", pcp: "Internal medicine (community practice)",
    job: "Owns a small restaurant", mrn: "TC-0003", dob: "", cc: "Vertigo and vomiting since 08:00",
    look: { tone: 0.72, iris: "brown", hair: "grey", age: 61 },
    portrait: "img/portrait.svg", portraitCredit: "Illustration made for this case; not a real person."
  },

  phases: [
    { label: "The call", sub: "Emergency department, hour 10", location: "ED 11", encounter: "ED visit", attending: "Emergency Medicine", when: "Day 0 · 18:35", open: { tab: "notes", note: "n-ed" } },
    { label: "The scans", sub: "Emergency department, hours 11 to 14", location: "ED 11", encounter: "ED visit", attending: "Emergency Medicine", when: "Day 0 · 19:05", open: { tab: "results" } },
    { label: "Day 1", sub: "Stroke unit, hours 14 to 40", location: "Stroke unit, bed 4", encounter: "Inpatient admission", attending: "Neurology (stroke)", when: "Day 1 · 08:40", open: { tab: "exam" } },
    { label: "Day 2", sub: "The night nurse calls. Hours 46 to 59", location: "Stroke unit, bed 4, then neuro ICU, bed 9", encounter: "Inpatient admission", attending: "Neurology, then neurocritical care", when: "Day 2 · 06:05", open: { tab: "notes", note: "n-night" } },
    { label: "That evening", sub: "From hour 60 to day 90", location: "Neuro ICU, bed 9", encounter: "Inpatient admission, then clinic", attending: "Neurocritical care", when: "Day 2 · 20:00", open: { tab: "notes", note: "n-page" } }
  ],

  consult: {
    time: "Day 0 · 18:20", from: "Emergency Medicine", urgency: "Urgent (seen within 1 h)",
    reason: "61M, vertigo and vomiting since this morning. CT head normal, labs fine, exam nonfocal except he is too dizzy to walk. Vestibular neuritis.",
    question: "OK to go with meclizine and ENT follow-up?"
  },

  tabs: { dispo: 2 },

  triage: {
    time: "Day 0 · 15:18", arrival: "By car with his wife, wheelchair from the curb",
    cc: "“The room won’t stop spinning.”", esi: "ESI 3",
    note: "61M, dizzy and vomiting since 08:00, six times. Eyes closed, basin in his lap. Speech clear, face even, squeezes both hands. Fingerstick glucose 118. ECG done 15:24, seen by a physician. Could not stand for a weight; stated 78 kg. Inner ear? To the waiting area, no bed free."
  },

  vitals: [
    { t: "Day 0 15:18 (triage)", T: "36.6 °C", HR: "84", BP: "172/94", RR: "18", SpO2: "98% RA", pain: "“Not pain, spinning”", more: [["Glucose", "118 mg/dL"], ["GCS", "15"], ["Hour", "7"]] },
    { t: "Day 0 18:35 (neurology)", T: "36.6 °C", HR: "78", BP: "168/90", RR: "16", SpO2: "98% RA", pain: "See history", more: [["GCS", "15"], ["Hour", "11"]] },
    { t: "Day 0 22:10", T: "36.7 °C", HR: "76", BP: "162/88", RR: "16", SpO2: "97% RA", pain: "3/10", phase: 3, more: [["GCS", "15"], ["Hour", "14"]] },
    { t: "Day 1 08:00", T: "36.8 °C", HR: "74", BP: "158/86", RR: "16", SpO2: "97% RA", pain: "3/10", phase: 3, more: [["Glucose", "112 mg/dL"], ["GCS", "15"], ["Hour", "24"]] },
    { t: "Day 1 20:00", T: "36.8 °C", HR: "72", BP: "164/88", RR: "16", SpO2: "97% RA", pain: "4/10", phase: 4, more: [["GCS", "15"], ["Hour", "36"]] },
    { t: "Day 2 06:00", T: "36.9 °C", HR: "64", BP: "174/90", RR: "14", SpO2: "96% RA", pain: "7/10", phase: 4, more: [["Glucose", "121 mg/dL"], ["GCS", "14"], ["Hour", "46"]] },
    { t: "Day 2 14:00", T: "36.9 °C", HR: "62", BP: "170/88", RR: "14", SpO2: "97% 2 L", pain: "6/10", phase: 4, after: ["n4-wish", "p-wish"], more: [["GCS", "14"], ["Hour", "54"]] },
    { t: "Day 2 20:00", T: "37.1 °C", HR: "54", BP: "188/92", RR: "12", SpO2: "95% 2 L", pain: "Cannot say", phase: 5, more: [["Glucose", "134 mg/dL"], ["GCS", "13"], ["Hour", "60"]] },
    { t: "Day 4 12:00", T: "37.2 °C", HR: "82", BP: "146/78", RR: "18", SpO2: "96% 2 L", pain: "4/10", phase: 5, after: ["n5-day4", "p-outcome"], more: [["Glucose", "128 mg/dL"], ["GCS", "14"]] },
    { t: "Day 12 09:00", T: "36.7 °C", HR: "74", BP: "132/78", RR: "16", SpO2: "98% RA", pain: "2/10", phase: 5, after: ["n5-day12", "p-outcome"], more: [["GCS", "15"]] },
    { t: "Day 90 10:20", T: "36.6 °C", HR: "70", BP: "126/76", RR: "14", SpO2: "98% RA", pain: "0/10", phase: 5, after: ["n5-day90", "p-clinic"], more: [["GCS", "15"]] }
  ],

  dxCodes: [
    { n: "Dizziness and giddiness", code: "R42" },
    { n: "Vomiting", code: "R11.10" },
    { n: "Hypertension", code: "I10" },
    { n: "High cholesterol", code: "E78.5" },
    { n: "Prediabetes", code: "R73.03" },
    { n: "Former smoker", code: "Z87.891" },
    { n: "Nystagmus, gaze-evoked, direction-changing", code: "H55.09", after: "em-left" },
    { n: "Vertigo of central origin", code: "H81.4", phase: 2 },
    { n: "Occlusion of the left vertebral artery", code: "I65.02", phase: 3 },
    { n: "Cerebral infarction due to thrombosis of left vertebral artery", code: "I63.012", phase: 5 },
    { n: "Cerebellar stroke syndrome", code: "G46.4", phase: 5 },
    { n: "Cerebral edema", code: "G93.6", phase: 5 },
    { n: "Compression of brain", code: "G93.5", phase: 5 },
    { n: "Obstructive hydrocephalus", code: "G91.1", phase: 5 },
    { n: "Sixth nerve palsy, left", code: "H49.22", phase: 5 }
  ],

  flowsheets: [
    { id: "fs-neuro", title: "Neuro checks, stroke unit, the first night", phase: 3,
      cols: ["Time", "Hour", "GCS (E V M)", "Pupils, mm", "Headache", "Vomited", "BP", "HR", "Nurse’s entry"],
      rows: [
        ["Day 0 22:10", "14", "15 (4 5 6)", "3, brisk", "3", "No", "162/88", "76", br("Two people to turn him. Head of bed 30 degrees. Rails up, basin and bell at his right hand.")],
        ["Day 1 00:00", "16", "15 (4 5 6)", "3, brisk", "3", "No", "160/86", "74", br("Asleep between checks. Wakes to his name.")],
        ["02:00", "18", "15 (4 5 6)", "3, brisk", "3", "No", "156/84", "72", br("Asks what time the fish comes. Fish comes on Fridays, he says.")],
        ["04:10", "20", "15 (4 5 6)", "3, brisk", "3", "Once", "162/88", "80", br("Vomited after turning to the left. Ondansetron 4 mg IV.")],
        ["06:00", "22", "15 (4 5 6)", "3, brisk", "3", "No", "158/86", "74", br("Blood drawn.")],
        ["08:00", "24", "15 (4 5 6)", "3, brisk", "3", "No", "158/86", "74", br("Washed his own face, lying back.")]
      ],
      note: "At every check both eyes turned out fully, and the nystagmus beat right on right gaze and left on left gaze." },

    { id: "fs-neuro2", title: "Neuro checks, stroke unit, day 1 and the second night", phase: 4,
      cols: ["Time", "Hour", "GCS (E V M)", "Pupils, mm", "Headache", "Vomited", "BP", "HR", "Nurse’s entry"],
      rows: [
        ["Day 1 12:00", "28", "15 (4 5 6)", "3, brisk", "2", "No", "156/84", "72", br("Half a bowl of rice soup. Says it needs salt.")],
        ["16:00", "32", "15 (4 5 6)", "3, brisk", "3", "No", "160/86", "72", br("Wife and daughter here. Talks, eyes closed.")],
        ["20:00", "36", "15 (4 5 6)", "3, brisk", "4", "No", "164/88", "72", br("Wants the curtain shut. Acetaminophen 650 mg.")],
        ["22:00", "38", "15 (4 5 6)", "3, brisk", "4", "No", "164/88", "70", br("Quiet evening. Left his soup.")],
        ["Day 2 00:15", "40", "15 (4 5 6)", "3, brisk", "5", "Once", "168/90", "70", br("Called the resident, who came: examination unchanged. Checks every hour from now. MRI moved up to 07:00.")],
        ["01:00", "41", "15 (4 5 6)", "3, brisk", "5", "No", "166/88", "70", br("Oriented.")],
        ["02:00", "42", "15 (4 5 6)", "3, brisk", "5", "No", "166/88", "68", br("Oriented. Acetaminophen 650 mg.")],
        ["03:00", "43", "15 (4 5 6)", "3, brisk", "5", "No", "168/88", "68", br("Oriented.")],
        ["04:00", "44", "15 (4 5 6)", "3, brisk", "5", "No", "168/88", "68", br("Had to say his name twice. Oriented.")],
        ["05:00", "45", "15 (4 5 6)", "3, brisk", "6", "No", "170/90", "66", br("Slow to wake; it is five in the morning. Oriented.")],
        ["<b>06:00</b>", "46", "14 (3 5 6)", "3, brisk", "7", "Once", "174/90", "64", br("Opens his eyes only while I talk to him. Right answers, then gone again. Beats coarser to the left. Called at 06:05.")]
      ],
      chart: { kind: "line", x: [14, 16, 18, 20, 22, 24, 28, 32, 36, 38, 40, 41, 42, 43, 44, 45, 46], xlab: "Hours since onset", ylab: "GCS (3 to 15) and headache (0 to 10)", yMin: 0, yMax: 19,
        series: [
          { name: "GCS", color: "navy", y: [15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 14] },
          { name: "Headache", color: "blue", y: [3, 3, 3, 3, 3, 3, 2, 3, 4, 4, 5, 5, 5, 5, 5, 6, 7] }
        ],
        marks: [{ x: 40, label: "checks every hour" }] },
      note: "Both eyes turned out fully at every check. Read the headache column and the last column before you look at the GCS." },

    { id: "fs-io1", title: "Intake and output, stroke unit", phase: 4,
      cols: ["Period", "By mouth", "Intravenous", "Urine", "Vomit", "Balance"],
      rows: [
        ["Day 0 15:10 to 24:00", "120 mL", "1,150 mL", "620 mL", "150 mL", "+500 mL"],
        ["Day 1 00:00 to 24:00", "740 mL", "1,800 mL", "1,690 mL", "120 mL", "+730 mL"],
        ["Day 2 00:00 to 06:00", "60 mL", "450 mL", "410 mL", "210 mL", "−110 mL"]
      ],
      note: "Only 0.9% saline by vein. No dextrose in water and no half-normal saline: free water goes into swollen tissue." },

    { id: "fs-icu", title: "Hourly checks, neuro ICU", phase: 5,
      cols: ["Day 2", "Hour", "GCS (E V M)", "Pupils, mm", "Left eye turns out", "BP", "HR", "RR", "Entry"],
      rows: [
        ["06:12", "46", "14 (3 5 6)", "3, brisk", "Full", "174/90", "64", "14", br("Night resident at the bedside. Neurosurgery called at 06:15.")],
        ["08:30", "48", "14 (3 5 6)", "3, brisk", "Full", "172/90", "64", "14", br("Arrived in the ICU. Card with the triggers taped to the monitor. Headache 6.")],
        ["10:00", "50", "14 (3 5 6)", "3, brisk", "Full", "170/88", "64", "14", br("Femoral and arterial lines in, head never below 30 degrees.")],
        ["12:00", "52", "14 (3 5 6)", "3, brisk", "Full", "168/88", "62", "14", br("Names his daughter, the day, the soup of the day.")],
        ["14:00", "54", "14 (3 5 6)", "3, brisk", "Full", "170/88", "62", "14", br("Family meeting. Answers for himself, eyes shut between sentences.")],
        ["16:00", "56", "14 (3 5 6)", "3, brisk", "Full", "172/90", "62", "14", br("No change. Headache 6.")],
        ["17:00", "57", "14 (3 5 6)", "3, brisk", "Full", "174/90", "60", "14", br("No change.")],
        ["18:00", "58", "14 (3 5 6)", "3, brisk", "Full", "176/90", "60", "14", br("Yawns. Needs a louder voice than at four. Headache 7.")],
        ["19:00", "59", "14 (3 5 6)", "3, brisk", "Full", "178/90", "58", "13", br("ICU fellow examined him: same signs. CT moved up from 21:00 to 20:15.")],
        ["<b>20:00</b>", "60", "13 (3 4 6)", "3, sluggish", "Stops halfway", "188/92", "54", "12", br("Says he is at the restaurant. Three lines of the card. Everyone paged at 20:02.")]
      ],
      chart: { kind: "line", x: [46, 48, 50, 52, 54, 56, 57, 58, 59, 60], xlab: "Hours since onset", ylab: "Systolic pressure (mmHg) and heart rate (per minute)", yMin: 40, yMax: 220,
        series: [
          { name: "Systolic", color: "navy", y: [174, 172, 170, 168, 170, 172, 174, 176, 178, 188] },
          { name: "Heart rate", color: "blue", y: [64, 64, 64, 62, 62, 62, 60, 60, 58, 54] }
        ] },
      note: "Pressure up, pulse down: the body is trying to push blood into a skull that is getting tight. It is a late sign. Read the last column as carefully as the numbers." },

    { id: "fs-vs2", title: "Vital signs, that night and after", phase: 5, after: "n5-consent", rowAfter: { 3: "n5-day4", 4: "n5-day12", 5: "n5-day90" },
      cols: ["Time", "Temp", "HR", "BP", "RR", "SpO₂", "Pain", "GCS", "Glucose"],
      rows: [
        ["Day 2 20:28 (back from CT, after 23.4% saline)", "", "60", "176/88", "14", "95% 2 L", "", "13", ""],
        ["Day 2 20:50 (intubated for the operation)", "", "72", "152/80", "16 (ventilator)", "97% FiO₂ 0.50", "Sedated", "Sedated", ""],
        ["Day 3 06:00 (after surgery)", "37.4 °C", "76", "138/72", "14 (ventilator)", "99% FiO₂ 0.40", "Sedated", "8T", "146 mg/dL"],
        ["Day 4 12:00 (extubated)", "37.2 °C", "82", "146/78", "18", "96% 2 L", "4/10", "14", "128 mg/dL"],
        ["Day 12 09:00", "36.7 °C", "74", "132/78", "16", "98% RA", "2/10", "15", ""],
        ["Day 90 (clinic)", "36.6 °C", "70", "126/76", "14", "98% RA", "0/10", "15", ""]
      ] },

    { id: "fs-na", title: "Sodium, osmolality and hypertonic saline", phase: 5, after: "n5-consent", rowAfter: { 7: "n5-day4", 9: "n5-day12" },
      cols: ["Time", "Sodium, mmol/L", "Osmolality, mOsm/kg", "Given"],
      rows: [
        ["Day 2 08:30", "138", "288", "0.9% saline 75 mL/h"],
        ["Day 2 14:00", "138", "288", "0.9% saline 75 mL/h"],
        ["Day 2 19:00", "139", "289", "0.9% saline 75 mL/h"],
        ["Day 2 20:10 to 20:25", "", "", "<b>23.4% saline 30 mL</b> through the femoral central line"],
        ["Day 2 21:10", "144", "300", "3% saline 40 mL/h from 21:15"],
        ["Day 3 02:00", "147", "306", "3% saline 40 mL/h"],
        ["Day 3 06:00", "148", "308", "3% saline 40 mL/h"],
        ["Day 3 18:00", "149", "310", "3% saline 30 mL/h"],
        ["Day 4 06:00", "148", "308", "3% saline 20 mL/h, stopped at 18:00"],
        ["Day 5 06:00", "145", "301", "0.9% saline 50 mL/h"],
        ["Day 6 06:00", "142", "295", "None"],
        ["Day 7 06:00", "140", "291", "None"]
      ],
      chart: { kind: "line", x: ["D2 08:30", "D2 14:00", "D2 19:00", "D2 21:10", "D3 02:00", "D3 06:00", "D3 18:00", "D4 06:00", "D5 06:00", "D6 06:00", "D7 06:00"], ylab: "Sodium", unit: "mmol/L", yMin: 134, yMax: 154, bands: [{ from: 145, to: 150, label: "target, day 3 and 4" }],
        series: [{ name: "Sodium", color: "navy", y: [138, 138, 139, 144, 147, 148, 149, 148, 145, 142, 140] }], marks: [{ x: "D2 21:10", label: "after 23.4% saline" }] },
      note: "The bridge is the 30 mL at 20:10. The slow 3% drip only holds what the operation gained. It comes down by no more than 4 mmol/L a day." },

    { id: "fs-evd", title: "External ventricular drain", phase: 5, after: "n5-consent", rowAfter: { 3: "n5-day4", 4: "n5-day12" },
      cols: ["Day", "Height above ear canal", "Fluid in 24 h", "Pressure", "What was done"],
      rows: [
        ["Day 2 21:52", "Closed", "0 mL", "20 mmHg (27 cm H₂O)", br("Placed right frontal. Kept closed until the dura below was open.", 34)],
        ["Day 2 23:40", "+15 cm", "18 mL to midnight", "14 mmHg", "Opened after the dura was open."],
        ["Day 3", "+10 cm", "212 mL", "8 to 14 mmHg", "Clear fluid."],
        ["Day 4", "+10 cm", "188 mL", "8 to 13 mmHg", "Extubated 10:20."],
        ["Day 5", "+10 cm", "164 mL", "7 to 12 mmHg", "Aspirin 81 mg back on."],
        ["Day 6", "+15 cm", "92 mL", "8 to 13 mmHg", "Raised. No headache."],
        ["Day 7", "Clamped 10:00", "21 mL before the clamp", "9 to 13 mmHg", "Awake, no headache, pressure steady."],
        ["Day 8", "Clamped", "0 mL", "10 to 12 mmHg", br("CT: ventricles unchanged. Removed 11:30, one stitch.", 34)]
      ],
      chart: { kind: "line", x: ["Day 3", "Day 4", "Day 5", "Day 6", "Day 7"], ylab: "Spinal fluid drained", unit: "mL per 24 h", yMin: 0, yMax: 250, series: [{ name: "Drained", color: "blue", y: [212, 188, 164, 92, 21] }] } },

    { id: "fs-io2", title: "Intake and output, neuro ICU", phase: 5, after: "n5-consent", rowAfter: { 2: "n5-day4", 3: "n5-day12" },
      cols: ["Period", "Intravenous", "By tube or mouth", "Urine", "Drain", "Blood loss", "Balance"],
      rows: [
        ["Day 2 08:00 to 24:00", "2,480 mL (1,400 mL in surgery)", "0 mL", "1,560 mL", "18 mL", "250 mL", "+652 mL"],
        ["Day 3", "1,980 mL", "0 mL", "2,040 mL", "212 mL", "0 mL", "−272 mL"],
        ["Day 4", "1,120 mL", "860 mL", "1,790 mL", "188 mL", "0 mL", "+2 mL"],
        ["Day 5", "900 mL", "1,240 mL", "1,830 mL", "164 mL", "0 mL", "+146 mL"]
      ] },

    { id: "fs-scores", title: "Scores over time", phase: 5, after: "n5-day90",
      cols: ["", "Day 0, hour 11", "Day 1", "Day 2 06:00", "Day 2 20:00", "Day 12", "Day 44", "Day 90"],
      rows: [
        ["GCS", "15", "15", "14", "13", "15", "15", "15"],
        ["NIHSS", "0", "1", "2", "5", "2", "1", "1"],
        ["Unsteadiness of the trunk (0 to 3)", "3", "3", "Not tested", "Not tested", "2", "1", "1"],
        ["SARA, ataxia scale (0 to 40)", "Not done", "Not done", "Not done", "Not done", "13.5", "7", "3.5"],
        ["Modified Rankin (0 to 6)", "", "", "", "5", "4", "3", "2"]
      ],
      note: "NIHSS parts. Day 1: left heel to shin 1. Day 2 06:00: alertness 1, limb ataxia 1. Day 2 20:00: alertness 2, questions 1, gaze 1, limb ataxia 1. Day 12: limb ataxia 2 (left arm and leg). Day 44 and Day 90: limb ataxia 1 (left leg). SARA Day 12: gait 6, stance 4, sitting 1, finger chase 0.5, nose to finger 0.5, hand turns 0.5, heel to shin 1. Day 44: gait 4, stance 2, heel to shin 1. Day 90: gait 2, stance 1, heel to shin 0.5." }
  ],

  historyIntro: "He answers with his eyes shut, in short sentences, a basin in his lap. Questions marked + are the ones people forget to ask.",

  history: [
    /* the dizziness, in time order */
    { id: "hx-what", syn: "describe the dizziness lightheaded rocking what is it like feels", g: "The dizziness", q: "What do you mean by dizzy?",
      a: "“Spinning. The ceiling goes round. Then it is more like the ferry, up and down. I don’t know what you call that.” He holds the bed rail while he says it." },
    { id: "hx-onset", syn: "began begin started sudden time how fast when did this start last known well", g: "The dizziness", q: "When did it start, and how fast did it come on?",
      a: "“Eight o’clock. The truck comes at eight, so I know. I had a crate of cabbage in my arms and somebody took the whole street and turned it. One second, two seconds. I went against the door frame.”", ev: ["h_sudden"] },
    { id: "hx-doing", syn: "activity before it began trigger bending lifting walking exertion", g: "The dizziness", q: "What were you doing just before, and were you well?",
      a: "“I was fine. Coffee at seven thirty, I signed for the onions, I was telling Luis about the new fridge. I wasn’t looking up, I wasn’t bending. I was walking straight in.”", ev: ["h_no_trigger"] },
    { id: "hx-cont", syn: "constant continuous continuously all day since this morning comes and goes come and go intermittent break pause ever stopped spinning duration how long lasting", g: "The dizziness", q: "Has it been there the whole time, or does it come and go?",
      a: "“The whole time. Ten hours. I keep waiting for it to stop and it doesn’t stop.”", ev: ["h_cont"] },
    { id: "hx-still", syn: "lying still at rest eyes closed dizzy now still spinning", g: "The dizziness", q: "Right now, lying still with your eyes closed: is it there?",
      a: "“Yes. Slower. But the bed is turning.” A pause. “When I open my eyes it’s faster.”", ev: ["h_cont", "h_not_pos"], extra: true },
    { id: "hx-move", syn: "worse with movement turning head moving position", g: "The dizziness", q: "What happens when you turn your head or roll over?",
      a: "“Much worse, and then I vomit. So I don’t move.” Asked a second time he is clear about it: moving makes it worse, but it was never gone before he moved.", ev: ["h_not_pos"] },
    { id: "hx-vomit", syn: "vomiting nausea throw up nauseous", g: "The dizziness", q: "How often have you vomited, and what came up?",
      a: "“Six times. First the coffee, then yellow water, then nothing. No blood. Since the needle here it’s only the feeling.”", ev: ["h_vomit"] },
    { id: "hx-walk", syn: "walk stand gait balance able to walk steady", g: "The dizziness", q: "Have you walked since it started?",
      a: "“No. Luis had one arm and Grace the other. My legs are strong. I just don’t know where the floor is.”", ev: ["h_cannot_walk"] },
    { id: "hx-side", syn: "which side lean direction pulls veer fall toward", g: "The dizziness", q: "When you try to sit or stand, which way do you go?",
      a: "“Left. This morning, in the office, at the car, always left. The nurse here had to catch me on that side too.”", ev: ["h_falls_left"], extra: true },
    { id: "hx-day", syn: "what happened today between morning and afternoon why so late delay waited floor", g: "The dizziness", q: "It is evening now. What happened between eight and three?",
      a: "“I lay on the office floor by the safe. The tiles are cool. I told Luis to open without me, it’s bean soup on Tuesdays, he knows bean soup. First I thought it was something I ate. Then I thought it was my ear. Grace found me before two. She was angry.”" },
    { id: "hx-tried", syn: "treatment given so far help better or worse than on arrival since you came in improved", g: "The dizziness", q: "What have you been given for it, and did it help?",
      a: "“The tablet that melts and the needle helped my stomach. The small pill they gave me after five made me sleepy. The room still turns.”", ev: ["h_no_relief"] },

    /* ears, eyes, head, neck */
    { id: "hx-hear", syn: "trouble hearing loss hear ringing tinnitus deaf fullness problem", g: "Ears, eyes, head and neck", q: "Any change in your hearing, ringing, or pressure in an ear?",
      a: "“No. I hear you fine. I hear that machine very well.”", ev: ["h_nohear"] },
    { id: "hx-ear", syn: "ear pain discharge blisters rash shingles", g: "Ears, eyes, head and neck", q: "Pain in or behind an ear, fluid coming out, blisters?",
      a: "“No. As a boy I had ear trouble from swimming in the river. Nothing for fifty years.”", ev: ["h_no_ear_pain"], extra: true },
    { id: "hx-double", syn: "double vision diplopia blurred eyesight two of everything jumping picture", g: "Ears, eyes, head and neck", q: "Do you see double, or has a part of the picture gone?",
      a: "“Not double. The clock on the wall jumps, so I can’t read the minutes. But it’s one clock, and all of it is there.”", ev: ["h_no_diplopia"] },
    { id: "hx-head", syn: "headache head pain hurt any pain", g: "Ears, eyes, head and neck", q: "Does your head hurt at all today, even a little?",
      a: "“A little, yes.” He lays a palm on the back of his head, low down, across both sides. “Since noon. Like a hat that’s too small. Three out of ten. Nobody asked, and next to the spinning it’s nothing.” It came on slowly and is no worse now.", ev: ["h_headache"], extra: true },
    { id: "hx-neck", syn: "neck pain trauma injury accident chiropractor dissection", g: "Ears, eyes, head and neck", q: "Neck pain, a fall, a jolt, a massage or a chiropractor in the last weeks?",
      a: "“No. My neck is good. I have carried crates on this shoulder for twenty-two years.” He did not hit his head this morning: the door frame caught his shoulder.", ev: ["no_neck_pain"] },

    /* other symptoms */
    { id: "hx-face", syn: "face numbness slurred speech dysarthria swallowing dysphagia choking hoarse droop", g: "Other symptoms", q: "Numb face, slurred speech, trouble swallowing, hiccups?",
      a: "“No. The water goes down. Then it comes up, but that’s the stomach.” Grace: “He talks like always. Only quieter.”", ev: ["no_brainstem_sx", "h_isol"] },
    { id: "hx-limbs", syn: "weakness numbness tingling arm leg clumsy hand", g: "Other symptoms", q: "Weakness, numbness or clumsiness in an arm or a leg?",
      a: "“No. I wrote Grace a message from the floor, with one thumb. With mistakes, but I always make mistakes.”", ev: ["no_limb_sx"] },
    { id: "hx-faint", syn: "lightheaded palpitations chest pain faint syncope heart racing", g: "Other symptoms", q: "Light-headed on standing, palpitations, chest pain, close to fainting?",
      a: "“No, it’s not like fainting. I fainted once, after they took my appendix. That is gray and far away. This is fast. The heart is quiet.”", ev: ["no_presyncope"] },
    { id: "hx-breath", syn: "breath breathe short of breath dyspnea cough choke aspiration", g: "Other symptoms", q: "How is your breathing? Any cough since you vomited?",
      a: "“I breathe. No cough. It’s the room, not the lungs.”" },
    { id: "hx-awake", syn: "loss of consciousness seizure confused shaking blackout", g: "Other symptoms", q: "Did you pass out, shake, or get mixed up at any time?",
      a: "“No. I remember all of it. Also what Luis said, and I won’t repeat that.”", ev: ["clear_mind"] },
    { id: "hx-panic", syn: "anxiety stress panic hyperventilate", g: "Other symptoms", q: "Were you frightened, or under stress, before it began?",
      a: "“Before? No. I was thinking about a fridge. After, yes. You would be too.”", ev: ["no_panic"] },
    { id: "hx-fever", syn: "recent cold flu virus viral infection respiratory sore throat vaccine", g: "Other symptoms", q: "A cold, fever, cough or a vaccine in the last weeks?",
      a: "“No. Hana’s school has everything, but I’ve been well.” Flu shot two months ago at the pharmacy, sore arm for a day.", ev: ["no_uri"] },

    /* before today */
    { id: "hx-before", syn: "ever had this before previous vertigo in the past", g: "Before today", q: "Have you ever had vertigo like this before?",
      a: "“Never. Once on a ferry, but that day everybody was sick.”", ev: ["no_prior_attacks"] },
    { id: "hx-spells", syn: "episodes spells attack last weeks last month brief went away tia warning earlier similar", g: "Before today", q: "In the last weeks, any odd spell that went away by itself, even for a few minutes?",
      a: "He takes his time. “Twice I walked like a drunk. I hadn’t touched a drop. The first was a Sunday, closing up, three weeks ago and a bit. Ten minutes, with my hand on the wall. I sat down and it went. The second was in the cooler, twelve days ago. Ten minutes again, and I hit the door frame. I thought I was tired.”", ev: ["h_spells"], extra: true },
    { id: "hx-bed", syn: "rolling over in bed looking up crystals positional", g: "Before today", q: "In the past months, a short spin when you rolled over in bed or looked up at a shelf?",
      a: "“No. My mother-in-law has that. Crystals. She tells everybody.”", ev: ["no_positional_hx"], extra: true },
    { id: "hx-migraine", syn: "migraines light sensitivity motion sickness car sick", g: "Before today", q: "Migraine? Does light bother you, or riding in a car?",
      a: "“No. Grace gets those, with the curtains shut. I can read a newspaper in a car.”", ev: ["no_migraine"] },
    { id: "hx-hana", syn: "daughter yesterday last seen normal baseline", g: "Before today", q: "Hana, how was your father yesterday?",
      a: "“Normal. We talked at nine. He complained about the refrigerator man for ten minutes without breathing. On Sunday he carried my old desk down two flights.”", ev: ["well_before"] },
    { id: "hx-food", syn: "what did you eat something bad ate food poisoning carbon monoxide anyone else sick", g: "Before today", q: "Is anyone else ill? What did you eat, and is there gas in the room where you were?",
      a: "“We all ate the same last night, eleven people, and they’re all fine. The kitchen has gas, but I was outside at the truck. The alarm has a new battery. The inspector checks.”", ev: ["no_shared_exposure"], extra: true },

    /* health and medicines */
    { id: "hx-pmh", syn: "medical history stroke heart disease heart attack AF atrial fibrillation diabetes cancer hypertension past illnesses conditions risk factors", g: "Health and medicines", q: "What illnesses have you had?",
      a: "“Blood pressure, since my forties. Cholesterol. They say my sugar is at the door but not inside. Appendix at nineteen. That’s all.” No stroke, heart attack, irregular heartbeat or cancer that he knows of.", ev: ["h_vasc", "h_age60"] },
    { id: "hx-meds", syn: "medications drugs list prescription", g: "Health and medicines", q: "What medicines do you take?",
      a: "“Amlodipine, ten, every morning with the coffee. Rosuvastatin, ten, at night. Nothing else from the doctor.”" },
    { id: "hx-adh", syn: "miss missed any doses forget take them every day regularly adherence compliance stopped taking", g: "Health and medicines", q: "Most people skip some of their tablets. Which one do you skip?",
      a: "He opens one eye to see where Grace is. “The night one. My calves hurt, I stand fourteen hours. I stopped, five months now. The calves are better. I meant to tell the doctor.”", ev: ["statin_stopped"], extra: true },
    { id: "hx-other", syn: "over the counter supplements sedatives travel tablet", g: "Health and medicines", q: "Anything that is not on the list: sleeping pills, seizure medicine, herbs, somebody else’s tablets?",
      a: "“One of Grace’s boat pills this morning, nine thirty. It came up again. Ginger tea from Luis. No sleeping pills. Nothing for seizures, nobody in the house takes that.”", ev: ["no_drug_cause"], extra: true },
    { id: "hx-bleed", syn: "anticoagulant blood thinner recent surgery", g: "Health and medicines", q: "Blood thinners, aspirin, ulcers, bleeding, an operation in the last year?",
      a: "“No thinner, no aspirin, no ulcer. When I cut my finger it stops. The last operation was the appendix.”", extra: true },
    { id: "hx-allergy", syn: "allergy allergic reaction", g: "Health and medicines", q: "Any allergies, also to contrast dye?",
      a: "“No. I never had the dye. Kiwi makes my tongue itch, if that counts.”" },
    { id: "hx-mri", syn: "implant claustrophobia mri safe", g: "Health and medicines", q: "Metal in your body, a pacemaker, fear of tight spaces?",
      a: "“A crown on a tooth. I don’t like elevators. If I can keep my eyes shut I can do it.”", extra: true },

    /* family, habits, home */
    { id: "hx-fam", syn: "family history parents relatives stroke in the family", g: "Family, habits, work and home", q: "What runs in the family?",
      a: "“My father had a stroke at seventy. He lived four years after that, but he never cooked again. My mother is eighty-six and tells everyone what to do. My brother has pressure too.”", ev: ["h_vasc"] },
    { id: "hx-smoke", syn: "smoking tobacco cigarettes", g: "Family, habits, work and home", q: "Do you smoke, or did you?",
      a: "“A pack a day for twenty-five years. I stopped eight years ago. Hana drew a chart for the fridge and I had to put a cross every night.”", ev: ["h_vasc"] },
    { id: "hx-alc", syn: "alcohol drink recreational", g: "Family, habits, work and home", q: "Alcohol, cannabis, other drugs?",
      a: "“Two beers on a Saturday, or soju. Nothing since. No drugs. In my kitchen, whoever is high goes home.”", ev: ["no_alcohol"] },
    { id: "hx-diet", syn: "diet nutrition vitamins appetite", g: "Family, habits, work and home", q: "How have you been eating? Weight loss, days of vomiting, a stomach operation?",
      a: "“I own a restaurant. I eat.” Weight steady at 78 kg. No stomach surgery, and no vomiting before today.", ev: ["no_malnutrition"], extra: true },
    { id: "hx-work", syn: "job restaurant goals what do you want what matters to you", g: "Family, habits, work and home", q: "What is your work like, and what do you need to get back to?",
      a: "“Forty seats, lunch and early supper. Soup, rice, a meatloaf on Thursdays, don’t ask. I’m there at six thirty. I taste everything. Eleven people get paid because that door opens.”" },
    { id: "hx-fear", syn: "afraid worried worry fear scared concern what do you think it is", g: "Family, habits, work and home", q: "What are you afraid of tonight?",
      a: "“That nobody opens tomorrow.” He thinks about it. “No. That I never stand behind that stove again. My father had this look, the last four years.”" },
    { id: "hx-home", syn: "live with wife stairs help support who is with you at home", g: "Family, habits, work and home", q: "Who is at home, and what does the way to bed look like?",
      a: "Grace: “Only the two of us. Second floor, seventeen steps, no elevator. They told me he can go home tonight.” She looks at him. “Who carries him?”", extra: true },

    /* what others say */
    { id: "hx-luis", syn: "witness who saw it happen did anybody see it bystander coworker", g: "What others say", q: "Luis, the cook, by phone: what did you see?",
      a: "“He came in with the cabbage and went down to the left like somebody pushed him. He got hold of the door, he didn’t hit his head. He talked normal. He kept saying turn it off, turn it off. His face was the same on both sides, I looked, my aunt had a stroke. Then he threw up next to the onions.”", ev: ["h_sudden", "h_falls_left"] },
    { id: "hx-grace", syn: "wife what did you see", g: "What others say", q: "Mrs. Park, what did you find when you got there?",
      a: "“He wrote ‘stomach thing, don’t come.’ So I came. He was on the office floor, white, wet, eyes shut. We stood him up and he fell on me, this side.” She pats her right arm, the one he leaned on: his left. “His words were fine. He knew what day it was.”", ev: ["h_cannot_walk", "h_falls_left"] },
    { id: "hx-grace2", syn: "wife secret cooler episode earlier", g: "What others say", q: "Mrs. Park, alone for a moment: is there anything he would not tell us?",
      a: "“He did it before. In the cooler, a Thursday, twelve days ago. He walked like a drunk man, into the door, on the left. Then he laughed at me because I was scared. I called the doctor’s office the next morning. The nurse said drink water and come to the check-up. The check-up is next week.”", ev: ["h_spells"], extra: true },
    { id: "hx-pharm", syn: "pharmacist refill", g: "What others say", q: "Can we call the pharmacy for the refill dates?",
      a: "Pharmacist, by phone: “Amlodipine 10, ninety tablets, picked up five weeks ago, always on time. Rosuvastatin 10, ninety tablets, picked up eight months ago and never since. No sedatives, no seizure medicines, nothing controlled. We’re the only pharmacy he uses.”", ev: ["statin_stopped", "no_drug_cause"], extra: true },
    { id: "hx-record", syn: "primary care old records outside chart", g: "What others say", q: "What does his own doctor have on file?",
      a: "The outside chart opens after two tries. Visit seven months ago: BP 148/88, HbA1c 6.0%, LDL 84 on rosuvastatin, calves ache, continue for now. One phone message, eleven days old, from his wife: yesterday at work he “walked ‘like a drunk man’ for ten minutes and bumped into a door on his left side. Now completely well.” Advice given: fluids, and keep the check-up next week.", ev: ["h_spells"], extra: true },
    { id: "hx-voice", syn: "proxy health care agent living will wishes code status", g: "What others say", q: "If you became very ill, who should speak for you, and what would matter most?",
      a: "“Grace.” No hesitation. Then, after a while: “And I want to cook. Write that down.”", extra: true }
  ]
});

/* ------------------------------------------------------------------ examination */
CASEPACK({ id: "vertigo",

  examIntro: "Choose a maneuver to see the finding and what it means. He can manage about fifteen minutes with his eyes open, so decide what you need first. A + marks what an expert would add.",

  exam: [
    { group: "General examination", items: [
      { id: "ex-gen", syn: "general appearance inspection", m: "Look at him from the foot of the bed for half a minute",
        f: "Lies flat on his back and very still, eyes closed, pale and clammy, a basin in his lap. Answers at once in full sentences.",
        why: "People with vertigo lie still because every movement makes it worse. That is true whatever the cause, so it does not sort them." },
      { id: "ex-vs", syn: "vital signs blood pressure pulse temperature oxygen both arms", m: "Vital signs, with the blood pressure in both arms",
        f: "168/90 in the right arm, 166/90 in the left. Pulse 78 and regular, breathing 16, oxygen 98% on room air, temperature 36.6 °C. Fingerstick glucose at triage 118 mg/dL.",
        ev: ["e_bp160", "e_gluc", "no_fever"],
        why: "Equal arms argue against a tear of the aorta or a blocked subclavian artery. A glucose below 54 mg/dL could have explained dizziness alone; his does not." },
      { id: "ex-orth", is: "orthostatics", syn: "orthostatic hypotension lying sitting standing", m: "Blood pressure lying, then after 3 minutes sitting with two helpers",
        f: "Lying 168/90, pulse 78. Sitting 164/88, pulse 82. The spinning is the same in both positions. Standing pressure cannot be taken.",
        ev: ["no_orth_drop"],
        why: "A fall of 20 mmHg with light-headedness would point to the circulation. Vertigo that is there while he lies flat does not come from standing up." },
      { id: "ex-heart", syn: "cardiac auscultation murmur", m: "Listen to the heart for a full minute",
        f: "Regular rhythm, normal first and second sounds, no murmur, no extra beats in 78.",
        ev: ["regular_pulse"],
        why: "An irregular pulse would raise atrial fibrillation as a source of clots. One regular minute does not exclude it; the monitor over the next days will say more." },
      { id: "ex-bruit", syn: "bruits carotid", m: "Listen over both carotid arteries and above both collarbones",
        f: "No bruit in the four places.",
        why: "A bruit would hint at a narrowed artery. Silence proves nothing: an artery that is closed makes no sound.", extra: true },
      { id: "ex-neck", syn: "neck stiffness meningism nuchal", m: "Bend the neck forward gently, then press along the muscles and spine",
        f: "Supple. No tenderness, no midline pain, no swelling.",
        ev: ["no_neck_pain"],
        why: "A stiff neck would raise bleeding or meningitis. New pain on one side would raise a torn vertebral artery." },
      { id: "ex-chest", syn: "lungs belly", m: "Lungs and abdomen",
        f: "Clear to both bases. Abdomen soft, not tender, normal bowel sounds, old scar in the right lower quadrant.",
        why: "After six rounds of vomiting, check that nothing went into the lungs. A stomach illness can make him sick, but it does not make the eyes beat." },
      { id: "ex-skin", syn: "hydration legs swelling rash", m: "Tongue, skin and calves",
        f: "Dry tongue, skin fold flattens within 2 seconds. No rash, no pallor of the nail beds. Calves soft and equal.",
        why: "He is a little dry and will stay in bed for days, so fluids and compression sleeves matter. Dryness alone does not explain vertigo at rest." },
      { id: "ex-breath", syn: "respiratory rate respirations", m: "Count the breathing for one minute; look for hiccups and yawning",
        f: "16 a minute, even depth, no pauses, no hiccups, no yawning.",
        why: "This is the baseline for the next days. Hiccups come from the side of the medulla; yawning, sighing and pauses appear when the brainstem is pressed on.", extra: true }
    ] },

    { group: "Ears", items: [
      { id: "ea-oto", syn: "otoscopy eardrum vesicles herpes zoster", m: "Look into both ears and behind them",
        f: "Both drums gray and intact, no fluid. A small white scar on the right drum. No blisters in the canal, on the ear or on the palate. No tenderness behind the ears.",
        ev: ["no_vesicles"],
        why: "Blisters would mean shingles of the ear, which can take balance, hearing and the face on that side. Pus would mean an infection that has reached the inner ear." },
      { id: "ea-rub", syn: "hearing finger rub hints plus", m: "Rub your fingers beside each ear, his eyes closed",
        f: "Hears it equally on both sides, at 70 cm.",
        ev: ["e_hear_norm"],
        why: "New deafness on one side would not be a comfort. The artery of the inner ear comes from the same supply as the brainstem, and a blocked one takes both[@Edlow2023 @Anburajan2026]." },
      { id: "ea-whisper", syn: "hearing whispered voice", m: "Whisper three numbers behind him, the other ear blocked",
        f: "Right ear 3 of 3, left ear 3 of 3.",
        ev: ["e_hear_norm"],
        why: "It confirms the finger rub with speech, the sound people miss first. A loss on one side would send him for hearing tests and imaging tonight.", extra: true },
      { id: "ea-fork", syn: "rinne weber hearing", m: "Tuning fork, 512 Hz: middle of the forehead, then behind and beside each ear",
        f: "Heard in the middle. Air louder than bone on both sides.",
        ev: ["e_hear_norm"],
        why: "Sound pulled to one ear would show that the two are not equal, even when the finger rub seems normal.", extra: true },
      { id: "ea-fistula", syn: "fistula test valsalva tullio", m: "Press on the flap of each ear canal; ask him to strain against a closed nose",
        f: "No eye movement and no change in the spinning, right or left.",
        ev: ["no_fistula_sign"],
        why: "Eyes that move with pressure or straining point to a gap in the bone over a balance canal. Nothing of the kind here.", extra: true }
    ] },

    { group: "Alertness, speech and language", items: [
      { id: "ms-gcs", syn: "consciousness gcs coma scale awake mental status", m: "Alertness: say his name in a normal voice, then score the three parts",
        f: "Opens his eyes as soon as he is asked and keeps them open while he is needed. GCS 15 (E4 V5 M6).",
        ev: ["clear_mind"],
        why: "He closes his eyes by choice, not from sleepiness. Write the three parts down: in the days to come a fall of one point is the finding that matters most." },
      { id: "ms-orient", syn: "attention mental status confused", m: "Orientation, and the months backward",
        f: "Knows the place, the date, the weekday and why he is here. December to January without a mistake, 14 seconds.",
        ev: ["clear_mind"],
        why: "Confusion together with eye signs and unsteadiness would raise Wernicke disease, and thiamine would be due now. His mind is clear." },
      { id: "ms-lang", syn: "aphasia naming", m: "Language: name five objects, repeat a sentence, follow a three-step command",
        f: "Fluent and correct in English. Grace says his Korean is as usual.",
        why: "Language sits in the left hemisphere, on the carotid supply. A problem here would move the search away from the back of the brain." },
      { id: "ms-speech", syn: "dysarthria articulation", m: "Speech: a long sentence, then ‘pa-ta-ka’ ten times",
        f: "Clear, even rhythm, normal volume.",
        ev: ["no_dysarthria"],
        why: "Slurred or broken-up speech would point to the upper part of the cerebellum or to the brainstem." },
      { id: "ms-memory", syn: "recall", m: "Memory: three words, asked again after five minutes",
        f: "3 of 3 without help. He adds the price of cabbage, unasked.",
        why: "Sudden loss of new memory would point to the tip of the basilar artery, which feeds the thalamus and the inner temporal lobes.", extra: true }
    ] },

    { group: "Vision, pupils and lids", items: [
      { id: "vi-acuity", syn: "visual acuity eyesight", m: "Near card with his glasses, one eye at a time",
        f: "20/25 right, 20/25 left. The print jumps as soon as he looks to one side.",
        why: "Vision itself is fine. The jumping picture (oscillopsia) is what beating eyes do to it." },
      { id: "vi-fields", syn: "hemianopia confrontation", m: "Visual fields: count fingers in the four corners, each eye",
        f: "Full in both eyes.",
        why: "A missing half would mean the visual cortex, which the basilar artery feeds, and a much larger problem." },
      { id: "vi-pupils", syn: "pupil light reflex horner anisocoria", m: "Pupils in bright light, then in the dark",
        f: "3 to 2 mm, round, equal, brisk. In the dark both widen to 4.5 mm at the same speed.",
        ev: ["no_horner"],
        why: "One small pupil that lags in the dark is Horner syndrome. It would move the lesion to the side of the medulla or to the wall of a torn artery." },
      { id: "vi-lids", syn: "ptosis horner anhidrosis", m: "Lids and sweating of the face, side by side",
        f: "Both eye openings 9 mm. Both sides of the forehead damp.",
        ev: ["no_horner"],
        why: "A lid 1 to 2 mm lower with a dry forehead on the same side would complete the Horner picture. It is easy to miss in a man who keeps his eyes shut." },
      { id: "vi-discs", syn: "fundoscopy fundus papilledema", m: "Optic discs with the ophthalmoscope",
        f: "Sharp margins on both sides, pulsating veins on the right. The view is steady only when he looks straight ahead.",
        ev: ["sharp_discs"],
        why: "Swollen discs would mean that the pressure in the skull has been high for days. Sharp discs tonight say nothing about the pressure the day after tomorrow." }
    ] },

    { group: "Eye movements and alignment", items: [
      { id: "em-range", syn: "extraocular movements ductions gaze palsy sixth nerve abducens", m: "Range: follow my finger along a wide H",
        f: "Both eyes reach the end of every direction, including full outward movement of each eye. One finger throughout.",
        ev: ["full_eye_movements"],
        why: "An eye that cannot turn out would mean a sixth nerve palsy; one that cannot turn in, a lesion in the wiring of the pons. Test the outward movement again at every visit." },
      { id: "em-center", syn: "spontaneous nystagmus primary gaze", m: "Eyes straight ahead on a far target for 20 seconds",
        f: "Steady. No drift and no beat.",
        ev: ["no_spont_nys"],
        why: "In the first hours after one inner ear fails, the eyes usually beat even straight ahead, away from the bad ear. His rest quietly in the middle." },
      { id: "em-right", syn: "nystagmus gaze evoked right gaze", m: "Hold the eyes 30 degrees to his RIGHT for 10 seconds",
        f: "Nystagmus beating to the RIGHT: a slow drift back toward the middle, then a quick jump out again, about twice a second. It does not tire.", abn: true,
        ev: ["e_nys_gen"],
        why: "The quick jump gives nystagmus its name; the slow drift is the fault. The eyes cannot be held out to the side. Now look the other way before you decide.",
        anim: { kind: "eyes", opts: { lesion: "gen", gaze: "right" }, label: "Animation, looking right", title: "Looking to his right" } },
      { id: "em-left", syn: "nystagmus gaze evoked left gaze direction changing", m: "Hold the eyes 30 degrees to his LEFT for 10 seconds",
        f: "Nystagmus beating to the LEFT, of the same size. The direction has changed with the direction of gaze.", abn: true,
        ev: ["e_nys_gen"],
        why: "Beating that changes direction means a failure of gaze holding in the brainstem or cerebellum; it is present in only about 1 or 2 of 100 people with an inner-ear cause[@Shah2023]. Inner-ear nystagmus beats one way wherever he looks. Alcohol and seizure medicines can imitate this, so ask and measure.",
        anim: { kind: "exam", opts: { lesion: "gen" }, label: "Animation, all directions", title: "His eye movements" } },
      { id: "em-vert", syn: "vertical nystagmus upbeat downbeat torsional", m: "Hold the eyes up, then down, 10 seconds each",
        f: "Steady. No vertical beat and no twisting of the iris.",
        ev: ["no_vert_nys"],
        why: "Beating straight up or straight down, or pure twisting, would also be central. Its absence excludes nothing." },
      { id: "em-fix", syn: "frenzel fixation suppression", m: "Take fixation away: Frenzel goggles, or a blank white sheet close to his eyes",
        f: "Still no beat straight ahead. The beating to each side is unchanged.",
        ev: ["nys_not_fixation"],
        why: "Inner-ear nystagmus grows when there is nothing to fix on. That is its signature[@Strupp2022], and his does not have it.", extra: true },
      { id: "em-hit-r", syn: "head impulse head thrust HIT vestibulo-ocular reflex VOR hints", m: "Head impulse to his RIGHT: eyes on my nose, one small, quick, unannounced turn (five times)",
        f: "His eyes stay on my nose. No catch-up jump in five turns.",
        ev: ["e_hit_norm"],
        why: "Normal: the right inner ear, its nerve and the reflex to the eye muscles work. With a dead ear on this side the eyes would be dragged along with the head and jump back.", anim: { kind: "rig", opts: { scene: "hints", person: "vertigo", pattern: "central-l", only: ["hit"], sides: ["R"] }, label: "Animation, turned to his right", title: "Head impulse to his right" } },
      { id: "em-hit-l", syn: "head impulse head thrust HIT vestibulo-ocular reflex VOR hints", m: "Head impulse to his LEFT: the same, five times",
        f: "His eyes stay on my nose. No catch-up jump in five turns.",
        ev: ["e_hit_norm"],
        why: "A jump back on one side means that this ear or its nerve has stopped working. He has no jump on either side. The emergency note calls that reassuring. In a man whose room has been spinning for ten hours, is it?", anim: { kind: "rig", opts: { scene: "hints", person: "vertigo", pattern: "central-l", only: ["hit"], sides: ["L"] }, label: "Animation, turned to his left", title: "Head impulse to his left" } },
      { id: "em-cover", syn: "skew deviation cover uncover hints ocular alignment", m: "Alternate cover test: cover one eye, then the other, back and forth, eyes on a far target",
        f: "A small vertical correction every time. The LEFT eye comes DOWN when it is uncovered, the RIGHT eye comes UP. The left eye stands about 3 prism diopters higher. No sideways movement.", abn: true,
        ev: ["e_skew"],
        why: "This is skew: the balance signals of the two sides reach the eyes unequally, and no single eye muscle explains it. It is seen in only about 24 of 100 central cases[@Shah2023], so finding it counts and missing it does not.", anim: { kind: "rig", opts: { scene: "hints", person: "vertigo", pattern: "central-l", only: ["skew"] }, label: "Animation, one eye, then the other", title: "Alternate cover test" } },
      { id: "em-tilt", syn: "head tilt ocular tilt reaction", m: "Angle of the head, while two people hold him upright",
        f: "The head leans about 5 degrees to his RIGHT, toward the lower eye. He is not aware of it.", abn: true,
        ev: ["e_skew"],
        why: "Head tilt, skew and a tilted sense of upright belong together. Lesions on one side of the cerebellum usually tilt them to the other side[@Baier2008 @Mossman1997].", extra: true },
      { id: "em-bucket", syn: "subjective visual vertical", m: "Upright line at the bottom of a bucket, turned by me, stopped by him (six tries)",
        f: "The line he calls upright leans 6 degrees to his right on average.", abn: true,
        ev: ["svv_tilt"],
        why: "Healthy people miss true vertical by about 1 degree[@Zwergal2009]. The test shows that his balance system is off center; it does not tell the ear from the brain, because both can tilt it.", extra: true },
      { id: "em-sacc", syn: "saccades ocular dysmetria", m: "Quick looks between my nose and my finger, right, left, up and down; then open closed eyes",
        f: "Fast, together, on target in every direction. The eyes are straight when he opens them.",
        ev: ["no_ocular_pull"],
        why: "Eyes that are pulled to one side behind closed lids point to the side of the medulla. Overshooting looks point to the middle of the upper cerebellum." },
      { id: "em-purs", syn: "smooth pursuit", m: "Follow a slow target from side to side",
        f: "Jerky in both horizontal directions, a little smoother up and down.", abn: true,
        ev: ["pursuit_broken"],
        why: "The cerebellum smooths slow following, so this fits. On its own it is weak evidence: age, nausea and one tablet of meclizine do the same." },
      { id: "em-cancel", syn: "vor suppression cancellation", m: "Turn his head and the target together, slowly, so that the target stays in front of him",
        f: "The eyes slip off the target and jump back, turning right and turning left.", abn: true,
        ev: ["vor_cancel_fail"],
        why: "To look at something that turns with him, the cerebellum must switch the inner-ear reflex off. His reflex is intact and the switch fails: the opposite of an ear lesion.", extra: true },
      { id: "em-near", syn: "convergence accommodation", m: "Look at my finger as it comes to his nose",
        f: "Both eyes turn in together, pupils narrow to 2 mm.",
        why: "The muscles that turn both eyes in work, and so do their nerves. If he could not do this and could not look up, the midbrain would be the place." },
      { id: "em-dh", syn: "dix hallpike positional epley supine roll", m: "Dix-Hallpike positioning test",
        f: "Not repeated. The ED did it at 17:15 on both sides: more spinning at once, the same side-gaze nystagmus, no delay, no fading. It was written down as positive.",
        ev: ["no_dh_classic"],
        why: "The test is for people who are well at rest and spin for seconds when they move. In a man who spins at rest it only shows that movement makes vertigo worse. A true positive starts after a pause, beats upward with a twist and is gone within a minute[@Bhattacharyya2017]." }
    ] },

    { group: "Face, throat and tongue", items: [
      { id: "cn-v", syn: "facial sensation trigeminal", m: "Feeling in the three zones of the face: cotton, pin, cold tuning fork",
        f: "The same on both sides for touch, pin and cold.",
        ev: ["no_bulbar"],
        why: "Loss of pain and cold on one side of the face is a classic sign of the side of the medulla. People do not notice it, so it has to be tested." },
      { id: "cn-cornea", syn: "blink reflex", m: "Corneal reflexes with a wisp of cotton",
        f: "Brisk blink of both eyes from either side.",
        why: "A weak blink can be the only trace of a lesion at the corner between pons and cerebellum, or of a tumor there.", extra: true },
      { id: "cn-vii", syn: "facial weakness droop smile seventh nerve", m: "Face: wrinkle the forehead, shut the eyes tight, show the teeth",
        f: "Equal in all three.",
        ev: ["no_facial"],
        why: "Weakness of one whole half of the face with vertigo would mean the lower pons, or shingles of the ear." },
      { id: "cn-ix", syn: "gag uvula swallow hoarse bulbar", m: "Palate on ‘aah’, voice, cough",
        f: "Palate rises in the middle, voice clear, cough strong.",
        ev: ["no_bulbar"],
        why: "A palate that hangs on one side with a hoarse voice would mean the side of the medulla, and an airway at risk." },
      { id: "cn-water", minPhase: 2, is: "swallow-screen", syn: "swallow screen dysphagia drink", m: "Water test: 90 mL from a cup without stopping",
        f: "Passed at 20:10, before any tablet. No cough, no wet voice, no drooling in the minute after.",
        ev: ["no_bulbar"],
        why: "He may take tablets and soup. Note that he had already been given water and a pill at 17:20, before anyone checked." },
      { id: "cn-xii", syn: "shoulder shrug trapezius hypoglossal", m: "Shoulders, turning the head against my hand, tongue",
        f: "Strong and equal. Tongue in the middle, no wasting.",
        why: "A tongue that points to one side with weakness on the other would mean the front of the medulla." }
    ] },

    { group: "Strength, tone and reflexes", items: [
      { id: "mo-drift", syn: "pronator drift", m: "Arms out, palms up, eyes closed, 10 seconds",
        f: "No drift down, up or to the side.",
        ev: ["no_weakness"],
        why: "Even mild weakness shows here first. None means that the long motor pathway through the brainstem is spared." },
      { id: "mo-tone", syn: "tone rigidity spasticity", m: "Bulk and tone, arms and legs",
        f: "Normal, equal. No increased swing of the lower leg after the knee tap.",
        why: "A limp arm or a leg that swings on would point to the hemisphere of the cerebellum on that side." },
      { id: "mo-power", syn: "strength motor weakness", m: "Strength, muscle by muscle (0 to 5)", table: "power",
        f: "5 of 5 in all twelve movements, right and left.",
        ev: ["no_weakness"],
        why: "Full strength in a man who cannot stand: the problem is balance, not power. Weakness would mean the pons or medulla is involved." },
      { id: "mo-taps", syn: "rapid finger tapping", m: "Finger taps and foot taps, 10 seconds each side",
        f: "Quick, even and equal.",
        why: "Uneven rhythm on one side would be an early cerebellar sign; slow and small taps, a motor pathway or basal ganglia sign." },
      { id: "mo-reflex", syn: "deep tendon reflexes knee jerk", m: "Tendon reflexes (0 to 4+)", table: "reflex",
        f: "2+ throughout and equal.",
        why: "Equal and normal. Brisk reflexes on one side would mean that a motor pathway is caught above that level." },
      { id: "mo-plantar", syn: "babinski plantar response clonus", m: "Stroke the outer edge of each sole",
        f: "Toes go down on both sides. No Hoffmann sign, no clonus.",
        why: "An upgoing toe would be an early sign that the brainstem next door is in trouble. Repeat it with every neuro check." }
    ] },

    { group: "Coordination of the arms and legs", items: [
      { id: "co-fnf", syn: "finger nose coordination cerebellar ataxia dysmetria", m: "Finger to nose to my finger, ten times each arm, lying at 30 degrees",
        f: "Smooth and exact on both sides, 10 of 10. No tremor near the target.",
        ev: ["no_dysmetria"],
        why: "Good aim does not clear the cerebellum. One part of it steers the hands; another, in the middle and below, steadies the trunk and the gaze." },
      { id: "co-chase", syn: "cerebellar coordination", m: "Finger chase: he follows my finger with his as fast as he can",
        f: "No overshoot, right or left.",
        ev: ["no_dysmetria"],
        why: "It brings out small errors that slow finger-to-nose hides. There are none tonight.", extra: true },
      { id: "co-turns", syn: "rapid alternating movements dysdiadochokinesia cerebellar", m: "Turn the hands over and back on the thighs as fast as possible",
        f: "Even and equal, about 20 turns in 10 seconds on each side.",
        ev: ["no_dysmetria"],
        why: "Slow, uneven turns on one side would mean the hemisphere of the cerebellum on that same side." },
      { id: "co-heel", syn: "heel shin coordination cerebellar ataxia", m: "Heel to knee, then down the shin, three times each leg, lying down",
        f: "Straight down the shin on both sides, 3 of 3.",
        ev: ["no_dysmetria"],
        why: "Lying down, he passes. The usual screening examination ends here, which is how a man who cannot sit came to be called nonfocal. Lying down is not sitting." },
      { id: "co-rebound", syn: "cerebellar", m: "He pulls his fist toward his shoulder against my hand; I let go",
        f: "Both arms stop at once.",
        why: "An arm that flies on and hits him would be a sign of the cerebellar hemisphere on that side. Shield his face when you test it.", extra: true },
      { id: "co-point", syn: "past pointing drift of the arms", m: "Touch my fingers, close the eyes, raise the arms and come down on them again",
        f: "Both hands return to the target, 5 of 5.",
        ev: ["no_past_pointing"],
        why: "When one inner ear fails, both arms drift toward that side. Here neither does.", extra: true }
    ] },

    { group: "Sitting, standing and walking", items: [
      { id: "ba-hands", syn: "sitting balance truncal ataxia trunk", m: "Sit him on the edge of the bed, hands on the mattress",
        f: "Needs one person to come up. Holds himself for about 10 seconds with both hands pressed down, leaning to the LEFT.", abn: true,
        ev: ["e_trunk3"],
        why: "He uses his arms to do the work of his balance. Take the arms away before you call it normal.", anim: { kind: "rig", opts: { scene: "body", person: "vertigo", action: "sit", sit: "lean", side: "L", hands: true }, label: "Animation, hands on the mattress", title: "Sitting, hands down" } },
      { id: "ba-cross", syn: "sitting balance truncal ataxia trunk sit unaided", m: "The same, arms crossed on his chest, one helper on each side",
        f: "Falls to the LEFT within 2 seconds, like a plank, without putting out a hand. Three tries, three falls, always left.", abn: true,
        ev: ["e_trunk3", "h_falls_left"],
        why: "This minute decides more than the scan. A person with a bad ear is miserable but can sit. Falling while sitting or standing still has a specificity of 99% for a central cause; most central cases do not have it (sensitivity 36%)[@Tarnutzer2023].", anim: { kind: "rig", opts: { scene: "body", person: "vertigo", action: "sit", sit: "falls", side: "L" }, label: "Animation, arms crossed", title: "Sitting, arms crossed" } },
      { id: "ba-stand", syn: "stance standing balance", m: "Stand with feet apart, two helpers",
        f: "Both legs push hard, but he goes over to the LEFT as soon as one helper loosens the grip.", abn: true,
        ev: ["e_trunk3"],
        why: "Strong legs under a trunk that does not know where the middle is. With an inner-ear lesion he would sway and veer, but stand.", anim: { kind: "rig", opts: { scene: "body", person: "vertigo", action: "stand", stand: "falls", side: "L" }, label: "Animation, standing", title: "Standing between two helpers" } },
      { id: "ba-walk", syn: "gait walking ambulate", m: "Walk three steps",
        f: "Not possible, even with two helpers.", abn: true,
        ev: ["e_trunk3"],
        why: "‘Too dizzy to walk’ is a finding, not a reason to skip the test. A man who carried crates this morning and cannot stand tonight does not go home." },
      { id: "ba-romberg", syn: "tandem gait", m: "Romberg test and walking heel to toe",
        f: "Cannot be tested: he does not stand with his eyes open.",
        why: "Romberg asks whether closing the eyes makes standing worse. It needs a person who can stand." },
      { id: "ba-grade", syn: "gait ataxia grade truncal", m: "Give the unsteadiness a grade from 0 to 3",
        f: "Grade 3: falls when upright. (1: unsteady but walks alone. 2: stands, cannot walk without support.)", abn: true,
        ev: ["e_trunk3"],
        why: "Grade 2 or 3 has a sensitivity of 71% and a specificity of 83% for a central cause[@Martinez2024]. It also works when there is no nystagmus and the three eye tests cannot be used[@Edlow2023].", extra: true }
    ] },

    { group: "Feeling in the body", items: [
      { id: "se-touch", syn: "sensation pinprick light touch", m: "Light touch and pin on hands, trunk and feet",
        f: "Felt everywhere and equal.",
        why: "A sensory loss of half the body would mean the thalamus or the long pathways of the brainstem." },
      { id: "se-cross", syn: "crossed sensory loss temperature", m: "Cold tuning fork: each side of the face against the opposite arm and leg",
        f: "The same cold everywhere. No crossed pattern.",
        ev: ["no_bulbar"],
        why: "One side of the face and the other side of the body: that crossed pattern is typical of the side of the medulla. It is absent.", extra: true },
      { id: "se-vib", syn: "vibration proprioception", m: "Vibration and position sense at both big toes",
        f: "Vibration 6 of 8 on both sides. Feels movements of 2 mm.",
        ev: ["no_neuropathy"],
        why: "Numb feet can make a person unsteady in the dark. They cannot make him fall while he sits." }
    ] },

    { group: "Scores", items: [
      { id: "sc-nihss", syn: "nihss stroke scale", m: "NIH Stroke Scale, all fifteen lines", table: "nihss",
        f: "0 points.",
        ev: ["e_nihss01"],
        why: "No line asks him to sit, stand or walk. A man who falls off the edge of the bed can score zero, so zero does not mean that nothing is wrong[@Alemseged2022]." },
      { id: "sc-post", syn: "posterior nihss", m: "The same scale with the three extra lines for the back of the brain",
        f: "3 points: unsteady trunk or gait 3, trouble swallowing 0 (of 4), abnormal cough 0 (of 5).", abn: true,
        why: "This version, the POST-NIHSS, adds what the original leaves out and predicts outcome better in this part of the circulation[@Alemseged2022].", extra: true },
      { id: "sc-abcd2", syn: "abcd2 risk score", m: "ABCD2 score", table: "abcd2",
        f: "4 points.",
        why: "It was made for spells that are over. In people with ongoing vertigo a score of 4 or more found only 61% of strokes, against 97% for the eye tests[@NewmanToker2013]." },
      { id: "sc-hints", syn: "hints battery", m: "Put the three eye tests together",
        f: "Head impulse normal, nystagmus changes direction, skew present. Three of three point to the brain; one would have been enough.", abn: true,
        why: "In trained hands the three tests find about 95% of strokes in this situation[@Tarnutzer2023]. They only count in a person who is dizzy now and has nystagmus. In spells, or after sedatives and seizure medicines, they mislead." }
    ] }
  ],

  tables: {
    power: { cols: ["", "Right", "Left"], rows: [
      ["Shoulder abduction", "5", "5"], ["Elbow flexion", "5", "5"], ["Elbow extension", "5", "5"], ["Wrist extension", "5", "5"], ["Finger abduction", "5", "5"], ["Grip", "5", "5"],
      ["Hip flexion", "5", "5"], ["Knee extension", "5", "5"], ["Knee flexion", "5", "5"], ["Ankle dorsiflexion", "5", "5"], ["Ankle plantar flexion", "5", "5"], ["Big toe extension", "5", "5"]] },
    reflex: { cols: ["", "Right", "Left"], rows: [
      ["Biceps", "2+", "2+"], ["Brachioradialis", "2+", "2+"], ["Triceps", "2+", "2+"], ["Knee", "2+", "2+"], ["Ankle", "2+", "2+"], ["Plantar", "Down", "Down"], ["Hoffmann", "Absent", "Absent"], ["Jaw jerk", "1+", ""]] },
    nihss: { cols: ["Line", "Score", "Seen"], rows: [
      ["1a Alertness", "0", "Alert"], ["1b Month and age", "0", "Both right"], ["1c Close eyes, squeeze hand", "0", "Both done"], ["2 Horizontal gaze", "0", "Full range (nystagmus is not scored)"],
      ["3 Visual fields", "0", "Full"], ["4 Face", "0", "Even"], ["5a Left arm", "0", "No drift"], ["5b Right arm", "0", "No drift"], ["6a Left leg", "0", "No drift"], ["6b Right leg", "0", "No drift"],
      ["7 Limb ataxia", "0", "Finger to nose and heel to shin accurate"], ["8 Feeling", "0", "Equal"], ["9 Language", "0", "Normal"], ["10 Speech", "0", "Clear"], ["11 Neglect", "0", "None"], ["<b>Total</b>", "<b>0</b>", "Sitting, standing and walking are not on the list"]] },
    abcd2: { cols: ["Item", "Points", "Him"], rows: [
      ["Age 60 or more", "1", "61 years"], ["Blood pressure 140/90 or more", "1", "168/90"], ["Weakness (2) or speech trouble (1)", "0", "Neither"], ["Duration 60 minutes or more", "2", "10 hours"], ["Diabetes", "0", "Prediabetes does not count"], ["<b>Total</b>", "<b>4</b>", ""]] }
  },

  /* ---------------------------------------------------------------- decision */
  dispo: {
    phase: 2, after: "p-dispo", tab: "Decision", step: "Decide where he sleeps tonight",
    q: "Day 0, 20:15. The CT and the MRI are normal. On the CT angiogram the left vertebral artery is closed inside the skull, and the basilar artery is open. NIH Stroke Scale 0. He still falls to the left as soon as he sits without his hands. The ED has forty people waiting and wants bed 11. Where does he sleep tonight?",
    options: [
      { id: "home", label: "Home with meclizine", detail: "Walking frame, ENT visit in one to two weeks, return if worse. Seventeen steps to his door.",
        then: "Luis and a neighbor carry him up seventeen steps, and the meclizine lets him sleep. If this comes from the brain and it swells, the first sign is a man who is hard to wake. Grace has just been told that he will sleep a lot. Nobody else would be looking." },
      { id: "obs", label: "ED observation", detail: "A quieter bed downstairs, nurse checks every four hours, MRI again in the morning.",
        then: "Tomorrow he may well feel better, and after 24 hours somebody asks why he is still here. Between two checks lie four hours. A man can go from sleepy to unwakeable in less, and nobody there looks at eye movements." },
      { id: "ward", label: "General medicine ward", detail: "Fluids, nausea control, physical therapy. Vital signs once a shift.", inpatient: true,
        then: "Vital signs once a shift, and one nurse for eight patients at night. If something swells, pressure and pulse change last. Until then the chart shows a quiet man who sleeps well." },
      { id: "stroke", label: "Stroke unit, monitored bed", detail: "Alertness, pupils and eye movements every two hours. MRI again at 24 to 48 hours. Neurosurgery in the building.", inpatient: true },
      { id: "icu", label: "Neuro ICU now", detail: "Checks every hour from the start. One bed left tonight.", inpatient: true,
        then: "Nobody would be wrong. He gets a check every hour, a room without a night, and the last free bed of the house. What has to be seen is the same in both places: a man who is a little harder to wake. The question is only who looks, and how often." }
    ],
    actual: "stroke",
    reveal: "<p><b>What was done:</b> he went to a monitored bed in the stroke unit at 22:05, with checks every two hours and a written list of reasons to call.</p>" +
      "<ul><li><b>Why not home:</b> he cannot sit or stand, and nobody has explained why. Among people sent home from an ED with a diagnosis of peripheral vertigo, 0.18% were admitted for a stroke within 30 days: few, but 9.3 times the rate of matched patients[@Atzema2016]. Those people could walk out of the door.</li>" +
      "<li><b>Why two normal scans do not change it:</b> in 356 people scanned twice for a suspected stroke, CT showed a fresh ischemic one in 10% and MRI in 46%[@Chalela2007]. In continuous vertigo even MRI misses about 15% of strokes in the first 24 to 48 hours[@Tarnutzer2023]. The eye tests and the fall to the left outrank both tonight.</li>" +
      "<li><b>Why not the general ward or observation:</b> the hours that matter are not these. If the trouble is where the examination puts it, it can swell. Decline most often starts on the third day[@Hornig1994], and its first sign is a patient who is a little harder to wake. Someone has to look for it at two in the morning.</li>" +
      "<li><b>Why not the ICU at once:</b> many units would, and nobody would be wrong. A stroke unit that really checks every two hours, with a neurosurgeon in the building, is enough while he is wide awake. The guideline asks for close monitoring and early transfer, not for a type of bed[@Prabhakaran2026].</li></ul>"
  },

  /* ---------------------------------------------------------------- diagnosis */
  dx: {
    title: "Left cerebellar infarct in the territory of the posterior inferior cerebellar artery (PICA), from an occluded left vertebral artery, with swelling and obstructive hydrocephalus on day 2",
    bullets: [
      "<b>Found at the bedside at hour 10.</b> Continuous vertigo with a normal head impulse, nystagmus that changed direction, skew, and a trunk that fell to the left while the limbs were accurate[@Kattah2009]. NIHSS 0.",
      "<b>Three scans, in order.</b> CT normal at hour 10. Diffusion MRI normal at hour 11. Infarct of about " + SIZE.v47 + " at hour 47: inferior hemisphere, tonsil and inferior vermis on the left. Early diffusion imaging misses about 15% of strokes in this setting[@Tarnutzer2023] and few of the larger ones, 7 of 90 in one series[@SaberTehrani2014]. He was the exception that the examination protects against.",
      "<b>Cause.</b> Calcified atheroma: left vertebral artery closed at the origin of the PICA, right one narrowed by half. High blood pressure, 25 pack-years, LDL 131 mg/dL after he stopped his statin. The two ten-minute spells in the month before were warnings. With this kind of narrowing the 90-day stroke risk after such an event is 24.6%, against 7.2% without it[@Gulli2013].",
      "<b>Swelling.</b> Sleepier at hour 46 with the fourth ventricle narrowed. Hard to wake at hour 60, with a new left sixth nerve palsy, slow pupils, a closed fourth ventricle, enlarged ventricles above it and low tonsils. Deterioration most often begins on the third day[@Hornig1994]; in a recent series 13 of 33 malignant swellings came after more than three days[@Baki2025].",
      "<b>What was done.</b> Hypertonic saline as a bridge, then a ventricular drain and the removal of bone and dead tissue in one operation. He was in the operating room 95 minutes after the first trigger. The 2026 guideline recommends surgery for deterioration from pressure on the brainstem or a volume of 35 mL or more[@Prabhakaran2026]. The evidence is observational. He was operated on for the decline, not for the number.",
      "<b>Outcome.</b> Day 90: walks alone, slightly wide, modified Rankin 2, back in the kitchen in the mornings. That is one of the better results: in one long-term series 35.7% of operated patients reached a score of 2 or less and 39.3% had died[@Jttler2009]."
    ],
    source: "Composite teaching case written for this library; not a real patient. Name, record number and portrait are fictional. Scans: see the credits. Most drug doses were checked against FDA labels; the rate of 3% saline and the pressure goals after surgery follow common practice. The course follows the published series cited here."
  },

  refs: {
    Zwergal2009: { pmid: "19433743", doi: "10.1212/WNL.0b013e3181a55ecf", au: ["Zwergal A", "Rettinger N", "Frenzel C"], n: 6, title: "A bucket of static vestibular function", j: "Neurology", y: 2009, v: "72", i: "19", p: "1689-92" }
  }
});
})();
