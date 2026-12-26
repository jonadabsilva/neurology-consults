/* The chart of the case "Before the operation". Composite teaching case: every clinical detail is written for teaching and agrees with dossiers/park.facts.md.
   Reference titles pop up when a citation is clicked, so nothing before phase 4 cites a paper whose title names the diagnosis. */
(function () {
/* his eye movements for the shared eye figures: down 70% and up 85% of the range, slow vertical and normal horizontal fast looks, square-wave jerks */
const EYE = { left: { gain: 1, vel: 1 }, right: { gain: 1, vel: 1 }, up: 0.85, down: 0.7 };
const HIS_EYES = { name: "His eye movements", short: "His eyes", desc: "Side to side both eyes jump quickly. Looking down they travel slowly and stop short. Small paired jumps interrupt steady gaze.", R: EYE, L: EYE, vvel: 0.2, swj: { amp: 1.5 } };

CASEPACK({ id: "park", rev: 4,

spoilers: ["progressive supranuclear", "supranuclear", "PSP", "Richardson", "Steele", "hummingbird", "morning glory", "penguin", "tauopathy", "tau", "PSPRS"],

row: {
  bed: "Clinic, room 2", title: "Before the operation",
  cc: "68M with Parkinson's for three years, not responding to levodopa 1000 mg a day, several falls. DaT scan abnormal, confirms PD. Referred for DBS evaluation. Please clear him neurologically.",
  from: "Neurosurgery", urgency: "Routine", paged: "09:00", setting: "Clinic", minutes: 49,
  topic: "Progressive supranuclear palsy, called Parkinson disease",
  lesson: "Early backward falls, eyes that cannot look down fast and no answer to levodopa point to progressive supranuclear palsy, and you find it by watching the patient, not with a dopamine scan.",
  objectives: [
    "Examine eyes, trunk and hands to separate Parkinson disease from its look-alikes",
    "Decide whether levodopa was given a fair chance",
    "Measure the scan, prevent an operation that cannot help, and plan the care that can"
  ],
  level: "Core"
},

patient: {
  name: "Arthur Mensah", initials: "A. M.", age: "68 y", sex: "M", pronoun: "he", race: "Black (Ghanaian American)", hand: "right", weight: "73 kg on Day 0", kg: 73, height: "176 cm", bmi: "23.6",
  allergies: "None known", code: "Full", pcp: "Internal medicine", job: "Retired mathematics teacher", mrn: "TC-0013", dob: "", cc: "Falls, parkinsonism", portrait: "img/portrait.svg",
  look: { tone: 0.06, iris: "brown", hair: "grey", age: 68 }
},

phases: [
  { label: "Referral", sub: "First ten minutes", location: "Movement clinic · Room 2", encounter: "Clinic visit, new patient", attending: "Movement disorders", when: "Day 0 · 09:00" },
  { label: "Watch him", sub: "Examination, first orders", location: "Movement clinic · Room 2", encounter: "Clinic visit, new patient", attending: "Movement disorders", when: "Day 0 · 10:00", open: { tab: "exam", note: "n-consult" } },
  { label: "Pictures", sub: "Day 1 to Day 17", location: "Movement clinic · Imaging", encounter: "Clinic follow-up and tests", attending: "Movement disorders", when: "Day 14", open: { tab: "results", note: "n-week2" } },
  { label: "Checks", sub: "Weeks 3 to 9", location: "Movement clinic · Room 2", encounter: "Clinic follow-up and telephone", attending: "Movement disorders", when: "Day 21", open: { tab: "notes", note: "n-dbs" } },
  { label: "Plan", sub: "Month 3 to month 18", location: "Movement clinic · Family room", encounter: "Clinic follow-up", attending: "Movement disorders", when: "Month 3", open: { tab: "notes", note: "n-family" } }
],

consult: {
  time: "Day 0 · 09:00", from: "Functional neurosurgery", urgency: "Routine, in clinic this morning",
  reason: "68M with Parkinson's for three years, not responding to levodopa 1000 mg a day, several falls. DaT scan abnormal, confirms PD.",
  question: "Referred for DBS evaluation. Please clear him neurologically."
},

triage: {
  time: "Day 0 · 08:52", arrival: "Walked in on his wife’s arm, left wrist in a splint", cc: "“They say there is an operation.”", esi: "New patient, 60 minutes",
  note: "68M, retired teacher, with his wife. Sent by neurosurgery before a brain operation planned in five weeks. Falls. Left wrist fracture 31 days ago, cast off three days ago. Took his levodopa at 08:00. High fall risk: seated by the wall, belt on, wife beside him. Twi interpreter offered, he prefers English."
},

vitals: [
  { t: "Day 0 08:52 (intake)", T: "36.6 °C", HR: "72", BP: "136/80", RR: "14", SpO2: "98% RA", pain: "2/10 (left wrist)", more: [["Position", "Seated"], ["Weight", "73.0 kg"]] },
  { t: "Day 0 09:50", HR: "66", BP: "138/82", RR: "14", SpO2: "98% RA", more: [["Position", "Lying, 5 min"]], phase: 2 },
  { t: "Day 0 09:51", HR: "74", BP: "132/80", more: [["Position", "Standing, 1 min"]], phase: 2 },
  { t: "Day 0 09:53", HR: "72", BP: "134/80", more: [["Position", "Standing, 3 min"]], phase: 2 },
  { after: "p-offon", t: "Day 14 07:50 (levodopa withheld)", T: "36.5 °C", HR: "70", BP: "142/84", RR: "14", SpO2: "98% RA", pain: "1/10", more: [["Position", "Lying, 5 min"], ["Weight", "72.8 kg"]], phase: 3 },
  { after: "p-offon", t: "Day 14 09:15 (after 375 mg)", HR: "68", BP: "136/80", more: [["Position", "Lying, 5 min"]], phase: 3 },
  { after: "p-offon", t: "Day 14 09:20", HR: "76", BP: "130/78", more: [["Position", "Standing, 3 min"]], phase: 3 },
  { t: "Day 21 13:05 (before lumbar puncture)", T: "36.7 °C", HR: "72", BP: "140/82", RR: "14", SpO2: "98% RA", pain: "0/10", more: [["Position", "Seated"]], phase: 4 },
  { t: "Day 21 15:10 (after)", HR: "70", BP: "134/80", RR: "14", SpO2: "98% RA", pain: "0/10", more: [["Position", "Seated"]], phase: 4 },
  { t: "Day 91 (month 3)", T: "36.6 °C", HR: "74", BP: "136/82", RR: "14", SpO2: "98% RA", pain: "0/10", more: [["Position", "Seated"], ["Weight", "71.8 kg"]], phase: 5 },
  { after: "p-year", t: "Day 183 (month 6)", T: "36.5 °C", HR: "76", BP: "132/80", RR: "14", SpO2: "97% RA", pain: "0/10", more: [["Position", "Seated"], ["Weight", "70.6 kg"]], phase: 5 },
  { after: "p-year", t: "Day 365 (month 12)", T: "36.6 °C", HR: "78", BP: "128/78", RR: "15", SpO2: "97% RA", pain: "0/10", more: [["Position", "Seated"], ["Weight", "68.4 kg"]], phase: 5 },
  { after: "p-year", t: "Day 457 (month 15, emergency department)", T: "38.6 °C", HR: "104", BP: "118/70", RR: "24", SpO2: "91% RA", pain: "0/10", more: [["Position", "Propped up"], ["Weight", "66.1 kg"]], phase: 5 },
  { after: "p-year", t: "Day 549 (month 18)", T: "36.4 °C", HR: "80", BP: "122/74", RR: "16", SpO2: "95% RA", pain: "0/10", more: [["Position", "Wheelchair"], ["Weight", "65.0 kg"]], phase: 5 }
],

dxCodes: [
  { n: "Parkinson disease, as stated in the referral", code: "G20.A1", until: 2 }, { n: "Repeated falls", code: "R29.6" }, { n: "Fracture of the left distal radius, healing", code: "S52.502D" }, { n: "Hypertension", code: "I10" },
  { n: "Parkinsonism, unspecified (replaces the referral diagnosis)", code: "G20.C", phase: 2, until: 5 },
  { n: "Slow vertical eye movements", code: "H51.8", phase: 2, after: "ey-vsacc" }, { n: "Dysarthria", code: "R47.1", phase: 2, after: "cn-voice" },
  { n: "Vitamin D deficiency", code: "E55.9", phase: 3 }, { n: "Dysphagia, oropharyngeal phase", code: "R13.12", phase: 3, after: "p-dbs" },
  { n: "Progressive supranuclear palsy (replaces every earlier name)", code: "G23.1", phase: 5 }, { n: "Pseudobulbar affect", code: "F48.2", phase: 5 }
],

/* newest first: the sheet a step is about stands directly below the vital signs */
flowsheets: [
  {
    id: "course", phase: 5, after: "p-year", title: "Weight, falls, swallowing and getting about",
    cols: ["", "Weight", "Change", "Falls", "Swallowing", "Getting about"],
    rows: [
      ["Day 0", "73.0 kg", "", "9", "Coughs on water", "Stick, belt"],
      ["Month 3", "71.8 kg", "−1.6%", "6", "Thick liquids, chin tuck", "Heavy walker"],
      ["Month 6", "70.6 kg", "−3.3%", "4", "The same", "Walker, one person"],
      ["Month 12", "68.4 kg", "−6.3%", "5", "Soft food, slow", "Chair outdoors"],
      ["Month 15", "66.1 kg", "−9.5%", "3", "Pneumonia", "Walker, one person"],
      ["Month 18", "65.0 kg", "−11.0%", "2", "Silent aspiration", "Wheelchair"]
    ],
    chart: { kind: "line", x: [0, 3, 6, 12, 15, 18], series: [{ name: "Weight", y: [73, 71.8, 70.6, 68.4, 66.1, 65] }], yMin: 60, yMax: 76, ylab: "Weight, kg", xlab: "Months since the first visit", bands: [{ from: 60, to: 65.7, label: "more than 10% lost" }] },
    note: "Falls in the quarter before each visit. In months 7 to 9 there were 4."
  },
  {
    id: "scale", phase: 5, after: "p-year", title: "PSP Rating Scale, part by part (0 to 100, higher is worse)",
    cols: ["Part (maximum)", "Month 3", "Month 6", "Month 12", "Month 18"],
    rows: [["Daily life, from history (24)", "7", "8", "9", "11"], ["Mentation (16)", "4", "4", "4", "5"], ["Speech and swallowing (8)", "3", "3", "4", "5"], ["Eye movements (16)", "5", "6", "8", "9"], ["Limbs (16)", "3", "3", "4", "4"], ["Gait and trunk (20)", "11", "12", "12", "13"], ["<b>Total (100)</b>", "<b>33</b>", "<b>36</b>", "<b>41</b>", "<b>47</b>"]],
    chart: { kind: "line", x: [3, 6, 12, 18], series: [{ name: "Total", y: [33, 36, 41, 47] }], yMin: 0, yMax: 60, ylab: "Points (higher is worse)", xlab: "Months since the first visit" },
    note: "Made for this disease: 28 items[@Golbe2007]. Fourteen points in 15 months, about 11 a year. In 162 people the mean was 11.3 a year (SD 11.0)[@Golbe2007]."
  },
  {
    id: "taper", phase: 4, after: "p-taper", rowAfter: { 5: "p-dx" }, title: "Levodopa taper, Day 15 to Day 63",
    cols: ["Date", "Dose per day", "Falls since the last line", "Motor score", "What his wife reports"],
    rows: [
      ["Day 14", "1,000 mg", "", "36 without, 34 with a tablet", ""],
      ["Day 15", "750 mg", "", "", ""],
      ["Day 28", "500 mg", "1", "", "“No difference.”"],
      ["Day 42", "250 mg", "1", "", "No difference"],
      ["Day 49, 50", "250 mg", "", "36 (Day 50)", "“For two nights he has been slower to turn over in bed.”"],
      ["Day 56", "250 mg, held one week longer", "1", "", "Turns as before, with the old blanket"],
      ["Day 63", "0 mg", "", "", "Nothing lost"]
    ],
    chart: { kind: "line", x: [0, 7, 14, 21, 28, 35, 42, 49, 56, 63, 70], series: [{ name: "Dose", y: [1000, 1000, 1000, 750, 500, 500, 250, 250, 250, 0, 0] }], yMin: 0, yMax: 1100, ylab: "Levodopa, mg a day", xlab: "Days since the first visit" },
    note: "One tablet less every two weeks. A slow taper avoids the fever and confusion that can follow a sudden stop, and shows whether the drug had a hidden benefit."
  },
  {
    id: "offon", phase: 3, after: "p-offon", title: "Supervised levodopa test, Day 14",
    cols: ["Time", "State", "Score", "10 m", "Pressure, pulse", "Remarks"],
    rows: [
      ["07:50", "Off, 12 hours after the last dose", "36", "9.9 s", "Lying 142/84, 70", "Slept as usual"],
      ["08:05", "Levodopa 375 mg with carbidopa by mouth", "", "", "", "With water, empty stomach"],
      ["09:05", "60 minutes after the dose", "35", "9.8 s", "", "No nausea"],
      ["09:15", "70 minutes", "", "", "Lying 136/80, 68", ""],
      ["09:20", "75 minutes", "", "", "Standing 130/78, 76", "Not dizzy"],
      ["09:35", "90 minutes after the dose", "34", "9.7 s", "", "Wife: “the same man”"]
    ],
    chart: { kind: "line", x: ["Off", "60 min", "90 min"], series: [{ name: "Motor score", y: [36, 35, 34] }], yMin: 0, yMax: 40, ylab: "Motor score, points", bands: [{ from: 0, to: 25, label: "a response would end in here (25 or less)" }] },
    note: "Score: MDS-UPDRS part III, 0 to 132, higher is worse. Best change 2 of 36 points, 6%; a response needs more than 30%. His wife was not told when the tablet was given."
  },
  {
    id: "falls", phase: 2, title: "Falls by quarter, from his graph paper and her calendar",
    cols: ["Quarter", "Falls", "Running total", "What was happening"],
    rows: [
      ["Year 1, first", "1", "1", "The curb outside the post office"],
      ["Year 1, second", "1", "2", "The high shelf in the kitchen"],
      ["Year 1, third", "0", "2", "Voice becomes a growl, leaves the choir"],
      ["Year 1, fourth", "1", "3", "Rising from the pew"],
      ["Year 2, first", "1", "4", "Loses the line when reading. First neurologist, ropinirole"],
      ["Year 2, second", "2", "6", "Levodopa 300 mg a day"],
      ["Year 2, third", "3", "9", "Second pair of new glasses"],
      ["Year 2, fourth", "3", "12", "Levodopa 600 mg a day"],
      ["Year 3, first", "4", "16", "“Like a rocket.” Third pair of glasses"],
      ["Year 3, second", "6", "22", "Bathroom, five staples in the scalp"],
      ["Year 3, third", "7", "29", "Levodopa 1,000 mg a day"],
      ["Year 3, fourth", "9", "38", "Broken wrist"]
    ],
    chart: { kind: "line", x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], series: [{ name: "Falls", y: [1, 1, 0, 1, 1, 2, 3, 3, 4, 6, 7, 9] }], yMin: 0, yMax: 10, ylab: "Falls in the quarter", xlab: "Quarter since the first fall", marks: [{ x: 11, label: "levodopa 1,000 mg" }] },
    note: "Thirty-five of the 38 falls were backward. After the dose went to 1,000 mg a day there were 7, then 9 falls a quarter."
  },
  {
    id: "levohx", phase: 2, title: "Levodopa: how much, for how long, and what it did",
    cols: ["Period", "Tablets", "Levodopa per day", "Weeks", "Effect"],
    rows: [
      ["22 to 20 months ago", "Ropinirole, up to 1 mg three times a day", "0 mg", "8", "Sleepy, no benefit"],
      ["20 to 14 months ago", "25/100, one tablet three times a day", "300 mg", "26", "None noticed"],
      ["14 to 5 months ago", "25/100, two tablets three times a day", "600 mg", "39", "None noticed"],
      ["5 months ago to today", "25/250, one tablet four times a day", "1,000 mg", "21", "None noticed"]
    ],
    chart: { kind: "line", x: [-22, -21, -20, -19, -18, -17, -16, -15, -14, -13, -12, -11, -10, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0], series: [{ name: "Dose", y: [0, 0, 300, 300, 300, 300, 300, 300, 600, 600, 600, 600, 600, 600, 600, 600, 600, 1000, 1000, 1000, 1000, 1000, 1000] }], yMin: 0, yMax: 1100, ylab: "Levodopa, mg a day", xlab: "Months before today" },
    note: "Taken at 08:00, 12:00, 16:00 and 20:00, half an hour before food; every refill on time. No nausea, no extra movements and no wearing off at any dose."
  }
],

historyIntro: "Ask a question to hear what he says. He answers slowly and exactly, and his wife Comfort fills the gaps. A + marks a question people often forget.",

history: [
  {
    id: "hx-why", g: "The falls", q: "What brings you here today?", syn: "reason for visit chief complaint why here operation surgery",
    a: "“They say there is an operation. A wire in the brain and a battery here.” He touches his collarbone. “The surgeon was very courteous. He says the neurologist must sign first.” Comfort: “I want him to stop falling. That is the only thing I came for.”"
  },
  {
    id: "hx-falls", g: "The falls", q: "Tell me about the falls", syn: "fall falling frequency how often describe circumstances forward direction last fall what happens when you fall",
    a: "“I go down two or three times in a month now.” Comfort: “The last one was Thursday, in the kitchen. He turned from the sink with a cup in his hand and he was on the floor. The cup did not even break.” Each time he can say exactly what he was doing: turning, reaching up, stepping back, getting up."
  },
  {
    id: "hx-first", g: "The falls", q: "What was the very first thing that went wrong, and when did it start?", syn: "how did it start very first symptom onset start started began beginning initial earliest when did it all start last healthy well",
    a: "“A fall. Three years ago this month. I stepped back off the curb to let a woman with a stroller pass, and then I was looking at the sky. I had just retired. I was a healthy man.” Comfort: “Then in the kitchen, reaching for the big pot. Then in church, getting up from the pew. Three before the year was out. We blamed the shoes.” Before that first fall there was no tremor, no slowness, no stiffness.",
    ev: ["h_fall_early"], extra: true
  },
  {
    id: "hx-catch", g: "The falls", q: "As he tips over, does he catch himself?", syn: "hands out protect arms reflex brace reach how does he fall backward tree plank",
    a: "Comfort: “He goes over like a tree. He does not even put his hands out.” Arthur: “I know that I am falling, and nothing answers.” Almost always backward.",
    ev: ["h_falls_backward"], extra: true
  },
  {
    id: "hx-warning", g: "The falls", q: "Any warning before a fall: dizzy, faint, a pounding heart?", syn: "syncope faint fainting pass out lightheaded dizziness vertigo palpitations black out loss of consciousness awake seizure",
    a: "“Nothing. The room does not turn and nothing goes dark. I hear everything until I land.” He has never passed out, and Comfort has never seen shaking or staring. Standing up quickly, a hot bath and a big meal make no difference.",
    ev: ["h_ok_orthost_hx"]
  },
  {
    id: "hx-chair", g: "The falls", q: "(To his wife) How does he get out of a chair?", syn: "rise rising stand up get up sit down impulsive rocket",
    a: "“He gets up like a rocket. No hands, no waiting, and half the time he comes straight back down. I say, Arthur, count to three. He can count. He taught it for thirty-five years.” It began about a year ago.",
    ev: ["h_rocket"], extra: true
  },
  {
    id: "hx-worse", g: "The falls", q: "Is it worse than three months ago, or than last year?", syn: "progression progressive getting worse course tempo stepwise sudden change over time",
    a: "Comfort: “Every season a little worse. There was no bad night, no one week when it changed.” Arthur: “A curve, not a step.”"
  },
  {
    id: "hx-injury", g: "The falls", q: "Have you been hurt?", syn: "injuries injured head injury hit head fracture broken wrist bruise staples bleeding",
    a: "“The wrist, last month.” He got out of bed, went back against the dresser and broke the left one. The cast came off three days ago. Nine months ago he had five staples in the back of the head after a fall in the bathroom. Comfort: “And bruises. Always behind.” The head CT last month showed no bleeding.",
    ev: ["h_fracture"]
  },
  {
    id: "hx-count", g: "The falls", q: "Does anybody keep count?", syn: "number of falls how many falls calendar diary total graph",
    a: "Comfort: “I put a cross on the kitchen calendar.” Arthur takes a folded sheet of graph paper from his jacket. “I plotted them by quarter. One, one, none, one. Then one, two, three, three. This year four, six, seven, nine. It is not a line, Doctor. It curves.” Thirty-eight falls, and no sudden jump from one quarter to the next.",
    ev: ["h_stepwise_no"], extra: true
  },
  {
    id: "hx-tried", g: "The falls", q: "What has been tried?", syn: "treatment tried physical therapy physiotherapy exercise cane walker stick before helped big steps",
    a: "A walking stick, which he carries and does not lean on. Six weeks of exercises. “They taught me to take big steps. I already take big steps.” A balance class at the senior center, until he fell there. And the tablets, raised twice. He went on falling."
  },

  {
    id: "hx-side", g: "Movement", q: "Which side was affected first?", syn: "one side asymmetry asymmetric unilateral left right arm swing",
    a: "“Neither. The other neurologist asked that too, and I disappointed him.” Comfort agrees: no dragging foot, no arm that hangs still.",
    ev: ["h_symmetric_onset"]
  },
  {
    id: "hx-tremor", g: "Movement", q: "Any shaking? Do your feet ever stick to the floor?", syn: "tremor shake trembling freezing freeze stuck glued hesitation",
    a: "“No shaking. Never.” His feet do not stick in doorways, in elevators or when he sets off. Comfort: “Starting is not the trouble. Stopping is the trouble.”",
    ev: ["h_no_tremor", "h_no_freezing"]
  },
  {
    id: "hx-slow", g: "Movement", q: "What has become slow or difficult?", syn: "slowness stiffness stiff bradykinesia dressing handwriting writing micrographia fine motor turn over in bed",
    a: "“Speaking. Buttons. Turning over in bed.” His handwriting is small. “It does not shrink as I go. It begins small and it remains small.” Comfort: “His hands are quick. Quick, and nothing gets done.”",
    ev: ["h_writing_small_even"]
  },
  {
    id: "hx-neck", g: "Movement", q: "Neck pain, numb or clumsy hands, electric feelings down the back?", syn: "stiffness rigidity numbness tingling weakness arm leg electric shock lhermitte cord myelopathy",
    a: "“The neck is stiff, like a collar one size too small. It does not hurt.” No numbness, no electric feelings, no weak leg. He does not drop things.",
    ev: ["h_no_cord_sx"]
  },

  {
    id: "hx-read", g: "Eyes, voice and food", q: "What happens when you read?", syn: "vision visual sight double vision diplopia blurred blurry reading glasses focus eyes trouble seeing",
    a: "“I finish a line and I cannot find the next one. So I read the same line again, like a boy who is being punished.” It began two years ago. Three new pairs of glasses have not helped; the last pair has the reading part at the bottom. Now and then the print is double, one line on top of the other. He has no trouble with the wall clock or the television.",
    ev: ["h_reading"], extra: true
  },
  {
    id: "hx-stairs", g: "Eyes, voice and food", q: "Stairs: which is worse, up or down?", syn: "trouble with stairs steps downstairs looking down look down downgaze",
    a: "“Down. Going up, I see the step. Going down, I cannot find my feet.” Comfort walks down in front of him, facing him, one hand on his chest. Thirteen stairs, morning and night.",
    ev: ["h_stairs"], extra: true
  },
  {
    id: "hx-light", g: "Eyes, voice and food", q: "Does light bother you? Are your eyes dry?", syn: "photophobia light sensitivity sensitive burning watering red eyes sunglasses blinking dry",
    a: "Comfort: “He wears dark glasses in my kitchen.” Bright light hurts, and by evening his eyes burn and water. He had not mentioned it to anyone. “I took it for a matter for the optician.”",
    ev: ["h_photophobia"], extra: true
  },
  {
    id: "hx-voice", g: "Eyes, voice and food", q: "When did the voice change?", syn: "speech slurred hoarse dysarthria quiet talking singing choir telephone",
    a: "Comfort: “Two and a half years ago. He sang bass. They moved him from the front row to the back, and then he stopped going.” Arthur: “Now it is a growl.” On the telephone people ask him to repeat himself, or ask whether he is angry.",
    ev: ["h_voice_early"]
  },
  {
    id: "hx-tie", g: "Eyes, voice and food", q: "How is he at the table? What do his shirts look like after dinner?", syn: "eat eating meals food messy spills plate clumsy clothes stain dinner diet",
    a: "Comfort: “I have thrown away four ties.” He leaves what is on the near half of the plate, and the soup lands on his shirt. “He looks at me. He does not look at the spoon.” It started around the time the voice changed.",
    ev: ["h_food_spill"], extra: true
  },
  {
    id: "hx-swallow", g: "Eyes, voice and food", q: "Any coughing or choking? Have you lost weight?", syn: "dysphagia choke cough swallow swallowing weight loss appetite pneumonia aspiration drink eat eaten eating food meal goes down the wrong way",
    a: "Water makes him cough once or twice a week. Rice and dry chicken take a long time; dinner lasts forty-five minutes. He weighed 76 kg two years ago and 73 kg this morning. No pneumonia.",
    ev: ["h_dysphagia"]
  },
  {
    id: "hx-fast", g: "Eyes, voice and food", q: "Does he eat too fast, or overfill his mouth?", syn: "eating speed fast quickly rush stuff stuffs stuffing fill fills full mouth mouthful gulp gulps big bites next bite chew chewing table manners",
    a: "Comfort: “The next forkful goes in before the last one is down. He does not notice. I do.” The meal is long all the same: he chews and chews."
  },

  {
    id: "hx-memory", g: "Thinking, mood and sleep", q: "How is your thinking?", syn: "memory forget forgetful cognition confusion confused concentrate dementia names lost",
    a: "“The answer comes. It comes late.” He does the church accounts in his head and they balance. Comfort: “He remembers everything, above all what I said twenty years ago. But you ask him a question and you have time to boil the water.” He does not get lost or lose words.",
    ev: ["h_slow_not_forgetful"]
  },
  {
    id: "hx-apathy", g: "Thinking, mood and sleep", q: "(To his wife, alone) Does he still start things by himself?", syn: "motivation initiative personality behavior behaviour character interest withdrawn apathy apathetic changed",
    a: "“No. I have not told him that I notice.” He used to be up at five with the newspaper. Now he sits until somebody says what comes next, and then he enjoys it. “He is not sad. It is as if somebody else has to turn the key.”",
    ev: ["h_apathy"], extra: true
  },
  {
    id: "hx-alone", g: "Thinking, mood and sleep", q: "(To his wife, alone) You asked for five minutes. What is on your mind?", syn: "mrs mensah comfort wife private talk alone concerns tell me mind worries worried worry afraid said in front of him secret",
    a: "She closes the door. “He is not the man I married, and he is not unhappy. He sits. He laughs at the wrong moment. Is that also Parkinson’s?” Then, more quietly: “I catch him, Doctor. One day I will not be quick enough.”",
    extra: true
  },
  {
    id: "hx-laugh", g: "Thinking, mood and sleep", q: "Does he ever laugh or cry when it does not fit?", syn: "laughing crying tears emotional pseudobulbar inappropriate personality behavior outbursts",
    a: "Comfort: “He laughed at my brother’s funeral. Out loud. He was ashamed for a week.” For about a year he has also wept at advertisements, for a few seconds, most days. Arthur: “It comes out by itself. I do not feel what my face is doing.”",
    ev: ["h_pba"], extra: true
  },
  {
    id: "hx-vh", g: "Thinking, mood and sleep", q: "Do you see things that are not there? Are there good hours and bad hours?", syn: "hallucinations hallucinate visions psychosis fluctuations fluctuate good days bad days spells",
    a: "“No visitors.” No visions, no sense of someone in the room, no spells of staring or muddle. Comfort finds him the same at ten in the morning and at ten at night.",
    ev: ["h_no_vh"]
  },
  {
    id: "hx-mood", g: "Thinking, mood and sleep", q: "How is your mood?", syn: "depression depressed sad anxiety anxious suicidal suicide hopeless",
    a: "“People ask why I look startled, or cross. I am neither. I am worried about my wife’s back, because she is the one who catches me.” He eats, he looks forward to Saturdays, and he has no thoughts of ending his life."
  },
  {
    id: "hx-fear", g: "Thinking, mood and sleep", q: "What are you most afraid of?", syn: "afraid fear scared worry worried concerns",
    a: "“Not of falling. One gets used to the floor.” He looks at Comfort. “That one day I go over and she is under me.”",
    extra: true
  },
  {
    id: "hx-sleep", g: "Thinking, mood and sleep", q: "How do you sleep?", syn: "insomnia sleeping night awake tired daytime sleepiness restless legs",
    a: "Asleep at ten, awake at three, and then he lies there doing sums. He has not dozed in the day since the first tablets were stopped. His legs do not bother him. “Comfort sleeps less than I do. She listens for my feet.”"
  },
  {
    id: "hx-rbd", g: "Thinking, mood and sleep", q: "Does he shout, punch or kick in his sleep, as if acting out a dream?", syn: "dream enactment acting out dreams nightmares REM sleep behavior kicking punching shouting",
    a: "Comfort: “Forty-two years in the same bed, and he has never once hit me.” No shouting, no fighting, no falling out of bed in a dream.",
    ev: ["h_no_rbd"], extra: true
  },
  {
    id: "hx-smell", g: "Thinking, mood and sleep", q: "How is your sense of smell?", syn: "anosmia hyposmia smelling taste nose odor",
    a: "“From upstairs I can tell you when the onions are burning.” Comfort: “And he does tell me.” Food tastes as it always did.",
    ev: ["h_normal_smell"], extra: true
  },

  {
    id: "hx-bladder", g: "Bladder and breathing", q: "Bladder, bowels and, if I may ask, erections?", syn: "incontinence urgency urine urinary urinate constipation erectile dysfunction impotence sexual autonomic",
    a: "Dry by day and by night, up once, no hurry, a good stream. Bowels every day. Erections “as one expects at my age, thank you”, and no sudden loss in the years before the falls.",
    ev: ["h_bladder_ok"]
  },
  {
    id: "hx-breath", g: "Bladder and breathing", q: "Any trouble with your breathing? Fever, cough with phlegm?", syn: "breathing shortness of breath dyspnea infection chest",
    a: "“No. I can climb the stairs. It is the coming down.” No fever, no phlegm, no chest infection this year."
  },
  {
    id: "hx-stridor", g: "Bladder and breathing", q: "(To his wife) A high-pitched noise when he breathes in at night? Pauses?", syn: "snoring snore apnea noisy breathing stridor",
    a: "“He snores a little on his back. No whistle, and he does not stop. I would know. I am awake.”",
    ev: ["h_no_stridor"], extra: true
  },

  {
    id: "hx-meds", g: "The tablets", q: "What do you take every day?", syn: "medications medicines drugs list pills allergies taking doses home",
    a: "Comfort has a typed list in her handbag. Carbidopa/levodopa 25/250, one tablet four times a day. Amlodipine 5 mg in the morning for blood pressure. Atorvastatin 20 mg at night. Acetaminophen some evenings for the wrist. No drug allergies."
  },
  {
    id: "hx-levo", g: "The tablets", q: "Did levodopa ever help, even for an hour?", syn: "levodopa sinemet response respond benefit effect carbidopa tablets help",
    a: "“No. I have tried to be fair to it. One hour after, two hours after, I am the same man.” Comfort: “First three a day, then six, then the big ones. The doctor kept saying, we are not there yet.” That is 300, then 600, then 1,000 mg a day, the last for five months. Once they left the box at home for a whole day at Abena’s, and nobody noticed.",
    ev: ["h_levo_none"]
  },
  {
    id: "hx-levotime", g: "The tablets", q: "Walk me through a day of tablets: what time, with what food?", syn: "what time do you take levodopa take it with food before after meals timing adherence compliance missed doses protein schedule empty stomach",
    a: "“Eight, twelve, four and eight. Comfort put the alarm in my telephone. Half an hour before food, with water, because the leaflet says that meat quarrels with it.” She fills the box on Sundays, and it is empty on Saturday night. Today’s first tablet went down at eight.",
    ev: ["h_levo_none"], extra: true
  },
  {
    id: "hx-levoside", g: "The tablets", q: "Nausea, dizziness, extra movements, wearing off before the next dose?", syn: "nausea from levodopa sick vomiting side effects dyskinesia fluctuations off time on time",
    a: "None of these, even on the highest dose. No twisting or fidgeting, no dip before the next tablet.",
    ev: ["h_no_dyskinesia"]
  },
  {
    id: "hx-ropin", g: "The tablets", q: "What did you take before levodopa?", syn: "ropinirole requip dopamine agonist earlier drug previous medicines gambling impulse",
    a: "Ropinirole, worked up to 1 mg three times a day, for about two months. Comfort: “He fell asleep at my sister’s table with the fork in his hand.” It did nothing for the walking and was stopped twenty months ago, when levodopa was started. No gambling, no spending, no other new appetites."
  },
  {
    id: "hx-blockers", g: "The tablets", q: "Ever a medicine for nausea, stomach, vertigo or nerves: metoclopramide, prochlorperazine, haloperidol?", syn: "reglan antipsychotic antipsychotics dopamine blocker neuroleptic exposure lithium valproate",
    a: "“Never.” Comfort goes down her list: no stomach or sickness drug, no antipsychotic, no lithium, no valproate. None in hospital either.",
    ev: ["h_no_antipsychotic"], extra: true
  },
  {
    id: "hx-otc", g: "The tablets", q: "Anything from the shelf, the market or a friend: sleeping tablets, cold remedies, herbs, teas?", syn: "over the counter otc supplements herbal sleeping pill diphenhydramine benadryl take anything without a prescription nonprescription pharmacy drugstore sleep aid",
    a: "“No,” says Arthur. “Yes,” says Comfort. “The sleeping tablets.” It is diphenhydramine 25 mg, two or three nights a week for the last four months. Also ginger and hibiscus tea. Soursop he ate as fruit, as a boy in Kumasi, never as a tea.",
    extra: true
  },

  {
    id: "hx-pmh", g: "Background", q: "Other illnesses, operations, strokes?", syn: "past medical history medical problems conditions surgeries diabetes hypertension cancer heart",
    a: "High blood pressure since he was 55, well controlled. A hernia repaired at 50. No stroke, no warning stroke, no diabetes, no irregular heartbeat, no meningitis or encephalitis, no cancer.",
    ev: ["h_vasc_low"]
  },
  {
    id: "hx-fam", g: "Background", q: "Anyone in the family with Parkinson’s, falls, dementia, or a stroke when young?", syn: "family history relatives parents siblings inherited genetic hereditary anything similar",
    a: "“My father died of a stroke at seventy-four. My mother was ninety-one, and she corrected my grammar that same week.” Four brothers and sisters, all on their feet. No parkinsonism, dementia, ataxia or motor neuron disease. His parents were not related.",
    ev: ["h_family_neg"]
  },
  {
    id: "hx-work", g: "Background", q: "What was your work? Metals, solvents, pesticides? Tobacco, alcohol?", syn: "occupation job exposure toxins chemicals smoking drink drugs social history",
    a: "“Mathematics. Eight years in Kumasi and twenty-seven here, and five in a taxi in between while I earned the certificate.” No welding, solvents, pesticides or carbon monoxide. Never smoked. A beer at weddings. No boxing, no crashes, no blows to the head before the falls began.",
    ev: ["h_no_toxin"]
  },
  {
    id: "hx-home", g: "Background", q: "Tell me about the house, and who lives in it", syn: "who is at home with you lives living situation support alone wife help helps bathroom stairs normal day",
    a: "Two floors, thirteen stairs with a rail on one side, bedroom and bathroom at the top, two loose rugs that belonged to Comfort’s mother. Comfort is 66 and sews at home. Their daughter Abena is an hour away in Hartford."
  },
  {
    id: "hx-drive", g: "Background", q: "Are you still driving?", syn: "drive car accident stop driving license keys",
    a: "“Only to church and to the library. Eight minutes.” Comfort looks at the floor. “He took the mirror off in the garage. Twice.” The surgeon had not been told.",
    extra: true
  },
  {
    id: "hx-gut", g: "Background", q: "Fevers, diarrhea, joint pains, travel?", syn: "infection fever weight joint rash whipple tropical",
    a: "None. He was last in Kumasi four years ago, for a wedding, and stayed well. Malaria as a child. No diarrhea, no swollen joints, no night sweats.",
    ev: ["h_no_systemic"], extra: true
  },
  {
    id: "hx-told", g: "Background", q: "What have you been told about this illness, and what do you make of it?", syn: "understand understanding diagnosis explain told believe think is wrong with you",
    a: "“That it is Parkinson’s. I have read two books about it. The man in the books trembles and shuffles. I do neither, so I thought that I had read them badly.”",
    extra: true
  },
  {
    id: "hx-expect", g: "Background", q: "What do you expect from the operation?", syn: "expectations surgery stimulation dbs goal of the operation",
    a: "“That I stop falling. The surgeon spoke of tremor and of good hours and bad hours. I have neither. I did not like to interrupt him.”",
    extra: true
  },
  {
    id: "hx-hope", g: "Background", q: "If one thing could get better, what should it be?", syn: "goals what matters most wish want important priorities",
    a: "“Saturdays.” On Saturdays he teaches algebra to his granddaughter Efua, who is thirteen. “I would like to stand up, go to the board and come back without my wife holding my belt.” A long pause. “And I would like to know what this is.”",
    extra: true
  },

  {
    id: "hx-abena", g: "Other people, other records", q: "(Call his daughter) You are a nurse. What do you see?", syn: "daughter collateral opinion observe",
    a: "Abena, in her car after a night shift: “My Parkinson patients shuffle. My father charges. I have been saying it for a year.” And: “He looks past his plate. He laughs when nothing is funny. That is not him.” She wants to know whether it runs in the family. “Not today. When you are sure.”",
    ev: ["h_rocket"], extra: true
  },
  {
    id: "hx-pharm", g: "Other people, other records", q: "(Call the pharmacy) What has he actually picked up?", syn: "pharmacist refill refills fills records",
    a: "The pharmacist reads it out. Carbidopa/levodopa 25/250, 120 tablets, five fills, each on time. Ropinirole last filled 21 months ago. No metoclopramide, prochlorperazine, promethazine or antipsychotic in ten years. “And a sleep aid on the loyalty card, three boxes in four months.”",
    ev: ["h_levo_none", "h_no_antipsychotic"], extra: true
  },
  {
    id: "hx-ems", g: "Other people, other records", q: "What does the ambulance sheet from last month say?", syn: "paramedic emergency department run sheet",
    a: "“06:47, found sitting on bedroom floor. GCS 15. Rose from bed, fell backward against dresser. No trip, no LOC, no chest pain. Wife: ‘He goes over like a tree.’ BP 146/84 seated, 142/82 standing. HR 78 regular. SpO2 98%. Glucose 104. Left wrist swollen, tender.”",
    ev: ["h_ok_orthost_hx"]
  },
  {
    id: "hx-oldneuro", g: "Other people, other records", q: "What did the first neurologist examine, and what was measured on the first scan?", syn: "previous neurologist old note outside records previous exam first mri",
    a: "The note from 22 months ago says: “Masked face, soft voice, symmetric rigidity, no tremor. EOMI, follows finger.” It has no word about fast eye movements, and the pull test was “deferred, room too small”. The brain MRI of the same month was read as “age-appropriate”. Nothing on it was measured.",
    extra: true
  },
  {
    id: "hx-dat", g: "Other people, other records", q: "What exactly does the DaT report say?", syn: "dopamine transporter spect datscan result",
    a: "“Abnormal study. Reduced uptake in both striata. Findings consistent with Parkinson disease.” It does not say which parts of the striatum are affected, or what else can look like this. The referral has turned “consistent with” into “confirms”."
  }
],

examIntro: "Choose a maneuver to see the finding. On the first day he was examined 85 to 115 minutes after his morning levodopa. A + marks an extra maneuver an expert would add.",

exam: [
  {
    group: "General examination",
    items: [
      {
        id: "ge-gen", m: "General look, from the door", syn: "appearance general inspection look observe",
        f: "Tall, thin man in a pressed shirt and a navy tie with a fresh stain. Sits very upright, chin a little up, and looks surprised. Answers after a pause of two or three seconds, correctly. His wife’s hand is on the back of his belt.",
        why: "Look before you touch. The stoop, the shuffle and the shaking hand that the word on the referral promises are not there."
      },
      {
        id: "ge-ortho", is: "orthostatics", m: "Blood pressure and pulse: lying for 5 minutes, then standing at 1 and 3 minutes", syn: "orthostatic orthostatics vitals postural hypotension", f: "At 3 minutes the pressure is 4/2 mmHg lower than lying. No symptoms.", table: "ortho", ev: ["e_bp_ok"],
        why: "Orthostatic hypotension is a sustained fall of at least 20 systolic or 10 diastolic within 3 minutes of standing[@Freeman2011]. His is 4/2. Pressure is not why he falls, and the autonomic failure that would point to multiple system atrophy is missing."
      },
      {
        id: "ge-head", m: "Scalp and skull", syn: "head trauma wound scar", f: "Healed 4 cm scar over the occiput with a yellowing bruise beside it. No step in the bone.", abn: true,
        why: "All the marks are at the back. People who trip land on hands, knees or face."
      },
      { id: "ge-neck", m: "Carotid arteries, thyroid, neck turned by himself", syn: "carotid bruit range of motion lhermitte", f: "No bruits. Thyroid not enlarged. Turns his head about 50 degrees to each side, slowly, without pain. Bending the neck forward gives no electric feeling.", why: "Narrowed carotid arteries cause strokes, not backward falls. A duplex scan would not answer a question here." },
      { id: "ge-heart", m: "Heart", syn: "cardiac auscultation rhythm", f: "Regular, 72 a minute, no murmur.", why: "An irregular pulse would raise fainting and small strokes." },
      { id: "ge-lungs", m: "Lungs", syn: "chest auscultation breath sounds", f: "Clear to both bases.", why: "Record a clean chest now. It is the baseline for the day he swallows the wrong way." },
      {
        id: "ge-abd", m: "Abdomen, with liver and spleen", syn: "belly hepatosplenomegaly splenomegaly", f: "Soft. Liver and spleen not enlarged.", ev: ["e_no_organomegaly"],
        why: "A large spleen in someone with a gait and eye-movement disorder raises a lipid storage disease such as Niemann-Pick type C, a rarity at his age[@Patterson2012]."
      },
      { id: "ge-skin", m: "Skin and joints", syn: "rash bruises", f: "No rash, no swollen joints. Old bruises over both elbows and the sacrum.", why: "The bruises sit where a man lands who does not put out his hands." },
      {
        id: "ge-wrist", m: "Left wrist, splint off", syn: "fracture hand arm", f: "A little swollen, tender over the distal radius. Fingers move fully; sensation and capillary refill normal. The joint is not moved by the examiner today (fracture day 31).", abn: true,
        why: "Write down what the wrist limits: tone at the wrist, grip against force and the brachioradialis reflex on the left. It does not limit finger taps."
      },
      {
        id: "ge-smell", m: "Smell: coffee, then soap, eyes closed, one nostril at a time", syn: "olfaction cranial nerve one smell test nose", f: "Names both on each side, without being offered choices.", ev: ["h_normal_smell"], extra: true,
        why: "Loss of smell is common in Parkinson disease and often precedes the first motor sign by years. A coffee jar is a crude test, but a clear yes counts."
      }
    ]
  },
  {
    group: "Thinking and language",
    items: [
      {
        id: "ms-orient", m: "Orientation, digits, serial sevens", syn: "mental status attention alert concentration digit span", f: "Knows the date, the place and why he is here. Seven digits forward, four backward. From 100 down to 65 in sevens without a mistake, faster than the examiner can check.",
        why: "Slow to begin, not confused."
      },
      {
        id: "ms-moca", is: "moca", m: "Montreal Cognitive Assessment (MoCA), part by part", syn: "cognitive screen cognition mental status memory test mini-mental mmse", f: "22 of 30, in English, the language he taught in.", table: "moca", abn: true, ev: ["e_moca"],
        why: "Read the parts, not the sum. He loses points on trails, cube, clock hands, tapping, letter search and free recall, and finds all five words with a cue. That is a frontal, slow-retrieval pattern. Rapid forgetting that cues do not repair would point to Alzheimer disease."
      },
      {
        id: "ms-fluency", m: "Words beginning with F in 60 seconds", syn: "verbal fluency letter fluency frontal", f: "Five: fish, father, fraction, function, five. Then half a minute of silence, although he is plainly still searching. With A he finds 6, with S 4.", abn: true, ev: ["e_fluency"],
        why: "A teacher of 35 years should find many more. Searching for words by letter is one of the quickest tests of the frontal lobes and their loops through the basal ganglia."
      },
      { id: "ms-animals", m: "Animals in 60 seconds", syn: "category fluency semantic fluency", f: "Eleven.", abn: true, why: "Low, but twice the letter score. Naming within a category leans more on the temporal lobes." },
      {
        id: "ms-twi", m: "The letter test again in Twi, his first language, with his wife counting", syn: "interpreter language fluency", f: "Six words beginning with K.", abn: true, ev: ["e_fluency"], extra: true,
        why: "So the low score is not a matter of English. Ask every patient which language they think in."
      },
      { id: "ms-lang", m: "Naming, repetition, understanding, grammar", syn: "aphasia speech comprehension", f: "Names 10 of 10 drawings, repeats long sentences, follows three-step commands. Grammar normal, no groping for sounds.", ev: ["e_lang_ok"], why: "Lost grammar or groping for sounds can be the first sign of a degenerative disease of the frontal lobes." },
      {
        id: "ms-luria", m: "Fist, edge, palm: six rounds with each hand", syn: "three-step hand sequence frontal motor sequencing", f: "Right for three rounds, then he loses the order and repeats the fist. The same with the left hand.", abn: true, ev: ["e_frontal_tasks"],
        why: "Strength and understanding are fine; the order of the steps falls apart. That is a frontal sign."
      },
      {
        id: "ms-gonogo", m: "“Tap once when I tap once. Do not tap when I tap twice.”", syn: "go no-go inhibition frontal", f: "Repeats the rule correctly, then breaks it in 3 of 10 trials, and shakes his head at himself each time.", abn: true, ev: ["e_frontal_tasks"],
        why: "He knows the rule and cannot hold back the hand. The same loss of braking gets him out of the chair before he is ready."
      },
      {
        id: "ms-clap", m: "“Clap three times, as fast as you can, like this.”", syn: "applause sign clapping frontal", f: "Seven claps. Shown and asked again: six.", abn: true, ev: ["e_applause"],
        why: "More than three is the applause sign: a program that starts and does not stop. It is a frontal sign, not a signature. It also turns up in frontotemporal dementia, corticobasal syndrome and Alzheimer disease[@Luzzi2011 @Schonecker2019]."
      },
      { id: "ms-fab", m: "Frontal assessment battery, added up", syn: "frontal lobe executive function fab", f: "11 of 18.", table: "fab", abn: true, ev: ["e_frontal_tasks"], extra: true, why: "The points are lost on letter search, order and stopping. He does not grasp the examiner’s hand, which would be the most worrying error." },
      {
        id: "ms-objects", m: "Pen, paper and a cup placed in front of him without a word", syn: "utilization behavior frontal", f: "Picks up the pen and begins to write. Stops when asked, and apologizes.", abn: true, ev: ["e_frontal_tasks"], extra: true,
        why: "Using an object only because it is there is a mild loss of frontal control. Think of it when he reaches for a hot pan."
      },
      {
        id: "ms-praxis", m: "“Show me how you comb your hair, hammer a nail.” Then copy my hand, each side", syn: "apraxia praxis pantomime gestures alien limb imitate", f: "Exact with both hands. Copies four meaningless hand positions on each side.", ev: ["e_no_apraxia"],
        why: "Apraxia of a limb, above all on one side, would point to corticobasal syndrome[@Armstrong2013]."
      },
      {
        id: "ms-affect", m: "Does the face match the mood?", syn: "mood emotional lability pseudobulbar laughing crying", f: "Speaking of Efua he weeps for about ten seconds, then says calmly, “That was not sadness.” Later he laughs once and cannot say why.", abn: true, ev: ["h_pba"], extra: true,
        why: "Laughing or crying that does not fit the feeling (pseudobulbar affect) comes from a lost brake between the frontal lobes and the brainstem. It is not depression, and it can be treated."
      }
    ]
  },
  {
    group: "Eyes: rest, reach and speed",
    items: [
      {
        id: "ey-card", m: "Near card held at eye level, then lowered to his lap", syn: "visual acuity near vision reading eyesight", f: "At eye level 20/25 with each eye. Lowered to his lap he loses it, and folds his whole trunk forward to find it.", abn: true, ev: ["e_down_range"], extra: true,
        why: "The glasses were never the problem. He can see the page. He cannot get his eyes to it."
      },
      { id: "ey-fields", m: "Visual fields, and touch or sight on both sides at once", syn: "confrontation neglect extinction hemianopia", f: "Full in each eye. Sees fingers move in the lower field at once, but does not look down at them. No neglect.", why: "The picture arrives. The movement does not follow." },
      {
        id: "ey-pupils", m: "Pupils: light, dark, near", syn: "light reflex accommodation perrl", f: "3 to 2 mm, equal, brisk to light and to a near target.", ev: ["e_pupils_ok"],
        why: "Pressure on the back of the midbrain, from a pineal tumor or hydrocephalus, also stops vertical gaze, but it usually spoils the reaction to light and spares the reaction to near. His pupils are normal."
      },
      { id: "ey-fundi", m: "Optic discs", syn: "fundoscopy ophthalmoscope papilledema optic nerve", f: "Sharp margins, venous pulsations seen, no swelling.", why: "Swollen discs would mean raised pressure and an urgent scan." },
      {
        id: "ey-blink", m: "Count the blinks in one minute of conversation; look at the lids", syn: "blink rate lid retraction stare", f: "Four. A thin line of white shows above each iris.", abn: true, ev: ["e_blink_low"],
        why: "Rare blinking explains the burning eyes. It does not help you choose a diagnosis, because blinking is reduced in Parkinson disease too."
      },
      { id: "ey-lids", m: "“Shut your eyes tight. Now open.” Ten times", syn: "eyelid opening apraxia blepharospasm eye closure ptosis open eyelids", f: "Opens at once, ten times out of ten. No spasm of the lids.", extra: true, why: "Worth recording today. Lids that will not open can come later, and they can be treated." },
      {
        id: "ey-fix", m: "“Look at my nose.” Watch the eyes for ten seconds", syn: "fixation square wave jerks steady gaze", f: "They do not rest. Five times both eyes jump a little to one side, pause, and jump back.", abn: true, ev: ["e_swj"],
        why: "These are square-wave jerks. A few are normal and they are common in Parkinson disease, so count them and go on. The next tests carry more weight.",
        anim: { kind: "eyes", opts: { lesion: HIS_EYES, gaze: "still", speed: 1 }, label: "Animation · steady gaze", title: "His eyes, looking at your nose" }
      },
      {
        id: "ey-pursuit", m: "“Follow my finger,” slowly, side to side and then down", syn: "smooth pursuit extraocular movements eom eye movements h test", f: "Side to side full, in small steps. Downward he follows for about 70% of the way and stops.", abn: true, ev: ["e_down_range"],
        why: "In most charts “EOMI” means this test and no other. Following can look nearly normal while the fast system is already failing."
      },
      {
        id: "ey-hsacc", m: "“My left hand. My right hand.” Fast looks from side to side, on command", syn: "horizontal saccades sideways fast eye movements", f: "Quick in both directions and all the way, with one small catch-up step. Both eyes arrive together.", ev: ["e_horiz_ok"],
        why: "Fast looks to the side are driven from the pons. They are the yardstick for the next test.",
        anim: { kind: "eyes", opts: { lesion: HIS_EYES, gaze: "sides" }, label: "Animation · fast looks to the sides", title: "His eyes, looking from side to side" }
      },
      {
        id: "ey-vsacc", m: "“Up. Down.” Fast looks at a flicking finger, head held still", syn: "vertical saccades downward saccades upgaze downgaze quick fast eye movements move your eyes up and down look up look down", f: "You can watch the eyes travel. Up is a little slow. Down is clearly slow, takes close to a second and gives out before the target.", abn: true, ev: ["e_vert_sacc_slow"],
        why: "A normal fast look is over before you can see it move: you see where it began and where it ended. If you can see it on the way, it is slow. Ask for a jump to a target, not for following.",
        anim: { kind: "eyes", opts: { lesion: HIS_EYES, gaze: "updown" }, label: "Animation · fast looks up and down", title: "His eyes, looking up and down" }
      },
      {
        id: "ey-range", m: "How far up, and how far down, on command", syn: "range of eye movements ocular motility range of motion of the eyes extraocular movements eom gaze palsy vertical gaze limitation", f: "Down to about 70% of the full range. Up to about 85%.", abn: true, ev: ["e_down_range"],
        why: "Some loss of upgaze is allowed with age. Loss of downgaze is not.",
        anim: { kind: "exam", opts: { lesion: HIS_EYES, auto: true }, label: "Animation · all his eye movements", title: "His eye movements" }
      },
      {
        id: "ey-path", m: "The path of the eyes on the way down", syn: "round the houses curved", f: "Not a straight line. Both eyes bow out to the side and come back, as if walking around something.", abn: true, ev: ["e_vert_sacc_slow"], extra: true,
        why: "The sideways part of the movement runs at normal speed and the vertical part lags behind, so the path bends."
      },
      {
        id: "ey-doll", m: "He keeps his eyes on my nose while I tip his head slowly back", syn: "dolls head oculocephalic vestibulo-ocular reflex vor tilt head back", f: "The eyes roll all the way down in their sockets, further than he can send them. It takes patience, because the neck resists.", abn: true, ev: ["e_vor_full"], extra: true,
        why: "The balance system can still drive the eyes to a place his will cannot. So the muscles, the nerves and their nuclei work, and the fault lies above them.",
        anim: { kind: "rig", opts: { scene: "face", person: "park", blink: 4, stare: true, surprise: true, eyes: { R: EYE, L: EYE, vvel: 0.2, swj: { amp: 1.5 } }, tests: ["vertical", "dollv"], auto: true }, label: "Animation · on command, then with the head tipped", title: "His eyes, moved by his head" }
      },
      {
        id: "ey-okn", m: "A striped strip moved upward, then sideways", syn: "optokinetic nystagmus okn drum tape stripes", f: "Stripes going up: the eyes ride up with them and stay there; the quick flicks back down are missing. Stripes going sideways: normal flicks in both directions.", abn: true, ev: ["e_vert_sacc_slow"], extra: true,
        why: "The strip asks for a dozen fast looks in ten seconds without asking the patient for anything. It is the easiest way to show the difference to a room."
      },
      {
        id: "ey-conv", m: "Follow my finger in to your nose", syn: "convergence near", f: "The eyes let go of it at 20 cm.", abn: true, ev: ["e_convergence"],
        why: "Weak convergence is common with age and in every parkinsonism. It adds to the trouble with reading and proves nothing."
      },
      { id: "ey-align", m: "Cover each eye in turn; look for nystagmus in every direction", syn: "cover test strabismus nystagmus", f: "Straight at distance, a small outward drift at near. No nystagmus, no overshoot.", ev: ["e_no_nystagmus"], why: "Nystagmus or overshooting looks would send you to the cerebellum." }
    ]
  },
  {
    group: "Face, voice and throat",
    items: [
      {
        id: "cn-face", m: "Face at rest and in conversation", syn: "facial expression masked facial weakness smile hypomimia", f: "Forehead creased, brows up, a look of mild surprise that stays whatever the subject. Little movement around the mouth. Full, equal smile on request.", abn: true, ev: ["e_face_surprised"],
        why: "In Parkinson disease the face tends to go smooth. His is held in folds: that is muscle tone, not expression."
      },
      { id: "cn-5-8", m: "Feeling in the face, jaw strength, hearing", syn: "facial sensation trigeminal jaw hearing", f: "Light touch equal in all three areas on both sides. Jaw strong. Hears rubbed fingers on both sides.", why: "Nothing here suggests a mass or a stroke lower in the brainstem." },
      {
        id: "cn-voice", m: "Count to twenty; hold an “ah” as long as you can", syn: "speech dysarthria listen stridor breathing noise loudness", f: "Low, strained and slow, a growl. A few words are unclear, the sentences are easy to follow. “Ah” for 9 seconds without a shake. No noise on breathing in.", abn: true, ev: ["e_voice_hypo"],
        why: "The voice of Parkinson disease is soft, flat and often hurried. His is harsh and slow as well, which adds spasticity to the softness."
      },
      { id: "cn-palate", m: "Palate, gag, tongue, shoulders", syn: "gag reflex tongue fasciculations accessory shrug", f: "Palate lifts evenly, gag brisk. Tongue strong, slow from side to side, no wasting or twitching. Shoulder shrug and head turning strong.", why: "Slow but strong: the command is at fault, not the muscle. Wasting and twitching would point to motor neuron disease." },
      { id: "cn-cough", m: "“Cough as hard as you can.”", syn: "cough strength", f: "Low and short.", abn: true, extra: true, why: "A weak cough cannot clear what a slow swallow lets through." },
      {
        id: "cn-water", is: "swallow-screen", m: "Three sips, then half a glass of water, while you listen", syn: "swallow swallowing water test dysphagia bedside", f: "Two swallows for each sip and a wet voice afterward. He does not cough.", abn: true, ev: ["h_dysphagia"], extra: true,
        why: "No cough does not mean safe. Only a swallow study can see liquid enter the airway in silence."
      }
    ]
  },
  {
    group: "Tone, hands and tremor",
    items: [
      { id: "mo-bulk", m: "Muscle bulk, twitching", syn: "atrophy wasting fasciculations", f: "Normal for his age. No fasciculations in arms, back or thighs.", why: "Wasting with twitching and brisk reflexes would point to motor neuron disease, another cause of falls." },
      {
        id: "mo-neck", m: "Nod and turn his head for him while he counts", syn: "neck rigidity axial tone stiffness", f: "Stiff through the whole range, 3 of 4, and held slightly back. Full flexion takes effort.", abn: true, ev: ["e_neck_axial"],
        why: "Compare the neck with the wrist. Stiffness that is greatest along the axis of the body, with loose limbs, is not the usual order in Parkinson disease."
      },
      {
        id: "mo-limbs", m: "Move elbows, right wrist and knees, first at rest, then while his other hand opens and closes", syn: "tone rigidity arms legs limb stiffness", f: "Only with the other hand working: a slight, even resistance, 1 of 4 in all four limbs. Right equals left.", abn: true, ev: ["e_limb_symm"],
        why: "Parkinson disease starts on one side and usually stays worse there. His limbs match."
      },
      { id: "mo-cog", m: "Slow circles at the elbow: ratchet or smooth?", syn: "cogwheel cogwheeling rigidity", f: "Smooth. No cogwheeling.", ev: ["e_no_cogwheel"], why: "The ratchet is stiffness with a tremor on top. He has no tremor to add." },
      { id: "mo-rest", m: "Hands in the lap, counting back from 100; then watch the hands while he walks", syn: "rest tremor resting pill rolling", f: "Still. No tremor of hands, legs, jaw or lips in two minutes, and none while walking.", ev: ["h_no_tremor"], why: "Sums and walking bring out a rest tremor that a quiet chair hides." },
      { id: "mo-act", m: "Arms held out for 20 seconds, then finger to nose: any tremor?", syn: "postural action kinetic tremor", f: "None on either side.", ev: ["h_no_tremor"], why: "A tremor that comes on with posture or reaching has other causes: essential tremor, drugs, an overactive thyroid." },
      {
        id: "mo-tap-r", m: "Finger taps, right hand: as wide and as fast as you can, 15 seconds", syn: "finger tapping bradykinesia decrement", f: "Small from the first tap, 2 to 3 cm, about four a second, and just the same at fifteen seconds. Asked for one big stretch, he opens to 9 cm.", abn: true, ev: ["e_tap_nodec"],
        why: "Small, fast and steady. In Parkinson disease the taps start larger, then slow down and fade. The hand can open wide, so it is the command that is small, not the muscle.",
        anim: { kind: "rig", opts: { scene: "hand", person: "park", side: "R", pattern: { base: "psp", name: "His taps" } }, label: "Animation · fifteen seconds of taps", title: "His right hand" }
      },
      { id: "mo-tap-l", m: "Finger taps, left hand, splint off", syn: "finger tapping bradykinesia decrement", f: "The same as the right: small, fast, no fading.", abn: true, ev: ["e_tap_nodec"], why: "The broken wrist does not explain it. The healthy side does exactly the same." },
      { id: "mo-rapid", m: "Open and close the fists; turn the hands over and back", syn: "hand opening closing pronation supination rapid alternating movements", f: "Slightly small and slightly slow on both sides, 1 of 4. No halts.", abn: true, why: "The same pattern as the taps, only milder: small on both sides, without fading." },
      { id: "mo-toes", m: "Toe taps, then heel stamps", syn: "foot tapping leg agility", f: "Slightly small on both sides, 1 of 4. No halts.", abn: true, why: "Look for one side that lags behind the other. Here neither does." },
      { id: "mo-power", m: "Strength, muscle by muscle (0 to 5)", syn: "power weakness motor strength", f: "Full wherever it could be tested.", table: "power", ev: ["e_power_ok"], why: "Weakness is not why he falls." },
      { id: "mo-drift", m: "Arms out, palms up, eyes closed", syn: "pronator drift levitation", f: "No drift. Neither arm wanders or floats up.", why: "An arm that floats up or acts by itself would point to the parietal lobe and corticobasal syndrome." },
      {
        id: "mo-write", m: "One sentence written three times, and a spiral", syn: "handwriting micrographia drawing", f: "Letters 2 mm high from the first word to the last word of the third line. The spiral is tight and smooth.", abn: true, ev: ["h_writing_small_even"], extra: true,
        why: "In Parkinson disease the letters tend to shrink along the line. His begin small and stay small, like the taps."
      },
      {
        id: "mo-jerks", m: "Flick the fingertips, clap behind him; look for jerks and fixed postures", syn: "myoclonus dystonia startle", f: "No jerks. No dystonic posture of a hand or foot.", ev: ["e_no_myoclonus"], extra: true,
        why: "Jerks set off by touch or a fixed posture in one hand would point to corticobasal syndrome or, with a fast course, to prion disease."
      }
    ]
  },
  {
    group: "Reflexes",
    items: [
      {
        id: "rf-table", m: "Tendon reflexes, side by side", syn: "deep tendon reflexes knee jerk jaw jerk hyperreflexia", f: "Brisk at the biceps, the knees and the jaw, equal on both sides.", table: "reflex", abn: true, ev: ["e_reflex_brisk"],
        why: "Brisk, equal reflexes with a brisk jaw jerk put the cause above the neck. Brisk limbs with a normal jaw jerk would call for a scan of the cervical cord."
      },
      { id: "rf-plantar", m: "Stroke the outer sole of each foot", syn: "babinski plantar", f: "The toes go down on both sides.", ev: ["e_reflex_brisk"], why: "Toes that go up would bring the corticospinal tract into the discussion." },
      { id: "rf-hoff", m: "Flick the middle fingertip (Hoffmann); jerk the ankle up and hold (clonus)", syn: "hoffmann clonus", f: "No Hoffmann sign on either side, no clonus.", ev: ["h_no_cord_sx"], why: "With full strength and nimble hands, this makes a squeezed cervical cord unlikely." },
      { id: "rf-prim", m: "Stroke the palm: does the hand grasp, does the chin twitch?", syn: "primitive reflexes palmomental frontal release", f: "No grasp. A small twitch of the chin on both sides.", extra: true, why: "The chin twitch (palmomental reflex) is common in healthy older people. A grasp would mean more." },
      { id: "rf-glab", m: "Tap lightly between the eyebrows, ten times", syn: "glabellar tap myerson", f: "He blinks at every tap.", abn: true, extra: true, why: "Healthy people usually stop after a few taps. The sign is seen in every parkinsonism and with age, so it settles nothing." }
    ]
  },
  {
    group: "Sensation and coordination",
    items: [
      { id: "se-touch", m: "Cotton wool and pin, limbs and trunk", syn: "sensation pinprick sensory level", f: "Equal everywhere. No level on the trunk.", ev: ["e_sens_ok"], why: "A level on the trunk would send you to the spinal cord." },
      {
        id: "se-vib", m: "Tuning fork (128 Hz) on the great toes; toe up or down with eyes closed", syn: "vibration proprioception joint position", f: "Feels the fork for 9 seconds on each side; the examiner feels it for 12. Names 10 of 10 toe movements.", ev: ["e_sens_ok"],
        why: "People who have lost the sense of position fall in the dark and in the shower. This is where you would find it."
      },
      { id: "se-cort", m: "A number drawn in the palm; a key or a coin by feel; two touches at once", syn: "cortical sensory graphesthesia stereognosis extinction", f: "5 of 5 on each side, all three tests.", ev: ["e_no_apraxia"], why: "To lose these while plain touch is normal is a cortical sign, and would point to corticobasal syndrome." },
      { id: "co-finger", m: "Finger to nose, heel along the shin", syn: "coordination ataxia dysmetria cerebellar", f: "Slow to begin, then straight to the target on both sides. No shake, no overshoot.", ev: ["e_no_ataxia"], why: "So the wide steps are not cerebellar." },
      { id: "co-vest", is: "dix-hallpike", m: "Small quick head turns while he looks at my nose; then lie back with the head turned", syn: "head impulse vestibular dix-hallpike vertigo", f: "The eyes stay on target both ways. Lying back brings no vertigo and no nystagmus.", ev: ["e_sens_ok"], extra: true, why: "The inner ears work." }
    ]
  },
  {
    group: "Getting up, walking, and the pull",
    items: [
      {
        id: "ga-chair", m: "“Stand up with your arms crossed.” Stay close", syn: "arise from chair rising sit to stand getting up", f: "Up in one jump with his feet too far forward, and straight back down into the chair. Three times. Pushing on the armrests he stands at the second try, just as fast.", abn: true, ev: ["e_chair_rise"],
        why: "People with Parkinson disease rise slowly, after bending forward. He skips the bending and the thinking.",
        anim: { kind: "rig", opts: { scene: "body", person: "park", action: "chair", rise: "rocket" }, label: "Animation · up and back", title: "Getting up" }
      },
      { id: "ga-sit", m: "“Now sit down again.”", syn: "sitting down", f: "Turns, does not look for the seat, and drops the last third of the way like a sack.", abn: true, ev: ["e_chair_rise"], extra: true, why: "He cannot glance down to find the chair, and the trunk does not brake." },
      { id: "ga-stand", m: "Feet together, eyes open, then closed", syn: "romberg stance balance standing", f: "Drifts backward with his eyes open and has to be held. No worse with them closed.", abn: true, why: "That is not a Romberg sign, which needs steadiness with the eyes open.", anim: { kind: "rig", opts: { scene: "body", person: "park", action: "stand", stand: "back" }, label: "Animation · feet together", title: "Standing still" } },
      {
        id: "ga-walk", m: "Ten meters at his own speed, belt on, one person beside him", syn: "gait walking stride arm swing timed", f: "Upright, eyes ahead, wide uneven steps, arms a little out from the sides. 9.8 seconds. No shuffle, no forward lean, no hurrying steps.", abn: true, ev: ["e_gait_upright"],
        why: "Parkinson disease: bent, narrow, short steps. Normal pressure hydrocephalus: wide, short steps with feet that seem glued to the floor. He is upright and quick.",
        anim: { kind: "rig", opts: { scene: "body", person: "park", action: "walk", gait: "psp" }, label: "Animation · his walk", title: "His walk" }
      },
      {
        id: "ga-turn", m: "“Turn around and come back.”", syn: "turning pivot", f: "Spins on one foot in a single quick move, crosses his legs, and has to be caught.", abn: true, ev: ["e_turn_fast"],
        why: "In Parkinson disease a turn takes many small steps, with the body moving as one block. A fast pivot by a man without balance is how he fell at the sink."
      },
      { id: "ga-tandem", m: "Heel to toe along a line", syn: "tandem gait", f: "Two steps, then backward into the examiner.", abn: true, why: "Balance fails, not aim: heel to shin was clean." },
      { id: "ga-freeze", m: "Quick tiny steps on the spot, a narrow doorway, a full turn each way", syn: "freezing of gait", f: "His feet never stick.", ev: ["h_no_freezing"], extra: true, why: "Feet that stick belong to advanced Parkinson disease, small-vessel disease and hydrocephalus, or to a gait disorder of its own." },
      { id: "ga-dual", m: "Walk and count down from 100 in sevens. Two people beside him", syn: "dual task walking counting", f: "The sums stay right. The steps get faster, and at the turn he goes backward.", abn: true, extra: true, why: "At home he is never only walking." },
      { id: "ga-steps", m: "Three practice steps down, with a belt and two people", syn: "stairs", f: "Looks straight ahead and feels for each edge with his heel.", abn: true, ev: ["h_stairs"], extra: true, why: "He cannot aim his eyes at the next step. Glasses with the reading part at the bottom blur it as well." },
      {
        id: "ga-pull", m: "Pull test: behind him, his feet apart and eyes open. Explain it, practice gently, be ready to catch", syn: "pull test postural stability retropulsion balance", f: "Already at the gentle practice pull: no step, no movement of the arms. He goes over like a plank and is caught. The brisk pull is not done.", abn: true, ev: ["e_pull_fall"],
        why: "One or two steps back is normal. To fall without a step is to have lost the postural reflexes. In Parkinson disease that comes late: in an autopsy series, people with Parkinson disease had their first fall a median of nine years after the first symptom[@Williams2006].",
        anim: { kind: "rig", opts: { scene: "body", person: "park", action: "pull", pull: "log", cap: "The gentle practice pull, hands ready to catch. The quick one was not done." }, label: "Animation · the pull", title: "The practice pull" }
      },
      { id: "ga-again", m: "Repeat the worst tests after a rest and while talking about something else", syn: "distractibility functional repeat consistency", f: "The same every time: eyes, taps, chair, pull.", ev: ["e_no_functional"], extra: true, why: "A gait that changes with attention suggests a functional disorder. His does not change." },
      {
        id: "sc-updrs", m: "The Parkinson motor scale, item by item (MDS-UPDRS part III)", syn: "motor score rating scale", f: "34 of 132, on medication.", table: "updrs", abn: true,
        why: "Eighteen of the 34 points come from face, voice, neck, chair, gait, balance and overall slowness, sixteen from the limbs, none from tremor. The scale was written for Parkinson disease. It describes fading taps, which he does not have, and it has no line for the eyes."
      }
    ]
  }
],

tables: {
  ortho: { cols: ["", "Blood pressure", "Pulse"], rows: [["Lying, 5 minutes", "138/82", "66"], ["Standing, 1 minute", "132/80", "74"], ["Standing, 3 minutes", "134/80", "72"], ["Change at 3 minutes", "−4/−2", "+6"]] },
  moca: {
    cols: ["Part", "Score", "What he did"],
    rows: [
      ["Trails, cube, clock", "2/5", "Clock face and numbers right; hands wrong, trail and cube lost"], ["Naming", "3/3", "Three animals"], ["Digits", "2/2", "Forward and backward"], ["Tap at every A", "0/1", "Keeps tapping after the letter has passed"],
      ["Serial sevens", "3/3", "Perfect"], ["Repetition", "2/2", ""], ["Words with F", "0/1", "Five"], ["Abstraction", "1/2", "Train and bicycle: “both have wheels”"], ["Recall after 5 minutes", "3/5", "The other two at once with a cue"], ["Orientation", "6/6", ""], ["<b>Total</b>", "<b>22/30</b>", "No extra point for education"]
    ]
  },
  fab: { cols: ["Part", "Score", "What he did"], rows: [["Similarities", "2/3", "One answer too concrete"], ["Words with S", "1/3", "Four in 60 seconds"], ["Fist, edge, palm", "2/3", "Three rounds alone, then lost"], ["Conflicting instructions", "2/3", "Two errors"], ["Go, no-go", "1/3", "Three errors"], ["Grasping", "3/3", "Leaves the examiner’s hands alone"], ["<b>Total</b>", "<b>11/18</b>", ""]] },
  power: {
    cols: ["", "Right", "Left"],
    rows: [["Neck bending and straightening", "5", ""], ["Deltoid", "5", "5"], ["Biceps", "5", "5"], ["Triceps", "5", "5"], ["Wrist extensors", "5", "not tested (fracture)"], ["Grip", "5", "not tested (fracture)"], ["Finger extensors", "5", "5"], ["First dorsal interosseous", "5", "5"], ["Iliopsoas", "5", "5"], ["Quadriceps", "5", "5"], ["Hamstrings", "5", "5"], ["Tibialis anterior", "5", "5"], ["Gastrocnemius", "5", "5"], ["Extensor hallucis longus", "5", "5"]]
  },
  reflex: { cols: ["", "Right", "Left"], rows: [["Jaw jerk", "brisk", ""], ["Biceps (C5–6)", "3+", "3+"], ["Brachioradialis (C5–6)", "2+", "not tested (fracture)"], ["Triceps (C7)", "2+", "2+"], ["Patellar (L3–4)", "3+", "3+"], ["Achilles (S1)", "2+", "2+"], ["Plantar", "down", "down"]] },
  updrs: {
    cols: ["Item", "Right", "Left", "Points"],
    rows: [
      ["Speech", "", "", "2"], ["Facial expression", "", "", "2"], ["Rigidity, neck", "", "", "3"], ["Rigidity, arms", "1", "1", "2"], ["Rigidity, legs", "1", "1", "2"], ["Finger taps (rated for size)", "2", "2", "4"], ["Hand movements", "1", "1", "2"], ["Turning the hands", "1", "1", "2"], ["Toe taps", "1", "1", "2"], ["Leg agility", "1", "1", "2"],
      ["Arising from chair", "", "", "3"], ["Gait", "", "", "2"], ["Freezing", "", "", "0"], ["Postural stability", "", "", "4"], ["Posture", "", "", "0"], ["Overall slowness", "", "", "2"], ["Tremor, all items", "0", "0", "0"], ["<b>Total</b>", "", "", "<b>34</b>"]
    ]
  }
},

dispo: {
  tab: "Decision", step: "Answer the surgeon", phase: 3,
  q: "Day 17. The deep brain stimulation (DBS) conference has 20 minutes for him, and the operating room is booked for Day 37. You have the examination, the supervised levodopa test and the measured MRI. The surgeon asks: “Is he cleared?”",
  options: [
    { id: "clear", label: "Yes, clear him", detail: "Keep Day 37: one electrode in each subthalamic nucleus, a small relay station deep in the brain.",
      then: "The surgeon operates on Day 37. Three months later you measure a score of 35 with the stimulator on and 36 with it off. Comfort has counted nine falls in the quarter, as before, and he finds three words with F where he had five. In month 4 the surgeon switches the stimulator off, and nobody at home notices. The leads stay in his brain." },
    { id: "no", label: "No, he is not a candidate", detail: "Give the operating room back today and take the levodopa away step by step." },
    { id: "more", label: "Not yet: more levodopa first", detail: "1,500 mg a day for a month, then test him again.",
      then: "The surgeon gives him a later date, and you raise the levodopa on Day 17. On Day 47 you test him again: the score is 35. He is sick before lunch, his standing pressure is 112/68, and he has fallen four more times. The surgeon asks the same question again, and you have the same answer." },
    { id: "shunt", label: "Not yet: lumbar drain first", detail: "The third ventricle is wide. If he walks better, offer a shunt, a tube that drains the fluid into the belly.",
      then: "The surgeon puts a drain into his back for three days. Twice he gets up by himself. The physical therapist times ten meters: 9.8 seconds before the drain, 9.7 after it. Had the day been a little better by chance, somebody would have offered him a shunt: the test is also positive in about 45 of 100 people whom a shunt does not help[@Aliyar2026]." },
    { id: "wait", label: "Not yet: keep the date and wait", detail: "First the spinal fluid and a sugar scan of the brain. Decide when both are back.",
      then: "The surgeon keeps the operating room for Day 37, and the family goes on counting the days. You take the spinal fluid on Day 21, the sugar scan is made on Day 24, and the last result reaches you on Day 33. It speaks against Parkinson disease, and had it spoken for it, levodopa would still do nothing for him. You say no that day, four days before the operation." }
  ],
  actual: "no",
  reveal: `<p><b>Day by day.</b> <b>Day 0:</b> you did not sign, and told the surgeon why. <b>Day 14:</b> you tested him before and after a dose of levodopa, and the next day the tablets began to go. <b>Day 17:</b> the conference (surgeon, movement clinic, neuroradiologist, neuropsychologist) decided that he is not a candidate, and the surgeon released the operating room of Day 37 the same afternoon. <b>Day 21 and Day 24:</b> spinal fluid and sugar scan, which the conference wanted in the file because a diagnosis was being reversed. <b>Day 38:</b> with both results back, the conference closed the file.</p>
<ul><li><b>Clear him.</b> In epilepsy we operate because the drugs fail. In Parkinson disease we operate because the drug works, but not smoothly enough. The good candidates have disabling fluctuations, tremor that tablets cannot stop, or side effects they cannot tolerate, and no active cognitive or psychiatric problem of weight[@Bronstein2011]. He has none of the three, and stimulation improves the signs that levodopa improves[@Bronstein2011]. In him that is 2 points of 36. In other parkinsonisms a review found 66 operated patients in 25 studies, mostly at high risk of bias, and did not support the operation[@Artusi2022].</li>
<li><b>More levodopa.</b> Five months at 1,000 mg a day, taken correctly, and a supervised dose that changed the score by 6%. The drug has had a fair trial.</li>
<li><b>Lumbar drain.</b> A wide third ventricle alone is not hydrocephalus. His bladder is normal, his feet do not stick, and the sulci at the top of the brain are not tight. The tap test has a pooled specificity of only 54.8%[@Aliyar2026], so a “better” walk after it could have led to a second useless operation.</li>
<li><b>Keep the date and wait.</b> Before you order a test, ask which answer would change what you do. Here neither would: the operation needs a sign that levodopa improves, and there is none. The conference asked for the same two tests on Day 17, but it did not wait for them: it said no first, and the tests followed.</li></ul>`
},

dx: {
  title: "Probable progressive supranuclear palsy, Richardson syndrome",
  bullets: [
    "<b>Criteria.</b> Slow vertical saccades plus repeated unprovoked falls within three years of the first symptom are enough for probable progressive supranuclear palsy[@Hoglinger2017]. He also falls on the pull test. Only an autopsy makes the diagnosis definite.",
    "<b>Why not Parkinson disease.</b> Selective slowing of downward saccades and no visible response to high-dose levodopa are each an absolute exclusion in the criteria for Parkinson disease[@Postuma2015 @Fox2025]. Falls in the first year fit too: the median time to the first fall was 12 months in Richardson syndrome and 108 months in Parkinson disease[@Williams2006].",
    "<b>The MRI.</b> Midbrain area 62 mm², midbrain-to-pons ratio 0.13, MR parkinsonism index 26. Published means are 56.0 mm² and 0.124 in this disease, 103.0 mm² and 0.208 in Parkinson disease[@Oba2005]; the median index was 19.42 against 9.40[@Quattrone2008]. The index alone does not exclude normal pressure hydrocephalus, in which it is high as well[@Ugga2020]. His walk, his bladder and the open sulci at the top of his brain do.",
    "<b>The dopamine scan was abnormal and could not decide.</b> It can be abnormal in every degenerative parkinsonism. Uptake in the caudate is on average 34.1% lower in progressive supranuclear palsy than in Parkinson disease, which separates groups, not one man[@Kaasinen2019].",
    "<b>Levodopa had its chance.</b> Resistance means 30% improvement or less after at least 1,000 mg a day for at least a month[@Hoglinger2017]. He had five months, and the supervised dose gave 6%.",
    "<b>Agreeing, but not needed:</b> low metabolism in the midbrain and medial frontal cortex on FDG-PET, and no alpha-synuclein seeds in spinal fluid. That assay finds 87.7% of Parkinson disease, so a negative result supports the diagnosis and does not prove it[@Siderowf2023]."
  ],
  source: "Composite teaching case written for this collection; not a real patient. Names, record number, relatives and quotations are fictional. The sources of the scans are listed under the images."
}
});
})();
