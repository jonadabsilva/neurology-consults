/* The teaching path of the case "She isn't herself": path, slides, quiz, glossary, questions.
   Built from work/nmdar/teach/*.js by work/nmdar/teach/build.sh: edit the parts. Numbers of the patient: dossiers/nmdar.facts.md. Published numbers: dossiers/nmdar.md, with [@Key] beside them.
   Before phase 5 nothing here names the antibody or the kind of tumor. Every step has a clock, and nothing that a step opens is younger than its clock (work/nmdar/hours.mjs checks it). */
(function () {
const J = o => JSON.stringify(o).replace(/'/g, "&#39;");
CASEPACK({ id: "nmdar",

pathIntro: "One sequence through her chart and the slides. → moves on, ← goes back. Leave it whenever the room wants to ask, examine or order something, then press → to come back. The clock at the top shows the time in the case.",

path: [
  {
    id: "p-goals", phase: 1, slide: "goals", t: 0.5, title: "How this hour works",
    act: { clock: { t: "Day 0, 10:30", k: [["Paged by", "psychiatry"]] } },
    say: "You are the neurology consult team, and the page arrived at 10:30."
  },
  {
    id: "p-page", phase: 1, tab: "summary", t: 1, title: "The page",
    act: { rp: "ddx", clock: { t: "Day 0, 10:30", k: [["On the unit", "6 days"], ["Seizure", "2 h 50 min ago"]] } },
    say: "Aaliyah Brooks is 23 and in her third year of nursing school. Six days ago she stood barefoot at a bus stop and told people that the milk was poisoned. She got haloperidol, an antipsychotic. Then she became stiff, silent and hot, and this morning she had a seizure. The psychiatrists suspect neuroleptic malignant syndrome, NMS, a rare and dangerous reaction to antipsychotic drugs. The panel on the right is yours: write down what you think of, and rank it.",
    ask: "Would you accept this diagnosis? What would have to be true?",
    consider: [
      "It fits well. A strong drug in someone who had never taken one, stiff arms, 38.4 °C, a racing pulse, and a creatine kinase (CK, an enzyme that leaks from muscle) of 1,240.",
      "At 23 a first psychosis is usually a psychiatric illness, and antipsychotics make a seizure easier. Nobody was careless.",
      "It would also have to explain the time before the drug. The page is silent about that time.",
      "NMS is what remains when other causes of fever, stiffness and confusion have been looked for[@Gurrera2011]. Ask what was looked for."
    ],
    faq: [
      ["How common is NMS?", "It strikes 2 to 3 of every 10,000 people who take an antipsychotic, and 5.6% of them die[@Pileggi2016]. Stopping the drug on the first suspicion was right."]
    ]
  },
  {
    id: "p-note", phase: 1, slide: "note", t: 1.5, title: "The admission note, read again",
    act: { clock: { t: "Day 0, 10:40", k: [["This note", "six days old"]] } },
    say: "This note was written on the evening she came in, six days ago. It is careful and honest, and it concludes with a first episode of psychosis. Five of its lines do not fit that conclusion.",
    ask: "Click the lines that worry you. For which one would you have picked up the phone?",
    consider: [
      "“Poor effort.” She was awake and could not say the months backward. Attention usually holds in schizophrenia and mania, and fails early when the brain itself is ill.",
      "“Dry mouth.” She chewed through the whole interview, half an hour before her first antipsychotic.",
      "The other three: a flu with 38.1 °C the week before, stopping in the middle of a sentence or repeating your last words, and a pulse that falls from 118 to 72 within an hour."
    ]
  },
  {
    id: "p-history", phase: 1, tab: "history", t: 1, title: "History: three weeks, in order",
    act: { hx: ["hx-last", "hx-sleep", "hx-delus", "hx-course", "hx-stiff", "hx-sz", "hx-psych", "hx-drugs"], clock: { t: "Day 0, 10:50", k: [["Family", "in the room"], ["Roommates", "by phone"]] } },
    say: "Her mother Denise is in the family room with her brother Isaiah. Priya and Hannah, her roommates, are on the phone. One of you talks to them while the other examines her. At New Year she beat her brother at Scrabble. For her first weeks with children she bought scrubs with foxes on them, and the tag is still on. Ten days ago she stopped sleeping, wrote on her bedroom wall, and poured a gallon of milk down the sink. Eight answers are open. The other questions wait for you.",
    ask: "How fast did this come, and when was she last completely well?",
    consider: [
      "Well in the middle of January, and since the first days of February every day worse than the one before it.",
      "Days to weeks. Schizophrenia usually builds over months. A mania can come as fast as this, and so can an inflammation.",
      "No drugs, no earlier illness, no psychosis in the family. Priya said the part about drugs after Denise had left the room."
    ]
  },
  {
    id: "p-hidden", phase: 1, tab: "history", t: 1, title: "History: what nobody had asked",
    act: { hx: ["hx-prodrome", "hx-memory", "hx-moves", "hx-spell", "hx-doses", "hx-after", "hx-nights", "hx-gyn"], clock: { t: "Day 0, 10:50", k: [["Last haloperidol", "45 h ago"]] } },
    say: "Each of these people knew one piece, and nobody had asked for it. Priya has a video of twenty seconds from the evening before the hospital: Aaliyah hums at the kitchen table and chews with an empty mouth. Hannah watched her left hand jerk for half a minute. The night nurse counts pauses in her breathing and writes them on a board that is wiped at seven. The pharmacist knows the hour of the last dose. One of the eight answers will matter only tomorrow.",
    ask: "Which of these answers would have changed the page?",
    consider: [
      "The chewing. It was there a day before the first antipsychotic.",
      "The last haloperidol was almost 45 hours ago. Since then she has lost her last words of her own.",
      "The same question four times in one afternoon, and lost on a way home that she had walked for two years. That is memory, and a psychosis usually spares it.",
      "A headache with 38.1 °C came first, two weeks before the page."
    ],
    faq: [
      ["Could the dose of haloperidol alone have done this?", "Fifteen milligrams a day is a lot for someone who never had the drug, and stiff arms on the third day are a common result. It cannot explain what was there before the first dose."],
      ["The cold syrup had dextromethorphan in it. Does that matter?", "In large amounts it can cause hallucinations and toxicity. She had three measured doses, the last one eleven days ago."]
    ]
  },
  {
    id: "p-weeks", phase: 1, slide: "weeks", t: 1.5, title: "Three labels, tested against time",
    act: { clock: { t: "Day 0, 10:50", k: [["First antipsychotic", "Day −6, 21:10"], ["Last one", "Day −2, 14:00"]] } },
    say: "Nine things changed in these weeks, and here each has its own line on one clock. The team has three labels for them: psychosis, NMS, and a lowered seizure threshold. A label that blames a drug makes a prediction about the time before the first dose.",
    ask: "What should you find to the left of the first dose, if the drug did it?",
    consider: [
      "Nothing. Stiffness, pulse, seizure and the movements of the mouth should all start after the evening of Day −6.",
      "NMS may still have been there for a few days. A diagnosis can be right and still too small."
    ],
    faq: [
      ["Can NMS get worse after the drug is stopped?", "For some days, yes, and the resident said so. But her muscle enzyme fell from 1,240 to 610 while she lost her speech. The two went in opposite directions."]
    ]
  },
  {
    id: "p-exam", phase: 1, tab: "exam", t: 1, title: "Examination: look twice, and hands off",
    act: { ex: ["ge-gen", "ge-vit", "ge-vit2", "ms-att", "la-echo", "mt-tone", "rf-clonus", "cn-pupils"], ord: ["cam"], clock: { t: "Day 0, 11:30", k: [["Pulse", "126, then 58"], ["Systolic", "168, then 96"]] } },
    say: "She sits on the edge of the bed with open eyes and looks through you. You ask her something, and she gives back your last word. She cannot start the months backward. Take her vital signs, and then take them every ten minutes with nobody touching her: 126 and 168/102 at 10:55, 58 and 96/54 at 11:20. She has had no drug in between. Eight findings are open. Neck, optic discs, strength and feeling are normal and stay folded.",
    ask: "Stiff, warm and swinging. Which poisoning or drug reaction can look like this, and what separates them at the bedside?",
    consider: [
      "NMS: a stiffness that is the same through the whole movement, like a lead pipe. Hers changes from one pass to the next.",
      "Serotonin toxicity: push the foot up quickly and look for clonus, a rhythmic beating of the ankle. She has none, and takes no drug that raises serotonin[@Dunkley2003].",
      "Anticholinergic drugs: wide pupils, dry skin, a silent belly. Her pupils are 4 mm and quick, and she drools.",
      "What is left has no drug to blame: attention lost, words echoed, a pulse that nobody steers."
    ]
  },
  {
    id: "p-wax", phase: 1, slide: "wax", t: 1, title: "With your own hands: lift an arm",
    act: { ex: ["ca-watch", "ca-wax", "ca-copy", "ca-score"], clock: { t: "Day 0, 11:30", k: [["Right arm stays up", "4 min 10 s"]] } },
    say: "Find a neighbor. Without a word, lift their forearm by the wrist and let go. If you are alone, lift your own arm and watch what it wants to do. Then look at the two arms on the screen.",
    ask: "What does a healthy arm do, what does a stiff one do, and what does hers do?",
    consider: [
      "A healthy arm falls, or its owner pulls it back and asks what you want.",
      "This is catatonia. It is a state, like fever, with psychiatric and neurological causes[@Rogers2023]."
    ]
  },
  {
    id: "p-mouth", phase: 1, slide: "mouth", t: 1, title: "Why does her mouth move?",
    act: { ex: ["fa-mouth", "fa-distract", "fa-ictal", "fa-dyst", "ge-mouthin", "mt-hands"], clock: { t: "Day 0, 11:30", k: [["Movements", "40 a minute"], ["Seen before", "in a video, Day −7"]] } },
    say: "The admission note called it a dry mouth. This morning’s note calls it a side effect. She had a seizure at 07:40, so you may worry that it never stopped. She hears you while you look at her: say her name, and tell her what you are doing. Vote first. Then test with your eyes, your hands and one question.",
    ask: "Which explanation survives two minutes of watching, a clap and a date?",
    consider: [
      "What survives is an illness of the brain. The brain makes these movements by itself: a seizure would have ended, a nervous habit would have paused, and the drug came a day too late.",
      "Haloperidol can move a face within days: a locked jaw, a twisted neck, eyes turned up. That is acute dystonia, a painful pull that stays, and she has none of it.",
      "Then take a light. There is a fresh bite on the left edge of her tongue, and there are older ones inside both cheeks and the lower lip."
    ],
    faq: [
      ["Would you treat the movements?", "Not with a drug that blocks dopamine. Protect the lips and the tongue. The movements fade when the cause is treated."],
      ["May we film her?", "With her mother’s permission, for the chart, and never on a private phone. Before you start, tell her that you are filming."]
    ]
  },
  {
    id: "p-breath", phase: 1, slide: "breath", t: 1, title: "With your own breath: count with her",
    act: { ex: ["ge-breath"], clock: { t: "Day 0, 11:30", k: [["Oxygen at the finger", "96%"], ["Monitor on this unit", "none"]] } },
    say: "The night nurse said that she stops breathing. Sit down beside the bed, take your hands off her, and count. Do it together with her now: breathe when the dot moves, stop when it stops.",
    ask: "At which second did you want to breathe?",
    consider: [
      "Most people feel the second pause. What makes you breathe is carbon dioxide, and her brain does not answer to it as yours does.",
      "If you walk in, say hello and take her wrist, she breathes. So the chart shows a normal rate, and only the nurse who stood there with a watch knew."
    ]
  },
  {
    id: "p-loraz", phase: 1, tab: "exam", t: 1, title: "11:35: ten minutes with Aaliyah",
    act: { ex: ["ca-loraz", "ms-family", "cr-capacity"], ord: ["swallow-screen", "bladder-scan", "tx-loraz-cat", "c-slp", "c-pharm"], clock: { t: "Day 0, 11:58", k: [["Lorazepam", "2 mg at 11:35"], ["Score", "19, 7, 17"]] } },
    say: "She gets two milligrams of lorazepam into the vein, slowly, with oxygen and a bag at the bedside. Five minutes later her arm comes down. She looks at her mother and says: “Mama, my mouth won’t stop.” Then: “Why is it so loud?” She asks for water and gets a wet sponge, because a teaspoon of it stayed in her mouth for twenty seconds. She thinks that it is December and that she has an exam. At 11:58 she is silent again.",
    ask: "What went away with the drug, and what stayed?",
    consider: [
      "The frozen posture went away: 19 points before, 7 after. That supports catatonia.",
      "The confusion stayed. So did the chewing: 40 movements a minute before, 38 after.",
      "A good answer to lorazepam does not make the cause psychiatric. Both kinds answer[@Rogers2023].",
      "She cannot decide today, not even in these ten minutes. Her mother speaks for her, by a form that Aaliyah signed herself in her second year.",
      "She was there the whole time. From now on everybody speaks to her as to someone who hears."
    ],
    faq: [
      ["Is a sedative safe in someone whose breathing pauses?", "Once, with a monitor, oxygen and a bag in your hand, yes. As a standing order it is another question. Remember it."]
    ]
  },
  {
    id: "p-q1", phase: 1, slide: "q1", t: 0.75, title: "Question 1: where did it begin?",
    act: { hx: ["hx-szfirst"], ord: ["c-rrt"], clock: { t: "Day 0, 12:00", k: [["Seizure", "07:40, two minutes"]] } },
    say: "The page said “a seizure”, and the note said “generalized”. The technician who was in the room has more to tell.",
    ask: "Vote. Where did it begin, and how do you know?",
    consider: [
      "A drug that lowers the threshold lowers it everywhere. A seizure that starts in one arm asks for a reason in one place.",
      "The left hand had jerked before, at the kettle, two days before the first antipsychotic."
    ]
  },
  {
    id: "p-q2", phase: 1, slide: "q2", t: 1, title: "Question 2: the question of the page",
    act: { hx: ["hx-cleared"], ex: ["cr-nms", "cr-cam"], clock: { t: "Day 0, 12:05", k: [["Last haloperidol", "two days ago"]] } },
    say: "Back to what the psychiatrists asked. They are waiting for the name of a drug, and it worries them to leave a psychosis untreated. You have asked the resident what “medically cleared” covers: blood tests, an ECG and a CT. Two words from the last option: dantrolene relaxes muscles, and bromocriptine acts like dopamine.",
    ask: "Vote. What do you answer?",
    consider: [
      "Of the criteria for NMS four are met, one in part, two are not. The last one, a search for other causes, had not been done[@Gurrera2011].",
      "The unit pharmacist found two as-needed orders that still block dopamine: haloperidol, and prochlorperazine for nausea.",
      "She belongs on a floor with a monitor today."
    ],
    faq: [
      ["What do you give for agitation?", "Lorazepam with a monitor, a quiet room, and a voice she knows. A low dose of a newer antipsychotic as the next step is expert opinion."],
      ["Why not dantrolene and bromocriptine, just in case?", "They are used for NMS on the strength of case reports[@Pileggi2016]. Nothing forbids them later. Today they would turn a label into a plan."]
    ]
  },
  {
    id: "p-order", phase: 2, tab: "orders", t: 1, title: "12:40: three tests, then one order set",
    act: { ocat: "set:set-ae", stop: ["st-hal", "st-pro"], ord: ["nur-sitter", "nur-seizure", "nur-npo", "nur-aspiration", "tx-acyclovir", "tx-ns", "c-psych"], clock: { t: "Day 0, 12:40", k: [["Acyclovir", "since 11:45"], ["Headache", "15 days ago"]] } },
    say: "She is on the neurology floor now, with a monitor and capnography, a thin line under her nose that measures the carbon dioxide in each breath. The two as-needed orders are cancelled. Write down your first three tests before you open anything. Then press “Pend the whole set”. To pend means to put on the list without sending. Look at the price, and take out what you do not need today. You need not sign: from here on each order is sent, and comes back, at the hour at which it did that day.",
    ask: "Which three tests can change what you do before tomorrow evening?",
    consider: [
      "Spinal fluid, continuous EEG and an MRI of the brain. They answer three questions: is there inflammation or infection, is she still seizing, is there damage that you can see.",
      "The set holds 26 orders for about $3,300 at the Medicare rate. The EEG is the largest item, about $1,430 a day.",
      "Panels for rare antibodies can wait until the cells are counted. Freeze two milliliters of fluid, and you can ask later.",
      "Acyclovir, the drug against herpes in the brain, waits for none of them. It has been running since 11:45."
    ],
    faq: [
      ["Why no antibiotics?", "Fifteen days of symptoms, a supple neck, and fluid in the laboratory within hours. If the puncture slips past 16:00, they are started."]
    ]
  },
  {
    id: "p-q3", phase: 2, slide: "q3", t: 1, title: "Question 3: a mother says no",
    act: { hx: ["hx-decide"], ord: ["tx-mivf", "tx-thiamine", "nur-tele", "nur-spo2"], clock: { t: "Day 0, 12:50", k: [["Can she decide?", "no, tested twice"], ["Who decides", "her mother"]] } },
    say: "The next step needs a needle and a yes. Aaliyah cannot give it: she cannot repeat a choice in her own words. Her mother can speak for her, and at 12:50 her mother says no. The scan is in twenty minutes, and a puncture could follow this afternoon.",
    ask: "Vote. What do you do with this no?",
    consider: [
      "Ask what she is afraid of. It is a cousin who could not lift her head for a week.",
      "Come back with an answer to that fear, after the scan, and say what you would do without the fluid."
    ],
    faq: [
      ["Who decides when there is no signed form?", "Usually the next of kin, in an order that state law sets. Rules differ, so know whom your hospital calls. When nobody can be reached and waiting would harm her, you act."]
    ]
  },
  {
    id: "p-mri", phase: 2, tab: "imaging", t: 1, title: "14:05: read the scan before anyone else",
    act: { ord: ["mri-brain-wwo", "cxr", "nur-neuro-q1h", "nur-turn", "nur-scd", "nur-delirium"], viewer: { order: "mri-brain-wwo", series: "flair", findings: false }, clock: { t: "Day 0, 14:05", k: [["Scanned", "13:10"], ["Longest pause", "9 s"]] } },
    say: "The scan is done, and nobody has reported it. The first images are FLAIR: water is black, and sick brain is usually bright. Scroll through them yourselves. Go to the inner temporal lobes, to the insula, the cortex hidden in the fold between temple and forehead, to the right frontal cortex where the seizure began, and to the diffusion images.",
    ask: "What do you see? Say it aloud before you open the report.",
    consider: [
      "Both inner temporal lobes look a little brighter than the cortex around them. On FLAIR that is usual, as long as the two sides match. Herpes usually marks one of them.",
      "The right frontal cortex looks like the left. No clot in the veins, no spots in the white matter.",
      "Whoever is told to look for something will find something. “Normal” is a result, and somebody has to dare to say it."
    ]
  },
  {
    id: "p-q4", phase: 2, slide: "q4", t: 0.75, title: "Question 4: what this scan allows",
    act: { ord: ["capno", "ua", "coag", "ammonia", "crp", "hcg-quant", "c-resp", "c-tox"], clock: { t: "Day 0, 14:05", k: [["MRI", "normal"], ["Carbon dioxide", "42 mmHg"]] } },
    say: "It is five past two. The psychiatry resident calls. The scan is clean: does she still need the needle that her mother is so afraid of?",
    ask: "Vote. What does a normal scan allow you to do?",
    consider: [
      "A scan shows structure. Her trouble is one of function, and the EEG and the spinal fluid look at that.",
      "Among 540 people with the most common immune encephalitis of young adults the first MRI was abnormal in one of three[@Titulaer2013a]."
    ],
    faq: [
      ["Would a PET scan help?", "It is a fair test when doubt remains: abnormal in 85% of 61 people with an immune inflammation of the brain[@Probasco2017]. Here it would not change what you do today."]
    ]
  },
  {
    id: "p-csf", phase: 2, tab: "results", t: 0.5, title: "16:05: the spinal fluid",
    act: { rsel: "csf", ord: ["lp", "csf-cells", "csf-prot", "csf-glu", "csf-lactate", "csf-gram", "csf-bank", "esr", "pct", "iron", "ferritin", "c-ethics"], hold: { until: "p-dx", ids: ["csf-ae", "ae-serum"] }, report: [], clock: { t: "Day 0, 16:05", k: [["Mother’s yes", "14:15"], ["Needle", "15:00"]] } },
    say: "Denise said yes at 14:15 and held her daughter’s head during the puncture, humming. The fluid is clear and the pressure normal. The laboratory counts 28 white cells where there should be five at most, and 94% of them are lymphocytes. Protein 49, sugar normal, no bacteria.",
    ask: "What do 28 lymphocytes tell you, and what do they leave open? Then change your own list.",
    consider: [
      "Her brain or its lining is inflamed. Neither NMS nor schizophrenia puts lymphocytes into the spinal fluid.",
      "A virus or her own immune system. Bacteria would bring more cells, another kind of cell, and a low sugar.",
      "The herpes test, a PCR that copies the genes of the virus until they can be seen, is back tomorrow morning. The antibody tests leave the hospital today and take one to two weeks. You will have to decide without them."
    ],
    faq: [
      ["And if there had been no cells?", "The search would have gone on. The fluid was abnormal in 79% of 532 people with the most common immune encephalitis of young adults, so about one in five starts with a normal fluid[@Titulaer2013a]."]
    ]
  },
  {
    id: "p-eeg", phase: 2, tab: "results", t: 0.5, title: "Day 1, 08:30: ten seconds of EEG",
    act: { rsel: "neph", ord: ["ceeg", "csf-me", "csf-crag", "csf-hsv", "b12", "folate", "ft4", "hiv", "syph", "bcx", "tx-lcm-load", "tx-lcm", "tx-loraz-1", "nur-eye", "c-movement"], report: [], clock: { t: "Day 1, 08:30", k: [["Recording", "15 h"], ["Herpes PCR", "negative"]] } },
    say: "The next morning. Her mother undid four braids to make room for the electrodes, and the EEG has been running since 17:05. These ten seconds are from 17:20, almost six hours after the only dose of lorazepam she had had by then. The report stays folded for now. Each line is the voltage between two points on the scalp. A healthy, relaxed brain with closed eyes draws about ten small waves a second at the back of the head.",
    ask: "Describe it before you name it. How many waves a second, and what sits on each of them?",
    consider: [
      "One to two large waves a second, over both sides, largest in front.",
      "On each large wave rides a burst of small fast ones.",
      "The rhythm at the back is missing."
    ]
  },
  {
    id: "p-q5", phase: 2, slide: "q5", t: 0.75, title: "Question 5: name the page",
    act: { clock: { t: "Day 1, 08:40", k: [["Read so far", "14 hours, with video"], ["Runs of chewing", "41"]] } },
    say: "The same page again, larger. Four readers have given four names to it.",
    ask: "Vote. What is it?",
    consider: [
      "A seizure changes while you watch: in speed, in place, in size.",
      "On the video, 41 runs of chewing changed nothing on the page."
    ]
  },
  {
    id: "p-brush", phase: 2, slide: "brush", t: 0.5, title: "How the pattern is built",
    act: { stop: ["st-acy"], ord: ["c-epilepsy", "c-nrad"], clock: { t: "Day 1, 09:15", k: [["Acyclovir", "stopped 09:00"]] } },
    say: "Take one slow wave and one burst of fast ones, and add them.",
    ask: "How much would you bet on this pattern?",
    consider: [
      "If you see it, a good deal. It was described in one illness, and she fits the rest of it.",
      "If you do not see it, nothing. Most people with that illness do not show it."
    ]
  },
  {
    id: "p-trigger", phase: 2, slide: "q6", t: 1, title: "Question 6: what else has to be found today?",
    act: { ord: ["c-pt", "tx-enox-ppx"], clock: { t: "Day 1, 11:00", k: [["Longest pause last night", "14 s"], ["Antibodies", "in one to two weeks"]] } },
    say: "The fluid is inflamed, the herpes test is negative, and nothing has grown so far. A virus that nobody has tested for is possible, and so is her own immune system. The neuroimmunology fellow asks one question on the way out: if it is her immune system, what set it off?",
    ask: "Vote. Think back to what her mother told you in the first hour. What do you look for?",
    consider: [
      "The immune system can learn such an attack somewhere else in the body, from a growth or from an infection.",
      "Her mother spoke of an ultrasound in her first year at school. Did you take it for small talk?"
    ],
    faq: [
      ["How do you image her pelvis?", "First an ultrasound through the abdominal wall. An internal probe waits until she can agree to it herself. If the picture is unclear, an MRI follows[@Abboud2021]."]
    ]
  },
  {
    id: "p-us", phase: 2, tab: "imaging", t: 0.5, title: "Day 1, 15:00: an ultrasound, and an old one",
    act: { ord: ["us-pelvis", "csf-vzv", "c-neuroimm"], viewer: { order: "us-pelvis", findings: false }, clock: { t: "Day 1, 15:00", k: [["Ultrasound", "14:20"], ["Old one", "28 months ago"]] } },
    say: "It was taken through the belly wall, because she cannot consent to another way, and she did not lie still. Meanwhile student health reads her old chart to you over the phone. In her first year somebody saw a cyst of 2.8 cm in the left ovary and wrote: repeat in 8 to 12 weeks. Nobody did.",
    ask: "What do you see in the left ovary? Would you operate on this picture?",
    consider: [
      "A bright spot with a dark stripe behind it. Something stops the sound: fat, calcium or gas.",
      "It is too little for a surgeon. The radiologist asks for an MRI that can switch the signal of fat off. The first free slot is on Day 3."
    ]
  },
  {
    id: "p-dispo", phase: 2, tab: "dispo", t: 1.5, title: "Day 1, 17:00: treat tonight, or wait?",
    act: { ord: ["c-nicu", "idc"], clock: { t: "Day 1, 17:00", k: [["Antibodies", "in 1 to 2 weeks"], ["Longest pause", "14 s"]] } },
    say: "It is the second evening. The scan is normal, the EEG is slow, and there are 28 lymphocytes in the fluid. No bacteria, no herpes. She follows no command. Two colleagues advise you against treating tonight. Infectious disease: “Hold any steroid until her cultures are clean at 48 hours.” Psychiatry: “The one drug that has reached her is lorazepam. Raise it first.” Both have a point. Nobody in this hospital knows what the antibody test will say.",
    ask: "Write down a number first: how likely is an immune inflammation, in percent? Then choose what you do tonight, and name the best argument against your choice.",
    consider: [
      "Against treating: steroids can worsen agitation, sugar and infection. Immune globulin raises the risk of a clot in someone who does not move. And if it is a virus after all, you have weakened her defense.",
      "Against waiting: those risks can be watched, and most of them can be reversed. She has lost ground every day.",
      "Denise asks: “If you’re wrong, did you hurt her?” Think about your answer."
    ],
    faq: [
      ["Is there a trial that shows that early treatment works?", "No. Among 501 people, earlier treatment went together with a better outcome[@Titulaer2013a]. Nobody has tested a delay in a trial. The guidance papers say not to wait for the antibody[@Abboud2021 @Hahn2024]."],
      ["Why immune globulin and not plasma exchange?", "No trial has compared them. Exchange needs a large line in a patient who does not lie still, and it takes volume from an unstable circulation."]
    ]
  },
  {
    id: "p-count", phase: 2, slide: "count", t: 1, title: "How the team decided",
    act: { dispo: "treat", rp: "engine", ord: ["hbv", "hcv", "igs", "tx-ivmp5", "tx-ivig", "tx-ppi", "tx-insulin-ss", "nur-glucose", "tx-melatonin"], hold: { until: "p-pelvis", ids: ["qft"] }, clock: { t: "Day 1, 18:00", k: [["Steroid", "first dose 18:00"], ["Antibodies", "in one to two weeks"]] } },
    say: "The team treated her that evening. This is the list they went through first. From now on the panel on the right counts along: it takes every finding you have opened and works out how likely each illness is.",
    ask: "How many of the six groups does she have? And how far is the number in the panel from the one that you wrote down?",
    consider: [
      "Among 532 people with the illness, 425 (80%) met this list within the first month[@Graus2016].",
      "What they told infectious disease: fifteen days, a supple neck, normal sugar, no organism in the fluid, two negative PCR tests.",
      "What they told Denise: “We can watch the risks of treating and undo most of them. What waiting costs her is harder to undo.”"
    ],
    faq: [
      ["Why draw blood for hepatitis before the first bottle?", "Immune globulin is a pool of antibodies from many donors. After it, blood tests for hepatitis B can look positive for months in someone who never had it[@Pruessmann2022]."]
    ]
  },
  {
    id: "p-midnight", phase: 3, slide: "q7", t: 1, title: "Question 7: the midnight dose",
    act: { ord: ["tx-phos", "ng-tube", "tx-tubefeed", "c-nutrition", "ana", "c3c4", "tpo", "iggi", "csf-vdrl", "csf-cyto", "c-cm"], clock: { t: "Day 2, 23:50", k: [["Treatment", "two evenings"], ["Next lorazepam", "in ten minutes"]] } },
    say: "It is Day 2, ten minutes before midnight. Two evenings of treatment have changed nothing that you can see. Her movements are stronger, and her lower lip needed two stitches. At 22:00 her nurse called, although no number had crossed its limit. Intensive care has no bed. In ten minutes the next lorazepam is due.",
    ask: "Vote. What do you do with the syringe?",
    consider: [
      "Now compare each number with the one of yesterday. No limit is crossed, and all of them move the same way."
    ]
  },
  {
    id: "p-night", phase: 4, slide: "night", t: 1, title: "The night, on one clock",
    act: { ord: ["tx-atropine", "tx-etomid", "tx-rocuronium", "intubation"], clock: { t: "Day 3, 02:58", k: [["Tube", "02:58"], ["Lorazepam", "given at midnight"]] } },
    say: "Three measurements and one drug, from the first afternoon on the floor to the third night. The figure starts at 22:00, when the nurse called.",
    ask: "At which point would you have called again, and with which words?",
    consider: [
      "At 22:00: “Nothing has crossed a line, and everything is moving toward one.”",
      "Her lungs were healthy. The gap between the air in her lungs and her blood was 6 mmHg. The drive to breathe had failed.",
      "The pauses were counted on the psychiatry unit before her first lorazepam. The drug added to them. It did not begin them."
    ],
    faq: [
      ["How often does this happen?", "In the first 100 people described with the illness, 66 breathed too little and 69 had an unstable pulse or pressure[@Dalmau2008]."]
    ]
  },
  {
    id: "p-icu", phase: 4, tab: "notes", t: 0.5, title: "Day 3, 08:15: the note that admits it",
    act: { note: "n-huddle", stop: ["st-lor", "st-lac"], ord: ["abg-night", "vent", "tx-norepi", "tx-propofol", "central-line", "cxr-port", "tte", "tx-lev-load", "tx-kcl"], clock: { t: "Day 3, 08:15", k: [["Ventilator", "since 02:58"], ["Treatment", "day 3"]] } },
    say: "Eight hours after the dose, the floor and intensive care stand together for ten minutes and write down what happened. Read it as a mother would.",
    ask: "How would you tell Denise about the midnight dose?",
    consider: [
      "Soon, in person, and in plain words: a sedative was given after the warning, it added to the trouble, and the rule has changed.",
      "No “but”. The nurse called, and the system had no answer that included the sedative.",
      "The treatment has not failed. It is two days old."
    ]
  },
  {
    id: "p-pelvis", phase: 4, slide: "pelvis", t: 1, title: "Day 4, 11:30: MRI of the pelvis",
    act: { ord: ["mri-pelvis", "c-ep", "rheum", "dsdna", "ena", "copper", "porphyrins", "uds-confirm", "tx-lev", "nur-diary"], clock: { t: "Day 4, 11:30", k: [["Planned for", "Day 3"], ["On the ventilator", "since Day 3"]] } },
    say: "The night cost her the slot on Day 3, so the scan comes one day late. Her right side is on the left of the picture. You know from the ultrasound where to look. Take ten seconds and point at what does not belong, before the arrow appears.",
    ask: "What is it made of? How could the scanner prove it?",
    consider: [
      "Blood can be bright on this image too. Switch the fat signal off: blood stays bright, fat turns dark.",
      "Alone and at this size, it would be watched."
    ],
    faq: [
      ["Why operate on a ventilated patient in the first week?", "In the first 100 patients, early removal of the tumor went with a better outcome (p = 0.004) and fewer relapses (p = 0.009)[@Dalmau2008]. These are observations, no trial."]
    ]
  },
  {
    id: "p-storm", phase: 4, slide: "storm", t: 1, title: "Question 8: pressure and pulse without a driver",
    act: { ord: ["art-line", "tx-midaz-gtt", "tx-apap", "c-chaplain", "afp", "ca125", "ldh"], clock: { t: "Day 4, 15:40", k: [["Pressure", "182/108"], ["Temperature", "39.1 °C"]] } },
    say: "Forty minutes of this afternoon, measured beat by beat in her artery. The part of the brain that lost the breathing also steers the pulse, the pressure and the temperature. She is being washed, and the monitor says 182/108. The nurse has a syringe of labetalol in her hand, a drug that slows the heart and lowers the pressure.",
    ask: "Vote. What do you do in the next minute?",
    consider: [
      "Look at the minute before each rise: suction, a bath. Take the trigger away, and it ends by itself.",
      "If a rise lasts more than 15 minutes, use a drug that is gone in minutes.",
      "On Day 3 her heart stopped for 6.4 seconds. A drug that slows it works for hours, and the next fall is minutes away."
    ],
    faq: [
      ["Does she need a pacemaker?", "She had one pause, with a trigger, and a healthy conduction system. Pads on, atropine at the bedside, oxygen before every suction. Pacing has been used in a few children with repeated pauses[@Tucker2026]."]
    ]
  },
  {
    id: "p-talk", phase: 4, slide: "talk", t: 1.5, title: "Day 4, 17:00: the family room",
    act: { ord: ["c-gyn", "c-sw", "oophorectomy"], clock: { t: "Day 4, 17:00", k: [["Present", "mother, brother, aunt by phone"], ["Operation", "Monday, Day 6"]] } },
    say: "Gynecology has seen the scan and will operate on Monday. Denise and Isaiah are here, and her aunt Yvonne is on the phone. Denise begins: “Something is attacking her brain, and she can’t breathe by herself.” These are the words that were used. Read them aloud.",
    ask: "Which of these lines would be the hardest for you to say?",
    consider: [
      "“Nobody caused it.” Families ask themselves this question at night, and few of them say it to you.",
      "Say the time in weeks and months. A family that expects days loses hope in the second week.",
      "“Did the psychiatric medicine do this?” No. It made her stiffer, and the illness was there before the first dose.",
      "“And if your test comes back negative?” Then she still has an inflamed brain that needs treatment, and you look for a rarer cause.",
      "The psychiatry attending spoke for herself: “I called it the wrong thing. I am glad we called.”"
    ]
  },
  {
    id: "p-result", phase: 5, tab: "results", t: 0.5, title: "Day 9, 11:20: the laboratory calls",
    act: { rsel: "csf", ord: ["ab-call", "csf-nmdar"], clock: { t: "Day 9, 11:20", k: [["First dose", "8 days ago"], ["Surgery", "3 days ago"]] } },
    say: "Five days have passed. Steroid and immune globulin are complete. The mass came out on Day 6, and the ovary stayed. She follows no command. At 11:20 the reference laboratory calls: the antibody is in her spinal fluid, still visible when the fluid is diluted 32 times. The test is a cell-based assay: cells in a dish carry the target on their surface, her fluid is poured over them, and where her antibodies stick, the cells light up.",
    ask: "What does this call change today?",
    consider: [
      "Nothing in the plan. She has been treated for eight days.",
      "It gives the illness a name. Denise asks for it and writes it into the diary, with the date.",
      "A negative result would not have stopped the treatment. The criteria know the disease without an antibody as well[@Graus2016]."
    ]
  },
  {
    id: "p-hundred", phase: 5, slide: "hundred", t: 1, title: "Blood or spinal fluid?",
    act: { ord: ["tx-dexmed", "tx-glyco", "tx-fentanyl", "us-dvt", "thiamine", "u-copper"], clock: { t: "Day 9, 11:30", k: [["In spinal fluid", "1:32"], ["In blood", "1:20"]] } },
    say: "In her blood the antibody was only weakly positive. Blood is easier to get than spinal fluid. Would it have been enough?",
    ask: "In how many of 100 people with this illness does a blood test miss it? Move the slider before you go on.",
    consider: [
      "In the largest comparison 14 of 100, in a study of a whole country 32[@GresaArribas2014 @Bastiaansen2022].",
      "The antibody is made beside the brain, and only a little of it leaks into the blood."
    ],
    faq: [
      ["Should the titer be repeated to follow her?", "No. After recovery 24 of 28 people still had the antibody in the spinal fluid[@GresaArribas2014]. Follow the patient."]
    ]
  },
  {
    id: "p-dx", phase: 5, slide: "dx", t: 1, title: "The name, read backward",
    act: { ord: ["path-ovary", "ab-call-s", "nmdar-serum", "ocb"], clock: { t: "Day 10, 16:00", k: [["Pathology", "final"]] } },
    say: "Now it can be said: anti-NMDA receptor encephalitis. Read it from the end. Encephalitis is an inflammation of the brain. The NMDA receptor is a gate on nerve cells for a messenger called glutamate. “Anti” means that her own antibodies are aimed at it.",
    ask: "Where did her body learn to make this antibody?",
    consider: [
      "In the ovary. The mass was a teratoma, a benign growth that can hold any tissue of the body, and this one held nerve cells.",
      "Most teratomas never do this. Why hers did is unknown.",
      "A tumor was found in 46% of girls and women of all ages with the illness (213 of 468), and in 52% from the age of 12[@Titulaer2013a]. In some others a herpes infection of the brain was the teacher[@Armangue2018]. In most of them it is unknown, and the search is repeated."
    ]
  },
  {
    id: "p-receptor", phase: 5, slide: "receptor", t: 1, title: "What the antibody does, and why she can come back",
    act: { clock: { t: "Day 10, 16:00", k: [["Treatment", "day 9"]] } },
    say: "This is one synapse, the place where one nerve cell talks to the next. Follow the gates on its lower edge. An antibody has the shape of a Y, with two arms that grip.",
    ask: "Which drug do you know that closes the same gate, and what do people feel under it?",
    consider: [
      "Ketamine. In healthy volunteers it brought suspicion, strange perceptions and poor memory, for as long as it ran[@Krystal1994]. Her first days looked like that.",
      "The number of synapses stays the same, and the cells survive[@Hughes2010]. That is why months in intensive care can end well."
    ],
    faq: [
      ["Do the antibodies really cause the illness?", "The evidence is strong and indirect. They remove receptors from living nerve cells, more of them at higher titers, and the effect is reversible. The same loss was seen in infused rats and in the brains of patients who had died[@Hughes2010]."]
    ]
  },
  {
    id: "p-day14", phase: 5, slide: "q9", t: 1, title: "Question 9: Day 14, no better",
    act: { ord: ["tx-cefaz"], clock: { t: "Day 14, 09:00", k: [["Since the first dose", "13 days"], ["Pneumonia", "day 4 of antibiotics"]] } },
    say: "Thirteen days since the first dose, eight days since the operation. She opens her eyes and follows no command. A pneumonia is on its fourth day of antibiotics, without fever for two days. This is a question on which experts disagree.",
    ask: "Vote. What do you propose to Denise?",
    consider: [
      "When has a treatment failed? Studies in adults waited four weeks[@Titulaer2013a]. The consensus for children considers a second drug after about two[@Nosadini2021].",
      "Of 68 experts in 17 countries half add one only after more than one first treatment has failed, a third after one, and 15% give it to everybody[@Abboud2021].",
      "She had both first treatments and the operation, she is on a ventilator, and the next drug needs weeks to work. That is why the team did not wait for week four. Waiting would have been defensible."
    ],
    faq: [
      ["Why rituximab and not cyclophosphamide?", "Eighty percent of experts choose rituximab, ten percent cyclophosphamide[@Abboud2021]. No trial has compared them. Cyclophosphamide brings infection, and it can harm the ovary that you have just saved."],
      ["And electroconvulsive therapy?", "A fair choice for catatonia that does not answer to lorazepam[@Rogers2023]. In this illness the experience is a handful of patients[@Wadi2024]. It can run beside the immune treatment."]
    ]
  },
  {
    id: "p-rtx", phase: 5, tab: "mar", t: 0.5, title: "Day 14, 10:00: before the first drop",
    act: { ord: ["tx-rtx"], clock: { t: "Day 14, 10:00", k: [["Rituximab", "first of four"], ["IgG", "1,840"]] } },
    say: "This is everything she has been given since the ambulance, in one list. Three checks come before the first drop of rituximab: hepatitis B, a pregnancy test, and an infection that is under control.",
    ask: "Which hepatitis result do you trust: the one of today, or the one of Day 1?",
    consider: [
      "The one of Day 1, drawn at 17:10, before the first bottle of immune globulin. A sample of today could show the antibody of a donor[@Pruessmann2022].",
      "Rituximab removes the B cells. A sleeping hepatitis B can wake up under it.",
      "Look at the top of the list too: eleven doses of haloperidol, and two orders that nobody had cancelled."
    ]
  },
  {
    id: "p-35", phase: 5, tab: "exam", t: 0.75, title: "Day 35: ask her again",
    act: { hx: ["d35-who", "d35-brother"], ex: ["d35-hand", "d35-tongue", "d35-two", "d35-breath", "d35-vit", "d35-mouth"], ord: ["trach", "peg"], clock: { t: "Day 35, 10:00", k: [["Ventilator", "off, Day 33"], ["Rituximab", "last today"]] } },
    say: "Three weeks later you stand at the same bed with the same questions. A short tube in her neck lets her breathe, and it takes her voice: the air leaves below the vocal cords. So ask for something that she can do without one.",
    ask: "Compare it with the first morning. What is back, and what is still missing?",
    consider: [
      "Back: a steady pulse, breathing without a pause, a quiet mouth, and since today one command at a time.",
      "Missing: a second step, a voice, a memory of any of this.",
      "Isaiah asked her on every visit. That is a better test than one bad morning."
    ]
  },
  {
    id: "p-back", phase: 5, slide: "back", t: 1, title: "Week 4 and after",
    act: { ord: ["nur-comm", "c-pmr"], clock: { t: "Day 63, 10:00", k: [["To rehabilitation", "today"], ["First word", "Day 47"]] } },
    say: "She went down in two weeks, one ability after the other. You have seen what was back on Day 35.",
    ask: "Which of the six comes back last? Click its line.",
    consider: [
      "Pulse, pressure and breathing came first. They had been the last to go.",
      "Denise’s sentence for the diary: “Today she said Mama.”"
    ],
    faq: [
      ["What helped: the operation, the first five days, rituximab, or time?", "In one patient nobody can say. In 501 people, improvement went on for up to 18 months[@Titulaer2013a]."]
    ]
  },
  {
    id: "p-outcome", phase: 5, slide: "outcome", t: 1, title: "What you can tell a family",
    act: { clock: { t: "Day 63, 10:00", k: [["Home", "in week 13"]] } },
    say: "Numbers for the family room. They come from the largest groups that have been followed. “Independent” means that somebody lives without the help of others, with or without symptoms.",
    ask: "Five bars: independent after two years (81%), back at work or school after three (73%), low scores for memory or thinking after three (34%), a relapse within two years (12%), died (6%). Which would you show to Denise on Day 14, and which would you keep for month 8?",
    consider: [
      "“Independent” hides a lot. A third still have low scores for memory or thinking after three years[@Brenner2024].",
      "NEOS is a score of five yes-or-no questions, read four weeks after the start of treatment. She had 3 of 5 points. It describes groups. It decides nothing about her[@Balu2019]."
    ],
    faq: [
      ["When do you give up?", "Late. Of 45 people who had been unresponsive for nine months or more, two in three reached independence within five years[@Guasp2026]."]
    ]
  },
  {
    id: "p-clinic", phase: 5, tab: "notes", t: 0.5, title: "Month 8: foxes",
    act: { note: "n-clinic", ord: ["neuropsych", "tx-iud", "tx-vax-flu", "nur-alertcard", "nur-discharge", "c-voc"], clock: { t: "Month 8", k: [["School", "one course"], ["Medicines", "none"]] } },
    say: "She remembers the milk, then a ceiling with a brown stain, and her mother humming. Nothing in between. She came straight from the simulation lab, in the scrubs with the foxes. The tag is off.",
    ask: "What belongs on a card in her wallet?",
    consider: [
      "The name of the illness, your number, and three warnings: no sleep, strange ideas, strange movements. Call the same day.",
      "About one in eight has a relapse within two years, and it can look purely psychiatric[@Titulaer2013a @Kayser2013].",
      "“Severe reaction to haloperidol during encephalitis.”"
    ]
  },
  {
    id: "p-q9", phase: 5, slide: "q10", t: 0.75, title: "Question 10: the next page",
    act: { clock: { t: "Month 8", k: [["Another patient", "62 years"]] } },
    say: "The same week, another page. A man of 62 on the medical floor.",
    ask: "Vote. What does he have, and what do you do first?",
    consider: [
      "Short jerks of one arm and the same side of the face, many times a day, are called faciobrachial dystonic seizures.",
      "Low sodium belongs to the same illness."
    ]
  },
  {
    id: "p-kinds", phase: 5, slide: "kinds", t: 0.5, title: "Surface or inside",
    act: { clock: { t: "Month 8", k: [] } },
    say: "His antibody and hers have something in common that other antibodies do not have. It decides what treatment can do.",
    ask: "A target on the surface of the cell, or one inside it: in which of the two does it help to take the antibody away?",
    consider: [
      "On the surface. The antibody reaches its target there, and the cell survives.",
      "When the target lies inside the cell, the antibody is a marker and the damage is done by T cells. Most of these patients have a cancer, and finding it is the treatment[@Graus2021]."
    ]
  },
  {
    id: "p-miss", phase: 5, slide: "miss", t: 0.5, title: "Do not miss",
    act: { clock: { t: "Month 8", k: [] } },
    say: "Five steps in this case looked reasonable at the time. Each has a cost.",
    ask: "Which of them would you have taken?",
    consider: [
      "“Cleared” is a conclusion. Ask which tests were done.",
      "The second step happened to her, and it held a clue: a bad reaction to an antipsychotic is part of this illness."
    ]
  },
  {
    id: "p-cost", phase: 5, slide: "cost", t: 0.5, title: "What it cost",
    act: { clock: { t: "Month 8", k: [] } },
    say: "The team, your session and the leanest safe path, side by side.",
    ask: "Where would you save, and what would you never cut?",
    consider: [
      "The antibody test in spinal fluid costs $12.05 at the Medicare rate. The bed is the bill.",
      "Never cut the EEG, the capnography and the nurse beside her."
    ]
  },
  {
    id: "p-debrief", phase: 5, tab: "debrief", t: 0.5, title: "What you did today",
    act: { clock: { t: "Month 8", k: [] } },
    say: "This page compares your session with the team: the questions and maneuvers that you did not use, the warnings, and how your list moved.",
    ask: "Which question would you ask first next time?",
    consider: ["The ones with the largest effect were about time: since when does her mouth move, and what happened after the last dose."]
  },
  {
    id: "p-take", phase: 5, slide: "take", t: 1, title: "Three things to keep",
    act: { clock: { t: "Month 8", k: [] } },
    say: "Before the points appear: write down the one thing that you will do differently.",
    ask: "What will you do on the next page that says “medically cleared”?",
    consider: ["Ask for attention, pulse and movement. It takes three minutes, and nobody has to agree to it."]
  },
  {
    id: "p-q10", phase: 5, slide: "q11", t: 0.75, title: "Question 11: the last patient",
    act: { clock: { t: "Month 8", k: [["Another patient", "19 years"]] } },
    say: "One more page from the same psychiatry unit. They are quicker to call now.",
    ask: "Vote. And what would make you change your mind next week?",
    consider: [
      "Nothing here points to the brain: eight weeks, normal pulse and pressure, no seizure, full attention, a father with bipolar disorder."
    ]
  },
  { id: "p-quiz", phase: 5, slide: "quiz", t: 7, title: "Team quiz", act: { clock: { t: "Month 8", k: [] } }, say: "Fifteen questions. Everything in them came up today." }
],

slides: [
  {
    id: "title", cls: "s-navy s-cover", kicker: "Consult · Psychiatry, 6 East", title: "She isn’t herself",
    html: `<div class="cover-l"><p class="lede">A consult from the psychiatry unit, worked through together.</p>
<blockquote class="pull">“23F first-break psychosis, day 6 of admission. Got stiff and febrile after haloperidol, then had a seizure this morning. CT head normal. We think NMS plus a lowered seizure threshold. Otherwise medically cleared. Please advise which antipsychotic is safest.”<cite>Psychiatry, 10:30</cite></blockquote>
<div class="presenter" contenteditable="true" spellcheck="false">Jonadab Silva, MD, PhD · Neurology · Yale</div>
<div class="startbox"><button type="button" class="btn big" data-act="g-next">Start</button><button type="button" class="btn big ghost" data-act="study-start">Study alone</button><span class="hint">→ next · ← back · G glossary · O overview · N notes · F full screen</span></div></div>
<div class="cover-r"><figure class="fig"><img src="img/portrait.svg" alt="Drawing of the patient, a young woman with long braids in blue scrubs"></figure></div>`,
    notes: "About 42 minutes of case and teaching, then a team quiz of 7 minutes. One sequence for everything: → moves through chart and slides. Do not name the illness before the slide “From an ovary to a synapse”. Until Question 6 do not mention the pelvis either. On Day 1 the room really decides without the antibody: nothing on the way there says how the test will come out."
  },
  {
    id: "goals", kicker: "The next 50 minutes", title: "You are the neurology consult team",
    html: `<div class="cols2 wide-l big"><div><p class="leadin">By the end you can</p>
<div class="nb"><span class="n">01</span><div><h4>Read a psychiatry note as a neurologist</h4><p>And name the signs that change the diagnosis.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Order the tests that settle it</h4><p>And say what a normal result leaves open.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Decide before the last answer is in</h4><p>And explain a long recovery to a mother.</p></div></div></div>
<div class="sep"><h4 class="lab">How this works</h4><ul class="plain"><li>The chart is live. Ask her family, examine her, order what you like.</li><li>Vote with your fingers, held against your chest.</li><li>Twice you will use your own body: an arm and a breath.</li><li>An unfamiliar word? G opens the glossary.</li></ul></div></div>`,
    notes: "Thirty seconds, then into the chart."
  },
  {
    id: "note", kicker: "Psychiatry admission note, Day −6", title: "Five lines of this note do not fit its conclusion",
    html: `<div data-anim="nmdar-note"></div>`,
    notes: "The room calls out lines and you click them; a click on any other line says why it does fit. Give it a full minute before the first press. The last step crosses out the four words that explained the findings away."
  },
  {
    id: "weeks", kicker: "Three weeks on one page", title: "If the drug did this, nothing should start before the first dose",
    html: `<div data-anim="nmdar-weeks"></div>`,
    notes: "Stop at the question mark. Let somebody say the prediction aloud: left of the blue line there should be nothing. Then fill it in."
  },
  {
    id: "wax", kicker: "Examination · with your own hands", title: "Lift an arm, let go, and start your watch",
    html: `<div class="cols2 w-fig"><div data-anim="rig" data-opts='${J({ scene: "body", person: "nmdar", actions: [{ action: "posture", posture: "drops", side: "R", label: "Stiff from a drug" }, { action: "posture", posture: "stays", side: "R", secs: 250, label: "Hers" }], auto: true })}'></div>
<div class="sep side"><h4 class="lab">In pairs, half a minute</h4><ol class="chk"><li data-cur="0"><b>Stiff from a drug.</b> It resists all the way, and sinks when you let go.</li><li class="frag" data-at="1" data-cur="1"><b>Hers.</b> It bends like a warm candle and stays for four minutes.</li></ol>
<div class="strip frag"><b>Catatonia:</b> a state with many causes, like fever[@Rogers2023]. Two of fourteen signs are enough to suspect it[@Bush1996]. She has nine.</div><div class="strip c frag">Her score of 19 measures how severe it is. The cause stays open.</div></div></div>`,
    notes: "Catatonia is a disorder of movement and will: people freeze, stare, stop speaking, keep postures, or copy words and movements. The Bush-Francis scale scores 23 signs; the first 14 are the screen."
  },
  {
    id: "mouth", kicker: "Examination · vote with a click", title: "Four explanations for one mouth",
    html: `<div data-anim="nmdar-mouth"></div>`,
    notes: "One face, on purpose: she is a patient, and the comparison belongs in the strips. Speak to her as you would at the bedside. The movement runs while a test is being made and then rests; a click on her starts it again. Click the line that the room votes for. Each press is one bedside test."
  },
  {
    id: "breath", kicker: "Examination · with your own breath", title: "Breathe with her for one minute",
    html: `<div data-anim="nmdar-breath"></div>`,
    notes: "The first press starts the clock; it runs in real time for 45 seconds, and a second press skips to the end. At the bedside the two pauses came within two minutes; here there are fewer breaths between them. Anyone who feels unwell simply breathes."
  },
  {
    id: "q1", spoil: 1, kicker: "Question 1 · vote with your fingers", title: "“First? Her left arm. Then her head went around to the left.”",
    html: `<div class="cols2 w-3d"><div data-anim="brain3d" data-opts='${J({ show: ["brain"], aspect: 1.2, camera: { az: 24, el: 38, zoom: 1.12 }, controls: false, alt: "A brain seen from the front and above, with two places marked B and C", labels: [{ text: "B", at: "motor_hand_r", side: "left" }, { text: "C", at: "motor_hand_l", side: "right" }], steps: [{ spread: { at: "motor_hand_r", r: 62, core: 9, ms: 5200 }, labels: [{ text: "Left arm", at: "motor_hand_r", side: "left" }, { text: "Head, eyes", at: "fef_r", side: "left" }] }] })}'></div>
<div><ol class="mcq" data-shown-at="0">
<li class="opt"><b>A</b><span>Everywhere at once, as you expect from a drug<small>Then both sides would have started together.</small></span></li>
<li class="opt ok"><b>B</b><span>In the right frontal lobe</span></li>
<li class="opt"><b>C</b><span>In the left frontal lobe<small>The left half moves the right arm.</small></span></li>
<li class="opt"><b>D</b><span>In the brainstem<small>Stiffness can come from there. A single jerking arm does not.</small></span></li></ol>
<div class="strip frag"><b>B.</b> The right half of the brain moves the left arm and turns the eyes to the left. Then the seizure crossed over.</div>
<div class="strip c frag">The note says “generalized”. Nobody had asked what moved first.</div></div></div>`,
    notes: "The words are the technician’s. Her left hand had jerked before, on Day −8. A focal onset with a normal CT is a reason for an MRI and an EEG."
  },
  {
    id: "q2", spoil: 1, kicker: "Question 2 · the question of the page", title: "Which antipsychotic is safest for her today?",
    html: `<div class="cols2 even"><div><div class="stat"><b>11</b><span>doses of haloperidol in four days, the first of her life</span></div><div class="stat" style="margin-top:28px"><b>45 h</b><span>since the last one, and she is worse</span></div><div class="stat" style="margin-top:28px"><b>96/54</b><span>her pressure at 11:20, before any new drug</span></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Quetiapine, a low dose at night<small>Mild, but it lowers a pressure that falls by itself.</small></span></li>
<li class="opt"><b>B</b><span>Aripiprazole, 5 mg<small>Half of it is still there after three days. You could not take it back.</small></span></li>
<li class="opt ok"><b>C</b><span>None. Cancel what is still active, and move her to neurology</span></li>
<li class="opt"><b>D</b><span>None. Give dantrolene and bromocriptine for NMS<small>It treats the label. The first two weeks stay unexplained.</small></span></li></ol>
<div class="strip frag"><b>C.</b> Haloperidol and prochlorperazine, an antinausea drug that blocks dopamine as well, were both still active as needed.</div>
<div class="strip c frag">A bad reaction to these drugs is a finding. Keep it.</div></div></div>`,
    notes: "The reaction to antipsychotics comes back on the slide “Do not miss”: it is part of the illness."
  },
  {
    id: "q3", spoil: 1, kicker: "Question 3 · 12:50, the family room", title: "“And that needle in the back. No.”",
    html: `<div class="cols2 even"><div><div class="talk"><p>“My cousin Dot had one and couldn’t lift her head for a week.”</p><p>“They’ll drug her into the floor and call it schizophrenia.”</p><p>“And nobody has told me if my daughter is still in there.”</p></div><p class="cap" style="margin-top:20px">Denise Brooks, her mother and, by a signed form, her health care representative.</p></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Explain the risks once more, and ask for her signature now<small>She has heard the risks. Nobody has asked what she is afraid of.</small></span></li>
<li class="opt"><b>B</b><span>Use the psychiatric emergency certificate<small>It lets the hospital keep her. It covers no procedure.</small></span></li>
<li class="opt ok"><b>C</b><span>Ask what happened to Dot, and come back after the scan</span></li>
<li class="opt"><b>D</b><span>Accept the no, and treat for herpes without the fluid<small>Then nobody learns what it is, and the first label stays.</small></span></li></ol>
<div class="strip frag"><b>C.</b> With a thin blunt needle about 4 in 100 people get this headache, with a cutting one 11 in 100[@Nath2018].</div>
<div class="strip frag">At 14:15 she said yes. She stayed, and she hummed.</div></div></div>`,
    notes: "Three things changed her mind: somebody asked what she was afraid of, the scan was done, and somebody told her what would be done without the fluid and how much less we would know."
  },
  {
    id: "q4", spoil: 1, kicker: "Question 4 · 14:05", title: "The MRI is normal. What now?",
    html: `<div class="cols2 even"><div><figure class="fig" style="max-width:90%"><img data-img="k_mri" alt="Eight slices of a normal brain MRI"><figcaption>FLAIR, diffusion, T2, susceptibility, and T1 after contrast.</figcaption></figure>
<div class="frag" style="margin-top:28px"><div class="chart" data-chart="tests" style="max-height:200px"></div><p class="cap">First test abnormal, among people with the most common immune encephalitis of young adults, with 95% CI[@Titulaer2013a].</p></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt ok"><b>A</b><span>Go on as planned: spinal fluid this afternoon, EEG tonight</span></li>
<li class="opt"><b>B</b><span>Drop the puncture. The brain is clean, and her mother is against it<small>A scan shows structure. Only the fluid shows inflammation.</small></span></li>
<li class="opt"><b>C</b><span>Stop acyclovir. Herpes would have shown itself by now<small>Nearly always. The test in the fluid says it by tomorrow, and a missed herpes can cost her life.</small></span></li>
<li class="opt"><b>D</b><span>A PET scan of the brain first<small>Fair when doubt remains. It changes nothing that you do today.</small></span></li></ol>
<div class="strip c frag"><b>A.</b> In immune encephalitis of the young, two of three people start with a normal MRI. It ends nothing.</div></div></div>`,
    notes: "The first frag is the chart, together with the answer. 180 of 540, 418 of 532 and 432 of 482 had an abnormal test. Follow-up scans usually stay normal, however severe the illness is[@Dalmau2011]."
  },
  {
    id: "q5", spoil: 1, kicker: "Question 5 · ten seconds of EEG", title: "Four readers, four names. What is it?",
    html: `<div class="cols2 w-fig"><div data-anim="trace" data-opts='${J({ type: "eeg", pattern: "delta-brush", freq: 1.6, beta: 25, seed: "nmdar", teach: false, map: false, h: 590 })}'></div>
<div class="sep side"><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>A seizure<small>It would change in speed and place. This does not, for 14 hours.</small></span></li>
<li class="opt"><b>B</b><span>Lorazepam<small>It lays fast waves over everything, not one burst on each slow wave.</small></span></li>
<li class="opt"><b>C</b><span>Her chewing<small>Muscle is ragged. 41 runs of chewing changed nothing.</small></span></li>
<li class="opt ok"><b>D</b><span>Slow waves, each with a burst of fast ones</span></li></ol>
<div class="strip frag"><b>D.</b> And no normal rhythm left.</div></div></div>`,
    notes: "Click the tracing to measure. The page is 10 seconds; the vertical bar gives the voltage. The recording ran from Day 0, 17:05, with video."
  },
  {
    id: "brush", spoil: 1, kicker: "How the pattern is built", title: "A slow wave with a brush on it",
    html: `<div class="cols2 w-fig"><div data-anim="trace" data-opts='${J({ type: "wave-sum", slow: 1.6, fast: 25, h: 520, sumNote: "Added together: every slow wave carries its own burst." })}'></div>
<div class="sep side"><h4 class="lab">Extreme delta brush</h4><ol class="chk"><li data-cur="1"><b>Delta.</b> Fewer than four waves a second. In a waking adult it means a sick brain.</li><li class="frag" data-at="2" data-cur="2"><b>Beta.</b> Fast activity, here in bursts.</li><li class="frag" data-at="3" data-cur="3"><b>The name.</b> Premature babies show a small version of it. There it is healthy.</li></ol>
<div class="strip frag">Seen in 7 of 23 adults with one illness (30%)[@Schmitt2012], in 6 to 33% later[@Parwani2021].</div>
<div class="strip c frag">Present, it points. Absent, it says nothing.</div></div></div>`,
    notes: "The illness has a name, and it stays unsaid for now. Chewing can imitate the pattern: muscle gives the bursts and the moving tongue gives the slow wave. The top of the head, where there is no muscle, and the video tell them apart[@Neshige2021]."
  },
  {
    id: "q6", spoil: 1, kicker: "Question 6 · Day 1, 11:00", title: "An inflamed brain and no germ so far. What else do you look for today?",
    html: `<div class="cols2 even"><div><h4 class="lab">So far</h4><ol class="chk"><li><b>Spinal fluid.</b> 28 white cells, no bacteria, no herpes</li><li><b>EEG.</b> Slow, with a burst on every wave</li><li><b>MRI.</b> Normal</li><li><b>Antibodies.</b> On their way, one to two weeks</li></ol>
<div class="frag" style="margin-top:18px"><div class="chart" data-chart="tumor"></div><p class="cap">Tumor found among 577 people with the most common immune encephalitis of young adults[@Titulaer2013a], nearly always in an ovary.</p></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Lupus: the blood tests and a rheumatologist<small>Her aunt has it. She has no rash, no swollen joint, normal blood counts.</small></span></li>
<li class="opt"><b>B</b><span>A cancer: CT of chest, abdomen and pelvis<small>In a man of 60, yes. At 23 there is one place to look, and ultrasound and MRI show it without radiation.</small></span></li>
<li class="opt"><b>C</b><span>A hidden infection: tap her again tonight<small>On day 15 herpes would show on the MRI as well, and nothing has grown.</small></span></li>
<li class="opt ok"><b>D</b><span>A growth in an ovary: ultrasound of the pelvis</span></li></ol>
<div class="strip frag"><b>D.</b> Painful periods since she was fourteen, and “a little cyst” that nobody looked at again. Her mother told you in the first hour.</div></div></div>`,
    notes: "Ask who remembers what Denise said about the clinic at school. Among women and girls of all ages the share with a tumor was 46% (213 of 468; 95% CI 41 to 50%); from the age of 12 it was 52%, the bar on the slide. In men and boys it was 7 of 109. In older people the tumors are carcinomas[@Bastiaansen2022]. The immune system learns to attack what grows there; the next slides show how."
  },
  {
    id: "count", spoil: 1, kicker: "Day 1 · why they did not wait", title: "Signs, an EEG and spinal fluid are enough to start",
    html: `<div class="cols2 even"><div><h4 class="lab">Groups of signs within three months</h4><ol class="reg">
<li data-lit="1"><b>Thought and memory</b><span>poison in the milk, one question four times</span></li>
<li data-lit="2"><b>Speech</b><span>echoes, then silence</span></li>
<li data-lit="3"><b>Seizures</b><span>the left arm first</span></li>
<li data-lit="4"><b>Movement</b><span>mouth, fingers, frozen postures</span></li>
<li data-lit="5"><b>Consciousness</b><span>follows no command</span></li>
<li data-lit="6"><b>Automatic functions</b><span>pulse 126 to 58, pauses of 14 seconds</span></li></ol>
<p class="tally frag" data-at="6"><b>6 of 6</b> groups. Four are enough[@Graus2016].</p></div>
<div class="sep"><h4 class="lab">And</h4><ol class="reg"><li data-lit="7"><b>Abnormal EEG, or inflamed fluid</b><span>she has both</span></li><li data-lit="8"><b>Other causes reasonably excluded</b><span>bacteria, herpes, drugs, metabolism</span></li></ol>
<div class="strip c frag" data-at="9"><b>Probable immune-mediated encephalitis:</b> her own immune system inflames her brain.</div>
<div class="frag" data-at="10"><h4 class="lab" style="margin-top:22px">That evening</h4><ol class="tline"><li><b>17:10</b>Blood for hepatitis, IgG and TB</li><li class="now"><b>18:00</b>Methyl­prednisolone 1&nbsp;g</li><li><b>20:00</b>Immune globulin 24.4&nbsp;g</li></ol><p class="cap" style="margin-top:14px">Both for five days. The antibodies are still one to two weeks away.</p></div></div></div>`,
    notes: "The six groups come from the 2016 criteria for one illness that gets its name only with the antibody. Do not read its name aloud here. Early treatment goes with a better outcome: odds ratio 0.62 for each step of delay on a logarithmic scale (95% CI 0.50 to 0.76), from observation, with no trial[@Titulaer2013a]."
  },
  {
    id: "q7", spoil: 1, kicker: "Question 7 · Day 2, 23:50", title: "The midnight lorazepam is due",
    html: `<div class="cols2 even"><div><table class="bt"><colgroup><col style="width:43%"><col style="width:20%"><col style="width:16%"><col></colgroup><thead><tr><th>Her nurse, 22:00</th><th>Now</th><th>Limit</th><th class="frag" data-at="1">Yesterday</th></tr></thead><tbody>
<tr><td>Longest pause, seconds</td><td><b>18</b></td><td>20</td><td class="frag" data-at="1">14</td></tr><tr><td>Carbon dioxide, mmHg</td><td><b>53</b></td><td>55</td><td class="frag" data-at="1">47</td></tr><tr><td>Breaths a minute</td><td><b>11</b></td><td>8</td><td class="frag" data-at="1">16</td></tr><tr><td>Oxygen at the finger</td><td><b>93%</b></td><td></td><td class="frag" data-at="1">96%</td></tr><tr><td>Extra oxygen</td><td><b>2 liters</b></td><td></td><td class="frag" data-at="1">none</td></tr><tr><td>Lorazepam in 24 hours</td><td><b>8 mg</b></td><td></td><td class="frag" data-at="1">5 mg</td></tr></tbody></table>
<p class="cap">Limits agreed with intensive care on Day 1.</p></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Give it. No limit has been crossed<small>Every number has moved toward its limit since yesterday.</small></span></li>
<li class="opt"><b>B</b><span>Give half, and look again in an hour<small>Half a dose still takes breath that she does not have.</small></span></li>
<li class="opt ok"><b>C</b><span>Hold it, stay with her, and call again</span></li>
<li class="opt"><b>D</b><span>Raise the oxygen to 4 liters and give it<small>The finger probe would look better. Her breathing would not.</small></span></li></ol>
<div class="strip frag"><b>C.</b> Yesterday’s column shows it: every number has moved the wrong way. A drug for catatonia can wait a night. A breath cannot.</div>
<div class="strip c frag">That night the dose was given, as ordered.</div></div></div>`,
    notes: "Leave a moment of silence after the last line. This was a good team. Nobody had linked the call about breathing to the sedative."
  },
  {
    id: "night", spoil: 1, kicker: "Day 0 to Day 3, 02:58", title: "Every limit held until all of them gave way",
    html: `<div data-anim="nmdar-night"></div>`,
    notes: "The nurse did everything right: she called at 22:00, and at 02:31 she asked for a blood gas because she did not like what she saw. Values: the breathing sheets of the chart."
  },
  {
    id: "pelvis", spoil: 1, kicker: "MRI of the pelvis · Day 4, 11:00", title: "One round thing in this pelvis does not belong",
    html: `<div class="cols2 w-fig"><div data-anim="inlineviewer" data-opts='${J({ study: "pelvis", series: "t1in", plane: "ax", world: [5, -52, 1], zoom: 1.05, height: 560, cap: "T1, axial: fat is bright", img: "k_pelvis_plain", steps: [{ world: [-19.5, -57, 1], arrow: true, zoom: 1.9, cap: "T1: as bright as the fat around it" }, { series: "t1fs", world: [-19.5, -57, 1], arrow: true, zoom: 1.9, cap: "The same slice with the fat switched off" }, { series: "t1in", world: [-13.7, -45.5, -2], arrow: true, zoom: 1.9, cap: "T1: a dark spot in the wall" }, { series: "t1fspost", world: [-19.5, -57, 1], arrow: true, zoom: 1.9, cap: "After contrast, fat switched off" }] })}'></div>
<div class="sep side"><h4 class="lab">Ten seconds, then point</h4><ol class="chk"><li data-cur="0"><b>Where?</b> Her right is on the left of the picture.</li><li class="frag" data-at="1" data-cur="1"><b>Left ovary.</b> A mass of 3.2 cm, as bright as the fat around it.</li><li class="frag" data-at="2" data-cur="2"><b>It turns dark.</b> So it is fat. Old blood would stay bright.</li><li class="frag" data-at="3" data-cur="3"><b>Calcium,</b> 4 mm.</li><li class="frag" data-at="4" data-cur="4"><b>No solid part</b> takes up contrast. It looks benign.</li></ol>
<div class="strip c frag">Benign to look at. Alone and at this size one would watch it. In her it may be the teacher of the wrong antibody.</div></div></div>`,
    notes: "The room points first. The scan is a real pelvis of a 23-year-old woman; the mass was computed into it (see the credits). Gynecology sees her this afternoon."
  },
  {
    id: "storm", spoil: 1, kicker: "Question 8 · Day 4, 15:40, intensive care", title: "182/108, pulse 128. What do you do in the next minute?",
    html: `<div class="cols2 w-fig"><div data-anim="nmdar-storm"></div>
<div class="sep side"><ol class="mcq" data-shown-at="-1">
<li class="opt"><b>A</b><span>Labetalol, 10 mg into the vein<small>It works for hours. Her pressure was 96/54 sixteen minutes ago.</small></span></li>
<li class="opt"><b>B</b><span>A nicardipine drip<small>Gone sooner, but the peak is over before the pump is set up.</small></span></li>
<li class="opt ok"><b>C</b><span>Stop the bath, talk to her, and wait</span></li>
<li class="opt"><b>D</b><span>Dexmedetomidine, to calm her<small>It slows the heart. Hers stopped for 6.4 seconds on Day 3.</small></span></li></ol>
<div class="strip frag" data-at="1"><b>C.</b> Each rise had a trigger. If one lasts more than 15 minutes, use a drug that is gone in minutes.</div></div></div>`,
    notes: "Before you treat a number, ask what the next one will be. Rises that lasted less than 15 minutes were left alone. Oxygen for a minute before suction, a voice before each touch, atropine in the room. She also had 39.1 °C with clean cultures: the temperature had lost its driver as well. The version with labetalol is a teaching estimate; the order in the chart ends in the same way."
  },
  {
    id: "talk", spoil: 1, kicker: "The family room · Day 4, 17:00", title: "“It is not schizophrenia, and nobody caused it”",
    html: `<div class="cols2 wide-l"><div class="talk"><p>“Aaliyah has an inflammation of the brain. We think that her own immune system is making it.”</p>
<p class="frag">“It is not schizophrenia, and nobody caused it. Not the exam, not the night shifts, not anyone in this room.”</p>
<p class="frag">“We found a small growth in her left ovary. It does not look like cancer. It may have taught her immune system to make this mistake, so it comes out on Monday.”</p>
<p class="frag">“It will be weeks before she wakes up more, and months before she is home. She will probably not remember this time. Write it down for her.”</p>
<p class="frag">“If this is what we think, about eight in ten people get back to an independent life. Some do not. One of us will call you every evening at six, with news or without.”</p></div>
<div class="sep side"><h4 class="lab">What each line does</h4><ol class="chk"><li><b>One organ, one cause</b></li><li class="frag" data-at="1"><b>Takes the blame away</b></li><li class="frag" data-at="2"><b>One plan,</b> with a day</li><li class="frag" data-at="3"><b>Time,</b> and a task</li><li class="frag" data-at="4"><b>The number,</b> and its other side</li></ol>
<div class="strip frag">Isaiah: “Can she hear us?” Assume so. Talk to her, hum, tell her the day.</div></div></div>`,
    notes: "Two minutes. One person reads the lines, another answers as Denise. She may ask: “Did the psychiatric medicine do this?” No. It made her stiffer; the illness was there before the first dose. Eight in ten: 203 of 252 people at 24 months[@Titulaer2013a]. About one in seventeen died."
  },
  {
    id: "hundred", spoil: 2, kicker: "Day 9 · two tubes, two answers", title: "How many does a blood test miss?",
    html: `<div data-anim="nmdar-hundred"></div>`,
    notes: "The slider is the vote. The laboratory reports titers below 1:10 as negative; titers of two laboratories cannot be compared."
  },
  {
    id: "dx", spoil: 2, kicker: "The name", title: "Anti-NMDA receptor encephalitis: from an ovary to a synapse",
    html: `<div data-anim="nmdar-tumor"></div>`,
    notes: "The way from the ovary to the brain is the accepted model, pieced together from pathology, spinal fluid and cell cultures; nobody has watched it happen in one patient. Teratomas with nerve tissue: 4 of 5 with the illness and 20 of 39 without (P = .36). With abnormal nerve cells: 4 of 5 and 0 of 39 (P < .001)[@Day2014]."
  },
  {
    id: "receptor", spoil: 2, kicker: "What the antibody does", title: "The receptors are pulled in, and the cell survives",
    html: `<div class="cols2 w-fig"><div data-anim="synapse" data-opts='${J({ type: "nmdar", w: 980, h: 540, plot: false, steps: [
      { day: 0, labels: ["ves", "post", { p: "rec", t: "NMDA receptors", s: "gates for learning and memory" }], cap: "A healthy synapse. The messenger opens the gates, and the signal goes through." },
      { day: 0, drug: "ketamine", labels: ["drug"], clear: true, cap: "Ketamine, an anesthetic, plugs the open gate." },
      { day: 0, drug: null, ab: 1, labels: ["ab"], clear: true, cap: "Her antibody does not plug it. It ties two receptors together." },
      { day: 14, ab: 1, labels: ["endo"], clear: true, cap: "The cell pulls the pairs inside. The synapse falls silent." },
      { day: 42, ab: 0, treat: 14, labels: [{ p: "rec", t: "NMDA receptors", s: "back on the surface" }], clear: true, cap: "Without the antibody, receptors return to the surface." }] })}'></div>
<div class="sep side"><ol class="chk"><li data-cur="0"><b>Healthy.</b> Needed for memory, thought and rhythm.</li><li class="frag" data-at="1" data-cur="1"><b>Ketamine.</b> For 40 minutes healthy people grow suspicious, see things differently and forget[@Krystal1994].</li><li class="frag" data-at="2" data-cur="2"><b>The antibody</b> needs both of its arms.</li><li class="frag" data-at="3" data-cur="3"><b>Within 12 hours</b> the loss reaches its full extent, in a dish; some receptors stay[@Moscato2014].</li><li class="frag" data-at="4" data-cur="4"><b>Four days</b> after washing the antibody out, they are back[@Hughes2010].</li></ol>
<div class="strip c frag">Four days in a dish, months in her: the cells that make the antibody are still at work.</div></div></div>`,
    notes: "Fragments of the antibody with one arm do not remove receptors. When a second antibody links them, they do[@Hughes2010]. The plot of the kit is left out on purpose: nobody has measured the curve in a patient."
  },
  {
    id: "q9", spoil: 2, kicker: "Question 9 · Day 14 · experts disagree", title: "No better after thirteen days. Has the first treatment failed?",
    html: `<div class="cols2 even"><div><ol class="tline"><li><b>Day 1</b>Steroid, immune globulin</li><li><b>Day 6</b>Teratoma out</li><li><b>Day 11</b>Pneumonia</li><li class="now"><b>Day 14</b>No command followed</li></ol>
<div class="frag" style="margin-top:34px"><div class="chart" data-chart="experts"></div><p class="cap">When do you add a second drug? Answers of 68 experts in 17 countries[@Abboud2021].</p></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt ok"><b>A</b><span>Yes. Add rituximab, which removes B cells</span></li>
<li class="opt"><b>B</b><span>Not yet. Wait until week four<small>Defensible. Some patients turn in the fourth week.</small></span></li>
<li class="opt"><b>C</b><span>Not yet. Repeat steroid and immune globulin<small>The first round is still in her blood: IgG 1,840.</small></span></li>
<li class="opt"><b>D</b><span>Yes. Add cyclophosphamide, the stronger drug<small>One expert in ten begins with it. It can harm the ovary that was just saved.</small></span></li></ol>
<div class="strip frag"><b>A,</b> and B is no error. She is on a ventilator, and the drug needs weeks to work.</div>
<div class="strip c frag">When has a treatment failed? After four weeks, say studies in adults[@Titulaer2013a]; after two, a consensus for children[@Nosadini2021]. No trial. Tell the family.</div></div></div>`,
    notes: "She had had both first treatments and the operation, so by the rule of half of the experts she qualified; what they do not agree on is how long to wait. The only numbers come from observation: people whose first treatment had failed were independent after two years in 78% (43 of 55) with a second drug and in 55% (32 of 58) without one, odds ratio 2.69 (95% CI 1.24 to 5.80)[@Titulaer2013a]. Doctors chose who got it. Before the first dose: hepatitis B from before the immune globulin, pregnancy test, infection under control."
  },
  {
    id: "back", spoil: 2, kicker: "Week 4 to month 8", title: "The way back runs in the other direction",
    html: `<div data-anim="nmdar-recovery"></div>`,
    notes: "Click the line that the room votes for. The order is a rule of thumb with exceptions. On Day 35 Isaiah was in the room; on Day 47 it was Denise."
  },
  {
    id: "outcome", spoil: 2, kicker: "Prognosis", title: "Eight in ten are independent after two years",
    html: `<div class="cols2 wide-l"><div><div class="chart tall" data-chart="outcome"></div><p class="cap">Independence, relapse and death[@Titulaer2013a]; work or school[@Brenner2026]; memory and thinking[@Brenner2024]. Bars with 95% CI where counts were published.</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>Slow</h4><p>Half needed more than six months to become independent. Improvement goes on for 18[@Titulaer2013a].</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>Incomplete, often</h4><p>Memory and planning lag behind. Tell the school early.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>Late, sometimes</h4><p>Of 45 people unresponsive for nine months or more, 28 were independent five years later[@Guasp2026].</p></div></div></div></div>`,
    notes: "Median six months to independence among those who reached it. She reached it in month 6. 28 of 45 = 15 recovered completely and 13 improved to a modified Rankin score of 2. Her own numbers at month 7: word recall −1.6 SD, processing speed −1.2 SD."
  },
  {
    id: "q10", spoil: 2, kicker: "Question 10 · another page, medical floor", title: "Forty times a day his left arm and his face jerk together",
    html: `<div class="cols2 even"><div><h4 class="lab">Mr. L., 62, retired bus driver</h4><ol class="chk"><li><b>Four weeks.</b> Each jerk lasts a second or two</li><li><b>Memory.</b> Asks his wife three times whether they have eaten</li><li><b>Sodium 126,</b> low. MRI and EEG normal</li><li><b>Two antiseizure drugs.</b> No change</li></ol></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Epilepsy: add a third drug<small>Antiseizure drugs alone stopped these jerks in 9 of 89 people[@Thompson2018].</small></span></li>
<li class="opt"><b>B</b><span>Low sodium: correct it and wait<small>Low sodium does not pick one arm and one side of the face.</small></span></li>
<li class="opt"><b>C</b><span>Aaliyah’s illness: look for a teratoma<small>At 62 other antibodies are more likely, and these jerks belong to one of them.</small></span></li>
<li class="opt ok"><b>D</b><span>An antibody against another surface protein, LGI1: test, and start steroids now</span></li></ol>
<div class="strip frag"><b>D.</b> Immune treatment stopped the jerks within 30 days in 51%. After 90 days of jerks, 56% had lost memory or thinking[@Thompson2018].</div>
<div class="strip c frag">Same lesson: treat on the picture, before the laboratory calls.</div></div></div>`,
    notes: "Faciobrachial dystonic seizures: very short, very many, arm and face of the same side[@Irani2011]. The EEG is often silent. Median age in the series of 103 people was 64."
  },
  {
    id: "kinds", spoil: 2, kicker: "Two kinds of antibodies", title: "The place of the target decides what treatment can do",
    html: `<div data-anim="nmdar-kinds"></div>`,
    notes: "The report of an antibody panel lists both kinds on one page. Exceptions exist: GABA-B antibodies sit on the surface, and half of the people who have them have a small-cell lung cancer[@Höftberger2013]."
  },
  {
    id: "miss", spoil: 2, kicker: "Do not miss", title: "Five steps that looked reasonable",
    html: `<table class="bt"><colgroup><col style="width:28%"><col style="width:37%"><col></colgroup>
<thead><tr><th>What it looked like</th><th>What goes wrong</th><th>Do this instead</th></tr></thead><tbody>
<tr><td>“Medically cleared”</td><td>41 of 45 people who went to psychiatry first had a neurological sign within days[@Lejuste2016]</td><td>Months backward, vital signs twice, one minute at the mouth</td></tr>
<tr class="hl"><td>Another antipsychotic</td><td>In 21 of these 45 people an antipsychotic made things worse: stiffness, fever, mutism. They were moved to a medical ward[@Lejuste2016]</td><td>None. The reaction is a sign of the illness</td></tr>
<tr><td>A normal MRI</td><td>Normal in two of three[@Titulaer2013a]</td><td>Spinal fluid and EEG</td></tr>
<tr><td>The antibody test in blood</td><td>Misses 14 to 32 of 100[@GresaArribas2014 @Bastiaansen2022]</td><td>Always send spinal fluid</td></tr>
<tr><td>Waiting for the result</td><td>It came on Day 9. She stopped breathing on Day 3</td><td>Treat on signs, EEG and cells</td></tr></tbody></table>`,
    notes: "This answers the question of the page. The safest antipsychotic was none, and the question itself held the clue."
  },
  {
    id: "cost", spoil: 2, kicker: "Cost-aware care", title: "The test costs twelve dollars. The bed is the bill",
    html: `<div data-mount="cost"></div>
<div class="cols3"><div class="nb"><span class="n">01</span><div><h4>The bed</h4><p>63 days, 30 of them on a ventilator, paid as one case.</p></div></div>
<div class="nb sep frag"><span class="n">02</span><div><h4>The right tube</h4><p>One antibody in spinal fluid: $12.05. Fluid and blood panels together: $745.84.</p></div></div>
<div class="nb sep frag"><span class="n">03</span><div><h4>What cost nothing</h4><p>A date for the first chewing. A watch at the bedside. A second talk with a mother.</p></div></div></div>`,
    notes: "Medicare rates of 2026. Continuous EEG costs $1,432 a day against $414 for a routine recording. It earned its price: no seizures, chewing that is not epileptic, and the pattern."
  },
  {
    id: "take", cls: "s-navy", spoil: 2, kicker: "To take home", title: "Three things to keep",
    html: `<div class="take"><div class="nb frag"><span class="n">01</span><div><h4>A first psychosis with signs in the body goes to neurology.</h4><p>Fever, frozen posture, strange movements, a swinging pulse, a seizure, lost attention.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>A normal MRI ends nothing.</h4><p>Count cells, read the EEG, and send the antibody from the spinal fluid.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>Treat before the name, and look for the tumor.</h4><p>Then prepare the family for months. What went last comes back first.</p></div></div></div>`,
    notes: "Ask for the room’s points first. The debrief shows these three as well."
  },
  {
    id: "q11", spoil: 2, kicker: "Question 11 · the last patient", title: "Nineteen, and eight weeks of mania. Do you tap him?",
    html: `<div class="cols2 even"><div><h4 class="lab">First-year student, psychiatry unit</h4><ol class="chk"><li><b>Eight weeks.</b> Little sleep, fast speech, three credit cards</li><li><b>Pulse 84, 122/76, 36.8 °C,</b> the same an hour later</li><li><b>Months backward</b> in nine seconds, no error</li><li><b>His father</b> has bipolar disorder</li></ol>
<div class="frag" style="margin-top:16px"><div class="chart" data-chart="fep"></div><p class="cap">The antibody in people with a first psychosis: blood[@Lennox2017], blood and spinal fluid[@Guasp2021].</p></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Yes. After Aaliyah, every first psychosis gets a tap<small>None of 105 people like him had the antibody.</small></span></li>
<li class="opt"><b>B</b><span>First the antibody in blood, it is easier<small>3% are positive, and they do not differ from the others.</small></span></li>
<li class="opt ok"><b>C</b><span>No. Repeat attention, pulse and movements next week</span></li>
<li class="opt"><b>D</b><span>An MRI, and a tap if it is abnormal<small>A normal MRI would not have cleared Aaliyah either.</small></span></li></ol>
<div class="strip frag"><b>C.</b> The day he freezes, seizes, runs a fever or loses the months, you tap.</div></div></div>`,
    notes: "The point is the other half of the lesson: red flags send people to a tap, and their absence keeps them from one. His values are invented for this question."
  },
  { id: "quiz", spoil: 2, kicker: "Team quiz", title: "Fifteen questions", html: `<div data-anim="quiz" data-opts='{"n":15}'></div>`, notes: "One finger for A, two for B, three for C, four for D. Half a minute for each question." },

  /* ------------------------------------------------------------------ backup */
  {
    id: "b-graus", backup: true, spoil: 2, kicker: "Backup · diagnosis", title: "The 2016 criteria, and how often each sign appears",
    html: `<div class="cols2 even"><div><table class="bt tight"><colgroup><col style="width:56%"><col></colgroup><thead><tr><th>Probable: all three[@Graus2016]</th><th>Aaliyah</th></tr></thead><tbody>
<tr><td>Four of six groups of signs within 3 months</td><td>six, by Day 0</td></tr><tr><td>Abnormal EEG, or cells or bands in the fluid</td><td>both, by Day 1</td></tr><tr><td>Other causes reasonably excluded</td><td>Day 1, 07:50</td></tr><tr><td>Three groups are enough with a teratoma</td><td>Day 10</td></tr><tr class="hl"><td>Definite: signs and IgG against GluN1</td><td>Day 9, in spinal fluid</td></tr></tbody></table>
<p class="cap">Met within the first month by 425 of 532 people (80%). The antibody should be tested in spinal fluid.</p></div>
<div><div class="chart" data-chart="signs"></div><p class="cap">The first 100 people described[@Dalmau2008].</p></div></div>`,
    notes: "GluN1 is the part of the receptor that the antibody grips. A negative antibody with a typical picture is still treated: the criteria know “autoantibody-negative but probable” encephalitis."
  },
  {
    id: "b-nms", backup: true, spoil: 2, kicker: "Backup · at the bedside", title: "Stiff, hot and confused: three syndromes, and her",
    html: `<table class="bt tight"><colgroup><col style="width:16%"><col style="width:21%"><col style="width:21%"><col style="width:21%"><col></colgroup><thead><tr><th></th><th>NMS</th><th>Serotonin toxicity</th><th>Catatonia</th><th>Aaliyah</th></tr></thead><tbody>
<tr><td>Trigger</td><td>Blocked dopamine</td><td>A serotonergic drug</td><td>Many, psychiatric and medical</td><td>Began before any drug</td></tr>
<tr><td>Tone</td><td>Lead pipe, the same all the way</td><td>Raised, legs more than arms</td><td>Waxy, keeps a posture</td><td>Waxy, changes from pass to pass</td></tr>
<tr><td>Reflexes</td><td>Normal or low</td><td>Brisk, with clonus[@Dunkley2003]</td><td>Normal</td><td>Brisk, no clonus</td></tr>
<tr><td>Muscle enzyme</td><td>Four times the limit or more[@Gurrera2011]</td><td>Usually normal or mild</td><td>Can rise</td><td>1,240, falling while she got worse</td></tr>
<tr class="hl"><td>Spinal fluid</td><td>No inflammation</td><td>No inflammation</td><td>Depends on the cause</td><td>28 lymphocytes</td></tr></tbody></table>
<p class="cap">Cells without a citation are clinical experience (expert opinion).</p>`,
    notes: "NMS and an encephalitis can be present together. The last criterion for NMS is a negative search for other causes."
  },
  {
    id: "b-drugs", backup: true, spoil: 2, kicker: "Backup · safety", title: "Eight reasonable orders that can hurt her",
    html: `<table class="bt tight"><colgroup><col style="width:36%"><col></colgroup><thead><tr><th>Tempting</th><th>Why not</th></tr></thead><tbody>
<tr><td>Haloperidol, or any antipsychotic</td><td>Stiffness, fever, mutism; 21 of 45 reacted badly[@Lejuste2016]</td></tr>
<tr><td>Metoclopramide or prochlorperazine</td><td>For the stomach, but they block dopamine in the brain as well</td></tr>
<tr><td>Ketamine, nitrous oxide</td><td>They block the same receptor. A theoretical concern[@AlGhamdi2020]</td></tr>
<tr><td>A beta-blocker for the pulse of 126</td><td>Twenty-five minutes later it was 58</td></tr>
<tr><td>Succinylcholine</td><td>Potassium leaves muscle that has not moved for days</td></tr>
<tr><td>A breathing mask</td><td>She drools, vomits, and cannot take it off</td></tr>
<tr><td>Wrist restraints</td><td>She works against them: heat, muscle damage, clots</td></tr>
<tr><td>The estrogen pill, continued</td><td>She lies still, and immune globulin thickens the blood</td></tr></tbody></table>`,
    notes: "Each of these orders has an alert in the chart. The room can place them and read what happens."
  },
  {
    id: "b-fast", backup: true, spoil: 2, kicker: "Backup · EEG", title: "Fast waves have three sources",
    html: `<div data-anim="trace" data-opts='${J({ type: "compare", ask: "On which page does every slow wave carry its own burst?", answer: 2, items: [{ pattern: "beta", freq: 19, cap: "A benzodiazepine: a carpet of fast waves, everywhere, on a normal page." }, { pattern: "awake", add: [{ k: "chew", t: 1, d: 3 }, { k: "chew", t: 6, d: 3 }], cap: "Chewing: ragged muscle in bursts, over the temples." }, { pattern: "delta-brush", freq: 1.6, beta: 25, seed: "nmdar", cap: "Hers: one burst on each slow wave, over both sides." }] })}'></div>`,
    notes: "The pattern was seen in 7 of 23 adults[@Schmitt2012]. How often it occurs in other illnesses is not well known. Status epilepticus can go with it[@Veciana2015]."
  },
  {
    id: "b-tap", backup: true, spoil: 2, kicker: "Backup · psychiatry", title: "Which first psychosis needs a tap?",
    html: `<div class="cols2 even"><div><h4 class="lab">One of these is enough to ask for a tap</h4><ul class="plain"><li>Seizure</li><li>Catatonia, or strange movements of face and hands</li><li>Unstable pulse, pressure or breathing</li><li>Fever or headache in the weeks before</li><li>Lost attention, confusion, less speech</li><li>A bad reaction to an antipsychotic</li></ul><p class="cap">Compiled from [@Herken2017 @Pollak2020 @Lejuste2016].</p></div>
<div class="sep"><h4 class="lab">What the lists can and cannot do</h4>
<ol class="chk"><li><b>Purely psychiatric episodes are rare:</b> 23 of 571 people (4%), 18 of them at a relapse[@Kayser2013]</li><li><b>False alarms:</b> 20% of 105 people with a first psychosis met a list for “autoimmune psychosis”, and none had an antibody[@Guasp2021]</li><li><b>Missed:</b> two of three people with the illness in that study did not meet it[@Guasp2021]</li></ol></div></div>`,
    notes: "So the lists support a judgment and do not replace it. A normal attention test and quiet vital signs over days weigh a lot."
  },
  {
    id: "b-who", backup: true, spoil: 2, kicker: "Backup · other patients", title: "The same illness looks different in a boy, a man and a grandmother",
    html: `<table class="bt"><colgroup><col style="width:22%"><col style="width:40%"><col></colgroup><thead><tr><th>Who</th><th>How it starts</th><th>Tumor, outcome</th></tr></thead><tbody>
<tr><td>Children under 12</td><td>Seizures or movements in half, behavior less often[@Titulaer2013a]</td><td>6% of girls have a tumor[@Titulaer2013a]</td></tr>
<tr class="hl"><td>Women, 18 to 44</td><td>Behavior first; a seizure first in 8 of 58[@Viaccoz2014]</td><td>Teratoma in about half</td></tr>
<tr><td>Men</td><td>A seizure first in 8 of 13, often focal[@Viaccoz2014]</td><td>7 of 109 have a tumor[@Titulaer2013a]</td></tr>
<tr><td>45 and older</td><td>Fewer signs, fewer seizures (46% against 71%)[@Bastiaansen2022]; found after 8 weeks instead of 4[@Titulaer2013b]</td><td>Tumors are carcinomas[@Bastiaansen2022]; 60% independent after two years against 80%[@Titulaer2013b]</td></tr></tbody></table>
<p class="cap">Four of five patients are women, the median age is 21[@Titulaer2013a]. One person in a million falls ill each year (95% CI 0.62 to 1.59)[@Bastiaansen2022].</p>`,
    notes: "In young people with an encephalitis of unknown cause it was found more than four times as often as herpes simplex, varicella or West Nile virus[@Gable2012]."
  },
  {
    id: "b-neos", backup: true, spoil: 2, kicker: "Backup · prognosis", title: "NEOS: five points that describe groups",
    html: `<div class="cols2 even"><div><table class="bt"><colgroup><col style="width:68%"><col></colgroup><thead><tr><th>One point each[@Balu2019]</th><th class="num">Aaliyah</th></tr></thead><tbody><tr><td>Needed intensive care</td><td class="num">1</td></tr><tr><td>No improvement within 4 weeks of treatment</td><td class="num">1</td></tr><tr><td>More than 20 white cells in the fluid</td><td class="num">1</td></tr><tr><td>Treatment later than 4 weeks</td><td class="num">0</td></tr><tr><td>Abnormal MRI</td><td class="num">0</td></tr><tr class="hl"><td>Together, on Day 29</td><td class="num">3 of 5</td></tr></tbody></table></div>
<div><div class="chart" data-chart="neos"></div><p class="cap">Not independent after one year, 382 people[@Balu2019]. Of those followed for another year, 25 of 70 still got there.</p>
<div class="strip">She had three points, and she was independent in month 6.</div></div></div>`,
    notes: "A newer score, NEOS2, uses only what is known at the diagnosis (702 people)[@Brenner2026]."
  },
  {
    id: "b-second", backup: true, spoil: 2, kicker: "Backup · second-line treatment", title: "With a second drug more people became independent. Doctors chose who got it",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="second"></div><p class="cap">Independent after 24 months, among people whose first treatment had failed, with 95% CI. Odds ratio 2.69 (1.24 to 5.80)[@Titulaer2013a].</p></div>
<div class="sep"><ol class="chk"><li><b>No trial.</b> The groups were not alike, and nobody drew lots</li><li><b>Which drug.</b> Of 68 experts 80% choose rituximab, 10% cyclophosphamide[@Abboud2021]</li><li><b>When.</b> After four weeks in studies of adults[@Titulaer2013a], after about two in the consensus for children[@Nosadini2021]</li></ol><div class="strip">In a registry 5% relapsed with rituximab and 13% without it[@Thaler2021].</div></div></div>`,
    notes: "43 of 55 with a second drug and 32 of 58 without one were independent. The difference is 23 percentage points."
  },
  {
    id: "b-long", backup: true, spoil: 2, kicker: "Backup · patience", title: "Unresponsive for nine months, and then",
    html: `<div class="chart" data-chart="veg"></div><p class="cap">Forty-five people who had been unresponsive for nine months or longer, a median of five years later[@Guasp2026].</p>
<div class="cols3" style="margin-top:26px"><div class="stat"><b>399</b><span>days unresponsive, median (interquartile range 307 to 698)</span></div><div class="stat sep"><b>13</b><span>of 45 were resuscitated from a cardiac arrest of autonomic origin</span></div><div class="stat sep"><b>66%</b><span>reached independence within five years, 76% within ten</span></div></div>`,
    notes: "All had first-line treatment, 41 of 45 a second line. This is the number to know before anybody speaks of futility."
  },
  {
    id: "b-relapse", backup: true, spoil: 2, kicker: "Backup · later", title: "A relapse can look like psychiatry again",
    html: `<div class="cols2 even"><div><div class="stat c"><b>12%</b><span>have a relapse within two years; two of three relapses are milder[@Titulaer2013a]</span></div><div class="stat" style="margin-top:28px"><b>18 of 23</b><span>purely psychiatric episodes were relapses[@Kayser2013]</span></div><div class="stat" style="margin-top:28px"><b>5% and 13%</b><span>relapsed with and without rituximab, in a registry[@Thaler2021]</span></div></div>
<div class="sep"><h4 class="lab">On the card in her wallet</h4><ol class="chk"><li><b>Three nights without sleep,</b> strange ideas, strange movements, a seizure: call the same day</li><li><b>Then</b> spinal fluid, EEG and a new look at both ovaries</li><li><b>No routine titers.</b> 24 of 28 people still had the antibody in the fluid after recovery[@GresaArribas2014]</li><li><b>No maintenance</b> beyond six months, as a rule[@Nosadini2021]</li></ol></div></div>`,
    notes: "Relapses are more frequent in people without a tumor and in those who had no immune treatment in the first episode[@Titulaer2013a @Gabilondo2011]."
  },
  {
    id: "b-hsv", backup: true, spoil: 2, kicker: "Backup · another teacher", title: "Worse again weeks after herpes encephalitis",
    html: `<div class="cols2 even"><div><div class="stat c"><b>14 of 51</b><span>people developed an immune encephalitis after herpes encephalitis (27%)[@Armangue2018]</span></div><div class="stat" style="margin-top:28px"><b>9 of 14</b><span>had antibodies against the NMDA receptor, five had others</span></div></div>
<div class="sep"><ol class="chk"><li><b>When.</b> After a median of 26 days in children up to four years, 43 days in older people</li><li><b>How.</b> Small children: writhing movements. Older people: psychosis in 18 of 31</li><li><b>What to do.</b> Repeat the tap. A negative herpes PCR and an antibody mean immune treatment, and no more acyclovir</li></ol><div class="strip">None of the 51 had an antibody at the start. The infection taught it.</div></div></div>`,
    notes: "All numbers from one prospective Spanish study with a second, retrospective group[@Armangue2018]."
  },
  {
    id: "b-other", backup: true, spoil: 2, kicker: "Backup · the neighbors", title: "Other antibodies against the surface",
    html: `<table class="bt"><colgroup><col style="width:20%"><col style="width:46%"><col></colgroup><thead><tr><th>Target</th><th>Think of it when</th><th>Tumor</th></tr></thead><tbody>
<tr><td>LGI1</td><td>Age about 64, jerks of face and arm, low sodium, failing memory[@Thompson2018 @Irani2011]</td><td>Rare</td></tr>
<tr><td>GABA-B receptor</td><td>Seizures and memory loss: 19 of 20 had limbic encephalitis[@Höftberger2013]</td><td>Small-cell lung cancer in 10 of 20</td></tr>
<tr><td>AMPA receptor</td><td>Confusion and memory loss, median age 60, 9 of 10 women[@Lai2009]</td><td>7 of 10: lung, breast, thymus</td></tr>
<tr><td>GABA-A receptor</td><td>Seizures that do not stop, at any age[@PetitPedrol2014]</td><td>Uncommon</td></tr>
<tr class="hl"><td>NMDA receptor</td><td>A young woman, psychosis, movements, unstable pulse</td><td>Teratoma in about half</td></tr></tbody></table>
<p class="cap">Entries without a citation are clinical experience (expert opinion).</p>`,
    notes: "All of them can answer to immune treatment. The panel in spinal fluid and blood tests for them together."
  },
  {
    id: "b-preg", backup: true, spoil: 2, kicker: "Backup · pregnancy", title: "The ovary, the pill, and a child later",
    html: `<div class="cols3"><div class="nb"><span class="n">01</span><div><h4>Now</h4><p>The mass is shelled out and the ovary stays. A pregnancy test before rituximab.</p></div></div>
<div class="nb sep"><span class="n">02</span><div><h4>The next year</h4><p>No pregnancy for 12 months after the last rituximab (drug label). She chose a hormonal intrauterine device in month 3.</p></div></div>
<div class="nb sep"><span class="n">03</span><div><h4>Pregnant and ill</h4><p>41 published cases. Lost pregnancies, early births and newborns with movements or breathing trouble were reported[@Scorrano2024]. Treatment does not wait for the birth.</p></div></div></div>
<div class="strip" style="margin-top:30px">Repeat the pelvic imaging if the first was clean, and look at the other ovary as well.</div>`,
    notes: "Published cases are a selection of the unusual ones; the 41 do not give a rate. The advice to treat is expert opinion."
  },
  {
    id: "b-trials", backup: true, spoil: 2, kicker: "Backup · what is coming", title: "No approved drug, and two trials to watch",
    html: `<table class="bt"><colgroup><col style="width:19%"><col style="width:41%"><col></colgroup><thead><tr><th>Trial</th><th>Question</th><th>Where it stands, December 2026</th></tr></thead><tbody>
<tr><td>ExTINGUISH</td><td>Inebilizumab against placebo, on top of first treatment, 116 people, result at 16 weeks[@Wong2025]</td><td>Recruiting; main result expected in 2028[@CTgov2026a]</td></tr>
<tr><td>CIELO</td><td>Satralizumab, which blocks interleukin-6, in NMDA receptor and LGI1 encephalitis[@Lee2024]</td><td>122 enrolled; no result posted[@CTgov2026b]</td></tr></tbody></table>
<div class="cols2 even" style="margin-top:30px"><div><h4 class="lab">What more treatment has bought so far</h4><p>In 649 people treated from 2019 to 2024, 76.7% became independent, against 71.5% before. Deaths (6.9%) and relapses (13.2%) did not change[@Hoshina2025].</p></div><div class="sep"><h4 class="lab">So today</h4><p>Everything on Day 1 and Day 14 rested on observation and on the agreement of experts. Tell families so.</p></div></div>`,
    notes: "Registry entries read on 24 December 2026."
  },
  {
    id: "b-letter", backup: true, spoil: 2, kicker: "Backup · the reply", title: "How to answer a page that has the wrong name on it",
    html: `<div class="cols2 wide-l"><div class="talk"><p>“Thank you for calling early. You were right to stop the haloperidol.”</p><p>“No antipsychotic for now. Two as-needed orders are still active; we have cancelled them with your pharmacist.”</p><p>“Three things do not fit NMS alone: her mouth moved before the first dose, she is worse 45 hours after the last one, and the seizure began in one arm.”</p><p>“We would like to have her on our floor today. Will you follow her with us? We need you for the catatonia, and so will her mother.”</p></div>
<div class="sep side"><h4 class="lab">What it does</h4><ol class="chk"><li><b>Starts with what they did right.</b></li><li><b>Answers their question</b> in the second line.</li><li><b>Gives reasons they can check</b> in their own notes.</li><li><b>Keeps them in the room.</b></li></ol></div></div>`,
    notes: "The psychiatry attending wrote back on the same day: five lines in their own admission note had not fitted. That is how the red-flag figure began."
  }
],

quiz: [
  { q: "A 23-year-old is admitted with a first psychosis. Which line of the note should send you to the bedside?", a: ["She believes that her roommates poison the milk", "She has not slept for three nights", "Awake, she cannot say the months backward", "She hears somebody singing"], c: 2, why: "Attention usually holds in a psychiatric psychosis and fails early in a disease of the brain. The other three occur in both." },
  { q: "Her mouth chews and smacks for hours. What proves that haloperidol did not cause it?", a: ["It goes on when you clap", "It was filmed the evening before the first antipsychotic", "Both sides move", "There are bite marks inside her cheeks"], c: 1, why: "Only time separates cause from side effect here. Movements caused by the drug can also ignore a clap, take both sides and leave bites." },
  { q: "After 2 mg of lorazepam a frozen patient talks for ten minutes, still confused and still chewing. What have you learned?", a: ["The cause is psychiatric", "NMS is excluded", "A seizure has just stopped", "She has catatonia, whatever its cause"], c: 3, why: "Psychiatric and neurological catatonia both answer to lorazepam[@Rogers2023]. What stays behind, the confusion and the movements, is the finding." },
  { q: "A seizure starts in the left arm, and the head turns to the left. Where did it begin?", a: ["In the right frontal lobe", "In the left frontal lobe", "On both sides at once", "In the brainstem"], c: 0, why: "Each half of the brain moves the other side of the body and turns the head away from itself." },
  { q: "Nobody touches her, and she stops breathing for 11 seconds. The chest is still, and there is no snort at the end. What fails?", a: ["The throat, it closes", "The drive to breathe", "The lungs", "The muscles of the chest"], c: 1, why: "In a blocked throat the chest pulls against it, and a snort ends the pause. A still chest means that no signal came." },
  { q: "She has pauses in her breathing and gets oxygen through the nose. The finger probe reads 93%. Which number do you want?", a: ["Carbon dioxide at the end of a breath", "Another oxygen saturation", "The lactate", "The D-dimer"], c: 0, why: "On extra oxygen the saturation can look calm while carbon dioxide climbs[@Fu2004]." },
  { q: "The brain MRI of a woman with this illness is normal. How often does that happen?", a: ["In one of ten", "In one of four", "In two of three", "In almost all"], c: 2, why: "It was abnormal in 180 of 540 people (33%)[@Titulaer2013a]. A normal scan is no reason to stop." },
  { q: "Large slow waves over both sides, each with its own burst of fast waves. Which statement is right?", a: ["It proves the diagnosis", "Lorazepam explains it", "It is a seizure and needs more medicine", "It points to anti-NMDA receptor encephalitis, and its absence says little"], c: 3, why: "It was seen in 7 of 23 adults with the illness[@Schmitt2012]. Lorazepam spreads fast waves over the whole page and does not tie them to slow ones." },
  { q: "What do you need before you treat a probable immune-mediated encephalitis?", a: ["Enough signs, an abnormal EEG or fluid, and other causes reasonably excluded", "A positive antibody in spinal fluid", "An MRI with bright temporal lobes", "Ten days of acyclovir without effect"], c: 0, why: "The 2016 criteria for “probable” do not ask for an antibody[@Graus2016]. Her result came on Day 9, and she stopped breathing on Day 3." },
  { q: "Which tube must be drawn before the first bottle of immune globulin?", a: ["Blood for the creatine kinase", "Blood for hepatitis B", "A second drug screen", "The antinuclear antibody"], c: 1, why: "Donated antibodies can make hepatitis B tests look positive for months[@Pruessmann2022], and rituximab may come later." },
  { q: "A woman of 25 has probable encephalitis of this kind. What do you look for in the first days?", a: ["A clot in the leg veins", "A cancer of the lung", "A growth in an ovary, with ultrasound and then MRI", "A hole in the heart"], c: 2, why: "From the age of 12, 52% of the girls and women with the illness have a teratoma; with the younger girls counted in, 46% have a tumor[@Titulaer2013a]. When the ultrasound is unclear, MRI follows[@Abboud2021]." },
  { q: "Only blood was sent, and the antibody is negative. What does that mean?", a: ["The illness is excluded", "The illness is in remission", "The test came too early", "Little: blood misses 14 to 32 of 100"], c: 3, why: "Spinal fluid found 250 of 250, blood 214 of 250[@GresaArribas2014]; in a nationwide study blood found 68%[@Bastiaansen2022]." },
  { q: "What does her antibody do to the receptor?", a: ["It pulls receptors into the cell, and the cell survives", "It plugs the channel like ketamine", "It opens the channel for good", "It kills the cell"], c: 0, why: "Receptors are tied together and taken inside. In a dish they are back four days after the antibody is gone[@Hughes2010]." },
  { q: "Two weeks after steroid, immune globulin and surgery a patient is no better. What can you tell her mother?", a: ["That it will stay like this", "That the diagnosis was wrong", "That a second drug can be added now, and that recovery can take months", "That nothing more can be done"], c: 2, why: "A second-line drug went with independence in 78% against 55%, in an observational study[@Titulaer2013a]. Improvement goes on for up to 18 months." },
  { q: "Sixty-two years old, sodium 126, brief jerks of the left arm and the left side of the face, forty times a day. What do you do?", a: ["Add a third antiseizure drug", "Test for LGI1 antibodies and start immune treatment", "Correct the sodium and wait", "Look for a teratoma"], c: 1, why: "These are faciobrachial dystonic seizures. Antiseizure drugs alone stopped them in 10%, immune treatment in 51% within 30 days[@Thompson2018]." }
],

glossary: [
  ["Acyclovir", "A drug against herpes viruses. It is started at the first suspicion of herpes encephalitis and stopped when the test in spinal fluid is negative."],
  ["Antibody", "A protein of the immune system that grips one shape. It can aim at a germ or, by mistake, at a part of the own body."],
  ["Anti-NMDA receptor encephalitis", "An inflammation of the brain caused by antibodies against the NMDA receptor on nerve cells.", 5],
  ["Autonomic instability", "Pulse, pressure, temperature, sweating or breathing swing without a reason, because the brain no longer steers them."],
  ["Bush-Francis scale", "A list of 23 signs of catatonia, scored from 0 to 3. The first 14 are the screen; two of them raise the suspicion."],
  ["CAM and CAM-ICU", "Four bedside questions that detect delirium (Confusion Assessment Method). The version for intensive care needs no voice."],
  ["Capacity", "The ability to understand, to weigh, to choose and to say it, for one decision at one time."],
  ["Capnography", "Measuring carbon dioxide in the breath, through a thin line under the nose. It shows a pause in breathing at once."],
  ["Catatonia", "A state in which a person freezes, stares, falls silent, keeps postures, or copies words and movements. It has psychiatric and neurological causes."],
  ["Central apnea", "A pause in breathing because the brain sends no signal. The chest does not move."],
  ["Cogwheel and lead-pipe stiffness", "Lead pipe: the same resistance all the way. Cogwheel: small steps, like a ratchet."],
  ["Creatine kinase (CK)", "An enzyme inside muscle. It rises in the blood when muscle is damaged, by stiffness, a seizure or a needle."],
  ["Clonus", "A rhythmic beating of a joint, usually the ankle, when it is stretched quickly. A sign of serotonin toxicity or of a disease of the brain or cord."],
  ["Delirium", "Sudden confusion with lost attention that comes and goes. It means that the brain is ill, whatever the cause."],
  ["Delta waves", "Slow waves of the EEG, fewer than four a second. In a waking adult they are abnormal."],
  ["Dystonia", "A muscle pull that stays and twists: a locked jaw, a bent neck, eyes turned up. Some antipsychotics cause it within days."],
  ["Echolalia", "Repeating the words of others."],
  ["Emergency certificate", "A doctor’s paper that lets a hospital keep somebody for some days against their will. It covers no procedure."],
  ["Encephalitis", "An inflammation of the brain, by a germ or by the own immune system."],
  ["End-tidal carbon dioxide", "Carbon dioxide at the end of a breath, close to the value in the blood. Normal is 35 to 45 mmHg."],
  ["Extrapyramidal side effects", "Stiffness, tremor, restlessness or dystonia from drugs that block dopamine."],
  ["Extreme delta brush", "An EEG pattern: slow waves, each with a burst of fast waves riding on it.", "p-brush"],
  ["Faciobrachial dystonic seizures", "Very short jerks of one arm and the same side of the face, many times a day. Typical of antibodies against LGI1.", 5],
  ["FLAIR", "An MRI image in which water is black and most sick brain is bright."],
  ["First-line and second-line treatment", "First steroids, immune globulin or plasma exchange. Rituximab or cyclophosphamide when these are not enough."],
  ["Gegenhalten and mitgehen", "Two signs of catatonia. Gegenhalten: resistance that grows with your push. Mitgehen: the arm floats up at the touch of one finger."],
  ["GluN1", "The part of the NMDA receptor that the antibody grips.", 5],
  ["Graus criteria", "The consensus of 2016 on when to call an encephalitis autoimmune: possible, probable, definite.", "p-count"],
  ["Health care representative", "The person who decides for a patient who cannot. Named by the patient in a signed form, or by state law."],
  ["Hoffmann sign", "A flick of the middle finger bends the thumb. It can point to the long pathway for movement."],
  ["Hypoventilation", "Too little breathing. Carbon dioxide rises first, oxygen falls later."],
  ["IgG index", "A calculation that shows whether antibodies are made inside the spinal fluid. Above 0.70 they are."],
  ["Immune globulin (IVIG)", "Antibodies from many donors, given into a vein. In this illness 0.4 g for each kilogram a day for five days."],
  ["Insula", "Cortex hidden in the fold between the temple and the forehead."],
  ["Kernig and Brudzinski signs", "Two tests for irritated linings of the brain. Straightening a bent knee hurts; bending the neck pulls up the knees."],
  ["Ketamine", "An anesthetic that blocks the NMDA receptor. In small doses it brings a psychosis for the time of the infusion.", 5],
  ["LGI1", "A protein between nerve cells. Antibodies against it cause memory loss, low sodium and very short seizures, mostly after the age of 50.", 5],
  ["Lumbar puncture", "Taking spinal fluid with a thin needle in the lower back, below the end of the spinal cord. Also called a spinal tap."],
  ["Lymphocyte", "A white blood cell of the immune system. In spinal fluid it points to a virus or to an immune inflammation."],
  ["Methylprednisolone", "A strong steroid. Here one gram a day for five days, to calm the inflammation."],
  ["MoCA", "A ten-minute test of thinking with 30 points. From 26 it counts as normal."],
  ["Modified Rankin Scale (mRS)", "Seven steps from 0 (no symptoms) to 6 (death). Up to 2 a person lives without the help of others."],
  ["NEOS score", "Five yes-or-no questions four weeks after the start of treatment. It estimates the chance of independence after one year, for groups.", 5],
  ["Neuroleptic malignant syndrome (NMS)", "A rare, dangerous reaction to drugs that block dopamine: fever, lead-pipe stiffness, confusion, unstable pulse, high CK."],
  ["NMDA receptor", "A gate on nerve cells that opens for glutamate. Needed for learning, memory and rhythm.", 5],
  ["Oligoclonal bands", "Stripes of antibody in a laboratory gel. Bands in the spinal fluid that are missing in the blood were made beside the brain."],
  ["Orofacial dyskinesia", "Movements of mouth, tongue and face that come by themselves: chewing, smacking, grimacing."],
  ["PCR", "A test that copies and finds the genes of a germ. In herpes encephalitis it was positive in 53 of 54 proven cases[@Lakeman1995]."],
  ["PHQ-9", "A questionnaire for depression with 27 points. Five to nine is mild."],
  ["Plasma exchange", "Washing antibodies out of the blood through a machine and a large line in a vein."],
  ["PR interval", "The time the signal of the heart takes from the atria to the ventricles. Some antiseizure drugs make it longer."],
  ["Refeeding", "Salts in the blood fall when a starved body gets food again, phosphate first. So food starts slowly."],
  ["Rituximab", "A drug that removes B cells, the parents of the cells that make antibodies. It acts over weeks."],
  ["Serotonin toxicity", "Too much serotonin from drugs: agitation, sweating, tremor, clonus. Also called serotonin syndrome."],
  ["Synapse", "The gap where one nerve cell passes its signal to the next."],
  ["Tardive dyskinesia", "Movements of mouth and tongue caused by months or years of drugs that block dopamine."],
  ["Teratoma", "A growth from egg cells that can contain any tissue: skin, hair, fat, nerve cells. Mature ones are benign. Also called a dermoid cyst.", 5],
  ["Titer", "How far a sample can be diluted before the test turns negative. 1:32 is stronger than 1:20, if the same laboratory measured both in the same way.", 5],
  ["Waxy flexibility", "A limb that bends like a warm candle and stays where you put it. A sign of catatonia."]
],

faq: [
  ["Could it be NMS and encephalitis together?", "Yes. She may have had both for a few days. NMS explains stiffness, one fever and the muscle enzyme. It does not explain movements before the first dose, a seizure from one arm or 28 lymphocytes. The criteria for NMS ask for a negative search for other causes[@Gurrera2011]."],
  ["Which antipsychotic would you use if you had to?", "During the acute illness none, as far as you can avoid it. Among 45 adults who were first admitted to psychiatry, 21 were moved because of a bad reaction[@Lejuste2016]. If agitation endangers her and lorazepam fails, a low dose of a newer drug with monitoring is expert opinion."],
  ["How sure is the herpes PCR?", "It was positive in 53 of 54 people with herpes encephalitis proven by biopsy (98%)[@Lakeman1995]. In the first three days it can miss the virus, so it is repeated after an early negative result. It weakens again later: positive in every sample from the first 10 days, in 30% of those from days 11 to 20[@Revello1997]. She was on Day 15 of her illness, so her normal MRI had to say the same."],
  ["Does every first psychosis need a spinal tap?", "No. Of 105 people with a first psychosis and no encephalitis none had the antibody[@Guasp2021]. Seizures, catatonia, unstable vital signs, abnormal movements, fever or lost attention are the reasons to tap[@Herken2017]."],
  ["Is the tumor the cause?", "It is the likely teacher in those who have one: 46% of women and girls of all ages, 52% from the age of 12[@Titulaer2013a]. Abnormal nerve cells were found in 4 of 5 teratomas from people with the illness and in none of 39 others[@Day2014]. Most teratomas never cause it, and why some do is unknown."],
  ["What if no tumor is found?", "Treat in the same way and look again. A second-line drug is added earlier by many, and relapses are more frequent without a tumor[@Titulaer2013a]."],
  ["Would you remove an ovary that looks normal?", "No. The advice is to image, to repeat the imaging, and to operate on what a scan shows. Blind removal is described in single reports[@Anderson2020]."],
  ["Why does it take months if receptors return in days?", "In a dish the antibody is washed out. In her, cells beside the brain go on making it for weeks to months. Then a brain that has been silent has to find its rhythm again. The second half of this answer is expert opinion."],
  ["How dangerous is it?", "30 of 501 people died (6%), most of them during intensive care[@Titulaer2013a]. In a later review of 649 people it was 6.9%[@Hoshina2025]."],
  ["Will she remember this time?", "Probably not. She recalls the milk and then a ceiling in rehabilitation. A diary written by family and nurses fills the gap; in a large trial it did not prevent stress disorders after intensive care[@GarrousteOrgeas2019], and families still want it."],
  ["Can she have children?", "Yes. One ovary is untouched and the other one kept. Pregnancy waits until 12 months after the last rituximab (drug label)."],
  ["When can she go back to school or work?", "Three years after the start 203 of 278 people had returned (73%)[@Brenner2026]. She began with one course in month 8, with more time and a quiet room. Reading and walking return before memory and stamina."],
  ["Is this contagious, or inherited?", "Neither. The aunt’s lupus says little, and an antinuclear antibody of 1:80 is found in about 13% of healthy people[@Tan1997]."],
  ["How rare is it?", "One in a million people a year in the Netherlands (95% CI 0.62 to 1.59)[@Bastiaansen2022]. Among young people with an encephalitis of unknown cause it was found more than four times as often as herpes simplex, varicella or West Nile virus[@Gable2012]."],
  ["What did the hospital change?", "Three things. A call about breathing stops sedatives until somebody has seen the patient. First psychoses get a test of attention and two sets of vital signs. And an old ultrasound that says “repeat” now sends a reminder."]
] });
})();
