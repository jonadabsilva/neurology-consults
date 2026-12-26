/* The chart of the cvst case, part 1: people, phases, history, examination, tables, vital signs, flowsheets, decision, diagnosis.
   Every value comes from dossiers/cvst.facts.md. The patient is fictional. Orders, results, consult replies, costs: orders.js. Notes, drugs, timeline: notes.js. */
CASEPACK({ id: "cvst", rev: 5,

spoilers: ["cerebral venous thrombosis", "venous thrombosis", "sinus thrombosis", "sinovenous", "venous sinus", "cortical vein", "venous infarct", "venous infarction", "thrombosed", "CVT", "CVST", "empty delta", "cord sign", "dense triangle", "dense sinus"],

footer: "Consult · Labor and Delivery",

tabs: { dispo: 2, timeline: 2 },

row: {
  bed: "L&D 6", title: "A seizure twelve days after the birth",
  cc: "31F, 12 days postpartum, readmitted last night with BP 144/90, now an eclamptic seizure. Magnesium running. CT: right-sided brain bleed, radiology says hypertensive. We stopped her enoxaparin. Neurosurgery or neurology?",
  from: "Obstetrics", urgency: "STAT", paged: "04:50", setting: "L&D", minutes: 47,
  topic: "Cerebral venous thrombosis after a birth, with a hemorrhage",
  lesson: "After a birth, a headache that is worse lying down, then a seizure and a bleed that does not follow an artery, is a clotted vein. The treatment for this bleed is an anticoagulant.",
  objectives: [
    "Use what position does to a headache after a birth to choose the right scan",
    "Read a brain hemorrhage on CT: where it lies, and what does not fit",
    "Decide on the treatment, for how long, and what changes for a breastfeeding mother"
  ],
  level: "Core"
},

patient: {
  name: "Sofia Marchetti", initials: "S. M.", age: "31 y", sex: "F", pronoun: "she", race: "White", hand: "right", weight: "70 kg", kg: 70, height: "165 cm", bmi: "25.7",
  allergies: "None known", code: "Full", pcp: "Obstetrics practice only", job: "Pastry chef", mrn: "TC-0011", dob: "", cc: "Seizure and brain hemorrhage, 12 days after a birth",
  portrait: "img/portrait.svg", portraitCredit: "Illustration made for this presentation; not a photo of a real person.",
  look: { tone: 0.72, iris: "brown", hair: "brown", age: 31 }
},

phases: [
  { label: "The call", sub: "History and examination", location: "Labor and Delivery · Room 6", encounter: "Postpartum readmission", attending: "Obstetrics", when: "Day 0 · 05:15" },
  { label: "The scan", sub: "Results and one decision", location: "CT, then Labor and Delivery · Room 6", encounter: "Postpartum readmission", attending: "Obstetrics", when: "Day 0 · 06:10", open: { tab: "results", note: "n-look" } },
  { label: "Neuro ICU", sub: "A day and a half, then a call", location: "Neuro ICU · Bed 4", encounter: "Inpatient admission", attending: "Neurocritical care", when: "Day 1 · 18:00", open: { tab: "notes", note: "n-call" } },
  { label: "The morning after", sub: "Rounds on Day 2", location: "Neuro ICU · Bed 4", encounter: "Inpatient admission", attending: "Neurocritical care", when: "Day 2 · 11:30", open: { tab: "notes", note: "n-day1" } },
  { label: "Home and after", sub: "Day 3 to month 7", location: "Neurology floor, then clinic", encounter: "Inpatient, then outpatient", attending: "Vascular neurology", when: "Day 9 to month 6", open: { tab: "notes", note: "n-dc" } }
],

consult: {
  time: "Day 0 · 04:50", from: "Obstetrics chief resident, Labor and Delivery", urgency: "STAT",
  reason: "31F, 12 days postpartum, readmitted last night with BP 144/90, now an eclamptic seizure. Magnesium running. CT: right-sided brain bleed, radiology says hypertensive. We stopped her enoxaparin.",
  question: "Neurosurgery or neurology?"
},

handoff: {
  time: "Day 0 · 04:53", from: "Obstetrics chief resident, by phone",
  note: "“She is waking up. Magnesium is running, four grams in and one gram an hour. We kept her overnight for her pressure, 144 over 90, and all her preeclampsia labs were fine. Radiology says it looks like a hypertensive bleed. She got one enoxaparin 40 at nine last night, the routine one. Do you want us to reverse it? And anesthesia has her on their list for ten o’clock, I still have to call them.” <br>Your answer: nothing for the blood yet, nothing at ten until we have seen her, head of the bed up. We are coming."
},

vitals: [
  { t: "Day −1 18:45 (triage)", T: "37.0 °C", HR: "92", BP: "144/90", RR: "16", SpO2: "99% RA", pain: "7/10", more: [["GCS", "15"]] },
  { t: "Day −1 20:00", T: "", HR: "88", BP: "142/88", RR: "16", SpO2: "99% RA", pain: "6/10", more: [["GCS", "15"]] },
  { t: "Day 0 00:10 (night check)", T: "37.0 °C", HR: "90", BP: "140/88", RR: "16", SpO2: "98% RA", pain: "5/10", more: [["GCS", "15"]] },
  { t: "Day 0 03:30 (after the seizure)", T: "37.3 °C", HR: "124", BP: "148/92", RR: "24", SpO2: "94% 2 L", pain: "", more: [["GCS", "9 (2 2 5)"], ["Glucose", "118 mg/dL"]] },
  { t: "Day 0 04:05 (leaving for CT)", T: "", HR: "108", BP: "146/90", RR: "18", SpO2: "98% 2 L", pain: "", more: [["GCS", "13 (3 4 6)"]] },
  { t: "Day 0 05:15 (neurology)", T: "37.2 °C", HR: "98", BP: "146/90", RR: "14", SpO2: "98% RA", pain: "5/10", more: [["GCS", "15 (4 5 6)"], ["Glucose", "104 mg/dL"]] },
  { t: "Day 0 06:12 (back from CT)", T: "37.1 °C", HR: "92", BP: "138/84", RR: "14", SpO2: "98% RA", pain: "5/10", phase: 2, more: [["GCS", "15"]] },
  { t: "Day 0 08:00 (Neuro ICU)", T: "37.1 °C", HR: "86", BP: "128/78", RR: "15", SpO2: "98% RA", pain: "5/10", phase: 3, more: [["GCS", "15"]] },
  { t: "Day 0 18:00", T: "37.0 °C", HR: "84", BP: "130/80", RR: "14", SpO2: "98% RA", pain: "5/10", phase: 3, more: [["GCS", "15"]] },
  { t: "Day 1 08:00", T: "36.9 °C", HR: "80", BP: "130/78", RR: "14", SpO2: "98% RA", pain: "5/10", phase: 3, more: [["GCS", "15"]] },
  { t: "Day 1 18:00 (sleepier)", T: "37.2 °C", HR: "72", BP: "152/88", RR: "14", SpO2: "97% RA", pain: "9/10", phase: 3, after: "p-day1", more: [["GCS", "13 (3 4 6)"], ["Glucose", "108 mg/dL"]] },
  { t: "Day 1 19:50 (all at the bed)", T: "37.1 °C", HR: "74", BP: "144/84", RR: "14", SpO2: "97% RA", pain: "8/10", phase: 3, after: "p-change", more: [["GCS", "13 (3 4 6)"]] },
  { t: "Day 1 22:00", T: "37.0 °C", HR: "78", BP: "138/82", RR: "14", SpO2: "98% RA", pain: "6/10", phase: 4, more: [["GCS", "14 (4 4 6)"]] },
  { t: "Day 2 08:00", T: "36.8 °C", HR: "78", BP: "126/76", RR: "14", SpO2: "98% RA", pain: "4/10", phase: 4, more: [["GCS", "15"]] },
  { t: "Day 3 08:00", T: "36.8 °C", HR: "76", BP: "122/74", RR: "14", SpO2: "99% RA", pain: "3/10", phase: 5, more: [["GCS", "15"]] },
  { t: "Day 9 08:00 (going home)", T: "36.7 °C", HR: "74", BP: "118/72", RR: "14", SpO2: "99% RA", pain: "1/10", phase: 5, more: [["GCS", "15"]] },
  { t: "Week 6 (clinic)", T: "", HR: "72", BP: "112/70", RR: "", SpO2: "", pain: "0/10", phase: 5, after: "p-clinic" },
  { t: "Month 3 (clinic)", T: "", HR: "70", BP: "114/72", RR: "", SpO2: "", pain: "0/10", phase: 5, after: "p-clinic" },
  { t: "Month 6 (clinic)", T: "", HR: "68", BP: "112/70", RR: "", SpO2: "", pain: "0/10", phase: 5, after: "p-clinic" }
],

dxCodes: [
  { n: "Clot in the large veins of the head, twelve days after a birth", code: "O87.3", phase: 3, until: 5 },
  { n: "Cerebral venous thrombosis in the puerperium", code: "O87.3", phase: 5 },
  { n: "Eclampsia complicating the puerperium (working diagnosis, obstetrics)", code: "O15.2", until: 3 },
  { n: "Hemorrhage in the right hemisphere, cortical", code: "I61.1", until: "p-clinic" },
  { n: "Epidural headache during the puerperium (working diagnosis, obstetrics)", code: "O89.4", after: "hx-ha-first", until: 3 },
  { n: "Anemia of the puerperium", code: "O90.81", until: "p-clinic" },
  { n: "Papilledema with raised intracranial pressure", code: "H47.11", after: ["ey-fundus-r", "p-day1"], until: "p-clinic" },
  { n: "Sixth nerve palsy, both sides", code: "H49.23", after: ["em-versions", "p-day1"], until: "p-clinic" },
  { n: "Weakness of the left leg more than the arm", code: "G83.14", after: ["mo-power", "p-day1"], until: "p-clinic" },
  { n: "Factor V Leiden, one copy (activated protein C resistance)", code: "D68.51", phase: 5 },
  { n: "Long-term use of an anticoagulant", code: "Z79.01", phase: 5 }
],

flowsheets: [
  {
    id: "fs-ld", title: "Labor and Delivery: blood pressure and magnesium checks", phase: 1,
    cols: ["Time", "BP", "HR", "RR", "SpO₂", "Knee reflex", "Urine mL/h", "Magnesium", "Nurse’s remark"],
    rows: [
      ["Day −1 18:45", "144/90", "92", "16", "99%", "2+", "", "", "Headache 7/10. Lights off,<br>holding her head"],
      ["Day −1 19:15", "138/86", "90", "16", "99%", "", "", "", "Flat for the cuff. Asks to sit up"],
      ["Day −1 20:00", "142/88", "88", "16", "99%", "", "", "", "Blood and urine results all back"],
      ["Day 0 00:10", "140/88", "90", "16", "98%", "2+", "", "", "Wants the head of the bed up:<br>“flat is worse”"],
      ["Day 0 02:10", "142/86", "92", "16", "98%", "", "", "", "On the edge of the bed, 8/10.<br>Ibuprofen 600 mg at 02:15"],
      ["Day 0 03:30", "148/92", "124", "24", "94% 2 L", "", "", "", "After the convulsion"],
      ["Day 0 03:45", "146/92", "116", "20", "97% 2 L", "3+", "catheter", "4 g load", "Partner: “It started in her<br>left foot”"],
      ["Day 0 04:05", "146/90", "108", "18", "98% 2 L", "3+", "40", "1 g/h", "To CT with nurse and monitor"],
      ["Day 0 04:45", "144/88", "102", "16", "98%", "L 3+, R 2+", "45", "1 g/h", "Knows her name, the hospital<br>and Luca. Oxygen off"],
      ["Day 0 05:15", "146/90", "98", "14", "98%", "L 3+, R 2+", "45", "1 g/h", "Magnesium level sent 05:00.<br>Neurology here"]
    ],
    chart: { kind: "line", unit: "mmHg", yMin: 60, yMax: 180, x: ["18:45", "19:15", "20:00", "00:10", "02:10", "03:30", "03:45", "04:05", "04:45", "05:15"],
      series: [{ name: "Systolic", y: [144, 138, 142, 140, 142, 148, 146, 146, 144, 146] }, { name: "Diastolic", y: [90, 86, 88, 88, 86, 92, 92, 90, 88, 90], color: "blue" }],
      bands: [{ from: 160, to: 180, label: "Unit protocol: treat at 160 systolic or 110 diastolic" }], marks: [{ x: "03:30", label: "Convulsion 03:20" }] },
    note: "No blood pressure drug was given at any point."
  },
  {
    id: "fs-diary", title: "Headache diary, copied from her phone (0 to 10)", phase: 2,
    cols: ["Day", "Sitting or standing", "Lying flat", "What she wrote"],
    rows: [
      ["Day −9", "7", "1", "Head hurts when I sit up. Lie down, gone"],
      ["Day −8, morning", "7", "1", "Same. They will put blood in my back"],
      ["Day −8, evening", "0", "0", "Gone in half an hour. Magic"],
      ["Day −7", "0", "0", "Nothing. Made focaccia"],
      ["Day −6", "3", "5", "Woke at 4, before Luca. It is back. On top, behind the eyes"],
      ["Day −5", "3", "6", "Called them. Lie flat, coffee. Flat is worse"],
      ["Day −4", "4", "6", "Slept in the armchair. Washing machine in my ears"],
      ["Day −3", "4", "7", "Everything went gray over the crib. 3 seconds"],
      ["Day −2", "5", "7", "Sick twice before breakfast. Two TVs"],
      ["Day −1", "5", "8", "Cannot bend for a sock"]
    ],
    chart: { kind: "line", unit: "pain 0 to 10", yMin: 0, yMax: 10, xlab: "Day", x: ["−9", "−8 a.m.", "−8 p.m.", "−7", "−6", "−5", "−4", "−3", "−2", "−1"],
      series: [{ name: "Upright", y: [7, 7, 0, 0, 3, 3, 4, 4, 5, 5], color: "blue" }, { name: "Flat", y: [1, 1, 0, 0, 5, 6, 6, 7, 7, 8], color: "navy" }], marks: [{ x: "−8 p.m.", label: "Blood patch" }] },
    note: "Birth was Day −12. The epidural was put in on the evening before."
  },
  {
    id: "fs-neuro", title: "Neuro checks, Neuro ICU, to Day 1 18:00", phase: 3, after: "p-day1",
    cols: ["Time", "E", "V", "M", "GCS", "Pupils R / L, mm", "Left arm", "Left hip", "Head of bed", "Headache", "Remark"],
    rows: [
      ["Day 0 05:15", "4", "5", "6", "15", "4 / 4 brisk", "4", "3", "45°", "5", "Room 6, neurology"],
      ["Day 0 08:00", "4", "5", "6", "15", "4 / 4 brisk", "4", "3", "30°", "5", "Arrival. Hourly checks start"],
      ["Day 0 12:00", "4", "5", "6", "15", "4 / 4 brisk", "4", "3", "30°", "5", "Back from MRI"],
      ["Day 0 18:00", "4", "5", "6", "15", "4 / 4 brisk", "4", "3", "30°", "5", "Fed the baby twice today"],
      ["Day 1 00:00", "4", "5", "6", "15", "4 / 4 brisk", "4", "3", "30°", "5", "Asleep, wakes at once to her name"],
      ["Day 1 06:00", "4", "5", "6", "15", "4 / 4 brisk", "4", "3", "30°", "5", ""],
      ["Day 1 12:00", "4", "5", "6", "15", "4 / 4 brisk", "4", "3", "30°", "6", ""],
      ["Day 1 15:30", "4", "5", "6", "15", "4 / 4 brisk", "4", "3", "30°", "7", "Oxycodone 5 mg by mouth"],
      ["Day 1 17:40", "3", "5", "6", "14", "4 / 4 brisk", "4", "3", "0°", "9", "Bed still flat after the linen change<br>at 16:50. Raised. Team called"],
      ["Day 1 18:00", "3", "4", "6", "13", "4 / 4 brisk", "4−", "2", "30°", "9", "Names the wrong month"]
    ],
    chart: { kind: "line", ylab: "Glasgow Coma Scale", yMin: 8, yMax: 15, x: ["D0 05", "D0 08", "D0 12", "D0 18", "D1 00", "D1 06", "D1 12", "D1 15", "D1 17", "D1 18"],
      series: [{ name: "GCS", y: [15, 15, 15, 15, 15, 15, 15, 15, 14, 13] }], bands: [{ from: 8, to: 13, label: "Call neurology and neurosurgery, scan" }] },
    note: "Checked every hour; the table shows the ones that matter. Right arm and leg 5 throughout."
  },
  {
    id: "fs-neuro2", title: "Neuro checks, the night after", phase: 4,
    cols: ["Time", "E", "V", "M", "GCS", "Pupils R / L, mm", "Left arm", "Left hip", "Head of bed", "Headache", "Remark"],
    rows: [
      ["Day 1 18:00", "3", "4", "6", "13", "4 / 4 brisk", "4−", "2", "30°", "9", "CT 18:20"],
      ["Day 1 20:00", "3", "4", "6", "13", "4 / 4 brisk", "4−", "2", "30°", "8", "Enoxaparin 70 mg given"],
      ["Day 1 22:00", "4", "4", "6", "14", "4 / 4 brisk", "4", "3", "30°", "6", "Month right, day wrong"],
      ["Day 2 02:00", "4", "5", "6", "15", "4 / 4 brisk", "4", "3", "30°", "4", "Asks for the baby"],
      ["Day 2 08:00", "4", "5", "6", "15", "4 / 4 brisk", "4", "3", "30°", "4", "CT 08:30 unchanged"]
    ],
    chart: { kind: "line", ylab: "Glasgow Coma Scale", yMin: 8, yMax: 15, x: ["D1 18", "D1 20", "D1 22", "D2 02", "D2 08"],
      series: [{ name: "GCS", y: [13, 13, 14, 15, 15] }], bands: [{ from: 8, to: 13, label: "Call neurology and neurosurgery, scan" }] },
    note: "Pupils every 30 minutes until midnight, then every hour."
  },
  {
    id: "fs-io", title: "Intake and output (mL)", phase: 4,
    cols: ["Period", "By mouth", "IV fluid", "Drugs and contrast", "Total in", "Urine", "Expressed milk", "Total out", "Balance"],
    rows: [
      ["Day −1 21:00 to Day 0 07:00", "150", "1,040", "355", "1,545", "470", "0", "470", "+1,075"],
      ["Day 0 07:00 to 19:00", "700", "900", "120", "1,720", "980", "180", "1,160", "+560"],
      ["Day 0 19:00 to Day 1 07:00", "300", "900", "100", "1,300", "900", "160", "1,060", "+240"],
      ["Day 1 07:00 to 19:00", "800", "600", "180", "1,580", "1,150", "210", "1,360", "+220"],
      ["Day 1 19:00 to Day 2 07:00", "200", "900", "100", "1,200", "950", "140", "1,090", "+110"]
    ],
    note: "She arrived dry: concentrated urine (specific gravity 1.030) and about half a bottle of water a day at home. Feeds at the breast are not counted."
  },
  {
    id: "fs-anticoag", title: "Anticoagulation record", phase: 5,
    cols: ["Day", "Enoxaparin 70 mg SC", "Warfarin by mouth", "INR", "Platelets, ×10⁹/L", "Hemoglobin, g/dL"],
    rows: [
      ["Day 0", "06:25, 18:25", "", "1.0", "412", "9.8"],
      ["Day 1", "06:25, 20:00", "", "", "398", "9.6"],
      ["Day 2", "08:00, 20:00", "5 mg, 18:00", "1.0", "", ""],
      ["Day 3", "08:00, 20:00", "5 mg", "1.1", "405", "9.5"],
      ["Day 4", "08:00, 20:00", "5 mg", "1.3", "", ""],
      ["Day 5", "08:00, 20:00", "5 mg", "1.7", "421", ""],
      ["Day 6", "08:00, 20:00", "5 mg", "2.1", "", ""],
      ["Day 7", "08:00, the last (15th dose)", "5 mg", "2.3", "430", ""],
      ["Day 8", "", "5 mg", "2.4", "", ""],
      ["Day 9", "", "5 mg", "2.5", "418", "10.1"],
      ["Week 2", "", "5 mg a day", "2.6", "", ""],
      ["Week 6", "", "5 mg a day", "2.4", "296", "11.8"],
      ["Month 3", "", "5 mg a day", "2.4", "271", "12.8"],
      ["Month 6", "", "stopped", "2.5", "", ""]
    ],
    chart: { kind: "line", ylab: "INR", yMin: 0.5, yMax: 3.5, x: ["Day 2", "3", "4", "5", "6", "7", "8", "9", "Week 2", "Week 6", "Month 3", "Month 6"],
      series: [{ name: "INR", y: [1.0, 1.1, 1.3, 1.7, 2.1, 2.3, 2.4, 2.5, 2.6, 2.4, 2.4, 2.5] }], bands: [{ from: 2, to: 3, label: "Target 2.0 to 3.0" }], marks: [{ x: "7", label: "Last enoxaparin" }] },
    note: "Overlap: warfarin from the evening of Day 2, enoxaparin until the morning of Day 7, INR at or above 2.0 on two days in a row."
  },
  {
    id: "fs-eyes", title: "Sight and optic discs at each visit", phase: 5, after: "p-clinic",
    cols: ["When", "Acuity R / L", "Frisén grade R / L", "Mean deviation R / L, dB", "OCT nerve fiber layer R / L, µm", "Blind spots", "Abduction R / L"],
    rows: [
      ["Day 0", "20/25 and 20/25", "3 / 3", "", "", "large to a red pin", "−1 / −2"],
      ["Day 3", "20/25 and 20/25", "3 / 3", "−3.2 / −4.1", "238 / 256", "large", "full / −1"],
      ["Day 9", "20/20 and 20/25", "2 / 2", "−2.6 / −3.3", "192 / 208", "smaller", "full / −1"],
      ["Week 6", "20/20 and 20/20", "1 / 1", "−1.4 / −1.9", "121 / 127", "near normal", "full / full"],
      ["Month 3", "20/20 and 20/20", "0 / 0", "−0.8 / −1.1", "97 / 98", "normal", "full / full"],
      ["Month 6", "20/20 and 20/20", "0 / 0", "−0.6 / −0.9", "95 / 96", "normal", "full / full"]
    ],
    chart: { kind: "line", ylab: "Mean deviation", unit: "dB", yMin: -5, yMax: 0, x: ["Day 3", "Day 9", "Week 6", "Month 3", "Month 6"],
      series: [{ name: "Right", y: [-3.2, -2.6, -1.4, -0.8, -0.6], color: "blue" }, { name: "Left", y: [-4.1, -3.3, -1.9, -1.1, -0.9], color: "navy" }] },
    note: "Automated 24-2 fields from Day 3. No acetazolamide was given; it would have been started if acuity or fields had fallen."
  }
],

historyIntro: "Marco sits beside her and fills in when she is too slow. Ask the way you would at the bedside. A + marks a question people often forget.",

history: [
  /* ---------- tonight */
  {
    id: "hx-sz-witness", g: "Tonight", q: "Marco, what did you see, from the very first second?", syn: "partner husband witness how did it start first sign onset shaking describe seizure",
    a: "Marco: “I was changing Luca. She said, ‘Marco, my foot.’ Her left foot was going up and down on its own, like when you tap to music. Twenty seconds, maybe. Then the whole leg, then the left arm. Her head turned to the window, so to her left. And then all of her went stiff and shook. I told the nurse it started in the foot. I saw her write it down.”",
    ev: ["h_sz_focal_foot"]
  },
  {
    id: "hx-sz-self", g: "Tonight", q: "Sofia, what is the last thing you remember?", syn: "remember memory aware awake conscious during aura warning",
    a: "“My foot. The left one. I was looking at it and telling it to stop. I put my hand on my knee to hold it, and then the hand started too. After that there is a mask, and somebody asking me my birthday.”",
    ev: ["h_sz_focal_foot"]
  },
  {
    id: "hx-sz-length", g: "Tonight", q: "How long did it last, and what was she like afterwards?", syn: "duration minutes postictal after confused recovered worse now than on arrival",
    a: "Marco: “The part where everything shook, a minute and a half. There is a clock over the door. Her lips went blue. It stopped by itself, nobody had given her anything yet. Then she breathed like she was snoring. At first she did not know Luca’s name. When she came back from the scan she did. But the left leg just lies there. She has not pulled it up once.”",
    ev: ["left_leg_after_sz"]
  },
  {
    id: "hx-sz-injury", g: "Tonight", q: "Did you bite your tongue, wet the bed, fall or hit your head?", syn: "tongue bite incontinence head injury trauma fall",
    a: "“I bit it, here, on the left. And the bed was wet, which after a baby nobody even mentions.” She was in bed with the rails up. No fall, no blow to the head."
  },
  {
    id: "hx-afraid", g: "Tonight", q: "What are you most afraid of, and what do you want from us?", syn: "worry worried scared fear goal goals expect hope matters important need",
    a: "“That I drop him.” She looks at the left arm. “I want to feed him, and I want to carry him down our stairs. Four floors. The right hand is for the rail, so it has to be the left arm.” Marco: “I want somebody to tell me what this is.”"
  },
  {
    id: "hx-sz-before", g: "Tonight", q: "Any odd jerks, buzzing or numb spells in the days before? Ever a seizure, even as a child?", syn: "history of seizures epilepsy febrile twitching tingling spells",
    a: "“Never a seizure. No fever fits either, my mother would have told everybody. But my left foot buzzed. Twice, a minute each time. The evening before last when I was feeding him, and yesterday in the car. I thought it was asleep. It was more like ants marching.”",
    ev: ["left_foot_spells", "no_epilepsy_hx"], extra: true
  },

  /* ---------- the days before, and the headache */
  {
    id: "hx-why", g: "Before the seizure", q: "What brought you to the hospital last night?", syn: "why did you come in readmitted reason chief complaint admission yesterday evening",
    a: "“My head. The nurse who weighs Luca saw me holding it and said, go in today, not tomorrow. So we came. Then somebody took my pressure, and from there on everybody talked about my pressure.” Marco: “They kept her for that. For the headache they turned the light down.”"
  },
  {
    id: "hx-ha-first", g: "Before the seizure", q: "When did the headache start, and what was it like at first?", syn: "first headache began onset upright sitting standing after epidural when did the headache start",
    a: "“The morning after our first night at home. I sat up to feed him, and it was as if somebody pulled my head down from the inside. Seven out of ten. I lay down, and in ten minutes it was gone. Sit up, back. Lie down, gone. My neck was stiff with it.” That was three and a half days after the epidural.",
    ev: ["h_hx_upright"]
  },
  {
    id: "hx-patch", g: "Before the seizure", q: "What did the blood patch do?", syn: "blood patch help relief work",
    a: "“They took blood from my arm and put it in my back. Half an hour later I sat up and there was nothing. I could have kissed the man. That evening was good and the whole next day was good. I made focaccia.” Nearly two days without any headache.",
    ev: ["h_hx_upright"]
  },
  {
    id: "hx-ha-calls", g: "Before the seizure", q: "Whom did you tell about it, and what did they say?", syn: "phone call told doctor advice nurse line",
    a: "“I called the anesthesia number, five days ago. I said my headache is back. She was kind. She said sometimes the patch wears off, lie flat, drink, coffee, call again in two or three days. So I lay flat.” Yesterday the nurse at Luca’s weight check watched her hold her head and told her to go in the same day."
  },
  {
    id: "hx-anes", g: "Before the seizure", q: "Why does anesthesia want to see you at ten o’clock?", syn: "second blood patch repeat planned procedure anesthesia list appointment tomorrow morning",
    a: "“For the blood in the back, a second time. The first time it was magic, so I said yes.” Marco: “It is on the board: patch, ten o’clock. Is that still a good idea?”"
  },
  {
    id: "hx-ha-sudden", g: "Before the seizure", q: "Was it ever sudden, the worst of your life within a minute?", syn: "thunderclap sudden abrupt worst headache of your life",
    a: "“No. It was there when I woke up, and then each day a bit more. No bang.” Marco agrees: there was never a moment when she grabbed her head.",
    ev: ["no_thunderclap"]
  },
  {
    id: "hx-ha-now", g: "Before the seizure", q: "Tell me about the headache", syn: "headache tell me about the headache since the birth where is it how bad severity pain location describe head pain",
    a: "“On top and behind both eyes. Like a head in a cake tin one size too small. Five when I sit, eight when I am flat. I have had a headache since our second day at home, that is what I told everybody. So they say it is the epidural.” She stops halfway through a sentence, then finds the end of it."
  },
  {
    id: "hx-ha-same", g: "Before the seizure", q: "Is it the same headache you came home with?", syn: "headache changed different change still the same has the headache changed better lying flat or worse now",
    a: "She thinks for a long time. “No. Nobody asked me that. The first one hated sitting. This one hates lying down. It came at four in the morning, two nights after the patch, and it was a different one. But I said ‘my headache is back’, so that is my fault.”",
    ev: ["two_headaches", "h_hx_lying"], extra: true
  },
  {
    id: "hx-ha-flat", g: "Before the seizure", q: "What does lying flat do to the headache? How do you sleep?", syn: "position positional lie down lying supine upright worse better sleep wake at night morning orthostatic",
    a: "“Flat is the worst. It wakes me at four, before he does. I have slept in the armchair for four nights, with the baby on me, and I know you are not supposed to.” Sitting up takes the edge off within a few minutes.",
    ev: ["h_hx_lying"]
  },
  {
    id: "hx-ha-cough", g: "Before the seizure", q: "Does it change when you cough, bend down or strain?", syn: "cough coughing sneeze bend bending strain valsalva exertion",
    a: "“A cough is a hammer from the inside. I cannot pick a sock up off the floor. And the bathroom, with stitches, please do not ask.” Each time it takes a few seconds to settle.",
    ev: ["h_hx_cough"]
  },
  {
    id: "hx-ha-tried", g: "Before the seizure", q: "What have you tried for it, and what helped?", syn: "painkiller treatment medicine relief caffeine",
    a: "“Ibuprofen takes it from seven to five for two hours. Four coffees a day, because the nurse on the phone said caffeine. Two hours flat every afternoon, because she said that too, and that made it worse.” Here on the ward: one dose of acetaminophen, something for nausea in the drip, a bag of fluid. No real change."
  },
  {
    id: "hx-migraine", g: "Before the seizure", q: "Did you get headaches before all this? Migraine?", syn: "migraine headaches before history of headache",
    a: "“One a year, after a wedding-cake weekend. Never with lights, never being sick. I am not a headache person.”",
    ev: ["no_migraine_hx"]
  },

  /* ---------- eyes, ears, stomach, limbs */
  {
    id: "hx-vision", g: "Eyes, ears, limbs", q: "How is your sight?", syn: "vision blurry eyes see sight blurred",
    a: "“A bit like looking through steam. I thought it was from not sleeping.” No half of the picture missing, no zigzags or flashing lights, no pain when she moves her eyes.",
    ev: ["no_aura"]
  },
  {
    id: "hx-gray", g: "Eyes, ears, limbs", q: "Does your sight ever go gray or black for a few seconds? When?", syn: "gray blackout transient obscurations dim visual loss seconds standing up",
    a: "“Yes. How do you know that? When I stand up from the chair or bend over the crib. Both eyes, gray, like a curtain. I count to three or four and it comes back. The first time was three days ago. Yesterday, six times maybe. I did not tell anyone. I thought it was the blood I lost.”",
    ev: ["h_hx_tvo"], extra: true
  },
  {
    id: "hx-double", g: "Eyes, ears, limbs", q: "Do you ever see two of things? Far away or close up?", syn: "see double double vision diplopia two",
    a: "“Far. The television at home was two televisions, side by side. Luca is one baby, thank God.” Since the evening before last. If she closes either eye, it is one.",
    ev: ["distance_diplopia"], extra: true
  },
  {
    id: "hx-whoosh", g: "Eyes, ears, limbs", q: "Any noise in your ears?", syn: "ringing tinnitus whooshing pulsatile ears hearing noise",
    a: "“A whoosh, whoosh, whoosh. I thought the neighbors had a new washing machine. But it goes with my heart. At night, when I put my head on the pillow. Both ears. Four days.” Hearing is as always, no earache, no spinning.",
    ev: ["pulsatile_tinnitus"], extra: true
  },
  {
    id: "hx-vomit", g: "Eyes, ears, limbs", q: "Nausea or vomiting?", syn: "vomit vomiting nausea throw up sick",
    a: "“Twice, the day before yesterday, before breakfast. Just like that. I was not even nauseous.” Not since.",
    ev: ["morning_vomiting"]
  },
  {
    id: "hx-weak", g: "Eyes, ears, limbs", q: "Any weakness, numbness or clumsiness before tonight?", syn: "weak weakness numb numbness clumsy leg arm before",
    a: "“My slipper. The left one keeps coming off, and I only notice when Marco laughs. Yesterday I caught my toe on the bath mat.” The hands were fine: she kneaded dough the day after the patch.",
    ev: ["left_leg_before_sz"]
  },
  {
    id: "hx-speech", g: "Eyes, ears, limbs", q: "Trouble finding words, understanding or swallowing?", syn: "speech words talk language slurred swallow",
    a: "“I am slow. But I know what I want to say.” No wrong words, no slurring, no choking. Marco: “She is slower than normal. Normal is fast.”",
    ev: ["no_language_sx"]
  },
  {
    id: "hx-fever", g: "Eyes, ears, limbs", q: "Fever, chills, a stiff neck, light hurting your eyes?", syn: "fever chills infection stiff neck photophobia temperature",
    a: "“No.” She took her temperature the day before yesterday: 36.9. The neck was stiff with the first headache and has been fine since the patch. Light does not bother her; she wants the room dark because she is tired.",
    ev: ["h_no_fever", "e_meningism_absent"]
  },
  {
    id: "hx-neckpain", g: "Eyes, ears, limbs", q: "Pain on one side of the neck, a twisted neck in labor, a drooping eyelid?", syn: "neck pain dissection chiropractor eyelid",
    a: "“My neck is the one thing that does not hurt.” No sudden neck pain, no fall, no chiropractor. Marco has not seen an eyelid droop.",
    ev: ["no_neck_pain"], extra: true
  },
  {
    id: "hx-chest", g: "Eyes, ears, limbs", q: "Chest pain, breathlessness, a racing heart, a swollen or painful leg?", syn: "chest pain how is your breathing breath shortness palpitations leg swelling calf",
    a: "“I am out of breath on our stairs, but it is the fourth floor and I was pregnant.” No chest pain, no racing heart, no cough at night, no swollen or painful calf.",
    ev: ["no_cardiopulm_sx"]
  },
  {
    id: "hx-preecl", g: "Eyes, ears, limbs", q: "Swelling, flashing lights, pain under the right ribs? How was your blood pressure in the pregnancy?", syn: "preeclampsia swelling blood pressure pregnancy hypertension right upper quadrant",
    a: "“Always low. They used to joke about it. No swelling, I kept my ring on the whole time.” No flashing lights, no pain under the ribs, then or now.",
    ev: ["no_preeclampsia_sx", "no_prior_htn"]
  },
  {
    id: "hx-drink", g: "Eyes, ears, limbs", q: "What have you been eating and drinking since you came home?", syn: "eat eating ate drink drinking water fluids thirsty dehydrated appetite food",
    a: "“Coffee. Toast. Half a bottle of water, maybe. I forget. I make everybody else eat.” Marco: “I find full glasses all over the apartment.” She passes dark urine two or three times a day.",
    ev: ["poor_intake"], extra: true
  },

  /* ---------- the birth and the two weeks since */
  {
    id: "hx-birth", g: "The birth and since", q: "Tell me about the birth", syn: "delivery birth labor cesarean section vaginal blood loss hemorrhage",
    a: "“Twenty hours. He came at five in the morning, which for a baker is late. No cut, only stitches. They said I lost nine hundred of blood.” A vaginal birth at 39 weeks and 5 days, twelve days ago. No forceps, no fever in labor. Home after two days.",
    ev: ["h_ppd"]
  },
  {
    id: "hx-epidural", g: "The birth and since", q: "How did the epidural go?", syn: "epidural spinal anesthesia needle dura puncture",
    a: "“The first try, he said, ‘A little fluid came back, I am going to move one up.’ He was very nice about it. He told me I could get a headache and to call. The second try worked.” The record agrees: the needle went through the dura once, and she was told.",
    ev: ["dural_puncture"]
  },
  {
    id: "hx-uterotonic", g: "The birth and since", q: "What did they give you for the bleeding? Any transfusion?", syn: "transfusion oxytocin misoprostol methergine bleeding treatment after birth",
    a: "“Something in the drip, and tablets under the tongue that taste of chalk. No blood. They said I was just under the line.” The delivery record lists oxytocin and misoprostol. No ergot, no tranexamic acid.",
    ev: ["no_vasoactive_drugs"], extra: true
  },
  {
    id: "hx-lochia", g: "The birth and since", q: "Bleeding, discharge, belly pain, sore breasts, burning when you pass urine?", syn: "vaginal bleeding lochia discharge belly breast urine burning infection",
    a: "“Almost nothing now, a bit of brown. No smell. Breasts are breasts.” No belly pain, no burning.",
    ev: ["no_sepsis_source"]
  },
  {
    id: "hx-feeding", g: "The birth and since", q: "How are you feeding Luca?", syn: "breastfeeding breast feed nursing milk formula pump are you breastfeeding how is the baby luca newborn",
    a: "“Me. Only me, every two or three hours. It is the one thing that is going well, so please do not give me something that stops it.” Marco has been holding him since the seizure. The last feed was at half past one."
  },
  {
    id: "hx-mood", g: "The birth and since", q: "How have you been in yourself? Sleep, crying, frightening or strange thoughts?", syn: "mood sleep depression anxiety psychosis voices baby harm",
    a: "“I cried on day three, everybody does. I sleep three hours, in pieces. I am tired. I am not mad.” No voices, no fear about the baby, no thought of harming herself or him; asked without Marco in the room. Marco: herself until last evening, then slower.",
    ev: ["no_psychosis"], extra: true
  },

  /* ---------- background */
  {
    id: "hx-pmh", g: "Background", q: "Medical problems, operations, hospital stays?", syn: "past medical history diseases surgery hospital medical problems clot yourself",
    a: "“Wisdom teeth. That is it. I am boring.” No high blood pressure, heart, kidney or bowel disease, no cancer, no clot of her own.",
    ev: ["no_pmh"]
  },
  {
    id: "hx-losses", g: "Background", q: "Any earlier pregnancies or losses? Mouth ulcers, sun rash, swollen joints?", syn: "miscarriage miscarriages lost pregnancy pregnancies gravida abortion lupus rash joints ulcers autoimmune",
    a: "“He is the first. No losses.” No mouth or genital ulcers, no rash in the sun, no swollen joints, no white fingers in the cold, and she works with ice baths.",
    ev: ["no_autoimmune_hx"], extra: true
  },
  {
    id: "hx-pill", g: "Background", q: "What contraception did you use, and are you on anything now?", syn: "do you take birth control contraception pill estrogen hormones oral contraceptive",
    a: "“The pill, eight years, the ordinary one. I stopped fourteen months ago to have him. Nothing now. The letter says I go back on it at six weeks.”",
    ev: ["no_estrogen_now"]
  },
  {
    id: "hx-meds", g: "Background", q: "What do you take, with doses, including what you buy yourself?", syn: "medications medicines drugs taking supplements herbal over the counter",
    a: "“Ibuprofen 600, three a day. Acetaminophen, two of the 500, when I remember. The pregnancy vitamin. The iron I stopped after two days, my stomach shut down. And a feeding tea from my mother, fennel and fenugreek.” The last ibuprofen was at a quarter past two, here on the ward."
  },
  {
    id: "hx-vasoactive", g: "Background", q: "Cold tablets, migraine pills, something to dry up milk, energy drinks, cannabis, cocaine?", syn: "cocaine cannabis drugs decongestant triptan bromocriptine recreational",
    a: "“No. Coffee is my drug.” No decongestant, triptan, ergot or bromocriptine. No cannabis, cocaine or amphetamines, asked alone as well.",
    ev: ["no_vasoactive_drugs"], extra: true
  },
  {
    id: "hx-injection", g: "Background", q: "The injection in your belly: when was it, and how many have you had?", syn: "blood thinner shots shot injections enoxaparin lovenox heparin at home anticoagulant",
    a: "“One. Last night around nine. She said everybody who stays gets it.” The record agrees: enoxaparin 40 mg at 21:00, one dose, six hours before the seizure.",
    extra: true
  },
  {
    id: "hx-allergy", g: "Background", q: "Allergies? Have you ever had contrast dye?", syn: "allergies allergic contrast iodine reaction",
    a: "“No. Flour makes me sneeze, that is the job.” Never had contrast."
  },
  {
    id: "hx-family", g: "Background", q: "What runs in the family?", syn: "family history parents stroke aneurysm run in the family",
    a: "“My father has blood pressure, my mother has thyroid. My grandmother got to ninety-one out of spite.” Nobody with a stroke, an aneurysm, epilepsy or migraine that she knows of.",
    ev: ["no_fhx_aneurysm"]
  },
  {
    id: "hx-clots", g: "Background", q: "Has anyone in the family had a blood clot or taken blood thinners? May I call your mother?", syn: "family blood clot clots thrombosis dvt pulmonary embolism aunt mother clotting disorder",
    a: "“Clots? I do not think so. Call her. She is awake, she is always awake.” Rosa, by phone: “My sister Paola. Forty years old, the whole left leg, like a tree. Six months of the blood pills. They never found out why. Is that important? Nobody asked.”",
    ev: ["h_fam_vte"], extra: true
  },
  {
    id: "hx-social", g: "Background", q: "What do you do, who is at home, do you smoke or drink?", syn: "smoke smoking alcohol work job occupation live home who is at home",
    a: "“Pastry. I start at four in the morning, that is how I know exactly when this thing wakes me.” Lives with Marco on the fourth floor, no elevator. Five cigarettes a day for four years, stopped six years ago. No alcohol since the pregnancy test."
  },
  {
    id: "hx-infection", g: "Background", q: "An ear, sinus, tooth or skin infection lately? Travel, sick visitors, raw milk or soft cheese?", syn: "ear sinus tooth infection travel sick",
    a: "“No. And I know about the cheese. I have not had a proper gorgonzola in ten months.” No earache, blocked nose, toothache or boils. No travel, no sick visitors.",
    ev: ["no_head_infection"], extra: true
  },

  /* ---------- what others know */
  {
    id: "hx-nurse", g: "What others know", q: "Night nurse: what was she like before the seizure?", syn: "nurse night observed charting before the seizure",
    a: "“She kept putting the head of the bed up. I left it at sixty degrees. She told me flat is worse. At ten past two she was sitting on the edge of the bed with her head in her hands. It is all in my charting.” It is in the nursing record. It is not in the medical notes.",
    ev: ["h_hx_lying"], extra: true
  },
  {
    id: "hx-prenatal", g: "What others know", q: "What does the prenatal record say?", syn: "prenatal pregnancy checkups record blood pressure platelets",
    a: "Blood pressure 104 to 118 over 64 to 74 at every visit. Urine protein negative each time. Glucose test normal. Platelets 268 at 28 weeks. No swelling noted.",
    ev: ["no_prior_htn"]
  },
  {
    id: "hx-pharmacy", g: "What others know", q: "What has the pharmacy filled for her?", syn: "pharmacy filled prescriptions",
    a: "Pharmacist: “Ibuprofen 600, the stool softener, the vitamins. The iron once. Her last pack of the combined pill was fourteen months ago. No triptans, nothing for blood pressure, nothing from another doctor.”",
    ev: ["no_estrogen_now", "no_vasoactive_drugs"]
  },
  {
    id: "hx-diary", g: "What others know", q: "Do you keep notes on your phone?", syn: "diary notes phone log record of the headache",
    a: "“I write everything down, it is a kitchen habit. Weights, times, temperatures.” She hands you the phone. One line a day since the headache began, with one number for sitting and one for lying down. (The diary is copied into Flowsheets.)",
    ev: ["two_headaches"], extra: true
  }
],

examIntro: "Choose a maneuver to see the finding. Sides are the patient’s. A + marks one that people often skip.",

exam: [
  {
    group: "First look",
    items: [
      {
        id: "ex-look", syn: "general appearance inspection look at her", m: "From the door: posture, alertness, comfort",
        f: "Pale woman propped up at 45 degrees, eyes half open, one hand on her forehead. She answers when spoken to and drifts off in the pauses. The left leg lies turned outward. No jerking.", abn: true, ev: ["e_drowsy"],
        why: "After a convulsion people clear by the minute. Two hours after 90 seconds of shaking, a leg that still lies turned out needs an explanation of its own."
      },
      {
        id: "ex-airway", syn: "vital signs vitals respiratory rate oxygen saturation breathing airway", m: "Airway and breathing: voice, secretions, breaths counted for 30 seconds",
        f: "Clear voice, no snoring, swallows her saliva. 14 regular breaths a minute, 98% on room air.",
        why: "Magnesium is running, so breathing is counted and not guessed. Breathing stops at about 5 to 6.5 mmol/L[@Lu2000]. A slow rate or a slurred voice would mean: stop the drip, check the level."
      },
      {
        id: "ex-bp", is: "bp-arms", syn: "vital signs vitals blood pressure bp hypertension", m: "Blood pressure in both arms, right cuff size, again after 10 minutes",
        f: "Right 146/90, left 144/88. After 10 minutes 142/86. No pressure drug has been given.", abn: true, ev: ["e_bp_mild"],
        why: "Mildly raised. It fits eclampsia, and it fits pain, a recent seizure and high pressure in the head. It cannot decide: in a national survey only 38% of women with eclampsia had known high pressure with protein in the urine in the week before the first fit[@Knight2007]. What hers does by itself in the next hours will say more."
      },
      { id: "ex-temp", syn: "vital signs vitals fever temperature", m: "Temperature (oral)", f: "37.2 °C.", ev: ["h_no_fever"], why: "Normal, after an epidural and a birth. A fever would put meningitis, an epidural abscess and an infected uterus ahead of everything else." },
      { id: "ex-glucose", syn: "sugar fingerstick blood glucose", m: "Fingerstick glucose", f: "104 mg/dL.", why: "Thirty seconds, and one treatable cause of a seizure with a weak side is off the list." },
      {
        id: "ex-bed", syn: "lie her flat lay flat supine head down position test trendelenburg orthostatic lower the head of the bed", m: "Lower the head of the bed for a minute, to see what the headache does", anim: { kind: "cvst-bed", opts: {}, label: "Animation: what the night nurse saw at 00:10", title: "Ten past midnight, from the night nurse’s entry" },
        f: "Not done, because it is not needed. The night nurse lowered the bed for sleep at 00:10: the headache went from 5 to 8, and she put it up again. Sofia sleeps in an armchair for the same reason. There is a bleed with a shift on the CT, and she drifts off in the pauses. She lies flat for a scan, and for nothing else.", ev: ["e_worse_flat"],
        why: "The story is enough. Worse upright, better flat: the pressure is too low. Worse flat, better upright: it is too high. Try it at the bedside only when the story stays unclear, the patient is wide awake, and a scan has shown no bleed, no mass and no shift: ten degrees, one minute, somebody beside them, up again at the first rise. Swollen discs have already answered the question. Vomiting, or a patient who is getting sleepier, forbids it."
      }
    ]
  },
  {
    group: "General examination",
    items: [
      {
        id: "ge-head", m: "Head: scalp, temples, mastoids, sinuses, eardrums, teeth", f: "No wound or swelling. Nothing tender. Eardrums normal, teeth sound.", ev: ["no_head_infection"],
        why: "Infection in an ear or a sinus can spread to the brain and its coverings. A tender mastoid would add antibiotics and a surgeon."
      },
      {
        id: "ge-bruit", syn: "carotid bruit auscultation ears mastoid", m: "Listen with the bell over the mastoids, the closed eyes and the neck", f: "No bruit.", ev: ["no_bruit"], extra: true,
        why: "If a patient hears a whoosh with every heartbeat and you can hear it too, think of an abnormal connection between an artery and a vein. A quiet skull makes that less likely."
      },
      {
        id: "ge-tongue", m: "Mouth and tongue", f: "Bite mark 8 mm long on the left edge of the tongue, no longer bleeding. Lips and tongue dry.", abn: true,
        why: "A bite on the side of the tongue supports a convulsion rather than a faint. The dry mouth is a finding of its own."
      },
      {
        id: "ge-neck", syn: "neck stiffness stiff neck nuchal rigidity meningeal signs meningismus kernig", m: "Neck: chin to chest, Kernig, Brudzinski, penlight in the eyes", f: "Chin reaches the chest without resistance or pain. Kernig and Brudzinski negative. The light does not hurt.", ev: ["e_neck_supple", "e_meningism_absent"],
        why: "Supple neck, no fever: meningitis after an epidural and blood around the brain are less likely. Neither is excluded by the neck alone."
      },
      {
        id: "ge-heart", syn: "cardiac heart sounds murmur", m: "Heart: rhythm, murmurs, gallop, neck veins at 45 degrees", f: "Regular, 98 a minute. No murmur, gallop or rub. Neck veins not raised.", ev: ["no_heart_failure_signs"],
        why: "A heart weakened by pregnancy can throw a clot to the brain. It would usually show as a gallop, crackles or full neck veins."
      },
      { id: "ge-lungs", syn: "chest lungs breath sounds", m: "Lungs, both bases, sitting", f: "Clear. No crackles, no wheeze.", ev: ["no_heart_failure_signs"], why: "No sign that she breathed in vomit during the convulsion, and none of fluid from the heart." },
      {
        id: "ge-ruq", syn: "abdomen abdominal belly liver right upper quadrant", m: "Press under the right ribs, feel for the liver edge", f: "Not tender. Liver not felt.", ev: ["e_no_ruq"],
        why: "Pain here would raise severe preeclampsia with a swollen liver, and HELLP syndrome (hemolysis, high liver enzymes, low platelets)."
      },
      { id: "ge-uterus", syn: "abdomen abdominal belly uterus womb", m: "Uterus and lower belly", f: "Firm, at the level of the pubic bone, not tender.", ev: ["no_sepsis_source"], why: "As it should be twelve days after a birth. A large, soft, tender uterus would mean infection or tissue left behind." },
      { id: "ge-perineum", m: "Lochia and perineum, with the obstetric nurse", f: "Scant, brown-pink, no smell. The second-degree tear is healing.", ev: ["no_sepsis_source"], why: "No infection in the birth canal. A foul smell or pus would give fever and confusion another source." },
      { id: "ge-breasts", m: "Breasts", f: "Full and soft, milk present. No red or hot area.", ev: ["no_sepsis_source"], why: "No mastitis. A hot, red segment would explain a fever, and she has none." },
      {
        id: "ge-back", syn: "epidural site back spine puncture sites", m: "Epidural and blood patch sites: look, press, tap along the spine", f: "Two healed punctures, at L2–L3 and L3–L4. Dry. No redness, swelling, tenderness or fluid.", ev: ["no_epidural_infection"],
        why: "A leak or an abscess would show here first. Back pain with fever, or two weak legs, would mean an MRI of the spine tonight."
      },
      {
        id: "ge-edema", syn: "swelling edema ankles hands", m: "Edema: eyelids, fingers, shins pressed for 10 seconds", f: "None. Her ring turns freely.", ev: ["e_no_edema"],
        why: "Swelling is common after any birth and proves little. Its absence, with clean urine and normal platelets, takes a little more weight off preeclampsia."
      },
      {
        id: "ge-calves", syn: "calf swelling calves dvt leg clot", m: "Calves: circumference 10 cm below the knee, squeeze, look for dilated veins", f: "36 cm on both sides, soft, not tender.", ev: ["e_calves_soft"],
        why: "A clot in the leg is unlikely. One swollen, tender calf after a birth would need an ultrasound the same day."
      },
      {
        id: "ge-skin", syn: "skin rash petechiae bruises", m: "Skin and nails: petechiae, net-like rash, splinters, needle marks", f: "Pale. No petechiae, no net-like pattern, no splinters. Old oven burns on both forearms. No needle marks.", ev: ["no_petechiae"],
        why: "Petechiae with a seizure after a birth would raise thrombotic thrombocytopenic purpura: small clots everywhere and few platelets."
      },
      {
        id: "ge-hydration", syn: "dehydration dry mucous membranes", m: "Hydration: tongue, skin fold at the collarbone, nail refill, urine bag", f: "Dry tongue, skin fold slow to flatten, refill 3 seconds. 45 mL of dark urine in the last hour.", abn: true, ev: ["poor_intake"], extra: true,
        why: "Dry after two weeks of coffee and half a bottle of water a day. She needs fluid. This also argues against a drug that dries her out further, such as repeated mannitol."
      },
      {
        id: "ge-magnesium", syn: "magnesium toxicity", m: "Magnesium check: knee reflexes, breathing, urine, alertness", f: "Both knee reflexes present, 14 breaths a minute, 45 mL of urine an hour.",
        why: "The knee reflex is the first thing to go, at 3.5 to 5 mmol/L[@Lu2000]. Hers are present, and brisker on the left. Magnesium is not causing the weakness."
      }
    ]
  },
  {
    group: "Consciousness and thinking",
    items: [
      {
        id: "ms-gcs", syn: "gcs glasgow coma scale level of consciousness mental status alertness", m: "Glasgow Coma Scale, each part scored on its own", f: "Eyes open by themselves (4), oriented (5), obeys (6): 15. She looks drowsy and still scores 15.", ev: ["e_drowsy"],
        why: "The scale is coarse at the top. Write down both: the number, so that the next person can see a fall, and the word drowsy."
      },
      { id: "ms-orient", syn: "orientation mental status", m: "Orientation: name, place, month, why she is here", f: "All correct. She needs ten seconds for the month.", why: "Slow but right. A wrong month tomorrow would be a change." },
      {
        id: "ms-attention", syn: "attention mental status concentration", m: "Months of the year backward, timed", f: "45 seconds, two errors, loses the thread once.", abn: true, ev: ["e_drowsy"],
        why: "Attention is what goes first with a tired, irritated or squeezed brain. It says that something is wrong, not where."
      },
      { id: "ms-memory", m: "Three words, asked again after 5 minutes", f: "Two of three, the third with a hint. No memory between the foot and the oxygen mask.", why: "She remembers the foot. The seizure began while she was awake, in one place, and only then spread. A seizure that starts everywhere at once leaves no memory of its beginning." },
      {
        id: "ms-language", syn: "speech aphasia language", m: "Language: name, repeat, read, follow a three-step command", f: "Normal, slow. Names pen, watch and buckle, repeats a sentence, folds a sheet with the right hand and puts it on the floor.", ev: ["e_language_normal"],
        why: "Language is intact in a right-handed person, so the trouble is not in the left hemisphere. Wrong words would move the lesion to the other side."
      },
      {
        id: "ms-neglect", syn: "neglect inattention line bisection", m: "Mark the middle of a 20 cm line, cross out all the stars on a sheet", f: "Marks 6 mm to the right of the middle. Misses 2 of 27 stars on the left, none on the right.", abn: true, ev: ["e_extinction"],
        why: "A slight pull to the right: the right parietal lobe attends less to the left side."
      },
      {
        id: "ms-mood", m: "Mood and what she thinks about", f: "Tired, worried, dry humor. No voices, no false beliefs. Asks twice whether she may feed the baby.", ev: ["no_psychosis"], extra: true,
        why: "“Exhausted” and “postpartum psychosis” are the labels that delay this kind of patient. Swollen discs and a weak leg do not come from either."
      }
    ]
  },
  {
    group: "Sight, pupils, optic discs",
    items: [
      { id: "ey-acuity", syn: "vision visual acuity eye chart", m: "Acuity, each eye, near card (she wears no glasses)", f: "Right 20/25, left 20/25.", why: "Central sight holds until late when discs swell. A good result on the card does not excuse you from looking at the discs." },
      { id: "ey-color", m: "Color plates, each eye", f: "14 of 14 with each eye.", why: "With inflammation of the optic nerve color goes early. Here the nerves still work." },
      {
        id: "ey-fields", syn: "visual fields confrontation hemianopia", m: "Fields to confrontation: count fingers in four quadrants, each eye", f: "Full in each eye.", ev: ["fields_full"],
        why: "The optic radiation is spared. A loss on the left side in both eyes would have moved the lesion further back and down."
      },
      {
        id: "ey-blindspot", m: "Blind spot, mapped with a red pin against your own", f: "In each eye about twice as wide as the examiner’s.", abn: true, ev: ["e_visual_fields_bs"], extra: true,
        why: "The blind spot is the shadow of the optic disc. It grows when the disc swells, and it is the first change that visual field testing picks up."
      },
      {
        id: "ey-pupils", syn: "pupils light reflex afferent defect apd cranial nerves", m: "Pupils in light and dark, then the swinging flashlight", f: "4 mm, constrict to 2 mm, equal and brisk. No relative afferent defect.", ev: ["e_pupils_normal"],
        why: "With a mass on the right the pupil to fear is a large, slow right one. Write the size down now so that the night team has something to compare."
      },
      {
        id: "ey-fundus-r", syn: "fundoscopy funduscopy ophthalmoscopy fundus papilledema optic disc discs", anim: { kind: "cvst-fundus", opts: { eyes: ["R"] }, label: "What you see: right disc", title: "Right optic disc" }, m: "Right optic disc: dark room, she looks at the door handle, direct ophthalmoscope", f: "Swollen. The edge is blurred all the way round with a gray halo, and two vessels disappear as they cross it. Two flame-shaped hemorrhages at the margin.",
        abn: true, ev: ["e_papilledema", "e_papilledema_g3", "e_fundus_hemorrhage"],
        why: "Two swollen discs with good sight mean raised pressure in the head until proven otherwise. This is grade 3 on Frisén’s scale from 0 to 5: vessels are hidden where they leave the disc. A disc needs days to get there. The pressure was up long before 03:20, and nobody can blame the convulsion for it. The grading works: from photographs it had a specificity of 88 to 96% and a sensitivity of 93 to 100%[@Frisen1982]."
      },
      {
        id: "ey-fundus-l", syn: "fundoscopy funduscopy ophthalmoscopy fundus papilledema optic disc discs", anim: { kind: "cvst-fundus", opts: { eyes: ["L"] }, label: "What you see: left disc", title: "Left optic disc" }, m: "Left optic disc, the same way", f: "Swollen like the right one: the edge is blurred all the way round and vessels disappear as they cross it. Three flame-shaped hemorrhages at the margin.", abn: true, ev: ["e_papilledema", "e_papilledema_g3", "e_fundus_hemorrhage"],
        why: "Both sides, so think of pressure. One swollen disc alone would point to that eye or its nerve."
      },
      {
        id: "ey-svp", syn: "venous pulsation spontaneous", m: "Veins on the disc: do they pulse?", f: "No pulsation in either eye. The veins are full and winding.", abn: true, ev: ["no_svp"], extra: true,
        why: "Pulsing veins argue for normal pressure. Still veins alone mean little, since many healthy people have them. With grade 3 swelling they fit."
      },
      {
        id: "ey-retina", m: "The rest of the retina: arteries, cotton-wool spots, exudates, macula", f: "Arteries of normal width, no nicking, no cotton-wool spots, no exudates. Macula flat.", ev: ["no_htn_retinopathy"],
        why: "Blood pressure high enough to swell the discs leaves marks: narrow arteries and cotton-wool spots. Hers are clean, so the discs are swollen from inside the skull."
      }
    ]
  },
  {
    group: "Eye movements and lids",
    items: [
      {
        id: "em-rest", m: "Alignment: cover and uncover each eye, across the room and near", f: "Eyes turned in by 8 prism diopters looking across the room, by 2 at near.", abn: true, ev: ["e_cn6"],
        why: "Turned in more at distance than near is the signature of weak outward movement: distance needs the eyes parallel."
      },
      {
        id: "em-versions", syn: "eye movements extraocular cranial nerves abduction sixth nerve gaze", m: "Follow a finger to both sides, up and down", f: "Looking left, the left eye stops about halfway (−2). Looking right, the right eye falls a little short (−1). Turning in, up and down are full.", abn: true, ev: ["e_cn6"],
        why: "Both sixth nerves are weak, the left more. When pressure in the skull rises, these long thin nerves fail wherever the lesion is. The sign tells you that the pressure is up. It does not tell you where the lesion sits.",
        anim: { kind: "exam", opts: { lesion: { name: "Her eye movements", short: "Her eyes", desc: "Looking left, the left eye stops about halfway. Looking right, the right eye falls a little short. Everything else is full.",
          R: { right: { gain: 0.75, vel: 0.55, pulse: 0.62 }, rest: 1.5 }, L: { left: { gain: 0.5, vel: 0.3, pulse: 0.4 }, rest: -3 } } }, label: "Animation of her eye movements", title: "Her eye movements" }
      },
      {
        id: "em-double", syn: "diplopia double vision", m: "Double vision: far or near, which direction makes it worse?", f: "Two pictures side by side across the room, wider when she looks left. One picture at reading distance.", abn: true, ev: ["distance_diplopia"],
        why: "It fits the weak left eye. She did not mention it, because all she looks at is at arm’s length."
      },
      { id: "em-saccades", m: "Quick looks from one finger to the other", f: "The left eye is slow and short on its way out. All other jumps are quick and land on target.", abn: true, ev: ["e_cn6"], why: "A weak muscle is slow as well as short. A muscle that is only held back, by scar or swelling in the orbit, stays fast until it stops." },
      {
        id: "em-gaze", m: "Do the eyes rest to one side? Can both cross the middle?", f: "No preference. Both eyes cross the middle in both directions.",
        why: "During the seizure her head and eyes were driven to the left, away from an irritated right hemisphere. Eyes resting to the right now would mean that the right frontal eye field is out of action."
      },
      { id: "em-nystagmus", m: "Nystagmus, straight ahead and to the sides; lids after 60 seconds of looking up", f: "No nystagmus. No drooping.", why: "Nothing from the brainstem, the cerebellum or the neuromuscular junction." },
      {
        id: "em-horner", m: "Lids and pupils compared in the dark, for a Horner syndrome", f: "No drooping lid, no smaller pupil.", ev: ["no_horner"], extra: true,
        why: "A small pupil with a slightly low lid would point to a tear in the wall of the carotid artery, which can follow hours of pushing."
      }
    ]
  },
  {
    group: "Face, mouth, hearing",
    items: [
      { id: "cn-face-feel", m: "Touch and pin on forehead, cheek and jaw; corneal reflexes", f: "Equal on both sides. Corneal reflexes brisk.", why: "The fifth nerves and the brainstem behind them work. Numbness on one side of the face would make the lesion larger or put it lower." },
      {
        id: "cn-face", syn: "facial droop facial weakness cranial nerves smile", m: "Show the teeth, shut the eyes tight, then watch a real smile", f: "Equal, also when Marco makes her laugh.", ev: ["face_spared"],
        why: "The arm and leg are weak and the face is not. When the middle cerebral artery blocks, the face usually goes with the arm. A spared face and a leg that is worst put the lesion near the midline, at the top."
      },
      { id: "cn-hearing", m: "Finger rub at each ear", f: "Equal. The whoosh gets louder when she leans back.", why: "A noise in time with the pulse is blood flow, and hers follows the pressure in her head. Ringing with poor hearing on one side would belong to the ear." },
      { id: "cn-bulbar", syn: "cranial nerves swallow gag dysarthria", m: "Voice, palate, tongue, shoulder shrug, a few sips of water", f: "Clear voice, palate rises evenly, tongue in the middle, shoulders strong. Drinks without coughing.", why: "She can take tablets, and she can drink. Both matter in the next hour." }
    ]
  },
  {
    group: "Strength",
    items: [
      { id: "mo-tone", m: "Bulk and tone, roll and lift each knee off the bed", f: "Normal bulk. The left leg is a little floppy, the arms are equal.", abn: true, why: "Fresh weakness from the brain is floppy at first. Stiffness comes later." },
      {
        id: "mo-drift", syn: "pronator drift arm drift", anim: { kind: "rig", opts: { scene: "body", person: "cvst", action: "arms", side: "L", arms: { R: "hold", L: "pronate" }, palms: "up", hold: 10 }, label: "Animation: her arms", title: "Arms out for ten seconds" }, m: "Arms out, palms up, eyes closed, 10 seconds", f: "The left arm turns inward and sinks about 10 cm. It does not reach the bed.", abn: true, ev: ["e_weak_focal"],
        why: "A drift with inward turning comes from the motor pathway in the brain. An arm that wanders up or sideways would be a problem of position sense."
      },
      {
        id: "mo-legraise", syn: "leg drift leg raise", anim: { kind: "rig", opts: { scene: "body", person: "cvst", action: "legs", side: "L", legs: { R: "hold", L: "falls" } }, label: "Animation: one leg, then the other", title: "Each leg for five seconds" }, m: "Lift one leg 30 degrees and hold it for 5 seconds", f: "Right leg holds. The left leaves the bed and drops back within 3 seconds.", abn: true, ev: ["e_weak_focal", "e_leg_gt_arm"],
        why: "The arm drifts, the leg falls. The leg is the worse limb, and the page did not mention it."
      },
      {
        id: "mo-power", syn: "strength motor power muscle weakness mrc", m: "Power, muscle by muscle (MRC scale, 0 to 5)", table: "power", abn: true, ev: ["e_weak_focal", "e_leg_gt_arm"],
        why: "Read the pattern before the numbers: leg worse than arm, face spared. The strip of cortex that moves the leg and the foot lies on the inner side of the hemisphere, next to the midline. The face lies far down on the outer side."
      },
      { id: "mo-fine", syn: "finger tapping foot tapping dexterity", m: "Finger taps and foot taps, 10 seconds each", f: "Fingers: right 44, left 28. Foot: right 30, left 6.", abn: true, ev: ["e_leg_gt_arm"], why: "Speed shows what strength hides. The left foot is slower than anything else." },
      {
        id: "mo-twitch", syn: "ongoing seizure twitching jerking", m: "Uncover both feet and watch them for a full minute", f: "No twitching of the foot, the leg, the hand or the corner of the mouth.", ev: ["no_ongoing_seizure"], extra: true,
        why: "Small regular jerks of one foot would mean a seizure that has not ended, and it is easily missed under a blanket."
      },
      { id: "mo-trunk", m: "Sit on the edge of the bed without support, two people beside her", f: "Leans to the left, corrects when told.", abn: true, why: "She must not get up to the crib alone tonight." }
    ]
  },
  {
    group: "Reflexes",
    items: [
      { id: "rf-grid", syn: "deep tendon reflexes knee jerk hyperreflexia", m: "Tendon reflexes, side against side", table: "reflex", abn: true, ev: ["e_reflex_babinski"], why: "Brisk on one side only. Severe preeclampsia makes them brisk on both." },
      { id: "rf-plantar", syn: "babinski sign plantar response toes extensor", anim: { kind: "rig", opts: { scene: "body", person: "cvst", action: "plantar", plantar: { R: "down", L: "up" } }, label: "Animation: both soles", title: "Stroke the outer edge of each sole" }, m: "Stroke the outer edge of each sole, heel to toes", f: "Right big toe down. Left big toe up, the others fan.", abn: true, ev: ["e_reflex_babinski"], why: "A toe that goes up means the pathway from the right motor cortex is hurt. It can also appear for a while after any convulsion, which is one more reason to look again before you leave." },
      {
        id: "rf-clonus", syn: "clonus ankle beats", m: "Ankle clonus: knee bent, foot pushed up briskly and held", f: "Not a single beat on either side.", ev: ["e_no_clonus"],
        why: "Repeated beats would support preeclampsia. Their absence carries less weight here, because magnesium damps reflexes."
      },
      { id: "rf-hoffmann", m: "Flick the nail of the middle finger and watch the thumb", f: "Left thumb bends, right does not.", abn: true, ev: ["e_reflex_babinski"], why: "The arm belongs to the same story as the leg, only milder." }
    ]
  },
  {
    group: "Feeling",
    items: [
      { id: "se-touch", syn: "sensation sensory light touch pinprick sensory level", m: "Light touch and pin on hands, trunk and feet, looking for a level", f: "Equal on both sides. No level on the trunk.", ev: ["no_sensory_level"], why: "No sign of a spinal cord problem after the epidural." },
      { id: "se-vibration", syn: "vibration tuning fork", m: "Tuning fork (128 Hz) on the big toes, timed", f: "Right 14 seconds, left 13 seconds.", why: "Normal and equal, so the nerves and the cord carry the signal. The next test shows whether the brain can read it." },
      {
        id: "se-position", syn: "proprioception joint position", m: "Big toe up or down, eyes closed, 10 small movements each side", f: "Left: 5 of 10 right, which is guessing. Right: 10 of 10. Fingers normal on both sides.", abn: true, ev: ["e_cortical_sensory"],
        why: "Pin and vibration arrive, but she does not know where the toe is. The signal gets to the brain and is not read. That is the parietal cortex for the foot, right behind the motor strip."
      },
      {
        id: "se-extinction", syn: "extinction double simultaneous stimulation neglect", m: "Touch one hand, the other, or both at once, eyes closed, 10 double touches", f: "Feels each hand alone every time. Touched on both, she misses the left 7 times out of 10.", abn: true, ev: ["e_extinction"],
        why: "This is called extinction: the right parietal lobe drops the left side when it has to compete. If single touches on the left were missed too, that would be plain loss of feeling."
      },
      { id: "se-numbers", m: "Numbers drawn on the palm, eyes closed", f: "Right 5 of 5. Left 1 of 5.", abn: true, ev: ["e_cortical_sensory"], extra: true, why: "A second cortical sign on the left. The lesion reaches from the motor strip back into the parietal lobe." }
    ]
  },
  {
    group: "Coordination and standing",
    items: [
      { id: "co-finger", syn: "cerebellar coordination ataxia finger nose dysmetria", m: "Finger to nose, quick hand turns", f: "Right normal. Left slow and a little clumsy, as expected from the weakness. No tremor at the target.", why: "Clumsy in proportion to weak is not the cerebellum." },
      { id: "co-heel", syn: "heel shin ataxia", m: "Heel down the shin", f: "Right normal. The left is too weak to judge.", why: "Too weak to judge is an answer. It does not count as ataxia, and it scores 0 for ataxia on the stroke scale." },
      { id: "ga-stand", syn: "gait walk walking stand", m: "Standing and walking", f: "Not tested: weak leg, high pressure, two hours after a seizure.", why: "Write that it was not tested and why. An empty line reads as normal to the next person." }
    ]
  },
  {
    group: "Numbers for the next person",
    items: [
      {
        id: "sc-nihss", syn: "nihss nih stroke scale score", m: "NIH Stroke Scale, item by item", table: "nihss", abn: true, ev: ["e_weak_focal"],
        why: "Six points. The scale was made for blocked arteries and gives a leg few points. Use it here to notice change."
      },
      {
        id: "sc-recheck", syn: "reexamine repeat exam again later todd paresis", m: "Look at the left leg again before you leave the room, 20 minutes later", f: "She is more awake than at 05:15. The left ankle is still 3 of 5.", abn: true, ev: ["deficit_not_fading"], extra: true,
        why: "Weakness after a seizure (Todd paresis) fades over hours while the patient wakes up. If she clears and the leg does not, the leg has a lesion behind it."
      }
    ]
  }
],

tables: {
  power: {
    cols: ["", "Right", "Left"],
    rows: [
      ["Shoulder out (deltoid)", "5", "4"],
      ["Elbow bend (biceps)", "5", "4"],
      ["Elbow straighten (triceps)", "5", "4"],
      ["Wrist up (wrist extensors)", "5", "4"],
      ["Fingers straight (finger extensors)", "5", "4"],
      ["Index finger out (first dorsal interosseous)", "5", "4"],
      ["Hip up (iliopsoas)", "5", "3"],
      ["Knee straighten (quadriceps)", "5", "4−"],
      ["Knee bend (hamstrings)", "5", "4−"],
      ["Foot down (gastrocnemius)", "5", "4−"],
      ["Foot up (tibialis anterior)", "5", "3"],
      ["Big toe up (extensor hallucis longus)", "5", "3"]
    ]
  },
  reflex: {
    cols: ["", "Right", "Left"],
    rows: [
      ["Biceps (C5–C6)", "2+", "3+"],
      ["Brachioradialis (C5–C6)", "2+", "3+"],
      ["Triceps (C7)", "2+", "3+"],
      ["Knee (L3–L4)", "2+", "3+"],
      ["Ankle (S1)", "2+", "3+, no clonus"],
      ["Jaw", "normal", ""]
    ]
  },
  nihss: {
    cols: ["Item", "Finding at 05:15", "Points"],
    rows: [
      ["1a Alertness", "Drowsy, wakes to voice", "1"],
      ["1b Questions (month, age)", "Both right", "0"],
      ["1c Commands", "Both done", "0"],
      ["2 Gaze", "Weak sixth nerves", "1"],
      ["3 Visual fields", "Full", "0"],
      ["4 Face", "Equal", "0"],
      ["5 Left arm", "Drifts, does not reach the bed", "1"],
      ["5 Right arm", "Holds", "0"],
      ["6 Left leg", "Falls to the bed within 5 seconds", "2"],
      ["6 Right leg", "Holds", "0"],
      ["7 Ataxia", "None beyond the weakness", "0"],
      ["8 Feeling (pin)", "Equal", "0"],
      ["9 Language", "Normal", "0"],
      ["10 Speech", "Clear", "0"],
      ["11 Extinction", "Left hand, to touch", "1"],
      ["<b>Total</b>", "", "<b>6</b>"]
    ]
  }
},

dispo: {
  tab: "Decision", step: "06:15 on Day 0: decide about the blood thinner", phase: 2,
  q: "Day 0, 06:15. You have looked at the new scan. She also has 24 mL of blood in the right hemisphere, and obstetrics stopped her enoxaparin two hours ago because of it. What do you do about anticoagulation in the next half hour?",
  options: [
    { id: "hold", label: "Nothing for now", detail: "Repeat the CT in 24 hours. Start if the hemorrhage has not grown.", then: "Tomorrow’s CT shows the hemorrhage as it is today, or larger. Either way the veins are still closed, the clot has had 24 more hours, and you face the same question with a sicker patient.", inpatient: true },
    { id: "proph", label: "Back to the preventive dose", detail: "Enoxaparin 40 mg once a day, as a compromise.", then: "Forty milligrams a day is less than a third of the treatment dose, 140 mg. It prevents a clot in somebody who lies in bed. It does not stop one that is growing, and for a day everybody believes that she is being treated.", inpatient: true },
    { id: "treat", label: "Full treatment dose now", detail: "Enoxaparin 1 mg/kg (70 mg) every 12 hours, or a heparin drip without a bolus. Neuro ICU, checks every hour.", inpatient: true },
    { id: "evt", label: "Angiography suite first", detail: "Open the blockage through a catheter, then decide about drugs.", then: "The room needs 40 minutes to open. Then she lies flat for two hours, the position she cannot bear, and she needs a blood thinner afterwards anyway. In the one trial as many did well without the catheter. Keep the rescue for the day the drug fails.", inpatient: true },
    { id: "reverse", label: "Reverse and operate", detail: "Protamine, then ask neurosurgery to remove the hemorrhage.", then: "Protamine finds next to nothing to reverse: one small dose, nine hours ago. It can drop her pressure. The surgeon then cuts swollen cortex full of tense veins below a vein that stays closed, and the drug for the cause is off the table for days.", inpatient: true }
  ],
  actual: "treat",
  reveal: `<p><b>What happened:</b> enoxaparin <b>70 mg under the skin at 06:25</b>, 35 minutes after the scan, then every 12 hours. She went to the neuro ICU at 07:20.</p>
<ul>
<li><b>Why a blood thinner in someone who bleeds:</b> blood reaches the right hemisphere through the arteries and cannot leave, because the superior sagittal and right transverse sinuses are blocked by clot. The pressure behind the block made the vessel leak. Stopping the clot treats the cause of the bleeding.</li>
<li><b>How good the evidence is:</b> thin, and all in one direction. First trial, 20 patients: 8 of 10 recovered fully on heparin, 1 of 10 on placebo. The same group looked back at patients who already had a hemorrhage: 4 of 27 died with heparin (15%), 9 of 13 without it (69%)[@Einhaupl1991]. All trials pooled, 79 patients: relative risk of death 0.33, 95% CI 0.08 to 1.21, so chance is not excluded[@Coutinho2011]. In a later cohort of 174 patients, anticoagulation was not associated with growth of the hemorrhage (P = 0.62)[@Shakibajahromi2019].</li>
<li><b>Nothing for now, or the preventive dose:</b> the block grows while you wait. The 24-hour CT answers a question about the hemorrhage, and the hemorrhage is the smaller problem.</li>
<li><b>Catheter first:</b> in a trial of 67 patients with severe disease, 67% were free of disability at 12 months with the catheter and 68% without it[@Coutinho2020]. Keep it for someone who gets worse on treatment.</li>
<li><b>Reverse and operate:</b> protamine feeds the block. Surgery is for a brain that is being pushed out of its place. Her shift is 3 mm and her cisterns are open.</li>
<li><b>Injection or drip:</b> both are accepted. The European guideline suggests low molecular weight heparin[@Ferro2017]. Choose the drip if the surgeon expects to operate tonight, because it can be turned off.</li>
</ul>`
},

dx: {
  title: "Cerebral venous thrombosis after a birth: superior sagittal and right transverse sinuses, with a hemorrhagic venous infarct in the right frontal and parietal lobes",
  bullets: [
    "<b>Two headaches, one label.</b> The first was a leak after the epidural: worse upright, cured by the patch. The second was raised pressure: worse flat, at 4 a.m., with coughing. The two may belong to one story: when spinal fluid leaks out, the veins in the head widen to fill the room, and the blood in them slows down. In 13 patients the flow in one large sinus fell by 47% after a lumbar puncture[@Canhao2005].",
    "<b>Pressure, seen at the bedside:</b> grade 3 disc swelling in both eyes, both sixth nerves weak, vision going gray on standing.",
    "<b>Lesion, seen at the bedside:</b> a seizure that began in the left foot, leg weaker than arm, face spared, extinction on the left. That is the top of the right hemisphere beside the midline, under the superior sagittal sinus.",
    "<b>Proof:</b> CT venogram with no filling of the posterior superior sagittal, right transverse and upper sigmoid sinuses. The first CT showed the dense sinuses too; the first read did not mention them.",
    "<b>Why her, why now:</b> five risks met. The first six weeks after a birth: 10.8 times the odds of a clot, stroke or heart attack compared with the same weeks a year later (95% CI 7.8 to 15.1)[@Kamel2014]. A headache after a dural puncture: 19 times the odds of a clot in the brain’s veins or a bleed under the dura (11.2 to 32.1)[@Guglielminotti2019]. Anemia: 3.6 times in women (2.1 to 6.0)[@Coutinho2015]. One copy of factor V Leiden: 2.7 times (2.2 to 3.4)[@Li2018]. Too little to drink: nobody has measured how much it adds; 22.9% of 553 women with this illness around a birth were dry[@Khan2023]. Most women with any one of these never have a clot.",
    "<b>What it was not:</b> eclampsia. Pressures of 138 to 148 that settled to 128 without a drug, normal platelets, creatinine, liver enzymes and urine protein, and no posterior edema on MRI. None of these alone excludes it. The venogram gives a better explanation for all of it.",
    "<b>Outcome:</b> home on Day 9, back at the bakery half days in month 4, warfarin stopped at month 6. In a cohort of 624 patients followed for a median of 16 months, 79% ended with no symptoms or minor ones, and 8.3% had died[@Ferro2004]."
  ],
  source: "Composite teaching case. Sofia Marchetti, her family and her record number are fictional. Values without a citation are teaching values. The credits list the source and license of every scan and say what was modified."
},

refs: {
  Canhao2005: { pmid: "15528885", doi: "10.1159/000081912", au: ["Canhão P", "Batista P", "Falcão F"], n: 3, title: "Lumbar puncture and dural sinus thrombosis--a causal or casual association?", j: "Cerebrovasc Dis", y: 2005, v: "19", i: "1", p: "53-6" },
  Khan2023: { pmid: "36566747", doi: "10.1159/000527155", au: ["Khan M", "Arauz A", "Uluduz D"], n: 8, title: "Predictors of Mortality and Functional Outcome in Pregnancy and Puerperium-Related Cerebral Venous Thrombosis", j: "Cerebrovasc Dis", y: 2023, v: "52", i: "4", p: "393-400" },
  Li2018: { pmid: "30157246", pmc: "PMC6114929", doi: "10.1371/journal.pone.0203309", au: ["Li X", "Cui L", "Li Y"], n: 7, title: "Prevalence and geographical variation of Factor V Leiden in patients with cerebral venous thrombosis: A meta-analysis", j: "PLoS One", y: 2018, v: "13", i: "8", p: "e0203309" },
  Epiney2005: { pmid: "15670031", doi: "10.1111/j.1538-7836.2004.01108.x", au: ["Epiney M", "Boehlen F", "Boulvain M"], n: 8, title: "D-dimer levels during delivery and the postpartum", j: "J Thromb Haemost", y: 2005, v: "3", i: "2", p: "268-71" },
  Banks2001: { pmid: "15321606", doi: "10.1054/ijoa.2000.0826", au: ["Banks S", "Paech M", "Gurrin L"], n: 3, title: "An audit of epidural blood patch after accidental dural puncture with a Tuohy needle in obstetric patients", j: "Int J Obstet Anesth", y: 2001, v: "10", i: "3", p: "172-6" },
  Lu2000: { pmid: "10803454", doi: "10.2165/00003088-200038040-00002", au: ["Lu JF", "Nightingale CH"], n: 2, title: "Magnesium sulfate in eclampsia and pre-eclampsia: pharmacokinetic principles", j: "Clin Pharmacokinet", y: 2000, v: "38", i: "4", p: "305-14" },
  Korhonen1997: { pmid: "9365402", au: ["Korhonen J", "Alfthan H", "Ylöstalo P"], n: 5, title: "Disappearance of human chorionic gonadotropin and its alpha- and beta-subunits after term pregnancy", j: "Clin Chem", y: 1997, v: "43", i: "11", p: "2155-63" }
}

});
