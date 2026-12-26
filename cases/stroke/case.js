/* The chart of the stroke case, part 1: patient, phases, vital signs, flowsheets, history, examination, decision, diagnosis.
   Fictional patient. Every value comes from dossiers/stroke.facts.md; change it there first. */
CASEPACK({ id: "stroke", rev: 5,

recorded: "As Carmen told it and as he was examined on Day 0 between 07:09 and 07:16, before the scan. What was asked and examined again later stands on top; the rest is in the notes and flowsheets.",

spoilers: ["thrombectomy", "M1", "large vessel occlusion", "LVO", "atrial fibrillation", "fibrillation", "cardioembolic", "cardioembolism"],

row: {
  bed: "ED 4", title: "Found at 6 a.m., not speaking",
  cc: "67M found this morning not talking, right side weak. Last normal at 11 last night, so he is out of the window. Plain CT is next. If there is no bleed, can you admit to stroke for an MRI today?",
  from: "Emergency Medicine", urgency: "STAT", paged: "07:05", setting: "ED", minutes: 49,
  topic: "Large artery stroke found on waking: treated by the tissue, not by the clock",
  lesson: "The clock on the wall says he is too late; the scan of the tissue says he is not. In a large artery stroke, treat the tissue that is still alive.",
  objectives: [
    "Take a last-known-well time correctly, and say what it does and does not decide",
    "Score and localize the deficit at the bedside, then look for it on a plain CT",
    "Choose the pictures that answer the treatment question, and manage the first days afterwards"
  ],
  level: "Core"
},

patient: {
  name: "Ernesto Vidal", initials: "E. V.", age: "67 y", sex: "M", pronoun: "he", race: "Hispanic", hand: "right", weight: "82 kg", kg: 82, height: "172 cm", bmi: "27.7",
  allergies: "None known", code: "Full", pcp: "Family medicine (Dr. R. Weiss)", job: "Retired city bus driver", mrn: "TC-0002", dob: "",
  portrait: "img/portrait.svg", portraitCredit: "Illustration made for this case; not a real person.",
  cc: "Not speaking, right side weak",
  look: { tone: 0.5, iris: "brown", hair: "grey", age: 67 }
},

phases: [
  { label: "Stroke alert", sub: "The first 20 minutes", location: "ED 4", encounter: "ED visit", attending: "Emergency Medicine", when: "Day 0 · 07:10" },
  { label: "Scanner", sub: "07:21 to 07:45", location: "CT 2, next to the ED", encounter: "ED visit", attending: "Emergency Medicine", when: "Day 0 · 07:36", open: { tab: "imaging" } },
  { label: "First night", sub: "After the decision", location: "Angiography, then neuro ICU · Bed 9", encounter: "Inpatient admission", attending: "Neurocritical care", when: "Day 0 · 08:12", open: { tab: "notes", note: "n-neuro" } },
  { label: "Cause and prevention", sub: "Day 1 to day 90", location: "Neuro ICU · stroke unit · clinic", encounter: "Inpatient admission, then clinic", attending: "Neurology (stroke)", when: "Day 1 · 07:40", open: { tab: "notes", note: "n-night2" } }
],

tabs: { dispo: 2, timeline: 2 },

footer: "Consult · ED 4",

consult: {
  time: "Day 0 · 07:05", from: "Emergency Medicine attending", urgency: "STAT (stroke alert)",
  reason: "“67M found this morning not talking, right side weak. Last normal at 11 last night, so he is out of the window. Plain CT is next.” When you call back: hypertension, diabetes, high cholesterol, on aspirin, no blood thinner. Fingerstick 148, BP 174/92. The scanner is free in ten minutes. His wife is at the bedside.",
  question: "If there is no bleed, can you admit to stroke for an MRI today?"
},

triage: {
  time: "Day 0 · 07:02", arrival: "Ambulance (Medic 7), called ahead at 06:42", cc: "His wife: “He looks at me and says ya, ya, and nothing else.”", esi: "ESI 2",
  note: "67M, found by his wife at 06:10 sitting on the bed, not speaking, right arm and leg weak. Last seen normal at 23:00. History of hypertension, type 2 diabetes, high cholesterol. Fingerstick 148 at 07:04. Bed scale 82 kg. No fall, no convulsion reported. Language: English. Straight to ED 4 as a stroke alert. Nothing by mouth. Wife rode in the ambulance and has his pill bottles; daughter on her way."
},

handoff: {
  time: "Day 0 · 07:02", from: "Paramedic R. Talbot, Medic 7",
  note: "67-year-old man, last seen normal at 23:00, found at 06:10. Right face, right arm, right leg. Says one word. Los Angeles Motor Scale 5 of 5. 182/96, 88 on the monitor with a few early beats, 95% on air, glucose 151. 18-gauge at the left elbow, saline lock. No aspirin given, nothing by mouth. No fall, no convulsion, no vomit. No change on the way in."
},

vitals: [
  { t: "Day 0 07:02 (door)", T: "36.7 °C", HR: "84", BP: "174/92", RR: "18", SpO2: "96% RA", pain: "None seen", more: [["Glucose", "148 mg/dL"]] },
  { t: "Day 0 07:38 (scanner)", HR: "82", BP: "168/90", RR: "17", SpO2: "96% RA", phase: 2 },
  { t: "Day 0 08:12 (angiography)", HR: "76", BP: "162/86", RR: "14", SpO2: "98% 2 L", phase: 3, more: [["Rhythm", "Sinus, early beats"]] },
  { after: "p-q7", t: "Day 0 08:45", HR: "78", BP: "170/88", RR: "15", SpO2: "98% 2 L", phase: 3, more: [["Rhythm", "Sinus, early beats"]] },
  { after: "p-q7", t: "Day 0 09:30 (neuro ICU)", T: "36.6 °C", HR: "80", BP: "172/90", RR: "16", SpO2: "97% RA", pain: "2/10 groin", phase: 3, more: [["Glucose", "139 mg/dL"], ["Rhythm", "Sinus, early beats"], ["NIHSS", "9"]] },
  { after: "p-alarm", t: "Day 0 13:00", T: "36.8 °C", HR: "74", BP: "156/84", RR: "15", SpO2: "97% RA", pain: "3/10 groin", phase: 3, more: [["Glucose", "142 mg/dL"], ["Rhythm", "Sinus, early beats"], ["NIHSS", "7"]] },
  { after: "p-alarm", t: "Day 0 18:00", T: "36.9 °C", HR: "72", BP: "150/82", RR: "16", SpO2: "96% RA", pain: "1/10", phase: 3, more: [["Glucose", "156 mg/dL"], ["Rhythm", "Sinus, early beats"]] },
  { after: "p-alarm", t: "Day 0 22:40", T: "36.8 °C", HR: "118", BP: "148/86", RR: "17", SpO2: "96% RA", pain: "0/10", phase: 3, more: [["Rhythm", "Irregular, narrow"], ["NIHSS", "6"]] },
  { after: "p-strip", t: "Day 1 02:00", T: "36.7 °C", HR: "82", BP: "146/80", RR: "16", SpO2: "96% RA", pain: "Asleep", phase: 3, more: [["Glucose", "134 mg/dL"], ["Rhythm", "Sinus, early beats"]] },
  { after: "p-mri", t: "Day 1 08:00", T: "36.7 °C", HR: "76", BP: "144/80", RR: "15", SpO2: "97% RA", pain: "0/10", phase: 4, more: [["Glucose", "128 mg/dL"], ["Rhythm", "Sinus, early beats"], ["NIHSS", "4"]] },
  { after: "p-first", t: "Day 2 08:00 (stroke unit)", T: "36.6 °C", HR: "70", BP: "142/78", RR: "14", SpO2: "97% RA", pain: "0/10", phase: 4, more: [["Glucose", "131 mg/dL"], ["Rhythm", "Sinus, early beats"], ["NIHSS", "3"]] },
  { after: "p-clinic", t: "Day 4 10:00 (discharge)", T: "36.6 °C", HR: "68", BP: "134/76", RR: "14", SpO2: "98% RA", pain: "0/10", phase: 4, more: [["Glucose", "124 mg/dL"], ["Rhythm", "Sinus"], ["NIHSS", "2"]] },
  { after: "p-clinic", t: "Day 90 10:30 (clinic)", T: "36.5 °C", HR: "66", BP: "126/74", RR: "14", SpO2: "98% RA", pain: "0/10", phase: 4, more: [["Rhythm", "Regular"], ["NIHSS", "1"]] }
],

dxCodes: [
  { n: "Speech disturbance", code: "R47.9", until: "p-q7" },
  { n: "Hemiplegia, right dominant side", code: "G81.91", until: "p-clinic" },
  { n: "Essential hypertension", code: "I10" },
  { n: "Type 2 diabetes", code: "E11.9" },
  { n: "Hyperlipidemia", code: "E78.5" },
  { n: "Aphasia", code: "R47.01", after: ["la-fluency", "p-q7"] },
  { n: "Homonymous field defect, right side", code: "H53.461", after: "ni-3", until: "p-alarm" },
  { n: "Palsy of conjugate gaze", code: "H51.0", after: "ni-2", until: "p-q7" },
  { n: "Stroke scale score 17", code: "R29.717", after: "ni-total" },
  { n: "Cerebral infarction, left middle cerebral artery (working code, cause not yet known)", code: "I63.512", phase: 3, until: "p-journey" },
  { n: "Cerebral infarction due to embolism of the left middle cerebral artery", code: "I63.412", phase: 4, after: "p-journey" },
  { n: "Paroxysmal atrial fibrillation", code: "I48.0", phase: 4, after: "p-journey" },
  { n: "Long-term use of an anticoagulant", code: "Z79.01", phase: 4, after: "p-first" }
],

flowsheets: [
  {
    id: "fs-ems", title: "Prehospital care record, Medic 7", phase: 1,
    cols: ["Time", "Event", "BP", "HR", "RR", "SpO₂", "Glucose", "Remarks"],
    rows: [
      ["06:14", "911 call", "", "", "", "", "", "Wife: “My husband cannot speak.” Dispatched as stroke"],
      ["06:22", "At the patient", "", "", "", "", "", "Second floor. Sitting on the bed, wife holding him upright"],
      ["06:24", "First set", "182/96", "88", "18", "95% air", "", "Monitor: sinus, a few early beats. Strip printed"],
      ["06:25", "Fingerstick", "", "", "", "", "151", "Not low. No sugar given"],
      ["06:27", "Motor scale", "", "", "", "", "", "Face droops 1, right arm falls 2, no right grip 2. Total 5 of 5"],
      ["06:31", "Line", "", "", "", "", "", "18-gauge, left elbow, first try. Saline lock"],
      ["06:36", "Leaves the scene", "178/94", "86", "18", "96% air", "", "Wife rides in front. Pill bottles in a bag"],
      ["06:42", "Calls ahead", "", "", "", "", "", "“Stroke alert, last normal 23:00, no blood thinner”"],
      ["06:52", "On the road", "180/94", "90", "18", "96% air", "", "Same speech, same arm"],
      ["07:02", "At the door", "", "", "", "", "", "ED 4. Bedside handoff to the nurse and the ED attending"]
    ],
    note: "Time at the scene 14 minutes, transport 26 minutes."
  },
  {
    id: "fs-alert", title: "Stroke alert clock, first 20 minutes", phase: 1,
    cols: ["Step", "Time", "From the door", "Since last known well"],
    rows: [
      ["Last known well", "23:00", "", "0"],
      ["Found", "06:10", "", "7 h 10 min"],
      ["Door", "07:02", "0", "8 h 2 min"],
      ["Bed scale, 82 kg", "07:03", "1 min", ""],
      ["Fingerstick, 148 mg/dL", "07:04", "2 min", ""],
      ["Neurology paged", "07:05", "3 min", ""],
      ["Blood drawn, second line placed", "07:06", "4 min", ""],
      ["Neurology at the bedside", "07:09", "7 min", ""],
      ["12-lead ECG", "07:12", "10 min", ""],
      ["Stroke scale complete", "07:14", "12 min", "8 h 14 min"],
      ["Leaves for the scanner", "07:17", "15 min", ""]
    ],
    note: "Kept by the ED nurse. Hospital goal: CT started within 20 minutes of the door."
  },
  {
    id: "fs-scan", title: "Stroke alert clock, scanner", phase: 2,
    cols: ["Step", "Time", "From the door", "Remarks"],
    rows: [
      ["CT head without contrast", "07:21", "19 min", "Goal 20 min. Moved his head once, slices 8 to 10 repeated"],
      ["CT angiography, head and neck", "07:27", "25 min", "Iohexol 350, 70 mL, left elbow line. No reaction"],
      ["CT perfusion", "07:31", "29 min", "Iohexol 350, 40 mL"],
      ["Maps on the screen", "07:36", "34 min", ""],
      ["Recheck", "07:38", "36 min", "BP 168/90, HR 82. Same arm, same leg, same word"],
      ["INR back: 1.0", "07:38", "36 min", "Platelets 214 since 07:24. The creatinine is still running"]
    ],
    note: "Lying flat for the scans. Carmen waits outside the control room with the nurse."
  },
  {
    id: "fs-proc", after: "p-q7", title: "Angiography suite, procedure log", phase: 3,
    cols: ["Time", "Event", "BP", "HR", "SpO₂"],
    rows: [
      ["07:58", "In the room. Name, side and consent read aloud: LEFT", "166/88", "80", "96% air"],
      ["08:02", "Sedation starts: dexmedetomidine. Breathes by himself, eyes open to voice", "160/84", "74", "98% 2 L"],
      ["08:08", "Local anesthetic in the right groin. Fentanyl 25 mcg", "162/84", "74", "98% 2 L"],
      ["08:12", "Puncture, right femoral artery, ultrasound guidance", "162/86", "76", "98% 2 L"],
      ["08:20", "Catheter in the left internal carotid artery", "164/86", "76", "98% 2 L"],
      ["08:24", "First picture: left middle cerebral artery stops in its first segment", "166/88", "78", "98% 2 L"],
      ["08:30", "Device open across the clot, suction on (door to device 88 min, goal 90)", "168/88", "78", "98% 2 L"],
      ["08:36", "Device and suction catheter withdrawn together; guide catheter cleared of clot", "172/90", "82", "98% 2 L"],
      ["08:41", "Control picture: artery open, eTICI 2c. One pass", "170/88", "80", "98% 2 L"],
      ["08:46", "Moves the right fingers for the first time", "170/88", "78", "98% 2 L"],
      ["08:52", "Femoral artery closed with a closure device. Foot pulses present", "168/88", "78", "98% 2 L"],
      ["09:10", "Sedation off, awake, looks to both sides", "170/90", "80", "97% air"]
    ],
    note: "Door to puncture 70 min. Puncture to reperfusion 29 min. Last known well to reperfusion 9 h 41 min. No fall in systolic pressure below 140 during sedation."
  },
  {
    id: "fs-bp", after: "p-alarm", rowAfter: { 8: "p-strip" }, title: "Blood pressure after the procedure, first 24 hours", phase: 3,
    chart: { kind: "line", x: ["08:45", "09:30", "10", "11", "12", "13", "14", "16", "18", "20", "22:40", "00", "02", "04", "06", "08"],
      series: [{ name: "Systolic", y: [170, 172, 166, 162, 158, 156, 154, 152, 150, 148, 148, 146, 146, 142, 144, 144], color: "navy" }, { name: "Diastolic", y: [88, 90, 88, 86, 84, 84, 82, 84, 82, 80, 86, 84, 80, 78, 78, 80], color: "grey" }],
      bands: [{ from: 140, to: 180, label: "Ordered range" }], ylab: "Blood pressure", unit: "mm Hg", yMin: 60, yMax: 200 },
    cols: ["Time", "BP", "Drug given"],
    rows: [["08:45", "170/88", "None"], ["09:30", "172/90", "None"], ["11:00", "162/86", "None"], ["13:00", "156/84", "None"], ["16:00", "152/84", "None"], ["18:00", "150/82", "None"], ["20:00", "148/80", "None"], ["22:40", "148/86", "None"], ["02:00", "146/80", "None"], ["04:00", "142/78", "None"], ["08:00", "144/80", "None"]],
    note: "Every 15 minutes for 2 hours, every 30 minutes for 6 hours, then hourly; selected values shown. Labetalol and nicardipine: only for a systolic pressure above 180."
  },
  {
    id: "fs-neuro", after: "p-alarm", rowAfter: { 8: "p-strip" }, title: "Neuro checks, first night", phase: 3,
    cols: ["Time", "Awake", "NIHSS", "Speech", "Right arm", "Right leg", "Groin, foot pulses"],
    rows: [
      ["09:30", "Drowsy, wakes to voice", "9", "Two or three words at a time, long gaps", "Falls after 4 s", "Drifts", "Dry, pulses present"],
      ["10:30", "Awake", "9", "Short phrases, long gaps", "Falls after 6 s", "Drifts", "Dry"],
      ["11:30", "Awake", "8", "Short phrases, fewer gaps", "Drifts, hits the bed", "Drifts", "Dry"],
      ["13:00", "Awake", "7", "Short phrases, late words", "Drifts", "Drifts", "Dry, soft"],
      ["16:00", "Awake", "7", "Short phrases", "Drifts", "Drifts", "Small bruise, 2 cm"],
      ["18:00", "Awake", "7", "Asks for the dog", "Drifts", "Drifts", "Unchanged"],
      ["22:00", "Sleepy, wakes easily", "6", "Names 4 of 6", "Drifts", "Drifts", "Unchanged"],
      ["22:50", "Awake", "6", "Unchanged", "Drifts", "Drifts", "Unchanged"],
      ["02:00", "Asleep, wakes to voice", "6", "Unchanged", "Drifts", "Drifts", "Unchanged"],
      ["06:00", "Awake", "5", "Short sentences", "Slight drift", "Holds 5 s", "Unchanged"]
    ],
    note: "Same schedule as the blood pressure; selected checks shown. Pupils 3 mm, closing to 2 mm, equal at every check. The 22:50 check was added because of the monitor alarm."
  },
  {
    id: "fs-rhythm", after: "p-alarm", rowAfter: { 2: "p-strip" }, title: "Monitor: heart rate and rhythm, first night", phase: 3,
    chart: { kind: "line", x: ["10", "12", "14", "16", "18", "20", "21", "22", "22:40", "23", "00", "01", "01:50", "03", "05", "07"],
      series: [{ name: "Heart rate", y: [80, 76, 74, 73, 72, 72, 74, 76, 118, 124, 112, 106, 84, 78, 74, 74], color: "navy" }], ylab: "Heart rate", unit: "per min", yMin: 40, yMax: 140 },
    cols: ["Time", "Rate", "Rhythm as written by the nurse", "Action"],
    rows: [
      ["10:00 to 22:00", "72 to 80", "Sinus, early narrow beats, about 90 an hour", ""],
      ["22:40", "118", "Alarm: IRREGULAR HR. Narrow beats, gaps<br>without a pattern, I cannot find P waves", "Comfortable, BP 148/86. Strip saved.<br>Resident told 22:55"],
      ["23:00", "90 to 130", "Same", "Potassium, magnesium sent 23:05"],
      ["00:00", "95 to 124", "Same", ""],
      ["01:00", "92 to 118", "Same", ""],
      ["01:50", "84", "Regular again, early beats as before", "Lasted 3 h 10 min. Second strip saved. Both<br>on the front of the chart for rounds"],
      ["02:00 to 07:00", "72 to 82", "Sinus, early narrow beats", ""]
    ],
    note: "Written by the night nurse. The team kept the strips of the monitor; nobody recorded a 12-lead ECG."
  },
  {
    id: "fs-io", after: "p-strip", title: "Intake and output, Day 0 09:30 to Day 1 07:00", phase: 3,
    cols: ["Period", "Normal saline", "Contrast (all day)", "By mouth", "Urine", "Balance"],
    rows: [["09:30 to 15:00", "410 mL", "195 mL", "0", "620 mL", "−15 mL"], ["15:00 to 23:00", "600 mL", "", "0", "540 mL", "+60 mL"], ["23:00 to 07:00", "600 mL", "", "0", "480 mL", "+120 mL"], ["Total", "1,610 mL", "195 mL", "0", "1,640 mL", "+165 mL"]],
    note: "Saline 75 mL per hour while nothing goes in by mouth; no dextrose. External urinary catheter, no Foley. Bladder scan 16:00: 110 mL."
  },
  {
    id: "fs-nihss", after: "p-clinic", title: "Stroke scale, item by item, first day to day 90", phase: 4,
    chart: { kind: "line", x: ["07:14", "09:30", "13:00", "22:00", "Day 1", "Day 2", "Day 4", "Day 90"], series: [{ name: "NIHSS", y: [17, 9, 7, 6, 4, 3, 2, 1], color: "navy" }], marks: [{ x: "09:30", label: "Artery open at 08:41" }], ylab: "Stroke scale", unit: "points of 42", yMin: 0, yMax: 20 },
    cols: ["Item", "07:14", "09:30", "13:00", "22:00", "Day 1", "Day 2", "Day 4", "Day 90"],
    rows: [
      ["1a Awake", "0", "0", "0", "0", "0", "0", "0", "0"], ["1b Questions", "2", "1", "1", "0", "0", "0", "0", "0"], ["1c Commands", "1", "0", "0", "0", "0", "0", "0", "0"],
      ["2 Gaze", "1", "0", "0", "0", "0", "0", "0", "0"], ["3 Visual field", "2", "1", "0", "0", "0", "0", "0", "0"], ["4 Face", "2", "1", "1", "1", "1", "1", "1", "0"],
      ["5a Left arm", "0", "0", "0", "0", "0", "0", "0", "0"], ["5b Right arm", "3", "2", "1", "1", "1", "0", "0", "0"], ["6a Left leg", "0", "0", "0", "0", "0", "0", "0", "0"], ["6b Right leg", "2", "1", "1", "1", "0", "0", "0", "0"],
      ["7 Ataxia", "0", "0", "0", "0", "0", "0", "0", "0"], ["8 Sensation", "1", "1", "1", "1", "0", "0", "0", "0"], ["9 Language", "2", "1", "1", "1", "1", "1", "1", "1"], ["10 Articulation", "1", "1", "1", "1", "1", "1", "0", "0"], ["11 Neglect", "0", "0", "0", "0", "0", "0", "0", "0"],
      ["<b>Total</b>", "<b>17</b>", "<b>9</b>", "<b>7</b>", "<b>6</b>", "<b>4</b>", "<b>3</b>", "<b>2</b>", "<b>1</b>"]
    ]
  },
  {
    id: "fs-rehab", after: "p-talk", rowAfter: { 2: "p-first", 3: "p-clinic" }, title: "Swallowing, language, hand and walking", phase: 4,
    cols: ["Day", "Swallowing", "Naming, of 15", "Right hand, nine-hole peg test", "Walking"],
    rows: [
      ["Day 0", "Coughs on the water screen at 14:00.<br>Nothing by mouth", "–", "Not possible", "Bed until 14:00, then chair"],
      ["Day 1", "Soft, bite-sized food; thin liquids<br>from a cup", "11", "Not possible; holds a spoon", "Stands with one person"],
      ["Day 2", "Same", "12", "64 s (left 23 s)", "60 m, a hand near his belt"],
      ["Day 3", "Regular diet", "12", "51 s", "120 m alone, one flight with the rail"],
      ["Day 4", "Regular diet", "13", "44 s", "150 m alone, two flights"],
      ["Day 90", "Regular diet", "14", "27 s (left 22 s)", "Two miles with the dog"]
    ]
  },
  {
    id: "fs-home", after: "p-clinic", title: "Home blood pressure log, weekly average", phase: 4,
    chart: { kind: "line", x: ["Week 1", "2", "4", "6", "8", "10", "12"], series: [{ name: "Systolic", y: [138, 134, 131, 128, 127, 126, 126], color: "navy" }, { name: "Diastolic", y: [80, 78, 78, 76, 75, 75, 74], color: "grey" }], marks: [{ x: "10", label: "CPAP since week 9" }], ylab: "Home blood pressure", unit: "mm Hg", yMin: 60, yMax: 150 },
    cols: ["Week", "Average", "Remarks"],
    rows: [["1", "138/80", "Morning and evening, left arm, after five minutes of rest"], ["2", "134/78", ""], ["4", "131/78", ""], ["6", "128/76", "Electrophysiology visit"], ["8", "127/75", ""], ["10", "126/75", "First full week with CPAP"], ["12", "126/74", "Carmen writes the numbers in a notebook with a radio on the cover"]],
    note: "Goal set at discharge: below 130/80."
  }
],

historyIntro: "On the first morning he cannot tell his own story. Carmen, his wife, answers; at the end a few questions go to other people. Questions marked + are the ones most of us forget.",

history: [
  /* ---- This morning */
  { id: "hx-found", syn: "what did you see when you found him discovered woke position bed", g: "This morning", q: "What did you find this morning?",
    a: "“The alarm rang at six and nobody turned it off, so I thought he was in the bathroom. At ten past I put the light on. He was sitting on his side of the bed, one slipper on, looking at the wall. I asked him what happened and he said ‘ya… ya,’ and that was all. His right arm was hanging as if it belonged to somebody else.”",
    ev: ["onset_unwitnessed_sleep"] },
  { id: "hx-lkw", syn: "last known well last seen normal onset time start when did it begin", g: "This morning", q: "When did you last see him and hear him completely normal?",
    a: "“Eleven o’clock last night. We were in bed, talking about Sunday lunch: who brings the rice, who brings the chairs. He made fun of my sister. He set the alarm, turned off the lamp and said good night. He spoke perfectly.”",
    ev: ["onset_unwitnessed_sleep"] },
  { id: "hx-course", syn: "better worse fluctuating improving since then change", g: "This morning", q: "Since you found him, has it changed? Better, worse, coming and going?",
    a: "“The same. In the ambulance the arm was the same, the mouth was the same. I kept asking him my name, and it was always ya, ya.”",
    ev: ["no_stuttering_course"] },
  { id: "hx-limbs", syn: "arm leg weakness move walk stand", g: "This morning", q: "What can he do with the right arm and leg?",
    a: "“With the arm, nothing. I put it in his lap and it slid off. He tried to stand and the right leg folded, so I sat him down again. He did not reach the floor. The left side is strong, he almost broke my hand.”" },
  { id: "hx-understand", syn: "understand comprehension follow commands drowsy sleepy awake alert confused", g: "This morning", q: "Does he seem to understand you?",
    a: "“Some of it. I said close your eyes and he closed them. I said give me your hand and he only looked at me. But he knows that it is wrong. When he hears himself he shakes his head and gets angry, and he is not an angry man.”",
    ev: ["attention_intact"] },
  { id: "hx-did", syn: "eaten drunk water aspirin given before the ambulance first aid", g: "This morning", q: "What did you do first? Has he eaten, drunk or taken anything?",
    a: "“First I called my daughter, and she said, Mami, hang up and call 911. While I waited I gave him water, and it ran out of the corner of his mouth, so I stopped. No pills. The neighbor said to give him an aspirin and the paramedic said no, nothing by mouth.”" },

  /* ---- The night */
  { id: "hx-night", syn: "during the night bathroom noise got up four slippers", g: "The night", q: "Did anything happen during the night?",
    a: "“Around four I heard him go to the bathroom. The clock radio said 3:58. His slippers, the toilet, his slippers again. He goes every night, so I went back to sleep.”",
    ev: ["walked_at_four"] },
  { id: "hx-night2", syn: "saw him heard him speak at four", g: "The night", q: "At four o’clock, did you see him or hear him speak?", extra: true,
    a: "“No. My eyes were closed and he did not say a word. The steps sounded like always. But if you ask me to swear that he was well, I cannot swear it. I only know that he walked.”",
    ev: ["onset_unwitnessed_sleep"] },
  { id: "hx-proof", syn: "text message phone call timestamp evidence of time", g: "The night", q: "Is there anything with a time on it: a message, a call, a light left on?", extra: true,
    a: "“His phone was charging in the kitchen. The last thing he wrote was to Lucía, at 10:41: ‘OK Sunday. Bring the radio.’ After that, nothing. And the bathroom light was off when I got up.”",
    ev: ["onset_unwitnessed_sleep"] },

  /* ---- What came with it */
  { id: "hx-head", syn: "headache vomiting nausea migraine worst headache of his life", g: "What came with it", q: "Any headache or vomiting? Does he get migraines?",
    a: "“He was not holding his head, and he did not vomit. Last night he had no pain. The one with migraines in this family is me.”",
    ev: ["no_headache_at_onset", "no_migraine_history"] },
  { id: "hx-seiz", syn: "seizure convulsion shaking tongue bite incontinence urinated", g: "What came with it", q: "Any shaking, stiffness, a bitten tongue, a wet bed?",
    a: "“No. I sleep next to him, and that mattress moves when the dog jumps on it. I would have known. The bed was dry and there was no blood on the pillow.”",
    ev: ["no_convulsion_or_tongue_bite"] },
  { id: "hx-fall", syn: "trauma head injury fell accident", g: "What came with it", q: "Did he fall or hit his head, last night or in the last weeks?",
    a: "“No. On Monday he hit his thumb with a screwdriver, that is all. It bled for a minute.”",
    ev: ["no_head_trauma"] },
  { id: "hx-fever", syn: "infection fever cough sick ill prodrome", g: "What came with it", q: "Fever, cough, or feeling ill in the last days?",
    a: "“No. He ate two plates last night and asked for dessert.”",
    ev: ["no_fever_or_prodrome"] },
  { id: "hx-chest", syn: "chest pain back pain dyspnea shortness of breath tearing", g: "What came with it", q: "Chest pain, back pain, trouble breathing?",
    a: "“No pain. Yesterday he carried the dog food up from the car, forty pounds, and he was whistling.”",
    ev: ["no_chest_or_back_pain"] },
  { id: "hx-neck", syn: "neck pain chiropractor dissection manipulation whiplash", g: "What came with it", q: "Neck pain, a neck injury, a visit to a chiropractor?", extra: true,
    a: "“The right shoulder, always, from thirty-one years of that steering wheel. The neck, no. He does not let anybody touch his neck, not even the barber.”",
    ev: ["no_neck_pain_or_trauma"] },
  { id: "hx-sugar", syn: "hypoglycemia low sugar insulin last meal dinner", g: "What came with it", q: "Could his sugar be low? When did he last eat?",
    a: "“He had dinner at half past seven, chicken and rice, and a flan he should not eat. He has never had a low. He does not use insulin, only the pill.”",
    ev: ["no_insulin_or_sulfonylurea"] },

  /* ---- Before today */
  { id: "hx-pmh", syn: "past medical history conditions hypertension diabetes cholesterol", g: "Before today", q: "What illnesses does he have?",
    a: "“High pressure, fifteen years. Sugar, nine years. Cholesterol. And a kidney stone in 2011, he still tells people about it.”",
    ev: ["htn_dm_lipids_all_three"] },
  { id: "hx-stroke", syn: "previous stroke prior stroke old stroke seizure disorder epilepsy", g: "Before today", q: "Has he ever had a stroke or a seizure?",
    a: "“Never, neither one. Until last night he could solder a wire as thin as a hair.”",
    ev: ["no_prior_stroke_deficit", "no_epilepsy_history"] },
  { id: "hx-tia", syn: "TIA transient ischemic attack vision loss amaurosis numbness spells warning", g: "Before today", q: "Any short spell that went away by itself: words missing, a numb hand, a curtain over one eye?", extra: true,
    a: "“I have been sitting here trying to remember one. No. I asked Lucía on the phone and she says no too.”",
    ev: ["no_prior_tia"] },
  { id: "hx-clots", syn: "cancer DVT embolism travel weight loss", g: "Before today", q: "Cancer, weight loss, clots in the legs, a long trip?",
    a: "“No cancer. He weighs the same as the day he retired, and he is proud of it. We flew to Orlando in the summer, three hours. His legs are fine.”",
    ev: ["no_cancer_or_clots"] },
  { id: "hx-psych", syn: "depression anxiety stress functional conversion", g: "Before today", q: "Depression, panic, or a great worry lately?",
    a: "“No. He is retired. His great worry is the neighbor’s leaf blower.”",
    ev: ["no_psychiatric_or_stress_history"] },
  { id: "hx-base", syn: "independent before baseline function modified Rankin daily activities drive", g: "Before today", q: "Before last night, what could he do by himself?",
    a: "“Everything. He walks the dog two miles, he drives, he does our taxes. On Tuesday he fixed a radio from 1951 for the man at the hardware store and did not charge him.”" },

  /* ---- Heart and breathing */
  { id: "hx-heart", syn: "heart disease atrial fibrillation heart attack murmur cardiologist valve", g: "Heart and breathing", q: "Has a doctor ever told him that he has a heart problem?",
    a: "“No. The doctor listens, says very good, Ernesto, and we see him again in six months.”" },
  { id: "hx-kiosk", syn: "irregular heartbeat pharmacy machine blood pressure cuff watch pulse", g: "Heart and breathing", q: "Has a machine ever said anything about his pulse: a cuff, a watch, the one at the pharmacy?", extra: true,
    a: "“The one at the pharmacy. He sits there while I wait for my pills. Twice this year it printed ‘irregular heartbeat.’ In March, and again in October. The papers are on the refrigerator, under the pineapple magnet. He says the machine is broken.”",
    ev: ["kiosk_irregular_pulse_history"] },
  { id: "hx-palp", syn: "palpitations heart racing skipping flutter beats", g: "Heart and breathing", q: "Does he say that his heart skips, races or flutters?", extra: true,
    a: "“At night, sometimes. He takes my hand and puts it on his chest and says, feel, it is dancing. Ten minutes, twenty. He blames the coffee after dinner.”",
    ev: ["palpitations_at_night"] },
  { id: "hx-snore", syn: "sleep apnea snoring stops breathing", g: "Heart and breathing", q: "Does he snore? Does he ever stop breathing?", extra: true,
    a: "“Like the bus. Then it stops, and I lie there waiting, and then he takes a big breath. I have been kicking him for that for twenty years.”",
    ev: ["snores_apneas"] },
  { id: "hx-infect", syn: "endocarditis dental needles intravenous drug use skin infection", g: "Heart and breathing", q: "Dental work, a skin infection, needles, in the last months?", extra: true,
    a: "“A cleaning in the spring. Needles, never. He closes his eyes for the flu shot.”",
    ev: ["no_endocarditis_risk"] },

  /* ---- Medicines */
  { id: "hx-meds", syn: "medications medicines pills drugs daily list", g: "Medicines", q: "What does he take every day?",
    a: "“I brought the bag. Lisinopril 20 in the morning. Metformin 1,000, morning and night. Atorvastatin 20 when he goes to bed. And one baby aspirin.”",
    ev: ["no_insulin_or_sulfonylurea"] },
  { id: "hx-thinner", syn: "anticoagulant warfarin apixaban rivaroxaban dabigatran Eliquis Xarelto Coumadin heparin blood thinner", g: "Medicines", q: "Does he take a blood thinner, or has he had one in the last days?",
    a: "“Only the baby aspirin. My sister takes the other kind, the one with the blood tests. Ernesto does not.”",
    ev: ["no_anticoagulant"] },
  { id: "hx-lastdose", syn: "last dose when taken this morning", g: "Medicines", q: "When did he take the last ones?",
    a: "“Yesterday, all of them. The morning pills at eight, with the coffee. The sugar pill again with dinner. The cholesterol one when he brushed his teeth, half past ten. Today’s are still in the box, under Thursday.”" },
  { id: "hx-gap", syn: "adherence compliance missed doses ran out", g: "Medicines", q: "Does he ever run out, or skip?", extra: true,
    a: "“In July, two weeks without the pressure pill. The pharmacy was waiting for the doctor and the doctor was waiting for the pharmacy. He felt fine, so nobody hurried.”" },
  { id: "hx-otc", syn: "over the counter ibuprofen NSAID supplements herbal", g: "Medicines", q: "Anything from the store: pain pills, vitamins, teas?", extra: true,
    a: "“Ibuprofen for the shoulder, two or three times a week, two tablets. The last time was Monday. He does not tell the doctor, so I am telling you.”" },
  { id: "hx-swell", syn: "angioedema tongue swelling lisinopril ACE inhibitor", g: "Medicines", q: "Did his lips or tongue ever swell on the pressure pill?", extra: true,
    a: "“No. He has taken it for twelve years. Can it do that?”" },

  /* ---- Family, work, life */
  { id: "hx-fam", syn: "family history stroke heart disease father mother brother", g: "Family, work and life", q: "Strokes or heart disease in the family?",
    a: "“His father had a stroke at seventy-one. His mother had sugar. His brother had a heart attack at sixty and still eats pork on Fridays.”" },
  { id: "hx-fam2", syn: "cause of father stroke atrial fibrillation family", g: "Family, work and life", q: "Did anyone say what caused his father’s stroke?", extra: true,
    a: "“That his heart danced and a clot jumped. That was the word, danced. It is the same thing Ernesto says when he puts my hand on his chest. I never thought of it until now.”",
    ev: ["family_af_stroke"] },
  { id: "hx-habits", syn: "smoking tobacco alcohol cocaine recreational drugs social history", g: "Family, work and life", q: "Tobacco, alcohol, other drugs?",
    a: "“He smoked a pack a day from eighteen until the morning he turned fifty, and he tells everyone the date. One beer on Sundays. Last night he drank water.”" },
  { id: "hx-work", syn: "job occupation hobby retired radio", g: "Family, work and life", q: "What was his work, and what does he do now?",
    a: "“Thirty-one years driving the city bus, the 14. Now he repairs radios in the basement, the old ones with tubes. There is one on the table for Alma, our granddaughter. She turns ten in March and it has to be ready.”" },
  { id: "hx-lang", syn: "language Spanish English interpreter meaning of ya", g: "Family, work and life", q: "Which language does he think in? And what does “ya” mean when he says it?", extra: true,
    a: "“Spanish. His English is as good as yours, but he counts money in Spanish. ‘Ya’ is what he says when he finishes something: ya, it is done. He says it a hundred times a day.”" },
  { id: "hx-home", syn: "lives with alone at home stairs house support social situation", g: "Family, work and life", q: "Who is at home, and how is the house?",
    a: "“The two of us, and Chispa. The bed and the bathroom are upstairs, his radios are in the basement. Lucía lives fifteen minutes away. Somebody has to walk the dog now. You see what I am thinking about.”" },
  { id: "hx-hand", syn: "right handed left handed glasses hearing aid", g: "Family, work and life", q: "Which hand does he use? Does he need glasses or a hearing aid?", extra: true,
    a: "“The right, for everything. Glasses only to read, I have them in my purse. He hears very well, better than he admits.”" },

  /* ---- From other people */
  { id: "hx-medic", syn: "ambulance EMS paramedic scene", g: "From other people", q: "Ask the paramedic: what did you see in the house?",
    a: "“Sitting on the bed, eyes to the left, right side flat. Motor scale 5 of 5. 182 over 96, sugar 151. No furniture turned over, no vomit, no empty bottles. The monitor showed a regular rhythm with a few early beats. I printed a strip, it is stapled to the run sheet.”",
    ev: ["early_beats_on_pulse"] },
  { id: "hx-daughter", syn: "Lucía daughter lately recent days", g: "From other people", q: "Call the daughter: has anything been different lately?", extra: true,
    a: "Lucía, by phone: “I am parked, I can talk. On Tuesday he called me about the radio, completely himself. There was one thing. Last Sunday he had to sit down on my stairs, out of breath, for ten minutes. He said it was the rice.”" },
  { id: "hx-pharmacy", syn: "fill history refill pharmacy call", g: "From other people", q: "Call his pharmacy: what was filled, and when?",
    a: "“Lisinopril, metformin and atorvastatin, all on the third of this month, thirty days each. No blood thinner in his file, ever. No insulin, no other sugar pill.”",
    ev: ["no_anticoagulant", "no_insulin_or_sulfonylurea"] },
  { id: "hx-record", syn: "old records previous ECG chart primary care last visit", g: "From other people", q: "Look at the outside record: last visit, last ECG?",
    a: "Family medicine, two months ago: 148/84, pulse 76, HbA1c 7.6%, creatinine 1.0 mg/dL. “Feels well, no complaints.” One line near the end: “Says the pressure machine at the pharmacy is broken.” The last ECG in the file is from 2019: normal rhythm." },

  /* ---- Before we decide */
  { id: "hx-bleed", syn: "contraindications to thrombolysis lysis recent surgery bleeding ulcer head injury", g: "Before we decide", q: "Any surgery, bleeding, ulcer or head injury in the last three months?",
    a: "“No. Only the thumb, on Monday.”" },
  { id: "hx-dye", syn: "allergies contrast iodine kidney disease renal", g: "Before we decide", q: "Allergies? Kidney disease? Trouble with CT dye?",
    a: "“No allergies. The kidneys are fine, they check them every year. He had the dye for the stone in 2011, and he only said that it felt hot.”" },
  { id: "hx-metal", syn: "MRI safety pacemaker implant metal in the eye", g: "Before we decide", q: "Any metal in the body: pacemaker, clips, a splinter in the eye?", extra: true,
    a: "“No pacemaker. But the eye, yes. A piece of metal, in the left one, at the bus garage in 1994. They took it out and he wore a patch for a week. Nobody has asked me about that in thirty years.”" },
  { id: "hx-wishes", syn: "what would he want decide decision if he could wishes consent advance directive health care agent proxy code status living will goals", g: "Before we decide", q: "If he could speak for himself, what would he want? Is it written down?", extra: true,
    a: "“We signed the papers two years ago, when his cousin went to the nursing home. I speak for him. He said, do what you can, but do not leave me in a bed where I cannot talk. He is a talker, doctor.”" },
  { id: "hx-fear", syn: "afraid worried worry fear scared concern feeling", g: "Before we decide", q: "What are you most afraid of?", extra: true,
    a: "“That he hears everything and stays in there.” She holds his slipper in her lap. Then, more quietly: “I heard him at four, doctor. I should have got up.”" },
  { id: "hx-reach", syn: "phone number stay contact consent available", g: "Before we decide", q: "Can you stay close for the next half hour? What is your phone number?", extra: true,
    a: "“I am not leaving this chair. Write the number on his wristband if you want. Lucía is coming with my charger.”" }
],

examIntro: "The stroke scale comes first and takes five minutes. The rest is done while the scanner is made ready, on the way there, or after the decision. A + marks what an expert would add.",

exam: [
  {
    group: "First look and vital signs",
    items: [
      { id: "ge-look", syn: "general appearance inspection first look observe", m: "Stand at the foot of the bed and look, before you touch him", abn: true,
        f: "Awake, sitting up at 30 degrees. Head and eyes are turned to his LEFT, toward the wall. He does not see you when you come in on his right, and looks up when Carmen speaks from there. The RIGHT arm lies palm up beside him. The RIGHT corner of the mouth hangs, with saliva on it.",
        ev: ["gaze_deviation_toward_lesion"],
        why: "Three signs from the doorway: eyes to the left, right arm not used, right face down. Eyes that look away from the weak side point to the hemisphere they look toward. Eyes turned toward the weak side would mean a seizure or a lesion in the pons. He misses you on the right because he does not see there; whether he also forgets that side is a separate test (item 11)." },
      { id: "ge-abc", syn: "airway breathing circulation respiratory", m: "Airway and breathing: listen, count, look at the throat and the oximeter",
        f: "Quiet breathing, 18 per minute, no snoring, no gurgling. SpO₂ 96% on room air. Swallows his saliva, but late.",
        why: "He protects his airway and needs neither a tube nor oxygen. A tube placed now would cost time, and it would end the neurological examination." },
      { id: "ge-bp", is: "bp-arms", syn: "blood pressure vital signs hypertension", m: "Blood pressure in both arms",
        f: "174/92 on the left, 170/90 on the right. Heart rate 84.",
        ev: ["bp_ge_160", "no_arm_bp_difference"],
        why: "Equal arms argue against a tear in the aorta, where one arm may lose its pressure. The number itself is a response to the brain, not the disease: it stays below 185/110, so it blocks no treatment, and lowering it now would take flow from tissue that is short of it." },
      { id: "ge-temp", syn: "temperature fever vital signs", m: "Temperature, and the feel of the skin",
        f: "36.7 °C in the ear. Skin warm and dry.",
        ev: ["no_fever_on_exam"],
        why: "Fever with a new deficit would open another list: an infected heart valve, encephalitis, an abscess." },
      { id: "ge-glucose", is: "poc-glucose", syn: "fingerstick glucose blood sugar", m: "Fingerstick glucose, before anything else",
        f: "148 mg/dL at 07:04 (151 mg/dL in the ambulance at 06:25).",
        ev: ["glucose_ge_60", "glucose_lt_250"],
        why: "Low sugar can copy this whole picture and is repaired in minutes, which is why it is the first test. At 148 it explains nothing, and he needs no sugar and no insulin." },
      { id: "ge-weight", m: "Weigh him on the bed scale", extra: true,
        f: "82 kg at 07:03, before he left the stretcher.",
        why: "Every dose that may follow depends on a real weight, and he cannot tell you his. A guess is often wrong, and a wrong weight means a wrong dose." },
      { id: "ge-head", syn: "scalp trauma head inspection", m: "Head and scalp: look and feel for an injury",
        f: "No wound, no swelling. No bruise behind the ears or around the eyes. Ear canals dry.",
        ev: ["no_head_trauma"],
        why: "People who are found are often people who fell. A bruise would move bleeding outside the brain higher on the list and would matter for every drug that thins the blood." },
      { id: "ge-mouth", syn: "tongue bite mouth lips angioedema", m: "Mouth: edges of the tongue, lips, teeth",
        f: "No bite marks, no blood. His own teeth. Lips and tongue not swollen.",
        ev: ["no_convulsion_or_tongue_bite"],
        why: "A bitten tongue would suggest that a convulsion came first. The size of the lips and tongue is also a baseline: he takes lisinopril, and people on ACE inhibitors swell more often after a clot-dissolving drug (relative risk 13.6, 95% CI 3.0 to 62.7)[@Hill2003]." },
      { id: "ge-skin", m: "Skin: bruises, rash, needle marks, patches",
        f: "A small purple bruise under the left thumbnail. No rash, no needle marks, no medicine patch.",
        why: "The thumb is Monday’s screwdriver. A nitrate, opioid or scopolamine patch, or a rash, would each tell another story." }
    ]
  },
  {
    group: "Stroke scale (NIHSS), item by item",
    items: [
      { id: "ni-1a", syn: "level of consciousness alert arousal awake drowsy mental status", m: "1a. Awake? Speak to him, then touch him",
        f: "Score 0. Awake, turns his head to a voice on his left without being touched.",
        ev: ["alert_no_quadriparesis"],
        why: "He is alert. A sleepy patient with a weak side would make you think of bleeding, of the brainstem, or of poisoning." },
      { id: "ni-1b", syn: "orientation oriented month age level of consciousness questions", m: "1b. Two questions: what month is it, how old are you?", abn: true,
        f: "Score 2. “Ya,” to both. Asked again in Spanish: “ya.”",
        ev: ["aphasia_nonfluent_or_global"],
        why: "A patient who cannot answer because of language scores 2. That is a language score, not confusion. Write “disoriented” in the chart and the next reader will look for a urinary infection." },
      { id: "ni-1c", syn: "follow commands follows instructions", m: "1c. Two commands: open and close the eyes; grip and let go with the good hand", abn: true,
        f: "Score 1. Closes and opens his eyes, to words and to gesture. Does not grip or let go with the LEFT hand, even after you show him.",
        ev: ["aphasia_nonfluent_or_global"],
        why: "He does one of two. The left hand is strong, so this is not weakness. Commands to the eyes and trunk often survive when commands to a limb do not." },
      { id: "ni-2", syn: "gaze eye movements extraocular deviation", m: "2. Gaze: the eyes at rest, then following you from side to side", abn: true,
        f: "Score 1. The eyes rest to the LEFT. Following Carmen’s face he brings them to the midline and a little beyond it to the right, then they slide back to the left.",
        ev: ["gaze_deviation_toward_lesion"],
        why: "A turn that he can overcome scores 1; one that nothing overcomes scores 2. Of all items, gaze carries the largest odds ratio for a blocked large artery: 9.6 (95% CI 6.8 to 13.6)[@Heldner2016].",
        anim: { kind: "exam", opts: { lesion: "dev-l" }, label: "Animation of his eye movements", title: "His eye movements" } },
      { id: "ni-3", syn: "visual fields hemianopia blink to threat vision", m: "3. Visual fields: bring a hand quickly toward the eyes from each side", abn: true,
        f: "Score 2. Blinks when the hand comes from the left, never when it comes from the RIGHT, with either eye open.",
        ev: ["hemianopia_right_homonymous"],
        why: "Same half missing in both eyes: the lesion is behind the crossing of the optic nerves, on the left. With aphasia you cannot count fingers, so use threat. A loss in one eye only would be a problem of that eye or its artery." },
      { id: "ni-4", syn: "facial droop smile face weakness facial nerve", m: "4. Face: show him your teeth, raise your eyebrows, squeeze your eyes, and let him copy", abn: true,
        f: "Score 2. The RIGHT lower face hardly moves, by copying or with a grimace. The fold beside the nose is gone. Both eyebrows rise and the forehead wrinkles on both sides; the right eye closes, a little less firmly.",
        ev: ["face_weak_upper_motor_neuron"],
        why: "Lower face weak, forehead spared: the lesion is above the facial nucleus. In a facial nerve palsy the forehead would be smooth too. Near-total weakness of the lower face scores 2, a slight droop scores 1." },
      { id: "ni-5a", syn: "left arm drift", m: "5a. Left arm: hold it out for 10 seconds",
        f: "Score 0. Stays up for 10 seconds without drift.",
        why: "Start with the good side: he sees what you want, and you learn that he can copy." },
      { id: "ni-5b", syn: "right arm drift strength pronator weakness", m: "5b. Right arm: the same", abn: true,
        f: "Score 3. Falls at once. On the bed the shoulder shrugs and the elbow bends a little; the fingers do not open.",
        ev: ["arm_weak_severe"],
        why: "No effort against gravity is 3, no movement at all is 4. An arm this weak also carries a high odds ratio for a blocked large artery: 7.6 (95% CI 5.6 to 10.2)[@Heldner2016]." },
      { id: "ni-6a", syn: "left leg drift", m: "6a. Left leg: lift it 30 degrees for 5 seconds",
        f: "Score 0. Holds for 5 seconds.",
        why: "Weakness on both sides would move the search to the brainstem." },
      { id: "ni-6b", syn: "right leg drift strength weakness", m: "6b. Right leg: the same", abn: true,
        f: "Score 2. Comes off the bed, shakes, and is down again by the count of three.",
        ev: ["leg_weak_against_gravity"],
        why: "The leg is better than the arm. The leg area lies near the midline and has another artery; its fibers still pass through the deep white matter, so a deep lesion weakens it as well." },
      { id: "ni-7", syn: "ataxia coordination cerebellar finger nose heel shin", m: "7. Coordination: finger to nose, heel to shin",
        f: "Score 0. Smooth on the left. The right side is too weak to test.",
        why: "Ataxia counts only when it is out of proportion to weakness. A limb that cannot move is not ataxic, and the item scores 0." },
      { id: "ni-8", syn: "sensation sensory touch pinprick", m: "8. Sensation: pinch or pin, both sides, and watch the face", abn: true,
        f: "Score 1. A pinch on the RIGHT cheek, forearm and shin brings a later and weaker grimace than on the left.",
        ev: ["sensory_loss_pinch"],
        why: "He cannot tell you what he feels, so the face is the answer. With aphasia the item is 1 or 0; 2 is kept for a loss that can be proven complete." },
      { id: "ni-9", syn: "language aphasia naming repetition comprehension fluency", m: "9. Language: the picture, the objects, the sentences on the card", abn: true,
        f: "Score 2. One word for everything: “ya.” Names 0 of 6 objects, reads none of the sentences, points to nothing in the picture on request.",
        ev: ["aphasia_nonfluent_or_global"],
        why: "Severe aphasia: the listener carries the whole conversation. A score of 3 is for a patient with no usable speech and no understanding. He still closes his eyes when asked." },
      { id: "ni-10", syn: "dysarthria slurred speech", m: "10. Articulation: listen to the sounds, not to the words", abn: true,
        f: "Score 1. The one word he has is slurred, but you recognize it.",
        ev: ["dysarthria"],
        why: "Dysarthria is a problem of muscles, aphasia a problem of words; he has both. Dysarthria alone, with normal language, would fit a small deep stroke or the brainstem." },
      { id: "ni-11", syn: "neglect extinction inattention double simultaneous stimulation DSS both sides together", m: "11. Neglect: touch the right side, the left side, then both together",
        f: "Score 0. Turns to touch on either side and to both at once. Looks for Carmen when she speaks from his right.",
        ev: ["no_neglect"],
        why: "He sees nothing on the right but has not forgotten that the right exists. Dense neglect is mostly a sign of the other hemisphere." },
      { id: "ni-total", syn: "NIHSS full total complete whole stroke scale score sum", m: "Add it up, and say the time", abn: true, table: "nihss",
        f: "17 of 42, finished at 07:14, five minutes after you walked in.",
        ev: ["nihss_ge_10"],
        why: "Look at the pattern, not only the sum: language, gaze and visual field are all signs of the cortex, and together they mean that a lot of brain is out of order. A high score makes a blocked large artery likely, but the best cut-off, 7 points, found only 81% of them in 1,085 patients, so the score never replaces a picture of the arteries[@Heldner2016]." }
    ]
  },
  {
    group: "Language and attention, beyond the scale",
    items: [
      { id: "la-fluency", syn: "language fluency spontaneous speech production expressive aphasia", m: "Spontaneous speech: ask what happened this morning, then wait", abn: true,
        f: "“Ya… ya… ya.” Effort, long pauses, but the melody of someone answering a question. No sentences, no invented words. He shakes his head at himself and hits the mattress with the left hand.",
        ev: ["aphasia_nonfluent_or_global"],
        why: "Few words, with effort, and he hears that they are wrong: a nonfluent aphasia, from the front of the language area and the tissue under it. Fluent nonsense, spoken without concern, would point farther back." },
      { id: "la-comp", syn: "comprehension understanding receptive commands yes no", m: "Understanding: yes or no with the head, then one step, then two steps", abn: true,
        f: "Yes-or-no questions with nods: 4 of 6 right (nods at “Ernesto,” shakes his head at “Roberto”). One-step commands: the eyes yes, the hand no. Two-step commands: none.",
        ev: ["aphasia_nonfluent_or_global"],
        why: "Understanding is reduced, not absent. Ask one short thing at a time and give him ten seconds, and he will be a better patient than the first note suggests." },
      { id: "la-rep", syn: "repetition repeat language", m: "Repetition: “ball,” “tip-top,” “no ifs, ands or buts”", abn: true,
        f: "0 of 3.",
        ev: ["aphasia_nonfluent_or_global"],
        why: "Repetition runs through the tissue around the Sylvian fissure. If he could repeat well but not speak, the lesion would lie at the edge of that region instead of in it." },
      { id: "la-name", syn: "naming name objects language", m: "Naming: watch, pen, glasses, key, thumb, shoe", abn: true,
        f: "0 of 6. For the watch his LEFT hand taps the wrist of the right arm; for the glasses he looks at Carmen’s purse.",
        ev: ["aphasia_nonfluent_or_global"],
        why: "He knows what the things are and has lost their names. Someone who is confused or demented would misuse the object, not only its name." },
      { id: "la-spanish", syn: "Spanish second language bilingual", m: "Do it all again in Spanish", extra: true, abn: true,
        f: "The same. “Cierre los ojos”: he closes them. “Apriete mi mano”: nothing. “Reloj,” “casa”: “ya.”",
        ev: ["aphasia_nonfluent_or_global"],
        why: "The triage sheet says “English.” A man who is examined only in his second language can look more or less impaired than he is. The same loss in both languages is aphasia, not a language barrier." },
      { id: "la-read", syn: "reading writing read write alexia agraphia", m: "Reading and writing: a card that says CLOSE YOUR EYES, then a pen in the left hand", abn: true,
        f: "Looks at the card, looks at you, does nothing. With the pen he draws loops.",
        ev: ["aphasia_nonfluent_or_global"],
        why: "Reading and writing fail with speech, so the trouble is in language itself. Pure mutism spares writing: hand those patients a pen and they write." },
      { id: "la-auto", syn: "counting singing automatic speech", m: "Automatic speech: count together, sing a birthday song together", extra: true, abn: true,
        f: "“Uno, dos,” then “ya.” With the song he hums in tune, and two words come out clearly. Carmen has to look away.",
        why: "Counting, prayers and songs often survive when speech does not. It helps the family to see that he is there, and it is a first step for the speech therapist." },
      { id: "la-praxis", syn: "apraxia praxis", m: "Mouth on command: put out your tongue, blow out a match", extra: true, abn: true,
        f: "Cannot do either, by command or by copying. A minute later he licks his lips by himself.",
        why: "The muscles work, the plan is missing: apraxia of the mouth. It travels with nonfluent aphasia, and it explains why “does not follow commands” is such a poor sentence." },
      { id: "la-attn", syn: "attention concentration delirium", m: "Attention: does he stay with you?",
        f: "Holds eye contact on his left side through the whole examination. Does not drift off, does not pick at the sheets.",
        ev: ["attention_intact"],
        why: "Attention is steady, so this is a focal loss and not delirium. In delirium attention fails first and language wanders after it." }
    ]
  },
  {
    group: "Eyes",
    items: [
      { id: "cn-pup", syn: "pupils light reaction Horner anisocoria", m: "Pupils and lids, in light and in the dark",
        f: "3 mm, closing to 2 mm, equal and brisk. No difference in the dark. Lids level.",
        ev: ["no_horner_or_neck_tenderness"],
        why: "A small pupil and a low lid on the left (Horner) would point to a tear in the left carotid wall, because the nerve to the pupil climbs with the artery." },
      { id: "cn-ocr", syn: "dolls eyes oculocephalic reflex", m: "Turn his head quickly to the left while he looks at you", extra: true,
        f: "Both eyes swing fully to the RIGHT, past the point he reaches by himself.",
        ev: ["no_brainstem_signs"],
        why: "The reflex can move the eyes where the will cannot, so the brainstem is intact and the gaze problem sits above it, in the hemisphere. If the reflex failed too, look at the pons." },
      { id: "cn-vert", m: "Vertical gaze, nystagmus, one eye higher than the other",
        f: "Up and down full. No nystagmus. Eyes level on the cover test.",
        ev: ["no_brainstem_signs"],
        why: "Nothing here from the brainstem or cerebellum. Skew, nystagmus or a frozen vertical gaze would make you ask first about the artery at the back." },
      { id: "cn-field", syn: "visual fields quadrants", m: "Fields once more, corner by corner, with a moving toy or a light", abn: true,
        f: "Looks at the light in the upper left and lower left corners. Never looks at it in the upper RIGHT or lower RIGHT corner.",
        ev: ["hemianopia_right_homonymous"],
        why: "Both right quarters are gone, so the loss is complete. An upper quarter alone would mean the lower bundle of the visual pathway in the temporal lobe; a lower quarter alone, the parietal lobe." },
      { id: "cn-fund", syn: "fundoscopy ophthalmoscope papilledema optic disc", m: "Optic discs, without drops", extra: true,
        f: "Left disc seen well: sharp. Right disc seen briefly: sharp. No bright plaque in an arteriole, no hemorrhages. Narrow arterioles.",
        ev: ["no_papilledema"],
        why: "Swollen discs would mean days of raised pressure: a tumor, or a blocked vein. A bright plaque would be a crumb of cholesterol from the carotid artery. Fifteen seconds, and only if nobody is waiting for you." }
    ]
  },
  {
    group: "Face, mouth and throat",
    items: [
      { id: "cn-5", m: "Corneal reflex, and the jaw",
        f: "Both eyes blink to a wisp of cotton on either side; the right lid is slower. The jaw opens in the midline.",
        ev: ["no_brainstem_signs"],
        why: "Feeling reaches the brainstem from both eyes. The slow right lid is the weak face, not a dead nerve." },
      { id: "cn-8", m: "Hearing: whisper his name behind each ear",
        f: "Turns to both sides.",
        why: "Before you call a man aphasic, make sure that he hears. Deafness, a language barrier and a missing hearing aid have all been called stroke." },
      { id: "cn-9", syn: "gag palate cough swallow voice", m: "Voice, palate, cough, saliva", abn: true,
        f: "Voice a little wet. Palate rises in the midline. Coughs once on his own saliva.",
        ev: ["dysphagia_risk"],
        why: "He is likely to aspirate. Nothing goes in by mouth, not even an aspirin, until a formal swallow screen: hospitals that used one had less pneumonia, 2.4% against 5.4%[@Hinchey2005]." },
      { id: "cn-11", m: "Shrug the shoulders, turn the head", abn: true,
        f: "Shrug weak on the RIGHT. Turns the head both ways, more willingly to the left.",
        why: "The shrug belongs to the weak side. The head follows the eyes to the left." },
      { id: "cn-12", m: "Tongue",
        f: "Does not put it out when asked. When he licks his lips it reaches both corners. No wasting.",
        why: "It moves both ways when he does not think about it, so the tongue is not paralyzed; see the mouth commands above." }
    ]
  },
  {
    group: "Motor",
    items: [
      { id: "mo-tone", syn: "tone spasticity rigidity bulk", m: "Bulk and tone: move each limb slowly, then fast",
        f: "RIGHT arm and leg limp. Bulk equal, forearms 28 cm on both sides. Left tone normal. No stiffness, no contracture.",
        ev: ["no_old_deficit_signs"],
        why: "A fresh lesion is limp. Stiffness, wasting or a fixed joint on the weak side would mean an old stroke, and an old stroke can seem to come back with fever, low sodium or a sedative." },
      { id: "mo-power", syn: "strength motor power MRC", m: "Power (MRC), muscle by muscle: best movement by copying, by gravity or by pinch", abn: true, table: "power",
        f: "He cannot follow each request, so this is the best movement seen, not the best he could do.",
        ev: ["arm_weak_severe", "leg_weak_against_gravity"],
        why: "The hand is worse than the shoulder and the arm worse than the leg. A cord or nerve lesion would not take the face, and would not take words." },
      { id: "mo-pattern", m: "Compare: face with arm, arm with leg, hand with shoulder", abn: true,
        f: "RIGHT side: face and hand most, shoulder less, leg least. The left side is normal.",
        ev: ["face_arm_worse_than_leg"],
        why: "Face and hand have the largest areas on the outer surface of the brain; the leg lies on the inner surface. Equal weakness of face, arm and leg, with normal language, would fit a small deep stroke." },
      { id: "mo-spont", m: "Watch what the limbs do when nobody asks", extra: true, abn: true,
        f: "The left hand smooths the blanket, then lifts the right hand and puts it in his lap. Twice. The right hand never joins in.",
        ev: ["arm_weak_severe"],
        why: "In a patient who cannot follow commands, two minutes of watching are worth more than ten questions. He looks after the weak hand, so he knows that it is his." },
      { id: "mo-move", syn: "jerks twitching myoclonus seizure activity", m: "Any jerks? Watch the right face, hand and eyelids for a full minute",
        f: "None. No twitch at the corner of the mouth, no flutter of the lids, no jerks in the thumb.",
        ev: ["no_ongoing_twitching"],
        why: "Small rhythmic jerks on the weak side would mean a seizure that is still going on, and the eyes would then usually be pushed toward the jerking side." },
      { id: "mo-hoover", syn: "functional weakness Hoover", m: "Hoover sign: your hand under the right heel while he lifts the left leg", extra: true,
        f: "The right heel does not press down any harder than when he tries by himself.",
        ev: ["no_functional_signs"],
        why: "In functional weakness the “weak” hip pushes down by itself when the other leg lifts. It does not here, and a Babinski sign cannot be produced at will either." },
      { id: "mo-sit", syn: "gait stand walk balance sit", m: "Sit him on the edge of the bed, one person on each side", abn: true,
        f: "Leans to the RIGHT and needs a hand on that shoulder. Not stood up before the scan.",
        why: "Walking can wait. Lying flat for the scanner is safer now, and a fall would add a second problem." }
    ]
  },
  {
    group: "Sensation",
    items: [
      { id: "se-pinch", syn: "sensation sensory pain", m: "Pinch and cold metal: cheek, trunk, forearm, shin, on both sides", abn: true,
        f: "On the RIGHT the frown comes late and the limb draws back slowly. On the left it is quick. No level on the trunk.",
        ev: ["sensory_loss_pinch"],
        why: "Face, arm and leg on one side: the lesion is above the brainstem. A level on the trunk, or face and body on opposite sides, would move it down." },
      { id: "se-jps", syn: "proprioception vibration joint position", m: "Vibration and joint position",
        f: "Not testable: he cannot report. Written as “not testable,” not as “normal.”",
        why: "An honest gap is better than a false normal. Nine years of diabetes may have blunted both feet; test it when he can answer." },
      { id: "se-stereo", m: "Put a key in the good hand without showing it, and watch what he does with it", extra: true,
        f: "The left hand feels it, then turns it in the air as if opening a door. The right hand cannot hold it.",
        ev: ["attention_intact"],
        why: "He recognizes the object and shows its use, so thinking is better than speaking. Aphasia is not loss of intelligence; tell the family that." }
    ]
  },
  {
    group: "Reflexes",
    items: [
      { id: "rf-grid", syn: "deep tendon reflexes knee ankle jerk", m: "Tendon reflexes, both sides", abn: true, table: "reflex",
        f: "Lower on the RIGHT. Ankles low on both sides, which fits nine years of diabetes.",
        why: "In the first hours the weak side is limp and its reflexes are low or normal. They become brisk over days to weeks. Low reflexes today do not argue against the brain." },
      { id: "rf-plantar", syn: "Babinski plantar toe", m: "Plantar response: a blunt point along the outer sole, heel to toes", abn: true,
        f: "RIGHT: the big toe goes up and the others spread. Left: down.",
        ev: ["babinski_up"],
        why: "Often the first reflex to change, on the day itself. It needs no cooperation, and nobody can produce it at will." },
      { id: "rf-clonus", syn: "clonus Hoffmann", m: "Ankle clonus, finger flick (Hoffmann)",
        f: "Neither, on either side.",
        ev: ["no_old_deficit_signs"],
        why: "Clonus on the weak side this early would suggest that part of the weakness is old." }
    ]
  },
  {
    group: "Neck, heart and vessels",
    items: [
      { id: "ne-stiff", syn: "neck stiffness meningismus Kernig Brudzinski", m: "Neck: bend the chin to the chest",
        f: "Soft, chin to chest without a grimace.",
        ev: ["no_meningismus"],
        why: "A stiff neck would mean blood or infection around the brain." },
      { id: "ne-carotid", syn: "carotid bruit neck arteries", m: "Carotid arteries: listen below the jaw, then feel gently, one side at a time",
        f: "No bruit on either side. Pulses equal. No tenderness along the left carotid.",
        ev: ["no_cervical_bruit", "no_horner_or_neck_tenderness"],
        why: "A bruit would raise the chance of a narrowed carotid, but its absence settles nothing: many tight arteries are silent. The picture decides." },
      { id: "ne-temporal", m: "Temporal arteries and scalp", extra: true,
        f: "Soft, pulsating, not tender on either side.",
        why: "Giant cell arteritis is a rare cause of stroke after 50. A tender, cordlike artery would change the treatment today." },
      { id: "ca-pulse", syn: "pulse rhythm irregular radial", m: "Pulse at the wrist, for a full minute by the clock", extra: true, abn: true,
        f: "84. Regular, with 5 early beats, each followed by a pause. Not irregular all the time.",
        ev: ["pulse_not_irregular_now", "early_beats_on_pulse"],
        why: "Ten seconds would have said “regular.” Early beats prove nothing today, but many of them over a day go with a higher chance that the rhythm breaks down at other times[@Gladstone2015]. Write the number down." },
      { id: "ca-heart", syn: "listen to the heart auscultation murmur heart sounds cardiac", m: "Heart sounds",
        f: "Two clean sounds, no murmur, no rub, no extra sound.",
        ev: ["no_murmur_or_stigmata"],
        why: "A new murmur with fever would mean endocarditis, and then a clot-dissolving drug would be dangerous." },
      { id: "ca-hands", syn: "splinter hemorrhages endocarditis nails", m: "Nails, palms, inside of the lids",
        f: "No splinter hemorrhages, no tender nodules, no spots.",
        ev: ["no_murmur_or_stigmata"],
        why: "Looking at ten fingernails takes five seconds and is the cheapest test for an infected valve." },
      { id: "ca-pulses", syn: "peripheral pulses femoral radial", m: "Pulses at both wrists and both groins",
        f: "Full and equal at all four. No delay between wrist and groin.",
        ev: ["no_arm_bp_difference"],
        why: "A missing pulse would mean a torn aorta or a clot somewhere else. The groins also matter for whoever may need an artery to work through." },
      { id: "ca-legs", syn: "calf swelling DVT edema", m: "Calves and ankles",
        f: "No swelling, no tenderness. Both calves 37 cm.",
        ev: ["no_dvt_signs"],
        why: "A clot in a leg vein can reach the brain through a hole in the heart. Nothing here suggests it." },
      { id: "ca-monitor", syn: "cardiac monitor telemetry rhythm", m: "Read the monitor yourself for one minute", extra: true, abn: true,
        f: "Sinus rhythm at 80 to 84. A narrow early beat about every twelve seconds. P waves in front of the regular beats.",
        ev: ["early_beats_on_pulse"],
        why: "Two witnesses for the same thing: the wrist and the screen. “Sinus on the monitor” is true and leaves out the interesting part." },
      { id: "ca-lungs", syn: "lungs auscultation breath sounds chest", m: "Lungs",
        f: "Clear in front and at both bases. No crackles.",
        why: "No heart failure and no aspiration yet. He can lie flat." },
      { id: "ca-abd", syn: "abdomen belly bladder", m: "Abdomen and bladder",
        f: "Soft. No pulsating mass, no tenderness. Bladder not felt.",
        why: "No reason for a urinary catheter. A catheter placed “just in case” brings infection and holds up the scan." }
    ]
  },
  {
    group: "Quick checks before the scanner",
    items: [
      { id: "sc-lams", syn: "LAMS motor scale", m: "Check the ambulance score (Los Angeles Motor Scale): face, arm, grip", abn: true,
        f: "5 of 5: RIGHT face droops 1, right arm falls at once 2, no right grip 2.",
        ev: ["lams_ge_4"],
        why: "Made for the ambulance, to choose the hospital. No such scale is accurate enough to replace a picture of the arteries[@Nawabi2026]." },
      { id: "sc-van", syn: "VAN large vessel occlusion screen", m: "VAN screen: is an arm weak? Then vision, aphasia, neglect", extra: true, abn: true,
        f: "Positive: weak RIGHT arm, plus the right half of the field lost, plus aphasia.",
        ev: ["cortical_signs_present"],
        why: "One question decides it: is the cortex involved? In the small first study it found all 14 patients with a blocked large artery, with a specificity of 90%[@Teleb2017]. Small numbers, useful habit." },
      { id: "sc-gcs", syn: "GCS Glasgow coma scale", m: "Coma scale, by its parts",
        f: "13: eyes 4, words 3, movement 6.",
        ev: ["alert_no_quadriparesis"],
        why: "The two missing points are language. Read the parts: a 13 from sleepiness would be a different patient." },
      { id: "sc-lines", syn: "IV access", m: "Lines: which arm, which size?", extra: true,
        f: "18-gauge at the left elbow, 20-gauge in the left forearm. None in the weak arm.",
        why: "Contrast for the arteries goes in fast and needs a large vein near the elbow. A leak in the right arm would not be noticed: he feels it late and cannot say so." },
      { id: "sc-again", m: "Repeat arm, leg and words at 07:16, before the bed moves", extra: true, abn: true,
        f: "No change: RIGHT arm 3, right leg 2, “ya.”",
        ev: ["no_stuttering_course"],
        why: "Two examinations make a course. A deficit that melts on the way changes the plan; one that swings suggests a seizure, or detour vessels that are giving up." }
    ]
  }
],

tables: {
  nihss: {
    cols: ["Item", "What he did", "Score"],
    rows: [
      ["1a Awake", "Alert", "0"], ["1b Questions", "“Ya” to both", "2"], ["1c Commands", "Eyes yes, hand no", "1"], ["2 Gaze", "To the left, can be overcome", "1"], ["3 Visual field", "Right half lost", "2"], ["4 Face", "Right lower face, near total", "2"],
      ["5a Left arm", "Holds 10 s", "0"], ["5b Right arm", "Falls at once", "3"], ["6a Left leg", "Holds 5 s", "0"], ["6b Right leg", "On the bed before 5 s", "2"], ["7 Ataxia", "None on the left, right too weak", "0"], ["8 Sensation", "Less on the right", "1"],
      ["9 Language", "Severe aphasia", "2"], ["10 Articulation", "Slurred, understandable", "1"], ["11 Neglect", "None", "0"], ["<b>Total</b>", "", "<b>17</b>"]
    ]
  },
  power: {
    cols: ["", "Right", "Left"],
    rows: [["Shoulder abduction", "2", "5"], ["Elbow flexion", "2", "5"], ["Elbow extension", "2", "5"], ["Wrist extension", "1", "5"], ["Finger extension", "0", "5"], ["Grip", "1", "5"], ["Finger spread", "0", "5"], ["Hip flexion", "3−", "5"], ["Knee extension", "3", "5"], ["Knee flexion", "3−", "5"], ["Ankle up", "2", "5"], ["Ankle down", "3", "5"], ["Big toe up", "1", "5"]]
  },
  reflex: {
    cols: ["", "Right", "Left"],
    rows: [["Biceps", "1+", "2+"], ["Brachioradialis", "1+", "2+"], ["Triceps", "1+", "2+"], ["Knee", "1+", "2+"], ["Ankle", "0", "1+"], ["Plantar", "Up", "Down"]]
  }
},

dispo: {
  tab: "Decision", step: "Make the treatment decision", phase: 2,
  q: "It is 07:40, 8 hours 40 minutes after he was last known well. The stroke scale is still 17. BP 168/90, glucose 148, no blood thinner. You have looked at the CT, the arteries and the perfusion maps. The angiography team can start in 30 minutes. The ED asks again: stroke unit and MRI? What do you do?",
  options: [
    { id: "admit", label: "Stroke unit, MRI this morning", detail: "What the page asked for: aspirin after a swallow test, blood pressure left alone, MRI as the next step.", inpatient: true,
      then: "The stroke unit has a bed at 08:30. The MRI of 10:30 shows the blocked artery, the catheter team is called at 10:55, and the artery opens at noon, 3 hours and 20 minutes later than it could have. At his own pace (4 mL in 70 minutes) that costs about 11 mL more brain, at the average pace of 5.4 mL an hour[@Pensato2025] about 18: as much again as he lost. If nobody asks for the artery at all, he stays among the people of whom 17 in 100 live independently, instead of 45[@Albers2018]." },
    { id: "lytic", label: "Tenecteplase alone", detail: "0.25 mg/kg, 20.5 mg as one injection, then the neuro ICU.", inpatient: true,
      then: "M. Tran injects 20.5 mg at 07:46. In people treated early, the drug alone had opened about one large artery in five by the time of the angiogram[@Campbell2018], so his most likely stays closed. At 09:00 he still says only “ya”. The catheter team is called now, and the artery opens at 10:00: 80 minutes and 5 to 7 mL of brain later, with the drug in his blood during the puncture. In a hospital without a catheter team this is the right order." },
    { id: "evt", label: "Thrombectomy now, without a lytic", detail: "Puncture within 30 minutes, light sedation, then the neuro ICU.", inpatient: true },
    { id: "both", label: "Tenecteplase now, then thrombectomy", detail: "Inject 20.5 mg and keep moving toward the angiography suite.", inpatient: true,
      then: "M. Tran injects 20.5 mg while the bed rolls. The puncture is still at 08:12 and the artery opens at 08:41, not one minute earlier. What he takes on is a drug that keeps the groin bleeding, a tongue to watch, and a bill of about $4,600. After 4.5 hours two trials could not show a benefit of the drug before the catheter; a small one is not excluded (common odds ratio 1.13, 95% CI 0.82 to 1.57)[@Albers2024 @Xiong2026]." },
    { id: "mri", label: "MRI first, then decide", detail: "20 to 40 minutes more, once someone has settled the question of the metal splinter in his eye.", inpatient: true,
      then: "Somebody settles the question of the splinter on the CT, he changes tables, and he has to lie still for the sequences. The MRI shows what the CT had shown. The artery opens at about 09:30, 50 minutes later: 3 to 4 mL of brain for a picture that changed nothing." }
  ],
  actual: "evt",
  reveal: `<p><b>Whatever you chose, the case goes on with what the team did:</b> thrombectomy without a lytic. Puncture at 08:12, artery open at 08:41 after one pass (eTICI 2c, about 95% of the territory).</p>
<ul>
<li><b>Why treat almost nine hours later:</b> he fits both late-window trials. DAWN asked for age under 80, NIHSS 10 or more and a core under 31 mL; his core is 14 mL. DEFUSE 3 asked for a core under 70 mL, a ratio of 1.8 or more and a mismatch of 15 mL or more; his are 8.4 and 104 mL[@Moshayedi2020]. Independent at 90 days (mRS 0 to 2): 49% against 13% in DAWN[@Nogueira2018] and 45% against 17% in DEFUSE 3[@Albers2018]. Of 100 such patients treated, about 52 end up less disabled, 32 of them independent, and 3 end up worse[@Moshayedi2020].</li>
<li><b>Why not the stroke unit:</b> it is a good place to be after the artery is open. The clock in the page (“out of the window”) belongs to the drug, not to the artery.</li>
<li><b>Why not MRI first:</b> 20 to 40 minutes to confirm what CT, CT angiography and perfusion already showed. He cannot answer the safety form, and there was metal in his eye in 1994.</li>
<li><b>Why not tenecteplase alone:</b> before 4.5 hours it had reopened a large artery by the time of the first angiogram in 22% of patients[@Campbell2018]. Beyond 4.5 hours it helped people with a blocked large artery who mostly could not get thrombectomy: 33.0% against 24.2% with little or no disability at 90 days (mRS 0 or 1, TRACE-III)[@Xiong2024]. If your hospital has no angiography suite, this is the row to remember.</li>
<li><b>Why not both:</b> between 4.5 and 24 hours a lytic in front of thrombectomy did not improve the outcome: TIMELESS, common odds ratio 1.13 (95% CI 0.82 to 1.57)[@Albers2024]; TNK-PLUS, 44.2% against 43.2% independent[@Xiong2026]. The 2026 guideline keeps late lysis for patients with a blocked large artery who cannot have thrombectomy[@Gonzalez2026]. He would have qualified by time (5 h 05 min after the midpoint of sleep), and with lisinopril and an injured insula he also carried a higher risk of tongue swelling[@Hill2003]. Under 4.5 hours it is the other way round: the drug first, and the catheter without waiting for it. The guideline of 2026 advises against leaving the drug out[@Prabhakaran2026], and in BRIDGE-TNK more people were independent with tenecteplase first (52.9% against 44.1%)[@Qiu2025].</li>
<li><b>What Carmen was told about the risk:</b> bleeding that makes things worse, 5.3% with thrombectomy against 3.3% without, and no difference in deaths (16.5% against 19.3%) in the pooled late-window trials[@Jovin2022].</li>
</ul>`
},

dx: {
  title: "Acute ischemic stroke of the left hemisphere: clot in the first segment (M1) of the left middle cerebral artery, from the heart (newly found paroxysmal atrial fibrillation). Onset during sleep; artery reopened 9 h 41 min after he was last known well.",
  bullets: [
    "<b>Where:</b> left hemisphere, cortex and deep tissue together: nonfluent aphasia, eyes to the left, right half of the field lost, right face and hand weaker than the leg. One artery supplies all of it.",
    "<b>Which vessel:</b> left M1, cut off 12 mm past the end of the carotid artery on CT angiography at 07:27, with good collaterals. The plain CT six minutes earlier already said so: a dense artery, a sign with 95% specificity and only 52% sensitivity[@Mair2015], a lost insular ribbon and a faint lentiform nucleus (ASPECTS 8).",
    "<b>What was left to save:</b> core 14 mL, delayed tissue 118 mL, mismatch 104 mL, ratio 8.4. The clock said 8 h 40 min; the tissue said yes.",
    "<b>When it began:</b> nobody knows. Last known well stays 23:00, although he walked to the bathroom at four, because nobody saw him or heard him speak. About 23% of ischemic strokes are found on waking (95% CI 21 to 25%)[@Zhao2026].",
    "<b>Why it happened:</b> atrial fibrillation for 3 h 10 min on the first night, a moderately enlarged left atrium, 1,860 early beats in 24 hours. A machine in a pharmacy had printed “irregular heartbeat” twice this year. The neck arteries carry mild plaque without narrowing, and no stenosis was left under the clot.",
    "<b>What was lost:</b> 18 mL on MRI the next morning (left insula, lentiform nucleus, corona radiata), without blood.",
    "<b>What keeps the next one away:</b> apixaban 5 mg twice daily from Day 2; aspirin and ibuprofen stopped; LDL from 118 to 58 mg/dL on atorvastatin 80 mg; blood pressure below 130/80; CPAP for 21 breathing stops an hour.",
    "<b>Day 90:</b> stroke scale 1, modified Rankin scale 1. He walks the dog two miles, reads slowly, loses words when he is tired, and finished the radio for Alma."
  ],
  source: "Composite teaching case. Ernesto Vidal does not exist; name, record number and portrait are fictional. The scans come from public, de-identified research data and were adapted for teaching (see the credits). Trial results are cited where they appear."
}

});
