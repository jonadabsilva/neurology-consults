/* The chart of the case "Legs like rubber", part 1: patient, phases, vital signs, flowsheets, history, examination, decision, diagnosis.
   Composite teaching case. Every value agrees with dossiers/gbs.facts.md; change it there first. */
CASEPACK({ id: "gbs", rev: 5,

spoilers: ["Guillain", "Barré", "Barre", "GBS", "AIDP", "AMAN", "polyradiculoneuropathy", "polyradiculopathy", "demyelinating polyneuropathy", "EGRIS", "mEGOS", "Campylobacter", "anti-GM1", "GM1", "ganglioside", "Miller Fisher"],

row: {
  bed: "ED 15", title: "Legs like rubber",
  cc: "41M, four days of low back pain, says his legs feel weak. Lumbar MRI normal, CK normal. Very anxious, hyperventilating, heart rate 118. Neuro exam grossly nonfocal. OK to go home with an outpatient EMG?",
  from: "Emergency Medicine", urgency: "Urgent", paged: "13:10", setting: "ED", minutes: 50,
  topic: "Guillain-Barré syndrome with failing breathing muscles",
  lesson: "Weak legs with missing reflexes is a nerve root problem until proven otherwise. A normal lumbar MRI, a normal early spinal fluid and a normal oxygen saturation do not make it safe: measure the breathing.",
  objectives: [
    "Tell cord, root, junction and muscle weakness apart at the bedside",
    "Predict who will need a ventilator, and act before the crash",
    "Choose the treatment that works and leave out what does not"
  ],
  level: "Core"
},

patient: {
  name: "Kenji Watanabe", initials: "K. W.", age: "41 y", sex: "M", pronoun: "he", race: "Japanese American", hand: "right", weight: "72 kg", kg: 72, height: "175 cm",
  bmi: "23.5", allergies: "None known", code: "Full", pcp: "None (walk-in clinic)", job: "Line cook", mrn: "TC-0006", dob: "",
  portrait: "img/portrait.svg", portraitCredit: "Illustration made for this presentation; not a photo of a real person.", cc: "Weak legs, back pain",
  look: { tone: 0.66, iris: "brown", hair: "black", age: 41 }
},

phases: [
  { label: "The page", sub: "History and examination", location: "Adult ED · Bed 15", encounter: "ED visit", attending: "Emergency Medicine", when: "Day 0 · 13:10" },
  {
    label: "Localize and measure", sub: "Day 0, afternoon", location: "Adult ED · Bed 15", encounter: "ED visit", attending: "Emergency Medicine",
    when: "Day 0 · 14:45", open: { tab: "notes", note: "n-neuro" }
  },
  {
    label: "The first week", sub: "Day 0, evening, to Day 7", location: "Neuro ICU · Bed 6", encounter: "Inpatient admission", attending: "Neurocritical care", when: "Day 0 · 17:40",
    open: { tab: "history" }
  },
  {
    label: "Late results, recovery", sub: "Day 8 to one year", location: "Neuro ICU, rehabilitation, clinic", encounter: "Inpatient, then clinic", attending: "Neurology",
    when: "Day 10 · 10:00", open: { tab: "history" }
  }
],

consult: {
  time: "Day 0 · 13:10", from: "Emergency Medicine attending", urgency: "Urgent (seen within 1 h)",
  reason: "41M, four days of low back pain, says his legs feel weak. Lumbar MRI normal, CK normal. Very anxious, hyperventilating, heart rate 118. Neuro exam grossly nonfocal.",
  question: "OK to go home with an outpatient EMG?"
},

triage: {
  time: "Day 0 · 10:20", arrival: "Ambulance, carried down three floors in a stair chair, wife with him",
  cc: "“My legs are like rubber.”", esi: "ESI 3",
  note: "41M. Low back pain 6/10 and tingling feet since Monday, leg weakness since Wednesday. Urgent care on Wednesday: naproxen and a muscle relaxant. No injury. No loss of bladder or bowel control. Looks anxious, breathing fast, sweating. GCS 15. Moves all four limbs on request. Two people needed to slide him onto the stretcher."
},

/* after: the step of the path (and of "Time passes" in free play) from which a row is known */
vitals: [
  { t: "Day 0 10:20 (triage)", T: "36.9 °C", HR: "112", BP: "158/94", RR: "22", SpO2: "98% RA", pain: "6/10" },
  { t: "Day 0 12:55", T: "37.0 °C", HR: "118", BP: "162/96", RR: "24", SpO2: "98% RA", pain: "5/10", more: [["Remark", "After 1 L of fluid"]] },
  { t: "Day 0 13:45", T: "36.9 °C", HR: "118", BP: "164/98", RR: "24", SpO2: "98% RA", pain: "5/10", phase: 2, more: [["Remark", "Lying for 5 min"]] },
  { t: "Day 0 13:50", HR: "126", BP: "118/70", RR: "26", SpO2: "98% RA", phase: 2, more: [["Remark", "Sitting, vision gray"]] },
  { t: "Day 0 14:30", T: "36.9 °C", HR: "118", BP: "162/96", RR: "24", SpO2: "98% RA", pain: "5/10", phase: 2, more: [["Remark", "Propped up again"]] },
  { t: "Day 0 16:45", T: "36.9 °C", HR: "118", BP: "160/94", RR: "24", SpO2: "98% RA", pain: "5/10", phase: 2, after: "p-dispo", more: [["Remark", "Still in bed 15"]] },
  { t: "Day 0 17:30", T: "36.9 °C", HR: "118", BP: "160/92", RR: "24", SpO2: "98% RA", pain: "5/10", phase: 3, more: [["Remark", "Neuro ICU, on arrival"]] },
  { t: "Day 0 20:00", T: "37.0 °C", HR: "116", BP: "158/92", RR: "24", SpO2: "98% RA", pain: "5/10", phase: 3, after: "p-board" },
  { t: "Day 1 06:00", T: "37.1 °C", HR: "122", BP: "148/90", RR: "28", SpO2: "98% RA", pain: "5/10", phase: 3, after: "p-q5", more: [["Remark", "Has not slept"]] },
  { t: "Day 1 09:00", T: "37.1 °C", HR: "126", BP: "156/94", RR: "30", SpO2: "98% RA", pain: "4/10", phase: 3, after: "p-q5", more: [["Remark", "Saliva pools"]] },
  { t: "Day 1 11:00", T: "37.1 °C", HR: "128", BP: "166/100", RR: "32", SpO2: "97% RA", pain: "4/10", phase: 3, after: "p-tube", more: [["Remark", "24 min before the tube"]] },
  { t: "Day 1 12:00", T: "36.9 °C", HR: "98", BP: "122/70", RR: "14 set", SpO2: "99%, O₂ 40%", phase: 3, after: "p-tube", more: [["Remark", "On the ventilator, asleep"]] },
  { t: "Day 1 14:00", T: "36.8 °C", HR: "104", BP: "126/74", RR: "14 set", SpO2: "99%, O₂ 30%", pain: "2/10", phase: 3, after: "p-storm" },
  { t: "Day 2 14:20", T: "37.2 °C", HR: "136, then 0 for 6 s", BP: "190/110, then 84/50", RR: "16", SpO2: "98%, O₂ 30%", phase: 3, after: "p-storm", more: [["Remark", "Tracheal suction"]] },
  { t: "Day 2 16:00", T: "37.2 °C", HR: "108", BP: "138/80", RR: "16", SpO2: "98%, O₂ 30%", pain: "5/10", phase: 3, after: "p-storm" },
  { t: "Day 3 09:00", T: "37.1 °C", HR: "112", BP: "148/84", RR: "16", SpO2: "98%, O₂ 30%", pain: "6/10", phase: 3, after: "p-wire" },
  { t: "Day 5 08:00", T: "37.3 °C", HR: "112", BP: "138/82", RR: "16", SpO2: "98%, O₂ 30%", pain: "6/10", phase: 3, after: "p-days", more: [["Remark", "Calves and heels burn"]] },
  { t: "Day 8 08:00", T: "38.6 °C", HR: "126", BP: "118/68", RR: "22", SpO2: "95%, O₂ 40%", pain: "5/10", phase: 4, more: [["Remark", "Thick secretions"]] },
  { t: "Day 10 08:00", T: "37.6 °C", HR: "104", BP: "134/80", RR: "16", SpO2: "97%, O₂ 35%", pain: "5/10", phase: 4 },
  { t: "Day 26 08:00", T: "36.9 °C", HR: "92", BP: "126/76", RR: "18", SpO2: "98%, O₂ 28%", pain: "3/10", phase: 4, after: "p-vent", more: [["Remark", "Off by day, on at night"]] },
  { t: "Day 40 09:00", T: "36.7 °C", HR: "88", BP: "122/74", RR: "16", SpO2: "98% RA", pain: "3/10", phase: 4, after: "p-vent", more: [["Remark", "Sitting 116/72"]] },
  { t: "Day 120 10:00", T: "36.6 °C", HR: "78", BP: "124/76", RR: "14", SpO2: "99% RA", pain: "2/10", phase: 4, after: "p-year", more: [["Remark", "Standing 120/78"]] },
  { t: "Month 12", T: "36.6 °C", HR: "66", BP: "122/74", RR: "14", SpO2: "99% RA", pain: "1/10", phase: 4, after: "p-clinic", more: [["Remark", "One year"]] }
],

dxCodes: [
  { n: "Low back pain", code: "M54.50" },
  { n: "Weakness", code: "R53.1", until: 3 },
  { n: "Weakness of all four limbs, acute", code: "M62.81", phase: 3 },
  { n: "Tingling of the skin", code: "R20.2", after: "hx-first" },
  { n: "Fast heart rate", code: "R00.0" },
  { n: "Anxiety, entered by the emergency department", code: "F41.9", until: 3 },
  { n: "Abnormal reflexes", code: "R29.2", after: "rf-grid" },
  { n: "Facial weakness, both sides", code: "R29.810", after: "cn7-lids" },
  { n: "Trouble swallowing", code: "R13.10", after: "cn9-swallow" },
  { n: "Orthostatic hypotension", code: "I95.1", after: "ge-vit" },
  { n: "Retention of urine", code: "R33.9", phase: 3, after: "p-q5", until: "p-vent" },
  { n: "Acute respiratory failure", code: "J96.00", phase: 3, after: "p-tube", until: "p-vent" },
  { n: "Ventilator-associated pneumonia", code: "J95.851", phase: 4, until: "p-vent" },
  { n: "Campylobacter enteritis, resolved", code: "A04.5", phase: 4, after: "p-results" },
  { n: "Guillain-Barré syndrome", code: "G61.0", phase: 4, after: "p-dx" }
],

tabs: { timeline: 2, dispo: 2 },
footer: "Consult · Emergency department",

/* grow: { 3: "p-q5" } = row 3 and those below it are written at that step. Every version of a sheet is an entry of its own with after and until; the curve comes with the last one */
flowsheets: (L => [].concat(...L.map(f => {
  if (!f.grow) return f; const K = Object.keys(f.grow).map(Number).sort((a, b) => a - b), base = Object.assign({}, f); delete base.grow;
  return [null].concat(K).map((k, i) => { const n = K[i], v = Object.assign({}, base, { id: n == null ? f.id : `${f.id}-${i + 1}`, rows: n == null ? f.rows : f.rows.slice(0, n) }); if (k != null) v.after = f.grow[k]; if (n != null){ v.until = f.grow[n]; delete v.chart; } return v; });
})))([
  {
    id: "fs-resp1", phase: 2, until: 3, grow: { 1: "p-dispo" }, title: "Breathing, afternoon",
    cols: ["Time", "Vital capacity", "mL/kg", "Percent of predicted", "MIP, cm H₂O", "MEP, cm H₂O", "Breath count", "Neck flexion", "pCO₂, mm Hg", "SpO₂"],
    rows: [
      ["Day 0 14:00", "2.5 L", "35", "50%", "48", "62", "19", "4", "33", "98%"],
      ["Day 0 16:45", "2.3 L", "32", "46%", "44", "56", "18", "4", "", "98%"]
    ],
    note: "Sitting, best of three, lips held closed by the therapist because the face is weak. MIP is the size of the NIF: 48 here is −48 on the old bedside sheet. Predicted vital capacity for his age and height is taken as 5 L."
  },
  {
    id: "fs-resp2", phase: 3, grow: { 2: "p-board", 3: "p-q5", 7: "p-tube" }, title: "Breathing, from the first number to the tube",
    cols: ["Time", "Vital capacity", "mL/kg", "Fall from 14:00", "MIP, cm H₂O", "MEP, cm H₂O", "Breath count", "Neck", "pCO₂, mm Hg", "SpO₂", "Who was called"],
    rows: [
      ["Day 0 14:00", "2.5 L", "35", "", "48", "62", "19 *", "4", "33", "98%", "Neurology, at the bedside"],
      ["Day 0 16:45", "2.3 L", "32", "8%", "44", "56", "18 *", "4", "", "98%", ""],
      ["Day 0 20:00", "2.1 L", "29", "16%", "40", "52", "17 *", "4", "36", "98%", "Intensivist. Airway cart in the room"],
      ["Day 1 00:00", "1.9 L", "26", "24%", "38", "47", "16 *", "4", "", "98%", ""],
      ["Day 1 04:00", "1.7 L", "24", "32% *", "36", "43", "15 *", "4−", "", "98%", "Intensivist, called at home"],
      ["Day 1 06:00", "1.5 L", "21", "40% *", "34", "41", "14 *", "3", "40", "98%", "Intensivist here, anesthesia told"],
      ["Day 1 09:00", "1.3 L", "18 *", "48% *", "31", "37 *", "11 *", "3", "", "98%", "Rounds, at the bedside"],
      ["Day 1 11:00", "1.1 L", "15 *", "56% *", "28 *", "33 *", "9 *", "3", "44", "97%", "Airway team in the room"]
    ],
    chart: {
      kind: "line", x: [0, 2.75, 6, 10, 14, 16, 19, 21], xlab: "Hours after the first measurement (Day 0, 14:00)", yMin: 0, yMax: 52,
      series: [
        { name: "MIP, cm H₂O", y: [48, 44, 40, 38, 36, 34, 31, 28], color: "grey" },
        { name: "Vital capacity, mL/kg", y: [35, 32, 29, 26, 24, 21, 18, 15], color: "navy" },
        { name: "Breath count", y: [19, 18, 17, 16, 15, 14, 11, 9], color: "sky" }
      ],
      bands: [{ from: 0, to: 20, label: "Vital capacity below 20 mL/kg" }]
    },
    note: "* past the line for that measure: breath count 19 or fewer (under 15 is urgent), a fall of 30%, vital capacity below 20 mL/kg, MIP weaker than 30, MEP below 40."
  },
  {
    id: "fs-neuro2", phase: 3, grow: { 1: "p-board", 2: "p-q5", 3: "p-tube", 4: "p-wire", 5: "p-days", 6: "p-q6" }, title: "Strength, Day 0 to Day 7",
    cols: ["Time", "Shoulder", "Elbow", "Wrist", "Hip", "Knee", "Ankle", "Sum of 60", "Neck", "Face", "Level on the trunk"],
    rows: [
      ["Day 0 13:40", "4", "4", "4", "3", "3", "2", "40", "4", "4", "None"],
      ["Day 0 20:00", "4", "4", "4", "2", "2", "2", "36", "4", "4", "None"],
      ["Day 1 06:00", "3", "4", "3", "2", "2", "1", "30", "3", "3", "None"],
      ["Day 1 11:00", "3", "3", "3", "1", "1", "1", "24", "3", "3", "None"],
      ["Day 3 09:00", "2", "2", "2", "1", "1", "0", "16", "2", "3", "None"],
      ["Day 5 08:00", "2", "2", "1", "1", "0", "0", "12", "2", "3", "None"],
      ["Day 7 08:00", "2", "2", "1", "1", "0", "0", "12", "2", "3", "None"]
    ],
    note: "Six movements, each 0 to 5, right and left added together. Both sides were equal at every check, so one number stands for both. Plus and minus signs are dropped for the sum. Pupils 4 to 2 mm and full eye movements every time: that is how he answers, eyes up for yes, down for no."
  },
  {
    id: "fs-line", phase: 3, after: "p-q5", grow: { 2: "p-tube", 3: "p-storm", 5: "p-mri", 6: "p-days", 7: "p-q6" }, title: "Arterial line: every swing and what set it off",
    cols: ["Time", "Pressure", "Pulse", "What was happening", "What was done"],
    rows: [
      ["Day 0 19:20", "172/102", "124", "Turned while the line went in", "Nothing. 158/92 after 5 min"],
      ["Day 0 22:15", "186/104", "128", "Bladder holding 380 mL", "Catheter. 138/82 after 10 min"],
      ["Day 1 11:26", "166/100, then 92/54", "128, then 96", "Drugs for the tube", "Phenylephrine 100 µg IV, once"],
      ["Day 2 03:10", "188/108 for 20 min", "132", "Calf pain, then no trigger found", "Fentanyl 25 µg, then clevidipine<br>1 to 2 mg/h for 35 min. 148/84"],
      ["Day 2 14:20", "190/110, then 84/50", "136, pause 6.0 s, 62", "Tracheal suction, second pass", "Suction stopped, 100% oxygen,<br>legs up, Ringer’s 250 mL.<br>120/70 after 3 min"],
      ["Day 3 16:05", "168/98", "118", "Lying flat in the scanner", "Nothing"],
      ["Day 4 10:15", "128/76, then 88/52", "104", "Turned to his left side,<br>belly distended", "Turned back slowly,<br>Ringer’s 250 mL"],
      ["Day 6 11:00", "140/84, then 96/58", "110", "On the edge of the bed for the<br>first time, held by two people", "Laid back after 2 min. Again in<br>the afternoon: 118/70"]
    ],
    note: "Rule on the unit: look for the trigger first (bladder, pain, suction, position, secretions). Treat only above 180 or below 90 systolic for more than 10 min, with drugs that are gone in minutes."
  },
  {
    id: "fs-io", phase: 3, after: "p-q5", grow: { 1: "p-storm", 2: "p-wire", 3: "p-days", 5: "p-q6" }, title: "Intake and output, bladder and bowel",
    cols: ["Day", "In, mL", "Urine, mL", "Balance, mL", "Bladder", "Bowel", "Weight, kg"],
    rows: [
      ["0", "2,100", "930", "+1,170", "17:50: 150 mL with effort.<br>22:15: 380 mL and no urge, catheter", "None since Wednesday", "72.0"],
      ["1", "2,470", "1,950", "+520", "Catheter", "None", "72.9"],
      ["2", "2,290", "2,240", "+50", "Catheter", "None", "73.1"],
      ["3", "2,280", "2,310", "−30", "Catheter", "None", "72.8"],
      ["4", "2,160", "1,980", "+180", "Catheter", "Distended, few sounds. Film: mild ileus.<br>Feeds held 12 h. Suppository at 17:00,<br>small formed stool at 18:30", "72.6"],
      ["5", "2,350", "2,150", "+200", "Catheter", "None", "72.4"],
      ["6", "2,400", "2,280", "+120", "Catheter", "Soft stool", "71.9"],
      ["7", "2,380", "2,300", "+80", "Catheter", "Soft stool, sample sent", "71.5"]
    ]
  },
  {
    id: "fs-board", phase: 3, after: "p-storm", grow: { 2: "p-days", 5: "p-q6" }, title: "What he spelled",
    cols: ["When", "Letters", "What it was", "What was done"],
    rows: [
      ["Day 1 19:10", "COLD", "One arm outside the blanket for three hours", "Blanket. Added to the hourly round"],
      ["Day 2 14:50", "WHAT WAS THAT", "The pause at 14:20.<br>He had been awake for it", "The cardiologist explained it to him,<br>not only to the team"],
      ["Day 3 22:40", "HEEL", "Left heel on a fold in the sheet", "Heels lifted off the bed for good"],
      ["Day 4 03:15", "FREEZER DOOR", "A dream: the walk-in freezer<br>will not open", "Light on, date and place told,<br>his wife’s voice message played"],
      ["Day 4 20:15", "TELL ME BEFORE", "People touch him without a word", "Sign over the bed:<br>“Kenji hears everything.<br>Say what you are about to do.”"],
      ["Day 7 15:30", "BIKE", "His daughter’s training wheels.<br>Sunday has come and gone", "Naomi: “She is waiting for you.”"]
    ],
    note: "A partner reads out the rows of a letter board. He looks up at the right row, then at the right letter. About one word a minute."
  },
  {
    id: "fs-vent", phase: 4, grow: { 1: "p-vent" }, title: "Getting off the ventilator",
    cols: ["Day", "Support", "Hours without it", "Vital capacity", "mL/kg", "Remark"],
    rows: [
      ["5", "Full, 500 mL x 14", "0", "0.4 L", "6", "Lowest point"],
      ["12", "Full", "0", "0.5 L", "7", "No muscle stronger yet"],
      ["13", "Full, tracheostomy", "0", "", "", "At the bedside, no bleeding"],
      ["15", "Full", "0", "0.7 L", "10", "Both wrists slide on the sheet: the first gain"],
      ["16", "Pressure support 14 over 5", "20 min", "0.8 L", "11", "First minutes on his own"],
      ["19", "Pressure support 12 over 5", "2", "1.0 L", "14", "Speaking valve, first words"],
      ["22", "Pressure support 8 over 5", "8", "1.2 L", "17", ""],
      ["24", "At night only", "16", "1.4 L", "19", "Bladder catheter out, voids"],
      ["26", "Last night on the ventilator", "16", "1.5 L", "21", "26 calendar days in all"],
      ["27", "Collar, 28% oxygen", "24", "1.6 L", "22", ""],
      ["33", "Smaller tube, capped by day", "24", "2.1 L", "29", "Eats soft food"],
      ["38", "Tube out", "24", "2.5 L", "35", "The same number as on Day 0 at 14:00"],
      ["40", "Room air", "24", "2.6 L", "36", "To rehabilitation"]
    ],
    chart: {
      kind: "line", x: [0, 5, 12, 15, 19, 22, 27, 33, 38], xlab: "Day in hospital", yMin: 0, yMax: 40,
      series: [{ name: "Vital capacity, mL/kg", y: [35, 6, 7, 10, 14, 17, 22, 29, 35], color: "navy" }],
      bands: [{ from: 0, to: 20, label: "Below 20 mL/kg" }]
    }
  },
  {
    id: "fs-neuro3", phase: 4, grow: { 1: "p-vent", 6: "p-year", 8: "p-clinic" }, title: "Strength, Day 8 to one year",
    cols: ["Time", "Shoulder", "Elbow", "Wrist", "Hip", "Knee", "Ankle", "Sum of 60", "Neck", "Face", "Disability grade"],
    rows: [
      ["Day 10", "2", "2", "1", "1", "0", "0", "12", "2", "3", "5 (ventilator)"],
      ["Day 15", "2", "2", "2", "1", "0", "0", "14", "2", "3", "5"],
      ["Day 19", "3", "3", "2", "1", "0", "0", "18", "3", "3", "5"],
      ["Day 22", "3", "3", "3", "1", "1", "0", "22", "3", "4", "5"],
      ["Day 26", "3", "4", "3", "2", "1", "1", "28", "4", "4", "5"],
      ["Day 40", "4", "4", "4", "3", "3", "2", "40", "5", "4", "4 (wheelchair)"],
      ["Day 75", "5", "5", "4", "4", "4", "3", "50", "5", "5", "3 (walks 10 m with a walker)"],
      ["Day 120", "5", "5", "5", "4", "4", "4", "54", "5", "5", "2 (walks 10 m alone, cannot run)"],
      ["One year", "5", "5", "5", "5", "5", "4", "58", "5", "5", "1 (runs, minor signs)"]
    ],
    chart: {
      kind: "line", x: ["D 0", "D 1", "D 3", "D 5", "D 10", "D 15", "D 19", "D 22", "D 26", "D 40", "D 75", "D 120", "1 year"], yMin: 0, yMax: 60, ylab: "MRC sum score",
      series: [{ name: "Sum", y: [40, 24, 16, 12, 12, 14, 18, 22, 28, 40, 50, 54, 58], color: "navy" }]
    },
    note: "The same six movements and the same examiner where the roster allows it. The days on the axis of the curve are not evenly spaced."
  }
]),

historyIntro: "Kenji answers in pieces of four or five words, with a breath between them. Questions marked + are the ones that people forget to ask.",

history: [
  /* ---------- the complaint, in order */
  {
    id: "hx-open", g: "What happened, in order", q: "What brought you in today?",
    a: "“My legs are like rubber. This morning I sat down on the toilet and could not get up again. Naomi pulled, I pushed, nothing. We live on the third floor, so she called the ambulance.”",
    ev: ["h_legs_first_days"]
  },
  {
    id: "hx-first", g: "What happened, in order", q: "When were you last completely well, and what was the very first thing you noticed?",
    a: "“Sunday I carried Emi on my shoulders all the way to the park. Monday, end of the shift, my toes were tingling. Both feet, like when you take off ski boots. I blamed the new clogs.”",
    ev: ["h_paresthesia_toes"]
  },
  {
    id: "hx-days", syn: "course progression timeline", g: "What happened, in order", q: "Take me through the week. What could you still do each day that you could not do the next?",
    a: "“Tuesday I worked a double, only sore. Wednesday I needed the rail on the stairs, and my knees buckled with a stockpot in my hands, I put it down very fast. Thursday I went up the last flight sitting, backward, one step at a time. Today I cannot lift my foot over the edge of the tub.”",
    ev: ["h_legs_first_days", "h_not_abrupt"], extra: true
  },
  {
    id: "hx-now", syn: "worse since arrival deteriorating progression changed", g: "What happened, in order", q: "Is it getting worse, even since you got here?",
    a: "“When I came in I could still push myself up the bed with my heels. After the scanner I tried again, and nothing happened. The nurse pulls me up now.”",
    ev: ["h_still_worsening"], extra: true
  },
  {
    id: "hx-fall", g: "What happened, in order", q: "Have you fallen? Did you hit your head or black out?",
    a: "“Thursday, half past ten at night, second landing. The knees just let go. I did not hit anything and I did not pass out. I could not get up either. Mr. Ortiz from 2B and Naomi had to pull me.”",
    ev: ["h_no_trauma"]
  },
  {
    id: "hx-legs", syn: "weakness legs stairs", g: "What happened, in order", q: "Are both legs the same? What is hardest?",
    a: "“The same, both of them. The feet slap on the floor and the thighs will not push. Stairs, chairs, the tub. On flat ground I could still manage yesterday.”",
    ev: ["h_symmetric"]
  },
  {
    id: "hx-arms", g: "What happened, in order", q: "And your arms and hands?",
    a: "“Since yesterday. I could not close the top button of my whites. I dropped a knife, and I do not drop knives. Naomi had to open the capers. I thought I was just tired.”",
    ev: ["h_arm_sx"]
  },
  {
    id: "hx-rest", syn: "fatigability fatigue myasthenia fluctuate", g: "What happened, in order", q: "Does rest bring the strength back? Is it worse in the evening, or after you use the muscle?",
    a: "“No. I lay down for two hours yesterday and stood up just as weak. Morning or evening makes no difference. It is only a bit worse every day.”",
    ev: ["h_no_fatigability"]
  },

  /* ---------- pain and feeling */
  {
    id: "hx-pain", syn: "back pain ache", g: "Pain and feeling", q: "Tell me about the pain",
    a: "“It came the same Monday night, between the shoulder blades. Then the low back, then the backs of both thighs. Deep, like the day after moving house. Six out of ten, worse at night. It kept me awake before anything was weak.”",
    ev: ["h_pain_onset"]
  },
  {
    id: "hx-painmove", g: "Pain and feeling", q: "Did you strain your back? Does coughing or bending set it off, does it shoot down one leg?",
    a: "“I lift pots all day, nothing special happened. It does not shoot. Coughing changes nothing. When I bend forward it pulls in both legs, the same on both sides.”"
  },
  {
    id: "hx-tingle", syn: "numbness paresthesia pins needles", g: "Pain and feeling", q: "Where exactly is the tingling or numbness now?",
    a: "“Toes and soles, up to the ankles. The fingertips since Tuesday night. Like walking on bubble wrap. It is not dead, I can feel the sheet.”",
    ev: ["h_paresthesia_toes"]
  },
  {
    id: "hx-band", g: "Pain and feeling", q: "Is there a line on your body where feeling changes, or a tight band around your chest or belly?",
    a: "“No line. When I wash, my belly feels the same as my shoulder. No band.”",
    ev: ["h_no_band_level"], extra: true
  },
  {
    id: "hx-saddle", g: "Pain and feeling", q: "Any numbness where you sit, or when you wipe?",
    a: "“That is a question. No. All normal there.”",
    ev: ["h_no_saddle"], extra: true
  },
  {
    id: "hx-neckbend", g: "Pain and feeling", q: "Electric shocks down your back when you bend your neck?",
    a: "“No shocks. It pulls between the shoulder blades, that is all.”",
    ev: ["h_no_lhermitte"]
  },

  /* ---------- breathing, throat, face, eyes */
  {
    id: "hx-breath", syn: "dyspnea breathing", g: "Breathing, throat, face and eyes", q: "Are you short of breath? How is your breathing now, compared with this morning?",
    a: "“They tell me I breathe too fast. It does not go all the way down. It stops halfway, and then I already need the next one.” He waits. “This morning I could still tell Naomi a whole sentence.”",
    ev: ["h_dyspnea"]
  },
  {
    id: "hx-flat", syn: "orthopnea lying pillow sleep", g: "Breathing, throat, face and eyes", q: "What happens when you lie flat? How did you sleep last night?",
    a: "“Not flat. I sat against the wall with three pillows. In the scanner I squeezed the ball twice to make them stop. Lying down, it feels like Emi is sitting on my chest.”",
    ev: ["h_orthopnea"], extra: true
  },
  {
    id: "hx-sentence", g: "Breathing, throat, face and eyes", q: "Can you get through a long sentence on one breath? Has your voice changed?",
    a: "“Naomi says I sound like I have a cold.” He stops for air. “On the line I call a whole ticket on one breath.” He stops again. “Not today.”",
    ev: ["h_dyspnea", "h_bulbar_symptoms"], extra: true
  },
  {
    id: "hx-swallow", syn: "choking dysphagia", g: "Breathing, throat, face and eyes", q: "Any trouble swallowing, or coughing when you drink?",
    a: "“Last night the rice went the wrong way. This morning the tea did, twice. I take small sips now.”",
    ev: ["h_bulbar_symptoms"]
  },
  {
    id: "hx-face", g: "Breathing, throat, face and eyes", q: "Anything different about your face: whistling, rinsing your mouth, closing your eyes?",
    a: "“Funny that you ask. Yesterday Emi wanted her swim ring blown up, and the air came out at the corners of my mouth. I told her the ring had a hole. And the toothpaste water runs down my chin.”",
    ev: ["h_face_sx"], extra: true
  },
  {
    id: "hx-eyes", syn: "diplopia ptosis dry mouth", g: "Breathing, throat, face and eyes", q: "Double vision, drooping lids, blurred reading, a dry mouth?",
    a: "“No. I see fine, near and far. My mouth is not dry.”",
    ev: ["h_no_diplopia_ptosis"]
  },

  /* ---------- pulse, sweat, bladder, bowel */
  {
    id: "hx-heart", syn: "palpitations anxious", g: "Pulse, sweat, bladder and bowel", q: "What is your heart doing? Do you feel anxious?",
    a: "“It has been racing since yesterday evening, even on the couch. Am I anxious? I cannot get to the bottom of a breath and my legs are gone. Would you be calm?”",
    ev: ["h_anxiety"]
  },
  {
    id: "hx-stand", syn: "orthostatic lightheaded dizzy faint sweating", g: "Pulse, sweat, bladder and bowel", q: "What happens when someone sits you up?",
    a: "“Everything goes gray. They sat me up on the landing this morning and I nearly went. And I am wet through, look, and I am not hot.”",
    ev: ["h_autonomic_sx"], extra: true
  },
  {
    id: "hx-bladder", syn: "urine pee retention", g: "Pulse, sweat, bladder and bowel", q: "When did you last pass urine, and was it normal?",
    a: "“Half past twelve, into the bottle. I had to wait for it to start, then it came. No accidents.”",
    ev: ["h_no_incontinence"]
  },
  {
    id: "hx-bowel", g: "Pulse, sweat, bladder and bowel", q: "And your bowels?",
    a: "“Nothing since Wednesday. That is not like me.”"
  },

  /* ---------- the weeks before */
  {
    id: "hx-ill", syn: "infection fever cold flu", g: "The weeks before", q: "Any recent illness?",
    a: "“No. No cough, no cold. I did a COVID test, negative. The other doctor asked me that too.”",
    ev: ["h_no_resp_infx"]
  },
  {
    id: "hx-gut", syn: "diarrhea gastroenteritis stomach bug infection campylobacter", g: "The weeks before", q: "In the past four weeks, any diarrhea, vomiting or fever, even if it is long over?",
    a: "He looks at the door first. “Does this go to the restaurant? Two weeks ago, Sunday to Tuesday. Eight, ten times a day, like water, with cramps. One night 38.9, that is 102. No blood. I told them it was my back. A cook with diarrhea goes home without pay.”",
    ev: ["h_diarrhea"], extra: true
  },
  {
    id: "hx-food", syn: "eat ate meal chicken poultry", g: "The weeks before", q: "What had you eaten in the days before that? Undercooked chicken or eggs, raw milk, shellfish?",
    a: "“The Friday before, we set up the new wood grill. I tasted chicken thighs all evening to get the timing right. Some were still pink at the bone. That is the job.”",
    ev: ["h_raw_chicken"], extra: true
  },
  {
    id: "hx-others", syn: "sick contacts", g: "The weeks before", q: "Was anyone else ill, at home or at work?",
    a: "“Naomi and Emi, no. They did not eat it. At work nobody said anything, but then neither did I.”",
    extra: true
  },
  {
    id: "hx-n2o", g: "The weeks before", q: "Nitrous oxide: whipped cream chargers, balloons?",
    a: "“We go through a box of chargers a week, for cream and foams. They go into the siphon. The sous-chef counts them, because years ago somebody did the other thing with them. Not me.”",
    ev: ["h_no_n2o"], extra: true
  },
  {
    id: "hx-canned", g: "The weeks before", q: "Home-canned, fermented or vacuum-packed food? Wounds, needles, injections?",
    a: "“Nobody cans at home. At work the cans come from the wholesaler. I burned my arm in May, it healed. No needles, never.”",
    ev: ["h_no_canned"], extra: true
  },
  {
    id: "hx-vax", g: "The weeks before", q: "Any vaccine in the past two months?",
    a: "“The flu shot in October. Nothing since.”",
    ev: ["h_no_vaccine"], extra: true
  },
  {
    id: "hx-tick", g: "The weeks before", q: "Ticks, tall grass, camping, travel?",
    a: "“I work six days a week. The park, on the path, with Emi. No tick that I saw, no rash. We have not left the state since Christmas.”",
    ev: ["h_no_tick", "h_no_travel"], extra: true
  },
  {
    id: "hx-tox", g: "The weeks before", q: "Pesticides, rat poison, metal work, well water, herbal medicines?",
    a: "“Pest control came in April and put the little boxes in the corners. City water. Green tea, if that counts.”",
    ev: ["h_no_toxin"], extra: true
  },
  {
    id: "hx-hiv", syn: "sex sexual", g: "The weeks before", q: "Asked alone: sexual partners, last HIV test?",
    a: "“Only Naomi, fourteen years. We were both tested when she was pregnant. Negative.”",
    ev: ["h_no_hiv_risk"]
  },

  /* ---------- background */
  {
    id: "hx-pmh", syn: "medical history surgery", g: "Background", q: "Past illnesses and operations",
    a: "“Healthy. Appendix out at 19. I do not have a regular doctor. I have a walk-in clinic and a wife.”"
  },
  {
    id: "hx-meds", syn: "medications drugs pills allergy allergies", g: "Background", q: "Medicines, including the last few days, and allergies",
    a: "“Normally nothing. Since Wednesday naproxen, twice a day, and a muscle relaxant at night, two so far. That one made me sleepy. Neither did anything for the back. No allergies that I know of.”"
  },
  {
    id: "hx-prior", g: "Background", q: "Ever had an attack of weakness before, for example after a big meal or hard exercise?",
    a: "“Never. I have stood ten hours a day for twenty years.”",
    ev: ["h_no_prior_episode"], extra: true
  },
  {
    id: "hx-panic", g: "Background", q: "Have you ever had a panic attack, or been treated for anxiety?",
    a: "“No. When the fryer caught fire I put the lid on and finished the order. Ask anybody.”",
    ev: ["h_no_panic_history"], extra: true
  },
  {
    id: "hx-fhx", g: "Background", q: "Family history",
    a: "“My father has diabetes, my mother has high blood pressure. Nobody with bad nerves or muscles, nobody in a wheelchair. Porphyria? I do not know what that is, so I suppose not.”",
    ev: ["h_fhx_neg"]
  },
  {
    id: "hx-social", syn: "home live lives apartment job work smoke drink", g: "Background", q: "Home, work, smoking, alcohol, drugs",
    a: "“Third floor, no elevator, Naomi and Emi. Line cook, eleven years in the same place. I stopped smoking the day Emi was born, before that half a pack for ten years. Two beers after the Saturday service. No drugs.”"
  },

  /* ---------- before anything is done to him */
  {
    id: "hx-anes", g: "Before anything is done to him", q: "Any trouble with anesthesia, you or your family? When did you last eat and drink?",
    a: "“I slept through the appendix and woke up hungry. My mother had her gallbladder out, no trouble. Half a banana and tea at eight. A sip of water with the pills at eleven.”",
    extra: true
  },
  {
    id: "hx-wishes", syn: "code status ventilator intubation proxy advance directive", g: "Before anything is done to him", q: "If your breathing needed a machine for a while, would you want that? Who speaks for you if you cannot?",
    a: "He takes a while. “For a while, yes. If it comes out again. Naomi speaks for me. She does that anyway.”",
    extra: true
  },
  {
    id: "hx-fear", syn: "afraid frightened worried anxious", g: "Before anything is done to him", q: "Are you scared? What are you most afraid of?",
    a: "He nods. “That I fall asleep and stop breathing, and nobody sees it.” He looks at his hands. “And that I never cook again.”",
    extra: true
  },
  {
    id: "hx-goal", syn: "want hope important daughter", g: "Before anything is done to him", q: "What do you most want to get back to?",
    a: "“I promised Emi that the training wheels come off this Sunday. She has told the whole street.”",
    extra: true
  },

  /* ---------- what others saw */
  {
    id: "hx-wife", syn: "naomi family who is at home partner", g: "What others saw", q: "His wife Naomi, alone in the corridor: how does he seem to you, what have you noticed?",
    a: "“He says he is fine. He always says he is fine. He slept sitting up. His face is like a mask, Emi told him a joke this morning and only his eyes laughed. And ask him about two weeks ago. He will not tell you himself, he is afraid for his job.”",
    ev: ["h_face_sx", "h_orthopnea"], extra: true
  },
  {
    id: "hx-ems", syn: "paramedic ambulance run sheet", g: "What others saw", q: "Call the ambulance crew",
    a: "“The cook from the third floor? We lifted him off the toilet, two of us, there was nothing in his legs. We sat him up on the landing and he went gray, 112 over 70, from 150. So we laid him back, and then he could not get his breath. It is all on the sheet.”",
    ev: ["h_autonomic_sx", "h_orthopnea"], extra: true
  },
  {
    id: "hx-uc", syn: "clinic wednesday walk-in", g: "What others saw", q: "Ask for the urgent care record from Wednesday",
    a: "The nurse there reads it out. “Back pain for two days, pins and needles in both feet. Lifting a straight leg hurts, both sides. Knee reflexes 1 plus, so faint. Ankle reflexes not elicited, patient unable to relax. Lumbar strain with sciatica.”",
    ev: ["h_reflex_lost_outside"], extra: true
  },
  {
    id: "hx-pharm", syn: "pharmacist prescriptions", g: "What others saw", q: "Call his pharmacy",
    a: "“Naproxen and cyclobenzaprine on Wednesday evening, ten of each. Before that nothing for a year: no statin, no colchicine, no steroid. His wife bought loperamide and rehydration salts on a Sunday, about two weeks ago. I asked her if there was blood. She said no.”",
    ev: ["h_diarrhea", "h_no_myotoxic_drug"], extra: true
  },
  {
    id: "hx-edmd", syn: "ed doctor emergency medicine attending call back", g: "What others saw", q: "The emergency physician: what worries you about him?",
    a: "“Honestly, the pulse. It did not move with a liter of fluid. I went after the cauda equina and after a clot, and both are off the table. I could not get his reflexes, but he was so tense. I have 22 boarders and he looks like a panic attack. If you tell me it is something else, I believe you.”",
    extra: true
  }
],

examIntro: "Choose a maneuver to see the finding. Everything was done between 13:40 and 14:25, by one examiner, with his wife in the room except where he asked her to step out. A + marks what an expert would add.",

exam: [
  {
    group: "From the door",
    items: [
      {
        id: "ge-look", syn: "general appearance inspection observe", m: "Look at him for one minute before you touch him",
        f: "Propped at 60 degrees, both hands on the rails. Forehead and shirt wet, feet cold. Speaks four or five words, then breathes. Frightened, and completely clear. His face hardly moves while he talks.",
        abn: true, ev: ["e_sweating"],
        why: "A face that does not move is easily read as fear or exhaustion. Write down what does not move, and test it later."
      },
      {
        id: "ge-vit", is: "orthostatics", syn: "orthostatic standing blood pressure drop vital signs", m: "Blood pressure and pulse: lying for 5 min, then sitting for 1 and 3 min",
        f: "Lying 164/98, pulse 118. Sitting, 1 min: 118/70, pulse 126, vision gray. 3 min: 124/74, pulse 124. He is laid back.",
        abn: true, ev: ["e_bp_orthostatic", "e_tachy"],
        why: "High when lying, low when sitting, and a pulse that hardly answers a fall of 46 mm Hg: the nerves that run the circulation are failing. Pain and panic raise the pressure in every position."
      },
      {
        id: "ge-temp", syn: "fever sat oximeter sugar vital signs", m: "Temperature, oxygen saturation, fingerstick glucose",
        f: "36.9 °C. 98% on room air. 108 mg/dL.",
        ev: ["e_no_fever", "t_spo2_normal"],
        why: "The classical signs of distress come too late to guide you[@Orlikowski2004], and the saturation falls later still. It cannot be the number you watch."
      },
      {
        id: "ge-heart", syn: "cardiac auscultation murmur jugular calf swelling dvt", m: "Heart, neck veins, legs",
        f: "Fast and regular, no murmur, no rub. Neck veins not raised at 45 degrees. Both calves 36 cm, no swelling.",
        ev: ["e_no_dvt"],
        why: "Fast pulse, fast breathing and legs that do not move make a lung clot a fair question. The legs and the normal D-dimer answer it for today. The risk begins now, because he will lie still."
      },
      {
        id: "ge-lungs", syn: "chest auscultation breath sounds", m: "Lungs: listen, then percussion of both bases. How far does the diaphragm move between a full breath out and a full breath in (excursion)?",
        f: "Clear, but quiet at both bases. The bases move about 2 cm between out and in (normally 3 to 5 cm).",
        abn: true, ev: ["e_shallow_breathing"],
        why: "The diaphragm is moving less than it should on both sides. The chest film says the same: small volumes, reported as poor effort."
      },
      {
        id: "ge-abd", syn: "belly palpation bowel sounds liver", m: "Abdomen",
        f: "Soft, a little full, not tender. Few bowel sounds. Liver, spleen and bladder not felt.",
        ev: ["e_no_abd_pain"],
        why: "Severe belly pain with weakness would point to porphyria. A slow gut fits the same nerves that make his pressure fall."
      },
      {
        id: "ge-skin", syn: "tick rash wound bite", m: "Skin from head to toe, with a comb through the scalp and hairline",
        f: "No tick, no rash, no wound. A healed 3 cm burn on the right forearm. No pale bands across the nails.",
        ev: ["t_tick_search_neg"], extra: true,
        why: "A feeding tick can cause the same ascending weakness, and taking it off is the treatment[@Edlow2008]. The search costs two minutes. Pale bands on the nails would suggest arsenic or thallium."
      },
      { id: "ge-nodes", m: "Lymph nodes in the neck, armpits and groins", f: "None enlarged." },
      { id: "ge-neck", syn: "meningismus stiff", m: "Neck stiffness, Kernig, Brudzinski", f: "Supple. Both signs negative.", ev: ["e_no_meningismus"] }
    ]
  },
  {
    group: "Breathing, with nothing but a watch",
    items: [
      {
        id: "br-rate", syn: "respiratory rate respirations breathing rate tachypnea", m: "Count the breaths for a full minute while you seem to take the pulse",
        f: "24 a minute, regular, shallow. He breaks off in mid-sentence to breathe in.",
        abn: true, ev: ["e_shallow_breathing"],
        why: "People in a panic sigh and take big breaths. He cannot take one, so he takes many small ones."
      },
      {
        id: "br-count", is: "breath-count", syn: "count on one breath number", m: "Single breath count: full breath in, then count aloud, two numbers a second",
        f: "19, 18 and 19 in three tries. The voice fades after 15.",
        abn: true, ev: ["e_sbc_le19"],
        why: "A count of 25 or more suggests normal breathing muscles[@Elsheikh2016]. It needs no equipment, so anyone can repeat it at every check and see which way it goes."
      },
      {
        id: "br-cough", syn: "weak cough strength", m: "Ask for a strong cough, then a sharp sniff",
        f: "The cough is a throat clearing. The sniff is slow and soft.",
        abn: true, ev: ["e_weak_cough"],
        why: "A cough needs the diaphragm, the belly and a throat that closes. All three have to work for him to keep his own airway clean."
      },
      {
        id: "br-flat", syn: "supine paradoxical breathing orthopnea accessory muscles", m: "Lay him flat and watch the neck and the belly for up to a minute",
        f: "After 40 s he asks to sit up. Rate 30, the muscles at the side of the neck stand out with each breath. The belly still rises when he breathes in.",
        abn: true, ev: ["e_paradox_breath"], extra: true,
        why: "Lying flat takes away the help of gravity, so a weak diaphragm shows itself. If the belly sinks as he breathes in, the diaphragm has failed: that sign is late."
      }
    ]
  },
  {
    group: "Mental status",
    items: [
      { id: "ms-alert", syn: "gcs consciousness mental status", m: "Alertness and orientation", f: "Alert. Knows the person, the place, the date and why he is here.", ev: ["e_ms_normal"] },
      { id: "ms-attn", m: "Attention and memory: months backward, three words after 5 min", f: "Months backward in 14 s without a mistake. Three of three words.", ev: ["e_ms_normal"] },
      { id: "ms-lang", syn: "aphasia speech", m: "Language: naming, repetition, comprehension", f: "Fluent between breaths. Names, repeats and understands without a mistake.", ev: ["e_ms_normal"] },
      {
        id: "ms-fear", m: "Tell him what you are doing and why, then count the pulse again",
        f: "He is afraid of particular things: of falling asleep and not breathing, of never cooking again. He listens, settles and says thank you. The pulse stays at 118.",
        abn: true, ev: ["e_tachy"], extra: true,
        why: "In panic the pulse follows the mood. Here the mood changed and the pulse did not. Fear is a symptom here. Ask what it is about before you treat it."
      }
    ]
  },
  {
    group: "Eyes and pupils",
    items: [
      { id: "cn-va", m: "Visual acuity and fields", f: "20/20 in each eye. Fields full to finger counting." },
      {
        id: "cn-pupils", syn: "light reflex anisocoria", m: "Pupils: room light, bright light, near target",
        f: "4 mm in room light, 2 mm in bright light, equal and brisk. They narrow for a near target.",
        ev: ["e_pupils_normal"],
        anim: { kind: "eyes", opts: { lesion: "none", gaze: "near", speed: 1 }, label: "Animation · his pupils", title: "Looking at a near target" },
        why: "Large, slow pupils with weakness that starts at the top and moves down suggest botulism[@Rao2021]. His pupils are normal and his weakness started at the toes."
      },
      {
        id: "cn-lids", syn: "ptosis fatigue sustained upgaze myasthenia", m: "Lids: look up without a break for 60 s",
        f: "No droop at the start and none after 60 s.",
        ev: ["e_no_fatigable"],
        why: "Lids that sink with effort suggest myasthenia, which also weakens the face and the breathing muscles."
      },
      {
        id: "cn-eom", syn: "extraocular eom gaze nystagmus ophthalmoplegia", m: "Eye movements in all directions. Double vision?",
        f: "Full and smooth in all directions, no double vision, no nystagmus.",
        ev: ["e_eom_full"],
        anim: { kind: "exam", opts: { lesion: "none" }, label: "Animation · his eye movements", title: "His eye movements" },
        why: "Weak face with normal eyes argues against myasthenia and botulism, which usually involve the eyes."
      },
      { id: "cn-fundi", syn: "fundoscopy papilledema optic disc", m: "Fundi", f: "Discs sharp, vein pulsations present on both sides." }
    ]
  },
  {
    group: "Face, mouth and throat",
    items: [
      { id: "cn5-cornea", syn: "corneal reflex blink cotton eye surface keratitis", m: "Cornea: touch it with a wisp of cotton, then look at the surface", f: "He feels the touch on both sides. The lids move, but they leave a gap of 2 mm. The surface is clear and moist.", abn: true, ev: ["e_face_bilateral"], why: "The nerve that feels works, the nerve that closes the lid does not. Tonight this eye needs ointment." },
      { id: "cn5", syn: "trigeminal facial sensation jaw masseter", m: "Touch and pin on the face; clench the jaw", f: "Equal in all three divisions. Jaw strong." },
      {
        id: "cn7-lids", syn: "facial nerve palsy orbicularis bell", m: "Facial strength, eye closure: “Squeeze your eyes shut and do not let me open them”",
        f: "The lashes stay in sight on both sides (a normal squeeze buries them). Both eyes open with a light push. 4 of 5, right and left.",
        abn: true, ev: ["e_face_bilateral"],
        why: "A face that is weak on both sides has no healthy side to compare with, so a quick look calls it symmetric and normal. Buried lashes are the test."
      },
      {
        id: "cn7-cheeks", syn: "facial nerve palsy lips whistle blow", m: "Facial strength, mouth: “Puff out your cheeks”, then “whistle”",
        f: "Air leaks from both corners at a touch. He purses his lips and no whistle comes.",
        abn: true, ev: ["e_face_bilateral"],
        why: "A weak face explains the water on his chin. It also means that he cannot seal his lips around a mouthpiece: hold them for him when you measure his breath."
      },
      { id: "cn7-smile", syn: "facial nerve palsy symmetry forehead", m: "Smile with teeth; raise the eyebrows", f: "A small smile, the same on both sides. Shallow lines on the forehead.", abn: true, ev: ["e_face_bilateral"] },
      { id: "cn8", m: "Hearing", f: "Hears a finger rub on both sides." },
      {
        id: "cn9-voice", syn: "dysarthria speech nasal uvula", m: "“Pepper pot, pepper pot”: nose open, then pinched. Watch the palate on “ah”",
        f: "The voice is nasal and changes when the nose is pinched. The palate rises late and a little, in the midline.",
        abn: true, ev: ["e_bulbar_weak"],
        why: "The words hold no nasal sound, so air through the nose means that the palate does not close."
      },
      {
        id: "cn9-swallow", is: "swallow-screen", syn: "water test dysphagia swallow screen aspiration", m: "Three sips, then 50 mL of water, sitting upright, suction within reach",
        f: "One cough on the third sip, then a wet voice. Stopped there.",
        abn: true, ev: ["e_bulbar_weak"],
        why: "From this minute he takes nothing by mouth, tablets included. The throat fails before the breath does."
      },
      { id: "cn9-gag", syn: "pharynx throat", m: "Gag reflex", f: "Weak on both sides.", abn: true, ev: ["e_bulbar_weak"] },
      { id: "cn11", syn: "trapezius sternocleidomastoid shoulder shrug accessory", m: "Turn the head and shrug against your hand", f: "4+ on both sides.", abn: true },
      { id: "cn12", syn: "hypoglossal fasciculations", m: "Tongue: push into each cheek, look at it at rest", f: "Strong and in the midline. No wasting, no fasciculations." }
    ]
  },
  {
    group: "Neck and trunk",
    items: [
      {
        id: "mo-neckflex", syn: "neck strength weakness head lift", m: "Neck flexion, lying back: chin to chest against your hand. Then hold the head off the pillow",
        f: "4 of 5. He holds the head up for 12 s.",
        abn: true, ev: ["e_neck_flex_weak"],
        why: "The muscles that lift the head get their nerves from the same part of the cord as the diaphragm (C3 to C5). When the neck is weak, measure the breath."
      },
      { id: "mo-neckext", syn: "neck extension strength", m: "Push the head back into your hand", f: "Nearly full, 5−." },
      {
        id: "mo-situp", syn: "trunk abdominal muscles core", m: "Sit up from lying without using the hands",
        f: "Cannot. He rolls to the side and pushes up on an elbow.",
        abn: true, ev: ["e_trunk_weak"], extra: true,
        why: "The trunk is rarely tested. These are also the muscles of a cough."
      }
    ]
  },
  {
    group: "Power",
    items: [
      {
        id: "mo-bulk", syn: "atrophy wasting fasciculations", m: "Muscle bulk. Watch each thigh for one minute in good light",
        f: "No wasting. No fasciculations.",
        ev: ["e_no_wasting"],
        why: "A few days are too short for wasting. If the muscles were thin, the trouble would be weeks or months old."
      },
      { id: "mo-squeeze", syn: "muscle tenderness myalgia", m: "Squeeze the calves and thighs", f: "Sore on both sides, soft, not swollen.", abn: true, ev: ["e_myalgia"] },
      {
        id: "mo-tone", syn: "hypotonia flaccid spasticity rigidity", m: "Tone: roll the leg, then lift the knee quickly from the bed",
        f: "Low in all four limbs. The heels drag along the sheet.",
        abn: true, ev: ["e_tone_low"],
        why: "Floppy limbs fit root, nerve, junction or muscle. They also fit the first days of a severe cord lesion (spinal shock), which is why the trunk and the sphincter are tested today."
      },
      {
        id: "mo-drift", syn: "pronator drift", m: "Arms out, palms up, eyes closed, 20 s",
        f: "Both arms sink slowly. Neither palm turns in.",
        abn: true, ev: ["e_arm_involved"],
        why: "A palm that turns in (pronation) would point to the brain or the cord. Sinking alone is plain weakness."
      },
      {
        id: "mo-power", syn: "motor strength arms legs deltoid iliopsoas quadriceps dorsiflexion", m: "Power, muscle by muscle, 0 to 5 (MRC scale)",
        f: "Right and left are equal in every muscle. Legs weaker than arms, hips and feet worst.",
        abn: true, table: "power", ev: ["e_hip_flex_weak", "e_ankle_df_worst", "e_arm_involved"],
        why: "“Moves all four limbs, symmetric” was true. The symmetry is the finding. It is not a reassurance."
      },
      {
        id: "mo-sum", syn: "mrc sum score total", m: "Add it up: the MRC sum score, six movements on each side",
        f: "40 of 60. Plus and minus signs are dropped.",
        abn: true, table: "mrcsum", extra: true, ev: ["e_hip_flex_weak", "e_ankle_df_worst", "e_arm_involved"],
        why: "One number that two people can compare four hours apart. “Moves all extremities, symmetric” was true, and it hid 20 lost points."
      },
      {
        id: "mo-finger", syn: "grip hand intrinsic finger abduction", m: "Hold a sheet of paper between the spread fingers",
        f: "It slides out on both sides.",
        abn: true, ev: ["e_arm_involved"], extra: true,
        why: "Weak hands and a weak face cannot come from the lumbar spine, whatever a lumbar MRI shows."
      },
      {
        id: "mo-repeat", syn: "fatigability fatigue repeated", m: "Twenty quick shoulder lifts, then test the deltoid again",
        f: "4 before, 4 after, 4 after 2 min of rest.",
        ev: ["e_no_fatigable"], extra: true,
        why: "Strength that fades with use and returns with rest is the mark of the junction between nerve and muscle."
      },
      { id: "mo-legraise", syn: "hip flexion strength", m: "Lift one straight leg off the bed and hold it", f: "Each leg rises about 10 cm and falls after 3 s.", abn: true, ev: ["e_hip_flex_weak"] },
      {
        id: "mo-chair", syn: "rise from chair proximal", m: "Stand up from a chair with the arms crossed",
        f: "Three tries, and he does not leave the seat. With both hands and one person pulling he stands.",
        abn: true, ev: ["e_cant_rise_chair"],
        why: "This one minute would have changed the page. Nobody can judge leg strength in a man who is lying down: a thigh that beats your hand may still not lift 72 kg."
      },
      { id: "mo-heels", syn: "heel toe walking foot drop ankle", m: "Holding the bed rail: stand on the heels, then on the toes", f: "Heels: the front of the foot does not leave the floor. Toes: up for one second. The same on both sides.", abn: true, ev: ["e_ankle_df_worst"] }
    ]
  },
  {
    group: "Is it functional? Look for positive signs",
    items: [
      {
        id: "fn-hoover", syn: "functional psychogenic conversion", m: "Hoover sign: your hand under one heel while he lifts the other leg",
        f: "Negative. Each heel presses down weakly, the same on command as when the other leg lifts.",
        ev: ["e_no_functional_signs"], extra: true,
        why: "In functional weakness the heel that is weak on command presses down hard when the other leg lifts. That diagnosis needs a positive sign. A normal scan and a fast pulse are not positive signs."
      },
      { id: "fn-give", syn: "give way functional effort", m: "Press on the same muscle three times, once while he is telling you about work", f: "The same smooth resistance every time. No sudden letting go.", ev: ["e_no_functional_signs"], extra: true },
      { id: "fn-watch", m: "Watch him after you have said that the examination is over", f: "He slides down the bed and cannot push himself up. He moves his left leg with both hands.", abn: true, ev: ["e_no_functional_signs"], extra: true }
    ]
  },
  {
    group: "Reflexes",
    items: [
      {
        id: "rf-grid", syn: "deep tendon reflexes dtr knee jerk ankle jerk areflexia jendrassik", m: "Tendon reflexes, again with reinforcement (hook the fingers together and pull)",
        f: "Gone at the ankles, the knees and the triceps. A trace at the biceps.",
        abn: true, table: "reflex", ev: ["e_ankle_areflexia"],
        why: "This is the finding that does not fit the page. Fear makes reflexes brisker, not weaker. Hooking the fingers and pulling (reinforcement) brings out a faint reflex, so “patient tense” is no longer an answer."
      },
      { id: "rf-jaw", m: "Jaw jerk", f: "Normal." },
      {
        id: "rf-plantar", syn: "babinski plantar response", m: "Stroke the outer sole, from heel to little toe",
        f: "The toes do not move, right or left.",
        ev: ["e_no_babinski"],
        why: "A big toe that goes up would put the lesion in the cord or the brain. A silent sole fits weak toes. It does not rule out a cord in shock."
      },
      {
        id: "rf-abd", syn: "abdominal reflex", m: "Superficial abdominal reflexes, all four quadrants",
        f: "Present in all four.",
        ev: ["e_no_umn"], extra: true,
        why: "They disappear below a lesion of the thoracic cord. It is a small argument against the cord, and it takes ten seconds."
      },
      { id: "rf-umn", syn: "hyperreflexia upper motor neuron", m: "Hoffmann sign, ankle clonus", f: "Absent on both sides.", ev: ["e_no_umn"] }
    ]
  },
  {
    group: "Feeling",
    items: [
      {
        id: "se-vib", syn: "vibration tuning fork large fiber", m: "Vibration sense, 128 Hz tuning fork: how many seconds until it stops?",
        f: "Big toes 3 s, ankles 6 s, index fingers 12 s, equal on both sides. The examiner feels it at the toes for 10 s longer than he does.",
        abn: true, ev: ["e_vibration_loss"],
        why: "Vibration and position travel in the thickest, best insulated fibers. When these go first at the toes and pin is nearly spared, think of the long, thick nerve fibers and not of the skin or the cord."
      },
      { id: "se-prop", syn: "proprioception joint position", m: "Joint position sense, movements of 1 to 2 degrees, not looking", f: "Big toes: 4 of 5 right, on both sides. Ankles and fingers: no mistakes.", abn: true, ev: ["e_vibration_loss"] },
      { id: "se-pin", syn: "pinprick sharp dull sensation sensory legs", m: "Pin, from the toes upward and from the fingertips upward", f: "A little dull to the ankles, sharp above. Fingertips sharp.", abn: true, ev: ["e_vibration_loss"] },
      {
        id: "se-cold", syn: "temperature spinothalamic small fiber", m: "Temperature: the cold side of the fork",
        f: "Cold everywhere, toes included.",
        ev: ["e_no_dissoc_sens"], extra: true,
        why: "Pain and cold lost with vibration kept would point to the front of the cord, as in a cord infarct[@Ke2024]."
      },
      {
        id: "se-level", syn: "sensory level trunk dermatome abdomen chest", m: "Pin up the trunk, front and back, both sides, from the groin to the collarbone",
        f: "Equally sharp at every step. There is no level.",
        ev: ["e_no_sens_level"],
        why: "The most useful normal finding of the day. A clear level is a core sign of a cord lesion[@Transverse2002] and would mean an MRI of the whole cord at once."
      },
      { id: "se-saddle", syn: "saddle perianal perineum sensation anus s2 s3 s4 cauda equina", m: "Touch and pin around the anus and the inner thighs (explain, ask, chaperone)", f: "Normal.", ev: ["e_no_saddle_anal"] },
      {
        id: "se-anal", syn: "rectal exam tone sphincter cauda equina", m: "Anal tone at rest and on squeezing",
        f: "Normal tone, strong squeeze.",
        ev: ["e_sphincter_normal"],
        why: "Loss of the sphincter at the start argues for the cauda equina or the cord[@Leonhard2019]. Write down the time of this normal finding: the bladder may still change."
      }
    ]
  },
  {
    group: "Spine and roots",
    items: [
      { id: "sp-tap", syn: "spine percussion tenderness vertebra", m: "Tap the spine from the neck to the sacrum", f: "No tender spot. The muscles beside the spine ache on both sides.", ev: ["e_no_spine_tender"] },
      {
        id: "sp-slr", syn: "lasegue sciatica", m: "Straight leg raise: lift the leg with the knee straight, which stretches the lower roots",
        f: "Pain in the back and both hamstrings at 45 degrees, right and left. Worse when the foot is bent up.",
        abn: true, ev: ["e_slr_pain"],
        why: "Both sides at the same angle, and no disc on the scan: many roots are sore, not one."
      },
      { id: "sp-lherm", m: "Bend the neck forward (Lhermitte)", f: "No electric feeling. It pulls between the shoulder blades.", ev: ["h_no_lhermitte"] },
      {
        id: "sp-nerves", syn: "nerve thickening palpation pes cavus hammer toes", m: "Roll the ulnar nerve at the elbow and the fibular nerve below the knee under your finger; look at the arches",
        f: "Not thickened. Normal arches, no hammer toes.",
        ev: ["e_no_chronic_signs"], extra: true,
        why: "Thick nerves and high arches would mean a nerve disease of years that only now came to light."
      }
    ]
  },
  {
    group: "Coordination and gait",
    items: [
      { id: "co-fnf", syn: "coordination cerebellar dysmetria", m: "Finger to nose", f: "Slow and a little weak, straight to the target.", ev: ["e_no_ataxia"] },
      { id: "co-hks", syn: "coordination cerebellar", m: "Heel to shin", f: "He cannot lift the heel high enough to start. Not testable." },
      {
        id: "ga-walk", syn: "gait walking", m: "Walk ten meters: one person holding him, one behind with the chair",
        f: "Wide steps, both feet slap, the knees snap back. He needs the arm all the way and stops at ten meters, out of breath.",
        abn: true, ev: ["e_gait_slap"],
        why: "Feet slap because the shins cannot lower them. Knees snap back because the thighs cannot hold a bent knee. Not walking without help is also the usual threshold for treatment[@vanDoorn2023]."
      },
      { id: "ga-romberg", syn: "balance stance", m: "Feet together, eyes open, then closed, two people ready", f: "Stands only when he is held. With the eyes closed the ankles sway more.", abn: true, ev: ["e_vibration_loss"], extra: true }
    ]
  },
  {
    group: "Autonomic nerves",
    items: [
      {
        id: "au-breath", syn: "heart rate variability deep breathing dysautonomia", m: "Watch the pulse on the monitor during five slow breaths",
        f: "118 all the time, within one beat.",
        abn: true, ev: ["e_hr_fixed"], extra: true,
        why: "A healthy pulse rises a little when you breathe in and falls when you breathe out. When it does not move, the vagus nerve is not steering the heart."
      },
      { id: "au-skin", syn: "sweating sudomotor dysautonomia", m: "Feel the forehead, the trunk, the palms and the feet", f: "Forehead and trunk drenched, palms damp, feet cold and dry.", abn: true, ev: ["e_sweating"] },
      { id: "au-bladder", syn: "bladder percussion palpation suprapubic retention", m: "Percuss for the bladder; ask about the last time", f: "Not enlarged now. He passed urine at 12:30, slowly. The residual then was 40 mL." }
    ]
  }
],

tables: {
  power: {
    cols: ["", "Right", "Left"],
    rows: [
      ["Neck flexion", "4", "4"],
      ["Deltoid (C5)", "4", "4"],
      ["Biceps (C5–6)", "4", "4"],
      ["Triceps (C7)", "4", "4"],
      ["Wrist extensors (C6–7)", "4", "4"],
      ["Finger extensors (C7)", "4", "4"],
      ["Finger spread, first dorsal interosseous (T1)", "4−", "4−"],
      ["Hip flexion, iliopsoas (L2–3)", "3", "3"],
      ["Hip extension, gluteus maximus (L5–S1)", "3+", "3+"],
      ["Knee flexion, hamstrings (L5–S1)", "4−", "4−"],
      ["Knee extension, quadriceps (L3–4)", "3+", "3+"],
      ["Ankle dorsiflexion, tibialis anterior (L4–5)", "2", "2"],
      ["Big toe extension (L5)", "2", "2"],
      ["Plantar flexion, gastrocnemius (S1)", "4−", "4−"]
    ]
  },
  mrcsum: {
    cols: ["Movement", "Right", "Left"],
    rows: [
      ["Shoulder abduction", "4", "4"],
      ["Elbow flexion", "4", "4"],
      ["Wrist extension", "4", "4"],
      ["Hip flexion", "3", "3"],
      ["Knee extension", "3", "3"],
      ["Ankle dorsiflexion", "2", "2"],
      ["<b>Sum: 40 of 60</b>", "<b>20</b>", "<b>20</b>"]
    ]
  },
  reflex: {
    cols: ["", "Right", "Left"],
    rows: [
      ["Jaw jerk", "normal", ""],
      ["Biceps (C5–6)", "trace", "trace"],
      ["Brachioradialis (C6)", "0", "0"],
      ["Triceps (C7)", "0", "0"],
      ["Knee (L3–4)", "0", "0"],
      ["Ankle (S1)", "0", "0"],
      ["Abdominal, upper and lower", "present", "present"],
      ["Plantar", "no movement", "no movement"]
    ]
  }
},

dispo: {
  phase: 2, step: "Decide where he sleeps tonight",
  q: "It is 16:50. The spinal fluid is back and it is normal: 2 cells, protein 38 mg/dL. The saturation is 98%. The bed office calls: “If the tap is normal, can he go to observation?” On the other side of the sheet: he cannot rise from a chair, his face and neck are weak, he coughed on water, his pressure drops when he sits, and his vital capacity was 2.5 L at 14:00 and 2.3 L at 16:45. The neuro ICU is holding its last bed for you until five. Where does he sleep tonight?",
  options: [
    { id: "home", label: "Home, nerve studies on Tuesday", detail: "What the emergency department asked for. Naomi watches him and brings him back if he gets worse.",
      then: "Naomi sits beside him all night. On Saturday at ten he can no longer lift his head or clear his throat, and she calls the same ambulance crew. They carry him down three floors while one of them holds a mask on his face. The tube goes in at the front door, with the drugs of the emergency bag." },
    { id: "obs", label: "Observation unit, continuous pulse oximetry", detail: "Alarm at 92%. Neurology sees him again in the morning.", inpatient: true,
      then: "The oximeter reads 98% at midnight, at four and at eight. Nobody there can measure a breath. When the alarm sounds for the first time, late on Saturday morning, everything has to happen within minutes." },
    { id: "floor", label: "Neurology floor", detail: "Vital capacity every 4 to 6 hours, oximetry in between, neurology on call.", inpatient: true,
      then: "The floor measures 1.9 liters at midnight and 1.7 at four, and calls. The number is right and the call is right. The last bed in the neuro ICU was given away at five in the afternoon, and he waits for the next one with a nurse who has five other patients." },
    { id: "icu", label: "Neuro ICU", detail: "Vital capacity and MIP every 3 to 4 hours, telemetry, arterial line, airway team told in advance.", inpatient: true },
    { id: "tube", label: "Intubate now, then ICU", detail: "Do it in the emergency department while it is calm.", inpatient: true,
      then: "The tube goes in without trouble. He has not called his daughter, nobody has practiced with him how he will say yes and no, and he lies on the machine 18 hours before he needs it. In a small trial nine of 25 people who waited never needed one[@Melone2020]." }
  ],
  actual: "icu",
  reveal: `<p>Whatever you chose, the case goes on with what the team did. <b>What happened:</b> the <b>neuro ICU</b> took him at 17:05, and he was in bed 6 at 17:30. The reasons on the form: fast progression, a weak throat and cough, a falling vital capacity, and wide swings of blood pressure. All four are on the published list of reasons for intensive care[@Leonhard2019].</p>
<ul>
<li><b>Home:</b> three simple items (two days from weakness to admission, a weak face, an MRC sum of 40) give him 5 of 7 points. In that band 65% needed a ventilator within a week[@Leonhard2019]. He lives on the third floor with his wife and a six-year-old, and there is a muscle relaxant on the night table.</li>
<li><b>Observation with oximetry:</b> the alarm would not have sounded. The saturation stays normal while the muscles fail, and the classical signs of distress come too late to guide anyone[@Orlikowski2004].</li>
<li><b>Floor:</b> defensible in some hospitals for a patient who is stable, swallows and has a steady pressure. He is none of these, and somebody has to be there when the number falls at four in the morning.</li>
<li><b>Tube now:</b> too early. He moves 35, then 32 mL/kg, talks, and has decisions to make. The lines to watch are 20 mL/kg, MIP 30, MEP 40, or a fall of 30% in any of them[@Lawn2001].</li>
<li><b>The normal spinal fluid changes nothing.</b> It was taken to look for cells. On the first day the protein is raised in only about half of people with this illness[@Fokke2014].</li>
</ul>
<p><b>What a late tube costs:</b> in one hospital over 20 years, 36 people with this illness were intubated by plan and seven in an emergency. The one who had stopped breathing was left with brain damage from lack of oxygen[@Wijdicks2003].</p>`
},

dx: {
  title: "Guillain-Barré syndrome after Campylobacter jejuni enteritis, with failure of the breathing muscles, weak face and throat, and unstable autonomic nerves",
  bullets: [
    "<b>Where:</b> nerve roots and nerves, everywhere at once. Legs, arms, trunk, neck, throat and face weak on both sides, reflexes gone, no level, normal sphincter. Weakness began two days before he came and reached its lowest point on Day 5, seven days in. In a series of adults 80% reached it within two weeks and 97% within four[@Fokke2014].",
    "<b>Spinal fluid:</b> protein 38 mg/dL on Day 0 and 168 on Day 9, with 2 and 3 cells. On the first day it is raised in about half[@Fokke2014 @Lu2026]. The first tap was there to look for cells, not to confirm.",
    "<b>Nerve conduction, day 5 of weakness:</b> F waves and H reflexes absent, long distal latencies, partial block in the median and fibular nerves, sural response spared: the demyelinating form (AIDP) by the Hadden criteria. Two sets of criteria disagree in about a third of studies[@Arends2024], and the type does not change the treatment.",
    "<b>MRI on Day 3:</b> smooth enhancement of the cauda equina roots, seen in 20 of 24 people in one series[@Gorson1996]. Compatible, not proof.",
    "<b>Trigger:</b> <i>Campylobacter jejuni</i> in a stool sample taken 19 days after the diarrhea began, and anti-GM1 IgG. The bacterium can be found for a few weeks after the symptoms stop[@Bloomfield2017]. Both results explain. Neither changes what you do.",
    "<b>Diagnostic certainty:</b> Brighton level 1, the highest, from Day 9 on: typical weakness, lost reflexes, one course with a plateau, few cells with raised protein, typical nerve conduction, nothing better to explain it[@Fokke2014].",
    "<b>Risk at the door:</b> EGRIS 5 of 7, the high-risk band. In that band 65% were ventilated within a week[@Leonhard2019]. mEGOS 6 of 9 on admission and 11 of 12 on Day 7: a slow recovery was to be expected[@Papri2022].",
    "<b>Treatment:</b> immunoglobulin 0.4 g/kg a day for five days, equal to plasma exchange[@Hughes2014]. No steroids[@Hughes2016], no second course[@Walgaard2021], no exchange after immunoglobulin[@vanDoorn2023]. The rest was intensive care done on time.",
    "<b>Outcome:</b> 26 days on a ventilator, home on Day 75, ten meters without a cane at four months. At one year he works, and runs, slowly, beside a bicycle without training wheels."
  ],
  source: "Composite teaching case written for this conference; not a real patient. The name, MRN and portrait are fictional. Clinical values follow published series where these exist; the others are teaching values. Origin and license of the scans: see the source key."
},

/* the neck and the chest alone, cut from the picture of the whole spine (work/gbs/r2), for the reports of the cervical and the thoracic spine */
images: {
  k_spine2_neck: { src: "img/k_spine2_neck.webp", cap: "Cervical spine, hospital day 3. a, T2 and b, T1 after gadolinium: normal cord.", credit: "Neck and chest level: OpenNeuro ds005616 (Molinier et al.), doi:10.18112/openneuro.ds005616.v1.1.7, CC0 (volunteer sub-unfPain001) · <b>modified for teaching</b>", pre: { cap: "Cervical spine, hospital day 3. a, T2. b, T1 after gadolinium." } },
  k_spine2_cord: { src: "img/k_spine2_cord.webp", cap: "Neck and chest level, hospital day 3. a, T2 and b, T1 after gadolinium from C1 to T11: normal cord.", credit: "Neck and chest level: OpenNeuro ds005616 (Molinier et al.), doi:10.18112/openneuro.ds005616.v1.1.7, CC0 (volunteer sub-unfPain001) · <b>modified for teaching</b>", pre: { cap: "Neck and chest level, hospital day 3. a, T2. b, T1 after gadolinium." } }
},

refs: {
  Bloomfield2017: {
    pmid: "29099940", doi: "10.1093/infdis/jix561", au: ["Bloomfield SJ", "Midwinter AC", "Biggs PJ"], n: 10,
    title: "Long-term Colonization by Campylobacter jejuni Within a Human Host: Evolution, Antimicrobial Resistance, and Adaptation",
    j: "J Infect Dis", y: 2017, v: "217", i: "1", p: "103-111"
  }
}
});
