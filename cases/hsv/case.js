/* The chart of case hsv, part 1: patient, phases, history, examination, tables, vitals, flowsheets, decision, diagnosis.
   Composite teaching case. Every value here comes from dossiers/hsv.facts.md, the single source of truth; change it there first.
   Notes, medications and timeline: notes.js. Orders, reasoning engine, costs: part 2. Animations wanted: work/hsv/TODO.md. */
CASEPACK({ id: "hsv", rev: 6, footer: "Consult · Floor 9 East",

/* the second illness, kept back until phase 8. The virus is named in phase 5: work/hsv/spoil_check.mjs looks for its names in phases 1 to 4 */
spoilers: ["NMDAR", "NMDA receptor", "anti-NMDA"],

row: {
  bed: "Floor 9E", title: "Still confused on day 3 of antibiotics",
  cc: "59F, UTI with delirium, hospital day 3 on ceftriaxone, still confused. CT head read as normal. Family says she is 'not making sense'. Dementia work-up? Not urgent.",
  from: "Hospital Medicine", urgency: "Routine", paged: "14:05", setting: "Floor", minutes: 50,
  topic: "Herpes simplex encephalitis, and the immune encephalitis after it",
  lesson: "Fever plus new trouble with words or memory is herpes encephalitis until proven otherwise: start acyclovir before the scan and the spinal tap are finished, and do not stop it for one negative early test.",
  objectives: [
    "Tell aphasia and amnesia from delirium in five minutes at the bedside",
    "Read spinal fluid as a pattern, and say what one negative test is worth",
    "Treat on suspicion with the right dose, weight and fluids, and know the second illness that can follow within weeks, and how it is treated"
  ],
  level: "Core"
},

patient: {
  name: "Linda Cheng", initials: "L. C.", age: "59 y", sex: "F", pronoun: "she", race: "Asian (Chinese American)", hand: "right", weight: "57 kg", kg: 57, height: "158 cm",
  bmi: "22.8", allergies: "None known", code: "Full", pcp: "Internal medicine, community practice", job: "School librarian", mrn: "TC-0010", dob: "",
  languages: "English, Cantonese", portrait: "img/portrait.svg", portraitCredit: "Illustration made for this case; not a real person.", cc: "Fever and confusion",
  look: { tone: 0.7, iris: "brown", hair: "black", age: 59 }
},

/* One phase for each hour at which results come back, so that nothing is on the screen before its time. The labels are short, so that the clock has room beside them, and say no more than the hour: all of them can be read from the start */
phases: [
  { label: "Page", sub: "The page, the floor, the first two days", location: "Floor 9 East, room 14", encounter: "Inpatient, hospital day 3", attending: "Hospital Medicine", when: "Day 0 · 14:05" },
  { label: "14:30", sub: "Tuesday, 14:30: at the bedside, and a decision", location: "Floor 9 East, room 14", encounter: "Inpatient, hospital day 3", attending: "Hospital Medicine, neurology consulting", when: "Day 0 · 14:30", open: { tab: "dispo" } },
  { label: "Afternoon", sub: "Tuesday, 17:45: what has come back", location: "Floor 9 East, room 14", encounter: "Inpatient, hospital day 3", attending: "Hospital Medicine, neurology consulting", when: "Day 0 · 17:45", open: { tab: "history" } },
  { label: "Night", sub: "Tuesday, 19:30, to Wednesday morning", location: "Neuro step-down 5", encounter: "Inpatient, transferred to neurology", attending: "Neurology (inpatient)", when: "Day 0 · 19:30", open: { tab: "history" } },
  { label: "Day 2", sub: "Thursday, 10:40, and Friday", location: "Neuro step-down 5", encounter: "Inpatient, neurology", attending: "Neurology (inpatient)", when: "Day 2 · 10:40", open: { tab: "history" } },
  { label: "Day 4 on", sub: "Saturday, 08:10, and the days after", location: "Neuro step-down 5", encounter: "Inpatient, neurology", attending: "Neurology (inpatient)", when: "Day 4 · 08:10", open: { tab: "history" } },
  { label: "Week 5", sub: "Day 35, 14:00", location: "Emergency department, ED 11", encounter: "ED visit", attending: "Emergency Medicine, neurology consulting", when: "Day 35 · 14:00", open: { tab: "history" } },
  { label: "Month 6", sub: "Day 37 to month 6", location: "Neurology ward, then clinic", encounter: "Inpatient, then clinic", attending: "Neurology", when: "Day 48 · 11:00", open: { tab: "history" } }
],

/* the first decision opens with phase 2: its question already contains the examination */
tabs: { dispo: 2, timeline: 1 },
recorded: "As recorded on Day 0 at 14:30, before the first dose of the new drugs. If you ask or examine her again later, the answers of that hour stand on top; the rest is in the notes and flowsheets.",

consult: {
  time: "Day 0 · 14:05", from: "Hospital Medicine attending", urgency: "Routine",
  reason: "“59F, UTI with delirium, hospital day 3 on ceftriaxone, still confused. CT head read as normal. Family says she is ‘not making sense’. Dementia work-up? Not urgent.” By phone three minutes later: she was admitted on Sunday with fever and confusion, white cells in the urine and a normal CT, and has had ceftriaxone every day since. The nurses score her as delirious every shift. Her mother has dementia. She has not cleared the way the team expected.",
  question: "Dementia work-up? Not urgent."
},

handoff: {
  time: "Day 0 · 14:12", from: "9 East day nurse",
  note: "She is no trouble at all. Awake whenever I go in, smiles at you, walks to the bathroom by herself. She has never pulled at her IV. CAM positive every shift: she gets the date and the place wrong. 38.3 this morning, acetaminophen at six. The antibiotic went in at nine. She ate half her breakfast when I put the spoon in her hand. The daughter has been asking all morning for someone to come and listen to her."
},

vitals: [
  { t: "Day −2 17:52 (ED triage)", T: "38.9 °C", HR: "104", BP: "138/80", RR: "18", SpO2: "98% RA", pain: "points to her forehead", more: [["GCS", "14 (E4 V4 M6)"]] },
  { t: "Day −1 08:00", T: "38.4 °C", HR: "92", BP: "126/72", RR: "16", SpO2: "97% RA", pain: "not scored", more: [["GCS", "14 (E4 V4 M6)"]] },
  { t: "Day 0 08:00", T: "38.3 °C", HR: "90", BP: "124/72", RR: "16", SpO2: "97% RA", pain: "not scored", more: [["GCS", "14 (E4 V4 M6)"]] },
  { t: "Day 0 14:30 (neurology)", T: "38.8 °C", HR: "96", BP: "128/74", RR: "18", SpO2: "98% RA", pain: "“seven o'clock”", phase: 2, more: [["GCS", "14 (E4 V4 M6)"]] },
  { t: "Day 0 17:45", after: ["p-csf", "lp"], T: "38.4 °C", HR: "88", BP: "122/72", RR: "16", SpO2: "97% RA", pain: "her hand on her forehead", phase: 3, more: [["GCS", "14 (E4 V4 M6)"]] },
  { t: "Day 0 22:15 (after MRI)", after: "p-talk", T: "38.2 °C", HR: "88", BP: "122/70", RR: "16", SpO2: "97% RA", pain: "0 (faces scale)", phase: 4, more: [["GCS", "14 (E4 V4 M6)"]] },
  { t: "Day 1 08:00", after: "p-drug", T: "37.9 °C", HR: "84", BP: "118/68", RR: "16", SpO2: "97% RA", pain: "0 (faces scale)", phase: 4, more: [["GCS", "14 (E4 V4 M6)"]] },
  { t: "Day 2 08:00", T: "37.8 °C", HR: "82", BP: "118/70", RR: "16", SpO2: "98% RA", pain: "0 (faces scale)", phase: 5, more: [["GCS", "14 (E4 V4 M6)"]] },
  { t: "Day 3 08:00", after: "p-route", T: "37.4 °C", HR: "82", BP: "114/68", RR: "16", SpO2: "98% RA", pain: "0 (faces scale)", phase: 5, more: [["GCS", "14 (E4 V4 M6)"]] },
  { t: "Day 4 08:00", T: "37.2 °C", HR: "78", BP: "116/70", RR: "16", SpO2: "98% RA", pain: "0 (faces scale)", phase: 6, more: [["GCS", "14 (E4 V4 M6)"]] },
  { t: "Day 7 14:00 (drowsy)", after: "p-swell", T: "37.4 °C", HR: "72", BP: "134/78", RR: "16", SpO2: "97% RA", pain: "1 (faces scale)", phase: 6, more: [["GCS", "13 (E3 V4 M6)"]] },
  { t: "Day 13 09:00 (to rehabilitation)", after: "p-trials", T: "36.8 °C", HR: "74", BP: "118/70", RR: "14", SpO2: "99% RA", pain: "0 (faces scale)", phase: 6, more: [["GCS", "14 (E4 V4 M6)"]] },
  { t: "Day 35 11:28 (emergency department)", T: "37.2 °C", HR: "112", BP: "148/92", RR: "20", SpO2: "98% RA", pain: "refuses", phase: 7, more: [["GCS", "14 (E4 V4 M6)"]] },
  { t: "Day 48 09:00", T: "36.9 °C", HR: "80", BP: "122/74", RR: "14", SpO2: "99% RA", pain: "0 (faces scale)", phase: 8, more: [["GCS", "15 (E4 V5 M6)"]] },
  { t: "Month 6 (clinic)", after: "p-clinic", T: "36.6 °C", HR: "70", BP: "116/70", RR: "14", SpO2: "99% RA", pain: "0/10", phase: 8, more: [["GCS", "15 (E4 V5 M6)"]] }
],

dxCodes: [
  { n: "Urinary tract infection, site not specified", code: "N39.0", until: 3 },
  { n: "Delirium due to known physiological condition", code: "F05", until: 3 },
  { n: "Fever, unspecified", code: "R50.9", until: 5 },
  { n: "Hypothyroidism, unspecified", code: "E03.9" },
  { n: "Aphasia", code: "R47.01", after: ["ex-free", "p-csf"] },
  { n: "Other amnesia", code: "R41.3", after: ["ex-recall", "p-csf"] },
  { n: "Homonymous bilateral field defects, right side", code: "H53.461", after: ["ex-fields", "p-csf"] },
  { n: "Hypo-osmolality and hyponatremia", code: "E87.1", phase: 2, until: 6 },
  { n: "Encephalitis and encephalomyelitis, unspecified (suspected, treated empirically)", code: "G04.90", phase: 4, until: 5 },
  { n: "Seizures, acute symptomatic (focal)", code: "R56.9", phase: 4 },
  { n: "Herpesviral encephalitis", code: "B00.4", phase: 5 },
  { n: "Acute kidney failure, unspecified", code: "N17.9", phase: 6, until: 7 },
  { n: "Other encephalitis and encephalomyelitis (suspected immune cause)", code: "G04.81", phase: 7, after: ["w5-months", "p-week5"] }
],

/* A sheet grows with the case: each entry of the list is [rows on the page, first phase, waits for this step, gone from here on] */
flowsheets: (grow => [].concat(
  [{ id: "fs-floor", title: "9 East nursing checks, every shift", phase: 1,
    cols: ["Time", "Alertness", "Knows", "CAM", "Speech, in the nurse's words", "Follows commands"],
    rows: [
      ["Day −2 23:10", "Awake, alert", "Name only", "Positive", "Rambling, pleasant", "With gestures"],
      ["Day −1 07:40", "Awake, alert", "Name only", "Positive", "Confused, talks about the library", "With gestures"],
      ["Day −1 15:20", "Awake, alert", "Nothing asked", "Positive", "Fast, a lot of nonsense words", "With gestures"],
      ["Day −1 23:15", "Awake, up to the bathroom", "Name only", "Positive", "Wanted “the moon for the bed”", "When shown"],
      ["Day 0 07:30", "Awake, alert", "Name only", "Positive", "Same as last night", "When shown"]
    ],
    note: "The CAM was filled in from the orientation questions. No attention test was recorded. “The moon for the bed” was the call light. All limbs moved on every check." }],

  grow([[1, 4, null, "p-talk"], [3, 4, "p-talk", "p-eeg"], [8, 4, "p-eeg", "p-drug"], [10, 4, "p-drug"]], { id: "fs-neuro", title: "Neuro checks, step-down, first night",
    cols: ["Time", "GCS", "Pupils", "Right arm held out", "Names 3 objects", "Event"],
    rows: [
      ["Day 0 18:30", "14 (E4 V4 M6)", "3 mm, brisk, equal", "Pronates", "1 of 3", "Arrived from 9 East"],
      ["20:30", "14 (E4 V4 M6)", "3 mm, brisk, equal", "Pronates", "2 of 3", "Panel negative; acyclovir continues"],
      ["22:20", "14 (E4 V4 M6)", "3 mm, brisk, equal", "Pronates", "1 of 3", "Back from MRI, EEG on"],
      ["Day 1 00:30", "14 (E4 V4 M6)", "3 mm, brisk, equal", "Pronates", "1 of 3", ""],
      ["01:14", "14 (E4 V4 M6)", "3 mm, brisk, equal", "Pronates", "1 of 3", "EEG: 52 s seizure at 01:12"],
      ["02:30", "14 (E4 V4 M6)", "3 mm, brisk, equal", "Pronates", "1 of 3", ""],
      ["03:49", "14 (E4 V4 M6)", "3 mm, brisk, equal", "Pronates", "0 of 3", "EEG: 74 s seizure at 03:46, nothing to see at the bedside"],
      ["04:15", "14 (E4 V4 M6)", "3 mm, brisk, equal", "Pronates", "1 of 3", "Levetiracetam 1,000 mg IV"],
      ["06:30", "14 (E4 V4 M6)", "3 mm, brisk, equal", "Slight pronation", "1 of 3", "No more seizures on EEG"],
      ["08:30", "14 (E4 V4 M6)", "3 mm, brisk, equal", "Slight pronation", "2 of 3", "37.9 °C"]
    ],
    note: "Checks every two hours, and whenever the EEG technologist calls. The three objects are a pen, a key and a cup. The verbal score is lost to her words, not to drowsiness." }),

  grow([[2, 5, null, "p-route"], [3, 5, "p-route", 6], [4, 6, null, "p-swell"], [7, 6, "p-swell", "p-trials"], [10, 6, "p-trials"]], { id: "fs-io", title: "Intake, output, creatinine and acyclovir",
    cols: ["Day", "IV fluids, mL", "By mouth, mL", "Urine, mL", "Net, mL", "Creatinine, mg/dL", "Acyclovir 570 mg", "What changed"],
    rows: [
      ["0, from 14:30", "1,800", "150", "1,050", "+900", "0.7", "Every 8 h from 14:52", "500 mL, then 100 mL/h"],
      ["1", "4,100", "600", "3,500", "+1,200", "0.7", "Every 8 h", ""],
      ["2", "3,050", "700", "3,000", "+750", "0.8", "Every 8 h", "Fluid stopped at 18:00"],
      ["3", "300", "650", "900", "+50", "1.2 H", "Every 8 h", "Water on the tray, untouched"],
      ["4", "2,900", "500", "1,300", "+2,100", "1.9 H", "Every 12 h from 18:50", "1 L, then 125 mL/h, from 09:20"],
      ["5", "3,200", "700", "2,500", "+1,400", "2.0 H", "Every 12 h", "Offered a glass every hour"],
      ["6", "3,200", "900", "3,300", "+800", "1.6 H", "Every 12 h", ""],
      ["7", "2,700", "500", "2,600", "+600", "1.3 H", "Every 12 h", "Drowsy; neuro ICU from 17:00"],
      ["8", "1,200", "1,200", "2,100", "+300", "1.1 H", "Every 12 h", ""],
      ["9", "300", "1,700", "1,900", "+100", "1.0", "Every 8 h from 14:50", "Back on the step-down"]
    ],
    chart: { kind: "line", x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], ylab: "Creatinine", unit: "mg/dL", xlab: "Day (day 0 = first dose of acyclovir)", yMin: 0, yMax: 2.4, values: false,
      series: [{ name: "Creatinine", y: [0.7, 0.7, 0.8, 1.2, 1.9, 2.0, 1.6, 1.3, 1.1, 1.0], color: "crimson" }],
      bands: [{ from: 0.5, to: 1.0 }],
      marks: [{ x: 2, label: "Fluids stopped" }, { x: 4, label: "Fluids back, every 12 h" }] },
    note: "Shaded: the usual range for women, 0.5 to 1.0 mg/dL. Net = intake minus urine only; water lost through skin and breathing is not counted. Creatinine lags behind the injury by a day or more, so on the way up it makes the kidneys look better than they are." }),

  grow([[2, 5, "p-route", "p-trials"], [3, 6, "p-trials", 7], [4, 7, null, "p-week5"], [5, 7, "p-week5", 8], [6, 8, null, "p-clinic"], [7, 8, "p-clinic"]], { id: "fs-lang", title: "Language and memory scores (speech therapy, neurology, clinic)",
    cols: ["When", "Names of 8 objects", "Sentences repeated of 3", "Three-step commands of 3", "Words recalled of 3 at 2 min", "Notes"],
    rows: [
      ["Day 0", "2", "0", "0", "0", "Neurology at the bedside. The same errors in Cantonese"],
      ["Day 3", "3", "0", "0", "0", "Speech therapist, English and Cantonese, professional interpreter"],
      ["Day 13", "5", "1", "1", "0", "Before rehabilitation"],
      ["Day 28", "6", "2", "2", "0", "Going home"],
      ["Day 35", "4", "1", "1", "0", "Week 5: agitated, sparser speech"],
      ["Day 48", "7", "2", "2", "0", "After steroids, IVIG and the first rituximab"],
      ["Month 6", "8", "3", "3", "0", "Recognizes 2 of 3 from a list; notebook and phone alarms"]
    ],
    chart: { kind: "line", x: ["Day 0", "Day 3", "Day 13", "Day 28", "Day 35", "Day 48", "Month 6"], ylab: "Score", unit: "items right", yMin: 0, yMax: 8, values: false,
      series: [{ name: "Naming, of 8", y: [2, 3, 5, 6, 4, 7, 8] }, { name: "Recall, of 3", y: [0, 0, 0, 0, 0, 0, 0], color: "crimson" }] },
    note: "The same eight objects, three sentences, three commands and three words every time, so that two scores can be compared." }),

  grow([[4, 5, null, 6], [6, 6, null, "p-trials"], [9, 6, "p-trials"]], { id: "fs-temp", title: "Highest temperature each day",
    cols: ["Day", "Highest, °C", "Around it"],
    rows: [
      ["−2", "38.9", "ED; first ceftriaxone 1 g at 20:10"],
      ["−1", "38.6", "Ceftriaxone 1 g"],
      ["0", "38.8", "Acyclovir from 14:52"],
      ["1", "38.3", ""],
      ["2", "37.8", "Antibiotics stopped 16:30"],
      ["3", "37.6", ""],
      ["4", "37.3", ""],
      ["7", "37.5", "Drowsy, more swelling on CT"],
      ["9", "36.9", ""]
    ],
    chart: { kind: "line", x: [-2, -1, 0, 1, 2, 3, 4, 7, 9], ylab: "Highest temperature", unit: "°C", xlab: "Day", yMin: 36, yMax: 40, values: false,
      series: [{ name: "Highest °C", y: [38.9, 38.6, 38.8, 38.3, 37.8, 37.6, 37.3, 37.5, 36.9] }],
      marks: [{ x: 0, label: "Acyclovir" }] },
    note: "Below 38 °C from the second full day of treatment. A fever that falls after a drug is not proof that the drug worked: illnesses also run their course." })
))((L, f) => L.map(([n, phase, after, until], i) => Object.assign({}, f, { id: f.id + (i ? "-" + i : ""), rows: f.rows.slice(0, n), phase, chart: i === L.length - 1 ? f.chart : null }, after ? { after } : null, until != null ? { until } : null))),

historyIntro: "Ask the patient, her family, the nurses and the records. What Ms. Cheng says is written down exactly as she says it. Questions marked + are ones people often forget.",

history: [
  /* ---- the page and the floor */
  { id: "hx-page", syn: "attending medicine doctor impression diagnosis think", g: "The team that called", q: "Ask the medicine attending: what do you think is going on?",
    a: "“Fifty-nine, came in Sunday with a fever and confusion. White cells in the urine, CT normal. We started ceftriaxone, and she hasn't cleared the way I'd expect by now. The nurses score her as delirious every shift. Her mother has dementia, so I'm wondering whether the infection has unmasked something. The daughter keeps telling me it's her speech. She does talk, all the time. I honestly don't know what to do with that.”",
    ev: ["confusion_hx"] },
  { id: "hx-cef", syn: "ceftriaxone antibiotic response improving changed since treatment", g: "The team that called", q: "Has anything changed since the antibiotic started?",
    a: "“No. The fever goes down for a few hours after acetaminophen and comes back. The talking is the same. If anything, a little worse.” Three doses so far: Sunday evening, Monday morning, this morning.",
    ev: ["no_improve_cef"] },
  { id: "hx-nurse", syn: "day night fluctuate sleep wander shift behavior", g: "The team that called", q: "Ask the nurse: what is she like through the day and the night?",
    a: "“Awake every time I walk in. She watches the TV, she watches me. She sleeps at night like anyone else. She gets herself to the bathroom, she's never pulled at anything. But she says odd things. Yesterday she asked me for ‘the moon for the bed’. She meant the call light.”",
    ev: ["no_fluctuation", "words_hx"], extra: true },
  { id: "hx-drink", syn: "eat drink water food thirst jug appetite intake swallow", g: "The team that called", q: "Ask the nurse: what has she eaten and drunk since Sunday?",
    a: "“Not much. Half a breakfast, when I put the spoon in her hand. The jug by her bed goes back full. I thought she wasn't thirsty.” David: “Put the cup in her hand.” He does, and she drinks it to the bottom.", extra: true },
  { id: "hx-cam", syn: "CAM delirium screen how positive backward attention", g: "The team that called", q: "How was the delirium screen done?",
    a: "“I ask her the date, the year, where we are, and why she's here. She gets them wrong, so it comes up positive. We don't really do the backward-months part; she just talks through it.”",
    extra: true },

  /* ---- the patient herself */
  { id: "hx-why", syn: "why are you here chief complaint what happened tell me how are you feel feeling today", g: "Ms. Cheng herself", q: "Ms. Cheng, what brought you to the hospital?",
    a: "“Oh, the… the flabbit. From the paper room. It was very hot, and I told him, I told him, and all the little ones were waiting for the round.” She looks at you, sure that you have understood.",
    ev: ["words_hx"] },
  { id: "hx-hurt", syn: "pain headache hurt sore ache", g: "Ms. Cheng herself", q: "Does anything hurt?",
    a: "She puts the flat of her hand across her forehead. “Here. The window of it.” Asked for a number from zero to ten: “Seven o'clock.”",
    ev: ["headache_hx"] },
  { id: "hx-where", syn: "orientation place date year hospital where", g: "Ms. Cheng herself", q: "Can you tell me where we are?",
    a: "“At the school. No.” She shuts her eyes, annoyed with herself. “The big one. With the nurses.” She points out of the window at the ambulance bay.", extra: true },
  { id: "hx-family", syn: "recognize who is this names husband daughter", g: "Ms. Cheng herself", q: "Who is here with you today?",
    a: "“This is my… my husband's girl. My girl. Emily.” She pats her daughter's hand. “And David is the one who does the letters.” Her husband carried mail for thirty-four years." },
  { id: "hx-cant", syn: "cantonese chinese interpreter language mother tongue bilingual", g: "Ms. Cheng herself", q: "Can we ask her the same things in Cantonese?",
    a: "Emily tries first: “She's making words up, Mom, say it again. No, that's not a word either.” Then a professional interpreter, on video: “Her sentences flow. Some of the words are not Cantonese words. I asked for her name, and she gave me the word for book.”",
    ev: ["words_hx"], extra: true },

  { id: "hx-want", syn: "want need goal matters right now", g: "Ms. Cheng herself", q: "Ms. Cheng, what do you want most right now?",
    a: "She is looking for her shoes. “The round. They sit on the… the soft floor, and they wait for me.” Emily: “Story hour. Thursday is story hour.”",
    ev: ["words_hx"], extra: true },

  /* ---- the course, from the people at home */
  { id: "hx-onset", syn: "when start began timeline course days first symptom", g: "What happened, from her husband David", q: "When did this start? Take me through it day by day.",
    a: "“Thursday she came home from school at two o'clock with a headache. That evening she was 38.6. Friday she stayed in bed, mostly. She kept getting up to look at the stove, I don't know why. Saturday, ten past eight, she asked me to put on ‘the… school thing’, and she meant the kettle. Then she put the milk in the oven. Sunday it was worse, so I drove her in. We were here by twenty to six.”",
    ev: ["subacute_days", "fever_hx", "confusion_hx"] },
  { id: "hx-last", syn: "last known well normal last seen baseline", g: "What happened, from her husband David", q: "When was she last completely herself?",
    a: "“Wednesday. She was home by four, made dumplings and did the crossword in bed. On Thursday it began.”",
    ev: ["subacute_days"] },
  { id: "hx-now", syn: "better worse improving change today progress since arrival admission", g: "What happened, from her husband David", q: "Is she better or worse than on Sunday, when she came in?",
    a: "“The fever comes and goes. The talking is worse.” David thinks. “On Sunday I could guess most of it. Now I guess, and she shakes her head.”",
    ev: ["no_improve_cef"] },
  { id: "hx-words", syn: "wrong words language speech example aphasia nonsense naming talking", g: "What happened, from her husband David", q: "What exactly does she say wrong?",
    a: "Emily has a list on her phone and reads it out: “Kettle: the school thing. Phone: the ringer. Me, twice: the small teacher. Monday she wanted ‘the flabbit’ to write with. She writes it the same way. Her shopping list from Saturday says ‘milk, milk, the round, paper’.”",
    ev: ["words_hx"] },
  { id: "hx-hand", syn: "handedness right-handed left-handed right handed left handed handed hand dominant write preferred preference language languages speak native first mother tongue english cantonese interpreter bilingual prefer", g: "What happened, from her husband David", q: "Which hand does she write with, and which language is her own?",
    a: "“The right one, for everything: pen, scissors, chopsticks.” Cantonese is her first language, and English came at school in Hong Kong. At work it is English, all day. At home they mix the two. “When she is tired, Cantonese. This week both of them come out wrong.”", extra: true },
  { id: "hx-repeat", syn: "memory remember forget repeat same question short-term", g: "What happened, from her husband David", q: "Does she remember what you have told her?",
    a: "“No. On Saturday she asked me what day it was maybe ten times. I'd say Saturday, she'd say ‘Saturday, yes’, and five minutes later she'd ask again. This morning she asked me when Emily was coming. Emily was sitting next to her.”",
    ev: ["repeats_hx"] },
  { id: "hx-base", syn: "baseline usual self before two weeks ago cognition function independent memory problems", g: "What happened, from her husband David", q: "How was she two weeks ago?",
    a: "“She ran the book fair. Four days of it. She does the crossword in pen. If you're asking me whether her memory was bad, no. It was better than mine.”",
    ev: ["subacute_days"], extra: true },
  { id: "hx-alert", syn: "sleepier drowsier sleepy drowsy fluctuating fluctuate comes and goes wax wane awake lethargic alertness foggy", g: "What happened, from her husband David", q: "Is she sleepy? Does it come and go?",
    a: "“No. She sits up, she looks at you, she watches her show. She isn't foggy. She's awake the whole day and it comes out wrong the whole day.”",
    ev: ["no_fluctuation"] },
  { id: "hx-see", syn: "hallucinations visions paranoid suspicious frightened fearful fear scared behavior personality mood psychiatric", g: "What happened, from her husband David", q: "Is she seeing things, frightened, or suspicious of anyone?",
    a: "“No. She gets cross when I don't follow her, and then she laughs. She isn't afraid of anybody.”", extra: true },

  /* ---- each symptom */
  { id: "hx-fever", syn: "temperature fever high chills sweats", g: "Symptoms, one by one", q: "How high did the fever go, and what brought it down?",
    a: "“38.6 on Thursday, 39.1 on Saturday night, under the tongue. I wrote them down.” He has: a card in his shirt pocket with times and numbers. Two acetaminophen tablets every six hours; each time the fever went down for about three hours.",
    ev: ["fever_hx"] },
  { id: "hx-head", syn: "headache head pain", g: "Symptoms, one by one", q: "Tell me about the headache",
    a: "“Across the front, both sides. She isn't a headache person. Friday it was the worst; she went to bed with a cold cloth.” No vomiting. It did not start all at once.",
    ev: ["headache_hx"] },
  { id: "hx-neck", syn: "stiff neck photophobia light meningitis", g: "Symptoms, one by one", q: "Stiff neck, or light hurting her eyes?",
    a: "“Her neck was fine, she was looking down at her phone all day. She did ask me to turn the kitchen light off on Friday.”" },
  { id: "hx-smell", syn: "smell taste odor strange feeling deja vu aura burning rising stomach funny", g: "Symptoms, one by one", q: "Any smell, taste or strange feeling that came and went?",
    a: "“Friday, yes. She said something was burning, like plastic. I checked the stove, the toaster, the plug behind the TV. Nothing. It happened three times, between three and five in the afternoon, and every time it was gone in half a minute. The second time she said, ‘I've been here before.’ I said, ‘Linda, you live here.’”",
    ev: ["aura_hx"], extra: true },
  { id: "hx-stare", syn: "stare staring spell spells blank lip smacking zoning out unresponsive absence seizure chewing lost time automatisms frozen worry", g: "Symptoms, one by one", q: "Did she ever stop, stare, or not answer you for a moment?",
    a: "“Saturday, about half past six, at the sink. I said her name twice and she didn't turn. Her lips were moving, like she was tasting something. Thirty seconds, maybe. Then she asked me where the towel was. It was in her hand.”",
    ev: ["seizure_any"], extra: true },
  { id: "hx-conv", syn: "seizure convulsion shaking jerking fall fainted passed out tongue incontinence", g: "Symptoms, one by one", q: "Any shaking, a fall, a bitten tongue, wet clothes?",
    a: "“No, nothing like that.”" },
  { id: "hx-weak", syn: "weakness weak clumsy drop face droop arm leg numbness tingling stroke", g: "Symptoms, one by one", q: "Any weakness or clumsiness on one side?",
    a: "“She dropped a cup on Sunday morning. Her right hand, I think. I swept it up and didn't think about it. She walks fine.”" },
  { id: "hx-sight", syn: "vision sight see double blurred bump field eyes", g: "Symptoms, one by one", q: "Does she miss things on one side, or bump into them?",
    a: "“On Saturday I was at the top of the stairs, over on her right, and I waved at her. She didn't see me. I thought she was cross with me.”",
    extra: true },
  { id: "hx-urine", syn: "urinary dysuria burning frequency flank pee bladder urine symptoms", g: "Symptoms, one by one", q: "Burning, going more often, pain in the back or the side?",
    a: "“No. She went like always. In the emergency room they said the urine was infected, and we believed them.”",
    ev: ["no_dysuria"] },
  { id: "hx-gut", syn: "cough throat vomiting nausea diarrhea belly breathing chest cold runny nose", g: "Symptoms, one by one", q: "Cough, sore throat, vomiting, diarrhea, belly pain?",
    a: "“A bit of a sore throat on Thursday. No cough, and she breathes like always. She hasn't eaten properly since Friday. Some rice porridge, some tea.”" },
  { id: "hx-skin", syn: "rash blister sore skin shingles lesion", g: "Symptoms, one by one", q: "Any rash, blisters or sores, anywhere?",
    a: "Emily: “I helped her shower on Monday. Nothing. No rash, no blisters.”",
    ev: ["no_rash"] },

  /* ---- what was tried */
  { id: "hx-home", syn: "medicine given tried acetaminophen tylenol over the counter herbal supplement products remedies at home", g: "What was tried", q: "What did you give her at home?",
    a: "“Two acetaminophen, 500 milligrams each, every six hours. From Thursday night until Sunday noon.” No sleeping pills, nothing with ‘PM’ on the box, no old antibiotics, no herbal tea beyond her usual.",
    ev: ["no_new_meds"] },
  { id: "hx-ed", syn: "emergency department told explained", g: "What was tried", q: "What did they tell you in the emergency department?",
    a: "“That it was a urine infection, and that at her age an infection can make people confused. The scan was normal. She'd be herself again in a day or two.” He looks at his wife. “She's fifty-nine.”" },

  /* ---- background */
  { id: "hx-pmh", syn: "past medical history illnesses diabetes hypertension cancer surgery head injury thyroid epilepsy conditions", g: "Past illness, medicines, vaccines", q: "What illnesses has she had?",
    a: "Hashimoto's thyroid disease for twelve years. Nothing else that needs a doctor: no diabetes, blood pressure, stroke, cancer, seizures or meningitis, no head injury. A cesarean 31 years ago.",
    ev: ["thyroid_ai"] },
  { id: "hx-meds", syn: "new recent changed medicine medicines medication medications drugs pills tablets dose levothyroxine allergies allergic", g: "Past illness, medicines, vaccines", q: "Which medicines does she take, and has she missed any?",
    a: "Levothyroxine 88 micrograms every morning, an hour before breakfast. Vitamin D in winter. David fills the pill box on Sundays; nothing was missed until Friday. No allergies.",
    ev: ["no_new_meds"] },
  { id: "hx-pharm", syn: "new recent medications pharmacy filled prescriptions refill", g: "Past illness, medicines, vaccines", q: "Call the pharmacy: what has she filled?",
    a: "The pharmacist reads it out: levothyroxine 88 micrograms, 90 tablets, five weeks ago, the same dose for six years. Amoxicillin once, three years ago, for a tooth. No sleeping pills, no antihistamines, no steroids, nothing for the immune system.",
    ev: ["no_new_meds"], extra: true },
  { id: "hx-coldsore", syn: "cold sore fever blister lip", g: "Past illness, medicines, vaccines", q: "Does she get cold sores?",
    a: "“Every autumn, on her lip, when she's run down. The last one was in September. Why, does that matter?”",
    ev: ["cold_sores"], extra: true },
  { id: "hx-vax", syn: "vaccine vaccination immunization chickenpox shingles measles flu covid shots", g: "Past illness, medicines, vaccines", q: "Chickenpox, shingles, vaccines?",
    a: "Chickenpox as a child in Hong Kong. Shingles never. Two shingles shots last year, flu and COVID shots in October, measles shots checked by the school when she was hired." },
  { id: "hx-immune", syn: "immune immunity suppression suppressed immunosuppression immunosuppressed immunocompromised HIV steroids chemotherapy transplant biologic weak", g: "Past illness, medicines, vaccines", q: "Anything that weakens her immune system?",
    a: "No. No steroids, no chemotherapy, no transplant, no biologic drugs, no HIV that they know of.",
    ev: ["no_exposure"] },

  /* ---- family, work, habits */
  { id: "hx-fam", syn: "family history mother father dementia genetic autoimmune", g: "Family, work, habits", q: "Does anything run in the family?",
    a: "Her mother, 86, in a care home in Hong Kong, has had dementia since about 82. Her father died of a stroke at 81. Two brothers, both well. No seizures, no autoimmune disease apart from Linda's thyroid." },
  { id: "hx-job", syn: "job work occupation librarian school", g: "Family, work, habits", q: "What does she do at work?",
    a: "Librarian at a school with about 420 children, from kindergarten to eighth grade. Story hour on Thursdays, shelving, the catalog, and the money for the book fair. “She knows every child's name,” says Emily. “Knew.”" },
  { id: "hx-school", syn: "school colleagues coworker office noticed book fair", g: "Family, work, habits", q: "What did people at school notice?",
    a: "Mrs. Ortiz from the school office, by phone: “Linda? She closed the book fair to the penny, a week ago Friday. Thursday she went home with a headache and asked me to water her plant. She was fine. Half the second grade is out with a stomach bug, if that helps you.”",
    ev: ["subacute_days"], extra: true },
  { id: "hx-habits", syn: "alcohol smoke tobacco cigarettes drugs eating weight wine", g: "Family, work, habits", q: "Alcohol, tobacco, other drugs? How is she eating?",
    a: "A glass of wine at New Year. Never smoked. No drugs. Until Friday she ate well and her weight was steady." },
  { id: "hx-sex", syn: "sexual partners HIV sti std genital risk factors", g: "Family, work, habits", q: "Sexual history, asked in private",
    a: "David, alone in the corridor: married thirty-three years, one partner each, no sores ever. Neither has had an HIV test that he remembers.",
    ev: ["no_exposure"], extra: true },

  { id: "hx-house", syn: "home live lives alone support stairs caregiver with whom", g: "Family, work, habits", q: "Who is at home, and can someone stay with her?",
    a: "David, two cats and the stairs. He retired last year and is home all day. Emily lives two hours away; since Sunday she has slept in the chair beside the bed." },
  { id: "hx-fear", syn: "afraid fear worry worried scared concern concerns", g: "Family, work, habits", q: "David, what are you most afraid of?",
    a: "He looks at his hands. “That one morning she asks me who I am. Her mother did that, on the phone.” Then: “Somebody said memory clinic today. She ran the book fair. Nobody gets dementia in a weekend. Do they?”", extra: true },

  { id: "hx-wish", syn: "would want wishes values goals of care code status living will health care proxy decide surrogate advance directive resuscitate", g: "Family, work, habits", q: "What would she want, if she cannot tell us herself?",
    a: "David does not have to think. “Everything that brings her back to her books. She said it when her mother stopped knowing her: as long as I can read to somebody.” There is no paper with it. He decides for her, he says, and he wants her in the room when he does.", extra: true },

  /* ---- exposures */
  { id: "hx-travel", syn: "travel trip abroad country", g: "Exposures", q: "Any travel in the last year?",
    a: "None. The last trip was to Hong Kong, 14 months ago, to see her mother.",
    ev: ["no_exposure"] },
  { id: "hx-bugs", syn: "tick mosquito insect bite hiking camping outdoors lyme west nile", g: "Exposures", q: "Ticks, mosquitoes, hiking, camping?",
    a: "It is January. Nobody has seen a tick. In summer she grows tomatoes on the balcony.",
    ev: ["no_exposure"], extra: true },
  { id: "hx-tb", syn: "tuberculosis TB raw milk cheese listeria food undercooked meat eat", g: "Exposures", q: "Tuberculosis, raw milk, soft cheese, undercooked food?",
    a: "The school checks staff for TB every few years; hers was negative three years ago. No raw milk. “Cheese? She can't stand cheese.”",
    ev: ["no_exposure"], extra: true },
  { id: "hx-sick", syn: "sick contacts exposure ill pets cat children contagious", g: "Exposures", q: "Is anyone around her sick?",
    a: "Children with colds and a stomach bug at school. Nobody with meningitis. David and Emily are well, and so are the two indoor cats, up to date with their shots; no birds." },

  /* ---- records */
  { id: "hx-edchart", syn: "emergency chart record note documented speech exam", g: "The records", q: "What does the emergency department chart say about her speech?",
    a: "“Confused, rambling speech, unable to give a history. Cranial nerves grossly intact. Moves all extremities.” There is no test of language, memory or visual fields, and no look at the optic discs.",
    ev: ["confusion_hx"] },
  { id: "hx-pcp", syn: "primary care doctor record gp phone call annual visit", g: "The records", q: "What does her primary care record show?",
    a: "A phone note from Friday, 11:20: fever 38.6, headache since yesterday; acetaminophen and fluids, call back if worse. The annual visit in September: “No memory concerns. TSH 2.0. Continue levothyroxine 88 micrograms.”",
    ev: ["subacute_days"], extra: true },
  { id: "hx-ucx", syn: "urine culture result final organism", g: "The records", q: "Has the urine culture come back?",
    a: "Final since 09:20 this morning: 10,000 to 50,000 colonies of three or more organisms, mixed flora, probable contamination. Nobody has opened it yet.",
    ev: ["urine_mixed"], extra: true }
],

examIntro: "Choose a maneuver to see the finding. These are the findings of the neurology visit on Day 0 at 14:30. A + marks a maneuver an expert would add.",

exam: [
  { group: "First look", items: [
    { id: "ex-look", syn: "general appearance observe", m: "From the door, before you say anything", f: "Awake, sitting up, dressed in her own cardigan over the gown. She turns to you when you come in, follows the conversation from face to face, and smiles. She is talking to her daughter without stopping.",
      why: "People with delirium are usually drowsy, restless or easily pulled away by every sound. She is steady and attentive, and still something is wrong with what she says." },
    { id: "ex-vitals", syn: "vital signs temperature blood pressure pulse fever heart rate", m: "Vital signs, taken again now", f: "38.8 °C by mouth, pulse 96, blood pressure 128/74, breathing 18, oxygen 98% on room air.", abn: true, ev: ["fever_exam"],
      why: "Still febrile after three doses of ceftriaxone. Either the drug does not reach the infection, or it is the wrong drug for it." },
    { id: "ex-steady", syn: "observe fluctuation staring automatisms alertness over time", m: "Watch her for the whole visit (30 minutes)", f: "Alertness the same from the first minute to the last. No staring, lip smacking, eye deviation, blinking runs or jerks.", ev: ["no_fluctuation"],
      why: "Delirium comes and goes, often within the hour, so steady alertness argues against it. A short pause with a blank look could be a seizure: watch for one while you talk." }
  ] },

  { group: "General examination", items: [
    { id: "ex-mouth", syn: "oral mucosa throat cold sore tongue", m: "Lips, mouth and throat", f: "Lips dry and cracked, tongue dry in the middle. No blisters or ulcers. A flat, pale 4 mm scar at the right edge of the lower lip. Throat not red.", ev: ["no_rash"],
      why: "The scar is from an old cold sore. Cold sores are common in healthy adults, and an old one says nothing about today's fever." },
    { id: "ex-skin", syn: "rash vesicles petechiae tick", m: "Skin, including back, buttocks and genitals (chaperone present)", f: "No rash, no petechiae, no blisters, no bite marks, no tick. Genital skin normal. Skin hot, armpits dry.", ev: ["no_rash"],
      why: "A band of blisters would point to shingles; purple spots that do not fade to meningococcus. Their absence lowers both a little and rules out neither." },
    { id: "ex-ears", syn: "otitis mastoid dental tympanic", m: "Ears, sinuses and teeth", f: "Eardrums pale, no fluid, no blisters in the ear canals. Sinuses not tender. Teeth and gums healthy.",
      why: "Infections of the ear, the sinuses and the teeth can spread to the brain next to them. This takes one minute and changes who you call if it is positive." },
    { id: "ex-nodes", syn: "lymphadenopathy glands", m: "Lymph nodes", f: "None felt in the neck, armpits or groin." },
    { id: "ex-heart", syn: "cardiac murmur auscultation endocarditis", m: "Heart and pulses", f: "Regular at 96. No murmur or rub. Neck veins flat at 30 degrees.",
      why: "A new murmur with a fever and a focal sign would put endocarditis, with emboli to the brain, at the top of the list." },
    { id: "ex-lungs", syn: "chest breath sounds auscultate", m: "Lungs", f: "Clear to both bases. No crackles, no dullness." },
    { id: "ex-abdomen", syn: "belly liver spleen suprapubic palpation", m: "Abdomen and bladder", f: "Soft, no guarding. Bladder not felt and not tender. Liver and spleen not enlarged." },
    { id: "ex-flank", syn: "costovertebral CVA tenderness percussion", m: "Kidney angles, tapped with the fist", f: "Not tender on either side.", ev: ["no_dysuria"],
      why: "A kidney infection bad enough for fever and confusion usually hurts here. Nothing on the outside supports the urine as the cause." },
    { id: "ex-volume", syn: "hydration dehydration orthostatic volume status dry", is: "orthostatics", m: "Is she dry?", f: "Dry tongue and armpits, cool fingers, capillary refill 3 seconds. Lying: 128/74 with a pulse of 96. Sitting: 118/70 with a pulse of 110.", abn: true,
      why: "She is short of water after four days of fever and little to drink. Dry kidneys are easily hurt by drugs that leave through them, so fluids come before any of those." },
    { id: "ex-joints", syn: "splinter hemorrhages swelling extremities", m: "Hands, nails, joints, calves", f: "No splinter hemorrhages, no swollen joints, calves soft and equal." }
  ] },

  { group: "Signs of meningitis", items: [
    { id: "ex-neck", syn: "neck stiffness nuchal rigidity meningism", m: "Bend the neck forward, patient lying flat", f: "The chin reaches the chest. No resistance, no grimace.", ev: ["neck_supple"],
      why: "Infection of the brain itself often leaves the neck supple. A stiff neck would have made bacterial meningitis more likely; a soft one does not rule out an infection of the brain." },
    { id: "ex-kernig", syn: "meningeal", m: "Kernig sign: hip bent to 90 degrees, straighten the knee", f: "Negative on both sides.", ev: ["neck_supple"] },
    { id: "ex-brudz", syn: "meningeal", m: "Brudzinski sign: watch the hips as the neck is bent", f: "Negative: the hips do not move.", ev: ["neck_supple"] },
    { id: "ex-jolt", syn: "jolt accentuation headache", m: "Jolt test: shake the head side to side, twice a second", f: "She copies the movement when shown and laughs. No grimace. She cannot say whether the headache got worse.", extra: true,
      why: "The test only works if the patient can report. When language fails, use signs you can see." }
  ] },

  { group: "Attention and alertness", items: [
    { id: "ex-loc", syn: "GCS mental status alertness", m: "Level of consciousness (Glasgow Coma Scale)", f: "14: eyes 4, verbal 4, motor 6. The missing point is for her words, not for drowsiness.",
      why: "The verbal score counts confused speech. In aphasia it gives a low number to a wide-awake person, so write down why the point was lost." },
    { id: "ex-months", syn: "concentration serial sevens world backward", m: "Attention: months of the year backward, in English", f: "December to January, all twelve, in the right order, in 52 seconds. Slow. No omissions.", ev: ["attn_intact"],
      why: "This is the test that matters most here. Attention is what delirium takes away, and most people with delirium get lost on the way. Right but slow is a small warning, and it is not delirium." },
    { id: "ex-monthscant", syn: "tapping vigilance letter A", m: "Attention in Cantonese: why not months backward?", f: "In Cantonese the months are numbers (‘first month’, ‘second month’), so saying them backward is only counting down, and she does it easily. Fairer: “Tap the table every time you hear the word for six.” 8 of 8 heard, one tap too many.", ev: ["attn_intact"], extra: true,
      why: "A translated test can quietly turn into an easier one. Ask the interpreter what the words really mean before you trust the score." },
    { id: "ex-digits", syn: "numbers attention", m: "Digit span, forward and backward", f: "Forward 4, backward 2.", abn: true,
      why: "Short. But repeating numbers is partly repeating words, and she cannot repeat well. Read it beside the months test, never instead of it." },
    { id: "ex-4at", syn: "delirium", m: "Delirium screen scored by hand (4AT)", f: "Total 6: “possible delirium”.", table: "fourat", abn: true, extra: true,
      why: "The points come from an acute change, and from four questions she cannot answer because of her words. A screen that asks for words will call aphasia delirium. Look at the attention line." },
    { id: "ex-cam", syn: "confusion assessment method delirium", is: "cam", m: "CAM, feature by feature", f: "Acute onset: yes. Inattention: no. Altered level of consciousness: no. Disorganized thinking: not scorable, because the words are wrong rather than the ideas. CAM negative.", ev: ["attn_intact", "no_fluctuation"], extra: true,
      why: "The CAM needs an acute change and inattention, plus one of the other two. The floor scored it from orientation questions. Scored this way, it does not say delirium." },
    { id: "ex-orient", syn: "person place time date", m: "Orientation, first in words, then by pointing", f: "In words: her name right; place “the school”; year “fifty”. Pointing at a card with four choices each: year right, month right, hospital right.", abn: true, extra: true,
      why: "Give her a way to answer without words and most of the mistakes disappear. She knows where she is. She cannot say it." }
  ] },

  { group: "Language", items: [
    { id: "ex-free", syn: "spontaneous speech fluency describe language aphasia", m: "Free speech: “Tell me about your work”", f: "Fluent, normal melody and grammar, a normal pace. Wrong and invented words: “I need the… flabbit from the paper room, so the little ones can, can do the round.” She does not notice them.", abn: true, ev: ["aphasia"],
      why: "Fluent speech with wrong words is aphasia, a loss of language, not a loss of attention. In a right-handed person it points to the left side of the brain. Slow, effortful speech with the right words would be a different aphasia." },
    { id: "ex-name", syn: "name objects pen anomia", anim: { kind: "hsv-objects", opts: {}, label: "Drawn · the eight objects and her words", title: "Naming eight everyday objects" }, m: "Naming eight everyday objects", f: "2 of 8.", table: "naming", abn: true, ev: ["naming"],
      why: "Naming fails in almost every kind of aphasia, so it is the quickest single test. Look at the errors, not only the score: a related word, a made-up word, wrong sounds, or the answer to an earlier question." },
    { id: "ex-rep", syn: "repetition repeat no ifs ands or buts", m: "Repeating words and sentences", f: "Words 3 of 5 (“hippopotamus” becomes “hippotamus-mus”, “statistics” becomes “stisticals”). Sentences 0 of 3 (“No ifs, ands or buts” becomes “No if, and the butts”).", abn: true, ev: ["repetition"],
      why: "Repetition needs the language areas along the left side of the brain to work together. If she understood nothing but could still repeat perfectly, the trouble would lie outside them." },
    { id: "ex-comp", syn: "comprehension follow instructions three-step", m: "Commands of one, two and three steps", f: "One step 4 of 4. Two steps 1 of 3. Three steps 0 of 3: “Take the paper in your left hand, fold it, put it on the floor.” She takes the paper and holds it out to you.", abn: true, ev: ["comprehension"],
      why: "The nurses are right that she follows commands: one step, with a gesture. Say it without looking at the target or pointing, or you are testing your own hands." },
    { id: "ex-yesno", syn: "comprehension", m: "Yes and no questions", f: "5 of 8. “Is your name Linda?” Yes. “Are we on a boat?” Yes. “Does a stone float?” Yes.", abn: true, extra: true,
      why: "It tests understanding without asking for a single word. Five of eight is not far from guessing." },
    { id: "ex-point", syn: "comprehension single words", m: "“Show me the pen, the window, the door, the cup…”", f: "4 of 6.", abn: true,
      why: "Single words still get through better than sentences. Record it: it is the easiest score to repeat tomorrow." },
    { id: "ex-read", syn: "alexia read aloud", m: "Reading aloud, then: “What did you just read?”", f: "Reads CLOSE YOUR EYES aloud, perfectly, with her eyes open. Reads a paragraph of the newspaper without a mistake. What was it about? “The… the book was good.”", abn: true, extra: true,
      why: "Reading aloud and understanding can come apart. Without the second question, her clear reading would pass for normal language." },
    { id: "ex-write", syn: "agraphia handwriting writing", m: "Write your name, then a sentence", f: "Name perfect. Sentence, in neat handwriting: “The children is coming with the flabbit today.”", abn: true,
      why: "In aphasia the writing goes wrong like the speech. In delirium the handwriting itself often falls apart, with crossed-out and repeated letters. Hers is tidy; the words are wrong." },
    { id: "ex-cant", syn: "interpreter bilingual language", m: "The same tests in Cantonese, with a professional interpreter", f: "Naming 2 of 8, sentences repeated 0 of 3, three-step commands 0 of 3, and invented words here too. The interpreter: “She speaks fast and fluently, with a Hong Kong accent. But some of these are not words.”", abn: true, ev: ["aphasia"], extra: true,
      why: "The same errors in both languages: the trouble is in the language system, not in her English. A relative translating will smooth out the mistakes without meaning to, and the mistakes are what you need to hear." },
    { id: "ex-fluency", syn: "verbal category letters", m: "Name as many animals as you can in one minute", f: "“Dog, cat, the… the bird. Cat.” Three different animals.", abn: true,
      why: "Most healthy adults name many more. The list stops because the words do not come, not because she drifts off." },
    { id: "ex-praxis", syn: "apraxia gesture pantomime toothbrush", m: "“Show me how you brush your teeth”", f: "Told: 1 of 3 gestures. Shown first: 3 of 3.", extra: true,
      why: "The hand can do it as soon as the words are taken out of the way. If copying failed as well, that would be apraxia." },
    { id: "ex-clock", syn: "visuospatial copy", m: "Clock drawing, copied and to command", f: "Copies a clock without a mistake. Asked for “ten past eleven”, draws a neat face with all the numbers and points the hands at the ten and the eleven.", abn: true, extra: true,
      why: "The face is well planned, so space and planning work. She took the words one by one, and the time was lost on the way in." }
  ] },

  { group: "Memory", items: [
    { id: "ex-recall", syn: "memory delayed registration", m: "Three words, again after two minutes", f: "Repeats “ball, flag, tree” on the second try. Two minutes later: none. With a hint: none. From a card with six pictures: one.", abn: true, ev: ["recall"],
      why: "The words were in her head while she repeated them, and gone two minutes later, although her attention held. New information is not being stored." },
    { id: "ex-cup", syn: "nonverbal memory hidden", m: "Memory without words: a coin under one of three cups", f: "She watches you hide the coin. After three minutes of other tests she lifts the wrong cup, then the other wrong one.", abn: true, ev: ["recall"], extra: true,
      why: "Three-word recall can fail because of the words. A coin needs none, and she fails this too: her memory is hit on its own, not only her language." },
    { id: "ex-door", syn: "anterograde amnesia memory reintroduce", m: "Leave the room for two minutes, then come back", f: "She holds out her hand: “Hello. I'm Linda.” She has no idea you were just there for twenty minutes.", abn: true, ev: ["recall"], extra: true,
      why: "The most honest memory test at the bedside, and the one her family will recognize." },
    { id: "ex-remote", syn: "remote memory photographs long-term", m: "Old memories", f: "Points out her husband, her daughter and her two brothers in ten-year-old photographs on David's phone. Knows which of the two cats is the older one.", extra: true,
      why: "The old memories are safe; the new ones do not stick. That is the pattern when the brain structures that store new memories are hurt. Alzheimer disease can look like this too, but it takes years, not a weekend." }
  ] },

  { group: "Cranial nerves", items: [
    { id: "ex-smell", syn: "olfaction olfactory anosmia cranial nerve one", m: "Smell: coffee, soap and orange, one nostril at a time, eyes closed; she points to one of four pictures", f: "Right nostril: the right picture, 3 of 3. Left nostril: she notices a smell each time and points to a wrong picture, 3 of 3.", abn: true, ev: ["smell_loss"], extra: true,
      why: "Almost never tested, and nobody here had. Smell stays on its own side on the way into the brain. After an operation on one temporal lobe, only the nostril of that side did worse at recognizing smells, although it noticed them[@Zatorre1991 @Eskenazi1986]. The right nostril shows that she understood the task and can find the picture, so it is not her language. Use coffee or soap; ammonia only stings." },
    { id: "ex-acuity", syn: "visual acuity chart", m: "Reading vision, each eye alone (matching numbers on a card)", f: "20/25 right, 20/25 left. She matches the numbers by pointing." },
    { id: "ex-fields", syn: "confrontation quadrantanopia hemianopia", m: "Visual fields: fingers in each quadrant of each eye", f: "Right eye: upper right quadrant 0 of 4, the other three 4 of 4. Left eye: the same, upper right 0 of 4. No blink to a threat from the upper right on either side.", abn: true, ev: ["quadrant"],
      why: "Missing the same upper quarter in both eyes puts the problem behind the crossing of the optic nerves, on the left. The fibers for the upper field take the low road, through the temporal lobe. Losing the whole right half would point further back." },
    { id: "ex-fundi", syn: "fundoscopy papilledema", m: "Optic discs, with the ophthalmoscope", f: "Sharp edges in both eyes. The veins pulse on the disc. No hemorrhages.", ev: ["no_papilledema"],
      why: "Pulsing veins make raised pressure in the head unlikely. They do not replace a scan in someone with a field loss and a drift." },
    { id: "ex-pupils", syn: "pupil light reflex PERRL", m: "Pupils", f: "3.5 mm in dim light, 2 mm in bright light, equal and brisk. No relative afferent defect." },
    { id: "ex-eom", syn: "extraocular nystagmus gaze", anim: { kind: "exam", opts: { lesion: "none" }, label: "Animation · her eye movements", title: "Her eye movements" }, m: "Eye movements", f: "Full in every direction, smooth pursuit, quick accurate jumps, no nystagmus, no preference to one side.", ev: ["eom_gait_ok"],
      why: "Lack of thiamine (Wernicke encephalopathy) also causes confusion, often with nystagmus, weak eye movements and an unsteady walk. She has none of the three, and no reason for it." },
    { id: "ex-face", syn: "facial droop trigeminal corneal", m: "Feeling and movement of the face", f: "Touch and pinprick equal on both sides. Forehead, eye closure and smile equal." },
    { id: "ex-bulbar", syn: "gag dysarthria swallow uvula", m: "Hearing, palate, voice, tongue", f: "Hears finger rub on both sides. Palate rises in the middle. Voice clear, consonants crisp. Tongue in the midline, no bite marks.",
      why: "Crisp sounds with wrong words are aphasia; slurred sounds with the right words are dysarthria. An unbitten tongue does not rule out a seizure." }
  ] },

  { group: "Strength and movement", items: [
    { id: "ex-tone", syn: "rigidity spasticity", m: "Tone in arms and legs", f: "Normal on both sides. No rigidity." },
    { id: "ex-drift", syn: "arm weakness", anim: { kind: "rig", opts: { scene: "body", person: "hsv", action: "arms", arms: { R: "pronate", L: "hold" } }, label: "Animation · both arms held out", title: "Arms out, palms up, eyes closed" }, m: "Pronator drift: arms out, palms up, eyes closed, 20 seconds", f: "The right palm turns inward by 8 seconds. The arm does not drop. The left stays still.", abn: true, ev: ["drift"],
      why: "The smallest sign of weakness, and it comes from the left side of the brain. Together with the field loss it makes the problem focal, and that changes which test comes first." },
    { id: "ex-roll", syn: "forearm rolling", m: "Roll the forearms around each other", f: "The left forearm circles a right forearm that hardly moves.", abn: true, ev: ["drift"], extra: true,
      why: "Often picks up a mild one-sided weakness that hand-to-hand strength testing misses." },
    { id: "ex-power", syn: "motor", m: "Strength, muscle by muscle (MRC scale)", f: "5 of 5 throughout.", table: "power" },
    { id: "ex-taps", syn: "tapping dexterity", anim: { kind: "rig", opts: { scene: "hand", action: "taps", person: "hsv", hands: [{ person: "hsv", side: "R", pattern: { base: "normal", rate: 4 }, label: "Her right hand" }, { person: "hsv", side: "L", pattern: { base: "normal", rate: 5 }, label: "Her left hand" }] }, label: "Animation · both hands", title: "Finger taps, right and left" }, m: "Finger taps on the thumb", f: "Right 4 a second, left 5 a second, in a right-handed woman.", abn: true },
    { id: "ex-tremor", syn: "flap myoclonus startle", m: "Asterixis and jerks: wrists bent back for 30 seconds, then a loud clap", f: "No flap, no tremor, no jerk to the clap.", ev: ["eom_gait_ok"],
      why: "A flapping tremor would point to liver, kidney or drug trouble; jerks that a clap sets off to a prion disease or a metabolic one." },
    { id: "ex-moves", syn: "dyskinesia chorea orofacial abnormal movements catatonia", m: "Unusual movements at rest: mouth, face, limbs", f: "None: no chewing, grimacing, writhing or dance-like movements.", extra: true,
      why: "Write it down today. If something moves strangely in the weeks to come, you will know that it is new." }
  ] },

  { group: "Reflexes", items: [
    { id: "ex-dtr", syn: "knee jerk ankle", m: "Tendon reflexes", f: "2+ and equal on both sides.", table: "reflex",
      why: "In the first days after a brain lesion the reflexes are often still equal. They can take days to weeks to rise." },
    { id: "ex-plantar", syn: "babinski toe", anim: { kind: "rig", opts: { scene: "body", person: "hsv", action: "plantar", plantar: { R: "mute", L: "down" } }, label: "Animation · both soles", title: "Stroking the sole of each foot" }, m: "Stroke the sole of each foot", f: "Left: toes down. Right: no clear movement, three times.", abn: true,
      why: "On its own, an unclear toe means little. On the same side as the drift, it is one more sign pointing left in the brain." },
    { id: "ex-hoff", syn: "upper motor neuron finger jerk beats", m: "Hoffmann sign and ankle clonus", f: "Absent on both sides." },
    { id: "ex-prim", syn: "frontal release", m: "Grasp, snout and palmomental reflexes", f: "Absent.", extra: true,
      why: "Grasping would suggest a frontal lobe problem or a diffuse brain disease. Its absence fits a focal problem elsewhere." }
  ] },

  { group: "Sensation", items: [
    { id: "ex-touch", syn: "sensation sensory numb", m: "Pinprick and light touch, hands and feet", f: "She pulls back equally from a pin on each hand and foot, and points to each touch with her eyes closed.",
      why: "Testing sensation in someone who cannot answer means watching what the body does." },
    { id: "ex-dss", syn: "extinction neglect double simultaneous", m: "Touch both hands at the same moment", f: "Feels both, every time.", extra: true,
      why: "Missing one side only when both are touched is called extinction, a form of neglect, and usually comes from the right side of the brain." },
    { id: "ex-vib", syn: "proprioception position sense", m: "Vibration at the big toes (128 Hz tuning fork)", f: "12 seconds right, 13 seconds left." }
  ] },

  { group: "Balance and walking", items: [
    { id: "ex-fnf", syn: "coordination ataxia cerebellar", m: "Finger to nose, heel to shin", f: "Accurate on both sides once she has been shown.", ev: ["eom_gait_ok"] },
    { id: "ex-gait", syn: "gait tandem", anim: { kind: "rig", opts: { scene: "body", person: "hsv", action: "walk", gait: "normal" }, label: "Animation · her walk", title: "Walking" }, m: "Walking, and heel to toe", f: "Normal steps and turns. Eight heel-to-toe steps without a wobble.", ev: ["eom_gait_ok"],
      why: "Fever with an unsteady walk or double vision would point to the brainstem, which some infections prefer. She walks well." },
    { id: "ex-room", syn: "topographic navigation", m: "Walk down the corridor and find her own room again", f: "She walks past room 14 twice and stops at the nurses' desk.", abn: true, extra: true,
      why: "Finding a new place again is memory, not eyesight. It is also what decides whether she could be at home alone." },
    { id: "ex-romb", syn: "balance", m: "Romberg: feet together, eyes closed", f: "Steady for 30 seconds." }
  ] },

  { group: "What was examined before", items: [
    { id: "ex-floor", syn: "previous", m: "Compare with the admission examination", f: "“Alert, confused, cooperative. Cranial nerves II to XII intact. Moves all four. Follows commands.” No test of language, memory, visual fields, smell or attention is recorded.", extra: true,
      why: "None of it is false. It answers the question the team was asking, which was about confusion." }
  ] }
],

tables: {
  naming: {
    cols: ["Object", "What she said", "Kind of error"],
    rows: [
      ["Pen", "“Pen”", "right"],
      ["Key", "“Key”", "right"],
      ["Watch", "“The time-ring”", "describes it, does not name it"],
      ["Glasses", "“The seeing tabbles”", "invented word"],
      ["Button", "“Budden”", "wrong sounds"],
      ["Stethoscope", "“The doctor's necklace”", "a related word"],
      ["Cup", "“The school thing”", "the answer she gave for the kettle on Saturday"],
      ["Phone", "“The ringer”", "a related word"]
    ]
  },
  fourat: {
    cols: ["4AT item", "Hers", "Points"],
    rows: [
      ["Alertness", "normal", "0"],
      ["Age, date of birth, place, year", "two or more errors, from her words", "2"],
      ["Months backward", "all twelve", "0"],
      ["Acute change or fluctuation", "yes, over five days", "4"],
      ["Total (4 or more: possible delirium)", "", "6"]
    ]
  },
  power: {
    cols: ["", "Right", "Left"],
    rows: [
      ["Deltoid", "5", "5"],
      ["Biceps", "5", "5"],
      ["Triceps", "5", "5"],
      ["Wrist extensors", "5", "5"],
      ["Finger extensors", "5", "5"],
      ["First dorsal interosseous", "5", "5"],
      ["Iliopsoas", "5", "5"],
      ["Hamstrings", "5", "5"],
      ["Quadriceps", "5", "5"],
      ["Tibialis anterior", "5", "5"],
      ["Gastrocnemius", "5", "5"],
      ["Extensor hallucis longus", "5", "5"]
    ]
  },
  reflex: {
    cols: ["", "Right", "Left"],
    rows: [
      ["Jaw jerk", "1+", ""],
      ["Biceps (C5–6)", "2+", "2+"],
      ["Brachioradialis (C5–6)", "2+", "2+"],
      ["Triceps (C7)", "2+", "2+"],
      ["Patellar (L3–4)", "2+", "2+"],
      ["Achilles (S1)", "2+", "2+"],
      ["Plantar", "no clear movement", "toes down"]
    ]
  }
},

dispo: {
  phase: 2, tab: "First decision", step: "Decide what comes first",
  q: "It is 14:38. She has a fever, wrong words in two languages, a memory that does not hold, a field loss and a slight right drift. Three doses of ceftriaxone, 1 g a day, have not helped. Sunday's CT was read as normal. There is no spinal fluid yet. What do you do now?",
  options: [
    { id: "wait", label: "Let the antibiotic work, and repeat the CT tomorrow", detail: "An ill brain can lag behind the antibiotic by days. No new drug, and no new risk to her kidneys. If she is not clearer in the morning, scan again.",
      then: "No EEG runs tonight, so nobody will know what the night held. Wednesday's CT shows what a CT would have shown today. The first dose of a drug for the brain runs at about nine, 63 hours after she came through the door." },
    { id: "testfirst", label: "CT and spinal tap now, treatment when the cells are back", detail: "One right drug in place of four at once, and nothing in her blood that could blur the tests. The cell count takes about an hour." ,
      then: "The cells are back at 17:05, and the first dose runs at about 17:20, two and a half hours later than it could have. That was a quick afternoon, with a free scanner and one needle. On another day it is midnight." },
    { id: "now", label: "Acyclovir and antibiotics at meningitis doses within the hour, then the tests", detail: "A drug against viruses and three antibiotics, without a diagnosis. The first can hurt dry kidneys, so fluids go before it. Each of them can be stopped." },
    { id: "mrifirst", label: "MRI tonight, and treat what it shows", detail: "The best picture there is of the place that her signs point to. The scanner has a slot at 21:00, and she is awake and stable.",
      then: "The scan is read at 22:10, and the first dose runs at about 22:40, almost eight hours later. Had it been normal, you would not have treated at all, and in a British cohort about one scan in five showed nothing[@Granerod2016]." }
  ],
  actual: "now",
  reveal: `<p><b>What happened.</b> Acyclovir was running at 14:52, 47 minutes after the page: 570 mg, which is 10 mg for each of her 57 kilograms, over one hour, with 500 mL of saline first. Ceftriaxone at meningitis doses followed at 15:02 and ampicillin at 15:40. A CT and a spinal tap are asked for within the hour. Which of the two goes first is the next question.</p>
<ul><li><b>Waiting is what does the harm.</b> In 85 patients checked at six months, more than two days between admission and acyclovir predicted a poor outcome on its own[@Raschilas2002]. Among 154 adults in Denmark, starting more than six hours after the spinal tap went with more deaths by six months (adjusted relative risk 1.85, 95% CI 1.01 to 3.45); counted from admission, the difference was not clear (1.15, 0.39 to 3.41)[@Duerlund2026]. In Japan, treatment on the day of admission went with fewer deaths in hospital than treatment from the second day (odds ratio 0.51, 95% CI 0.41 to 0.62)[@Kutsuna2025]. All of this is observational: sicker patients may be treated at a different speed.</li>
<li><b>How fast is fast enough?</b> The 2026 European guideline says as soon as possible once the diagnosis is suspected, ideally within six hours of reaching the hospital[@Granerod2026b]. No study shows that one hour beats six. Within the hour is this case's target because waiting gains nothing and the drug can be stopped.</li>
<li><b>MRI first?</b> MRI is the better picture, and the slot at 21:00 is booked. But a scan early in the illness can still be normal[@Granerod2016], so a normal one would not make it safe to have waited.</li></ul>`
},

dx: {
  title: "Herpes simplex virus type 1 encephalitis, then an autoimmune encephalitis with NMDA receptor antibodies in week 5",
  bullets: [
    "<b>The virus:</b> HSV-1 DNA in the spinal fluid from Day 0, 9,800 copies/mL, on a PCR that looks for this virus alone. The multiplex panel had missed it the same evening. A single-target PCR found the virus in 53 of 54 patients with the infection proven by biopsy[@Lakeman1995]; the panel finds HSV-1 in about 84%[@Vaugon2022].",
    "<b>The bedside:</b> fluent aphasia and a memory that does not store, with attention kept and a fever. The lesion was in the left temporal lobe before any scan showed it.",
    "<b>The scan:</b> left medial and anterior temporal lobe, insula, orbitofrontal cortex and cingulate; basal ganglia spared. In 40 patients with an MRI, the temporal lobe was involved in 87.5%, the insula in 70% and the frontal lobe in 67.5%[@Singh2016].",
    "<b>The EEG:</b> left temporal periodic discharges at about one per second, and two short seizures nobody at the bedside could see.",
    "<b>The kidney:</b> creatinine from 0.7 to 2.0 mg/dL by Day 5, crystals in the urine, after her fluids were stopped on Day 2. Kidney injury follows acyclovir in roughly 1 in 10[@Ryan2018 @Richelsen2018]. It recovered with fluids and a longer interval between doses.",
    "<b>Week 5:</b> no sleep, agitation, psychosis, sparser speech; no virus in the fluid, NMDA receptor antibodies in blood and fluid. An autoimmune encephalitis followed herpes encephalitis in 27% of patients in a Spanish series[@Armangue2018] and 6% in Denmark[@Duerlund2026]. Methylprednisolone and immunoglobulin began the next day, before the antibody result; rituximab followed on Day 45 and Day 59.",
    "<b>Month 6:</b> she talks almost as she used to and cannot learn a new name. She works at the library two mornings a week, with a notebook."
  ],
  source: "Composite teaching case written for this conference; not a real patient. Names, MRN and people are fictional. The scans, and what is real and what was added to them, are described in the source key."
}

});
