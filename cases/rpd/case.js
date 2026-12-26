/* The chart of case rpd. Fictional patient; every number, time and side comes from dossiers/rpd.facts.md. Parts: 1 frame, 2 history, 3 examination, 4 decision and diagnosis. */
CASEPACK({ id: "rpd", rev: 5,

spoilers: ["Creutzfeldt", "Jakob", "CJD", "sCJD", "prion", "prions", "PrP", "PRNP", "Heidenhain", "spongiform", "RT-QuIC", "14-3-3", "mad cow", "chronic wasting"],

row: {
  bed: "5S 14", title: "He got lost in his own kitchen",
  cc: "66M with Alzheimer’s, wife can’t manage at home, started donepezil three weeks ago, getting worse and jumpy. Outside MRI: mild atrophy. Can you advise on memantine? Case management is working on memory care placement.",
  from: "Hospital Medicine", urgency: "Routine", paged: "11:15", setting: "Floor", minutes: 50,
  topic: "Rapidly progressive dementia: sporadic Creutzfeldt-Jakob disease, visual variant",
  lesson: "Alzheimer disease does not do this in eight weeks. When a mind fails in weeks, rule out everything treatable in the first two days, then look at the diffusion images yourself.",
  objectives: [
    "Use the speed of decline to separate rapidly progressive dementia from common dementia",
    "Run a fast, ordered search for treatable causes",
    "Recognize the diffusion pattern and the spinal fluid test that make the diagnosis, and care for a family when nothing cures"
  ],
  level: "Core"
},

patient: {
  name: "George Whitfield", initials: "G. W.", age: "66 y", sex: "M", pronoun: "he", race: "White", hand: "right", weight: "79 kg", kg: 79, height: "181 cm", bmi: "24.1",
  allergies: "None known", code: "Full", pcp: "Dr. Anita Cole, internal medicine", job: "Architect", mrn: "TC-0012", dob: "",
  portrait: "img/portrait.svg", portraitCredit: "Illustration made for this case; not a photo of a real person.", cc: "Confusion, falls, jumpiness",
  look: { tone: 0.88, iris: "blue", hair: "grey", age: 66 }
},

phases: [
  { label: "Alzheimer’s, placement", sub: "The page, the history, the examination", location: "5 South · Bed 14", encounter: "Inpatient admission", attending: "Hospital Medicine", when: "Day 0 · 11:15" },
  { label: "Forty-eight hours", sub: "The search for what can be treated, and the old scan", location: "5 South · Bed 14", encounter: "Inpatient admission", attending: "Hospital Medicine", when: "Day 0 · 13:20",
    open: { tab: "dispo" } },
  { label: "The images and the fluid", sub: "Day 1 to Day 8", location: "5 South · Bed 14", encounter: "Inpatient admission", attending: "Hospital Medicine, with neurology", when: "Day 1 · 09:00",
    open: { tab: "imaging" } },
  { label: "The family", sub: "The answer, and what to do with it", location: "5 South · Bed 14, then home", encounter: "Inpatient admission, then home hospice", attending: "Hospital Medicine, neurology, palliative care", when: "Day 9 · 14:20",
    open: { tab: "results" } }
],

tabs: { mar: 2, timeline: 2, dispo: 2 },

consult: {
  time: "Day 0 · 11:15", from: "Hospital Medicine attending, 5 South", urgency: "Routine (to be seen within 24 hours)",
  reason: "66M with Alzheimer’s, wife can’t manage at home, started donepezil three weeks ago, getting worse and jumpy. Outside MRI: mild atrophy. Can you advise on memantine? Case management is working on memory care placement.",
  question: "Can you advise on memantine?"
},

handoff: {
  time: "Day 0 · 11:20", from: "Dr. Lena Marsh, Hospital Medicine, by phone",
  note: "“He came in last night after a fall. The memory clinic made the diagnosis three weeks ago: MoCA 21, a positive blood test for Alzheimer’s, and an MRI with mild atrophy. No bleed on the CT here, labs and urine are fine. His wife is worn out and asked about a memory care unit herself. We have a bed offer that runs out at four. He is a sweet man, and very jumpy. I was going to add memantine and maybe something for his nerves. I have nineteen patients today, so even a yes or no on the memantine would help.”"
},

vitals: [
  { t: "Day −1 12:58 (EMS)", T: "", HR: "62", BP: "148/86", RR: "16", SpO2: "97% RA", pain: "2/10 hip", more: [["GCS", "14 (E4 V4 M6)"], ["Glucose", "108 mg/dL"]] },
  { t: "Day −1 13:38 (triage)", T: "36.8 °C", HR: "60", BP: "142/84", RR: "16", SpO2: "98% RA", pain: "2/10 hip", more: [["GCS", "14 (E4 V4 M6)"], ["Weight", "79.0 kg"]] },
  { t: "Day −1 20:50 (5 South)", T: "36.6 °C", HR: "58", BP: "138/82", RR: "14", SpO2: "97% RA", pain: "1/10" },
  { t: "Day 0 05:40", T: "36.5 °C", HR: "56", BP: "130/76", RR: "14", SpO2: "96% RA", pain: "0/10" },
  { t: "Day 0 12:05 (neurology)", T: "36.7 °C", HR: "64", BP: "134/80", RR: "14", SpO2: "97% RA", pain: "0/10", more: [["GCS", "14 (E4 V4 M6)"]], after: ["ge-vitals", "p-dispo"] },
  { t: "Day 1 06:30", T: "36.6 °C", HR: "62", BP: "128/78", RR: "14", SpO2: "97% RA", pain: "0/10", phase: 3 },
  { t: "Day 1 12:20 (after LP)", T: "36.7 °C", HR: "66", BP: "132/80", RR: "14", SpO2: "98% RA", pain: "1/10 back", phase: 3, after: "p-fluid" },
  { t: "Day 2 17:00", T: "36.7 °C", HR: "66", BP: "130/78", RR: "14", SpO2: "97% RA", pain: "0/10", phase: 3, after: "p-q4" },
  { t: "Day 3 08:00", T: "36.8 °C", HR: "70", BP: "130/78", RR: "15", SpO2: "97% RA", pain: "0/10", phase: 3, after: "p-q5", more: [["Weight", "78.4 kg"]] },
  { t: "Day 6 08:00", T: "36.7 °C", HR: "74", BP: "126/76", RR: "16", SpO2: "96% RA", pain: "0/10", phase: 3, after: "p-q5", more: [["Weight", "77.9 kg"]] },
  { t: "Day 8 08:00", T: "37.0 °C", HR: "82", BP: "138/84", RR: "18", SpO2: "96% RA", pain: "0/10", phase: 3, after: "p-twice", more: [["GCS", "13 (E4 V3 M6)"]] },
  { t: "Day 9 16:00", T: "36.9 °C", HR: "84", BP: "136/82", RR: "18", SpO2: "95% RA", pain: "0/10", phase: 4, after: "p-said", more: [["Weight", "77.0 kg"]] },
  { t: "Day 11 13:00", T: "37.1 °C", HR: "86", BP: "128/76", RR: "18", SpO2: "95% RA", pain: "0/10", phase: 4, after: "p-decide" },
  { t: "Day 13 09:00 (discharge)", T: "37.0 °C", HR: "88", BP: "124/74", RR: "18", SpO2: "95% RA", pain: "0/10", phase: 4, after: "p-home", more: [["GCS", "12 (E4 V3 M5)"], ["Weight", "76.4 kg"]] }
],

dxCodes: [
  { n: "Alzheimer disease (outside diagnosis, three weeks ago)", code: "G30.9", until: "p-q4" },
  { n: "Fall at home", code: "W19.XXXA" },
  { n: "Hypertension", code: "I10" },
  { n: "Visual hallucinations", code: "R44.1", after: "hx-people" },
  { n: "Myoclonus", code: "G25.3", after: "mv-clap", phase: 2 },
  { n: "Visual agnosia with simultanagnosia", code: "R48.3", after: "vi-picture", phase: 2 },
  { n: "Ataxia", code: "R27.0", after: "ga-walk" },
  { n: "Dementia, cause not established", code: "F03.90", phase: 2, after: "p-board", until: 4 },
  { n: "Vitamin B12 at the lower limit, methylmalonic acid raised", code: "E53.8", phase: 3, after: ["mma", "p-q4"] },
  { n: "Dysphagia", code: "R13.10", phase: 3, after: "p-twice" },
  { n: "Sporadic Creutzfeldt-Jakob disease", code: "A81.09", phase: 4 },
  { n: "Palliative care", code: "Z51.5", phase: 4, after: "p-care" },
  { n: "Do not resuscitate", code: "Z66", phase: 4, after: "p-decide" }
],

flowsheets: [
  { id: "fs-night", title: "Nursing neuro checks, first night", phase: 1,
    cols: ["Time", "Knows", "Jerks at rest", "Jumps to noise", "Walks with", "Comment"],
    rows: [
      ["Day −1 20:50", "place, city", "left hand, some", "not tested", "two people", "Arrives with his wife.<br>Fall band and bed alarm on."],
      ["Day −1 22:05", "place, city", "left hand", "not tested", "not up", "Tablets put into his hand one by one.<br>He did not see the cup."],
      ["Day −1 23:40", "city", "left hand", "not tested", "one person", "Bed alarm twice. Looking for the<br>bathroom, went to the window."],
      ["Day 0 00:30", "asleep", "none", "", "", "Quiet."],
      ["Day 0 03:10", "city", "both shoulders", "whole body", "one person", "Let the bed rail down: his whole<br>body jumped, arms and trunk.<br>Did it again gently, same thing.<br>Took the water pitcher for the<br>light switch. M. Webb, RN"],
      ["Day 0 05:40", "place, city", "left hand", "yes", "one person", "Slept three hours. Feels his way<br>along the wall. Continent.<br>Said thank you."],
      ["Day 0 08:00", "place, city", "left hand", "yes, food cart", "one person", "Ate 60% once the spoon was in his hand.<br>Could not find the toast."]
    ],
    note: "Checks every four hours, entries shortened. The comment of 03:10 was not mentioned at the morning rounds." },
  { id: "fs-cog", title: "Cognitive score, four weeks ago and today", phase: 2,
    chart: { kind: "line", x: [-4, 0], yMin: 0, yMax: 30, ylab: "MoCA points", xlab: "Weeks (0 = the day of the page)",
      series: [
        { name: "Average Alzheimer decline", y: [21, 20.8], color: "grey", dash: true },
        { name: "George, all 30 points", y: [21, 7], color: "crimson" },
        { name: "The 22 that need no vision", y: [19, 6], color: "navy" }
      ] },
    cols: ["Item", "Most", "Memory clinic, Day −28", "5 South, Day 0"],
    rows: [["Trail, cube, clock", "5", "0", "0"], ["Naming animals", "3", "2", "1"], ["Attention", "6", "5", "2"], ["Language", "3", "3", "1"], ["Abstraction", "2", "2", "1"], ["Five words after five minutes", "5", "3", "0"], ["Orientation", "6", "6", "2"],
      ["<b>Total</b>", "<b>30</b>", "<b>21</b>", "<b>7</b>"], ["<b>Without the two visual rows</b>", "<b>22</b>", "<b>19</b>", "<b>6</b>"]],
    note: "People with Alzheimer disease lose 2.4 MoCA points a year on average (SD 1.9)[@MiyakawaLiu2022]. George lost 14 in 28 days. On Day −28, six of the nine lost points were visual." },
  { id: "fs-checks", title: "Nursing neuro checks, every morning", phase: 3, after: "p-fluid", rowAfter: { 1: "p-q4", 2: "p-q5", 6: "p-twice" },
    cols: ["Day", "Speech", "Knows", "Sees people", "Walks with", "Slept", "Comment"],
    rows: [
      ["Day 1", "sentences", "place, city", "two", "one person", "4 h", "Lay still for the MRI because his wife<br>kept talking to him."],
      ["Day 2", "sentences", "place, city", "two", "one person", "5 h", "Fewer jumps at breakfast. Asked whether<br>the roofers have started."],
      ["Day 3", "sentences", "city", "once", "one person", "5 h", "Bed rail lowered by hand. Sign on the door:<br>please close quietly."],
      ["Day 4", "short sentences", "city", "yes", "one person", "4 h", "Peter fed him lunch. Ate more."],
      ["Day 5", "short sentences", "city", "yes", "two people", "3 h", "Legs give way when he startles.<br>Chair alarm added."],
      ["Day 6", "short sentences", "his name", "three", "two people", "6 h", "First good night since he came."],
      ["Day 7", "words, phrases", "his name", "not asked", "two people", "6 h", "Cried when the spoon missed his mouth."],
      ["Day 8", "single words", "his name", "not asked", "two, chair only", "5 h", "Awake, slower. Coughed on water: nothing thin<br>by mouth until speech therapy has seen him."]
    ],
    note: "The 08:00 entry of each day." },
  { id: "fs-jerks", title: "Jerks at rest, counted for two minutes each morning", phase: 3, after: "p-q4", rowAfter: { 3: "p-q5", 7: "p-twice" },
    chart: { kind: "line", x: [0, 1, 2, 3, 4, 5, 6, 7, 8], yMin: 0, yMax: 16, ylab: "Jerks in 2 minutes", xlab: "Hospital day",
      marks: [{ x: 0, label: "donepezil stopped" }, { x: 3, label: "levetiracetam started" }],
      series: [{ name: "Jerks", y: [11, 12, 8, 7, 7, 9, 8, 9, 14], color: "navy" }] },
    cols: ["Day", "Jerks in 2 min", "Jumps to a clap", "Changed that day"],
    rows: [["Day 0", "11", "5 of 5", "Donepezil and trazodone stopped 13:20"], ["Day 1", "12", "5 of 5", ""], ["Day 2", "8", "5 of 5", ""], ["Day 3", "7", "5 of 5", "Levetiracetam 500 mg twice daily, from 20:00, after the EEG"], ["Day 4", "7", "5 of 5", ""], ["Day 5", "9", "5 of 5", "Clonazepam 0.25 mg at night"], ["Day 6", "8", "5 of 5", ""], ["Day 7", "9", "5 of 5", ""], ["Day 8", "14", "5 of 5", "Levetiracetam goes up tonight: 750 mg twice daily"]],
    note: "Counted by neurology at about 09:00 (Day 0 at 12:40)." },
  { id: "fs-intake", title: "Weight, food, fluids, swallowing, bladder", phase: 3, after: "p-q4", rowAfter: { 2: "p-q5", 6: "p-twice" },
    cols: ["Day", "Weight", "Meals eaten", "In, mL", "Urine, mL", "Eating and swallowing", "Bladder"],
    rows: [
      ["Day 0", "79.0 kg", "60%", "1,400", "1,250", "3-ounce water test passed,<br>cup placed in his hand", "40 mL left after voiding"],
      ["Day 1", "", "60%", "1,400", "1,300", "regular food, fed with help", "continent"],
      ["Day 2", "", "55%", "1,550", "1,500", "regular", "continent"],
      ["Day 3", "78.4 kg", "55%", "1,300", "1,200", "regular", "continent"],
      ["Day 4", "", "50%", "1,150", "1,050", "regular, cut small", "continent when led"],
      ["Day 5", "", "50%", "1,100", "1,000", "regular, cut small", "continent when led"],
      ["Day 6", "77.9 kg", "45%", "1,050", "950", "holds food in his cheek", "continent when led"],
      ["Day 7", "", "45%", "1,000", "900", "holds food in his cheek", "one accident"],
      ["Day 8,<br>until 14:00", "", "35%", "500", "450", "3-ounce water test failed:<br>cough, wet voice", "85 mL left after voiding"]
    ],
    note: "The weight of Day 0 is that of the emergency department, Day −1. Fluids in include 200 to 400 mL a day by vein as long as the thiamine runs." },
  { id: "fs-sent", title: "Tests sent out: left, due, back", phase: 3, after: "p-q5",
    cols: ["Test", "Left the ward", "Due", "Back"],
    rows: [
      ["Methylmalonic acid", "Day 0 13:50", "Day 1 to 3", "Day 2: 310 nmol/L (0 to 270), high"],
      ["Thiamine, whole blood", "Day 0 13:50", "Day 2 to 5", "Day 3: 71 nmol/L (70 to 180)"],
      ["Bismuth, arsenic, lead,<br>mercury, cadmium", "Day 0 13:50", "Day 2 to 7", "Day 3: not raised"],
      ["Neural antibodies, serum", "Day 0 13:50", "Day 5 to 7", "Day 6 10:30: negative"],
      ["Neural antibodies, spinal fluid", "Day 1 12:20", "Day 5 to 7", "Day 6 10:30: negative"],
      ["Tropheryma whipplei PCR,<br>blood and spinal fluid", "Day 1 12:20", "Day 2 to 7", "Day 6: negative"],
      ["Reference laboratory, 5 mL of<br>spinal fluid, frozen at 12:14", "Day 1 15:30,<br>on dry ice", "Day 9", "waiting"]
    ],
    note: "The reference sample may be shipped from Monday to Thursday only, and Day 1 is a Thursday. It arrived on Day 2 at 10:05; the answer takes five business days from there." },
  { id: "fs-jerks2", title: "Jerks at rest, from Day 8 to the way home", phase: 4, after: "p-care", rowAfter: { 3: "p-decide", 4: "p-home" },
    chart: { kind: "line", x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], yMin: 0, yMax: 16, ylab: "Jerks in 2 minutes", xlab: "Hospital day",
      marks: [{ x: 0, label: "donepezil stopped" }, { x: 3, label: "levetiracetam" }, { x: 9, label: "clonazepam twice daily" }],
      series: [{ name: "Jerks", y: [11, 12, 8, 7, 7, 9, 8, 9, 14, 13, 9, 6, 5, 5], color: "navy" }] },
    cols: ["Day", "Jerks in 2 min", "Clonazepam", "Levetiracetam"],
    rows: [["Day 8", "14", "0.25 mg at night", "500 mg twice daily, 750 mg from 20:00"], ["Day 9", "13", "0.25 mg morning (from Day 10), 0.5 mg night", "750 mg twice daily"], ["Day 10", "9", "same", "same"], ["Day 11", "6", "same", "same"], ["Day 12", "5", "same", "same"], ["Day 13", "5", "0.5 mg twice daily, melting tablet", "750 mg twice daily, liquid"]],
    note: "The drugs quiet the jerks. They do not change the illness: over the same days he lost his sentences and then his footing." },
  { id: "fs-last", title: "Nursing checks, from Day 9", phase: 4, after: "p-care", rowAfter: { 1: "p-decide", 2: "p-home" },
    cols: ["Day", "Weight", "Meals eaten", "Speech", "Moves with", "Comment"],
    rows: [
      ["Day 9", "77.0 kg", "30%", "single words", "two people, chair", "Minced food, mildly thick liquids.<br>Wife and older son with neurology at 15:10.<br>Visitors all afternoon, no masks, no gowns."],
      ["Day 10", "", "30%", "“El.” “Good.”", "two people, chair", "Younger son arrived at noon.<br>George turned to his voice."],
      ["Day 11", "", "30%", "few words", "two people, chair", "Family meeting 14:00.<br>New code status on the board and on his band."],
      ["Day 12", "", "25%", "few words", "two people, chair", "Hospital bed delivered at home.<br>One tearful spell, held his hand."],
      ["Day 13", "76.4 kg", "25%", "few words", "stretcher", "Left at 11:00 with his wife<br>and the drawing from June."]
    ] },
  { id: "fs-home", title: "Hospice nurse visits at home", phase: 4, after: "p-home",
    chart: { kind: "line", x: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11], yMin: 0, yMax: 40, ylab: "Palliative Performance Scale", unit: "%", xlab: "Weeks after admission",
      series: [{ name: "Function", y: [30, 30, 30, 20, 20, 20, 10, 10, 10, 10], color: "navy" }] },
    cols: ["Day", "PPS", "Speech", "By mouth", "Jerks an hour", "PAINAD", "Changed"],
    rows: [
      ["Day 13", "30%", "few words", "minced food", "about 150", "1", "Bed by the north window. Home health<br>aide five mornings a week."],
      ["Day 20", "30%", "few words", "puree", "about 30", "1", "Clonazepam to 0.5 mg three times daily.<br>Grandchildren may climb on the bed."],
      ["Day 27", "30%", "“El”", "puree", "8 to 10", "2", "Turned every two hours, heel pads."],
      ["Day 34", "20%", "a word, some days", "thick spoonfuls", "2 to 3", "1", "Video visit with neurology. About 71 kg."],
      ["Day 41", "20%", "one word", "thick spoonfuls", "2", "1", "Skin intact."],
      ["Day 49", "20%", "none", "sips", "2", "1", "Eyes open, no longer follows.<br>Lorazepam liquid replaces the tablets."],
      ["Day 63", "10%", "none", "a few drops", "1", "1", "Mouth care every two hours.<br>His comfort alone decides what he takes."],
      ["Day 74", "10%", "none", "mouth care only", "rare", "3, then 1", "38.4 °C, wet breathing. Morphine 5 mg<br>under the tongue as needed, atropine<br>drops. Stays at home."],
      ["Day 76", "10%", "none", "mouth care only", "none", "0", "Peter, Tom and Ellen take turns."]
    ],
    note: "PPS: Palliative Performance Scale, 100% = well, 10% = in bed, no intake. PAINAD: distress seen in face, voice and body, 0 to 10. He dies at home on Day 77 at 05:40." }
]

});

/* ---------- 2. History */
CASEPACK({ id: "rpd",

historyIntro: "Ellen, his wife, sits by the bed with a folder and a handbag. Peter, the older son, stands at the window. George answers what he can. A + marks a question people often forget.",

history: [
  /* the first change, and what came after */
  { id: "hx-first", g: "The first change, and what came after", q: "What was the very first thing you noticed, and when?", syn: "first symptom onset beginning started eight weeks car garage",
    a: "Ellen: “His eyes. Everybody asks me about his memory, and it was his eyes. Eight weeks ago, on a Wednesday, he scraped the right side of the car on the garage door frame. Twenty-two years in that garage. He got out, looked at the frame and said, ‘Who moved it?’ That Sunday he did the left side. He said it was the glasses. So we went after the glasses.”",
    ev: ["visual_first"] },
  { id: "hx-george", g: "The first change, and what came after", q: "George, what is the trouble today, in your own words?", syn: "patient himself problem today complaint what is wrong what brings you ask george how do you feel",
    a: "“My eyes are playing tricks on me. I’m not myself.” He looks a little past you while he says it. Then, toward the window: “El tells it better.”",
    ev: ["visual_first"] },
  { id: "hx-now", g: "The first change, and what came after", q: "Compared with yesterday, and with last week: better, the same or worse?", syn: "worse than on arrival since admission today changed progress now",
    a: "Ellen: “Worse than last week. Last Wednesday he still found the bathroom from the bed. The same as yesterday, only more tired, and every noise here goes right through him.” George: “I’m sorry for all the trouble.”",
    ev: ["subacute_3mo"] },
  { id: "hx-june", g: "The first change, and what came after", q: "How was he before that, in June for instance?", syn: "baseline before last summer normal earlier independent",
    a: "“In June he stood up in front of the town board and talked for forty minutes about the new library. No notes. While he talked he drew the main stair on the flip chart, from the inside, with the shadows. I have the sheet here. He did our taxes in April. He was a better driver than I am.” Nobody at home or at the office had noticed anything before August.",
    ev: ["subacute_3mo"] },
  { id: "hx-eyedocs", g: "The first change, and what came after", q: "What did the eye doctors find? May I read their notes?", syn: "ophthalmologist optometrist eye exam glasses vision test field",
    a: "“The one at the mall changed the lenses by a hair. Four hundred and sixty dollars, and George said they were worse. The second one, Dr. Sorensen, put the drops in and looked for a long time. She said his eyes were healthy.” Her note is in Ellen’s folder: single letters 20/20 right and 20/25 left, normal pressures, normal retinas. One line lower: “Automated field unreliable in both eyes, fixation losses 14 of 20 and 15 of 20. Patient could not find the light. Repeat in 3 months.”",
    ev: ["visual_first", "fields_unreliable"], extra: true },
  { id: "hx-work", g: "The first change, and what came after", q: "What happened at work?", syn: "job office drawing stair architect colleague partner",
    a: "“He came home on a Thursday, six weeks ago, white in the face, and said, ‘Ellen, I can’t draw a stair.’ He has drawn stairs for forty years.” His partner, Marty Lowe, by phone: “He’d start at the bottom step, and by the fourth one he was somewhere else on the sheet. The numbers were right. He could tell me riser and tread to the eighth of an inch. He just couldn’t put them on the paper.”",
    ev: ["cannot_draw"] },
  { id: "hx-read", g: "The first change, and what came after", q: "Can he read?", syn: "reading newspaper letters words books",
    a: "George: “I get one letter, sometimes a word. When I look for the next one, the page is empty.” Ellen: “He used to read the paper from front to back. In September he gave me the pencil for the crossword, and that has never happened before. Now he listens to the radio and argues with it.”",
    ev: ["alexia"] },
  { id: "hx-kitchen", g: "The first change, and what came after", q: "Tell me about the day he got lost.", syn: "lost disoriented wandering house way navigation",
    a: "“Four weeks ago, a Tuesday. He went to get a glass of water. I heard the tap, then nothing, then the pantry door, again and again. He was going around the table with one hand on the wall. He said, ‘How do I get out of here?’ That kitchen has two doors. He designed both of them.”",
    ev: ["topo_disorient"] },
  { id: "hx-dress", g: "The first change, and what came after", q: "Does he dress, shave and eat on his own?", syn: "dressing shaving eating daily living function independent help",
    a: "“No. The morning after the kitchen we had the memory clinic, and he came down with his jacket on upside down, the collar at his waist. I turned him around in the parking lot, and we both laughed. Now I do the buttons and the razor. If I put the fork in his hand, he eats. If it lies next to the plate, it isn’t there.”",
    ev: ["dressing_apraxia"] },
  { id: "hx-tempo", g: "The first change, and what came after", q: "Take me through it week by week. Was there ever a week when it stood still?", syn: "speed pace progression how fast weeks steady stepwise plateau",
    a: "Ellen counts on her fingers. “The car. Two weeks later the stair. Two weeks later the kitchen. Then the jumping, then the staggering, then the people in the corner. This week he can’t find the bathroom from the bed. Every Sunday I think, now we know where we are. And every Wednesday it’s something else.” Not one good week since August.",
    ev: ["seq_progress", "subacute_3mo"], extra: true },
  { id: "hx-fluct", g: "The first change, and what came after", q: "Does it come and go within a day? Is he ever clear for an hour?", syn: "fluctuate fluctuation good days bad days lucid varies sundowning",
    a: "“When he’s tired it’s worse. But clear, no. My aunt had the kind where she was gone all morning and then asked you about your mortgage. He isn’t like that. He is the same at ten as he is at four, and a little less than he was last week.”",
    ev: ["no_fluctuation"], extra: true },
  { id: "hx-memory", g: "The first change, and what came after", q: "And his memory itself?", syn: "forget forgetful remember recent events names repeats",
    a: "“That’s the strange part. He knows who came yesterday and what we argued about. He asks every evening whether the roofers have started on the library. He repeats himself some, and he mixes up the days. If you had asked me in August I’d have said: he remembers everything, he just can’t find anything.”",
    ev: ["memory_spared"] },
  { id: "hx-dxad", g: "The first change, and what came after", q: "How was the Alzheimer’s diagnosis made?", syn: "alzheimer’s diagnosis memory clinic blood test p-tau217 amyloid told when dementia",
    a: "“Dr. Reyes, at the Lakeside Memory Clinic. We got in because somebody cancelled. He was kind. They did the test with the animals, twenty-one out of thirty, and took blood. A week later he told us the scan showed a little shrinking and the new blood test for Alzheimer’s was positive, so it was early Alzheimer’s. He said it goes slowly. We got the first tablets that day, three weeks ago.” The result is in her folder: plasma p-tau217 0.71 pg/mL, positive above 0.63.",
    ev: ["ptau217_high", "old_mri_neg"] },
  { id: "hx-mocasheet", g: "The first change, and what came after", q: "May I see the test sheet itself, not only the score?", syn: "moca sheet items clock cube score earlier test",
    a: "It is in the folder. Trail, cube and clock: 0 of 5. Animals: 2 of 3. Attention: 5 of 6. Language: 3 of 3. Abstraction: 2 of 2. Five words after five minutes: 3. Place and date: 6 of 6. The clock is a ring of numbers next to an empty circle. Beside it somebody wrote “poor effort?”. Ellen: “He was sweating. He tried that cube four times.”",
    ev: ["cannot_draw", "memory_spared"], extra: true },
  { id: "hx-fall", g: "The first change, and what came after", q: "What happened yesterday?", syn: "fall fell head injury trauma yesterday bathroom hit",
    a: "“He got up from his nap and went to the bathroom by himself. I heard him go down. He was between the tub and the toilet, awake, trying to stand up in the wrong direction. I’m sixty-four and I weigh a hundred and twenty pounds. I held his head and called 911.” He did not hit his head or pass out. No bitten tongue, no wet clothes. He takes no blood thinner.",
    ev: ["gait_hx", "no_head_injury"] },

  /* movement and balance */
  { id: "hx-jumpy", g: "Movement and balance", q: "The team says he is jumpy. What do you see?", syn: "jerks jerking twitching jumpy myoclonus movements shaking",
    a: "“Little jumps. His left hand goes, or a shoulder, as if someone had touched him with a wire. He’s wide awake when it happens. Since he’s been on the tablets it’s all day long. We gave up on coffee.” George, smiling: “I’ve thrown soup at her twice.”",
    ev: ["jerks_hx"] },
  { id: "hx-firstjerk", g: "Movement and balance", q: "When was the very first jump: before the first tablet or after it?", syn: "when did the jerks begin before donepezil medication date first jerk soup spoon",
    a: "Ellen opens the calendar on her phone. “The pills started on a Wednesday, the day Dr. Reyes told us. The soup was the Sunday before, because Peter and the children were here and Nora had it on her dress.” She looks up. “So before. Three days before.”",
    ev: ["jerks_before_drug"], extra: true },
  { id: "hx-startle", g: "Movement and balance", q: "What sets the jumps off?", syn: "startle noise trigger loud sound touch jump",
    a: "“Noise. The toaster, the phone, Biscuit barking. Then it isn’t his hand, it’s all of him, arms and everything, every single time. This man slept through thunderstorms. I’ve put tape over the doorbell.” They also come on their own, and more often when he reaches for something. They stop when he is fast asleep.",
    ev: ["jerks_hx"], extra: true },
  { id: "hx-fbds", g: "Movement and balance", q: "Any quick pull of one arm and the same side of the face, a second or two long, many times a day?", syn: "twitching face spells low sodium faciobrachial dystonic seizure arm and face grimace attacks",
    a: "“No. I’ve watched him like a hawk, so I’d know. It’s never his face. It’s a jump, and it’s over before you can say so.”",
    ev: ["no_fbds"], extra: true },
  { id: "hx-gait", g: "Movement and balance", q: "How does he walk?", syn: "walking balance unsteady stagger falls",
    a: "“As if he were on a boat. That started two weeks ago. His feet are wide apart, and he grabs for the furniture and misses it.” One near fall on the stairs last week, and the fall yesterday. He does not shuffle, and his feet do not stick to the floor.",
    ev: ["gait_hx"] },
  { id: "hx-seizure", g: "Movement and balance", q: "Any blackouts, shaking spells, staring, a bitten tongue in the morning?", syn: "seizure convulsion blackout staring spells epilepsy tongue bitten",
    a: "“No. I’ve slept next to him for thirty-eight years, and on the floor by the front door for the last six nights. I would know.”",
    ev: ["no_seizure"] },
  { id: "hx-weak", g: "Movement and balance", q: "Weakness, numbness, slurred speech, choking, double vision?", syn: "weakness numbness speech slurred swallowing choking double vision stroke symptoms",
    a: "“He’s strong. On the stairs he nearly broke my hand.” His speech is clear but slow, with gaps while he hunts for a word. He does not choke. No weak or numb side, no crooked face. George, about double vision: “Not two of everything. More like one of nothing.”" },

  /* mind, mood and sleep */
  { id: "hx-people", g: "Mind, mood and sleep", q: "Does he see things that are not there?", syn: "hallucinations visions sees people imaginary",
    a: "“People. For about two weeks. Two of them, as a rule, in the corner of the bedroom by the lamp. They don’t speak. He asked me whether they would like to sit down.” George: “They’re perfectly polite.” He is not afraid of them, and when Ellen says nobody is there he believes her.",
    ev: ["hallucinations"] },
  { id: "hx-mood", g: "Mind, mood and sleep", q: "Has his mood or his character changed?", syn: "depression anxiety personality behavior character irritable apathy psychiatric suicidal",
    a: "“He’s George. He says thank you to everybody.” In the first weeks of August he was short with people and stopped whistling. Since then he is anxious, mostly when she leaves the room, and he cries when he cannot do a thing. No suspicion, no rude or odd behavior, no change at the table, no talk of not wanting to live.",
    ev: ["psych_prodrome", "no_behavior_change"] },
  { id: "hx-sleep", g: "Mind, mood and sleep", q: "How does he sleep? Does he act out his dreams?", syn: "insomnia dreams rem sleep behavior snoring night apnea",
    a: "“Three, four hours. Then he’s up, feeling his way along the wall. That’s why Dr. Cole, our family doctor, gave him the trazodone. But kicking, shouting, boxing in his sleep? Never, not in all the years. I’d have moved out.” He snores on his back. She has not seen him stop breathing.",
    ev: ["no_rbd"], extra: true },

  /* the rest of the body */
  { id: "hx-fever", g: "The rest of the body", q: "Fever, headache, stiff neck, rash, a recent infection?", syn: "fever headache infection meningitis rash stiff neck recent illness",
    a: "“No. I took his temperature every day, because I was hoping it was that.” No headache, no neck pain, no rash, no shingles, no cold since the spring.",
    ev: ["afebrile"] },
  { id: "hx-breath", g: "The rest of the body", q: "Breathing, cough, chest pain, a racing or skipping heart?", syn: "short of breath breathing now dyspnea palpitations lungs heart chest",
    a: "“No.” He breathes quietly and finishes his sentences. No cough, no chest pain, no skipped beats, and he is never out of breath on the stairs. Ellen: “He’s strong as a horse. That’s what I can’t understand.”" },
  { id: "hx-weight", g: "The rest of the body", q: "Weight loss, night sweats, cough, lumps, bowel trouble, joint pains?", syn: "weight loss night sweats cancer lumps cough diarrhea joints systemic colonoscopy smoking",
    a: "“His belt is one hole tighter. He can’t find the food on the plate.” Perhaps 2 or 3 kg in two months. No sweats, cough or lumps, no diarrhea, no swollen joints. A colonoscopy three years ago was clean. He never smoked.",
    ev: ["no_cancer_sx"] },
  { id: "hx-bladder", g: "The rest of the body", q: "Bladder and bowels?", syn: "urine incontinence bowel constipation toilet",
    a: "“He knows when he has to go. Finding it is the trouble. Last Thursday he used the laundry basket, and he was so ashamed.” No leaking, no rushing. Bowels every other day.",
    ev: ["no_incontinence"] },
  { id: "hx-ear", g: "The rest of the body", q: "A whooshing sound in the ears, in time with the pulse?", syn: "tinnitus whooshing pulsatile fistula",
    a: "George listens for a moment. “Only Ellen.” No noise in the ears, no pain behind them.",
    ev: ["no_davf_signs"], extra: true },
  { id: "hx-gas", g: "The rest of the body", q: "How is the house heated? Is anyone else unwell, the dog included?", syn: "carbon monoxide heating furnace others sick poisoning exposure home",
    a: "“Gas, and it’s been off since May. I’m fine, apart from no sleep. Biscuit is fine too.” The carbon monoxide alarm is two years old and was tested in the spring.",
    ev: ["no_toxin_hx"], extra: true },

  /* medicines and substances */
  { id: "hx-meds", g: "Medicines and substances", q: "What does he take?", syn: "medications medicines pills drugs list allergies",
    a: "“The blood pressure pill, amlodipine, five milligrams, for years. Donepezil at bedtime, the ten. Trazodone at bedtime, fifty. And a multivitamin, because I make him.” She hands him every tablet herself, so none is missed or doubled. No allergies." },
  { id: "hx-raise", g: "Medicines and substances", q: "Who raised the donepezil to 10 mg, and after how long?", syn: "dose increase doubled titration who changed donepezil pharmacy",
    a: "“I did, in a way. After a week I called the clinic and said he’s getting worse, and the nurse called back and said, go up to ten.” The pharmacy’s record says the same: donepezil 5 mg filled 21 days ago, 10 mg 14 days ago, trazodone 12 days ago. Dana Ruiz, the ward pharmacist, adds: “Seven days is early. The label asks for four to six weeks on five.”",
    extra: true },
  { id: "hx-otc", g: "Medicines and substances", q: "Anything from the drugstore, a health shop or the internet? The pink stomach medicine, sleeping aids, someone else’s tablets?", syn: "bismuth pepto lithium supplements over the counter herbal internet sleeping pills antihistamine",
    a: "“No pink stuff, he hates the taste. No sleeping pills. My sister sent mushroom powder for the brain, and it’s still in the box.” No bismuth, lithium, antihistamines or cannabis.",
    ev: ["no_toxin_hx"], extra: true },
  { id: "hx-alcohol", g: "Medicines and substances", q: "Alcohol? And what has he been eating?", syn: "alcohol wine drink diet food eat ate breakfast nutrition vitamins appetite",
    a: "“A glass of wine on Friday and one on Sunday. None since he got lost.” He eats about two thirds of what he did in the summer. This morning it was a little more than half of his breakfast, once the spoon was in his hand. No vomiting, no stomach surgery, no strict diet.",
    ev: ["low_alcohol"] },

  /* past illness and exposures */
  { id: "hx-pmh", g: "Past illness and exposures", q: "What illnesses has he had?", syn: "past medical history autoimmune thyroid cancer stroke diabetes heart illnesses conditions hypertension",
    a: "High blood pressure, treated for ten years. No stroke, heart disease, irregular pulse, diabetes, cancer, epilepsy, thyroid, liver or kidney disease. No depression or other psychiatric illness. “He was never sick. It used to annoy me.”",
    ev: ["htn"] },
  { id: "hx-surgery", g: "Past illness and exposures", q: "Any operation on the brain, spine or eyes? A tissue graft? Hormone injections as a child?", syn: "surgery operation neurosurgery graft dura cornea growth hormone hospital",
    a: "“His appendix at fifteen. The left knee, through the little holes, at fifty-two.” No brain, spine or eye surgery, no corneal or other graft, no growth hormone. “He was always the tall one.”",
    ev: ["no_exposure"], extra: true },
  { id: "hx-blood", g: "Past illness and exposures", q: "Has he ever had a transfusion? Has he given blood?", syn: "transfusion donation donor blood",
    a: "“Never had one. Given, yes: at the firehouse, four or five times a year since before Peter was born. He has a pin.” The last time was in May. George sits up a little. “O negative,” he says. “They like me.”",
    ev: ["no_exposure"], extra: true },
  { id: "hx-britain", g: "Past illness and exposures", q: "Has he lived abroad, in Britain for instance?", syn: "britain england uk europe lived abroad travel beef",
    a: "“Two weeks in London, our honeymoon, thirty-eight years ago. It rained.” Otherwise Canada, Italy twice, and Arizona. He has always lived in the United States.",
    ev: ["no_exposure"], extra: true },
  { id: "hx-hunt", g: "Past illness and exposures", q: "Does he hunt, or eat wild meat?", syn: "hunting deer venison game elk wild meat",
    a: "“Deer, one week every November, at my brother Ray’s camp. We all eat it, the grandchildren too.” Ray hands the heads in to the state for testing every year, and the letter has always said “not detected”. “The bow season opened three weeks ago, and he didn’t ask for his gear,” she says. “That’s when I knew how sick he was.”",
    ev: ["hunter"], extra: true },
  { id: "hx-occup", g: "Past illness and exposures", q: "What has he been around at work or in a workshop: solvents, lead, mercury, pesticides?", syn: "occupational exposure solvents lead mercury metals pesticides toxins workshop",
    a: "“Paper, mostly.” He walks building sites in a hard hat. No paint stripping, soldering, old thermometers or spraying. The firm gutted a school with lead paint last year; he drew the plans and never went in.",
    ev: ["no_toxin_hx"], extra: true },
  { id: "hx-infect", g: "Past illness and exposures", q: "Ticks, travel, sexual history, past tests for syphilis or HIV?", syn: "tick lyme syphilis hiv sexual travel infection tests",
    a: "“We’ve been married thirty-eight years,” says Ellen, and then, “Ask him anyway.” Alone with you, George says there has never been anyone else. He pulled a tick off the dog in June, none off himself. No rash, no drooping face. As a blood donor he is tested for HIV and syphilis every time; the last result, in May, was clear." },

  /* family, home and what matters */
  { id: "hx-family", g: "Family, home and what matters", q: "Does anything like this run in the family: dementia, trouble walking, psychiatric illness, someone who died young?", syn: "family history relatives genetic inherited parents siblings dementia",
    a: "“His father had a heart attack at seventy-one. His mother died at eighty-eight doing the crossword, in ink.” One sister, 70, is well. No dementia, early or late, no walking or sleep disorder, no long psychiatric illness on either side.",
    ev: ["no_fhx"] },
  { id: "hx-home", g: "Family, home and what matters", q: "Who is at home, and how are you managing?", syn: "home caregiver children grandchildren support who lives with managing wife sleep",
    a: "“I’m not.” Ellen has slept on the floor by the front door for six nights, because he walks at night and tries the handles. Peter lives twenty minutes away with his wife and the children, Nora, nine, and Sam, six; he teaches, and he came over twice this week after school. Tom, the younger son, calls every evening from out west. “I asked about the memory care place myself,” she says. “I want that written down. Nobody pushed me.”" },
  { id: "hx-video", g: "Family, home and what matters", q: "Does anyone have a film of him from this summer?", syn: "video film phone recording photo",
    a: "Peter has two on his phone. Nora’s birthday, ten weeks ago: George carries the cake out of the house, candles lit, down four steps, and cuts it into even pieces. Last Saturday: he stands in front of the same plate, feels around it with both hands and asks where it is. The screen door bangs, and both his arms jump.",
    ev: ["subacute_3mo", "jerks_hx"], extra: true },
  { id: "hx-proxy", g: "Family, home and what matters", q: "If he could not speak for himself, who should? Has he ever signed a form?", syn: "proxy power of attorney advance directive living will decides surrogate",
    a: "“We did our wills six years ago, when our grandson Sam was born. The health form was in the same envelope, and we never signed it. You know how that goes.” So there is no health care proxy. George, asked who should decide for him: “Ellen. She’s been deciding what I wear for thirty-eight years.”",
    extra: true },
  { id: "hx-matters", g: "Family, home and what matters", q: "What matters most to him? What would he say if he could see himself now?", syn: "wishes goals values want hope important feeding tube",
    a: "George, asked first: “I’d like to see the roof go on.” Ellen takes her time. “His hands. He draws on napkins. He wants to stand under that skylight when the doors open in the spring.” And then: “His friend Walt was in a home, on a feeding tube, for two years. George came back from a visit and sat in the car. He said, ‘Not me, El. Promise.’ I promised.”",
    extra: true },
  { id: "hx-told", g: "Family, home and what matters", q: "What have you been told so far, and what worries you most?", syn: "afraid worry fear scared concerned understand been told expect",
    a: "“That it’s Alzheimer’s and that it goes slowly. And I thought: slowly?” Ellen folds the napkin in her hand. “I’m afraid someone will tell me again that it’s slow.” Peter, by the window: “I’m afraid it’s something you could have fixed if we had made more noise.” George, asked the same: “Being a bother.”",
    extra: true },

  /* records and other voices */
  { id: "hx-disc", g: "Records and other voices", q: "Do you have the pictures from the first MRI, or only the report?", syn: "disc cd images pictures first mri scan report harbor",
    a: "Ellen goes through her handbag: tissues, keys, a granola bar, and a paper sleeve from Harbor Imaging. “They gave me this. Nobody has asked for it.” The disc has not been opened since the scan five weeks ago. Every doctor since then has read the report.",
    extra: true },
  { id: "hx-nightnurse", g: "Records and other voices", q: "Ask the night nurse: what did you see?", syn: "nurse night overnight rail flowsheet",
    a: "Marcus Webb, RN, by phone, just awake: “I charted it. Ten past three I let the bed rail down, and his whole body jumped. Arms, trunk, everything. I did it again, gently, on purpose. Same thing. He also took the water pitcher for the light switch. He was never once rude to me.”",
    ev: ["jerks_hx"], extra: true },
  { id: "hx-ems", g: "Records and other voices", q: "Ask the paramedics: what did you find at the house?", syn: "ambulance paramedics house scene crew",
    a: "From their sheet: “66 M on bathroom floor, alert, polite, GCS 14, glucose 108. Scrape left elbow, sore left hip. House clean and warm. Tape over the doorbell, paper arrows on the floor from bed to bathroom. When the stretcher legs locked, patient startled with his whole body. Crew lowered it by hand after that. Wife exhausted, asks twice if this is normal for Alzheimer’s.”",
    ev: ["jerks_hx"], extra: true }
]

});

/* ---------- 3. Examination, Day 0, 12:05 to 13:15 */
CASEPACK({ id: "rpd",

examIntro: "Noise makes him jump and pictures confuse him, so say what you are about to do, and test by ear and by touch whatever you test by eye. A + marks a maneuver an expert would add.",

exam: [
  { group: "First look and general examination", items: [
    { id: "ge-watch", m: "Watch him for two minutes before you touch him", syn: "general appearance inspection observe look",
      f: "Sits on the edge of the bed, hair combed by his wife, one shirt button off by a hole. Turns his face to every voice, but his eyes rest a little to one side of the speaker. Smiles, apologizes for the trouble. Feels along the blanket for the cup that stands in front of him. When the corridor door closes, his shoulders and arms jump.",
      abn: true, why: "Two quiet minutes give you half the examination: he is awake and sociable, he does not see what is in front of him, and noise makes him jump." },
    { id: "ge-vitals", m: "Vital signs; blood pressure lying, then after 1 and 3 minutes standing with support", syn: "vitals orthostatic blood pressure pulse temperature lying standing", is: "orthostatics",
      f: "36.7 °C, pulse 64 and regular, 14 breaths a minute, 97% on room air. Lying 134/80; standing 128/78 after 1 minute (pulse 70) and 130/80 after 3 minutes (pulse 69).",
      ev: ["afebrile", "no_orthostasis"], why: "No fever and no fall in pressure. A drop of 20 mmHg would have explained a fall and would fit Lewy body dementia." },
    { id: "ge-injury", m: "Head to toe for injuries from yesterday’s fall", syn: "trauma bruise hip head injury spine",
      f: "Bruise of 4 cm over the left hip, scrape on the left elbow. Skull and spine not tender. Hips and neck move freely.", ev: ["no_head_injury"],
      why: "No sign of a blow to the head. The CT of last night has excluded a subdural hematoma in any case." },
    { id: "ge-scalp", m: "Skull: look for scars and burr holes, then listen over the orbits, temples and behind the ears", syn: "scalp scar burr hole bruit skull",
      f: "No scar, no burr hole. No bruit.", ev: ["no_exposure", "no_davf_signs"], extra: true,
      why: "A scar would raise two questions: what was operated on, and which materials were used. A bruit would point to an arteriovenous shunt, a rare and treatable cause of a fast dementia." },
    { id: "ge-neck", m: "Bend the neck; Kernig and Brudzinski signs", syn: "meningismus neck stiffness kernig brudzinski", f: "Supple. Both signs negative.", ev: ["afebrile"],
      why: "Nothing to suggest meningitis. In an older person with a slow infection the neck can stay soft, so spinal fluid still has the last word." },
    { id: "ge-temporal", m: "Temporal arteries; ask about jaw pain on chewing", syn: "temporal artery giant cell arteritis jaw scalp", f: "Both pulsate, soft, not tender. No jaw pain, no tender scalp.", extra: true,
      why: "Any visual complaint after 50 earns this check. Giant cell arteritis blinds an eye or causes a stroke at the back of the brain. It does not cause jerks." },
    { id: "ge-thyroid", m: "Thyroid, eyes, skin and ankle jerks for thyroid disease", syn: "thyroid goiter", f: "No goiter, no nodule. Skin neither dry nor moist, no puffiness, ankle jerks relax at normal speed.", ev: ["no_systemic_signs"],
      why: "Severe hypothyroidism slows thinking and reflexes. His reflexes are quick." },
    { id: "ge-nodes", m: "Lymph nodes and spleen", syn: "lymph nodes spleen lymphadenopathy", f: "No enlarged nodes in the neck, armpits or groins. Spleen not felt.", ev: ["no_systemic_signs"],
      why: "An enlarged node would be the easiest biopsy of the whole search. Its absence does not exclude lymphoma of the brain, which usually stays there." },
    { id: "ge-heart", m: "Heart, neck vessels, ankles", syn: "cardiac murmur carotid bruit rhythm edema", f: "Regular rhythm, no murmur, no carotid bruit, no edema. Pulse 64.",
      why: "The pulse was 56 this morning: donepezil slows the heart. No murmur, no irregular pulse, so no obvious source of emboli." },
    { id: "ge-chest", m: "Lungs", syn: "lungs breath sounds respiratory", f: "Clear to the bases, strong cough.", why: "Your baseline. Aspiration is the complication to expect if swallowing fails." },
    { id: "ge-abd", m: "Abdomen, liver edge, signs of liver disease in the skin", syn: "abdomen liver belly ascites", f: "Soft, not tender. Liver edge not felt, no ascites. No spider veins, no red palms, no jaundice.", ev: ["no_systemic_signs"],
      why: "Nothing to suggest a failing liver as the cause of confusion with jerks." },
    { id: "ge-skin", m: "Skin, hair and nails", syn: "skin rash nails livedo", f: "No rash, purple spots, net-like pattern or needle marks. Nails without white bands. No shingles scar.", ev: ["no_systemic_signs"],
      why: "White bands across the nails fit arsenic or thallium, a net-like pattern fits vasculitis or clotting disorders." },
    { id: "ge-mouth", m: "Tongue, gums and the edge of the tongue", syn: "mouth tongue gums bite", f: "Tongue moist, normal surface, not sore. No dark line on the gums. No bite marks.", extra: true,
      why: "A smooth, sore tongue fits B12 deficiency, a dark line on the gums fits lead or bismuth, a bitten edge fits a convulsion." }
  ] },

  { group: "Arousal, attention and memory", items: [
    { id: "ms-arousal", m: "Level of arousal over the whole visit", syn: "alertness consciousness awake gcs level sleepy", f: "Awake from the first minute to the last, 70 minutes. Turns to voice, keeps his eyes open, never drifts off. The same at the end as at the start.",
      ev: ["arousal_ok", "no_fluctuation"], why: "A poisoned, infected or seizing brain is drowsy, or it comes and goes. He is awake and steady: the content of his mind is damaged, not the switch." },
    { id: "ms-orient", m: "Orientation: where are we, and what day is it?", syn: "orientation date place time", f: "Knows that he is in a hospital and names the city. Says it is June, a Sunday; misses the date and is two years off. 2 of 6.", abn: true, ev: ["moca_low"],
      why: "Four weeks ago he had all six. June was the last month in which he was well." },
    { id: "ms-digits", m: "Attention by ear: digits forward and backward, months backward, a tap for every letter A", syn: "attention digit span concentration months backward vigilance", f: "Five digits forward, two backward. December, November, October, then he stops. Misses 4 of 11 letters.", abn: true, ev: ["moca_low"],
      why: "Tested by ear, so his vision cannot be blamed. Attention is impaired although he is fully awake." },
    { id: "ms-cam", m: "Delirium screen: sudden change, inattention, disorganized thinking, altered arousal", syn: "delirium cam confusion assessment method", is: "cam", f: "Inattention yes. Arousal normal. Thinking slow but in order. No change from hour to hour, by his wife’s account and in 70 minutes. Screen negative.", ev: ["arousal_ok"],
      why: "Delirium is what a hospital sees most, and donepezil with trazodone could cause it. It would not take eight weeks and it would not spare his alertness." },
    { id: "ms-memory", m: "Five words by ear: now, and after five minutes", syn: "memory recall words", f: "Repeats all five on the second try. After five minutes none; picks 2 of 5 from a choice.", abn: true, ev: ["moca_low"],
      why: "Four weeks ago he recalled three. Memory is failing now, after vision and space." },
    { id: "ms-remote", m: "Ask about something he knows well: the library", syn: "remote memory long term library knowledge", f: "His face lights up. Describes the reading room, the north skylight and the depth of the roof beams, all correct according to Ellen. Asks whether the roofers have started. Cannot draw any of it.", ev: ["memory_spared"], extra: true,
      why: "He still knows the building. He can no longer lay it out in space or on paper." },
    { id: "ms-moca", m: "MoCA, item by item", syn: "moca mmse mini mental cognitive score cognition test", is: "moca", f: "7 of 30. Four weeks ago, at the memory clinic, 21 of 30.", table: "moca", abn: true, ev: ["moca_low", "moca_drop"],
      why: "A loss of 14 points in 28 days. People with Alzheimer disease lose 2.4 points a year on average (SD 1.9)[@MiyakawaLiu2022]." },
    { id: "ms-ear", m: "Count the same test again without the pictures and drawings", syn: "cognition without vision fair score auditory items", f: "6 of the 22 points that need no vision. On the clinic’s sheet of four weeks ago the same items add up to 19 of 22.", abn: true, ev: ["moca_drop"], extra: true,
      why: "A score of 7 overstates the loss in a man who cannot see the page. Counted fairly he has still lost two thirds of it in a month, so this is no longer vision alone." },
    { id: "ms-front", m: "Frontal tasks by ear: words with F, go and no-go, fist-edge-palm", syn: "frontal lobe executive luria go no-go fluency", f: "Four words with F in a minute. Go and no-go: 6 errors in 10. Loses the order of the three hand postures after the second round, with the right hand and with the left.", abn: true,
      why: "The frontal lobes are slowing too. This was not the first complaint, and his manners are intact, which speaks against frontotemporal dementia." },
    { id: "ms-insight", m: "Insight and mood: what does he think is wrong?", syn: "insight mood depression phq affect", f: "“My eyes are playing tricks on me. I’m not myself.” Anxious, tearful once, enjoys a joke. No guilt, no wish to die. PHQ-2 is 2 of 6.", ev: ["not_depressed"],
      why: "Depression can look like dementia. It does not make a man miss a door handle, and it does not leave the sense of humor alone." },
    { id: "ms-hall", m: "Ask what he sees in the room at this moment", syn: "hallucinations sees now", f: "“You, and El, and Peter. And the two in the corner.” In the corner a coat hangs on a hook. Told that nobody is there, he agrees politely.", abn: true, ev: ["hallucinations"],
      why: "Formed figures, without fear, partly built from real objects. This happens when the visual cortex is starved of input or damaged; Lewy body dementia is the common cause." }
  ] },

  { group: "Language, reading and the left parietal lobe", items: [
    { id: "la-speech", m: "Listen to his speech for a few minutes", syn: "speech fluency dysarthria aphasia language", f: "Fluent, grammatical, clearly articulated. Pauses of two to five seconds before nouns. No wrong sounds, no slurring.", abn: true,
      why: "The pauses are a search for words. Slurring would have added the cerebellum or the brainstem." },
    { id: "la-rep", m: "Repeat a short sentence and a long one", syn: "repetition repeat sentence aphasia", f: "Short sentence exact. In the long one he drops the last four words.", abn: true, ev: ["moca_low"],
      why: "He runs out of working memory, not of language." },
    { id: "la-comp", m: "Commands by ear, eyes closed: one, two and three steps", syn: "comprehension commands follows", f: "One and two steps at once. Three steps: does the first and the last.", abn: true,
      why: "He understands. If you point or show instead of saying it, he looks far worse than he is." },
    { id: "la-name", m: "Name six objects: by sight, then by touch, then by sound", syn: "naming objects agnosia touch", f: "By sight 1 of 6 (a spoon); a bunch of keys is “something metal, shiny”. In his hand with his eyes closed 6 of 6, each within two seconds. Jingled keys: named before they stop.", abn: true, ev: ["visual_agnosia"], extra: true,
      why: "The word and the knowledge are intact; the picture does not reach them. This is visual agnosia. A person who has lost the word does not find it by touching the object." },
    { id: "la-read", m: "Read a headline, then single letters; then spell a word aloud to him", syn: "reading alexia words letters", f: "Of the headline HARBOR he says “H… R… something”. Single letters 2 cm high: 9 of 10. Words spelled aloud to him: 5 of 5 recognized.", abn: true, ev: ["alexia"],
      why: "He can spell and he can see a letter, but he cannot take in a word as one thing. The eye is fine; the reading areas behind it are not." },
    { id: "la-write", m: "Write his name and a sentence", syn: "writing agraphia handwriting signature sentence", f: "Signature legible, climbing to the right. The sentence piles up: four words on top of each other, half the page empty beside them.", abn: true, ev: ["cannot_draw"],
      why: "The words are right and the layout is lost. That is space, not spelling." },
    { id: "la-gerst", m: "Calculate, name fingers, tell left from right", syn: "calculation fingers left right gerstmann acalculia finger agnosia", f: "100 minus 7 is 93, then he stops. Names 1 of 5 fingers. “Right hand to left ear”: wrong in 3 of 4.", abn: true, ev: ["left_parietal"], extra: true,
      why: "Arithmetic, fingers, left-right and writing fail together when the left angular gyrus is damaged, where the parietal lobe meets the occipital and temporal lobes." },
    { id: "la-praxis", m: "Show me how you use a hammer; now copy the posture of my hand", syn: "praxis apraxia pantomime gestures imitate", f: "Uses his fist as the hammer. Copies 0 of 5 meaningless postures, with either hand. With a real toothbrush in his hand the movement is normal.", abn: true, ev: ["left_parietal"],
      why: "The plan of a movement is lost while strength and feeling are intact: apraxia, a parietal sign." },
    { id: "la-dress", m: "Hand him his jacket, inside out", syn: "dressing apraxia jacket", f: "Turns it four times, puts his right arm through the neck and stands still. With the sleeve held open he finishes at once.", abn: true, ev: ["dressing_apraxia"],
      why: "To dress you must fit the space of the cloth to the space of the body. The parietal lobes do that, the right one above all." }
  ] },

  { group: "Vision and visual space", items: [
    { id: "vi-acuity", m: "Acuity with his glasses, one eye at a time, one letter at a time", syn: "visual acuity eye chart snellen", f: "20/25 right, 20/25 left. On a full line of five letters he names one and loses the rest.", abn: true,
      why: "Both eyes see. Use single letters: on a full chart he would pass for nearly blind and be sent for new glasses a third time." },
    { id: "vi-color", m: "Name large color patches, then read the dotted color plates", syn: "color vision ishihara plates", f: "Patches 6 of 6. Plates 0 of 8: “It’s gravel.”", abn: true, ev: ["simultan"], extra: true,
      why: "He knows the colors but cannot join dots into a number. Grouping is lost, not color." },
    { id: "vi-fields", m: "Visual fields by confrontation: each eye, each quadrant, a wiggling finger", syn: "visual fields confrontation hemianopia", f: "His fixation wanders and the answers change from trial to trial. Misses the finger on the right in 11 of 16 trials, on the left in 5 of 16. Unreliable; a right homonymous defect cannot be excluded.", abn: true, ev: ["fields_unreliable"],
      why: "Write “unreliable” when it is. A field machine does no better: the test needs steady fixation and attention, and it failed at the eye clinic six weeks ago." },
    { id: "vi-threat", m: "Blink to a hand moved quickly, without noise or wind, into each half of the field", syn: "blink to threat menace", f: "From the left he blinks 5 of 5 times, from the right 2 of 5.", abn: true, ev: ["fields_unreliable"], extra: true,
      why: "This needs no cooperation. Fewer blinks from the right point to the left occipital lobe and its connections." },
    { id: "vi-picture", m: "What is happening in this picture? (a busy kitchen scene)", syn: "picture description cookie theft scene simultanagnosia", f: "“A plate. A foot. That’s… water?” In two minutes he names seven things, from the left half and from the right, and no event. Asked whether there is a child: “Is there?” The child is in the middle of the picture.", abn: true, ev: ["simultan"],
      why: "He sees one piece at a time and cannot build the scene: simultanagnosia. It comes from damage to the parieto-occipital cortex on both sides." },
    { id: "vi-pens", m: "Hold up two pens, 15 cm apart; then bring them together until they touch", syn: "two objects at once simultanagnosia balint", f: "Apart: “A pen.” Touching: “A stick. A double one.”", abn: true, ev: ["simultan"], extra: true,
      why: "Two things are too many; one thing made of two parts is not. The missing pen is sometimes the left one and sometimes the right one, so this is not neglect." },
    { id: "vi-reach", m: "He looks at your nose and takes a pen held 30 cm to the side", syn: "reaching optic ataxia balint point", f: "Lands 6 to 10 cm beside it with either hand, worst with the right hand on the right side. When the pen touches his palm, he grasps it at once.", abn: true, ev: ["optic_ataxia"],
      why: "Optic ataxia: the hand is steady and strong but does not get the address from the eye. If he misses with his eyes closed as well, look at the cerebellum." },
    { id: "vi-gaze", m: "Find a silent raised finger; then find a snapped finger", syn: "ocular apraxia balint gaze eyes find target", f: "Searches 3 to 6 seconds for the silent finger, on the left as on the right, and passes it twice. Goes straight to the snap. Once on a target he holds it.", abn: true, ev: ["simultan"], extra: true,
      why: "The eyes move well and do not know where to go. Together with the picture and the pen this is Bálint syndrome, a pattern of the posterior cortex on both sides[@Crutch2017]." },
    { id: "vi-handle", m: "Stand him one meter from the closed door: please open it", syn: "door handle find open function", f: "Feels the frame, the hinge, the light switch. After 40 seconds: “There is no handle.” His right hand is 10 cm away from it.", abn: true, ev: ["cant_find_handle"],
      why: "In one minute this shows why he cannot be left alone, and that the reason is not forgetfulness." },
    { id: "vi-cube", m: "Copy a cube; draw a stair", syn: "draw copy cube stair pentagons drawing construction", f: "Cube: seven strokes, none of them joined. Stair: a short zigzag that runs off the sheet. He looks at it and says, “That’s not mine.”", abn: true, ev: ["cannot_draw"],
      why: "In June he drew this stair on a flip chart while he talked. Ellen keeps the sheet in her folder." },
    { id: "vi-clock", m: "Draw a clock and set it to ten past eleven", syn: "clock drawing", f: "A small circle. The numbers 12, 1 and 2 stand beside it in a column. No hands.", abn: true, ev: ["cannot_draw"],
      why: "Crowded or misplaced numbers mean a problem of space or planning. On its own it does not tell you which disease." },
    { id: "vi-cancel", m: "Cross out every line on the page", syn: "neglect line bisection cancellation", f: "Finds 6 of 30, scattered over both halves of the page.", abn: true, ev: ["simultan"], extra: true,
      why: "Neglect leaves one side of the page untouched, nearly always the left. He misses everywhere." },
    { id: "vi-face", m: "Who is this? Ellen stands in front of him, silent, then speaks", syn: "faces recognize prosopagnosia wife", f: "Silent: “A lady. The doctor?” At her first word: “El.”", abn: true, ev: ["visual_agnosia"], extra: true,
      why: "He knows his wife and does not know her face. Tell the family: say your name when you come in." },
    { id: "vi-okn", m: "Striped tape moved slowly to his left, then to his right", syn: "optokinetic nystagmus tape", f: "Following beats in both directions, weaker when the stripes move to his left.", abn: true, ev: ["left_parietal"], extra: true,
      why: "The beats prove that some motion still reaches the cortex. A weaker response toward one side points to the deep parietal lobe of that side, here the left." }
  ] },

  { group: "Cranial nerves", items: [
    { id: "cn-pupil", m: "Pupils: size, light, near, swinging flashlight", syn: "pupils light reflex rapd afferent anisocoria", f: "3.5 mm, equal, to 2 mm, brisk to light and to near. No afferent defect.", ev: ["normal_eom"],
      why: "Light reaches the brainstem normally from both eyes, so both optic nerves work. The fault lies further back. Small pupils that react to near but not to light would suggest syphilis." },
    { id: "cn-fundi", m: "Ophthalmoscopy", syn: "fundoscopy fundus optic disc papilledema retina", f: "Sharp discs, venous pulsations in both eyes, no hemorrhage, normal maculas.", ev: ["normal_eom"],
      why: "Healthy eyes, for the third time in two months. No sign of raised pressure." },
    { id: "cn-eom", m: "Eye movements: range, following, jumps, nystagmus", syn: "eye movements eom saccades pursuit nystagmus gaze palsy ophthalmoplegia", f: "Full in all directions, up and down included. Eye jumps fast and accurate once he has found the target. No nystagmus, no double vision.", ev: ["normal_eom"],
      why: "Slow or missing vertical jumps would bring in progressive supranuclear palsy and Whipple disease. Nystagmus or a weak sixth nerve would bring in Wernicke encephalopathy, which you treat before you prove it.",
      anim: { kind: "exam", opts: { lesion: "none" }, label: "Animation of his eye movements", title: "His eye movements" } },
    { id: "cn-five", m: "Facial sensation, corneal reflexes, jaw jerk", syn: "trigeminal facial sensation corneal jaw jerk", f: "Touch equal on both sides. Corneal reflexes brisk. Jaw jerk brisk.", abn: true, ev: ["pyramidal"],
      why: "A brisk jaw jerk puts the cause of the brisk limb reflexes above the neck: the brain, not the cervical cord." },
    { id: "cn-seven", m: "Forehead, eye closure, smile", syn: "facial weakness smile face", f: "Symmetric, full strength, lively expression.", why: "No central or peripheral weakness, and not the still face of parkinsonism." },
    { id: "cn-eight", m: "Hearing: finger rub and tuning fork", syn: "hearing ears rinne weber", f: "Hears finger rub on both sides. Rinne and Weber normal.", why: "He hears well, so tests by ear are fair. Tell the nurses to speak before they show or touch." },
    { id: "cn-bulbar", m: "Palate, voice, cough, tongue strength and bulk", syn: "palate gag tongue voice dysarthria bulbar", f: "Palate rises evenly, voice clear, cough strong. Tongue midline, strong, not wasted, no twitching.", ev: ["no_wasting"],
      why: "A wasted, twitching tongue would point to motor neuron disease with frontotemporal dementia, another fast degenerative dementia[@Josephs2009]." },
    { id: "cn-mouth", m: "Watch the face, mouth and tongue for two full minutes", syn: "orofacial dyskinesia chewing mouth movements oculomasticatory", f: "No chewing, lip or tongue movements, no grimacing. No slow rhythm shared by eyes and jaw.", ev: ["no_orofacial"], extra: true,
      why: "Restless mouth movements suggest NMDA receptor encephalitis; a slow shared rhythm of eyes and jaw suggests Whipple disease. Both can be treated." }
  ] },

  { group: "Unwanted movements", items: [
    { id: "mv-rest", m: "Watch the hands and shoulders at rest for two minutes and count", syn: "myoclonus jerks at rest count twitching observe hands", f: "11 jerks in 2 minutes: the left fingers and wrist most, both shoulders, never the face. Irregular, single, shorter than a blink, 1 to 3 cm.", abn: true, ev: ["spont_myoclonus"],
      why: "Shock-like, single and irregular: myoclonus. A tremor would have a rhythm, chorea would flow from one place to the next. Count it, so that you can tell next week whether a drug has helped." },
    { id: "mv-clap", m: "Clap once behind his head without warning; repeat five times", syn: "startle clap noise sound myoclonus", f: "Both arms and the trunk jerk, five times out of five, as strongly at the fifth clap as at the first. He apologizes each time.", abn: true, ev: ["startle_myoclonus"],
      why: "A healthy person blinks, and soon stops reacting. A jerk of the whole body that does not wear off means that the cortex or the brainstem is far too excitable." },
    { id: "mv-touch", m: "Other triggers: flick a finger, tap the chest, flash a light", syn: "stimulus sensitive reflex myoclonus touch light flash", f: "Flick of the left middle finger: jerk of the left arm, 4 of 5. Tap on the chest: 2 of 5. Light: none.", abn: true, ev: ["startle_myoclonus"], extra: true,
      why: "Touch and sound both set it off. Tell the nurses: warm hands, a word before every touch, no banging bed rails." },
    { id: "mv-action", m: "Arms held out, then reaching for your hand", syn: "action myoclonus reaching posture", f: "The jerks double when he reaches. Nothing changes when he only thinks about moving.", abn: true, ev: ["spont_myoclonus"],
      why: "Action brings out myoclonus from many causes, donepezil among them[@Rissardo2023]. It does not separate them; the company of the other signs does." },
    { id: "mv-aster", m: "Wrists bent back, arms straight, 30 seconds", syn: "asterixis flapping tremor wrists", f: "No flapping. The left fingers jump up now and then; they never drop.", ev: ["no_asterixis"],
      why: "In asterixis a muscle switches off for a moment; here muscles switch on. Liver, kidney and lung failure and valproate cause the first." },
    { id: "mv-fbds", m: "Through the whole visit, keep one eye on the arm and the same side of the face", syn: "faciobrachial dystonic seizures arm face", f: "No brief pulling of arm and face together in 70 minutes.", ev: ["no_fbds"], extra: true,
      why: "Brief attacks of arm and face together, many times a day, mean LGI1 antibodies until proved otherwise. Immunotherapy reduces them, often dramatically[@Irani2011]." },
    { id: "mv-alien", m: "Tremor, chorea, dystonia, a hand that acts on its own", syn: "alien limb tremor chorea dystonia", f: "None. The left hand jerks but does not wander, grasp or stiffen.", ev: ["no_parkinsonism"], extra: true,
      why: "A stiff, jerking hand with a will of its own suggests a corticobasal syndrome, an illness of years." }
  ] },

  { group: "Tone, power and reflexes", items: [
    { id: "mo-bulk", m: "Muscle bulk; watch shoulders and thighs for twitching", syn: "atrophy fasciculations muscle bulk", f: "Normal bulk for his age. No fasciculations in two minutes.", ev: ["no_wasting"], why: "No sign of motor neuron disease." },
    { id: "mo-tone", m: "Move each limb slowly, then quickly, and ask him to relax", syn: "tone rigidity spasticity cogwheel paratonia gegenhalten", f: "He pushes against every movement, more when told to relax and more with speed. Both arms, the legs less. No catch, no cogwheel.", abn: true, ev: ["paratonia"],
      why: "Paratonia, common in advanced dementia of any cause. Spasticity has a catch; the rigidity of parkinsonism is the same at every speed." },
    { id: "mo-tap", m: "Finger taps, hand opening, foot taps, 15 each", syn: "bradykinesia finger tapping parkinsonism slowness", f: "Uneven because of the jerks, but not slow, and the size does not shrink.", ev: ["no_parkinsonism"],
      why: "No bradykinesia. With hallucinations and visual trouble at 66 you should look for Lewy body dementia, and this is where it would show." },
    { id: "mo-drift", m: "Arms out, palms up, eyes closed, ten seconds", syn: "pronator drift", f: "The right arm sinks 3 cm and turns slightly inward.", abn: true, ev: ["pyramidal"], why: "A small sign from the left motor pathway. It fits the upgoing right toe." },
    { id: "mo-power", m: "Power, muscle by muscle (MRC)", syn: "strength power motor weakness mrc", f: "Full strength.", table: "power", why: "He misses the cup and falls with normal strength. Weakness is not his problem." },
    { id: "rf-grid", m: "Tendon reflexes", syn: "reflexes tendon hyperreflexia knee ankle", f: "Brisk everywhere, spreading a little in the arms.", table: "reflex", abn: true, ev: ["pyramidal"],
      why: "Brisk and equal reflexes alone can be normal for a person. With a drift and an upgoing toe they are not." },
    { id: "rf-plantar", m: "Stroke the outer edge of each sole", syn: "babinski plantar toe upgoing", f: "Right: the great toe goes up. Left: down.", abn: true, ev: ["pyramidal"],
      why: "A corticospinal sign on the right, so the left hemisphere. It is not a sign of ordinary Alzheimer disease at this stage." },
    { id: "rf-clonus", m: "Clonus at the ankles and the eyes; sweating, tremor, bowel sounds", syn: "clonus serotonin syndrome toxicity", f: "No clonus. Skin dry, no tremor, normal bowel sounds, pupils normal, 36.7 °C.", ev: ["no_toxin_hx"], extra: true,
      why: "Jerks and brisk reflexes in a man on trazodone deserve this one-minute check. No clonus, no tremor, no sweating: this is not serotonin toxicity." },
    { id: "rf-release", m: "Grasp, snout and palm-chin reflexes", syn: "frontal release grasp snout palmomental primitive reflexes", f: "Grasp on the right. Snout present. Palm-chin on both sides.", abn: true, ev: ["frontal_release"],
      why: "They say that a lot of cortex is involved. They occur in all advanced dementias and, apart from the grasp, in some healthy older people." }
  ] },

  { group: "Sensation", items: [
    { id: "se-touch", m: "Light touch and pinprick, limbs and trunk", syn: "sensation pinprick light touch sensory level", f: "Normal, no level on the trunk.", why: "No neuropathy and no cord level to explain the gait." },
    { id: "se-vib", m: "Vibration (128 Hz, timed) and position of the great toes", syn: "vibration proprioception position joint", f: "Great toes 9 s right and 10 s left, ankles 12 s. Position: 10 of 10 small movements.", ev: ["no_dorsal_column"],
      why: "Normal for 66. Vitamin B12 deficiency often takes these first; a normal result makes it less likely as the cause of his gait and does not excuse you from measuring it." },
    { id: "se-double", m: "Touch both hands at the same moment, his eyes closed", syn: "extinction double simultaneous stimulation neglect", f: "Misses the right hand 3 of 5 times. Feels it every time when it is touched alone.", abn: true, ev: ["left_parietal"], extra: true,
      why: "Extinction on the right: the left parietal lobe loses the competition." },
    { id: "se-cort", m: "A coin in the hand; a number written on the palm", syn: "stereognosis graphesthesia cortical sensation", f: "Names coin, key and paper clip by touch with either hand. Numbers on the right palm 2 of 5, on the left palm 4 of 5.", abn: true, ev: ["left_parietal"],
      why: "Primary feeling is normal; the reading of it is weaker on the right. Again the left parietal lobe." }
  ] },

  { group: "Coordination and gait", items: [
    { id: "co-nose", m: "Finger to nose, his own, with his eyes closed", syn: "finger to nose dysmetria coordination cerebellar ataxia", f: "Right: on the nose. Left: passes it by 4 to 5 cm and lands on the cheek, every time.", abn: true, ev: ["fn_pastpoint"],
      why: "His eyes are closed, so vision cannot be blamed. Missing a pen he looks at is parietal; missing his own nose is cerebellar." },
    { id: "co-heel", m: "Heel to shin; turning the hand over and back", syn: "heel to shin rapid alternating movements dysdiadochokinesia", f: "Heel to shin clumsy, left more than right. Left hand turning irregular, right even.", abn: true, ev: ["fn_pastpoint"], why: "A cerebellar sign on the left, a second system far from the visual cortex." },
    { id: "co-sit", m: "Sit on the edge of the bed with the arms crossed", syn: "truncal ataxia sitting balance", f: "Sways forward and to the left, rights himself, sways again.", abn: true, ev: ["ataxic_gait"], extra: true,
      why: "Ataxia of the trunk: the middle of the cerebellum. People who are tested only in bed look normal." },
    { id: "ga-stand", m: "Stand with the feet together; then Romberg", syn: "romberg stance stand feet together", f: "Cannot bring his feet together: 25 to 30 cm apart. Romberg not possible.", abn: true, ev: ["ataxic_gait"],
      why: "He is unsteady with his eyes open, so this is not a loss of position sense." },
    { id: "ga-walk", m: "Walk ten steps with one person beside him", syn: "gait walk tandem walking", f: "Wide, lurching steps of uneven length. Would fall without help. His feet clear the floor and his arms swing.", abn: true, ev: ["ataxic_gait", "no_magnetic_gait"],
      why: "An ataxic gait. In hydrocephalus the feet stick to the floor; in parkinsonism the steps are short and the arms are still." },
    { id: "ga-turn", m: "Turn around; then a firm tug at the shoulders from behind", syn: "turn pull test postural stability retropulsion", f: "Turns in five steps and nearly walks into the door frame on his right. Tug: two steps back, then steady.", ev: ["no_parkinsonism"], extra: true,
      why: "He recovers. Falling backward like a board belongs to parkinsonism. The door frame on the right belongs to his vision, like the garage." }
  ] },

  { group: "Function, safety and decisions", items: [
    { id: "sa-adl", m: "Six basic activities, one by one: which can he do alone?", syn: "activities of daily living function katz", f: "1 of 6: he is continent. He needs help to wash, dress, get to the bathroom, stand up and eat.", table: "adl", abn: true, ev: ["subacute_3mo"],
      why: "In June it was 6 of 6. The proposed definition of a rapidly progressive dementia is far looser than this: dementia within one year of the first symptom, or incapacity within two[@Satyadev2026]." },
    { id: "sa-cup", m: "Put a cup of water into his hand", syn: "swallow swallowing water test drink dysphagia", is: "swallow-screen", f: "Drinks 90 mL without a stop, no cough, voice clear. When the cup stands on the tray he does not find it.",
      why: "He can swallow. He is losing weight because he cannot see his food. Put it in his hand and tell him what it is." },
    { id: "sa-proxy", m: "Can he choose who should speak for him? Ask twice, 20 minutes apart", syn: "capacity consent decision maker health care proxy", is: "capacity", f: "“Ellen.” The same answer and the same reason both times. He cannot weigh a lumbar puncture or a move to a facility: after one sentence the question is gone.", extra: true,
      why: "Capacity belongs to one decision at a time. To name a trusted person takes less than to weigh a treatment. He can do it today, and at this speed perhaps not next week, so sign the form now." },
    { id: "sa-pain", m: "Pain, thirst, cold: ask him, and watch his face when he is moved", syn: "pain discomfort thirst", f: "“My hip, a little.” No grimace when he turns. Feet warm. Accepts water every time it is offered.", why: "Simple causes of restlessness come first. He can still tell you; later you will need his face." }
  ] }
],

tables: {
  moca: { cols: ["Item", "Points", "Memory clinic, four weeks ago", "Today"],
    rows: [["Trail, cube, clock", "5", "0", "0"], ["Naming three animals", "3", "2", "1 (“the mane”: the lion)"], ["Attention: digits, letter A, serial sevens", "6", "5", "2"], ["Language: two sentences, words with F", "3", "3", "1"],
      ["Abstraction: train and bicycle, watch and ruler", "2", "2", "1"], ["Five words after five minutes", "5", "3", "0"], ["Orientation", "6", "6", "2 (hospital, city)"], ["<b>Total</b>", "<b>30</b>", "<b>21</b>", "<b>7</b>"], ["Without the first two rows, which need vision", "22", "19", "6"]] },
  power: { cols: ["", "Right", "Left"],
    rows: [["Deltoid", "5", "5"], ["Biceps", "5", "5"], ["Triceps", "5", "5"], ["Wrist extensors", "5", "5"], ["Finger extensors", "5", "5"], ["First dorsal interosseous", "5", "5"], ["Iliopsoas", "5", "5"], ["Hamstrings", "5", "5"], ["Quadriceps", "5", "5"], ["Tibialis anterior", "5", "5"], ["Gastrocnemius", "5", "5"], ["Neck flexors", "5", ""]] },
  reflex: { cols: ["", "Right", "Left"],
    rows: [["Jaw jerk", "brisk", ""], ["Biceps (C5–6)", "3+", "3+"], ["Brachioradialis (C5–6)", "3+", "3+"], ["Triceps (C7)", "3+", "3+"], ["Hoffmann", "absent", "absent"], ["Patellar (L3–4)", "3+", "3+"], ["Achilles (S1)", "3+", "3+"], ["Clonus", "none", "none"], ["Plantar", "up", "down"]] },
  adl: { cols: ["Activity", "June", "Today"],
    rows: [["Washing", "alone", "full help"], ["Dressing", "alone", "full help"], ["Going to the toilet", "alone", "has to be led"], ["Getting up from bed or chair", "alone", "one person"], ["Staying continent", "yes", "yes"], ["Eating", "alone", "the spoon has to be put in his hand"]] }
}

});

/* ---------- 4. The decision and the diagnosis (cost lists: orders.js) */
CASEPACK({ id: "rpd",

dispo: {
  tab: "Decision", step: "Decide where he goes", phase: 2,
  q: "Day 0, 13:20. The memory care unit wants an answer by 16:00. Ellen has not slept in a bed for six nights. The CT, the blood count, the metabolic panel and the urine are normal. What do you tell Dr. Marsh?",
  options: [
    { id: "place", label: "Take the memory care bed", detail: "He moves tomorrow at 10:00. Memantine starts tonight, and a neurologist sees him in four weeks.",
      then: "He moves on Day 1 with memantine and the old label. Nobody there opens a disc or asks how he was in June. From Day 8 he coughs at meals. On Day 10 an ambulance brings him back with pneumonia, and on the sheet it still says Alzheimer disease." },
    { id: "home", label: "Home with help, tests from there", detail: "Aides day and night. MRI and lumbar puncture as an outpatient within two weeks.",
      then: "The first free MRI is on Day 9, the lumbar puncture on Day 15. The night aide gives up after three nights. On Day 5 the phone rings while he is on the stairs, his legs give way, and Ellen calls 911 again." },
    { id: "stay", label: "Keep him here for 48 hours", detail: "The bed goes to somebody else. Blood today, a scan and spinal fluid tomorrow.", inpatient: true },
    { id: "icu", label: "Transfer to the ICU", detail: "Continuous EEG and a monitor from tonight, with a ventilator close by if he gets worse.", inpatient: true,
      then: "A night among alarms, and at each of them both his arms fly up. He sleeps for one hour. The continuous EEG shows no seizure, and a routine EEG would have shown the same. On Day 2 he is back in bed 14, a day behind with everything that can be treated." },
    { id: "comfort", label: "Ask hospice to take over", detail: "He is failing fast and the family is worn out. Spare him the tests and the needles.",
      then: "The hospice nurse comes the same afternoon and asks two questions: which disease is it, and what has been ruled out? Nobody can answer. She will gladly come back when you can." }
  ],
  actual: "stay",
  reveal: `<p><b>What happened:</b> he stayed in bed 14, and the memory care application was put on hold the same afternoon. Donepezil and trazodone were stopped. Blood was drawn at 13:50, and at 14:05, before the results, neurology had the first thiamine run in. The nurses found Ellen a cot for his room.</p>
<ul>
<li><b>Why not the memory care unit:</b> the move would have ended the search with the label still on. In one U.S. series of 155 people with a rapidly progressive dementia, 86 (55.5%) had a cause that might respond to treatment[@Satyadev2024]. Nobody knows yet whether he is one of them.</li>
<li><b>Why not from home:</b> tests that take two weeks to book take one day here. He loses ground every few days, he cannot be left alone, and nobody at home has any sleep left.</li>
<li><b>Why not the ICU:</b> he is awake, breathes well and protects his airway. He needs an EEG, not an ICU bed.</li>
<li><b>Why not hospice today:</b> comfort care may turn out to be the right plan. It needs a diagnosis first.</li>
<li><b>Why the calendar matters:</b> today is Wednesday. The spinal fluid sample for one reference test may be shipped from Monday to Thursday only. A lumbar puncture tomorrow brings that answer four days earlier than one on Friday.</li>
<li><b>What was said to Ellen:</b> “You asked for a place where he is safe. For the next two days that place is here. We are going to find out why this is going so fast.”</li>
</ul>`
},

dx: {
  title: "Sporadic Creutzfeldt-Jakob disease, visual (Heidenhain) variant, type MM1",
  bullets: [
    "<b>Speed.</b> From a scraped car to full care in eight weeks; 14 MoCA points lost in 28 days, about 75 times the average rate in Alzheimer disease (2.4 points a year)[@MiyakawaLiu2022].",
    "<b>Where it began.</b> In the visual cortex: failing vision with healthy eyes, then reading, drawing, finding his way. In a series of 20 people with this variant the visual symptoms stood alone for a median of 3 weeks (range 1 to 12)[@Yang2022].",
    "<b>What the examination added.</b> Myoclonus that a clap brings out, cerebellar signs, a right upgoing toe. With the MRI this already met the criteria for probable disease; a positive RT-QuIC meets them on its own in anyone with a neuropsychiatric illness[@NPDPSC2018].",
    "<b>MRI.</b> Restricted diffusion in the cortical ribbon of both parieto-occipital lobes (left more), the posterior cingulate and both insulae, both caudate heads and anterior putamina; motor strip spared. Sensitivity 92.1% (95% CI 89.7 to 94.1), specificity 97.4% (93.4 to 99.3) for this kind of pattern[@Bizzi2020].",
    "<b>Spinal fluid.</b> RT-QuIC positive (sensitivity 90.3%, specificity 98.5% in 567 people examined after death[@Rhoads2020]); 14-3-3 positive; total tau 6,120 pg/mL (0 to 1,149); 1 white cell; protein 54 mg/dL.",
    "<b>EEG.</b> Slow with sharp waves on Day 3, periodic complexes once a second on Day 8. A first EEG without them excludes nothing: sensitivity 64%, specificity 91%[@Steinhoff2004].",
    "<b>What was looked for and not found.</b> Infection, metabolic and thyroid disease, thiamine deficiency, poisoning, neural antibodies, tumor, stroke, seizures. Vitamin B12 was low-normal with a raised methylmalonic acid; it was treated and changed nothing.",
    "<b>Not inherited.</b> No pathogenic variant in the PRNP gene; methionine on both copies at codon 129.",
    "<b>Why the first label was reasonable.</b> A specialist, a scan report and a positive blood test agreed. But plasma p-tau217 is raised in prion disease too and does not separate it from Alzheimer disease (AUC 0.605, 95% CI 0.486 to 0.724)[@Coysh2026], and the scan report did not mention the diffusion images.",
    "<b>The course.</b> He died at home on Day 77, 19 weeks after the first scrape on the car. Median survival in this variant is 22 weeks (range 5 to 155)[@Yang2022]. The brain examination confirmed the diagnosis."
  ],
  source: "George Whitfield is a fictional patient written for this teaching library. Results without a reference are teaching values. The scans are described under Imaging, with what is real and what was added."
}

});
