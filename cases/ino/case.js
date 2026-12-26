/* The chart of the INO case. Composite teaching case: every clinical detail is written for teaching and consistent across chart, images and results.
   Single source of truth: dossiers/ino.facts.md. Orders: orders.js. Notes, drugs given, timeline: notes.js. Reasoning engine: bayes.js. Later hours: again.js. */
CASEPACK({ id: "ino", rev: 8,

spoilers: ["multiple sclerosis", "demyelinat", "McDonald", "internuclear", "INO", "MLF", "medial longitudinal"],

row: {
  bed: "ED 22", title: "Double vision, worse looking left",
  cc: "Does she need a lumbar puncture for opening pressure or a CT venogram tonight, and does she need to be admitted?", from: "Emergency Medicine", urgency: "Urgent",
  paged: "15:20", setting: "ED", minutes: 49, topic: "Internuclear ophthalmoplegia, first attack of multiple sclerosis",
  lesson: "Name the eye and the movement that fails: the exam localizes the lesion, counts the lesions and chooses the one test that answers the question.",
  objectives: [
    "Examine eye movements and say which eye fails, at which movement",
    "Localize from the exam and count the lesions before any scan",
    "Choose tests that answer a question, and know what they cost"
  ],
  level: "Core"
},

patient: {
  name: "Maya Lynn", initials: "M. L.", age: "29 y", sex: "F", pronoun: "she", race: "Black / African American", hand: "right", weight: "72 kg", kg: 72, height: "166 cm",
  bmi: "26.1", allergies: "None known", code: "Full", pcp: "Internal medicine", job: "Third-grade teacher", mrn: "MR12345", dob: "",
  portrait: "img/patient_face.svg", portraitCredit: "Illustration made for this presentation; not a photo of a real person.", cc: "Diplopia, headache"
},

phases: [
  { label: "ED consult", sub: "History & exam", location: "Adult ED · Bed 22", encounter: "ED visit", attending: "Emergency Medicine", when: "Day 0 · 15:20" },
  {
    label: "Workup", sub: "Orders & results", location: "Adult ED · Bed 22", encounter: "ED visit", attending: "Emergency Medicine", when: "Day 0 · 17:40",
    open: { tab: "results", note: "n-neuro" }
  },
  {
    label: "Disposition", sub: "Admit or not?", location: "Adult ED → admitting", encounter: "ED visit, then admission", attending: "Emergency Medicine",
    when: "Day 0 · 21:00", open: { tab: "dispo" }
  },
  {
    label: "Hospital course", sub: "HD 1–3", location: "Neurology · 9 East", encounter: "Inpatient admission", attending: "Neurology (inpatient)", when: "HD 1",
    open: { tab: "notes", note: "n-hp" }
  },
  {
    label: "Diagnosis", sub: "Clinic, costs & reveal", location: "Discharged · MS clinic", encounter: "Outpatient: MS clinic", attending: "Neuroimmunology",
    when: "Day 16", open: { tab: "notes", note: "n-clinic" }
  }
],

consult: {
  time: "Day 0 · 15:20", from: "Emergency Medicine attending", urgency: "Urgent (seen within 1 h)",
  reason: "29-year-old woman with 5 days of double vision that is worse looking to the left, and a headache for the same 5 days. On a combined oral contraceptive. BMI 26. Afebrile, normal vitals. CBC, BMP and urine hCG normal. Non-contrast CT head normal. We think this is a left sixth nerve palsy and are worried about idiopathic intracranial hypertension or venous sinus thrombosis.",
  question: "Does she need a lumbar puncture for opening pressure or a CT venogram tonight, and does she need to be admitted?"
},

triage: {
  time: "Day 0 · 12:58", arrival: "Walked in, accompanied by her partner",
  cc: "“I’ve been seeing double for five days, mostly when I look to the left, and my head has been hurting.”", esi: "ESI 3",
  note: "29F. Horizontal double vision for 5 days, worse looking left; covering either eye fixes it. Dull headache 4/10 for 5 days, partly better with ibuprofen. History of migraine. On birth control pills. No trauma. No fever, weakness or slurred speech. GCS 15. Walks steadily."
},

vitals: [
  { t: "Day 0 12:58 (triage)", T: "36.8 °C", HR: "84", BP: "124/78", RR: "16", SpO2: "99% RA", pain: "4/10 (headache)" },
  { t: "Day 0 19:50", T: "36.7 °C", HR: "78", BP: "118/74", RR: "14", SpO2: "99% RA", pain: "3/10", phase: 2 },
  { t: "Day 1 08:00 (HD 1)", T: "36.6 °C", HR: "72", BP: "116/72", RR: "14", SpO2: "100% RA", pain: "2/10", phase: 4 },
  { t: "Day 1 16:00 (HD 1, after the first infusion)", T: "36.8 °C", HR: "70", BP: "128/80", RR: "14", SpO2: "99% RA", pain: "1/10", phase: 4, after: "p-workup" },
  { t: "Day 2 08:00 (HD 2)", T: "36.7 °C", HR: "68", BP: "122/76", RR: "14", SpO2: "99% RA", pain: "0/10", phase: 4, after: "p-workup" },
  { t: "Day 3 08:00 (HD 3)", T: "36.6 °C", HR: "70", BP: "124/78", RR: "14", SpO2: "99% RA", pain: "0/10", phase: 4, after: "p-workup" },
  { t: "Day 16 10:00 (clinic)", T: "36.7 °C", HR: "74", BP: "118/74", RR: "14", SpO2: "99% RA", pain: "0/10", phase: 5, more: [["Weight", "72.5 kg"]] }
],

dxCodes: [
  { n: "Diplopia", code: "H53.2" }, { n: "Headache", code: "R51.9" }, { n: "Migraine without aura", code: "G43.009", after: ["hx-pmh", "hx-ha"] }, { n: "Cigarette smoking", code: "F17.210", after: "hx-social" },
  { n: "Internuclear ophthalmoplegia, right", code: "H51.21", phase: 2, after: "eom-versions" }, { n: "Vitamin D deficiency", code: "E55.9", phase: 4, after: "vitd" },
  { n: "Relapsing-remitting multiple sclerosis", code: "G35.A", phase: 5 }
],

/* values: dossiers/ino.facts.md, sections 5 and 6 */
flowsheets: [
  {
    id: "fs-eyes", title: "Eye movements over time", phase: 2,
    cols: ["When", "Right eye turns in", "Quick looks to the left", "Left eye, far left", "Right eye higher by", "Double", "By"],
    rows: [
      ["Day 0 · 16:45", "80%", "slow, late", "beats to the left", "2 diopters", "left gaze", "Neurology"],
      ["Day 0 · 19:50", "80%", "slow, late", "beats to the left", "2 diopters", "left gaze", "Neurology"],
      ["HD 1 · 08:30", "80%", "slow, late", "beats to the left", "2 diopters", "left gaze", "Neurology"],
      ["HD 1 · 11:40", "80% (−1)", "slow", "beats to the left", "2 diopters", "left gaze", "Eye service"],
      ["HD 3 · 14:00", "80%", "slow, late", "beats to the left", "2 diopters", "left gaze", "Neurology"],
      ["Day 16 · 10:00", "95%", "a little late", "2 to 3 beats", "0", "far left only", "Clinic"]
    ],
    rowAfter: { 2: "p-spine", 3: "p-workup", 5: "p-clinic" },
    chart: { kind: "line", x: ["Day 0", "HD 1", "HD 3", "Day 16"], series: [{ name: "Right eye, turning in", y: [80, 80, 80, 95], color: "navy" }], yMin: 50, yMax: 100, ylab: "Right eye, turning in: % of the full range" }
  },
  {
    id: "fs-neuro", title: "Nursing checks, every 4 hours", phase: 4,
    cols: ["When", "Awake", "Speech, swallowing", "Arms and legs", "Pupils", "Double vision", "Pain", "Remarks"],
    rows: [
      ["Day 0 · 23:00", "alert", "clear, drinks well", "full strength", "4 mm, brisk", "on looking left", "3/10", "Arrived from the emergency department at 21:40. Partner went home at 22:30."],
      ["HD 1 · 03:00", "wakes at once", "clear", "full strength", "4 mm, brisk", "same", "2/10", "Asks whether every four hours is really necessary."],
      ["HD 1 · 07:00", "alert", "clear", "full strength", "4 mm, brisk", "same", "2/10", "To the scanner at 07:25."],
      ["HD 1 · 12:00", "alert", "clear", "full strength", "4 mm, brisk", "same", "1/10", "Puncture site dry. Walked to the bathroom without headache."],
      ["HD 1 · 16:00", "alert", "clear", "full strength", "4 mm, brisk", "same", "1/10", "Metallic taste after the first dose."],
      ["HD 2 · 04:00", "awake", "clear", "full strength", "4 mm, brisk", "same", "0/10", "Tidying the drawer of the bedside table."],
      ["HD 2 · 20:00", "alert", "clear", "full strength", "4 mm, brisk", "same", "0/10", "Changed the patch to the other eye herself."],
      ["HD 3 · 08:00", "alert", "clear", "full strength", "4 mm, brisk", "same", "0/10", "Slept five hours. Wants to know when the last dose starts."]
    ],
    rowAfter: { 3: "p-workup" }
  },
  {
    id: "fs-steroid", title: "Steroid days: sugar, pressure, sleep", phase: 4, after: "p-workup",
    cols: ["Dose of 1 g IV", "Glucose before", "Highest after", "Blood pressure after", "Sleep that night", "What she noticed"],
    rows: [
      ["HD 1 · 13:30", "96 mg/dL", "168 mg/dL", "128/80", "3 hours, melatonin 3 mg", "metallic taste, wide awake at two"],
      ["HD 2 · 12:45", "104 mg/dL", "152 mg/dL", "126/78", "5 hours, melatonin 3 mg", "restless, hungry, tearful for an hour"],
      ["HD 3 · 12:50", "101 mg/dL", "141 mg/dL", "124/78", "at home", "flushed face"]
    ],
    chart: { kind: "line", x: ["HD 1", "HD 2", "HD 3"], series: [{ name: "Before the dose", y: [96, 104, 101], color: "grey" }, { name: "Highest after", y: [168, 152, 141], color: "navy" }], bands: [{ from: 70, to: 180, label: "No insulin needed" }], yMin: 60, yMax: 200, unit: "mg/dL" }
  }
],

tabs: { mar: 4, timeline: 4, flow: 2 },

historyIntro: "Ask a question to see what she says. Questions marked + are follow-ups the room may think of.",

history: [
  {
    id: "hx-eyes", syn: "diplopia two images side by side horizontal binocular seeing double where which direction cover an eye", g: "Chief complaint", q: "Tell me about the double vision",
    a: "She sees two images side by side, never one above the other. It is worst when she looks to the left, for example at students on the left side of the classroom or at her left mirror when driving. Straight ahead it is single most of the time; looking right it is single. Covering either eye makes it go away.",
    ev: ["binoc_horiz_left"]
  },
  {
    id: "hx-onset", syn: "when did it start sudden gradual woke up getting worse progression how long", g: "Chief complaint", q: "Onset, tempo and course",
    a: "She noticed it on waking 5 days ago. It may have worsened a little over the first two days and has been the same since. She did not wake with a sudden severe headache, vertigo or vomiting.",
    ev: ["subacute_days"]
  },
  {
    id: "hx-now", g: "Chief complaint", q: "How is it right now, compared with this morning?", syn: "right now better worse than on arrival today since you came at the moment",
    a: "The same as this morning and the same as yesterday. Nothing new since she arrived. The headache is 4 out of 10.", ev: ["subacute_days"]
  },
  {
    id: "hx-why", g: "Chief complaint", q: "Why did you come today, on the fifth day?", syn: "why now what brought you in today emergency department reason for coming driving",
    a: "Yesterday she drove home with one eye shut, because the road had two center lines in every bend to the left. This morning the school nurse covered first one eye and then the other, and sent her to the emergency department. Her partner took the afternoon off to drive her."
  },
  {
    id: "hx-near", g: "Chief complaint", q: "Is it worse far away or close up? Can you read?", syn: "distance near far reading phone book close up convergence board",
    a: "Distance makes no difference, direction does. Reading, grading and her phone are single as long as the page is straight in front of her. The same page held out to her left is double.",
    ev: ["dipl_by_direction"]
  },
  {
    id: "hx-which", g: "Chief complaint", q: "When you cover one eye, which of the two images disappears?", syn: "which image belongs to which eye outer image inner image cover test at home",
    a: "She has covered each eye and knows that the second image goes. She never checked which of the two it was.", extra: true
  },
  {
    id: "hx-osc", g: "Chief complaint", q: "Does anything shake or jump when you look to one side?", syn: "oscillopsia jumping shaking picture moving world wobble",
    a: "At the far left the picture trembles for a second or two. She had taken it for a twitching eyelid. Straight ahead and to the right everything holds still.",
    ev: ["osc_left"], extra: true
  },
  {
    id: "hx-fatig", syn: "tired evening fluctuates droopy eyelids chewing myasthenia end of the day variable", g: "Chief complaint", q: "Does it change with fatigue, reading or time of day?",
    a: "No. It is the same in the morning and the evening and does not get worse after grading papers or long drives. No droopy eyelids, trouble chewing or swallowing, or arm weakness with use.",
    ev: ["no_fatigability"], extra: true
  },
  {
    id: "hx-heat", g: "Chief complaint", q: "Does heat, a hot shower or exercise bring it on or make it worse?", syn: "uhthoff hot bath sauna running exercise temperature fever cold",
    a: "No. A hot bath on Sunday changed nothing, and neither did her run on Saturday.", ev: ["no_uhthoff"], extra: true
  },
  {
    id: "hx-squint", g: "Chief complaint", q: "Squint, eye patch, glasses or prisms as a child? Old photographs?", syn: "strabismus lazy eye childhood amblyopia contact lenses prism driver's license photo eye surgery",
    a: "No squint, no patch, no glasses or contact lenses, ever. In her staff photograph from September both eyes are straight.", ev: ["no_childhood_squint"], extra: true
  },
  {
    id: "hx-ha", syn: "head pain migraine pressure lying down cough thunderclap pain score", g: "Chief complaint", q: "Tell me about the headache",
    a: "Dull, pressure-like, at the back of the head and upper neck on both sides, 3–4/10, starting the same day as the double vision. Partly better with ibuprofen. Not worse lying down, in the morning, or with coughing. No thunderclap onset. Different from her usual migraines, which are left-sided, throbbing, with nausea and light sensitivity, two or three times a month.",
    ev: ["ha_nonpositional"]
  },
  {
    id: "hx-aura", g: "Chief complaint", q: "Do your migraines ever come with zigzag lines, numbness, trouble speaking or double vision?", syn: "migraine aura scintillating visual aura ophthalmoplegic last migraine",
    a: "Never, and not this time either. Her last ordinary migraine was three weeks ago.", ev: ["no_aura"], extra: true
  },
  {
    id: "hx-icp", syn: "pulsatile tinnitus visual obscurations raised intracranial pressure nausea weight gain", g: "Chief complaint", q: "Whooshing in the ears, brief graying-out of vision, vomiting, weight gain?",
    a: "No pulsatile tinnitus, no transient visual obscurations, no vomiting. Weight stable at about 72 kg for a year.", ev: ["no_icp_sx"], extra: true
  },
  {
    id: "hx-neck", syn: "neck trauma dissection chiropractor whiplash lifting fall head injury", g: "Chief complaint", q: "Any neck pain, neck injury or chiropractic manipulation?",
    a: "She moved apartments 10 days ago and carried boxes for two days. Afterwards her left neck and shoulder were sore for about a week; now almost gone. No sudden severe neck pain, no fall, no chiropractic care.",
    ev: ["neck_strain"]
  },
  {
    id: "hx-vision", syn: "blurred sight eye pain optic neuritis color vision", g: "Neuro ROS", q: "Vision loss, eye pain, colors?", a: "No loss of vision in either eye, no pain with eye movements, colors look normal.",
    ev: ["no_visual_loss"]
  },
  {
    id: "hx-neuro", syn: "review of systems stroke symptoms weak numb dizzy slurred swallow face arm leg", g: "Neuro ROS", q: "Weakness, numbness, vertigo, speech, swallowing, bladder?",
    a: "No weakness, numbness, vertigo, slurred speech, trouble swallowing or facial droop now. No bladder or bowel change.", ev: ["no_new_deficits"]
  },
  {
    id: "hx-bladder", g: "Neuro ROS", q: "Urgency, trouble starting, accidents, constipation, numbness between the legs? Anything different during sex? (asked privately)",
    syn: "urine urinary bowel incontinence retention saddle sexual function pee toilet", a: "No to all of it. She gets up once a night if she has tea late.", ev: ["no_bladder"], extra: true
  },
  {
    id: "hx-lherm", syn: "lhermitte electric shock neck bend tingling spine buzz", g: "Neuro ROS", q: "Electric sensations when bending the neck forward?",
    a: "Now that you ask: for a few months, when she looks down to grade papers or at her phone, she sometimes feels a brief buzz down her back and into both hands. She thought it was posture.",
    ev: ["lhermitte_hx"], extra: true
  },
  {
    id: "hx-prior", syn: "previous attack ever happened before numb hand carpal tunnel past neurological problems", g: "Neuro ROS", q: "Any similar or other neurologic episodes before?",
    a: "Fourteen months ago (last October) her whole right hand went numb and tingly for about three weeks: all five fingers and the back of the hand. The hand felt clumsy; she dropped chalk and could not find her keys in her bag by feel. No neck pain. Urgent care called it carpal tunnel syndrome and gave her a wrist splint. It cleared over three weeks. No nerve conduction study was done.",
    ev: ["prior_hand_episode"]
  },
  {
    id: "hx-hand", g: "Neuro ROS", q: "Is the right hand completely back to normal?", syn: "right hand now recovered handwriting clumsy buttons typing chalk residual",
    a: "Feeling and strength came back. When she is tired, her writing on the board gets larger and less even than it used to be, and she has dropped the chalk twice this term. She had blamed the workload.",
    ev: ["prior_hand_episode"], extra: true
  },
  { id: "hx-prior2", syn: "optic neuritis past leg numb spinning earlier attacks", g: "Neuro ROS", q: "Ever blurred vision in one eye, vertigo, or leg numbness?", a: "No.", extra: true },
  {
    id: "hx-enceph", syn: "confused sleepy seizure personality change consciousness", g: "Neuro ROS", q: "Confusion, sleepiness, seizures, behavior change?",
    a: "None. Teaching full days this week until the double vision made her stop driving.", ev: ["no_enceph"]
  },
  {
    id: "hx-fatigue", syn: "tired exhausted depression stress concentration memory sleep", g: "Neuro ROS", q: "Fatigue, mood, memory?", a: "More tired this school year; she puts it down to workload. Mood good. No memory complaints.",
    extra: true
  },
  { id: "hx-ap", syn: "hiccup vomiting area postrema narcolepsy nausea", g: "Neuro ROS", q: "Hiccups, nausea or vomiting, unusual sleepiness?", a: "None.", extra: true },
  { id: "hx-thyroid", syn: "graves bulging gritty thyroid symptoms palpitations heat intolerance", g: "Neuro ROS", q: "Eyes bulging, gritty or red, heat intolerance, palpitations, weight loss?", a: "None.", ev: ["no_ted_sx"], extra: true },
  {
    id: "hx-tick", syn: "lyme bull's eye rash hiking outdoors dog tick", g: "Exposures", q: "Tick bites, rashes, time outdoors?",
    a: "Lives in Connecticut and walks her dog on wooded trails most weekends. No tick bite she knows of and no rash in the past year.", ev: ["lyme_area_no_rash"]
  },
  {
    id: "hx-infx", syn: "cold flu fever vaccination vaccine travel infection sick contacts covid", g: "Exposures", q: "Recent illness, fever, vaccines, travel?",
    a: "No fever or recent infection. Influenza vaccine 6 weeks ago. No travel outside New England in the past year.", ev: ["no_recent_infx"]
  },
  {
    id: "hx-mono", g: "Exposures", q: "Did you have mononucleosis as a teenager?", syn: "mono glandular fever kissing disease ebv epstein barr",
    a: "Yes, at 17. She missed two weeks of school and slept through most of them.", ev: ["mono_hx"], extra: true
  },
  { id: "hx-food", syn: "cheese listeria tuberculosis raw milk", g: "Exposures", q: "Unpasteurized dairy, TB contacts?", a: "No unpasteurized cheese or milk. No known TB contacts.", extra: true },
  {
    id: "hx-sex", syn: "sti hiv syphilis partner condoms sexually transmitted", g: "Exposures", q: "Sexual history (asked privately)",
    a: "One male partner for three years; condoms not always. Last STI testing two years ago, negative.", extra: true
  },
  {
    id: "hx-syst", syn: "constitutional weight loss night sweats arthritis fever joints", g: "Systemic ROS", q: "Fevers, weight loss, night sweats, joint swelling, rash?", a: "None. Knees stiff after running, no swelling.",
    ev: ["no_systemic"]
  },
  {
    id: "hx-mucocut", syn: "lupus behcet oral ulcers photosensitivity raynaud sjogren sicca", g: "Systemic ROS", q: "Mouth or genital ulcers, sun-sensitive rash, hair loss, Raynaud, dry eyes or mouth?",
    a: "A canker sore once or twice a year. No genital ulcers, sun-sensitive rash, hair loss, Raynaud, or dry eyes or mouth.", extra: true
  },
  { id: "hx-pulm", syn: "sarcoid cough lymph nodes breathless lungs", g: "Systemic ROS", q: "Cough, shortness of breath, red eyes, swollen glands?", a: "None.", extra: true },
  {
    id: "hx-meds", syn: "drugs pills home medicines contraceptive birth control estrogen supplements what do you take", g: "Background", q: "Medications",
    a: "Combined oral contraceptive (levonorgestrel 0.15 mg / ethinyl estradiol 30 µg) for 6 years. Sumatriptan 50 mg as needed, two or three times a month. Ibuprofen as needed. No supplements, no new medicines.",
    ev: ["ocp"]
  },
  {
    id: "hx-drugs", g: "Background", q: "Any allergies? Acne tablets, vitamin A, antibiotics, steroids, seizure medicine, laughing gas?",
    syn: "allergy allergic tetracycline minocycline doxycycline isotretinoin retinoid lithium nitrous oxide toxins supplements over the counter",
    a: "No allergies. None of the others in the past year. Laughing gas once, at the dentist, when she was fifteen.", ev: ["no_tox_drugs"], extra: true
  },
  {
    id: "hx-pmh", syn: "illnesses operations clots miscarriage surgery history medical conditions", g: "Background", q: "Past medical and surgical history",
    a: "Migraine without aura since age 16. No hypertension, diabetes, blood clots or miscarriages. No surgeries.", ev: ["migraine_hx"]
  },
  {
    id: "hx-clot", g: "Background", q: "A long trip, a swollen leg, dehydration or a pregnancy in the past year?", syn: "clot risk dvt thrombosis flight immobile postpartum leg swelling travel",
    a: "None of these. The longest trip was two hours by car at Thanksgiving.", ev: ["no_clot_risk"], extra: true
  },
  {
    id: "hx-fhx", syn: "family relatives autoimmune mother father hereditary", g: "Background", q: "Family history",
    a: "Mother has hypothyroidism. A maternal cousin has lupus. Father has hypertension. No known multiple sclerosis, neuromyelitis optica, strokes before 50 or blood clots.",
    ev: ["fhx_autoimm"]
  },
  {
    id: "hx-social", syn: "smoking alcohol drugs job work cigarettes marijuana occupation", g: "Background", q: "Social history",
    a: "Third-grade teacher. Lives with her partner and their dog. Smokes about half a pack a day for 8 years (4 pack-years). Two or three drinks a week. No cannabis or other drugs.",
    ev: ["smoker"]
  },
  {
    id: "hx-ob", syn: "pregnant period children contraception breastfeeding planning a baby thought about pregnancy and treatment", g: "Background", q: "Pregnancy and family plans",
    a: "Not pregnant as far as she knows; last period 2 weeks ago. Would like children in two to three years."
  },
  {
    id: "hx-diet", syn: "eating food bariatric vegan alcohol thiamine", g: "Background", q: "Diet, alcohol misuse, weight-loss surgery, vomiting?",
    a: "Normal diet. No binge drinking. No bariatric surgery or recent vomiting.", extra: true
  },
  {
    id: "hx-home", g: "Home, worries and wishes", q: "Who is at home, and who can drive you?", syn: "partner family lives with alone stairs apartment safe at home ride support dog",
    a: "Her partner. He is in the waiting room, he has the car, and he will be at home tonight and tomorrow. The new apartment is on the second floor, twenty minutes from here. A neighbor has the dog."
  },
  {
    id: "hx-fear", g: "Home, worries and wishes", q: "What worries you most?", syn: "afraid scared fear anxious tumor worried concerns what do you think it is",
    a: "“A brain tumor.” She looked it up on the second night and has told nobody, not even her partner. Hearing that the CT was normal helped for about an hour.", extra: true
  },
  {
    id: "hx-want", g: "Home, worries and wishes", q: "What do you need from us tonight?", syn: "goals wishes what do you want expect hope go home drive work concert",
    a: "To know whether it is safe to go home, and when she can drive again. Twenty-three children expect her tomorrow, and the winter concert is in two weeks.", extra: true
  },
  {
    id: "hx-partner", g: "Other people and records", q: "Ask her partner: what have you noticed?", syn: "collateral husband boyfriend partner says witness family noticed",
    a: "He drives and she sits on his right, so she has to look left to talk to him. Since Friday she turns her whole head. On Sunday he saw that her eyes did not arrive together. He cannot say which one was late. And in the fall of last year she dropped three mugs in one week.",
    extra: true
  },
  {
    id: "hx-urgent", g: "Other people and records", q: "Can we see the urgent care record from 14 months ago?", syn: "outside records old notes carpal tunnel visit fax chart previous doctor",
    a: "One page comes by fax: “Numb right hand for six days, all fingers, palm and back of hand, drops things. Tinel and Phalen negative, grip strong. Carpal tunnel syndrome, wrist splint at night.” No imaging and no referral. The page is now in the notes.",
    ev: ["prior_hand_episode"], extra: true
  }
],

examIntro: "Click any maneuver to reveal the finding. Abnormal findings are highlighted when revealed.",

exam: [
  {
    group: "General examination",
    items: [
      {
        id: "ge-gen", syn: "look walk in first impression posture head turn", why: "Turning the head toward the side of the double vision is a habit that saves her from two images. It gives you the direction before you test a single eye movement.", m: "General appearance",
        f: "Well-appearing woman, alert and conversant, in no distress. To look at things on her left she turns her head rather than her eyes."
      },
      { id: "ge-heent", syn: "face mouth proptosis bulging red eyes lid retraction", m: "Head, eyes, ears, nose, throat", f: "No proptosis, lid retraction or lid lag. Conjunctivae quiet. No oral ulcers.", ev: ["no_ted_signs"] },
      {
        id: "ge-thyroid", m: "Thyroid, seen and felt while she swallows; hands held out", syn: "goiter thyroid gland tremor graves neck lump",
        f: "Not enlarged, no nodule, no bruit. No tremor of the outstretched hands.", ev: ["no_ted_signs"]
      },
      {
        id: "ge-neck", syn: "stiff neck kernig brudzinski carotid bruit nuchal rigidity", why: "A stiff neck would point to infection or blood. The tender shoulder muscle fits the boxes. It does not exclude a torn artery, which needs a picture when the story is sudden.", m: "Neck / meningismus", f: "Supple. Mild tenderness over the left trapezius. No carotid bruit. Kernig and Brudzinski negative.",
        ev: ["no_meningismus"]
      },
      {
        id: "ge-spurling", m: "Neck movement, then the head tilted back to each side with gentle pressure from above (Spurling)", syn: "spurling cervical radiculopathy neck range of motion root compression",
        f: "Full movement. No pain into either arm. Only bending forward brings on a tingle.", ev: ["lhermitte_exam"],
        why: "A pinched root hurts down one arm when the neck bends back and sideways. A tingle down the spine on bending forward comes from the cord.", extra: true
      },
      { id: "ge-skin", syn: "rash bull's eye erythema livedo", m: "Skin", f: "No rash, erythema migrans, livedo or malar rash." },
      { id: "ge-lad", syn: "nodes glands lymphadenopathy", m: "Lymph nodes", f: "No cervical, supraclavicular or axillary lymphadenopathy." },
      { id: "ge-cv", syn: "heart sounds murmur rhythm", m: "Cardiovascular", f: "Regular rhythm, no murmur." },
      { id: "ge-resp", syn: "lungs breath sounds chest", m: "Respiratory", f: "Clear to auscultation." },
      { id: "ge-abd", syn: "belly abdomen", m: "Abdomen", f: "Soft, non-tender." },
      { id: "ge-msk", syn: "arthritis swelling synovitis", m: "Joints", f: "No synovitis." }
    ]
  },
  {
    group: "Mental status",
    items: [
      { id: "ms-loc", syn: "consciousness alert oriented gcs awake", m: "Level of consciousness & orientation", f: "Alert; oriented to person, place, date and situation.", ev: ["ms_normal"] },
      { id: "ms-att", syn: "attention memory concentration months backward recall", m: "Attention & memory", f: "Months of the year backward without error. Recalls 3 of 3 words at 5 minutes.", ev: ["ms_normal"] },
      { id: "ms-lang", syn: "speech aphasia naming repetition language", m: "Language", f: "Fluent; naming, repetition and comprehension intact.", ev: ["ms_normal"] }
    ]
  },
  {
    group: "CN II: acuity, color, fields, pupils, fundi",
    items: [
      { id: "cn2-va", syn: "visual acuity eye chart snellen reading card 20/20", m: "Visual acuity (near card)", f: "20/20 OD, 20/20 OS.", ev: ["afferent_normal"] },
      { id: "cn2-color", syn: "ishihara color plates red desaturation", why: "Red looks washed out after an inflamed optic nerve, even when the letters are read well.", m: "Color vision (pseudoisochromatic plates)", f: "14/14 OD, 14/14 OS. No red desaturation.", ev: ["afferent_normal"] },
      {
        id: "cn2-contrast", m: "Low-contrast letters (2.5%), each eye", syn: "contrast sensitivity sloan chart pale letters", f: "35 of 60 letters with the right eye, 36 with the left.", ev: ["afferent_normal"],
        why: "Pale letters find damage of an optic nerve that a black-on-white chart misses. Equal numbers fit two healthy nerves.", extra: true
      },
      { id: "cn2-vf", syn: "visual fields confrontation blind spot", m: "Visual fields (confrontation)", f: "Full in each eye.", ev: ["afferent_normal"] },
      {
        id: "cn2-pulf", m: "Pendulum: a small weight on a string swings from side to side, both eyes open, straight ahead (Pulfrich)", syn: "pulfrich pendulum ellipse depth stereo",
        f: "She sees it swing in a flat line.", ev: ["afferent_normal"],
        why: "When one optic nerve conducts late, the flat swing looks like an ellipse. It is the bedside version of evoked potentials, for the price of a string.", extra: true
      },
      {
        id: "cn2-pup", syn: "pupils light reflex rapd afferent defect swinging flashlight anisocoria", why: "The third nerve drives the muscle that turns the eye in, the pupil and the lid. Equal, brisk pupils and level lids speak against that nerve. No afferent defect means that both optic nerves carry light equally.", anim: { kind: "rig", opts: { scene: "face", person: "ino", pupils: { R: { dark: 6.5, room: 4, bright: 2 }, L: { dark: 6.5, room: 4, bright: 2 } }, tests: ["room", "bright", "swing"] }, label: "Animation · light in each eye", title: "Pupils" }, m: "Pupils & swinging flashlight", f: "4 → 2 mm, equal and brisk. No relative afferent pupillary defect. No anisocoria in dim light, no ptosis.",
        ev: ["afferent_normal"]
      },
      {
        id: "cn2-horner", m: "Pupils and lids in the dark, then five seconds after the light goes on and off (Horner check)", syn: "horner syndrome miosis dilation lag anisocoria dissection small pupil",
        f: "6.5 mm in the dark on both sides, opening equally fast. Lids level.", ev: ["no_horner"],
        why: "A torn carotid artery can leave a small pupil and a slightly low lid. A torn vertebral artery does it through the side of the medulla. Neither is here.", extra: true
      },
      {
        id: "cn2-fundus", syn: "fundus discs papilledema ophthalmoscope optic disc venous pulsations retina", m: "Fundoscopy (undilated, direct ophthalmoscope)",
        f: "Sharp disc margins and normal cups in both eyes. Spontaneous venous pulsations present. No hemorrhages.", ev: ["no_papilledema"],
        why: "Papilledema is the bedside sign that matters for the ED’s question (raised intracranial pressure). Venous pulsations argue against raised pressure but do not exclude it; ophthalmology can confirm with a dilated exam and OCT."
      }
    ]
  },
  {
    group: "CN III, IV, VI: eye movements",
    items: [
      {
        id: "eom-lids", syn: "ptosis droopy lids upgaze fatigue cogan lid twitch", m: "Lids, head posture, fatigability", f: "No ptosis. No ptosis after 60 s of sustained upgaze; no Cogan lid twitch.", ev: ["no_fatigable_ptosis"],
        why: "Fatigable ptosis or a lid twitch points to ocular myasthenia, which can mimic any eye-movement pattern, including an INO."
      },
      {
        id: "eom-primary", syn: "cover test alternate cover alignment skew test of skew hypertropia strabismus straight ahead", anim: { kind: "rig", opts: { scene: "face", person: "ino", skew: { high: "R", pd: 2 }, tests: ["cover"] }, label: "Animation · one eye, then the other", title: "Alternate cover test" }, m: "Alignment in primary gaze (cover–uncover, alternate cover)",
        f: "No horizontal deviation at distance; small exophoria at near. A 2 prism-diopter right hypertropia (right eye higher) on alternate cover.", abn: true,
        ev: ["skew_small"],
        why: "A small vertical misalignment that does not fit one muscle is usually a skew deviation, a sign of a brainstem or cerebellar lesion. With an INO, the higher eye tends to be on the side of the lesion."
      },
      {
        id: "eom-tilt", m: "Vertical deviation again: right gaze, left gaze, head tilted to each shoulder, then lying flat", syn: "head tilt test bielschowsky three step parks fourth nerve trochlear upright supine test skew",
        f: "The right eye stays 2 prism diopters higher throughout, lying flat as well.", abn: true, ev: ["skew_small"],
        why: "A fourth nerve palsy changes with gaze and head tilt; this does not. A height that falls by half on lying down is specific for a skew deviation (20 of 25 in one series)[@Wong2011], but only 1 of 19 recent ones showed it[@Lemos2018], so no change says nothing here.",
        extra: true
      },
      {
        id: "eom-versions", syn: "eye movements extraocular follow my finger h pattern versions gaze both eyes left gaze right gaze", m: "Versions (both eyes, 9 positions)",
        f: "On LEFT gaze the RIGHT eye stops short of full adduction (about 80% of the range), and the LEFT eye abducts fully with a coarse horizontal jerk nystagmus beating to the left. Right gaze, upgaze and downgaze are full.",
        abn: true, ev: ["ino_right", "left_abduction_full"],
        why: "Look at both eyes. Is the problem that the left eye cannot get out (abduction, sixth nerve), or that the right eye cannot get in (adduction)?",
        anim: { kind: "exam", opts: { lesion: "ino-r" }, label: "Animation of her eye movements", title: "Her eye movements" }
      },
      {
        id: "eom-pursuit", m: "Slow following, then quick looks, one after the other", syn: "pursuit smooth pursuit follow finger compare slow fast speed",
        f: "Following slowly, the right eye comes in to about 80%, and the lag is easy to miss. On quick looks to the left it is plain: the left eye is there first, and the right eye slides in after it.",
        abn: true, ev: ["ino_right"], why: "Range hides what speed shows. If you test only “follow my finger”, a mild case passes as normal.", extra: true,
        anim: { kind: "rig", opts: { scene: "face", person: "ino", eyes: "ino-r", tests: ["left", "horizontal"] }, label: "Animation · slow, then quick", title: "Slow following and quick looks" }
      },
      {
        id: "eom-nine", m: "Prisms in nine positions of gaze", syn: "prism cover test measure deviation nine positions hess exotropia hypertropia diopters",
        f: "Outward deviation of 10 prism diopters on looking left, none on looking straight ahead or right. The right eye sits 2 prism diopters higher in every position.", abn: true,
        ev: ["ino_right", "skew_small"], table: "nine",
        why: "A deviation that grows to one side names the movement that fails. A height that stays the same everywhere is not one weak muscle.", extra: true
      },
      {
        id: "eom-ductions", syn: "each eye alone monocular ductions range of motion adduction abduction", why: "Tested alone, the right eye shows the same limit. A left sixth nerve palsy would show up here as a left eye that cannot turn out.", m: "Ductions (each eye covered in turn)",
        f: "Right eye: adduction −1 and slow; abduction, elevation and depression full. Left eye: full in all directions, including abduction.", abn: true,
        ev: ["ino_right", "left_abduction_full"]
      },
      {
        id: "eom-sacc", syn: "saccades fast eye movements quick looks refixation speed lag", anim: { kind: "rig", opts: { scene: "face", person: "ino", eyes: "ino-r", tests: ["horizontal"] }, label: "Animation · quick looks", title: "Quick looks from side to side" }, m: "Horizontal saccades (refixations between two targets)",
        f: "Leftward saccades: the RIGHT eye’s adducting saccade is slow and drifts in late (adduction lag) while the left eye arrives fast. Rightward and vertical saccades normal.",
        abn: true, ev: ["ino_right"],
        why: "Saccade speed is the most sensitive bedside test of the MLF. Mild INOs can have a full range and only a slow adducting saccade."
      },
      {
        id: "eom-conv", syn: "near target converge look at nose accommodation", anim: { kind: "rig", opts: { scene: "face", person: "ino", eyes: "ino-r", tests: ["near"] }, label: "Animation · near target", title: "Looking near" }, m: "Convergence", f: "Intact: both eyes adduct fully to a near target.", ev: ["conv_intact"],
        why: "The medial rectus, its nerve and its nucleus work, so the adduction failure on lateral gaze is not a third-nerve problem. Preserved convergence fits a lesion of the MLF in the pons, though it is not a strict localizing rule."
      },
      {
        id: "eom-forced", m: "Push the right eye inward with a cotton swab after numbing drops (forced duction)", syn: "forced duction restriction tethered muscle entrapment",
        f: "Not done. The same eye turns in fully for a near target, so nothing is holding it back.",
        why: "A muscle that is swollen or scarred stops the eye in every movement, also on looking near. A full movement in one situation makes the test unnecessary.", extra: true
      },
      {
        id: "eom-nyst", syn: "nystagmus primary position gaze evoked jerk", why: "Nystagmus of both eyes in several directions would point to the cerebellum, the inner ear or a drug. Hers beats in one eye, in one direction of gaze.", m: "Nystagmus in primary position and other gazes",
        f: "No nystagmus in primary position. No vertical, torsional or downbeat nystagmus. Only the abducting nystagmus of the left eye on left gaze.",
        ev: ["no_other_nyst"]
      },
      {
        id: "eom-dipl", syn: "red glass maddox rod crossed uncrossed diplopia which image", why: "The false image is the outer one and belongs to the eye that lags. The patient tells you which eye it is, even when the movement looks full.", m: "Diplopia testing (red glass over the right eye)",
        f: "Horizontal crossed diplopia only on left gaze, widest in far left gaze. The outer (leftmost) image belongs to the right eye: the right eye is the one lagging.",
        abn: true, ev: ["ino_right"]
      },
      {
        id: "eom-okn", syn: "optokinetic drum stripes tape", m: "Optokinetic drum (stripes moving to the right)", f: "Fast phases to the left: the right eye’s adducting fast phases are smaller and slower.",
        abn: true, ev: ["ino_right"], why: "A quick way to bring out slow adducting saccades at the bedside.", extra: true
      },
      {
        id: "eom-sust", syn: "sustained gaze fatigue hold gaze", m: "Sustained left gaze for 60 s, then rest", f: "No change in the adduction lag or the double vision.", ev: ["no_gaze_fatigue"],
        why: "Worsening with sustained gaze and recovery with rest point to myasthenia.", extra: true
      },
      {
        id: "eom-ice", is: "ice-pack", m: "Ice over both closed lids for two minutes, then lids and eyes again", syn: "ice test ice pack myasthenia cold",
        f: "Nothing to measure: both lids stand at 10 mm before and after. The right eye turns in as slowly as before.", ev: ["ice_neg"],
        why: "With a droopy lid, ice lifted the lid in 16 of 20 people with myasthenia and in none of 20 others[@Golnik1999]. Without a droopy lid the test has little to say.", extra: true
      },
      {
        id: "eom-peek", m: "Squeeze the eyes shut against your fingers, then keep them gently closed for 30 seconds", syn: "orbicularis eye closure peek sign strength of the lids",
        f: "Lashes buried, and neither lid can be opened. No white shows after 30 seconds.", ev: ["orbic_strong"],
        why: "The muscle that closes the eye is weak in many people with ocular myasthenia, also when they do not complain of it.", extra: true
      },
      {
        id: "eom-check", m: "Checklist: could a tired junction between nerve and muscle copy this?", syn: "myasthenia mimic checklist pseudo cogan lid twitch fatigue",
        f: "Six points checked, and none of them fits. The movement is slow from its first degree.", ev: ["no_fatigable_ptosis", "no_gaze_fatigue", "no_lid_twitch"], table: "mimic",
        why: "Myasthenia can copy almost any pattern of eye movements, this one too, in published single cases[@Munasinghe2023]. The speed gives it away: a tired muscle starts fast and stops short, a cut cable makes the whole movement slow.",
        extra: true
      },
      {
        id: "eom-hit", syn: "head impulse head thrust hints vor vestibular", m: "Head impulse test",
        f: "Leftward impulses normal. On rightward impulses the right eye lags in adduction with a small corrective saccade in that eye only.", abn: true,
        why: "The vestibular signal for adduction also travels in the MLF, so only the adducting eye lags.", extra: true
      },
      {
        id: "eom-doll", m: "Turn her head slowly from side to side while she looks at your nose", syn: "doll's eyes oculocephalic vestibulo-ocular reflex vor slow head turn",
        f: "With the head turned to the right, the right eye still stops at about 80%, as it does when she looks left by herself. With the head turned to the left, both eyes move fully.", abn: true,
        ev: ["ino_right"],
        why: "The reflex from the inner ear uses the same cable as the voluntary movement. If the reflex had brought the eye all the way in, the fault would lie above the brainstem.", extra: true
      }
    ]
  },
  {
    group: "CN V, VII, VIII and bulbar",
    items: [
      {
        id: "cn5", syn: "trigeminal face sensation cornea jaw masseter", m: "CN V — facial sensation, corneals, jaw", f: "Light touch and pinprick symmetric in V1–V3. Corneal reflexes brisk. Jaw strength normal.",
        ev: ["other_cn_normal"]
      },
      { id: "cn7", syn: "facial weakness smile face droop forehead", why: "The facial nerve loops around the nucleus of the sixth nerve. A normal face puts the lesion beside that loop and not in it.", m: "CN VII — facial strength", f: "Symmetric forehead, eye closure and smile.", ev: ["other_cn_normal"] },
      { id: "cn8", syn: "hearing finger rub weber rinne", m: "CN VIII — hearing", f: "Hears finger rub on both sides. No vertigo.", ev: ["other_cn_normal"] },
      {
        id: "cn9", syn: "palate gag voice tongue sternocleidomastoid shoulder shrug bulbar", m: "CN IX–XII — palate, voice, tongue, SCM", f: "Palate elevates symmetrically, normal voice, tongue midline, normal strength.",
        ev: ["other_cn_normal"]
      },
      {
        id: "cn-water", is: "swallow-screen", m: "Three ounces of water, drunk without stopping", syn: "swallow test water choke cough aspiration dysphagia wet voice",
        f: "90 mL in one go. No cough, and a clear voice a minute later.", ev: ["other_cn_normal"],
        why: "The swallowing centers sit in the medulla, a few centimeters below. It is the question to ask of anybody with a sign in the brainstem before the first tablet.", extra: true
      }
    ]
  },
  {
    group: "Motor",
    items: [
      { id: "mo-tone", syn: "tone spasticity bulk atrophy catch rigidity", m: "Bulk & tone", f: "Normal bulk. Tone normal in the arms; slight catch at the right knee on quick flexion. No clonus at the knee." },
      {
        id: "mo-drift", syn: "pronator drift arms out forearm rolling", why: "The arm that moves less is the weaker one. Rolling is a finer test than pushing against a hand, and it points to the right.", anim: { kind: "rig", opts: { scene: "body", person: "ino", action: "arms", arms: { R: "hold", L: "hold" }, palms: "up", hold: 10 }, label: "Animation · arms out, eyes closed", title: "Pronator drift" }, m: "Pronator drift & forearm roll", f: "No drift. On forearm rolling the left forearm orbits the right slightly (the right moves less).",
        abn: true
      },
      { id: "mo-power", syn: "strength power mrc weakness arms legs muscle", why: "Full strength does not exclude damage of the motor pathway. Look at speed, tone and reflexes next.", m: "Power (MRC) — muscle by muscle", table: "power" },
      { id: "mo-fine", syn: "finger tapping foot taps dexterity speed", why: "Speed suffers before strength when the motor pathway is damaged. A right-hander should be faster on the right.", m: "Fine finger and foot taps", f: "Right finger taps and right foot taps slightly slower than left, although she is right-handed.", abn: true },
      {
        id: "mo-grip", m: "Open and close each fist as fast as possible for ten seconds", syn: "grip release test myelopathy hand finger escape fist opening count",
        f: "Right 18 times, left 24. On the right the little finger opens last.", abn: true, ev: ["umn_right"],
        why: "Most young adults manage about 20 or more. The slower side is her writing hand, which should be the faster one: look at the cord in the neck and at the pathway above it.", extra: true
      },
      {
        id: "mo-fatig", m: "Thirty arm lifts to the side, then shoulders and neck again", syn: "fatigability repeated deltoid proximal weakness exercise neck flexion",
        f: "5/5 before and after, on both sides. Neck flexion 5/5.", ev: ["no_limb_fatigue"], why: "Strength that fades with use points to the junction between nerve and muscle. Hers does not fade.",
        extra: true
      }
    ]
  },
  {
    group: "Reflexes",
    items: [
      { id: "rf-grid", syn: "reflexes knee jerk biceps triceps ankle dtr deep tendon hyperreflexia", why: "Brisk on one side, arm and leg. The motor pathway crosses in the medulla, so ask yourself which side of the body a lesion in the brainstem would affect.", anim: { kind: "rig", opts: { scene: "body", person: "ino", action: "reflex", grades: { biceps: [3, 2], br: [3, 2], triceps: [3, 2], knee: [3, 2], ankle: [2, 2] } }, label: "Animation · tap the reflexes", title: "Tendon reflexes" }, m: "Deep tendon reflexes (grid)", abn: true, ev: ["umn_right"], table: "reflex" },
      {
        id: "rf-jaw", m: "Jaw jerk, compared with the arm reflexes", syn: "jaw reflex masseter level of the lesion brisk reflexes where", f: "Jaw jerk normal. Biceps, brachioradialis and triceps are brisker on the right.", abn: true,
        ev: ["umn_right"],
        why: "The jaw reflex runs through the middle of the pons, the biceps through the fifth cervical segment. Normal above and brisk below puts the damage of the motor pathway in between.", extra: true
      },
      { id: "rf-hoff", syn: "hoffmann finger flick upper motor neuron", why: "A flick of the middle finger bends the thumb. On both sides it can be normal. On one side, with brisk reflexes, it is not.", anim: { kind: "rig", opts: { scene: "hand", person: "ino", action: "hoffmann", side: "R" }, label: "Animation · her right hand", title: "Hoffmann sign" }, m: "Hoffmann signs", f: "Present on the right, absent on the left.", abn: true, ev: ["umn_right"] },
      { id: "rf-plantar", syn: "babinski plantar toe up going sole", why: "An upgoing toe would settle it. An equivocal one counts when the other side clearly goes down.", anim: { kind: "rig", opts: { scene: "body", person: "ino", action: "plantar", plantar: { R: "mute", L: "down" } }, label: "Animation · both soles", title: "Plantar responses" }, m: "Plantar responses", f: "Right equivocal (no clear flexion, no clear extension); left flexor.", abn: true, ev: ["umn_right"] },
      { id: "rf-clonus", syn: "clonus ankle beats", m: "Ankle clonus", f: "Two unsustained beats on the right; none on the left." },
      { id: "rf-abd", syn: "abdominal reflex belly skin", why: "The skin reflex of the belly fades early on the side of a damaged motor pathway, while the tendon reflexes rise.", m: "Superficial abdominal reflexes", f: "Present on the left, reduced on the right.", extra: true }
    ]
  },
  {
    group: "Sensory",
    items: [
      { id: "se-lt", syn: "pinprick light touch sensation sensory level temperature", why: "Pain fibers cross at once in the cord, vibration fibers only in the medulla. Normal pin on both sides says that the damage is small and lies toward the back.", m: "Light touch & pinprick (incl. trunk for a level)", f: "Intact in all four limbs. No sensory level on the trunk." },
      { id: "se-vib", syn: "tuning fork vibration toes 128", why: "Vibration travels in the back of the cord on the same side and crosses in the medulla. The loss is on the right, like the brisk reflexes.", m: "Vibration (128 Hz, timed)", f: "Great toes: right 8 s, left 14 s. Index fingers: right 13 s, left 15 s.", abn: true, ev: ["vib_right_toe"] },
      { id: "se-prop", syn: "proprioception joint position sense", m: "Joint position", f: "Intact at the great toes and fingers to small movements." },
      { id: "se-cort", syn: "graphesthesia stereognosis writing on palm cortical", m: "Graphesthesia & stereognosis", f: "Intact in both hands." },
      {
        id: "se-hand", m: "Eyes closed: find a key, a coin and a paper clip in a bag, one hand at a time", syn: "useless hand stereognosis object recognition touch bag keys",
        f: "Names all three with either hand. The right hand needs about 6 seconds for each, the left 3.", abn: true,
        why: "Fourteen months ago she could not find her keys by feel. What is left of that is speed.", extra: true
      },
      {
        id: "se-tinel", m: "Right wrist: Tinel, Phalen, pin on the thumb, the little finger and the back of the hand", syn: "carpal tunnel median nerve ulnar wrist thenar",
        f: "Tinel and Phalen negative. Pin equal on the thumb, the little finger and the back of the hand. Full bulk of the thumb muscles.",
        why: "A nerve trapped at the wrist spares the little finger and the back of the hand. The old label never fitted her story.", extra: true
      },
      {
        id: "se-sacral", m: "Light touch and pin around the sacrum (asked first, with a chaperone)", syn: "perianal saddle sacral sensation s2 s4 cauda equina", f: "Normal on both sides.",
        ev: ["no_bladder"], why: "The sacral fibers run at the edge of the cord. Loss there, or a full bladder, would turn a clinic question into tonight’s question.", extra: true
      },
      {
        id: "se-lherm", syn: "lhermitte neck flexion electric chin to chest", m: "Lhermitte sign (passive neck flexion)", f: "Positive: a brief electric tingle down the back into both hands.", abn: true,
        ev: ["lhermitte_exam"],
        why: "Electric sensations on neck flexion point to the cervical cord (demyelination most often, but also B12 deficiency, compression or radiation). A negative test does not exclude a cord lesion.",
        extra: true
      }
    ]
  },
  {
    group: "Coordination & gait",
    items: [
      {
        id: "co-fnf", syn: "coordination finger to nose heel shin ataxia dysmetria cerebellar", why: "The cerebellum and its connections in the pons are close neighbors of the pathways for the eyes. They are spared.", m: "Finger–nose–finger, rapid alternating movements, heel–knee–shin", f: "Accurate; no dysmetria or dysdiadochokinesia.", ev: ["coord_gait_normal"]
      },
      { id: "ga-casual", syn: "gait walk tandem romberg balance", why: "A normal gait fits a small lesion, and it matters for the decision where she sleeps tonight.", anim: { kind: "rig", opts: { scene: "body", person: "ino", action: "walk", gait: "normal" }, label: "Animation · her gait", title: "Walking" }, m: "Gait, tandem, Romberg", f: "Normal casual gait. Tandem steady for 10 steps. Romberg negative.", ev: ["coord_gait_normal"] },
      {
        id: "ga-hop", m: "Walk on heels, walk on toes, then hop ten times on each foot", syn: "hopping heel walk toe walk leg strength jump", f: "Heels and toes normal. Hops ten times on either foot, a little heavier and less springy on the right.",
        ev: ["coord_gait_normal"], why: "Hopping asks more of a leg than any hand can push against. It shows a slow leg that still has full strength.", extra: true
      },
      {
        id: "co-uhth", m: "Four flights of stairs, then the eyes and the reflexes again", syn: "uhthoff exertion heat exercise test walk stairs", f: "No change: the same lag of the right eye, the same reflexes, nothing new.", ev: ["no_uhthoff"],
        why: "Heat and exertion can bring out a sign for some minutes when a nerve fiber has lost its insulation[@Davis2008]. No change does not argue against it.", extra: true
      }
    ]
  },
  {
    group: "Bladder and scores",
    items: [
      {
        id: "ab-scan", is: "bladder-scan", m: "Bladder scan after she has passed urine", syn: "post void residual ultrasound bladder retention", f: "18 mL.", ev: ["no_bladder"],
        why: "A lesion of the cord can empty the bladder badly before the patient notices. Hers empties.", extra: true
      },
      {
        id: "sc-nihss", m: "NIH Stroke Scale, item by item", syn: "nihss stroke score scale points", f: "1 point, for gaze: the right eye does not move fully to the left. Every other item 0.", abn: true,
        why: "The scale was built for large strokes in the front of the brain. A lesion that keeps her from driving scores 1, and most of her signs score nothing.", extra: true,
        anim: { kind: "rig", opts: { scene: "nihss", person: "ino", side: "R", scores: { "1a": 0, "1b": 0, "1c": 0, "2": 1, "3": 0, "4": 0, "5a": 0, "5b": 0, "6a": 0, "6b": 0, "7": 0, "8": 0, "9": 0, "10": 0, "11": 0 }, found: { "1a": "Awake and talking.", "1b": "Gives the month and her age.", "1c": "Closes her eyes and makes a fist.", "2": "On looking left, the right eye stops short. The left eye moves fully.", "3": "Counts fingers in all four quarters.", "4": "Smile and eye closure equal.", "5a": "Holds for ten seconds.", "5b": "Holds for ten seconds.", "6a": "Holds for five seconds.", "6b": "Holds for five seconds.", "7": "No ataxia.", "8": "Pin equal on both sides.", "9": "Names, reads and describes the picture.", "10": "Clear.", "11": "Notices both sides at once." } }, label: "Score it yourself", title: "NIH Stroke Scale" }
      }
    ]
  }
],

tables: {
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
  nine: {
    cols: ["Prism diopters, seen from in front of her", "Looking to her right", "Straight ahead", "Looking to her left"],
    rows: [
      ["Up", "0", "0", "8 outward"],
      ["Level", "0", "0", "10 outward"],
      ["Down", "0", "0", "9 outward"],
      ["Height, in every position", "right eye 2 higher", "right eye 2 higher", "right eye 2 higher"]
    ]
  },
  mimic: {
    cols: ["Check", "If the junction between nerve and muscle is tired", "Hers"],
    rows: [
      ["Lids, looking up for a minute", "sink", "10 mm, level throughout"],
      ["Quick look back up after looking down", "the lid twitches upward", "no twitch"],
      ["Eyes squeezed shut", "can be opened", "cannot be opened"],
      ["Left gaze held for a minute", "drifts, more double", "no change"],
      ["Shoulders after thirty lifts", "weaker", "5/5"],
      ["Speed of the movement that falls short", "starts fast, stops early", "slow from the first degree"]
    ]
  },
  reflex: {
    cols: ["", "Right", "Left"],
    rows: [
      ["Biceps (C5–6)", "3+", "2+"],
      ["Brachioradialis (C5–6)", "3+", "2+"],
      ["Triceps (C7)", "3+", "2+"],
      ["Patellar (L3–4)", "3+ with crossed adductor", "2+"],
      ["Achilles (S1)", "2+", "2+"],
      ["Jaw jerk", "normal", ""],
      ["Plantar", "equivocal", "flexor"]
    ]
  }
},

dispo: {
  q: "The brain MRI is back: 13 lesions, two enhancing, central veins in most, one paramagnetic rim lesion, the right MLF lesion matching her INO. No infarct, normal vessels and venous sinuses. She is walking, eating and comfortable, with diplopia on left gaze and mild right-sided signs. What is your disposition?",
  options: [
    { id: "home", label: "Discharge home tonight", detail: "Expedited MS clinic in 1–2 weeks; outpatient spine MRI and labs; oral steroids if treating; no driving.",
      then: "She leaves at 22:00 with a patch, a phone number for the night, and a prescription for three mornings of high-dose tablets. The neck and chest MRI is done on Friday and the clinic sees her within ten days. The double vision fades at the same pace, and the largest item of the bill never appears." },
    { id: "obs", label: "ED observation overnight", detail: "Spine MRI in the morning, then home with clinic follow-up.",
      then: "A noisy night on a stretcher. The scanner is free at 07:30, the report is there at 10:40, and she goes home before lunch with tablets and a clinic date. The blood tests follow her there. No admission, and no day lost." },
    { id: "admit", label: "Admit to neurology", detail: "Finish the workup inpatient: spine MRI, LP, labs, IV steroids.", inpatient: true },
    { id: "icu", label: "ICU / step-down", detail: "Close neuro checks.", inpatient: true,
      then: "The intensive care unit declines: she breathes, swallows and walks, and nothing has changed for three days. She goes to the neurology ward half an hour later, with checks every four hours and one more transfer than she needed." }
  ],
  actual: "admit",
  reveal: `<p><b>What happened:</b> she was <b>admitted</b> to neurology for 3 days.</p>
<ul><li><b>Why teams admit:</b> a new symptomatic brainstem attack with enhancing lesions, a fast inpatient workup (spine MRI, LP, antibodies), IV treatment, and time to talk.</li>
<li><b>Why many would not:</b> she is stable and safe at home, the diagnosis is already well supported by one MRI, and spine MRI, LP and antibody tests can be done as an outpatient within days. Oral steroids work as well as IV[@LePage2015].</li>
<li><b>Cost:</b> the admission (MS-DRG 060: multiple sclerosis and cerebellar ataxia without CC/MCC) is about <b>$6,693</b> in national Medicare payment and <b>$51,131</b> in average submitted charges (2024 data), more than everything else in the workup combined.</li></ul>`
},

dx: {
  title: "Relapsing–remitting multiple sclerosis. First recognized attack: right internuclear ophthalmoplegia (probable earlier attack: right-hand sensory episode 14 months before)",
  bullets: [
    "<b>Dissemination in space:</b> periventricular, juxtacortical, infratentorial (right MLF) and spinal cord (C3–C4, T6) = 4 of 5 regions. Optic nerve normal on OCT.",
    "<b>Dissemination in time:</b> enhancing (right MLF, right frontal open ring) and non-enhancing lesions on the same scan.",
    "<b>Supporting evidence, each enough on its own in 2024:</b> DIS in ≥ 4 regions; central vein sign Select-6 (9 of 12 lesions); 6 CSF-restricted oligoclonal bands; κFLC index 28.4 (≥ 6.1).",
    "<b>Why it matters that she has migraine and smokes:</b> with vascular risk factors or migraine, white-matter lesions are less specific, and the 2024 criteria ask for extra evidence such as a cord lesion, positive CSF or the central vein sign[@Solomon2026]. She has all three.",
    "<b>No better explanation:</b> AQP4-IgG and MOG-IgG negative (cell-based); HIV, syphilis and B12 normal; no systemic disease; no restricted diffusion; normal vessels."
  ],
  source: "Composite teaching case written for this conference; not a real patient. The name, MRN and portrait are fictional. Brain images: OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body, healthy woman aged 30–35, CC0). Spine images: OpenNeuro ds005616 (whole-spine, healthy woman aged 23, CC0). Both modified for teaching: lesions, enhancement, central veins and a paramagnetic rim were added digitally; post-contrast T1 and FLAIR* are simulated. Costs: CMS 2026 national Medicare payment amounts and 2024 average submitted charges."
},

cost: {
  team: [
    "cbc",
    "bmp",
    "hcg",
    "ct-head",
    "mri-brain-wwo",
    "mra-head",
    "mra-neck",
    "mrv",
    "mri-c-wwo",
    "mri-t-wwo",
    "mri-l-wwo",
    "lp",
    "csf-cells",
    "csf-prot",
    "csf-glu",
    "csf-gram",
    "csf-me",
    "csf-vdrl",
    "csf-cyto",
    "ocb",
    "iggi",
    "kflc",
    "oph",
    "oct",
    "ana",
    "esr",
    "crp",
    "tsh",
    "b12",
    "folate",
    "vitd",
    "hiv",
    "syph",
    "lyme",
    "ace",
    "apla",
    "a1c",
    "lipid",
    "coag",
    "hbv",
    "hcv",
    "qft",
    "vzv",
    "igs",
    "dsdna",
    "ena",
    "c3c4",
    "rheum",
    "aqp4",
    "mog",
    "nfl",
    "jcv",
    "ivmp"
  ],
  drg: "060", admit: { name: "Multiple sclerosis and cerebellar ataxia without CC or MCC", med: 6693.16, chg: 51130.82 },
  labels: {
    team: "3-day admission, broad panels", core: "core only", reasonable: "LP and CSF, OCT, MRA, Lyme, vitamin D, MOG, oral steroids",
    teamLong: "Every order in the real course, plus a 3-day admission."
  },
  ideal: {
    core: ["cbc", "bmp", "hcg", "mri-brain-wwo", "mri-c-wwo", "mri-t-wwo", "aqp4", "hiv", "syph", "b12"],
    reasonable: ["lp", "csf-cells", "csf-prot", "csf-glu", "ocb", "oct", "mra-head", "mra-neck", "vitd", "mog", "lyme", "oral-steroid"],
    deferred: ["hbv", "hcv", "qft", "vzv", "igs", "jcv"],
    steps: [
      "ED: CBC, BMP and urine hCG (already done). Once neurology localizes the problem to the brainstem, MRI is the test; the non-contrast CT adds little.",
      "Tonight: MRI brain without and with contrast, with DWI, SWI and 3D FLAIR. Add MRA head and neck only if DWI shows an infarct or the onset was abrupt with neck pain.",
      "Home with a plan: no driving while diplopic, oral prednisone 1,250 mg daily for 3 days if treating, MS clinic within 1–2 weeks.",
      "Within days, as an outpatient: MRI cervical and thoracic spine; AQP4-IgG, HIV, syphilis and B12. Optional: LP with cells, protein, glucose and one of OCB or κFLC; OCT; vitamin D; Lyme serology in an endemic area; MOG-IgG if anything is atypical.",
      "In clinic, once a therapy is chosen: hepatitis B and C, QuantiFERON, VZV IgG and immunoglobulins (JCV antibody only before natalizumab)."
    ]
  },
  pearls: [
    "Localize before you image. The exam turned a ‘sixth nerve palsy with possible raised pressure’ into an MLF lesion, which retired the LP and CT venogram the ED asked about.",
    "One MRI brain with contrast, DWI and susceptibility imaging answers stroke, demyelination and mass together[@Barkhof2025].",
    "Image the cord where the cord is: cervical and thoracic. The lumbar spine has no cord, and disc bulges are common in asymptomatic 30-year-olds[@Brinjikji2015].",
    "If you do the LP, send cells, protein, glucose and one of OCB or κFLC[@Hegen2023]. Skip infection panels without fever, meningism, encephalopathy or a real pleocytosis.",
    "Serology with a question: AQP4-IgG, HIV, syphilis, B12. Not a screening ANA: 13.3% of healthy people are positive at 1:80[@Tan1997].",
    "Pre-treatment tests belong to the treatment decision, in clinic.",
    "The admission is the largest single item. A stable patient can often go home with oral steroids and a fast-track plan[@LePage2015]."
  ],
  caveat: "Medicare amounts: CMS clinical laboratory fee schedule (2026 Q4), physician fee schedule (RVU26D, conversion factor $33.4009, no geographic adjustment) and FY2026 inpatient MS-DRG 060 (base rates only). Charges: CMS Medicare Part B national average submitted charges, 2024. Oral prednisone: 2026 Medicaid acquisition cost (NADAC). Neither figure is what a patient pays. Each consult counts as one initial hospital visit (CPT 99222). *Charge not available for at least one item."
},

});
