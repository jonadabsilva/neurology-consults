/* The chart of case nmdar, "She isn't herself". Fictional teaching case. Every number agrees with dossiers/nmdar.facts.md; change it there first.
   Before phase 5 no text here uses a word from the spoilers list.
   Hours: nothing here knows more than its own hour. A row that belongs to a later hour of its phase waits for its step (after). */
CASEPACK({ id: "nmdar", rev: 5,

spoilers: ["NMDA", "NMDAR", "anti-NMDA", "anti-NMDAR", "GluN1", "teratoma", "dermoid"],
footer: "Consult · Psychiatry unit",

row: {
  bed: "6 East 14", title: "She isn’t herself",
  cc: "We think NMS plus a lowered seizure threshold. Otherwise medically cleared. Please advise which antipsychotic is safest.",
  from: "Psychiatry", urgency: "Urgent", paged: "10:30", setting: "Psychiatry", minutes: 49,
  topic: "Anti-NMDA receptor encephalitis with an ovarian teratoma",
  lesson: "A first psychosis that comes on over days with fever, frozen posture, strange mouth movements, swinging blood pressure or a seizure is an inflamed brain until spinal fluid and EEG say otherwise. A normal MRI does not end the search.",
  objectives: [
    "Name the signs that turn a psychiatric presentation into a neurological one",
    "Order the tests that settle it, and say what a normal result does not exclude",
    "Decide when to treat before the last answer is in, and explain a long recovery to a family"
  ],
  level: "Core"
},

patient: {
  name: "Aaliyah Brooks", initials: "A. B.", age: "23 y", sex: "F", pronoun: "she", race: "Black / African American", hand: "right", weight: "61 kg", kg: 61, height: "168 cm", bmi: "21.6",
  allergies: "None known", code: "Full", pcp: "Student health service", job: "Third-year nursing student", mrn: "TC-0007", dob: "",
  portrait: "img/portrait.svg", portraitCredit: "Illustration made for this case; not a photo of a real person.",
  look: { tone: 0.12, iris: "brown", hair: "black", age: 23 },
  cc: "Psychosis, stiffness, fever, seizure"
},

phases: [
  { label: "Psychiatry", sub: "History, examination, what is already back", location: "Psychiatry · 6 East, room 14", encounter: "Inpatient psychiatry, day 6", attending: "Psychiatry", when: "Day 0 · 11:00" },
  { label: "Neurology", sub: "Day 0 12:40 to Day 1 17:00: scan, spinal fluid, EEG, a decision", location: "Neurology floor · room 12", encounter: "Inpatient, transferred", attending: "Neurology", when: "Day 1 · 17:00", open: { tab: "notes", note: "n-neuro" } },
  { label: "Second night", sub: "Day 1 evening to Day 2 22:00: treatment has begun", location: "Neurology floor · room 12", encounter: "Inpatient", attending: "Neurology", when: "Day 2 · 22:00", open: { tab: "notes", note: "n-day1" } },
  { label: "ICU", sub: "Day 3 and Day 4", location: "Neuro ICU · bed 7", encounter: "Intensive care", attending: "Neurocritical care", when: "Day 4 · 17:00", open: { tab: "notes", note: "n-icu" } },
  { label: "Answer", sub: "Day 9 to month 8: answer and recovery", location: "Neuro ICU, then rehabilitation and clinic", encounter: "Inpatient, then outpatient", attending: "Neurology", when: "Day 9 · 11:20", open: { tab: "notes", note: "n-day9" } }
],

consult: {
  time: "Day 0 · 10:30", from: "Psychiatry", urgency: "Urgent (seen within 1 h)",
  reason: "“23F first-break psychosis, day 6 of admission. Got stiff and febrile after haloperidol, then had a seizure this morning. CT head normal. We think NMS plus a lowered seizure threshold. Otherwise medically cleared.”",
  question: "“Please advise which antipsychotic is safest.”"
},

handoff: {
  time: "Day 0 · 10:45", from: "Day charge nurse, 6 East",
  note: "“Room 14. The seizure was at 07:40, about two minutes. She has an IV in the left forearm from the rapid response team. Nothing by mouth since then, she drools and I don’t trust her swallow. She is here on an emergency certificate. Her mother and brother drove down from Hartford and are in the family room. We have no heart monitors on this unit. The resident would like to restart something for the psychosis today, that is why they called you.”"
},

vitals: [
  { t: "Day 0 10:00 (psychiatry’s set)", T: "37.9 °C", HR: "122", BP: "164/98", RR: "18", SpO2: "97% RA" },
  { t: "Day 0 10:55 (your first set)", T: "37.9 °C", HR: "126", BP: "168/102", RR: "20", SpO2: "97% RA", after: "ge-vit", more: [["Glucose", "102 mg/dL"], ["GCS", "12 (E4 V3 M5)"]] },
  { t: "Day 0 11:20 (nobody touching her)", T: "37.9 °C", HR: "58", BP: "96/54", RR: "12", SpO2: "97% RA", after: "ge-vit2", more: [["GCS", "12 (E4 V3 M5)"]] },
  { t: "Day 0 14:00", T: "37.8 °C", HR: "96", BP: "132/80", RR: "15", SpO2: "97% RA", phase: 2, after: "p-mri", more: [["GCS", "11 (E4 V2 M5)"], ["Bush-Francis", "17"]] },
  { t: "Day 0 20:00", T: "37.7 °C", HR: "112", BP: "146/90", RR: "16", SpO2: "96% RA", phase: 2, after: "p-eeg", more: [["GCS", "12 (E4 V3 M5)"], ["Bush-Francis", "18"]] },
  { t: "Day 1 08:00", T: "37.6 °C", HR: "64", BP: "102/60", RR: "13", SpO2: "95% RA", phase: 2, after: "p-eeg", more: [["GCS", "11 (E4 V2 M5)"], ["Bush-Francis", "16"]] },
  { t: "Day 1 16:00", T: "37.7 °C", HR: "110", BP: "148/90", RR: "16", SpO2: "96% RA", phase: 2, after: "p-dispo", more: [["GCS", "11 (E4 V2 M5)"], ["Bush-Francis", "18"]] },
  { t: "Day 1 17:30 (before treatment)", T: "37.8 °C", HR: "118", BP: "152/94", RR: "17", SpO2: "96% RA", phase: 2, after: "p-count", more: [["Glucose", "112 mg/dL"], ["GCS", "11 (E4 V2 M5)"], ["Bush-Francis", "18"]] },
  { t: "Day 2 22:00", T: "38.2 °C", HR: "134", BP: "176/104", RR: "11", SpO2: "93%, 2 L", phase: 3, more: [["GCS", "10 (E3 V2 M5)"], ["Bush-Francis", "20"]] },
  { t: "Day 3 02:40 (rapid response)", T: "38.0 °C", HR: "34", BP: "78/40", RR: "6", SpO2: "74%", phase: 4, after: "p-night", more: [["Glucose", "164 mg/dL"], ["GCS", "7 (E2 V1 M4)"]] },
  { t: "Day 3 04:30 (ventilated)", T: "37.9 °C", HR: "92", BP: "108/64", RR: "16", SpO2: "98%, FiO₂ 0.40", phase: 4, after: "p-icu", more: [["Ventilator", "rate set to 16"]] },
  { t: "Day 4 08:00", T: "38.4 °C", HR: "106", BP: "138/84", RR: "16", SpO2: "97%, FiO₂ 0.35", phase: 4, after: "p-pelvis", more: [["Ventilator", "rate set to 16"], ["Bush-Francis", "19"]] },
  { t: "Day 4 15:40", T: "39.1 °C", HR: "128", BP: "182/108", RR: "16", SpO2: "98%, FiO₂ 0.35", phase: 4, after: "p-storm", more: [["Ventilator", "rate set to 16"], ["Glucose", "198 mg/dL"]] },
  { t: "Day 6 13:00 (after surgery)", T: "37.8 °C", HR: "96", BP: "128/76", RR: "16", SpO2: "99%, FiO₂ 0.35", phase: 5, more: [["Ventilator", "rate set to 16"]] },
  { t: "Day 9 08:00", T: "37.6 °C", HR: "104", BP: "142/88", RR: "16", SpO2: "98%, FiO₂ 0.30", phase: 5, more: [["Ventilator", "rate set to 16"], ["Bush-Francis", "17"]] },
  { t: "Day 14 08:00", T: "37.3 °C", HR: "98", BP: "136/82", RR: "14", SpO2: "98%, FiO₂ 0.30", phase: 5, after: "p-day14", more: [["Ventilator", "rate set to 14"], ["GCS", "9T (E4 V1T M4)"], ["Bush-Francis", "15"]] },
  { t: "Day 35 10:00", T: "36.9 °C", HR: "82", BP: "118/72", RR: "14", SpO2: "98%, collar 0.28", phase: 5, after: "p-35", more: [["GCS", "11T (E4 V1T M6)"], ["Bush-Francis", "5"]] },
  { t: "Day 63 08:00", T: "36.7 °C", HR: "76", BP: "112/68", RR: "14", SpO2: "99% RA", phase: 5, after: "p-back", more: [["GCS", "14 (E4 V4 M6)"], ["Bush-Francis", "1"]] },
  { t: "Month 8, clinic", T: "36.6 °C", HR: "68", BP: "110/68", RR: "14", SpO2: "99% RA", phase: 5, after: "p-clinic", more: [["Bush-Francis", "0"]] }
],

dxCodes: [
  { n: "Psychosis, first episode", code: "F29" },
  { n: "Neuroleptic malignant syndrome, suspected", code: "G21.0" },
  { n: "Seizure, new", code: "R56.9" },
  { n: "Fever", code: "R50.9" },
  { n: "Creatine kinase elevated", code: "R74.8" },
  { n: "Catatonia", code: "F06.1", after: "ca-score" },
  { n: "Delirium", code: "R41.0", after: "cr-cam" },
  { n: "Acute encephalopathy, cause to be found", code: "G93.40", phase: 2 },
  { n: "Encephalitis, no infection found", code: "G04.90", phase: 3 },
  { n: "Acute respiratory failure with hypercapnia", code: "J96.02", phase: 4 },
  { n: "Anti-NMDA receptor encephalitis", code: "G04.81", phase: 5 },
  { n: "Mature cystic teratoma, left ovary", code: "D27.1", phase: 5, after: "p-dx" }
],

flowsheets: [
  {
    id: "fs-unit", phase: 1, title: "6 East day sheet, Day −6 to Day 0",
    cols: ["Day", "Highest T (°C)", "Heart rate, range", "Blood pressure, range", "Slept (h)", "Haloperidol (mg)", "CK (U/L)", "Behavior and meals, as charted"],
    rows: [
      ["Day −6 (Wed)", "37.4", "72–118", "108/62–148/94", "1", "0", "", "Pressured, then stops mid-sentence.<br>Says the milk is poisoned."],
      ["Day −5 (Thu)", "37.2", "76–124", "112/68–156/92", "2", "15", "", "Refuses tablets. Ran for the door 10:30.<br>Ate one sealed yogurt."],
      ["Day −4 (Fri)", "37.1", "70–108", "104/60–138/86", "3", "15", "", "Quieter. Short answers. Two yogurts."],
      ["Day −3 (Sat)", "37.5", "68–116", "106/64–146/90", "4", "15", "", "Arms stiff. Benztropine 20:00.<br>Chewing, no gum found."],
      ["Day −2 (Sun)", "38.4", "64–132", "98/58–158/96", "0", "10, held", "1,240", "Silent, eyes open all night.<br>Held a cup in the air for minutes."],
      ["Day −1 (Mon)", "37.8", "56–128", "94/52–164/98", "3", "0", "985", "Repeats staff’s words. Drools.<br>Bed wet. Nothing eaten."],
      ["Day 0 to 10:30", "37.9", "62–138", "102/60–172/98", "1", "0", "610", "Seizure 07:40."]
    ],
    chart: {
      kind: "line", x: ["Day −6", "Day −5", "Day −4", "Day −3", "Day −2", "Day −1", "Day 0"], ylab: "Heart rate", unit: "per minute", yMin: 40, yMax: 150,
      series: [{ name: "Highest", y: [118, 124, 108, 116, 132, 128, 138], color: "navy" }, { name: "Lowest", y: [72, 76, 70, 68, 64, 56, 62], color: "blue" }],
      marks: [{ x: "Day −5", label: "Haloperidol starts" }, { x: "Day −2", label: "Haloperidol held" }]
    },
    note: "Ranges come from four to six cuff readings a day. The unit has no continuous monitoring."
  },
  {
    id: "fs-hour", phase: 1, after: "ge-vit2", title: "First half hour at the bedside, before any drug",
    cols: ["Time", "Heart rate", "Blood pressure", "Resp. rate", "SpO₂", "T (°C)", "What was going on"],
    rows: [
      ["10:55", "126", "168/102", "20", "97%", "37.9", "You introduce yourself. Her mother holds her hand."],
      ["11:05", "118", "154/94", "18", "97%", "", "Catatonia examination."],
      ["11:15", "71", "104/60", "13", "96%", "", "Nobody touching her."],
      ["11:20", "58", "96/54", "12", "97%", "37.9", "Nobody touching her. Two pauses in breathing, 8 and 11 seconds."],
      ["11:30", "88", "118/72", "16", "97%", "", "Mother speaks to her."]
    ],
    chart: {
      kind: "line", x: ["10:55", "11:05", "11:15", "11:20", "11:30"], ylab: "Heart rate and systolic pressure", yMin: 40, yMax: 180,
      series: [{ name: "Systolic", y: [168, 154, 104, 96, 118], color: "navy" }, { name: "Heart rate", y: [126, 118, 71, 58, 88], color: "blue" }]
    },
    note: "No lorazepam, no blood pressure drug and no fluid had been given before 11:30."
  },
  {
    id: "fs-neuro", phase: 2, after: "p-mri", rowAfter: { 1: "p-eeg", 5: "p-us", 6: "p-dispo" }, title: "Neuro checks, neurology floor",
    cols: ["Time", "Eyes", "Verbal", "Motor", "GCS", "Bush-Francis", "Speech", "Mouth and hands", "Longest pause in breathing (s)", "End-tidal CO₂ (mmHg)"],
    rows: [
      ["Day 0 14:00", "4", "2", "5", "11", "17", "Hums", "Constant", "9", "42"],
      ["Day 0 20:00", "4", "3", "5", "12", "18", "Repeats last word", "Constant", "11", "44"],
      ["Day 1 01:00", "3", "1", "5", "9", "", "None, asleep", "Few, asleep", "14", "47"],
      ["Day 1 04:00", "3", "2", "5", "10", "", "Moans", "Returning", "13", "46"],
      ["Day 1 08:00", "4", "2", "5", "11", "16", "Hums", "Constant", "10", "44"],
      ["Day 1 12:00", "4", "2", "5", "11", "", "Hums", "Constant, teeth grinding", "12", "45"],
      ["Day 1 16:00", "4", "2", "5", "11", "18", "None", "Constant", "14", "47"]
    ],
    chart: {
      kind: "line", x: ["14:00", "20:00", "01:00", "04:00", "08:00", "12:00", "16:00"], ylab: "Longest pause in breathing per check", unit: "seconds", yMin: 0, yMax: 20,
      series: [{ name: "Pause", y: [9, 11, 14, 13, 10, 12, 14], color: "blue" }], marks: [{ x: "01:00", label: "Asleep" }]
    },
    note: "Capnography by nasal cannula. Plan of Day 0: call for a pause over 20 seconds, carbon dioxide over 55 mmHg, a pulse under 45 or another seizure."
  },
  {
    id: "fs-ivig", phase: 3, title: "Infusion record, first evening of treatment (Day 1)",
    cols: ["Time", "Infusion", "Rate (mL/h)", "T (°C)", "Heart rate", "Blood pressure", "Glucose (mg/dL)", "Remarks"],
    rows: [
      ["17:30", "None", "", "37.8", "118", "152/94", "112", "Consent signed by her mother.<br>Screening blood drawn 17:10."],
      ["18:00", "Methylprednisolone<br>1,000 mg in 250 mL", "167", "37.8", "116", "150/92", "", "Runs over 90 minutes."],
      ["19:30", "Finished", "", "37.7", "104", "146/88", "168", "No flushing, no change in rhythm."],
      ["20:00", "Immune globulin 10%,<br>24.4 g = 244 mL", "30", "37.7", "102", "144/86", "", "0.5 mL/kg/h for the first half hour."],
      ["20:30", "Immune globulin", "61", "37.8", "106", "148/90", "", "1 mL/kg/h."],
      ["21:00", "Immune globulin", "110", "37.8", "108", "152/92", "174", "1.8 mL/kg/h, kept there: she cannot<br>move and took estrogen until last week."],
      ["22:00", "Immune globulin", "110", "37.9", "112", "162/98", "", "No rash, no rigors, urine 90 mL/h."],
      ["22:50", "Finished", "", "37.9", "110", "158/94", "186", "Calves soft.<br>Next dose Day 2, 20:00."]
    ],
    note: "The label sets a maximum below 2 mL/kg/h for patients at risk of thrombosis."
  },
  {
    id: "fs-breath2", phase: 3, title: "Breathing, Day 0 to Day 2",
    cols: ["Time", "Resp. rate", "SpO₂", "Oxygen", "End-tidal CO₂ (mmHg)", "Longest pause (s)", "Remarks"],
    rows: [
      ["Day 0 14:00", "15", "97%", "Room air", "42", "9", ""],
      ["Day 0 20:00", "16", "96%", "Room air", "44", "11", ""],
      ["Day 1 08:00", "13", "95%", "Room air", "44", "10", ""],
      ["Day 1 16:00", "16", "96%", "Room air", "47", "14", ""],
      ["Day 2 06:00", "13", "95%", "Room air", "47", "15", ""],
      ["Day 2 14:00", "12", "94%", "Room air", "49", "16", "Ultrasound: both halves of the diaphragm move."],
      ["Day 2 22:00", "11", "93%", "2 L", "53", "18", "Neurology called. No bed free in intensive care."]
    ],
    chart: {
      kind: "line", x: ["D0 14:00", "D0 20:00", "D1 08:00", "D1 16:00", "D2 06:00", "D2 14:00", "D2 22:00"], ylab: "End-tidal carbon dioxide", unit: "mmHg", yMin: 34, yMax: 60,
      bands: [{ from: 35, to: 45, label: "Normal" }], series: [{ name: "CO₂", y: [42, 44, 44, 47, 47, 49, 53], color: "navy" }]
    },
    note: "Agreed with intensive care on Day 1: call for a pause over 20 seconds, carbon dioxide over 55 mmHg, a pulse under 45 or another seizure."
  },
  {
    id: "fs-breath", phase: 4, after: "p-night", rowAfter: { 3: "p-icu", 4: "p-pelvis" }, title: "Breathing, the night of Day 3 and after",
    cols: ["Time", "Her own rate", "Set rate", "SpO₂", "Oxygen", "CO₂ (mmHg)", "pH", "Longest pause (s)", "What happened"],
    rows: [
      ["Day 3 00:00", "", "", "", "2 L", "", "", "", "Lorazepam 2 mg given, as ordered."],
      ["Day 3 02:31", "8", "", "84%", "Room air,<br>cannula off", "71 arterial", "7.21", "22", "End-tidal reads 62.<br>Her nurse asks for a blood gas."],
      ["Day 3 02:40", "6", "", "74%", "Room air", "", "", "34", "HR 34, 78/40. Bag and mask,<br>atropine 1 mg 02:44, tube 02:58."],
      ["Day 3 04:30", "0", "16", "98%", "FiO₂ 0.40", "41 arterial", "7.39", "", "Tidal volume 420 mL, PEEP 5."],
      ["Day 4 07:30", "3", "16", "97%", "FiO₂ 0.35", "56 end-tidal", "", "26", "Trial of her own breathing, propofol<br>off 2 hours: stopped after 4 min."]
    ],
    chart: {
      kind: "line", x: ["D2 06:00", "D2 14:00", "D2 22:00", "D3 02:31", "D3 04:30", "D4 trial"], ylab: "Carbon dioxide", unit: "mmHg", yMin: 30, yMax: 80,
      bands: [{ from: 35, to: 45, label: "Normal" }], series: [{ name: "CO₂", y: [47, 49, 53, 71, 41, 56], color: "navy" }], marks: [{ x: "D3 04:30", label: "Ventilator" }]
    },
    note: "Room-air gas at Day 3 02:31: pH 7.21, PaCO₂ 71, PaO₂ 55, bicarbonate 28. The gradient between alveolus and artery is about 6 mmHg: the lungs work, the drive to breathe does not."
  },
  {
    id: "fs-breath5", phase: 5, rowAfter: { 3: "p-35" }, title: "Breathing, Day 6 to Day 33",
    cols: ["Time", "Her own rate", "Set rate", "SpO₂", "Oxygen", "End-tidal CO₂ (mmHg)", "Longest pause (s)", "What happened"],
    rows: [
      ["Day 6 14:00", "0", "16", "99%", "FiO₂ 0.35", "39", "", "Back from the operating room."],
      ["Day 8 07:30", "4", "16", "98%", "FiO₂ 0.30", "54", "22", "Second trial, stopped after 6 min.<br>Lungs clear, cough strong."],
      ["Day 9 08:00", "2", "16", "98%", "FiO₂ 0.30", "40", "", "No trial today."],
      ["Day 28 10:00", "14", "none", "97%", "Collar 0.30", "43", "8", "Six hours a day through the collar."],
      ["Day 33 10:00", "14", "none", "98%", "Collar 0.28", "41", "none", "First full day and night without the ventilator."]
    ],
    note: "Collar: moist oxygen that flows past the opening of the tracheostomy tube. She breathes by herself."
  },
  {
    id: "fs-storm", phase: 4, after: "p-pelvis", rowAfter: { 1: "p-talk" }, title: "Autonomic record, ICU Day 3 and Day 4",
    cols: ["Day", "Heart rate, low to high", "Blood pressure, low to high", "Highest T (°C)", "Spells", "What set them off", "What was done"],
    rows: [
      ["Day 3", "34–138", "78/40–168/98", "38.6", "4", "6.4 s sinus pause at 02:40,<br>then turning", "Atropine once. Norepinephrine<br>until 09:40. Pacing pads on."],
      ["Day 4 to 17:00", "52–142", "96/54–186/110", "39.1", "5", "Suction, bath, trip to MRI", "Cooling blanket. Midazolam.<br>No beta-blocker."]
    ],
    note: "A spell: heart rate or systolic pressure changes by more than a third within five minutes. Cultures of blood, urine and sputum from Day 3 and Day 4: no growth so far."
  },
  {
    id: "fs-storm5", phase: 5, title: "Autonomic record, ICU Day 3 to Day 8",
    cols: ["Day", "Heart rate, low to high", "Blood pressure, low to high", "Highest T (°C)", "Spells", "What set them off", "What was done"],
    rows: [
      ["Day 3", "34–138", "78/40–168/98", "38.6", "4", "6.4 s sinus pause at 02:40,<br>then turning", "Atropine once. Norepinephrine<br>until 09:40. Pacing pads on."],
      ["Day 4", "52–142", "96/54–186/110", "39.1", "7", "Suction, bath, trip to MRI", "Cooling blanket. Midazolam.<br>No beta-blocker."],
      ["Day 5", "38–136", "88/50–182/106", "38.7", "6", "4.8 s pause during suction,<br>on dexmedetomidine", "Dexmedetomidine stopped.<br>Oxygen before each suction."],
      ["Day 6", "46–124", "98/56–166/96", "38.1", "3", "Gas in the abdomen during<br>surgery, waking", "Gas pressure lowered,<br>glycopyrrolate. Fentanyl."],
      ["Day 7", "54–128", "94/54–172/100", "38.2", "4", "Turning", "Turned slowly by two nurses,<br>voice first."],
      ["Day 8", "56–122", "98/58–164/96", "37.9", "3", "None found", "Watched. No drug for spikes<br>under 15 minutes."]
    ],
    chart: {
      kind: "line", x: ["Day 3", "Day 4", "Day 5", "Day 6", "Day 7", "Day 8"], ylab: "Heart rate", unit: "per minute", yMin: 20, yMax: 150,
      series: [{ name: "Highest", y: [138, 142, 136, 124, 128, 122], color: "navy" }, { name: "Lowest", y: [34, 52, 38, 46, 54, 56], color: "blue" }]
    },
    note: "A spell: heart rate or systolic pressure changes by more than a third within five minutes. Cultures of blood, urine and sputum from Day 3 and Day 4 stayed negative."
  },
  {
    id: "fs-io3", phase: 3, title: "Intake, output and chemistry, Day 1 and Day 2",
    cols: ["Day", "In (mL)", "Out (mL)", "Balance (mL)", "Tube feed (kcal)", "Na", "K", "Phosphate", "Creatinine", "CK", "Peak glucose"],
    rows: [
      ["Day 1", "3,250", "2,600", "+650", "0", "139", "3.8", "2.9", "0.71", "540", "186"],
      ["Day 2 to 22:00", "2,850", "2,500", "+350", "80", "138", "3.6", "2.3 L", "0.70", "360", "204"]
    ],
    note: "Phosphate was low on the morning of Day 2, before the first feed: twelve days of almost no food, a steroid and insulin. It was replaced at 09:00. Tube feeding began at 18:00 with 20 mL an hour."
  },
  {
    id: "fs-io", phase: 4, after: "p-icu", rowAfter: { 2: "p-pelvis" }, title: "Intake, output and chemistry, Day 1 to Day 3",
    cols: ["Day", "In (mL)", "Out (mL)", "Balance (mL)", "Tube feed (kcal)", "Na", "K", "Phosphate", "Creatinine", "CK", "Peak glucose"],
    rows: [
      ["Day 1", "3,250", "2,600", "+650", "0", "139", "3.8", "2.9", "0.71", "540", "186"],
      ["Day 2", "3,100", "2,750", "+350", "120", "138", "3.6", "2.3 L", "0.70", "360", "204"],
      ["Day 3", "4,050", "2,300", "+1,750", "480", "140", "3.4 L", "2.0 L", "0.78", "290", "212"]
    ],
    note: "Phosphate was low before the first feed and fell further once feeding began (refeeding). Both salts were replaced, thiamine has been running since Day 0, and the rate stays at 20 mL an hour until they hold."
  },
  {
    id: "fs-io5", phase: 5, title: "Intake, output and chemistry, Day 1 to Day 6",
    cols: ["Day", "In (mL)", "Out (mL)", "Balance (mL)", "Tube feed (kcal)", "Na", "K", "Phosphate", "Creatinine", "CK", "Peak glucose"],
    rows: [
      ["Day 1", "3,250", "2,600", "+650", "0", "139", "3.8", "2.9", "0.71", "540", "186"],
      ["Day 2", "3,100", "2,750", "+350", "120", "138", "3.6", "2.3 L", "0.70", "360", "204"],
      ["Day 3", "4,050", "2,300", "+1,750", "480", "140", "3.4 L", "2.0 L", "0.78", "290", "212"],
      ["Day 4", "2,900", "3,050", "−150", "900", "139", "3.9", "2.6", "0.69", "172", "198"],
      ["Day 5", "2,850", "3,100", "−250", "1,300", "138", "4.0", "3.0", "0.66", "", "176"],
      ["Day 6", "2,400", "2,150", "+250", "0, surgery", "138", "4.1", "3.2", "0.68", "210", "141"]
    ],
    note: "Phosphate was low before the first feed and fell further once feeding began (refeeding). Phosphate and potassium were replaced, thiamine had been running since Day 0, and calories were raised over four days."
  },
  {
    id: "fs-later", phase: 5, after: "p-35", rowAfter: { 1: "p-back", 2: "p-clinic" }, title: "Vital signs, Day 35 to month 8",
    cols: ["When", "T (°C)", "Heart rate", "Blood pressure", "Resp. rate", "SpO₂", "GCS", "Bush-Francis"],
    rows: [
      ["Day 35 10:00", "36.9", "82", "118/72", "14", "98%, collar 0.28", "11T (E4 V1T M6)", "5"],
      ["Day 63 08:00", "36.7", "76", "112/68", "14", "99% RA", "14 (E4 V4 M6)", "1"],
      ["Month 8, clinic", "36.6", "68", "110/68", "14", "99% RA", "15", "0"]
    ]
  },
  {
    id: "fs-rec", phase: 5, rowAfter: { 1: "p-day14", 2: "p-35", 5: "p-back", 7: "p-clinic" }, title: "What came back, and when",
    cols: ["When", "Breathing", "Commands", "Speech", "Movements", "Bush-Francis", "mRS", "Remarks"],
    rows: [
      ["Day 9", "Ventilator", "None", "None", "Constant", "17", "5", "Antibody result"],
      ["Day 14", "Ventilator", "None", "None", "Constant", "15", "5", "First rituximab"],
      ["Day 21", "Ventilator", "None", "None", "Half the day", "13", "5", "Midazolam off"],
      ["Day 28", "Collar 6 h a day", "None", "None", "Minutes an hour", "9", "5", "Pulse and pressure<br>steady for four days"],
      ["Day 35", "Collar all day", "First one", "Mouths words", "Rare", "5", "5", "Squeezes Isaiah’s hand.<br>Last rituximab"],
      ["Day 47", "Speaking valve", "Two steps", "“Mama”", "None", "3", "5", "Sleeps 15 h a day,<br>cries and laughs easily"],
      ["Day 63", "No tube", "Three steps", "Short sentences", "None", "1", "4", "To rehabilitation"],
      ["Day 91", "Normal", "Normal", "Gaps for words", "None", "0", "3", "Home with her mother"],
      ["Month 3", "Normal", "Normal", "Fluent", "None", "0", "3", "Irritable, always hungry"],
      ["Month 6", "Normal", "Normal", "Fluent", "None", "0", "2", "Pelvic ultrasound normal"],
      ["Month 8", "Normal", "Normal", "Fluent", "None", "0", "2", "One course and the<br>simulation lab"]
    ],
    chart: {
      kind: "line", x: ["D0", "D2", "D9", "D14", "D21", "D28", "D35", "D47", "D63", "D91", "M6", "M8"], ylab: "Bush-Francis catatonia score", yMin: 0, yMax: 21,
      series: [{ name: "Score", y: [19, 20, 17, 15, 13, 9, 5, 3, 1, 0, 0, 0], color: "navy" }], marks: [{ x: "D14", label: "Rituximab" }]
    },
    note: "Breathing and blood pressure settled first, then the movements, then speech, then behavior and memory: roughly the reverse of the order in which they had gone."
  }
],

tabs: { mar: 1, timeline: 2, dispo: 2 },          // the decision quotes results of phase 2, so its tab stays closed until then
recorded: "As recorded between 10:50 and 11:58 on Day 0. What she says and shows later stands above, under its own hour.",

historyIntro: "Aaliyah cannot give a history today. Her mother Denise and her brother Isaiah are in the family room, her roommates Priya and Hannah are on speakerphone, and the night nurse has stayed on. A + marks a question that is often forgotten.",

history: [
  /* ---- how it started */
  {
    id: "hx-last", syn: "last well normal usual baseline onset start begin tempo when did it start", g: "How it started: mother and roommates", q: "When was she last completely herself?",
    a: "Denise: “New Year’s. She beat her brother at Scrabble and labeled my whole spice rack. She went back to school fine, she sent me a picture of her new stethoscope. That was the middle of January. By the first Sunday in February she was calling me four times in one day and I did not know who I was talking to.”",
    ev: ["h_tempo_days"]
  },
  {
    id: "hx-prodrome", syn: "flu infection fever cold virus headache prodrome sick before illness weeks before recent illness infected infections", g: "How it started: mother and roommates", q: "Was she ill in the weeks before the behavior changed?",
    a: "Hannah: “She had the flu, or something like it. It started on a Monday, two weeks ago yesterday. Headache, everything ached, 100.6 on our thermometer the next day (38.1 °C). She stayed in bed until that Friday. No cough. The COVID test was negative. We all had colds in January, so nobody thought about it again.”",
    ev: ["h_prodrome"], extra: true
  },
  {
    id: "hx-sleep", syn: "insomnia awake nights tired", g: "How it started: mother and roommates", q: "How has she been sleeping?",
    a: "Priya: “For three nights she didn’t, at all. That was the weekend after the flu and the Monday. She was vacuuming at four in the morning. She works nights sometimes and she’s a zombie afterward, and this was not that. She wasn’t even tired.”",
    ev: ["h_insomnia"]
  },
  {
    id: "hx-odd", syn: "first symptom behavior change writing wall strange", g: "How it started: mother and roommates", q: "What were the first odd things you noticed?",
    a: "Hannah: “She was writing on her bedroom wall with a whiteboard marker. First it was drug names for her pharmacology quiz, so it sort of made sense. Then it was our names with times next to them, like she was charting us.” Priya: “Her notes are color-coded. The wall was all one color and it went right over the light switch.”",
    ev: ["h_psychosis"]
  },
  {
    id: "hx-delus", syn: "delusion paranoia poison belief milk paranoid", g: "How it started: mother and roommates", q: "What did she believe was happening?",
    a: "Priya: “That we were putting something in the milk. She poured out a whole gallon. Then it was the water filter, then the toothpaste. She would only eat yogurt with the seal still on.”",
    ev: ["h_delusion"]
  },
  {
    id: "hx-halluc", syn: "hallucination voices visions singing hearing things", g: "How it started: mother and roommates", q: "Did she see or hear things that others did not?",
    a: "Hannah: “She kept asking who was singing. Nobody was. Once she told me there was a man in the dryer and she laughed, like she knew it was silly, and then she wouldn’t go into the laundry room.”",
    ev: ["h_halluc"]
  },
  {
    id: "hx-memory", syn: "forget forgetful lost amnesia confusion repeat question confused disoriented muddled mixed up", g: "How it started: mother and roommates", q: "How was her memory?",
    a: "Denise: “That Sunday she asked me what day my birthday dinner was. I told her. Twenty minutes later she called and asked me again. Four times.” Priya: “She studied the same heart chapter three nights in a row and didn’t know she had. On the Monday she got lost walking home from the library. She’s lived there two years.”",
    ev: ["h_memory"], extra: true
  },
  {
    id: "hx-speech", syn: "talk talking words echo mute language slurred", g: "How it started: mother and roommates", q: "Has her speech changed?",
    a: "Priya: “First it was fast. Then it got short. She’d start a sentence and stop, like the next word had gone. By the day she went in she was saying the last thing we said back to us. I’d say, ‘Do you want soup,’ she’d say, ‘want soup.’ I thought she was making fun of me.”",
    ev: ["h_speech_loss"], extra: true
  },
  {
    id: "hx-moves", syn: "movement chewing mouth tongue face lips twitch dyskinesia video before haloperidol phone", g: "How it started: mother and roommates", q: "Any unusual movements, and since when?",
    a: "Priya: “Her mouth. That started before the hospital. I have a video, I took it that Tuesday night to show her how strange she was being, which I feel awful about.” It is 20 seconds long, stamped the evening before she was admitted: Aaliyah hums at the kitchen table and chews. “I asked her if it was gum, and she opened wide and showed me. Nothing.”",
    ev: ["h_mouth_before_drug"], extra: true
  },
  {
    id: "hx-spell", syn: "seizure before earlier jerk staring blank episode twitching kettle", g: "How it started: mother and roommates", q: "Any blank spells, jerks or lost minutes before today?",
    a: "Hannah: “One thing. Monday last week she was waiting for the kettle and her left hand started jumping, the one with the mug in it. She was staring at the steam. Half a minute, maybe. I said, ‘Liyah, stop,’ and she didn’t look at me. Then she said she was tired and went to lie down. I thought it was too much coffee. I haven’t told anyone, nobody asked.”",
    ev: ["h_early_spell"], extra: true
  },
  {
    id: "hx-mood", syn: "depressed depression sad cry crying happy elated manic mania mood emotional labile laughing angry", g: "How it started: mother and roommates", q: "Was she sad, or unusually happy, in those days?",
    a: "Priya: “Neither, really. Fast. She laughed at things that weren’t funny, and a minute later she was furious about the milk. She cried once, that Tuesday, and she couldn’t tell me why.”"
  },
  {
    id: "hx-course", syn: "progress fluctuate worse better come and go progression since admission compared", g: "How it started: mother and roommates", q: "Did it come and go, or get worse every day?",
    a: "Denise: “Both. She could sound like herself for five minutes and I’d think, okay, she’s coming back. Then it would be gone. But every day was worse than the one before it.”",
    ev: ["h_fluctuates"]
  },
  {
    id: "hx-bus", syn: "admission emergency bus stop police ambulance barefoot certificate", g: "How it started: mother and roommates", q: "What happened on the day she was admitted?",
    a: "Hannah: “It was Wednesday, about five. She walked out with no shoes on, in February. Somebody called campus police because she was at the bus stop telling people the milk was poisoned. She had my phone number written on her arm.” An ambulance took her to the ED, and psychiatry admitted her that evening on an emergency certificate, a doctor’s paper that lets a hospital keep somebody for some days against their will."
  },

  /* ---- on the unit */
  {
    id: "hx-agit", syn: "agitation violent restraint first days injection aggressive", g: "On the psychiatry unit: nurses, resident, pharmacist", q: "Charge nurse: what were her first days here like?",
    a: "“Fast and scared. Not angry. On Thursday morning she wouldn’t take tablets because they were poison, and at half past ten she ran for the door. She got haloperidol and diphenhydramine in the thigh. After that it was haloperidol three times a day, and she got quiet, and honestly we were relieved.”",
    ev: ["h_agitation"]
  },
  {
    id: "hx-stiff", syn: "rigid stiffness rigidity fever temperature when started nms ck creatine kinase", g: "On the psychiatry unit: nurses, resident, pharmacist", q: "When did the stiffness and the fever begin?",
    a: "Charge nurse: “Saturday her arms were stiff when we changed her gown. Sunday she stopped talking. I came in at two and she was sitting up holding a cup out in front of her. Not drinking, just holding it. Her temperature was 38.4 and her heart rate 132. The weekend resident sent a CK and stopped the haloperidol. That’s the only real fever we’ve had.”",
    ev: ["h_intolerance", "h_fever"]
  },
  {
    id: "hx-doses", syn: "haloperidol olanzapine dose medication antipsychotic last dose when how much haldol neuroleptic given medicines medicine drugs received got here hospital unit", g: "On the psychiatry unit: nurses, resident, pharmacist", q: "Unit pharmacist: which antipsychotics exactly, how much, and when was the last dose?",
    a: "“Olanzapine 10 mg once, the night she came in. Haloperidol 5 mg three times a day from Thursday morning, eleven doses, 55 mg in all. For someone who has never had one, 15 mg a day is a lot. The last dose was Sunday at 14:00, so almost 45 hours ago. And you should know that as-needed haloperidol and as-needed prochlorperazine are both still active on her list.”",
    ev: ["h_intolerance"], extra: true
  },
  {
    id: "hx-after", syn: "since haloperidol stopped off drug worse better after stopping improvement", g: "On the psychiatry unit: nurses, resident, pharmacist", q: "What has she been like since the haloperidol was stopped?",
    a: "Night nurse: “Not better. Worse. On Saturday she still said ‘no’ and ‘water.’ Since Sunday evening she only gives you back your own words. The drooling is new. The thing with her fingers is new.” The resident, listening: “We thought it was early. NMS can take a week or two to settle.”",
    ev: ["h_worsen_off"], extra: true
  },
  {
    id: "hx-benz", syn: "benztropine cogentin lorazepam ativan response treatment helped", g: "On the psychiatry unit: nurses, resident, pharmacist", q: "Did anything loosen the stiffness?",
    a: "Charge nurse: “They tried benztropine, Saturday night and Sunday morning. No difference at all.” She has had no lorazepam or other sedative on the unit.",
    ev: ["h_no_benztropine"]
  },
  {
    id: "hx-today", syn: "today doing now right now present state condition this morning how is she", g: "On the psychiatry unit: nurses, resident, pharmacist", q: "Charge nurse: how is she today?",
    a: "“Since the seizure her eyes are open and she looks at nothing. Say something, and you get your last word back. She does not do what you ask. She drools, so I give her nothing by mouth. Her mother talks to her, and I could not tell you whether she hears it.”"
  },
  {
    id: "hx-nights", syn: "night breathing apnea pause stop breathing sleep nurse overnight", g: "On the psychiatry unit: nurses, resident, pharmacist", q: "Night nurse: tell me about her nights.",
    a: "“I’m glad somebody asked. She stops breathing. Not every time. I stood there with my watch at three this morning and counted twelve seconds, and then she just starts again. No snort, no struggle. I wrote ‘apnea?’ on the board at the station. The board gets wiped at seven.”",
    ev: ["h_breath_pauses"], extra: true
  },
  {
    id: "hx-swings", syn: "sweat sweating drool blood pressure pulse heart rate vital signs autonomic flushing", g: "On the psychiatry unit: nurses, resident, pharmacist", q: "Sweating, flushing, drooling, odd vital signs?",
    a: "Charge nurse: “Drooling since Sunday, we change the pillowcase every couple of hours. No big sweats. The blood pressure machine gives me a different answer every time. I’ve switched cuffs twice. Yesterday it was 164 over 98, then 94 over 52 an hour later, and she hadn’t moved.”",
    ev: ["x_dysaut", "x_sweat"]
  },
  {
    id: "hx-bladder", syn: "urine incontinence bowel wet stool toilet", g: "On the psychiatry unit: nurses, resident, pharmacist", q: "Bladder and bowels?",
    a: "Night nurse: “She wet the bed last night, and again with the seizure. Until the weekend she went by herself. Bowels moved on Sunday.”",
    ev: ["h_incontinence"]
  },
  {
    id: "hx-intake", syn: "eat eating drink food weight appetite nutrition swallow thin lost pounds", g: "On the psychiatry unit: nurses, resident, pharmacist", q: "What has she eaten and drunk?",
    a: "Charge nurse: “Sealed yogurt and juice boxes until Saturday. Since Sunday almost nothing, she holds it in her mouth.” Denise: “Her ring is loose. She’s been living on yogurt for ten days.”",
    ev: ["h_poor_intake"]
  },
  {
    id: "hx-safety", syn: "suicidal suicide self harm hurting herself others violence violent homicidal danger die dying kill", g: "On the psychiatry unit: nurses, resident, pharmacist", q: "Resident: has she talked about dying, or about hurting anybody?",
    a: "“No. We asked on Wednesday night. She did not want to die, and she did not want to hurt anyone. She was afraid of her roommates, and ten minutes later she asked the nurse whether they had eaten. Since Sunday she answers nothing, so somebody keeps her in sight.”"
  },
  {
    id: "hx-cleared", syn: "medically cleared workup tests done mri eeg spinal tap lumbar puncture so far", g: "On the psychiatry unit: nurses, resident, pharmacist", q: "Resident: what exactly does “medically cleared” cover?",
    a: "“Blood count, chemistry, TSH, drug screen, alcohol, a pregnancy test and an ECG in the ED last Wednesday, all fine. And the CT this morning. The neuro exam was ‘grossly nonfocal.’ No EEG, no spinal tap, no MRI. To be honest, nobody thought she needed them. A 23-year-old who thinks she’s being poisoned is usually ours.”",
    extra: true
  },

  /* ---- the seizure */
  {
    id: "hx-sz", syn: "seizure convulsion describe witness how long shaking stop by itself duration minutes generalized", g: "The seizure this morning: mental health technician", q: "What did you see?",
    a: "“I was doing the 7:30 round. She made a sound, like a grunt, and then she was shaking all over. I put her on her side and pulled the pillow. It was 7:40 on the wall clock and it stopped just before 7:42. She was gray. The rapid response team had oxygen on her two minutes after that.”",
    ev: ["h_seizure"]
  },
  {
    id: "hx-szfirst", syn: "seizure start focal onset arm head turn first side", g: "The seizure this morning: mental health technician", q: "What moved first?",
    a: "“First? Her left arm. It came up off the blanket by itself and started jerking, just the arm, and her head went around to the left, like someone had called her. Then everything. I told the doctor that, but I think they wrote ‘generalized.’”",
    ev: ["h_focal_sz"], extra: true
  },
  {
    id: "hx-szafter", syn: "postictal after seizure tongue bite woke", g: "The seizure this morning: mental health technician", q: "How was she in the half hour afterward?",
    a: "“Snoring at first. Eyes open a little after eight. She’d wet herself, and there was blood on the pillow from her tongue, the left side. They gave her oxygen, nothing else, it had stopped on its own. She didn’t come back to normal, but then she wasn’t normal before.”"
  },

  /* ---- other symptoms */
  {
    id: "hx-ha", syn: "headache neck stiffness photophobia vomiting light head pain", g: "Other symptoms", q: "Headache, stiff neck, light hurting her eyes?",
    a: "Priya: “Headache with the flu, that whole week, she kept the blinds down. After she stopped sleeping she never mentioned it again. I don’t know if it went away or if she just stopped telling us things.”",
    ev: ["h_prodrome"]
  },
  {
    id: "hx-focal", syn: "weak weakness numb vision diplopia gait walk balance", g: "Other symptoms", q: "Weakness, numbness, double vision, trouble walking?",
    a: "Hannah: “No. She walked to campus and back every day until she went in, it’s a mile each way. Her face was even. She never said she saw double.”",
    ev: ["x_nofocal"]
  },
  {
    id: "hx-abd", syn: "abdominal abdomen mass swelling pain belly porphyria constipation dark urine stomach nausea vomiting", g: "Other symptoms", q: "Belly pain, constipation, red or dark urine?",
    a: "Denise: “No belly pain. Not since she’s been on something for her cramps.” Priya: “We share one bathroom. We’d know.” The unit’s urine sample was clear and yellow.",
    ev: ["h_no_porphyria"], extra: true
  },
  {
    id: "hx-skin", syn: "rash ulcers joint pain hair lupus thyroid", g: "Other symptoms", q: "Rash, mouth ulcers, swollen joints, hair loss, racing heart or heat before this?",
    a: "Denise: “No. My sister has all of that, so I know what to look for.” No tremor, weight loss or heat intolerance in the fall.",
    ev: ["h_no_lupus_sx"]
  },

  /* ---- drugs and exposures */
  {
    id: "hx-drugs", syn: "drug marijuana cannabis cocaine amphetamine adderall ketamine pcp k2 spice substance recreational toxic", g: "Medicines, drugs and exposures", q: "Street drugs, cannabis, synthetic cannabinoids, study pills?",
    a: "Priya, once Denise has stepped out: “One gummy at New Year’s and she hated it. People in her study group take Adderall. Somebody gave her one in December and she gave it back, because the nursing home drug-tests. I’d tell you. I’m in pharmacy school, I’m not going to lie to you about a drug.”",
    ev: ["h_nodrug"]
  },
  {
    id: "hx-otc", syn: "over the counter supplement cold medicine cough syrup dextromethorphan herbal antidepressant", g: "Medicines, drugs and exposures", q: "Anything from the drugstore: cold remedies, sleep aids, supplements?",
    a: "Priya: “Nighttime cold syrup when she had the flu. Three doses, I measured them. It has dextromethorphan in it, I checked, but the last one was eleven days ago and the bottle is still two thirds full. Melatonin once. No supplements, no migraine pills, no antidepressant.”",
    ev: ["h_no_serotonergic"], extra: true
  },
  {
    id: "hx-pill", syn: "birth control contraceptive estrogen home medication list missing", g: "Medicines, drugs and exposures", q: "Is there a medicine missing from the hospital’s list?",
    a: "Hannah: “Her birth control. It’s on the shelf in the bathroom. She takes it every night when she does her teeth, for two years now. The last empty bubble is the Tuesday before she went in.” Levonorgestrel 0.1 mg with ethinyl estradiol 20 µg: a progestin and a low dose of estrogen. The unit’s list says “none.”",
    ev: ["h_ocp"], extra: true
  },
  {
    id: "hx-alcohol", syn: "alcohol drink benzodiazepine withdrawal", g: "Medicines, drugs and exposures", q: "Alcohol or sedatives, and did she stop anything suddenly?",
    a: "Hannah: “A hard seltzer at somebody’s birthday. She’s usually the one driving.” No benzodiazepines, no prescription sleeping pills, no opioids.",
    ev: ["h_no_withdrawal"]
  },
  {
    id: "hx-expo", syn: "exposure tick travel animal sick contact needle outdoors outside woods hiking camping", g: "Medicines, drugs and exposures", q: "Sick contacts, ticks, animals, travel, needlesticks?",
    a: "Priya: “Everybody had a cold in January. No trips except to her mom’s. No pets, the lease won’t let us. It’s February, there aren’t any ticks.” Denise: “If she’d stuck herself with a needle she would have called me from the parking lot.”",
    ev: ["h_no_exposure"]
  },
  {
    id: "hx-vacc", syn: "vaccinated vaccination vaccine immunized immunization shot booster", g: "Medicines, drugs and exposures", q: "Which vaccines has she had, and when was the last one?",
    a: "Denise: “All of them. The nursing school doesn’t let you near a patient otherwise.” Influenza in October, nothing since."
  },
  {
    id: "hx-home", syn: "carbon monoxide heating roommates sick apartment live lives living household housemates alone who", g: "Medicines, drugs and exposures", q: "Is anyone else in the apartment unwell? How is it heated?",
    a: "Hannah: “We’re both fine. It’s electric heat. The carbon monoxide alarm works, it went off in October because of the battery and we all ended up on the sidewalk in our pajamas.”",
    ev: ["h_no_exposure"], extra: true
  },

  /* ---- past and family */
  {
    id: "hx-pmh", syn: "cold sores herpes fever blister past medical history illness surgery head injury childhood epilepsy surgeries operations allergy allergies allergic", g: "Past health and family", q: "Past illnesses, head injury, seizures as a child?",
    a: "Denise: “Ear tubes when she was two. She broke her wrist on a trampoline. Never a seizure, not even with a fever, and that child had fevers.” No concussion, no meningitis, no cold sores, no allergies.",
    ev: ["h_no_epilepsy"]
  },
  {
    id: "hx-psych", syn: "psychiatric history depression bipolar schizophrenia mental family", g: "Past health and family", q: "Any mental illness before, in her or in the family?",
    a: "Denise: “Never. Not her, not me, not her father’s side. She gets the jitters before a big test, who doesn’t. They keep asking me about schizophrenia. There isn’t any.”",
    ev: ["h_nopsyhx"]
  },
  {
    id: "hx-fam", syn: "family history autoimmune lupus epilepsy relatives", g: "Past health and family", q: "What runs in the family?",
    a: "Denise: “Diabetes on my mother’s side, high blood pressure on mine. My sister Yvonne has lupus, in her kidneys too. She’s been on and off prednisone since before Aaliyah was born. No epilepsy. Nobody died young.”",
    ev: ["h_famauto"]
  },
  {
    id: "hx-gyn", syn: "ovarian cysts pelvis pain painful mass growth period menstrual cramps ovary cyst gynecologic ultrasound pelvic menstruation bleeding", g: "Past health and family", q: "Periods and gynecological history?",
    a: "Denise: “Cramps that put her on the bathroom floor, since she was fourteen. That’s what the pill is for. In her first year the clinic at school did an ultrasound and told her there was a little cyst and to come back in two months. I don’t think she ever went back. The pill fixed the cramps, and she was busy.”",
    ev: ["h_ovarian_cyst"], extra: true
  },
  {
    id: "hx-preg", syn: "pregnant pregnancy sexual partner boyfriend sex sexually active hiv risk std sti syphilis condom", g: "Past health and family", q: "Could she be pregnant? Is there a partner?",
    a: "Priya: “She’s been seeing Theo from the choir since November. They’re careful.” Nobody else, and no infection from a partner that she knows of. Her period came during the flu week. The urine test in the ED last Wednesday was negative."
  },
  {
    id: "hx-kids", syn: "fertility fertile child kids baby babies family planning wish wishes future", g: "Past health and family", q: "Does she hope to have children one day?",
    a: "Denise: “Two, she says. After school, and after a few years on the ward.” Nobody has asked her for more than that, and nothing about it is written down."
  },
  {
    id: "hx-clots", syn: "clot thrombosis dvt pulmonary embolism embolus stroke migraines aura thinner history", g: "Past health and family", q: "Blood clots or migraine, in her or in the family?",
    a: "Denise: “No clots. Not her, not me, not my sister.” Priya: “Never a migraine. The only bad headache I know of came with the flu.”"
  },

  /* ---- who she is */
  {
    id: "hx-who", syn: "personality character person like social religious religion church faith hobby", g: "Who she is, and who decides", q: "What is she like when she is well?",
    a: "Denise: “Bossy. Kind. She sings alto at church, and she holds the other altos together. She’s the one people call. She was starting on the children’s ward this month. She bought scrubs with foxes on them. The tag is still on.”"
  },
  {
    id: "hx-work", syn: "school work job stress exam nursing", g: "Who she is, and who decides", q: "School, work, stress?",
    a: "Priya: “Third year of nursing, and two nights a week as an aide at a nursing home, eleven to seven, for the rent. She had a pharmacology exam the week she got strange. So at first we all said, it’s stress.”"
  },
  {
    id: "hx-decide", syn: "surrogate proxy consent decision representative capacity power of attorney", g: "Who she is, and who decides", q: "Who decides for her if she cannot? Has she signed anything?",
    a: "Denise: “I’m her mother.” Isaiah: “She did a form. They made the whole class fill one out, second year. It’s in the blue folder at Mom’s.” It is an appointment of a health care representative, signed and witnessed, and it names Denise. Isaiah already has the car keys in his hand.",
    extra: true
  },
  {
    id: "hx-fear", syn: "worry worries fear afraid spinal tap concern", g: "Who she is, and who decides", q: "What worries you most?",
    a: "Denise: “That they’ll drug her into the floor and call it schizophrenia. And that needle in the back. My cousin Dot had one and couldn’t lift her head for a week. And nobody has told me if my daughter is still in there.” Isaiah: “I just want to know if she can hear us.”"
  },

  /* ---- calls and records */
  {
    id: "hx-ems", syn: "ambulance paramedic run sheet ems", g: "Calls and old records", q: "Call the paramedic who brought her in.",
    a: "“I remember her, no shoes. Her numbers were all over the place, 124 and then 84 while she sat there. She kept chewing, so I checked her mouth twice. I thought she had a battery or something in there. Nothing. It’s in my run sheet. I told triage, she’s chewing on nothing.”",
    ev: ["h_mouth_before_drug"], extra: true
  },
  {
    id: "hx-shs", syn: "student health clinic old records baseline ultrasound prior chart", g: "Calls and old records", q: "Call student health for her old chart.",
    a: "The nurse reads it out. Physical in September: 64.5 kg, pulse 70, blood pressure 112/70, respirations 14. Hepatitis B vaccine with a good titer, TB blood test negative. In October of her first year, 28 months ago, a pelvic ultrasound for painful periods: “left ovarian cyst, 2.8 cm, internal echoes, probably hemorrhagic, repeat in 8 to 12 weeks.” There is no repeat on file.",
    ev: ["h_ovarian_cyst"], extra: true
  }
],

examIntro: "Eleven o’clock, room 14. She sits on the edge of the bed and does not answer. Choose a maneuver to see the finding. A + marks a maneuver an expert would add.",

exam: [
  {
    group: "First look and vital signs",
    items: [
      {
        id: "ge-gen", syn: "look observe inspection appearance", m: "General appearance, from the door", abn: true, ev: ["x_staring"],
        f: "Slim young woman sitting upright on the edge of the bed, eyes open, looking through the people in front of her. Both forearms are lifted off her lap, hands half open. Her mouth never stops moving. Saliva runs from the left corner. Half of her braids have come undone; her mother says she would never leave the house like that.",
        why: "Open eyes are not the same as a clear mind. People in a first psychosis are usually busy with something: talking, pacing, hiding. A still patient who looks through you and drools needs a neurological examination before she needs another drug."
      },
      {
        id: "ge-vit", syn: "vitals temperature pulse blood pressure heart rate glucose fever", m: "Vital signs at 10:55", abn: true, ev: ["x_dysaut"],
        f: "Temperature 37.9 °C, heart rate 126 and regular, blood pressure 168/102, respiratory rate 20, SpO₂ 97% on room air, finger-stick glucose 102 mg/dL. Her usual values at student health: 70, 112/70, 14.",
        why: "One set of numbers is a photograph. A fast pulse and a high pressure fit fear, pain, fever, withdrawal, serotonin toxicity, NMS and an inflamed brain alike. What tells them apart is what the numbers do next."
      },
      {
        id: "ge-vit2", syn: "repeat vitals again orthostatic trend rest untouched", m: "The same vital signs every ten minutes, with nobody touching her", abn: true, extra: true, ev: ["x_dysaut", "x_brady"],
        f: "11:05: 118, 154/94. 11:15: 71, 104/60. 11:20: 58, 96/54, skin warm, posture unchanged, SpO₂ 97%. 11:30: 88, 118/72. No drug had been given.",
        why: "Her heart rate fell by more than half in 25 minutes with nothing to explain it. Fear, fever and drugs push the numbers one way; hers swing both ways, so the centers that steer heart and pressure are failing. NMS can do this too: the swing raises the alarm more than it names the cause. She needs a monitor, and this unit has none."
      },
      {
        id: "ge-breath", syn: "respiration respiratory rate apnea count breathing pattern", anim: { kind: "nmdar-breath", opts: {}, label: "Drawn · her breathing", title: "Her breathing, with nobody touching her" }, m: "Watch her breathe for two full minutes without touching her", abn: true, extra: true, ev: ["x_apnea_watch"],
        f: "About 12 shallow breaths a minute. Two pauses, 8 and 11 seconds. No movement of chest or belly during the pauses and no snort when she starts again. SpO₂ 96%.",
        why: "A pause without effort means the drive to breathe failed for a moment (central apnea). A blocked airway would show the chest pulling against it. Oxygen saturation stays normal until late, so follow carbon dioxide. Touching her restarts the breathing, which is why whoever walks in to count finds a normal rate."
      },
      {
        id: "ge-skin", syn: "skin rash sweat dry flushed track marks", m: "Skin: color, moisture, rash, needle marks", ev: ["x_norash", "x_nodrysk"],
        f: "Warm, normal moisture, not flushed. No rash, petechiae, livedo or malar redness. No needle marks. One fading bruise on the right thigh from the injection. Soles scraped and healing, toes pink.",
        why: "Hot, dry, red skin would suggest an anticholinergic drug; drenching sweat serotonin toxicity or NMS; a purple rash meningococcus until proven otherwise."
      },
      {
        id: "ge-mouthin", syn: "tongue bite oral cavity teeth inside mouth", m: "Look inside the mouth with a light", abn: true, ev: ["h_seizure"],
        f: "Fresh bite on the left edge of the tongue. Several small older bites inside both cheeks and the lower lip. No gum, food or foreign body. Teeth intact, pooled saliva.",
        why: "The tongue bite is from this morning and supports a convulsion. The older cheek bites say the chewing has been going on for days."
      },
      {
        id: "ge-scalp", syn: "scalp hair head trauma wound", m: "Head and scalp", extra: true,
        f: "No wound or swelling. The braids can be parted down to the skin.",
        why: "EEG electrodes need skin. Plan the parts with her mother now, and the recording can start this afternoon."
      },
      {
        id: "ge-neck", syn: "meningismus nuchal rigidity stiff neck kernig brudzinski meningeal", m: "Neck: bend it forward, then turn it", ev: ["x_neck"],
        f: "The chin reaches the chest with the same mild resistance as in every other direction. Straightening a bent knee does not hurt (Kernig sign), and bending her neck does not pull up her knees (Brudzinski sign): both absent.",
        why: "Meningitis makes the neck resist bending forward and spares turning. A supple neck makes bacterial meningitis less likely and says nothing about encephalitis, which is an inflammation of the brain itself."
      },
      {
        id: "ge-thyroid", syn: "thyroid goiter lymph node breast", m: "Thyroid, lymph nodes, breasts",
        f: "Thyroid not enlarged, no bruit. No cervical, axillary or inguinal nodes. No breast mass.",
        why: "Thyroid storm can bring fever, psychosis and a racing heart. Nodes and breasts are part of looking for disease elsewhere in the body."
      },
      {
        id: "ge-heart", syn: "cardiac murmur auscultation lung chest", m: "Heart and lungs",
        f: "Regular rhythm, no murmur, no splinter hemorrhages. Lungs clear at both bases. Weak cough.",
        why: "Endocarditis can send small emboli to the brain and start as fever with confusion. The weak cough matters for tonight: she will not protect her airway for long."
      },
      {
        id: "ge-abd", syn: "abdominal belly bladder bowel pelvis palpation", is: "bladder-scan", m: "Abdomen, bowel sounds, bladder", ev: ["x_nodrysk"],
        f: "Soft, no tenderness or mass, both lower quadrants included. Bowel sounds normal. Bladder scan 140 mL after she wet herself.",
        why: "Severe belly pain would raise porphyria; a silent bowel and a full bladder an anticholinergic drug. A normal abdomen does not exclude disease deep in the pelvis."
      },
      {
        id: "ge-joints", syn: "arthritis hair nails lupus", m: "Joints, hair, nail folds", ev: ["h_no_lupus_sx"],
        f: "No swollen joints, no patches of hair loss, normal nail folds.",
        why: "Her aunt has lupus. Nothing on her own body points to it."
      },
      {
        id: "ge-legs", syn: "calf dvt leg pressure sore sacrum", m: "Calves, thighs, pressure points", extra: true,
        f: "Calves soft and equal, thighs not tense or tender. A red patch of 2 cm over the sacrum that blanches.",
        why: "She has hardly moved for two days. Clots, pressure sores and muscle breakdown are the first complications of any catatonia, whatever its cause."
      },
      {
        id: "ge-water", syn: "dehydration weight volume nutrition turgor skin dry", m: "Hydration and weight", abn: true, ev: ["h_poor_intake"],
        f: "61 kg on the bed scale, 64.5 kg in September. Capillary refill 2 seconds, urine concentrated, ketones 1+.",
        why: "Ten days of almost no food. Give thiamine before sugar, and expect phosphate to fall when feeding starts."
      }
    ]
  },
  {
    group: "Wakefulness and attention",
    items: [
      {
        id: "ms-gcs", syn: "neuro neurological gcs consciousness coma level alertness", m: "Glasgow Coma Scale", abn: true, ev: ["x_unresp"],
        f: "Eyes open on their own (4), words that do not fit the question (3), reaches for the hand that hurts her but follows no reliable command (5): 12 of 15.",
        why: "The scale was made for coma. With open eyes she scores well, and it records neither inattention nor catatonia. Write down what she does as well as the number."
      },
      {
        id: "ms-resp", syn: "arousal responsive pain name stimulus", m: "Response to voice, touch and pressure", abn: true, ev: ["x_unresp"],
        f: "Turns her eyes to her name about one time in three, two to three seconds late. Pulls away promptly from pressure on a fingernail, equally on both sides, with a grimace.",
        why: "Late and inconsistent answers are typical of a clouded brain. Equal withdrawal says that both hemispheres still move and feel the limbs."
      },
      {
        id: "ms-att", syn: "concentration months serial sevens digit span attention", m: "Attention: months of the year backward, digits", abn: true, ev: ["x_attention"],
        f: "Asked to start with December she says “December” and stops. Repeats two digits, not three. Cannot count down from 20.",
        why: "Attention is the most useful minute of the whole examination. It is usually much better preserved in schizophrenia and mania and is lost early in delirium from any brain disease (expert opinion). The admission note recorded the same failure six days ago and called it poor effort."
      },
      {
        id: "ms-cmd", syn: "follow command obey instruction comprehension", m: "One-step and two-step commands", abn: true, ev: ["x_attention"],
        f: "“Close your eyes”: one of four tries. “Touch your nose, then your knee”: none of three; she says “your knee.”",
        why: "She heard the words well enough to give them back. What fails is holding on to them and acting."
      },
      {
        id: "ms-orient", syn: "orientation place time date where", m: "Orientation", abn: true, ev: ["x_attention"],
        f: "“Where are you?” brings back “are you.” “What day is it?” brings back “day.” No answer of her own to either.",
        why: "Losing place and time is delirium. A deluded person with a clear mind normally knows the date. She cannot tell you today, so ask again in any minute in which she speaks."
      },
      {
        id: "ms-mem", syn: "recall registration words memory", m: "Memory: three words", abn: true, ev: ["h_memory"],
        f: "Registers none of three words. She gives back the last one at once, and ten seconds later it is gone.",
        why: "New memories depend on the hippocampus and on attention. With attention this poor the test cannot say which of the two fails. Ask the family how her memory was last week."
      },
      {
        id: "ms-vig", syn: "vigilance letter a cam-icu squeeze", m: "Squeeze my hand each time I say the letter A", abn: true, extra: true, ev: ["x_attention"],
        f: "No squeeze in ten letters. She hums through the test.",
        why: "This needs no speech, so mutism is no reason to skip attention. The same test is used in patients on a ventilator (CAM-ICU, a check for delirium that needs no voice)."
      },
      {
        id: "ms-halluc", syn: "hallucination thought content voices perception", m: "Perception and thought", abn: true, ev: ["h_halluc"],
        f: "Twice she looks at the upper left corner of the room and whispers. No answer to questions about voices or poison. No fear on her face, no smile.",
        why: "Hallucinations do not separate the two camps. They occur in primary psychosis and in poisoned, feverish and inflamed brains."
      },
      {
        id: "ms-mirror", syn: "tracking fixation mirror visual pursuit", m: "Move a mirror slowly in front of her", extra: true,
        f: "Follows her own face to each side for three to four seconds, then loses it.",
        why: "Many patients who do not follow a finger follow their own face. It shows that part of the cortex is at work, and it is a reason to assume that she can hear you."
      },
      {
        id: "ms-family", syn: "mother voice family familiar", m: "Let her mother talk to her", extra: true,
        f: "Her eyes go to Denise’s voice four times in five, to yours about once in three. When Denise hums the second line of the hymn, Aaliyah joins in for a few notes.",
        why: "A familiar voice gets through when an examiner’s does not. Test with the family in the room and ask them to keep talking to her."
      }
    ]
  },
  {
    group: "Speech and language",
    items: [
      {
        id: "la-spont", syn: "speech fluency mute mutism", m: "Spontaneous speech", abn: true, ev: ["x_mutism"],
        f: "None in ten minutes apart from humming. Her mother knows the tune: the alto line of a hymn from their church.",
        why: "Silence with open eyes has a short list: catatonia, a frontal lobe lesion, aphasia, a seizure that has not stopped, a locked-in state, or refusal. Each has its own bedside test, and most of them are on this page."
      },
      {
        id: "la-echo", syn: "repeat repetition echolalia", m: "What she does with your words", abn: true, ev: ["x_echo"],
        f: "Gives back the last word or two of about two sentences in three: “nurse,” “nose,” “your knee.” The words are clear.",
        why: "Echolalia. Hearing, articulation and the pathway for repetition work. The brake that stops us from copying what we hear is off. It is a sign of catatonia."
      },
      {
        id: "la-name", syn: "naming aphasia comprehension", m: "Naming and comprehension", abn: true,
        f: "Shown a pen: “pen, pen.” Shown a watch: nothing. Points to no object on request.",
        why: "She is too inattentive for a fair test of aphasia. One correct name with clean repetition makes a large left-hemisphere lesion unlikely."
      },
      {
        id: "la-voice", syn: "dysarthria articulation voice", m: "Voice and articulation",
        f: "The few words are well formed, of normal loudness, not nasal, not slurred.",
        why: "Slurring or a nasal voice would point to the brainstem, the nerves or a sedative."
      }
    ]
  },
  {
    group: "Catatonia examination",
    items: [
      {
        id: "ca-watch", syn: "stupor immobile catatonia observe stare", m: "Stand back and watch for five minutes", abn: true, ev: ["x_staring", "x_catatonia"],
        f: "She does not shift her weight once. Her gaze stays fixed for 10 to 15 seconds at a time. Fewer than ten words, none of them her own.",
        why: "Catatonia is a syndrome of movement and will with many causes. It is missed because nobody stands still long enough to see it. Two of the first fourteen signs on the Bush-Francis scale are enough to call it[@Bush1996]."
      },
      {
        id: "ca-wax", syn: "waxy flexibility catalepsy posture posturing lift arm catatonia", anim: { kind: "rig", opts: { scene: "body", person: "nmdar", action: "posture", posture: "stays", side: "R", secs: 250 }, label: "Animation · her right arm", title: "Lift one arm, let go" }, m: "Lift one arm, let go, and start your watch", abn: true, ev: ["x_waxy", "x_catatonia"],
        f: "The arm moves with a light, even resistance, like bending a warm candle, and stays where it is left: 4 min 10 s on the right, 3 min 50 s on the left.",
        why: "Waxy flexibility, then catalepsy (keeping a posture you gave her). A limb that is stiff from a drug resists and drops when you let go. Hers resists a little and stays."
      },
      {
        id: "ca-copy", syn: "echopraxia imitation mimic", m: "Scratch your own head while you talk to her", abn: true, ev: ["x_echo", "x_catatonia"],
        f: "Eight seconds later her left hand goes to her own hair and rests there.",
        why: "Echopraxia, the copying of movements. Do it without comment: asking for imitation spoils the test."
      },
      {
        id: "ca-neg", syn: "negativism gegenhalten paratonia", m: "Negativism and gegenhalten: push gently, then harder",
        f: "Both absent. Her resistance does not grow with the force you use (gegenhalten), and she does not do the opposite of what is asked (negativism).",
        why: "Both would score on the scale. Resistance that rises to meet your push is easily written down as rigidity."
      },
      {
        id: "ca-obey", syn: "automatic obedience mitgehen ambitendency", m: "Automatic obedience, mitgehen, ambitendency",
        f: "All absent. Her arm does not float up at the touch of one finger (mitgehen). Offered a hand and told not to shake it, she neither takes it (automatic obedience) nor gets stuck halfway (ambitendency).",
        why: "Three more catatonic signs that nobody finds without testing for them."
      },
      {
        id: "ca-grasp", syn: "grasp frontal release", m: "Grasp reflex: stroke the palm",
        f: "Absent on both sides.",
        why: "A grasp would point to the frontal lobes and would add three points."
      },
      {
        id: "ca-score", syn: "bush francis catatonia score rating scale bfcrs", m: "Add it up: Bush-Francis scale at 11:10", abn: true, ev: ["x_catatonia"], table: "bfcrs",
        f: "19 points. Nine of the fourteen screening signs are present.",
        why: "The score says how severe it is and lets you see a change after treatment. It does not say why. Mood disorders, schizophrenia, antipsychotics and brain disease all produce the same signs[@Rogers2023]."
      },
      {
        id: "ca-loraz", syn: "lorazepam ativan challenge trial benzodiazepine catatonia", is: "tx-loraz-cat", m: "Lorazepam challenge: 2 mg IV over two minutes, score again after 5 and 10 minutes", abn: true, extra: true, ev: ["x_loraz"], table: "loraz",
        f: "At 11:40 she lowers her arms, looks at her mother and says, “Mama, my mouth won’t stop.” Then, “Why is it so loud?” She reaches for her mother’s hand, straight and without a shake. She asks for water. The nurse wets her lips with a sponge, because she failed the teaspoon. She thinks that she is at school and that it is exam week in December. She repeats three words and has lost all of them two minutes later. She cannot say back what a spinal tap would be for: still no capacity. At 11:58 she is silent again.",
        why: "A fall of the score by half or more within minutes supports catatonia (expert opinion) and predicts that lorazepam will help[@Bush1996b]. It does not say what caused it: psychiatric and neurological catatonia both respond[@Rogers2023]. What is left over is the lesson. The confusion and the movements did not go away, so they are something else. Keep oxygen and a bag and mask at the bedside."
      }
    ]
  },
  {
    group: "Face and mouth",
    items: [
      {
        id: "fa-mouth", syn: "chewing face lips tongue dyskinesia orofacial facial movements", anim: { kind: "rig", opts: { scene: "face", person: "nmdar", dysk: { rate: 40 }, tests: ["rest"], caps: { rest: "Tell her what you are doing, then count for one minute: chewing, smacking, short thrusts of the tongue. The corners of the mouth take turns." } }, label: "Animation · her mouth", title: "Her mouth, about 40 movements a minute" }, m: "Watch her mouth for one full minute", abn: true, ev: ["x_orofacial"],
        f: "Continuous chewing, lip-smacking and brief thrusts of the tongue, about 40 a minute, on both sides, with a grimace that pulls now the right corner, now the left. Nothing in the mouth.",
        why: "Look, count and describe before you name it. Patterned, both-sided, all day long: this is a dyskinesia, an involuntary movement made by the motor circuits deep in the brain. A dry mouth or nerves do not do this."
      },
      {
        id: "fa-distract", syn: "distractible distract functional suppress clap", m: "Talk to her, clap behind her, let her repeat words: does it change?", abn: true, extra: true, ev: ["x_orofacial"],
        f: "Same rate, same pattern. She says “clap” while she chews.",
        why: "A habit, chewing gum or a functional movement pauses when attention goes elsewhere. This does not. Tardive dyskinesia looks similar and also persists, but it takes months of an antipsychotic (expert opinion); she had five days."
      },
      {
        id: "fa-ictal", syn: "seizure automatism focal status subtle", m: "Is it a seizure? Check eyes, face, hands and answers during a run", extra: true, ev: ["x_not_ictal"],
        f: "The eyes stay in the middle and can be drawn to either side. Both halves of the mouth move. No rhythmic jerk of a hand. She echoes a word in the middle of it, and it has been going for hours.",
        why: "A focal seizure with chewing has a start and an end, lasts a minute or two and usually takes the answers away. Only EEG with video settles it, and she can have both."
      },
      {
        id: "fa-dyst", syn: "dystonia jaw torticollis oculogyric", m: "Acute dystonia: jaw, neck, eyes", ev: ["x_no_dystonia"],
        f: "The jaw opens easily. No twisting of the neck, no arching of the back, no forced upward gaze.",
        why: "Haloperidol can cause an acute dystonia within days: a sustained, painful pull, not a repeated movement, that melts away with benztropine. She had benztropine twice and nothing changed."
      }
    ]
  },
  {
    group: "Eyes and cranial nerves",
    items: [
      {
        id: "cn-pupils", syn: "pupil light reflex size", m: "Pupils", ev: ["x_pupils"],
        f: "4 mm, equal, brisk to 2.5 mm. No relative afferent defect.",
        why: "Wide, sluggish pupils would suggest an anticholinergic, serotonergic or stimulant drug, pinpoint pupils an opioid."
      },
      {
        id: "cn-fundi", syn: "fundoscopy papilledema optic disc ophthalmoscope", m: "Optic discs", ev: ["x_no_papilledema"],
        f: "Sharp margins on both sides, venous pulsations seen on the right.",
        why: "She has had a seizure and is not alert. Look at the discs, and at a scan, before anyone puts a needle in the back."
      },
      {
        id: "cn-fields", syn: "visual field blink threat hemianopia", m: "Blink to threat, each side", ev: ["x_nofocal"],
        f: "Present from the right and from the left.",
        why: "Loss on one side would mean a lesion behind the chiasm on the other."
      },
      {
        id: "cn-eom", syn: "eye movement gaze deviation extraocular", m: "Eye movements and resting gaze", ev: ["x_nofocal"],
        f: "Full sideways and up and down, following the mirror and with the head turned. Eyes rest in the middle.",
        why: "After a seizure that began in one frontal lobe the eyes may stay turned: away from that lobe while it fires, toward it once it is exhausted. Three hours later hers rest in the middle."
      },
      {
        id: "cn-nyst", syn: "nystagmus ocular flutter clonus opsoclonus", m: "Nystagmus, flutter, ocular clonus", extra: true, ev: ["x_no_nystagmus", "x_no_clonus"],
        f: "None at rest and none after quick, small turns of the head.",
        why: "Ocular clonus counts toward serotonin toxicity[@Dunkley2003]. Nystagmus would raise thiamine deficiency, an antiseizure drug or a dissociative drug such as phencyclidine."
      },
      {
        id: "cn-blink", syn: "blink rate", m: "Count the blinks for a minute", abn: true, extra: true, ev: ["x_staring"],
        f: "Six.",
        why: "At rest healthy people blink about 17 times a minute[@Bentivoglio1997]. Fewer blinks go with staring, with parkinsonism and with dopamine-blocking drugs. Tape or drops protect the cornea if she stops closing her eyes."
      },
      {
        id: "cn-cornea", syn: "kayser fleischer wilson cornea ring", m: "Edge of the cornea with a light from the side", extra: true, ev: ["x_nokf"],
        f: "No brown or green ring.",
        why: "Wilson disease can start at this age with psychosis and abnormal movements. A ring is hard to see against a dark iris, so only a slit lamp counts as a negative."
      },
      {
        id: "cn-hear", syn: "hearing deaf", m: "Hearing: snap your fingers beside each ear",
        f: "Her eyes move toward the sound on either side, two times out of three.",
        why: "She hears. Silence is not deafness, so say nothing at the bedside that you would not say to her."
      },
      {
        id: "cn-face", syn: "facial symmetry corneal reflex trigeminal", m: "Face and corneal reflexes", ev: ["x_nofocal"],
        f: "Equal grimace to pressure behind the jaw, equal and brisk blink to a wisp of cotton.",
        why: "The pathway from the fifth to the seventh nerve through the pons works on both sides."
      },
      {
        id: "cn-bulbar", syn: "swallow gag palate water dysphagia", is: "swallow-screen", m: "Palate, gag, one teaspoon of water", abn: true, ev: ["x_sweat"],
        f: "Palate rises evenly, gag present. She holds the teaspoon of water in her mouth for 20 seconds, then swallows and coughs weakly: failed.",
        why: "No tablets and no food by mouth today. The drooling is part extra saliva, part missing swallows."
      }
    ]
  },
  {
    group: "Limbs: movements, tone, strength",
    items: [
      {
        id: "mt-hands", syn: "hand finger chorea athetosis writhing movement", anim: { kind: "rig", opts: { scene: "hand", person: "nmdar", action: "athetosis", side: "L" }, label: "Animation · her left hand", title: "Her left hand" }, m: "Look at her hands", abn: true, ev: ["x_choreo"],
        f: "The fingers of both hands stretch and curl one after another in a slow, flowing way, more on the left, never twice in the same order. No change when she is spoken to.",
        why: "Choreoathetosis: writhing, irregular, involuntary. Haloperidol is a treatment for such movements, so it is a poor explanation for them."
      },
      {
        id: "mt-tone", syn: "rigidity tone stiffness lead pipe cogwheel spasticity", m: "Tone: move elbow, wrist and knee slowly, then fast", abn: true, ev: ["x_vartone", "x_no_leadpipe"],
        f: "Mild resistance that differs from one pass to the next. No smooth, constant stiffness through the whole range (lead pipe), no ratchet under the fingers (cogwheel), no catch.",
        why: "NMS gives lead-pipe stiffness: steady, strong, in every direction and in all limbs[@Gurrera2011]. Hers is mild and changes. That does not exclude an early or fading NMS, but it is not what the label promises."
      },
      {
        id: "mt-power", syn: "strength weakness power motor drift", m: "Strength, as far as it can be seen", ev: ["x_nofocal"], table: "limbs",
        f: "No asymmetry.",
        why: "She cannot take part in formal testing. Let gravity and a pinch do the asking, and compare the sides."
      },
      {
        id: "mt-todd", syn: "todd paresis asymmetry neglect side", m: "Left against right after this morning’s seizure", extra: true, ev: ["x_nofocal"],
        f: "Both arms, placed in the air together, stay level. Bent knees fall outward equally. No neglect of touch on the left when both hands are touched.",
        why: "Weakness after a focal seizure (Todd paresis) points to where it began. None is left three hours later, so ask whoever saw it what moved first."
      },
      {
        id: "mt-tremor", syn: "tremor myoclonus asterixis jerks", m: "Tremor, myoclonus, asterixis", ev: ["x_no_tremor"],
        f: "None at rest, with the arms held out, or to touch.",
        why: "Tremor and jerks are expected in serotonin toxicity and withdrawal and are common in kidney or liver failure."
      }
    ]
  },
  {
    group: "Reflexes",
    items: [
      {
        id: "rf-grid", syn: "deep tendon reflex knee ankle hyperreflexia", m: "Tendon reflexes", abn: true, ev: ["x_hyperreflex"], table: "reflex",
        f: "Brisk and equal.",
        why: "Brisk reflexes with downgoing toes are common in young and in frightened people. What counts is a difference between the sides, or clonus."
      },
      {
        id: "rf-clonus", syn: "clonus ankle beating serotonin", m: "Ankle clonus, with the knee bent", ev: ["x_no_clonus"],
        f: "None on either side, three tries each.",
        why: "The Hunter rule for serotonin toxicity turns on clonus[@Dunkley2003]. Stiff legs hide it, so relax the calf first."
      },
      {
        id: "rf-plantar", syn: "babinski hoffmann jaw jerk upper motor neuron", m: "Plantar responses, Hoffmann sign, jaw jerk", ev: ["x_nofocal"],
        f: "Toes down on both sides. A flick of the middle finger does not bend the thumb (Hoffmann sign absent). Jaw jerk normal.",
        why: "No sign of damage to the long motor pathway."
      }
    ]
  },
  {
    group: "Sensation, coordination, gait",
    items: [
      {
        id: "se-pin", syn: "sensation sensory pin light touch level", m: "Pinprick on limbs and trunk", ev: ["x_nofocal"],
        f: "Grimaces and pulls away everywhere. No level on the trunk.",
        why: "Enough to say that no large sensory pathway is cut. More than that she cannot tell you today."
      },
      {
        id: "co-reach", syn: "coordination finger nose ataxia cerebellar", m: "Coordination", ev: ["x_nofocal", "x_no_tremor"],
        f: "Does not reach on request. When she pulls a hand away from a pinch, the way is straight and nothing shakes, on both sides.",
        why: "No cerebellar sign. Ataxia would open a different list."
      },
      {
        id: "ga-walk", syn: "gait walk stand balance", m: "Standing and walking, one person on each side", abn: true, ev: ["x_catatonia"],
        f: "Rises when lifted at the elbows. Three short steps, then she stops with the right foot off the floor and stays like that for about 20 seconds, until the foot is pressed down.",
        why: "Catalepsy on her feet. She will not put out a hand if she falls. One-to-one nursing, and clot prevention once she is in bed."
      }
    ]
  },
  {
    group: "Checks that decide something",
    items: [
      {
        id: "cr-nms", syn: "nms criteria neuroleptic malignant syndrome", m: "NMS consensus criteria, one by one", extra: true, table: "nms",
        f: "Four met, one in part, two not met. The last one, a negative work-up for other causes, was never done.",
        why: "The last line is the one that matters. NMS is what remains when other causes of fever, stiffness and confusion have been looked for[@Gurrera2011]. Here the name came first, and the search stopped."
      },
      {
        id: "cr-hunter", syn: "hunter criteria serotonin syndrome", m: "Hunter rule for serotonin toxicity", extra: true, ev: ["x_no_clonus", "h_no_serotonergic"],
        f: "No antidepressant, opioid, triptan or linezolid; cold syrup with dextromethorphan last taken eleven days ago. No clonus, no tremor, normal sweating. Negative.",
        why: "Against a toxicologist’s diagnosis the rule had a sensitivity of 84% and a specificity of 97%[@Dunkley2003]."
      },
      {
        id: "cr-antichol", syn: "anticholinergic toxidrome", m: "Anticholinergic check: pupils, skin, bowel, bladder, pulse", extra: true, ev: ["x_nodrysk", "x_pupils"],
        f: "Pupils 4 mm and quick, skin moist, bowel sounds present, bladder nearly empty, pulse down to 58, mouth full of saliva. None of it fits.",
        why: "She received diphenhydramine and benztropine, so the question is fair. These drugs dry the mouth; hers overflows."
      },
      {
        id: "cr-cam", syn: "delirium cam confusion assessment", is: "cam", m: "Delirium, by the four features of the Confusion Assessment Method (CAM)", abn: true, ev: ["x_attention"],
        f: "Sudden and fluctuating: yes. Inattention: yes. Altered level of consciousness: yes. Disorganized thinking: cannot be tested. Positive.",
        why: "Delirium means the brain is failing for a reason that can be found. Psychosis with delirium is a medical or neurological problem until proven otherwise."
      },
      {
        id: "cr-airway", syn: "airway protect cough intubate respiratory", m: "Can she protect her airway?", abn: true, extra: true, ev: ["x_apnea_watch"],
        f: "Gag present, cough weak, saliva pooled, pauses up to 11 seconds. She protects it for now. This unit cannot measure carbon dioxide.",
        why: "Vital capacity and inspiratory force need cooperation, so they are useless here. Follow the longest pause and the carbon dioxide at the end of a breath, and write down now what will send her to intensive care: a pause over 20 seconds, carbon dioxide above 55 mmHg, a pulse under 45, or another seizure."
      },
      {
        id: "cr-capacity", syn: "capacity consent decide decision competence", is: "capacity", m: "Can she decide? Understand, weigh, choose, say it", abn: true, extra: true,
        f: "Cannot repeat a simple choice in her own words or state a preference. She has no capacity for today’s decisions. Test it again in any minute in which she speaks, and every day.",
        why: "Capacity belongs to one decision at one time. The emergency certificate allows the hospital to keep her. It does not allow a spinal tap or immune treatment: for those you need the person who legally speaks for her, or a true emergency. Rules differ between states, so ask the hospital’s counsel when in doubt (expert opinion)."
      }
    ]
  }
],

tables: {
  bfcrs: {
    cols: ["Bush-Francis item", "Score", "What was seen"],
    rows: [
      ["Excitement", "0", "Not now; yes on Day −5"],
      ["Immobility, stupor", "2", "Sits without shifting, almost no interaction"],
      ["Mutism", "2", "Fewer than 20 words in five minutes"],
      ["Staring", "1", "Fixed for 10 to 15 seconds at a time"],
      ["Posturing, catalepsy", "2", "Keeps a raised arm up for about four minutes"],
      ["Grimacing", "2", "Up to half a minute"],
      ["Echopraxia, echolalia", "2", "Frequent"],
      ["Stereotypy (one purposeless movement, again and again)", "0", "The finger movements repeat no pattern"],
      ["Mannerisms (odd, stilted actions)", "0", ""],
      ["Verbigeration (one phrase, again and again)", "0", ""],
      ["Rigidity", "1", "Mild resistance"],
      ["Negativism", "0", ""],
      ["Waxy flexibility", "3", "Present (this item scores 0 or 3)"],
      ["Withdrawal", "2", "Hardly eats, drinks or looks at anyone for two days"],
      ["<b>First 14 items</b>", "<b>17</b>", "Nine signs; two are enough"],
      ["Impulsivity, automatic obedience, mitgehen, gegenhalten", "0", ""],
      ["Ambitendency, grasp reflex, perseveration, combativeness", "0", ""],
      ["Autonomic abnormality", "2", "Two of five: pulse and blood pressure"],
      ["<b>Total</b>", "<b>19</b>", "of 69"]
    ]
  },
  loraz: {
    cols: ["", "11:30, before", "11:45, after 10 min", "11:58, after 23 min"],
    rows: [
      ["Bush-Francis score", "19", "7", "17"],
      ["Words of her own in a minute", "0", "14", "0"],
      ["Raised arm", "stays up", "comes down at once", "stays up"],
      ["Months backward", "“December”", "December, November, stops", "no answer"],
      ["Three words", "registers none", "repeats all, recalls none after two minutes", "no answer"],
      ["Where she is", "“are you”", "at school, exam week in December", "no answer"],
      ["Chewing, per minute", "40", "38", "41"],
      ["Fingers", "writhe", "writhe", "writhe"],
      ["Heart rate, blood pressure", "88, 118/72", "84, 114/70", "104, 138/86"],
      ["Resp. rate, SpO₂", "16, 97%", "15, 97%", "18, 97%"]
    ]
  },
  limbs: {
    cols: ["", "Right", "Left"],
    rows: [
      ["Arm placed in the air", "holds 4 min 10 s", "holds 3 min 50 s"],
      ["Arm pulls away from nail-bed pressure", "against gravity", "against gravity"],
      ["Knee lifts off the bed to a pinch", "yes", "yes"],
      ["Foot pulls up to a pinch", "yes", "yes"],
      ["Hand pulls out of your grip", "firmly", "firmly"],
      ["Muscle bulk", "normal", "normal"]
    ]
  },
  reflex: {
    cols: ["", "Right", "Left"],
    rows: [
      ["Biceps (C5–6)", "3+", "3+"],
      ["Brachioradialis (C5–6)", "3+", "3+"],
      ["Triceps (C7)", "3+", "3+"],
      ["Patellar (L3–4)", "3+", "3+"],
      ["Achilles (S1)", "3+, no clonus", "3+, no clonus"],
      ["Plantar", "flexor", "flexor"],
      ["Hoffmann", "absent", "absent"],
      ["Jaw jerk", "normal", ""]
    ]
  },
  nms: {
    cols: ["Consensus criterion", "Cut-off", "Aaliyah", "Met?"],
    rows: [
      ["Recent dopamine-blocking drug", "", "Haloperidol 55 mg, last dose almost 45 h ago", "Yes"],
      ["Temperature", "above 38.0 °C at least twice", "38.4 once, 37.9 at most since", "No"],
      ["Rigidity", "", "mild, changes from pass to pass", "In part"],
      ["Altered mental state", "", "since before the first dose", "Yes"],
      ["Creatine kinase", "4 times the upper limit (800 U/L)", "1,240 on Day −2, 610 today", "Yes, falling"],
      ["Unstable blood pressure", "swing of 25 systolic or 20 diastolic in 24 h", "168/102 to 96/54 in 25 minutes", "Yes"],
      ["Fast pulse with fast breathing", "pulse up 25% and breathing up 50% from baseline", "126 against 70; 20 against 14 (up 43%)", "No"],
      ["Negative work-up for other causes", "", "no EEG, no spinal fluid, no MRI", "Not done"]
    ]
  }
},

dispo: {
  tab: "Decision", step: "Decide: treat tonight or wait?", phase: 2,
  q: "Day 1, 17:00. Psychiatry gave the last haloperidol three days ago. MRI of the brain: normal. EEG: slow waves everywhere with fast activity riding on them, no seizure. Spinal fluid: 28 white cells, 94% lymphocytes, protein 49; no bacteria, no herpes simplex, no varicella. Ultrasound of the pelvis: a bright spot in the left ovary, unclear. The antibody tests left the hospital yesterday and take one to two weeks. She follows no command, her pulse and pressure swing, and she stops breathing for up to 14 seconds. What do you do tonight?",
  options: [
    { id: "wait", label: "Watch her closely and wait for the antibodies", detail: "Monitor, capnography, lorazepam, an antiseizure drug. You gain certainty: a steroid can worsen a psychosis, and a wrong name follows a patient for life. The price: one to two weeks without treatment.", inpatient: true,
      then: "Her breathing fails in the night of Day 3 all the same. On Day 9 the laboratory calls, and the first dose comes eight days later than it could have. Among 501 treated people a longer delay went together with a worse result." },
    { id: "cata", label: "Treat the catatonia first", detail: "Lorazepam took her score from 19 to 7. Raise it step by step, and plan electroconvulsive therapy for this week. You gain the one treatment that has already helped her. The price: more sedative in somebody whose breathing pauses.", inpatient: true,
      then: "Each higher dose loosens her for some minutes and makes the pauses longer. The tube comes one night earlier. Psychiatry will not start electroconvulsive therapy while the cells in her spinal fluid have no treatment, and that begins on Day 3 instead of tonight." },
    { id: "treat", ord: ["tx-ivmp5", "tx-ivig"], label: "Treat her immune system tonight", detail: "Two orders to sign: methylprednisolone 1 g and immune globulin 0.4 g/kg, five days of each. You gain days. The price: high sugar, infection, clots, perhaps a worse mood, and you may be wrong.", inpatient: true },
    { id: "retap", label: "Rule out infection twice, then treat", detail: "Acyclovir goes on, cultures run for 48 hours, a second spinal tap on Day 3, then a steroid. You gain safety from a germ that the first tap missed. The price: two to three days.", inpatient: true,
      then: "The second fluid shows the same cells and again no virus. You treat on the facts that you have tonight, and by then she is on a ventilator." }
  ],
  actual: "treat",
  reveal: `<p><b>What was done:</b> she was treated that evening. Methylprednisolone 1 g at 18:00, immune globulin 24.4 g at 20:00, five days of each. Nobody knew what the laboratory would say.</p>
<ul><li><b>Why tonight:</b> “probable” immune-mediated encephalitis rests on the signs, the EEG and the spinal fluid, once other causes are reasonably excluded. The criteria do not ask for an antibody[@Graus2016], and the practice recommendations say to treat before it is back[@Abboud2021 @Hahn2024]. Earlier treatment goes with a better outcome in observational studies; no trial has tested the delay.</li>
<li><b>Why not wait:</b> her pauses in breathing and her swings are getting worse day by day. A reaction to haloperidol puts no lymphocytes into the spinal fluid.</li>
<li><b>Why not the catatonia first:</b> lorazepam goes on beside the treatment. Electroconvulsive therapy is a reasonable step when catatonia does not respond to it[@Rogers2023]. Neither treats the inflammation, and each dose of a sedative costs breath.</li>
<li><b>Why not a second tap first:</b> it would add little. Two herpes tests are negative, and on day 15 of a herpes encephalitis the MRI would show it. The MRI counts here, because the test weakens with time: positive in every sample from the first 10 days, in 30% of those from days 11 to 20[@Revello1997]. Bacteria would have brought more cells and a low sugar within fifteen days.</li>
<li><b>The price that was paid:</b> steroids can worsen agitation, blood sugar and infection. Immune globulin raises the risk of clots, more so in someone who cannot move and took estrogen until last week. She got enoxaparin, fluids and a slow infusion.</li></ul>`
},

dx: {
  title: "Anti-NMDA receptor encephalitis with a mature cystic teratoma of the left ovary",
  bullets: [
    "<b>Definite by the 2016 criteria:</b> IgG against the GluN1 part of the NMDA receptor in spinal fluid, with all six groups of symptoms: behavior, speech, seizures, movements, consciousness, autonomic function[@Graus2016]. “Probable” could be said on Day 1, eight days before the result.",
    "<b>The tests:</b> 28 white cells in the spinal fluid with five bands of locally made IgG, and an EEG with extreme delta brush, a pattern found in 7 of 23 adults in the first series[@Schmitt2012]. The MRI was normal, as it is in two of three patients (abnormal in 180 of 540)[@Titulaer2013a].",
    "<b>The trigger:</b> a 3.2 cm teratoma with nervous tissue inside, atypical neurons and lymphocytes. A tumor is found in 46% of girls and women of all ages with this disease (213 of 468), nearly always an ovarian teratoma[@Titulaer2013a]. Atypical neurons were seen in 4 of 5 teratomas from patients and in none of 39 controls[@Day2014].",
    "<b>Why NMS was a fair first thought:</b> 21 of 45 adults with this disease who were first admitted to psychiatry (47%) were transferred because they seemed not to tolerate antipsychotics[@Lejuste2016]. The reaction to haloperidol was a sign of the illness.",
    "<b>Treatment and course:</b> steroid and immune globulin from Day 1, cystectomy on Day 6, rituximab from Day 14. First command in week 5, home in week 13, part-time school in month 8. In the largest cohort 81% (203 of 252) lived independently at 24 months[@Titulaer2013a].",
    "<b>What stays open:</b> word recall 1.6 standard deviations below average at month 7, and a risk of relapse of about 12% within two years[@Titulaer2013a]."
  ],
  source: "Composite teaching case written for this library; not a real patient. Name, record number, portrait and all family members are fictional. Values without a published source (antibody titers, daily ranges, several laboratory numbers) are teaching values. Scans and tracings: see the credits."
},

/* checked in PubMed while the chart was written; the other references are in refs.js */
refs: {
  Bush1996: { pmid: "8686483", doi: "10.1111/j.1600-0447.1996.tb09814.x", au: ["Bush G", "Fink M", "Petrides G"], n: 5, title: "Catatonia. I. Rating scale and standardized examination", j: "Acta Psychiatr Scand", y: 1996, v: "93", i: "2", p: "129-36" },
  Bush1996b: { pmid: "8686484", doi: "10.1111/j.1600-0447.1996.tb09815.x", au: ["Bush G", "Fink M", "Petrides G"], n: 5, title: "Catatonia. II. Treatment with lorazepam and electroconvulsive therapy", j: "Acta Psychiatr Scand", y: 1996, v: "93", i: "2", p: "137-43" },
  Gurrera2017: { pmid: "28027111", doi: "10.1097/JCP.0000000000000640", au: ["Gurrera RJ", "Mortillaro G", "Velamoor V"], n: 4, title: "A Validation Study of the International Consensus Diagnostic Criteria for Neuroleptic Malignant Syndrome", j: "J Clin Psychopharmacol", y: 2017, v: "37", i: "1", p: "67-71" },
  Bentivoglio1997: { pmid: "9399231", doi: "10.1002/mds.870120629", au: ["Bentivoglio AR", "Bressman SB", "Cassetta E"], n: 6, title: "Analysis of blink rate patterns in normal subjects", j: "Mov Disord", y: 1997, v: "12", i: "6", p: "1028-34" },
  Caspi1997: { pmid: "9314922", doi: "10.1016/s0015-0282(97)00228-8", au: ["Caspi B", "Appelman Z", "Rabinerson D"], n: 6, title: "The growth pattern of ovarian dermoid cysts: a prospective study in premenopausal and postmenopausal women", j: "Fertil Steril", y: 1997, v: "68", i: "3", p: "501-5" },
  Pruessmann2022: { pmid: "35726741", doi: "10.1111/1346-8138.16500", au: ["Pruessmann JN", "Langan EA", "Rupp J"], n: 8, title: "Challenge of hepatitis B testing following intravenous immunoglobulin therapy in patients with autoimmune skin diseases", j: "J Dermatol", y: 2022, v: "49", i: "10", p: "1049-1051" },
  Nath2018: { pmid: "29223694", doi: "10.1016/S0140-6736(17)32451-0", au: ["Nath S", "Koziarz A", "Badhiwala JH"], n: 27, title: "Atraumatic versus conventional lumbar puncture needles: a systematic review and meta-analysis", j: "Lancet", y: 2018, v: "391", i: "10126", p: "1197-1204" },
  AlGhamdi2020: { pmid: "32317869", doi: "10.4103/sja.SJA_720_19", au: ["Al Ghamdi F", "Uffman JC", "Kim SS"], n: 5, title: "Anesthetic care for patients with anti-NMDA receptor encephalitis", j: "Saudi J Anaesth", y: 2020, v: "14", i: "2", p: "164-168" },
  Tansarli2020: { pmid: "31760115", doi: "10.1016/j.cmi.2019.11.016", au: ["Tansarli GS", "Chapin KC"], n: 2, title: "Diagnostic test accuracy of the BioFire® FilmArray® meningitis/encephalitis panel: a systematic review and meta-analysis", j: "Clin Microbiol Infect", y: 2020, v: "26", i: "3", p: "281-290" }
}
});
