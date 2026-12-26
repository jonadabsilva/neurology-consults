/* status: chart, part 1 (patient, phases, history, examination, tables, vitals, flowsheets, decision, diagnosis).
   Numbers come from dossiers/status.facts.md. Before the last phase nothing here names the diagnosis. */
CASEPACK({
  id: "status",
  rev: 5,
  footer: "Consult · Emergency department",
  recorded: "As recorded between 08:22 and 08:45 on Day 0, before the EEG was on.",
  spoilers: ["nonconvulsive", "non-convulsive", "NCSE", "subclinical", "electrographic status", "focal status", "subtle status", "still seizing", "ongoing seizure"],   // "status epilepticus" alone is no spoiler: a 36-minute convulsion is one

  row: {
    bed: "ED 2",
    title: "Seizure, sleeping it off",
    cc: "Floor bed, EEG in the morning?",
    from: "Emergency Medicine",
    urgency: "Urgent",
    paged: "08:15",
    setting: "ED",
    minutes: 48,
    topic: "Nonconvulsive status epilepticus after a convulsion",
    lesson: "When the shaking stops and the patient does not wake, the seizure may still be going on: look for the small signs, get an EEG now, and give full doses early.",
    objectives: [
      "Treat a convulsion by the clock, with doses that fit the weight",
      "Examine someone after a convulsion, and decide what has to happen in the next hour",
      "Find out why it happened today, and prevent the next one"
    ],
    level: "Core"
  },

  patient: {
    name: "Ruth Ann Delgado", initials: "R. A. D.", age: "52 y", sex: "F", pronoun: "she", race: "Hispanic / Latina",
    hand: "right", weight: "74 kg (bed scale)", kg: 74, height: "162 cm", bmi: "28.2",
    allergies: "Penicillin (hives as a child)", code: "Full", pcp: "Family medicine", job: "Manages a school cafeteria",
    mrn: "TC-0005", dob: "",
    cc: "Convulsion, not waking up",
    look: { tone: 0.55, iris: "brown", hair: "black", age: 52 },
    portrait: "img/portrait.svg", portraitCredit: "Illustration made for this case; not a real person."
  },

  phases: [
    { label: "Post-ictal", sub: "The page, 08:15 to 08:50", location: "ED 2", encounter: "ED visit", attending: "Emergency Medicine", when: "Day 0 · 08:15" },
    { label: "The next hour", sub: "08:50 to 10:00", location: "ED 2", encounter: "ED visit", attending: "Emergency Medicine", when: "Day 0 · 08:50", open: { tab: "notes", note: "n-neuro" } },
    { label: "First 48 hours", sub: "The cause", location: "Neuro ICU · Bed 7", encounter: "Inpatient admission", attending: "Neurocritical care", when: "Day 0 · 14:20", open: { tab: "notes", note: "n-treat" } },
    { label: "Going home", sub: "Day 3 to month 6", location: "Neurology · 9 East, then clinic", encounter: "Inpatient, then outpatient", attending: "Neurology", when: "Day 3", open: { tab: "notes", note: "n-family" } }
  ],

  consult: {
    time: "Day 0 · 08:15",
    from: "Emergency Medicine attending",
    urgency: "Urgent",
    reason: "52F known epilepsy after an old stroke, long seizure at work, stopped with Ativan. Post-ictal and sedated, vitals fine, protecting her airway. Restarted her Keppra.",
    question: "Floor bed, EEG in the morning?"
  },

  triage: {
    time: "Day 0 · 07:19",
    arrival: "By ambulance from work, still jerking",
    cc: "Paramedic at the door: “Fifty-two, known epilepsy, been going since five to seven. Five of midazolam at 7:06. Right arm and face haven’t quit.”",
    esi: "ESI 1",
    note: "52F brought from the school kitchen where she works. Witnessed onset 06:55. Convulsing on EMS arrival 07:04. SpO2 86% on air, 96% on a non-rebreather mask. Glucose 141 in the field. Midazolam 5 mg IM at 07:06; two IV attempts failed. Coworker reports epilepsy and an old stroke, takes Keppra. To ED 2, team at the bedside."
  },

  handoff: {
    time: "Day 0 · 08:17",
    from: "Emergency Medicine attending, by phone",
    note: "“Seizing since about seven, stopped at 7:31 on the second milligram of Ativan. Lactate 6, white count 14, both from the seizure. CT is her old stroke, nothing new. She opens her eyes if you press hard and pushes you away with the left. The right side is lazy, but that’s her old stroke side. I gave her 500 of Keppra so she doesn’t miss her morning dose. I’ve got a floor bed and a full waiting room, and I’d like to move her before nine.”"
  },

  vitals: [
    { t: "Day 0 07:19 (triage)", T: "37.7 °C", HR: "128", BP: "172/94", RR: "26", SpO2: "97%", pain: "cannot say", more: [["Oxygen", "mask 15 L"], ["Glucose", "134 mg/dL"]] },
    { t: "Day 0 07:45", HR: "116", BP: "162/90", RR: "16", SpO2: "99%", more: [["Oxygen", "4 L"], ["EtCO₂", "41"]] },
    { t: "Day 0 08:20", T: "37.4 °C", HR: "112", BP: "158/88", RR: "20", SpO2: "98%", more: [["Oxygen", "2 L"], ["EtCO₂", "39"], ["Glucose", "126 mg/dL"]] },
    { t: "Day 0 08:50", HR: "108", BP: "150/84", RR: "18", SpO2: "98%", phase: 2, more: [["Oxygen", "2 L"], ["EtCO₂", "39"]] },
    { t: "Day 0 09:05", HR: "102", BP: "138/78", RR: "14", SpO2: "96%", phase: 2, after: "p-drugs1", more: [["Oxygen", "3 L"], ["EtCO₂", "44"]] },
    { t: "Day 0 09:31", HR: "92", BP: "96/54", RR: "14", SpO2: "97%", phase: 2, after: "p-two", more: [["Oxygen", "3 L"], ["EtCO₂", "44"]] },
    { t: "Day 0 09:40", HR: "94", BP: "112/66", RR: "14", SpO2: "98%", phase: 2, after: "p-two", more: [["Oxygen", "3 L"], ["EtCO₂", "43"]] },
    { t: "Day 0 09:55", T: "37.3 °C", HR: "96", BP: "118/70", RR: "15", SpO2: "98%", phase: 2, after: "p-two", more: [["Oxygen", "3 L"], ["EtCO₂", "42"], ["Glucose", "118 mg/dL"]] },
    { t: "Day 0 10:45 (ICU)", T: "37.3 °C", HR: "92", BP: "122/70", RR: "15", SpO2: "98%", phase: 3, more: [["Oxygen", "2 L"], ["EtCO₂", "41"]] },
    { t: "Day 0 14:00", T: "37.2 °C", HR: "88", BP: "126/74", RR: "16", SpO2: "97%", phase: 3, after: "p-q6", more: [["Oxygen", "1 L"]] },
    { t: "Day 1 08:00", T: "37.1 °C", HR: "82", BP: "132/78", RR: "16", SpO2: "97%", pain: "3/10", phase: 3, after: "p-refill", more: [["Oxygen", "air"]] },
    { t: "Day 2 08:00", T: "36.9 °C", HR: "76", BP: "128/76", RR: "14", SpO2: "98%", pain: "2/10", phase: 3, after: "p-mri", more: [["Oxygen", "air"]] },
    { t: "Day 3 08:00", T: "36.8 °C", HR: "74", BP: "126/74", RR: "14", SpO2: "98%", pain: "1/10", phase: 4, more: [["Oxygen", "air"]] },
    { t: "Day 4 08:00", T: "36.7 °C", HR: "72", BP: "124/76", RR: "14", SpO2: "98%", pain: "0/10", phase: 4, after: "p-spray", more: [["Oxygen", "air"]] },
    { t: "Month 6 (clinic)", T: "36.6 °C", HR: "70", BP: "122/74", RR: "14", SpO2: "99%", pain: "0/10", phase: 4, after: "p-clinic", more: [["Oxygen", "air"]] }
  ],

  dxCodes: [
    { n: "Convulsion, witnessed", code: "R56.9" },
    { n: "Epilepsy, known", code: "G40.909" },
    { n: "Word-finding difficulty after an old stroke", code: "I69.320" },
    { n: "Glasgow score 8 or less on arrival", code: "R40.2432" },
    { n: "Twitching of the right face", code: "R25.3", after: "ex-face" },
    { n: "Eyes turned to the right", code: "H51.8", after: "ex-gaze" },
    { n: "Weakness after a seizure, right arm", code: "G83.84", phase: 3, after: "p-day" },
    { n: "Raised muscle enzyme (CK)", code: "R74.8", phase: 3, after: "p-day" },
    { n: "Underdosing of an antiseizure drug, supply interrupted", code: "T42.6X6A", phase: 3 },
    { n: "Focal epilepsy with impaired awareness, not intractable, with status epilepticus", code: "G40.201", phase: 4, after: "p-dx" }
  ]
});

/* flowsheets and bedside tables */
CASEPACK({ id: "status",
  flowsheets: [
    { id: "fs-neuro-icu", title: "Neuro checks, Neuro ICU", phase: 3, rowAfter: { 3: "p-day", 8: "p-refill", 9: "p-mri" },
      cols: ["Time", "Glasgow (E V M)", "Eyes", "Right face", "Right arm (0 to 5)", "Right leg (0 to 5)", "Comment"],
      rows: [
        ["Day 0 10:45", "8 (2 1 5)", "Midline", "Still, droops", "1", "2", "EEG back on at 10:48"],
        ["12:00", "9 (2 2 5)", "Midline", "Still, droops", "1", "2", "Moans to pain"],
        ["14:00", "11 (3 2 6)", "Follows Marisol", "Droops", "1", "3", "Opens eyes to voice, squeezes with the left"],
        ["16:00", "11 (3 2 6)", "Full", "Mild droop", "2", "4", "Slides the right hand on the sheet"],
        ["18:00", "11 (3 2 6)", "Full", "Mild droop", "3", "4+", "Lifts the right arm off the bed"],
        ["20:00", "12 (4 2 6)", "Full", "Mild droop", "4−", "5", "Awake, mute, frowns when spoken to fast"],
        ["22:00", "12 (4 2 6)", "Full", "Even", "4+", "5", "“Mmm”"],
        ["23:50", "13 (4 3 6)", "Full", "Even", "5", "5", "Holds both arms up for 10 s. “Agua.”"],
        ["Day 1 08:00", "13 (4 3 6)", "Full", "Even", "5", "5", "“Marisol.” “Water.”"],
        ["Day 1 20:00", "14 (4 4 6)", "Full", "Even", "5", "5", "Two- and three-word answers"],
        ["Day 2 08:00", "14 (4 4 6)", "Full", "Even", "5", "5", "Short phrases, wrong sounds in long words"]
      ],
      chart: { kind: "line", x: ["10:45", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00", "23:50"], yMin: 0, yMax: 15, ylab: "Score", xlab: "Day 0", series: [{ name: "Glasgow", y: [8, 9, 11, 11, 11, 12, 12, 13], color: "navy" }, { name: "Right arm", y: [1, 1, 1, 2, 3, 3.7, 4.3, 5], color: "blue" }] },
      note: "Right arm graded by the best movement to pain until 14:00, to command after that." },

    { id: "fs-clock", title: "Seizure clock, put together by neurology from the ambulance sheet and the ED nurse", phase: 2,
      cols: ["Time", "Minutes since onset", "Event", "What was moving"],
      rows: [
        ["06:55", "0", "Onset in the school kitchen, seen", "Right mouth, eyes to the right, then all limbs"],
        ["07:04", "9", "Ambulance crew at the patient", "All limbs, right more than left"],
        ["07:06", "11", "Midazolam 5 mg IM, left deltoid", "All limbs"],
        ["07:16", "21", "On the road, 3 minutes out", "Right arm and face; left side quiet"],
        ["07:19", "24", "ED 2", "Right arm and face"],
        ["07:22", "27", "IV in, labs drawn, lorazepam 1 mg IV", "Right arm and face"],
        ["07:29", "34", "Lorazepam 1 mg IV", "Right arm, slower"],
        ["07:31", "36", "Limb jerking stops", "“None seen”"],
        ["07:40", "45", "Levetiracetam 500 mg IV, finished 07:52", "Not recorded"],
        ["07:50", "55", "Nurse check", "Right eyelid flutters, on and off"],
        ["07:55", "60", "CT head", "Not recorded"],
        ["08:05", "70", "Nurse check, urine sent", "Right eyelid flutters, on and off"],
        ["08:15", "80", "Neurology paged", "Not recorded"]
      ],
      note: "The last column was filled in from two separate documents. Nobody had them side by side at 08:15." },

    { id: "fs-neuro-ed", title: "Neuro checks, ED nursing", phase: 1,
      cols: ["Time", "Eyes", "Voice", "Movement", "Glasgow", "Pupils", "Comment"],
      rows: [
        ["07:20", "–", "–", "–", "not scored", "5 mm, slow", "Convulsing"],
        ["07:35", "1", "1", "4", "6", "4 mm, brisk", "Limbs still. Pulls the left arm away from pain"],
        ["07:50", "2", "1", "4", "7", "4 mm, brisk", "No limb movement. R eyelid flutters at times"],
        ["08:05", "2", "1", "5", "8", "4 mm, brisk", "Pushes me away with L hand. R eyelid again, provider aware"],
        ["08:22", "2", "1", "5", "8", "4 mm, brisk", "Neurology at the bedside"]
      ],
      chart: { kind: "line", x: ["07:35", "07:50", "08:05", "08:22"], yMin: 3, yMax: 15, ylab: "Glasgow Coma Scale (3 to 15)", xlab: "Clock time", series: [{ name: "Glasgow", y: [6, 7, 8, 8], color: "navy" }] } },

    { id: "fs-treat", title: "EEG, drugs and airway, 08:50 to 10:05", phase: 2, after: "p-drugs1", rowAfter: { 6: "p-drugs2", 7: "p-two" }, noteAfter: "p-two",
      cols: ["Time", "EEG", "Right face", "Given", "BP", "SpO₂ / EtCO₂", "GCS"],
      rows: [
        ["08:50", "Seizures, one after another", "twitching", "–", "150/84", "98 / 39", "8"],
        ["08:56", "Seizure", "twitching", "Lorazepam 4 mg", "148/84", "98 / 39", "8"],
        ["08:58", "Breaks up, 1.5 to 2 per second", "still", "–", "142/80", "97 / 42", "7"],
        ["09:00", "Broken up", "still", "Levetiracetam 4,440 mg", "140/78", "96 / 44", "7"],
        ["09:02", "Seizures again, 3 per second", "still", "–", "138/78", "96 / 44", "7"],
        ["09:10", "Seizures, longer pauses", "with some", "(load finished)", "136/78", "97 / 44", "7"],
        ["09:25", "Seizures", "faint", "Fosphenytoin 1,480 mg PE", "134/76", "97 / 43", "8"],
        ["09:31", "Seizures", "faint", "Rate halved, fluid 250 mL", "<b>96/54</b>", "97 / 44", "8"],
        ["09:39", "Seizures, two more to come", "still", "(infusion finished)", "110/64", "98 / 43", "8"],
        ["09:52", "Last seizure ends", "still", "–", "116/70", "98 / 42", "8"],
        ["10:05", "Slow waves, left temporal", "still", "–", "118/70", "98 / 42", "8"]
      ],
      chart: { kind: "line", x: ["08:50", "08:56", "09:02", "09:10", "09:25", "09:39", "09:52"], yMin: 0, yMax: 100, ylab: "Share of the EEG taken up by seizures, percent, from this time on", xlab: "Clock time", series: [{ name: "Seizures", y: [75, 0, 70, 40, 30, 15, 0], color: "navy" }], marks: [{ x: "08:56", label: "lorazepam" }, { x: "09:25", label: "fosphenytoin" }] },
      note: "ECG monitored throughout: sinus rhythm, no block, QTc 448 ms before and 456 ms after fosphenytoin. Lorazepam over 2 minutes, levetiracetam over 10, fosphenytoin over 14." },

    { id: "fs-labs", title: "Blood tests over time", phase: 3, after: "p-day", rowAfter: { 7: "p-refill", 8: "p-mri" },
      cols: ["Time", "Lactate", "pH", "pCO₂", "CO₂", "Anion gap", "Creatinine", "CK", "Ammonia", "White cells", "Phenytoin, total / free"],
      rows: [
        ["Unit", "mmol/L", "", "mm Hg", "mmol/L", "", "mg/dL", "U/L", "µmol/L", "×10³/µL", "µg/mL"],
        ["Normal", "0.5–2.2", "7.32–7.42", "40–52", "22–29", "8–16", "0.5–1.1", "26–192", "11–35", "4.0–11.0", "10–20 / 1–2"],
        ["Day 0 07:22", "<b>6.2</b>", "<b>7.21</b>", "44", "<b>17</b>", "<b>20</b>", "0.8", "", "", "<b>14.6</b>", ""],
        ["08:30", "", "", "", "", "", "", "<b>690</b>", "<b>68</b>", "", ""],
        ["09:20", "1.9", "7.34", "46", "23", "12", "0.8", "", "", "", ""],
        ["11:40", "", "", "", "", "", "", "", "", "", "<b>22.4 / 2.1</b>"],
        ["16:00", "", "", "", "", "", "", "", "31", "", ""],
        ["Day 1 06:00", "", "", "", "25", "11", "0.7", "<b>2,840</b>", "", "9.8", ""],
        ["Day 2 06:00", "", "", "", "26", "10", "0.7", "<b>1,610</b>", "", "8.1", "11.8 / –"]
      ],
      note: "pH and pCO₂ are from a vein. Lactate and pH measure the muscles. They were normal again at 09:20." },

    { id: "fs-io", title: "Intake and output", phase: 3, after: "p-refill", rowAfter: { 4: "p-mri" }, noteAfter: "p-mri",
      cols: ["Shift", "IV fluid, mL", "Drug bags, mL", "By mouth, mL", "In, mL", "Urine, mL", "Balance, mL"],
      rows: [
        ["Day 0, ED 07:19 to 10:40", "750", "375", "0", "1,125", "350", "+775"],
        ["Day 0, 11:00 to 19:00", "1,000", "0", "0", "1,000", "780", "+220"],
        ["Day 0, 19:00 to 07:00", "1,500", "100", "0", "1,600", "1,420", "+180"],
        ["<b>First 24 hours</b>", "3,250", "475", "0", "<b>3,725</b>", "<b>2,550</b>", "<b>+1,175</b>"],
        ["Day 1, 07:00 to 19:00", "1,500", "0", "480", "1,980", "1,650", "+330"],
        ["Day 1, 19:00 to 07:00", "900", "0", "240", "1,140", "1,240", "−100"],
        ["<b>Second 24 hours</b>", "2,400", "0", "720", "<b>3,120</b>", "<b>2,890</b>", "<b>+230</b>"]
      ],
      note: "Lactated Ringer’s 125 mL/h from 11:00 on Day 0 for the rising CK, 75 mL/h from 19:00 on Day 1, stopped at 08:00 on Day 2. Urine stayed clear yellow." },

    { id: "fs-speech", title: "Speech and swallowing", phase: 4, after: "p-spray",
      cols: ["", "Clinic, 7 months ago", "Day 1", "Day 2", "Day 3", "Day 4"],
      rows: [
        ["Objects named, of 10", "9", "1", "6", "9", "9"],
        ["Repeats", "sentences", "single words", "short phrases", "sentences", "sentences"],
        ["Follows commands of", "3 steps", "1 step", "2 steps", "3 steps", "3 steps"],
        ["Words in an answer", "sentences", "1", "3 to 5", "sentences", "sentences"],
        ["Swallowing", "normal", "passed at 09:30", "normal", "normal", "normal"]
      ],
      note: "A short pause for a word, now and then, is her usual. Day 1 screen: 3 ounces of water without a cough.",
      chart: { kind: "line", x: ["Clinic", "Day 1", "Day 2", "Day 3", "Day 4"], yMin: 0, yMax: 10, ylab: "Objects named, of 10", series: [{ name: "Named", y: [9, 1, 6, 9, 9], color: "navy" }] } }
  ],

  tables: {
    gcs: { cols: ["Glasgow Coma Scale", "Found", "Score"], rows: [["Eyes", "Open to firm pressure only", "2 of 4"], ["Voice", "No sound", "1 of 5"], ["Movement (best side)", "Left hand crosses the midline to the pain", "5 of 6"], ["Total", "", "8 of 15"]] },
    four: { cols: ["FOUR score", "Found", "Score"], rows: [["Eyes", "Lids closed, open to pain", "1 of 4"], ["Motor", "Localizes to pain", "3 of 4"], ["Brainstem", "Pupils and corneals present", "4 of 4"], ["Breathing", "No tube, regular", "4 of 4"], ["Total", "", "12 of 16"]] },
    trend: { cols: ["Glasgow", "07:35", "07:50", "08:05", "08:22"], rows: [["Eyes", "1", "2", "2", "2"], ["Voice", "1", "1", "1", "1"], ["Movement", "4", "4", "5", "5"], ["Total", "6", "7", "8", "8"]] },
    motor: { cols: ["Response to nail-bed pressure", "Right", "Left"], rows: [["Arm", "Stretches out slowly, no aim", "Localizes, crosses the midline"], ["Leg", "Weak lift off the sheet", "Quick withdrawal"], ["Face (brow pressure)", "Cheek moves little", "Screws up fully"], ["Without any stimulus", "Thumb flicks during the bursts", "Shifts and resettles"]] },
    reflex: { cols: ["", "Right", "Left"], rows: [["Biceps (C5–6)", "3+", "2+"], ["Brachioradialis (C5–6)", "3+", "2+"], ["Triceps (C7)", "3+", "2+"], ["Patellar (L3–4)", "3+", "2+"], ["Achilles (S1)", "3+, three beats of clonus", "2+"], ["Hoffmann", "present", "absent"], ["Plantar", "up", "down"]] }
  }
});

/* history: she cannot speak, so every answer names who is talking */
CASEPACK({ id: "status",
  historyIntro: "She cannot answer for herself. Choose a question to hear from someone who can: the cook who saw it start, the paramedic, her nurse, her daughter, the pharmacist, the letter from her clinic. A + marks a question people often forget.",
  history: [
    /* the seizure, from the people who saw it */
    { id: "hx-start", syn: "coworker colleague cook friend saw see seen witnessed at the onset when it started onset beginning witness what happened how did it start first sign aura", g: "The seizure, from the people who saw it", q: "You were standing next to her. What was the first thing you saw?",
      a: "Denise Pruitt, lead cook, by phone: “We were checking in the milk and she had the delivery slip. She said ‘eleven crates of’ and got stuck there. I thought she’d lost the word, she does that. Then the right side of her mouth started pulling, little tugs, and her eyes went off to the right. Her head turned after them, the right arm came up, and then it was all of her, stiff, and then shaking.”",
      ev: ["focal_onset_right"] },
    { id: "hx-time", syn: "when what time last known well last normal clock onset", g: "The seizure, from the people who saw it", q: "What time was that, and how sure are you?",
      a: "Denise: “The slip is stamped 6:53 and we’d only got as far as the milk. I was talking to 911 at 6:56, it’s in my phone. So five to seven.”" },
    { id: "hx-course", syn: "stop pause continuous wake between regain consciousness duration how long did it last", g: "The seizure, from the people who saw it", q: "Did it ever stop on the way here, or did she wake up in between?",
      a: "The paramedic: “No. It would ease off for a few breaths and come straight back. She never looked at me once.” From 6:55 to 7:31 nobody saw her awake.",
      ev: ["convulsion_over_30min"] },
    { id: "hx-breath", syn: "breathing blue cyanosis hypoxia oxygen cpr cardiac arrest choke", g: "The seizure, from the people who saw it", q: "Did she stop breathing or change color? Did anyone do CPR?",
      a: "Denise: “Her lips went gray and she was snorting, but she was breathing. I had my hand on her back the whole time.” Nobody did CPR. The crew measured 86% on air and 96% two minutes after the mask went on. She always had a pulse.",
      ev: ["no_arrest"] },
    { id: "hx-fall", syn: "fall fell head injury trauma hit", g: "The seizure, from the people who saw it", q: "Did she hit her head?",
      a: "Denise: “No. I got her under the arms and we went down together. I’ve got the bruise to show for it. She scraped her elbow on the floor drain.”",
      ev: ["no_head_injury"] },
    { id: "hx-ems", syn: "ambulance paramedic ems midazolam treatment given before arrival prehospital", g: "The seizure, from the people who saw it", q: "What did you give her in the ambulance, and what happened then?",
      a: "The paramedic: “Five of midazolam in the left shoulder at 7:06. That’s our protocol: five, and you may repeat it once. I tried twice for a line and blew both, she was moving too much. I had her down as sixty kilos.”",
      ev: ["low_dose_benzo"] },
    { id: "hx-ride", syn: "arrival still jerking moving on arrival right side convulsing", g: "The seizure, from the people who saw it", q: "What was she doing when you arrived here?", extra: true,
      a: "The paramedic: “By then? The left side had gone quiet about three minutes before. It was the right arm and the face. I wouldn’t say it was stopping. It was getting smaller. I said so when I gave report, but they were already putting the line in.”",
      ev: ["faded_not_stopped"] },
    { id: "hx-stop", syn: "since then after the seizure stopped what now course in the emergency department", g: "The seizure, from the people who saw it", q: "What happened at 7:31, and what has she done since?",
      a: "Her nurse: “The second milligram of Ativan went in at 7:29 and the arm stopped two minutes later. We put her on two liters and took her to the scanner. Since then, not a word. If you press hard she opens her eyes and pushes you off with her left hand, and then she’s gone again.”",
      ev: ["unresponsive_44min"] },
    { id: "hx-since", syn: "twitching now right now still moving jerking at the moment do you see nurse twitch movement eyelid flutter abnormal movements notice seen charted", g: "The seizure, from the people who saw it", q: "You have been with her all morning. What have you noticed since 7:31?", extra: true,
      a: "Her nurse: “That right eyelid flutters. It comes and goes. I charted it at 7:50 and again at 8:05. The second time I said it out loud, and somebody said she was trying to wake up.”",
      ev: ["lid_flutter_reported"] },
    { id: "hx-better", syn: "improving worse than before arrival trend waking up glasgow getting better", g: "The seizure, from the people who saw it", q: "Is she better than she was half an hour ago?", extra: true,
      a: "Her nurse: “Better than at 7:35, yes. She was a 6, then a 7, then an 8 at five past eight. She’s been an 8 ever since. I keep waiting for her to turn the corner.”",
      ev: ["no_gain_since_0805"] },
    { id: "hx-dose", syn: "dose doses milligrams ativan lorazepam keppra midazolam weight kilos total given what did you give", g: "The seizure, from the people who saw it", q: "Which drugs has she had so far, and how much of each?", extra: true,
      a: "Her nurse, reading from the screen: “Midazolam 5 in the ambulance. Ativan 1 and 1 from us. Keppra 500, that’s what the order set gives you. The bed says 74 kilos. We went slowly with the Ativan because the midazolam was already in, and nobody wanted to tube her.”",
      ev: ["low_dose_benzo"] },

    /* her epilepsy */
    { id: "hx-usual", syn: "typical seizure semiology what does it look like normally usual attack pattern", g: "Her epilepsy", q: "What do her seizures usually look like?",
      a: "Marisol, her daughter: “She gets stuck on a word. Her mouth pulls on the right, her eyes go that way, and you’ve got about five seconds to sit her down. Then the shaking. Two minutes, three at the most.”",
      ev: ["focal_onset_right"] },
    { id: "hx-wake", syn: "recover recovery postictal how long until she talks usually wakes normal afterward confusion", g: "Her epilepsy", q: "How long does she usually take to come around?", extra: true,
      a: "Marisol: “Ten minutes, fifteen. First she’s cranky, then she wants coffee. I’ve never seen her like this an hour later. Never.”",
      ev: ["usual_recovery_15min"] },
    { id: "hx-last", syn: "last seizure frequency how often how many previous seizures controlled", g: "Her epilepsy", q: "How many has she had, and when was the last one?",
      a: "Marisol: “The first was at my cousin’s wedding, she was 47. About two a year after that. The last big one was in April of last year, nineteen months ago. I keep a list.”",
      ev: ["known_epilepsy"] },
    { id: "hx-asm", syn: "antiseizure antiepileptic medication keppra levetiracetam dose home seizure medicine", g: "Her epilepsy", q: "What does she take for it?",
      a: "Marisol: “Keppra. The generic, the big white ones, a thousand. One with her coffee at quarter to six and one after dinner, around eight.” It is the only seizure medicine she has ever taken.",
      ev: ["known_epilepsy"] },
    { id: "hx-missed", syn: "missed doses skipped adherence compliance forget run out ran out borrowed pills share tablets monday noncompliant last tablet taking her medicine", g: "Her epilepsy", q: "Does she take it every day? When was the last one?", extra: true,
      a: "Marisol, after a while: “She ran out on Monday. She took the last one with her coffee. The pharmacy said they were waiting for the doctor, and she told me it was handled, it was coming. On Wednesday I saw the empty bottle by the sink and I didn’t push. She’d been fine for a year and a half. And there was nobody to borrow from.”",
      ev: ["missed_drug_4d"] },
    { id: "hx-refill", syn: "pharmacist pharmacy refill filled bottle insurance prior authorization prescription supply", g: "Her epilepsy", q: "Can her pharmacy tell us anything?", extra: true,
      a: "Her pharmacist, by phone at 8:38: “Sixty tablets, 34 days ago. That’s thirty days, so she was out on Monday. She asked for the refill a week ago Thursday and the claim bounced. She has new insurance since the first of the month, and they want a prior authorization. We faxed her neurology clinic that day and again on Wednesday. No answer yet. She could have paid cash for a few days’ worth. I don’t think anyone told her that. I didn’t.”",
      ev: ["missed_drug_4d"] },
    { id: "hx-small", syn: "memory lapse lapses blank zoning out lost time episodes spells recently warning small seizure absence stare staring spell aura twitch earlier this week wednesday", g: "Her epilepsy", q: "Any small spells this week: a pause, a stare, a twitch?", extra: true,
      a: "Marisol: “Wednesday night. She was rinsing rice and she stopped in the middle of a sentence with the water running. The corner of her mouth went, on the right, like a hiccup. Ten, fifteen seconds. Then she turned the water off and said she was tired. That was one, wasn’t it?”",
      ev: ["small_spell_2d_ago"] },
    { id: "hx-side", syn: "side effects mood on keppra irritable anger temper tolerate other seizure drugs tried", g: "Her epilepsy", q: "Did the medicine ever cause trouble? Has she tried others?",
      a: "Marisol: “Only this one. For the first three months she bit everybody’s head off. The doctor said it could do that. Then it wore off, or we got used to it.”" },
    { id: "hx-longest", syn: "longest status before ever on a ventilator intubated breathing tube icu previous status epilepticus prolonged", g: "Her epilepsy", q: "Has she ever had one that would not stop, or that put her in intensive care?", extra: true,
      a: "Marisol: “No. Three minutes is the longest, and I time them. The clinic told me to.”" },
    { id: "hx-rescue", syn: "rescue spray nasal rectal diazepam emergency medicine home valtoco nayzilam", g: "Her epilepsy", q: "Is there a rescue medicine at home or in the school kitchen?", extra: true,
      a: "Marisol: “A what? No. They said call 911 if it goes past five minutes.”" },
    { id: "hx-eeg", syn: "eeg recorded mri earlier tests scans previous workup", g: "Her epilepsy", q: "Was one ever recorded? What did earlier EEGs and scans show?",
      a: "From the clinic letter: EEG four years ago, sharp waves over the left temple and one 40-second seizure that began there. MRI five years ago, an old infarct in the left temporal and parietal lobes and nothing else. Marisol remembers: “They caught one on the machine, with the wires on. They were pleased about it.”",
      ev: ["epilepsy_on_eeg", "old_left_cortical_scar"] },

    /* other causes */
    { id: "hx-sleep", syn: "tired sleep deprivation stress nights rest", g: "Is something else going on?", q: "How has she been sleeping?",
      a: "Marisol: “Four hours a night, if that, all week. It’s the harvest lunch today, four hundred trays. She was doing the seating at one in the morning.”",
      ev: ["sleep_loss"] },
    { id: "hx-fever", syn: "infection sick ill cold cough neck stiffness travel contacts", g: "Is something else going on?", q: "Fever, cough, stiff neck, rash, anyone ill at home?",
      a: "Marisol: “No fever, no cough, nothing. Half the kitchen had colds in October and she didn’t catch it.” No stiff neck, no rash, nobody ill at home, no travel.",
      ev: ["no_infection_sx"] },
    { id: "hx-head", syn: "headache vomiting vision nausea migraine", g: "Is something else going on?", q: "Headache, vomiting or trouble seeing in the last week?",
      a: "Marisol: “No headache. She’d have told me. She’s not brave about headaches.”",
      ev: ["no_headache"] },
    { id: "hx-alcohol", syn: "drink alcohol wine smoke smoking withdrawal tobacco", g: "Is something else going on?", q: "Does she drink or smoke, and did that change this week?",
      a: "Marisol: “A glass of wine on a Saturday, maybe two. Nothing this week, she hasn’t sat down. She quit smoking at thirty, when I was four.”",
      ev: ["no_alcohol"] },
    { id: "hx-sedat", syn: "drugs street cocaine cannabis opioid benzodiazepine withdrawal sleeping pills xanax recreational", g: "Is something else going on?", q: "Sleeping tablets, anxiety tablets, pain patches, cannabis, cocaine? Anything stopped suddenly?",
      a: "Marisol: “No. She won’t even take a Benadryl, they told her not to. No weed. No pills.”",
      ev: ["no_sedative_stop"] },
    { id: "hx-newmed", syn: "new medicine antibiotic antidepressant bupropion tramadol supplement herbal over the counter", g: "Is something else going on?", q: "Anything new in the last month: an antibiotic, an antidepressant, a strong painkiller, a cold remedy?", extra: true,
      a: "Marisol: “Melatonin gummies, if that counts. Nothing else. She reads every label.” The pharmacist confirms it: no bupropion, no tramadol, no antibiotic, a flu shot in October.",
      ev: ["no_new_drug"] },
    { id: "hx-mood", syn: "depression depressed suicide overdose sad mental health self-harm pills", g: "Is something else going on?", q: "How has her mood been? Could she have taken too much of something?", extra: true,
      a: "Marisol: “Stressed. Not that. Her sister flies in for Thanksgiving, she’s got a countdown on the fridge. There’s nothing in the house to take, anyway. My allergy tablets are in my bag.”",
      ev: ["no_self_harm"] },
    { id: "hx-expo", syn: "poison carbon monoxide gas chemical toxic exposure cleaning", g: "Is something else going on?", q: "Could she have breathed in or swallowed something in that kitchen?", extra: true,
      a: "Denise: “I looked at the gas alarm, it’s green. The ovens weren’t on yet. The dish chemicals stay locked until seven-thirty. And I feel fine, so does Terrence, and we were both in there.”",
      ev: ["no_exposure"] },
    { id: "hx-sugar", syn: "diabetes insulin glucose eat ate food breakfast hungry hypoglycemia", g: "Is something else going on?", q: "Diabetes, insulin in the house, skipped meals?",
      a: "Marisol: “No. My grandmother has the sugar, but she lives two streets over. Mom had toast at quarter past five, the plate’s still in the sink.”",
      ev: ["no_diabetes"] },
    { id: "hx-period", syn: "pregnant pregnancy menstrual contraception hormones menopause birth control", g: "Is something else going on?", q: "Last period? Could she be pregnant? Any hormones?",
      a: "Marisol: “It’s been all over the place. The last one was in June, she complained about the heat.” That is five months ago. No hormone tablets or patches." },

    /* stroke, heart, general health */
    { id: "hx-stroke", syn: "old stroke infarct when cause history of stroke", g: "The old stroke and general health", q: "Tell me about the stroke.",
      a: "Marisol: “Six years ago. She broke her left ankle on the back steps and they put a plate in. Twelve days later she woke up and called me Tuesday. She couldn’t find a single word and her right hand was clumsy. They found a clot in her calf and a hole in her heart.”",
      ev: ["old_left_cortical_scar"] },
    { id: "hx-base", syn: "new weakness numbness trouble speaking speech problem in the days before last week recently baseline before yesterday normal right side weak old weakness arm leg speech deficits from the stroke", g: "The old stroke and general health", q: "What was she like yesterday: right arm, right leg, face, speech?", extra: true,
      a: "Marisol: “Normal. When she’s tired she loses a word, she says ‘the thing, the thing’. Her right side is fine. She carries trays I can’t lift. She opened a jar for me last night.”",
      ev: ["right_side_normal_before"] },
    { id: "hx-heart", syn: "atrial fibrillation palpitations heart pfo hole device closure", g: "The old stroke and general health", q: "Any trouble with her heart rhythm? What was done about the hole?",
      a: "Marisol: “They closed it four months later, with a little umbrella. She wore a monitor for a month after the stroke and it was clean.” No palpitations, no fainting.",
      ev: ["no_af"] },
    { id: "hx-thin", syn: "anticoagulant blood thinner aspirin warfarin apixaban", g: "The old stroke and general health", q: "Is she on a blood thinner?",
      a: "Marisol: “Baby aspirin. She was on the strong one until they closed the hole.”",
      ev: ["aspirin_only"] },
    { id: "hx-clot", syn: "dvt clot pulmonary embolism flight leg swelling", g: "The old stroke and general health", q: "Any clots since, a swollen leg, a long flight?",
      a: "Marisol: “Just that one, after the ankle. Nothing since. She hasn’t been on a plane in three years.”",
      ev: ["no_clot_risk"] },
    { id: "hx-recent", syn: "hormone therapy estrogen replacement recent surgery operation procedure travel trip journey bed rest immobile last months weeks", g: "The old stroke and general health", q: "Any operation, long trip or hormones in the last months?",
      a: "Marisol: “No. Nothing since they closed the hole. She hasn’t been on a plane in three years, and she wouldn’t take hormones, because of the clot.” Neither the clinic letter nor the pharmacy lists any.",
      ev: ["no_clot_risk"] },
    { id: "hx-cancer", syn: "tumor weight loss steroids immunosuppressed hiv", g: "The old stroke and general health", q: "Cancer, weight loss, steroids, anything that weakens her defenses?",
      a: "Marisol: “No. Her mammogram was fine in the spring. She’d like to lose weight, she isn’t.”",
      ev: ["no_cancer_immune"] },
    { id: "hx-meds", syn: "medication list medicines home meds pills all drugs", g: "The old stroke and general health", q: "Everything on her medicine list, with doses",
      a: "The list on her phone and in the clinic letter: levetiracetam 1,000 mg twice a day, aspirin 81 mg in the morning, atorvastatin 40 mg at night. Melatonin gummies now and then." },
    { id: "hx-allergy", syn: "allergic allergies penicillin", g: "The old stroke and general health", q: "Allergies?",
      a: "Marisol: “Penicillin. She had hives when she was six or seven, that’s what my grandmother says.”" },
    { id: "hx-organs", syn: "kidney disease renal failure dialysis liver hepatitis lung asthma copd other illness medical problems", g: "The old stroke and general health", q: "Any trouble with her kidneys, liver or lungs?",
      a: "Marisol: “No. They check her blood once a year because of the cholesterol pill. It’s always fine. She gets a cold like everybody.” The blood tests of this morning agree: creatinine 0.8, normal liver tests." },
    { id: "hx-implant", syn: "surgery operations metal pacemaker mri safe implant", g: "The old stroke and general health", q: "Operations and implants: is there metal in her?", extra: true,
      a: "A plate and seven screws in the left ankle, and the device that closed the hole in her heart. The card in her wallet says it is safe in an MRI scanner under stated conditions. No pacemaker, clips or pumps." },
    { id: "hx-family", syn: "family history relatives genetic childhood febrile seizures", g: "The old stroke and general health", q: "Seizures, strokes or sudden deaths in the family? Seizures or a head injury when she was a child?",
      a: "Marisol: “My grandfather had a heart attack at 71. My grandmother has diabetes. Nobody else has seizures. And nothing as a child, my grandmother would have told everybody.”" },

    /* her life */
    { id: "hx-work", syn: "job home live lives who is at home children daughter husband day", g: "Her life, and what she would want", q: "What does an ordinary day look like for her?",
      a: "Marisol: “Up at five, at work by six. She runs the cafeteria at the elementary school, nine people. She knows which kid can’t have eggs and which kid says he can’t. We live together, us two and the cat.”" },
    { id: "hx-drive", syn: "car driving license", g: "Her life, and what she would want", q: "Does she drive?", extra: true,
      a: "Marisol: “She drove herself in today. Ten to six, it was still dark. The clinic let her drive again after a year without one.”" },
    { id: "hx-lang", syn: "spanish english interpreter language spoken", g: "Her life, and what she would want", q: "Which language should we speak to her?", extra: true,
      a: "Marisol: “Both. English at work, Spanish with my grandmother. When she’s coming around it’s always Spanish first.”" },
    { id: "hx-told", syn: "what do you know understand told phone call", g: "Her life, and what she would want", q: "What have you been told so far?", extra: true,
      a: "Marisol: “The doctor called me at quarter to eight. The seizure has stopped, she’s sleeping it off, no rush. So I took a shower. I took a shower and dried my hair.”" },
    { id: "hx-wish", syn: "advance directive living will needed a tube would she want breathing machine life support proxy code status goals of care resuscitate proxy health care representative wishes wants tube ventilator", g: "Her life, and what she would want", q: "If she got worse, who speaks for her, and what would she want?", extra: true,
      a: "Marisol: “Me. She signed the paper after the stroke. She said everything, if she can come back to us. No machines forever. But she meant forever.”" },
    { id: "hx-worry", syn: "afraid scared fear worried concerns want", g: "Her life, and what she would want", q: "What worries you most?", extra: true,
      a: "Marisol: “That she wakes up and the words are gone again. After the stroke it took her a year to get them back.”" }
  ]
});

/* examination: what neurology finds at the bedside, 08:22 to 08:45 */
CASEPACK({ id: "status",
  examIntro: "This is the bedside at 08:22. Choose a maneuver to see the finding. She cannot help you, so most of it is watching, touching and comparing sides. A + marks an extra maneuver an expert would add.",
  exam: [
    { group: "From the foot of the bed", items: [
      { id: "ex-look", syn: "general appearance inspection observe look at her", m: "Stand at the foot of the bed for one minute", f: "A woman in a blue kitchen tunic on her back, head of the bed at 30 degrees, lids closed. She does not turn when the door opens or when the pump alarms. The left hand shifts on the sheet now and then. The right arm lies straight and still.", anim: { kind: "rig", opts: { scene: "body", person: "status", action: "bed", free: "L", weak: "R", asleep: true, twitch: { side: "R", hz: 3, on: 48, off: 40 } }, label: "Animation · from the foot of the bed", title: "From the foot of the bed" }, abn: true, ev: ["unresponsive_44min"], why: "One side moving and the other not is the first sign of a problem in one hemisphere. Sedation makes both sides quiet." },
      { id: "ex-breath", syn: "respirations breathing pattern airway respiratory rate snoring", m: "Breathing: rate, rhythm, effort", f: "20 a minute, regular and quiet. No snoring, no pauses, no pooling of saliva.", ev: ["breathing_regular"], why: "Enough sedation to stop someone answering usually slows the breathing or lets the tongue fall back. Hers does neither. A regular rhythm also argues against a brainstem lesion." },
      { id: "ex-capno", is: "nur-spo2", syn: "co2 capnography end tidal ventilation", m: "Carbon dioxide in the breath (capnography on the nasal cannula)", f: "End-tidal CO₂ 39 mm Hg, square waveform, no drops.", ev: ["etco2_normal"], extra: true, why: "She is ventilating normally. A high value would be a reason for not waking up, and would change the plan for the airway." },
      { id: "ex-vit", is: "nur-tele", syn: "vital signs blood pressure heart rate saturation", m: "Monitor: rhythm, pressure, saturation", f: "Sinus tachycardia 112, blood pressure 158/88, saturation 98% on 2 L.", abn: true, ev: ["tachycardia_bp"], why: "Fifty minutes after a convulsion both should be settling. A fast heart and a high pressure say that something is still driving her. They do not say what." },
      { id: "ex-temp", is: "nur-temp", syn: "temperature fever", m: "Core temperature", f: "37.4 °C, rectal. It was 37.7 °C on arrival.", ev: ["afebrile"], why: "Muscles make heat during a convulsion, so a small rise that is falling needs no infection to explain it. A rise from here on would." },
      { id: "ex-gluc", is: "poc-glucose", syn: "glucose sugar fingerstick", m: "Fingerstick glucose, repeated", f: "126 mg/dL at 08:24 (134 at 07:20).", ev: ["glucose_normal"], why: "Repeat it in anyone who is not waking: it takes a minute, and low glucose can cause both a seizure and a one-sided weakness." },
      { id: "ex-lines", syn: "iv access line infusion", m: "Lines, bags, and what is running", f: "One 20-gauge line in the left forearm, flushes well. An empty 500 mg levetiracetam bag and the last of a 500 mL bag of lactated Ringer’s. No bladder catheter; one straight catheter at 08:05 gave 350 mL.", why: "Read the empty bags yourself. This is where you learn the dose, and that one line is not enough if she needs a second drug." },
      { id: "ex-smell", syn: "breath odor alcohol ketones", m: "Smell the breath and the clothes", f: "Onions and dish soap. No alcohol, acetone, solvent or gas.", ev: ["no_exposure"], extra: true, why: "Quick and free. Alcohol, ketones and solvents each open a different list of causes." },
      { id: "ex-medid", syn: "bracelet wallet card phone", m: "Look for a bracelet, a wallet card, an alert on the phone", f: "Steel bracelet: “Epilepsy. Stroke. Call Marisol,” with a number. In the wallet, the card of a heart device.", ev: ["known_epilepsy"], extra: true, why: "The bracelet gives you a witness, and the card answers the scanner’s safety questions before anyone asks." }
    ] },

    { group: "Level of consciousness", items: [
      { id: "ex-voice", syn: "response to voice name arousal wake her alert", m: "Call her name, loudly, in English and in Spanish", f: "The lids stay closed, the head does not turn, the breathing does not change. Marisol tries when she arrives: the same.", abn: true, ev: ["unresponsive_44min"], why: "A familiar voice in the first language is the strongest gentle stimulus you have. People who are only drowsy usually give it something: a frown, a sigh, a lid that lifts." },
      { id: "ex-touch", syn: "shake touch shoulder stimulate", m: "Touch her shoulder, then shake it gently", f: "No response.", abn: true, why: "Go up in steps, voice, touch, pain, and write down the step at which she answers. The next examiner can then repeat it." },
      { id: "ex-pain", syn: "painful stimulus sternal rub trapezius noxious response", m: "Central pain: trapezius squeeze, then firm pressure on the brow", f: "The lids open for two or three seconds. The LEFT hand comes up past the midline and pushes the examiner’s hand away. No sound.", abn: true, ev: ["left_localizes"], why: "A hand that crosses the midline toward the pain is moving on purpose. The right hemisphere and the path down to the left arm work. What is missing is on the other side." },
      { id: "ex-gcs", syn: "glasgow coma score gcs", m: "Glasgow Coma Scale, each part said aloud", f: "Eyes 2, voice 1, movement 5 on the best side: 8.", table: "gcs", abn: true, ev: ["unresponsive_44min"], why: "Write the parts, not only the sum. E2 V1 M5 tells the next person what to check again." },
      { id: "ex-four", syn: "four score coma", m: "FOUR score: eyes, motor, brainstem, breathing, 0 to 4 each", f: "Eyes 1, motor 3, brainstem 4, breathing 4: 12 of 16.", table: "four", abn: true, extra: true, why: "It scores the two things the Glasgow scale leaves out, the brainstem and the breathing[@Wijdicks2005]. Both are at full marks here, so look for the trouble above the brainstem." },
      { id: "ex-cmd", syn: "follow commands squeeze hand obey", m: "Commands with the left hand: squeeze, let go, two fingers", f: "None followed, whether spoken in English, spoken in Spanish or shown by gesture.", abn: true, ev: ["unresponsive_44min"], why: "Someone who has lost language often still copies a gesture. Showing it separates “cannot understand” from “cannot respond.”" },
      { id: "ex-lock", syn: "locked in look up blink", m: "Hold the lids open: look up, look down, blink twice", f: "No movement on request.", ev: ["no_locked_in"], extra: true, why: "A person with a stroke in the pons can be fully awake and able to move only the eyes up and down. It takes ten seconds to ask, and nobody should miss it." },
      { id: "ex-threat", syn: "blink to threat visual", m: "Blink to threat, lids held open, from each side", f: "No blink from either side.", abn: true, why: "A blink from one side only would point to a field loss or neglect. No blink at all fits the depth of her unresponsiveness and localizes nothing." },
      { id: "ex-drop", syn: "arm drop hand drop functional pnes", m: "Lift the left hand above her face and let it go (your other hand ready)", f: "It drops straight onto the examiner’s hand, twice.", ev: ["no_functional_signs"], extra: true, why: "In a functional attack the arm tends to slide off to the side and miss the face. This is one clue among several and never proof." },
      { id: "ex-lidres", syn: "forced eye closure resist eye opening functional", m: "Open the lids with your thumb", f: "They lift without resistance and close again slowly.", ev: ["no_functional_signs"], extra: true, why: "Lids squeezed shut against the thumb would suggest a functional attack. A slow, even closing is hard to imitate." },
      { id: "ex-trend", syn: "trend scores over time nurse chart", m: "Put the nurse’s scores in a row", f: "6 at 07:35, 7 at 07:50, 8 at 08:05, and 8 now.", table: "trend", abn: true, ev: ["no_gain_since_0805"], extra: true, why: "People coming around after a convulsion gain something every few minutes. In one monitored series they answered again after 7 to 16 minutes, latest when the seizure came from the left temporal lobe[@Dabir2022]. She has gained nothing since five past eight." }
    ] },

    { group: "Face, hands and pulse, at rest", items: [
      { id: "ex-face", syn: "facial twitching face eyelid mouth subtle seizure movements jerks observe", m: "Good light, hands off: watch her face for a full minute", f: "The RIGHT eyelid and the RIGHT corner of the mouth twitch together, finely and evenly, for 40 to 60 seconds. Then the face is still for about 40 seconds, and it starts again.", anim: { kind: "rig", opts: { scene: "face", person: "status", closed: true, twitch: { side: "R", hz: 3, on: 48, off: 40 }, tests: ["rest"], caps: { rest: "Good light, hands off. Watch her face for twenty seconds." } }, label: "Animation · her face", title: "Her face" }, abn: true, ev: ["facial_twitch_rhythmic"], why: "Movements of waking are irregular and have a purpose: a swallow, a yawn, a hand to the nose. An even beat on one side has no purpose and needs an explanation." },
      { id: "ex-rate", syn: "frequency rhythm hertz count rate of twitching", m: "If anything moves: count it against a watch", f: "30 twitches in 10 seconds, evenly spaced: 3 per second.", abn: true, ev: ["facial_twitch_rhythmic"], why: "Shivering and tremor are faster, and fasciculations are irregular. Jerks that repeat evenly two or three times a second in the same muscles are called clonic, and in the face they usually come from the cortex." },
      { id: "ex-hold", syn: "suppress suppressible restrain touch twitch", m: "Rest a finger on each cheek, then hold each corner of the mouth", f: "The beat goes on under the finger. Touch neither starts it nor stops it.", abn: true, ev: ["twitch_not_suppressible"], why: "A tremor or a shiver usually quiets when the part is held. Jerks that touch sets off would point to an irritable cortex after a lack of oxygen, or to a brainstem reflex." },
      { id: "ex-lidlift", syn: "eyelid flutter lid", m: "Hold each upper lid between two fingers for a minute", f: "The left lid is quiet. The RIGHT one tugs against the finger, beat by beat, and the eye behind it jumps to the right at the same time.", abn: true, ev: ["facial_twitch_rhythmic", "gaze_jerks_right"], why: "Lid, mouth and eyes moving together share one source. A twitch of the eyelid alone, the kind everyone gets when tired, leaves the eye and the mouth out." },
      { id: "ex-thumb", syn: "hand finger thumb toes twitch myoclonus", m: "Thumbs, fingers and toes, watched for two minutes", f: "The RIGHT thumb flicks with the face, barely visible. The left hand and both feet stay still.", abn: true, ev: ["thumb_follows_face"], extra: true, why: "In the motor strip the face and the thumb are neighbors. Two neighbors moving in step point to one small place in the left hemisphere." },
      { id: "ex-hr", syn: "heart rate monitor pulse changes telemetry", m: "The pulse on the monitor, watched for two minutes", f: "The heart rate climbs from 108 to 118 whenever the face twitches, and settles after it. The pupils widen a little at the same time.", abn: true, ev: ["hr_rises_with_bursts"], extra: true, why: "The change is small, but it repeats with the face every time. The monitor is a second witness." },
      { id: "ex-jaw", syn: "jaw tongue palate chewing automatisms", m: "Jaw, tongue, palate and throat (penlight, nothing between the teeth)", f: "Jaw loose, no chewing. Tongue and palate still.", ev: ["no_brainstem_signs"], why: "Rhythmic movement of the palate would point to the brainstem. A blade between the teeth breaks teeth and shows you nothing." }
    ] },

    { group: "Eyes", items: [
      { id: "ex-lids", syn: "eyelids ptosis open eyes closed", m: "Lids at rest", f: "Both closed and level. No swelling or bruising, no contact lenses. The right one trembles during the bursts.", anim: { kind: "rig", opts: { scene: "face", person: "status", closed: true, twitch: { side: "R", hz: 3, on: 48, off: 40 }, tests: ["rest"], caps: { rest: "Good light, hands off. Watch her face for twenty seconds." } }, label: "Animation · her face", title: "Her face" }, abn: true, ev: ["facial_twitch_rhythmic"], why: "Closed lids hide the most useful part of this examination. Lift them every time." },
      { id: "ex-gaze", syn: "gaze deviation eye position forced deviation lift eyelids", m: "Lift both lids: where are the eyes?", f: "Both are turned to her RIGHT, about 15 degrees, and level with each other. They drift back toward the middle and are pulled right again.", abn: true, ev: ["gaze_right"], why: "Eyes turn toward a hemisphere that has failed and away from one that is overactive. A failed left hemisphere would turn them LEFT. Hers point right: either the left hemisphere is driving them, or the lesion sits in the left pons.",
        anim: { kind: "eyes", opts: { lesion: { name: "Eyes at rest, lids held open", short: "Eyes at rest", desc: "Both eyes are turned to her right. They drift back toward the middle and jump to the right again.", R: { rest: -15 }, L: { rest: -15 }, vest: { dir: -1, amp: 3.4, tor: 0 } }, gaze: "still", speed: 1, target: false }, label: "Animation · her eyes, lids held open", title: "Her eyes at rest, lids held open" } },
      { id: "ex-jerks", syn: "nystagmus eye movements jerks", m: "Keep the lids open for a full minute", f: "Small quick jerks to the RIGHT, two or three a second, that come and go with the twitching of the face.", abn: true, ev: ["gaze_jerks_right"], why: "Jerks from the inner ear or the cerebellum would not start and stop with the mouth. These do." },
      { id: "ex-doll", syn: "dolls eyes oculocephalic vor head turn", m: "Turn the head to the right, then to the left (after checking the neck)", f: "Head to the right: both eyes swing to her left, past the midline, and drift back. Head to the left: full movement to the right.", ev: ["vor_intact"], why: "The left pons moves the eyes to the left. If it were damaged, they would stop at the midline. They do not, so the pull to the right comes from above." },
      { id: "ex-pupils", syn: "pupil size reaction light", m: "Pupils: size, shape, light", f: "4 mm, shrinking to 3 mm in bright light, round, equal and brisk.", ev: ["pupils_reactive"], why: "Pinpoint pupils would suggest an opioid or the pons. Large ones that do not react would suggest anticholinergic poisoning, herniation or a long lack of oxygen." },
      { id: "ex-hippus", syn: "hippus pupils oscillate", m: "Keep the light steady on one pupil for 15 seconds", f: "Both pupils slowly widen and narrow, over and over, out of step with the breathing.", abn: true, ev: ["hippus"], extra: true, why: "Some wobble is normal. Large, regular swings have been described during seizures, but the sign is weak. Write it down and do not lean on it." },
      { id: "ex-corneal", syn: "corneal reflex", m: "Corneal reflexes (a drop of saline)", f: "Present on both sides. The right lid closes a little later.", ev: ["no_brainstem_signs"], why: "The loop runs through the pons. Its presence on both sides means the pons is alive and the sedation is not deep." },
      { id: "ex-fundi", syn: "fundus fundoscopy papilledema optic disc", m: "Fundi", f: "Flat discs with sharp edges, pulsating veins on the left. No hemorrhages.", ev: ["no_papilledema"], why: "Swollen discs would push raised pressure and venous thrombosis up the list, hemorrhages a ruptured aneurysm." },
      { id: "ex-bob", syn: "ocular bobbing roving skew", m: "Look for roving, dipping, bobbing, or one eye higher than the other", f: "None.", ev: ["no_brainstem_signs"], extra: true, why: "Eyes that bob or sit at different heights belong to the brainstem or cerebellum, and would send her to a CT angiogram first." }
    ] },

    { group: "Face, mouth and airway", items: [
      { id: "ex-grim", syn: "grimace facial weakness asymmetry droop cranial nerve seven", m: "Grimace to pressure on the brow", f: "The left side of the face screws up. The right cheek and corner of the mouth move less.", abn: true, ev: ["right_face_weak"], why: "A one-sided grimace is the way to find facial weakness in someone who cannot smile for you. The side matches the arm." },
      { id: "ex-tongue", syn: "tongue bite mouth lateral", m: "Mouth and tongue", f: "A fresh 1 cm bite on the RIGHT edge of the tongue, oozing. Teeth intact, no dentures, nothing loose.", abn: true, ev: ["tongue_bite_lateral"], why: "A bite on the side goes with a convulsion. It tells you that one happened. It does not tell you that it is over." },
      { id: "ex-cough", syn: "gag cough airway reflexes suction swallow", m: "Cough and gag (soft suction catheter)", f: "Strong cough, brisk gag, swallows afterwards.", ev: ["airway_protected"], why: "With a saturation of 98% on 2 L and a normal carbon dioxide, this is an airway you can watch while you treat. Check it again after every sedating dose." },
      { id: "ex-sounds", syn: "speech verbal moan talk", m: "Any word, moan or sound?", f: "None, even to pain.", abn: true, why: "Silence can be coma, loss of language or a blocked airway. The good breathing rules out the last." }
    ] },

    { group: "Strength, tone and movement", items: [
      { id: "mo-pain", syn: "motor withdrawal arms legs hemiparesis strength weakness power", m: "Response to pain, limb by limb (nail-bed pressure)", f: "The left arm localizes and the left leg withdraws. The right arm stretches out slowly without aim, and the right leg barely lifts.", table: "motor", abn: true, ev: ["right_arm_weak", "left_localizes"], why: "Ask what the right side was like yesterday before you call it old. Weakness follows about 1 convulsion in 16, and 1 in 5 when there is an old brain lesion[@Sato2017]. The seizure itself, its aftermath and a new stroke can all do this." },
      { id: "mo-tone", syn: "tone spasticity rigidity stiffness", m: "Tone: move each elbow and knee slowly, then fast", f: "The right elbow and knee resist, more when moved fast, and the right arm stiffens during the bursts. The left side is normal.", abn: true, ev: ["right_tone_up"], why: "In the first hours after a stroke the weak arm is usually limp. An arm that is weak and stiff, and stiffer in time with the face, fits a stroke badly." },
      { id: "mo-spont", syn: "spontaneous movement", m: "Two minutes without touching her", f: "The left arm and leg shift and resettle. On the right only the thumb moves.", abn: true, ev: ["right_arm_weak"], why: "What a limb does when nobody asks is worth more than what it does to pain." },
      { id: "mo-jerks", syn: "myoclonus jerks startle clap", m: "Jerks elsewhere: trunk, left side, after a loud clap", f: "None. The clap changes nothing.", ev: ["no_multifocal_jerks"], why: "Jerks that hop from place to place suggest kidney or liver failure, a drug, or a lack of oxygen. Hers stay in one place." },
      { id: "mo-rigid", syn: "catatonia waxy flexibility nms serotonin rigidity", m: "Stiffness of the whole body, sweating, a posture that stays where you put it", f: "No stiffness on the left or in the neck, skin dry. A raised arm does not stay up.", ev: ["no_rigidity"], extra: true, why: "Stiffness everywhere with sweating suggests serotonin toxicity or neuroleptic malignant syndrome. A posture that holds suggests catatonia." },
      { id: "mo-post", syn: "posturing decorticate decerebrate", m: "Posturing", f: "No flexor or extensor posture on the left. The slow stretching of the right arm is the only abnormal posture.", why: "Posturing on both sides would mean pressure on the brainstem and a different emergency." },
      { id: "mo-coord", syn: "coordination ataxia cerebellar", m: "Coordination", f: "Cannot be tested. The left hand finds the examiner’s hand at the first try.", why: "An aimed movement is the only coordination test an unresponsive person can give you." }
    ] },

    { group: "Reflexes", items: [
      { id: "rf-dtr", syn: "reflexes deep tendon hyperreflexia knee ankle", m: "Tendon reflexes", f: "Brisker on the right in arm and leg.", table: "reflex", abn: true, ev: ["umn_right"], why: "The clinic letter from seven months ago already says “a little brisker on the right,” so this belongs to the old stroke and proves nothing about today." },
      { id: "rf-plantar", syn: "babinski plantar toe", m: "Plantar responses", f: "RIGHT up, left down.", anim: { kind: "rig", opts: { scene: "body", person: "status", action: "plantar", plantar: { R: "up", L: "down" } }, label: "Animation · both soles", title: "Both soles" }, abn: true, ev: ["right_plantar_up"], why: "The same letter has both going down, so this one is new. It can follow a seizure, a stroke or a bleed. It gives you the side and leaves the cause open." },
      { id: "rf-hoff", syn: "hoffmann", m: "Hoffmann sign", f: "Present on the right, absent on the left.", abn: true, ev: ["umn_right"], why: "It adds nothing to the brisk reflexes. Count the two as one finding." },
      { id: "rf-clonus", syn: "clonus ankle serotonin", m: "Ankle clonus, then watch the ankles and the eyes for clonus on their own", f: "Three beats at the right ankle when stretched, none at the left. Nothing spontaneous.", ev: ["no_rigidity"], extra: true, why: "Clonus that starts by itself, in both ankles or in the eyes, is the mark of serotonin toxicity." },
      { id: "rf-jaw", syn: "jaw jerk snout frontal release", m: "Jaw jerk, snout, palmomental", f: "Jaw jerk normal, the other two absent.", why: "A brisk jaw jerk would put the lesion above the pons on both sides." }
    ] },

    { group: "Sensation", items: [
      { id: "se-side", syn: "sensory sensation pinprick side", m: "Pinch each limb and watch the whole body for a reaction", f: "Pinch on the left: a prompt pull away. Pinch on the right: the left hand comes across about two seconds later.", abn: true, ev: ["left_localizes"], why: "The signal from the right side arrives, later than from the left. Never test pain only on the weak side: you would miss the hand that can answer." },
      { id: "se-trunk", syn: "sensory level trunk", m: "Pinch above and below the collarbones, and on the belly", f: "The same grimace at every level.", why: "A convulsion can break a vertebra. Pain felt above a level and not below it would send her for a scan of the spine." }
    ] },

    { group: "Neck, skin and signs of infection", items: [
      { id: "ne-neck", syn: "meningismus neck stiffness kernig brudzinski", m: "Neck flexion, Kernig, Brudzinski", f: "Supple. Knees straighten fully, hips stay down.", ev: ["neck_supple"], why: "A stiff neck would mean a lumbar puncture today. In someone deeply unresponsive it can be lost, so read it together with the temperature." },
      { id: "ne-skin", syn: "rash skin purpura petechiae", m: "Skin, front and back, gown off", f: "No petechiae, purpura, blisters or cellulitis.", ev: ["no_infection_signs"], why: "Purpura with a seizure is meningococcus until proved otherwise, and antibiotics go in before any test." },
      { id: "ne-ears", syn: "ears sinuses teeth lymph nodes", m: "Ears, mastoids, sinuses, teeth, lymph nodes", f: "Drums clear, no tenderness, no dental abscess, no enlarged nodes.", ev: ["no_infection_signs"], extra: true, why: "Infections of the ear, sinus and teeth are the short road to a brain abscess." }
    ] },

    { group: "Injuries from the convulsion", items: [
      { id: "in-scalp", syn: "head trauma scalp skull hematoma", m: "Scalp and skull, by hand", f: "No swelling, cut or step. No bruising behind the ears or around the eyes.", ev: ["no_head_injury"], why: "It fits Denise’s story. A boggy swelling would make a bleed under the skull more likely, even with a normal first scan." },
      { id: "in-neck", syn: "cervical spine c-spine collar", m: "Cervical spine: line, step, guarding", f: "In line, no step. She cannot report tenderness, so ask again when she is awake.", why: "Do this before you turn the head to test the eyes. The fall was broken and the head was not hit, so the risk is low." },
      { id: "in-shoulder", syn: "shoulder dislocation", m: "Turn both shoulders outward", f: "Both rotate fully, contours equal.", extra: true, why: "A convulsion can dislocate a shoulder backward, and the arm that does not move is then blamed on the brain. A shoulder that turns outward freely is in place." },
      { id: "in-back", syn: "spine back ribs hips fracture", m: "Run a hand down the spine, press the ribs, rock the hips", f: "No step, no crackle, hips move freely.", extra: true, why: "Compression fractures after a convulsion are easy to miss until the patient can say it hurts." },
      { id: "in-limbs", syn: "limbs injury scrape elbow ankle", m: "Arms and legs", f: "A 3 cm scrape on the left elbow. An old surgical scar on the outer side of the left ankle.", why: "The scar is the first chapter of her history: the ankle, the clot, the stroke." },
      { id: "in-comp", syn: "compartment syndrome muscle swelling", m: "Squeeze the forearms, thighs and calves", f: "Soft and equal.", extra: true, why: "Tight, wooden muscle after 36 minutes of convulsing would mean a compartment syndrome." },
      { id: "in-urine", syn: "urine incontinence color dark", m: "Clothing, and the color of the urine", f: "Wet with urine. The catheter sample was clear and yellow.", ev: ["incontinence"], why: "Losing urine happens in faints as well and separates nothing. The color matters: cola-colored urine means muscle breakdown. Clear urine now does not exclude it, because the muscle enzyme peaks later." }
    ] },

    { group: "The rest of the body, looking for a cause", items: [
      { id: "ge-heart", syn: "heart murmur carotid bruit pulses", m: "Heart, neck arteries, pulses", f: "Regular and fast. No murmur, no rub, no carotid bruit. Pulses equal in both arms.", ev: ["no_embolic_signs"], why: "A new murmur with fever and a seizure would be endocarditis with an embolus to the brain." },
      { id: "ge-nails", syn: "endocarditis splinter nails", m: "Nails, palms, soles, conjunctivae", f: "No splinters, spots or petechiae.", ev: ["no_embolic_signs"], extra: true, why: "Thirty seconds of looking for the same diagnosis from the outside." },
      { id: "ge-lungs", syn: "lungs chest auscultation aspiration", m: "Lungs", f: "Clear to both bases.", ev: ["lungs_clear"], why: "After a long convulsion and sedatives, aspiration shows late. Listen again in six hours." },
      { id: "ge-abd", syn: "abdomen liver spleen", m: "Abdomen and signs of liver disease", f: "Soft. No liver edge, spleen or fluid. No spider veins, no yellow sclerae. The uterus is not felt.", ev: ["no_liver_signs"], why: "Liver failure would explain a raised ammonia, and a pregnancy would change every drug choice today." },
      { id: "ge-legs", syn: "calves leg swelling dvt", m: "Calves", f: "36 cm on both sides, no swelling, no cord.", ev: ["no_clot_risk"], why: "Her stroke began with a clot in the calf. It is worth a look every time she is lying in a bed." },
      { id: "ge-skin", syn: "needle marks patch opioid", m: "Arms, skin folds and nostrils: patches, needle marks, powder", f: "None.", ev: ["no_drug_signs"], extra: true, why: "A forgotten fentanyl patch is found only by someone who undresses the patient." }
    ] },

    { group: "Not testable yet: write it down and come back", items: [
      { id: "nt-lang", syn: "language aphasia naming repeat comprehension name objects", m: "Language: naming, repeating, understanding", f: "Not testable. No speech, and no response to speech.", why: "Write “not testable.” An empty line will be read as normal, and language is the first thing her daughter will ask about." },
      { id: "nt-field", syn: "visual fields neglect", m: "Visual fields and neglect", f: "Not testable.", why: "Her clinic recorded full fields. Check them again when she can follow a finger." },
      { id: "nt-gait", syn: "gait walk stand", m: "Sitting, standing, walking", f: "Not attempted.", why: "First attempt with two people and a belt, once she follows commands." },
      { id: "nt-again", syn: "repeat examination reexamine second look again", m: "The same five checks again at 08:45: voice, eyes, face, left hand, right arm", f: "Nothing has changed. Glasgow 8, eyes to the right, the face twitching on and off.", abn: true, ev: ["no_gain_since_0805"], extra: true, why: "An hour and a quarter after the arms went still. A second look by the same person is the cheapest test in the hospital, and it settles whether she is on the way up." }
    ] }
  ]
});

/* the decision, and the diagnosis (last phase) */
CASEPACK({ id: "status",
  dispo: {
    step: "Decide where she goes",
    phase: 1,
    q: "It is 08:28. The floor bed is ready, and 31 people are in the waiting room. She breathes 20 times a minute and saturates at 98% on 2 liters. Her Glasgow score has stood at 8 since five past eight. You have seen what there is to see at the bedside. Where does she go, and what happens first?",
    options: [
      { id: "floor", label: "Floor bed, EEG in the morning", detail: "Seizure precautions, neuro checks every 4 hours, levetiracetam 500 mg twice a day. ED 2 is free by nine.", inpatient: true,
        then: "She leaves at 08:55. At 12:15 the floor nurse writes “sleeping”. At 15:40 the right arm jerks again, then all of her. The first EEG slot is 07:30 the next morning, unless somebody calls for it before." },
      { id: "wait", label: "Stay in ED 2, look again in two hours", detail: "The midazolam and the lorazepam get time to wear off. The room stays blocked. If she is not awake by 10:30, you are called back.",
        then: "At 10:30 she is still at 8, and nobody has written down anything new. The EEG starts at 11:00 instead of 08:50, more than four hours after the first sign in the kitchen, and the drugs work less well the longer one waits." },
      { id: "mri", label: "MRI first, then decide", detail: "Looks for a new stroke behind the weak right arm. About an hour, flat on her back, away from the resuscitation bay.", inpatient: true,
        then: "From 08:50 to 09:45 she lies in the scanner, and nobody can see her face. The radiologist describes the old infarct and a faint bright band in the cortex around it, and ends with: “EEG advised.”" },
      { id: "eeg", label: "EEG in ED 2 now, Neuro ICU bed", detail: "Takes a technologist from the scheduled patients and an ICU bed from somebody else, on a suspicion. ED 2 stays blocked until the first minutes are read.", inpatient: true },
      { id: "tube", label: "Breathing tube and propofol, then the ICU", detail: "Protects the airway, and stops a seizure if there is one. The EEG follows upstairs.", inpatient: true,
        then: "The tube is in at 08:50, and the pressure falls to 88/50. The muscle relaxant keeps her still for fifty minutes. The propofol runs, and nobody knows what it has to stop. The EEG starts at 11:20." }
    ],
    actual: "eeg",
    reveal: `<p><b>What was done, whatever you chose:</b> at 08:28, two minutes after they had seen her face, the team gave the floor bed back, called the EEG technologist and asked for a Neuro ICU bed. The recording ran at 08:50, in ED 2, 79 minutes after the arms went still. She went upstairs at 10:25 with the electrodes on.</p>
<ul>
<li><b>Why the floor bed looked right:</b> good vital signs, a known epilepsy, a CT without news, and two sedatives to explain the sleep. The two sedatives were small for 74 kg, and nobody had seen her wake up as she usually does.</li>
<li><b>Waiting two hours</b> is a fair plan for someone who is improving. She had stopped improving at 08:05. In a large trial only 58% of patients had an EEG within 24 hours, after a median of 5 hours[@Zehtabchi2022].</li>
<li><b>MRI first</b> answers a good question at the wrong time. It was done on Day 2.</li>
<li><b>The tube</b> would have been right for a failing airway or a returning convulsion. She coughed, breathed 20 times a minute and had a normal carbon dioxide. An anesthetic also takes away the examination, and no trial shows that it helps at this stage[@Vossler2020].</li>
<li><b>And the drugs?</b> Lorazepam 4 mg and a full load of levetiracetam at this minute, before the EEG, would have been a good decision too. The team waited for the first page because the technologist was in the house. Without one: a rapid-response headband, a transfer call at once, and full doses while you wait. Experts differ on how far to go without a tracing.</li>
</ul>`
  },

  dx: {
    title: "Focal nonconvulsive status epilepticus after a convulsion, from the scar of an old left middle cerebral artery stroke, set off by four days without levetiracetam and a week of short nights",
    bullets: [
      "<b>One seizure, two clocks.</b> It began at 06:55 and ended at 09:52: 2 hours and 57 minutes. The body showed the first 36 minutes. Nobody recorded the next 79. The EEG caught the last 62, and what the face, the eyes and the Glasgow score did in between says that it had not stopped.",
      "<b>The name.</b> Status epilepticus is a seizure that no longer stops by itself: 5 minutes for a convulsion, 10 minutes for a focal seizure with impaired consciousness[@Trinka2015]. Without prominent jerking it is called nonconvulsive. With coma and only small twitches left after a convulsion, older texts call it subtle status.",
      "<b>The proof.</b> Rhythmic 3 per second discharges from the left temporoparietal region that evolved, spread, and beat in time with the right side of the face. They filled 37% of the first hour. The current EEG definition asks for 10 minutes on end or 20% of an hour[@Hirsch2021].",
      "<b>The bedside signs that fit.</b> A Glasgow score that stopped rising, eyes turned away from the scar, an even twitch of the right eyelid and mouth. Each is weak alone. Together they were enough to ask for an EEG within minutes.",
      "<b>It was refractory.</b> It outlasted a benzodiazepine and a full dose of a second drug, and stopped 13 minutes after the end of a third. She never needed a tube or an anesthetic.",
      "<b>Why today.</b> An old cortical scar, eight missed doses while a prior authorization sat in a queue, and four hours of sleep a night. The levetiracetam level drawn before any treatment was below 2 mg/L.",
      "<b>What it was not.</b> No bleeding, no new stroke, no infection, no metabolic cause, no toxin. The arm was weak for 14 hours after the last seizure (Todd paralysis), and the cortical change on the Day 2 MRI was gone at week 6."
    ],
    source: "Fictional teaching case; Ruth Ann Delgado is not a real person. The numbers of her course were written for this case. Sources of the scans are in the source key."
  }
});
