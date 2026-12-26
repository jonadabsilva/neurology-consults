/* The teaching path of the case "He got lost in his own kitchen": path, slides, quiz, glossary, questions.
   Built from work/rpd/teach/*.js by work/rpd/teach/build.sh. Numbers of the patient: dossiers/rpd.facts.md. Published numbers: dossiers/rpd.md, with [@Key] beside them.
   Rule of this case: the suspicion is named at the step p-name (Day 1, 09:40), as in the story; before that no slide and no step says it. The chart names it in phase 4 only. */
(function(){
const PO = ["superiorparietal", "inferiorparietal", "supramarginal", "precuneus", "lateraloccipital", "cuneus"], paint = (list, side, color, a) => list.map(r => ({ r: r + side, color, a }));
const J = o => JSON.stringify(o).replace(/'/g, "&#39;");
CASEPACK({ id: "rpd", footer: "Consult · 5 South",

pathIntro: "One sequence through his chart and the slides. → moves on, ← goes back. Leave it whenever the room wants to ask, examine or order something, then press → to come back. If you think you know the disease, write it down and keep it to yourself. It is said aloud on Day 1, when the family hears it.",

path: [
  {
    id: "p-goals", phase: 1, slide: "goals", t: 0.5, title: "How this hour works",
    say: "You are the neurology consult team. It is a Wednesday in October, 11:15, and the pager goes off. The question is short and sounds easy."
  },
  {
    id: "p-page", phase: 1, tab: "summary", t: 1, title: "The page",
    act: { rp: "ddx", clock: { t: "Day 0, 11:15", k: [["Ill for", "8 weeks"], ["Memory care bed", "answer by 16:00"]] } },
    say: "George Whitfield is 66 and an architect. Three weeks ago a memory clinic told him that he has Alzheimer disease, and he started donepezil. He is getting worse and jumpy, and his wife Ellen cannot manage at home. Hospital Medicine asks one thing: would memantine help? A memory care unit is holding a bed for him. Write your own list in the panel on the right, one name first.",
    ask: "What would have to be true for this plan to be safe?",
    consider: [
      "The label would have to be right. It rests on a score of 21 of 30, a scan report and one blood test.",
      "The speed would have to fit. The page does not say how he was in June.",
      "“Jumpy” would have to be nerves. Nobody has described yet what his body does.",
      "Everyone since the clinic has read him through the label. Someone would have to look at him with the question open."
    ],
    faq: [
      ["Does memantine help at all?", "A little, in moderate to severe Alzheimer disease: about 3 points on a 100-point scale of severe impairment after six months (3.11, 95% CI 2.42 to 3.92)[@McShane2019]. It answers no question about George."],
      ["Was the memory clinic careless?", "No. A specialist, a scan report and a blood marker agreed, and the marker is accurate in slow illness[@Ashton2024]. Three things can agree and miss the same point."]
    ]
  },
  {
    id: "p-history", phase: 1, tab: "history", t: 1, title: "History: eight weeks, in order",
    act: { hx: ["hx-first", "hx-june", "hx-work", "hx-kitchen", "hx-memory", "hx-tempo", "hx-dxad"] },
    say: "Let Ellen tell it in order. “Everybody asks me about his memory, and it was his eyes.” Eight weeks ago he scraped both sides of the car on the garage door frame. Two weeks later he came home from work, white in the face: he could not draw a stair. Four weeks ago he went to get a glass of water and asked her, “How do I get out of here?” That kitchen has two doors. He designed both of them. The rest is soon told: treated high blood pressure, two glasses of wine a week, nobody in the family with anything like it.",
    ask: "What failed first, and how long did he need from one step to the next?",
    consider: [
      "Seeing failed first. Then reading and drawing, then finding his way, then dressing. Memory is not on this list.",
      "About two weeks. No week stood still.",
      "In June he spoke for forty minutes without notes and drew the stair while he talked. Ask this about everyone with “dementia”: how was he last summer?"
    ]
  },
  {
    id: "p-drawings", phase: 1, slide: "drawings", t: 1.5, title: "The same stair, three times",
    act: { ex: ["vi-cube", "vi-clock", "la-write"] },
    say: "This is the main stair of the library, the way he drew it in June in front of the town board. Watch what happens to the same stair.",
    ask: "Is it the hand that fails, or what guides the hand?",
    consider: [
      "The strokes stay firm, and his power is normal. What is gone is the relation of one line to the next.",
      "At the memory clinic he scored 0 of 5 for drawing and 6 of 6 for the date. The examiner wrote: “poor effort on drawing?”"
    ]
  },
  {
    id: "p-q1", phase: 1, slide: "q1", t: 1, title: "Question 1: what does not fit?",
    say: "A score, a scan report and a blood test stand behind the label, and a specialist put them together.",
    ask: "Vote: which fact fits Alzheimer disease least?",
    consider: [
      "Three findings agree, and none of them is a date.",
      "Keep the blood test in mind. In people who change over years it finds the protein changes of Alzheimer disease well[@Ashton2024]. We come back to what it can say in an illness of weeks."
    ],
    faq: [
      ["Do these protein changes prove where the symptoms come from?", "No. Amyloid, the protein of the plaques, is found in 10% of people with normal thinking at the age of 50 and in 44% at 90 (95% CI 37 to 51)[@Jansen2015]."]
    ]
  },
  {
    id: "p-speed", phase: 1, slide: "speed", t: 1.5, title: "Where is he 28 days later?",
    say: "So measure the speed. The MoCA is a ten-minute test of thinking with 30 points. Four weeks ago he had 21. Alzheimer disease costs about 2.4 points a year[@MiyakawaLiu2022]. You repeat the test today. Put your guess on the line before you see his score.",
    ask: "Where does he land?",
    consider: [
      "At 7 of 30. Typical Alzheimer disease needs almost six years for these 14 points (computed). He needed 28 days.",
      "The test is unfair to a man who cannot see a whole picture. So count only what he hears: 19 of 22 then, 6 of 22 today.",
      "Only the Alzheimer line and his two points are data. We drew the other curves to show a shape."
    ],
    faq: [
      ["Is there a definition of “rapid”?", "One proposal uses the Clinical Dementia Rating: dementia within one year of the first symptom, or loss of all independence within two[@Satyadev2026]."],
      ["Can Alzheimer disease itself be fast?", "Yes. In 32 people with a rapid form, proven after death, median survival was 26 months, and 75% had jerks[@Schmidt2010]. So jerks do not exclude it. Eight weeks from work to full care does not fit even that form."]
    ]
  },
  {
    id: "p-hidden", phase: 1, tab: "history", t: 1, title: "History: what nobody had asked",
    act: { hx: ["hx-firstjerk", "hx-raise", "hx-startle", "hx-fluct", "hx-eyedocs", "hx-nightnurse", "hx-disc"], ex: ["ms-moca", "ms-ear"] },
    say: "Some answers come only if you ask for them. The first jerk was a soup spoon at Sunday dinner, three days before the first tablet. The dose was doubled after one week, because he was worse. A technician at the eye clinic wrote “could not find the light” on a field test that was filed as unreliable. At 03:10 last night a nurse let the bed rail drop, and his whole body jumped.",
    ask: "Which of these facts had already been written down, and who had read them?",
    consider: [
      "The jerks: in the memory clinic’s note, “put down to nerves”. The jump: in last night’s flowsheet. The field test: at the eye clinic. Nobody had seen all three.",
      "“He is the same at ten as he is at four.” Lewy body dementia, a common dementia with visions like his, swings from hour to hour.",
      "Ellen also has a disc from Harbor Imaging in her handbag. “They gave me this. Nobody has asked for it.”"
    ],
    faq: [
      ["Did the donepezil make him worse?", "Probably a little. In the published cases jerks from this kind of drug were gone within three weeks of stopping it[@Rissardo2023]. It cannot explain the car, the stair and the kitchen, which came before the first tablet."]
    ]
  },
  {
    id: "p-vision", phase: 1, slide: "vision", t: 1.5, title: "Look through his eyes",
    act: { ex: ["vi-acuity", "cn-fundi", "la-read", "la-name", "vi-picture", "vi-reach", "vi-handle"] },
    say: "12:05, bed 14. Two eye doctors found healthy eyes: sharp single letters, normal retinas. So look through them. Move the pointer over his kitchen, then over the door, then over the word.",
    ask: "The handle is in front of him. Why does he not find it?",
    consider: [
      "One thing at a time. While he sees the wood there is no handle, and when he sees the handle there is no door.",
      "Put a cup into his hand and he drinks. Touch and sound still work."
    ]
  },
  {
    id: "p-q2", phase: 1, slide: "q2", t: 1, title: "Question 2: where in the brain?",
    say: "He still says, “My eyes are playing tricks on me.” By sight he names one of six objects, by touch all six. The power in both hands is normal.",
    ask: "Vote, and point to the place. Which part of the brain fails?",
    consider: [
      "Healthy eyes and failing sight: show the patient a busy picture, a page of text, a pen held to the side. It takes two minutes.",
      "The eye chart shows one letter at a time. It was the one test he could pass."
    ],
    faq: [
      ["What is this called?", "Bálint syndrome: one object at a time (simultanagnosia), a hand that misses what the eyes have found (optic ataxia), and eyes that do not get to their target. It takes damage on both sides, where the parietal and occipital lobes meet."],
      ["Can a slow disease do this?", "Yes: posterior cortical atrophy[@Crutch2017], most often a form of Alzheimer disease. It takes years. A backup slide puts the two side by side."]
    ]
  },
  {
    id: "p-moves", phase: 1, tab: "exam", t: 0.5, title: "Examination: what “jumpy” looks like",
    act: { ex: ["mv-rest", "mv-fbds", "ms-arousal", "mo-power", "mo-drift", "rf-plantar", "co-nose", "ga-walk"] },
    say: "Write down what you see instead of “jumpy”. At rest his left hand and his shoulders jerk, eleven times in two minutes, each jerk shorter than a blink. With closed eyes the left finger passes his nose by four to five centimeters. He walks on a wide base and would fall without help. Stroke the right sole and the big toe goes up: the long pathway from the left half of the brain is touched as well.",
    ask: "How many different systems are failing here?",
    consider: [
      "Seeing, aiming, walking, the pathway to the right foot, and a brain that jumps. Keep the count; you will need it.",
      "Power is normal, and he was awake for the whole 70 minutes. Delirium, a confusion that swings within the day, looks different.",
      "The rest of the examination in one line: no flapping hands, none of the slowness of parkinsonism, no chewing movements, normal touch."
    ]
  },
  {
    id: "p-startle", phase: 1, slide: "startle", t: 1, title: "Try it yourself: five claps",
    act: { ex: ["mv-clap"] },
    say: "Close your eyes and let somebody clap behind you, five times, without warning. Notice what your shoulders and eyelids do at the first clap and at the last. Then watch a healthy woman of 60, and then George.",
    ask: "What was left of your jump at the fifth clap?",
    consider: [
      "Very little. A healthy startle gets used to a sound that repeats.",
      "Both his arms and his trunk jerk at every clap, and he apologizes each time.",
      "For the ward this is an order: lower the rail by hand, say your name, warn him before you touch him."
    ]
  },
  {
    id: "p-q3", phase: 1, slide: "q3", t: 1, title: "Question 3: what are the jerks?",
    say: "He is awake and polite, and in the middle of a sentence his arm flies up. The clinic wrote “nerves”. The page puts the jerks next to the tablets.",
    ask: "Vote: what are they?",
    consider: [
      "Single, shorter than a blink, at rest, when he reaches, and after a noise: myoclonus.",
      "Read the calendar before you blame the tablet.",
      "Benzodiazepines are calming drugs such as lorazepam. They can wipe out the very waves that the EEG should show, so the EEG comes first."
    ]
  },
  {
    id: "p-where", phase: 1, slide: "where", t: 1, title: "Put the signs on the brain",
    say: "Seeing has its place. Now add the other signs, one at a time.",
    ask: "Which single stroke or tumor could do all of this?",
    consider: [
      "None. The places lie far apart, on both sides, and no artery reaches them all.",
      "What they share is the tempo: healthy in June, and every one of them failing by October.",
      "Look at your own list again. Which name has moved up?"
    ]
  },
  {
    id: "p-dispo", phase: 2, tab: "dispo", t: 1, title: "13:20: where does he go?",
    act: { rp: "ddx", ord: ["moca", "capacity", "cam", "c-cm", "c-pharm"], clock: { t: "Day 0, 13:20", k: [["MoCA", "21, then 7"], ["Memory care bed", "answer by 16:00"], ["Ellen", "six nights on the floor"]] } },
    say: "Dr. Marsh is on the phone and needs one sentence. The memory care unit was Ellen’s own wish. Then she asked the case manager whether she was giving him away.",
    ask: "Choose where he goes, and say your one sentence to Dr. Marsh.",
    consider: [
      "“This is too fast for Alzheimer disease. He needs this bed for 48 hours.”",
      "Moving him tomorrow would end the search with the label still on. Nobody searches in a memory care unit.",
      "Answer the question on the page too: no memantine, and stop donepezil and trazodone today.",
      "What Ellen asked for is a safe place. For two days that place is here."
    ]
  },
  {
    id: "p-board", phase: 2, slide: "board", t: 1.5, title: "Question 4: the first 48 hours",
    act: { dispo: "stay", stop: ["st-donep", "st-trazo", "st-loraz"], ord: ["tx-stop", "nur-startle", "nur-fall", "nur-driving"], clock: { t: "Day 0, 13:45", k: [["Search ends", "Friday, 13:45"], ["Causes on the list", "15"], ["Of these treatable", "14"]] } },
    say: "He stays. Here are twenty things you could order tonight and fifteen causes. The nurse draws the blood in five minutes.",
    ask: "Which ten would you send in the first 48 hours?",
    consider: [
      "Treatable causes first, all at once. Doing one test after the other costs days, and he loses ground every few days.",
      "The order matters: blood before thiamine, spinal fluid before any steroid, EEG before any benzodiazepine.",
      "Every line should answer a question about him. The order page also offers a complete panel of 56 lines. It always finds something, and then somebody has to explain that something to Ellen."
    ],
    faq: [
      ["Why thiamine, in a man who drinks two glasses of wine a week?", "For weeks he has eaten about two thirds of his usual meals. Wernicke encephalopathy, brain damage from a lack of this vitamin, is unlikely here, cheap to treat and terrible to miss. European guidance: 200 mg three times a day, before any sugar[@Galvin2010]."]
    ]
  },
  {
    id: "p-primer", phase: 2, slide: "primer", t: 0.5, title: "Skill: four pictures of one slice",
    act: { ord: ["tx-thiamine", "ammonia", "esr", "crp", "etoh", "tsh", "lvl-li", "uds"], hold: { until: "p-new", ids: ["b12", "folate", "hiv", "syph"] }, clock: { t: "Day 0, 16:30", k: [["Blood so far", "normal"], ["Thiamine", "first dose at 14:05"], ["Ellen’s disc", "loading"]] } },
    say: "The first blood results are back: ammonia, thyroid, lithium and inflammation are normal. The outside scan is loading from Ellen’s disc. Before you open any scan, know what each picture can show you.",
    ask: "Which of the four would you look at first in someone who is losing ground within weeks?",
    consider: [
      "Diffusion, with the ADC beside it. It shows tissue in trouble now; the other three show mostly what has already happened.",
      "Normal cortex is a little brighter than the white matter under it, the same on both sides."
    ]
  },
  {
    id: "p-old", phase: 2, tab: "imaging", t: 1.5, title: "17:20: open the old scan yourself",
    act: { hold: { until: "p-new", ids: ["c-nrad", "c-nop"] }, ord: ["outside-mri", "c-sw", "c-ot", "c-geri"], viewer: { order: "outside-mri", findings: false }, clock: { t: "Day 0, 17:20", k: [["Old scan", "five weeks old"], ["Report", "“mild volume loss”"], ["Opening it", "costs nothing"]] } },
    say: "Harbor Imaging, five weeks ago. The report: “Mild generalized volume loss for age. No acute infarct, mass or hemorrhage.” Do not take its word. Open each of the five series, scroll from top to bottom, compare left with right, and follow the cortex, the thin outer band. The key Q lets you mark a place.",
    ask: "Put your finger on the one place that you would show to a neuroradiologist.",
    consider: [
      "On T1 the report is right: a brain of 66 years.",
      "It is on the diffusion images. The cortex at the back of the left hemisphere is a little brighter than its twin on the right: a thin line that follows the folds, slice after slice, where his signs pointed at noon.",
      "Dr. Osei, the neuroradiologist, marked the same place before seeing our mark."
    ],
    faq: [
      ["Could it be an artifact?", "It could. Diffusion images are often bright next to bone and air. This one follows the folds, stays on neighboring slices, and sits where the examination had put the trouble."],
      ["Was the report wrong?", "It answered the question on the request, memory loss, and does not mention diffusion. A report comes from someone who has not met the patient. You have."]
    ]
  },
  {
    id: "p-new", phase: 3, tab: "imaging", t: 1, title: "Day 1: the new MRI",
    act: { release: ["c-nrad", "c-nop", "b12", "folate", "hiv", "syph"], ord: ["mri-brain-wwo", "tx-melatonin"], report: ["mri-brain-wwo"], viewer: { order: "mri-brain-wwo", series: "dwi", findings: false }, clock: { t: "Day 1, 09:00", k: [["In the scanner", "50 minutes, awake"], ["At his head", "Ellen"], ["Needle", "11:30, today"]] } },
    say: "Next morning, 07:40. He lies still for fifty minutes without a sedative, because Ellen stands at his head and talks about the library. Read the scan before you read the report.",
    ask: "What is new since the old scan, and what has been left alone?",
    consider: [
      "The line is thick now and on both sides, left more than right: parietal and occipital cortex, the insula (cortex folded in behind the temple) and the cingulate (cortex along the midline).",
      "New in the depth: the caudate and the putamen on both sides, two grey masses together called the striatum. The ADC is low in all of these places.",
      "Left alone: the strip that moves the hand and foot, the thalami, the cerebellum. Nothing takes up contrast.",
      "His toe goes up and his finger misses, although those regions look normal. A place can be ill and look normal."
    ],
    faq: [
      ["Why no anesthetic for the scan?", "He can lie still for a voice he knows. A brain that is failing may not come back to where it was after an anesthetic, and nobody can predict that (expert opinion)."]
    ]
  },
  {
    id: "p-thennow", phase: 3, slide: "thennow", t: 0.5, title: "Five weeks apart",
    say: "The same slice of the same brain, on Day −35 and on Day 1.",
    ask: "If someone had read the old diffusion images in early September, what would have been different for him?",
    consider: [
      "No wrong name, no two drugs, perhaps no fall. And five more weeks for the family to know what they were looking at.",
      "On Day 2 Harbor Imaging corrected its report. Ellen and Peter heard it from us, in person, before the portal could tell them."
    ]
  },
  {
    id: "p-patterns", phase: 3, slide: "patterns", t: 1.5, title: "Question 5: five causes of a bright cortex",
    say: "A bright cortex on diffusion has more than one cause. Here are five scans and five names.",
    ask: "Match them. Which clue did you use for his?",
    consider: [
      "Ribbon plus caudate and putamen, dark on ADC, motor strip spared, weeks of illness: a protein that misfolds. The next step says its name.",
      "His glucose was 104, his ammonia 32, his heart never stopped, and he talks. Each removes one picture."
    ]
  },
  {
    id: "p-name", phase: 3, slide: "name", t: 1, title: "09:40: “What do you think it is?”",
    act: { hx: ["hx-surgery", "hx-blood", "hx-britain", "hx-hunt", "hx-family"], clock: { t: "Day 1, 09:40", k: [["In the room", "Ellen and Peter"], ["Proof", "none yet"], ["Needle", "11:30"]] } },
    say: "The family room, the door closed. The scan is an hour old. Ellen asks, “What do you think it is?” You have a strong suspicion and no proof. The proof, if it comes, takes eight days.",
    ask: "What is the name on your list, and do you say it today?",
    consider: [
      "Creutzfeldt-Jakob disease, a prion disease. A prion is a protein that all of us have in the brain, folded the wrong way, and it makes its neighbors fold the same way. It is no virus and no germ.",
      "Say it today, sitting down, and say how sure you are. The needle needs a reason they understand, and Peter reads every note on the portal.",
      "Say as well what else it could be. An autoimmune encephalitis can be treated, so the search for it goes on today.",
      "Then ask the questions that belong to this name: brain surgery, grafts, growth hormone, Britain, blood, deer. He has given blood at the firehouse for forty years, and every November he hunts deer at the camp of Ray, Ellen’s brother. Both answers are written down for later."
    ],
    faq: [
      ["How sure can you be on Day 1?", "A fast dementia with jerks, visual and cerebellar signs and a typical MRI already meets the U.S. criteria for probable disease[@NPDPSC2018]. Even so, in 770 patients the scan was read as positive in 2.6% of those who had something else[@Bizzi2020]."],
      ["Why is the name not in the chart?", "That was agreed with Ellen and Peter: first spoken, then written. Until the result is there the notes say “the condition we are most worried about”."]
    ]
  },
  {
    id: "p-fluid", phase: 3, tab: "results", t: 1, title: "Thursday: the needle, and what comes before it",
    act: { rsel: "csf", ex: ["sa-proxy"], ord: ["c-prion", "nur-proxy", "lp", "csf-cells", "csf-prot", "csf-glu", "csf-lactate", "tx-b12"], hold: { until: "p-q5", ids: ["csf-ae", "ae-serum", "thiamine", "bismuth", "heavy-metals", "csf-cyto", "csf-gram", "eeg"] }, clock: { t: "Day 1, 13:30", k: [["Proxy form", "signed 10:30"], ["Needle", "11:35"], ["Frozen sample", "leaves 15:30"]] } },
    say: "At 10:30 George signs a form that names his health care proxy, the person who decides when he no longer can. He cannot weigh a lumbar puncture any more, but he can say whom he trusts: Ellen, twice, twenty minutes apart, with the same reason. At 11:35 the needle goes in. One white cell, protein 54, glucose 66.",
    ask: "What has this fluid made unlikely, and what is still open?",
    consider: [
      "One white cell speaks against an infection, a lymphoma and an active inflammation. The herpes test is negative by evening.",
      "Protein 54, with a limit of 45, is a small flag without a name.",
      "Still open: the neural antibodies, back on Day 6, and one frozen tube for a reference laboratory. There a seeding test, RT-QuIC, looks for the misfolded protein itself.",
      "That laboratory takes samples from Monday to Thursday. A puncture on Friday would have brought its answer four days later."
    ],
    faq: [
      ["Can he consent?", "Not to the puncture: after one sentence the question is gone. Naming a person he trusts asks less of him. Ask early. A week later he could not have done it."],
      ["May staff refuse a lumbar puncture in a case like this?", "No. It needs a trained operator, a single-use kit, gloves, an eye shield, coded samples and a call to the laboratory. The fluid is how you find what can be treated."]
    ]
  },
  {
    id: "p-q4", phase: 3, slide: "q4", t: 1, title: "Question 6: two weak flags",
    act: { ord: ["csf-hsv", "csf-vzv", "csf-vdrl", "ocb", "iggi", "mma", "copper", "ana", "ena", "dsdna", "tpo", "ct-cap", "c-infctrl"], clock: { t: "Day 2, 18:00", k: [["Infection, thyroid, copper", "normal"], ["CT of the trunk", "no tumor"], ["Frozen sample", "arrived 10:05"]] } },
    say: "Friday evening. Almost everything is back, and normal. Two flags are left: thyroid antibodies and an ANA, an antibody against cell nuclei, both weak. On rounds somebody says “Hashimoto encephalopathy”, a rare illness that by definition gets better with steroids. Everybody in the room would like it to be that.",
    ask: "Vote: what do you do with two weak flags?",
    consider: [
      "Hope makes a weak flag look strong. Yesterday a family heard the worst name, and here is a better one.",
      "Decide before you order a test what you will do if it comes back weakly positive.",
      "The vitamin B12 of 238 is borderline too, and that one is worth treating: cheap, harmless, and it closes a question."
    ]
  },
  {
    id: "p-q5", phase: 3, slide: "q5", t: 1.5, title: "Question 7: steroids while we wait?",
    act: { release: ["csf-ae", "ae-serum", "thiamine", "bismuth", "heavy-metals", "csf-cyto", "csf-gram", "eeg"], ord: ["thiamine", "bismuth", "heavy-metals", "csf-cyto", "csf-gram", "eeg", "tx-lev", "tx-clz", "tx-bowel", "c-neuroimm"], clock: { t: "Day 6, 15:00", k: [["Neural antibodies", "negative"], ["First EEG", "slow, no seizure"], ["Reference laboratory", "Friday"]] } },
    say: "Tuesday. The antibody panels are negative. He speaks in short sentences and needs two people to walk. The reference laboratory will answer on Friday, in three days. Tom, the younger son, is on the phone and asks: “What do we lose?”",
    ask: "Vote, and answer Tom.",
    consider: [
      "Tom’s question is fair. An autoimmune dementia is the last treatable rival. One in three of the people who improved on treatment had first been told that they had a degenerative or a prion disease[@Flanagan2010].",
      "What he could lose is sleep and calm, in a week when he still knows Ellen’s voice."
    ],
    faq: [
      ["When would you not wait?", "Cells in the fluid, a bright temporal lobe on FLAIR, low sodium, or quick pulls of one arm and the face. Then draw blood and fluid, and start the same day."],
      ["Can an autoimmune encephalitis look like a plain dementia?", "Yes. Of 175 people of 45 or older with one of four antibodies, 67 (38%) met criteria for dementia without prominent seizures, and a quarter of these had no inflammation on MRI or in the fluid. Most (84%) improved with treatment[@Bastiaansen2021]."]
    ]
  },
  {
    id: "p-twice", phase: 3, slide: "twice", t: 1, title: "Day 8: record it again",
    act: { ord: ["eeg-2", "c-epilepsy", "c-slp"], clock: { t: "Day 8, 15:00", k: [["Jerks in two minutes", "14"], ["Walking", "two people"], ["Water test", "he coughs"]] } },
    say: "The first EEG, on Day 3, was slow, with a few sharp waves. Then he changed, so the test was repeated. Here are ten seconds of each.",
    ask: "Which page was recorded on Day 8, and what gives it away?",
    consider: [
      "A periodic pattern, and not status epilepticus, a seizure that does not end: he is awake, and nothing changes in speed, shape or place.",
      "If lorazepam makes the waves disappear, that proves nothing. Only a man who wakes up better would."
    ]
  },
  {
    id: "p-result", phase: 4, tab: "results", t: 1, title: "Friday, 14:20: the laboratory calls",
    act: { rp: "engine", rsel: "csf", ord: ["csf-rtquic", "csf-1433", "csf-ttau"], clock: { t: "Day 9, 14:20", k: [["Sample frozen", "Day 1"], ["Family room", "15:10"], ["Portal", "not before the talk"]] } },
    say: "The reference laboratory phones before it releases anything. The seeding test, RT-QuIC, is positive: all four wells rose, and the control fluid stayed dark. The suspicion of Day 1 is as certain as it can be in life. The panel on the right has counted every answer and every sign since the first minute. Now it is open.",
    ask: "At which moment did this disease take the first place, there and on your list?",
    consider: [
      "On this path it took the lead during the history and stood near 50% after the examination, before a single test. The scans and the fluid made it nearly certain.",
      "The engine is a teaching model. It counts what you found and does not know what you forgot to ask.",
      "14-3-3 is positive too, and total tau is 6,120 pg/mL, with a limit of 1,149. Both rise whenever many nerve cells die. A positive 14-3-3 alone is not enough: people with treatable illnesses have been given this diagnosis because of it[@Chitravas2011]."
    ]
  },
  {
    id: "p-dx", phase: 4, slide: "dx", t: 1, title: "When each piece could be seen",
    say: "Creutzfeldt-Jakob disease, in its sporadic form: he did not catch it, and nobody caused it. When it begins with vision, as it did with him, it carries a second name, Heidenhain. Now look back.",
    ask: "Which piece was there first, and who had it in hand?",
    consider: [
      "The ribbon, five weeks before the page, in Ellen’s handbag.",
      "The speed and the startle were at the bedside on Day 0, for nothing.",
      "With the examination and the MRI he met the criteria for probable disease before the laboratory called. In anyone with a neuropsychiatric illness a positive RT-QuIC is enough by itself[@NPDPSC2018]."
    ],
    faq: [
      ["How sure are we?", "As sure as one can be in life. RT-QuIC was negative in 98.5% of people without the disease in a series checked at autopsy[@Rhoads2020], and the scan, the EEG and the signs agree. Only brain tissue makes it definite[@NPDPSC2018]."],
      ["How rare is it?", "One to two people in a million each year, in the United States as in other countries[@CDCcjd2026]. From the age of 65 it was 4.8 per million in the American death records of 1979 to 2006[@Holman2010]."],
      ["How often does it begin with the eyes?", "In about 5% of patients by the 2026 recommendations[@Ng2026], and in 20 of 85 in one hospital series. In those 20 it was blurred vision in 16 and double vision in 6, alone for a median of three weeks (range 1 to 12)[@Yang2022]."]
    ]
  },
  {
    id: "p-fold", phase: 4, slide: "fold", t: 1, title: "One protein, two shapes",
    say: "No virus and no faulty gene. A protein that all of us carry in the brain can take a second shape, and in that shape it makes its neighbors do the same.",
    ask: "How does one misfolded protein become millions?",
    consider: [
      "The end of each stack turns the next protein, and every break makes new ends.",
      "RT-QuIC borrows the trick: his fluid, a well full of normal protein, a dye that lights up. In diluted brain tissue it finds a millionth of a billionth of a gram[@Chatzikonstantinou2021]."
    ],
    faq: [
      ["Where does the first misfolded protein come from?", "In the sporadic form nobody knows. It strikes one to two people per million a year all over the world, and no exposure explains it[@Holman2010 @Ladogana2005]."]
    ]
  },
  {
    id: "p-tests", phase: 4, slide: "tests", t: 1, title: "What each test is worth",
    say: "Read the specificity first: it says what a positive result is worth. Then the sensitivity: it says what a negative one is worth.",
    ask: "Before the scan he stood at about 50%. Where does a positive scan leave him?",
    consider: [
      "At 97%. If the scan had been normal, 8% would have been left.",
      "What if the scan is positive and RT-QuIC is negative? Then about 78% are left (computed, if the two tests err independently). One negative test does not close a case like his: call the laboratory and repeat it."
    ],
    faq: [
      ["Is the scan as good as the spinal fluid?", "In 88 people who had both, diffusion MRI found 94.9% (95% CI 87.5 to 98.6) and RT-QuIC 86.1% (76.5 to 92.8)[@Bizzi2020]. The scan depends on the eye that reads it."],
      ["What if RT-QuIC is negative and I still believe it?", "Call the laboratory. Sensitivity is lower in the rarer types MM2 and VV1 and in some genetic forms[@Rhoads2020]. The test can be repeated or done on skin or the lining of the nose[@Zhang2024 @Bongianni2017]."]
    ]
  },
  {
    id: "p-missed", phase: 4, slide: "missed", t: 0.5, title: "How often is it missed?",
    say: "The ribbon was on a scan that had been reported as normal for his age. Was that bad luck?",
    ask: "Guess first: in how many of 100 first scans does the report mention the change?",
    consider: [
      "In 47 of 100. Specialists who read the same scans again saw it in 91. The cortex was missed most often[@Carswell2012].",
      "George waited nine weeks for the name. The mean in 97 proven cases was 7.9 months[@Paterson2012]."
    ]
  },
  {
    id: "p-cost", phase: 4, tab: "cost", t: 0.5, title: "What the search cost",
    say: "One minute on what the search cost, before we go to the family.",
    ask: "What would you order again, and what would you leave out?",
    consider: [
      "Medicare pays one sum for the stay. The single tests are shown at their outpatient price so that you can compare them.",
      "The dearest line that nobody needed would have been an amyloid PET, at $4,433."
    ]
  },
  {
    id: "p-drugs", phase: 4, slide: "drugs", t: 0.5, title: "Is there anything that slows it?",
    say: "You will be asked this within five minutes. Be sure of the answer before you open the door of the family room.",
    ask: "Read the chart. Did any of these drugs work?",
    consider: [
      "Not in a randomized trial. In both, the interval includes no effect at all.",
      "The third row looks better. Most of those patients had not been randomized, and the interval ends at 0.999."
    ],
    faq: [
      ["What do the numbers mean?", "A hazard ratio of 1 means that both groups died at the same pace; below 1 the treated group died more slowly. A propensity score matches people who were not randomized on what is known about them. It cannot balance what nobody wrote down."],
      ["Is there a trial for him?", "Not on Day 9. ION717, which lowers the protein, is in an early trial with 85 people; the registry says active, not recruiting[@CTgov2026]. The slide shows this and one antibody. Ask the national center, because this changes."]
    ]
  },
  {
    id: "p-q6", phase: 4, slide: "q6", t: 1, title: "Question 8: your first sentence",
    act: { clock: { t: "Day 9, 15:10", k: [["In the room", "Ellen, Peter, a nurse"], ["Pagers", "outside"], ["Tom", "Ellen will call him"]] } },
    say: "The door is closed and everyone is sitting. Ellen has been reading your face since you came in.",
    ask: "Say your first sentence aloud. Then vote.",
    consider: [
      "Name the disease in the first breath, say that you are sorry, and stop talking.",
      "What you explain before the answer is lost. What you explain after it can be asked again tomorrow."
    ],
    faq: [
      ["Why ask beforehand how they want to hear it?", "It is a step of the usual protocol for bad news[@Baile2000]. On Day 6 the question was easy. On Day 9 it would have been an alarm."],
      ["What if the result reaches the portal first?", "Ask the laboratory to phone you before it is released, and ask the family what they want to do with the portal that day. Peter decided not to open it."]
    ]
  },
  {
    id: "p-said", phase: 4, tab: "notes", t: 0.5, title: "What was said",
    act: { note: "n-day9", rp: "ddx", clock: { t: "Day 9, 16:20", k: [["Told", "Ellen, Peter, George"], ["Tom", "Ellen called him"], ["Palliative care", "tomorrow"]] } },                             /* the family part needs no probabilities beside it */
    say: "This is the note from an hour later. Ellen was quiet for a while, and then she asked four questions. Each got an answer of one or two sentences.",
    ask: "“So nobody could have fixed it.” What do you say?",
    consider: [
      "No. Not in August, not now. An earlier answer would have spared him the wrong name and the wrong pills. It would not have saved him.",
      "Peter had been afraid that you could have fixed it if they had made more noise. He needs this sentence as much as she does.",
      "George was told too. Ellen sat on his bed and said, “It isn’t your glasses, love.” He held her sleeve and asked nothing."
    ]
  },
  {
    id: "p-q7", phase: 4, slide: "q7", t: 0.5, title: "Question 9: is he a danger to them?",
    say: "On Day 2 two people on the ward had asked to be taken off his care. After ten minutes of questions both withdrew the request. Now the family asks the same thing. Nora is nine.",
    ask: "Vote: what does she need?",
    consider: [
      "People who care for someone at home will do it for weeks. If you leave any doubt here, they will hold him less.",
      "The rule for instruments is real, and it concerns surgeons, not grandchildren."
    ]
  },
  {
    id: "p-care", phase: 4, slide: "care", t: 1, title: "What can still be treated",
    act: { ord: ["c-pall"], note: "n-pall", clock: { t: "Day 10, 12:40", k: [["Palliative care", "first visit"], ["Tom", "with his father since noon"], ["Jerks in two minutes", "9"]] } },
    say: "Nothing slows the disease. A good deal can be done about each day he has. The line shows his jerks, two minutes every morning. Look ahead for once: it runs to the day he goes home.",
    ask: "The line falls twice. What do you think helped each time?",
    consider: [
      "First the two tablets that were stopped, from 11 to 7 in three days. Later the higher doses, from 14 to 5.",
      "The quiet room does not show on the line, and it did as much as a tablet, says the palliative care team."
    ],
    faq: [
      ["Is haloperidol wrong here?", "Avoid it if you can: it can make a stiff man stiffer. For severe distress the 2026 recommendations prefer lorazepam or midazolam when a drug has to be injected[@Ng2026]."],
      ["Was donepezil a mistake in itself?", "Here, yes: wrong diagnosis, doubled after a week, more jerks and a stagger. It is not forbidden in this disease. A few reports describe help with hallucinations[@Ng2026]."],
      ["Is he in pain?", "The disease itself is not thought to cause pain[@Ng2026]. Nobody can be certain, so his nurses looked for it every day with a scale for people who cannot tell, and found 1 point of 10. Treat pain on suspicion."]
    ]
  },
  {
    id: "p-long", phase: 4, slide: "long", t: 1, title: "“How long?”",
    say: "Ellen asks it on the first day, Peter wants dates. “We don’t know” is true, and it leaves them alone with the question.",
    ask: "Give Ellen an answer in one sentence, with a range.",
    consider: [
      "“Weeks to a few months. Nobody can say which, and we will tell you when we see it coming.”",
      "Say what each step will look like as well: fewer words, then none; in bed within weeks; eyes open without contact; at the end most often a pneumonia.",
      "Ellen wanted every step. Peter wanted a number. Ask which one it is."
    ],
    faq: [
      ["Why do the numbers differ so much?", "Different patients and different care. Two copies of methionine at position 129 made death within 30 days more likely, odds ratio 6.65 (95% CI 3.02 to 14.68)[@Nihat2022]. "]
    ]
  },
  {
    id: "p-talk", phase: 4, slide: "talk", t: 1.5, title: "Sunday, 14:00: the family meeting",
    act: { clock: { t: "Day 11, 14:00", k: [["In the room", "Ellen, Peter, Tom"], ["For ten minutes", "George"], ["Planned", "one hour"]] } },
    say: "It is a Sunday, so that both sons can be here. George sits by the window for the first ten minutes and holds Ellen’s hand. Begin with them: “Tell us what you know.” Tom says that his father has a brain disease that eats him up in weeks, and that there is nothing to do.",
    ask: "Read these lines aloud, slowly, to one person. Where did you want to add something?",
    consider: [
      "Leave the silence alone. It feels longer to you than to them.",
      "Ask what George would say, not what they want for him. It takes weight off their shoulders."
    ],
    faq: [
      ["Does a feeding tube prolong life?", "In severe dementia there is no good evidence that it does[@Davies2021]. In this disease tube feeding goes with longer survival, mostly in a state without contact[@Ng2026]. So it is a question about George, and Ellen had his answer."],
      ["What if the family asks for everything?", "Ask what they hope it would do. Offer what has a goal and a stop date. Decline what has none, and stay in the room when you say so."]
    ]
  },
  {
    id: "p-decide", phase: 4, tab: "notes", t: 0.5, title: "What they decided, and why",
    act: { ord: ["nur-code"], stop: ["st-b12", "st-comfort"], note: "n-family", clock: { t: "Day 11, 15:30", k: [["Decides for him", "Ellen, with both sons"], ["Order written", "15:20"], ["Home", "Tuesday"]] } },
    say: "The plan came out of one story. His friend Walt had spent two years in a home on a feeding tube. George came back from a visit, sat in the car and said, “Not me, El. Promise.” She promised.",
    ask: "Which of these decisions came from medicine, and which came from George?",
    consider: [
      "From George: no tube, no resuscitation, his own room, the north window, nobody alone at night.",
      "From medicine: one more blood test and no others, antibiotics only if they make him more comfortable.",
      "Nobody was asked to decide whether he should die. They were asked who he is."
    ]
  },
  {
    id: "p-children", phase: 4, slide: "children", t: 1, title: "The questions for the night",
    say: "During the hour three questions came up that keep people awake. Is it in our blood? Was it the deer, one week every November at the camp of Ellen’s brother? And what do we tell Peter’s children, Nora and Sam?",
    ask: "Nora is nine and Sam is six. Say it to them in three sentences.",
    consider: [
      "Use the word sick, and say that it is the brain. Say that it is nobody’s fault. Say what they can still do.",
      "Children fill a silence with something worse than the truth.",
      "Bring up the examination after death yourself, and early. Ellen wears the pin that the firehouse gave George for forty years of blood donation. She looked at it and said, “He’d want to give something.”"
    ],
    faq: [
      ["Can George’s blood donations have harmed anyone?", "No such case is known. The American Red Cross followed 826 people who had received blood from 65 donors with this disease and found none[@Crowder2017]. The blood center is told all the same."]
    ]
  },
  {
    id: "p-home", phase: 4, tab: "notes", t: 0.5, title: "Home",
    act: { ord: ["c-autopsy", "c-genetics", "gen-prnp", "c-pubhealth", "c-hospice", "nur-discharge"], note: "n-fu", clock: { t: "Day 78, 10:00", k: [["At home", "nine weeks"], ["From the first sign", "19 weeks"], ["Beside him", "Ellen and Peter"]] } },
    say: "On Day 13 the ambulance took the longer road, past the library, and Ellen told him what the roof looked like. His bed stood at the north window. Sam read to him. He died on Day 77, at 05:40. The note is from the video visit on Day 34, with a few lines from the day after his death.",
    ask: "The right name cured nothing. What did it give this family?",
    consider: [
      "Nine weeks at home, with his sons, and nobody chasing the next pill.",
      "An answer for Peter, Tom and the children: George’s blood showed no inherited form.",
      "An end to new glasses, new pills and a name that did not fit."
    ]
  },
  {
    id: "p-library", phase: 4, slide: "library", t: 0.5, title: "In the spring",
    act: { clock: { t: "Day 159", k: [["The library", "opens its doors"], ["The reading room", "has his name"]] } },
    say: "Leave this picture for a moment before you go on."
  },
  {
    id: "p-tau", phase: 4, slide: "tau", t: 1, title: "Question 10: the blood test that started it",
    act: { ord: ["autopsy"], clock: { t: "Day 173, 15:00", k: [["The report", "sporadic, type MM1"], ["Alzheimer change", "sparse"], ["Blood test, Day −28", "positive"]] } },
    say: "One question is left from the first hour. The report of the brain examination finds sparse Alzheimer change, as in many people of his age. So the thing that the clinic’s blood test is meant to find was hardly there. The test was positive all the same.",
    ask: "Vote: what raised it?",
    consider: [
      "p-tau217 is a changed form of tau, a protein from inside nerve cells. Amyloid plaques are one way to raise it, and prion disease is another: in people whose brains showed no Alzheimer change at all it was still 2.9 times the healthy level[@Coysh2026].",
      "What it can tell: in people who lose memory over years, that amyloid is probably there (area under the curve 0.92 to 0.96, where 1 is perfect)[@Ashton2024]. What it cannot tell: why a man fails within weeks.",
      "The blood test that separates the two is neurofilament, a median of 185 pg/mL against 19[@Coysh2026]. It measures the speed of the damage and names no cause either."
    ],
    faq: [
      ["Do all studies agree?", "That it rises, yes; how much, no. In a second laboratory with another assay it was higher in Alzheimer disease and separated the two somewhat (area under the curve 0.812, 95% CI 0.706 to 0.917)[@Coysh2026]. In an Italian cohort of 100 people it was raised in every type but one, and only slightly in George’s type[@Bentivenga2025]."],
      ["Is one abnormal p-tau test enough to diagnose Alzheimer disease?", "The research criteria of the Alzheimer’s Association accept a single accurate blood marker. The authors of the prion study warn that this will label people with prion disease as Alzheimer disease[@Coysh2026]. Ask for the speed first."],
      ["Would an amyloid PET have helped?", "It would have been negative and would have taken the label away, for $4,433. The diffusion images on the disc did the same for nothing, five weeks earlier."]
    ]
  },
  {
    id: "p-miss", phase: 4, slide: "miss", t: 0.5, title: "Do not miss",
    say: "Each of these steps looked reasonable on its day.",
    ask: "Which of them have you taken yourself?",
    consider: [
      "One habit would have caught it: when someone gets worse within weeks, doubt the diagnosis before you raise the dose."
    ]
  },
  {
    id: "p-take", phase: 4, slide: "take", t: 0.5, title: "Three things to keep",
    say: "Three things to keep from George.",
    ask: "What will you do differently on the next page that says “known dementia, getting worse”?"
  },
  {
    id: "p-debrief", phase: 4, tab: "debrief", t: 0.5, opt: true, title: "What you did today",
    say: "This page compares your session with the team and with the shortest sensible pathway.",
    ask: "Which question would you ask first next time?",
    consider: ["Look at the row of unused questions first. They cost nothing."]
  },
  {
    id: "p-q8", phase: 4, slide: "q8", t: 1, title: "Question 11: the next page",
    say: "The pager goes off again. A woman of 70, “dementia, getting worse”. Six weeks of confusion, sodium 128. Her daughter has a film on her phone.",
    ask: "Vote: what do you do today?",
    consider: [
      "The same speed as George, and another disease. You looked at the jerks and did not stop at the label.",
      "Arm and the same side of the face, two seconds, many times a day. George’s jerks were shorter than a blink and never touched his face."
    ]
  },
  {
    id: "p-quiz", phase: 4, slide: "quiz", t: 7, title: "Team quiz",
    say: "Fifteen questions, about thirty seconds each."
  }
],

slides: [
  {
    id: "title", cls: "s-navy s-cover", kicker: "Consult · Hospital Medicine, 5 South", title: "He got lost in his own kitchen",
    html: `<div class="cover-l"><p class="lede">An inpatient consult, worked through together.</p>
<blockquote class="pull">“66M with Alzheimer’s, wife can’t manage at home, started donepezil three weeks ago, getting worse and jumpy. Outside MRI: mild atrophy. Can you advise on memantine? Case management is working on memory care placement.”<cite>Hospital Medicine, 11:15</cite></blockquote>
<div class="presenter" contenteditable="true" spellcheck="false">Jonadab Silva, MD, PhD · Neurology · Yale</div>
<div class="startbox"><button type="button" class="btn big" data-act="g-next">Start</button><button type="button" class="btn big ghost" data-act="study-start">Study alone</button><span class="hint">→ next · ← back · G glossary · O overview · N notes · F full screen</span></div></div>
<div class="cover-r"><figure class="fig"><img src="img/portrait.svg" alt="Drawing of the patient, a man of 66 with grey hair and glasses"></figure></div>`,
    notes: "About 42 minutes, then a team quiz of 7 to 8. The disease is named on Day 1, at the step “What do you think it is?”; until then say “the condition we are most worried about”. Warn the room at the start that the patient dies: somebody may be caring for a relative with dementia."
  },
  {
    id: "goals", kicker: "The next 50 minutes", title: "You are the neurology consult team",
    html: `<div class="cols2 wide-l big"><div><p class="leadin">By the end you can</p>
<div class="nb"><span class="n">01</span><div><h4>Use the speed of a decline</h4><p>Two scores and a calendar separate a fast dementia from a common one.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Run a search in 48 hours</h4><p>Causes that can be treated come first, in the right order.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Look behind a label</h4><p>See what it rests on, and tell a family what you found and what you do not know.</p></div></div></div>
<div class="sep"><p class="leadin">How this hour works</p><ul class="plain"><li>The chart is live. Ask him and his wife anything, examine anything, order anything.</li><li>Votes are by fingers held against your chest.</li><li>Once you will need your ears, and once your own eyes on a scan.</li><li>An unfamiliar word? G opens the glossary.</li></ul></div></div>`,
    notes: "Thirty seconds, then into the chart."
  },
  {
    id: "drawings", kicker: "The history, on paper", title: "The same stair, drawn three times",
    html: `<div data-anim="rpd-drawings"></div>`,
    notes: "June draws itself in about eight seconds: let it finish. Then one press for each date. All drawings were made for this case."
  },
  {
    id: "q1", spoil: 1, kicker: "Question 1 · vote with your fingers", title: "Which fact fits Alzheimer disease least?",
    html: `<div class="cols2 even"><div><h4 class="lab">What the label rests on</h4><div class="stat"><b>21 of 30</b><span>on the MoCA, a test of thinking, four weeks ago</span></div><div class="stat" style="margin-top:22px"><b>“mild”</b><span>volume loss, says the report of the MRI</span></div><div class="stat" style="margin-top:22px"><b>0.71 pg/mL</b><span>plasma p-tau217, a blood marker of Alzheimer disease; positive above 0.63</span></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>His sight failed before his memory<small>There is a visual form of Alzheimer disease[@Crutch2017]. It takes years.</small></span></li>
<li class="opt ok"><b>B</b><span>Every two weeks he loses something more</span></li>
<li class="opt"><b>C</b><span>He is only 66, young for a dementia<small>An ordinary age for this disease to begin.</small></span></li>
<li class="opt"><b>D</b><span>The scan shows hardly any shrinkage<small>Early in the disease a scan can look normal for the age.</small></span></li></ol>
<div class="strip frag"><b>B.</b> Forty minutes without notes in June, a jacket upside down in September. Alzheimer disease moves in years.</div>
<div class="strip c frag">Three findings agreed on the name. Nobody had measured the speed.</div></div></div>`,
    notes: "Treat the clinic with respect: its evidence was more than many diagnoses have. The next slide measures the speed. The blood test comes back at the very end."
  },
  {
    id: "speed", kicker: "Alzheimer disease against the calendar", title: "Four weeks ago he had 21 of 30 points. And today?",
    html: `<div data-anim="rpd-speed"></div>`,
    notes: "Click on today’s line for the room, then show the answer. 14 points divided by 2.39 a year is 5.9 years. The Alzheimer line is a published average, 2.39 points a year (SD 1.88) in 100 people[@MiyakawaLiu2022]; the rapid form is known from an autopsy series[@Schmidt2010]; the definition in the last step is a proposal of 2026[@Satyadev2026]. Ellen, about the clinic’s “it goes slowly”: “And I thought: slowly?”"
  },
  {
    id: "vision", kicker: "At the bedside, 12:05", title: "Healthy eyes. What does he see?",
    html: `<div data-anim="rpd-vision" data-opts='{"last":4}'></div>`,
    notes: "Move the pointer slowly over the kitchen, the door and the word; without a pointer the figure plays a short tour by itself. At the door ask somebody in the room to find the handle. Objects that switch on and off show the idea of simultanagnosia; nobody can record what he really sees. The place in the brain is the next question, so do not name it yet."
  },
  {
    id: "q2", spoil: 1, kicker: "Question 2 · vote with your fingers", title: "The eyes are healthy. Which part of the brain fails?",
    html: `<div class="cols2 w-3d"><div data-anim="brain3d" data-opts='${J({ show: ["brain"], aspect: 1.12, camera: { az: 226, el: 20, zoom: 0.96 }, rl: false, alt: "A brain seen from behind and from the left, with the letters A to D on four places",
      labels: [{ text: "A: visual cortex", at: [-12, -101, 16], side: "right", width: 5 }, { text: "B: temporal lobe", at: "middletemporal_l", side: "left", width: 5 }, { text: "C: parietal and occipital", at: "inferiorparietal_l", side: "right", width: 6 }, { text: "D: frontal lobe", at: "caudalmiddlefrontal_l", side: "left", width: 5 }],
      steps: [{ camera: { az: 190, el: 24, zoom: 1.12 }, labels: [], paint: paint(PO, "_l", "crimson", 0.92).concat(paint(PO, "_r", "crimson", 0.45)) }] })}'></div>
<div class="sep"><ol class="mcq" data-shown-at="0">
<li class="opt"><b>A</b><span>The visual cortex of one side: half of the picture is missing<small>A man with half a field turns his head and finds the handle. George loses what he is looking at.</small></span></li>
<li class="opt"><b>B</b><span>The temporal lobe: he forgot what things are<small>He names the key the moment it touches his hand.</small></span></li>
<li class="opt ok"><b>C</b><span>Where the parietal and occipital lobes meet, on both sides</span></li>
<li class="opt"><b>D</b><span>The frontal lobes: he does not search<small>He searched the door for 40 seconds, ten centimeters from the handle.</small></span></li></ol>
<div class="strip frag" data-at="1"><b>C.</b> Here the pieces of a scene are joined and the hand gets its address. The left is worse: he reads letters and loses words.</div></div></div>`,
    notes: "The name for it is Bálint syndrome. From behind, his left is on the left of the screen."
  },
  {
    id: "startle", kicker: "Try it yourself", title: "Five claps: what is left of the jump at the last one?",
    html: `<div class="cols2 w-fig"><div data-anim="rig" data-opts='${J({ scene: "body", person: { sex: "f", age: 60, hair: { d: "#65615D", b: "#938E89", l: "#BDB8B3", h: "#E6E3DF" }, browCol: "#7D756D", lines: { crow: 0.6, nl: 0.6, under: 0.5, forehead: 0.3, neck: 0.4 } }, action: "sit", sit: "steady", hands: true, cap: "You first. Then a healthy woman of 60, then George.", w: 960, h: 590, steps: [
      { action: "startle", habituates: true, spontaneous: false, cap: "A healthy woman of 60. Five claps behind her." },
      { person: "rpd", action: "startle", habituates: false, cap: "George. The same five claps." }] })}'></div>
<div class="sep side"><ol class="chk"><li data-cur="0"><b>You.</b> Close your eyes. Somebody claps behind you, five times, without warning.</li><li class="frag" data-at="1" data-cur="1"><b>A healthy person.</b> Eyelids and shoulders jump at the first clap. At the fifth hardly anything is left.</li><li class="frag" data-at="2" data-cur="2"><b>George.</b> Both arms and the trunk, five claps out of five, the last as strong as the first.</li></ol>
<p class="cap frag" data-at="2">A healthy startle gets used to a sound that repeats. One that resists is abnormal[@Brown1991].</p></div></div>`,
    notes: "Clap sharply, with irregular pauses. Wait until the room has done it, then show the healthy woman, then George. The brief jerk of arms and trunk after each clap is the finding; its name is the next question."
  },
  {
    id: "q3", spoil: 1, kicker: "Question 3 · vote with your fingers", title: "He jerks while he talks to you. What is it?",
    html: `<div class="cols2 even"><div><h4 class="lab">Read the calendar</h4><ol class="tline"><li><b>Day −24, Sunday</b>The soup spoon: his first jerk</li><li><b>Day −21, Wednesday</b>First tablet of donepezil, 5 mg</li><li><b>Day −14</b>10 mg after seven days; the label says four to six weeks[@FDAAricept2026]</li><li class="now"><b>Day 0</b>11 jerks in two minutes at rest, and one with every clap</li></ol></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>A side effect of the new donepezil<small>The first jerk came three days before the first tablet.</small></span></li>
<li class="opt"><b>B</b><span>Small seizures that do not stop<small>He talks through them. The EEG will settle it.</small></span></li>
<li class="opt"><b>C</b><span>The attacks of an autoimmune encephalitis<small>Those last a second or two and take the arm and the face together. His last a tenth of a second and spare the face.</small></span></li>
<li class="opt ok"><b>D</b><span>Myoclonus: shocks from an excitable brain</span></li></ol>
<div class="strip frag"><b>D.</b> Stop the donepezil anyway: it can add jerks of its own[@Rissardo2023].</div>
<div class="strip c frag">No benzodiazepine until the EEG is recorded. It can hide what the EEG should show.</div></div></div>`,
    notes: "Option A is the best wrong answer. The memory clinic’s own note of Day −21, the day of the first prescription, already mentions “a few small jerks of the left hand”."
  },
  {
    id: "where", kicker: "Where is the lesion?", title: "Four signs, four places, one speed",
    html: `<div class="cols2 w-3d"><div data-anim="brain3d" data-opts='${J({ show: ["brain"], aspect: 1.12, camera: { az: 190, el: 24, zoom: 1.12 }, alt: "A brain seen from behind and from the left; regions light up one after the other", paint: paint(PO, "_l", "crimson", 0.92).concat(paint(PO, "_r", "crimson", 0.45)), steps: [
      { camera: { az: 196, el: -14, zoom: 1.12 }, "+paint": [{ r: "sca_l", color: "crimson", a: 0.62 }, { r: "aica_l", color: "crimson", a: 0.62 }, { r: "pica_l", color: "crimson", a: 0.62 }] },
      { camera: { az: 236, el: 26, zoom: 1.08 }, "+paint": [{ r: "precentral_l", color: "crimson", a: 0.62 }] },
      { camera: { az: 205, el: 30, zoom: 1.08 }, "+paint": paint(["frontal", "temporal", "postcentral"], "", "pale", 0.85).concat(paint(["precentral"], "_r", "pale", 0.85)) }
    ] })}'></div>
<div class="sep side"><ol class="chk"><li data-cur="0"><b>Seeing.</b> One thing at a time, a hand that misses: both sides at the back, left more. You look from behind, so his left is on the left.</li><li data-cur="1"><b>Aiming.</b> The left finger passes the nose, he walks on a wide base: the cerebellum, on the left.</li><li data-cur="2"><b>The long pathway.</b> Right toe up, right arm sinks: somewhere on its way from the left motor strip.</li><li data-cur="3"><b>The jerks.</b> The cortex as a whole is too excitable.</li></ol>
<div class="strip c frag">No artery and no single tumor reaches all four. Something is moving through the brain itself, week by week.</div></div></div>`,
    notes: "The pyramidal sign and the cerebellar signs are placed by the examination. Tomorrow’s scan will look normal in both places, and that is worth remembering."
  },
  {
    id: "board", kicker: "Question 4 · pick ten", title: "The first 48 hours: twenty tests, fifteen causes",
    html: `<div data-anim="rpd-board"></div>`,
    notes: "Click what the room calls out. Prices: Medicare 2026[@CMS2026]. Turnaround times are estimates, except the five business days of the reference laboratory[@NPDPSCcsf2026]. The 86 of 155 people: [@Satyadev2024]. Plasma p-tau217 is the last question of the hour."
  },
  {
    id: "primer", kicker: "Skill · before you open a scan", title: "Four pictures of one slice",
    html: `<div class="cols2 w-seq"><div data-anim="inlineviewer" data-opts='{"study":"mri0","series":"t1","plane":"ax","world":[0,-18,-14],"zoom":1,"height":560,"cap":"T1","steps":[{"series":"flair","cap":"FLAIR"},{"series":"dwi","cap":"Diffusion (DWI)"},{"series":"adc","cap":"ADC, the map that belongs to it"}]}'></div>
<div class="sep seqlist"><div class="nb" data-cur="0"><span class="n">01</span><div><h4>T1 shows the shape</h4><p>Look here for shrinkage.</p></div></div>
<div class="nb" data-cur="1"><span class="n">02</span><div><h4>FLAIR shows old and new damage</h4><p>Water in the spaces is dark, damaged tissue is bright.</p></div></div>
<div class="nb" data-cur="2"><span class="n">03</span><div><h4>Diffusion shows tissue in trouble now</h4><p>Bright where water can no longer move freely.</p></div></div>
<div class="nb" data-cur="3"><span class="n">04</span><div><h4>ADC is the check</h4><p>A true finding is bright on diffusion and dark here.</p></div></div>
<div class="strip frag">Go slice by slice. Follow the cortex, the thin outer band, and compare left with right.</div></div></div>`,
    notes: "This is George’s outside scan, at the height of the temporal lobes, where the memory clinic would look. Nothing to find on this slice. Do not hint at the others."
  },
  {
    id: "thennow", spoil: 1, kicker: "Harbor Imaging, Day −35 · 5 South, Day 1", title: "The same slice, five weeks apart",
    html: `<div class="cols2 w-seq"><div data-anim="seq" data-opts='{"aria":"The same diffusion slice on Day −35 and on Day 1","items":[{"img":"mri0_ax36_dwi","tab":"Day −35","label":"Day −35","arrow":false},{"img":"mri0_ax36_dwi","tab":"with an arrow","label":"Day −35","dir":[1,0.7]},{"img":"mri_ax36_dwi","tab":"Day 1","label":"Day 1","arrow":false},{"img":"mri_ax36_adc","tab":"Day 1, ADC","label":"Day 1, ADC","arrow":false}]}'></div>
<div class="sep seqlist"><div class="nb" data-cur="0,1"><span class="n">01</span><div><h4>Five weeks before the page</h4><p>A thin, faint line in the cortex of the left parietal lobe, on the right of the picture. The report leaves it out.</p></div></div>
<div class="nb" data-cur="2"><span class="n">02</span><div><h4>This morning</h4><p>Thick now, and on both sides. The strip that moves the hand, in front of it, is spared.</p></div></div>
<div class="nb" data-cur="3"><span class="n">03</span><div><h4>The check</h4><p>The same cortex is dark on the ADC map: water is trapped.</p></div></div>
<div class="strip frag">Dr. Osei marked the same place on the old scan before seeing our mark.</div>
<div class="strip c frag">No new test was needed to see it. Somebody had to open the disc.</div></div></div>`,
    notes: "Click “Day −35” and “Day 1” in turn. The scans share one position in space, so nothing moves and only the cortex changes."
  },
  {
    id: "patterns", spoil: 1, kicker: "Question 5 · match", title: "Which of these five scans is his?",
    html: `<div data-anim="rpd-patterns"></div>`,
    notes: "Click a name, then a picture. The pointer over a picture shows its second level. One volunteer’s real scan carries all five patterns; the distributions come from published series: seizures[@Bosque2024], low oxygen[@MasonSharma2023], low glucose[@Kang2010], high ammonia[@UKingIm2011], and the accuracy in the last step from 770 patients[@Bizzi2020]. LGI1 encephalitis restricted in 0 of 50 and 0 of 57 patients in two cohorts[@Kelly2024]."
  },
  {
    id: "name", spoil: 2, kicker: "Day 1, 09:40 · in the family room", title: "“What do you think it is?”",
    html: `<div class="cols2 even" style="font-size:29px;line-height:1.45"><div><h4 class="lab">What you have</h4><ol class="chk" style="font-size:29px;line-height:1.45"><li><b>Speed.</b> 14 points lost in 28 days</li><li><b>Sight first,</b> with healthy eyes</li><li><b>Jerks</b> at every clap, a stagger, a toe that goes up</li><li><b>The ribbon,</b> with caudate and putamen</li></ol>
<h4 class="lab" style="margin-top:38px">What you do not have</h4><p style="font-size:29px;margin-top:6px">Proof. It takes eight days.</p></div>
<div class="sep"><div class="frag"><p style="font:700 54px/1.15 Georgia,'Times New Roman',serif;color:#961720;margin:0 0 20px">Creutzfeldt-Jakob disease</p>
<p style="font-size:30px;line-height:1.45;margin:0">It is a <b>prion</b> disease. A prion is a protein that all of us have in the brain, folded the wrong way. It makes its neighbors fold the same way. No virus, no germ.</p></div>
<blockquote class="pull frag" style="margin-top:44px;font-size:30px">“One disease worries us more than any other. We are not sure, and we go on looking for what we can treat.”<cite>To Ellen and Peter, sitting down</cite></blockquote></div></div>`,
    notes: "Ask the room for the name before the first press, and give it ten seconds. In the chart the name stays out of the notes until Day 9: first spoken, then written. The two shapes of the protein are drawn on a later slide."
  },
  {
    id: "q4", spoil: 1, kicker: "Question 6 · Day 2, vote with your fingers", title: "Thyroid antibodies 48, ANA 1:80. What now?",
    html: `<div class="cols2 even"><div><table class="bt tight"><colgroup><col style="width:52%"><col style="width:22%"><col></colgroup><thead><tr><th>Back by Friday evening</th><th>George</th><th>Limits</th></tr></thead><tbody>
<tr><td>Ammonia, µmol/L</td><td>32</td><td>11 to 51</td></tr><tr><td>TSH, mIU/L</td><td>2.1</td><td>0.4 to 4.5</td></tr><tr><td>Vitamin B12, pg/mL</td><td>238</td><td>232 to 1,245</td></tr><tr><td>HIV, syphilis, lithium, herpes</td><td>negative</td><td></td></tr>
<tr class="hl"><td>Thyroid peroxidase antibodies, IU/mL</td><td>48</td><td>below 35</td></tr><tr class="hl"><td>ANA</td><td>1:80</td><td>below 1:80</td></tr></tbody></table>
<div class="frag" data-at="2" style="margin-top:16px"><div class="chart" data-chart="weak"></div><p class="cap">Positive in the general population of the United States[@Satoh2012 @Hollowell2002].</p></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt ok"><b>A</b><span>Write them down and go on with the search</span></li>
<li class="opt"><b>B</b><span>Steroids tonight, for Hashimoto encephalopathy<small>Of 144 people sent with this suspicion, 73% had something else[@ValenciaSanchez2021].</small></span></li>
<li class="opt"><b>C</b><span>The complete rheumatology panel<small>More tests, more weak flags, the same question.</small></span></li>
<li class="opt"><b>D</b><span>Ask endocrinology, and pause the search until they answer<small>A normal TSH has answered their question. A pause costs days, and he loses ground every few days.</small></span></li></ol>
<div class="strip frag"><b>A.</b> No fever, no rash, no swelling of the thyroid, a normal TSH: two weak flags without an illness behind them.</div>
<div class="strip c frag" data-at="2">Test a healthy person for both, and about one time in four something is positive.</div></div></div>`,
    notes: "The one in four is computed: 1 minus 0.862 times 0.887, if the two are independent. Among the 144 people sent for suspected Hashimoto encephalopathy, the titer did not separate those with an autoimmune disease from the others[@ValenciaSanchez2021]."
  },
  {
    id: "q5", spoil: 1, kicker: "Question 7 · Day 6, by phone with Tom", title: "Steroids while we wait for the answer?",
    html: `<div class="cols2 even"><div><h4 class="lab">What you know on Day 6</h4><ul class="plain"><li>Spinal fluid: one white cell, no sign of inflammation</li><li>Neural antibodies: none, in blood and in fluid. The test misses some people</li><li>MRI: the ribbon on both sides, caudate and putamen</li><li>The reference laboratory answers in three days. A fair trial of steroids takes three to five</li><li>Last night was his first good one here, and he still knows Ellen’s voice</li></ul></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Yes, tonight. The fluid is safe in the freezer<small>Many would. But he pays with sleep and calm, and the answer comes before the trial ends.</small></span></li>
<li class="opt"><b>B</b><span>No, whatever Friday brings. The scan has settled it<small>A scan like his was also read in 2.6% of the people who had something else[@Bizzi2020].</small></span></li>
<li class="opt ok"><b>C</b><span>Wait until Friday, and agree today on what starts them</span></li>
<li class="opt"><b>D</b><span>Immunoglobulin instead: it spares his sleep<small>About $16,000 and a risk of clots, without a target.</small></span></li></ol>
<div class="strip frag"><b>C.</b> The family chose this. An antibody, or a negative answer on Friday, starts methylprednisolone the same afternoon.</div>
<div class="strip frag"><b>If you chose A:</b> many good neurologists would. Of 72 people treated on such a suspicion 46 improved[@Flanagan2010].</div></div></div>`,
    notes: "Let somebody in the room answer Tom in plain words. Many good neurologists would have treated: once the fluid is in the freezer, it is a decision about values. On the same day the family was asked how they want to hear the result; Ellen’s answer comes back on Day 9."
  },
  {
    id: "twice", spoil: 1, kicker: "EEG, Day 3 and Day 8", title: "The same man, five days apart",
    html: `<div data-anim="trace" data-opts='${J({ type: "compare", ask: "Which page was recorded on Day 8?", answer: 1, h: 560, items: [
      { type: "eeg", pattern: "slowing", degree: "moderate", hr: 68, seed: "gw3", add: [{ k: "sharp", t: 3.4, at: "parietal", side: "L", amp: 92 }, { k: "sharp", t: 3.46, at: "parietal", side: "R", amp: 74 }, { k: "sharp", t: 8.1, at: "frontal", side: "R", amp: 78 }, { k: "sharp", t: 8.13, at: "frontal", side: "L", amp: 70 }], cap: "Day 3. Slow, with a few sharp waves. Nothing comes back at a steady beat." },
      { type: "eeg", pattern: "gpds", freq: 1, hr: 82, seed: "gw8", cap: "Day 8. The same complex about once a second, on both sides at the same moment." }] })}'></div>
<div class="cols2 even"><div class="strip frag">A clap brings the complexes out, drowsiness thins them: not status epilepticus.</div><div class="strip c frag">The first EEG can come too early. When he changes, repeat it.</div></div>`,
    notes: "Day 3 was recorded before any benzodiazepine, Day 8 after 0.25 mg of clonazepam the evening before. A larger dose can remove the complexes without helping the patient."
  },
  {
    id: "dx", spoil: 2, kicker: "Looking back from Day 9", title: "When each piece could be seen",
    html: `<div class="chart tall" data-chart="dxline"></div>
<div class="cols2 even" style="margin-top:14px"><div class="strip c frag">On the day of the page four of the six pieces were already there. One of them was in her handbag.</div><p class="small frag">Sporadic form, visual (Heidenhain) variant. Probable by U.S. criteria from Day 1, when examination and MRI came together[@NPDPSC2018]; definite only after an examination of the brain.</p></div>`,
    notes: "The criteria stand on a backup slide[@NPDPSC2018]. In one series 20 of 85 patients had this visual form[@Yang2022]."
  },
  {
    id: "fold", spoil: 2, kicker: "The mechanism", title: "One protein, two shapes",
    html: `<div data-anim="rpd-fold"></div>`,
    notes: "Real backbones: the human protein in solution[@Zahn2000] and one layer of a prion fibril from a hamster brain[@Kraus2021]; the way from one to the other is our drawing. Let each fold play before you speak. RT-QuIC as a method[@Chatzikonstantinou2021]; its second generation turned about 80% of the earlier false negatives positive[@Franceschini2017]."
  },
  {
    id: "tests", spoil: 2, kicker: "How sure can we be?", title: "What a positive is worth, and what a negative is worth",
    html: `<div data-anim="rpd-tests"></div>`,
    notes: "Step 2 asks for a prediction on the ladder. The names under it switch between MRI, RT-QuIC and EEG. Rows come from different studies: RT-QuIC[@Watson2022 @Rhoads2020], diffusion MRI[@Bizzi2020 @Vitali2011], 14-3-3[@Sun2022 @Stoeck2012], EEG[@Steinhoff2004], tau[@AbuRumeileh2019]. The criteria combine them[@NPDPSC2018]."
  },
  {
    id: "missed", spoil: 2, kicker: "Harbor Imaging was not alone", title: "How often does the first report mention it?",
    html: `<div class="cols2 wide-l"><div><figure class="fig"><img src="img/k_mri0_found.webp" alt="Four diffusion slices of the first scan with arrows on a faint bright line in the left occipital and parietal cortex" style="width:100%"><figcaption>His own first scan, Day −35. Arrows: the line that the report leaves out.</figcaption></figure>
<div class="frag" style="margin-top:22px"><div class="chart" data-chart="missed"></div><p class="cap">First MRI of 91 people with sporadic Creutzfeldt-Jakob disease, 95% intervals computed from the counts[@Carswell2012].</p></div></div>
<div class="sep"><h4 class="lab frag" data-at="2">What the delay looks like</h4><div class="stat frag"><b>18%</b><span>of 97 people had the right name after the first visit[@Paterson2012]</span></div><div class="stat frag" style="margin-top:22px"><b>7.9 months</b><span>mean time from the first symptom to the diagnosis, two thirds of the way through the illness[@Paterson2012]</span></div><div class="stat frag" style="margin-top:22px"><b>8 of 10</b><span>published patients first called Alzheimer disease had a change on diffusion that was overlooked[@Elgenidi2026]</span></div></div></div>`,
    notes: "Take a guess from the room before the first press. In the 2026 series five more patients, seen prospectively, had no diffusion change at all: a normal scan does not exclude the disease either[@Elgenidi2026]."
  },
  {
    id: "cost", spoil: 2, backup: true, kicker: "Cost-aware care", title: "The look that mattered most cost nothing",
    html: `<div data-mount="cost"></div>
<div class="cols3"><div class="nb"><span class="n">01</span><div><h4>The look</h4><p>Opening the old diffusion images: $0, ten minutes, five weeks late.</p></div></div>
<div class="nb sep frag"><span class="n">02</span><div><h4>The search</h4><p>The ten tests of the first 48 hours: about $2,520, less than one amyloid PET.</p></div></div>
<div class="nb sep frag"><span class="n">03</span><div><h4>The calendar</h4><p>A puncture on Friday instead of Thursday: four more days of waiting for the answer.</p></div></div></div>`,
    notes: "Medicare payments of 2026[@CMS2026]."
  },
  {
    id: "drugs", spoil: 2, kicker: "The evidence for treatment", title: "Has any drug slowed it?",
    html: `<div class="chart tall" data-chart="drugs"></div><p class="cap">Hazard ratio of death with 95% interval[@Hak2014 @Geschwind2013 @Varges2017]. Third row: 88 people compared by propensity score and 12 randomized, combined.</p>
<div class="strip c frag">In the two randomized trials: no. Both intervals include no effect at all.</div>
<div class="cols2 even big" style="margin-top:26px"><div class="nb frag"><span class="n">01</span><div><h4>Lower the protein</h4><p>ION717: 85 people in an early trial, closed to new patients, no result on benefit yet[@CTgov2026].</p></div></div>
<div class="nb sep frag"><span class="n">02</span><div><h4>Block it with an antibody</h4><p>PRN100: given to six people. Well tolerated; no claim that it worked[@Mead2022].</p></div></div></div>`,
    notes: "Quinacrine: survival in the first two months. The treated group declined less on two of three functional scales in that time; survival did not differ[@Geschwind2013]."
  },
  {
    id: "q6", spoil: 2, kicker: "Question 8 · Day 9, 15:10, the family room", title: "Your first sentence?",
    html: `<div class="cols2 wide-r"><div><h4 class="lab">In the room</h4><ul class="plain"><li>Ellen, 64, married to him for 38 years</li><li>Peter, 37, who has not opened the portal today</li><li>A nurse they know, a closed door, chairs for everyone</li></ul>
<blockquote class="pull frag" style="margin-top:30px">“From you. Sitting down. The same day. With Peter.”<cite>Ellen on Day 6, asked how she wanted to hear it</cite></blockquote></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>“Let me first explain how this test works, so that the result makes sense.”<small>They will not hear a word before they know the answer.</small></span></li>
<li class="opt ok"><b>B</b><span>“The test is positive. George has Creutzfeldt-Jakob disease. I am so sorry.”</span></li>
<li class="opt"><b>C</b><span>“Before I begin: what do you understand so far, and what have you read?”<small>The right opening on Day 1. Today they know what you were looking for, and they wait for one word.</small></span></li>
<li class="opt"><b>D</b><span>“The test is positive, but there is still a small chance that it is wrong.”<small>Scan, EEG and signs agree with it. A hope that you will have to take back hurts twice.</small></span></li></ol>
<div class="strip c frag"><b>B.</b> Then stop talking. The next word is theirs.</div></div></div>`,
    notes: "Say option B aloud and wait ten seconds without a word, so that the room feels how long that is. Ask, tell, stay with the feeling, then plan: the steps of the SPIKES protocol[@Baile2000]."
  },
  {
    id: "q7", spoil: 2, kicker: "Question 9 · vote with your fingers", title: "Nora wants to climb into his bed. What does she need?",
    html: `<div class="cols2 even"><div><div data-anim="brain3d" data-opts='${J({ show: { head: { glass: 0.86 }, brain: { color: "g2" }, eye: { color: "g2" }, optic: { color: "g2" } }, aspect: 1.2, camera: { az: 58, el: 6, zoom: 1.0 }, alt: "A head made of glass with the brain and the eyes inside", steps: [{ show: { brain: { color: "crimson" }, eye: { color: "crimson" }, optic: { color: "crimson" } } }] })}'></div><p class="cap frag" data-at="1">Crimson: brain, spinal cord and the back of the eye. Instruments that touch them need a special protocol[@ACDP1998 @Belay2013].</p></div>
<div><ol class="mcq" data-shown-at="0">
<li class="opt ok"><b>A</b><span>Nothing. She can lie down beside him</span></li>
<li class="opt"><b>B</b><span>A mask and a gown for as long as she visits<small>It does not travel through the air or on clothes.</small></span></li>
<li class="opt"><b>C</b><span>Gloves when she wipes his mouth or holds his cup<small>Nurses wear them for body fluids, with every patient. A granddaughter with a napkin needs none.</small></span></li>
<li class="opt"><b>D</b><span>To wait until infection prevention has agreed<small>They did, on Day 2. He turns his face to voices now. In a month he may not.</small></span></li></ol>
<div class="strip frag" data-at="1"><b>A.</b> No spread through ordinary contact or care is known[@Ng2026]. Standard precautions, no isolation[@ACDP1998].</div></div></div>`,
    notes: "Lumbar puncture: single-use kit, eye shield, coded samples. Never refuse care because of this diagnosis."
  },
  {
    id: "care", spoil: 2, kicker: "What can still be treated", title: "“There’s plenty to do. We just can’t cure it.”",
    html: `<div class="cols2 even"><div><div class="chart tall" data-chart="jerks"></div><p class="cap">George’s jerks, counted by his nurses. One man without a control: a count, not a proof.</p></div>
<div class="sep"><table class="bt"><colgroup><col style="width:36%"><col></colgroup><thead><tr><th>What troubles him</th><th>What helps</th></tr></thead><tbody>
<tr class="frag"><td>Jerks</td><td>Levetiracetam, later clonazepam at night[@Ng2026]. No sudden noise; a word before every touch</td></tr>
<tr class="frag"><td>Things he cannot find</td><td>One at a time, placed in his hand</td></tr>
<tr class="frag"><td>Swallowing</td><td>A small spoon, sitting upright. Stop when he turns away</td></tr>
<tr class="frag"><td>The people in the corner</td><td>Leave them. If he is afraid, lorazepam and not haloperidol</td></tr>
<tr class="frag"><td>Ellen’s nights</td><td>An aide in the mornings, a nurse on the phone, a bed for her</td></tr></tbody></table></div></div>`,
    notes: "The title is Ellen’s answer to Tom on Day 11. The 2026 recommendations: levetiracetam first while people can still walk, clonazepam later; treat jerks when they disturb, explain them when they do not[@Ng2026]."
  },
  {
    id: "long", spoil: 2, kicker: "The course ahead", title: "“How long?”",
    html: `<div class="chart tall" data-chart="long"></div><p class="cap">Dot: median. Thick bar: the middle half. Thin line: full range[@Watson2022 @Yang2022 @Sun2022].</p>
<div class="cols3" style="margin-top:10px"><div class="stat frag"><b>24 days</b><span>median survival after the first visit of a national team, 537 people, range 0 to 1,633[@Nihat2022]</span></div><div class="stat sep frag"><b>77%</b><span>of them had died within 100 days</span></div><div class="nb sep frag"><span class="n">→</span><div><h4>“Weeks to a few months.”</h4><p>Then say what comes next, and who will be there.</p></div></div></div>`,
    notes: "The numbers count from different starting points: from the first symptom in the chart, from the specialists’ first visit below it. Families ask from today. After Day 9 George lived another 68 days; do not say this yet."
  },
  {
    id: "talk", spoil: 2, kicker: "In the family room · Sunday, 14:00", title: "“We cannot cure it. We can do a lot for him.”",
    html: `<div class="cols2 wide-l big"><div class="talk"><p style="font-size:29px">“George has Creutzfeldt-Jakob disease. A protein that all of us have in the brain has folded the wrong way, and it makes others do the same. Nobody did this to him, and nothing that you did or missed brought it on.”</p>
<p class="frag" style="font-size:29px">“We cannot cure it, and no drug slows it. We expect weeks to a few months.”</p>
<p class="frag" style="font-size:29px">“We can quiet the jerks. We can keep him comfortable. We can get him home, to the room with the north window.”</p>
<p class="frag" style="font-size:29px">“You know him best. If he could sit here with us, the way he was in June, what would he say?”</p></div>
<div class="sep"><h4 class="lab">What each line does</h4><ol class="chk"><li><b>The name, and no blame.</b> Families search themselves for the mistake.</li><li><b>The truth about time,</b> as a range.</li><li><b>What we will do.</b> Three things they can check.</li><li><b>His voice.</b> Then listen. Ellen had promised him: no tube.</li></ol></div></div>`,
    notes: "Two people read the lines to each other, slowly, one of them as Ellen. Two minutes are enough. Decisions that day: no resuscitation, no intubation, no feeding tube, food and drink by hand as long as he enjoys it, home with hospice on Tuesday."
  },
  {
    id: "children", spoil: 2, kicker: "The questions for the night", title: "What do we tell the children?",
    html: `<div class="cols2 even"><div><h4 class="lab">For Nora, 9, and Sam, 6</h4><div class="talk"><p class="frag" style="font-size:31px">“Grandpa’s brain is very sick, and the doctors can’t make it better.”</p><p class="frag" style="font-size:31px">“It isn’t your fault, and you can’t catch it.”</p><p class="frag" style="font-size:31px">“He may not look at you, but he can hear you. You can read to him.”</p></div></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>Tom: “Is it in our blood?”</h4><p class="frag">Most likely not. One blood test on George answers for both sons, in about three weeks. Neither needs a test now.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Peter: “Was it the deer?”</h4><p class="frag">No person is known to have caught the deer form of this disease[@Waddell2018]. Nobody can prove a negative, so we record it and report it.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>“May we examine his brain afterward?”</h4><p class="frag">It is the only way to be certain. The national center arranges it, for the brain only, at no cost to you[@NPDPSCautopsy2026].</p></div></div></div></div>`,
    notes: "The words for the children are those that the social worker wrote down with Peter. Raise the examination yourself and early. Afterward the family is asked not to touch or kiss his face, so goodbye comes first, at home. A 72-year-old hunter with this disease was reported in 2026; a link to venison was not shown[@Kotkowski2026]."
  },
  {
    id: "library", spoil: 2, kicker: "The following spring", title: "The library opened in March",
    html: `<figure class="fig"><img src="img/fig_draw_june.webp" alt="Pencil drawing of a library with a wide stair, bookshelves and two people" style="width:100%"><figcaption style="font-size:24px;margin-top:18px">His stair, as he drew it in June. He had wanted to stand under the skylight when the doors opened. The reading room has his name on the door.</figcaption></figure>`,
    notes: "Say nothing for a few seconds. The report of the examination came on Day 170: definite sporadic disease, type MM1. Ellen heard it by phone three days later, with Peter on the line. “So the glasses were fine,” she said."
  },
  {
    id: "tau", spoil: 2, kicker: "Question 10 · one question is left", title: "The Alzheimer blood test was positive. What raised it?",
    html: `<div class="cols2 even"><div><div class="cols2 even" style="gap:28px"><div class="stat"><b style="font-size:46px">0.71 pg/mL</b><span>plasma p-tau217 on Day −28, “positive” above 0.63</span></div><div class="stat"><b style="font-size:46px">“sparse”</b><span>Alzheimer change in his brain, in the report of Day 170</span></div></div>
<div class="frag" data-at="1" style="margin-top:20px"><div class="chart tall" data-chart="ptau"></div><p class="cap">Dot: median. Bar: the middle half[@Coysh2026]. The limit of 0.63 belongs to the same assay[@Ashton2024].</p></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Alzheimer disease as well, too early for the microscope<small>It happens in others. Here the disease that is proven explains the number by itself.</small></span></li>
<li class="opt"><b>B</b><span>The donepezil that he took<small>The blood was drawn a week before the first tablet.</small></span></li>
<li class="opt ok"><b>C</b><span>The prion disease itself</span></li>
<li class="opt"><b>D</b><span>A mix-up of samples in the laboratory<small>No need for one. About three of four people with his disease pass the same limit.</small></span></li></ol>
<div class="strip frag"><b>C.</b> p-tau217 was 3.1 times the healthy level in 121 people with his disease, and 3.9 times in 30 with Alzheimer disease[@Coysh2026].</div>
<div class="strip c frag">In an illness of weeks a positive test says that nerve cells are in trouble. It does not say why.</div></div></div>`,
    notes: "Three of four is computed: the lower quartile of the 121 people was 0.64 pg/mL, measured with the assay whose limit is 0.63. The fold values are medians, with an interquartile range of 2.37 to 4.24 and of 2.71 to 5.88. In people whose brains held no Alzheimer change at all the value was still 2.85 times the healthy level (2.08 to 3.72). Neurofilament separates the two diseases: area under the curve 0.988 against 0.605 for p-tau217[@Coysh2026]."
  },
  {
    id: "miss", spoil: 2, kicker: "Do not miss", title: "Five steps that looked reasonable",
    html: `<table class="bt"><colgroup><col style="width:29%"><col style="width:36%"><col></colgroup><thead><tr><th>What was done</th><th>What went wrong</th><th>Do this instead</th></tr></thead><tbody>
<tr><td>“Dementia” was taken over from the last note</td><td>Every new sign was read through the label</td><td>Ask how he was last summer. Compare two scores</td></tr>
<tr class="hl"><td>The MRI report was read</td><td>It did not mention diffusion</td><td>Open diffusion and ADC yourself</td></tr>
<tr><td>Plasma p-tau217 was sent</td><td>It is raised in prion disease too: about three of four people with his disease pass the same limit[@Coysh2026]</td><td>Do not let it decide when the illness is fast</td></tr>
<tr><td>Donepezil was doubled because he was worse</td><td>More jerks, a stagger, then trazodone for the harm of the first drug</td><td>Worse within weeks: doubt the diagnosis before you raise the dose</td></tr>
<tr><td>Lorazepam for jerks, steroids for hope, before the tests</td><td>One can hide the EEG pattern, the other an inflammation or a lymphoma</td><td>Fluid and EEG first, then treat</td></tr></tbody></table>`,
    notes: "The last row did not happen to George; the consult note of Day 0 ruled it out. It happens often."
  },
  {
    id: "take", cls: "s-navy", spoil: 2, kicker: "To take home", title: "Three things to keep",
    html: `<div class="take"><div class="nb frag"><span class="n">01</span><div><h4>Weeks, not years: that is a different list.</h4><p>He lost 14 points in 28 days. Typical Alzheimer disease takes almost six years for that[@MiyakawaLiu2022].</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>Open the images. A report is somebody’s opinion.</h4><p>The ribbon was five weeks old, paid for, and in his wife’s handbag.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>When nothing cures, there is still a job to do well.</h4><p>Say the name. Say how long. Ask what he would want. Get him home.</p></div></div></div>`,
    notes: "Ask for the room’s points first. The debrief shows these three as well."
  },
  {
    id: "q8", spoil: 2, kicker: "Question 11 · the last patient", title: "Confused for six weeks, sodium 128. What do you do today?",
    html: `<div class="cols2 even"><div><h4 class="lab">A woman of 70, “dementia, getting worse”</h4><div class="stat"><b>6 weeks</b><span>of confusion. In the summer she kept the books of her church</span></div><div class="stat" style="margin-top:22px"><b>128</b><span>mmol/L sodium (135 to 145)</span></div><div class="stat c" style="margin-top:22px"><b>2 seconds</b><span>her right arm and the right side of her face pull together, many times a day, on her daughter’s phone</span></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Call palliative care. It is the same disease<small>Arm and face together and a low sodium: this one can be treated.</small></span></li>
<li class="opt"><b>B</b><span>An antiseizure drug, and see her in a month<small>Such drugs alone stopped these attacks in 9 of 89 people[@Thompson2018].</small></span></li>
<li class="opt"><b>C</b><span>Correct the sodium, then repeat the MoCA<small>The sodium belongs to the illness. It does not explain the attacks.</small></span></li>
<li class="opt ok"><b>D</b><span>Blood and spinal fluid, then steroids the same day</span></li></ol>
<div class="strip frag"><b>D.</b> LGI1 encephalitis. The attacks stopped in 61% of people on steroids and in 7% on immunoglobulin[@Rodriguez2022].</div>
<div class="strip c frag">Do not wait for the antibody. Of 80 people who began with these attacks, 56% had lost cognition after 90 days of them[@Thompson2018].</div></div></div>`,
    notes: "Faciobrachial dystonic seizures: brief pulls of one arm and the same side of the face, many times a day[@Irani2011]. The comparison of steroids and immunoglobulin was retrospective: 49 and 21 people[@Rodriguez2022]."
  },
  { id: "quiz", spoil: 2, kicker: "Team quiz", title: "Fifteen questions", html: `<div data-anim="quiz" data-opts='{"n":15}'></div>`, notes: "One finger for A, two for B, three for C, four for D. Thirty seconds a question." },

  /* ---------------------------------------------------------------- backup */
  {
    id: "b-causes", backup: true, spoil: 2, kicker: "Backup · fast dementia", title: "What a fast dementia turns out to be",
    html: `<div class="cols2 even"><div><div class="chart tall" data-chart="causes"></div><p class="cap">185 people whose dementia came within a year, or cost them all independence within two; two centers in the United States[@Satyadev2026]. Intervals computed. In ten studies with 1,006 people: other degenerative 23%, prion disease 16%, autoimmune encephalitis 12%[@CubasGuillen2025].</p></div>
<div class="sep"><h4 class="lab">STAM3P: one point each[@Satyadev2024]</h4><ul class="plain"><li><b>S</b>eizures</li><li><b>T</b>umor that belongs to the illness</li><li><b>A</b>ge under 50</li><li><b>M</b>RI that suggests autoimmune encephalitis; <b>m</b>ania; <b>m</b>ovement abnormalities</li><li><b>P</b>leocytosis: 10 or more white cells in the spinal fluid</li></ul>
<div class="strip">One point or more: 82 of 86 treatable cases. Three or more: treatable in every one. A version with “dementia within three months” found 96%[@vanSteenhoven2026].</div></div></div>`,
    notes: "George: 0 points, or 1 if myoclonus counts as a movement abnormality. A score of 0 missed 4 of 86."
  },
  {
    id: "b-mimics", backup: true, spoil: 2, kicker: "Backup · mimics", title: "It looked like prion disease and was something else",
    html: `<div class="cols2 even"><div><div class="chart tall" data-chart="mimics"></div><p class="cap">304 people examined after death because prion disease was suspected, and negative for it[@Chitravas2011]. In a Dutch series autoimmune encephalitis was found in 22 of 181[@Maat2015].</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>71 of 304 could have been treated</h4><p>Many did not meet the criteria for the diagnosis they had been given.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>What gives them away</h4><p>Cells in the fluid, contrast uptake, seizures, a low sodium, a scan without restricted diffusion.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Antibodies in serum alone can mislead</h4><p>Among 107 people wrongly told that they had autoimmune encephalitis, a false serum antibody was a common reason[@Flanagan2023]. Send blood and fluid together.</p></div></div></div></div>`
  },
  {
    id: "b-criteria", backup: true, spoil: 2, kicker: "Backup · criteria", title: "Probable in life, definite after an examination of the brain",
    html: `<table class="bt" style="font-size:24px"><colgroup><col style="width:50%"><col style="width:33%"><col></colgroup><thead><tr><th>Probable sporadic disease, U.S. criteria of 2018[@NPDPSC2018]</th><th>George</th><th class="num">Since</th></tr></thead><tbody>
<tr class="hl"><td>One way: a neuropsychiatric illness and a positive RT-QuIC</td><td>positive</td><td class="num">Day 9</td></tr>
<tr><td>Other way: a rapidly progressive dementia, and</td><td>21, then 7 of 30</td><td class="num">Day 0</td></tr>
<tr><td>two of: myoclonus</td><td>rest, reach, clap</td><td class="num">Day 0</td></tr>
<tr><td>visual or cerebellar signs</td><td>both</td><td class="num">Day 0</td></tr>
<tr><td>pyramidal or extrapyramidal signs</td><td>right toe up</td><td class="num">Day 0</td></tr>
<tr><td>akinetic mutism</td><td>not yet</td><td class="num">Day 49</td></tr>
<tr><td>and one typical test: MRI, EEG or 14-3-3</td><td>MRI</td><td class="num">Day 1</td></tr>
<tr><td>No other diagnosis after a routine search</td><td>complete</td><td class="num">Day 6</td></tr></tbody></table>
<p class="cap">The similar European criteria of 2017 found 92.2% of 488 proven cases in life (95% CI 89.5 to 94.4) with a specificity of 80.8% (72.8 to 87.3)[@Watson2022]. The older ones found 77.5%.</p>`,
    notes: "MRI counts as typical with high signal in caudate and putamen or in at least two cortical regions on diffusion or FLAIR."
  },
  {
    id: "b-codon", backup: true, spoil: 2, kicker: "Backup · types", title: "Two sizes of protein, one letter in the gene, six pictures",
    html: `<table class="bt" style="font-size:24px"><colgroup><col style="width:22%"><col style="width:17%"><col></colgroup><thead><tr><th>Type</th><th class="num">Share</th><th>What you see</th></tr></thead><tbody>
<tr class="hl"><td>MM1, MV1</td><td class="num">70%</td><td>George: fast dementia, jerks, periodic EEG; some begin with vision</td></tr>
<tr><td>VV2, MV2</td><td class="num">25%</td><td>Gait and balance first, dementia later; plaques in MV2</td></tr>
<tr><td>MM2, cortical</td><td class="num">rare</td><td>Slow cognitive decline, on average 16 months; RT-QuIC positive in 70%[@Baiardi2026]</td></tr>
<tr><td>MM2, thalamic</td><td class="num">rare</td><td>Sleep is lost first[@AbuRumeileh2018b]</td></tr>
<tr><td>VV1</td><td class="num">rare</td><td>Progressive dementia</td></tr></tbody></table>
<p class="cap">M and V: methionine and valine at position 129 of the gene; 1 and 2: size of the protein fragment. Shares from 300 patients[@Parchi1999]. Longer survival went with younger age, female sex, one copy of each letter and type 2a protein in 2,304 patients[@Pocchiari2004].</p>`,
    notes: "The type is certain only after an examination of the brain. The letters at position 129 come from the blood test and are no disease by themselves."
  },
  {
    id: "b-genetic", backup: true, spoil: 2, kicker: "Backup · genetics", title: "One in ten has an inherited form",
    html: `<div class="cols2 even"><div><h4 class="lab">2,774 people in ten national registries, 1993 to 2000[@Pocchiari2004]</h4><div class="chart tall" data-chart="forms"></div><p class="cap">The registries lie mostly in Western Europe, in the years of the variant form.</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>A variant is not a verdict</h4><p>Lifetime risk runs from under 0.1% to about 100%, depending on the change in the gene[@Minikel2016].</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>The fluid can stay silent</h4><p>RT-QuIC and tau are sensitive with E200K and V210I, and poor in Gerstmann-Sträussler-Scheinker disease and fatal familial insomnia[@Schmitz2022].</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Test the patient first</h4><p>With a counselor and consent[@Appleby2022]. George had no pathogenic variant, so his sons need no test.</p></div></div></div></div>`,
    notes: "A family tree without cases does not exclude an inherited form."
  },
  {
    id: "b-acquired", backup: true, spoil: 2, kicker: "Backup · where it can come from", title: "Hormone, grafts, instruments, blood, venison",
    html: `<table class="bt"><colgroup><col style="width:27%"><col style="width:41%"><col></colgroup><thead><tr><th>Route</th><th>What is known</th><th>George</th></tr></thead><tbody>
<tr><td>Growth hormone from the dead</td><td>226 people[@Brown2012]</td><td>never</td></tr>
<tr><td>Dura mater grafts</td><td>228 people[@Brown2012]</td><td>no brain or spine surgery</td></tr>
<tr><td>Neurosurgical instruments</td><td>4 people worldwide, none in the 30 years before 2013[@Thomas2013]</td><td>none</td></tr>
<tr><td>Blood</td><td>Variant form: yes. Sporadic form: none among 826 recipients from 65 donors[@Crowder2017]</td><td>gave blood for forty years; the center was told</td></tr>
<tr><td>Beef (variant form)</td><td>Four cases in the United States, all most likely infected abroad[@Maheshwari2015]</td><td>two weeks in London, 38 years ago</td></tr>
<tr><td>Deer and elk</td><td>No transmission to people shown[@Waddell2018]; none to macaques in 13 years[@Race2018]</td><td>one hunt a year, tested heads “not detected”</td></tr></tbody></table>`,
    notes: "The disease of deer and elk is called chronic wasting disease. It keeps spreading in North America, so the question stays open[@Bartz2024]. The CDC advises hunters to have the animal tested first, and not to eat it if the test is positive[@CDCcwd2026]."
  },
  {
    id: "b-steroid", backup: true, spoil: 2, kicker: "Backup · if you decide to treat", title: "A steroid trial that can give an answer",
    html: `<div class="cols2 even"><div><table class="bt" style="font-size:24px"><colgroup><col style="width:27%"><col></colgroup><tbody>
<tr><td><b>Before</b></td><td>Fluid drawn and frozen, MRI done, infection excluded</td></tr><tr><td><b>Dose</b></td><td>Methylprednisolone 1 g IV a day for 3 to 5 days</td></tr><tr><td><b>Watch</b></td><td>Glucose, blood pressure, sleep, delirium</td></tr><tr><td><b>Measure</b></td><td>The same score by the same person, on the day before and on a day fixed in advance</td></tr><tr><td><b>Stop</b></td><td>No change by that day: stop, and say so</td></tr></tbody></table>
<p class="cap">Dose and duration are usual practice, not the result of a trial.</p></div>
<div class="sep"><div class="chart tall" data-chart="immune"></div><p class="cap">72 people treated for suspected autoimmune dementia; 26 of those who improved were followed for more than a year[@Flanagan2010]. A subacute start, a fluctuating course, tremor, more than 100 mg/dL of protein or cells in the fluid went with a response.</p></div></div>`,
    notes: "George had none of these predictors except the subacute start."
  },
  {
    id: "b-pca", backup: true, spoil: 2, kicker: "Backup · the slow twin", title: "Posterior cortical atrophy: the same signs, over years",
    html: `<div class="cols2 even"><div class="panels"><figure><img data-img="pet_ref26" alt="Computed PET image of a healthy man"></figure><figure><img data-img="pet_him26" alt="Computed PET image of the patient"></figure><figure><img data-img="pet_z26" alt="Map of the places where he is lower than normal"></figure></div>
<div class="sep"><table class="bt"><colgroup><col style="width:27%"><col style="width:36%"><col></colgroup><thead><tr><th></th><th>Slow twin</th><th>George</th></tr></thead><tbody>
<tr><td>Pace</td><td>years</td><td>weeks</td></tr><tr><td>Jerks, startle</td><td>uncommon at first</td><td>from week 5</td></tr><tr><td>Walking</td><td>normal for long</td><td>lost by week 8</td></tr><tr class="hl"><td>Diffusion</td><td>no ribbon</td><td>ribbon, striatum</td></tr><tr><td>Amyloid PET</td><td>positive in 94%[@Chapleau2024]</td><td>not needed</td></tr></tbody></table>
<p class="cap">FDG-PET, if it had been done: <b>a</b>, a healthy man; <b>b</b>, George; <b>c</b>, where he is lower than normal. The posterior cortex fails in both illnesses, so the scan would not have separated them. Computed images. The syndrome has its own criteria, and prion disease is one of its causes[@Crutch2017].</p></div></div>`,
    notes: "His thalami are low too on the full PET, which fits prion disease better."
  },
  {
    id: "b-tau", backup: true, spoil: 2, kicker: "Backup · blood tests", title: "Which blood test tells prion disease from Alzheimer disease?",
    html: `<div class="cols2 wide-l"><div><div class="chart tall" data-chart="tau217"></div><p class="cap">Prion disease without Alzheimer changes against sporadic Alzheimer disease[@Coysh2026]. A cohort of the UK National Prion Clinic: 204 people with prion disease, 33 with Alzheimer disease. In a second laboratory, with another assay and 67 people, p-tau217 reached 0.812 (0.706 to 0.917) and NfL divided by p-tau217 0.986 (0.966 to 1.000).</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>p-tau217 finds amyloid well</h4><p>Area under the curve 0.92 to 0.96 in three cohorts of aging and memory loss[@Ashton2024]. None of them studied an illness of weeks.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>What a high NfL means</h4><p>Nerve cells are dying fast. It fits prion disease, and also stroke and encephalitis.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>In the fluid</h4><p>Total tau 6,120 with p-tau181 of 38: a ratio of 161. Above 25, with high total tau, specificity was 99.0% and sensitivity 78.5%[@Skillback2014].</p></div></div></div></div>`,
    notes: "The ratio of NfL to p-tau217 is a research result, not a routine report. Read as amyloid, tau and nerve damage together, plasma markers would still have labeled 31 of 118 people with sporadic disease (26%) as Alzheimer disease[@Coysh2026]. In an Italian cohort plasma p-tau217 was raised in every type but VV2, and only slightly in MM1 and MV1[@Bentivenga2025]."
  },
  {
    id: "b-trials", backup: true, spoil: 2, kicker: "Backup · trials", title: "What has been tried, and what is under way",
    html: `<table class="bt" style="font-size:24px"><colgroup><col style="width:25%"><col style="width:40%"><col></colgroup><thead><tr><th>Drug</th><th>Who was studied</th><th>Result</th></tr></thead><tbody>
<tr><td>Quinacrine</td><td>Randomized, 51 people</td><td>Two-month survival no better[@Geschwind2013]</td></tr>
<tr><td>Quinacrine</td><td>107 people, patient preference</td><td>No effect on the course[@Collinge2009]</td></tr>
<tr><td>Doxycycline</td><td>Randomized, 121 people</td><td>Stopped early for futility[@Hak2014]</td></tr>
<tr><td>Doxycycline</td><td>88 observed, 12 randomized</td><td>Slightly longer survival, p = 0.049[@Varges2017]</td></tr>
<tr><td>PRN100, an antibody</td><td>6 people, no control group</td><td>Reached the target level in fluid in 4[@Mead2022]</td></tr>
<tr class="hl"><td>ION717, against the RNA</td><td>Phase 1/2a, 85 people</td><td>Active, not recruiting[@CTgov2026]; no result on benefit</td></tr></tbody></table>
<p class="cap">An advocacy blog reports that the ION717 trial opened again with a third dosing regimen in March 2026[@Cureffi2026]. The national center keeps a list of studies, also for carriers without symptoms[@NPDPSCtrials2026]. Checked in December 2026.</p>`,
    notes: "The idea behind the new drugs: without normal protein the misfolded form has nothing to convert."
  },
  {
    id: "b-infection", backup: true, spoil: 2, kicker: "Backup · infection control", title: "Ordinary care, extraordinary instruments",
    html: `<div class="cols2 even"><div><table class="bt"><colgroup><col style="width:46%"><col></colgroup><thead><tr><th>Contact</th><th>What to do</th></tr></thead><tbody>
<tr><td>Room, visitors, dishes, linen</td><td>As for everyone, open ward[@ACDP1998]</td></tr><tr><td>Blood, urine, wounds</td><td>Gloves, as for everyone</td></tr><tr><td>Lumbar puncture</td><td>Single-use kit, eye shield, coded samples</td></tr><tr class="hl"><td>Brain, spinal cord, back of the eye</td><td>Call infection prevention before the case is booked. Track and quarantine instruments</td></tr><tr><td>PEG tube</td><td>One hospital placed it without a reusable endoscope[@Lear2026]</td></tr></tbody></table></div>
<div class="sep"><div class="stat"><b>19</b><span>incidents reported to the CDC in which other patients may have met contaminated instruments. More than half of the operations had been done to find the diagnosis[@Belay2013]</span></div><div class="stat c" style="margin-top:26px"><b>14%</b><span>of surgical policies in leading U.S. hospitals contained all eight WHO precautions[@Werbaneth2019]</span></div></div></div>
<div class="strip">Think of prion disease before a brain biopsy, not after it.</div>`,
    notes: "Ordinary sterilization does not reliably remove prions. That is a problem of the operating room and never a reason to refuse a lumbar puncture."
  },
  {
    id: "b-biopsy", backup: true, spoil: 2, kicker: "Backup · biopsy", title: "When a piece of brain is worth taking",
    html: `<div class="cols2 even big"><div><div class="chart tall" data-chart="biopsy"></div><p class="cap">Biopsies for dementia at one London hospital[@Schott2010]. Intervals computed from the counts.</p></div>
<div class="sep"><h4 class="lab">Three things that would change the answer</h4><div class="nb"><span class="n">01</span><div><h4>Something takes up contrast</h4></div></div><div class="nb"><span class="n">02</span><div><h4>The fluid shows cells</h4></div></div><div class="nb"><span class="n">03</span><div><h4>RT-QuIC is negative, and he keeps getting worse</h4></div></div>
<div class="strip">Then call neurosurgery and infection prevention in the same minute.</div></div></div>`,
    notes: "The three conditions are the neurosurgeon’s in George’s chart."
  },
  {
    id: "b-grief", backup: true, spoil: 2, kicker: "Backup · palliative care", title: "A third never saw palliative care",
    html: `<div class="cols2 even"><div><h4 class="lab">172 people with prion disease, one health system[@Zayat2025]</h4><div class="chart tall" data-chart="palliative"></div><p class="cap">Counts worked back from the published percentages.</p></div>
<div class="sep"><h4 class="lab">What families named afterward[@Harrison2022]</h4><div class="nb"><span class="n">01</span><div><h4>What hurt</h4><p>The search for the diagnosis, helpers who had never heard of it, and care that outgrew their strength.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>What held</h4><p>Being told what to expect, someone who kept calling, and people who had lived through it.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Start the support before the death</h4><p>Ellen’s contact with the bereavement service began on Day 34.</p></div></div></div></div>`,
    notes: "Twelve caregivers were interviewed, a median of 22 months after the death. The CJD Foundation has a helpline seven days a week, and support groups[@CJDF2026]."
  },
  {
    id: "b-price", backup: true, spoil: 2, kicker: "Backup · the price list", title: "What a fast dementia costs to work up",
    html: `<div class="cols2 even"><table class="bt"><colgroup><col style="width:70%"><col></colgroup><thead><tr><th>Worth it for George</th><th class="num">Medicare 2026</th></tr></thead><tbody>
<tr><td>MRI without and with contrast</td><td class="num">$317</td></tr><tr><td>EEG, each</td><td class="num">$414</td></tr><tr><td>Lumbar puncture, cells, protein, glucose, HSV</td><td class="num">$214</td></tr><tr class="hl"><td>RT-QuIC</td><td class="num">$541</td></tr><tr><td>Neural antibodies, fluid and blood</td><td class="num">$746</td></tr><tr><td>Thyroid, B12, thiamine, HIV, syphilis and more</td><td class="num">$134</td></tr><tr><td>PRNP gene test, answers for both sons</td><td class="num">$275</td></tr><tr><td>Examination of the brain after death[@NPDPSCautopsy2026]</td><td class="num">$0</td></tr></tbody></table>
<table class="bt"><colgroup><col style="width:70%"><col></colgroup><thead><tr><th>Would not have helped</th><th class="num">Medicare 2026</th></tr></thead><tbody>
<tr><td>Amyloid PET</td><td class="num">$4,433</td></tr><tr><td>FDG-PET of the brain</td><td class="num">$1,414</td></tr><tr><td>Exome</td><td class="num">$4,780</td></tr><tr><td>Plasma p-tau217</td><td class="num">$129</td></tr><tr class="hl"><td>Immunoglobulin, 160 g</td><td class="num">$16,023</td></tr></tbody></table></div>
<p class="cap">National payments without geographic adjustment[@CMS2026]. No patient pays these sums, and within a hospital stay they are part of one payment.</p>`,
    notes: "Ammonia, TSH, B12, methylmalonic acid, thiamine, HIV, syphilis, ESR and CRP together: $134."
  }
],

quiz: [
  { q: "A man falls from 21 to 7 points on the MoCA in 28 days. How long does typical Alzheimer disease need for these 14 points?", a: ["About six months", "About one year", "Almost six years", "About twenty years"], c: 2, why: "The average loss is 2.4 points a year (SD 1.9, 100 people)[@MiyakawaLiu2022]. 14 divided by 2.39 is 5.9 years." },
  { q: "“Known dementia, getting worse.” Which question to the family tells you most in ten seconds?", a: ["How was he last summer?", "Is there dementia in the family?", "Does he take his tablets?", "Can he still count money?"], c: 0, why: "The answer gives you the speed, and the speed decides which list of causes you need." },
  { q: "He reads single letters at 20/25, but no words, and he cannot find the door handle in front of him. Where is the damage?", a: ["The retinas of both eyes", "Both optic nerves, behind healthy eyes", "The left frontal lobe, where a search begins", "The parietal and occipital cortex of both sides"], c: 3, why: "Healthy eyes and a world that arrives one piece at a time: Bálint syndrome. The eye chart shows one letter at a time, so he passes." },
  { q: "The first jerk came three days before the first tablet of donepezil. What do you do with the donepezil?", a: ["Continue: it is not the cause", "Stop it: it can add jerks of its own", "Double it: he is getting worse", "Add clonazepam and continue both"], c: 1, why: "It did not start the jerks, and it can make them worse. In published cases such jerks were gone within three weeks of stopping[@Rissardo2023]." },
  { q: "Which order protects the answers you need?", a: ["Steroids first, then spinal fluid, then the EEG", "Lorazepam first, so that he lies still for the rest", "Spinal fluid before steroids, EEG before benzodiazepines", "The order does not matter if all is done in a day"], c: 2, why: "Steroids can hide an inflammation or a lymphoma, and benzodiazepines can remove periodic complexes from the EEG." },
  { q: "An ANA of 1:80 comes back in a man with a fast dementia. How common is a positive ANA in the general population?", a: ["1 in 7", "1 in 100", "1 in 1,000", "1 in 10,000"], c: 0, why: "13.8% of the population (95% CI 12.2 to 15.5)[@Satoh2012]. A weak flag without an illness behind it is background." },
  { q: "Cortex looks bright on diffusion. Which picture tells you that the finding is real?", a: ["T1 after contrast, if it lights up there too", "The ADC map, if it is dark in the same place", "FLAIR, if it is dark in the same place", "The SWI, if a dark line runs along the cortex"], c: 1, why: "Water that cannot move is bright on diffusion and dark on ADC. Bright on both is slow T2 signal shining through." },
  { q: "Which pattern on diffusion fits prion disease best?", a: ["One hippocampus and the pulvinar on the same side", "The back of the internal capsule on both sides", "One wedge in the territory of an artery, with swelling", "Cortical ribbon, caudate and putamen, motor strip spared"], c: 3, why: "Diffusion MRI found 92.1% of cases (95% CI 89.7 to 94.1) with a specificity of 97.4%[@Bizzi2020]. The first pattern points to seizures, the second to low glucose." },
  { q: "The first EEG shows slowing without periodic complexes. What does that exclude?", a: ["Prion disease, as long as he was awake", "Prion disease and seizures, both at once", "Almost nothing: repeat it when he changes", "All causes that could still be treated"], c: 2, why: "The sensitivity is 64%[@Steinhoff2004], and the complexes come in the middle and late stages[@Wieser2006]. George’s came between Day 3 and Day 8." },
  { q: "Typical MRI, typical signs, and RT-QuIC is negative. What now?", a: ["Prion disease is excluded, so look elsewhere", "It is still possible: one in ten with it tests negative", "Repeat 14-3-3, and let that result decide", "Start quinacrine until a second test is back"], c: 1, why: "Sensitivity 90.3%, specificity 98.5% in cases checked at autopsy[@Rhoads2020]. Call the laboratory, repeat the test, and look again for what can be treated." },
  { q: "Why was the spinal fluid taken on Thursday and not on Friday?", a: ["The reference laboratory takes no samples on a Friday", "Fluid is clearer in the first two days of a stay", "The antibody test has to begin on a weekday", "RT-QuIC works only on fluid that was never frozen"], c: 0, why: "The sample is frozen, shipped on dry ice from Monday to Thursday, and reported within five business days[@NPDPSCcsf2026]. One phone call before the needle saved four days." },
  { q: "Which contact with a patient like George needs special precautions?", a: ["Kissing him, also when his mouth is wet", "Sharing his bed and his pillow for weeks", "Washing his dishes and linen without gloves", "Instruments that touched brain, cord or the back of the eye"], c: 3, why: "No spread through ordinary contact or care is known[@Ng2026]. Instruments from these tissues need a special protocol[@Belay2013]." },
  { q: "George’s gene test shows no pathogenic variant. What follows for his sons?", a: ["Both should be tested now, before they plan", "Each of them carries a risk of 50%", "They need no test; their risk is that of everyone", "Their children should be tested when they are 18"], c: 2, why: "Test the patient first. Without a pathogenic variant in him there is nothing to pass on." },
  { q: "Which treatment has slowed the disease in a randomized trial?", a: ["Doxycycline", "None", "Quinacrine", "Methylprednisolone"], c: 1, why: "Doxycycline: hazard ratio 1.1 (95% CI 0.8 to 1.7)[@Hak2014]. Quinacrine: 1.43 (0.58 to 3.53)[@Geschwind2013]." },
  { q: "A man gets worse within weeks, and his plasma p-tau217 is clearly positive. What does that prove?", a: ["Alzheimer disease, whatever the speed", "Alzheimer disease in its rapid form", "Amyloid plaques, but not the symptoms", "None of these: prion disease raises it too"], c: 3, why: "It was 3.1 times the healthy level in 121 people with sporadic Creutzfeldt-Jakob disease and 3.9 times in 30 with Alzheimer disease[@Coysh2026]. The speed decides which list you open." }
],

glossary: [
  ["14-3-3", "A protein from inside nerve cells. It appears in the spinal fluid when many of them die, whatever the cause.", "p-result"],
  ["ADC", "A map calculated from diffusion images. Places where water cannot move are dark. It confirms or refutes a bright spot on diffusion."],
  ["Agnosia", "Seeing, hearing or touching something without recognizing it, although the sense itself works."],
  ["Akinetic mutism", "Awake with open eyes, without speech, movement or contact."],
  ["Amyloid", "A protein that forms plaques in Alzheimer disease. Many healthy older people have it too."],
  ["ANA", "Antibodies against parts of the cell nucleus. A weak positive is common in healthy people."],
  ["Apraxia", "The movement is lost although strength, feeling and understanding are there. He cannot put on a jacket."],
  ["Area under the curve (AUC)", "How well a test separates two groups: 0.5 is a coin toss, 1.0 is perfect."],
  ["Ataxia", "Badly aimed, badly timed movement. Walking looks as if on a boat."],
  ["Autoimmune encephalitis", "The defense system attacks the brain. It can cause a dementia within weeks, and it can be treated."],
  ["Bálint syndrome", "One object at a time, a hand that misses what the eyes see, and eyes that do not find their target. Damage on both sides at the back of the brain."],
  ["Benzodiazepine", "A calming drug such as lorazepam or clonazepam. It quiets jerks and seizures and can wipe patterns off the EEG."],
  ["Bismuth", "A metal in some stomach remedies. Taken for months it can cause a fast dementia with jerks."],
  ["Caudate and putamen", "Two masses of nerve cells deep in the brain, together called the striatum."],
  ["Cortex", "The thin outer band of the brain, a few millimeters of nerve cells. It follows every fold."],
  ["Creutzfeldt-Jakob disease", "The most common prion disease of people. Most often it is sporadic: nobody caught it and nobody passed it on.", "p-name"],
  ["Delirium", "A sudden confusion that swings within the day, with poor attention, caused by illness or drugs."],
  ["Diffusion MRI (DWI)", "Pictures that are bright where water can no longer move freely, for example in a fresh stroke."],
  ["Donepezil", "A tablet for Alzheimer disease. It can cause a slow pulse, bad dreams and, rarely, jerks."],
  ["EEG", "A recording of the brain’s electrical activity through the scalp."],
  ["FLAIR", "MRI pictures in which free water is dark and damaged tissue is bright."],
  ["Frontotemporal dementia", "A dementia that begins with a change of character or of speech."],
  ["Hashimoto encephalopathy", "A rare illness with thyroid antibodies that improves on steroids. The antibodies alone do not make the diagnosis."],
  ["Health care proxy", "The person who decides when the patient cannot. Naming one asks less of a patient than weighing a treatment."],
  ["Heidenhain variant", "Creutzfeldt-Jakob disease that begins with vision.", "p-dx"],
  ["Hospice", "Care at home or in a house for the last weeks or months. The aim is comfort."],
  ["Immunoglobulin", "Antibodies from many blood donors, given by vein to calm the defense system."],
  ["Insula and cingulate", "Two hidden strips of cortex: one folded in behind the temple, one along the midline."],
  ["Lewy body dementia", "A common dementia with clear and cloudy hours, visions, and later stiffness and slowness."],
  ["LGI1 encephalitis", "An autoimmune encephalitis with confusion, low sodium and quick pulls of one arm and the face. It responds to steroids."],
  ["Lymphoma of the brain", "A tumor of white blood cells. It can shrink for weeks after a single dose of steroid and hide from a biopsy."],
  ["Median", "The middle value: half of the people lie below it and half above."],
  ["Memantine", "A tablet for moderate and severe Alzheimer disease with a small average benefit."],
  ["Methylmalonic acid", "It rises when vitamin B12 is short, also when the B12 level itself looks normal."],
  ["MoCA", "A ten-minute test of thinking with 30 points. 26 or more is normal."],
  ["Myoclonus", "A single jerk, shorter than a blink, from the nervous system."],
  ["Neurofilament (NfL)", "A protein from inside nerve fibers. It rises in blood and spinal fluid when many fibers die."],
  ["NMDA receptor encephalitis", "An autoimmune encephalitis, most often of young people, with psychosis, seizures and restless movements of the mouth."],
  ["Oligoclonal bands", "Antibodies made inside the brain, seen as stripes in the spinal fluid. A sign of inflammation."],
  ["Optic ataxia", "The hand misses an object that the eyes have found."],
  ["p-tau217", "A changed form of tau, measured in blood as a marker of Alzheimer disease. Tested in people who change over years."],
  ["Paratonia", "Resistance that grows the more you ask the patient to relax."],
  ["Periodic complexes", "The same sharp wave on the EEG again and again at a steady beat."],
  ["Plantar response", "Stroke the outer edge of the sole: a big toe that goes up points to the pathway from brain to cord."],
  ["Posterior cortical atrophy", "A slow disease that takes sight and space first, most often a form of Alzheimer disease."],
  ["Prion", "A protein that all of us have in the brain, folded the wrong way. It makes its neighbors fold the same way. It is no virus and no germ.", "p-name"],
  ["Pyramidal signs", "Brisk reflexes, a drifting arm, a big toe that goes up: the pathway from the brain to the cord is touched."],
  ["Rapidly progressive dementia", "Dementia within about a year of the first sign, or full dependence within two."],
  ["RT-QuIC", "A seeding test. Spinal fluid is added to normal prion protein. If it holds a misfolded seed, the whole well converts and a dye lights up.", "p-fluid"],
  ["Sensitivity", "The share of people with a disease whose test is positive. It says what a negative result is worth."],
  ["Simultanagnosia", "Seeing one object at a time and never the whole scene."],
  ["Specificity", "The share of people without a disease whose test is negative. It says what a positive result is worth."],
  ["Startle", "The jump after a sudden noise. In healthy people it fades when the noise repeats."],
  ["Status epilepticus", "A seizure that does not end by itself. Without convulsions it can look like confusion."],
  ["Tau", "A protein from inside nerve cells. Total tau in the spinal fluid shows how fast nerve cells die, not why."],
  ["Wernicke encephalopathy", "Brain damage from a lack of thiamine, vitamin B1. Treat before the result."]
],

faq: [
  ["When is a dementia “fast”?", "When it is there within a year of the first sign, or takes all independence within two. In that group 55 of 185 people had an autoimmune cause and 51 a degenerative one[@Satyadev2026]. For the bedside: if the family can name what he lost this month, use the fast list."],
  ["Which tests cannot wait until tomorrow?", "Blood for sodium, glucose, liver, thyroid, B12, HIV and syphilis; thiamine; the old images. Within a day MRI and spinal fluid, then an EEG. About half of people with a dementia this fast have a cause that may respond to treatment: 86 of 155[@Satyadev2024]."],
  ["Why treat the vitamin B12 if it did not cause this?", "238 pg/mL lies at the lower limit and the methylmalonic acid is slightly raised. In severe neurological illness experts start with injections[@Obeid2024]. Nobody promised Ellen that it would help."],
  ["How do I say on the phone that a colleague’s label is wrong?", "“This is too fast for that diagnosis” is true, short and blames nobody. Then ask for what you need: 48 hours and the old images."],
  ["Should the open notes contain a suspicion that nobody has told the family?", "Tell them first, in person, then write it. Until then write what you are looking for, truthfully: “a condition that we are worried about and will discuss tomorrow after the MRI”."],
  ["Does a normal MRI end the worry?", "No. In a prospective series five people who had first been called Alzheimer disease, and had something faster, showed no change on diffusion[@Elgenidi2026]. If the illness goes on at this speed, repeat the scan."],
  ["Can an MRI look better later in the illness?", "Yes. In a small series the diffusion of water fell at first and then rose back toward normal over about two months, while the brain shrank[@Caverzasi2014]. A late scan can look less impressive than an early one."],
  ["When is this pattern on the EEG status epilepticus?", "When the patient gets better together with the EEG, or when the waves change in speed, shape and place. Drugs and sleep remove periodic complexes without helping the patient[@Glisse2025]."],
  ["Did someone make an error?", "The first report left out a finding that was there. That was said to the family on Day 2, with an apology, before the corrected report reached the portal. Say what is known, who looked again, and what is not known yet. Nobody rewrites old notes."],
  ["Why not give steroids on Day 0, just in case?", "They can hide an inflammation in the fluid. The danger of hiding a lymphoma is smaller than its reputation: of 54 people with one, 18 had a short course before the tissue was taken, and only one needed a second biopsy[@Bullis2020]. With the needle one day away, waiting costs little. If fluid cannot be had for days and an autoimmune cause is likely, treat."],
  ["Could all of this have been done from home?", "Not in time. Tests that take two weeks to book take one day in the hospital, and he loses ground every few days. He could not be left alone, and nobody at home had slept."],
  ["Whom do I call, and when?", "The reference laboratory before the needle, infection prevention on the same day, palliative care while the last result is still out, and the health department and the blood center when the answer is there."]
],

images: {
  mri0_ax36_dwi: { src: "img/mri0_ax36_dwi.webp", px: { w: 1600, h: 1600, x: 1240, y: 1120 }, cap: "Diffusion, Day −35.", credit: "OpenNeuro ds000221 (CC0), prepared for teaching" },
  mri_ax36_dwi: { src: "img/mri_ax36_dwi.webp", px: { w: 1600, h: 1600, x: 1240, y: 1120 }, cap: "Diffusion, Day 1, the same slice.", credit: "OpenNeuro ds000221 (CC0), prepared for teaching" },
  mri_ax36_adc: { src: "img/mri_ax36_adc.webp", px: { w: 1600, h: 1600, x: 1240, y: 1120 }, cap: "ADC map, Day 1, the same slice.", credit: "OpenNeuro ds000221 (CC0), prepared for teaching" },
  pet_ref26: { src: "img/s_pet_normal_z26.webp", px: { w: 1476, h: 1746 }, cap: "Computed FDG-PET, a healthy man.", credit: "Computed on OpenNeuro ds000221 (CC0)" },
  pet_him26: { src: "img/s_pet_patient_z26.webp", px: { w: 1476, h: 1746 }, cap: "Computed FDG-PET, George.", credit: "Computed on OpenNeuro ds000221 (CC0)" },
  pet_z26: { src: "img/s_pet_z_z26.webp", px: { w: 1476, h: 1746 }, cap: "Where he is lower than the healthy reference.", credit: "Computed on OpenNeuro ds000221 (CC0)" }
}
});
})();
